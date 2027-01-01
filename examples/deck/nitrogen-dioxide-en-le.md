# Nitrogen dioxide per hour in Logical English

*Which hours were above the hourly limit value, and why is a measurement missing?*

[Source](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-en.le) · [Turtle data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-en.ttl) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-en-le.jsonld) · [Check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-en-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-en-le)

[All language versions](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)

## The question

Three fictional monitoring stations measure nitrogen dioxide every hour from
7 to 11 o'clock. Each station keeps its hourly values as one RDF literal: a
SPARQL CDT map from hour to value, with `null` for an hour without a
measurement. Which hours are above the hourly limit value of 200 µg/m³, how
often does that happen per station, what is the highest hourly value, and
does a missing measurement coincide with maintenance?

## Intuitive answer

Stationsplein and Havenkade are each above the limit twice, and Parkweg never. The highest value is 231, at
Stationsplein. Go along the row of hours and hold each value next to 200. An empty place is not a zero. It means that
we do not know. So for each gap the next question is why: at Stationsplein there was maintenance, and at Parkweg
nobody knows.

## Historical background

Directive 2008/50/EC sets an hourly limit value of 200 µg/m³ for nitrogen
dioxide, which may not be exceeded more than 18 times per calendar year. The
example counts only the exceedances of one morning.
[Directive 2008/50/EC](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig and Gregory Todd Williams proposed the SPARQL CDTs: lists and
maps as RDF literals with the datatypes `cdt:List` and `cdt:Map`, with
functions, the FOLD aggregate and the UNFOLD operator in SPARQL. A series of
measurements thus stays one value in the graph.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## What we tell eyemind

The Turtle data give each station a map and a list:

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

Logical English reads a `cdt:List` as a list and a `cdt:Map` as a list of
`[key, value]` pairs. `null` becomes the name `null`. The rules therefore
use ordinary list conditions:

```text
a station S measures at hour a time T a concentration of a value W µg per m3
    if S has the hourly values a table M
    and [T, W] is in M
    and W is different from null.
```

An hour with `[T, null]` in the table misses a measurement. It is in the
maintenance hours, or the reason is unknown.

## What eyemind concludes

```text
% query exceedances
ex:stationsplein exceeds the hourly limit value at hour 8 by 5 µg per m3.
ex:stationsplein exceeds the hourly limit value at hour 9 by 31 µg per m3.
ex:havenkade exceeds the hourly limit value at hour 9 by 14 µg per m3.
ex:havenkade exceeds the hourly limit value at hour 10 by 2 µg per m3.

% query counts
ex:stationsplein exceeds the hourly limit value 2 times.
ex:parkweg exceeds the hourly limit value 0 times.
ex:havenkade exceeds the hourly limit value 2 times.

% query highest
ex:stationsplein measures at most 231 µg per m3.
ex:parkweg measures at most 81 µg per m3.
ex:havenkade measures at most 214 µg per m3.

% query missing
ex:stationsplein misses the measurement of hour 10 because of maintenance.
ex:parkweg misses the measurement of hour 9 because of unknown.
```

```js
struct('le:answer', 'counts', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'missing', iri('https://example.org/lucht/parkweg'), 9, 'unknown')
```

## What the proof establishes

The report gives `verdict('checked')`. Every answer rests on the map as
eyemind reads it from the Turtle data. The count and the maximum collect all
hours from complete tables.

## Try it

```sh
node bin/eyemind.js examples/nitrogen-dioxide-en.le examples/data/nitrogen-dioxide-en.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-en-le.jsonld examples/nitrogen-dioxide-en.le examples/data/nitrogen-dioxide-en.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-en.le examples/data/nitrogen-dioxide-en.ttl
```

Add `9` to the maintenance hours of `ex:parkweg`. The missing measurement of
hour 9 is then explained by maintenance.
