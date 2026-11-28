# W3C test reports

Every `npm test` invocation runs the cached W3C suites and writes:

- [w3c-rdf-earl.ttl](w3c-rdf-earl.ttl): RDF 1.1 and 1.2 Turtle, TriG,
  N-Triples and N-Quads syntax and evaluation cases.
- [w3c-sparql-rl-earl.ttl](w3c-sparql-rl-earl.ttl): SPARQL 1.2 RL syntax,
  well-formedness, stratification and evaluation cases.
- [w3c-shacl-earl.ttl](w3c-shacl-earl.ttl): SHACL 1.2 full-report coverage of
  the Core and node-expression groups.
- [w3c-sparql-earl.ttl](w3c-sparql-earl.ttl): the SPARQL 1.0, 1.1 and 1.2
  query syntax and evaluation cases; a query using what eyemind does not
  support yet is untested.

The [EARL](https://www.w3.org/TR/EARL10-Schema/) assertions use the original
manifest test identifiers and record the actual result, its diagnostic,
automatic test mode, the eyemind version and the run date. Negative syntax
cases pass when the input is rejected. Filtered runs refresh complete
reports too; they do not reuse results from an earlier run.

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

The SHACL report covers 173 Core cases and 284 node-expression cases at the
recorded revision. The separate inference-rule and SHACL-SPARQL groups are
outside the scored set. Within the scored groups, unsupported processor
requirements are untested and incorrect reports are failed.
`node tools/shacltests.js --strict` fails for any non-passing scored case.
See the [test summary](../REPORT.md) for the per-suite totals.
