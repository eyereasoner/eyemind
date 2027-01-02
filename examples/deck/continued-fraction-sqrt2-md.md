# Convergents of the square root of two in Logic Markdown

*Fractions of whole numbers come closer and closer to the square root of two.*

[continued-fraction-sqrt2-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/continued-fraction-sqrt2-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/continued-fraction-sqrt2-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/continued-fraction-sqrt2-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/continued-fraction-sqrt2-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=continued-fraction-sqrt2-md)

## The question

The continued fraction of √2 is [1; 2, 2, 2, ...], with the convergents 1/1,
3/2, 7/5, 17/12, ... What are the convergents at index 10 and 15, and does
every convergent P/Q up to index 15 satisfy P² − 2Q² = ±1?

## Intuitive answer

At index 10 it is 8119/5741 and at index 15 it is 665857/470832, and yes, all sixteen do. √2 itself is never a
fraction, but fractions can creep up to it, one too low, the next too high. P² − 2Q² measures by how much you miss. It
is always one single unit, and you cannot come closer with whole numbers.

## Historical background

Theon of Smyrna, in the second century, described the side and diagonal
numbers: from a side and diagonal (1, 1), the next side is the sum of both and
the next diagonal twice the side plus the diagonal, giving 3/2, 7/5, 17/12,
... as ever closer ratios of diagonal to side. Their defining property is the
one this example checks, P² − 2Q² = ±1, a case of the equation later named
after John Pell. Here the same recurrence runs as written, with exact
integers.
[Pell numbers](https://en.wikipedia.org/wiki/Pell_number)

## What we tell eyemind

A fact `step` holds two fractions in a row. The rule moves up one place and makes the next fraction.

```markdown
<!-- The continued fraction of the square root of two gives 1/1, 3/2, 7/5, 17/12 and so on. Shows
     recursion that carries two fractions along, and a check with exact whole numbers. -->

# Which fraction comes close to the square root of two?

No fraction is equal to it. But each next one comes closer: 1/1, 3/2, 7/5, 17/12 ...

## Facts

Two neighbors at a time: a fraction, and the one after it.

- step(0, 1, 1, 3, 2)
- last(15)

- asked(10)
- asked(15)

## Rules

Twice the newest plus the one before, above and below the line.

### step(?next, ?p, ?q, ?newP, ?newQ) if

- step(?n, ?oldP, ?oldQ, ?p, ?q)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last
- ?newP = 2 * ?p + ?oldP
- ?newQ = 2 * ?q + ?oldQ

### fraction(?n, ?p, ?q) if

- step(?n, ?p, ?q, ?newP, ?newQ)

### shown(?n, ?p, ?q, ?error) if

- asked(?n)
- fraction(?n, ?p, ?q)
- ?error = ?p * ?p - 2 * ?q * ?q

### early(?n, ?p) if

- fraction(?n, ?p, ?q)
- ?n <= 10

### tops(?sum) if

- ?sum = sum(?p for early(?n, ?p))

## Questions

- shown(?n, ?p, ?q, ?error)
- tops(?sum)

## Checks

The square of the top is always one more or one less than twice the square of the bottom, in turns.

### fraction(?n, ?p, ?q) only if

- last(?last)
- ?n <= ?last
- ?p * ?p - 2 * ?q * ?q = 2 * mod(?n, 2) - 1

## Expectations

- [x] shown(10, 8119, 5741, -1)
- [x] shown(15, 665857, 470832, 1)
- [x] tops(13859)
- [ ] shown(3, 17, 12, 1)
- [ ] shown(0, 1, 1, -1)
- [x] fraction(3, 17, 12)
```

## What eyemind concludes

```text
### shown(?n, ?p, ?q, ?error)

- shown(10, 8119, 5741, -1)
- shown(15, 665857, 470832, 1)

### tops(?sum)

- tops(13859)
```

At place 15 stands 665857/470832. Its square differs from two by less than one part in two hundred billion.

## What the proof establishes

The verdict is **checked**. The check needs no root and no rounding. It compares whole numbers at every place.

## Try it

```sh
node bin/eyemind.js examples/continued-fraction-sqrt2-md.md
node bin/eyemind.js --prove-and-check --to md examples/continued-fraction-sqrt2-md.md
```

Change `last(15)` to `last(30)` and add `- asked(30)`. The numbers get longer, and the difference stays 1 or -1.
