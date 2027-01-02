<!-- A Turing machine as a table of six instructions. Shows a run with a counter, where the tape is two lists with the head between
     them. -->

# How does a machine add one?

It sees **one cell** of the tape at a time. It can write, move one cell, and change its state. That is all.

## Facts

State and what it reads, then what it writes, where it goes and the next state. An empty cell is `"#"`.
First the machine walks to the end.

- rule(walk, 0, 0, right, walk)
- rule(walk, 1, 1, right, walk)
- rule(walk, "#", "#", left, add)

Then it adds one, from right to left.

- rule(add, 0, 1, stay, halt)
- rule(add, 1, 0, left, add)
- rule(add, "#", 1, stay, halt)

- tape((1, 0, 1, 0, 0, 1))
- tape((1, 0, 1, 1, 1, 1))
- tape((1, 1, 1, 1, 1, 1))
- tape(())

- most(40)

## Rules

On the left of the head the nearest cell comes first, and on the right as well.

### run((?cell, ...?right), 0, walk, (), ?cell, ?right) if

- tape((?cell, ...?right))

### run((), 0, walk, (), "#", ()) if

- tape(())

Look up the instruction and write. Then move.

### wrote(?tape, ?n, ?then, ?left, ?new, ?right, ?move) if

- run(?tape, ?n, ?state, ?left, ?cell, ?right)
- rule(?state, ?cell, ?new, ?move, ?then)

### run(?tape, ?next, ?then, ?left, ?new, ?right) if

- wrote(?tape, ?n, ?then, ?left, ?new, ?right, stay)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

### run(?tape, ?next, ?then, (?new, ...?left), ?cell, ?right) if

- wrote(?tape, ?n, ?then, ?left, ?new, (?cell, ...?right), right)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

### run(?tape, ?next, ?then, ?left, ?cell, (?new, ...?right)) if

- wrote(?tape, ?n, ?then, (?cell, ...?left), ?new, ?right, left)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

The tape has no end: there is always another empty cell.

### run(?tape, ?next, ?then, (?new, ...?left), "#", ()) if

- wrote(?tape, ?n, ?then, ?left, ?new, (), right)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

### run(?tape, ?next, ?then, (), "#", (?new, ...?right)) if

- wrote(?tape, ?n, ?then, (), ?new, ?right, left)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

After `halt` there is no instruction. Wind the tape back to read it from the start.

### rewind(?tape, ?n, ?left, (?cell, ...?right)) if

- run(?tape, ?n, halt, ?left, ?cell, ?right)

### rewind(?tape, ?next, ?left, (?cell, ...?right)) if

- rewind(?tape, ?n, (?cell, ...?left), ?right)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

### result(?tape, ?out) if

- rewind(?tape, ?n, (), ?out)

### moves(?tape, ?n) if

- run(?tape, ?n, halt, ?left, ?cell, ?right)

## Questions

- result(?tape, ?out)
- moves(?tape, ?n)

## Checks

The digits stay, or the number gets one digit longer. A machine with cells before it also visits the empty cell behind it.

### result(?tape, ?out) only if

- tape(?tape)
- length(?out) >= length(?tape) + 1
- length(?out) <= length(?tape) + 2

The same sum with ordinary numbers, for the tapes of six digits.

### result((?a, ?b, ?c, ?d, ?e, ?f), (?u, ?v, ?w, ?x, ?y, ?z, "#")) only if

- ?before = 32 * ?a + 16 * ?b + 8 * ?c + 4 * ?d + 2 * ?e + ?f
- ?after = 32 * ?u + 16 * ?v + 8 * ?w + 4 * ?x + 2 * ?y + ?z
- ?after = ?before + 1

## Expectations

- [x] result((1, 0, 1, 0, 0, 1), (1, 0, 1, 0, 1, 0, "#"))
- [x] result((1, 0, 1, 1, 1, 1), (1, 1, 0, 0, 0, 0, "#"))
- [x] result((1, 1, 1, 1, 1, 1), (1, 0, 0, 0, 0, 0, 0, "#"))
- [x] result((), (1, "#"))
- [x] moves((), 2)
