# Wind turbine maintenance in Logic Markdown

*Three of four wind turbines need maintenance, each for its own reasons.*

[wind-turbine-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/wind-turbine-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/wind-turbine-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/wind-turbine-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/wind-turbine-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=wind-turbine-md)

## The question

Four wind turbines report their age, the months since their last
maintenance, any issues, and their efficiency. A turbine needs maintenance
after a year without it, when it is older than ten years and has gone six
months without it, when it reports an issue, or when its efficiency is
below 80%. Which turbines need maintenance, and why?

## Intuitive answer

Three of them: t456 for all four reasons, t789 because of an issue, and t101 because it produces too little. Turbine
t123 can keep turning. It is like a car that goes to the garage: because it is time, because it is old, because it
rattles, or because it pulls badly. One reason is enough, and each one that holds is on the list.

## Historical background

In July 1887 James Blyth installed a battery-charging wind machine to
light his holiday home in Marykirk, Scotland, and some months later
Charles F. Brush built the first automatically operated wind turbine.
Wind turbines need regular maintenance to stay reliable and available,
and their gearboxes and equipment are monitored with sensors. The rules
here turn such reports into reasons for maintenance.
[Wind turbine](https://en.wikipedia.org/wiki/Wind_turbine)

## What we tell eyemind

Each reason is one rule. A turbine can have more than one, and then it has more than one answer.

```markdown
<!-- Four wind turbines report their age, the months since maintenance, problems and efficiency. Shows four rules for one
     conclusion, where each gives its own reason. The data are illustrative. -->

# Which turbines need a mechanic?

Because it is time, because it is old, because it rattles, or because it pulls badly. **One reason is enough.**

## Facts

Age in years, months since maintenance, and efficiency in percent.

- turbine(t123, 5, 8, 92)
- turbine(t456, 12, 15, 78)
- turbine(t789, 8, 7, 85)
- turbine(t101, 15, 5, 65)

- problem(t456, vibration)
- problem(t789, noise)

## Rules

### maintain(?turbine, "a year has passed") if

- turbine(?turbine, ?age, ?months, ?efficiency)
- ?months >= 12

### maintain(?turbine, "it is old and half a year has passed") if

- turbine(?turbine, ?age, ?months, ?efficiency)
- ?age > 10
- ?months >= 6

### maintain(?turbine, "it has a problem") if

- problem(?turbine, ?what)

### maintain(?turbine, "it produces too little") if

- turbine(?turbine, ?age, ?months, ?efficiency)
- ?efficiency < 80

### needed(?turbine) if

- maintain(?turbine, ?reason)

### fine(?turbine) if

- turbine(?turbine, ?age, ?months, ?efficiency)
- not needed(?turbine)

## Questions

- maintain(?turbine, ?reason)
- fine(?turbine)

## Checks

A turbine that is fine is good on every point.

### fine(?turbine) only if

- turbine(?turbine, ?age, ?months, ?efficiency)
- ?months < 12
- ?efficiency >= 80
- count(problem(?turbine, ?what)) = 0

## Expectations

- [x] maintain(t456, "a year has passed")
- [x] maintain(t456, "it is old and half a year has passed")
- [x] maintain(t456, "it has a problem")
- [x] maintain(t456, "it produces too little")
- [x] maintain(t789, "it has a problem")
- [x] maintain(t101, "it produces too little")
- [ ] maintain(t101, "it is old and half a year has passed")
- [ ] maintain(t101, "a year has passed")
- [ ] maintain(t123, "a year has passed")
- [ ] maintain(t123, "it is old and half a year has passed")
- [ ] maintain(t123, "it produces too little")
- [x] fine(t123)
```

## What eyemind concludes

```text
### maintain(?turbine, ?reason)

- maintain(t101, it produces too little)
- maintain(t456, a year has passed)
- maintain(t456, it has a problem)
- maintain(t456, it is old and half a year has passed)
- maintain(t456, it produces too little)
- maintain(t789, it has a problem)

### fine(?turbine)

- fine(t123)
```

Turbine t456 has all four reasons, and t789 and t101 have one each. Only t123 can keep turning.

## What the proof establishes

The verdict is **checked**. The checker sees each reason in the reports. That t123 is fine rests on the absence of every reason.

## Try it

```sh
node bin/eyemind.js examples/wind-turbine-md.md
node bin/eyemind.js --prove-and-check --to md examples/wind-turbine-md.md
```

Change the age of t123 to 11. It has gone 8 months without maintenance, so it now needs a mechanic. Remove the expectations first.
