# W3C test reports

Every `npm test` invocation runs the cached W3C suites and writes:

- [w3c-rdf-earl.ttl](w3c-rdf-earl.ttl): RDF 1.1 and 1.2 Turtle, TriG,
  N-Triples, N-Quads and RDF/XML syntax and evaluation cases, the RDF 1.2
  N-Triples and N-Quads canonicalization cases, and the RDF 1.1 and 1.2
  entailment cases.
- [w3c-sparql-rl-earl.ttl](w3c-sparql-rl-earl.ttl): SPARQL 1.2 RL syntax,
  well-formedness, stratification and evaluation cases, and the translation
  examples of the note "Translation of SPARQL-RL to SPARQL", under the IRIs
  of `sparql12-rl/example-translations/`, where they are published.
- [w3c-shacl-earl.ttl](w3c-shacl-earl.ttl): every SHACL 1.2 case, with
  complete validation reports compared; a case that needs what eyemind does
  not implement is untested.
- [w3c-sparql-earl.ttl](w3c-sparql-earl.ttl): the SPARQL 1.0, 1.1 and 1.2
  query cases and the SPARQL 1.1 and 1.2 Update syntax and evaluation cases.
  A case using an unsupported feature is untested.

The [EARL](https://www.w3.org/TR/EARL10-Schema/) assertions use the original
manifest test identifiers and record the actual result, its diagnostic,
automatic test mode and the run date. Negative syntax
cases pass when the input is rejected. Every `npm test` without `-k`, and
`npm test -- w3c`, refreshes complete reports; a run never reuses results
from an earlier one. A `-k` run leaves the reports alone.

Each report can be submitted to an implementation report as it is. The
document names its topic and maker and when it was issued. The tested
software is a `doap:Project`, `earl:TestSubject` and `earl:Software` with
its release, homepage, repository, issue tracker, license and language. Its
description names the suite and the commit it ran against, from
[upstream.json](../test/upstream.json). The assertor is the maintainer.

`node tools/submit-reports.js` submits the reports of the latest release:
after asking, it forks each repository under the account `gh` is logged in
to and opens one pull request there, unless that repository already holds
these reports. `--dry-run` prepares the branches and shows the pull requests
without forking or pushing; `--ref TAG` picks another release.

| Report | Repository | Path |
| --- | --- | --- |
| SHACL 1.2 | w3c/data-shapes | `shacl12-test-suite/reports/eyemind-shacl12-earl.ttl` |
| SPARQL 1.2 RL | w3c/data-shapes | `shacl12-test-suite/reports/sparql-rl/eyemind-sparql-rl-earl.ttl` |
| RDF 1.2, per syntax | w3c/rdf-tests | `rdf/rdf12/rdf-SYNTAX/reports/eyemind-rdf12-SYNTAX.ttl` |
| SPARQL 1.2 queries and Update | w3c/rdf-tests | `sparql/sparql12/reports/eyemind-sparql12.ttl` |

The RDF report is split by syntax into the RDF 1.2 tests of Turtle, TriG,
N-Triples, N-Quads and RDF/XML, and the SPARQL 1.2 report holds the tests
under `sparql/sparql12/`, as the reports of those folders do. The submitted
SPARQL 1.2 RL report holds the tests of the suite's root manifest, which the
Working Group's report page counts; the translation examples are not among
them.

The [upstream suites](../test/UPSTREAM.md) are downloaded into `.cache/` when
missing and reused on subsequent runs. `npm run sync` refreshes them.

Failed RDF, SPARQL RL, SPARQL query and SPARQL Update cases fail `npm test` and appear as
failed assertions in their reports. Broken harness resources and manifests
also fail the run.

## SPARQL query

The query report covers syntax and evaluation on RDF datasets from the
[manifest list and cached revision](../test/upstream.json). The selected
manifests cover local query evaluation, query syntax, federated queries,
whose `qt:serviceData` gives each endpoint's data, answered by eyemind as
SPARQL JSON results, and the CSV, TSV and JSON result formats. At that
revision all 1,106 cases pass; the entailment-regime manifest is outside
this report's scope. Every SELECT answer is written in its result's format
and read back, so the result writers are tested too. The implementation
tests exercise query proofs.

## SPARQL Update

The report includes the W3C SPARQL 1.1 Update language manifests and the
Update entries in the SPARQL 1.2 manifests. All 172 cases at the cached
revision pass. Evaluation cases compare the resulting RDF dataset up to
blank node renaming. Graph management cases also compare the named graphs
listed in the manifest, including empty graphs. HTTP protocol tests form a
separate W3C suite.

## SHACL

The SHACL report covers every case of the root manifest at the recorded
revision: all 173 Core, 284 node-expression, 100 SHACL-SPARQL, 48
inference-rule and 4 UI ordering cases pass. An incorrect report, inferred
graph or ordering is a failed case.
`node tools/shacltests.js --strict` fails for any non-passing case.
See the [test summary](../REPORT.md) for the per-suite totals.
