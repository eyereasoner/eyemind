# Counting runs in a sensor log

*A recursive rule carries the length of the current run.*

[run-length-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/run-length-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/run-length-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/run-length-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/run-length-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=run-length-pl)

## The question

How can we record stretches of equal sensor samples and still recover their
original order?

## Intuitive answer

Write down what you see and how often: three times idle, twice busy, once idle. It is how you read out a phone number:
"double four, three times seven". Because the stretches stay in their order, you can write the whole row out again. So
the two stretches of idle must not be added together.

## Historical background

The 1992 TIFF 6.0 specification includes Apple's PackBits scheme, which
can replace a stretch of equal bytes in an image row with a repeat count
and the byte. The example applies that principle to sample states and
represents the runs as Prolog terms. The running count is an accumulator,
a technique taught in Sterling and Shapiro's *The Art of Prolog*.
[TIFF 6.0, section 9](https://www.itu.int/itudoc/itu-t/com16/tiff-fx/docs/tiff6.pdf#page=42) ·
[*The Art of Prolog*, MIT Press](https://mitpress.mit.edu/9780262691055/the-art-of-prolog/)

## What we tell eyemind

The first sample starts a run of length one. `scan_run/4` raises the count
for a matching sample, emits the run and starts another for a different
sample, or emits the last run at the end of the list. `samples/2` rebuilds
the log by repeating each state the recorded number of times.

![Mind sees the first busy sample and closes the run of three idle samples. A new busy run starts at one.](../../assets/cartoons/sensor-run-boundary.svg)

<p aria-hidden="true"><em>Mind sees the first busy sample and closes the run of three idle samples. A new busy run starts at one.</em></p>

## What eyemind concludes

```prolog
round_trip(
    example,
    [run(idle, 3), run(busy, 2), run(idle, 1)],
    [idle, idle, idle, busy, busy, idle]
).
runs([], []).
runs([busy], [run(busy, 1)]).
```

The two `idle` runs remain separate, so the restored samples put `busy` in
the right place. The compiled answer records the runs and restored list.

```js
struct('$pl:answer', 1, [[run('idle', 3), run('busy', 2), run('idle', 1)], ['idle', 'idle', 'idle', 'busy', 'busy', 'idle']])
```

## What the proof establishes

The saved proof is **checked**. It follows the encoder through each sample
and the expander through each run. It also checks the empty input, a
single sample and a separate case with alternating states.

## Try it

```sh
node bin/eyemind.js examples/run-length-pl.pl
node bin/eyemind.js --check-proof examples/proof/run-length-pl.jsonld examples/run-length-pl.pl
```

Try the same state on both sides of a single `busy` sample. The two idle
stretches give separate runs of length two.

```prolog
?- runs([idle, idle, busy, idle, idle], Runs).
```

[Prolog, with sets](https://eyereasoner.github.io/eyemind/BOOK#6-prolog-with-sets)
