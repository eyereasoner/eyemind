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
