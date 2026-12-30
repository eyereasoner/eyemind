# Proof in Logic Markdown

## Answers

### take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)

- take(1712, Express, 1734, 1735, 1750)

### whyNot(1720, ?bus, ?reason, ?arrival, ?deadline)

- whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)
- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)
- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

## Check results

### take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)

- [x] take(1712, Express, 1734, 1735, 1750)

## Steps

### question 1(1712, Express, 1734, 1735, 1750)

Clause 13, line 76:

?train = 1712, ?bus = Express, ?atStop = 1734, ?busLeaves = 1735, ?atSchool = 1750

- take(1712, Express, 1734, 1735, 1750)

### take(1712, Express, 1734, 1735, 1750)

Clause 12, line 69:

?train = 1712, ?bus = Express, ?atStop = 1734, ?busLeaves = 1735, ?atSchool = 1750

- inTime(1712, Express, 1734, 1735, 1750)
- not canLeaveLater(1712)

### inTime(1712, Express, 1734, 1735, 1750)

Clause 10, line 53:

?train = 1712, ?arrived = 1728, ?atStop = 1734, ?bus = Express, ?leaves = 1735, ?atSchool = 1750, ?closing = 1800

- train(1712, 1728, 1734)
- bus(Express, 1735, 1750)
- pickupBy(1800)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1734 \<= 1735
- ?atSchool must be a number or a date
- ?closing must be a number or a date
- 1750 \<= 1800

### inTime(1705, Local, 1726, 1728, 1756)

Clause 10, line 53:

?train = 1705, ?arrived = 1720, ?atStop = 1726, ?bus = Local, ?leaves = 1728, ?atSchool = 1756, ?closing = 1800

- train(1705, 1720, 1726)
- bus(Local, 1728, 1756)
- pickupBy(1800)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1726 \<= 1728
- ?atSchool must be a number or a date
- ?closing must be a number or a date
- 1756 \<= 1800

### inTime(1705, Express, 1726, 1735, 1750)

Clause 10, line 53:

?train = 1705, ?arrived = 1720, ?atStop = 1726, ?bus = Express, ?leaves = 1735, ?atSchool = 1750, ?closing = 1800

- train(1705, 1720, 1726)
- bus(Express, 1735, 1750)
- pickupBy(1800)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1726 \<= 1735
- ?atSchool must be a number or a date
- ?closing must be a number or a date
- 1750 \<= 1800

### canLeaveLater(1705)

Clause 11, line 63:

?train = 1705, ?bus = Local, ?stop = 1726, ?departure = 1728, ?time = 1756, ?later = 1712, ?otherBus = Express, ?otherStop = 1734, ?otherDeparture = 1735, ?otherTime = 1750

- inTime(1705, Local, 1726, 1728, 1756)
- inTime(1712, Express, 1734, 1735, 1750)
- ?later must be a number or a date
- ?train must be a number or a date
- 1712 \> 1705

### question 2(Local, I reach the stop after the bus leaves, 1736, 1728)

Clause 15, line 77:

?bus = Local, ?reason = I reach the stop after the bus leaves, ?arrival = 1736, ?deadline = 1728

- whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)

### whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)

Clause 8, line 39:

?train = 1720, ?arrived = 1730, ?atStop = 1736, ?bus = Local, ?leaves = 1728, ?atSchool = 1756

- train(1720, 1730, 1736)
- bus(Local, 1728, 1756)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1736 \> 1728

### question 2(Express, I reach the stop after the bus leaves, 1736, 1735)

Clause 15, line 77:

?bus = Express, ?reason = I reach the stop after the bus leaves, ?arrival = 1736, ?deadline = 1735

- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)

### whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)

Clause 8, line 39:

?train = 1720, ?arrived = 1730, ?atStop = 1736, ?bus = Express, ?leaves = 1735, ?atSchool = 1750

- train(1720, 1730, 1736)
- bus(Express, 1735, 1750)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1736 \> 1735

### question 2(Riverside, I reach school after it closes, 1803, 1800)

Clause 15, line 77:

?bus = Riverside, ?reason = I reach school after it closes, ?arrival = 1803, ?deadline = 1800

- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

### whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

Clause 9, line 45:

?train = 1720, ?arrived = 1730, ?atStop = 1736, ?bus = Riverside, ?leaves = 1740, ?atSchool = 1803, ?closing = 1800

- train(1720, 1730, 1736)
- bus(Riverside, 1740, 1803)
- pickupBy(1800)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1736 \<= 1740
- ?atSchool must be a number or a date
- ?closing must be a number or a date
- 1803 \> 1800

### whyNot(1712, Local, I reach the stop after the bus leaves, 1734, 1728)

Clause 8, line 39:

?train = 1712, ?arrived = 1728, ?atStop = 1734, ?bus = Local, ?leaves = 1728, ?atSchool = 1756

- train(1712, 1728, 1734)
- bus(Local, 1728, 1756)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1734 \> 1728

### whyNot(1705, Riverside, I reach school after it closes, 1803, 1800)

Clause 9, line 45:

?train = 1705, ?arrived = 1720, ?atStop = 1726, ?bus = Riverside, ?leaves = 1740, ?atSchool = 1803, ?closing = 1800

- train(1705, 1720, 1726)
- bus(Riverside, 1740, 1803)
- pickupBy(1800)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1726 \<= 1740
- ?atSchool must be a number or a date
- ?closing must be a number or a date
- 1803 \> 1800

### whyNot(1712, Riverside, I reach school after it closes, 1803, 1800)

Clause 9, line 45:

?train = 1712, ?arrived = 1728, ?atStop = 1734, ?bus = Riverside, ?leaves = 1740, ?atSchool = 1803, ?closing = 1800

- train(1712, 1728, 1734)
- bus(Riverside, 1740, 1803)
- pickupBy(1800)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1734 \<= 1740
- ?atSchool must be a number or a date
- ?closing must be a number or a date
- 1803 \> 1800

### check 1 holds(1712, Express, 1734, 1735, 1750)

Clause 17, line 84:

?train = 1712, ?bus = Express, ?atStop = 1734, ?busLeaves = 1735, ?atSchool = 1750, ?closing = 1800, ?departure = ?A, ?anyBus = ?B, ?stop = ?C, ?leaves = ?D, ?arrives = ?E, `List0` = \[1705, 1705, 1712\], `Total0` = 1712

- take(1712, Express, 1734, 1735, 1750)
- pickupBy(1800)
- ?train must be a number or a date
- ?atStop must be a number or a date
- 1712 \< 1734
- ?atStop must be a number or a date
- ?busLeaves must be a number or a date
- 1734 \<= 1735
- ?busLeaves must be a number or a date
- ?atSchool must be a number or a date
- 1735 \< 1750
- ?atSchool must be a number or a date
- ?closing must be a number or a date
- 1750 \<= 1800
- every ?A for inTime(?A, ?B, ?C, ?D, ?E), ?departure must be a number or a date: \[1705, 1705, 1712\]
- 1712 = max(\[1705, 1705, 1712\])
- ?train must be a number
- 1712 = 1712

### 1712 = max(\[1705, 1705, 1712\])

Clause 206:

`A` = 1705, `As` = \[1705, 1712\], `V` = 1712

- md:furthest(max, \[1705, 1712\], 1705, 1712)

## Derived facts

### question 1(?F, ?G, ?H, ?I, ?J)

- question 1(1712, Express, 1734, 1735, 1750)

### take(?F, ?G, ?H, ?I, ?J)

- take(1712, Express, 1734, 1735, 1750)

### inTime(?F, ?G, ?H, ?I, ?J)

- inTime(1705, Local, 1726, 1728, 1756)
- inTime(1705, Express, 1726, 1735, 1750)
- inTime(1712, Express, 1734, 1735, 1750)

### canLeaveLater(?F)

- canLeaveLater(1705)

### question 2(?F, ?G, ?H, ?I)

- question 2(Local, I reach the stop after the bus leaves, 1736, 1728)
- question 2(Express, I reach the stop after the bus leaves, 1736, 1735)
- question 2(Riverside, I reach school after it closes, 1803, 1800)

### whyNot(?F, ?G, ?H, ?I, ?J)

- whyNot(1712, Local, I reach the stop after the bus leaves, 1734, 1728)
- whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)
- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)
- whyNot(1705, Riverside, I reach school after it closes, 1803, 1800)
- whyNot(1712, Riverside, I reach school after it closes, 1803, 1800)
- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

### check 1 holds(?F, ?G, ?H, ?I, ?J)

- check 1 holds(1712, Express, 1734, 1735, 1750)

### check 1 fails(?F, ?G, ?H, ?I, ?J)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D, ?E)

- question 1(1712, Express, 1734, 1735, 1750)

### take(?F, ?G, ?H, ?I, ?J)

- take(1712, Express, 1734, 1735, 1750)

### inTime(?K, ?L, ?M, ?N, ?O)

- inTime(1705, Local, 1726, 1728, 1756)
- inTime(1705, Express, 1726, 1735, 1750)
- inTime(1712, Express, 1734, 1735, 1750)

### canLeaveLater(1705)

Yes.

### canLeaveLater(1712)

No.

### md:ordered(1726)

Yes.

### md:number(1726)

Yes.

### md:ordered(1728)

Yes.

### md:number(1728)

Yes.

### md:compare(le, 1726, 1728)

Yes.

### md:order(1726, 1728, ?P)

- md:order(1726, 1728, "\<")

### md:srl\_compare(1726, 1728, ?Q)

- md:srl\_compare(1726, 1728, "\<")

### md:ordered(1756)

Yes.

### md:number(1756)

Yes.

### md:ordered(1800)

Yes.

### md:number(1800)

Yes.

### md:compare(le, 1756, 1800)

Yes.

### md:order(1756, 1800, ?R)

- md:order(1756, 1800, "\<")

### md:srl\_compare(1756, 1800, ?S)

- md:srl\_compare(1756, 1800, "\<")

### md:ordered(1735)

Yes.

### md:number(1735)

Yes.

### md:compare(le, 1726, 1735)

Yes.

### md:order(1726, 1735, ?T)

- md:order(1726, 1735, "\<")

### md:srl\_compare(1726, 1735, ?U)

- md:srl\_compare(1726, 1735, "\<")

### md:ordered(1750)

Yes.

### md:number(1750)

Yes.

### md:compare(le, 1750, 1800)

Yes.

### md:order(1750, 1800, ?V)

- md:order(1750, 1800, "\<")

### md:srl\_compare(1750, 1800, ?W)

- md:srl\_compare(1750, 1800, "\<")

### md:ordered(1740)

Yes.

### md:number(1740)

Yes.

### md:compare(le, 1726, 1740)

Yes.

### md:order(1726, 1740, ?X)

- md:order(1726, 1740, "\<")

### md:srl\_compare(1726, 1740, ?Y)

- md:srl\_compare(1726, 1740, "\<")

### md:ordered(1803)

Yes.

### md:number(1803)

Yes.

### md:compare(le, 1803, 1800)

No.

### md:order(1803, 1800, ?Z)

- md:order(1803, 1800, "\>")

### md:srl\_compare(1803, 1800, ?A1)

- md:srl\_compare(1803, 1800, "\>")

### md:ordered(1734)

Yes.

### md:number(1734)

Yes.

### md:compare(le, 1734, 1728)

No.

### md:order(1734, 1728, ?B1)

- md:order(1734, 1728, "\>")

### md:srl\_compare(1734, 1728, ?C1)

- md:srl\_compare(1734, 1728, "\>")

### md:compare(le, 1734, 1735)

Yes.

### md:order(1734, 1735, ?D1)

- md:order(1734, 1735, "\<")

### md:srl\_compare(1734, 1735, ?E1)

- md:srl\_compare(1734, 1735, "\<")

### md:compare(le, 1734, 1740)

Yes.

### md:order(1734, 1740, ?F1)

- md:order(1734, 1740, "\<")

### md:srl\_compare(1734, 1740, ?G1)

- md:srl\_compare(1734, 1740, "\<")

### md:ordered(1736)

Yes.

### md:number(1736)

Yes.

### md:compare(le, 1736, 1728)

No.

### md:order(1736, 1728, ?H1)

- md:order(1736, 1728, "\>")

### md:srl\_compare(1736, 1728, ?I1)

- md:srl\_compare(1736, 1728, "\>")

### md:compare(le, 1736, 1735)

No.

### md:order(1736, 1735, ?J1)

- md:order(1736, 1735, "\>")

### md:srl\_compare(1736, 1735, ?K1)

- md:srl\_compare(1736, 1735, "\>")

### md:compare(le, 1736, 1740)

Yes.

### md:order(1736, 1740, ?L1)

- md:order(1736, 1740, "\<")

### md:srl\_compare(1736, 1740, ?M1)

- md:srl\_compare(1736, 1740, "\<")

### md:ordered(1705)

Yes.

### md:number(1705)

Yes.

### md:compare(gt, 1705, 1705)

No.

### md:order(1705, 1705, ?N1)

- md:order(1705, 1705, "=")

### md:srl\_compare(1705, 1705, ?O1)

- md:srl\_compare(1705, 1705, "=")

### md:ordered(1712)

Yes.

### md:number(1712)

Yes.

### md:compare(gt, 1712, 1705)

Yes.

### md:order(1712, 1705, ?P1)

- md:order(1712, 1705, "\>")

### md:srl\_compare(1712, 1705, ?Q1)

- md:srl\_compare(1712, 1705, "\>")

### md:compare(gt, 1705, 1712)

No.

### md:order(1705, 1712, ?R1)

- md:order(1705, 1712, "\<")

### md:srl\_compare(1705, 1712, ?S1)

- md:srl\_compare(1705, 1712, "\<")

### md:compare(gt, 1712, 1712)

No.

### md:order(1712, 1712, ?T1)

- md:order(1712, 1712, "=")

### md:srl\_compare(1712, 1712, ?U1)

- md:srl\_compare(1712, 1712, "=")

### question 2(?V1, ?W1, ?X1, ?Y1)

- question 2(Local, I reach the stop after the bus leaves, 1736, 1728)
- question 2(Express, I reach the stop after the bus leaves, 1736, 1735)
- question 2(Riverside, I reach school after it closes, 1803, 1800)

### whyNot(1720, ?Z1, ?A2, ?B2, ?C2)

- whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)
- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)
- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

### md:compare(gt, 1726, 1728)

No.

### md:compare(gt, 1726, 1735)

No.

### md:compare(gt, 1726, 1740)

No.

### md:compare(gt, 1734, 1728)

Yes.

### md:compare(gt, 1734, 1735)

No.

### md:compare(gt, 1734, 1740)

No.

### md:compare(gt, 1736, 1728)

Yes.

### md:compare(gt, 1736, 1735)

Yes.

### md:compare(gt, 1736, 1740)

No.

### md:compare(gt, 1756, 1800)

No.

### md:compare(gt, 1750, 1800)

No.

### md:compare(gt, 1803, 1800)

Yes.

### check 1 holds(?D2, ?E2, ?F2, ?G2, ?H2)

- check 1 holds(1712, Express, 1734, 1735, 1750)

### md:compare(lt, 1712, 1734)

Yes.

### md:order(1712, 1734, ?I2)

- md:order(1712, 1734, "\<")

### md:srl\_compare(1712, 1734, ?J2)

- md:srl\_compare(1712, 1734, "\<")

### md:compare(lt, 1735, 1750)

Yes.

### md:order(1735, 1750, ?K2)

- md:order(1735, 1750, "\<")

### md:srl\_compare(1735, 1750, ?L2)

- md:srl\_compare(1735, 1750, "\<")

### md:max(\[1705, 1705, 1712\], ?M2)

- md:max(\[1705, 1705, 1712\], 1712)

### md:compare(eq, 1712, 1712)

Yes.

### md:furthest(max, \[1705, 1712\], 1705, ?N2)

- md:furthest(max, \[1705, 1712\], 1705, 1712)

### md:run(max, \[1705, 1712\], ?O2, ?P2)

No answers.

### md:further(max, 1705, 1705, ?Q2)

- md:further(max, 1705, 1705, 1705)

### md:apply(max, \[1705, 1705\], ?R2)

- md:apply(max, \[1705, 1705\], 1705)

### md:calculate(max, \[1705, 1705\], ?S2)

- md:calculate(max, \[1705, 1705\], 1705)

### md:furthest(max, \[1712\], 1705, ?T2)

- md:furthest(max, \[1712\], 1705, 1712)

### md:run(max, \[1712\], ?U2, ?V2)

No answers.

### md:further(max, 1712, 1705, ?W2)

- md:further(max, 1712, 1705, 1712)

### md:apply(max, \[1712, 1705\], ?X2)

- md:apply(max, \[1712, 1705\], 1712)

### md:calculate(max, \[1712, 1705\], ?Y2)

- md:calculate(max, \[1712, 1705\], 1712)

### md:furthest(max, "\[\]", 1712, ?Z2)

- md:furthest(max, "\[\]", 1712, 1712)

### check 1 fails(?A3, ?B3, ?C3, ?D3, ?E3)

No answers.

### check 1 holds(1712, Express, 1734, 1735, 1750)

Yes.

### inTime(1705, Local, 1726, 1728, 1756)

Yes.

### take(1705, Local, 1726, 1728, 1756)

No.

### take(1712, Express, 1734, 1735, 1750)

Yes.

### inTime(1720, Express, 1736, 1735, 1750)

No.

### inTime(1720, Riverside, 1736, 1740, 1803)

No.

### md:furthest(max, \[1705, 1712\], 1705, 1712)

Yes.

### md:furthest(max, \[1712\], 1705, 1712)

Yes.

### md:furthest(max, "\[\]", 1712, 1712)

Yes.
