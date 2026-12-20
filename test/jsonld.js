// The tests of the W3C JSON-LD 1.1 API (w3c/json-ld-api, tests/): toRdf,
// fromRdf, expand, compact, flatten and HTML script extraction; and the
// frame tests of JSON-LD 1.1 Framing (w3c/json-ld-framing, tests/), staged
// in framing/ of the same mirror. A toRdf case deserializes a JSON-LD
// document to RDF and compares the dataset with the expected N-Quads, or
// expects the error code it names; a fromRdf case serializes N-Quads as
// JSON-LD; an expand, compact, flatten or frame case gives that form of its
// input. A JSON-LD result is compared with the expected document, arrays in
// any order except lists. Remote contexts are files of the mirror, read
// through the document loader. A case runs in its named processing mode
// or specification version, defaulting to json-ld-1.1; a case for JSON-LD 1.0 processors, which the
// manifests mark with specVersion json-ld-1.0, does not apply to eyemind's
// JSON-LD 1.1 processor and is left out, as the test vocabulary's
// specVersion says. A case that produces
// generalized RDF, with blank node predicates that RDF and so eyemind's
// N-Quads reader do not allow, is compared line by line. An HTML input is
// read as JSON-LD 1.1 extracts its scripts, by the fragment of its URL.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { htmlJsonLd } from '../src/html.js';
import { jsonLdExpand, jsonLdToRdf } from '../src/jsonld.js';
import { jsonLdCompact, jsonLdFlatten, jsonLdFrame } from '../src/jsonld-forms.js';
import { resolveIriRef } from '../src/rdf-prelude.js';
import { literalOf, parseRdf, writeRdf } from '../src/rdf.js';
import { Struct } from '../src/terms.js';
import { cachePaths } from '../tools/test-cache.js';
import { isomorphic } from './helpers.js';

export const JSONLD_SOURCE = 'https://github.com/w3c/json-ld-api';
export const JSONLD_PATHS = ['tests/toRdf', 'tests/expand', 'tests/fromRdf', 'tests/compact', 'tests/flatten', 'tests/html'];
export const JSONLD_MANIFESTS = ['tests/toRdf-manifest.jsonld', 'tests/fromRdf-manifest.jsonld', 'tests/expand-manifest.jsonld',
  'tests/compact-manifest.jsonld', 'tests/flatten-manifest.jsonld', 'tests/html-manifest.jsonld'];
export const FRAMING_SOURCE = 'https://github.com/w3c/json-ld-framing';
export const FRAMING_PATHS = ['tests/frame'];
export const FRAMING_MANIFEST = 'tests/frame-manifest.jsonld';
const BASE = 'https://w3c.github.io/json-ld-api/';
const FRAMING_BASE = 'https://w3c.github.io/json-ld-framing/';
const SUITES = { toRdf: 'ToRDFTest', fromRdf: 'FromRDFTest', expand: 'ExpandTest', compact: 'CompactTest', flatten: 'FlattenTest', html: 'HtmlTest', frame: 'FrameTest' };

export function jsonLdCases({ mirror = cachePaths().jsonld } = {}) {
  const manifests = [...JSONLD_MANIFESTS.map((path) => [mirror, path, BASE]), [join(mirror, 'framing'), FRAMING_MANIFEST, FRAMING_BASE]];
  return manifests.flatMap(([root, path, base]) => {
    const { sequence } = JSON.parse(readFileSync(join(root, path), 'utf8'));
    if (!Array.isArray(sequence) || !sequence.length) throw new Error(`no JSON-LD test entries in ${path}`);
    const name = path.slice(6, -16);
    const suite = SUITES[name];
    const ids = new Map();
    return sequence.flatMap((entry) => {
      const id = entry['@id'];
      // An entry repeated word for word, as expand#t0133 is, runs once.
      if (ids.get(id) === JSON.stringify(entry) || entry.option?.specVersion === 'json-ld-1.0') return [];
      const types = [].concat(entry['@type']);
      const outcomes = types.filter((type) => ['jld:PositiveEvaluationTest', 'jld:NegativeEvaluationTest', 'jld:PositiveSyntaxTest'].includes(type));
      if (typeof id !== 'string' || ids.has(id) || !types.includes(`jld:${suite}`) || outcomes.length !== 1 ||
          typeof entry.input !== 'string' || (outcomes[0] === 'jld:PositiveEvaluationTest' && typeof entry.expect !== 'string') ||
          (outcomes[0] === 'jld:NegativeEvaluationTest' && typeof entry.expectErrorCode !== 'string') ||
          (outcomes[0] === 'jld:PositiveSyntaxTest' && suite === 'FromRDFTest') ||
          (suite === 'FrameTest' && typeof entry.frame !== 'string')) throw new Error(`invalid JSON-LD test entry ${id} in ${path}`);
      ids.set(id, JSON.stringify(entry));
      return [{ ...entry, id: `${name}${id}`, types, mirror: root, base }];
    });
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

function scoreFromRdf(c, option) {
  const negative = c.types.includes('jld:NegativeEvaluationTest');
  const quads = parseRdf(readFileSync(join(c.mirror, 'tests', c.input), 'utf8'), { format: 'n-quads', scope: 'input' }).quads;
  let output;
  try {
    output = JSON.parse(writeRdf(quads, { format: 'json-ld', useNativeTypes: option.useNativeTypes, useRdfType: option.useRdfType,
      rdfDirection: option.rdfDirection, processingMode: option.processingMode ?? option.specVersion ?? 'json-ld-1.1' }));
  } catch (error) {
    return negative && error.message.includes(c.expectErrorCode) ? { status: 'passed' } : { status: 'failed', message: error.message };
  }
  if (negative) return { status: 'failed', message: `accepted, expected ${c.expectErrorCode}` };
  const expected = JSON.parse(readFileSync(join(c.mirror, 'tests', c.expect), 'utf8'));
  return canonical(output) === canonical(expected) ? { status: 'passed' } : { status: 'failed', message: 'the document differs from the expected one' };
}

// Generalized N-Quads, for the cases that produce them: one quad a line.
function generalized(text) {
  const st = (name, ...args) => new Struct(name, args);
  const term = (token) => {
    if (token.startsWith('<')) return st('iri', token.slice(1, -1));
    if (token.startsWith('_:')) return st('bnode', 'expected', token.slice(2));
    const [, value, lang, datatype] = /^("(?:[^"\\]|\\.)*")(?:@([\w-]+)|\^\^<([^>]*)>)?$/.exec(token);
    return lang ? st('literal', JSON.parse(value), st('lang', lang.toLowerCase())) : literalOf(JSON.parse(value), datatype ?? 'http://www.w3.org/2001/XMLSchema#string');
  };
  return text.split('\n').filter((line) => line.trim()).map((line) => {
    const tokens = line.match(/<[^>]*>|_:\S+|"(?:[^"\\]|\\.)*"(?:@[\w-]+|\^\^<[^>]*>)?/g).map(term);
    return [...tokens.slice(0, 3), tokens[3] ?? 'default_graph'];
  });
}

// The JSON-LD document of a case's input: an HTML page's script, by the
// fragment of its URL, with the base its base element sets.
function inputDocument(c, option, url) {
  const [path, fragment] = c.input.split('#');
  const text = readFileSync(join(c.mirror, 'tests', path), 'utf8');
  if (!path.endsWith('.html')) return { input: text, base: option.base ?? url };
  // toRdf() extracts every script unless told otherwise; the other methods, the first.
  const all = option.extractAllScripts ?? c.types.includes('jld:ToRDFTest');
  const { document, base } = htmlJsonLd(text, { extractAllScripts: all, fragment: fragment ?? null });
  const documentBase = option.base ?? url.replace(/#.*$/, '');
  return { input: document, base: base === null ? documentBase : resolveIriRef(base, documentBase) };
}

// The expanded, compacted, flattened or framed form of a case's input.
function form(c, input, options) {
  const read = (path) => JSON.parse(readFileSync(join(c.mirror, 'tests', path), 'utf8'));
  if (c.types.includes('jld:ExpandTest')) return jsonLdExpand(input, options);
  if (c.types.includes('jld:CompactTest')) return jsonLdCompact(input, read(c.context), options);
  if (c.types.includes('jld:FlattenTest')) return jsonLdFlatten(input, c.context ? read(c.context) : null, options);
  return jsonLdFrame(input, read(c.frame), options);
}

// 'passed' or 'failed', with a message for a failure.
export function scoreJsonLdCase(c) {
  const option = c.option ?? {};
  if (c.types.includes('jld:FromRDFTest')) return scoreFromRdf(c, option);
  const file = (path) => join(c.mirror, 'tests', path);
  const url = `${c.base}tests/${c.input}`;
  const loadDocument = (iri) => {
    const path = iri.startsWith(c.base) ? join(c.mirror, iri.slice(c.base.length).replace(/#.*$/, '')) : null;
    if (!path || !existsSync(path)) throw new Error(`no document ${iri}`);
    return { document: readFileSync(path, 'utf8'), documentUrl: iri };
  };
  const processingMode = option.processingMode ?? option.specVersion ?? 'json-ld-1.1';
  const negative = c.types.includes('jld:NegativeEvaluationTest');
  let input, base;
  try {
    ({ input, base } = inputDocument(c, option, url));
  } catch (error) {
    if (negative && error.code === c.expectErrorCode) return { status: 'passed' };
    return { status: 'failed', message: `${error.code ?? error.message}${negative ? `, expected ${c.expectErrorCode}` : ''}` };
  }
  const options = { base, processingMode, rdfDirection: option.rdfDirection,
    produceGeneralizedRdf: option.produceGeneralizedRdf ?? false, compactArrays: option.compactArrays, compactToRelative: option.compactToRelative,
    omitGraph: option.omitGraph, ordered: option.ordered,
    expandContext: option.expandContext ? `${c.base}tests/${option.expandContext}` : undefined, loadDocument };
  if (!c.types.includes('jld:ToRDFTest')) {
    let output;
    try {
      output = form(c, input, options);
    } catch (error) {
      if (negative && error.code === c.expectErrorCode) return { status: 'passed' };
      return { status: 'failed', message: `${error.code ?? error.message}${negative ? `, expected ${c.expectErrorCode}` : ''}` };
    }
    if (negative) return { status: 'failed', message: `accepted, expected ${c.expectErrorCode}` };
    const expected = JSON.parse(readFileSync(file(c.expect), 'utf8'));
    return canonical(output) === canonical(expected) ? { status: 'passed' } : { status: 'failed', message: 'the document differs from the expected one' };
  }
  const text = typeof input === 'string' ? input : JSON.stringify(input);
  let actual;
  try {
    actual = parseRdf(text, { format: 'json-ld', scope: 'actual', ...options }).quads;
  } catch {
    // The error code, which the message of parseRdf does not keep apart.
    let code = null;
    try { jsonLdToRdf(text, options); } catch (error) { code = error.code ?? error.message; }
    if (negative && code === c.expectErrorCode) return { status: 'passed' };
    return { status: 'failed', message: `${code}${negative ? `, expected ${c.expectErrorCode}` : ''}` };
  }
  if (negative) return { status: 'failed', message: `accepted, expected ${c.expectErrorCode}` };
  if (!c.types.includes('jld:PositiveEvaluationTest')) return { status: 'passed' };
  const expectedText = readFileSync(file(c.expect), 'utf8');
  const expected = option.produceGeneralizedRdf ? generalized(expectedText) : parseRdf(expectedText, { format: 'n-quads', scope: 'expected' }).quads;
  return isomorphic(actual, expected) ? { status: 'passed' } : { status: 'failed', message: 'the dataset differs from the expected one' };
}
