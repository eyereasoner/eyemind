<!-- Sensor values and two commands. Shows formulas with a root and a logarithm, and a rule for the case in which a formula would divide
     by zero. All values are illustrative. -->

# How hard should the machine push?

The first part acts **before** something goes wrong. The second one acts **after** it, on what it sees.

## Facts

Some sensors give two values.

- measured(input, 6, 11)
- measured(wind, 45, 39)

- switched(on)
- disturbance(35766)
- output(24)
- seen(22)
- target(29)

## Rules

Two values become one: the root of the difference when the second is larger, and otherwise the first value.

### level(?sensor, ?level) if

- measured(?sensor, ?first, ?second)
- ?first < ?second
- ?level = sqrt(?second - ?first)

### level(?sensor, ?first) if

- measured(?sensor, ?first, ?second)
- ?first >= ?second

Looking ahead: push in proportion to the input, and take off a correction for the disturbance.

### ahead(?push, ?correction) if

- level(input, ?level)
- switched(on)
- disturbance(?d)
- ?d > 0
- ?push = 19.6 * ?level
- ?correction = ln(?d) / ln(10)

### command("first part", ?command) if

- ahead(?push, ?correction)
- ?command = round(1000000 * (?push - ?correction)) / 1000000

Looking back: how far are we from the target, and how does what we see differ from the output?

### error(?error, ?difference) if

- target(?target)
- output(?output)
- seen(?seen)
- ?error = ?target - ?output
- ?difference = ?seen - ?output

### extra(?extra) if

- error(?error, ?difference)
- ?error != 0
- ?extra = 7.3 / ?error * ?difference

On target there is nothing to divide by, and nothing extra to do.

### extra(0) if

- error(0, ?difference)

### command("second part", ?command) if

- error(?error, ?difference)
- extra(?extra)
- ?command = 5.8 * ?error + ?extra

## Questions

- command(?part, ?command)

## Checks

Turn the formulas around, and the sensor values come back.

### command("first part", ?command) only if

- ahead(?push, ?correction)
- disturbance(?d)
- abs(10 ^ ?correction - ?d) < 0.001
- abs((?push / 19.6) ^ 2 - 5) < 0.000001
- abs(?command + ?correction - ?push) < 0.00001

### command("second part", ?command) only if

- error(?error, ?difference)
- (?command * ?error - 5.8 * ?error ^ 2 - 7.3 * ?difference) * ?error = 0

## Expectations

- [x] command("first part", 39.273462)
- [x] command("second part", 26.08)
- [x] level(wind, 45)
