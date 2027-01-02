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
