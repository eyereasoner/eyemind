# Reasoning over RDF: OWL 2 RL, SKOS, QUDT and SHACL

*Updated 9 December 2026*

![Mind stands by a panel of four switches labelled owl2rl, skos, qudt and shacl, two of them on, and says: only the switches you turn on. Checker says: inference first, then validation.](../assets/guides/rdf-profiles/01-switches.svg)

<p aria-hidden="true"><em>Mind stands by a panel of four switches labelled owl2rl, skos, qudt and shacl, two of them on, and says: only the switches you turn on. Checker says: inference first, then validation.</em></p>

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


## Historical background

The profiles follow W3C Recommendations. The SKOS Reference became one on
18 August 2009. OWL 2 RL is the OWL 2 profile aimed at applications that
require scalable reasoning; the second edition of the profiles is dated
11 December 2012. SHACL, for validating
RDF graphs against shapes, became a Recommendation on 20 July 2017.
[SKOS Reference](https://www.w3.org/TR/skos-reference/) ·
[OWL 2 Profiles](https://www.w3.org/TR/owl2-profiles/) ·
[SHACL](https://www.w3.org/TR/shacl/)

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

<p aria-hidden="true"><em>Mind turns a card reading 36 km/h into a card reading 10.0 m/s and says: the same speed, in SI units.</em></p>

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

<p aria-hidden="true"><em>Checker holds a validation report with two red results, supply one name and the directory requires adults, and says: two results, in a standard report.</em></p>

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
[SPARQL queries, Update and RL](sparql.md) ·
[Policies with ODRL](odrl.md) ·
[RDF Messages and streaming](rdf-messages.md)

## Output contracts

A `.js` input is an output contract: a Logic Script program whose statements
are `query(rdf(S, P, O))` or `query(rdf(S, P, O, G))`. The output then holds
only the new triples matching one of them, and a proof answers those queries.
`--shacl-out FILE` gives the same contract as SHACL output shapes.

```js
const sosa = (name) => iri('http://www.w3.org/ns/sosa/' + name);
query(rdf(O, sosa('madeBySensor'), S));
query(rdf(O, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), sosa('Observation')));
```

## In detail

- `--owl2rl` adds the RDFS and [OWL 2 RL](https://www.w3.org/TR/owl2-profiles/#Reasoning_in_OWL_2_RL_and_RDF_Graphs)
  rules, including the datatype map of its table 8: value equality and
  difference, membership across lexical forms, and ill-typed literals for the
  XSD numeric, string, temporal and binary types, `rdf:PlainLiteral` and
  `rdf:XMLLiteral`. XML literal validation checks well-formed content and
  namespaces. Equality and difference for XML literals use their lexical forms.
  It reports contradictions as `ent:Conflict` records
  instead of inferring everything from them, and passes all 273 cases of the
  [MobiBench](https://github.com/william-vw/mobibench) OWL 2 RL suite.
- `--qudt` normalizes QUDT quantity values and CDT literals to SI units from
  an offline catalog adapted from [QUDT.org](https://qudt.org/) (CC BY 4.0):
  `"36 km/h"^^cdt:speed` yields `"10.0 m/s"^^cdt:speed`. Input metadata adds
  units: with `qudt:conversionMultiplier` and `qudt:hasDimensionVector`,
  composed from QUDT units with `qudt:hasFactorUnit` and an optional
  `qudt:factorUnitScalar`, derived from `qudt:prefix` and `qudt:scalingOf`,
  or aligned with `owl:sameAs` or `skos:exactMatch`, which are symmetric and
  read in either direction, or with `qconv:alignedQudtUnit` from the local
  unit to the QUDT one; a local `qudt:symbol` or `qudt:ucumCode` then names
  the unit in a CDT literal. The
  other units of the QUDT unit vocabulary with a fixed conversion, such as
  `unit:W-PER-M2`, come from an offline catalog that `tools/qudt-catalog.js`
  generates from a QUDT release, also by the UCUM code of a CDT literal. A
  unit of a dimension without a CDT datatype normalizes, as a `cdt:ucum`
  literal, to a coherent SI unit of the catalog chosen from the unit alone, so
  separate runs agree: one that shares a quantity kind with it (QUDT's, or
  those the input states with `qudt:hasQuantityKind`), then one of SI base
  units, then the one with the fewest UCUM factors. So kW/m² is W/m² in any
  run, and a radiance stays W/(m²·sr). A property can choose another unit
  with `qconv:normalizationProfile`. That profile supplies `qconv:targetUnit`,
  `qconv:targetUcumCode` and `qconv:datatype`.
  `qconv:unresolvedUnit` reports quantity values whose units lack a usable
  conversion, including composed units whose multipliers are zero or
  overflow binary64.
- `--skos` adds positive [SKOS Core](https://www.w3.org/TR/skos-reference/)
  entailments, without integrity checks or SKOS-XL.
- `--shacl` compiles shapes to LS and writes a standard `sh:ValidationReport`.
  It implements SHACL 1.2 Core, including list, reifier and targeting
  constraints and `sh:condition`, SHACL 1.2 node expressions with the
  `sparql:` functions and custom functions, and SHACL-SPARQL: `sh:sparql`
  constraints, SPARQL-based constraint components with ASK and SELECT
  validators, select and SPARQL expressions, and SPARQL calls of the
  functions a shapes graph declares. The SPARQL query compiler turns each
  query into goals over the working graph. A pre-bound variable such as
  `$this` is replaced by its value in every group of the query, subqueries
  included. A query with `MINUS`, with `VALUES` or `AS` for a pre-bound
  variable, or with `SERVICE` is rejected. A solution that binds `?failure`
  to true stops validation without a report. When the shapes graph names
  `sh:RulesEntailment` or a rule set as its `sh:entailment`, the SHACL 1.2
  inference rules run first and the data with their inferences is validated:
  SPARQL rules, SPARQL rule templates and triple rules, by layer, order and
  run-once rule, with expected predicates, temporary triples and the base
  graph as the named graph `urn:graph:base`. Each group of rules of one order
  is one LS run over the graph as it is when the group starts. All 609 cases
  of the W3C SHACL 1.2 suite pass: Core, node expressions, SHACL-SPARQL,
  inference rules and UI ordering. Recursive shapes are not supported.
