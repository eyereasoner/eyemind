# Buck converter design in Logic Markdown

*A converter from 24 to 5 volts stays within its limits for current and voltage ripple.*

[buck-converter-design-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/buck-converter-design-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/buck-converter-design-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/buck-converter-design-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/buck-converter-design-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=buck-converter-design-md)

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

Each formula has a rule of its own and uses the one before. Only `report` rounds. The limits look at the values before rounding.

```markdown
<!-- A buck converter steps 24 V down to 5 V for a load of 2 A by switching 500000 times a second.
     Shows a chain of formulas, rounding for the report, and limits on the exact values. The
     model is ideal and says nothing about the stability of a control system. -->

# Does the converter give a steady voltage?

A switch turns on and off. A coil and a capacitor smooth the result, but a little **ripple** remains.

## Facts

Volts in, volts out, amperes, hertz, henries and farads.

- in(demo, 24)
- out(demo, 5)
- load(demo, 2)
- frequency(demo, 500000)
- coil(demo, 0.000022)
- capacitor(demo, 0.000047)

- limits(demo, 0.3, 0.05)

## Rules

The part of the time that the switch is on.

### duty(?name, ?duty) if

- in(?name, ?in)
- out(?name, ?out)
- ?in > ?out
- ?duty = ?out / ?in

### current(?name, ?amperes) if

- duty(?name, ?duty)
- in(?name, ?in)
- out(?name, ?out)
- coil(?name, ?henries)
- frequency(?name, ?hertz)
- ?amperes = (?in - ?out) * ?duty / (?henries * ?hertz)

### voltage(?name, ?volts) if

- current(?name, ?amperes)
- frequency(?name, ?hertz)
- capacitor(?name, ?farads)
- ?volts = ?amperes / (8 * ?hertz * ?farads)

### steady(?name) if

- current(?name, ?amperes)
- load(?name, ?load)
- voltage(?name, ?volts)
- limits(?name, ?part, ?most)
- ?amperes / ?load <= ?part
- ?volts <= ?most

Round to eight places, only for the report.

### report(?name, ?duty, ?amperes, ?volts) if

- duty(?name, ?d)
- current(?name, ?a)
- voltage(?name, ?v)
- ?duty = round(?d * 100000000) / 100000000
- ?amperes = round(?a * 100000000) / 100000000
- ?volts = round(?v * 100000000) / 100000000

## Questions

- report(?name, ?duty, ?amperes, ?volts)
- steady(?name)

## Checks

While the switch is on the current rises, and while it is off it falls by as much.

### current(?name, ?amperes) only if

- in(?name, ?in)
- out(?name, ?out)
- coil(?name, ?henries)
- frequency(?name, ?hertz)
- abs(?amperes - ?out * (1 - ?out / ?in) / (?henries * ?hertz)) < 0.000001

## Expectations

- [x] report(demo, 0.20833333, 0.35984848, 0.00191409)
- [x] steady(demo)
```

## What eyemind concludes

```text
### report(?name, ?duty, ?amperes, ?volts)

- report(demo, 0.20833333, 0.35984848, 0.00191409)

### steady(?name)

- steady(demo)
```

The switch is on for about a fifth of the time. The current varies by 0.36 ampere, and the voltage by 2 millivolts.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculations. The check follows the current while the switch is off and finds the same ripple.

## Try it

```sh
node bin/eyemind.js examples/buck-converter-design-md.md
node bin/eyemind.js --prove-and-check --to md examples/buck-converter-design-md.md
```

Change the coil to `coil(demo, 0.000010)` and remove the expectations. The current now varies by more than 30 percent of the load, and the converter is no longer steady.
