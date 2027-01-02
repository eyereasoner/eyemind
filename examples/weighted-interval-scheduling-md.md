<!-- Eight bookings want one room, each with a start, an end and a value. Shows choices that are made one by one, a list
     of what was taken, and `max` for the best result. -->

# Which bookings earn the most?

Two bookings at once do not fit. A new one may start exactly when the last one ends.

## Facts

Number, start, end and value, in the order of the end.

- booking(1, 1, 4, 5)
- booking(2, 3, 5, 1)
- booking(3, 0, 6, 8)
- booking(4, 4, 7, 4)
- booking(5, 3, 9, 6)
- booking(6, 5, 9, 3)
- booking(7, 6, 10, 2)
- booking(8, 8, 11, 4)

- last(8)

## Rules

Remember when the room is free again, what we took, and what it earns.

### plan(0, 0, (), 0) if

- last(?last)

Leave the next booking.

### plan(?next, ?free, ?taken, ?value) if

- plan(?n, ?free, ?taken, ?value)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last

Or take it, if the room is free.

### plan(?next, ?end, (...?taken, ?next), ?value) if

- plan(?n, ?free, ?taken, ?before)
- booking(?number, ?start, ?end, ?worth)
- last(?last)
- ?next = ?n + 1
- ?number = ?next
- ?next <= ?last
- ?start >= ?free
- ?value = ?before + ?worth

### best(?taken, ?value) if

- last(?last)
- plan(?last, ?free, ?taken, ?value)
- ?value = max(?any for plan(?last, ?when, ?others, ?any))

### chosen(?n, ?start, ?end, ?worth) if

- best(?taken, ?value)
- ?n in ?taken
- booking(?n, ?start, ?end, ?worth)

### clash(?n, ?m) if

- chosen(?n, ?a, ?b, ?v)
- chosen(?m, ?c, ?d, ?w)
- ?n < ?m
- ?c < ?b
- ?a < ?d

## Questions

- best(?taken, ?value)
- chosen(?n, ?start, ?end, ?worth)

## Checks

Nothing overlaps, and the values add up.

### best(?taken, ?value) only if

- last(?last)
- count(clash(?n, ?m)) = 0
- sum(?worth for chosen(?n, ?start, ?end, ?worth)) = ?value

## Expectations

- [x] best((1, 4, 8), 13)
- [ ] best((3, 8), 12)
