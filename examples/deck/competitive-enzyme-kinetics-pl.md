# Competitive enzyme inhibition

*Michaelis-Menten rates with and without a competitive inhibitor, computed with floats.*

[competitive-enzyme-kinetics-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/competitive-enzyme-kinetics-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/competitive-enzyme-kinetics-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/competitive-enzyme-kinetics-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/competitive-enzyme-kinetics-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=competitive-enzyme-kinetics-pl)

## The question

An enzyme assay has Vmax 120 micromolar per second, a substrate
concentration of 50 micromolar and Km 30 micromolar. An inhibitor at 10
micromolar, with Ki 5 micromolar, competes for the active site. By how much
does it lower the rate, and is that decrease above the significance threshold
of 0.25?

## Intuitive answer

The rate falls from 75 to about 43, so by 3/7, and that is more than 0.25. Think of a car park with cars that want to
get in and others that only block the entrance. The blockers do no harm to the car park itself. But you now need many
more cars to keep it busy. Here the inhibitor makes it look as if the enzyme needs three times as much substrate.

## Historical background

Leonor Michaelis and Maud Menten measured how the rate of invertase depends
on the sucrose concentration and published the rate law in "Die Kinetik der
Invertinwirkung", *Biochemische Zeitschrift* 49 (1913). A competitive
inhibitor shows in that law as a larger apparent Km, which is how the example
models it.
[Michaelis-Menten kinetics](https://en.wikipedia.org/wiki/Michaelis%E2%80%93Menten_kinetics)

## What we tell eyemind

The rate follows Michaelis-Menten kinetics, Vmax S / (Km + S). A competitive
inhibitor leaves Vmax alone and multiplies Km by 1 + I / Ki, so each quantity
is a rule over the assay facts and the ones before it:

```prolog
effective_km(Assay, EffectiveKm) :-
    assay(Assay, km_uM, Km),
    competitive_multiplier(Assay, Multiplier),
    EffectiveKm is Km * Multiplier.
```

## What eyemind concludes

```text
% Answer 1
effective_km(assay1, 90.0).

% Answer 2
uninhibited_rate(assay1, 75.0).

% Answer 3
inhibited_rate(assay1, 42.857142857142854).

% Answer 4
status(assay1, significant_inhibition).
```

The inhibitor triples Km, from 30 to 90, and the rate falls from 75 to
300/7, about 42.857. The fractional decrease is 3/7, above 0.25, so the
inhibition is significant. The goal checks compare the floats with 300/7 and
3/7 within a tolerance.

```js
struct('$pl:answer', 3, ['assay1', 42.857142857142854])
```

## What the proof establishes

The saved proof is **checked**: each derived quantity replays the arithmetic
of the firing that computed it, from the assay facts, and the significance
rests on the comparison of the fraction with the threshold.

## Try it

```sh
node bin/eyemind.js examples/competitive-enzyme-kinetics-pl.pl
node bin/eyemind.js --proof examples/competitive-enzyme-kinetics-pl.pl
node bin/eyemind.js --check-proof examples/proof/competitive-enzyme-kinetics-pl.jsonld examples/competitive-enzyme-kinetics-pl.pl
```
