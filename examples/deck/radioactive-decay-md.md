# Activity after radioactive decay in Logic Markdown

*After two half-lives a quarter of the activity is left.*

[radioactive-decay-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/radioactive-decay-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/radioactive-decay-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/radioactive-decay-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/radioactive-decay-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=radioactive-decay-md)

## The question

A sample's activity halves every 8 hours. It starts at 80 becquerels. After
16 hours, how many half-lives have passed, how much activity remains, and by
how much has it fallen?

## Intuitive answer

Two half-lives have passed, 20 becquerels remain, and it has fallen by 60. Halve it: from 80 to 40 in the first 8
hours, and from 40 to 20 in the next. It is not the same *amount* that goes each time, but the same *part*. So it goes
ever more slowly and never quite reaches zero.

## Historical background

The term half-life goes back to Ernest Rutherford's discovery of the
principle in 1907, when it was called the half-life period; the shorter
name came into use in the early 1950s. Rutherford applied the principle to
estimate the ages of rocks from the decay of radium to lead-206. The
example uses the same law: after each half-life, half the activity remains.
[Half-life, Wikipedia](https://en.wikipedia.org/wiki/Half-life)

## What we tell eyemind

First count how many times the sample halves. The power then does all halvings at once, also when their number is not whole.

```markdown
<!-- The activity of a radioactive sample halves in every half-life. Shows a power with a calculated exponent, and
     a check with logarithms. Activity is in becquerel, time in hours. -->

# How active is the sample after 16 hours?

It starts at 80 becquerel. Every 8 hours **half of it** is gone.

## Facts

- sample(demo, 80, 8, 16)

## Rules

### halvings(?sample, ?times) if

- sample(?sample, ?start, ?half, ?hours)
- ?times = ?hours / ?half

### left(?sample, ?activity) if

- sample(?sample, ?start, ?half, ?hours)
- halvings(?sample, ?times)
- ?activity = ?start * 0.5 ^ ?times

### lost(?sample, ?activity) if

- sample(?sample, ?start, ?half, ?hours)
- left(?sample, ?now)
- ?activity = ?start - ?now

## Questions

- halvings(?sample, ?times)
- left(?sample, ?activity)
- lost(?sample, ?activity)

## Checks

How long does it take to get here? The logarithm tells.

### left(?sample, ?activity) only if

- sample(?sample, ?start, ?half, ?hours)
- abs(?half * ln(?start / ?activity) / ln(2) - ?hours) < 0.000001

### lost(?sample, ?activity) only if

- sample(?sample, ?start, ?half, ?hours)
- ?activity >= 0
- ?activity < ?start

## Expectations

- [x] halvings(demo, 2)
- [x] left(demo, 20)
- [x] lost(demo, 60)
```

## What eyemind concludes

```text
### halvings(?sample, ?times)

- halvings(demo, 2)

### left(?sample, ?activity)

- left(demo, 20)

### lost(?sample, ?activity)

- lost(demo, 60)
```

Two halvings leave 20 of the 80 becquerel.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculation, and the check finds the 16 hours back from the activity.

## Try it

```sh
node bin/eyemind.js examples/radioactive-decay-md.md
node bin/eyemind.js --prove-and-check --to md examples/radioactive-decay-md.md
```

Change the time to 4 hours and remove the expectations. After half a half-life, 56.57 becquerel is left, and not 60.
