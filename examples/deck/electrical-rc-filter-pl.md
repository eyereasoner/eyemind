# A resistor-capacitor filter

*Floating-point arithmetic with pi gives a low-pass filter's time constant and cutoff frequency.*

[electrical-rc-filter-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/electrical-rc-filter-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/electrical-rc-filter-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/electrical-rc-filter-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/electrical-rc-filter-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=electrical-rc-filter-pl)

## The question

A low-pass filter is made from a 10 kΩ resistor and a 1 µF capacitor. Its
time constant τ is R·C seconds, and its cutoff frequency is 1/(2πRC) hertz.
Assuming ideal components and no load, what are τ and the cutoff?

## Intuitive answer

The time constant is 0.01 seconds and the cutoff about 15.9 hertz. Think of a bucket that is filled through a narrow
hose. A large bucket or a narrow hose makes it slow. Slow ups and downs come through, and quick ones are smoothed out
before the bucket notices. The cutoff is roughly where slow turns into quick.

## Historical background

RC and RL single-pole filters, built from a resistor with a capacitor or an
inductor, are the oldest passive analog linear filters; George Campbell
invented the constant k ladder filter in 1910. In an RC circuit the time
constant is τ = RC, after which a charging capacitor reaches about 63.2% of
its final voltage, and the cutoff frequency 1/(2πRC) is where the filter
passes half the signal's power. The example computes both for one filter.
[Electronic filter](https://en.wikipedia.org/wiki/Electronic_filter) · [RC circuit](https://en.wikipedia.org/wiki/RC_circuit)

## What we tell eyemind

The components are floats, and `response/3` computes both values with `is`,
using `pi`:

```prolog
response(Filter, Tau, Cutoff) :-
    components(Filter, R, C), R > 0, C > 0,
    Tau is R*C,
    Cutoff is 1/(2*pi*Tau).
```

`cutoff_hz/2` rounds the cutoff to eight decimal places with
`round(Raw*100000000)/100000000`, and the goal checks compare floats with a
tolerance rather than for equality.

## What eyemind concludes

```text
% Answer 1
cutoff_hz(filter1, 15.91549431).

% Goal check 4
check_result(4, true).
```

The second query gives τ = 0.01 seconds. The goal checks confirm that
2πτ·f is 1 within 10⁻¹², and that the cutoff lies between 15.91 and 15.92
hertz.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 2, ['filter1', 0.01])
```

## What the proof establishes

The saved proof is **checked**: each answer rests on the component facts and
the arithmetic of its rule, which the checker evaluates again.

## Try it

```sh
node bin/eyemind.js examples/electrical-rc-filter-pl.pl
node bin/eyemind.js --proof examples/electrical-rc-filter-pl.pl
node bin/eyemind.js --check-proof examples/proof/electrical-rc-filter-pl.jsonld examples/electrical-rc-filter-pl.pl
```
