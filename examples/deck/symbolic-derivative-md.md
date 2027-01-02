# Symbolic derivative in Logic Markdown

*Differentiate formulas with one rule for each kind of formula.*

[symbolic-derivative-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/symbolic-derivative-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/symbolic-derivative-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/symbolic-derivative-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/symbolic-derivative-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=symbolic-derivative-md)

## The question

The **derivative** of a formula says how fast it changes as x changes. A
calculus class teaches a handful of rules for it: the derivative of a sum is
the sum of the derivatives, the **product rule** for u × v, the **power
rule** for xⁿ, the rule for a logarithm, and so on.

Computer algebra systems apply those rules to the formula itself, not to
numbers.

**What are the derivatives of x × x, x + 3, log(log(x)),
(x + 1)(x² + 2)(x³ + 3) and y / (x − 1), and which rule produced each
part?**

## Intuitive answer

For x × x it is 1·x + x·1, for x + 3 it is 1 + 0, and the others are longer. A formula is built from smaller ones,
like a box of boxes. For each kind of box there is one rule that says what to do with its contents. So you work
inwards until only x and numbers are left. eyemind does not tidy up the result, and so you can see which rule made
each part.

## Historical background

Leibniz's 1684 paper set out rules for differential calculus that could be
applied to written expressions. The example takes that rule-based view
literally. It matches the outer form of an expression, such as a product or
logarithm, then differentiates its parts with the corresponding rules.
[Leibniz's paper, Carnegie Mellon University Libraries](https://iiif.library.cmu.edu/file/Posner_Files_519_L52_1684/Posner_Files_519_L52_1684.pdf)

## What we tell eyemind

A formula is a list with its kind in front. The rules go from the inside to the outside: first the derivatives of the parts, then that of the whole.

```markdown
<!-- Formulas as lists inside lists, such as (times, x, x). Shows recursion over the parts of a formula, in which each kind of formula has
     a rule of its own. -->

# How does a formula change when x does?

A large formula is made of smaller ones. So we need only **one rule for each kind**.

## Facts

- formula(square, (times, x, x))
- formula(line, (plus, x, 3))
- formula(product, (times, (plus, x, 1), (times, (plus, (power, x, 2), 2), (plus, (power, x, 3), 3))))
- formula(logarithms, (log, (log, x)))
- formula(quotient, (divide, y, (minus, x, 1)))

- levels(5)

## Rules

Take the formulas apart.

### part(?formula) if

- formula(?name, ?formula)

### part(?u) if

- part((?kind, ?u, ?v))

### part(?v) if

- part((?kind, ?u, ?v))

### part(?u) if

- part((log, ?u))

### fork((?kind, ?u, ?v)) if

- part((?kind, ?u, ?v))

### fork((log, ?u)) if

- part((log, ?u))

When x grows by 1, x grows by 1. Numbers and other letters stay as they are.

### derivative(0, x, 1) if

- part(x)

### derivative(0, ?part, 0) if

- part(?part)
- not fork(?part)
- ?part != x

What is done stays done on the next level.

### derivative(?next, ?part, ?d) if

- derivative(?n, ?part, ?d)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

Plus and minus: each part for itself.

### derivative(?next, (plus, ?u, ?v), (plus, ?a, ?b)) if

- part((plus, ?u, ?v))
- derivative(?n, ?u, ?a)
- derivative(?n, ?v, ?b)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

### derivative(?next, (minus, ?u, ?v), (minus, ?a, ?b)) if

- part((minus, ?u, ?v))
- derivative(?n, ?u, ?a)
- derivative(?n, ?v, ?b)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

Times: first the one changes, then the other.

### derivative(?next, (times, ?u, ?v), (plus, (times, ?a, ?v), (times, ?u, ?b))) if

- part((times, ?u, ?v))
- derivative(?n, ?u, ?a)
- derivative(?n, ?v, ?b)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

Divide.

### derivative(?next, (divide, ?u, ?v), (divide, (minus, (times, ?a, ?v), (times, ?u, ?b)), (power, ?v, 2))) if

- part((divide, ?u, ?v))
- derivative(?n, ?u, ?a)
- derivative(?n, ?v, ?b)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

A power: the number comes to the front, and one goes off.

### derivative(?next, (power, ?u, ?k), (times, (times, ?k, (power, ?u, ?less)), ?a)) if

- part((power, ?u, ?k))
- derivative(?n, ?u, ?a)
- ?less = ?k - 1
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

A logarithm.

### derivative(?next, (log, ?u), (divide, ?a, ?u)) if

- part((log, ?u))
- derivative(?n, ?u, ?a)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

### answer(?name, ?d) if

- formula(?name, ?formula)
- levels(?most)
- derivative(?most, ?formula, ?d)

## Questions

- answer(?name, ?d)

## Checks

Every formula has one derivative.

### answer(?name, ?d) only if

- formula(?name, ?formula)
- count(answer(?name, ?any)) = 1

Change the order of the product x times x. The two halves of its derivative then change places.

### answer(square, (plus, (times, ?a, ?u), (times, ?v, ?b))) only if

- answer(square, (plus, (times, ?b, ?v), (times, ?u, ?a)))

## Expectations

- [x] answer(square, (plus, (times, 1, x), (times, x, 1)))
- [x] answer(line, (plus, 1, 0))
- [x] answer(logarithms, (divide, (divide, 1, x), (log, x)))
- [x] answer(quotient, (divide, (minus, (times, 0, (minus, x, 1)), (times, y, (minus, 1, 0))), (power, (minus, x, 1), 2)))
- [x] answer(product, (plus, (times, (plus, 1, 0), (times, (plus, (power, x, 2), 2), (plus, (power, x, 3), 3))), (times, (plus, x, 1), (plus, (times, (plus, (times, (times, 2, (power, x, 1)), 1), 0), (plus, (power, x, 3), 3)), (times, (plus, (power, x, 2), 2), (plus, (times, (times, 3, (power, x, 2)), 1), 0))))))
```

## What eyemind concludes

```text
### answer(?name, ?d)

- answer(line, (plus, 1, 0))
- answer(logarithms, (divide, (divide, 1, x), (log, x)))
- answer(product, (plus, (times, (plus, 1, 0), (times, (plus, (power, x, 2), 2), (plus, (power, x, 3), 3))), (times, (plus, x, 1), (plus, (times, (plus, (times, (times, 2, (power, x, 1)), 1), 0), (plus, (power, x, 3), 3)), (times, (plus, (power, x, 2), 2), (plus, (times, (times, 3, (power, x, 2)), 1), 0))))))
- answer(quotient, (divide, (minus, (times, 0, (minus, x, 1)), (times, y, (minus, 1, 0))), (power, (minus, x, 1), 2)))
- answer(square, (plus, (times, 1, x), (times, x, 1)))
```

The derivative of x * x is 1 * x + x * 1. Nobody tidies it up to 2 * x, so you still see which rule made which part.

## What the proof establishes

The verdict is **checked**. The checker follows the rules part by part, and each part of a formula has its own line in the proof.

## Try it

```sh
node bin/eyemind.js examples/symbolic-derivative-md.md
node bin/eyemind.js --prove-and-check --to md examples/symbolic-derivative-md.md
```

Add `- formula(cube, (power, x, 3))`. The answer is `(times, (times, 3, (power, x, 2)), 1)`.
