# Tabled Fibonacci numbers in Logic Markdown

*Each Fibonacci number is the sum of the two before it, exactly, up to the 301st.*

[fibonacci-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/fibonacci-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fibonacci-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fibonacci-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fibonacci-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=fibonacci-md)

## The question

What are F(10), F(100) and F(300), exactly? And does Cassini's identity,
F(n+1) F(n-1) − F(n)² = (−1)ⁿ, hold at n = 300?

## Intuitive answer

F(10) is 55, F(100) has 21 digits and F(300) has 63, and eyemind writes every one of them. The identity holds too.
Each number is the sum of the two before it. Done carelessly, you calculate the same numbers over and over. eyemind
writes each one down the first time and looks it up afterwards, so 300 steps are enough.

## Historical background

Leonardo of Pisa included the rabbit population problem in *Liber Abaci*,
first written in 1202 and revised in 1228. Giovanni Domenico Cassini noted
the identity named after him in 1680. Here the recurrence runs as written,
and the identity checks 63-digit numbers exactly.
[Leonardo of Pisa, Liber Abaci](https://geometor.github.io/fibonacci/liber_abbaci/) · [Cassini's identity](https://en.wikipedia.org/wiki/Cassini_and_Catalan_identities)

## What we tell eyemind

The relation `neighbors` holds two numbers in a row, so that the rule only needs the fact before it. It builds on its own results, and
therefore counts: `?next = ?n + 1` and a limit tell that it ends.

```markdown
<!-- The Fibonacci numbers start with 0 and 1, and each next one is the sum of the two before
     it. Shows a rule that builds on its own results and counts its rounds up to a limit,
     with whole numbers of any length. -->

# How fast do the numbers of Fibonacci grow?

Start with 0 and 1. Add the last two numbers, again and again.

## Facts

Keep two neighbors at a time: the number at a place, and the one after it.

- neighbors(0, 0, 1)
- last(301)

- asked(10)
- asked(100)
- asked(300)

## Rules

Move up one place. The old second number becomes the first, and their sum comes after it.

### neighbors(?next, ?b, ?sum) if

- neighbors(?n, ?a, ?b)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last
- ?sum = ?a + ?b

### fibonacci(?n, ?number) if

- asked(?n)
- neighbors(?n, ?number, ?after)

Cassini found that the product of the two numbers around a place differs by 1 from its square.

### cassini(?n, ?difference) if

- asked(?n)
- neighbors(?before, ?a, ?b)
- ?before = ?n - 1
- neighbors(?n, ?b, ?c)
- ?difference = ?c * ?a - ?b * ?b

## Questions

- fibonacci(?n, ?number)
- cassini(?n, ?difference)

## Checks

At an even place the difference of Cassini is 1, and at an odd place it is -1.

### cassini(?n, ?difference) only if

- asked(?n)
- ?difference = 1 - 2 * mod(?n, 2)

Two neighbors also keep a rule of their own: take the square of the larger, and subtract their product and the square of the smaller.

### neighbors(?n, ?a, ?b) only if

- last(?last)
- ?n <= ?last
- ?b * ?b - ?a * ?b - ?a * ?a = 1 - 2 * mod(?n, 2)

## Expectations

- [x] fibonacci(10, 55)
- [x] fibonacci(100, 354224848179261915075)
- [ ] fibonacci(0, 0)
- [x] cassini(300, 1)
```

## What eyemind concludes

```text
### fibonacci(?n, ?number)

- fibonacci(10, 55)
- fibonacci(100, 354224848179261915075)
- fibonacci(300, 222232244629420445529739893461909967206666939096499764990979600)

### cassini(?n, ?difference)

- cassini(10, 1)
- cassini(100, 1)
- cassini(300, 1)
```

The number at place 300 has 63 digits, and every one of them is exact. Cassini's difference is 1 at each of these even places.

## What the proof establishes

The verdict is **checked**. The checker repeats all 301 additions. The first check looks at Cassini's identity, and the second one tests all 302
pairs of neighbors with a formula that the rules do not use.

## Try it

```sh
node bin/eyemind.js examples/fibonacci-md.md
node bin/eyemind.js --prove-and-check --to md examples/fibonacci-md.md
```

Remove the line `- ?next <= ?last`. eyemind refuses the page and says that the counter has no limit. Or ask for another place with `- asked(200)`.
