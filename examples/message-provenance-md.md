<!-- Two stations send a message with their name and a named graph with a reading. Both graphs have the same name. Shows a place for the graph and a
     place for the message, which keep the two apart. See https://w3c-cg.github.io/rsp/spec/messages -->

# Whose page 1 is this?

Two letters both have a page called "readings". **Never read the page of one letter with the sender of the other.**

## Data

The last place is the message, and the place before it the graph.

- sender(?dataset, ?station, ?graph, ?payload) is [reported by]
- temperature(?reading, ?degrees, ?graph, ?payload) is [temperature]
- offset(?message, ?number) is [offset]
- payload(?message, ?payload) is [payload]

## Rules

### report(?number, ?station, ?graph, ?degrees) if

- offset(?message, ?number)
- payload(?message, ?payload)
- sender(?dataset, ?station, default graph, ?payload)
- temperature(?reading, ?degrees, ?graph, ?payload)

### warmest(?station, ?degrees) if

- report(?number, ?station, ?graph, ?degrees)
- ?degrees = max(?d for report(?n, ?s, ?g, ?d))

## Questions

- report(?number, ?station, ?graph, ?degrees)
- warmest(?station, ?degrees)

## Checks

A message has one sender and gives one report.

### report(?number, ?station, ?graph, ?degrees) only if

- count(report(?number, ?any, ?other, ?value)) = 1
- count(report(?n, ?station, ?g, ?d)) = 1

### warmest(?station, ?degrees) only if

- count(report(?number, ?any, ?graph, ?value)) = 2

## Expectations

- [x] warmest([station B], 27)
- [x] report(1, [station A], [readings], 24)
- [x] report(2, [station B], [readings], 27)
- [ ] report(1, [station A], [readings], 27)
- [ ] warmest([station A], 24)

[reported by]: https://example.org/provenance#reportedBy
[temperature]: https://example.org/provenance#temperature
[readings]: https://example.org/provenance#readings
[station A]: https://example.org/provenance#stationA
[station B]: https://example.org/provenance#stationB
[offset]: https://eyereasoner.github.io/eyemind/vocab/message#offset
[payload]: https://eyereasoner.github.io/eyemind/vocab/message#payload
