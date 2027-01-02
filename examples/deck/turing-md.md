# A Turing machine in Logic Markdown

*A machine that reads one cell at a time adds one to a binary number.*

[turing-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/turing-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/turing-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/turing-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/turing-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=turing-md)

## The question

A Turing machine has a long tape of cells, a head that reads and writes one
cell at a time and moves left or right, and a small table of instructions.

Here the machine adds one to a **binary** number (written with only 0 and 1).
In binary, 101001 is 41, so the answer should be 42, written 101010.

**What is 101001 + 1? And can we watch every move of the machine?**

## Intuitive answer

It is 101010, and yes, each move is there. You do the same when you add one to 999. Start at the right, turn each 1
into a 0 and carry, until you meet a 0 that can become a 1. The machine can do no more than read a cell, write it and
take a step, and that is enough.

## Historical background

Turing introduced his tape machines in a 1936 paper to make effective
calculation precise and address the decision problem for mathematics. He
also described a universal machine that can simulate any other machine in
the model. The binary incrementer demonstrates a small instruction table.
[Turing, On Computable Numbers](https://theory.stanford.edu/~trevisan/cs172-07/turing36.pdf)

## What we tell eyemind

The six instructions are facts. The rules are the machine itself: look up, write, move. With other instructions, the same rules are another machine.

```markdown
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
```

## What eyemind concludes

```text
### result(?tape, ?out)

- result((), (1, "#"))
- result((1, 0, 1, 0, 0, 1), (1, 0, 1, 0, 1, 0, "#"))
- result((1, 0, 1, 1, 1, 1), (1, 1, 0, 0, 0, 0, "#"))
- result((1, 1, 1, 1, 1, 1), (1, 0, 0, 0, 0, 0, 0, "#"))

### moves(?tape, ?n)

- moves((), 2)
- moves((1, 0, 1, 0, 0, 1), 9)
- moves((1, 0, 1, 1, 1, 1), 12)
- moves((1, 1, 1, 1, 1, 1), 14)
```

101001 becomes 101010, so 41 becomes 42. And 111111 gets a digit more. The `#` at the end is the empty cell where the machine turned around.

## What the proof establishes

The verdict is **checked**. The proof holds every move of the head, and the checker looks up each instruction again.

## Try it

```sh
node bin/eyemind.js examples/turing-md.md
node bin/eyemind.js --prove-and-check --to md examples/turing-md.md
```

Add `- tape((1, 0, 0))`. The machine makes 101 of it, with the empty cell behind it.
