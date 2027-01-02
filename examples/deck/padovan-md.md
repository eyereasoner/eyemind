# Padovan numbers and the plastic constant in Logic Markdown

*Each number adds the two that stand two and three places back, up to the 284th.*

[padovan-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/padovan-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/padovan-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/padovan-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/padovan-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=padovan-md)

## The question

The Padovan sequence starts with P(0) = 0, P(1) = P(2) = 1 and continues
with P(n) = P(n−2) + P(n−3). What are P(91) and P(283), exactly,
and how close does the ratio P(n+1)/P(n) come to the plastic constant,
about 1.324718?

## Intuitive answer

P(91) and P(283) come out to the last digit, and the second has 35 of them. The ratio agrees with the constant in all
the digits that a float can show. Each number is the sum of two earlier ones. You skip the last and add the two before
it. Whatever you begin with, the growth soon settles at the same pace.

## Historical background

The architect and monk Dom Hans van der Laan named the plastic number in
1928 and based his system of architectural proportions on it. Ian Stewart
named the sequence after the architect Richard Padovan in his column "Tales
of a Neglected Number" (*Scientific American*, June 1996). The plastic
number is the real root of x³ = x + 1, the limit of the ratios this example
computes.
[Padovan sequence](https://en.wikipedia.org/wiki/Padovan_sequence) · [Plastic ratio](https://en.wikipedia.org/wiki/Plastic_ratio)

## What we tell eyemind

A fact `three` keeps three numbers in a row. The rule moves up one place and makes the next number.

```markdown
<!-- The Padovan numbers start with 0, 1, 1, and each next one is the sum of the numbers two and three places
     before it. Shows recursion that keeps three numbers, with a counter and exact
     whole numbers, and the ratio of neighbors. -->

# How do the triangles in this spiral grow?

Put triangles against each other in a spiral. Their sides are 1, 1, 1, 2, 2, 3, 4, 5, 7, 9 ...

## Facts

Three numbers in a row, from place 0.

- three(0, 0, 1, 1)
- last(284)

- asked(1)
- asked(2)
- asked(3)
- asked(4)
- asked(5)
- asked(10)
- asked(91)
- asked(100)
- asked(283)

## Rules

Skip the newest and add the other two.

### three(?next, ?b, ?c, ?sum) if

- three(?n, ?a, ?b, ?c)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last
- ?sum = ?a + ?b

### padovan(?n, ?number) if

- asked(?n)
- three(?n, ?number, ?b, ?c)

### ratio(?n, ?ratio) if

- asked(?n)
- three(?n, ?a, ?b, ?c)
- ?ratio = round(1000000000000 * ?b / ?a) / 1000000000000

## Questions

- padovan(?n, ?number)
- ratio(?n, ?ratio)

## Checks

Three neighbors always satisfy one more equation, which the rules do not use.

### three(?n, ?a, ?b, ?c) only if

- last(?last)
- ?n <= ?last
- ?a ^ 3 + ?b ^ 3 + ?c ^ 3 + 2 * ?a * ?a * ?b + ?a * ?b * ?b - ?b * ?b * ?c - ?a * ?c * ?c - 3 * ?a * ?b * ?c = 1

## Expectations

- [x] padovan(5, 2)
- [x] padovan(91, 70748973084)
- [x] padovan(283, 19834325738278984504790864536272129)
- [x] ratio(10, 1.333333333333)
- [x] ratio(283, 1.324717957245)
- [ ] padovan(0, 0)
- [ ] ratio(6, 1.333333333333)
```

## What eyemind concludes

```text
### padovan(?n, ?number)

- padovan(1, 1)
- padovan(2, 1)
- padovan(3, 1)
- padovan(4, 2)
- padovan(5, 2)
- padovan(10, 9)
- padovan(91, 70748973084)
- padovan(100, 888855064897)
- padovan(283, 19834325738278984504790864536272129)

### ratio(?n, ?ratio)

- ratio(1, 1)
- ratio(2, 1)
- ratio(3, 2)
- ratio(4, 1)
- ratio(5, 1.5)
- ratio(10, 1.333333333333)
- ratio(91, 1.324717957245)
- ratio(100, 1.324717957245)
- ratio(283, 1.324717957245)
```

The number at place 283 has 35 digits. The ratio of two neighbors settles at 1.324717957245, the plastic ratio.

## What the proof establishes

The verdict is **checked**. The checker repeats all 284 additions. The check puts each three neighbors in an equation that always gives 1, like the one of Cassini for Fibonacci.

## Try it

```sh
node bin/eyemind.js examples/padovan-md.md
node bin/eyemind.js --prove-and-check --to md examples/padovan-md.md
```

Add `- asked(200)`. The ratio there is the same in twelve decimals.
