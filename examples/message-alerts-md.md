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
