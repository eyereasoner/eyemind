# W3C test reports

[Test summary](../REPORT.md) · [SPARQL query](#sparql-query) ·
[SPARQL Update](#sparql-update) · [SHACL](#shacl) ·
[Submitting reports](#submitting-reports)

## Find a report

| Report | Coverage |
| --- | --- |
| [RDF](w3c-rdf-earl.ttl) | RDF 1.1 and 1.2 syntax, evaluation and entailment for Turtle, TriG, N-Triples, N-Quads and RDF/XML. Also covers RDF 1.2 N-Triples and N-Quads canonicalization. |
| [SPARQL RL](w3c-sparql-rl-earl.ttl) | SPARQL 1.2 RL syntax, well-formedness, stratification, evaluation and the note’s translation examples under `sparql12-rl/example-translations/`. |
| [SHACL](w3c-shacl-earl.ttl) | All SHACL 1.2 cases, including comparison of complete validation reports. |
| [SPARQL query and Update](w3c-sparql-earl.ttl) | SPARQL 1.0, 1.1 and 1.2 queries, plus SPARQL 1.1 and 1.2 Update syntax and evaluation. |

## Refresh the reports

A full `npm test` refreshes all four reports. Use `npm test -- w3c` for
the upstream suites alone. Named sections and filtered runs leave the
reports untouched unless you add `w3c`, as in `npm test -- playground w3c`.

The runner reuses cached [test inputs](../test/UPSTREAM.md) and computes
fresh results. Missing inputs require Git and network access.
Use `npm run sync` to refresh the upstream sources.

## Read a result

Each [EARL](https://www.w3.org/TR/EARL10-Schema/) assertion records the
original manifest test identifier, outcome, diagnostic, automatic test
mode and run date. A negative syntax test passes when the input is
rejected. An unsupported feature can leave a SHACL or SPARQL case
untested.

Failed RDF, SPARQL RL, SPARQL query and SPARQL Update cases fail
`npm test`. Broken test resources and manifests also fail the run.

Each report can be submitted to an implementation report as it is. The
document names its topic and maker and when it was issued. The tested
software is a `doap:Project`, `earl:TestSubject` and `earl:Software` with
its release, homepage, repository, issue tracker, license and language. Its
description names the suite and the commit it ran against, from
[upstream.json](../test/upstream.json). The assertor is the maintainer.

## Submitting reports

Preview the latest release’s submissions from the repository root.

```sh
node tools/submit-reports.js --dry-run
```

The preview prepares branches and shows the proposed pull requests
without forking or pushing. Add `--ref TAG` to choose another release.

Running `node tools/submit-reports.js` without `--dry-run` asks for
confirmation. It then uses the account signed in to `gh` to fork each
repository and open one pull request per repository, skipping repositories
that already contain the reports.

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
