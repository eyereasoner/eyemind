// The SPARQL CDTs test suite (awslabs/SPARQL-CDTs, tests/): query evaluation
// tests of the functions on cdt:List and cdt:Map literals, the FOLD
// aggregate, the UNFOLD operator, the extension of ORDER BY and the blank
// nodes of list and map literals. The manifests use the vocabulary of the
// W3C SPARQL tests, which test/sparql.js reads and scores, with one addition:
// qt:constructDataFile, data that a CONSTRUCT query makes and that is written
// in a format and read back. A wrong answer fails the run; a query using what
// eyemind does not support yet counts as unsupported.
import { join } from 'node:path';
import { cachePaths } from '../tools/test-cache.js';
import { scoreSparqlCase, sparqlCases } from './sparql.js';

export const CDTS_SOURCE = 'https://github.com/awslabs/SPARQL-CDTs';
export const CDTS_PATH = 'tests';
export const CDTS_BASE = 'https://w3id.org/awslabs/neptune/SPARQL-CDTs/tests/';
export const CDTS_MANIFESTS = ['list-functions', 'map-functions', 'fold', 'unfold', 'orderby', 'bnodes']
  .map((dir) => `${CDTS_BASE}${dir}/manifest.ttl`);

export function cdtsCases({ mirror = cachePaths().cdts } = {}) {
  // The upstream ORDER BY manifest lists order-map-03 twice.
  return sparqlCases({ mirror: join(mirror, CDTS_PATH), manifests: CDTS_MANIFESTS, base: CDTS_BASE, allowRepeatedEntries: true });
}

export const scoreCdtsCase = scoreSparqlCase;
