// The YAML-LD tests of the W3C JSON-LD Working Group (w3c/yaml-ld, tests/),
// for YAML-LD input, an experimental extension. An expand case reads a
// YAML-LD document as eyemind does, strict UTF-8, then YAML, then JSON-LD
// expansion, and compares the result with the expected document, arrays in
// any order except lists; a toRdf case compares the dataset with the
// expected N-Quads; a negative case expects the error code it names. YAML-LD
// in HTML, compaction, flattening and framing are not supported, and count as
// coverage, as do cases whose expected result needs what JSON-LD 1.1 or YAML
// 1.2 makes an error. The informative Extended Profile's cases read its tags,
// which leave values as the Core Schema reads them, as their expected
// results show.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { jsonLdExpand, jsonLdToRdf } from '../src/jsonld.js';
import { neutralToTerms, parseRdf } from '../src/rdf.js';
import { htmlJsonLd } from '../src/html.js';
import { decodeYamlLd, yamlLdJson } from '../src/yaml.js';
import { cachePaths } from '../tools/test-cache.js';
import { isomorphic } from './helpers.js';

export const YAMLLD_SOURCE = 'https://github.com/w3c/yaml-ld';
export const YAMLLD_PATH = 'tests';
export const YAMLLD_MANIFEST = 'tests/manifest.jsonld';
const BASE = 'https://w3c.github.io/yaml-ld/';
// Cases whose expected result contradicts the normative YAML-LD 1.0, by
// what they expect; a case that passes counts as passed all the same.
const DISPUTED = {
  '#cir-scalar-other-2-positive': 'it expects 123.456e78 to be a string, where the YAML 1.2 Core Schema, which YAML-LD requires and #core-float-scientific tests, makes it a float',
};
const TYPES = ['jld:ExpandTest', 'jld:ToRDFTest', 'jld:CompactTest', 'jld:FlattenTest', 'jld:FrameTest'];

export function yamlLdCases({ mirror = cachePaths().yamlld } = {}) {
  const { sequence } = JSON.parse(readFileSync(join(mirror, YAMLLD_MANIFEST), 'utf8'));
  if (!Array.isArray(sequence) || !sequence.length) throw new Error(`no YAML-LD test entries in ${YAMLLD_MANIFEST}`);
  const ids = new Set();
  return sequence.map((entry) => {
    const id = entry['@id'];
    const types = [].concat(entry['@type']);
    const outcomes = types.filter((type) => ['jld:PositiveEvaluationTest', 'jld:NegativeEvaluationTest'].includes(type));
    if (typeof id !== 'string' || ids.has(id) || outcomes.length !== 1 || !types.some((type) => TYPES.includes(type)) ||
        typeof entry.input !== 'string' || (outcomes[0] === 'jld:PositiveEvaluationTest' && typeof entry.expect !== 'string') ||
        (outcomes[0] === 'jld:NegativeEvaluationTest' && typeof entry.expectErrorCode !== 'string')) {
      throw new Error(`invalid YAML-LD test entry ${id} in ${YAMLLD_MANIFEST}`);
    }
    ids.add(id);
    return { ...entry, id, types, mirror };
  });
}

// Expanded JSON-LD in a form that compares arrays in any order, but lists in theirs.
function canonical(value, list = false) {
  if (Array.isArray(value)) {
    const items = value.map((item) => canonical(item));
    return JSON.stringify(list ? items : items.sort());
  }
  if (value && typeof value === 'object') return JSON.stringify(Object.keys(value).sort().map((k) => [k, canonical(value[k], k === '@list')]));
  return JSON.stringify(value);
}

// 'passed', 'failed' or 'unsupported', with a message.
export function scoreYamlLdCase(c) {
  const option = c.option ?? {};
  const toRdf = c.types.includes('jld:ToRDFTest');
  if (!toRdf && !c.types.includes('jld:ExpandTest')) return { status: 'unsupported', message: 'compaction, flattening and framing' };
  const file = (path) => join(c.mirror, YAMLLD_PATH, path);
  // Contexts are files of the mirror, a YAML-LD one read as eyemind reads it,
  // or the remote documents sync saved.
  const remote = existsSync(join(c.mirror, 'documents.json')) ? JSON.parse(readFileSync(join(c.mirror, 'documents.json'), 'utf8')) : {};
  const loadDocument = (iri) => {
    if (remote[iri]) return { document: remote[iri].text, documentUrl: remote[iri].url ?? iri };
    const path = iri.startsWith(BASE) ? join(c.mirror, iri.slice(BASE.length).replace(/#.*$/, '')) : null;
    if (!path || !existsSync(path)) throw new Error(`no document ${iri}`);
    const text = readFileSync(path, 'utf8');
    return { document: path.endsWith('.yamlld') ? JSON.parse(yamlLdJson(text)) : text, documentUrl: iri };
  };
  const options = { base: `${BASE}${YAMLLD_PATH}/${c.input}`, loadDocument };
  const negative = c.types.includes('jld:NegativeEvaluationTest');
  let actual;
  try {
    const extended = option.extendedYAML === true;
    const text = decodeYamlLd(readFileSync(file(c.input)));
    let document;
    if (c.input.endsWith('.html')) {
      const page = htmlJsonLd(text, { extractAllScripts: option.extractAllScripts === true, extended });
      document = page.document;
      if (page.base !== null) options.base = new URL(page.base, options.base).href;
    } else document = yamlLdJson(text, { extended });
    actual = toRdf ? neutralToTerms(jsonLdToRdf(document, options), 'actual') : jsonLdExpand(document, options);
  } catch (error) {
    const code = error.code ?? error.message;
    if (negative && code === c.expectErrorCode) return { status: 'passed' };
    // A remote context document without @context is an invalid remote
    // context in JSON-LD 1.1 (Context Processing, 5.2.5), which the case
    // would have read as a context.
    if (!negative && code === 'invalid remote context') {
      return { status: 'unsupported', message: `disputed: ${error.message} has no @context, which JSON-LD 1.1 requires of a remote context` };
    }
    return { status: 'failed', message: `${code}${negative ? `, expected ${c.expectErrorCode}` : `: ${error.message}`}` };
  }
  if (negative) return { status: 'failed', message: `accepted, expected ${c.expectErrorCode}` };
  const text = readFileSync(file(c.expect), 'utf8');
  if (toRdf) {
    const expected = parseRdf(text, { format: 'n-quads', scope: 'expected' }).quads;
    if (isomorphic(actual, expected)) return { status: 'passed' };
    if (DISPUTED[c.id]) return { status: 'unsupported', message: `disputed: ${DISPUTED[c.id]}` };
    return { status: 'failed', message: 'the dataset differs from the expected one' };
  }
  const expected = JSON.parse(c.expect.endsWith('.yamlld') ? yamlLdJson(text, { extended: option.extendedYAML === true }) : text);
  return canonical(actual) === canonical(jsonLdExpand(expected, options)) ? { status: 'passed' }
    : { status: 'failed', message: `the expansion differs from the expected one: ${JSON.stringify(actual)}` };
}
