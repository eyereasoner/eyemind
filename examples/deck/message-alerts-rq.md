# An alert belongs to one observation in SPARQL

[Query](https://github.com/eyereasoner/eyemind/blob/main/examples/message-alerts-rq.rq) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-alerts-rq.nt) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/message-alerts-rq.ttl) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/message-alerts-rq.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/message-alerts-rq.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=message-alerts-rq)

## The question

A sensor reports 21, 29 and 22 degrees in three RDF Messages of one log.
Which message raises an overheat alert, when the whole log is read at once?

## Intuitive answer

The second, with 29 degrees. Each message is looked at by itself and held against the limit of 25. The one before it
and the one after it stay below. Since every reading stays in its own message, the alert also knows which sensor and
which moment it is about.

## Historical background

The RDF Messages living document of the W3C RSP Community Group, dated
22 October 2026 and edited by Pieter Colpaert and Piotr Sowiński, defines an
RDF Message as "an RDF Dataset that is intended to be interpreted atomically
as a single communicative act". Messages in a stream are by default
"separate 'worlds' that should be interpreted independently", and blank
node identifiers are scoped to the message they occur in. Every message here
names its observation `_:reading`, yet the three readings stay three
observations, and a rule that reads one payload at a time cannot join one
message's sensor with another's temperature.
[RDF Messages](https://w3c-cg.github.io/rsp/spec/messages)

## What we tell eyemind

Replayed without `--stream-messages`, the log is the query's RDF data: each
message's envelope, in eyemind's `eymsg:` vocabulary, links its payload, and
each non-empty payload describes each triple of its message by an RDF
triple term. The `CONSTRUCT` query matches two triple terms of the same
payload, so the sensor and the temperature come from one message. A `FILTER`
keeps temperatures above 25.
[Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-n3) ·
[Messages that keep coming](https://eyereasoner.github.io/eyemind/BOOK#13-messages-that-keep-coming)

## What eyemind concludes

Only message 2 exceeds 25 degrees: its envelope identifies sensorA, records
29 and carries the overheat alert. Neither the first nor the cooler last
message raises one, the same three triples as the
[Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-n3).

```js
sparql_triple(iri('urn:eyemind:message-log:message-alerts-rq.nt#message2'), iri('https://example.org/alerts#alert'), iri('https://example.org/alerts#overheat'))
sparql_triple(iri('urn:eyemind:message-log:message-alerts-rq.nt#message2'), iri('https://example.org/alerts#temperature'), 29)
```

## What the proof establishes

The proof records the match inside the second payload and the comparison
with 25, and the checker answers the question again from the program, down
to the quads of the replayed log. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/message-alerts-rq.rq examples/data/message-alerts-rq.nt
node bin/eyemind.js --proof examples/message-alerts-rq.rq examples/data/message-alerts-rq.nt
node bin/eyemind.js --check-proof examples/proof/message-alerts-rq.jsonld examples/message-alerts-rq.rq examples/data/message-alerts-rq.nt
```
