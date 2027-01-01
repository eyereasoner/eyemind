# Orbital transfer design

*Float arithmetic estimates the speed changes and travel time of a Hohmann transfer from Earth to Mars.*

[orbital-transfer-design-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/orbital-transfer-design-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/orbital-transfer-design-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/orbital-transfer-design-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/orbital-transfer-design-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=orbital-transfer-design-pl)

## The question

A spacecraft leaves Earth's orbit around the Sun for Mars's, on an ellipse
that touches both orbits. How much must its speed change in total, and how
long does the trip take? Only the Sun's gravity counts, the orbits are
circular and in one plane, and the speed changes are instantaneous.

## Intuitive answer

About 5.6 km/s in total, and some 259 days. You do not fly straight to Mars, for it moves and so do you. You speed up
a little, and your circle around the Sun becomes an oval that just touches the orbit of Mars. There you speed up once
more to stay there. In between you drift without fuel, and that takes time.

## Historical background

Walter Hohmann described this transfer in his 1925 book *Die
Erreichbarkeit der Himmelskörper* (The Attainability of Heavenly Bodies).
Between two coplanar circular orbits, it follows an ellipse tangent to
both, entered and left with one impulse each, and it often needs the least
speed change; a bi-elliptic transfer can need less when one orbit is much
larger than the other. The transfer takes half the ellipse's period. The
rule here computes that ellipse's two impulses and half its period.
[Hohmann transfer orbit](https://en.wikipedia.org/wiki/Hohmann_transfer_orbit)

## What we tell eyemind

`hohmann/4` uses the vis-viva equation for the speed on the ellipse, whose
semi-major axis is the mean of the two radii:

```prolog
  Axis is (R1+R2)/2,
  DepartureDV is abs(sqrt(Mu*(2/R1-1/Axis))-sqrt(Mu/R1)),
  ArrivalDV is abs(sqrt(Mu/R2)-sqrt(Mu*(2/R2-1/Axis))),
  Days is pi*sqrt(Axis**3/Mu)/86400.
```

`transfer_report/3` adds the two speed changes and rounds the total and the
days to six decimal places.

## What eyemind concludes

```text
% Answer 1
transfer_report(earth_mars, 5.593588, 258.865827).
```

The transfer needs about 5.59 km/s in total and takes about 259 days. The
goal checks bound the departure change between 2.9 and 3.0 km/s, the arrival
change between 2.6 and 2.7 km/s, and the time between 258 and 260 days.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['earth_mars', 5.593588, 258.865827])
```

## What the proof establishes

The saved proof is **checked**: the answer replays the firing of each rule,
recomputing the floats from the transfer's facts. eyemind computes the
power itself, and square roots are the same on every computer, so the proof
checks on any of them.

## Try it

```sh
node bin/eyemind.js examples/orbital-transfer-design-pl.pl
node bin/eyemind.js --proof examples/orbital-transfer-design-pl.pl
node bin/eyemind.js --check-proof examples/proof/orbital-transfer-design-pl.jsonld examples/orbital-transfer-design-pl.pl
```
