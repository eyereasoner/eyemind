# Beetle and 64 cars in Logic Markdown

*Each of 64 cars needs inspection regardless of its colour, with a separate choice per car.*

[beetle-independent-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-independent-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-independent-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-independent-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-independent-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-independent-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent)

## The question

How much work is recorded when the same uncertainty occurs on 64 cars?

## Intuitive answer

Ten steps per car, so 640 for all of them. Each car is a small puzzle of its own, and the colour of one says nothing
about another. So eyemind solves 64 small puzzles one by one. Anyone who put all colours together first would face
more than 18 quintillion combinations.

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) showed how binary clauses can be processed by combining
pairs. This fleet illustrates a further simplification. Facts about
different cars have no common proposition on which to resolve.

## What we tell eyemind

The facts list the cars by number. Every car is green or blue, and each
colour requires an inspection. The car is the same throughout each rule, so
the colour of car 7 cannot affect car 8.

```markdown
<!-- Each of 64 cars needs inspection regardless of its colour, with a
     separate choice per car. -->

# Beetle and 64 cars

Can we issue inspection orders for the whole fleet without recording a
single colour? Each number identifies one car.

## Facts

- car(1)
- car(2)
- car(3)
- car(4)
- car(5)
- car(6)
- car(7)
- car(8)
- car(9)
- car(10)
- car(11)
- car(12)
- car(13)
- car(14)
- car(15)
- car(16)
- car(17)
- car(18)
- car(19)
- car(20)
- car(21)
- car(22)
- car(23)
- car(24)
- car(25)
- car(26)
- car(27)
- car(28)
- car(29)
- car(30)
- car(31)
- car(32)
- car(33)
- car(34)
- car(35)
- car(36)
- car(37)
- car(38)
- car(39)
- car(40)
- car(41)
- car(42)
- car(43)
- car(44)
- car(45)
- car(46)
- car(47)
- car(48)
- car(49)
- car(50)
- car(51)
- car(52)
- car(53)
- car(54)
- car(55)
- car(56)
- car(57)
- car(58)
- car(59)
- car(60)
- car(61)
- car(62)
- car(63)
- car(64)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### inspect(?car) if

- green(?car)

### inspect(?car) if

- blue(?car)

## Questions

- certain inspect(?car)

## Checks

No car is forgotten, and no colour is settled.

### car(?car) only if

- certain inspect(?car)
- not certain green(?car)
- not certain blue(?car)

## Expectations

- [x] certain inspect(1)
- [x] certain inspect(64)
- [ ] certain blue(1)
- [ ] certain green(64)
```

## What eyemind concludes

These are the first three answers and the last one.

```text
### certain inspect(?car)

- certain inspect(1)
- certain inspect(2)
- certain inspect(3)
- certain inspect(64)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] car(?car): holds for 64 answers, shares only car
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

Keep only the first three facts and delete the two expectations
for car 64. The answer has three inspections and no colours.
