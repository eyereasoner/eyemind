# Spacecraft battery diagnosis

*Independent threshold findings combine into a diagnosis, and a redundant sensor confirms the response.*

[spacecraft-battery-diagnosis-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/spacecraft-battery-diagnosis-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/spacecraft-battery-diagnosis-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/spacecraft-battery-diagnosis-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/spacecraft-battery-diagnosis-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=spacecraft-battery-diagnosis-pl)

## The question

A spacecraft battery pack reads 78 degrees Celsius, rising 4.2 degrees a
minute, with a cell imbalance of 0.19 volts, and a current of 32 amperes
through 0.015625 ohms against 12 watts of cooling. A redundant sensor reads
76 degrees. What is the diagnosis, and what should be done?

## Intuitive answer

It is an early sign of thermal runaway, and the pack should be isolated and cooled. It is 18 degrees too hot, it makes
16 watts of heat while only 12 can leave, and it warms up fast. It is a bath that fills faster than it drains. A
second sensor says the same, so it is not just a broken thermometer.

## Historical background

On 2 November 2006 NASA's Mars Global Surveyor turned to an angle that
exposed one of its two batteries to direct sunlight. The battery
overheated, and this ultimately led to the depletion of both batteries. The
review board found that the spacecraft's programmed safety response did not
make sure its orientation was thermally safe, and that procedures were
insufficient to catch the errors. The rules here check temperature limits
too, and recommend a response only when a redundant sensor confirms them.
[Report reveals likely causes of Mars spacecraft loss, NASA JPL, 2007](https://www.jpl.nasa.gov/news/report-reveals-likely-causes-of-mars-spacecraft-loss/)

## What we tell eyemind

Each finding compares one reading with its limit. The diagnosis needs all
four, and the recommendation needs the diagnosis and both temperature
channels:

```prolog
action(Pack, isolate_and_cool) :-
    diagnosis(Pack, thermal_runaway_precursor),
    corroborated_over_temperature(Pack).
```

## What eyemind concludes

```text
% Answer 1
metric(bp1, thermal_margin_c, -18.0).
metric(bp1, resistive_heating_w, 16.0).

% Answer 2
diagnosis(bp1, thermal_runaway_precursor).

% Answer 3
action(bp1, isolate_and_cool).
```

The pack is 18 degrees over its 60 degree limit, and its resistive heating,
32² × 0.015625 = 16 W, exceeds the 12 W of cooling. With rapid heating and
the cell imbalance, that makes a thermal runaway precursor, and because the
redundant sensor also reads over the limit, the pack should be isolated and
cooled. The program records this conclusion and performs no action.

```js
struct('$pl:answer', 3, ['bp1', 'isolate_and_cool'])
```

## What the proof establishes

The saved proof is **checked**: the action rests on the diagnosis and the
corroboration, each replaying its comparisons from the telemetry and the
limits.

## Try it

```sh
node bin/eyemind.js examples/spacecraft-battery-diagnosis-pl.pl
node bin/eyemind.js --proof examples/spacecraft-battery-diagnosis-pl.pl
node bin/eyemind.js --check-proof examples/proof/spacecraft-battery-diagnosis-pl.jsonld examples/spacecraft-battery-diagnosis-pl.pl
```
