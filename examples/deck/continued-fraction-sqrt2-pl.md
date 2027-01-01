# Convergents of the square root of two

*Tabled recursion computes the convergents of √2 as exact fractions and checks Pell's equation at each one.*

[continued-fraction-sqrt2-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/continued-fraction-sqrt2-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/continued-fraction-sqrt2-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/continued-fraction-sqrt2-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/continued-fraction-sqrt2-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=continued-fraction-sqrt2-pl)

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

`conv(N, P, Q)` is tabled: each call demands the two convergents before it,
which every later call reuses:

```prolog
conv(N, P, Q) :-
    N > 1,
    N1 is N - 1,
    N2 is N - 2,
    conv(N1, P1, Q1),
    conv(N2, P2, Q2),
    TwiceP1 is 2 * P1,
    P is TwiceP1 + P2,
    TwiceQ1 is 2 * Q1,
    Q is TwiceQ1 + Q2.
```

`pell_error/2` computes P² − 2Q², and `aggregate_all` sums the numerators
and counts the indexes whose error is ±1.

## What eyemind concludes

```text
% Answer 1
convergent_answer(convergent_10, fraction(8119, 5741)).
convergent_answer(convergent_15, fraction(665857, 470832)).
convergent_answer(pell_error_15, 1).
convergent_answer(numerator_sum_0_to_10, 13859).

% Goal check 7
check_result(7, true).
```

Goal check 7 counts 16 indexes, 0 to 15, whose error is −1 or 1.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['pell_error_15', 1])
```

## What the proof establishes

The saved proof is **checked**: each convergent replays the firing that
derived it from the two before it, and the sum and count rest on the complete
listings of the convergents and errors in the range.

## Try it

```sh
node bin/eyemind.js examples/continued-fraction-sqrt2-pl.pl
node bin/eyemind.js --proof examples/continued-fraction-sqrt2-pl.pl
node bin/eyemind.js --check-proof examples/proof/continued-fraction-sqrt2-pl.jsonld examples/continued-fraction-sqrt2-pl.pl
```
