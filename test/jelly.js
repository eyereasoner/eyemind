// The Jelly-RDF conformance tests (Jelly-RDF/jelly-protobuf, test/rdf): the
// "from Jelly" tests of Jelly-RDF 1.2 and of Jelly-RDF 1.0 and 1.1, which a
// Jelly-RDF 1.2 consumer reads, and the "to Jelly" tests of Jelly-RDF 1.2.
// A positive case passes when its statements equal the expected ones in
// order, up to a bijection of blank node labels, per message, per frame of a
// Jelly-RDF 1.1 stream, or for the whole stream; a negative case passes when
// it is refused. A "to Jelly" case writes the input with the given stream
// options, and reads the result back.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { readJelly, writeJelly } from '../src/jelly.js';
import { parseRdf } from '../src/rdf.js';
import { write } from '../src/writer.js';
import { cachePaths } from '../tools/test-cache.js';

export const JELLY_SOURCE = 'https://github.com/Jelly-RDF/jelly-protobuf';
export const JELLY_PATH = 'test/rdf';
export const JELLY_MANIFESTS = ['v1_2/from_jelly', 'v1_1/from_jelly', 'v1_2/to_jelly'];
const BASE = 'https://w3id.org/jelly/dev/tests/rdf/';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const MF = 'http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#';

export function jellyCases({ mirror = cachePaths().jelly } = {}) {
  const root = join(mirror, JELLY_PATH);
  return JELLY_MANIFESTS.flatMap((dir) => {
    const { quads } = parseRdf(readFileSync(join(root, dir, 'manifest.ttl'), 'utf8'), { format: 'turtle', base: `${BASE}${dir}/` });
    const index = new Map();
    const key = (s, p) => `${write(s)} ${p}`;
    for (const [s, p, o] of quads) {
      if (!index.has(key(s, p.args[0]))) index.set(key(s, p.args[0]), []);
      index.get(key(s, p.args[0])).push(o);
    }
    const objects = (s, p) => index.get(key(s, p)) ?? [];
    const list = (head) => {
      const out = [];
      for (let n = head; n && !(n.name === 'iri' && n.args[0] === `${RDF}nil`); n = objects(n, `${RDF}rest`)[0]) out.push(objects(n, `${RDF}first`)[0]);
      return out;
    };
    const local = (iri) => join(root, iri.args[0].slice(BASE.length));
    const files = (t) => (t === undefined ? [] : t.name === 'iri' ? [local(t)] : list(t).map(local));
    return quads.filter((q) => q[1].args[0] === `${MF}entries`).flatMap((q) => list(q[2])).map((entry) => ({
      id: entry.args[0].slice(BASE.length),
      kind: dir,
      negative: objects(entry, `${RDF}type`).some((t) => t.args[0].endsWith('#TestNegative')),
      action: files(objects(entry, `${MF}action`)[0]),
      result: files(objects(entry, `${MF}result`)[0]),
    }));
  });
}

// The text of an IRI or a literal of N-Triples: escapes, as JSON reads them,
// with \U escapes and raw control characters made \u ones.
const unescape = (text) => JSON.parse(`"${text.replace(/\\U([0-9A-Fa-f]{8})/g, (m, h) => [...String.fromCodePoint(parseInt(h, 16))]
  .map((c) => c.split('').map((u) => `\\u${u.charCodeAt(0).toString(16).padStart(4, '0')}`).join('')).join(''))
  .replace(/[\u0000-\u001f]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`)}"`);

// Generalized N-Quads with RDF 1.2 triple terms and RDF-star quoted triples,
// as neutral terms.
function readStatements(text) {
  const statements = [];
  for (const line of text.split('\n')) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    let at = 0;
    const space = () => { while (/\s/.test(line[at] ?? '')) at++; };
    const term = () => {
      space();
      if (line.startsWith('<<(', at) || line.startsWith('<<', at)) {
        const open = line.startsWith('<<(', at) ? '<<(' : '<<';
        at += open.length;
        const subject = term(), predicate = term(), object = term();
        space();
        const close = open === '<<(' ? ')>>' : '>>';
        if (!line.startsWith(close, at)) throw new Error(`expected ${close} in ${line}`);
        at += close.length;
        return { termType: 'triple', subject, predicate, object };
      }
      if (line[at] === '<') {
        const end = line.indexOf('>', at);
        const value = unescape(line.slice(at + 1, end));
        at = end + 1;
        return { termType: 'iri', value };
      }
      if (line.startsWith('_:', at)) {
        const m = /^_:\S+/.exec(line.slice(at))[0];
        at += m.length;
        return { termType: 'blank', value: m.slice(2) };
      }
      const m = /^"((?:[^"\\]|\\.)*)"(?:@([A-Za-z0-9-]+?)(?:--(ltr|rtl))?(?=[\s>)]|$)|\^\^<([^>]*)>)?/.exec(line.slice(at));
      if (!m) throw new Error(`cannot read a term at ${line.slice(at)}`);
      at += m[0].length;
      const value = unescape(m[1]);
      if (m[2]) return { termType: 'literal', value, language: m[2].toLowerCase(), direction: m[3] ?? null };
      return { termType: 'literal', value, datatype: m[4] ?? 'http://www.w3.org/2001/XMLSchema#string' };
    };
    const s = term(), p = term(), o = term();
    space();
    const g = line[at] === '.' ? null : term();
    statements.push([s, p, o, g]);
  }
  return statements;
}

// Equal statement lists: in order, under one bijection of blank node labels.
function equivalent(actual, expected) {
  if (actual.length !== expected.length) return false;
  const forward = new Map(), backward = new Map();
  const same = (a, b) => {
    if (!a || !b) return a === b;
    if (a.termType !== b.termType) return false;
    if (a.termType === 'blank') {
      if (forward.has(a.value) || backward.has(b.value)) return forward.get(a.value) === b.value && backward.get(b.value) === a.value;
      forward.set(a.value, b.value);
      backward.set(b.value, a.value);
      return true;
    }
    if (a.termType === 'triple') return same(a.subject, b.subject) && same(a.predicate, b.predicate) && same(a.object, b.object);
    return a.value === b.value && (a.datatype ?? null) === (b.datatype ?? null) && (a.language ?? null) === (b.language ?? null) && (a.direction ?? null) === (b.direction ?? null);
  };
  return actual.every((q, i) => q.every((t, k) => same(t, expected[i][k])));
}

// Each group, a message or a frame, with blank nodes of its own scope.
const groupsEquivalent = (groups, files) => groups.length === files.length && groups.every((g, i) => equivalent(g, readStatements(readFileSync(files[i], 'utf8'))));

// 'passed' or 'failed', with a message for a failure.
export function scoreJellyCase(c) {
  if (c.kind.endsWith('to_jelly')) return scoreToJelly(c);
  let read;
  try {
    read = readJelly(readFileSync(c.action[0]));
  } catch (error) {
    return c.negative ? { status: 'passed' } : { status: 'failed', message: error.message };
  }
  if (c.negative) return { status: 'failed', message: 'the stream was read, not refused' };
  // A Jelly-RDF 1.1 stream is compared frame by frame; in a FLAT stream of
  // Jelly-RDF 1.2 all frames are one scope.
  const groups = read.messages ?? (c.kind.startsWith('v1_1') ? read.frames : [read.statements]);
  if (c.kind.startsWith('v1_1') || read.messages) {
    return groupsEquivalent(groups, c.result) ? { status: 'passed' } : { status: 'failed', message: 'the statements differ from the expected ones' };
  }
  return equivalent(read.statements, readStatements(readFileSync(c.result[0], 'utf8'))) ? { status: 'passed' }
    : { status: 'failed', message: 'the statements differ from the expected ones' };
}

function scoreToJelly(c) {
  const options = readJelly(readFileSync(c.action[0])).options;
  const inputs = c.action.slice(1).map((path) => readStatements(readFileSync(path, 'utf8')));
  const messages = options.stream_type === 1;
  let bytes;
  try {
    bytes = writeJelly(messages ? inputs : inputs[0], {
      physicalType: options.physical_type === 2 ? 'quads' : 'triples', messages,
      rdfVersion: [null, '1.1', '1.2-basic', '1.2'][options.rdf_version ?? 0],
      maxNameTableSize: options.max_name_table_size ?? 0, maxPrefixTableSize: options.max_prefix_table_size ?? 0,
      maxDatatypeTableSize: options.max_datatype_table_size ?? 0,
    });
  } catch (error) {
    return c.negative ? { status: 'passed' } : { status: 'failed', message: error.message };
  }
  if (c.negative) return { status: 'failed', message: 'the input was written, not refused' };
  const back = readJelly(bytes);
  if (inputs.every((i) => !i.length) && !back.options) return { status: 'passed' };
  const fields = ['physical_type', 'stream_type', 'rdf_version', 'max_name_table_size', 'max_prefix_table_size', 'max_datatype_table_size', 'version'];
  const changed = fields.filter((f) => (back.options?.[f] ?? 0) !== (options[f] ?? 0));
  if (changed.length) return { status: 'failed', message: `the stream options differ in ${changed.join(', ')}` };
  const ok = messages ? back.messages.length === inputs.length && back.messages.every((m, i) => equivalent(m, inputs[i])) : equivalent(back.statements, inputs[0]);
  return ok ? { status: 'passed' } : { status: 'failed', message: 'reading the stream back gives other statements' };
}
