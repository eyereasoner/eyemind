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
import { EyemindError } from '../src/terms.js';
import { manifestEntries, mirroredPath, MF, RDF, uri } from './manifest.js';
import { cachePaths } from '../tools/test-cache.js';

export const CANON_SOURCE = 'https://github.com/w3c/rdf-canon';
export const CANON_PATH = 'tests';
const BASE = 'https://w3c.github.io/rdf-canon/tests/';
const RDFC = 'https://w3c.github.io/rdf-canon/tests/vocab#';

export function canonCases({ mirror = cachePaths().canon } = {}) {
  const root = join(mirror, CANON_PATH);
  const local = (url) => mirroredPath(root, BASE, url);
  return manifestEntries([`${BASE}manifest.ttl`], local).map(({ entry, id, objects, one }) => {
    const type = uri(one(entry, RDF + 'type'));
    if (!['RDFC10EvalTest', 'RDFC10MapTest', 'RDFC10NegativeEvalTest'].some((name) => type === RDFC + name)) {
      throw new Error(`unsupported RDF canonicalization test type: ${type}`);
    }
    const result = type === RDFC + 'RDFC10NegativeEvalTest' ? null : local(uri(one(entry, MF + 'result')));
    return { id, name: objects(entry, MF + 'name')[0]?.args[0] ?? id, type: type.slice(RDFC.length),
      hash: (objects(entry, RDFC + 'hashAlgorithm')[0]?.args[0] ?? 'SHA256').toLowerCase(),
      action: local(uri(one(entry, MF + 'action'))), result };
  });
}

// { status: 'passed' } or { status: 'failed', message }.
export function scoreCanonCase(c) {
  let quads;
  try {
    quads = parseRdf(readFileSync(c.action, 'utf8'), { format: 'n-quads', scope: 'input' }).quads;
  } catch (error) {
    return { status: 'failed', message: `test harness: ${error.message}` };
  }
  let canonical;
  try {
    canonical = canonicalize(quads, { hash: c.hash });
  } catch (error) {
    return c.type === 'RDFC10NegativeEvalTest' && error instanceof EyemindError && error.message.startsWith('RDFC-1.0 stopped:') ? { status: 'passed' } : { status: 'failed', message: error.message };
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
