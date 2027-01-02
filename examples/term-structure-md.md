<!-- Four records arrive as lists: a kind, and then its values. A schema says how many values each kind has. Shows
     lists that are taken apart and measured, `not` for what the schema lacks, and a new list as receipt. -->

# Which forms are complete?

Look at the title and count the boxes. A form with an empty box goes back.

## Facts

- record((temperature, room, 21))
- record((location, sensor, north, 3))
- record((location, sensor, north))
- record((unexpected, on))

- schema(temperature, 2)
- schema(location, 3)

## Rules

### shape((?kind, ...?values), ?kind, ?boxes) if

- record((?kind, ...?values))
- ?boxes = length(?values)

### accepted(?record) if

- shape(?record, ?kind, ?boxes)
- schema(?kind, ?boxes)

### rejected(?record, ?kind, ?boxes) if

- shape(?record, ?kind, ?boxes)
- not schema(?kind, ?boxes)

### receipt((?kind, ...?values), (accepted, ?kind, ?values)) if

- accepted((?kind, ...?values))

## Questions

- shape(?record, ?kind, ?boxes)
- rejected(?record, ?kind, ?boxes)
- receipt(?record, ?receipt)

## Checks

A receipt says what was on the form, and nothing was left out.

### receipt((?kind, ...?values), (accepted, ?kind, ?values)) only if

- record((?kind, ...?values))
- schema(?kind, ?boxes)
- length(?values) = ?boxes

### rejected(?record, ?kind, ?boxes) only if

- record(?record)
- ?kind in ?record
- count(receipt(?record, ?receipt)) = 0

## Expectations

- [x] shape((location, sensor, north), location, 2)
- [x] rejected((location, sensor, north), location, 2)
- [x] rejected((unexpected, on), unexpected, 1)
- [ ] rejected((temperature, room, 21), temperature, 2)
- [x] receipt((temperature, room, 21), (accepted, temperature, (room, 21)))
- [x] receipt((location, sensor, north, 3), (accepted, location, (sensor, north, 3)))
