# RDF Messages and streaming

*Updated 6 December 2026*

![Three envelopes on a conveyor carry sensor readings of 21, 29 and 22 degrees. A bell rings above the middle one only, and Mind says: each message on its own.](../assets/guides/rdf-messages/01-stream.svg)

Sensors, logs and services rarely send one graph and stop. They send
messages: a reading, then another, then a heartbeat with nothing in it.
[RDF Messages](https://w3c-cg.github.io/rsp/spec/messages) give such a
stream a standard shape, and eyemind reasons over it in two ways: over the
whole log at once, with a checked proof, or over each message as it arrives.

## A log of messages

A message log is ordinary RDF with boundaries. In N-Triples or N-Quads each
message ends with a `MESSAGE` line; Turtle, TriG, RDF/XML, NDJSON-LD (one JSON
object per line) and Jelly streams carry the same boundaries in their own
syntax. Here are three readings of one sensor:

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

Each message is its own scope. The label `_:reading` occurs in all three,
but it names three different readings, and an empty message still counts as
one.
[Message boundaries](https://eyereasoner.github.io/eyemind/examples/deck/message-boundaries-n3)

## The whole log, with a proof

By default the rules see the whole log replayed as ordered envelopes in the
`eymsg:` vocabulary: the log lists its envelopes in order, and each envelope
holds its payload as a quoted graph. A rule can compare messages, count them or follow them in
order, and the run has a proof that Checker verifies like any other. The
[alerts example](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-n3)'s
N3 rule reads the observation inside its envelope, so the alert stays with
its message:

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

Only the second message, at 29 degrees, gets an alert. Logical English reads
messages too: in the
[sliding-window repair](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-le)
example, windows of three messages track when facts arrive and expire.

## One message at a time

`--stream-messages` runs the rules once per message instead, and nothing
carries over from one message to the next: the cooler third reading does not
inherit the alarm of the second. eyemind reads files, standard input and
HTTP(S) incrementally, so a message is answered as soon as it is complete,
however long the stream runs. Streamed messages have no proofs.

```sh
eyemind --stream-messages alerts.n3 readings.nt                     # one answer per message
eyemind --stream-messages alerts.n3 https://example.org/readings.nt # read over HTTP(S)
tail -f readings.nt | eyemind --stream-messages alerts.n3 -         # or from standard input
```

The playground runs the same: choose an output of independent RDF Messages.
[RDF Messages in the README](https://eyereasoner.github.io/eyemind/#rdf-messages) ·
[Try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=message-alerts-n3)

## A background, closed once

![Checker holds a large background graph with a green tick and says: background closed once. Mind sorts arriving envelopes that share one shape onto one rule card and says: same shape, same rules.](../assets/guides/rdf-messages/02-background.svg)

With an RDF logic profile such as `--owl2rl`, the other inputs form a
background graph, an ontology or a register, and each message gets the
triples it adds to what the background alone concludes. The background is
closed once. Messages tend to repeat a shape: the same properties, with IRIs
or literals of the same datatypes. eyemind specializes the rules to each
shape the first time it sees it, unfolding the background where it fixes a
property or class, and every later message of that shape only adds its own
facts. The answers are the same as running the whole program over the
background and the message; where they might not be, as when `owl:sameAs`
could give a triple any property, the whole program runs. `--stats` says
which program each message used.
[Sensor observations](https://eyereasoner.github.io/eyemind/examples/deck/observations-owl2rl)

## Only what you ask for

![Checker holds a contract card asking for sosa:madeBySensor, sosa:resultTime and a sosa:Observation type, and says: only what I ask for. Mind sets aside a card that would only add rdfs:Resource types and says: then I skip the other rules.](../assets/guides/rdf-messages/03-contract.svg)

An output contract says which triples a consumer wants, as Logic Script
`query(rdf(S, P, O))` statements or as SHACL output shapes with
`--shacl-out`. eyemind then keeps only the rules that can contribute to
those triples, following their premises back, and writes nothing else. SHACL
input shapes, given with `--shacl-in`, describe the messages in advance, so
the rules are specialized before the first message arrives; with closed
shapes, a triple no shape names is dropped first.

```sh
eyemind --owl2rl --stream-messages ontology.ttl contract.js messages.trig
eyemind --owl2rl --stream-messages --shacl-in in.ttl --shacl-out out.ttl ontology.ttl messages.trig
```

The same works for SKOS and QUDT over a Jelly stream, and ODRL evaluates
each streamed request against a background of policies.
[Shape planning](https://eyereasoner.github.io/eyemind/examples/deck/shape-planning-owl2rl) ·
[Readings with SKOS and QUDT](https://eyereasoner.github.io/eyemind/examples/deck/readings-skos-qudt) ·
[Policies with ODRL](odrl.md)

## Standards

All [RDF Messages tests](https://w3c-cg.github.io/rsp/spec/messages-tests)
pass on every `npm test`, and `writeRdfMessages` of `eyemind/messages`
writes logs in every format.
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md) ·
[Standards and formats](standards.md)
