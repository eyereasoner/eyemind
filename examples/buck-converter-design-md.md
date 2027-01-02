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
