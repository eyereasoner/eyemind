# W3C test reports

Every `npm test` invocation runs the cached W3C suites and writes:

- [w3c-rdf-earl.ttl](w3c-rdf-earl.ttl): RDF 1.1 and 1.2 Turtle, TriG,
  N-Triples and N-Quads syntax and evaluation cases.
- [w3c-sparql-rl-earl.ttl](w3c-sparql-rl-earl.ttl): SPARQL 1.2 RL syntax,
  well-formedness, stratification and evaluation cases.
- [w3c-shacl-earl.ttl](w3c-shacl-earl.ttl): every SHACL 1.2 case, with
  complete validation reports compared; a case that needs what eyemind does
  not implement is untested.
- [w3c-sparql-earl.ttl](w3c-sparql-earl.ttl): the SPARQL 1.0, 1.1 and 1.2
  query syntax and evaluation cases; a query using what eyemind does not
  support yet is untested.

The [EARL](https://www.w3.org/TR/EARL10-Schema/) assertions use the original
manifest test identifiers and record the actual result, its diagnostic,
automatic test mode and the run date. Negative syntax
cases pass when the input is rejected. Filtered runs refresh complete
reports too; they do not reuse results from an earlier run.

Each report can be submitted to an implementation report as it is. The
document names its topic and maker and when it was issued. The tested
software is a `doap:Project`, `earl:TestSubject` and `earl:Software` with
its release, homepage, repository, issue tracker, license and language. Its
description names the suite and the commit it ran against, from
[upstream.json](../test/upstream.json). The assertor is the maintainer.
The SHACL report goes to the `shacl12-test-suite/reports/` folder of
w3c/data-shapes, and the SPARQL 1.2 RL report to its `reports/sparql-rl/`
folder.

The [upstream suites](../test/UPSTREAM.md) are downloaded into `.cache/` when
missing and reused on subsequent runs. `npm run sync` refreshes them.

Failed RDF, SPARQL RL and SPARQL query cases fail `npm test` and appear as
failed assertions in their reports. Broken harness resources and manifests
also fail the run.

## SPARQL query

The query report covers syntax and evaluation on RDF datasets from the
[manifest list and cached revision](../test/upstream.json). At that revision
all 1,085 cases pass. The selected manifests cover local query evaluation
and query syntax. The separate federation, entailment-regime and
result-format manifests are outside this report's scope. The implementation
tests exercise result serialization and query proofs.

## SHACL

The SHACL report covers every case of the root manifest at the recorded
revision: all 173 Core, 284 node-expression, 100 SHACL-SPARQL, 48
inference-rule and 4 UI ordering cases pass. An incorrect report, inferred
graph or ordering is a failed case.
`node tools/shacltests.js --strict` fails for any non-passing case.
See the [test summary](../REPORT.md) for the per-suite totals.
