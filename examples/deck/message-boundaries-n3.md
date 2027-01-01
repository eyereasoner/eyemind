# Messages keep their boundaries

*Ordered RDF Messages preserve an empty heartbeat and distinguish reused blank-node labels.*

[message-boundaries-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/message-boundaries-n3.n3) · [data/message-boundaries-n3.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-boundaries-n3.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/message-boundaries-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/message-boundaries-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/message-boundaries-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=message-boundaries-n3)

---

## The question

Can two observations reuse a blank-node label without becoming the same observation, and can a heartbeat carry no data?

---

## Intuitive answer

Yes, and yes. Each message is a letter of its own. When two letters both speak of "the reading", they mean different
readings, and the same word does not join them. And an empty envelope is a letter too: it says that somebody is still
there.

---

## Historical background

Telling where one message stops and the next begins is an old problem in
communication. Among the control characters of ASCII are *start of heading*,
*start of text* and *end of text*. They print nothing, and only mark the
borders. RDF Messages give a stream of graphs such borders. Even an empty
message then counts as one, and so a heartbeat can say no more than "still
here".
[C0 and C1 control codes](https://en.wikipedia.org/wiki/C0_and_C1_control_codes) · [RDF Messages Community Group specification](https://w3c-cg.github.io/rsp/spec/messages)

---

## What the program says

`message-boundaries-n3.n3`:

```n3
# Two temperature observations surround an empty heartbeat. The same source
# blank-node label occurs in both observations, but denotes different nodes.
# Rules report all three message boundaries and their payloads without merging
# contexts, showing ordered envelopes, empty messages and message-local blanks.
# See https://w3c-cg.github.io/rsp/spec/messages
@prefix : <https://example.org/messages#> .
@prefix eymsg: <https://eyereasoner.github.io/eyemind/vocab/message#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .
@prefix list: <http://www.w3.org/2000/10/swap/list#> .

{ ?stream eymsg:orderedEnvelopes ?envelopes . ?envelopes list:length ?count }
  => { :log :messages ?count } .

{
    ?envelope eymsg:offset ?offset ; eymsg:payload ?payload .
  ?payload eymsg:triple <<( ?reading :temperature ?temperature )>> .
} => {
  ?envelope :position ?offset ; :observation ?reading ; :temperature ?temperature .
} .

{ ?envelope eymsg:payloadKind eymsg:empty }
  => { ?envelope :heartbeat true } .

{
  ?stream eymsg:firstEnvelope ?first ; eymsg:lastEnvelope ?last .
  ?first :observation ?firstReading .
  ?last :observation ?lastReading .
  ?firstReading log:notEqualTo ?lastReading .
} => { :scope :reusedLabelIsDistinct true } .
```

`data/message-boundaries-n3.trig`:

```trig
# Two temperature messages reuse _:reading around an empty heartbeat. Their
# boundaries and blank-node scopes remain visible in the companion's output.
# The final delimiter closes the last observation without adding a heartbeat.
# See https://w3c-cg.github.io/rsp/spec/messages
VERSION "1.2-messages"
PREFIX : <https://example.org/messages#>

_:reading :temperature 22 .
MESSAGE
# Empty heartbeat.
MESSAGE
_:reading :temperature 23 .
MESSAGE
```

---

## What eyemind concludes

```n3
@prefix : <https://example.org/messages#> .

<urn:eyemind:message-log:message-boundaries-n3.trig#message1> :position 1 .
<urn:eyemind:message-log:message-boundaries-n3.trig#message1> :observation _:b0 .
<urn:eyemind:message-log:message-boundaries-n3.trig#message1> :temperature 22 .
<urn:eyemind:message-log:message-boundaries-n3.trig#message3> :position 3 .
<urn:eyemind:message-log:message-boundaries-n3.trig#message3> :observation _:b1 .
<urn:eyemind:message-log:message-boundaries-n3.trig#message3> :temperature 23 .
<urn:eyemind:message-log:message-boundaries-n3.trig#message2> :heartbeat true .
:log :messages 3 .
:scope :reusedLabelIsDistinct true .
```

The log has three messages. The second is an empty heartbeat. Messages 1 and 3 report 22 and 23 degrees, and their observations are distinct blank nodes even though both were written _:reading. The final delimiter closes message 3 without creating message 4.

The check report records these claims as terms:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
rdf(iri('urn:eyemind:message-log:message-boundaries-n3.trig#message1'), iri('https://example.org/messages#position'), 1)
rdf(iri('urn:eyemind:message-log:message-boundaries-n3.trig#message1'), iri('https://example.org/messages#observation'), bnode('n3', 's1.message-boundaries-n3.trig#message1.reading'))
rdf(iri('urn:eyemind:message-log:message-boundaries-n3.trig#message1'), iri('https://example.org/messages#temperature'), 22)
rdf(iri('urn:eyemind:message-log:message-boundaries-n3.trig#message3'), iri('https://example.org/messages#position'), 3)
rdf(iri('urn:eyemind:message-log:message-boundaries-n3.trig#message3'), iri('https://example.org/messages#observation'), bnode('n3', 's1.message-boundaries-n3.trig#message3.reading'))
rdf(iri('urn:eyemind:message-log:message-boundaries-n3.trig#message3'), iri('https://example.org/messages#temperature'), 23)
rdf(iri('urn:eyemind:message-log:message-boundaries-n3.trig#message2'), iri('https://example.org/messages#heartbeat'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
rdf(iri('https://example.org/messages#log'), iri('https://example.org/messages#messages'), 3)
rdf(iri('https://example.org/messages#scope'), iri('https://example.org/messages#reusedLabelIsDistinct'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
```

---

## Why these conclusions follow

VERSION "1.2-messages" enables the message syntax. Each MESSAGE closes a dataset. The reader assigns blank nodes a fresh scope per message, then replay creates ordered envelopes and a payload per non-empty message, which describes each triple of its message by an RDF 1.2 triple term. The rules match the triple terms of one payload at a time. list:length counts the envelopes and log:notEqualTo confirms that the two observations differ.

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
reading comparison and other primitives again. The verdict establishes
that the claims follow from the compiled program and are every answer of its
original questions.

The saved proof is for whole-log replay. Streaming runs each message
independently; use replay when generating or checking a proof.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/message-boundaries-n3.n3 examples/data/message-boundaries-n3.trig
node bin/eyemind.js --proof examples/message-boundaries-n3.n3 examples/data/message-boundaries-n3.trig
node bin/eyemind.js --check-proof examples/proof/message-boundaries-n3.jsonld examples/message-boundaries-n3.n3 examples/data/message-boundaries-n3.trig
```
