# A provenance chain

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/provenance-chain.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/provenance-chain.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/provenance-chain.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/provenance-chain.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/provenance-chain.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=provenance-chain)

## The question

A city's open-data portal publishes datasets built from other datasets.
One source, the hospital admissions, may only be used under a restrictive
licence. Which published datasets depend on it, however indirectly, and
who is responsible for them? Which are clear for release?

## Intuitive answer

Two do: the asthma risk map and the risk dashboard. The monthly air report is clear. Think of a stream: whatever goes
in at the source flows along to everything downstream. The hospital data is two steps above the map and three above
the dashboard, and its restriction travels with it. For the air report we go upstream and meet nothing restricted.

## Historical background

The W3C Provenance Working Group published the PROV family of documents on
30 April 2013, with the data model PROV-DM, the ontology PROV-O, the
notation PROV-N and the constraints PROV-CONSTRAINTS as Recommendations.
PROV defines provenance as "information about entities, activities, and
people involved in producing a piece of data or thing", which can be used
to assess its quality, reliability or trustworthiness. In PROV-O, an
entity `prov:wasGeneratedBy` an activity that `prov:used` other
entities, `prov:wasDerivedFrom` is "a transformation of an entity into
another", and `prov:wasAttributedTo` ascribes an entity to an agent.
PROV-O notes that chains of entities can be formed with
`prov:wasDerivedFrom`; the rules here follow such chains to the source
whose licence restricts every dataset built on it.
[PROV Overview](https://www.w3.org/TR/prov-overview/) ·
[PROV-O](https://www.w3.org/TR/prov-o/)

## What we tell eyemind

The JSON-LD data uses PROV-O directly: six entities, four activities and
eight agents. The hospital admissions are aggregated by district, joined
with open air-quality readings into an asthma risk map, and charted into a
risk dashboard; the readings are also averaged into a monthly air report.
The risk map, the dashboard and the air report are published.

A tabled backward relation `depends_on` closes `prov:wasDerivedFrom`:
a dataset depends on what it was derived from, and on everything that
depends on in turn. `restricted` passes a source's restrictive licence,
found by a nested node pattern with `@type`, down to every dataset that
depends on it. The first query reports each published dataset that is
restricted, its source and licence, and the agents responsible: the one it
is attributed to, and the one associated with the activity that generated
it. The second finds the published datasets with no restriction, by a
negation over `restricted` with anonymous variables for the source and
the licence.

## What eyemind concludes

The asthma risk map depends on the hospital admissions through two
derivations and the risk dashboard through three; both inherit the
restrictive health licence. The open-data team and Ben answer for the risk
map, the press office and Cleo for the dashboard. The admissions by
district are restricted too, but not published, so no query reports them.
The monthly air report is clear for release.

```js
result_rdf(iri('http://example.org/city-data#risk-dashboard'), iri('http://example.org/city-data#dependsOnRestricted'), iri('http://example.org/city-data#hospital-admissions'), 'default_graph')
result_rdf(iri('http://example.org/city-data#risk-dashboard'), iri('http://example.org/city-data#responsibleAgent'), iri('http://example.org/city-data#press-office'), 'default_graph')
result_rdf(iri('http://example.org/city-data#monthly-air-report'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/city-data#ClearForRelease'), 'default_graph')
```

## What the proof establishes

The proof records the table of `depends_on` calls along each chain, and
the checker answers each one again from the program, down to the
`prov:wasDerivedFrom` triples of the data. The clearance of the air
report rests on the empty answer to the search for a restricted source
upstream of it. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/provenance-chain.jsonld examples/data/provenance-chain.jsonld
node bin/eyemind.js --proof examples/provenance-chain.jsonld examples/data/provenance-chain.jsonld
node bin/eyemind.js --check-proof examples/proof/provenance-chain.jsonld examples/provenance-chain.jsonld examples/data/provenance-chain.jsonld
```
