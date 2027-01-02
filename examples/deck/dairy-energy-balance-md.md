# Dairy energy balance in Logic Markdown

*One cow eats too little for the milk it gives, one too much, and two are in balance.*

[dairy-energy-balance-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/dairy-energy-balance-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/dairy-energy-balance-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/dairy-energy-balance-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/dairy-energy-balance-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=dairy-energy-balance-md)

## The question

Four cows differ in body weight, milk yield, feed energy density and dry
matter intake. In a simplified model, maintenance takes 0.08 MJ per kg of
body weight and milk 3.2 MJ per kg. Does each ration cover the cow's needs,
and how much milk could it support after maintenance? A balance from −10
through 10 MJ/day counts as near balance.

## Intuitive answer

For two of the four it does not quite, and one of these is far short: the cow in early lactation lacks 43.5 MJ a day.
Think of a household budget. The feed is the income, staying alive is the rent, and milk is what you spend the rest
on. She gives 40 kg, while her ration pays for 26. The other shortage is so small that it counts as balanced.

## Historical background

Calorimetry research at the USDA's Energy Metabolism Unit in Beltsville,
Maryland, established in the 1950s, created the Net Energy for Lactation
system (NE-L). That system estimates the energy in a diet that is available
to the cow for lactation, and it serves as the basis for the National
Research Council's feeding recommendations. This example keeps a simplified
form of the same bookkeeping: the energy for maintenance is taken from the
ration's energy, and what remains is turned into kilograms of milk.
[USDA ARS, "More Milk With Less Feed", Agricultural Research, September 1995](https://agresearchmag.ars.usda.gov/1995/sep/milk)

## What we tell eyemind

The rules follow the energy: what living takes, what milk takes, and what the feed brings. The three groups leave no gap and do not overlap.

```markdown
<!-- Four dairy cows differ in weight, milk and feed. A simplified model compares the energy they
     need with the energy they eat, in MJ a day. Shows exact decimals and three ranges that
     put each cow in one group. -->

# Does each cow eat enough?

A cow needs energy to live and to make milk. Feed gives energy. **Is it enough?**

## Facts

Name, weight in kg, milk in kg a day, MJ in a kg of feed, and kg of feed a day.

- cow(early, 650, 40, 6.5, 21)
- cow(middle, 620, 28, 6.5, 22.5)
- cow(late, 650, 18, 6.5, 20)
- cow(pasture, 600, 14, 5.3, 16)

Each kg of weight takes 0.08 MJ, and each kg of milk 3.2 MJ.

- takes(weight, 0.08)
- takes(milk, 3.2)

## Rules

### needs(?cow, ?living, ?milking) if

- cow(?cow, ?weight, ?milk, ?density, ?feed)
- takes(weight, ?a)
- takes(milk, ?b)
- ?living = ?a * ?weight
- ?milking = ?b * ?milk

### balance(?cow, ?energy) if

- cow(?cow, ?weight, ?milk, ?density, ?feed)
- needs(?cow, ?living, ?milking)
- ?energy = ?density * ?feed - ?living - ?milking

How much milk could this feed support?

### supports(?cow, ?kilograms) if

- cow(?cow, ?weight, ?milk, ?density, ?feed)
- needs(?cow, ?living, ?milking)
- takes(milk, ?b)
- ?kilograms = (?density * ?feed - ?living) / ?b

### group(?cow, short) if

- balance(?cow, ?energy)
- ?energy < -10

### group(?cow, "in balance") if

- balance(?cow, ?energy)
- ?energy >= -10
- ?energy <= 10

### group(?cow, "to spare") if

- balance(?cow, ?energy)
- ?energy > 10

## Questions

- balance(?cow, ?energy)
- supports(?cow, ?kilograms)
- group(?cow, ?group)

## Checks

The milk that the feed supports, less the real milk, costs exactly what is left over.

### balance(?cow, ?energy) only if

- cow(?cow, ?weight, ?milk, ?density, ?feed)
- supports(?cow, ?kilograms)
- ?energy = 3.2 * (?kilograms - ?milk)

Each cow is in one group.

### group(?cow, ?group) only if

- cow(?cow, ?weight, ?milk, ?density, ?feed)
- count(group(?cow, ?any)) = 1

## Expectations

- [x] balance(early, -43.5)
- [x] supports(pasture, 11.5)
- [x] group(early, short)
- [x] group(middle, "in balance")
- [x] group(late, "to spare")
- [x] group(pasture, "in balance")
```

## What eyemind concludes

```text
### balance(?cow, ?energy)

- balance(early, -43.5)
- balance(late, 20.4)
- balance(middle, 7.05)
- balance(pasture, -8)

### supports(?cow, ?kilograms)

- supports(early, 26.40625)
- supports(late, 24.375)
- supports(middle, 30.203125)
- supports(pasture, 11.5)

### group(?cow, ?group)

- group(early, short)
- group(late, to spare)
- group(middle, in balance)
- group(pasture, in balance)
```

The cow early in its season is 43.5 MJ a day short. It gives more milk than its feed supports.

## What the proof establishes

The verdict is **checked**. The checker repeats the decimals exactly. The model itself is simple, and real rations need a better one.

## Try it

```sh
node bin/eyemind.js examples/dairy-energy-balance-md.md
node bin/eyemind.js --prove-and-check --to md examples/dairy-energy-balance-md.md
```

Give the first cow 28 kg of feed and remove the expectations. It is then in balance, if it can eat that much.
