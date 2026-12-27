# Proof in Logic Markdown

## Answers

### take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)

| train | bus | atStop | busLeaves | atSchool |
| --- | --- | --- | --- | --- |
| 1712 | Express | 1734 | 1735 | 1750 |

### whyNot(1720, ?bus, ?reason, ?arrival, ?deadline)

| bus | reason | arrival | deadline |
| --- | --- | --- | --- |
| Local | I reach the stop after the bus leaves | 1736 | 1728 |
| Express | I reach the stop after the bus leaves | 1736 | 1735 |
| Riverside | I reach school after it closes | 1803 | 1800 |

## Steps

### question 1(1712, Express, 1734, 1735, 1750)

Clause 13, line 81:

| ?train | ?bus | ?atStop | ?busLeaves | ?atSchool |
| --- | --- | --- | --- | --- |
| 1712 | Express | 1734 | 1735 | 1750 |

- take(1712, Express, 1734, 1735, 1750)

### take(1712, Express, 1734, 1735, 1750)

Clause 12, line 74:

| ?train | ?bus | ?atStop | ?busLeaves | ?atSchool |
| --- | --- | --- | --- | --- |
| 1712 | Express | 1734 | 1735 | 1750 |

- inTime(1712, Express, 1734, 1735, 1750)
- not canLeaveLater(1712)

### inTime(1712, Express, 1734, 1735, 1750)

Clause 10, line 58:

| ?train | ?arrived | ?atStop | ?bus | ?leaves | ?atSchool | ?closing |
| --- | --- | --- | --- | --- | --- | --- |
| 1712 | 1728 | 1734 | Express | 1735 | 1750 | 1800 |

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

Clause 10, line 58:

| ?train | ?arrived | ?atStop | ?bus | ?leaves | ?atSchool | ?closing |
| --- | --- | --- | --- | --- | --- | --- |
| 1705 | 1720 | 1726 | Local | 1728 | 1756 | 1800 |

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

Clause 10, line 58:

| ?train | ?arrived | ?atStop | ?bus | ?leaves | ?atSchool | ?closing |
| --- | --- | --- | --- | --- | --- | --- |
| 1705 | 1720 | 1726 | Express | 1735 | 1750 | 1800 |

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

Clause 11, line 68:

| ?train | ?bus | ?stop | ?departure | ?time | ?later | ?otherBus | ?otherStop | ?otherDeparture | ?otherTime |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1705 | Local | 1726 | 1728 | 1756 | 1712 | Express | 1734 | 1735 | 1750 |

- inTime(1705, Local, 1726, 1728, 1756)
- inTime(1712, Express, 1734, 1735, 1750)
- ?later must be a number or a date
- ?train must be a number or a date
- 1712 \> 1705

### question 2(Local, I reach the stop after the bus leaves, 1736, 1728)

Clause 15, line 82:

| ?bus | ?reason | ?arrival | ?deadline |
| --- | --- | --- | --- |
| Local | I reach the stop after the bus leaves | 1736 | 1728 |

- whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)

### whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)

Clause 8, line 44:

| ?train | ?arrived | ?atStop | ?bus | ?leaves | ?atSchool |
| --- | --- | --- | --- | --- | --- |
| 1720 | 1730 | 1736 | Local | 1728 | 1756 |

- train(1720, 1730, 1736)
- bus(Local, 1728, 1756)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1736 \> 1728

### question 2(Express, I reach the stop after the bus leaves, 1736, 1735)

Clause 15, line 82:

| ?bus | ?reason | ?arrival | ?deadline |
| --- | --- | --- | --- |
| Express | I reach the stop after the bus leaves | 1736 | 1735 |

- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)

### whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)

Clause 8, line 44:

| ?train | ?arrived | ?atStop | ?bus | ?leaves | ?atSchool |
| --- | --- | --- | --- | --- | --- |
| 1720 | 1730 | 1736 | Express | 1735 | 1750 |

- train(1720, 1730, 1736)
- bus(Express, 1735, 1750)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1736 \> 1735

### question 2(Riverside, I reach school after it closes, 1803, 1800)

Clause 15, line 82:

| ?bus | ?reason | ?arrival | ?deadline |
| --- | --- | --- | --- |
| Riverside | I reach school after it closes | 1803 | 1800 |

- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

### whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

Clause 9, line 50:

| ?train | ?arrived | ?atStop | ?bus | ?leaves | ?atSchool | ?closing |
| --- | --- | --- | --- | --- | --- | --- |
| 1720 | 1730 | 1736 | Riverside | 1740 | 1803 | 1800 |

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

Clause 8, line 44:

| ?train | ?arrived | ?atStop | ?bus | ?leaves | ?atSchool |
| --- | --- | --- | --- | --- | --- |
| 1712 | 1728 | 1734 | Local | 1728 | 1756 |

- train(1712, 1728, 1734)
- bus(Local, 1728, 1756)
- ?atStop must be a number or a date
- ?leaves must be a number or a date
- 1734 \> 1728

### whyNot(1705, Riverside, I reach school after it closes, 1803, 1800)

Clause 9, line 50:

| ?train | ?arrived | ?atStop | ?bus | ?leaves | ?atSchool | ?closing |
| --- | --- | --- | --- | --- | --- | --- |
| 1705 | 1720 | 1726 | Riverside | 1740 | 1803 | 1800 |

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

Clause 9, line 50:

| ?train | ?arrived | ?atStop | ?bus | ?leaves | ?atSchool | ?closing |
| --- | --- | --- | --- | --- | --- | --- |
| 1712 | 1728 | 1734 | Riverside | 1740 | 1803 | 1800 |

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

| ?A | ?B | ?C | ?D | ?E |
| --- | --- | --- | --- | --- |
| 1712 | Express | 1734 | 1735 | 1750 |

### take(?A, ?B, ?C, ?D, ?E)

| ?A | ?B | ?C | ?D | ?E |
| --- | --- | --- | --- | --- |
| 1712 | Express | 1734 | 1735 | 1750 |

### inTime(?A, ?B, ?C, ?D, ?E)

| ?A | ?B | ?C | ?D | ?E |
| --- | --- | --- | --- | --- |
| 1705 | Local | 1726 | 1728 | 1756 |
| 1705 | Express | 1726 | 1735 | 1750 |
| 1712 | Express | 1734 | 1735 | 1750 |

### canLeaveLater(?A)

| ?A |
| --- |
| 1705 |

### question 2(?A, ?B, ?C, ?D)

| ?A | ?B | ?C | ?D |
| --- | --- | --- | --- |
| Local | I reach the stop after the bus leaves | 1736 | 1728 |
| Express | I reach the stop after the bus leaves | 1736 | 1735 |
| Riverside | I reach school after it closes | 1803 | 1800 |

### whyNot(?A, ?B, ?C, ?D, ?E)

| ?A | ?B | ?C | ?D | ?E |
| --- | --- | --- | --- | --- |
| 1712 | Local | I reach the stop after the bus leaves | 1734 | 1728 |
| 1720 | Local | I reach the stop after the bus leaves | 1736 | 1728 |
| 1720 | Express | I reach the stop after the bus leaves | 1736 | 1735 |
| 1705 | Riverside | I reach school after it closes | 1803 | 1800 |
| 1712 | Riverside | I reach school after it closes | 1803 | 1800 |
| 1720 | Riverside | I reach school after it closes | 1803 | 1800 |

## Calls

### question 1(?A, ?B, ?C, ?D, ?E)

| ?A | ?B | ?C | ?D | ?E |
| --- | --- | --- | --- | --- |
| 1712 | Express | 1734 | 1735 | 1750 |

### take(?F, ?G, ?H, ?I, ?J)

| ?F | ?G | ?H | ?I | ?J |
| --- | --- | --- | --- | --- |
| 1712 | Express | 1734 | 1735 | 1750 |

### inTime(?K, ?L, ?M, ?N, ?O)

| ?K | ?L | ?M | ?N | ?O |
| --- | --- | --- | --- | --- |
| 1705 | Local | 1726 | 1728 | 1756 |
| 1705 | Express | 1726 | 1735 | 1750 |
| 1712 | Express | 1734 | 1735 | 1750 |

### canLeaveLater(1705)

Yes.

### canLeaveLater(1712)

No.

### question 2(?P, ?Q, ?R, ?S)

| ?P | ?Q | ?R | ?S |
| --- | --- | --- | --- |
| Local | I reach the stop after the bus leaves | 1736 | 1728 |
| Express | I reach the stop after the bus leaves | 1736 | 1735 |
| Riverside | I reach school after it closes | 1803 | 1800 |

### whyNot(1720, ?T, ?U, ?V, ?W)

| ?T | ?U | ?V | ?W |
| --- | --- | --- | --- |
| Local | I reach the stop after the bus leaves | 1736 | 1728 |
| Express | I reach the stop after the bus leaves | 1736 | 1735 |
| Riverside | I reach school after it closes | 1803 | 1800 |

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
