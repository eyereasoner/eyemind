// Patrick Hochstenbach's SPARQL 1.2 RL tests (phochste/srltests, tests/),
// many of them ported from notation3tests, from .cache/srltests. They use the
// vocabulary of the W3C SPARQL 1.2 RL tests, which test/w3c.js reads and
// runs, with one more type: a RulesNegativeEvalTest must run and give another
// inference graph than the one it names. The root manifest also includes the
// W3C suite, which a checkout links as spec/ and which is cached on its own.
// A wrong result fails the run.
import { readFileSync } from 'node:fs';
import { parseRdf } from '../src/rdf.js';
import { cachePaths } from '../tools/test-cache.js';
import { graph, mirroredPath, MF, uri } from './manifest.js';
import { readSparqlRlCases, runSparqlRlCase } from './w3c.js';

export const SRLTESTS_SOURCE = 'https://codeberg.org/phochste/srltests';
export const SRLTESTS_PATH = 'tests';
export const SRLTESTS_MANIFEST = 'manifest.ttl';
export const SRLTESTS_BASE = `${SRLTESTS_SOURCE}/raw/branch/main/`;

const localIn = (mirror) => (url) => mirroredPath(mirror, SRLTESTS_BASE, url);

export function srltestsCases({ mirror = cachePaths().srltests } = {}) {
  const local = localIn(mirror), root = SRLTESTS_BASE + SRLTESTS_MANIFEST;
  const { quads } = parseRdf(readFileSync(local(root), 'utf8'), { format: 'turtle', base: root, scope: root });
  const { list } = graph(quads);
  const included = quads.filter(([, p]) => uri(p) === `${MF}include`).flatMap(([, , head]) => list(head)).map(uri);
  const manifests = included.filter((url) => !url?.startsWith(`${SRLTESTS_BASE}spec/`));
  // Test IDs repeat from one manifest to another, so each is read on its own,
  // and a case is named by its rule file.
  return manifests.flatMap((manifest) => readSparqlRlCases([manifest], local))
    .map((c) => ({ ...c, id: (c.ruleset ?? c.action).slice(SRLTESTS_BASE.length) }));
}

export function scoreSrltestsCase(c, { mirror = cachePaths().srltests } = {}) {
  try {
    runSparqlRlCase(c, { local: localIn(mirror) });
    return { status: 'passed' };
  } catch (error) {
    return { status: 'failed', message: error?.message ?? String(error) };
  }
}
