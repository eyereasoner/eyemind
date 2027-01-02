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
