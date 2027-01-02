# Inspecting records and constructing receipts in Logic Markdown

*Count the boxes of each form, accept two of the four, and write receipts.*

[term-structure-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/term-structure-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/term-structure-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/term-structure-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/term-structure-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=term-structure-md)

## The question

Four records arrive: a temperature with two values, a location with three, a location with two, and one of an unknown kind. A schema expects
temperature with two values and location with three. Which records are accepted, which are rejected, and what receipt does each accepted one get?

## Intuitive answer

The temperature and the location with three values are accepted, and the other two are rejected. It is a counter with
forms. Look at the title and count the boxes. A location with two boxes filled in is not complete, and nobody knows a
form called "unexpected". Each good form gets a receipt with what was on it.

## Historical background

The DECsystem-10 Prolog User's Manual of the University of Edinburgh,
dated 10 November 1982, describes a predicate called "univ", which turns a
term into a list: first its name, and then its arguments. Either side can build
the other. On this page a record is such a list from the start, so a pattern
takes it apart, and a rule puts a receipt together.
[DECsystem-10 Prolog User's Manual (1982)](https://pages.cs.wisc.edu/~fischer/cs538.s04/prolog/prolog-manual.txt)

## What we tell eyemind

The pattern `(?kind, ...?values)` takes the kind off a record. `length` counts the values that are left.

```markdown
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
```

## What eyemind concludes

```text
### shape(?record, ?kind, ?boxes)

- shape((location, sensor, north), location, 2)
- shape((location, sensor, north, 3), location, 3)
- shape((temperature, room, 21), temperature, 2)
- shape((unexpected, on), unexpected, 1)

### rejected(?record, ?kind, ?boxes)

- rejected((location, sensor, north), location, 2)
- rejected((unexpected, on), unexpected, 1)

### receipt(?record, ?receipt)

- receipt((location, sensor, north, 3), (accepted, location, (sensor, north, 3)))
- receipt((temperature, room, 21), (accepted, temperature, (room, 21)))
```

The temperature and the location with three values are accepted. The other location misses a value, and the schema has no kind `unexpected`.

## What the proof establishes

The verdict is **checked**. The checker takes each record apart again. For the rejected ones, it confirms that the schema does not have such a form.

## Try it

```sh
node bin/eyemind.js examples/term-structure-md.md
node bin/eyemind.js --prove-and-check --to md examples/term-structure-md.md
```

Add `- schema(unexpected, 1)` and remove the expectations. Now one record is left that is rejected.
