# Counting the people under each manager

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/org-chart.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/org-chart.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/org-chart.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/org-chart.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/org-chart.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=org-chart)

## The question

Everyone but the director reports to one manager, and the people under a
manager report to them directly or through others. How many people are
under each manager, and who are they?

## Intuitive answer

Ada has all six others under her, Grace three, and Alan and Linus one each. "Under" works like a family tree: those
who report to you, and those who report to them, all the way down. First find all these pairs, and then count them for
each manager.

## Historical background

The 2013 SPARQL 1.1 Recommendation added property paths and aggregates to
the query language. A reporting hierarchy illustrates how the two fit
together: a path finds people several reporting levels away, and an
aggregate counts them for each manager. Rules do both with recursion and
collection.
[W3C, SPARQL 1.1 Query Language](https://www.w3.org/TR/sparql11-query/)

## What we tell eyemind

The JSON-LD data gives seven people a name and, for all but Ada, a
manager. Two forward rules derive `under`: a direct report is under their
manager, and someone who reports to a person under a top manager is under
that top manager too. The query matches each manager with someone under
them, collects their people with `findall_sorted` over a graph pattern,
counts them with `rdf_count`, and collects the names' texts the same way. A
backward relation, `joined`, puts ", " between the texts with
`atom_concat`, as `GROUP_CONCAT` does. Both collections are sorted: their
order then rests on the values alone, not on the order in which the rules
derived the facts, which a checked proof requires. A rule has no
`ORDER BY` or `LIMIT`, so every manager is reported.
[SPARQL query version](https://eyereasoner.github.io/eyemind/examples/deck/org-chart-rq)

## What eyemind concludes

Ada has six people under her, Grace three, Alan and Linus one each: the
counts and names of the SPARQL query, which lists the first three.

```js
result_rdf(iri('https://example.org/org#ada'), iri('https://example.org/org#people'), 6, 'default_graph')
result_rdf(iri('https://example.org/org#ada'), iri('https://example.org/org#names'), literal('Alan, Barbara, Dennis, Grace, Ken, Linus', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')
```

## What the proof establishes

The proof lists the closed set of `under` triples the rules derive, and the
checker recomputes both collections, the count and the joined names from
it. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/org-chart.jsonld examples/data/org-chart.jsonld
node bin/eyemind.js --proof examples/org-chart.jsonld examples/data/org-chart.jsonld
node bin/eyemind.js --check-proof examples/proof/org-chart.jsonld examples/org-chart.jsonld examples/data/org-chart.jsonld
```
