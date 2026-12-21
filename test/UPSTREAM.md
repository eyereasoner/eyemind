# Upstream test suites

The fourteen upstream suites live in `.cache/`, which Git ignores.
Building the cache needs Git and network access. Later runs reuse the cached
inputs until you refresh them or the cache becomes incomplete.

| Task | Command |
| --- | --- |
| Run only the upstream suites and write [W3C reports](../reports/README.md) | `npm test -- w3c` |
| Run project tests and upstream suites together | `npm test` |
| Filter project tests and skip upstream suites | `npm test -- -k skolem` |
| Refresh inputs and regenerate the QUDT catalog | `npm run sync` |

Named sections run alone. Add `w3c` to include the upstream suites,
even with `-k`. Unit tests and MobiBench need cached fixtures. A
playground-only run skips cache preparation.

[Cache inventory](#cache-inventory) · [Refreshing the cache](#refreshing-the-cache) ·
[Local checkouts](#local-checkouts) · [Scoring](#scoring)

## Cache inventory

| Cache directory | Upstream |
| --- | --- |
| `.cache/jelly/` | [Jelly-RDF/jelly-protobuf](https://github.com/Jelly-RDF/jelly-protobuf), `test/rdf` without the scripts that generate it |
| `.cache/logical-english/` | [LogicalContractsOrg/LogicalEnglish2](https://github.com/LogicalContractsOrg/LogicalEnglish2), `examples/moreExamples` |
| `.cache/mobibench/` | [william-vw/mobibench](https://github.com/william-vw/mobibench), the OWL 2 RL subsuite of `web/res/owl/conf/testsuite-owl2-rdfbased.zip` |
| `.cache/notation3tests/` | [phochste/notation3tests](https://codeberg.org/phochste/notation3tests) |
| `.cache/sparql-cdts/` | [awslabs/SPARQL-CDTs](https://github.com/awslabs/SPARQL-CDTs), `tests/` |
| `.cache/srltests/` | [phochste/srltests](https://codeberg.org/phochste/srltests), `tests/` and the root manifest |
| `.cache/w3c/json-ld/` | [w3c/json-ld-api](https://github.com/w3c/json-ld-api), the `toRdf`, `fromRdf`, `expand`, `compact`, `flatten` and `html` manifests with their directories; and in `framing/`, [w3c/json-ld-framing](https://github.com/w3c/json-ld-framing), the `frame` manifest with `tests/frame` |
| `.cache/w3c/rdf-canon/` | [w3c/rdf-canon](https://github.com/w3c/rdf-canon), `tests/` |
| `.cache/w3c/rdf-messages/` | [w3c-cg/rsp](https://github.com/w3c-cg/rsp), `spec/serializations/{turtle,ndjson-ld,rdf-xml}-tests.bs` |
| `.cache/w3c/rdf-tests/` | [w3c/rdf-tests](https://github.com/w3c/rdf-tests), `rdf/` |
| `.cache/w3c/shacl/` | [w3c/data-shapes](https://github.com/w3c/data-shapes), the SHACL 1.2 root manifest and its includes |
| `.cache/w3c/sparql-rl/` | [w3c/data-shapes](https://github.com/w3c/data-shapes), `shacl12-test-suite/tests/sparql-rl`, and `sparql12-rl/example-translations` as `translations/` once published |
| `.cache/w3c/sparql-tests/` | [w3c/rdf-tests](https://github.com/w3c/rdf-tests), the SPARQL 1.0, 1.1 and 1.2 query and Update test directories of `sparql/` |
| `.cache/w3c/yaml-ld/` | [w3c/yaml-ld](https://github.com/w3c/yaml-ld), `tests/` without the script that indexes it |

## Refreshing the cache

A normal run reuses the cache without checking upstream. If the cache is
missing or incomplete, the runner downloads all fourteen suites before importing
the tests. This first run needs Git and network access. File inventories let
the runner detect missing inputs instead of silently skipping their cases.

`npm run sync` explicitly refreshes the suites from their current upstream
branches, then regenerates `src/qudt-catalog.js`, the unit catalog of
`--qudt`, from the latest QUDT release. It also saves the remote documents
used by Notation3 tests, so subsequent test runs need no network access. Permanent document retrieval
failures are saved as error fixtures; temporary network failures stop the
sync. Downloads and manifest resource checks finish before the cached suites
are replaced. A failed sync retains the previous set.

The sync summary shows each suite's case count and upstream revision, with
the previous values when they change. For an existing cache it lists the
added, modified and removed files, including refreshed Notation3 document
fixtures. The QUDT summary shows the release, revision and unit count, and
lists added, modified and removed units.

Test inputs are copied without changes; MobiBench's are extracted from its
archive, with only Node's `zlib`. Notation3's `documents.json` stores
the inputs to `log:content`, `log:semantics` and `log:semanticsOrError`,
including expected retrieval failures. Resources owned by the upstream
repository and addressed by raw-file URLs come from the same checkout as
its tests. The upstream `NoSuchFile.n3` test URL gets a saved `HTTP 404`
without making an HTTP request. Missing document fixtures fail the read
without falling back to a network request.
Single-label document hosts are stored as errors without a DNS lookup,
so a negative test's outcome does not depend on local DNS search domains.

Each cached suite keeps its upstream license, documentation and
`upstream.json`. The tracked [upstream.json](upstream.json) records the
revisions and case counts of the suites used locally. An empty
cache downloads current upstream versions. The recorded revisions describe
the last run and do not pin future downloads. After syncing, review the
changes and run `npm test` to refresh the [W3C EARL reports](../reports/README.md).

## Local checkouts

To use local Git checkouts, keep the options for the sources you have
and substitute their paths. Omitted sources use the usual sync defaults.

```sh
npm run sync -- \
  --notation3tests /path/to/notation3tests \
  --srltests /path/to/srltests \
  --w3c-rdf /path/to/rdf-tests \
  --w3c-sparql-rl /path/to/data-shapes \
  --mobibench /path/to/mobibench \
  --logical-english /path/to/LogicalEnglish2 \
  --rdf-messages /path/to/rsp \
  --w3c-json-ld /path/to/json-ld-api \
  --w3c-json-ld-framing /path/to/json-ld-framing \
  --jelly /path/to/jelly-protobuf \
  --sparql-cdts /path/to/SPARQL-CDTs \
  --w3c-rdf-canon /path/to/rdf-canon \
  --w3c-yaml-ld /path/to/yaml-ld \
  --qudt /path/to/qudt-public-repo
```

A QUDT checkout is used at the release it has checked out. The data-shapes
checkout supplies both SRL and SHACL. `--w3c-shacl PATH`
selects a separate SHACL checkout; given without `--w3c-sparql-rl`, it
supplies SRL too. The SHACL mirror contains the five test
families reachable from `tests/manifest.ttl`; the separate `sparql-rl` tree
stays in its existing cache.

## Scoring

### SHACL

`node tools/shacltests.js [--json] [--strict] [SUITE_DIRECTORY]` scores
every entry of the SHACL root manifest and writes `reports/w3c-shacl-earl.ttl`. A full
`npm test` or a run naming `w3c` scores it too. Complete validation reports are
compared according to the upstream full-compliance procedure, retaining
required messages, input blank-node identities and result multiplicity while
normalizing path structure and generated result IDs. An inference case
compares the inferred triples with the expected ones up to a renaming of
blank nodes, and an ordering case its entries in order. Processor requirements
are checked explicitly: unsupported processors are untested, never false
passes from coincidentally matching output or rejecting an expected-failure
case. Unsupported active constraints and incorrect reports are failed cases.
The default coverage run leaves missing SHACL support outside the strict
RDF, SPARQL RL, SPARQL query and SPARQL Update release gate. The `--strict` option
fails for every non-passing SHACL case.
Missing resources or malformed manifests fail either mode.

### SPARQL RL

The SPARQL 1.2 RL runner follows the root manifest and uses each case's type
to select grammar, well-formedness, stratification or evaluation. A negative
static test must be rejected at its own stage.
Evaluation runs through the eyemind command's entry point and compares the
inference graph by RDF graph isomorphism, preserving literal lexical forms
and datatypes. A normal reasoning run performs every stage. Running full
validation on the cached 394-case root manifest's static inputs rejects 19
positive syntax inputs and three positive well-formedness inputs during
later checks.
The report also covers the 18 cases from the translation note's manifest.

The upstream runner also runs the cases of
[Patrick Hochstenbach's srltests](https://codeberg.org/phochste/srltests)
the same way. They use the W3C suite's vocabulary with one more type, a
negative evaluation test, which must run and give another inference graph
than the one it names. The root manifest's includes select the cases, except
those under `spec/`, where a checkout links the W3C suite that is cached on
its own. A wrong result fails the run. They have no EARL report.

To run srltests with its own tester instead, start it from its checkout,
with the eyemind source checkout's `bin/eyemind.js` available on PATH as
`eyemind`.

```sh
node ./src/tester.js all --reasoner eyemind ./spec/manifest-sparql-rl.ttl
```

When that checkout's `src/tester.js` and `spec/manifest-sparql-rl.ttl`
are present, eyemind matches a single rule file under `spec/` to its
manifest entry and runs the requested static check. Evaluation cases go
through the ordinary command-line entry point, and srltests compares their
RDF output with the expected graph.

### SPARQL queries, Update and CDTs

The Turtle manifest readers follow nested includes and validate RDF lists.
Missing resources, invalid list links and duplicate W3C test IDs fail the
run. The SPARQL query and Update suites omit cases marked withdrawn or
rejected upstream.

The runner scores the cached SPARQL 1.0, 1.1 and 1.2 query
manifests listed in [upstream.json](upstream.json). Positive syntax cases
must parse and negative cases must be rejected for syntax or static
restrictions. Evaluation cases compare SELECT rows, ASK booleans and RDF
graphs with the expected results; SELECT rows are first written in the
result's format, SPARQL JSON, XML, TSV or CSV, and read back, and a CSV
result is compared field by field.
Unsupported cases are reported as untested, and incorrect results fail the
run.
[SPARQL query EARL report and scope](../reports/README.md#sparql-query)

The same run scores the SPARQL 1.1 and 1.2 Update manifests. Each evaluation
case supplies a request, initial dataset, and expected outcome.
[SPARQL Update EARL report and scope](../reports/README.md#sparql-update)

The same run scores the SPARQL CDTs tests of the six manifests of
`tests/`: the functions on `cdt:List` and `cdt:Map` literals, FOLD,
UNFOLD, ORDER BY and blank nodes. They use the vocabulary of the SPARQL
query tests and are scored the same way, with two additions: the data of
`qt:constructDataFile` is the graph its CONSTRUCT query makes, written in
`qt:format` and read back, and `qt:serviceData` gives an endpoint's data, which
SERVICE queries through eyemind's SPARQL JSON results. Unsupported cases
are counted as coverage, and incorrect results fail the run. They have no
EARL report.

### Logical English

The runner scores the Logical English 2
examples that state the answers their queries must give, with `expects
answers`. Each such file is a case, run through `.le` input as LE-SPEC.md
describes: it passes when every expected answer set it compares matches.
A file that uses a feature LE-SPEC.md lists as unsupported, whose expected
answers all rest on unknowns, or that LS rejects for a negation on a
dependency cycle, is not passed. `KNOWN` in `test/logical-english.js` lists
the files eyemind reads differently from upstream, with the reason; a listed
file that passes fails the run. A wrong answer or any other error fails it.

### RDF Messages

The runner runs the RDF Messages tests of the W3C RDF Stream
Processing Community Group. The [test suite index](https://w3c-cg.github.io/rsp/spec/messages-tests#test-suites)
links to the three test documents. Each parsing or error case has an input
block and either the expected messages, as N-Triples or N-Quads lines
or `empty`, or `Parse error.`. `test/rdf-messages.js` reads each input as one
continuous log and compares the quads of every message; the test that blank
nodes are scoped per message compares the two terms themselves, since their
N-Quads lines look alike. The NDJSON-LD cases state their expected datasets
in prose, as the document a message is read as; the scorer reads that
document, giving each remote context the stub `{"@vocab": IRI}` on both
sides, so the cases test how contexts carry from message to message. A
serialization round trip is written and read again in every log format that
can hold its messages. A wrong result fails the run.

### JSON-LD

The runner runs the tests of the W3C JSON-LD 1.1 API (`toRdf`,
`fromRdf`, `expand`, `compact`, `flatten` and HTML script extraction) and of
JSON-LD 1.1 Framing. A `toRdf` case deserializes its input and compares the
dataset with the expected N-Quads, or expects the error code it names; remote
contexts are files of the mirror, read through the document loader of
`parseRdf`. A case runs in its named processing mode or specification
version, defaulting to `json-ld-1.1`. The two that produce generalized RDF, with blank node predicates that
eyemind's N-Quads reader rejects, are compared line by line. A `fromRdf` case
serializes N-Quads as JSON-LD, and an `expand`, `compact`, `flatten` or `frame`
case gives that form of its input; the result is compared with the expected
document, arrays in any order except lists. An HTML case reads the script its
URL's fragment selects, the first, or for `toRdf` all of them. A case for
JSON-LD 1.0 processors, whose `specVersion` is `json-ld-1.0`, does not apply
to eyemind's JSON-LD 1.1 processor and is left out, as the test vocabulary
defines `specVersion`; an entry the manifest repeats word for word runs once.
A wrong result fails the run.

### RDF syntax and canonicalization

The W3C RDF suite includes the RDF 1.1 and RDF 1.2 RDF/XML manifests, the
RDF 1.2 N-Triples and N-Quads canonicalization tests, whose canonical form
must equal the expected text, and the RDF 1.1 and RDF 1.2 entailment tests,
which `rdfEntails` of `src/entailment.js` decides.

The runner runs the W3C RDF Dataset Canonicalization tests with
`canonicalize` of `src/rdfc.js`: evaluation cases compare the canonical
N-Quads as text, map cases the identifiers issued for the input's blank node
labels, and the negative case, a poison graph, must stop at the work limit.
A wrong result fails the run.

### YAML-LD

The runner scores the W3C YAML-LD tests as coverage. An expand
case reads its input as eyemind reads a `.yamlld` file, strict UTF-8, then
YAML, then JSON-LD expansion, and compares
the result with the expected document, arrays in any order except lists; a
toRdf case compares the dataset; a compact, flatten or frame case compares
that form of its input; a negative case expects its error code. YAML-LD in
HTML is read from its script elements, and the cases of the informative
Extended Profile with its tags. A case whose expected result reads a remote
context document without `@context`, which JSON-LD 1.1 makes an invalid remote
context, or needs a float that YAML 1.2 reads otherwise, is counted as
disputed: neither passed nor failed, and unchecked against the published
suite. `REPORT.md` shows them apart, as `✅ 74 passed, 20 disputed`. The
corrections to those 20 cases are in
[w3c/yaml-ld#267](https://github.com/w3c/yaml-ld/pull/267). With the two
proposed fixture changes, all 94 cases pass. A wrong result fails the run.

### Jelly

The runner runs the Jelly-RDF conformance tests: the "from Jelly"
tests of Jelly-RDF 1.2 and of Jelly-RDF 1.0 and 1.1, which a Jelly-RDF 1.2
consumer reads, and the "to Jelly" tests of Jelly-RDF 1.2. A positive case
passes when its statements equal the expected ones in order, under one
bijection of blank node labels, per RDF Message, per frame of a Jelly-RDF 1.1
stream, or for the whole stream; the expected files are read as generalized
N-Quads, with RDF-star quoted triples. A negative case passes when it is
refused. A "to Jelly" case writes its input with the stream options it gives,
and reads the result back. A wrong result fails the run.

### MobiBench and SHACL workers

`npm test` runs independent MobiBench and SHACL cases on up to two threads
within the same test process. It reports cases in manifest order and finishes
each suite before starting the next one.

### Notation3

`node tools/sync-notation3tests.js [UPSTREAM_CHECKOUT]` refreshes only the
Notation3 cache. The next test run records its updated provenance.
`node tools/notation3tests.js` scores that cache, creating it if needed;
an explicit directory argument uses that directory instead.
`EYEMIND_NOTATION3TESTS` selects a different suite for `npm test`.
The scorer's `--live` option retrieves current remote documents instead of
using the saved document fixtures.

The Notation3 scorer reuses up to three workers, each running the CLI with a
fresh program and output buffers for every case. Each worker has a 512 MiB
JavaScript heap limit; a timed-out worker is replaced. Workers share a Node
module compile cache: a caller's `NODE_COMPILE_CACHE` directory is retained,
otherwise the scorer creates and removes a temporary one. Compiled modules
are reused, and every test case is evaluated on every run.

The upstream suite files remain outside Git, source release archives and
the npm package. Test harnesses, provenance and EARL reports belong to this
repository and remain tracked.
