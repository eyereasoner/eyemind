# A resistor-capacitor filter in Logic Markdown

*A resistor and a capacitor make a filter that cuts off just below 16 hertz.*

[electrical-rc-filter-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/electrical-rc-filter-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/electrical-rc-filter-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/electrical-rc-filter-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/electrical-rc-filter-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=electrical-rc-filter-md)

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

Two rules are enough: one for the time, and one for the frequency that belongs to it.

```markdown
<!-- A low-pass filter from a resistor of 10 kilohm and a capacitor of 1 microfarad, both ideal. Shows
     the constant pi and a rounded report. -->

# Which sounds get through the filter?

A low-pass filter lets slow changes through and stops fast ones. Where is the border?

## Facts

- resistor(filter1, 10000)
- capacitor(filter1, 0.000001)

## Rules

Ohms times farads gives seconds: how long the capacitor takes to fill for the most part.

### time(?filter, ?seconds) if

- resistor(?filter, ?ohms)
- capacitor(?filter, ?farads)
- ?seconds = ?ohms * ?farads

### border(?filter, ?hertz) if

- time(?filter, ?seconds)
- ?hertz = round(100000000 / (2 * pi * ?seconds)) / 100000000

## Questions

- time(?filter, ?seconds)
- border(?filter, ?hertz)

## Checks

At the border, resistor and capacitor resist equally.

### border(?filter, ?hertz) only if

- resistor(?filter, ?ohms)
- capacitor(?filter, ?farads)
- abs(1 / (2 * pi * ?hertz * ?farads) - ?ohms) < 0.001

## Expectations

- [x] time(filter1, 0.01)
- [x] border(filter1, 15.91549431)
```

## What eyemind concludes

```text
### time(?filter, ?seconds)

- time(filter1, 0.01)

### border(?filter, ?hertz)

- border(filter1, 15.91549431)
```

The time is a hundredth of a second and the border 15.9 hertz. Most sounds that we hear are faster, and get weaker.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculation. The check uses what the border means: there the capacitor resists as much as the resistor.

## Try it

```sh
node bin/eyemind.js examples/electrical-rc-filter-md.md
node bin/eyemind.js --prove-and-check --to md examples/electrical-rc-filter-md.md
```

Change the capacitor to `capacitor(filter1, 0.00000001)` and remove the expectations. The border is now about 1592 hertz.
