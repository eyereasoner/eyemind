# Squares in Logic Markdown

*Square the numbers that are there, below zero too.*

[squares-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/squares-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/squares-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/squares-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/squares-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=squares-md)

## The question

The supplied integers are −3, 0 and 4. What is the square of each? The rule
computes a square for each supplied integer; it does not enumerate the
integers.

## Intuitive answer

They are 9, 0 and 16. Multiply each number by itself. Minus three times minus three is *plus* nine: two turns around
and you face the same way as before. The rule waits for a number, and it does its work once for each one that comes
in.

## Historical background

Babylonian scribes worked with pre-calculated tables, among them tables of
squares, which could also be read in reverse to find square roots. Most
recovered Babylonian clay tablets date from 1800 to 1600 BC. A table lists
the squares of a whole range of numbers; the rule here computes a square
only for each integer it is given.
[Babylonian mathematics](https://en.wikipedia.org/wiki/Babylonian_mathematics)

## What we tell eyemind

There is one rule. It waits for a number and works once for each number that comes in.

```markdown
<!-- Three whole numbers and their squares. Shows the smallest useful rule: one fact in, one calculation, one conclusion out. -->

# What is the square of -3?

Minus times minus is **plus**. So it is not -9.

## Facts

- number(-3)
- number(0)
- number(4)

## Rules

### square(?y, ?x) if

- number(?x)
- ?y = ?x * ?x

## Questions

- square(?y, ?x)

## Checks

A square is never below zero, and the opposite number has the same square.

### square(?y, ?x) only if

- ?y >= 0
- ?y = (0 - ?x) * (0 - ?x)

## Expectations

- [x] square(9, -3)
- [x] square(0, 0)
- [x] square(16, 4)
- [ ] square(-9, -3)
```

## What eyemind concludes

```text
### square(?y, ?x)

- square(0, 0)
- square(9, -3)
- square(16, 4)
```

The squares are 9, 0 and 16.

## What the proof establishes

The verdict is **checked**. The checker multiplies again. The check turns the sign around, which makes no difference.

## Try it

```sh
node bin/eyemind.js examples/squares-md.md
node bin/eyemind.js --prove-and-check --to md examples/squares-md.md
```

Add `- number(3)`. Its square is 9 too: two numbers can have the same square.
