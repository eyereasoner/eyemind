# Collatz sequences in Logic Markdown

*Halve an even number, triple an odd one and add one: every start from 1 to 20 ends at 1.*

[collatz-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/collatz-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/collatz-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/collatz-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/collatz-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=collatz-md)

## The question

Halve an even number, replace an odd number by three times it plus one,
and stop at 1. What is the whole sequence for each starting value from 1 to
20, and does each of them reach 1?

## Intuitive answer

All twenty reach 1. Follow one: 3 becomes 10, then 5, 16, 8, 4, 2 and 1. Sometimes a number shoots up before it comes
down, and 18 and 19 need the longest, 21 numbers each. Once a path meets a number seen before, the rest is known.
Whether *every* number reaches 1 nobody knows, and these twenty do not tell.

## Historical background

Jeffrey Lagarias's overview says the problem "circulated by word of mouth
for many years" and is generally attributed to Lothar Collatz, who
formulated questions on iterating arithmetic functions in his notebooks in
the 1930s; it also goes under the names Syracuse problem, Hasse's
algorithm, Kakutani's problem and Ulam's problem. Large computations have
tested the conjecture since the 1960s, but no proof covers every starting
value. The example checks twenty of them, and its proof establishes only
those.
[Jeffrey Lagarias, The 3x+1 Problem: An Overview](https://arxiv.org/abs/2111.02635)

## What we tell eyemind

Two rules take one step each, for an even and for an odd value. `(...?seen, ?half)` adds the new value at the end of the list, and the
counter gives up after 25 steps.

```markdown
<!-- The Collatz sequence: halve an even number, replace an odd number by three times it plus
     one, and stop at 1. Shows recursion with a counter, `mod` for even and odd, and a
     list that grows at its end. Nobody knows whether every start reaches 1. -->

# Does every number come down to 1?

Is your number even? Halve it. Is it odd? Multiply it by three and add one. Go on until you reach 1.

## Facts

- tens(0)
- tens(1)

- ones(1)
- ones(2)
- ones(3)
- ones(4)
- ones(5)
- ones(6)
- ones(7)
- ones(8)
- ones(9)
- ones(10)

Nobody can say beforehand how long it takes. So give up after 25 steps.

- patience(25)

## Rules

### start(?n) if

- tens(?a)
- ones(?b)
- ?n = 10 * ?a + ?b

### path(?n, 0, ?n, (?n)) if

- start(?n)

An even number.

### path(?n, ?next, ?half, (...?seen, ?half)) if

- path(?n, ?step, ?value, ?seen)
- patience(?most)
- ?value > 1
- mod(?value, 2) = 0
- ?next = ?step + 1
- ?next <= ?most
- ?half = ?value / 2

An odd number.

### path(?n, ?next, ?more, (...?seen, ?more)) if

- path(?n, ?step, ?value, ?seen)
- patience(?most)
- ?value > 1
- mod(?value, 2) = 1
- ?next = ?step + 1
- ?next <= ?most
- ?more = 3 * ?value + 1

### arrives(?n, ?numbers) if

- path(?n, ?step, 1, ?numbers)

### arrived(?n) if

- arrives(?n, ?numbers)

### lost(?n) if

- start(?n)
- not arrived(?n)

### longest(?n, ?length) if

- arrives(?n, ?numbers)
- ?length = length(?numbers)
- ?length = max(?step + 1 for path(?any, ?step, ?value, ?seen))

## Questions

- arrives(?n, ?numbers)
- longest(?n, ?length)
- lost(?n)

## Checks

A path holds its start and its end, and never comes down to 0.

### arrives(?n, ?numbers) only if

- start(?n)
- ?n in ?numbers
- 1 in ?numbers
- 0 not in ?numbers

## Expectations

- [x] longest(18, 21)
- [x] longest(19, 21)
- [ ] longest(1, 21)
- [ ] longest(1, 1)
- [ ] lost(1)
```

## What eyemind concludes

```text
### arrives(?n, ?numbers)

- arrives(1, (1))
- arrives(2, (2, 1))
- arrives(3, (3, 10, 5, 16, 8, 4, 2, 1))
- arrives(4, (4, 2, 1))
- arrives(5, (5, 16, 8, 4, 2, 1))
- arrives(6, (6, 3, 10, 5, 16, 8, 4, 2, 1))
- arrives(7, (7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(8, (8, 4, 2, 1))
- arrives(9, (9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(10, (10, 5, 16, 8, 4, 2, 1))
- arrives(11, (11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(12, (12, 6, 3, 10, 5, 16, 8, 4, 2, 1))
- arrives(13, (13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(14, (14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(15, (15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(16, (16, 8, 4, 2, 1))
- arrives(17, (17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(18, (18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(19, (19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(20, (20, 10, 5, 16, 8, 4, 2, 1))

### longest(?n, ?length)

- longest(18, 21)
- longest(19, 21)

### lost(?n)

No answers.
```

All twenty numbers reach 1. The numbers 18 and 19 take longest, with 21 values, and nobody gets lost.

## What the proof establishes

The verdict is **checked**. The checker repeats every step of the twenty paths. That is no proof for all numbers. Nobody has found one.

## Try it

```sh
node bin/eyemind.js examples/collatz-md.md
node bin/eyemind.js --prove-and-check --to md examples/collatz-md.md
```

Change `patience(25)` to `patience(15)` and remove the expectations. Some numbers are now lost, which only means that we stopped too early.
