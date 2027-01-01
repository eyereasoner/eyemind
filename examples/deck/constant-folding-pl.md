# Folding constants in a sensor formula

*Rewrite a formula before the reading arrives, then evaluate both versions.*

[constant-folding-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/constant-folding-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/constant-folding-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/constant-folding-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/constant-folding-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=constant-folding-pl)

## The question

Which parts of `2 * 3 + reading * 4` can be computed before the sensor
provides a reading? Do the original and the folded formula agree when we
give them the same reading?

## Intuitive answer

Only 2 × 3, and yes, they agree. Before the guests arrive you can already peel the potatoes, but you cannot pour the
drinks for people who have not said what they want. So 2 × 3 becomes 6, and the part with the reading stays as it is.
With a reading of 5 both give 26.

## Historical background

Yoshihiko Futamura's 1971 work on partial evaluation describes using known
inputs to do some of a computation in advance. The second edition of
Leon Sterling and Ehud Shapiro's *The Art of Prolog* (1994) teaches program
transformation alongside interpreters. Here the transformation acts on a
single expression, computing the literal subtrees in advance.
[Futamura's paper and publication history](https://fi.ftmr.info/) ·
[*The Art of Prolog*, second edition](https://mitpress.mit.edu/9780262691635/the-art-of-prolog/)

## What we tell eyemind

The formula consists of literals, a `reading` term, and binary addition or
multiplication. `evaluate/3` computes a value with a supplied reading.
`fold/2` simplifies the children before it looks at their parent. A parent
with two literal children becomes a literal, using the same arithmetic as
the evaluator.

![Checker compares the original and folded formulas. Both give twenty-six for a reading of five and forty-two for a reading of nine.](../../assets/cartoons/folded-formula-values.svg)

<p aria-hidden="true"><em>Checker compares the original and folded formulas. Both give twenty-six for a reading of five and forty-two for a reading of nine.</em></p>

## What eyemind concludes

```prolog
comparison(mixed, 5, expr(add, lit(6), expr(mul, reading, lit(4))), 26, 26).
comparison(mixed, 9, expr(add, lit(6), expr(mul, reading, lit(4))), 42, 42).
comparison(constant, 0, lit(20), 20, 20).
```

The mixed formula keeps `reading * 4`. The wholly constant one, `(2 + 3) * 4`,
reduces to `lit(20)`. The compiled program records the bindings of the first
query as this term.

```js
struct('$pl:answer', 1, [expr('add', lit(6), expr('mul', 'reading', lit(4))), 26, 26])
```

## What the proof establishes

The saved proof is **checked**. It covers the rewritten terms and both
evaluations for the supplied readings. A separate goal checks that folding
the simplified mixed formula again returns the same term.

## Try it

```sh
node bin/eyemind.js examples/constant-folding-pl.pl
node bin/eyemind.js --check-proof examples/proof/constant-folding-pl.jsonld examples/constant-folding-pl.pl
```

Give `fold/2` a tree with two levels of operations. The inner sum folds
first, so the outer product can become `lit(20)`.

```prolog
?- fold(expr(mul, expr(add, lit(2), lit(3)), lit(4)), Reduced).
```

[Prolog, with sets](https://eyereasoner.github.io/eyemind/BOOK#6-prolog-with-sets)
