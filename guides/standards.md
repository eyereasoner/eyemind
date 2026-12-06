# Standards and formats

*Updated 6 December 2026*

![Mind juggles seven balls labelled RDF/XML, JSON-LD, Jelly, SPARQL, SPARQL Update, SHACL and CDTs, while Checker watches and a bubble says: not one dropped.](../assets/guides/standards/01-formats.svg)

eyemind speaks the standards of the Web of data. Every input compiles to an
ordinary Logic Script program, so whatever the format, Mind answers with a
proof and Checker verifies it against that program.

## Reading and writing RDF

eyemind reads and writes RDF 1.2 as Turtle, TriG, N-Triples, N-Quads,
RDF/XML, JSON-LD 1.2 and Jelly, the binary RDF format of Protocol Buffers,
each with its own grammar and without a library. RDF Message logs work in
every one of these formats, NDJSON-LD included, and `--stream-messages`
reasons over each message as it arrives, beside a background graph.
Notation3 rules run over the same data.
[RDF 1.2](https://eyereasoner.github.io/eyemind/#rdf-12) ·
[RDF Messages](https://eyereasoner.github.io/eyemind/#rdf-messages)

## Asking and checking

SPARQL 1.2 queries, SELECT, ASK, CONSTRUCT and DESCRIBE, compile to Logic
Script with their full algebra: OPTIONAL, UNION, MINUS, GRAPH, VALUES, BIND,
EXISTS, property paths, aggregates and subqueries, over the dataset of the
inputs or of FROM and FROM NAMED. SERVICE asks remote endpoints, and SPARQL
Update changes a dataset. The
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest.html) of AWS
Labs give queries and rules lists and maps as literals. SPARQL 1.2 RL runs
rules written in SPARQL syntax. SHACL 1.2 validates data, with node
expressions, SHACL-SPARQL, inference rules and UI ordering, and the RDF
logic profiles add OWL 2 RL, SKOS and QUDT unit conversion.
[SPARQL 1.2 queries](https://eyereasoner.github.io/eyemind/#sparql-12-queries) ·
[SPARQL Update](https://eyereasoner.github.io/eyemind/#sparql-update) ·
[RDF logic profiles](https://eyereasoner.github.io/eyemind/#rdf-logic-profiles)

## Every suite passes

![Mind stands by a table of W3C suites, RDF, SPARQL, SPARQL Update, SHACL and SPARQL RL, each with a green tick, and says: every suite passes. Checker holds an envelope addressed to the W3C and says: EARL reports, ready to send.](../assets/guides/standards/02-suites.svg)

The upstream test suites decide what is correct, and `npm test` runs them
all: the W3C RDF, SPARQL query and Update, SPARQL 1.2 RL, SHACL 1.2,
JSON-LD and RDF Dataset Canonicalization tests, the Jelly-RDF, SPARQL CDTs
and RDF Messages tests, and the Notation3 test suite. Every case passes; the
test report that each full run writes gives the counts. Each run also
writes EARL reports for the W3C suites, and `node tools/submit-reports.js`
offers a release's reports to the W3C test repositories as pull requests,
after asking.
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md) ·
[EARL reports](https://github.com/eyereasoner/eyemind/blob/main/reports/README.md)

## One canonical form

![Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.](../assets/guides/standards/03-canonical.svg)

Two datasets that differ only in the names of their blank nodes get the same
canonical N-Quads under
[RDF Dataset Canonicalization](https://www.w3.org/TR/rdf-canon/) (RDFC-1.0),
with SHA-256 or SHA-384, and a dataset crafted to make the hashing explode
stops at a work limit instead. N-Triples and N-Quads are written in their
RDF 1.2 canonical form. eyemind also decides simple, RDF and RDFS entailment
between graphs, with recognized datatypes: the premise is closed under the
entailment patterns as a Logic Script program, and the conclusion's blank
nodes are the variables of one rule.
[RDF 1.2](https://eyereasoner.github.io/eyemind/#rdf-12)
