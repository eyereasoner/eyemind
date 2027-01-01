# Buck converter design

*Float arithmetic computes the ripple of an ideal buck converter and compares it with its limits.*

[buck-converter-design-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/buck-converter-design-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/buck-converter-design-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/buck-converter-design-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/buck-converter-design-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=buck-converter-design-pl)

## The question

A buck converter steps 24 V down to 5 V for a 2 A load, switching at 500 kHz
with a 22 µH inductor and a 47 µF capacitor. What are its duty cycle, its
peak-to-peak inductor current ripple and its output voltage ripple, and do
they stay within 30% of the load current and 50 mV?

The model is ideal: the inductor current never reaches zero and the
capacitor has no internal resistance. Passing the limits says nothing about
the stability of the control loop.

## Intuitive answer

It is on for 5/24 of the time, the ripples are about 0.36 A and 1.9 mV, and both stay within the limits. Think of a
tap that you quickly open and close. If it is open a fifth of the time, you get a fifth of the water. The coil and the
capacitor are the bucket that makes an even stream out of the splashes. A little ripple is left.

## Historical background

Switched-mode power supplies regulate by switching energy through
inductors and capacitors instead of dissipating it as heat, as linear
regulators do. Joseph E. Murphy and Francis J. Starzec of General Motors
filed a transistor converter patent in 1959, and the Apollo Guidance
Computer of the 1960s used early switched-mode supplies. The buck converter
is named after its inductor, which bucks the supply voltage; when ideal and
in continuous mode, its duty cycle is the output-to-input voltage ratio.
[Switched-mode power supply, Wikipedia](https://en.wikipedia.org/wiki/Switched-mode_power_supply) · [Buck converter, Wikipedia](https://en.wikipedia.org/wiki/Buck_converter)

## What we tell eyemind

`ripple/5` applies the textbook formulas for continuous conduction, with a
guard that the current ripple stays below twice the load current:

```prolog
  Duty is Vout/Vin,
  CurrentPP is (Vin-Vout)*Duty/(L*Frequency),
  CurrentPP < 2*Load,
  Ratio is CurrentPP/Load,
  VoltagePP is CurrentPP/(8*Frequency*C).
```

`within_ripple_limits/1` compares the raw values with the limits, and
`ripple_report/4` rounds them to eight decimal places for the report.

## What eyemind concludes

```text
% Answer 1
ripple_report(demo, 0.20833333, 0.35984848, 0.00191409).

% Answer 2
within_ripple_limits(demo).
```

The duty cycle is 5/24, the current ripple about 0.36 A, 18% of the load,
and the voltage ripple about 1.9 mV, so the design is within both limits.
Two goal checks confirm the limits and bound the raw values.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 2, ['demo'])
```

## What the proof establishes

The saved proof is **checked**: each answer replays the firing of its rule,
recomputing the float arithmetic and the comparisons from the converter's
facts.

## Try it

```sh
node bin/eyemind.js examples/buck-converter-design-pl.pl
node bin/eyemind.js --proof examples/buck-converter-design-pl.pl
node bin/eyemind.js --check-proof examples/proof/buck-converter-design-pl.jsonld examples/buck-converter-design-pl.pl
```
