<!-- Mira is on a team, the team has booked a telescope, and the sky is clear now and then. Shows the overlap of periods: the latest start
     and the earliest end, in two steps. Times are in hours, so 20.5 is half past eight. -->

# When can Mira look?

Put three strips of time above each other. She can look where **all three** cover each other.

## Facts

From one hour until another.

- member(Mira, Orion, 19, 22)
- booked(Orion, Ridge, 20, 23)

- clear(Ridge, 19.5, 20.5)
- clear(Ridge, 21, 22.5)
- clear(Ridge, 22, 23)

Five moments to check.

- moment(20)
- moment(20.5)
- moment(20.75)
- moment(21)
- moment(22)

## Rules

An overlap starts at the latest start, and ends at the earliest end.

### access(?person, ?telescope, ?start, ?end) if

- member(?person, ?team, ?a, ?b)
- booked(?team, ?telescope, ?c, ?d)
- ?start = max(?a, ?c)
- ?end = min(?b, ?d)
- ?start < ?end

### window(?person, ?telescope, ?start, ?end) if

- access(?person, ?telescope, ?a, ?b)
- clear(?telescope, ?c, ?d)
- ?start = max(?a, ?c)
- ?end = min(?b, ?d)
- ?start < ?end

A window has its first moment, but not its last one.

### can(?person, ?time) if

- moment(?time)
- window(?person, ?telescope, ?start, ?end)
- ?start <= ?time
- ?time < ?end

## Questions

- window(?person, ?telescope, ?start, ?end)
- can(?person, ?time)

## Checks

At such a moment Mira is a member, and the telescope is booked.

### can(?person, ?time) only if

- member(?person, ?team, ?a, ?b)
- booked(?team, ?telescope, ?c, ?d)
- ?a <= ?time
- ?time < ?b
- ?c <= ?time
- ?time < ?d

## Expectations

- [x] window(Mira, Ridge, 20, 20.5)
- [x] window(Mira, Ridge, 21, 22)
- [x] can(Mira, 20)
- [x] can(Mira, 21)
- [ ] can(Mira, 20.5)
- [ ] can(Mira, 20.75)
- [ ] can(Mira, 22)
- [ ] window(Mira, Ridge, 22, 22)
