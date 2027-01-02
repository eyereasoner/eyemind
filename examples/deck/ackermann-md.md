# Ackermann in Logic Markdown

*A ladder from plus one to a number of 19,729 digits, exactly.*

[ackermann-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/ackermann-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ackermann-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ackermann-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ackermann-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=ackermann-md)

## The question

Adding is repeated counting. Multiplying is repeated adding. Raising to a
power is repeated multiplying. Keep going (repeated powers, then repeated
*that*) and numbers explode.

The **Ackermann function** A(X, Y) climbs this ladder: X says which rung,
Y how far to go. A(3, 4) is 125. A(4, 2) has **19,729 digits**.

**Can a computer get such numbers exactly right, and show how?**

## Intuitive answer

Yes, down to the last of the 19,729 digits. Each rung of the ladder repeats the rung below it: times is repeated plus,
and power is repeated times. So you need not count to the end. You take the right rung, and there eyemind calculates
with whole numbers of any length. Nothing is rounded.

## Historical background

In 1928 Wilhelm Ackermann gave a computable function outside the primitive
recursive functions. Rózsa Péter simplified it to two arguments, and
Raphael Robinson later simplified the starting condition. The two-argument
form here uses nested recursion to let the first argument select the level
of operation.
[Ackermann's 1928 paper](https://doi.org/10.1007/BF01459088) · [NIST Dictionary of Algorithms and Data Structures](https://xlinux.nist.gov/dads/HTML/ackermann.html)

## What we tell eyemind

Each rung has a rule. From rung 4 on there is no simple formula, so the page repeats the rung below, with a counter that stops in time.

```markdown
<!-- The Ackermann function, as a ladder on which each rung repeats the one below. Shows counted recursion on whole numbers of any
     size, and facts about a number that is too long to print. -->

# How fast can a number grow?

Plus is counting again and again. Times is plus again and again. A power is times again and again. **What comes next?**

## Facts

Which values do we want? The rung first, and then how far to go.

- asked(0, 6)
- asked(1, 2)
- asked(1, 7)
- asked(2, 2)
- asked(2, 9)
- asked(3, 4)
- asked(3, 14)
- asked(4, 0)
- asked(4, 1)
- asked(4, 2)
- asked(5, 0)

## Rules

The first four rungs are simple: one more, plus 2, times 2, and a power of 2. The ladder shifts by 3.

### ackermann(0, ?y, ?a) if

- asked(0, ?y)
- ?a = ?y + 1

### ackermann(1, ?y, ?a) if

- asked(1, ?y)
- ?a = 2 + (?y + 3) - 3

### ackermann(2, ?y, ?a) if

- asked(2, ?y)
- ?a = 2 * (?y + 3) - 3

### ackermann(3, ?y, ?a) if

- asked(3, ?y)
- ?a = 2 ^ (?y + 3) - 3

Rung 4 repeats the power. It is a tower: 1, 2, 4, 16, 65536, and then a giant.

### tower(0, 1) if

- asked(4, ?y)

### tower(?next, ?high) if

- tower(?n, ?low)
- ?next = ?n + 1
- ?next <= 4
- ?high = 2 ^ ?low

### ackermann(4, ?y, ?a) if

- asked(4, ?y)
- ?n = ?y + 3
- tower(?n, ?high)
- ?a = ?high - 3

Rung 5 repeats the tower. Three times is a tower of a tower of a tower.

### ackermann(5, 0, ?a) if

- asked(5, 0)
- tower(1, ?one)
- tower(?one, ?two)
- tower(?two, ?three)
- ?a = ?three - 3

The next one up the tower is a giant. We do not print it, but we can say how many digits it has and how it ends.

### giant(4, 2, 19729, ?ending) if

- asked(4, 2)
- tower(4, ?low)
- ?a = 2 ^ ?low - 3
- ?a >= 10 ^ 19728
- ?a < 10 ^ 19729
- ?ending = mod(?a, 10000000000)

## Questions

- ackermann(?x, ?y, ?a)
- giant(?x, ?y, ?digits, ?ending)

## Checks

The ladder in Ackermann's own way: one step on a rung is a jump on the rung below. Three known values show it.

### ackermann(3, 4, ?a) only if

- ?a = 2 * (2 * (2 * (2 * 5 + 3) + 3) + 3) + 3

### ackermann(4, 0, ?a) only if

- ?a = 2 ^ (1 + 3) - 3

### ackermann(4, 1, ?a) only if

- ackermann(4, 0, ?before)
- ?a = 2 ^ (?before + 3) - 3

### ackermann(5, 0, ?a) only if

- ackermann(4, 1, ?a)

## Expectations

- [x] ackermann(0, 6, 7)
- [x] ackermann(1, 2, 4)
- [x] ackermann(1, 7, 9)
- [x] ackermann(2, 2, 7)
- [x] ackermann(2, 9, 21)
- [x] ackermann(3, 14, 131069)
- [x] ackermann(5, 0, 65533)
- [x] giant(4, 2, 19729, 5719156733)
```

## What eyemind concludes

```text
### ackermann(?x, ?y, ?a)

- ackermann(0, 6, 7)
- ackermann(1, 2, 4)
- ackermann(1, 7, 9)
- ackermann(2, 2, 7)
- ackermann(2, 9, 21)
- ackermann(3, 4, 125)
- ackermann(3, 14, 131069)
- ackermann(4, 0, 13)
- ackermann(4, 1, 65533)
- ackermann(5, 0, 65533)

### giant(?x, ?y, ?digits, ?ending)

- giant(4, 2, 19729, 5719156733)
```

The values go from 7 to 131,069, and then there is one with 19,729 digits. It is 2 to the power 65,536, minus 3. It was computed in full, and the page shows only its last ten digits.

## What the proof establishes

The verdict is **checked**. The checker computes the giant number again, digit by digit.

## Try it

```sh
node bin/eyemind.js examples/ackermann-md.md
node bin/eyemind.js --prove-and-check --to md examples/ackermann-md.md
```

Add `- asked(3, 5)`. The answer is 253.
