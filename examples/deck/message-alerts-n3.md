# An alert belongs to one observation

*Independent sensor messages raise an alert only for the observation above the temperature threshold.*

[message-alerts-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/message-alerts-n3.n3) · [data/message-alerts-n3.nt](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-alerts-n3.nt) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/message-alerts-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/message-alerts-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/message-alerts-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=message-alerts-n3)

---

## The question

Which observation raises an alarm when a sensor reports 21, 29 and 22 degrees?

---

## Intuitive answer

The second, with 29 degrees. Each message is looked at by itself and held against the limit of 25. The one before it
and the one after it stay below. Since every reading stays in its own message, the alert also knows which sensor and
which moment it is about.

---

## Historical background

When the International Meteorological Organization was agreed on in Vienna
in September 1873, its purpose was to exchange observations between
countries. A temperature is worth little in such an exchange without its
station and its time. The same holds for the sensors here. Each message
keeps a reading together with the observation it belongs to, so an alert
cannot land on the wrong one.
[International Meteorological Organization](https://en.wikipedia.org/wiki/International_Meteorological_Organization) · [RDF Messages Community Group specification](https://w3c-cg.github.io/rsp/spec/messages)

---

## What the program says

`message-alerts-n3.n3`:

```n3
# A sensor reports temperatures of 21, 29 and 22 degrees in separate messages.
# Only the middle observation exceeds the threshold and produces an alert.
# The rule reads the whole log replayed, each payload the triple terms of its
# triples; --stream-messages gives a run only one message's own triples.
# See https://w3c-cg.github.io/rsp/spec/messages
@prefix : <https://example.org/alerts#> .
@prefix eymsg: <https://eyereasoner.github.io/eyemind/vocab/message#> .
@prefix math: <http://www.w3.org/2000/10/swap/math#> .

{
    ?envelope eymsg:payload ?payload .
  ?payload eymsg:triple <<( ?reading :sensor ?sensor )>> , <<( ?reading :temperature ?temperature )>> .
  ?temperature math:greaterThan 25 .
} => {
  ?envelope :alert :overheat ; :sensor ?sensor ; :temperature ?temperature .
} .
```

`data/message-alerts-n3.nt`:

```n-triples
# Three observations of one sensor. The companion rules alert only on 29,
# showing that the last, cooler message does not inherit the previous alert.
# See https://w3c-cg.github.io/rsp/spec/messages
VERSION "1.2-messages"
_:reading <https://example.org/alerts#sensor> <https://example.org/alerts#sensorA> .
_:reading <https://example.org/alerts#temperature> "21"^^<http://www.w3.org/2001/XMLSchema#integer> .
MESSAGE
_:reading <https://example.org/alerts#sensor> <https://example.org/alerts#sensorA> .
_:reading <https://example.org/alerts#temperature> "29"^^<http://www.w3.org/2001/XMLSchema#integer> .
MESSAGE
_:reading <https://example.org/alerts#sensor> <https://example.org/alerts#sensorA> .
_:reading <https://example.org/alerts#temperature> "22"^^<http://www.w3.org/2001/XMLSchema#integer> .
MESSAGE
```

---

## What eyemind concludes

```n3
@prefix : <https://example.org/alerts#> .

<urn:eyemind:message-log:message-alerts-n3.nt#message2> :alert :overheat .
<urn:eyemind:message-log:message-alerts-n3.nt#message2> :sensor :sensorA .
<urn:eyemind:message-log:message-alerts-n3.nt#message2> :temperature 29 .
```

Only message 2 exceeds 25 degrees. Its envelope identifies sensorA, records 29 and carries the overheat alert. The last, cooler message creates no alert.

The check report records these claims as terms:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
rdf(iri('urn:eyemind:message-log:message-alerts-n3.nt#message2'), iri('https://example.org/alerts#alert'), iri('https://example.org/alerts#overheat'))
rdf(iri('urn:eyemind:message-log:message-alerts-n3.nt#message2'), iri('https://example.org/alerts#sensor'), iri('https://example.org/alerts#sensorA'))
rdf(iri('urn:eyemind:message-log:message-alerts-n3.nt#message2'), iri('https://example.org/alerts#temperature'), 29)
```

---

## Why these conclusions follow

The N-Triples log keeps every observation in its own message and blank-node scope. The rule reads two triple terms of one payload and compares its temperature with 25. The payload describes each triple of its message by an RDF triple term, which states nothing by itself, the same replay that every rule language reads.

The replay vocabulary describes the stream; its envelope links do not assert
the payload triples in the outer graph. Rules can inspect and deliberately
combine envelopes when replaying a whole log.

See the [RDF Messages living draft](https://w3c-cg.github.io/rsp/spec/messages)
and its [interoperability cases](https://w3c-cg.github.io/rsp/spec/messages-tests).

---

## What the proof establishes

The report ends with `verdict('checked')`. The checker reads the clauses from
the compiled program and never runs the reasoning engine: it answers the
original questions from the proof's call tables, checking each by expanding
its call one level against the program, requires each `derived` listing to be
closed, and replays the recorded firing of each listed fact, computing the
temperature comparison and other primitives again. The verdict establishes
that the claims follow from the compiled program and are every answer of its
original questions.

The saved proof is for whole-log replay. Streaming runs each message
independently; use replay when generating or checking a proof.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/message-alerts-n3.n3 examples/data/message-alerts-n3.nt
node bin/eyemind.js --proof examples/message-alerts-n3.n3 examples/data/message-alerts-n3.nt
node bin/eyemind.js --check-proof examples/proof/message-alerts-n3.jsonld examples/message-alerts-n3.n3 examples/data/message-alerts-n3.nt
```

With `--stream-messages` every rule language reads each message as its own
triples, with no envelope, so this rule, which reads envelopes, concludes
nothing there. A streaming rule matches the reading directly:

```n3
{ ?reading :sensor ?sensor ; :temperature ?temperature . ?temperature math:greaterThan 25 }
  => { ?reading :alert :overheat } .
```

Each run sees one message, and derived facts are discarded before the next.
Node reads files, stdin and HTTP(S) incrementally; the playground processes
its loaded text with the same message boundaries.
