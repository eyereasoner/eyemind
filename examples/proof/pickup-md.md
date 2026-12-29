# Proof in Logic Markdown

## Answers

### take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)

- take(1712, Express, 1734, 1735, 1750)

### whyNot(1720, ?bus, ?reason, ?arrival, ?deadline)

- whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)
- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)
- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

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

## Derived facts

### question 1(?A, ?B, ?C, ?D, ?E)

- question 1(1712, Express, 1734, 1735, 1750)

### take(?A, ?B, ?C, ?D, ?E)

- take(1712, Express, 1734, 1735, 1750)

### inTime(?A, ?B, ?C, ?D, ?E)

- inTime(1705, Local, 1726, 1728, 1756)
- inTime(1705, Express, 1726, 1735, 1750)
- inTime(1712, Express, 1734, 1735, 1750)

### canLeaveLater(?A)

- canLeaveLater(1705)

### question 2(?A, ?B, ?C, ?D)

- question 2(Local, I reach the stop after the bus leaves, 1736, 1728)
- question 2(Express, I reach the stop after the bus leaves, 1736, 1735)
- question 2(Riverside, I reach school after it closes, 1803, 1800)

### whyNot(?A, ?B, ?C, ?D, ?E)

- whyNot(1712, Local, I reach the stop after the bus leaves, 1734, 1728)
- whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)
- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)
- whyNot(1705, Riverside, I reach school after it closes, 1803, 1800)
- whyNot(1712, Riverside, I reach school after it closes, 1803, 1800)
- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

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

### question 2(?P, ?Q, ?R, ?S)

- question 2(Local, I reach the stop after the bus leaves, 1736, 1728)
- question 2(Express, I reach the stop after the bus leaves, 1736, 1735)
- question 2(Riverside, I reach school after it closes, 1803, 1800)

### whyNot(1720, ?T, ?U, ?V, ?W)

- whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)
- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)
- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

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
