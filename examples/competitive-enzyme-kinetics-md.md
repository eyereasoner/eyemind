<!-- An enzyme assay with Michaelis-Menten kinetics, without and with a competitive inhibitor. Shows a
     chain of calculated values and fractions that are kept as long as possible. The values are
     illustrative, in micromolar and micromolar per second. -->

# How much does the inhibitor slow the enzyme?

An enzyme turns over a substance. An inhibitor fits into the same place and **gets in the way**.

## Facts

- fastest(assay1, 120)
- substrate(assay1, 50)
- km(assay1, 30)
- inhibitor(assay1, 10)
- ki(assay1, 5)

- important(0.25)

## Rules

The inhibitor raises Km: the enzyme seems to need more substrate.

### raised(?assay, ?value) if

- km(?assay, ?km)
- inhibitor(?assay, ?amount)
- ki(?assay, ?ki)
- ?value = ?km * (1 + ?amount / ?ki)

### rate(?assay, without, ?rate) if

- fastest(?assay, ?fastest)
- substrate(?assay, ?amount)
- km(?assay, ?km)
- ?rate = ?fastest * ?amount / (?km + ?amount)

### rate(?assay, with, ?rate) if

- fastest(?assay, ?fastest)
- substrate(?assay, ?amount)
- raised(?assay, ?km)
- ?rate = ?fastest * ?amount / (?km + ?amount)

### slower(?assay, ?percent) if

- rate(?assay, without, ?before)
- rate(?assay, with, ?after)
- ?percent = round(1000 * (?before - ?after) / ?before) / 10

### significant(?assay) if

- rate(?assay, without, ?before)
- rate(?assay, with, ?after)
- important(?part)
- ?before - ?after > ?part * ?before

## Questions

- raised(?assay, ?value)
- rate(?assay, ?inhibitor, ?rate)
- slower(?assay, ?percent)
- significant(?assay)

## Checks

Turn the formula around: from the rate back to the amount of substrate.

### rate(?assay, without, ?rate) only if

- fastest(?assay, ?fastest)
- substrate(?assay, ?amount)
- km(?assay, ?km)
- abs(?rate * ?km / (?fastest - ?rate) - ?amount) < 0.000001

### rate(?assay, with, ?rate) only if

- fastest(?assay, ?fastest)
- substrate(?assay, ?amount)
- raised(?assay, ?km)
- abs(?rate * ?km / (?fastest - ?rate) - ?amount) < 0.000001

## Expectations

- [x] raised(assay1, 90)
- [x] rate(assay1, without, 75)
- [x] slower(assay1, 42.9)
- [x] significant(assay1)
