# Newton-Raphson roots in Logic Markdown

*Follow the slope to where a curve is zero, and find the root of 2, e and pi.*

[newton-raphson-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/newton-raphson-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/newton-raphson-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/newton-raphson-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/newton-raphson-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=newton-raphson-md)

## The question

Starting from 1.0, 2.0 and 3.0, where does Newton-Raphson iteration find the
roots of x² − 2, log(x) − 1 and sin(x), to a tolerance of 1e-15?

## Intuitive answer

At the square root of 2, at e and at π. Stand somewhere on the curve and pretend that it is a straight slope. Slide
down that slope to the ground. That is not quite the place, but it is much closer. Do it again from there. The closer
you come, the straighter the curve looks, so a few steps are enough.

## Historical background

Isaac Newton described an iteration for a polynomial root in *De analysi per
aequationes numero terminorum infinitas*, written in 1669 and published in
1711, and Joseph Raphson gave a simpler form in *Analysis aequationum
universalis* in 1690. The step x − f(x)/f′(x) used here is the modern form
of their method; each step is one demanded call.
[Newton's method](https://en.wikipedia.org/wiki/Newton%27s_method)

## What we tell eyemind

Each curve has one rule, with its height and its slope. A rule no longer applies when the height is almost zero, and that stops the rounds.

```markdown
<!-- Newton's method improves a guess by following the slope of a curve down to zero. Shows recursion with
     floating-point numbers, a counter, and a stop as soon as the value is small enough. -->

# Where does the curve cross zero?

Guess a number. Follow the slope of the curve to zero, and take that as the next guess.

## Facts

Three curves with a first guess: x² - 2, ln(x) - 1, and sin(x).

- guess(square, 0, 1)
- guess(logarithm, 0, 2)
- guess(sine, 0, 3)

- rounds(20)
- small(0.00000000000001)

## Rules

Each round uses the guess, the height of the curve there, and its slope. Stop when the height is almost zero.

### guess(square, ?next, ?better) if

- guess(square, ?n, ?x)
- rounds(?most)
- small(?small)
- ?height = ?x ^ 2 - 2
- abs(?height) >= ?small
- ?next = ?n + 1
- ?next <= ?most
- ?better = ?x - ?height / (2.0e0 * ?x)

### guess(logarithm, ?next, ?better) if

- guess(logarithm, ?n, ?x)
- rounds(?most)
- small(?small)
- ?height = ln(?x) - 1
- abs(?height) >= ?small
- ?next = ?n + 1
- ?next <= ?most
- ?better = ?x - ?height * ?x

### guess(sine, ?next, ?better) if

- guess(sine, ?n, ?x)
- rounds(?most)
- small(?small)
- ?height = sin(?x)
- abs(?height) >= ?small
- ?next = ?n + 1
- ?next <= ?most
- ?better = ?x - ?height / cos(?x)

### root(?curve, ?rounds, ?x) if

- guess(?curve, ?rounds, ?guess)
- ?rounds = max(?n for guess(?curve, ?n, ?any))
- ?x = round(1000000000000 * ?guess) / 1000000000000

## Questions

- root(?curve, ?rounds, ?x)

## Checks

Compare with the numbers that we know: the root of 2, e and pi.

### root(square, ?rounds, ?x) only if

- abs(?x - sqrt(2)) < 0.00000000001

### root(logarithm, ?rounds, ?x) only if

- abs(?x - e) < 0.00000000001

### root(sine, ?rounds, ?x) only if

- abs(?x - pi) < 0.00000000001

## Expectations

- [x] root(square, 5, 1.414213562373)
- [x] root(logarithm, 5, 2.718281828459)
- [x] root(sine, 3, 3.14159265359)
```

## What eyemind concludes

```text
### root(?curve, ?rounds, ?x)

- root(logarithm, 5, 2.718281828459)
- root(sine, 3, 3.14159265359)
- root(square, 5, 1.414213562373)
```

Within a few rounds all three guesses are right in twelve decimals. Each round doubles the number of good decimals, more or less.

## What the proof establishes

The verdict is **checked**. The checker repeats every round. The proof is about these rounds, and the checks compare the results with the known numbers.

## Try it

```sh
node bin/eyemind.js examples/newton-raphson-md.md
node bin/eyemind.js --prove-and-check --to md examples/newton-raphson-md.md
```

Start the first curve with -1 instead of 1 and remove its check. It now finds the other root, -1.414213562373.
