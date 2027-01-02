# A named graph inside a message in Logic Markdown

*Two stations call their page the same, and each reading still finds its own sender.*

[message-provenance-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/message-provenance-md.md) · [data/message-provenance-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-provenance-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/message-provenance-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/message-provenance-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/message-provenance-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=message-provenance-md)

## The question

How can a report stay tied to its station when successive messages use the same graph name?

## Intuitive answer

By never looking outside the letter. Both messages call their graph "readings", as two letters can both have a page 1.
The page of station A belongs to the letter of station A. So the rule reads the sender and the reading within one
message, and 24 degrees never ends up with station B.

## Historical background

In 2005 Jeremy Carroll, Christian Bizer, Pat Hayes and Patrick Stickler gave
RDF graphs names, so that a graph could be the subject of statements about
who vouched for it. SPARQL took named graphs up, and TriG writes them down.
This example adds the boundary of a message around them. When two stations
use the same graph name, each name still means the graph in its own message.
[Named Graphs, Provenance and Trust](https://tjkopena.com/wiki/uploads/Papers/carroll-2005.pdf) · [Named graph](https://en.wikipedia.org/wiki/Named_graph)

## What we tell eyemind

The sender stands outside the page, in the default graph. The temperature stands on the page. The same `?payload` in both conditions keeps them in one letter.

```markdown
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
```

## What eyemind concludes

```text
### report(?number, ?station, ?graph, ?degrees)

- report(1, [station A], [readings], 24)
- report(2, [station B], [readings], 27)

### warmest(?station, ?degrees)

- warmest([station B], 27)
```

Station A reports 24 degrees in message 1, and station B reports 27 in message 2. Both call their graph readings.

## What the proof establishes

The verdict is **checked**. The checker finds the sender and the temperature in the same message each time.

## Try it

```sh
node bin/eyemind.js examples/message-provenance-md.md examples/data/message-provenance-md.trig
node bin/eyemind.js --prove-and-check --to md examples/message-provenance-md.md examples/data/message-provenance-md.trig
```

Write `?other` instead of `?payload` in the condition with `sender`, and remove the expectations. Now each temperature gets both senders, and the checks complain.
