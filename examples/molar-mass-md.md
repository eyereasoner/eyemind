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
