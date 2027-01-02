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
