# A counter in Gray code in Logic Markdown

*Three switches visit all eight positions, and only one of them moves at a time.*

[gray-code-counter-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-md)

## The question

A three-bit counter starts at `000`. On a high clock signal it takes the
next state computed by its logic gates. On a low signal it holds its state.
What sequence does it produce, and does every step in the full cycle change
exactly one bit?

## Intuitive answer

It goes 001, 011, 010, 110, 111, 101, 100 and back to 000, and yes, each step changes one bit. Think of three light
switches, of which you may flip only one at a time. So there is never a moment when two are half-way and somebody
reads a wrong number. When the clock is low, nobody touches the switches.

## Historical background

Frank Gray's 1953 pulse-code communication patent describes reflected
binary code, in which adjacent code words differ in one position. The
counter here uses the circuit from William F. Clocksin's case study on
clocked sequential circuits. Its trace lets us check the one-bit property
directly, including at wraparound. [Frank Gray, *Pulse code communication*](https://patents.google.com/patent/US2632058A/en) · [William F. Clocksin, *Clause and Effect*, chapter 8](https://link.springer.com/book/10.1007/978-3-642-58274-5)

## What we tell eyemind

One rule has the three gates, and another keeps the state when the clock is 0. The moment counts the steps, and `last` stops it.

```markdown
<!-- Logic gates calculate the next state of a three-bit counter. Shows gates as sums and products of zeros and ones, and recursion that
     follows a clock. The circuit is from William F. Clocksin, Clause and Effect, chapter 8. -->

# Does only one switch move?

When the clock is 1, the gates give the next state. When it is **0**, nothing happens.

## Facts

Run, moment and clock.

- clock(full, 0, 1)
- clock(full, 1, 1)
- clock(full, 2, 1)
- clock(full, 3, 1)
- clock(full, 4, 1)
- clock(full, 5, 1)
- clock(full, 6, 1)
- clock(full, 7, 1)
- clock(full, 8, 1)

- clock(stutter, 0, 1)
- clock(stutter, 1, 0)
- clock(stutter, 2, 1)
- clock(stutter, 3, 0)
- clock(stutter, 4, 1)

- start(full, 0, 0, 0)
- start(stutter, 0, 0, 0)

- last(9)

## Rules

### state(?run, 0, ?a, ?b, ?c) if

- start(?run, ?a, ?b, ?c)

For bits, times is *and*, the largest is *or*, and 1 minus a bit is *not*.

### state(?run, ?next, ?x, ?y, ?z) if

- state(?run, ?n, ?a, ?b, ?c)
- clock(?run, ?n, 1)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last
- ?x = max(?a * ?c, ?b * (1 - ?c))
- ?y = max(?b * (1 - ?c), (1 - ?a) * ?c)
- ?z = max(?a * ?b, (1 - ?a) * (1 - ?b))

### state(?run, ?next, ?a, ?b, ?c) if

- state(?run, ?n, ?a, ?b, ?c)
- clock(?run, ?n, 0)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last

How many switches moved?

### moved(?run, ?next, ?bits) if

- state(?run, ?n, ?a, ?b, ?c)
- state(?run, ?next, ?x, ?y, ?z)
- ?next = ?n + 1
- ?bits = abs(?a - ?x) + abs(?b - ?y) + abs(?c - ?z)

### irregular(?run) if

- moved(?run, ?n, ?bits)
- ?bits != 1

### smooth(?run) if

- start(?run, ?a, ?b, ?c)
- not irregular(?run)

## Questions

- state(full, ?n, ?a, ?b, ?c)
- state(stutter, ?n, ?a, ?b, ?c)
- smooth(?run)

## Checks

Never more than one switch moves, and all eight positions come before the first returns.

### moved(?run, ?n, ?bits) only if

- clock(?run, ?m, ?signal)
- ?n = ?m + 1
- ?bits = ?signal

### smooth(?run) only if

- count(state(?run, ?n, 0, 0, 0)) = 2
- count(state(?run, ?n, 1, ?b, ?c)) = 4

## Expectations

- [x] state(full, 4, 1, 1, 0)
- [x] state(full, 7, 1, 0, 0)
- [x] state(full, 8, 0, 0, 0)
- [x] state(full, 9, 0, 0, 1)
- [x] state(stutter, 5, 0, 1, 0)
- [x] smooth(full)
- [ ] smooth(stutter)
```

## What eyemind concludes

```text
### state(full, ?n, ?a, ?b, ?c)

- state(full, 0, 0, 0, 0)
- state(full, 1, 0, 0, 1)
- state(full, 2, 0, 1, 1)
- state(full, 3, 0, 1, 0)
- state(full, 4, 1, 1, 0)
- state(full, 5, 1, 1, 1)
- state(full, 6, 1, 0, 1)
- state(full, 7, 1, 0, 0)
- state(full, 8, 0, 0, 0)
- state(full, 9, 0, 0, 1)

### state(stutter, ?n, ?a, ?b, ?c)

- state(stutter, 0, 0, 0, 0)
- state(stutter, 1, 0, 0, 1)
- state(stutter, 2, 0, 0, 1)
- state(stutter, 3, 0, 1, 1)
- state(stutter, 4, 0, 1, 1)
- state(stutter, 5, 0, 1, 0)

### smooth(?run)

- smooth(full)
```

The full run goes 001, 011, 010, 110, 111, 101, 100 and back to 000, and the ninth signal starts again. One switch moves at each step. The stuttering run stands still twice.

## What the proof establishes

The verdict is **checked**. The checker goes through all gates again, and through every step of both runs.

## Try it

```sh
node bin/eyemind.js examples/gray-code-counter-md.md
node bin/eyemind.js --prove-and-check --to md examples/gray-code-counter-md.md
```

Change `- start(full, 0, 0, 0)` to `- start(full, 1, 1, 1)`, and remove the checks and expectations. The counter goes through the same circle from another place.
