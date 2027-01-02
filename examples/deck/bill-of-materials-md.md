# A bicycle's bill of materials in Logic Markdown

*Unpack a bicycle box by box, and count every spoke and every bolt.*

[bill-of-materials-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/bill-of-materials-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/bill-of-materials-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/bill-of-materials-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/bill-of-materials-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=bill-of-materials-md)

## The question

A bicycle is built from a frame assembly, two wheel assemblies, a
drivetrain with a crankset, and a saddle. How many of each purchased part
does one bicycle need, and what do the parts of each assembly cost?

## Intuitive answer

64 spokes and 9 bolts, for example, and all parts together cost 625.30. Unpack the bicycle box by box. A wheel has 32
spokes and there are two wheels, so multiply on the way down. A bolt turns up in several boxes, so add these up. The
costs work in the same way.

## Historical background

A bill of materials lists the assemblies, components and parts of a
product, with the quantity of each, from parent to child. Exploding it
breaks each assembly into its components. IBM developed its
Bill-of-Materials Processor in the mid-1960s, and its IMS database, with its
hierarchical data model, was first meant for bill-of-materials processing.
Joseph Orlicky developed material requirements planning (MRP), which
Black & Decker adopted in 1964. His 1975 book *Material Requirements
Planning* called it "The New Way of Life in Production and Inventory
Management". MRP plans purchases from the quantities that such an explosion
yields. Here the explosion is a recursive rule over the product structure
as linked data.
[Bill of materials](https://en.wikipedia.org/wiki/Bill_of_materials) · [Material requirements planning](https://en.wikipedia.org/wiki/Material_requirements_planning)

## What we tell eyemind

A wheel has 32 spokes and a bicycle has two wheels, so multiply on the way down. Bolts are in two boxes, so add those up.

```markdown
<!-- A bicycle made of assemblies, which are made of parts. Shows quantities that multiply on the way down, and totals over every way to
     a part. -->

# How many bolts are in a bicycle?

Four hold the frame. But there are more **inside another box**.

## Facts

Assembly, what goes into it, and how many.

- contains(bicycle, "frame set", 1)
- contains(bicycle, wheel, 2)
- contains(bicycle, drivetrain, 1)
- contains(bicycle, saddle, 1)

- contains("frame set", frame, 1)
- contains("frame set", fork, 1)
- contains("frame set", headset, 1)
- contains("frame set", bolt, 4)

- contains(wheel, rim, 1)
- contains(wheel, hub, 1)
- contains(wheel, spoke, 32)
- contains(wheel, tire, 1)
- contains(wheel, tube, 1)

- contains(drivetrain, crankset, 1)
- contains(drivetrain, chain, 1)
- contains(drivetrain, pedal, 2)

- contains(crankset, "crank arm", 2)
- contains(crankset, chainring, 1)
- contains(crankset, bolt, 5)

What one part costs.

- price(frame, 189.00)
- price(fork, 64.50)
- price(headset, 18.75)
- price(bolt, 0.35)
- price(rim, 24.90)
- price(hub, 31.20)
- price(spoke, 0.45)
- price(tire, 27.99)
- price(tube, 6.49)
- price(chain, 21.95)
- price(pedal, 12.40)
- price("crank arm", 17.80)
- price(chainring, 22.60)
- price(saddle, 34.99)

## Rules

### assembly(?box) if

- contains(?box, ?item, ?quantity)

Open box after box. Quantities multiply, and the list remembers the way, so that two ways to the same part both count.

### inside(1, ?box, ?item, (?item), ?quantity) if

- contains(?box, ?item, ?quantity)

### inside(?next, ?box, ?item, (...?way, ?item), ?total) if

- inside(?n, ?box, ?smaller, ?way, ?quantity)
- contains(?smaller, ?item, ?each)
- ?next = ?n + 1
- ?next <= 5
- ?total = ?quantity * ?each

### needs(?box, ?part, ?number) if

- assembly(?box)
- price(?part, ?price)
- inside(?n, ?box, ?part, ?way, ?some)
- ?number = sum(?quantity for inside(?m, ?box, ?part, ?any, ?quantity))

### cost(?box, ?cost) if

- assembly(?box)
- ?cost = sum(?number * ?price for needs(?box, ?part, ?number), price(?part, ?price))

For the check: what each thing directly in a box costs.

### content(?box, ?part, ?value) if

- contains(?box, ?part, ?quantity)
- price(?part, ?price)
- ?value = ?quantity * ?price

### content(?box, ?smaller, ?value) if

- contains(?box, ?smaller, ?quantity)
- cost(?smaller, ?cost)
- ?value = ?quantity * ?cost

## Questions

- needs(bicycle, ?part, ?number)
- cost(?box, ?cost)

## Checks

Another way to the same bill: each box costs what is directly in it.

### cost(?box, ?cost) only if

- ?cost = sum(?value for content(?box, ?item, ?value))

## Expectations

- [x] needs(bicycle, spoke, 64)
- [x] needs(bicycle, bolt, 9)
- [ ] needs(bicycle, crankset, 1)
- [x] cost(bicycle, 625.30)
- [x] cost(crankset, 59.95)
- [x] cost("frame set", 273.65)
```

## What eyemind concludes

```text
### needs(bicycle, ?part, ?number)

- needs(bicycle, bolt, 9)
- needs(bicycle, chain, 1)
- needs(bicycle, chainring, 1)
- needs(bicycle, crank arm, 2)
- needs(bicycle, fork, 1)
- needs(bicycle, frame, 1)
- needs(bicycle, headset, 1)
- needs(bicycle, hub, 2)
- needs(bicycle, pedal, 2)
- needs(bicycle, rim, 2)
- needs(bicycle, saddle, 1)
- needs(bicycle, spoke, 64)
- needs(bicycle, tire, 2)
- needs(bicycle, tube, 2)

### cost(?box, ?cost)

- cost(bicycle, 625.3)
- cost(crankset, 59.95)
- cost(drivetrain, 106.7)
- cost(frame set, 273.65)
- cost(wheel, 104.98)
```

One bicycle needs 64 spokes and 9 bolts. All parts together cost 625.30.

## What the proof establishes

The verdict is **checked**. The check adds up each box in another way, from the boxes directly in it, and finds the same bill.

## Try it

```sh
node bin/eyemind.js examples/bill-of-materials-md.md
node bin/eyemind.js --prove-and-check --to md examples/bill-of-materials-md.md
```

Change the price of a spoke to 0.55. The bicycle then costs 631.70.
