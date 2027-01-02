<!-- A sensor log has the states idle and busy. Equal neighbors become one run with a count, and
     expanding the runs restores the log. Shows lists that are taken apart at the front and
     built at the end, with a counter for the samples. -->

# How do you write a long log in a few words?

Three times idle, twice busy, once idle. That says it all, and it is shorter.

## Facts

- log(example, (idle, idle, idle, busy, busy, idle))
- log(alone, (busy))
- log(nothing, ())

- most(100)

## Rules

Keep the samples still to read, the runs so far, and the run we are in.

### read(?name, 1, ?rest, (), ?state, 1) if

- log(?name, (?state, ...?rest))

The same state again makes the run longer.

### read(?name, ?next, ?rest, ?runs, ?state, ?more) if

- read(?name, ?n, (?state, ...?rest), ?runs, ?state, ?count)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?more = ?count + 1

Another state closes the run and starts a new one.

### read(?name, ?next, ?rest, (...?runs, (?state, ?count)), ?new, 1) if

- read(?name, ?n, (?new, ...?rest), ?runs, ?state, ?count)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?new != ?state

### runs(?name, (...?runs, (?state, ?count))) if

- read(?name, ?n, (), ?runs, ?state, ?count)

### runs(?name, ()) if

- log(?name, ())

Now the other way. Take one sample from the first run until it is empty.

### write(?name, 0, ?runs, ()) if

- runs(?name, ?runs)

### write(?name, ?next, ((?state, ?left), ...?rest), (...?samples, ?state)) if

- write(?name, ?n, ((?state, ?count), ...?rest), ?samples)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?count > 1
- ?left = ?count - 1

### write(?name, ?next, ?rest, (...?samples, ?state)) if

- write(?name, ?n, ((?state, 1), ...?rest), ?samples)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

### restored(?name, ?samples) if

- write(?name, ?n, (), ?samples)

## Questions

- runs(?name, ?runs)
- restored(?name, ?samples)

## Checks

What comes back is the log itself.

### restored(?name, ?samples) only if

- log(?name, ?samples)

There are never more runs than samples.

### runs(?name, ?runs) only if

- log(?name, ?samples)
- length(?runs) <= length(?samples)

## Expectations

- [x] runs(example, ((idle, 3), (busy, 2), (idle, 1)))
- [ ] runs(example, ((idle, 1), (idle, 1), (idle, 1), (busy, 1), (busy, 1), (idle, 1)))
- [x] restored(example, (idle, idle, idle, busy, busy, idle))
- [x] restored(nothing, ())
- [x] restored(alone, (busy))
