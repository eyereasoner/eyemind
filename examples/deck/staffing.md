# Staffing a Rust project

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/staffing.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/staffing.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/staffing.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/staffing.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/staffing.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=staffing)

## The question

A project needs Rust developers. Which team members know Rust well enough
and are not on leave, which team would each join, and who is their manager
where one is recorded?

## Intuitive answer

Ada and Linus. Hold the list against the demands and strike out whoever fails one: one is on leave, one does not know
Rust and one does not know it well enough. Ada is at level 3, so she joins the platform team under Grace. Linus joins
the tools team. He has no manager on record, and that is no reason to drop him.

## Historical background

The first SPARQL Recommendation, of 15 January 2008, already had optional
query parts and filters. SPARQL 1.1, a W3C Recommendation of 21 March 2013,
added features such as value assignment, and it defines two styles of
negation: filtering results with a graph pattern, and removing possible
solutions. Each of these query features has a rule counterpart.
[SPARQL 1.1 Overview](https://www.w3.org/TR/sparql11-overview/) · [SPARQL 1.1 Query Language](https://www.w3.org/TR/sparql11-query/)

## What we tell eyemind

The JSON-LD data gives five members their languages and level; some have
a manager, and Alan is on leave. A backward relation, `candidate`, matches a
Rust developer, keeps levels of 2 or more with `ge`, the counterpart of
`FILTER`, and leaves out members on leave with `not`, the counterpart of
`MINUS`. The first query assigns the team with `or` over two conjunctions,
the counterpart of `BIND(IF(...))`: level 3 or more joins the platform
team, otherwise the tools team. `OPTIONAL` becomes a second query that
reports a manager only for candidates with a `reportsTo` triple.
[SPARQL query version](https://eyereasoner.github.io/eyemind/examples/deck/staffing-rq)

## What eyemind concludes

Ada, level 3, joins the platform team and reports to Grace; Linus, level
2, joins the tools team and has no manager on record: the two rows of the
SPARQL query, as triples.

```js
result_rdf(iri('https://example.org/staff#ada'), iri('https://example.org/staff#team'), iri('https://example.org/staff#platform'), 'default_graph')
result_rdf(iri('https://example.org/staff#ada'), iri('https://example.org/staff#manager'), iri('https://example.org/staff#grace'), 'default_graph')
```

## What the proof establishes

The checker answers the `candidate` calls again from the data, deciding the
comparison and the negation, and follows the branch of the disjunction each
answer took. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/staffing.jsonld examples/data/staffing.jsonld
node bin/eyemind.js --proof examples/staffing.jsonld examples/data/staffing.jsonld
node bin/eyemind.js --check-proof examples/proof/staffing.jsonld examples/staffing.jsonld examples/data/staffing.jsonld
```
