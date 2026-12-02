// The W3C SPARQL query tests (w3c/rdf-tests, sparql/): the SPARQL 1.0 query
// tests, the SPARQL 1.1 query tests and the SPARQL 1.2 tests, from
// .cache/w3c/sparql-tests, with the CSV, TSV and JSON result format tests.
// Protocol and service description tests need an HTTP endpoint, and the
// entailment regime tests reasoning eyemind's queries do not do; they are
// left out. The update tests are scored by sparql-update.js.
//
// A syntax test parses its query, which must succeed or, for a negative
// test, fail. An evaluation test runs its query over its dataset, qt:data in
// the default graph and each qt:graphData as a named graph, and compares the
// answer with its result: SELECT rows as a bag, ASK's boolean, CONSTRUCT's
// graph, each up to the renaming of blank nodes. A query using what eyemind
// does not support yet is unsupported, not failed.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { COMPILED_LIMITS, run } from '../src/engine.js';
import { neutralTerms, parseRdf, rdfFormat, writeRdf } from '../src/rdf.js';
import { compileSparql, loadSparql, sparqlResult, SparqlUnsupported, writeRows, writeSparql } from '../src/sparql.js';
import { parseQuery } from '../src/sparql-parser.js';
import { SrlError } from '../src/srl.js';
import { SyntaxErrorWithLocation } from '../src/srl-tokenizer.js';
import { parseXml } from '../src/xml.js';
import { write } from '../src/writer.js';
import { Struct } from '../src/terms.js';
import { W3C_BASE, isomorphic } from './w3c.js';
import { cachePaths } from '../tools/test-cache.js';

const SPARQL10 = ['basic', 'triple-match', 'open-world', 'algebra', 'bnode-coreference', 'optional', 'optional-filter', 'graph', 'dataset',
  'type-promotion', 'cast', 'boolean-effective-value', 'bound', 'expr-builtin', 'expr-ops', 'expr-equals', 'regex', 'i18n', 'construct', 'ask',
  'distinct', 'sort', 'solution-seq', 'reduced', 'syntax-sparql1', 'syntax-sparql2', 'syntax-sparql3', 'syntax-sparql4', 'syntax-sparql5'];
const SPARQL11 = ['aggregates', 'bind', 'bindings', 'cast', 'construct', 'exists', 'functions', 'grouping', 'negation', 'project-expression',
  'property-path', 'service', 'subquery', 'syntax-query', 'syntax-fed', 'csv-tsv-res', 'json-res'];
const SPARQL12 = ['grouping', 'codepoint-escapes', 'syntax-triple-terms-negative', 'syntax-triple-terms-positive', 'eval-triple-terms',
  'expression', 'lang-basedir', 'rdf11', 'version', 'syntax'];
export const SPARQL_MANIFESTS = [
  ...SPARQL10.map((dir) => `sparql/sparql10/${dir}/manifest.ttl`),
  ...SPARQL11.map((dir) => `sparql/sparql11/${dir}/manifest.ttl`),
  ...SPARQL12.map((dir) => `sparql/sparql12/${dir}/manifest.ttl`),
].map((path) => W3C_BASE + path);
const UPDATE11 = ['add', 'basic-update', 'clear', 'copy', 'delete-data', 'delete-insert', 'delete-where', 'delete', 'drop', 'move',
  'syntax-update-1', 'syntax-update-2', 'update-silent'];
export const SPARQL_UPDATE_MANIFESTS = [
  ...UPDATE11.map((dir) => `sparql/sparql11/${dir}/manifest.ttl`),
  ...SPARQL12.map((dir) => `sparql/sparql12/${dir}/manifest.ttl`),
].map((path) => W3C_BASE + path);

const MF = 'http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#';
const QT = 'http://www.w3.org/2001/sw/DataAccess/tests/test-query#';
const DAWGT = 'http://www.w3.org/2001/sw/DataAccess/tests/test-dawg#';
const RS = 'http://www.w3.org/2001/sw/DataAccess/tests/result-set#';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const XSD = 'http://www.w3.org/2001/XMLSchema#';
const QUERY_TYPES = new Set(['QueryEvaluationTest', 'CSVResultFormatTest', 'PositiveSyntaxTest', 'PositiveSyntaxTest11', 'NegativeSyntaxTest', 'NegativeSyntaxTest11']);

// Read the selected types in manifest entry order.
export function sparqlManifestEntries(manifests, types, mirror = cachePaths().sparql, base = W3C_BASE) {
  const local = (url) => join(mirror, ...url.slice(base.length).replace(/#.*$/, '').split('/'));
  return manifests.flatMap((manifest) => {
    const { quads } = parseRdf(readFileSync(local(manifest), 'utf8'), { format: 'turtle', base: manifest });
    const index = new Map();
    for (const [s, p, o] of quads) {
      const k = `${write(s)} ${p.args[0]}`;
      if (!index.has(k)) index.set(k, []);
      index.get(k).push(o);
    }
    const objects = (s, p) => index.get(`${write(s)} ${p}`) ?? [];
    const list = (head) => {
      const items = [];
      for (let node = head; node && !(node.name === 'iri' && node.args[0] === `${RDF}nil`); node = objects(node, `${RDF}rest`)[0]) items.push(objects(node, `${RDF}first`)[0]);
      return items;
    };
    const entries = quads.filter((quad) => quad[1].args[0] === `${MF}entries`).flatMap((quad) => list(quad[2]));
    return entries.flatMap((entry) => {
      const type = objects(entry, `${RDF}type`).map((t) => t.args[0]).find((t) => t.startsWith(MF))?.slice(MF.length);
      if (!types.has(type)) return [];
      const approval = objects(entry, `${DAWGT}approval`)[0]?.args[0] ?? '';
      if (/Withdrawn|Rejected/.test(approval)) return [];
      const action = objects(entry, `${MF}action`)[0];
      const iri = (t) => t.args[0];
      return [{ id: entry.args[0], name: objects(entry, `${MF}name`)[0]?.args[0] ?? entry.args[0], type, manifest,
        action, expected: objects(entry, `${MF}result`)[0], iri, local, objects }];
    });
  });
}

export function sparqlCases({ mirror, manifests = SPARQL_MANIFESTS, base } = {}) {
  return sparqlManifestEntries(manifests, QUERY_TYPES, mirror, base).map(
    ({ action, expected, iri, local, objects, id, name, type, manifest }) => {
      const syntax = type.includes('Syntax');
      return {
        id, name, type, manifest,
        query: syntax ? iri(action) : iri(objects(action, `${QT}query`)[0]),
        data: syntax ? [] : objects(action, `${QT}data`).map(iri),
        graphData: syntax ? [] : objects(action, `${QT}graphData`).map(iri),
        // The SPARQL CDT suite's data made by a CONSTRUCT query and written
        // in a format: { query, format }.
        constructData: syntax ? null : objects(action, `${QT}constructDataFile`).map((d) =>
          ({ query: iri(objects(d, `${QT}query`)[0]), format: objects(d, `${QT}format`)[0].args[0] }))[0] ?? null,
        // The data of each endpoint SERVICE names: { endpoint, data }.
        services: syntax ? [] : objects(action, `${QT}serviceData`).map((d) =>
          ({ endpoint: iri(objects(d, `${QT}endpoint`)[0]), data: objects(d, `${QT}data`).map(iri) })),
        result: expected ? iri(expected) : null,
        local,
      };
    });
}

// 'passed', 'unsupported' or 'failed', with a message unless it passed.
export function scoreSparqlCase(c) {
  const read = (url) => readFileSync(c.local(url), 'utf8');
  let query;
  try {
    query = read(c.query);
  } catch (error) {
    return { status: 'failed', message: `test harness: ${error.message}` };
  }
  if (c.type.startsWith('Negative')) {
    try {
      // Check syntax and static restrictions without resolving FROM documents.
      compileSparql(query, { base: c.query, filename: c.query, facts: false });
    } catch (error) {
      if (error instanceof SparqlUnsupported) return { status: 'unsupported', message: error.message };
      if (error instanceof SyntaxErrorWithLocation || error instanceof SrlError) return { status: 'passed' };
      return { status: 'failed', message: error.message };
    }
    return { status: 'failed', message: 'the query was read, not refused' };
  }
  if (c.type.startsWith('Positive')) {
    try {
      parseQuery(query, { base: c.query, filename: c.query });
      return { status: 'passed' };
    } catch (error) {
      return { status: 'failed', message: error.message };
    }
  }
  let compiled;
  try {
    const data = [
      ...c.data.flatMap((url) => parseRdf(read(url), { format: rdfFormat(url) ?? 'turtle', base: url, scope: url }).quads),
      ...c.graphData.flatMap((url) => parseRdf(read(url), { format: rdfFormat(url) ?? 'turtle', base: url, scope: url }).quads
        .map(([s, p, o]) => [s, p, o, new Struct('iri', [url])])),
    ];
    if (c.constructData) data.push(...constructed(c.constructData, read));
    // FROM and FROM NAMED read the suite's documents.
    const load = (url) => parseRdf(read(url), { format: rdfFormat(url) ?? 'turtle', base: url, scope: url }).quads;
    compiled = loadSparql(query, { base: c.query, filename: c.query, data, load, service: service(c.services, read) });
  } catch (error) {
    return error instanceof SparqlUnsupported ? { status: 'unsupported', message: error.message } : { status: 'failed', message: error.message };
  }
  let result;
  try {
    result = run(compiled.nativeProgram, COMPILED_LIMITS);
  } catch (error) {
    return { status: 'failed', message: error.message };
  }
  const answer = sparqlResult(compiled.query, result);
  if (c.result === null) return { status: 'failed', message: 'the test has no result' };
  if (answer.form === 'construct') {
    const expected = parseRdf(read(c.result), { format: rdfFormat(c.result) ?? 'turtle', base: c.result, scope: c.result }).quads;
    return isomorphic(answer.quads, expected) ? { status: 'passed' } : { status: 'failed', message: 'the graph differs from the expected one' };
  }
  const expected = readResults(read(c.result), c.result);
  if (answer.form === 'ask') {
    return expected.boolean === answer.boolean ? { status: 'passed' } : { status: 'failed', message: `ASK gave ${answer.boolean}, not ${expected.boolean}` };
  }
  const values = neutralTerms(answer.rows.flat().filter((t) => t !== 'undef'));
  let k = 0;
  const rows = answer.rows.map((row) => row.map((t) => (t === 'undef' ? null : values[k++])));
  // The rows as eyemind writes them in the result's format, read back.
  const format = { srj: 'sparql-json', srx: 'sparql-xml', tsv: 'tsv', csv: 'csv' }[/\.(\w+)$/.exec(c.result)[1]];
  const written = format ? readResults(writeRows(answer.names, rows, format), c.result) : null;
  if (written && written.names && expected.names && written.names.join() !== expected.names.join()) {
    return { status: 'failed', message: `the header names ${written.names.join(', ')}, not ${expected.names.join(', ')}` };
  }
  const actual = written?.rows ?? rows.map((row) => Object.fromEntries(answer.names.flatMap((name, i) => (row[i] ? [[name, termKey(row[i])]] : []))));
  // With ORDER BY, the variables it orders by must also follow the order of
  // the expected rows, as SPARQL JSON and XML results keep it.
  const keys = compiled.query.orderBy.filter((o) => o.expr.type === 'var').map((o) => o.expr.name);
  const order = (rows) => rows.map((row) => keys.map((k) => row[k] ?? '').join(' ')).filter((key) => !key.includes('_:'));
  if (keys.length && /\.sr[jx]$/.test(c.result) && sameRows(actual, expected.rows) && order(actual).join('\n') !== order(expected.rows).join('\n')) {
    return { status: 'failed', message: `the rows are not in the expected order of ${keys.map((k) => `?${k}`).join(', ')}` };
  }
  if (sameRows(actual, expected.rows)) return { status: 'passed' };
  // The rows of one bag the other lacks, blank nodes aside.
  const show = (row) => Object.keys(row).sort().map((name) => `?${name}=${row[name]}`).join(' ');
  const less = (a, b) => {
    const left = b.map(show);
    return a.map(show).filter((row) => {
      const at = left.indexOf(row);
      if (at < 0) return true;
      left.splice(at, 1);
      return false;
    });
  };
  return { status: 'failed', message: `the rows differ from the expected ones; missing: ${less(expected.rows, actual).slice(0, 4).join(' | ') || 'none'}; ` +
    `extra: ${less(actual, expected.rows).slice(0, 4).join(' | ') || 'none'}` };
}

// An endpoint of the suite: SERVICE's query run over the endpoint's data,
// answered as SPARQL JSON results; an endpoint without data fails. An
// endpoint reaches the suite's other endpoints, for a nested SERVICE.
function service(services, read) {
  return function answer(endpoint, query) {
    const found = services?.find((s) => s.endpoint === endpoint);
    if (!found) throw new Error(`no data for the endpoint <${endpoint}>`);
    const data = found.data.flatMap((url) => parseRdf(read(url), { format: rdfFormat(url) ?? 'turtle', base: url, scope: `${endpoint} ${url}` }).quads);
    const compiled = loadSparql(query, { base: endpoint, data, service: answer });
    return writeSparql(compiled.query, run(compiled.nativeProgram, COMPILED_LIMITS), { format: 'sparql' });
  };
}

// The graph a CONSTRUCT query makes, written in a format and read back.
const FORMATS = { 'text/turtle': 'turtle', 'application/n-triples': 'n-triples', 'application/rdf+xml': 'rdf-xml' };
function constructed({ query, format }, read) {
  const compiled = loadSparql(read(query), { base: query, filename: query });
  const answer = sparqlResult(compiled.query, run(compiled.nativeProgram, COMPILED_LIMITS));
  const text = writeRdf(answer.quads, { format: FORMATS[format] });
  return parseRdf(text, { format: FORMATS[format], base: query, scope: `${query}#constructed` }).quads;
}

// A numeric literal's value as text, so that results compare by value
// within a datatype: "-3"^^xsd:decimal and "-3.0"^^xsd:decimal are equal.
function numericValue(lexical, datatype) {
  const text = lexical.trim();
  if (datatype === `${XSD}double` || datatype === `${XSD}float`) {
    if (/^[+-]?INF$|^NaN$/.test(text)) return text.replace(/^\+/, '');
    return /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(text) ? String(Number(text)) : null;
  }
  const m = /^([+-]?)(\d*)(?:\.(\d*))?$/.exec(text);
  if (!m || !(m[2] || m[3])) return null;
  const whole = m[2].replace(/^0+(?=\d)/, '') || '0', fraction = (m[3] ?? '').replace(/0+$/, '');
  const sign = m[1] === '-' && (/[1-9]/.test(whole) || fraction) ? '-' : '';
  return `${sign}${whole}${fraction ? `.${fraction}` : ''}`;
}
const NUMERIC = new Set(['decimal', 'double', 'float', 'integer', 'int', 'long', 'short', 'byte', 'nonNegativeInteger', 'positiveInteger',
  'nonPositiveInteger', 'negativeInteger', 'unsignedLong', 'unsignedInt', 'unsignedShort', 'unsignedByte'].map((t) => `${XSD}${t}`));

// A neutral term as a comparable key; a blank node keeps its label after _:.
function termKey(t) {
  if (t.termType === 'iri') return `<${t.value}>`;
  if (t.termType === 'blank') return `_:${t.value}`;
  if (t.termType === 'triple') return `<<(${termKey(t.subject)} ${termKey(t.predicate)} ${termKey(t.object)})>>`;
  if (t.language) return `${JSON.stringify(t.value)}@${t.language.toLowerCase()}${t.direction ? `--${t.direction}` : ''}`;
  const datatype = t.datatype ?? `${XSD}string`;
  const value = NUMERIC.has(datatype) ? numericValue(t.value, datatype) : null;
  return `${JSON.stringify(value ?? t.value)}^^<${datatype}>`;
}

// Expected results: { boolean } or { rows }, rows as objects of term keys,
// and for TSV and CSV the header's { names }; a CSV field is its own key.
function readResults(text, url) {
  if (/\.tsv$/.test(url)) {
    const [header, ...lines] = text.replace(/\r?\n$/, '').split(/\r?\n/);
    const names = header.split('\t').map((n) => n.replace(/^\?/, ''));
    // A field is a term in Turtle: read it as the object of a triple.
    const term = (field) => neutralTerms([parseRdf(`<x:s> <x:p> ${field} .`, { format: 'turtle', scope: url }).quads[0][2]])[0];
    return { names, rows: lines.map((line) => Object.fromEntries(line.split('\t').flatMap((field, i) => (field === '' ? [] : [[names[i], termKey(term(field))]])))) };
  }
  if (/\.csv$/.test(url)) {
    const [names, ...records] = readCsv(text);
    return { names, rows: records.map((record) => Object.fromEntries(record.flatMap((field, i) => (field === '' ? [] : [[names[i], field]])))) };
  }
  if (/\.srj$/.test(url)) {
    const json = JSON.parse(text);
    if ('boolean' in json) return { boolean: json.boolean };
    const term = (b) => {
      if (b.type === 'uri') return { termType: 'iri', value: b.value };
      if (b.type === 'bnode') return { termType: 'blank', value: b.value };
      if (b.type === 'triple') return { termType: 'triple', subject: term(b.value.subject), predicate: term(b.value.predicate), object: term(b.value.object) };
      return { termType: 'literal', value: b.value, datatype: b.datatype ?? `${XSD}string`, language: b['xml:lang'] ?? null, direction: b['its:dir'] ?? null };
    };
    return { rows: json.results.bindings.map((row) => Object.fromEntries(Object.entries(row).map(([name, b]) => [name, termKey(term(b))]))) };
  }
  if (/\.srx$/.test(url)) {
    const root = parseXml(text);
    const elements = (node) => node.children.filter((n) => n.type === 'element');
    const textOf = (node) => node.children.filter((n) => n.type === 'text').map((n) => n.value ?? n.text ?? '').join('');
    const attr = (node, local) => node.attrs.find((a) => a.local === local)?.value ?? null;
    const boolean = elements(root).find((n) => n.local === 'boolean');
    if (boolean) return { boolean: textOf(boolean).trim() === 'true' };
    const term = (node) => {
      if (node.local === 'uri') return { termType: 'iri', value: textOf(node) };
      if (node.local === 'bnode') return { termType: 'blank', value: textOf(node) };
      if (node.local === 'triple') {
        const part = (local) => term(elements(elements(node).find((n) => n.local === local))[0]);
        return { termType: 'triple', subject: part('subject'), predicate: part('predicate'), object: part('object') };
      }
      return { termType: 'literal', value: textOf(node), datatype: attr(node, 'datatype') ?? `${XSD}string`, language: attr(node, 'lang'), direction: attr(node, 'dir') };
    };
    const results = elements(root).find((n) => n.local === 'results');
    return { rows: elements(results).map((result) => Object.fromEntries(elements(result)
      .map((binding) => [attr(binding, 'name'), termKey(term(elements(binding)[0]))]))) };
  }
  // The result-set vocabulary, in Turtle or RDF/XML.
  const { quads } = parseRdf(text, { format: rdfFormat(url) ?? 'turtle', base: url, scope: url });
  const objects = (s, p) => quads.filter((quad) => write(quad[0]) === write(s) && quad[1].args[0] === p).map((quad) => quad[2]);
  const set = quads.find((quad) => quad[1].args[0] === `${RDF}type` && quad[2].args?.[0] === `${RS}ResultSet`)?.[0];
  const boolean = objects(set, `${RS}boolean`)[0];
  if (boolean !== undefined) return { boolean: boolean.args[0] === 'true' };
  const neutral = (t) => neutralTerms([t])[0];
  return { rows: objects(set, `${RS}solution`).map((solution) => Object.fromEntries(objects(solution, `${RS}binding`)
    .map((binding) => [objects(binding, `${RS}variable`)[0].args[0], termKey(neutral(objects(binding, `${RS}value`)[0]))]))) };
}

// The records of CSV text, quoted fields and CRLF or LF line ends alike.
function readCsv(text) {
  const records = [];
  let record = [], field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') field += c, i++;
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') record.push(field), field = '';
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      record.push(field), records.push(record), record = [], field = '';
    } else field += c;
  }
  if (field !== '' || record.length) record.push(field), records.push(record);
  return records;
}

// Two bags of rows, equal up to a bijection of blank node labels.
function sameRows(actual, expected) {
  if (actual.length !== expected.length) return false;
  const key = (row) => Object.keys(row).sort().map((name) => `${name}=${row[name]}`).join(' ');
  const blank = (row) => Object.values(row).some((v) => v.includes('_:'));
  const ground = (rows) => rows.filter((row) => !blank(row)).map(key).sort();
  const [ga, gb] = [ground(actual), ground(expected)];
  if (ga.length !== gb.length || ga.some((k, i) => k !== gb[i])) return false;
  const left = actual.filter(blank), right = expected.filter(blank);
  const used = new Array(right.length).fill(false);
  const forward = new Map(), backward = new Map();
  const labels = (v) => [...v.matchAll(/_:([^\s>)]+)/g)].map((m) => m[1]);
  const match = (i) => {
    if (i === left.length) return true;
    const a = left[i];
    for (let j = 0; j < right.length; j++) {
      if (used[j]) continue;
      const b = right[j];
      if (key(a).replace(/_:[^\s>)]+/g, '_') !== key(b).replace(/_:[^\s>)]+/g, '_')) continue;
      const added = [];
      let ok = true;
      for (const name of Object.keys(a)) {
        const [la, lb] = [labels(a[name]), labels(b[name])];
        for (let k = 0; ok && k < la.length; k++) {
          const [x, y] = [la[k], lb[k]];
          if (forward.has(x) || backward.has(y)) ok = forward.get(x) === y && backward.get(y) === x;
          else {
            forward.set(x, y);
            backward.set(y, x);
            added.push(x);
          }
        }
      }
      if (ok) {
        used[j] = true;
        if (match(i + 1)) return true;
        used[j] = false;
      }
      for (const x of added) {
        backward.delete(forward.get(x));
        forward.delete(x);
      }
    }
    return false;
  };
  return match(0);
}

// Score every case: { counts, failures }.
export function scoreSparql(options = {}) {
  const counts = { passed: 0, unsupported: 0, failed: 0 };
  const failures = [], unsupported = [];
  for (const c of sparqlCases(options)) {
    const { status, message } = scoreSparqlCase(c);
    counts[status]++;
    if (status === 'failed') failures.push({ id: c.id, message });
    if (status === 'unsupported') unsupported.push({ id: c.id, message });
  }
  return { counts, failures, unsupported };
}
