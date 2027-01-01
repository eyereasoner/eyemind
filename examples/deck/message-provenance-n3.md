# A named graph inside a message

*Reporters and named-graph readings join within each message without crossing its boundary.*

[message-provenance-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/message-provenance-n3.n3) · [data/message-provenance-n3.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-provenance-n3.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/message-provenance-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/message-provenance-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/message-provenance-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=message-provenance-n3)

---

## The question

How can a report stay tied to its station when successive messages use the same graph name?

---

## Intuitive answer

By never looking outside the letter. Both messages call their graph "readings", as two letters can both have a page 1.
The page of station A belongs to the letter of station A. So the rule reads the sender and the reading within one
message, and 24 degrees never ends up with station B.

---

## Historical background

In 2005 Jeremy Carroll, Christian Bizer, Pat Hayes and Patrick Stickler gave
RDF graphs names, so that a graph could be the subject of statements about
who vouched for it. SPARQL took named graphs up, and TriG writes them down.
This example adds the boundary of a message around them. When two stations
use the same graph name, each name still means the graph in its own message.
[Named Graphs, Provenance and Trust](https://tjkopena.com/wiki/uploads/Papers/carroll-2005.pdf) · [Named graph](https://en.wikipedia.org/wiki/Named_graph)

---

## What the program says

`message-provenance-n3.n3`:

```n3
# Two stations report a named graph called readings, in separate messages.
# Each message also names its reporter in its own default graph. The rules
# join those two contexts within that message, concluding the correct station,
# graph and temperature for each envelope without crossing message boundaries.
# See https://w3c-cg.github.io/rsp/spec/messages
@prefix : <https://example.org/provenance#> .
@prefix eymsg: <https://eyereasoner.github.io/eyemind/vocab/message#> .

{
  ?envelope eymsg:payload ?payload .
  ?payload eymsg:triple <<( :dataset :reportedBy ?station )>> ; eymsg:namedGraph ?named .
  ?named eymsg:graphName ?graph ; eymsg:triple <<( ?reading :temperature ?temperature )>> .
} => {
  ?envelope :reportedBy ?station ; :graph ?graph ; :temperature ?temperature .
} .
```

`data/message-provenance-n3.trig`:

```trig
# Station A reports 24 degrees; station B later reports 27. Both messages use
# the graph name readings and the blank label _:reading. The companion keeps
# the reporter and reading together inside each message, showing named-graph
# provenance without mixing the observations.
# See https://w3c-cg.github.io/rsp/spec/messages
VERSION "1.2-messages"
PREFIX : <https://example.org/provenance#>

:dataset :reportedBy :stationA .
:readings { _:reading :temperature 24 . }
MESSAGE
:dataset :reportedBy :stationB .
:readings { _:reading :temperature 27 . }
MESSAGE
```

---

## What eyemind concludes

```n3
@prefix : <https://example.org/provenance#> .

<urn:eyemind:message-log:message-provenance-n3.trig#message1> :reportedBy :stationA .
<urn:eyemind:message-log:message-provenance-n3.trig#message1> :graph :readings .
<urn:eyemind:message-log:message-provenance-n3.trig#message1> :temperature 24 .
<urn:eyemind:message-log:message-provenance-n3.trig#message2> :reportedBy :stationB .
<urn:eyemind:message-log:message-provenance-n3.trig#message2> :graph :readings .
<urn:eyemind:message-log:message-provenance-n3.trig#message2> :temperature 27 .
```

Message 1 links stationA to the readings graph at 24 degrees. Message 2 links stationB to the readings graph at 27 degrees. Reusing the graph name and blank label does not mix those reports.

The check report records these claims as terms:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
rdf(iri('urn:eyemind:message-log:message-provenance-n3.trig#message1'), iri('https://example.org/provenance#reportedBy'), iri('https://example.org/provenance#stationA'))
rdf(iri('urn:eyemind:message-log:message-provenance-n3.trig#message1'), iri('https://example.org/provenance#graph'), iri('https://example.org/provenance#readings'))
rdf(iri('urn:eyemind:message-log:message-provenance-n3.trig#message1'), iri('https://example.org/provenance#temperature'), 24)
rdf(iri('urn:eyemind:message-log:message-provenance-n3.trig#message2'), iri('https://example.org/provenance#reportedBy'), iri('https://example.org/provenance#stationB'))
rdf(iri('urn:eyemind:message-log:message-provenance-n3.trig#message2'), iri('https://example.org/provenance#graph'), iri('https://example.org/provenance#readings'))
rdf(iri('urn:eyemind:message-log:message-provenance-n3.trig#message2'), iri('https://example.org/provenance#temperature'), 27)
```

---

## Why these conclusions follow

The payload describes each triple of its message’s default graph by an RDF triple term, and the message’s own named graph is an `eymsg:namedGraph` node of the payload, with its `eymsg:graphName` and the triple terms of its triples. The rule joins the station of the payload with the temperature of its named graph node, so both stay within the same envelope. A triple term states nothing, so neither station nor reading holds in the replay itself.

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
closed, and replays the recorded firing of each listed fact, computing its
primitives again. The verdict establishes
that the claims follow from the compiled program and are every answer of its
original questions.

The saved proof is for whole-log replay. Streaming runs each message
independently; use replay when generating or checking a proof.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/message-provenance-n3.n3 examples/data/message-provenance-n3.trig
node bin/eyemind.js --proof examples/message-provenance-n3.n3 examples/data/message-provenance-n3.trig
node bin/eyemind.js --check-proof examples/proof/message-provenance-n3.jsonld examples/message-provenance-n3.n3 examples/data/message-provenance-n3.trig
```

With `--stream-messages` every rule language reads each message as its own
triples, with no envelope: its default graph, and its named graph as
`graph:content` a formula, so these rules, which read envelopes, conclude
nothing there. A streaming rule joins the same two contexts directly:

```n3
{ :dataset :reportedBy ?station . ?graph graph:content ?contents .
  ?contents log:includes { ?reading :temperature ?temperature } }
  => { ?graph :reportedBy ?station ; :temperature ?temperature } .
```

Each run sees one message, and derived facts are discarded before the next.
Node reads files, stdin and HTTP(S) incrementally; the playground processes
its loaded text with the same message boundaries.
