<!-- A sensor reports temperatures of 21, 29 and 22 degrees in separate RDF
     Messages. Only the second message, at 29 degrees, raises an alert.
     It shows a replayed RDF Message Log in Logic Markdown: the last place of a
     relation says which message a value was in, so readings do not mix. -->

# Temperature alerts

An alert belongs to the message that reports the high temperature.

## Data

- sensor(?reading, ?sensor, ?payload) is [sensor]
- temperature(?reading, ?degrees, ?payload) is [temperature]
- payload(?message, ?payload) is [payload]
- offset(?message, ?number) is [offset]

## Facts

- limit(25)

## Rules

### alert(?number, ?sensor, ?degrees) if

- offset(?message, ?number)
- payload(?message, ?payload)
- sensor(?reading, ?sensor, ?payload)
- temperature(?reading, ?degrees, ?payload)
- limit(?limit)
- ?degrees > ?limit

## Questions

- alert(?number, ?sensor, ?degrees)

## Checks

Look in the message with that number. It reports one temperature, the one of
the alert, so no reading comes from another message. It is above the limit.

### alert(?number, ?sensor, ?degrees) only if

- offset(?message, ?number)
- payload(?message, ?payload)
- temperature(?reading, ?degrees, ?payload)
- 1 = count(temperature(?any, ?value, ?payload))
- limit(?limit)
- ?degrees - ?limit > 0

## Expectations

- [x] alert(2, [sensor A], 29)

[sensor]: https://example.org/alerts#sensor
[temperature]: https://example.org/alerts#temperature
[payload]: https://eyereasoner.github.io/eyemind/vocab/message#payload
[offset]: https://eyereasoner.github.io/eyemind/vocab/message#offset
[sensor A]: https://example.org/alerts#sensorA
