# Reasoning over RDF: OWL 2 RL, SKOS, QUDT and SHACL

*Updated 6 December 2026*

![Mind stands by a panel of four switches labelled owl2rl, skos, qudt and shacl, two of them on, and says: only the switches you turn on. Checker says: inference first, then validation.](../assets/guides/rdf-profiles/01-switches.svg)

RDF data often comes with a vocabulary that promises more than it states:
an ontology says every researcher is an employee, a thesaurus that cycling
is narrower than active travel, a unit catalog that 36 km/h is 10 m/s, and
a shapes graph what a valid record looks like. eyemind's RDF logic profiles
draw those conclusions. Each is a switch, and only a switch turns one on;
the vocabulary in the data never does. They combine, inference closes
before validation, and each compiles to standalone Logic Script rules, so
the conclusions have the same checked proofs as any other program.

```sh
eyemind --owl2rl examples/people-owl2rl.ttl              # the new triples, as Turtle
eyemind --owl2rl -c examples/family-owl2rl.ttl           # with a checked proof
eyemind --qudt --shacl examples/measurement-shacl.ttl    # profiles combine
```

[RDF logic profiles in the README](https://eyereasoner.github.io/eyemind/#rdf-logic-profiles)

## OWL 2 RL and RDFS

`--owl2rl` adds the RDFS and OWL 2 RL rules, with the datatype map of the
OWL 2 RL profile: value equality across lexical forms and ill-typed
literals for the XSD types. In the people example, Alice is a researcher and
a colleague of Bob, so she is an employee and a person, and she knows Bob.
A contradiction, such as a member of two disjoint classes, is reported as
an `ent:Conflict` record rather than used to infer everything. The
MobiBench OWL 2 RL suite runs on every `npm test`.
[People](https://eyereasoner.github.io/eyemind/examples/deck/people-owl2rl) ·
[Family](https://eyereasoner.github.io/eyemind/examples/deck/family-owl2rl)

## SKOS

`--skos` adds the positive SKOS Core entailments: broader and narrower links
in both directions and their transitive closure, exact and close matches,
and the members of ordered collections.
[Thesaurus](https://eyereasoner.github.io/eyemind/examples/deck/thesaurus-skos)

## Units with QUDT

![Mind turns a card reading 36 km/h into a card reading 10.0 m/s and says: the same speed, in SI units.](../assets/guides/rdf-profiles/02-units.svg)

`--qudt` normalizes quantities to SI units from an offline catalog adapted
from QUDT: `"36 km/h"^^cdt:speed` becomes `"10.0 m/s"^^cdt:speed`, 68 °F a
temperature in kelvin, and a gain in decibels a plain ratio. Data can
define its own units too: the quantities example defines a cubit as half a
metre with `qudt:conversionMultiplier`, and a unit aligned with
`owl:sameAs` or `skos:exactMatch` takes its QUDT counterpart's conversion. A
quantity whose unit has no usable conversion is reported, not guessed.
[Quantities](https://eyereasoner.github.io/eyemind/examples/deck/quantities-qudt)

## Validation with SHACL

![Checker holds a validation report with two red results, supply one name and the directory requires adults, and says: two results, in a standard report.](../assets/guides/rdf-profiles/03-report.svg)

`--shacl` compiles shapes to Logic Script and writes a standard
`sh:ValidationReport`. It implements SHACL 1.2 Core, node expressions,
SHACL-SPARQL and the SHACL 1.2 inference rules, and every case of the W3C
SHACL 1.2 suite passes. In the people example, one directory entry has no
name and another is under age, and the report gives both results with their
messages.
[People with SHACL](https://eyereasoner.github.io/eyemind/examples/deck/people-shacl) ·
[Measurements](https://eyereasoner.github.io/eyemind/examples/deck/measurement-shacl) ·
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md)

## Profiles everywhere

The profiles also run under SPARQL queries, which then ask the entailed
graph, under ODRL snapshots, and over streams of RDF Messages, where an
output contract keeps only the rules a consumer needs.
[SPARQL 1.2 queries](https://eyereasoner.github.io/eyemind/#sparql-12-queries) ·
[Policies with ODRL](odrl.md) ·
[RDF Messages and streaming](rdf-messages.md)
