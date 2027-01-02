# Joining a graph and its reporter in Logic Markdown

*The outside of an envelope names the sender, and the inside has the reading.*

[trig-graph-join-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/trig-graph-join-md.md) · [data/trig-graph-join-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/trig-graph-join-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/trig-graph-join-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/trig-graph-join-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/trig-graph-join-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=trig-graph-join-md)

## The question

Who reported a sensor whose reading lives inside a named graph?

## Intuitive answer

Station 7. Think of an envelope. On the outside it says who sent it, and inside is the reading of the sensor. To
answer the question you need both, so the rule reads the outside, opens the envelope, and puts the two together.

## Historical background

Named-graph research used graph identifiers to connect a graph with facts
about its origin. TriG became a W3C Recommendation in 2014 and provided a
syntax for datasets containing both named and default graphs. The reporter
example puts the report in one graph and uses its name to find the reporter
elsewhere.
[Named Graphs, Provenance and Trust](https://tjkopena.com/wiki/uploads/Papers/carroll-2005.pdf) · [W3C, RDF 1.1 TriG](https://www.w3.org/TR/2014/REC-trig-20140225/)

## What we tell eyemind

The name of the graph is the last place of `temperature`. In `sender` the same name is the first place. That joins the inside with the outside.

```markdown
<!-- A sensor reading is inside a named graph, and the default graph says who reported that graph. Shows a join between the name
     of a graph and a statement about it. -->

# Who sent this reading?

On the envelope stands the sender. Inside is the temperature. **You need both.**

## Data

- temperature(?sensor, ?value, ?envelope) is [temperature](https://example.org/temperature)
- sender(?envelope, ?station) is [reported by](https://example.org/reportedBy)

## Rules

### reported(?sensor, ?station, ?value) if

- temperature(?sensor, ?value, ?envelope)
- sender(?envelope, ?station)

### signed(?envelope) if

- sender(?envelope, ?station)

### anonymous(?sensor, ?envelope) if

- temperature(?sensor, ?value, ?envelope)
- not signed(?envelope)

## Questions

- reported(?sensor, ?station, ?value)
- anonymous(?sensor, ?envelope)

## Checks

Every reading has a sender or is anonymous.

### reported(?sensor, ?station, ?value) only if

- count(reported(?a, ?b, ?c)) + count(anonymous(?d, ?e)) = count(temperature(?f, ?g, ?h))
- temperature(?sensor, ?value, ?envelope)

## Expectations

- [x] reported([sensor 1], [station 7], 21.5)
- [ ] anonymous([sensor 1], [the envelope])
- [x] anonymous([sensor 2], [the loose envelope])

[sensor 1]: https://example.org/sensor1
[station 7]: https://example.org/station7
[the envelope]: https://example.org/sensorGraph
[sensor 2]: https://example.org/sensor2
[the loose envelope]: https://example.org/looseGraph
```

## What eyemind concludes

```text
### reported(?sensor, ?station, ?value)

- reported([sensor 1], [station 7], 21.5)

### anonymous(?sensor, ?envelope)

- anonymous([sensor 2], [the loose envelope])
```

Station 7 reported the reading of sensor 1. The other envelope has no sender, so the reading of sensor 2 is anonymous.

## What the proof establishes

The verdict is **checked**. The checker reads the reading in its graph and the sender outside it, and sees the same name twice.

## Try it

```sh
node bin/eyemind.js examples/trig-graph-join-md.md examples/data/trig-graph-join-md.trig
node bin/eyemind.js --prove-and-check --to md examples/trig-graph-join-md.md examples/data/trig-graph-join-md.trig
```

Add `:looseGraph :reportedBy :station9 .` to the data, and remove the expectations. Now both readings have a sender.
