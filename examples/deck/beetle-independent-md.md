# Beetle and 64 cars in Logic Markdown

*Each of 64 cars needs inspection regardless of its colour, with a separate choice per car.*

[beetle-independent-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-independent-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-independent-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-independent-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-independent-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-independent-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent)

## The question

How much work is recorded when the same uncertainty occurs on 64 cars?

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) showed how binary clauses can be processed by combining
pairs. This fleet illustrates a further simplification. Facts about
different cars have no common proposition on which to resolve.

## What we tell eyemind

The table lists the cars by number. Every car is green or blue, and each
colour requires an inspection. The car is the same throughout each rule, so
the colour of car 7 cannot affect car 8.

```markdown
<!-- Each of 64 cars needs inspection regardless of its colour, with a
     separate choice per car. -->

# Beetle and 64 cars

Can we issue inspection orders for the whole fleet without recording a
single colour? Each number identifies one car.

## Facts

### car

| Vehicle |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car)

- car(?car)

### inspect(?car)

- green(?car)

### inspect(?car)

- blue(?car)

## Questions

- certain inspect(?car)

## Expectations

- [x] certain inspect(1)
- [x] certain inspect(64)
- [ ] certain blue(1)
- [ ] certain green(64)
```

## What eyemind concludes

These are the first three rows of the answer and the last one.

```text
### certain inspect(?car)

| car |
| --- |
| 1 |
| 2 |
| 3 |
| 64 |
```

## What the proof establishes

Every car requires inspection, and no colour is chosen. The report counts
1,088 steps for 64 claims, seventeen per car. Only statements connected
to a car take part in the question about it. Choosing exactly one colour per car would
already give 2⁶⁴ combinations, and an inclusive or also permits both.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-independent-md.md
node bin/eyemind.js --explain examples/beetle-independent-md.md
node bin/eyemind.js --prove-and-check --to md examples/beetle-independent-md.md
```

Keep only the first three rows of the table and delete the two expectations
for car 64. The answer has three inspections and no colours.
