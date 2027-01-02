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
