# Folding constants in a sensor formula in Logic Markdown

*Calculate what does not depend on the sensor, and show that nothing changes.*

[constant-folding-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/constant-folding-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/constant-folding-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/constant-folding-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/constant-folding-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=constant-folding-md)

## The question

Which parts of `2 * 3 + reading * 4` can be computed before the sensor
provides a reading? Do the original and the folded formula agree when we
give them the same reading?

## Intuitive answer

Only 2 × 3, and yes, they agree. Before the guests arrive you can already peel the potatoes, but you cannot pour the
drinks for people who have not said what they want. So 2 × 3 becomes 6, and the part with the reading stays as it is.
With a reading of 5 both give 26.

## Historical background

Yoshihiko Futamura's 1971 work on partial evaluation describes using known
inputs to do some of a computation in advance. The second edition of
Leon Sterling and Ehud Shapiro's *The Art of Prolog* (1994) teaches program
transformation alongside interpreters. Here the transformation acts on a
single expression, computing the literal subtrees in advance.
[Futamura's paper and publication history](https://fi.ftmr.info/) ·
[*The Art of Prolog*, second edition](https://mitpress.mit.edu/9780262691635/the-art-of-prolog/)

## What we tell eyemind

A formula is a list with an operation and two parts, which can be lists too. The rule `waits` finds what depends on the reading, and only that is kept.

```markdown
<!-- Two formulas, as lists inside lists, use a sensor reading. Shows recursion over the parts of a formula with a
     counter for the levels, and a check that the shorter formula has the same value. -->

# What can we calculate before the sensor answers?

In `2 * 3 + reading * 4`, the first part does not need the sensor. The second one **has to wait**.

## Facts

- formula(mixed, (plus, (times, 2, 3), (times, reading, 4)))
- formula(constant, (times, (plus, 2, 3), 4))

- asked(mixed, 5)
- asked(mixed, 9)
- asked(constant, 0)

- levels(3)

## Rules

Take the formulas apart.

### part(?formula) if

- formula(?name, ?formula)

### part(?left) if

- part((?what, ?left, ?right))

### part(?right) if

- part((?what, ?left, ?right))

### fork((?what, ?left, ?right)) if

- part((?what, ?left, ?right))

### waits(reading) if

- part(reading)

### waits((?what, ?left, ?right)) if

- part((?what, ?left, ?right))
- waits(?left)

### waits((?what, ?left, ?right)) if

- part((?what, ?left, ?right))
- waits(?right)

Work from the inside out, one level at a time. With a reading, every part gets a value.

### value(0, ?reading, reading, ?reading) if

- asked(?name, ?reading)

### value(0, ?reading, ?part, ?part) if

- asked(?name, ?reading)
- part(?part)
- not fork(?part)
- ?part != reading

What is ready stays ready.

### value(?next, ?reading, ?part, ?value) if

- value(?n, ?reading, ?part, ?value)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

### value(?next, ?reading, (plus, ?left, ?right), ?value) if

- value(?n, ?reading, ?left, ?a)
- value(?n, ?reading, ?right, ?b)
- part((plus, ?left, ?right))
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?value = ?a + ?b

### value(?next, ?reading, (times, ?left, ?right), ?value) if

- value(?n, ?reading, ?left, ?a)
- value(?n, ?reading, ?right, ?b)
- part((times, ?left, ?right))
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?value = ?a * ?b

A part that does not wait becomes its value, whatever the reading is. Everything else stays, with shorter parts.

### short(0, ?part, ?value) if

- value(3, ?reading, ?part, ?value)
- not waits(?part)

### short(0, reading, reading) if

- part(reading)

### short(?next, (?what, ?left, ?right), (?what, ?a, ?b)) if

- short(?n, ?left, ?a)
- short(?n, ?right, ?b)
- part((?what, ?left, ?right))
- waits((?what, ?left, ?right))
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

### short(?next, ?part, ?shorter) if

- short(?n, ?part, ?shorter)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

### folded(?name, ?shorter) if

- formula(?name, ?formula)
- levels(?most)
- short(?most, ?formula, ?shorter)

### result(?name, ?reading, ?value) if

- asked(?name, ?reading)
- formula(?name, ?formula)
- levels(?most)
- value(?most, ?reading, ?formula, ?value)

## Questions

- folded(?name, ?shorter)
- result(?name, ?reading, ?value)

## Checks

Calculate with the shorter formula. It gives the same as the whole one.

### result(mixed, ?reading, ?value) only if

- asked(mixed, ?reading)
- folded(mixed, (plus, ?a, (times, reading, ?b)))
- ?value = ?a + ?reading * ?b

### result(constant, ?reading, ?value) only if

- asked(constant, ?reading)
- folded(constant, ?value)

## Expectations

- [x] folded(mixed, (plus, 6, (times, reading, 4)))
- [ ] folded(mixed, 6)
- [x] folded(constant, 20)
- [x] result(mixed, 5, 26)
- [x] result(mixed, 9, 42)
- [x] result(constant, 0, 20)
```

## What eyemind concludes

```text
### folded(?name, ?shorter)

- folded(constant, 20)
- folded(mixed, (plus, 6, (times, reading, 4)))

### result(?name, ?reading, ?value)

- result(constant, 0, 20)
- result(mixed, 5, 26)
- result(mixed, 9, 42)
```

Only 2 * 3 becomes 6 in the first formula. The second one needs no sensor at all, and is simply 20.

## What the proof establishes

The verdict is **checked**. The checker follows both formulas from the inside out. The checks calculate with the shorter ones for the readings on the page, which is no proof for every reading.

## Try it

```sh
node bin/eyemind.js examples/constant-folding-md.md
node bin/eyemind.js --prove-and-check --to md examples/constant-folding-md.md
```

Add `- asked(mixed, 100)`. The value is 406.
