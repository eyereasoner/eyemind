# Competitive enzyme inhibition in Logic Markdown

*An inhibitor triples the effective Km and slows the reaction by three sevenths.*

[competitive-enzyme-kinetics-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/competitive-enzyme-kinetics-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/competitive-enzyme-kinetics-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/competitive-enzyme-kinetics-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/competitive-enzyme-kinetics-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=competitive-enzyme-kinetics-md)

## The question

An enzyme assay has Vmax 120 micromolar per second, a substrate
concentration of 50 micromolar and Km 30 micromolar. An inhibitor at 10
micromolar, with Ki 5 micromolar, competes for the active site. By how much
does it lower the rate, and is that decrease above the significance threshold
of 0.25?

## Intuitive answer

The rate falls from 75 to about 43, so by 3/7, and that is more than 0.25. Think of a car park with cars that want to
get in and others that only block the entrance. The blockers do no harm to the car park itself. But you now need many
more cars to keep it busy. Here the inhibitor makes it look as if the enzyme needs three times as much substrate.

## Historical background

Leonor Michaelis and Maud Menten measured how the rate of invertase depends
on the sucrose concentration and published the rate law in "Die Kinetik der
Invertinwirkung", *Biochemische Zeitschrift* 49 (1913). A competitive
inhibitor shows in that law as a larger apparent Km, which is how the example
models it.
[Michaelis-Menten kinetics](https://en.wikipedia.org/wiki/Michaelis%E2%80%93Menten_kinetics)

## What we tell eyemind

First the rule `raised` finds the new Km. The same formula then gives the rate without and with the inhibitor.

```markdown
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
```

## What eyemind concludes

```text
### raised(?assay, ?value)

- raised(assay1, 90)

### rate(?assay, ?inhibitor, ?rate)

- rate(assay1, with, 42.85714285714285714285714285714286)
- rate(assay1, without, 75)

### slower(?assay, ?percent)

- slower(assay1, 42.9)

### significant(?assay)

- significant(assay1)
```

The rate falls from 75 to almost 43, which is 42.9 percent slower. From 25 percent this page calls it significant.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculations, and the checks go back from each rate to the amount of substrate.

## Try it

```sh
node bin/eyemind.js examples/competitive-enzyme-kinetics-md.md
node bin/eyemind.js --prove-and-check --to md examples/competitive-enzyme-kinetics-md.md
```

Change the substrate to `substrate(assay1, 1000)` and remove the expectations. With so much substrate the inhibitor hardly matters: that is what makes it competitive.
