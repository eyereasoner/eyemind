# One message log, every rule language

*Updated 10 December 2026*

![Mind holds out one envelope. Three arrows lead from it to three cards: a quoted graph in braces, a named graph, and a triple term in double angle brackets. Mind says: one log. Checker says: three ways to read it.](../assets/guides/message-languages/01-three-views.svg)

<p aria-hidden="true"><em>Mind holds out one envelope. Three arrows lead from it to three cards: a quoted graph in braces, a named graph, and a triple term in double angle brackets. Mind says: one log. Checker says: three ways to read it.</em></p>

An [RDF Message](https://w3c-cg.github.io/rsp/spec/messages) is a small
RDF dataset that is meant to be read on its own: a sensor reading, a badge
request, a heartbeat. eyemind reads a log of such messages in every one of
its rule languages: Notation3, JSON-LD Rules, Prolog, Logical English,
SPARQL RL, SPARQL queries and SPARQL Update. Each of them compiles to Logic
Script, eyemind's own language, so a Logic Script program reads the log as
well. This guide follows one question through all of them: a sensor reports 21, 29 and 22 degrees in
three messages, and which message raises an overheat alert?
[RDF Messages and streaming](rdf-messages.md) introduces message logs
themselves.

## The log

The log is N-Triples with a `MESSAGE` line after each message. Every
message calls its observation `_:reading`, but a blank node belongs to its
message, so these are three observations.

```text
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

eyemind reads a log in two ways. Without options it replays the whole log as
one input, so rules can compare messages, and the run has a checked proof.
With `--stream-messages` it runs the rules once per message, and nothing
carries over.

## One replay, three views

The replay describes the log in eyemind's message vocabulary, `eymsg:` for
`https://eyereasoner.github.io/eyemind/vocab/message#`. Each message has an
envelope, `<urn:eyemind:message-log:FILE#messageN>`, with its `eymsg:offset`,
its `eymsg:nextEnvelope` and, when it is not empty, its payload
`<...#messageN/payload>` linked by `eymsg:payloadGraph`. The envelopes never
state the payload's triples outright, so a rule cannot mix one message's
sensor with another's temperature by accident. What differs between the
languages is how they reach a payload's triples.

| Languages | The payload is | A rule reaches it with |
| --- | --- | --- |
| Notation3, and Logic Script programs | A quoted graph, named with `log:nameOf` | `?payload log:nameOf ?data . ?data log:includes { ... }` |
| JSON-LD Rules, Prolog, Logical English, SPARQL queries and updates | A named graph, named by the payload IRI | A `graph` node, `rdf(S, P, O, Payload)`, a three-place binding, `GRAPH ?payload` |
| SPARQL RL | Triple terms the payload links | `?payload eymsg:payloadTriple <<( ?s ?p ?o )>>` |

Notation3 can hold a graph as a value, and so can a Logic Script program, so
they quote it.
The languages of RDF datasets give each payload a named graph instead. A
SPARQL RL rule set reads one graph and has no `GRAPH`, so its payload links
each of its triples as an RDF 1.2 triple term. All three views carry the
same envelopes and the same payload IRIs.

## The alert in each language

![Checker opens a box labelled payload 2 that holds sensor A and 29 °C, with a bell ringing above it, next to closed boxes labelled payload 1 and payload 3. Checker says: same box, same message. Mind says: GRAPH ?payload opens one box.](../assets/guides/message-languages/02-payload-box.svg)

<p aria-hidden="true"><em>Checker opens a box labelled payload 2 that holds sensor A and 29 °C, with a bell ringing above it, next to closed boxes labelled payload 1 and payload 3. Checker says: same box, same message. Mind says: GRAPH ?payload opens one box.</em></p>

Each version below finds the envelope, opens its payload, and reads the
sensor and the temperature from that one payload. The Notation3 rule reads
the quoted graph:

```text
{
  ?envelope eymsg:payloadGraph ?payload .
  ?payload log:nameOf ?data .
  ?data log:includes { ?reading :sensor ?sensor ; :temperature ?temperature } .
  ?temperature math:greaterThan 25 .
} => {
  ?envelope :alert :overheat ; :sensor ?sensor ; :temperature ?temperature .
} .
```

[Notation3 alerts](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-n3)

A SPARQL query opens the named graph with `GRAPH`:

```text
CONSTRUCT {
  ?envelope :alert :overheat ; :sensor ?sensor ; :temperature ?temperature .
}
WHERE {
  ?envelope eymsg:payloadGraph ?payload .
  GRAPH ?payload { ?reading :sensor ?sensor ; :temperature ?temperature . }
  FILTER (?temperature > 25)
}
```

[SPARQL alerts](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-rq)

JSON-LD Rules open it with a `graph` node, whose `@id` is the payload:

```json
{
  "@type": "Query",
  "if": [
    { "@id": "var:envelope", "payloadGraph": "var:payload" },
    { "@id": "var:payload", "graph": { "@id": "var:reading", "sensor": "var:sensor", "temperature": "var:temperature" } }
  ],
  "and": [{ "call": "rdf_order", "args": [{ "@id": "var:temperature" }, 25, ">"] }],
  "then": { "@id": "var:envelope", "alert": "ex:overheat", "sensor": "var:sensor", "temperature": "var:temperature" }
}
```

[JSON-LD Rules alerts](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-jrl)

A SPARQL RL rule matches two triple terms of the same payload, joined by
the reading:

```text
RULE { ?envelope :alert :overheat ; :sensor ?sensor ; :temperature ?temperature }
WHERE {
  ?envelope eymsg:payloadGraph ?payload .
  ?payload eymsg:payloadTriple <<( ?reading :sensor ?sensor )>> .
  ?payload eymsg:payloadTriple <<( ?reading :temperature ?temperature )>> .
  FILTER (?temperature > 25)
}
```

[SPARQL RL alerts](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-srl)

In Prolog the graph is the fourth place of `rdf/4`:

```text
alert(Envelope, Sensor, Temperature) :-
    rdf(Envelope, iri('https://eyereasoner.github.io/eyemind/vocab/message#payloadGraph'), Payload, default_graph),
    rdf(Reading, iri('https://example.org/alerts#sensor'), Sensor, Payload),
    rdf(Reading, iri('https://example.org/alerts#temperature'), Temperature, Payload),
    Temperature > 25.

?- alert(Envelope, Sensor, Temperature).
```

In Logical English a three-place RDF binding puts the graph name last:

```text
the RDF properties are:
    *an envelope* carries *a payload* is eymsg:payloadGraph.
    *a reading* comes from *a sensor* in *a payload* is ex:sensor.
    *a reading* measures *a temperature* in *a payload* is ex:temperature.

the knowledge base alerts includes:
an envelope E raises an alert for a sensor S at a temperature T
if E carries a payload P
and a reading R comes from S in P
and R measures T in P
and T > 25.
```

Every version finds the same alert, and every proof checks. Logical English
says it as a sentence:

```text
urn:eyemind:message-log:message-alerts-n3.nt#message2 raises an alert for ex:sensorA at 29.
```

Only the second message is above 25 degrees. The first and the cooler third
message raise no alert.

## Replay or stream

![On the left Checker ticks a whole scroll of envelopes and says: the whole log, with a proof. On the right Mind unwraps envelopes on a conveyor one at a time and says: one at a time, just the triples.](../assets/guides/message-languages/03-replay-or-stream.svg)

<p aria-hidden="true"><em>On the left Checker ticks a whole scroll of envelopes and says: the whole log, with a proof. On the right Mind unwraps envelopes on a conveyor one at a time and says: one at a time, just the triples.</em></p>

Replay suits questions about the log as a whole: which message came first,
how many raised an alert, what changed between two messages. Its answers
have proofs, and `--check-proof` checks them against the same log.

```sh
eyemind --proof examples/message-alerts-rq.rq examples/data/message-alerts-rq.nt > proof.js
eyemind --check-proof proof.js examples/message-alerts-rq.rq examples/data/message-alerts-rq.nt
```

`--stream-messages` suits a stream that never ends: each message is answered
as soon as it is complete, from files, standard input or HTTP(S), and
nothing carries over. Streamed answers have no proofs. Notation3 and Logic
Script still read each message through its envelope, so the alert rule above
works in both modes. The other languages read a streamed message's triples
as plain data, with no envelope, so their streaming rules match the triples
directly. A SPARQL query answers, and a SPARQL Update writes its dataset,
once per message:

```text
CONSTRUCT { ?reading :alert :overheat }
WHERE { ?reading :sensor ?sensor ; :temperature ?t . FILTER (?t > 25) }
```

```sh
eyemind --stream-messages alerts.rq examples/data/message-alerts-rq.nt
```

Only the second message's run writes an alert, for its own `_:reading`.
[Badge requests in Logical English](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)
stream the same way, with the departments' rules as a background beside each
message.

## Limits

A replayed payload with named graphs of its own cannot become one named
graph, because a dataset cannot nest graphs. Replay such a log with
Notation3 or a Logic Script program, which quote graphs inside graphs, or
stream it.
The RDF logic profiles and ODRL reason over one graph and read a log only
with `--stream-messages`; there they close a background once and specialize
their rules to each shape of message, as
[RDF Messages and streaming](rdf-messages.md) describes.
