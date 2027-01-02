# Manufacturing quality control in Logic Markdown

*One production line is precise enough, and the other one needs an adjustment.*

[manufacturing-quality-control-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/manufacturing-quality-control-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/manufacturing-quality-control-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/manufacturing-quality-control-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/manufacturing-quality-control-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=manufacturing-quality-control-md)

## The question

Two production runs make a part whose dimension must lie between 10.0 and
10.2 mm. Line 7 has a mean of 10.12 mm and a standard deviation of 0.04 mm;
line 8 has 10.1 mm and 0.02 mm. A process counts as capable when its Cpk is
at least 1.33. Which line is?

## Intuitive answer

Line 8. Think of parking a car in a garage. It should stand in the middle, and you should not swerve. Line 8 is right
in the middle and steady. Line 7 is off to one side and swerves twice as much, so sooner or later it scrapes the wall.
The index says how much room there is on the narrowest side.

## Historical background

Walter A. Shewhart pioneered statistical process control at Bell
Laboratories in the early 1920s and developed the control chart in 1924.
A capability index compares a process with its specification limits:
Cpk takes the smaller distance from the mean to a limit, in units of three
standard deviations. A minimum of 1.33 is recommended for existing
two-sided processes, and the Automotive Industry Action Group gives Cpk
guidelines in its Production Part Approval Process. This example applies
that formula and threshold to two runs.
[Statistical process control](https://en.wikipedia.org/wiki/Statistical_process_control) · [Process capability index](https://en.wikipedia.org/wiki/Process_capability_index)

## What we tell eyemind

The rule `room` takes the nearest limit, as that is where things go wrong first. An index of 1 means that three times the spread just fits.

```markdown
<!-- Two production runs are described by the mean and the spread of a size in mm. The index Cpk
     compares the nearest limit with three times the spread. Shows `min` of two values, exact
     decimals, and two opposite conclusions. -->

# Are the parts good enough?

A part must measure between 10.0 and 10.2 mm. No machine is perfect, so leave **room on both sides**.

## Facts

Mean and standard deviation of each run.

- run(line7, 10.12, 0.04)
- run(line8, 10.1, 0.02)

- limits(10, 10.2)
- demand(1.33)

## Rules

The room to the nearest limit.

### room(?run, ?room) if

- run(?run, ?mean, ?spread)
- limits(?low, ?high)
- ?room = min(?mean - ?low, ?high - ?mean)

### cpk(?run, ?index) if

- run(?run, ?mean, ?spread)
- room(?run, ?room)
- ?index = round(1000 * ?room / (3 * ?spread)) / 1000

### capable(?run) if

- cpk(?run, ?index)
- demand(?least)
- ?index >= ?least

### adjust(?run) if

- cpk(?run, ?index)
- demand(?least)
- ?index < ?least

## Questions

- cpk(?run, ?index)
- capable(?run)
- adjust(?run)

## Checks

Without dividing: four times the spread still fits on both sides, and a little less than that is asked.

### capable(?run) only if

- run(?run, ?mean, ?spread)
- limits(?low, ?high)
- ?mean - 3.99 * ?spread >= ?low
- ?mean + 3.99 * ?spread <= ?high

### adjust(?run) only if

- run(?run, ?mean, ?spread)
- count(capable(?run)) = 0

## Expectations

- [x] cpk(line7, 0.667)
- [x] cpk(line8, 1.667)
- [x] capable(line8)
- [x] adjust(line7)
```

## What eyemind concludes

```text
### cpk(?run, ?index)

- cpk(line7, 0.667)
- cpk(line8, 1.667)

### capable(?run)

- capable(line8)

### adjust(?run)

- adjust(line7)
```

Line 7 is too close to the upper limit for its spread. Line 8 is in the middle and has room enough.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculations. The mean and the spread are given; the page does not derive them from measurements.

## Try it

```sh
node bin/eyemind.js examples/manufacturing-quality-control-md.md
node bin/eyemind.js --prove-and-check --to md examples/manufacturing-quality-control-md.md
```

Move line 7 to the middle, with a mean of 10.1, and remove the expectations. It still fails, as its spread is too large.
