# An alert belongs to one observation

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/message-alerts.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-alerts.nt) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/message-alerts.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/message-alerts.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/message-alerts.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=message-alerts)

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

Replayed without `--stream-messages`, the log is one RDF graph: each
message's envelope, in eyemind's `eymsg:` vocabulary, links its payload, and
each non-empty payload describes each triple of its message by an RDF
triple term. JSON-LD cannot write a triple term, so the `Query` matches two
with calls of `rdf`, the quad relation, whose object is a `triple` term: the
sensor and the temperature come from the same payload. An
`rdf_order` goal compares the temperature with 25, and the head writes the
alert on the envelope.
[Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-n3) ·
[Messages that keep coming](https://eyereasoner.github.io/eyemind/BOOK#13-messages-that-keep-coming)

## What eyemind concludes

Only message 2 exceeds 25 degrees: its envelope identifies sensorA, records
29 and carries the overheat alert. Neither the first nor the cooler last
message raises one, the same three triples as the
[Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-n3).

```js
result_rdf(iri('urn:eyemind:message-log:message-alerts.nt#message2'), iri('https://example.org/alerts#alert'), iri('https://example.org/alerts#overheat'), 'default_graph')
result_rdf(iri('urn:eyemind:message-log:message-alerts.nt#message2'), iri('https://example.org/alerts#temperature'), 29, 'default_graph')
```

## What the proof establishes

The proof records the match inside the second payload and the comparison
with 25, and the checker answers the question again from the program, down
to the quads of the replayed log. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/message-alerts.jsonld examples/data/message-alerts.nt
node bin/eyemind.js --proof examples/message-alerts.jsonld examples/data/message-alerts.nt
node bin/eyemind.js --check-proof examples/proof/message-alerts.jsonld examples/message-alerts.jsonld examples/data/message-alerts.nt
```
