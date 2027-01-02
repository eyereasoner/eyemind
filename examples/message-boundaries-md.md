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
