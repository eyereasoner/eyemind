# Pendulum period in Logic Markdown

*A pendulum of one meter swings back and forth in two seconds.*

[pendulum-period-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-period-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-period-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-period-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-period-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-period-md)

## The question

A pendulum one meter long swings in a gravity of pi squared meters per
second squared. For small swings, is its period within 0.01 seconds of two
seconds?

## Intuitive answer

Yes, it is exactly two seconds, as far as the floats can tell. A longer pendulum is slower, and stronger gravity makes
it faster. Here gravity was chosen so that π falls away: 2π divided by π is 2. On Earth it is just a little different,
and so a pendulum of one metre ticks almost in seconds.

## Historical background

Christiaan Huygens, in *Horologium Oscillatorium* (1673), gave the relation
between a pendulum's length and its period for small swings and used it in
his pendulum clocks. With g equal to pi squared, a one-meter pendulum beats
seconds, the length once proposed as a standard of length.
[Horologium Oscillatorium](https://en.wikipedia.org/wiki/Horologium_Oscillatorium)

## What we tell eyemind

The period depends on the length and on gravity. The weight at the end does not matter, so it is not on the page.

```markdown
<!-- The period of a pendulum that swings a little, from its length and gravity. Shows a square root, pi and a
     tolerance. Here gravity has the value of pi squared, which makes the period exactly two seconds. -->

# Does this clock tick in time?

A pendulum of one meter must swing back and forth in **two seconds**, or nearly so.

## Facts

- pendulum(1)
- gravity(9.869604401089358)

- target(2)
- tolerance(0.01)

## Rules

### period(?seconds) if

- pendulum(?meters)
- gravity(?g)
- ?seconds = round(2 * pi * sqrt(?meters / ?g) * 1000000) / 1000000

### error(?seconds) if

- period(?period)
- target(?target)
- ?seconds = abs(?period - ?target)

### accurate(yes) if

- error(?seconds)
- tolerance(?most)
- ?seconds < ?most

## Questions

- period(?seconds)
- error(?seconds)
- accurate(?answer)

## Checks

From the period back to the length.

### period(?seconds) only if

- pendulum(?meters)
- gravity(?g)
- abs(?g * ?seconds ^ 2 / (4 * pi ^ 2) - ?meters) < 0.00001

### accurate(?answer) only if

- period(?seconds)
- ?seconds > 1.99
- ?seconds < 2.01

## Expectations

- [x] period(2)
- [x] error(0)
- [x] accurate(yes)
```

## What eyemind concludes

```text
### period(?seconds)

- period(2)

### error(?seconds)

- error(0)

### accurate(?answer)

- accurate(yes)
```

The period is two seconds, without any error in six decimals.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculation, and the check goes back from the period to one meter. The formula holds for small swings.

## Try it

```sh
node bin/eyemind.js examples/pendulum-period-md.md
node bin/eyemind.js --prove-and-check --to md examples/pendulum-period-md.md
```

Make the pendulum 1.02 meters long and remove the expectations. It is two centimeters longer, and the clock is no longer accurate enough.
