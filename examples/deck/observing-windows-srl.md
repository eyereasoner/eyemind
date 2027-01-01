# When can Mira use the telescope?

[observing-windows-srl.srl](https://github.com/eyereasoner/eyemind/blob/main/examples/observing-windows-srl.srl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/observing-windows-srl.ttl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/observing-windows-srl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/observing-windows-srl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=observing-windows-srl)

## The question

Mira’s team has booked the Ridge telescope for three hours. At 20:45
she is still on the team and the telescope is theirs. Can she observe?
What about 22:00, when a fresh forecast promises clear skies?

## Intuitive answer

Neither at 20:45 nor at 22:00. She can observe from 20:00 to 20:30 and from 21:00 to 22:00. Put the strips of time
above each other: on the team, telescope booked, clear sky. Where all three cover each other, she can look. An overlap
begins with the latest start and ends with the earliest end. At 20:45 no clear sky is forecast, and at 22:00 the sky
clears just as her membership ends.

## Historical background

James Allen’s calculus of time intervals, from 1983, distinguishes periods
that meet at a boundary from periods that overlap. The W3C’s [Time Ontology
in OWL](https://www.w3.org/TR/owl-time/) describes these relations. That
distinction matters here. If the sky clears the instant Mira’s access ends,
she gets zero minutes at the telescope.

[RDF 1.2 Concepts](https://www.w3.org/TR/rdf12-concepts/) describes triple
terms and reifiers. They let us give the same statement several periods
of validity. The SPARQL rules here define how those periods combine.

## What we tell eyemind

All times are UTC on 14 December 2026.

| Statement | From | Until |
| --- | --- | --- |
| Mira belongs to project Orion | 19:00 | 22:00 |
| Orion has booked Ridge | 20:00 | 23:00 |
| Early forecast of clear sky | 19:30 | 20:30 |
| Middle forecast of clear sky | 21:00 | 22:30 |
| Late forecast of clear sky | 22:00 | 23:00 |

Each forecast describes the same triple term, `<<( :Ridge :sky :clear )>>`.
A **reifier** identifies one report about that statement. Here is the first.

```turtle
:early rdf:reifies <<( :Ridge :sky :clear )>> ;
  :from "2026-12-14T19:30:00Z"^^xsd:dateTime ;
  :until "2026-12-14T20:30:00Z"^^xsd:dateTime .
```

The two dates belong to `:early`. Keeping them together prevents a rule
from pairing the first forecast’s start with the last forecast’s end.
The program never asserts that the sky is clear without a time limit.

## What eyemind concludes

**Mira has 90 minutes in two windows.** Follow the times through the rules.

1. Membership and booking overlap from **20:00 to 22:00**. The first
   rule creates a reifier for Mira’s access with those limits.
2. The second rule reads that inferred interval and intersects it with
   each forecast. It derives **20:00–20:30** and **21:00–22:00**.
   The late forecast only touches the end of access.
3. The last rule tests five instants. A window includes its start and
   excludes its end. Only two checks succeed.

```turtle
:at2000 :holds <<( :Mira :canObserveWith :Ridge )>> .
:at2100 :holds <<( :Mira :canObserveWith :Ridge )>> .
```

At 20:30 and 20:45 no forecast supports clear skies. At 22:00 the sky
is forecast to be clear, but Mira’s membership has expired.

These are the two successful checks in the proof report.

```js
inf(iri('https://example.org/sky/at2000'), iri('https://example.org/sky/holds'), triple(iri('https://example.org/sky/Mira'), iri('https://example.org/sky/canObserveWith'), iri('https://example.org/sky/Ridge')))
inf(iri('https://example.org/sky/at2100'), iri('https://example.org/sky/holds'), triple(iri('https://example.org/sky/Mira'), iri('https://example.org/sky/canObserveWith'), iri('https://example.org/sky/Ridge')))
```

## What the proof establishes

Each inferred window links back through `:basedOn` to a forecast and
the access record. That record in turn links to the membership and
booking. At each step the rule takes the later start and the earlier
end, keeping the result only when the start precedes the end.

The checker verifies the derivations and completeness of the answers.
The saved report ends with `verdict('checked')`. The forecast data
remains an assumption. A gap in coverage tells us nothing about the
actual weather.

## Try it

In the Playground, change just the membership end from
`2026-12-14T22:00:00Z` to `2026-12-14T21:00:00Z`. The booking and forecasts
stay the same. The second window disappears because it now starts exactly
when access ends. Only the 20:00 check succeeds.

To run the original example and verify its saved proof, use

```sh
node bin/eyemind.js examples/observing-windows-srl.srl
node bin/eyemind.js --proof examples/observing-windows-srl.srl
node bin/eyemind.js --check-proof examples/proof/observing-windows-srl.jsonld examples/observing-windows-srl.srl
```
