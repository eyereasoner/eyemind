# Activity after radioactive decay

*Float arithmetic with a power gives the activity left after two half-lives.*

[radioactive-decay-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/radioactive-decay-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/radioactive-decay-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/radioactive-decay-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/radioactive-decay-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=radioactive-decay-pl)

## The question

A sample's activity halves every 8 hours. It starts at 80 becquerels. After
16 hours, how many half-lives have passed, how much activity remains, and by
how much has it fallen?

## Intuitive answer

Two half-lives have passed, 20 becquerels remain, and it has fallen by 60. Halve it: from 80 to 40 in the first 8
hours, and from 40 to 20 in the next. It is not the same *amount* that goes each time, but the same *part*. So it goes
ever more slowly and never quite reaches zero.

## Historical background

The term half-life goes back to Ernest Rutherford's discovery of the
principle in 1907, when it was called the half-life period; the shorter
name came into use in the early 1950s. Rutherford applied the principle to
estimate the ages of rocks from the decay of radium to lead-206. The
example uses the same law: after each half-life, half the activity remains.
[Half-life, Wikipedia](https://en.wikipedia.org/wiki/Half-life)

## What we tell eyemind

The remaining activity is the initial activity times 0.5 to the number of
half-lives elapsed:

```prolog
decay(Sample, HalfLives, Remaining, Decayed) :-
  sample(Sample, Initial, HalfLife, Elapsed),
  Initial >= 0, HalfLife > 0, Elapsed >= 0,
  HalfLives is Elapsed/HalfLife,
  Remaining is Initial*0.5**HalfLives,
  Decayed is Initial-Remaining.
```

The model assumes no replenishment, and `Decayed` is the decrease in
activity, not a count of decayed atoms.

## What eyemind concludes

```text
% Answer 1
decay(demo, 2.0, 20.0, 60.0).
```

Two half-lives leave 20.0 becquerels, and a goal check confirms that the
remaining and decayed activity add up to the initial 80.0.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['demo', 2.0, 20.0, 60.0])
```

## What the proof establishes

The saved proof is **checked**: the answer is recomputed from the sample
with the same float operations.

## Try it

```sh
node bin/eyemind.js examples/radioactive-decay-pl.pl
node bin/eyemind.js --proof examples/radioactive-decay-pl.pl
node bin/eyemind.js --check-proof examples/proof/radioactive-decay-pl.jsonld examples/radioactive-decay-pl.pl
```
