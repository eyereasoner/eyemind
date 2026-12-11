# RDF Messages and streaming

*Updated 11 December 2026*

![Three envelopes on a conveyor carry sensor readings of 21, 29 and 22 degrees. A bell rings above the middle one only, and Mind says: each message on its own.](../assets/guides/rdf-messages/01-stream.svg)

<p aria-hidden="true"><em>Three envelopes on a conveyor carry sensor readings of 21, 29 and 22 degrees. A bell rings above the middle one only, and Mind says: each message on its own.</em></p>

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
links its payload, which describes each of the message's triples by an
RDF 1.2 triple term. A rule can compare messages, count them or follow them in
order, and the run has a proof that Checker verifies like any other. The
[alerts example](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-n3)'s
N3 rule reads the observation inside its envelope, so the alert stays with
its message:

```text
{
  ?envelope eymsg:payload ?payload .
  ?payload eymsg:triple <<( ?reading :sensor ?sensor )>> , <<( ?reading :temperature ?temperature )>> .
  ?temperature math:greaterThan 25 .
} => {
  ?envelope :alert :overheat ; :sensor ?sensor ; :temperature ?temperature .
} .
```

Only the second message, at 29 degrees, gets an alert. Logical English reads
messages too: in the
[sliding-window repair](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)
example, windows of three messages track when facts arrive and expire.

## Every rule language

Every rule language reads the same replay, one graph: the envelopes, and
for each non-empty payload, the payload IRI that `eymsg:payload` links, with
an `eymsg:triple` triple term for each triple of the message. A triple term
describes a triple without asserting it, so no payload triple holds in the
replay itself. A named graph of a message is an `eymsg:namedGraph` node of
its payload, with its `eymsg:graphName` and the `eymsg:triple` terms of its
triples. `eymsg:orderedEnvelopes` is a list, an RDF collection outside N3.
Notation3, SPARQL queries and updates, and SPARQL RL match a triple term with
the same standard pattern, as in the rule above; JSON-LD Rules with a call of
`rdf` whose object is a `triple` term, Prolog and Logic Script programs with
`triple(S, P, O)` in `rdf/4`, and Logical English with
`the payload contains the triple (S, P, O)`.

```text
SELECT ?n ?s ?o WHERE {
  ?envelope eymsg:offset ?n ; eymsg:payload ?payload .
  ?payload eymsg:triple <<( ?s ex:link ?o )>> .
}
```

Every one of these runs has a checked proof, as the N3 replay has; a SPARQL
Update writes its dataset. The RDF logic profiles and ODRL reason over one graph and read a
log only with `--stream-messages`.
[One message log, every rule language](message-languages.md) ·
[Alerts in JSON-LD Rules](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-jrl) ·
[in SPARQL](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-rq) ·
[in SPARQL RL](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-srl)

## One message at a time

`--stream-messages` runs the rules once per message instead, and nothing
carries over from one message to the next: the cooler third reading does not
inherit the alarm of the second. eyemind reads files, standard input and
HTTP(S) incrementally, so a message is answered as soon as it is complete,
however long the stream runs. Streamed messages have no proofs. Every input
language streams, and every one reads a message as its own triples, with no
envelope, so the rules match the triples directly: a SPARQL query answers and
a SPARQL Update writes a dataset once per message.

```sh
eyemind --stream-messages alerts.n3 readings.nt                     # one answer per message
eyemind --stream-messages alerts.n3 https://example.org/readings.nt # read over HTTP(S)
tail -f readings.nt | eyemind --stream-messages alerts.n3 -         # or from standard input
```

The playground runs the same: choose an output of independent RDF Messages.
[Try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-en-le)

## A background, closed once

![Checker holds a large background graph with a green tick and says: background closed once. Mind sorts arriving envelopes that share one shape onto one rule card and says: same shape, same rules.](../assets/guides/rdf-messages/02-background.svg)

<p aria-hidden="true"><em>Checker holds a large background graph with a green tick and says: background closed once. Mind sorts arriving envelopes that share one shape onto one rule card and says: same shape, same rules.</em></p>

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

<p aria-hidden="true"><em>Checker holds a contract card asking for sosa:madeBySensor, sosa:resultTime and a sosa:Observation type, and says: only what I ask for. Mind sets aside a card that would only add rdfs:Resource types and says: then I skip the other rules.</em></p>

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

## In detail

With an [RDF logic profile](rdf-profiles.md), `--stream-messages` treats
the other inputs as a background graph and writes, for each message, the
triples it adds to what the background alone concludes. The background is
closed once. Each shape of message, its properties and whether its values
are IRIs or literals of a datatype, gets the rule instances that can use one
of its triples, with background facts unfolded where they fix a property or
class; later messages of that shape only add their own facts. The result is
the same as running the whole program over the background and the message,
and the whole program runs instead when new triples could have any property,
as `owl:sameAs` between individuals makes, or when a negation could retract
a background conclusion. With `--qudt`, the compiler reads the units and
metadata of each message: a message whose units need catalog facts the
background lacks runs the whole program, compiled with its own units, and the
others, such as those of QUDT's builtin units, use the specialized rules.
`--program` prints the specialized program of each new shape, and `--stats`
says whether each message used one. `--to` writes each message's triples as
`turtle`, `trig`, `n-triples`, `n-quads` or `jelly`; Jelly messages, one per
message, form one Jelly stream. Streamed messages have no proofs.

An [output contract](rdf-profiles.md#output-contracts) prunes the specialized rules to
those that can contribute to a triple it asks for, following premises back
to the rules concluding them. A value counts only where a reader uses it:
a triple that `owl:sameAs` copies to an equal object serves no rule that
reads only its subject. See the
[observations](https://eyereasoner.github.io/eyemind/examples/deck/observations-owl2rl) deck.

SHACL shapes state both contracts, which are trusted and not validated, and
plan the rules as [rdfjs-inference-engine](https://github.com/pietercolpaert/rdfjs-inference-engine/blob/main/SHACL-OPTIMIZATION.md)
does, by property and class. A rule whose schema premise, such as
`rdfs:domain` or `owl:FunctionalProperty`, the background lacks is left out.
`--shacl-in FILE` reads the input shapes: each property shape is a pattern of
message triples, its path the property and its value what `sh:datatype`,
`sh:nodeKind`, `sh:class`, `sh:hasValue` or `sh:in` allows, in the default
graph; other paths allow triples of each of their predicates. Only rules that
can read a property or class of the background, the messages or a kept rule
stay, and they are specialized to these patterns when the background loads;
a message whose triples are all instances of them uses that program, and one
with other triples gets rules of its own shape. When every input shape is
closed, a message triple whose property no shape names or ignores is dropped
first; `--stats` reports `conforms` and `dropped` per message.
`--shacl-out FILE` reads output shapes as an output contract. Each property
shape asks for triples of its path with the values it allows. Planning
keeps rules that conclude those triples and rules they depend on. A variable
property or class in a rule takes the values its schema premise has in the
background, as partial evaluation gives them. Planned rules derive what the shapes lead to,
not every OWL 2 RL consequence: equality that the output does not ask for is
not derived. See the
[shape-planning](https://eyereasoner.github.io/eyemind/examples/deck/shape-planning-owl2rl) deck,
and the [readings](https://eyereasoner.github.io/eyemind/examples/deck/readings-skos-qudt)
deck for SKOS and QUDT over messages in Jelly.

## Standards

All [RDF Messages tests](https://w3c-cg.github.io/rsp/spec/messages-tests)
pass on every `npm test`, and `writeRdfMessages` of `eyemind/messages`
writes logs in every format.
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md) ·
[Standards and formats](standards.md)
