# Control system in Logic Markdown

*Two machine parts, two commands: one looks ahead and one looks back.*

[control-system-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/control-system-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/control-system-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/control-system-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/control-system-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=control-system-md)

## The question

A controller reads sensors and decides how hard to drive its **actuators**:
the parts of a machine that act, such as a valve, a motor or a heater.

This example computes commands for two actuators:

- **Actuator 1** pushes in proportion to a measurement, minus a correction
  for a disturbance it can measure in advance (**feedforward**: compensate
  before the disturbance shows up in the output).
- **Actuator 2** reacts to the gap between a target and the actual output
  (**feedback**: correct based on the error you see).

The formulas and constants are illustrative, not taken from a real machine.

**What should each command be, and can every intermediate number be checked?**

## Intuitive answer

About 39.27 for the first actuator and 26.08 for the second. The first one acts in advance, as you put on a coat when
you see that it is cold. The second one acts afterwards, as you turn up the heating when the room is not yet warm.
Each has its own formula, and eyemind fills in the sensor values step by step.

## Historical background

James Clerk Maxwell's 1868 paper On Governors analyzed how a mechanism senses
and corrects changes in speed. It is an early mathematical treatment of
feedback. This example pairs a feedback command with a feedforward command
that uses a measured disturbance.
[Maxwell, On Governors](https://www.damtp.cam.ac.uk/user/gold/pdfs/teaching/old_literature/Maxwell1868.pdf)

## What we tell eyemind

Each command has its own rules. The case without an error has a rule of its own, so nothing is ever divided by zero.

```markdown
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
```

## What eyemind concludes

```text
### command(?part, ?command)

- command(first part, 39.273462)
- command(second part, 26.08)
```

The first command is about 39.27 and the second one is 26.08.

## What the proof establishes

The verdict is **checked**. The checks turn both formulas around and find the sensor values again.

## Try it

```sh
node bin/eyemind.js examples/control-system-md.md
node bin/eyemind.js --prove-and-check --to md examples/control-system-md.md
```

Change `output(24)` to `output(29)`, which is on target, and remove the expectations. The second command becomes 0.
