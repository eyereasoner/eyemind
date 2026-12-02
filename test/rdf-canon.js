// The W3C RDF Dataset Canonicalization tests (w3c/rdf-canon, tests/): an
// evaluation test canonicalizes its N-Quads with RDFC-1.0, and the text must
// be its result's; a map test compares the canonical identifiers issued for
// the input's blank node labels with its JSON result; a negative test is a
// poison graph, which must stop at the work limit. A test may name SHA-384
// as its hash. Any wrong result fails.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseRdf } from '../src/rdf.js';
import { canonicalize } from '../src/rdfc.js';
import { write } from '../src/writer.js';
import { cachePaths } from '../tools/test-cache.js';

export const CANON_SOURCE = 'https://github.com/w3c/rdf-canon';
export const CANON_PATH = 'tests';
const BASE = 'https://w3c.github.io/rdf-canon/tests/';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const MF = 'http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#';
const RDFC = 'https://w3c.github.io/rdf-canon/tests/vocab#';

export function canonCases({ mirror = cachePaths().canon } = {}) {
  const root = join(mirror, CANON_PATH);
  const { quads } = parseRdf(readFileSync(join(root, 'manifest.ttl'), 'utf8'), { format: 'turtle', base: `${BASE}manifest` });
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
  const local = (t) => (t ? join(root, t.args[0].slice(BASE.length)) : null);
  return quads.filter((q) => q[1].args[0] === `${MF}entries`).flatMap((q) => list(q[2])).map((entry) => ({
    id: entry.args[0],
    name: objects(entry, `${MF}name`)[0]?.args[0] ?? entry.args[0],
    type: objects(entry, `${RDF}type`)[0].args[0].slice(RDFC.length),
    hash: (objects(entry, `${RDFC}hashAlgorithm`)[0]?.args[0] ?? 'SHA256').toLowerCase(),
    action: local(objects(entry, `${MF}action`)[0]),
    result: local(objects(entry, `${MF}result`)[0]),
  }));
}

// { status: 'passed' } or { status: 'failed', message }.
export function scoreCanonCase(c) {
  let canonical;
  try {
    canonical = canonicalize(parseRdf(readFileSync(c.action, 'utf8'), { format: 'n-quads', scope: 'input' }).quads, { hash: c.hash });
  } catch (error) {
    return c.type === 'RDFC10NegativeEvalTest' ? { status: 'passed' } : { status: 'failed', message: error.message };
  }
  if (c.type === 'RDFC10NegativeEvalTest') return { status: 'failed', message: 'the poison graph was canonicalized, not stopped' };
  const expected = readFileSync(c.result, 'utf8');
  if (c.type === 'RDFC10EvalTest') {
    return canonical.nquads === expected ? { status: 'passed' } : { status: 'failed', message: `the canonical N-Quads differ\nexpected:\n${expected}actual:\n${canonical.nquads}` };
  }
  // The input's blank node labels, the second argument of bnode(Scope, Label).
  const issued = Object.fromEntries([...canonical.issued].map(([id, c14n]) => [/^bnode\('input', '(.*)'\)$/.exec(id)[1], c14n]));
  const sorted = (map) => JSON.stringify(Object.entries(map).sort(([a], [b]) => (a < b ? -1 : 1)));
  return sorted(issued) === sorted(JSON.parse(expected)) ? { status: 'passed' }
    : { status: 'failed', message: `the issued identifiers differ: ${sorted(issued)}, not ${sorted(JSON.parse(expected))}` };
}
