# Molar mass in Logic Markdown

*Look up what each atom weighs and add it up, for six substances.*

[molar-mass-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-md)

## The question

A compound's molar mass is the sum of the atomic weights of its atoms. With
standard atomic weights in whole milligrams per mole, so that every sum is
exact, what are the molar masses of water, carbon dioxide, methane, ammonia,
sodium chloride and glucose? How much of each is oxygen, which is the
heaviest, and which weigh less than water?

## Intuitive answer

Glucose is the heaviest, with 180.156 grams per mole, and methane and ammonia weigh less than water. A formula is a
shopping list: H2O is two of hydrogen and one of oxygen. Look up what each weighs and add it up. Oxygen is a heavy
one. So it makes up 89 percent of the weight of water, although it is only one atom in three.

## Historical background

The mole became an SI base unit in 1971. Since 2019 its definition has fixed
the number of entities in a mole through the Avogadro constant. The example
uses the related calculation of molar mass, adding the contributions of the
atoms counted in a formula.
[BIPM, history of the mole](https://www.bipm.org/en/history-si/mole)

## What we tell eyemind

The sum goes over two relations at once: the atoms of a substance, and the weight of each. Whole milligrams keep everything exact.

```markdown
<!-- A formula is a list of atoms, and each atom has a weight. Shows a sum over two relations together, and the largest of some values. Atomic
     weights after the IUPAC standard atomic weights, shortened to five digits. -->

# How heavy is a molecule?

Water has two atoms of hydrogen and one of oxygen. Read the formula like **a shopping list**.

## Facts

Milligrams for one mole of atoms, in whole numbers.

- weight(hydrogen, 1008)
- weight(carbon, 12011)
- weight(nitrogen, 14007)
- weight(oxygen, 15999)
- weight(sodium, 22990)
- weight(chlorine, 35453)

- atoms(water, hydrogen, 2)
- atoms(water, oxygen, 1)
- atoms("carbon dioxide", carbon, 1)
- atoms("carbon dioxide", oxygen, 2)
- atoms(methane, carbon, 1)
- atoms(methane, hydrogen, 4)
- atoms(ammonia, nitrogen, 1)
- atoms(ammonia, hydrogen, 3)
- atoms(salt, sodium, 1)
- atoms(salt, chlorine, 1)
- atoms(glucose, carbon, 6)
- atoms(glucose, hydrogen, 12)
- atoms(glucose, oxygen, 6)

## Rules

### substance(?what) if

- atoms(?what, ?element, ?number)

### mass(?what, ?milligrams) if

- substance(?what)
- ?milligrams = sum(?number * ?weight for atoms(?what, ?element, ?number), weight(?element, ?weight))

Parts of a thousand, rounded down.

### share(?element, ?what, ?part) if

- atoms(?what, ?element, ?number)
- weight(?element, ?weight)
- mass(?what, ?mass)
- ?part = floor(1000 * ?number * ?weight / ?mass)

### heaviest(?what) if

- mass(?what, ?mass)
- ?mass = max(?any for mass(?other, ?any))

### lighter(?what, ?other) if

- mass(?what, ?less)
- mass(?other, ?more)
- ?less < ?more

## Questions

- mass(?what, ?milligrams)
- share(oxygen, ?what, ?part)
- heaviest(?what)
- lighter(?what, water)

## Checks

The shares together are almost a thousand. Only the rounding is missing.

### mass(?what, ?mass) only if

- ?all = sum(?part for share(?element, ?what, ?part))
- ?all <= 1000
- ?all > 996

### heaviest(?what) only if

- count(lighter(?what, ?other)) = 0
- count(lighter(?other, ?what)) = 5

## Expectations

- [x] mass(water, 18015)
- [x] mass("carbon dioxide", 44009)
- [x] mass(methane, 16043)
- [x] mass(ammonia, 17031)
- [x] mass(salt, 58443)
- [x] mass(glucose, 180156)
- [x] share(oxygen, water, 888)
- [x] share(oxygen, "carbon dioxide", 727)
- [x] share(oxygen, glucose, 532)
```

## What eyemind concludes

```text
### mass(?what, ?milligrams)

- mass(ammonia, 17031)
- mass(carbon dioxide, 44009)
- mass(glucose, 180156)
- mass(methane, 16043)
- mass(salt, 58443)
- mass(water, 18015)

### share(oxygen, ?what, ?part)

- share(oxygen, carbon dioxide, 727)
- share(oxygen, glucose, 532)
- share(oxygen, water, 888)

### heaviest(?what)

- heaviest(glucose)

### lighter(?what, water)

- lighter(ammonia, water)
- lighter(methane, water)
```

Glucose is the heaviest, with 180156 milligrams for a mole. Oxygen is 888 thousandths of water. Only methane and ammonia are lighter than water.

## What the proof establishes

The verdict is **checked**. The checker confirms that no atom of a formula is missing in a sum, and multiplies again.

## Try it

```sh
node bin/eyemind.js examples/molar-mass-md.md
node bin/eyemind.js --prove-and-check --to md examples/molar-mass-md.md
```

Add `- atoms(ozone, oxygen, 3)` and remove the check about the heaviest. Ozone has a mass of 47997, and all of it is oxygen.
