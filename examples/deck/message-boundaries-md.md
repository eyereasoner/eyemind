# Messages keep their boundaries in Logic Markdown

*Two letters speak of a reading, one letter is empty, and none of them gets mixed up.*

[message-boundaries-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/message-boundaries-md.md) · [data/message-boundaries-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-boundaries-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/message-boundaries-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/message-boundaries-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/message-boundaries-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=message-boundaries-md)

## The question

Can two observations reuse a blank-node label without becoming the same observation, and can a heartbeat carry no data?

## Intuitive answer

Yes, and yes. Each message is a letter of its own. When two letters both speak of "the reading", they mean different
readings, and the same word does not join them. And an empty envelope is a letter too: it says that somebody is still
there.

## Historical background

Telling where one message stops and the next begins is an old problem in
communication. Among the control characters of ASCII are *start of heading*,
*start of text* and *end of text*. They print nothing, and only mark the
borders. RDF Messages give a stream of graphs such borders. Even an empty
message then counts as one, and so a heartbeat can say no more than "still
here".
[C0 and C1 control codes](https://en.wikipedia.org/wiki/C0_and_C1_control_codes) · [RDF Messages Community Group specification](https://w3c-cg.github.io/rsp/spec/messages)

## What we tell eyemind

Each message has an envelope with a number, and a payload with what it says. The last place of `temperature` is the payload, so a reading stays in its letter.

```markdown
<!-- A stream of three RDF Messages: a temperature, an empty heartbeat and another temperature. Both temperatures use the same local name. Shows a
     replayed log, where an empty message still counts and a local name ends with its message. See https://w3c-cg.github.io/rsp/spec/messages -->

# Is an empty letter a letter?

Three letters arrive. The first and the last say "the reading". The second says **nothing at all**.

## Data

- offset(?message, ?number) is [offset]
- payload(?message, ?payload) is [payload]
- kind(?message, ?kind) is [payload kind]
- temperature(?reading, ?degrees, ?payload) is [temperature]

## Rules

### observation(?number, ?reading, ?degrees) if

- offset(?message, ?number)
- payload(?message, ?payload)
- temperature(?reading, ?degrees, ?payload)

### heartbeat(?number) if

- offset(?message, ?number)
- kind(?message, [empty])

### messages(?total) if

- ?total = count(offset(?message, ?number))

Two letters that speak of the same reading.

### mixed(?one, ?other) if

- observation(?one, ?reading, ?degrees)
- observation(?other, ?reading, ?more)
- ?one < ?other

## Questions

- messages(?total)
- observation(?number, ?reading, ?degrees)
- heartbeat(?number)
- mixed(?one, ?other)

## Checks

Every letter has an observation or is a heartbeat, and a reading is between 21 and 24 degrees.

### messages(?total) only if

- ?total = count(observation(?a, ?b, ?c)) + count(heartbeat(?d))

### observation(?number, ?reading, ?degrees) only if

- ?degrees > 21
- ?degrees < 24
- count(observation(?number, ?any, ?other)) = 1
- count(heartbeat(?number)) = 0

## Expectations

- [ ] mixed(1, 1)
- [x] messages(3)
- [x] heartbeat(2)
- [ ] mixed(1, 3)

[offset]: https://eyereasoner.github.io/eyemind/vocab/message#offset
[payload]: https://eyereasoner.github.io/eyemind/vocab/message#payload
[payload kind]: https://eyereasoner.github.io/eyemind/vocab/message#payloadKind
[empty]: https://eyereasoner.github.io/eyemind/vocab/message#empty
[temperature]: https://example.org/messages#temperature
```

## What eyemind concludes

```text
### messages(?total)

- messages(3)

### observation(?number, ?reading, ?degrees)

- observation(1, *blank node 1*, 22)
- observation(3, *blank node 2*, 23)

### heartbeat(?number)

- heartbeat(2)

### mixed(?one, ?other)

No answers.
```

There are three messages. The first says 22 degrees, the third 23, and the second is a heartbeat. The two readings have the same local name in the file, and still they are two.

## What the proof establishes

The verdict is **checked**. The checker reads the three envelopes again. Nothing joins the reading of message 1 with the one of message 3.

## Try it

```sh
node bin/eyemind.js examples/message-boundaries-md.md examples/data/message-boundaries-md.trig
node bin/eyemind.js --prove-and-check --to md examples/message-boundaries-md.md examples/data/message-boundaries-md.trig
```

In the rule `mixed`, write `?second` instead of `?reading` in the second condition, and remove the expectations. Messages 1 and 3 now seem to speak of the same reading. That is the mistake that the page avoids.
