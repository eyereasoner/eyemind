# An alert belongs to one observation

*A last place for the message keeps the readings of a replayed log apart, so only the 29-degree message raises an alert.*

[message-alerts-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/message-alerts-md.md) · [data/message-alerts-md.nt](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-alerts-md.nt) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/message-alerts-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/message-alerts-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/message-alerts-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=message-alerts-md)

## The question

A sensor reports 21, 29 and 22 degrees in three messages. Which message
raises an alert?

## Historical background

The RDF Messages document of the W3C RSP Community Group defines an RDF
Message as "an RDF Dataset that is intended to be interpreted atomically as a
single communicative act". Blank node identifiers are scoped to the message
they occur in. Every message here calls its observation `_:reading`, and the
three readings stay three observations.
[RDF Messages](https://w3c-cg.github.io/rsp/spec/messages)

## What we tell eyemind

The log is replayed as one graph, in which an envelope for each message has a
number and a payload. A relation whose last place is the payload reads the triples of that message.
Because `sensor` and `temperature` share `?payload`, a reading in one message cannot be
combined with a sensor in another.

```markdown
<!-- A sensor reports temperatures of 21, 29 and 22 degrees in separate RDF
     Messages. Only the second message, at 29 degrees, raises an alert.
     It shows a replayed RDF Message Log in Logic Markdown: the last place of a
     relation says which message a value was in, so readings do not mix. -->

# Temperature alerts

An alert belongs to the message that reports the high temperature.

## Data

- sensor(?reading, ?sensor, ?payload) is [sensor](https://example.org/alerts#sensor)
- temperature(?reading, ?degrees, ?payload) is [temperature](https://example.org/alerts#temperature)
- payload(?message, ?payload) is [payload](https://eyereasoner.github.io/eyemind/vocab/message#payload)
- offset(?message, ?number) is [offset](https://eyereasoner.github.io/eyemind/vocab/message#offset)

## Facts

### limit

| Degrees |
| ------- |
| 25      |

## Rules

### alert(?number, ?sensor, ?degrees)

- offset(?message, ?number)
- payload(?message, ?payload)
- sensor(?reading, ?sensor, ?payload)
- temperature(?reading, ?degrees, ?payload)
- limit(?limit)
- ?degrees > ?limit

## Questions

- alert(?number, ?sensor, ?degrees)

## Expectations

- [x] alert(2, [sensor A](https://example.org/alerts#sensorA), 29)
```

## What eyemind concludes

```text
| number | sensor | degrees |
| --- | --- | --- |
| 2 | [sensor A](https://example.org/alerts#sensorA) | 29 |
```

The second message is above the limit of 25 degrees. The last and cooler
message raises nothing.

## What the proof establishes

The proof covers the whole log. The verdict is **checked**, so no other message of the log
raises an alert. The proof shows the reading as `bnode('message-alerts-md.nt#message2', 'reading')`,
which says in which message the blank node occurs.

## Try it

```sh
node bin/eyemind.js examples/message-alerts-md.md examples/data/message-alerts-md.nt
node bin/eyemind.js --explain examples/message-alerts-md.md examples/data/message-alerts-md.nt
node bin/eyemind.js --check-proof examples/proof/message-alerts-md.md --to md examples/message-alerts-md.md examples/data/message-alerts-md.nt
```

Lower the limit to 21 degrees, and the third message raises an alert too. To answer
each message as it arrives, see
[Who may open the door](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-md).
