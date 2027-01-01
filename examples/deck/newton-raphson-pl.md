# Newton-Raphson roots

*Tabled recursion over floats approximates √2, e and π by Newton-Raphson iteration.*

[newton-raphson-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/newton-raphson-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/newton-raphson-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/newton-raphson-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/newton-raphson-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=newton-raphson-pl)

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

`findRoot/2` stops when abs(f(x)) is below the tolerance and otherwise
demands the root from the next trial value:

```prolog
findRoot([N, X, Tolerance], Root) :-
    f(N, X, FX),
    abs(FX) >= Tolerance,
    fd(N, X, FDX),
    NewX is X - FX / FDX,
    findRoot([N, NewX, Tolerance], Root).
```

`rounded_root/2` rounds the root to fourteen decimal places for display; the
goal checks compare the unrounded roots with `sqrt(2)`, `e` and `pi`.

## What eyemind concludes

```text
% Answer 1
rounded_root([1, 1.0, 1e-15], 1.4142135623731).

% Answer 2
rounded_root([2, 2.0, 1e-15], 2.71828182845905).

% Answer 3
rounded_root([3, 3.0, 1e-15], 3.14159265358979).
```

Goal checks 4 to 7 confirm each root within 1e-14 and the residual of √2
below 1e-15.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, [1.4142135623731])
```

## What the proof establishes

The saved proof is **checked**: each step replays its firing from the trial
value before it, so the check follows the iteration to the value that passed
the stopping test. eyemind computes `log`, `sin` and `cos` itself, so
the proof checks on every computer. Another implementation may differ in the
last place.

## Try it

```sh
node bin/eyemind.js examples/newton-raphson-pl.pl
node bin/eyemind.js --proof examples/newton-raphson-pl.pl
node bin/eyemind.js --check-proof examples/proof/newton-raphson-pl.jsonld examples/newton-raphson-pl.pl
```
