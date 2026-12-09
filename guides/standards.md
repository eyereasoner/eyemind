# Standards and formats

*Updated 9 December 2026*

![Mind juggles seven balls labelled RDF/XML, JSON-LD, Jelly, SPARQL, SPARQL Update, SHACL and CDTs, while Checker watches and a bubble says: not one dropped.](../assets/guides/standards/01-formats.svg)

<p aria-hidden="true"><em>Mind juggles seven balls labelled RDF/XML, JSON-LD, Jelly, SPARQL, SPARQL Update, SHACL and CDTs, while Checker watches and a bubble says: not one dropped.</em></p>

eyemind speaks the standards of the Web of data. Every input compiles to an
ordinary Logic Script program, so whatever the format, Mind answers with a
proof and Checker verifies it against that program.

## Historical background

The W3C published its first RDF specification, the Model and Syntax
Specification, in 1999. RDF 1.0 followed in 2004 and RDF 1.1 in 2014.
RDF 1.2 was released in April 2026, along with SPARQL 1.2.
[Resource Description Framework, Wikipedia](https://en.wikipedia.org/wiki/Resource_Description_Framework)

## Reading and writing RDF

`.ttl`, `.trig`, `.nt`, `.nq`, `.rdf` (RDF/XML), `.jsonld` (JSON-LD) and
`.jelly` (Jelly) files are read with the formats' own grammars, as data:
their quads become `rdf(Subject, Predicate, Object, Graph)` facts.
`--to turtle`, `trig`, `n-triples`, `n-quads`, `rdf-xml`, `json-ld` or `jelly`
writes the conclusions back; Turtle, N-Triples and RDF/XML refuse named
graphs, which they cannot hold, and JSON-LD refuses triple terms.
[Jelly](https://w3id.org/jelly/) is a binary format of Protocol Buffers,
read and written without a library: eyemind reads Jelly-RDF 1.2 (the column
layout) and Jelly-RDF 1.0 and 1.1 (the row layout), and writes Jelly-RDF 1.2. JSON-LD follows the JSON-LD 1.2 draft of
the Processing Algorithms and API, in the processing mode `json-ld-1.2`, or
`json-ld-1.1` or `json-ld-1.0` through `parseRdf` of `eyemind/rdf`, which also
takes `expandContext`, `rdfDirection` and `produceGeneralizedRdf`; a JSON-LD
context that is not in the document is read from its file, or fetched as
Notation3 documents are. JSON-LD keeps a base direction only with its
`rdfDirection` option, as the specification has it. `writeRdf` writes
expanded JSON-LD, with the `useNativeTypes`, `useRdfType` and
`rdfDirection` options.

| RDF 1.2 | eyemind term |
| --- | --- |
| IRI | `iri('https://example.org/bob')` |
| Blank node | `bnode(Scope, Label)`, the scope naming the file |
| `xsd:integer` with a canonical lexical form | an integer, `42`, exact at any size |
| Other literal | `literal('1.50', datatype(Iri))`, or `literal('chat', lang('fr'))`, with an optional direction |
| Triple term | `triple(S, P, O)` |
| Default graph, named graph | `'default_graph'`, `iri(Name)` |

RDF Message logs work in every one of these formats, NDJSON-LD included, and
`--stream-messages` reasons over each message as it arrives, beside a
background graph. Notation3 rules run over the same data.
[RDF Messages and streaming](rdf-messages.md) ·
[Notation3 rules](notation3.md)

## JSON-LD Rules

A `.jrl` file describes forward and backward rules, facts and queries in
JSON-LD. A rule's premises and conclusions are JSON-LD graphs, written like
the data they match, and ordered goals can call logical relations. eyemind
compiles them to Logic Script and writes results as expanded JSON-LD by default.
[Writing JSON-LD Rules](jsonld-rules.md) ·
[JSON-LD Rules specification](https://eyereasoner.github.io/eyemind/JRL-SPEC)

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
[SPARQL queries, Update and RL](sparql.md) ·
[Reasoning over RDF](rdf-profiles.md)

## Every suite passes

![Mind stands by a table of W3C suites, RDF, SPARQL, SPARQL Update, SHACL and SPARQL RL, each with a green tick, and says: every suite passes. Checker holds an envelope addressed to the W3C and says: EARL reports, ready to send.](../assets/guides/standards/02-suites.svg)

<p aria-hidden="true"><em>Mind stands by a table of W3C suites, RDF, SPARQL, SPARQL Update, SHACL and SPARQL RL, each with a green tick, and says: every suite passes. Checker holds an envelope addressed to the W3C and says: EARL reports, ready to send.</em></p>

The upstream test suites decide what is correct, and `npm test` runs them
all: the W3C RDF, SPARQL query and Update, SPARQL 1.2 RL, SHACL 1.2,
JSON-LD and RDF Dataset Canonicalization tests, the Jelly-RDF, SPARQL CDTs
and RDF Messages tests, and the Notation3 test suite. Every case passes; the
test report that each full run writes gives the counts. Each run also
writes EARL reports for the W3C suites, and `node tools/submit-reports.js`
offers a release's reports to the W3C test repositories as pull requests,
after asking.
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md) ·
[EARL reports](https://github.com/eyereasoner/eyemind/blob/main/reports/README.md) ·
[Jelly codec benchmark](https://github.com/eyereasoner/eyemind/blob/main/bench/README.md#jelly-codecs)

## One canonical form

![Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.](../assets/guides/standards/03-canonical.svg)

<p aria-hidden="true"><em>Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.</em></p>

Two datasets that differ only in the names of their blank nodes get the same
canonical N-Quads under
[RDF Dataset Canonicalization](https://www.w3.org/TR/rdf-canon/) (RDFC-1.0),
with SHA-256 or SHA-384, and a dataset crafted to make the hashing explode
stops at a work limit instead. N-Triples and N-Quads are written in their
RDF 1.2 canonical form. `rdfEntails` of `eyemind/entailment` decides simple,
RDF and RDFS entailment of [RDF 1.2 Semantics](https://www.w3.org/TR/rdf12-semantics/)
with recognized datatypes: literals are read strictly, an ill-typed one makes
its graph inconsistent, and literals with the same value are one term. The
premise is closed under the entailment patterns as a Logic Script program,
and the conclusion's blank nodes are the variables of one rule. `canonicalize`
of `eyemind/rdfc` gives the canonical form.
[Reading and writing RDF](#reading-and-writing-rdf)
