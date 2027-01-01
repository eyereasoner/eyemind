# Eight-point FFT

*A radix-2 fast Fourier transform, written as tabled rules over complex terms, turns eight samples into eight frequency components.*

[fft8-numeric-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/fft8-numeric-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fft8-numeric-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fft8-numeric-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fft8-numeric-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=fft8-numeric-pl)

## The question

What are the eight complex frequency components of the ramp 0, 1, …, 7 and
of the alternating wave 1, −1, 1, −1, …, under the forward transform with
the factors exp(−2πikn/8) and no division by eight?

## Intuitive answer

The alternating wave gives one single peak of 8, in the middle, and the ramp gives 28 and seven smaller values. A
transform asks of each rhythm how much of it is in the signal, as your ear picks out the notes of a chord. Up, down,
up, down is one pure rhythm, so there is one peak. The trick for speed is to cut the eight samples into two times
four, and those again in two.

## Historical background

James Cooley and John Tukey published the radix-2 algorithm in "An Algorithm
for the Machine Calculation of Complex Fourier Series", *Mathematics of
Computation* 19 (1965). Michael Heideman, Don Johnson and Sidney Burrus showed
in "Gauss and the History of the Fast Fourier Transform", *IEEE ASSP
Magazine* (1984), that Carl Friedrich Gauss had used the same splitting
around 1805. Here the splitting is spelled out for eight points: `fft8` calls
`fft4` on the even and odd positions, which calls `fft2`.
[Cooley–Tukey FFT algorithm](https://en.wikipedia.org/wiki/Cooley%E2%80%93Tukey_FFT_algorithm)

## What we tell eyemind

Complex numbers are `c(Real, Imaginary)` terms with tabled addition,
subtraction and multiplication. Each size transforms its even and odd
positions at half the size, rotates the odd half, and adds and subtracts:

```prolog
fft4([A, B, C, D], [Y0, Y1, Y2, Y3]) :-
    fft2([A, C], [E0, E1]), fft2([B, D], [O0, O1]),
    w8(2, W), c_mul(W, O1, T),
    c_add(E0, O0, Y0), c_add(E1, T, Y1),
    c_sub(E0, O0, Y2), c_sub(E1, T, Y3).
```

The rotation factors are fixed float approximations, and `rounded/2`
rounds only the report, to eight decimal places.

## What eyemind concludes

```text
    ramp,
        c(28.0, 0.0),
        c(-4.0, 9.65685425),
        c(-4.0, 4.0),
        c(-4.0, 1.65685425),
        c(-4.0, 0.0),
        c(-4.0, -1.65685425),
        c(-4.0, -4.0),
        c(-4.0, -9.65685425)
```

The alternating wave has all its energy, 8, in the middle bin, and a goal
check confirms that a unit impulse has a flat spectrum.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, [[c(28.0, 0.0), c(-4.0, 9.65685425), …]])
```

## What the proof establishes

The saved proof is **checked**: each spectrum is replayed through the
recorded calls of `fft8`, `fft4`, `fft2` and the complex arithmetic,
with every float operation recomputed.

## Try it

```sh
node bin/eyemind.js examples/fft8-numeric-pl.pl
node bin/eyemind.js --proof examples/fft8-numeric-pl.pl
node bin/eyemind.js --check-proof examples/proof/fft8-numeric-pl.jsonld examples/fft8-numeric-pl.pl
```
