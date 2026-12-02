# A week of eyemind

*2 December 2026 · the week of 26 November to 2 December · eyemind 0.9.1 to 0.9.49*

![Mind unrolls a long strip of release tags from v0.9.1 to v0.9.49 and says: 48 releases in one week. Checker holds a checklist with three green ticks and says: 14,113 tests, all passed.](../assets/blog/2026-12-02/01-week.svg)

Mind and Checker had a busy week. Mind is eyemind's reasoner and
Checker the proof checker who never takes Mind's word for anything, as
[The Art of eyemind](https://eyereasoner.github.io/eyemind/BOOK) tells.
Forty-eight releases went out, the examples grew from 163 to 224 runnable
programs, and `npm test` grew from 9,349 cases, of which 25 did not pass, to
14,113, all passing. This post walks through what changed and why it
matters for reasoning you can check.

## Faster, with the same answers

![Mind runs past a stopwatch showing 2.4 times, calling: forward rules, Jelly and SPARQL. Checker compares the pages from before and after and says: faster, and the same answers.](../assets/blog/2026-12-02/02-speed.svg)

The week started with speed. Forward reasoning became 1.1 to 2.4 times
faster: derived facts are keyed by term numbers held in typed arrays, forward
rules that call fixed backward goals are searched semi-naively, rule bodies
made only of facts are joined directly, and firings that would publish
nothing are skipped before their conclusions are copied. Jelly, the binary
RDF format of Protocol Buffers, is read and written without a library, and on
the [RiverBench](https://w3id.org/riverbench) streams eyemind writes it 1.17
times and reads it 1.25 times as fast as rdfjs-jelly, in the geometric mean
that the [benchmark](https://github.com/eyereasoner/eyemind/blob/main/bench/README.md#jelly-codecs)
reports. SPARQL datasets load and SPARQL query proofs are made faster too.
None of it changes an answer: the saved conclusions and proofs of every
example are reproduced and checked again on every test run.

## Logical English, and now Logisch Nederlands

![Quill writes the same rule twice, once in Logical English and once in Logisch Nederlands, and asks: English or Nederlands? An arrow leads to Mind, who says: both run, and both explain themselves.](../assets/blog/2026-12-02/03-languages.svg)

Logical English (LE), Kowalski's controlled natural language, got most of
the attention. All 81 Logical English 2 examples that state their expected
answers now pass, with certified proofs, up from 56. `--explain` explains each
answer in English from its checked proof. LE gained its own conformance suite
of 655 cases, separate from the 1,250 Logic Script cases, and its own
illustrated pocket book,
[The Art of Logical English](https://eyereasoner.github.io/eyemind/LE-BOOK),
where Quill the fountain pen drafts the rules. The LE examples went from 9 to
45, in law as in science: the
[intestate succession](https://eyereasoner.github.io/eyemind/examples/deck/intestate-succession-le)
of a French estate, the
[consumer withdrawal](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-le)
of the EU Consumer Rights Directive, an
[evolvable trust](https://eyereasoner.github.io/eyemind/examples/deck/evolvable-trust-le)
after Esteves and Verborgh, and in mathematics and the sciences
[Euclid's algorithm](https://eyereasoner.github.io/eyemind/examples/deck/euclid-le),
the [Pythagorean theorem](https://eyereasoner.github.io/eyemind/examples/deck/pythagoras-le),
[molar masses](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-le)
and [beam bending](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-le).

Logisch Nederlands (LN) is the same language in Dutch: `.ln` files compile
to the same Logic Script and give the same checkable proofs. It came with a
reference, its own book,
[De kunst van Logisch Nederlands](https://eyereasoner.github.io/eyemind/LN-BOOK),
and 15 examples, among them legal cases such as
[the objection period](https://eyereasoner.github.io/eyemind/examples/deck/bezwaartermijn-ln)
and [the 2025 healthcare allowance](https://eyereasoner.github.io/eyemind/examples/deck/zorgtoeslag-2025-ln),
conditions backed by checkable evidence, and four STEM examples, one each for
science, technology, engineering and mathematics. Both languages now read RDF
booleans, named and quoted graphs, and the lists and maps of SPARQL CDTs: the
[nitrogen dioxide](https://eyereasoner.github.io/eyemind/examples/deck/stikstofdioxide-ln)
example finds the hours a station exceeded the limit from a map of hourly
values.

## More formats, not one dropped

![Mind juggles seven balls labelled RDF/XML, JSON-LD, Jelly, SPARQL, Update, SHACL and CDTs, while Checker watches and a bubble says: not one dropped.](../assets/blog/2026-12-02/04-formats.svg)

eyemind now reads and writes RDF/XML, JSON-LD 1.2 and Jelly, and RDF
Message logs in every format, NDJSON-LD included. Logical English rules and
ODRL policies reason over Jelly streams. SPARQL 1.2 queries are complete:
SELECT, ASK, CONSTRUCT and DESCRIBE with OPTIONAL, UNION, MINUS, GRAPH,
VALUES, BIND, EXISTS, property paths, aggregates, subqueries and FROM, each
compiled to Logic Script with a checkable proof. SPARQL Update runs too.
SERVICE asks remote endpoints, also an endpoint a variable names, and the
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest.html) of
AWS Labs give queries and rules lists and maps as literals. SHACL 1.2 is
complete with SHACL-SPARQL, inference rules and UI ordering.

## Every suite passes

![Mind stands by a table of W3C suites with green ticks, RDF 1421, SPARQL 1106, Update 172, SHACL 609 and RL 367, and says: every suite passes. Checker holds an envelope addressed to the W3C and says: EARL reports, ready to send.](../assets/blog/2026-12-02/05-reports.svg)

The upstream suites decide what is correct, and `npm test` runs them all.
Every case of every suite eyemind runs passes:

| Suite | Start of the week | End of the week |
| --- | ---: | ---: |
| W3C RDF 1.1 and 1.2 | 1,065 | 1,421 |
| W3C SPARQL query tests | – | 1,106 |
| W3C SPARQL Update tests | – | 172 |
| W3C SHACL 1.2 | 457 | 609 |
| W3C SPARQL 1.2 RL | 367 | 367 |
| W3C RDF Dataset Canonicalization | – | 86 |
| W3C JSON-LD toRdf and fromRdf | – | 522 |
| Jelly-RDF conformance tests | – | 367 |
| SPARQL CDTs tests | – | 659 |
| RDF Messages tests | – | 35 |
| Logical English 2 examples | 56 of 81 | 81 |

Each run writes [EARL reports](https://github.com/eyereasoner/eyemind/blob/main/reports/README.md)
for the W3C suites, and `node tools/submit-reports.js` now offers a release's
reports to the W3C test repositories as pull requests, after asking.

## One canonical form

![Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.](../assets/blog/2026-12-02/06-canonical.svg)

The last day brought
[RDF Dataset Canonicalization](https://www.w3.org/TR/rdf-canon/) (RDFC-1.0):
two datasets that differ only in the names of their blank nodes get the same
canonical N-Quads, with SHA-256 or SHA-384, and a dataset crafted to make the
hashing explode stops at a work limit instead. N-Triples and N-Quads are now
written in their RDF 1.2 canonical form. eyemind also decides simple, RDF and
RDFS entailment between graphs, with recognized datatypes: the premise is
closed under the entailment patterns as a Logic Script program, and the
conclusion's blank nodes are the variables of one rule. Writing the tests for
these turned up three reading and writing bugs, now fixed: a language tag
after a space, as in `"Alice" @en`, was refused, the noncharacters U+FFFE
and U+FFFF were refused in RDF strings, and control characters were written
unescaped.

## Next

The SPARQL entailment regimes are set aside for now: they need OWL Direct
and RIF reasoning, and eyemind's queries do not reason that way yet. In the
meantime, the examples run in the
[playground](https://eyereasoner.github.io/eyemind/playground/), and
`npm install eyemind` gives the command line and the library.
