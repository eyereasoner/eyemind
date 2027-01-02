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
