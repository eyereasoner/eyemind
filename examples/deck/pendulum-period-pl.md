# Pendulum period

*The small-angle period 2 pi sqrt(L / g) meets a two-second target.*

[pendulum-period-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-period-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-period-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-period-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-period-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-period-pl)

## The question

A pendulum one meter long swings in a gravity of pi squared meters per
second squared. For small swings, is its period within 0.01 seconds of two
seconds?

## Intuitive answer

Yes, it is exactly two seconds, as far as the floats can tell. A longer pendulum is slower, and stronger gravity makes
it faster. Here gravity was chosen so that π falls away: 2π divided by π is 2. On Earth it is just a little different,
and so a pendulum of one metre ticks almost in seconds.

## Historical background

Christiaan Huygens, in *Horologium Oscillatorium* (1673), gave the relation
between a pendulum's length and its period for small swings and used it in
his pendulum clocks. With g equal to pi squared, a one-meter pendulum beats
seconds, the length once proposed as a standard of length.
[Horologium Oscillatorium](https://en.wikipedia.org/wiki/Horologium_Oscillatorium)

## What we tell eyemind

The period is 2 pi sqrt(L / g); the square root is the real power `** 0.5`,
and the error is the absolute difference from the target:

```prolog
period(Experiment, Period) :-
    experiment(Experiment, length_m, Length),
    experiment(Experiment, gravity_m_s2, Gravity),
    Ratio is Length / Gravity,
    Root is Ratio ** 0.5,
    constant(pi, Pi),
    TwoPi is 2.0 * Pi,
    Period is TwoPi * Root.
```

## What eyemind concludes

```text
% Answer 1
period_s(pendulum1, 2.0).

% Answer 2
periodError_s(pendulum1, 0.0).

% Answer 3
status(pendulum1, within_period_tolerance).
```

With g equal to pi squared, the period is 2 pi / pi, which comes out as 2.0
in floats, so the error is 0.0 and the pendulum is within tolerance.

```js
struct('$pl:answer', 1, ['pendulum1', 2.0])
```

## What the proof establishes

The saved proof is **checked**: the period replays its arithmetic from the
experiment facts. eyemind computes the square root with its own `pow`, so the proof
checks on every computer. Another implementation may differ in the last place.

## Try it

```sh
node bin/eyemind.js examples/pendulum-period-pl.pl
node bin/eyemind.js --proof examples/pendulum-period-pl.pl
node bin/eyemind.js --check-proof examples/proof/pendulum-period-pl.jsonld examples/pendulum-period-pl.pl
```
