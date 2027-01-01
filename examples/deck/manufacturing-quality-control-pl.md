# Manufacturing quality control

*Process capability indexes show that one production line needs adjustment and the other is capable.*

[manufacturing-quality-control-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/manufacturing-quality-control-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/manufacturing-quality-control-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/manufacturing-quality-control-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/manufacturing-quality-control-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=manufacturing-quality-control-pl)

## The question

Two production runs make a part whose dimension must lie between 10.0 and
10.2 mm. Line 7 has a mean of 10.12 mm and a standard deviation of 0.04 mm;
line 8 has 10.1 mm and 0.02 mm. A process counts as capable when its Cpk is
at least 1.33. Which line is?

## Intuitive answer

Line 8. Think of parking a car in a garage. It should stand in the middle, and you should not swerve. Line 8 is right
in the middle and steady. Line 7 is off to one side and swerves twice as much, so sooner or later it scrapes the wall.
The index says how much room there is on the narrowest side.

## Historical background

Walter A. Shewhart pioneered statistical process control at Bell
Laboratories in the early 1920s and developed the control chart in 1924.
A capability index compares a process with its specification limits:
Cpk takes the smaller distance from the mean to a limit, in units of three
standard deviations. A minimum of 1.33 is recommended for existing
two-sided processes, and the Automotive Industry Action Group gives Cpk
guidelines in its Production Part Approval Process. This example applies
that formula and threshold to two runs.
[Statistical process control](https://en.wikipedia.org/wiki/Statistical_process_control) · [Process capability index](https://en.wikipedia.org/wiki/Process_capability_index)

## What we tell eyemind

Cpk is the nearer specification margin divided by three standard
deviations:

```prolog
cpk(Run, Cpk) :-
    nearest_spec_margin_mm(Run, Margin),
    three_sigma_mm(Run, ThreeSigma),
    Cpk is Margin / ThreeSigma.
```

The margin rule takes `min/2` of the upper and lower margins, and
`capable/1` and `needs_adjustment/1` compare the index with the threshold
with `>=` and `<`, so each run gets exactly one status.

## What eyemind concludes

```text
cpk(line7_shift_a, 0.6666666666666673).
cpk(line8_shift_b, 1.6666666666666607).
status(line8_shift_b, capable_process).
status(line7_shift_a, needs_process_adjustment).
```

The indexes are floats, close to 2/3 and 5/3; the goal checks compare them
with those fractions within 10⁻¹².

The proof records each answer as a term, such as

```js
struct('$pl:answer', 2, ['line8_shift_b', 'capable_process'])
```

## What the proof establishes

The saved proof is **checked**: each index replays the float arithmetic of
its firings from the run's summary and limits, and the count of two
statuses rests on the complete listing of `status/2`.

## Try it

```sh
node bin/eyemind.js examples/manufacturing-quality-control-pl.pl
node bin/eyemind.js --proof examples/manufacturing-quality-control-pl.pl
node bin/eyemind.js --check-proof examples/proof/manufacturing-quality-control-pl.jsonld examples/manufacturing-quality-control-pl.pl
```
