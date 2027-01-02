# Proof in Logic Markdown

## Answers

### needs(bicycle, ?part, ?number)

- needs(bicycle, frame, 1)
- needs(bicycle, fork, 1)
- needs(bicycle, headset, 1)
- needs(bicycle, bolt, 9)
- needs(bicycle, rim, 2)
- needs(bicycle, hub, 2)
- needs(bicycle, spoke, 64)
- needs(bicycle, tire, 2)
- needs(bicycle, tube, 2)
- needs(bicycle, chain, 1)
- needs(bicycle, pedal, 2)
- needs(bicycle, crank arm, 2)
- needs(bicycle, chainring, 1)
- needs(bicycle, saddle, 1)

### cost(?box, ?cost)

- cost(bicycle, 625.3)
- cost(frame set, 273.65)
- cost(wheel, 104.98)
- cost(drivetrain, 106.7)
- cost(crankset, 59.95)

## Check results

### cost(?box, ?cost)

- [x] cost(bicycle, 625.3)
- [x] cost(frame set, 273.65)
- [x] cost(wheel, 104.98)
- [x] cost(drivetrain, 106.7)
- [x] cost(crankset, 59.95)

## Steps

### question 1(frame, 1)

Clause 41, line 101:

?part = frame, ?number = 1

- needs(bicycle, frame, 1)

### needs(bicycle, frame, 1)

Clause 37, line 73:

?box = bicycle, ?part = frame, ?price = 189, ?n = 2, ?way = \[frame set, frame\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(bicycle)
- price(frame, 189)
- inside(2, bicycle, frame, \[frame set, frame\], 1)
- every ?A for inside(?B, bicycle, frame, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### assembly(bicycle)

Clause 34, line 55:

?box = bicycle, ?item = frame set, ?quantity = 1

- contains(bicycle, frame set, 1)

### inside(2, bicycle, frame, \[frame set, frame\], 1)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = frame set, ?way = \[frame set\], ?quantity = 1, ?item = frame, ?each = 1, ?next = 2, ?total = 1, `Joined0` = \[frame set, frame\]

- inside(1, bicycle, frame set, \[frame set\], 1)
- contains(frame set, frame, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 1 = 1 \* 1
- \[frame set, frame\] = (...\[frame set\], frame)

### inside(1, bicycle, frame set, \[frame set\], 1)

Clause 35, line 61:

?box = bicycle, ?item = frame set, ?quantity = 1

- contains(bicycle, frame set, 1)

### 1 = sum(\[1\])

Clause 228:

`L` = \[1\], `N` = 1

- md:added(\[1\], 0, none, 1)

### question 1(fork, 1)

Clause 41, line 101:

?part = fork, ?number = 1

- needs(bicycle, fork, 1)

### needs(bicycle, fork, 1)

Clause 37, line 73:

?box = bicycle, ?part = fork, ?price = 64.5, ?n = 2, ?way = \[frame set, fork\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(bicycle)
- price(fork, 64.5)
- inside(2, bicycle, fork, \[frame set, fork\], 1)
- every ?A for inside(?B, bicycle, fork, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(2, bicycle, fork, \[frame set, fork\], 1)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = frame set, ?way = \[frame set\], ?quantity = 1, ?item = fork, ?each = 1, ?next = 2, ?total = 1, `Joined0` = \[frame set, fork\]

- inside(1, bicycle, frame set, \[frame set\], 1)
- contains(frame set, fork, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 1 = 1 \* 1
- \[frame set, fork\] = (...\[frame set\], fork)

### question 1(headset, 1)

Clause 41, line 101:

?part = headset, ?number = 1

- needs(bicycle, headset, 1)

### needs(bicycle, headset, 1)

Clause 37, line 73:

?box = bicycle, ?part = headset, ?price = 18.75, ?n = 2, ?way = \[frame set, headset\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(bicycle)
- price(headset, 18.75)
- inside(2, bicycle, headset, \[frame set, headset\], 1)
- every ?A for inside(?B, bicycle, headset, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(2, bicycle, headset, \[frame set, headset\], 1)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = frame set, ?way = \[frame set\], ?quantity = 1, ?item = headset, ?each = 1, ?next = 2, ?total = 1, `Joined0` = \[frame set, headset\]

- inside(1, bicycle, frame set, \[frame set\], 1)
- contains(frame set, headset, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 1 = 1 \* 1
- \[frame set, headset\] = (...\[frame set\], headset)

### question 1(bolt, 9)

Clause 41, line 101:

?part = bolt, ?number = 9

- needs(bicycle, bolt, 9)

### needs(bicycle, bolt, 9)

Clause 37, line 73:

?box = bicycle, ?part = bolt, ?price = 0.35, ?n = 2, ?way = \[frame set, bolt\], ?some = 4, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[4, 5\], ?number = 9

- assembly(bicycle)
- price(bolt, 0.35)
- inside(2, bicycle, bolt, \[frame set, bolt\], 4)
- every ?A for inside(?B, bicycle, bolt, ?C, ?A), ?quantity must be a number: \[4, 5\]
- 9 = sum(\[4, 5\])

### inside(2, bicycle, bolt, \[frame set, bolt\], 4)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = frame set, ?way = \[frame set\], ?quantity = 1, ?item = bolt, ?each = 4, ?next = 2, ?total = 4, `Joined0` = \[frame set, bolt\]

- inside(1, bicycle, frame set, \[frame set\], 1)
- contains(frame set, bolt, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 4 = 1 \* 4
- \[frame set, bolt\] = (...\[frame set\], bolt)

### 9 = sum(\[4, 5\])

Clause 228:

`L` = \[4, 5\], `N` = 9

- md:added(\[4, 5\], 0, none, 9)

### question 1(rim, 2)

Clause 41, line 101:

?part = rim, ?number = 2

- needs(bicycle, rim, 2)

### needs(bicycle, rim, 2)

Clause 37, line 73:

?box = bicycle, ?part = rim, ?price = 24.9, ?n = 2, ?way = \[wheel, rim\], ?some = 2, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[2\], ?number = 2

- assembly(bicycle)
- price(rim, 24.9)
- inside(2, bicycle, rim, \[wheel, rim\], 2)
- every ?A for inside(?B, bicycle, rim, ?C, ?A), ?quantity must be a number: \[2\]
- 2 = sum(\[2\])

### inside(2, bicycle, rim, \[wheel, rim\], 2)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = wheel, ?way = \[wheel\], ?quantity = 2, ?item = rim, ?each = 1, ?next = 2, ?total = 2, `Joined0` = \[wheel, rim\]

- inside(1, bicycle, wheel, \[wheel\], 2)
- contains(wheel, rim, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 2 = 2 \* 1
- \[wheel, rim\] = (...\[wheel\], rim)

### inside(1, bicycle, wheel, \[wheel\], 2)

Clause 35, line 61:

?box = bicycle, ?item = wheel, ?quantity = 2

- contains(bicycle, wheel, 2)

### 2 = sum(\[2\])

Clause 228:

`L` = \[2\], `N` = 2

- md:added(\[2\], 0, none, 2)

### question 1(hub, 2)

Clause 41, line 101:

?part = hub, ?number = 2

- needs(bicycle, hub, 2)

### needs(bicycle, hub, 2)

Clause 37, line 73:

?box = bicycle, ?part = hub, ?price = 31.2, ?n = 2, ?way = \[wheel, hub\], ?some = 2, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[2\], ?number = 2

- assembly(bicycle)
- price(hub, 31.2)
- inside(2, bicycle, hub, \[wheel, hub\], 2)
- every ?A for inside(?B, bicycle, hub, ?C, ?A), ?quantity must be a number: \[2\]
- 2 = sum(\[2\])

### inside(2, bicycle, hub, \[wheel, hub\], 2)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = wheel, ?way = \[wheel\], ?quantity = 2, ?item = hub, ?each = 1, ?next = 2, ?total = 2, `Joined0` = \[wheel, hub\]

- inside(1, bicycle, wheel, \[wheel\], 2)
- contains(wheel, hub, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 2 = 2 \* 1
- \[wheel, hub\] = (...\[wheel\], hub)

### question 1(spoke, 64)

Clause 41, line 101:

?part = spoke, ?number = 64

- needs(bicycle, spoke, 64)

### needs(bicycle, spoke, 64)

Clause 37, line 73:

?box = bicycle, ?part = spoke, ?price = 0.45, ?n = 2, ?way = \[wheel, spoke\], ?some = 64, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[64\], ?number = 64

- assembly(bicycle)
- price(spoke, 0.45)
- inside(2, bicycle, spoke, \[wheel, spoke\], 64)
- every ?A for inside(?B, bicycle, spoke, ?C, ?A), ?quantity must be a number: \[64\]
- 64 = sum(\[64\])

### inside(2, bicycle, spoke, \[wheel, spoke\], 64)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = wheel, ?way = \[wheel\], ?quantity = 2, ?item = spoke, ?each = 32, ?next = 2, ?total = 64, `Joined0` = \[wheel, spoke\]

- inside(1, bicycle, wheel, \[wheel\], 2)
- contains(wheel, spoke, 32)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 64 = 2 \* 32
- \[wheel, spoke\] = (...\[wheel\], spoke)

### 64 = sum(\[64\])

Clause 228:

`L` = \[64\], `N` = 64

- md:added(\[64\], 0, none, 64)

### question 1(tire, 2)

Clause 41, line 101:

?part = tire, ?number = 2

- needs(bicycle, tire, 2)

### needs(bicycle, tire, 2)

Clause 37, line 73:

?box = bicycle, ?part = tire, ?price = 27.99, ?n = 2, ?way = \[wheel, tire\], ?some = 2, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[2\], ?number = 2

- assembly(bicycle)
- price(tire, 27.99)
- inside(2, bicycle, tire, \[wheel, tire\], 2)
- every ?A for inside(?B, bicycle, tire, ?C, ?A), ?quantity must be a number: \[2\]
- 2 = sum(\[2\])

### inside(2, bicycle, tire, \[wheel, tire\], 2)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = wheel, ?way = \[wheel\], ?quantity = 2, ?item = tire, ?each = 1, ?next = 2, ?total = 2, `Joined0` = \[wheel, tire\]

- inside(1, bicycle, wheel, \[wheel\], 2)
- contains(wheel, tire, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 2 = 2 \* 1
- \[wheel, tire\] = (...\[wheel\], tire)

### question 1(tube, 2)

Clause 41, line 101:

?part = tube, ?number = 2

- needs(bicycle, tube, 2)

### needs(bicycle, tube, 2)

Clause 37, line 73:

?box = bicycle, ?part = tube, ?price = 6.49, ?n = 2, ?way = \[wheel, tube\], ?some = 2, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[2\], ?number = 2

- assembly(bicycle)
- price(tube, 6.49)
- inside(2, bicycle, tube, \[wheel, tube\], 2)
- every ?A for inside(?B, bicycle, tube, ?C, ?A), ?quantity must be a number: \[2\]
- 2 = sum(\[2\])

### inside(2, bicycle, tube, \[wheel, tube\], 2)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = wheel, ?way = \[wheel\], ?quantity = 2, ?item = tube, ?each = 1, ?next = 2, ?total = 2, `Joined0` = \[wheel, tube\]

- inside(1, bicycle, wheel, \[wheel\], 2)
- contains(wheel, tube, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 2 = 2 \* 1
- \[wheel, tube\] = (...\[wheel\], tube)

### question 1(chain, 1)

Clause 41, line 101:

?part = chain, ?number = 1

- needs(bicycle, chain, 1)

### needs(bicycle, chain, 1)

Clause 37, line 73:

?box = bicycle, ?part = chain, ?price = 21.95, ?n = 2, ?way = \[drivetrain, chain\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(bicycle)
- price(chain, 21.95)
- inside(2, bicycle, chain, \[drivetrain, chain\], 1)
- every ?A for inside(?B, bicycle, chain, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(2, bicycle, chain, \[drivetrain, chain\], 1)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = drivetrain, ?way = \[drivetrain\], ?quantity = 1, ?item = chain, ?each = 1, ?next = 2, ?total = 1, `Joined0` = \[drivetrain, chain\]

- inside(1, bicycle, drivetrain, \[drivetrain\], 1)
- contains(drivetrain, chain, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 1 = 1 \* 1
- \[drivetrain, chain\] = (...\[drivetrain\], chain)

### inside(1, bicycle, drivetrain, \[drivetrain\], 1)

Clause 35, line 61:

?box = bicycle, ?item = drivetrain, ?quantity = 1

- contains(bicycle, drivetrain, 1)

### question 1(pedal, 2)

Clause 41, line 101:

?part = pedal, ?number = 2

- needs(bicycle, pedal, 2)

### needs(bicycle, pedal, 2)

Clause 37, line 73:

?box = bicycle, ?part = pedal, ?price = 12.4, ?n = 2, ?way = \[drivetrain, pedal\], ?some = 2, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[2\], ?number = 2

- assembly(bicycle)
- price(pedal, 12.4)
- inside(2, bicycle, pedal, \[drivetrain, pedal\], 2)
- every ?A for inside(?B, bicycle, pedal, ?C, ?A), ?quantity must be a number: \[2\]
- 2 = sum(\[2\])

### inside(2, bicycle, pedal, \[drivetrain, pedal\], 2)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = drivetrain, ?way = \[drivetrain\], ?quantity = 1, ?item = pedal, ?each = 2, ?next = 2, ?total = 2, `Joined0` = \[drivetrain, pedal\]

- inside(1, bicycle, drivetrain, \[drivetrain\], 1)
- contains(drivetrain, pedal, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 2 = 1 \* 2
- \[drivetrain, pedal\] = (...\[drivetrain\], pedal)

### question 1(crank arm, 2)

Clause 41, line 101:

?part = crank arm, ?number = 2

- needs(bicycle, crank arm, 2)

### needs(bicycle, crank arm, 2)

Clause 37, line 73:

?box = bicycle, ?part = crank arm, ?price = 17.8, ?n = 3, ?way = \[drivetrain, crankset, crank arm\], ?some = 2, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[2\], ?number = 2

- assembly(bicycle)
- price(crank arm, 17.8)
- inside(3, bicycle, crank arm, \[drivetrain, crankset, crank arm\], 2)
- every ?A for inside(?B, bicycle, crank arm, ?C, ?A), ?quantity must be a number: \[2\]
- 2 = sum(\[2\])

### inside(3, bicycle, crank arm, \[drivetrain, crankset, crank arm\], 2)

Clause 36, line 65:

?n = 2, ?box = bicycle, ?smaller = crankset, ?way = \[drivetrain, crankset\], ?quantity = 1, ?item = crank arm, ?each = 2, ?next = 3, ?total = 2, `Joined0` = \[drivetrain, crankset, crank arm\]

- inside(2, bicycle, crankset, \[drivetrain, crankset\], 1)
- contains(crankset, crank arm, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 5
- ?quantity must be a number
- ?each must be a number
- 2 = 1 \* 2
- \[drivetrain, crankset, crank arm\] = (...\[drivetrain, crankset\], crank arm)

### inside(2, bicycle, crankset, \[drivetrain, crankset\], 1)

Clause 36, line 65:

?n = 1, ?box = bicycle, ?smaller = drivetrain, ?way = \[drivetrain\], ?quantity = 1, ?item = crankset, ?each = 1, ?next = 2, ?total = 1, `Joined0` = \[drivetrain, crankset\]

- inside(1, bicycle, drivetrain, \[drivetrain\], 1)
- contains(drivetrain, crankset, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 1 = 1 \* 1
- \[drivetrain, crankset\] = (...\[drivetrain\], crankset)

### question 1(chainring, 1)

Clause 41, line 101:

?part = chainring, ?number = 1

- needs(bicycle, chainring, 1)

### needs(bicycle, chainring, 1)

Clause 37, line 73:

?box = bicycle, ?part = chainring, ?price = 22.6, ?n = 3, ?way = \[drivetrain, crankset, chainring\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(bicycle)
- price(chainring, 22.6)
- inside(3, bicycle, chainring, \[drivetrain, crankset, chainring\], 1)
- every ?A for inside(?B, bicycle, chainring, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(3, bicycle, chainring, \[drivetrain, crankset, chainring\], 1)

Clause 36, line 65:

?n = 2, ?box = bicycle, ?smaller = crankset, ?way = \[drivetrain, crankset\], ?quantity = 1, ?item = chainring, ?each = 1, ?next = 3, ?total = 1, `Joined0` = \[drivetrain, crankset, chainring\]

- inside(2, bicycle, crankset, \[drivetrain, crankset\], 1)
- contains(crankset, chainring, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 5
- ?quantity must be a number
- ?each must be a number
- 1 = 1 \* 1
- \[drivetrain, crankset, chainring\] = (...\[drivetrain, crankset\], chainring)

### question 1(saddle, 1)

Clause 41, line 101:

?part = saddle, ?number = 1

- needs(bicycle, saddle, 1)

### needs(bicycle, saddle, 1)

Clause 37, line 73:

?box = bicycle, ?part = saddle, ?price = 34.99, ?n = 1, ?way = \[saddle\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(bicycle)
- price(saddle, 34.99)
- inside(1, bicycle, saddle, \[saddle\], 1)
- every ?A for inside(?B, bicycle, saddle, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(1, bicycle, saddle, \[saddle\], 1)

Clause 35, line 61:

?box = bicycle, ?item = saddle, ?quantity = 1

- contains(bicycle, saddle, 1)

### needs(frame set, frame, 1)

Clause 37, line 73:

?box = frame set, ?part = frame, ?price = 189, ?n = 1, ?way = \[frame\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(frame set)
- price(frame, 189)
- inside(1, frame set, frame, \[frame\], 1)
- every ?A for inside(?B, frame set, frame, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### assembly(frame set)

Clause 34, line 55:

?box = frame set, ?item = frame, ?quantity = 1

- contains(frame set, frame, 1)

### inside(1, frame set, frame, \[frame\], 1)

Clause 35, line 61:

?box = frame set, ?item = frame, ?quantity = 1

- contains(frame set, frame, 1)

### needs(frame set, fork, 1)

Clause 37, line 73:

?box = frame set, ?part = fork, ?price = 64.5, ?n = 1, ?way = \[fork\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(frame set)
- price(fork, 64.5)
- inside(1, frame set, fork, \[fork\], 1)
- every ?A for inside(?B, frame set, fork, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(1, frame set, fork, \[fork\], 1)

Clause 35, line 61:

?box = frame set, ?item = fork, ?quantity = 1

- contains(frame set, fork, 1)

### needs(frame set, headset, 1)

Clause 37, line 73:

?box = frame set, ?part = headset, ?price = 18.75, ?n = 1, ?way = \[headset\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(frame set)
- price(headset, 18.75)
- inside(1, frame set, headset, \[headset\], 1)
- every ?A for inside(?B, frame set, headset, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(1, frame set, headset, \[headset\], 1)

Clause 35, line 61:

?box = frame set, ?item = headset, ?quantity = 1

- contains(frame set, headset, 1)

### needs(frame set, bolt, 4)

Clause 37, line 73:

?box = frame set, ?part = bolt, ?price = 0.35, ?n = 1, ?way = \[bolt\], ?some = 4, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[4\], ?number = 4

- assembly(frame set)
- price(bolt, 0.35)
- inside(1, frame set, bolt, \[bolt\], 4)
- every ?A for inside(?B, frame set, bolt, ?C, ?A), ?quantity must be a number: \[4\]
- 4 = sum(\[4\])

### inside(1, frame set, bolt, \[bolt\], 4)

Clause 35, line 61:

?box = frame set, ?item = bolt, ?quantity = 4

- contains(frame set, bolt, 4)

### 4 = sum(\[4\])

Clause 228:

`L` = \[4\], `N` = 4

- md:added(\[4\], 0, none, 4)

### needs(wheel, rim, 1)

Clause 37, line 73:

?box = wheel, ?part = rim, ?price = 24.9, ?n = 1, ?way = \[rim\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(wheel)
- price(rim, 24.9)
- inside(1, wheel, rim, \[rim\], 1)
- every ?A for inside(?B, wheel, rim, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### assembly(wheel)

Clause 34, line 55:

?box = wheel, ?item = rim, ?quantity = 1

- contains(wheel, rim, 1)

### inside(1, wheel, rim, \[rim\], 1)

Clause 35, line 61:

?box = wheel, ?item = rim, ?quantity = 1

- contains(wheel, rim, 1)

### needs(wheel, hub, 1)

Clause 37, line 73:

?box = wheel, ?part = hub, ?price = 31.2, ?n = 1, ?way = \[hub\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(wheel)
- price(hub, 31.2)
- inside(1, wheel, hub, \[hub\], 1)
- every ?A for inside(?B, wheel, hub, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(1, wheel, hub, \[hub\], 1)

Clause 35, line 61:

?box = wheel, ?item = hub, ?quantity = 1

- contains(wheel, hub, 1)

### needs(wheel, spoke, 32)

Clause 37, line 73:

?box = wheel, ?part = spoke, ?price = 0.45, ?n = 1, ?way = \[spoke\], ?some = 32, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[32\], ?number = 32

- assembly(wheel)
- price(spoke, 0.45)
- inside(1, wheel, spoke, \[spoke\], 32)
- every ?A for inside(?B, wheel, spoke, ?C, ?A), ?quantity must be a number: \[32\]
- 32 = sum(\[32\])

### inside(1, wheel, spoke, \[spoke\], 32)

Clause 35, line 61:

?box = wheel, ?item = spoke, ?quantity = 32

- contains(wheel, spoke, 32)

### 32 = sum(\[32\])

Clause 228:

`L` = \[32\], `N` = 32

- md:added(\[32\], 0, none, 32)

### needs(wheel, tire, 1)

Clause 37, line 73:

?box = wheel, ?part = tire, ?price = 27.99, ?n = 1, ?way = \[tire\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(wheel)
- price(tire, 27.99)
- inside(1, wheel, tire, \[tire\], 1)
- every ?A for inside(?B, wheel, tire, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(1, wheel, tire, \[tire\], 1)

Clause 35, line 61:

?box = wheel, ?item = tire, ?quantity = 1

- contains(wheel, tire, 1)

### needs(wheel, tube, 1)

Clause 37, line 73:

?box = wheel, ?part = tube, ?price = 6.49, ?n = 1, ?way = \[tube\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(wheel)
- price(tube, 6.49)
- inside(1, wheel, tube, \[tube\], 1)
- every ?A for inside(?B, wheel, tube, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(1, wheel, tube, \[tube\], 1)

Clause 35, line 61:

?box = wheel, ?item = tube, ?quantity = 1

- contains(wheel, tube, 1)

### needs(drivetrain, bolt, 5)

Clause 37, line 73:

?box = drivetrain, ?part = bolt, ?price = 0.35, ?n = 2, ?way = \[crankset, bolt\], ?some = 5, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[5\], ?number = 5

- assembly(drivetrain)
- price(bolt, 0.35)
- inside(2, drivetrain, bolt, \[crankset, bolt\], 5)
- every ?A for inside(?B, drivetrain, bolt, ?C, ?A), ?quantity must be a number: \[5\]
- 5 = sum(\[5\])

### assembly(drivetrain)

Clause 34, line 55:

?box = drivetrain, ?item = crankset, ?quantity = 1

- contains(drivetrain, crankset, 1)

### inside(2, drivetrain, bolt, \[crankset, bolt\], 5)

Clause 36, line 65:

?n = 1, ?box = drivetrain, ?smaller = crankset, ?way = \[crankset\], ?quantity = 1, ?item = bolt, ?each = 5, ?next = 2, ?total = 5, `Joined0` = \[crankset, bolt\]

- inside(1, drivetrain, crankset, \[crankset\], 1)
- contains(crankset, bolt, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 5 = 1 \* 5
- \[crankset, bolt\] = (...\[crankset\], bolt)

### inside(1, drivetrain, crankset, \[crankset\], 1)

Clause 35, line 61:

?box = drivetrain, ?item = crankset, ?quantity = 1

- contains(drivetrain, crankset, 1)

### 5 = sum(\[5\])

Clause 228:

`L` = \[5\], `N` = 5

- md:added(\[5\], 0, none, 5)

### needs(drivetrain, chain, 1)

Clause 37, line 73:

?box = drivetrain, ?part = chain, ?price = 21.95, ?n = 1, ?way = \[chain\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(drivetrain)
- price(chain, 21.95)
- inside(1, drivetrain, chain, \[chain\], 1)
- every ?A for inside(?B, drivetrain, chain, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(1, drivetrain, chain, \[chain\], 1)

Clause 35, line 61:

?box = drivetrain, ?item = chain, ?quantity = 1

- contains(drivetrain, chain, 1)

### needs(drivetrain, pedal, 2)

Clause 37, line 73:

?box = drivetrain, ?part = pedal, ?price = 12.4, ?n = 1, ?way = \[pedal\], ?some = 2, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[2\], ?number = 2

- assembly(drivetrain)
- price(pedal, 12.4)
- inside(1, drivetrain, pedal, \[pedal\], 2)
- every ?A for inside(?B, drivetrain, pedal, ?C, ?A), ?quantity must be a number: \[2\]
- 2 = sum(\[2\])

### inside(1, drivetrain, pedal, \[pedal\], 2)

Clause 35, line 61:

?box = drivetrain, ?item = pedal, ?quantity = 2

- contains(drivetrain, pedal, 2)

### needs(drivetrain, crank arm, 2)

Clause 37, line 73:

?box = drivetrain, ?part = crank arm, ?price = 17.8, ?n = 2, ?way = \[crankset, crank arm\], ?some = 2, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[2\], ?number = 2

- assembly(drivetrain)
- price(crank arm, 17.8)
- inside(2, drivetrain, crank arm, \[crankset, crank arm\], 2)
- every ?A for inside(?B, drivetrain, crank arm, ?C, ?A), ?quantity must be a number: \[2\]
- 2 = sum(\[2\])

### inside(2, drivetrain, crank arm, \[crankset, crank arm\], 2)

Clause 36, line 65:

?n = 1, ?box = drivetrain, ?smaller = crankset, ?way = \[crankset\], ?quantity = 1, ?item = crank arm, ?each = 2, ?next = 2, ?total = 2, `Joined0` = \[crankset, crank arm\]

- inside(1, drivetrain, crankset, \[crankset\], 1)
- contains(crankset, crank arm, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 2 = 1 \* 2
- \[crankset, crank arm\] = (...\[crankset\], crank arm)

### needs(drivetrain, chainring, 1)

Clause 37, line 73:

?box = drivetrain, ?part = chainring, ?price = 22.6, ?n = 2, ?way = \[crankset, chainring\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(drivetrain)
- price(chainring, 22.6)
- inside(2, drivetrain, chainring, \[crankset, chainring\], 1)
- every ?A for inside(?B, drivetrain, chainring, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(2, drivetrain, chainring, \[crankset, chainring\], 1)

Clause 36, line 65:

?n = 1, ?box = drivetrain, ?smaller = crankset, ?way = \[crankset\], ?quantity = 1, ?item = chainring, ?each = 1, ?next = 2, ?total = 1, `Joined0` = \[crankset, chainring\]

- inside(1, drivetrain, crankset, \[crankset\], 1)
- contains(crankset, chainring, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 5
- ?quantity must be a number
- ?each must be a number
- 1 = 1 \* 1
- \[crankset, chainring\] = (...\[crankset\], chainring)

### needs(crankset, bolt, 5)

Clause 37, line 73:

?box = crankset, ?part = bolt, ?price = 0.35, ?n = 1, ?way = \[bolt\], ?some = 5, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[5\], ?number = 5

- assembly(crankset)
- price(bolt, 0.35)
- inside(1, crankset, bolt, \[bolt\], 5)
- every ?A for inside(?B, crankset, bolt, ?C, ?A), ?quantity must be a number: \[5\]
- 5 = sum(\[5\])

### assembly(crankset)

Clause 34, line 55:

?box = crankset, ?item = crank arm, ?quantity = 2

- contains(crankset, crank arm, 2)

### inside(1, crankset, bolt, \[bolt\], 5)

Clause 35, line 61:

?box = crankset, ?item = bolt, ?quantity = 5

- contains(crankset, bolt, 5)

### needs(crankset, crank arm, 2)

Clause 37, line 73:

?box = crankset, ?part = crank arm, ?price = 17.8, ?n = 1, ?way = \[crank arm\], ?some = 2, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[2\], ?number = 2

- assembly(crankset)
- price(crank arm, 17.8)
- inside(1, crankset, crank arm, \[crank arm\], 2)
- every ?A for inside(?B, crankset, crank arm, ?C, ?A), ?quantity must be a number: \[2\]
- 2 = sum(\[2\])

### inside(1, crankset, crank arm, \[crank arm\], 2)

Clause 35, line 61:

?box = crankset, ?item = crank arm, ?quantity = 2

- contains(crankset, crank arm, 2)

### needs(crankset, chainring, 1)

Clause 37, line 73:

?box = crankset, ?part = chainring, ?price = 22.6, ?n = 1, ?way = \[chainring\], ?some = 1, ?quantity = ?A, ?m = ?B, ?any = ?C, `List0` = \[1\], ?number = 1

- assembly(crankset)
- price(chainring, 22.6)
- inside(1, crankset, chainring, \[chainring\], 1)
- every ?A for inside(?B, crankset, chainring, ?C, ?A), ?quantity must be a number: \[1\]
- 1 = sum(\[1\])

### inside(1, crankset, chainring, \[chainring\], 1)

Clause 35, line 61:

?box = crankset, ?item = chainring, ?quantity = 1

- contains(crankset, chainring, 1)

### inside(3, bicycle, bolt, \[drivetrain, crankset, bolt\], 5)

Clause 36, line 65:

?n = 2, ?box = bicycle, ?smaller = crankset, ?way = \[drivetrain, crankset\], ?quantity = 1, ?item = bolt, ?each = 5, ?next = 3, ?total = 5, `Joined0` = \[drivetrain, crankset, bolt\]

- inside(2, bicycle, crankset, \[drivetrain, crankset\], 1)
- contains(crankset, bolt, 5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 5
- ?quantity must be a number
- ?each must be a number
- 5 = 1 \* 5
- \[drivetrain, crankset, bolt\] = (...\[drivetrain, crankset\], bolt)

### question 2(bicycle, 625.3)

Clause 43, line 102:

?box = bicycle, ?cost = 625.3

- cost(bicycle, 625.3)

### cost(bicycle, 625.3)

Clause 38, line 80:

?box = bicycle, `Value0` = ?D, ?part = ?E, ?number = ?F, ?price = ?G, `List0` = \[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], ?cost = 625.3

- assembly(bicycle)
- every ?D for needs(bicycle, ?E, ?F), price(?E, ?G), ?number must be a number, ?price must be a number, ?D = ?F \* ?G: \[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\]
- 625.3 = sum(\[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\])

### 625.3 = sum(\[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\])

Clause 228:

`L` = \[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], `N` = 625.3

- md:added(\[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 0, none, 625.3)

### question 2(frame set, 273.65)

Clause 43, line 102:

?box = frame set, ?cost = 273.65

- cost(frame set, 273.65)

### cost(frame set, 273.65)

Clause 38, line 80:

?box = frame set, `Value0` = ?D, ?part = ?E, ?number = ?F, ?price = ?G, `List0` = \[189, 1.4, 64.5, 18.75\], ?cost = 273.65

- assembly(frame set)
- every ?D for needs(frame set, ?E, ?F), price(?E, ?G), ?number must be a number, ?price must be a number, ?D = ?F \* ?G: \[189, 1.4, 64.5, 18.75\]
- 273.65 = sum(\[189, 1.4, 64.5, 18.75\])

### 273.65 = sum(\[189, 1.4, 64.5, 18.75\])

Clause 228:

`L` = \[189, 1.4, 64.5, 18.75\], `N` = 273.65

- md:added(\[189, 1.4, 64.5, 18.75\], 0, none, 273.65)

### question 2(wheel, 104.98)

Clause 43, line 102:

?box = wheel, ?cost = 104.98

- cost(wheel, 104.98)

### cost(wheel, 104.98)

Clause 38, line 80:

?box = wheel, `Value0` = ?D, ?part = ?E, ?number = ?F, ?price = ?G, `List0` = \[14.4, 24.9, 31.2, 6.49, 27.99\], ?cost = 104.98

- assembly(wheel)
- every ?D for needs(wheel, ?E, ?F), price(?E, ?G), ?number must be a number, ?price must be a number, ?D = ?F \* ?G: \[14.4, 24.9, 31.2, 6.49, 27.99\]
- 104.98 = sum(\[14.4, 24.9, 31.2, 6.49, 27.99\])

### 104.98 = sum(\[14.4, 24.9, 31.2, 6.49, 27.99\])

Clause 228:

`L` = \[14.4, 24.9, 31.2, 6.49, 27.99\], `N` = 104.98

- md:added(\[14.4, 24.9, 31.2, 6.49, 27.99\], 0, none, 104.98)

### question 2(drivetrain, 106.7)

Clause 43, line 102:

?box = drivetrain, ?cost = 106.7

- cost(drivetrain, 106.7)

### cost(drivetrain, 106.7)

Clause 38, line 80:

?box = drivetrain, `Value0` = ?D, ?part = ?E, ?number = ?F, ?price = ?G, `List0` = \[1.75, 22.6, 24.8, 35.6, 21.95\], ?cost = 106.7

- assembly(drivetrain)
- every ?D for needs(drivetrain, ?E, ?F), price(?E, ?G), ?number must be a number, ?price must be a number, ?D = ?F \* ?G: \[1.75, 22.6, 24.8, 35.6, 21.95\]
- 106.7 = sum(\[1.75, 22.6, 24.8, 35.6, 21.95\])

### 106.7 = sum(\[1.75, 22.6, 24.8, 35.6, 21.95\])

Clause 228:

`L` = \[1.75, 22.6, 24.8, 35.6, 21.95\], `N` = 106.7

- md:added(\[1.75, 22.6, 24.8, 35.6, 21.95\], 0, none, 106.7)

### question 2(crankset, 59.95)

Clause 43, line 102:

?box = crankset, ?cost = 59.95

- cost(crankset, 59.95)

### cost(crankset, 59.95)

Clause 38, line 80:

?box = crankset, `Value0` = ?D, ?part = ?E, ?number = ?F, ?price = ?G, `List0` = \[1.75, 22.6, 35.6\], ?cost = 59.95

- assembly(crankset)
- every ?D for needs(crankset, ?E, ?F), price(?E, ?G), ?number must be a number, ?price must be a number, ?D = ?F \* ?G: \[1.75, 22.6, 35.6\]
- 59.95 = sum(\[1.75, 22.6, 35.6\])

### 59.95 = sum(\[1.75, 22.6, 35.6\])

Clause 228:

`L` = \[1.75, 22.6, 35.6\], `N` = 59.95

- md:added(\[1.75, 22.6, 35.6\], 0, none, 59.95)

### check 1 holds(bicycle, 625.3)

Clause 45, line 108:

?box = bicycle, ?cost = 625.3, ?value = ?H, ?item = ?I, `List0` = \[106.7, 34.99, 209.96, 273.65\], `Total0` = 625.3

- cost(bicycle, 625.3)
- every ?H for content(bicycle, ?I, ?H), ?value must be a number: \[106.7, 34.99, 209.96, 273.65\]
- 625.3 = sum(\[106.7, 34.99, 209.96, 273.65\])
- ?cost must be a number
- 625.3 = 625.3

### 625.3 = sum(\[106.7, 34.99, 209.96, 273.65\])

Clause 228:

`L` = \[106.7, 34.99, 209.96, 273.65\], `N` = 625.3

- md:added(\[106.7, 34.99, 209.96, 273.65\], 0, none, 625.3)

### check 1 holds(frame set, 273.65)

Clause 45, line 108:

?box = frame set, ?cost = 273.65, ?value = ?H, ?item = ?I, `List0` = \[189, 1.4, 64.5, 18.75\], `Total0` = 273.65

- cost(frame set, 273.65)
- every ?H for content(frame set, ?I, ?H), ?value must be a number: \[189, 1.4, 64.5, 18.75\]
- 273.65 = sum(\[189, 1.4, 64.5, 18.75\])
- ?cost must be a number
- 273.65 = 273.65

### check 1 holds(wheel, 104.98)

Clause 45, line 108:

?box = wheel, ?cost = 104.98, ?value = ?H, ?item = ?I, `List0` = \[14.4, 24.9, 31.2, 6.49, 27.99\], `Total0` = 104.98

- cost(wheel, 104.98)
- every ?H for content(wheel, ?I, ?H), ?value must be a number: \[14.4, 24.9, 31.2, 6.49, 27.99\]
- 104.98 = sum(\[14.4, 24.9, 31.2, 6.49, 27.99\])
- ?cost must be a number
- 104.98 = 104.98

### check 1 holds(drivetrain, 106.7)

Clause 45, line 108:

?box = drivetrain, ?cost = 106.7, ?value = ?H, ?item = ?I, `List0` = \[24.8, 21.95, 59.95\], `Total0` = 106.7

- cost(drivetrain, 106.7)
- every ?H for content(drivetrain, ?I, ?H), ?value must be a number: \[24.8, 21.95, 59.95\]
- 106.7 = sum(\[24.8, 21.95, 59.95\])
- ?cost must be a number
- 106.7 = 106.7

### 106.7 = sum(\[24.8, 21.95, 59.95\])

Clause 228:

`L` = \[24.8, 21.95, 59.95\], `N` = 106.7

- md:added(\[24.8, 21.95, 59.95\], 0, none, 106.7)

### check 1 holds(crankset, 59.95)

Clause 45, line 108:

?box = crankset, ?cost = 59.95, ?value = ?H, ?item = ?I, `List0` = \[1.75, 22.6, 35.6\], `Total0` = 59.95

- cost(crankset, 59.95)
- every ?H for content(crankset, ?I, ?H), ?value must be a number: \[1.75, 22.6, 35.6\]
- 59.95 = sum(\[1.75, 22.6, 35.6\])
- ?cost must be a number
- 59.95 = 59.95

### content(bicycle, saddle, 34.99)

Clause 39, line 87:

?box = bicycle, ?part = saddle, ?quantity = 1, ?price = 34.99, ?value = 34.99

- contains(bicycle, saddle, 1)
- price(saddle, 34.99)
- ?quantity must be a number
- ?price must be a number
- 34.99 = 1 \* 34.99

### content(frame set, frame, 189)

Clause 39, line 87:

?box = frame set, ?part = frame, ?quantity = 1, ?price = 189, ?value = 189

- contains(frame set, frame, 1)
- price(frame, 189)
- ?quantity must be a number
- ?price must be a number
- 189 = 1 \* 189

### content(frame set, fork, 64.5)

Clause 39, line 87:

?box = frame set, ?part = fork, ?quantity = 1, ?price = 64.5, ?value = 64.5

- contains(frame set, fork, 1)
- price(fork, 64.5)
- ?quantity must be a number
- ?price must be a number
- 64.5 = 1 \* 64.5

### content(frame set, headset, 18.75)

Clause 39, line 87:

?box = frame set, ?part = headset, ?quantity = 1, ?price = 18.75, ?value = 18.75

- contains(frame set, headset, 1)
- price(headset, 18.75)
- ?quantity must be a number
- ?price must be a number
- 18.75 = 1 \* 18.75

### content(frame set, bolt, 1.4)

Clause 39, line 87:

?box = frame set, ?part = bolt, ?quantity = 4, ?price = 0.35, ?value = 1.4

- contains(frame set, bolt, 4)
- price(bolt, 0.35)
- ?quantity must be a number
- ?price must be a number
- 1.4 = 4 \* 0.35

### content(wheel, rim, 24.9)

Clause 39, line 87:

?box = wheel, ?part = rim, ?quantity = 1, ?price = 24.9, ?value = 24.9

- contains(wheel, rim, 1)
- price(rim, 24.9)
- ?quantity must be a number
- ?price must be a number
- 24.9 = 1 \* 24.9

### content(wheel, hub, 31.2)

Clause 39, line 87:

?box = wheel, ?part = hub, ?quantity = 1, ?price = 31.2, ?value = 31.2

- contains(wheel, hub, 1)
- price(hub, 31.2)
- ?quantity must be a number
- ?price must be a number
- 31.2 = 1 \* 31.2

### content(wheel, spoke, 14.4)

Clause 39, line 87:

?box = wheel, ?part = spoke, ?quantity = 32, ?price = 0.45, ?value = 14.4

- contains(wheel, spoke, 32)
- price(spoke, 0.45)
- ?quantity must be a number
- ?price must be a number
- 14.4 = 32 \* 0.45

### content(wheel, tire, 27.99)

Clause 39, line 87:

?box = wheel, ?part = tire, ?quantity = 1, ?price = 27.99, ?value = 27.99

- contains(wheel, tire, 1)
- price(tire, 27.99)
- ?quantity must be a number
- ?price must be a number
- 27.99 = 1 \* 27.99

### content(wheel, tube, 6.49)

Clause 39, line 87:

?box = wheel, ?part = tube, ?quantity = 1, ?price = 6.49, ?value = 6.49

- contains(wheel, tube, 1)
- price(tube, 6.49)
- ?quantity must be a number
- ?price must be a number
- 6.49 = 1 \* 6.49

### content(drivetrain, chain, 21.95)

Clause 39, line 87:

?box = drivetrain, ?part = chain, ?quantity = 1, ?price = 21.95, ?value = 21.95

- contains(drivetrain, chain, 1)
- price(chain, 21.95)
- ?quantity must be a number
- ?price must be a number
- 21.95 = 1 \* 21.95

### content(drivetrain, pedal, 24.8)

Clause 39, line 87:

?box = drivetrain, ?part = pedal, ?quantity = 2, ?price = 12.4, ?value = 24.8

- contains(drivetrain, pedal, 2)
- price(pedal, 12.4)
- ?quantity must be a number
- ?price must be a number
- 24.8 = 2 \* 12.4

### content(crankset, crank arm, 35.6)

Clause 39, line 87:

?box = crankset, ?part = crank arm, ?quantity = 2, ?price = 17.8, ?value = 35.6

- contains(crankset, crank arm, 2)
- price(crank arm, 17.8)
- ?quantity must be a number
- ?price must be a number
- 35.6 = 2 \* 17.8

### content(crankset, chainring, 22.6)

Clause 39, line 87:

?box = crankset, ?part = chainring, ?quantity = 1, ?price = 22.6, ?value = 22.6

- contains(crankset, chainring, 1)
- price(chainring, 22.6)
- ?quantity must be a number
- ?price must be a number
- 22.6 = 1 \* 22.6

### content(crankset, bolt, 1.75)

Clause 39, line 87:

?box = crankset, ?part = bolt, ?quantity = 5, ?price = 0.35, ?value = 1.75

- contains(crankset, bolt, 5)
- price(bolt, 0.35)
- ?quantity must be a number
- ?price must be a number
- 1.75 = 5 \* 0.35

### content(bicycle, frame set, 273.65)

Clause 40, line 93:

?box = bicycle, ?smaller = frame set, ?quantity = 1, ?cost = 273.65, ?value = 273.65

- contains(bicycle, frame set, 1)
- cost(frame set, 273.65)
- ?quantity must be a number
- ?cost must be a number
- 273.65 = 1 \* 273.65

### content(bicycle, wheel, 209.96)

Clause 40, line 93:

?box = bicycle, ?smaller = wheel, ?quantity = 2, ?cost = 104.98, ?value = 209.96

- contains(bicycle, wheel, 2)
- cost(wheel, 104.98)
- ?quantity must be a number
- ?cost must be a number
- 209.96 = 2 \* 104.98

### content(bicycle, drivetrain, 106.7)

Clause 40, line 93:

?box = bicycle, ?smaller = drivetrain, ?quantity = 1, ?cost = 106.7, ?value = 106.7

- contains(bicycle, drivetrain, 1)
- cost(drivetrain, 106.7)
- ?quantity must be a number
- ?cost must be a number
- 106.7 = 1 \* 106.7

### content(drivetrain, crankset, 59.95)

Clause 40, line 93:

?box = drivetrain, ?smaller = crankset, ?quantity = 1, ?cost = 59.95, ?value = 59.95

- contains(drivetrain, crankset, 1)
- cost(crankset, 59.95)
- ?quantity must be a number
- ?cost must be a number
- 59.95 = 1 \* 59.95

## Derived facts

### question 1(?J, ?K)

- question 1(frame, 1)
- question 1(fork, 1)
- question 1(headset, 1)
- question 1(bolt, 9)
- question 1(rim, 2)
- question 1(hub, 2)
- question 1(spoke, 64)
- question 1(tire, 2)
- question 1(tube, 2)
- question 1(chain, 1)
- question 1(pedal, 2)
- question 1(crank arm, 2)
- question 1(chainring, 1)
- question 1(saddle, 1)

### needs(?J, ?K, ?L)

- needs(bicycle, frame, 1)
- needs(bicycle, fork, 1)
- needs(bicycle, headset, 1)
- needs(bicycle, bolt, 9)
- needs(bicycle, rim, 2)
- needs(bicycle, hub, 2)
- needs(bicycle, spoke, 64)
- needs(bicycle, tire, 2)
- needs(bicycle, tube, 2)
- needs(bicycle, chain, 1)
- needs(bicycle, pedal, 2)
- needs(bicycle, crank arm, 2)
- needs(bicycle, chainring, 1)
- needs(bicycle, saddle, 1)
- needs(frame set, frame, 1)
- needs(frame set, fork, 1)
- needs(frame set, headset, 1)
- needs(frame set, bolt, 4)
- needs(wheel, rim, 1)
- needs(wheel, hub, 1)
- needs(wheel, spoke, 32)
- needs(wheel, tire, 1)
- needs(wheel, tube, 1)
- needs(drivetrain, bolt, 5)
- needs(drivetrain, chain, 1)
- needs(drivetrain, pedal, 2)
- needs(drivetrain, crank arm, 2)
- needs(drivetrain, chainring, 1)
- needs(crankset, bolt, 5)
- needs(crankset, crank arm, 2)
- needs(crankset, chainring, 1)

### assembly(?J)

- assembly(bicycle)
- assembly(frame set)
- assembly(wheel)
- assembly(drivetrain)
- assembly(crankset)

### inside(?J, ?K, ?L, ?M, ?N)

- inside(1, bicycle, frame set, \[frame set\], 1)
- inside(1, bicycle, wheel, \[wheel\], 2)
- inside(1, bicycle, drivetrain, \[drivetrain\], 1)
- inside(1, bicycle, saddle, \[saddle\], 1)
- inside(1, frame set, frame, \[frame\], 1)
- inside(1, frame set, fork, \[fork\], 1)
- inside(1, frame set, headset, \[headset\], 1)
- inside(1, frame set, bolt, \[bolt\], 4)
- inside(1, wheel, rim, \[rim\], 1)
- inside(1, wheel, hub, \[hub\], 1)
- inside(1, wheel, spoke, \[spoke\], 32)
- inside(1, wheel, tire, \[tire\], 1)
- inside(1, wheel, tube, \[tube\], 1)
- inside(1, drivetrain, crankset, \[crankset\], 1)
- inside(1, drivetrain, chain, \[chain\], 1)
- inside(1, drivetrain, pedal, \[pedal\], 2)
- inside(1, crankset, crank arm, \[crank arm\], 2)
- inside(1, crankset, chainring, \[chainring\], 1)
- inside(1, crankset, bolt, \[bolt\], 5)
- inside(2, bicycle, frame, \[frame set, frame\], 1)
- inside(2, bicycle, fork, \[frame set, fork\], 1)
- inside(2, bicycle, headset, \[frame set, headset\], 1)
- inside(2, bicycle, bolt, \[frame set, bolt\], 4)
- inside(2, bicycle, rim, \[wheel, rim\], 2)
- inside(2, bicycle, hub, \[wheel, hub\], 2)
- inside(2, bicycle, spoke, \[wheel, spoke\], 64)
- inside(2, bicycle, tire, \[wheel, tire\], 2)
- inside(2, bicycle, tube, \[wheel, tube\], 2)
- inside(2, bicycle, crankset, \[drivetrain, crankset\], 1)
- inside(2, bicycle, chain, \[drivetrain, chain\], 1)
- inside(2, bicycle, pedal, \[drivetrain, pedal\], 2)
- inside(2, drivetrain, crank arm, \[crankset, crank arm\], 2)
- inside(2, drivetrain, chainring, \[crankset, chainring\], 1)
- inside(2, drivetrain, bolt, \[crankset, bolt\], 5)
- inside(3, bicycle, crank arm, \[drivetrain, crankset, crank arm\], 2)
- inside(3, bicycle, chainring, \[drivetrain, crankset, chainring\], 1)
- inside(3, bicycle, bolt, \[drivetrain, crankset, bolt\], 5)

### question 2(?J, ?K)

- question 2(bicycle, 625.3)
- question 2(frame set, 273.65)
- question 2(wheel, 104.98)
- question 2(drivetrain, 106.7)
- question 2(crankset, 59.95)

### cost(?J, ?K)

- cost(bicycle, 625.3)
- cost(frame set, 273.65)
- cost(wheel, 104.98)
- cost(drivetrain, 106.7)
- cost(crankset, 59.95)

### check 1 holds(?J, ?K)

- check 1 holds(bicycle, 625.3)
- check 1 holds(frame set, 273.65)
- check 1 holds(wheel, 104.98)
- check 1 holds(drivetrain, 106.7)
- check 1 holds(crankset, 59.95)

### content(?J, ?K, ?L)

- content(bicycle, saddle, 34.99)
- content(frame set, frame, 189)
- content(frame set, fork, 64.5)
- content(frame set, headset, 18.75)
- content(frame set, bolt, 1.4)
- content(wheel, rim, 24.9)
- content(wheel, hub, 31.2)
- content(wheel, spoke, 14.4)
- content(wheel, tire, 27.99)
- content(wheel, tube, 6.49)
- content(drivetrain, chain, 21.95)
- content(drivetrain, pedal, 24.8)
- content(crankset, crank arm, 35.6)
- content(crankset, chainring, 22.6)
- content(crankset, bolt, 1.75)
- content(bicycle, frame set, 273.65)
- content(bicycle, wheel, 209.96)
- content(bicycle, drivetrain, 106.7)
- content(drivetrain, crankset, 59.95)

### check 1 fails(?J, ?K)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(frame, 1)
- question 1(fork, 1)
- question 1(headset, 1)
- question 1(bolt, 9)
- question 1(rim, 2)
- question 1(hub, 2)
- question 1(spoke, 64)
- question 1(tire, 2)
- question 1(tube, 2)
- question 1(chain, 1)
- question 1(pedal, 2)
- question 1(crank arm, 2)
- question 1(chainring, 1)
- question 1(saddle, 1)

### needs(bicycle, ?C, ?D)

- needs(bicycle, frame, 1)
- needs(bicycle, fork, 1)
- needs(bicycle, headset, 1)
- needs(bicycle, bolt, 9)
- needs(bicycle, rim, 2)
- needs(bicycle, hub, 2)
- needs(bicycle, spoke, 64)
- needs(bicycle, tire, 2)
- needs(bicycle, tube, 2)
- needs(bicycle, chain, 1)
- needs(bicycle, pedal, 2)
- needs(bicycle, crank arm, 2)
- needs(bicycle, chainring, 1)
- needs(bicycle, saddle, 1)

### assembly(?E)

- assembly(bicycle)
- assembly(frame set)
- assembly(wheel)
- assembly(drivetrain)
- assembly(crankset)

### inside(?F, bicycle, frame, ?G, ?H)

- inside(2, bicycle, frame, \[frame set, frame\], 1)

### md:number(1)

Yes.

### md:sum(\[1\], ?I)

- md:sum(\[1\], 1)

### inside(?F, bicycle, fork, ?G, ?H)

- inside(2, bicycle, fork, \[frame set, fork\], 1)

### inside(?F, bicycle, headset, ?G, ?H)

- inside(2, bicycle, headset, \[frame set, headset\], 1)

### inside(?F, bicycle, bolt, ?G, ?H)

- inside(2, bicycle, bolt, \[frame set, bolt\], 4)
- inside(3, bicycle, bolt, \[drivetrain, crankset, bolt\], 5)

### md:number(4)

Yes.

### md:number(5)

Yes.

### md:sum(\[4, 5\], ?I)

- md:sum(\[4, 5\], 9)

### inside(?F, bicycle, rim, ?G, ?H)

- inside(2, bicycle, rim, \[wheel, rim\], 2)

### md:number(2)

Yes.

### md:sum(\[2\], ?I)

- md:sum(\[2\], 2)

### inside(?F, bicycle, hub, ?G, ?H)

- inside(2, bicycle, hub, \[wheel, hub\], 2)

### inside(?F, bicycle, spoke, ?G, ?H)

- inside(2, bicycle, spoke, \[wheel, spoke\], 64)

### md:number(64)

Yes.

### md:sum(\[64\], ?I)

- md:sum(\[64\], 64)

### inside(?F, bicycle, tire, ?G, ?H)

- inside(2, bicycle, tire, \[wheel, tire\], 2)

### inside(?F, bicycle, tube, ?G, ?H)

- inside(2, bicycle, tube, \[wheel, tube\], 2)

### inside(?F, bicycle, chain, ?G, ?H)

- inside(2, bicycle, chain, \[drivetrain, chain\], 1)

### inside(?F, bicycle, pedal, ?G, ?H)

- inside(2, bicycle, pedal, \[drivetrain, pedal\], 2)

### inside(?F, bicycle, crank arm, ?G, ?H)

- inside(3, bicycle, crank arm, \[drivetrain, crankset, crank arm\], 2)

### inside(?F, bicycle, chainring, ?G, ?H)

- inside(3, bicycle, chainring, \[drivetrain, crankset, chainring\], 1)

### inside(?F, bicycle, saddle, ?G, ?H)

- inside(1, bicycle, saddle, \[saddle\], 1)

### inside(?F, frame set, frame, ?G, ?H)

- inside(1, frame set, frame, \[frame\], 1)

### inside(?F, frame set, fork, ?G, ?H)

- inside(1, frame set, fork, \[fork\], 1)

### inside(?F, frame set, headset, ?G, ?H)

- inside(1, frame set, headset, \[headset\], 1)

### inside(?F, frame set, bolt, ?G, ?H)

- inside(1, frame set, bolt, \[bolt\], 4)

### md:sum(\[4\], ?I)

- md:sum(\[4\], 4)

### inside(?F, frame set, rim, ?G, ?H)

No answers.

### inside(?F, frame set, hub, ?G, ?H)

No answers.

### inside(?F, frame set, spoke, ?G, ?H)

No answers.

### inside(?F, frame set, tire, ?G, ?H)

No answers.

### inside(?F, frame set, tube, ?G, ?H)

No answers.

### inside(?F, frame set, chain, ?G, ?H)

No answers.

### inside(?F, frame set, pedal, ?G, ?H)

No answers.

### inside(?F, frame set, crank arm, ?G, ?H)

No answers.

### inside(?F, frame set, chainring, ?G, ?H)

No answers.

### inside(?F, frame set, saddle, ?G, ?H)

No answers.

### inside(?F, wheel, frame, ?G, ?H)

No answers.

### inside(?F, wheel, fork, ?G, ?H)

No answers.

### inside(?F, wheel, headset, ?G, ?H)

No answers.

### inside(?F, wheel, bolt, ?G, ?H)

No answers.

### inside(?F, wheel, rim, ?G, ?H)

- inside(1, wheel, rim, \[rim\], 1)

### inside(?F, wheel, hub, ?G, ?H)

- inside(1, wheel, hub, \[hub\], 1)

### inside(?F, wheel, spoke, ?G, ?H)

- inside(1, wheel, spoke, \[spoke\], 32)

### md:number(32)

Yes.

### md:sum(\[32\], ?I)

- md:sum(\[32\], 32)

### inside(?F, wheel, tire, ?G, ?H)

- inside(1, wheel, tire, \[tire\], 1)

### inside(?F, wheel, tube, ?G, ?H)

- inside(1, wheel, tube, \[tube\], 1)

### inside(?F, wheel, chain, ?G, ?H)

No answers.

### inside(?F, wheel, pedal, ?G, ?H)

No answers.

### inside(?F, wheel, crank arm, ?G, ?H)

No answers.

### inside(?F, wheel, chainring, ?G, ?H)

No answers.

### inside(?F, wheel, saddle, ?G, ?H)

No answers.

### inside(?F, drivetrain, frame, ?G, ?H)

No answers.

### inside(?F, drivetrain, fork, ?G, ?H)

No answers.

### inside(?F, drivetrain, headset, ?G, ?H)

No answers.

### inside(?F, drivetrain, bolt, ?G, ?H)

- inside(2, drivetrain, bolt, \[crankset, bolt\], 5)

### md:sum(\[5\], ?I)

- md:sum(\[5\], 5)

### inside(?F, drivetrain, rim, ?G, ?H)

No answers.

### inside(?F, drivetrain, hub, ?G, ?H)

No answers.

### inside(?F, drivetrain, spoke, ?G, ?H)

No answers.

### inside(?F, drivetrain, tire, ?G, ?H)

No answers.

### inside(?F, drivetrain, tube, ?G, ?H)

No answers.

### inside(?F, drivetrain, chain, ?G, ?H)

- inside(1, drivetrain, chain, \[chain\], 1)

### inside(?F, drivetrain, pedal, ?G, ?H)

- inside(1, drivetrain, pedal, \[pedal\], 2)

### inside(?F, drivetrain, crank arm, ?G, ?H)

- inside(2, drivetrain, crank arm, \[crankset, crank arm\], 2)

### inside(?F, drivetrain, chainring, ?G, ?H)

- inside(2, drivetrain, chainring, \[crankset, chainring\], 1)

### inside(?F, drivetrain, saddle, ?G, ?H)

No answers.

### inside(?F, crankset, frame, ?G, ?H)

No answers.

### inside(?F, crankset, fork, ?G, ?H)

No answers.

### inside(?F, crankset, headset, ?G, ?H)

No answers.

### inside(?F, crankset, bolt, ?G, ?H)

- inside(1, crankset, bolt, \[bolt\], 5)

### inside(?F, crankset, rim, ?G, ?H)

No answers.

### inside(?F, crankset, hub, ?G, ?H)

No answers.

### inside(?F, crankset, spoke, ?G, ?H)

No answers.

### inside(?F, crankset, tire, ?G, ?H)

No answers.

### inside(?F, crankset, tube, ?G, ?H)

No answers.

### inside(?F, crankset, chain, ?G, ?H)

No answers.

### inside(?F, crankset, pedal, ?G, ?H)

No answers.

### inside(?F, crankset, crank arm, ?G, ?H)

- inside(1, crankset, crank arm, \[crank arm\], 2)

### inside(?F, crankset, chainring, ?G, ?H)

- inside(1, crankset, chainring, \[chainring\], 1)

### inside(?F, crankset, saddle, ?G, ?H)

No answers.

### md:added(\[5\], 0, none, ?J)

- md:added(\[5\], 0, none, 5)

### md:run(sum, \[5\], ?K, ?L)

No answers.

### md:exactly(0, 5, ?M)

- md:exactly(0, 5, 5)

### md:added("\[\]", 5, none, ?N)

- md:added("\[\]", 5, none, 5)

### md:added(\[32\], 0, none, ?O)

- md:added(\[32\], 0, none, 32)

### md:run(sum, \[32\], ?P, ?Q)

No answers.

### md:exactly(0, 32, ?R)

- md:exactly(0, 32, 32)

### md:added("\[\]", 32, none, ?S)

- md:added("\[\]", 32, none, 32)

### md:added(\[4\], 0, none, ?T)

- md:added(\[4\], 0, none, 4)

### md:run(sum, \[4\], ?U, ?V)

No answers.

### md:exactly(0, 4, ?W)

- md:exactly(0, 4, 4)

### md:added("\[\]", 4, none, ?X)

- md:added("\[\]", 4, none, 4)

### md:added(\[64\], 0, none, ?Y)

- md:added(\[64\], 0, none, 64)

### md:run(sum, \[64\], ?Z, ?A1)

No answers.

### md:exactly(0, 64, ?B1)

- md:exactly(0, 64, 64)

### md:added("\[\]", 64, none, ?C1)

- md:added("\[\]", 64, none, 64)

### md:added(\[2\], 0, none, ?D1)

- md:added(\[2\], 0, none, 2)

### md:run(sum, \[2\], ?E1, ?F1)

No answers.

### md:exactly(0, 2, ?G1)

- md:exactly(0, 2, 2)

### md:added("\[\]", 2, none, ?H1)

- md:added("\[\]", 2, none, 2)

### md:added(\[4, 5\], 0, none, ?I1)

- md:added(\[4, 5\], 0, none, 9)

### md:run(sum, \[4, 5\], ?J1, ?K1)

No answers.

### md:added(\[5\], 4, none, ?L1)

- md:added(\[5\], 4, none, 9)

### md:exactly(4, 5, ?M1)

- md:exactly(4, 5, 9)

### md:added("\[\]", 9, none, ?N1)

- md:added("\[\]", 9, none, 9)

### md:added(\[1\], 0, none, ?O1)

- md:added(\[1\], 0, none, 1)

### md:run(sum, \[1\], ?P1, ?Q1)

No answers.

### md:exactly(0, 1, ?R1)

- md:exactly(0, 1, 1)

### md:added("\[\]", 1, none, ?S1)

- md:added("\[\]", 1, none, 1)

### inside(?T1, ?U1, ?V1, ?W1, ?X1)

- inside(1, bicycle, frame set, \[frame set\], 1)
- inside(1, bicycle, wheel, \[wheel\], 2)
- inside(1, bicycle, drivetrain, \[drivetrain\], 1)
- inside(1, bicycle, saddle, \[saddle\], 1)
- inside(1, frame set, frame, \[frame\], 1)
- inside(1, frame set, fork, \[fork\], 1)
- inside(1, frame set, headset, \[headset\], 1)
- inside(1, frame set, bolt, \[bolt\], 4)
- inside(1, wheel, rim, \[rim\], 1)
- inside(1, wheel, hub, \[hub\], 1)
- inside(1, wheel, spoke, \[spoke\], 32)
- inside(1, wheel, tire, \[tire\], 1)
- inside(1, wheel, tube, \[tube\], 1)
- inside(1, drivetrain, crankset, \[crankset\], 1)
- inside(1, drivetrain, chain, \[chain\], 1)
- inside(1, drivetrain, pedal, \[pedal\], 2)
- inside(1, crankset, crank arm, \[crank arm\], 2)
- inside(1, crankset, chainring, \[chainring\], 1)
- inside(1, crankset, bolt, \[bolt\], 5)
- inside(2, bicycle, frame, \[frame set, frame\], 1)
- inside(2, bicycle, fork, \[frame set, fork\], 1)
- inside(2, bicycle, headset, \[frame set, headset\], 1)
- inside(2, bicycle, bolt, \[frame set, bolt\], 4)
- inside(2, bicycle, rim, \[wheel, rim\], 2)
- inside(2, bicycle, hub, \[wheel, hub\], 2)
- inside(2, bicycle, spoke, \[wheel, spoke\], 64)
- inside(2, bicycle, tire, \[wheel, tire\], 2)
- inside(2, bicycle, tube, \[wheel, tube\], 2)
- inside(2, bicycle, crankset, \[drivetrain, crankset\], 1)
- inside(2, bicycle, chain, \[drivetrain, chain\], 1)
- inside(2, bicycle, pedal, \[drivetrain, pedal\], 2)
- inside(2, drivetrain, crank arm, \[crankset, crank arm\], 2)
- inside(2, drivetrain, chainring, \[crankset, chainring\], 1)
- inside(2, drivetrain, bolt, \[crankset, bolt\], 5)
- inside(3, bicycle, crank arm, \[drivetrain, crankset, crank arm\], 2)
- inside(3, bicycle, chainring, \[drivetrain, crankset, chainring\], 1)
- inside(3, bicycle, bolt, \[drivetrain, crankset, bolt\], 5)

### md:is(?Y1, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?Z1)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 5)

Yes.

### md:order(2, 5, ?A2)

- md:order(2, 5, "\<")

### md:srl\_compare(2, 5, ?B2)

- md:srl\_compare(2, 5, "\<")

### md:is(?C2, md:native(`mul(1, 1)`, \[1, 1\]))

- md:is(1, md:native(`mul(1, 1)`, \[1, 1\]))

### md:eval(md:native(`mul(1, 1)`, \[1, 1\]), ?D2)

- md:eval(md:native(`mul(1, 1)`, \[1, 1\]), 1)

### md:all\_native(\[1, 1\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:join(\[`all(['frame set'])`, `one('frame')`\], ?E2)

- md:join(\[`all(['frame set'])`, `one('frame')`\], \[frame set, frame\])

### md:list(\[frame set\])

Yes.

### md:join(\[`one('frame')`\], ?F2)

- md:join(\[`one('frame')`\], \[frame\])

### md:join("\[\]", ?G2)

- md:join("\[\]", "\[\]")

### md:append(\[frame set\], \[frame\], ?H2)

- md:append(\[frame set\], \[frame\], \[frame set, frame\])

### md:append("\[\]", \[frame\], ?I2)

- md:append("\[\]", \[frame\], \[frame\])

### md:join(\[`all(['frame set'])`, `one('fork')`\], ?E2)

- md:join(\[`all(['frame set'])`, `one('fork')`\], \[frame set, fork\])

### md:join(\[`one('fork')`\], ?J2)

- md:join(\[`one('fork')`\], \[fork\])

### md:append(\[frame set\], \[fork\], ?K2)

- md:append(\[frame set\], \[fork\], \[frame set, fork\])

### md:append("\[\]", \[fork\], ?L2)

- md:append("\[\]", \[fork\], \[fork\])

### md:join(\[`all(['frame set'])`, `one('headset')`\], ?E2)

- md:join(\[`all(['frame set'])`, `one('headset')`\], \[frame set, headset\])

### md:join(\[`one('headset')`\], ?M2)

- md:join(\[`one('headset')`\], \[headset\])

### md:append(\[frame set\], \[headset\], ?N2)

- md:append(\[frame set\], \[headset\], \[frame set, headset\])

### md:append("\[\]", \[headset\], ?O2)

- md:append("\[\]", \[headset\], \[headset\])

### md:is(?C2, md:native(`mul(1, 4)`, \[1, 4\]))

- md:is(4, md:native(`mul(1, 4)`, \[1, 4\]))

### md:eval(md:native(`mul(1, 4)`, \[1, 4\]), ?P2)

- md:eval(md:native(`mul(1, 4)`, \[1, 4\]), 4)

### md:all\_native(\[1, 4\])

Yes.

### md:join(\[`all(['frame set'])`, `one('bolt')`\], ?E2)

- md:join(\[`all(['frame set'])`, `one('bolt')`\], \[frame set, bolt\])

### md:join(\[`one('bolt')`\], ?Q2)

- md:join(\[`one('bolt')`\], \[bolt\])

### md:append(\[frame set\], \[bolt\], ?R2)

- md:append(\[frame set\], \[bolt\], \[frame set, bolt\])

### md:append("\[\]", \[bolt\], ?S2)

- md:append("\[\]", \[bolt\], \[bolt\])

### md:is(?C2, md:native(`mul(2, 1)`, \[2, 1\]))

- md:is(2, md:native(`mul(2, 1)`, \[2, 1\]))

### md:eval(md:native(`mul(2, 1)`, \[2, 1\]), ?T2)

- md:eval(md:native(`mul(2, 1)`, \[2, 1\]), 2)

### md:all\_native(\[2, 1\])

Yes.

### md:join(\[`all(['wheel'])`, `one('rim')`\], ?E2)

- md:join(\[`all(['wheel'])`, `one('rim')`\], \[wheel, rim\])

### md:list(\[wheel\])

Yes.

### md:join(\[`one('rim')`\], ?U2)

- md:join(\[`one('rim')`\], \[rim\])

### md:append(\[wheel\], \[rim\], ?V2)

- md:append(\[wheel\], \[rim\], \[wheel, rim\])

### md:append("\[\]", \[rim\], ?W2)

- md:append("\[\]", \[rim\], \[rim\])

### md:join(\[`all(['wheel'])`, `one('hub')`\], ?E2)

- md:join(\[`all(['wheel'])`, `one('hub')`\], \[wheel, hub\])

### md:join(\[`one('hub')`\], ?X2)

- md:join(\[`one('hub')`\], \[hub\])

### md:append(\[wheel\], \[hub\], ?Y2)

- md:append(\[wheel\], \[hub\], \[wheel, hub\])

### md:append("\[\]", \[hub\], ?Z2)

- md:append("\[\]", \[hub\], \[hub\])

### md:is(?C2, md:native(`mul(2, 32)`, \[2, 32\]))

- md:is(64, md:native(`mul(2, 32)`, \[2, 32\]))

### md:eval(md:native(`mul(2, 32)`, \[2, 32\]), ?A3)

- md:eval(md:native(`mul(2, 32)`, \[2, 32\]), 64)

### md:all\_native(\[2, 32\])

Yes.

### md:join(\[`all(['wheel'])`, `one('spoke')`\], ?E2)

- md:join(\[`all(['wheel'])`, `one('spoke')`\], \[wheel, spoke\])

### md:join(\[`one('spoke')`\], ?B3)

- md:join(\[`one('spoke')`\], \[spoke\])

### md:append(\[wheel\], \[spoke\], ?C3)

- md:append(\[wheel\], \[spoke\], \[wheel, spoke\])

### md:append("\[\]", \[spoke\], ?D3)

- md:append("\[\]", \[spoke\], \[spoke\])

### md:join(\[`all(['wheel'])`, `one('tire')`\], ?E2)

- md:join(\[`all(['wheel'])`, `one('tire')`\], \[wheel, tire\])

### md:join(\[`one('tire')`\], ?E3)

- md:join(\[`one('tire')`\], \[tire\])

### md:append(\[wheel\], \[tire\], ?F3)

- md:append(\[wheel\], \[tire\], \[wheel, tire\])

### md:append("\[\]", \[tire\], ?G3)

- md:append("\[\]", \[tire\], \[tire\])

### md:join(\[`all(['wheel'])`, `one('tube')`\], ?E2)

- md:join(\[`all(['wheel'])`, `one('tube')`\], \[wheel, tube\])

### md:join(\[`one('tube')`\], ?H3)

- md:join(\[`one('tube')`\], \[tube\])

### md:append(\[wheel\], \[tube\], ?I3)

- md:append(\[wheel\], \[tube\], \[wheel, tube\])

### md:append("\[\]", \[tube\], ?J3)

- md:append("\[\]", \[tube\], \[tube\])

### md:join(\[`all(['drivetrain'])`, `one('crankset')`\], ?E2)

- md:join(\[`all(['drivetrain'])`, `one('crankset')`\], \[drivetrain, crankset\])

### md:list(\[drivetrain\])

Yes.

### md:join(\[`one('crankset')`\], ?K3)

- md:join(\[`one('crankset')`\], \[crankset\])

### md:append(\[drivetrain\], \[crankset\], ?L3)

- md:append(\[drivetrain\], \[crankset\], \[drivetrain, crankset\])

### md:append("\[\]", \[crankset\], ?M3)

- md:append("\[\]", \[crankset\], \[crankset\])

### md:join(\[`all(['drivetrain'])`, `one('chain')`\], ?E2)

- md:join(\[`all(['drivetrain'])`, `one('chain')`\], \[drivetrain, chain\])

### md:join(\[`one('chain')`\], ?N3)

- md:join(\[`one('chain')`\], \[chain\])

### md:append(\[drivetrain\], \[chain\], ?O3)

- md:append(\[drivetrain\], \[chain\], \[drivetrain, chain\])

### md:append("\[\]", \[chain\], ?P3)

- md:append("\[\]", \[chain\], \[chain\])

### md:is(?C2, md:native(`mul(1, 2)`, \[1, 2\]))

- md:is(2, md:native(`mul(1, 2)`, \[1, 2\]))

### md:eval(md:native(`mul(1, 2)`, \[1, 2\]), ?Q3)

- md:eval(md:native(`mul(1, 2)`, \[1, 2\]), 2)

### md:all\_native(\[1, 2\])

Yes.

### md:join(\[`all(['drivetrain'])`, `one('pedal')`\], ?E2)

- md:join(\[`all(['drivetrain'])`, `one('pedal')`\], \[drivetrain, pedal\])

### md:join(\[`one('pedal')`\], ?R3)

- md:join(\[`one('pedal')`\], \[pedal\])

### md:append(\[drivetrain\], \[pedal\], ?S3)

- md:append(\[drivetrain\], \[pedal\], \[drivetrain, pedal\])

### md:append("\[\]", \[pedal\], ?T3)

- md:append("\[\]", \[pedal\], \[pedal\])

### md:join(\[`all(['crankset'])`, `one('crank arm')`\], ?E2)

- md:join(\[`all(['crankset'])`, `one('crank arm')`\], \[crankset, crank arm\])

### md:list(\[crankset\])

Yes.

### md:join(\[`one('crank arm')`\], ?U3)

- md:join(\[`one('crank arm')`\], \[crank arm\])

### md:append(\[crankset\], \[crank arm\], ?V3)

- md:append(\[crankset\], \[crank arm\], \[crankset, crank arm\])

### md:append("\[\]", \[crank arm\], ?W3)

- md:append("\[\]", \[crank arm\], \[crank arm\])

### md:join(\[`all(['crankset'])`, `one('chainring')`\], ?E2)

- md:join(\[`all(['crankset'])`, `one('chainring')`\], \[crankset, chainring\])

### md:join(\[`one('chainring')`\], ?X3)

- md:join(\[`one('chainring')`\], \[chainring\])

### md:append(\[crankset\], \[chainring\], ?Y3)

- md:append(\[crankset\], \[chainring\], \[crankset, chainring\])

### md:append("\[\]", \[chainring\], ?Z3)

- md:append("\[\]", \[chainring\], \[chainring\])

### md:is(?C2, md:native(`mul(1, 5)`, \[1, 5\]))

- md:is(5, md:native(`mul(1, 5)`, \[1, 5\]))

### md:eval(md:native(`mul(1, 5)`, \[1, 5\]), ?A4)

- md:eval(md:native(`mul(1, 5)`, \[1, 5\]), 5)

### md:all\_native(\[1, 5\])

Yes.

### md:join(\[`all(['crankset'])`, `one('bolt')`\], ?E2)

- md:join(\[`all(['crankset'])`, `one('bolt')`\], \[crankset, bolt\])

### md:append(\[crankset\], \[bolt\], ?B4)

- md:append(\[crankset\], \[bolt\], \[crankset, bolt\])

### md:is(?Y1, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?C4)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 5)

Yes.

### md:order(3, 5, ?D4)

- md:order(3, 5, "\<")

### md:srl\_compare(3, 5, ?E4)

- md:srl\_compare(3, 5, "\<")

### md:join(\[`all(['drivetrain', 'crankset'])`, `one('crank arm')`\], ?E2)

- md:join(\[`all(['drivetrain', 'crankset'])`, `one('crank arm')`\], \[drivetrain, crankset, crank arm\])

### md:list(\[drivetrain, crankset\])

Yes.

### md:append(\[drivetrain, crankset\], \[crank arm\], ?F4)

- md:append(\[drivetrain, crankset\], \[crank arm\], \[drivetrain, crankset, crank arm\])

### md:join(\[`all(['drivetrain', 'crankset'])`, `one('chainring')`\], ?E2)

- md:join(\[`all(['drivetrain', 'crankset'])`, `one('chainring')`\], \[drivetrain, crankset, chainring\])

### md:append(\[drivetrain, crankset\], \[chainring\], ?G4)

- md:append(\[drivetrain, crankset\], \[chainring\], \[drivetrain, crankset, chainring\])

### md:join(\[`all(['drivetrain', 'crankset'])`, `one('bolt')`\], ?E2)

- md:join(\[`all(['drivetrain', 'crankset'])`, `one('bolt')`\], \[drivetrain, crankset, bolt\])

### md:append(\[drivetrain, crankset\], \[bolt\], ?H4)

- md:append(\[drivetrain, crankset\], \[bolt\], \[drivetrain, crankset, bolt\])

### question 2(?I4, ?J4)

- question 2(bicycle, 625.3)
- question 2(frame set, 273.65)
- question 2(wheel, 104.98)
- question 2(drivetrain, 106.7)
- question 2(crankset, 59.95)

### cost(?K4, ?L4)

- cost(bicycle, 625.3)
- cost(frame set, 273.65)
- cost(wheel, 104.98)
- cost(drivetrain, 106.7)
- cost(crankset, 59.95)

### md:number(189)

Yes.

### md:is(?M4, md:native(`mul(1, 189)`, \[1, 189\]))

- md:is(189, md:native(`mul(1, 189)`, \[1, 189\]))

### md:eval(md:native(`mul(1, 189)`, \[1, 189\]), ?N4)

- md:eval(md:native(`mul(1, 189)`, \[1, 189\]), 189)

### md:all\_native(\[1, 189\])

Yes.

### md:number(64.5)

Yes.

### md:is(?M4, md:native(`mul(1, decimal(645, 1))`, \[1, 64.5\]))

- md:is(64.5, md:native(`mul(1, decimal(645, 1))`, \[1, 64.5\]))

### md:eval(md:native(`mul(1, decimal(645, 1))`, \[1, 64.5\]), ?O4)

- md:eval(md:native(`mul(1, decimal(645, 1))`, \[1, 64.5\]), 64.5)

### md:all\_native(\[1, 64.5\])

No.

### md:eval(`mul(1, decimal(645, 1))`, ?P4)

- md:eval(`mul(1, decimal(645, 1))`, 64.5)

### md:eval\_args(\[1, 64.5\], ?Q4)

- md:eval\_args(\[1, 64.5\], \[1, 64.5\])

### md:apply(mul, \[1, 64.5\], ?R4)

- md:apply(mul, \[1, 64.5\], 64.5)

### md:calculate(mul, \[1, 64.5\], ?S4)

- md:calculate(mul, \[1, 64.5\], 64.5)

### md:shortest(645, 1, ?T4)

- md:shortest(645, 1, 64.5)

### md:number(18.75)

Yes.

### md:is(?M4, md:native(`mul(1, decimal(1875, 2))`, \[1, 18.75\]))

- md:is(18.75, md:native(`mul(1, decimal(1875, 2))`, \[1, 18.75\]))

### md:eval(md:native(`mul(1, decimal(1875, 2))`, \[1, 18.75\]), ?U4)

- md:eval(md:native(`mul(1, decimal(1875, 2))`, \[1, 18.75\]), 18.75)

### md:all\_native(\[1, 18.75\])

No.

### md:eval(`mul(1, decimal(1875, 2))`, ?V4)

- md:eval(`mul(1, decimal(1875, 2))`, 18.75)

### md:eval\_args(\[1, 18.75\], ?W4)

- md:eval\_args(\[1, 18.75\], \[1, 18.75\])

### md:apply(mul, \[1, 18.75\], ?X4)

- md:apply(mul, \[1, 18.75\], 18.75)

### md:calculate(mul, \[1, 18.75\], ?Y4)

- md:calculate(mul, \[1, 18.75\], 18.75)

### md:shortest(1875, 2, ?Z4)

- md:shortest(1875, 2, 18.75)

### md:number(9)

Yes.

### md:number(0.35)

Yes.

### md:is(?M4, md:native(`mul(9, decimal(35, 2))`, \[9, 0.35\]))

- md:is(3.15, md:native(`mul(9, decimal(35, 2))`, \[9, 0.35\]))

### md:eval(md:native(`mul(9, decimal(35, 2))`, \[9, 0.35\]), ?A5)

- md:eval(md:native(`mul(9, decimal(35, 2))`, \[9, 0.35\]), 3.15)

### md:all\_native(\[9, 0.35\])

No.

### md:eval(`mul(9, decimal(35, 2))`, ?B5)

- md:eval(`mul(9, decimal(35, 2))`, 3.15)

### md:eval\_args(\[9, 0.35\], ?C5)

- md:eval\_args(\[9, 0.35\], \[9, 0.35\])

### md:apply(mul, \[9, 0.35\], ?D5)

- md:apply(mul, \[9, 0.35\], 3.15)

### md:calculate(mul, \[9, 0.35\], ?E5)

- md:calculate(mul, \[9, 0.35\], 3.15)

### md:shortest(315, 2, ?F5)

- md:shortest(315, 2, 3.15)

### md:number(24.9)

Yes.

### md:is(?M4, md:native(`mul(2, decimal(249, 1))`, \[2, 24.9\]))

- md:is(49.8, md:native(`mul(2, decimal(249, 1))`, \[2, 24.9\]))

### md:eval(md:native(`mul(2, decimal(249, 1))`, \[2, 24.9\]), ?G5)

- md:eval(md:native(`mul(2, decimal(249, 1))`, \[2, 24.9\]), 49.8)

### md:all\_native(\[2, 24.9\])

No.

### md:eval(`mul(2, decimal(249, 1))`, ?H5)

- md:eval(`mul(2, decimal(249, 1))`, 49.8)

### md:eval\_args(\[2, 24.9\], ?I5)

- md:eval\_args(\[2, 24.9\], \[2, 24.9\])

### md:apply(mul, \[2, 24.9\], ?J5)

- md:apply(mul, \[2, 24.9\], 49.8)

### md:calculate(mul, \[2, 24.9\], ?K5)

- md:calculate(mul, \[2, 24.9\], 49.8)

### md:shortest(498, 1, ?L5)

- md:shortest(498, 1, 49.8)

### md:number(31.2)

Yes.

### md:is(?M4, md:native(`mul(2, decimal(312, 1))`, \[2, 31.2\]))

- md:is(62.4, md:native(`mul(2, decimal(312, 1))`, \[2, 31.2\]))

### md:eval(md:native(`mul(2, decimal(312, 1))`, \[2, 31.2\]), ?M5)

- md:eval(md:native(`mul(2, decimal(312, 1))`, \[2, 31.2\]), 62.4)

### md:all\_native(\[2, 31.2\])

No.

### md:eval(`mul(2, decimal(312, 1))`, ?N5)

- md:eval(`mul(2, decimal(312, 1))`, 62.4)

### md:eval\_args(\[2, 31.2\], ?O5)

- md:eval\_args(\[2, 31.2\], \[2, 31.2\])

### md:apply(mul, \[2, 31.2\], ?P5)

- md:apply(mul, \[2, 31.2\], 62.4)

### md:calculate(mul, \[2, 31.2\], ?Q5)

- md:calculate(mul, \[2, 31.2\], 62.4)

### md:shortest(624, 1, ?R5)

- md:shortest(624, 1, 62.4)

### md:number(0.45)

Yes.

### md:is(?M4, md:native(`mul(64, decimal(45, 2))`, \[64, 0.45\]))

- md:is(28.8, md:native(`mul(64, decimal(45, 2))`, \[64, 0.45\]))

### md:eval(md:native(`mul(64, decimal(45, 2))`, \[64, 0.45\]), ?S5)

- md:eval(md:native(`mul(64, decimal(45, 2))`, \[64, 0.45\]), 28.8)

### md:all\_native(\[64, 0.45\])

No.

### md:eval(`mul(64, decimal(45, 2))`, ?T5)

- md:eval(`mul(64, decimal(45, 2))`, 28.8)

### md:eval\_args(\[64, 0.45\], ?U5)

- md:eval\_args(\[64, 0.45\], \[64, 0.45\])

### md:apply(mul, \[64, 0.45\], ?V5)

- md:apply(mul, \[64, 0.45\], 28.8)

### md:calculate(mul, \[64, 0.45\], ?W5)

- md:calculate(mul, \[64, 0.45\], 28.8)

### md:shortest(2880, 2, ?X5)

- md:shortest(2880, 2, 28.8)

### md:shortest(288, 1, ?Y5)

- md:shortest(288, 1, 28.8)

### md:number(27.99)

Yes.

### md:is(?M4, md:native(`mul(2, decimal(2799, 2))`, \[2, 27.99\]))

- md:is(55.98, md:native(`mul(2, decimal(2799, 2))`, \[2, 27.99\]))

### md:eval(md:native(`mul(2, decimal(2799, 2))`, \[2, 27.99\]), ?Z5)

- md:eval(md:native(`mul(2, decimal(2799, 2))`, \[2, 27.99\]), 55.98)

### md:all\_native(\[2, 27.99\])

No.

### md:eval(`mul(2, decimal(2799, 2))`, ?A6)

- md:eval(`mul(2, decimal(2799, 2))`, 55.98)

### md:eval\_args(\[2, 27.99\], ?B6)

- md:eval\_args(\[2, 27.99\], \[2, 27.99\])

### md:apply(mul, \[2, 27.99\], ?C6)

- md:apply(mul, \[2, 27.99\], 55.98)

### md:calculate(mul, \[2, 27.99\], ?D6)

- md:calculate(mul, \[2, 27.99\], 55.98)

### md:shortest(5598, 2, ?E6)

- md:shortest(5598, 2, 55.98)

### md:number(6.49)

Yes.

### md:is(?M4, md:native(`mul(2, decimal(649, 2))`, \[2, 6.49\]))

- md:is(12.98, md:native(`mul(2, decimal(649, 2))`, \[2, 6.49\]))

### md:eval(md:native(`mul(2, decimal(649, 2))`, \[2, 6.49\]), ?F6)

- md:eval(md:native(`mul(2, decimal(649, 2))`, \[2, 6.49\]), 12.98)

### md:all\_native(\[2, 6.49\])

No.

### md:eval(`mul(2, decimal(649, 2))`, ?G6)

- md:eval(`mul(2, decimal(649, 2))`, 12.98)

### md:eval\_args(\[2, 6.49\], ?H6)

- md:eval\_args(\[2, 6.49\], \[2, 6.49\])

### md:apply(mul, \[2, 6.49\], ?I6)

- md:apply(mul, \[2, 6.49\], 12.98)

### md:calculate(mul, \[2, 6.49\], ?J6)

- md:calculate(mul, \[2, 6.49\], 12.98)

### md:shortest(1298, 2, ?K6)

- md:shortest(1298, 2, 12.98)

### md:number(21.95)

Yes.

### md:is(?M4, md:native(`mul(1, decimal(2195, 2))`, \[1, 21.95\]))

- md:is(21.95, md:native(`mul(1, decimal(2195, 2))`, \[1, 21.95\]))

### md:eval(md:native(`mul(1, decimal(2195, 2))`, \[1, 21.95\]), ?L6)

- md:eval(md:native(`mul(1, decimal(2195, 2))`, \[1, 21.95\]), 21.95)

### md:all\_native(\[1, 21.95\])

No.

### md:eval(`mul(1, decimal(2195, 2))`, ?M6)

- md:eval(`mul(1, decimal(2195, 2))`, 21.95)

### md:eval\_args(\[1, 21.95\], ?N6)

- md:eval\_args(\[1, 21.95\], \[1, 21.95\])

### md:apply(mul, \[1, 21.95\], ?O6)

- md:apply(mul, \[1, 21.95\], 21.95)

### md:calculate(mul, \[1, 21.95\], ?P6)

- md:calculate(mul, \[1, 21.95\], 21.95)

### md:shortest(2195, 2, ?Q6)

- md:shortest(2195, 2, 21.95)

### md:number(12.4)

Yes.

### md:is(?M4, md:native(`mul(2, decimal(124, 1))`, \[2, 12.4\]))

- md:is(24.8, md:native(`mul(2, decimal(124, 1))`, \[2, 12.4\]))

### md:eval(md:native(`mul(2, decimal(124, 1))`, \[2, 12.4\]), ?R6)

- md:eval(md:native(`mul(2, decimal(124, 1))`, \[2, 12.4\]), 24.8)

### md:all\_native(\[2, 12.4\])

No.

### md:eval(`mul(2, decimal(124, 1))`, ?S6)

- md:eval(`mul(2, decimal(124, 1))`, 24.8)

### md:eval\_args(\[2, 12.4\], ?T6)

- md:eval\_args(\[2, 12.4\], \[2, 12.4\])

### md:apply(mul, \[2, 12.4\], ?U6)

- md:apply(mul, \[2, 12.4\], 24.8)

### md:calculate(mul, \[2, 12.4\], ?V6)

- md:calculate(mul, \[2, 12.4\], 24.8)

### md:shortest(248, 1, ?W6)

- md:shortest(248, 1, 24.8)

### md:number(17.8)

Yes.

### md:is(?M4, md:native(`mul(2, decimal(178, 1))`, \[2, 17.8\]))

- md:is(35.6, md:native(`mul(2, decimal(178, 1))`, \[2, 17.8\]))

### md:eval(md:native(`mul(2, decimal(178, 1))`, \[2, 17.8\]), ?X6)

- md:eval(md:native(`mul(2, decimal(178, 1))`, \[2, 17.8\]), 35.6)

### md:all\_native(\[2, 17.8\])

No.

### md:eval(`mul(2, decimal(178, 1))`, ?Y6)

- md:eval(`mul(2, decimal(178, 1))`, 35.6)

### md:eval\_args(\[2, 17.8\], ?Z6)

- md:eval\_args(\[2, 17.8\], \[2, 17.8\])

### md:apply(mul, \[2, 17.8\], ?A7)

- md:apply(mul, \[2, 17.8\], 35.6)

### md:calculate(mul, \[2, 17.8\], ?B7)

- md:calculate(mul, \[2, 17.8\], 35.6)

### md:shortest(356, 1, ?C7)

- md:shortest(356, 1, 35.6)

### md:number(22.6)

Yes.

### md:is(?M4, md:native(`mul(1, decimal(226, 1))`, \[1, 22.6\]))

- md:is(22.6, md:native(`mul(1, decimal(226, 1))`, \[1, 22.6\]))

### md:eval(md:native(`mul(1, decimal(226, 1))`, \[1, 22.6\]), ?D7)

- md:eval(md:native(`mul(1, decimal(226, 1))`, \[1, 22.6\]), 22.6)

### md:all\_native(\[1, 22.6\])

No.

### md:eval(`mul(1, decimal(226, 1))`, ?E7)

- md:eval(`mul(1, decimal(226, 1))`, 22.6)

### md:eval\_args(\[1, 22.6\], ?F7)

- md:eval\_args(\[1, 22.6\], \[1, 22.6\])

### md:apply(mul, \[1, 22.6\], ?G7)

- md:apply(mul, \[1, 22.6\], 22.6)

### md:calculate(mul, \[1, 22.6\], ?H7)

- md:calculate(mul, \[1, 22.6\], 22.6)

### md:shortest(226, 1, ?I7)

- md:shortest(226, 1, 22.6)

### md:number(34.99)

Yes.

### md:is(?M4, md:native(`mul(1, decimal(3499, 2))`, \[1, 34.99\]))

- md:is(34.99, md:native(`mul(1, decimal(3499, 2))`, \[1, 34.99\]))

### md:eval(md:native(`mul(1, decimal(3499, 2))`, \[1, 34.99\]), ?J7)

- md:eval(md:native(`mul(1, decimal(3499, 2))`, \[1, 34.99\]), 34.99)

### md:all\_native(\[1, 34.99\])

No.

### md:eval(`mul(1, decimal(3499, 2))`, ?K7)

- md:eval(`mul(1, decimal(3499, 2))`, 34.99)

### md:eval\_args(\[1, 34.99\], ?L7)

- md:eval\_args(\[1, 34.99\], \[1, 34.99\])

### md:apply(mul, \[1, 34.99\], ?M7)

- md:apply(mul, \[1, 34.99\], 34.99)

### md:calculate(mul, \[1, 34.99\], ?N7)

- md:calculate(mul, \[1, 34.99\], 34.99)

### md:shortest(3499, 2, ?O7)

- md:shortest(3499, 2, 34.99)

### md:sum(\[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], ?P7)

- md:sum(\[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 625.3)

### needs(frame set, ?Q7, ?R7)

- needs(frame set, frame, 1)
- needs(frame set, fork, 1)
- needs(frame set, headset, 1)
- needs(frame set, bolt, 4)

### md:is(?M4, md:native(`mul(4, decimal(35, 2))`, \[4, 0.35\]))

- md:is(1.4, md:native(`mul(4, decimal(35, 2))`, \[4, 0.35\]))

### md:eval(md:native(`mul(4, decimal(35, 2))`, \[4, 0.35\]), ?S7)

- md:eval(md:native(`mul(4, decimal(35, 2))`, \[4, 0.35\]), 1.4)

### md:all\_native(\[4, 0.35\])

No.

### md:eval(`mul(4, decimal(35, 2))`, ?T7)

- md:eval(`mul(4, decimal(35, 2))`, 1.4)

### md:eval\_args(\[4, 0.35\], ?U7)

- md:eval\_args(\[4, 0.35\], \[4, 0.35\])

### md:apply(mul, \[4, 0.35\], ?V7)

- md:apply(mul, \[4, 0.35\], 1.4)

### md:calculate(mul, \[4, 0.35\], ?W7)

- md:calculate(mul, \[4, 0.35\], 1.4)

### md:shortest(140, 2, ?X7)

- md:shortest(140, 2, 1.4)

### md:shortest(14, 1, ?Y7)

- md:shortest(14, 1, 1.4)

### md:sum(\[189, 1.4, 64.5, 18.75\], ?P7)

- md:sum(\[189, 1.4, 64.5, 18.75\], 273.65)

### needs(wheel, ?Q7, ?R7)

- needs(wheel, rim, 1)
- needs(wheel, hub, 1)
- needs(wheel, spoke, 32)
- needs(wheel, tire, 1)
- needs(wheel, tube, 1)

### md:is(?M4, md:native(`mul(1, decimal(249, 1))`, \[1, 24.9\]))

- md:is(24.9, md:native(`mul(1, decimal(249, 1))`, \[1, 24.9\]))

### md:eval(md:native(`mul(1, decimal(249, 1))`, \[1, 24.9\]), ?Z7)

- md:eval(md:native(`mul(1, decimal(249, 1))`, \[1, 24.9\]), 24.9)

### md:all\_native(\[1, 24.9\])

No.

### md:eval(`mul(1, decimal(249, 1))`, ?A8)

- md:eval(`mul(1, decimal(249, 1))`, 24.9)

### md:eval\_args(\[1, 24.9\], ?B8)

- md:eval\_args(\[1, 24.9\], \[1, 24.9\])

### md:apply(mul, \[1, 24.9\], ?C8)

- md:apply(mul, \[1, 24.9\], 24.9)

### md:calculate(mul, \[1, 24.9\], ?D8)

- md:calculate(mul, \[1, 24.9\], 24.9)

### md:shortest(249, 1, ?E8)

- md:shortest(249, 1, 24.9)

### md:is(?M4, md:native(`mul(1, decimal(312, 1))`, \[1, 31.2\]))

- md:is(31.2, md:native(`mul(1, decimal(312, 1))`, \[1, 31.2\]))

### md:eval(md:native(`mul(1, decimal(312, 1))`, \[1, 31.2\]), ?F8)

- md:eval(md:native(`mul(1, decimal(312, 1))`, \[1, 31.2\]), 31.2)

### md:all\_native(\[1, 31.2\])

No.

### md:eval(`mul(1, decimal(312, 1))`, ?G8)

- md:eval(`mul(1, decimal(312, 1))`, 31.2)

### md:eval\_args(\[1, 31.2\], ?H8)

- md:eval\_args(\[1, 31.2\], \[1, 31.2\])

### md:apply(mul, \[1, 31.2\], ?I8)

- md:apply(mul, \[1, 31.2\], 31.2)

### md:calculate(mul, \[1, 31.2\], ?J8)

- md:calculate(mul, \[1, 31.2\], 31.2)

### md:shortest(312, 1, ?K8)

- md:shortest(312, 1, 31.2)

### md:is(?M4, md:native(`mul(32, decimal(45, 2))`, \[32, 0.45\]))

- md:is(14.4, md:native(`mul(32, decimal(45, 2))`, \[32, 0.45\]))

### md:eval(md:native(`mul(32, decimal(45, 2))`, \[32, 0.45\]), ?L8)

- md:eval(md:native(`mul(32, decimal(45, 2))`, \[32, 0.45\]), 14.4)

### md:all\_native(\[32, 0.45\])

No.

### md:eval(`mul(32, decimal(45, 2))`, ?M8)

- md:eval(`mul(32, decimal(45, 2))`, 14.4)

### md:eval\_args(\[32, 0.45\], ?N8)

- md:eval\_args(\[32, 0.45\], \[32, 0.45\])

### md:apply(mul, \[32, 0.45\], ?O8)

- md:apply(mul, \[32, 0.45\], 14.4)

### md:calculate(mul, \[32, 0.45\], ?P8)

- md:calculate(mul, \[32, 0.45\], 14.4)

### md:shortest(1440, 2, ?Q8)

- md:shortest(1440, 2, 14.4)

### md:shortest(144, 1, ?R8)

- md:shortest(144, 1, 14.4)

### md:is(?M4, md:native(`mul(1, decimal(2799, 2))`, \[1, 27.99\]))

- md:is(27.99, md:native(`mul(1, decimal(2799, 2))`, \[1, 27.99\]))

### md:eval(md:native(`mul(1, decimal(2799, 2))`, \[1, 27.99\]), ?S8)

- md:eval(md:native(`mul(1, decimal(2799, 2))`, \[1, 27.99\]), 27.99)

### md:all\_native(\[1, 27.99\])

No.

### md:eval(`mul(1, decimal(2799, 2))`, ?T8)

- md:eval(`mul(1, decimal(2799, 2))`, 27.99)

### md:eval\_args(\[1, 27.99\], ?U8)

- md:eval\_args(\[1, 27.99\], \[1, 27.99\])

### md:apply(mul, \[1, 27.99\], ?V8)

- md:apply(mul, \[1, 27.99\], 27.99)

### md:calculate(mul, \[1, 27.99\], ?W8)

- md:calculate(mul, \[1, 27.99\], 27.99)

### md:shortest(2799, 2, ?X8)

- md:shortest(2799, 2, 27.99)

### md:is(?M4, md:native(`mul(1, decimal(649, 2))`, \[1, 6.49\]))

- md:is(6.49, md:native(`mul(1, decimal(649, 2))`, \[1, 6.49\]))

### md:eval(md:native(`mul(1, decimal(649, 2))`, \[1, 6.49\]), ?Y8)

- md:eval(md:native(`mul(1, decimal(649, 2))`, \[1, 6.49\]), 6.49)

### md:all\_native(\[1, 6.49\])

No.

### md:eval(`mul(1, decimal(649, 2))`, ?Z8)

- md:eval(`mul(1, decimal(649, 2))`, 6.49)

### md:eval\_args(\[1, 6.49\], ?A9)

- md:eval\_args(\[1, 6.49\], \[1, 6.49\])

### md:apply(mul, \[1, 6.49\], ?B9)

- md:apply(mul, \[1, 6.49\], 6.49)

### md:calculate(mul, \[1, 6.49\], ?C9)

- md:calculate(mul, \[1, 6.49\], 6.49)

### md:shortest(649, 2, ?D9)

- md:shortest(649, 2, 6.49)

### md:sum(\[14.4, 24.9, 31.2, 6.49, 27.99\], ?P7)

- md:sum(\[14.4, 24.9, 31.2, 6.49, 27.99\], 104.98)

### needs(drivetrain, ?Q7, ?R7)

- needs(drivetrain, bolt, 5)
- needs(drivetrain, chain, 1)
- needs(drivetrain, pedal, 2)
- needs(drivetrain, crank arm, 2)
- needs(drivetrain, chainring, 1)

### md:is(?M4, md:native(`mul(5, decimal(35, 2))`, \[5, 0.35\]))

- md:is(1.75, md:native(`mul(5, decimal(35, 2))`, \[5, 0.35\]))

### md:eval(md:native(`mul(5, decimal(35, 2))`, \[5, 0.35\]), ?E9)

- md:eval(md:native(`mul(5, decimal(35, 2))`, \[5, 0.35\]), 1.75)

### md:all\_native(\[5, 0.35\])

No.

### md:eval(`mul(5, decimal(35, 2))`, ?F9)

- md:eval(`mul(5, decimal(35, 2))`, 1.75)

### md:eval\_args(\[5, 0.35\], ?G9)

- md:eval\_args(\[5, 0.35\], \[5, 0.35\])

### md:apply(mul, \[5, 0.35\], ?H9)

- md:apply(mul, \[5, 0.35\], 1.75)

### md:calculate(mul, \[5, 0.35\], ?I9)

- md:calculate(mul, \[5, 0.35\], 1.75)

### md:shortest(175, 2, ?J9)

- md:shortest(175, 2, 1.75)

### md:sum(\[1.75, 22.6, 24.8, 35.6, 21.95\], ?P7)

- md:sum(\[1.75, 22.6, 24.8, 35.6, 21.95\], 106.7)

### needs(crankset, ?Q7, ?R7)

- needs(crankset, bolt, 5)
- needs(crankset, crank arm, 2)
- needs(crankset, chainring, 1)

### md:sum(\[1.75, 22.6, 35.6\], ?P7)

- md:sum(\[1.75, 22.6, 35.6\], 59.95)

### md:added(\[1.75, 22.6, 35.6\], 0, none, ?K9)

- md:added(\[1.75, 22.6, 35.6\], 0, none, 59.95)

### md:run(sum, \[1.75, 22.6, 35.6\], ?L9, ?M9)

No answers.

### md:number(1.75)

Yes.

### md:exactly(0, 1.75, ?N9)

- md:exactly(0, 1.75, 1.75)

### md:calculate(add, \[0, 1.75\], ?O9)

- md:calculate(add, \[0, 1.75\], 1.75)

### md:added(\[22.6, 35.6\], 1.75, none, ?P9)

- md:added(\[22.6, 35.6\], 1.75, none, 59.95)

### md:run(sum, \[22.6, 35.6\], ?Q9, ?R9)

No answers.

### md:exactly(1.75, 22.6, ?S9)

- md:exactly(1.75, 22.6, 24.35)

### md:calculate(add, \[1.75, 22.6\], ?T9)

- md:calculate(add, \[1.75, 22.6\], 24.35)

### md:shortest(2435, 2, ?U9)

- md:shortest(2435, 2, 24.35)

### md:added(\[35.6\], 24.35, none, ?V9)

- md:added(\[35.6\], 24.35, none, 59.95)

### md:run(sum, \[35.6\], ?W9, ?X9)

No answers.

### md:number(35.6)

Yes.

### md:exactly(24.35, 35.6, ?Y9)

- md:exactly(24.35, 35.6, 59.95)

### md:calculate(add, \[24.35, 35.6\], ?Z9)

- md:calculate(add, \[24.35, 35.6\], 59.95)

### md:shortest(5995, 2, ?A10)

- md:shortest(5995, 2, 59.95)

### md:added("\[\]", 59.95, none, ?B10)

- md:added("\[\]", 59.95, none, 59.95)

### md:added(\[1.75, 22.6, 24.8, 35.6, 21.95\], 0, none, ?C10)

- md:added(\[1.75, 22.6, 24.8, 35.6, 21.95\], 0, none, 106.7)

### md:run(sum, \[1.75, 22.6, 24.8, 35.6, 21.95\], ?D10, ?E10)

No answers.

### md:added(\[22.6, 24.8, 35.6, 21.95\], 1.75, none, ?F10)

- md:added(\[22.6, 24.8, 35.6, 21.95\], 1.75, none, 106.7)

### md:run(sum, \[22.6, 24.8, 35.6, 21.95\], ?G10, ?H10)

No answers.

### md:added(\[24.8, 35.6, 21.95\], 24.35, none, ?I10)

- md:added(\[24.8, 35.6, 21.95\], 24.35, none, 106.7)

### md:run(sum, \[24.8, 35.6, 21.95\], ?J10, ?K10)

No answers.

### md:number(24.8)

Yes.

### md:exactly(24.35, 24.8, ?L10)

- md:exactly(24.35, 24.8, 49.15)

### md:calculate(add, \[24.35, 24.8\], ?M10)

- md:calculate(add, \[24.35, 24.8\], 49.15)

### md:shortest(4915, 2, ?N10)

- md:shortest(4915, 2, 49.15)

### md:added(\[35.6, 21.95\], 49.15, none, ?O10)

- md:added(\[35.6, 21.95\], 49.15, none, 106.7)

### md:run(sum, \[35.6, 21.95\], ?P10, ?Q10)

No answers.

### md:exactly(49.15, 35.6, ?R10)

- md:exactly(49.15, 35.6, 84.75)

### md:calculate(add, \[49.15, 35.6\], ?S10)

- md:calculate(add, \[49.15, 35.6\], 84.75)

### md:shortest(8475, 2, ?T10)

- md:shortest(8475, 2, 84.75)

### md:added(\[21.95\], 84.75, none, ?U10)

- md:added(\[21.95\], 84.75, none, 106.7)

### md:run(sum, \[21.95\], ?V10, ?W10)

No answers.

### md:exactly(84.75, 21.95, ?X10)

- md:exactly(84.75, 21.95, 106.7)

### md:calculate(add, \[84.75, 21.95\], ?Y10)

- md:calculate(add, \[84.75, 21.95\], 106.7)

### md:shortest(10670, 2, ?Z10)

- md:shortest(10670, 2, 106.7)

### md:shortest(1067, 1, ?A11)

- md:shortest(1067, 1, 106.7)

### md:added("\[\]", 106.7, none, ?B11)

- md:added("\[\]", 106.7, none, 106.7)

### md:added(\[14.4, 24.9, 31.2, 6.49, 27.99\], 0, none, ?C11)

- md:added(\[14.4, 24.9, 31.2, 6.49, 27.99\], 0, none, 104.98)

### md:run(sum, \[14.4, 24.9, 31.2, 6.49, 27.99\], ?D11, ?E11)

No answers.

### md:number(14.4)

Yes.

### md:exactly(0, 14.4, ?F11)

- md:exactly(0, 14.4, 14.4)

### md:calculate(add, \[0, 14.4\], ?G11)

- md:calculate(add, \[0, 14.4\], 14.4)

### md:added(\[24.9, 31.2, 6.49, 27.99\], 14.4, none, ?H11)

- md:added(\[24.9, 31.2, 6.49, 27.99\], 14.4, none, 104.98)

### md:run(sum, \[24.9, 31.2, 6.49, 27.99\], ?I11, ?J11)

No answers.

### md:exactly(14.4, 24.9, ?K11)

- md:exactly(14.4, 24.9, 39.3)

### md:calculate(add, \[14.4, 24.9\], ?L11)

- md:calculate(add, \[14.4, 24.9\], 39.3)

### md:shortest(393, 1, ?M11)

- md:shortest(393, 1, 39.3)

### md:added(\[31.2, 6.49, 27.99\], 39.3, none, ?N11)

- md:added(\[31.2, 6.49, 27.99\], 39.3, none, 104.98)

### md:run(sum, \[31.2, 6.49, 27.99\], ?O11, ?P11)

No answers.

### md:exactly(39.3, 31.2, ?Q11)

- md:exactly(39.3, 31.2, 70.5)

### md:calculate(add, \[39.3, 31.2\], ?R11)

- md:calculate(add, \[39.3, 31.2\], 70.5)

### md:shortest(705, 1, ?S11)

- md:shortest(705, 1, 70.5)

### md:added(\[6.49, 27.99\], 70.5, none, ?T11)

- md:added(\[6.49, 27.99\], 70.5, none, 104.98)

### md:run(sum, \[6.49, 27.99\], ?U11, ?V11)

No answers.

### md:exactly(70.5, 6.49, ?W11)

- md:exactly(70.5, 6.49, 76.99)

### md:calculate(add, \[70.5, 6.49\], ?X11)

- md:calculate(add, \[70.5, 6.49\], 76.99)

### md:shortest(7699, 2, ?Y11)

- md:shortest(7699, 2, 76.99)

### md:added(\[27.99\], 76.99, none, ?Z11)

- md:added(\[27.99\], 76.99, none, 104.98)

### md:run(sum, \[27.99\], ?A12, ?B12)

No answers.

### md:exactly(76.99, 27.99, ?C12)

- md:exactly(76.99, 27.99, 104.98)

### md:calculate(add, \[76.99, 27.99\], ?D12)

- md:calculate(add, \[76.99, 27.99\], 104.98)

### md:shortest(10498, 2, ?E12)

- md:shortest(10498, 2, 104.98)

### md:added("\[\]", 104.98, none, ?F12)

- md:added("\[\]", 104.98, none, 104.98)

### md:added(\[189, 1.4, 64.5, 18.75\], 0, none, ?G12)

- md:added(\[189, 1.4, 64.5, 18.75\], 0, none, 273.65)

### md:run(sum, \[189, 1.4, 64.5, 18.75\], ?H12, ?I12)

No answers.

### md:exactly(0, 189, ?J12)

- md:exactly(0, 189, 189)

### md:added(\[1.4, 64.5, 18.75\], 189, none, ?K12)

- md:added(\[1.4, 64.5, 18.75\], 189, none, 273.65)

### md:run(sum, \[1.4, 64.5, 18.75\], ?L12, ?M12)

No answers.

### md:number(1.4)

Yes.

### md:exactly(189, 1.4, ?N12)

- md:exactly(189, 1.4, 190.4)

### md:calculate(add, \[189, 1.4\], ?O12)

- md:calculate(add, \[189, 1.4\], 190.4)

### md:shortest(1904, 1, ?P12)

- md:shortest(1904, 1, 190.4)

### md:added(\[64.5, 18.75\], 190.4, none, ?Q12)

- md:added(\[64.5, 18.75\], 190.4, none, 273.65)

### md:run(sum, \[64.5, 18.75\], ?R12, ?S12)

No answers.

### md:exactly(190.4, 64.5, ?T12)

- md:exactly(190.4, 64.5, 254.9)

### md:calculate(add, \[190.4, 64.5\], ?U12)

- md:calculate(add, \[190.4, 64.5\], 254.9)

### md:shortest(2549, 1, ?V12)

- md:shortest(2549, 1, 254.9)

### md:added(\[18.75\], 254.9, none, ?W12)

- md:added(\[18.75\], 254.9, none, 273.65)

### md:run(sum, \[18.75\], ?X12, ?Y12)

No answers.

### md:exactly(254.9, 18.75, ?Z12)

- md:exactly(254.9, 18.75, 273.65)

### md:calculate(add, \[254.9, 18.75\], ?A13)

- md:calculate(add, \[254.9, 18.75\], 273.65)

### md:shortest(27365, 2, ?B13)

- md:shortest(27365, 2, 273.65)

### md:added("\[\]", 273.65, none, ?C13)

- md:added("\[\]", 273.65, none, 273.65)

### md:added(\[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 0, none, ?D13)

- md:added(\[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 0, none, 625.3)

### md:run(sum, \[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], ?E13, ?F13)

No answers.

### md:added(\[22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 189, none, ?G13)

- md:added(\[22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 189, none, 625.3)

### md:run(sum, \[22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], ?H13, ?I13)

No answers.

### md:exactly(189, 22.6, ?J13)

- md:exactly(189, 22.6, 211.6)

### md:calculate(add, \[189, 22.6\], ?K13)

- md:calculate(add, \[189, 22.6\], 211.6)

### md:shortest(2116, 1, ?L13)

- md:shortest(2116, 1, 211.6)

### md:added(\[24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 211.6, none, ?M13)

- md:added(\[24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 211.6, none, 625.3)

### md:run(sum, \[24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], ?N13, ?O13)

No answers.

### md:exactly(211.6, 24.8, ?P13)

- md:exactly(211.6, 24.8, 236.4)

### md:calculate(add, \[211.6, 24.8\], ?Q13)

- md:calculate(add, \[211.6, 24.8\], 236.4)

### md:shortest(2364, 1, ?R13)

- md:shortest(2364, 1, 236.4)

### md:added(\[28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 236.4, none, ?S13)

- md:added(\[28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 236.4, none, 625.3)

### md:run(sum, \[28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], ?T13, ?U13)

No answers.

### md:number(28.8)

Yes.

### md:exactly(236.4, 28.8, ?V13)

- md:exactly(236.4, 28.8, 265.2)

### md:calculate(add, \[236.4, 28.8\], ?W13)

- md:calculate(add, \[236.4, 28.8\], 265.2)

### md:shortest(2652, 1, ?X13)

- md:shortest(2652, 1, 265.2)

### md:added(\[3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 265.2, none, ?Y13)

- md:added(\[3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 265.2, none, 625.3)

### md:run(sum, \[3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], ?Z13, ?A14)

No answers.

### md:number(3.15)

Yes.

### md:exactly(265.2, 3.15, ?B14)

- md:exactly(265.2, 3.15, 268.35)

### md:calculate(add, \[265.2, 3.15\], ?C14)

- md:calculate(add, \[265.2, 3.15\], 268.35)

### md:shortest(26835, 2, ?D14)

- md:shortest(26835, 2, 268.35)

### md:added(\[35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 268.35, none, ?E14)

- md:added(\[35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 268.35, none, 625.3)

### md:run(sum, \[35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], ?F14, ?G14)

No answers.

### md:exactly(268.35, 35.6, ?H14)

- md:exactly(268.35, 35.6, 303.95)

### md:calculate(add, \[268.35, 35.6\], ?I14)

- md:calculate(add, \[268.35, 35.6\], 303.95)

### md:shortest(30395, 2, ?J14)

- md:shortest(30395, 2, 303.95)

### md:added(\[49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 303.95, none, ?K14)

- md:added(\[49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 303.95, none, 625.3)

### md:run(sum, \[49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], ?L14, ?M14)

No answers.

### md:number(49.8)

Yes.

### md:exactly(303.95, 49.8, ?N14)

- md:exactly(303.95, 49.8, 353.75)

### md:calculate(add, \[303.95, 49.8\], ?O14)

- md:calculate(add, \[303.95, 49.8\], 353.75)

### md:shortest(35375, 2, ?P14)

- md:shortest(35375, 2, 353.75)

### md:added(\[62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 353.75, none, ?Q14)

- md:added(\[62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 353.75, none, 625.3)

### md:run(sum, \[62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], ?R14, ?S14)

No answers.

### md:number(62.4)

Yes.

### md:exactly(353.75, 62.4, ?T14)

- md:exactly(353.75, 62.4, 416.15)

### md:calculate(add, \[353.75, 62.4\], ?U14)

- md:calculate(add, \[353.75, 62.4\], 416.15)

### md:shortest(41615, 2, ?V14)

- md:shortest(41615, 2, 416.15)

### md:added(\[64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 416.15, none, ?W14)

- md:added(\[64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 416.15, none, 625.3)

### md:run(sum, \[64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], ?X14, ?Y14)

No answers.

### md:exactly(416.15, 64.5, ?Z14)

- md:exactly(416.15, 64.5, 480.65)

### md:calculate(add, \[416.15, 64.5\], ?A15)

- md:calculate(add, \[416.15, 64.5\], 480.65)

### md:shortest(48065, 2, ?B15)

- md:shortest(48065, 2, 480.65)

### md:added(\[12.98, 18.75, 21.95, 34.99, 55.98\], 480.65, none, ?C15)

- md:added(\[12.98, 18.75, 21.95, 34.99, 55.98\], 480.65, none, 625.3)

### md:run(sum, \[12.98, 18.75, 21.95, 34.99, 55.98\], ?D15, ?E15)

No answers.

### md:number(12.98)

Yes.

### md:exactly(480.65, 12.98, ?F15)

- md:exactly(480.65, 12.98, 493.63)

### md:calculate(add, \[480.65, 12.98\], ?G15)

- md:calculate(add, \[480.65, 12.98\], 493.63)

### md:shortest(49363, 2, ?H15)

- md:shortest(49363, 2, 493.63)

### md:added(\[18.75, 21.95, 34.99, 55.98\], 493.63, none, ?I15)

- md:added(\[18.75, 21.95, 34.99, 55.98\], 493.63, none, 625.3)

### md:run(sum, \[18.75, 21.95, 34.99, 55.98\], ?J15, ?K15)

No answers.

### md:exactly(493.63, 18.75, ?L15)

- md:exactly(493.63, 18.75, 512.38)

### md:calculate(add, \[493.63, 18.75\], ?M15)

- md:calculate(add, \[493.63, 18.75\], 512.38)

### md:shortest(51238, 2, ?N15)

- md:shortest(51238, 2, 512.38)

### md:added(\[21.95, 34.99, 55.98\], 512.38, none, ?O15)

- md:added(\[21.95, 34.99, 55.98\], 512.38, none, 625.3)

### md:run(sum, \[21.95, 34.99, 55.98\], ?P15, ?Q15)

No answers.

### md:exactly(512.38, 21.95, ?R15)

- md:exactly(512.38, 21.95, 534.33)

### md:calculate(add, \[512.38, 21.95\], ?S15)

- md:calculate(add, \[512.38, 21.95\], 534.33)

### md:shortest(53433, 2, ?T15)

- md:shortest(53433, 2, 534.33)

### md:added(\[34.99, 55.98\], 534.33, none, ?U15)

- md:added(\[34.99, 55.98\], 534.33, none, 625.3)

### md:run(sum, \[34.99, 55.98\], ?V15, ?W15)

No answers.

### md:exactly(534.33, 34.99, ?X15)

- md:exactly(534.33, 34.99, 569.32)

### md:calculate(add, \[534.33, 34.99\], ?Y15)

- md:calculate(add, \[534.33, 34.99\], 569.32)

### md:shortest(56932, 2, ?Z15)

- md:shortest(56932, 2, 569.32)

### md:added(\[55.98\], 569.32, none, ?A16)

- md:added(\[55.98\], 569.32, none, 625.3)

### md:run(sum, \[55.98\], ?B16, ?C16)

No answers.

### md:number(55.98)

Yes.

### md:exactly(569.32, 55.98, ?D16)

- md:exactly(569.32, 55.98, 625.3)

### md:calculate(add, \[569.32, 55.98\], ?E16)

- md:calculate(add, \[569.32, 55.98\], 625.3)

### md:shortest(62530, 2, ?F16)

- md:shortest(62530, 2, 625.3)

### md:shortest(6253, 1, ?G16)

- md:shortest(6253, 1, 625.3)

### md:added("\[\]", 625.3, none, ?H16)

- md:added("\[\]", 625.3, none, 625.3)

### check 1 holds(?I16, ?J16)

- check 1 holds(bicycle, 625.3)
- check 1 holds(frame set, 273.65)
- check 1 holds(wheel, 104.98)
- check 1 holds(drivetrain, 106.7)
- check 1 holds(crankset, 59.95)

### content(bicycle, ?K16, ?L16)

- content(bicycle, saddle, 34.99)
- content(bicycle, frame set, 273.65)
- content(bicycle, wheel, 209.96)
- content(bicycle, drivetrain, 106.7)

### md:number(273.65)

Yes.

### md:number(209.96)

Yes.

### md:number(106.7)

Yes.

### md:sum(\[106.7, 34.99, 209.96, 273.65\], ?M16)

- md:sum(\[106.7, 34.99, 209.96, 273.65\], 625.3)

### md:number(625.3)

Yes.

### md:compare(eq, 625.3, 625.3)

Yes.

### md:order(625.3, 625.3, ?N16)

- md:order(625.3, 625.3, "=")

### md:srl\_compare(6253, 6253, ?O16)

- md:srl\_compare(6253, 6253, "=")

### content(frame set, ?K16, ?L16)

- content(frame set, frame, 189)
- content(frame set, fork, 64.5)
- content(frame set, headset, 18.75)
- content(frame set, bolt, 1.4)

### md:compare(eq, 273.65, 273.65)

Yes.

### md:order(273.65, 273.65, ?P16)

- md:order(273.65, 273.65, "=")

### md:srl\_compare(27365, 27365, ?Q16)

- md:srl\_compare(27365, 27365, "=")

### content(wheel, ?K16, ?L16)

- content(wheel, rim, 24.9)
- content(wheel, hub, 31.2)
- content(wheel, spoke, 14.4)
- content(wheel, tire, 27.99)
- content(wheel, tube, 6.49)

### md:number(104.98)

Yes.

### md:compare(eq, 104.98, 104.98)

Yes.

### md:order(104.98, 104.98, ?R16)

- md:order(104.98, 104.98, "=")

### md:srl\_compare(10498, 10498, ?S16)

- md:srl\_compare(10498, 10498, "=")

### content(drivetrain, ?K16, ?L16)

- content(drivetrain, chain, 21.95)
- content(drivetrain, pedal, 24.8)
- content(drivetrain, crankset, 59.95)

### md:number(59.95)

Yes.

### md:sum(\[24.8, 21.95, 59.95\], ?M16)

- md:sum(\[24.8, 21.95, 59.95\], 106.7)

### md:compare(eq, 106.7, 106.7)

Yes.

### md:order(106.7, 106.7, ?T16)

- md:order(106.7, 106.7, "=")

### md:srl\_compare(1067, 1067, ?U16)

- md:srl\_compare(1067, 1067, "=")

### content(crankset, ?K16, ?L16)

- content(crankset, crank arm, 35.6)
- content(crankset, chainring, 22.6)
- content(crankset, bolt, 1.75)

### md:compare(eq, 59.95, 59.95)

Yes.

### md:order(59.95, 59.95, ?V16)

- md:order(59.95, 59.95, "=")

### md:srl\_compare(5995, 5995, ?W16)

- md:srl\_compare(5995, 5995, "=")

### md:added(\[24.8, 21.95, 59.95\], 0, none, ?X16)

- md:added(\[24.8, 21.95, 59.95\], 0, none, 106.7)

### md:run(sum, \[24.8, 21.95, 59.95\], ?Y16, ?Z16)

No answers.

### md:exactly(0, 24.8, ?A17)

- md:exactly(0, 24.8, 24.8)

### md:calculate(add, \[0, 24.8\], ?B17)

- md:calculate(add, \[0, 24.8\], 24.8)

### md:added(\[21.95, 59.95\], 24.8, none, ?C17)

- md:added(\[21.95, 59.95\], 24.8, none, 106.7)

### md:run(sum, \[21.95, 59.95\], ?D17, ?E17)

No answers.

### md:exactly(24.8, 21.95, ?F17)

- md:exactly(24.8, 21.95, 46.75)

### md:calculate(add, \[24.8, 21.95\], ?G17)

- md:calculate(add, \[24.8, 21.95\], 46.75)

### md:shortest(4675, 2, ?H17)

- md:shortest(4675, 2, 46.75)

### md:added(\[59.95\], 46.75, none, ?I17)

- md:added(\[59.95\], 46.75, none, 106.7)

### md:run(sum, \[59.95\], ?J17, ?K17)

No answers.

### md:exactly(46.75, 59.95, ?L17)

- md:exactly(46.75, 59.95, 106.7)

### md:calculate(add, \[46.75, 59.95\], ?M17)

- md:calculate(add, \[46.75, 59.95\], 106.7)

### md:added(\[106.7, 34.99, 209.96, 273.65\], 0, none, ?N17)

- md:added(\[106.7, 34.99, 209.96, 273.65\], 0, none, 625.3)

### md:run(sum, \[106.7, 34.99, 209.96, 273.65\], ?O17, ?P17)

No answers.

### md:exactly(0, 106.7, ?Q17)

- md:exactly(0, 106.7, 106.7)

### md:calculate(add, \[0, 106.7\], ?R17)

- md:calculate(add, \[0, 106.7\], 106.7)

### md:added(\[34.99, 209.96, 273.65\], 106.7, none, ?S17)

- md:added(\[34.99, 209.96, 273.65\], 106.7, none, 625.3)

### md:run(sum, \[34.99, 209.96, 273.65\], ?T17, ?U17)

No answers.

### md:exactly(106.7, 34.99, ?V17)

- md:exactly(106.7, 34.99, 141.69)

### md:calculate(add, \[106.7, 34.99\], ?W17)

- md:calculate(add, \[106.7, 34.99\], 141.69)

### md:shortest(14169, 2, ?X17)

- md:shortest(14169, 2, 141.69)

### md:added(\[209.96, 273.65\], 141.69, none, ?Y17)

- md:added(\[209.96, 273.65\], 141.69, none, 625.3)

### md:run(sum, \[209.96, 273.65\], ?Z17, ?A18)

No answers.

### md:exactly(141.69, 209.96, ?B18)

- md:exactly(141.69, 209.96, 351.65)

### md:calculate(add, \[141.69, 209.96\], ?C18)

- md:calculate(add, \[141.69, 209.96\], 351.65)

### md:shortest(35165, 2, ?D18)

- md:shortest(35165, 2, 351.65)

### md:added(\[273.65\], 351.65, none, ?E18)

- md:added(\[273.65\], 351.65, none, 625.3)

### md:run(sum, \[273.65\], ?F18, ?G18)

No answers.

### md:exactly(351.65, 273.65, ?H18)

- md:exactly(351.65, 273.65, 625.3)

### md:calculate(add, \[351.65, 273.65\], ?I18)

- md:calculate(add, \[351.65, 273.65\], 625.3)

### cost(frame set, ?J18)

- cost(frame set, 273.65)

### md:is(?K18, md:native(`mul(1, decimal(27365, 2))`, \[1, 273.65\]))

- md:is(273.65, md:native(`mul(1, decimal(27365, 2))`, \[1, 273.65\]))

### md:eval(md:native(`mul(1, decimal(27365, 2))`, \[1, 273.65\]), ?L18)

- md:eval(md:native(`mul(1, decimal(27365, 2))`, \[1, 273.65\]), 273.65)

### md:all\_native(\[1, 273.65\])

No.

### md:eval(`mul(1, decimal(27365, 2))`, ?M18)

- md:eval(`mul(1, decimal(27365, 2))`, 273.65)

### md:eval\_args(\[1, 273.65\], ?N18)

- md:eval\_args(\[1, 273.65\], \[1, 273.65\])

### md:apply(mul, \[1, 273.65\], ?O18)

- md:apply(mul, \[1, 273.65\], 273.65)

### md:calculate(mul, \[1, 273.65\], ?P18)

- md:calculate(mul, \[1, 273.65\], 273.65)

### cost(wheel, ?J18)

- cost(wheel, 104.98)

### md:is(?K18, md:native(`mul(2, decimal(10498, 2))`, \[2, 104.98\]))

- md:is(209.96, md:native(`mul(2, decimal(10498, 2))`, \[2, 104.98\]))

### md:eval(md:native(`mul(2, decimal(10498, 2))`, \[2, 104.98\]), ?Q18)

- md:eval(md:native(`mul(2, decimal(10498, 2))`, \[2, 104.98\]), 209.96)

### md:all\_native(\[2, 104.98\])

No.

### md:eval(`mul(2, decimal(10498, 2))`, ?R18)

- md:eval(`mul(2, decimal(10498, 2))`, 209.96)

### md:eval\_args(\[2, 104.98\], ?S18)

- md:eval\_args(\[2, 104.98\], \[2, 104.98\])

### md:apply(mul, \[2, 104.98\], ?T18)

- md:apply(mul, \[2, 104.98\], 209.96)

### md:calculate(mul, \[2, 104.98\], ?U18)

- md:calculate(mul, \[2, 104.98\], 209.96)

### md:shortest(20996, 2, ?V18)

- md:shortest(20996, 2, 209.96)

### cost(drivetrain, ?J18)

- cost(drivetrain, 106.7)

### md:is(?K18, md:native(`mul(1, decimal(1067, 1))`, \[1, 106.7\]))

- md:is(106.7, md:native(`mul(1, decimal(1067, 1))`, \[1, 106.7\]))

### md:eval(md:native(`mul(1, decimal(1067, 1))`, \[1, 106.7\]), ?W18)

- md:eval(md:native(`mul(1, decimal(1067, 1))`, \[1, 106.7\]), 106.7)

### md:all\_native(\[1, 106.7\])

No.

### md:eval(`mul(1, decimal(1067, 1))`, ?X18)

- md:eval(`mul(1, decimal(1067, 1))`, 106.7)

### md:eval\_args(\[1, 106.7\], ?Y18)

- md:eval\_args(\[1, 106.7\], \[1, 106.7\])

### md:apply(mul, \[1, 106.7\], ?Z18)

- md:apply(mul, \[1, 106.7\], 106.7)

### md:calculate(mul, \[1, 106.7\], ?A19)

- md:calculate(mul, \[1, 106.7\], 106.7)

### cost(saddle, ?J18)

No answers.

### cost(frame, ?J18)

No answers.

### cost(fork, ?J18)

No answers.

### cost(headset, ?J18)

No answers.

### cost(bolt, ?J18)

No answers.

### cost(rim, ?J18)

No answers.

### cost(hub, ?J18)

No answers.

### cost(spoke, ?J18)

No answers.

### cost(tire, ?J18)

No answers.

### cost(tube, ?J18)

No answers.

### cost(crankset, ?J18)

- cost(crankset, 59.95)

### md:is(?K18, md:native(`mul(1, decimal(5995, 2))`, \[1, 59.95\]))

- md:is(59.95, md:native(`mul(1, decimal(5995, 2))`, \[1, 59.95\]))

### md:eval(md:native(`mul(1, decimal(5995, 2))`, \[1, 59.95\]), ?B19)

- md:eval(md:native(`mul(1, decimal(5995, 2))`, \[1, 59.95\]), 59.95)

### md:all\_native(\[1, 59.95\])

No.

### md:eval(`mul(1, decimal(5995, 2))`, ?C19)

- md:eval(`mul(1, decimal(5995, 2))`, 59.95)

### md:eval\_args(\[1, 59.95\], ?D19)

- md:eval\_args(\[1, 59.95\], \[1, 59.95\])

### md:apply(mul, \[1, 59.95\], ?E19)

- md:apply(mul, \[1, 59.95\], 59.95)

### md:calculate(mul, \[1, 59.95\], ?F19)

- md:calculate(mul, \[1, 59.95\], 59.95)

### cost(chain, ?J18)

No answers.

### cost(pedal, ?J18)

No answers.

### cost(crank arm, ?J18)

No answers.

### cost(chainring, ?J18)

No answers.

### check 1 fails(?G19, ?H19)

No answers.

### check 1 holds(bicycle, 625.3)

Yes.

### check 1 holds(frame set, 273.65)

Yes.

### check 1 holds(wheel, 104.98)

Yes.

### check 1 holds(drivetrain, 106.7)

Yes.

### check 1 holds(crankset, 59.95)

Yes.

### needs(bicycle, spoke, 64)

Yes.

### needs(bicycle, bolt, 9)

Yes.

### needs(bicycle, crankset, 1)

No.

### cost(bicycle, 625.3)

Yes.

### cost(crankset, 59.95)

Yes.

### cost(frame set, 273.65)

Yes.

### md:added(\[5\], 0, none, 5)

Yes.

### md:added("\[\]", 5, none, 5)

Yes.

### md:added(\[32\], 0, none, 32)

Yes.

### md:added("\[\]", 32, none, 32)

Yes.

### md:added(\[4\], 0, none, 4)

Yes.

### md:added("\[\]", 4, none, 4)

Yes.

### md:added(\[64\], 0, none, 64)

Yes.

### md:added("\[\]", 64, none, 64)

Yes.

### md:added(\[2\], 0, none, 2)

Yes.

### md:added("\[\]", 2, none, 2)

Yes.

### md:added(\[4, 5\], 0, none, 9)

Yes.

### md:added(\[5\], 4, none, 9)

Yes.

### md:added("\[\]", 9, none, 9)

Yes.

### md:added(\[1\], 0, none, 1)

Yes.

### md:added("\[\]", 1, none, 1)

Yes.

### md:added(\[1.75, 22.6, 35.6\], 0, none, 59.95)

Yes.

### md:added(\[22.6, 35.6\], 1.75, none, 59.95)

Yes.

### md:added(\[35.6\], 24.35, none, 59.95)

Yes.

### md:added("\[\]", 59.95, none, 59.95)

Yes.

### md:added(\[1.75, 22.6, 24.8, 35.6, 21.95\], 0, none, 106.7)

Yes.

### md:added(\[22.6, 24.8, 35.6, 21.95\], 1.75, none, 106.7)

Yes.

### md:added(\[24.8, 35.6, 21.95\], 24.35, none, 106.7)

Yes.

### md:added(\[35.6, 21.95\], 49.15, none, 106.7)

Yes.

### md:added(\[21.95\], 84.75, none, 106.7)

Yes.

### md:added("\[\]", 106.7, none, 106.7)

Yes.

### md:added(\[14.4, 24.9, 31.2, 6.49, 27.99\], 0, none, 104.98)

Yes.

### md:added(\[24.9, 31.2, 6.49, 27.99\], 14.4, none, 104.98)

Yes.

### md:added(\[31.2, 6.49, 27.99\], 39.3, none, 104.98)

Yes.

### md:added(\[6.49, 27.99\], 70.5, none, 104.98)

Yes.

### md:added(\[27.99\], 76.99, none, 104.98)

Yes.

### md:added("\[\]", 104.98, none, 104.98)

Yes.

### md:added(\[189, 1.4, 64.5, 18.75\], 0, none, 273.65)

Yes.

### md:added(\[1.4, 64.5, 18.75\], 189, none, 273.65)

Yes.

### md:added(\[64.5, 18.75\], 190.4, none, 273.65)

Yes.

### md:added(\[18.75\], 254.9, none, 273.65)

Yes.

### md:added("\[\]", 273.65, none, 273.65)

Yes.

### md:added(\[189, 22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 0, none, 625.3)

Yes.

### md:added(\[22.6, 24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 189, none, 625.3)

Yes.

### md:added(\[24.8, 28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 211.6, none, 625.3)

Yes.

### md:added(\[28.8, 3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 236.4, none, 625.3)

Yes.

### md:added(\[3.15, 35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 265.2, none, 625.3)

Yes.

### md:added(\[35.6, 49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 268.35, none, 625.3)

Yes.

### md:added(\[49.8, 62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 303.95, none, 625.3)

Yes.

### md:added(\[62.4, 64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 353.75, none, 625.3)

Yes.

### md:added(\[64.5, 12.98, 18.75, 21.95, 34.99, 55.98\], 416.15, none, 625.3)

Yes.

### md:added(\[12.98, 18.75, 21.95, 34.99, 55.98\], 480.65, none, 625.3)

Yes.

### md:added(\[18.75, 21.95, 34.99, 55.98\], 493.63, none, 625.3)

Yes.

### md:added(\[21.95, 34.99, 55.98\], 512.38, none, 625.3)

Yes.

### md:added(\[34.99, 55.98\], 534.33, none, 625.3)

Yes.

### md:added(\[55.98\], 569.32, none, 625.3)

Yes.

### md:added("\[\]", 625.3, none, 625.3)

Yes.

### md:added(\[24.8, 21.95, 59.95\], 0, none, 106.7)

Yes.

### md:added(\[21.95, 59.95\], 24.8, none, 106.7)

Yes.

### md:added(\[59.95\], 46.75, none, 106.7)

Yes.

### md:added(\[106.7, 34.99, 209.96, 273.65\], 0, none, 625.3)

Yes.

### md:added(\[34.99, 209.96, 273.65\], 106.7, none, 625.3)

Yes.

### md:added(\[209.96, 273.65\], 141.69, none, 625.3)

Yes.

### md:added(\[273.65\], 351.65, none, 625.3)

Yes.
