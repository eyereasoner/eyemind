# Proof in Logic Markdown

## Answers

### ways(10, 4, ?number)

- ways(10, 4, 34105)

### ways(12, 5, ?number)

- ways(12, 5, 1379400)

### bell(10, ?number)

- bell(10, 115975)

### bell(12, ?number)

- bell(12, 4213597)

## Check results

### ways(?guests, 2, ?number)

- [x] ways(0, 2, 0)
- [x] ways(1, 2, 0)
- [x] ways(2, 2, 1)
- [x] ways(3, 2, 3)
- [x] ways(4, 2, 7)
- [x] ways(5, 2, 15)
- [x] ways(6, 2, 31)
- [x] ways(7, 2, 63)
- [x] ways(8, 2, 127)
- [x] ways(9, 2, 255)
- [x] ways(10, 2, 511)
- [x] ways(11, 2, 1023)
- [x] ways(12, 2, 2047)

### bell(?guests, ?number)

- [x] bell(0, 1)
- [x] bell(1, 1)
- [x] bell(2, 2)
- [x] bell(3, 5)
- [x] bell(4, 15)
- [x] bell(5, 52)
- [x] bell(6, 203)
- [x] bell(7, 877)
- [x] bell(8, 4140)
- [x] bell(9, 21147)
- [x] bell(10, 115975)
- [x] bell(11, 678570)
- [x] bell(12, 4213597)

## Steps

### question 1(34105)

Clause 19, line 63:

?number = 34105

- ways(10, 4, 34105)

### ways(10, 4, 34105)

Clause 17, line 46:

?n = 9, ?tables = 4, ?same = 7770, ?fewer = 3, ?less = 3025, ?most = 12, ?next = 10, ?number = 34105

- ways(9, 4, 7770)
- ways(9, 3, 3025)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 34105 = 4 \* 7770 + 3025

### ways(9, 4, 7770)

Clause 17, line 46:

?n = 8, ?tables = 4, ?same = 1701, ?fewer = 3, ?less = 966, ?most = 12, ?next = 9, ?number = 7770

- ways(8, 4, 1701)
- ways(8, 3, 966)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 7770 = 4 \* 1701 + 966

### ways(8, 4, 1701)

Clause 17, line 46:

?n = 7, ?tables = 4, ?same = 350, ?fewer = 3, ?less = 301, ?most = 12, ?next = 8, ?number = 1701

- ways(7, 4, 350)
- ways(7, 3, 301)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 1701 = 4 \* 350 + 301

### ways(7, 4, 350)

Clause 17, line 46:

?n = 6, ?tables = 4, ?same = 65, ?fewer = 3, ?less = 90, ?most = 12, ?next = 7, ?number = 350

- ways(6, 4, 65)
- ways(6, 3, 90)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 350 = 4 \* 65 + 90

### ways(6, 4, 65)

Clause 17, line 46:

?n = 5, ?tables = 4, ?same = 10, ?fewer = 3, ?less = 25, ?most = 12, ?next = 6, ?number = 65

- ways(5, 4, 10)
- ways(5, 3, 25)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 65 = 4 \* 10 + 25

### ways(5, 4, 10)

Clause 17, line 46:

?n = 4, ?tables = 4, ?same = 1, ?fewer = 3, ?less = 6, ?most = 12, ?next = 5, ?number = 10

- ways(4, 4, 1)
- ways(4, 3, 6)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 10 = 4 \* 1 + 6

### ways(4, 4, 1)

Clause 17, line 46:

?n = 3, ?tables = 4, ?same = 0, ?fewer = 3, ?less = 1, ?most = 12, ?next = 4, ?number = 1

- ways(3, 4, 0)
- ways(3, 3, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 4 \* 0 + 1

### ways(3, 4, 0)

Clause 17, line 46:

?n = 2, ?tables = 4, ?same = 0, ?fewer = 3, ?less = 0, ?most = 12, ?next = 3, ?number = 0

- ways(2, 4, 0)
- ways(2, 3, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 4 \* 0 + 0

### ways(2, 4, 0)

Clause 17, line 46:

?n = 1, ?tables = 4, ?same = 0, ?fewer = 3, ?less = 0, ?most = 12, ?next = 2, ?number = 0

- ways(1, 4, 0)
- ways(1, 3, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 4 \* 0 + 0

### ways(1, 4, 0)

Clause 17, line 46:

?n = 0, ?tables = 4, ?same = 0, ?fewer = 3, ?less = 0, ?most = 12, ?next = 1, ?number = 0

- ways(0, 4, 0)
- ways(0, 3, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 4 \* 0 + 0

### ways(0, 4, 0)

Clause 15, line 30:

?tables = 4, ?number = 0

- tables(4)
- ?tables must be a number
- 0 = max(0, 1 - 4)

### ways(0, 3, 0)

Clause 15, line 30:

?tables = 3, ?number = 0

- tables(3)
- ?tables must be a number
- 0 = max(0, 1 - 3)

### ways(1, 3, 0)

Clause 17, line 46:

?n = 0, ?tables = 3, ?same = 0, ?fewer = 2, ?less = 0, ?most = 12, ?next = 1, ?number = 0

- ways(0, 3, 0)
- ways(0, 2, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 3 \* 0 + 0

### ways(0, 2, 0)

Clause 15, line 30:

?tables = 2, ?number = 0

- tables(2)
- ?tables must be a number
- 0 = max(0, 1 - 2)

### ways(2, 3, 0)

Clause 17, line 46:

?n = 1, ?tables = 3, ?same = 0, ?fewer = 2, ?less = 0, ?most = 12, ?next = 2, ?number = 0

- ways(1, 3, 0)
- ways(1, 2, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 3 \* 0 + 0

### ways(1, 2, 0)

Clause 17, line 46:

?n = 0, ?tables = 2, ?same = 0, ?fewer = 1, ?less = 0, ?most = 12, ?next = 1, ?number = 0

- ways(0, 2, 0)
- ways(0, 1, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 2 \* 0 + 0

### ways(0, 1, 0)

Clause 15, line 30:

?tables = 1, ?number = 0

- tables(1)
- ?tables must be a number
- 0 = max(0, 1 - 1)

### ways(3, 3, 1)

Clause 17, line 46:

?n = 2, ?tables = 3, ?same = 0, ?fewer = 2, ?less = 1, ?most = 12, ?next = 3, ?number = 1

- ways(2, 3, 0)
- ways(2, 2, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 3 \* 0 + 1

### ways(2, 2, 1)

Clause 17, line 46:

?n = 1, ?tables = 2, ?same = 0, ?fewer = 1, ?less = 1, ?most = 12, ?next = 2, ?number = 1

- ways(1, 2, 0)
- ways(1, 1, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 2 \* 0 + 1

### ways(1, 1, 1)

Clause 17, line 46:

?n = 0, ?tables = 1, ?same = 0, ?fewer = 0, ?less = 1, ?most = 12, ?next = 1, ?number = 1

- ways(0, 1, 0)
- ways(0, 0, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 0 + 1

### ways(0, 0, 1)

Clause 15, line 30:

?tables = 0, ?number = 1

- tables(0)
- ?tables must be a number
- 1 = max(0, 1 - 0)

### ways(4, 3, 6)

Clause 17, line 46:

?n = 3, ?tables = 3, ?same = 1, ?fewer = 2, ?less = 3, ?most = 12, ?next = 4, ?number = 6

- ways(3, 3, 1)
- ways(3, 2, 3)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 6 = 3 \* 1 + 3

### ways(3, 2, 3)

Clause 17, line 46:

?n = 2, ?tables = 2, ?same = 1, ?fewer = 1, ?less = 1, ?most = 12, ?next = 3, ?number = 3

- ways(2, 2, 1)
- ways(2, 1, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 3 = 2 \* 1 + 1

### ways(2, 1, 1)

Clause 17, line 46:

?n = 1, ?tables = 1, ?same = 1, ?fewer = 0, ?less = 0, ?most = 12, ?next = 2, ?number = 1

- ways(1, 1, 1)
- ways(1, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 1 + 0

### ways(1, 0, 0)

Clause 16, line 37:

?n = 0, ?number = 1, ?most = 12, ?next = 1

- ways(0, 0, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12

### ways(5, 3, 25)

Clause 17, line 46:

?n = 4, ?tables = 3, ?same = 6, ?fewer = 2, ?less = 7, ?most = 12, ?next = 5, ?number = 25

- ways(4, 3, 6)
- ways(4, 2, 7)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 25 = 3 \* 6 + 7

### ways(4, 2, 7)

Clause 17, line 46:

?n = 3, ?tables = 2, ?same = 3, ?fewer = 1, ?less = 1, ?most = 12, ?next = 4, ?number = 7

- ways(3, 2, 3)
- ways(3, 1, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 7 = 2 \* 3 + 1

### ways(3, 1, 1)

Clause 17, line 46:

?n = 2, ?tables = 1, ?same = 1, ?fewer = 0, ?less = 0, ?most = 12, ?next = 3, ?number = 1

- ways(2, 1, 1)
- ways(2, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 1 + 0

### ways(2, 0, 0)

Clause 16, line 37:

?n = 1, ?number = 0, ?most = 12, ?next = 2

- ways(1, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12

### ways(6, 3, 90)

Clause 17, line 46:

?n = 5, ?tables = 3, ?same = 25, ?fewer = 2, ?less = 15, ?most = 12, ?next = 6, ?number = 90

- ways(5, 3, 25)
- ways(5, 2, 15)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 90 = 3 \* 25 + 15

### ways(5, 2, 15)

Clause 17, line 46:

?n = 4, ?tables = 2, ?same = 7, ?fewer = 1, ?less = 1, ?most = 12, ?next = 5, ?number = 15

- ways(4, 2, 7)
- ways(4, 1, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 15 = 2 \* 7 + 1

### ways(4, 1, 1)

Clause 17, line 46:

?n = 3, ?tables = 1, ?same = 1, ?fewer = 0, ?less = 0, ?most = 12, ?next = 4, ?number = 1

- ways(3, 1, 1)
- ways(3, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 1 + 0

### ways(3, 0, 0)

Clause 16, line 37:

?n = 2, ?number = 0, ?most = 12, ?next = 3

- ways(2, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12

### ways(7, 3, 301)

Clause 17, line 46:

?n = 6, ?tables = 3, ?same = 90, ?fewer = 2, ?less = 31, ?most = 12, ?next = 7, ?number = 301

- ways(6, 3, 90)
- ways(6, 2, 31)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 301 = 3 \* 90 + 31

### ways(6, 2, 31)

Clause 17, line 46:

?n = 5, ?tables = 2, ?same = 15, ?fewer = 1, ?less = 1, ?most = 12, ?next = 6, ?number = 31

- ways(5, 2, 15)
- ways(5, 1, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 31 = 2 \* 15 + 1

### ways(5, 1, 1)

Clause 17, line 46:

?n = 4, ?tables = 1, ?same = 1, ?fewer = 0, ?less = 0, ?most = 12, ?next = 5, ?number = 1

- ways(4, 1, 1)
- ways(4, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 1 + 0

### ways(4, 0, 0)

Clause 16, line 37:

?n = 3, ?number = 0, ?most = 12, ?next = 4

- ways(3, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12

### ways(8, 3, 966)

Clause 17, line 46:

?n = 7, ?tables = 3, ?same = 301, ?fewer = 2, ?less = 63, ?most = 12, ?next = 8, ?number = 966

- ways(7, 3, 301)
- ways(7, 2, 63)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 966 = 3 \* 301 + 63

### ways(7, 2, 63)

Clause 17, line 46:

?n = 6, ?tables = 2, ?same = 31, ?fewer = 1, ?less = 1, ?most = 12, ?next = 7, ?number = 63

- ways(6, 2, 31)
- ways(6, 1, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 63 = 2 \* 31 + 1

### ways(6, 1, 1)

Clause 17, line 46:

?n = 5, ?tables = 1, ?same = 1, ?fewer = 0, ?less = 0, ?most = 12, ?next = 6, ?number = 1

- ways(5, 1, 1)
- ways(5, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 1 + 0

### ways(5, 0, 0)

Clause 16, line 37:

?n = 4, ?number = 0, ?most = 12, ?next = 5

- ways(4, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12

### ways(9, 3, 3025)

Clause 17, line 46:

?n = 8, ?tables = 3, ?same = 966, ?fewer = 2, ?less = 127, ?most = 12, ?next = 9, ?number = 3025

- ways(8, 3, 966)
- ways(8, 2, 127)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 3025 = 3 \* 966 + 127

### ways(8, 2, 127)

Clause 17, line 46:

?n = 7, ?tables = 2, ?same = 63, ?fewer = 1, ?less = 1, ?most = 12, ?next = 8, ?number = 127

- ways(7, 2, 63)
- ways(7, 1, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 127 = 2 \* 63 + 1

### ways(7, 1, 1)

Clause 17, line 46:

?n = 6, ?tables = 1, ?same = 1, ?fewer = 0, ?less = 0, ?most = 12, ?next = 7, ?number = 1

- ways(6, 1, 1)
- ways(6, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 1 + 0

### ways(6, 0, 0)

Clause 16, line 37:

?n = 5, ?number = 0, ?most = 12, ?next = 6

- ways(5, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12

### ways(0, 5, 0)

Clause 15, line 30:

?tables = 5, ?number = 0

- tables(5)
- ?tables must be a number
- 0 = max(0, 1 - 5)

### ways(0, 6, 0)

Clause 15, line 30:

?tables = 6, ?number = 0

- tables(6)
- ?tables must be a number
- 0 = max(0, 1 - 6)

### ways(0, 7, 0)

Clause 15, line 30:

?tables = 7, ?number = 0

- tables(7)
- ?tables must be a number
- 0 = max(0, 1 - 7)

### ways(0, 8, 0)

Clause 15, line 30:

?tables = 8, ?number = 0

- tables(8)
- ?tables must be a number
- 0 = max(0, 1 - 8)

### ways(0, 9, 0)

Clause 15, line 30:

?tables = 9, ?number = 0

- tables(9)
- ?tables must be a number
- 0 = max(0, 1 - 9)

### ways(0, 10, 0)

Clause 15, line 30:

?tables = 10, ?number = 0

- tables(10)
- ?tables must be a number
- 0 = max(0, 1 - 10)

### ways(0, 11, 0)

Clause 15, line 30:

?tables = 11, ?number = 0

- tables(11)
- ?tables must be a number
- 0 = max(0, 1 - 11)

### ways(0, 12, 0)

Clause 15, line 30:

?tables = 12, ?number = 0

- tables(12)
- ?tables must be a number
- 0 = max(0, 1 - 12)

### ways(1, 5, 0)

Clause 17, line 46:

?n = 0, ?tables = 5, ?same = 0, ?fewer = 4, ?less = 0, ?most = 12, ?next = 1, ?number = 0

- ways(0, 5, 0)
- ways(0, 4, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 5 \* 0 + 0

### ways(1, 6, 0)

Clause 17, line 46:

?n = 0, ?tables = 6, ?same = 0, ?fewer = 5, ?less = 0, ?most = 12, ?next = 1, ?number = 0

- ways(0, 6, 0)
- ways(0, 5, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 6 \* 0 + 0

### ways(1, 7, 0)

Clause 17, line 46:

?n = 0, ?tables = 7, ?same = 0, ?fewer = 6, ?less = 0, ?most = 12, ?next = 1, ?number = 0

- ways(0, 7, 0)
- ways(0, 6, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 7 \* 0 + 0

### ways(1, 8, 0)

Clause 17, line 46:

?n = 0, ?tables = 8, ?same = 0, ?fewer = 7, ?less = 0, ?most = 12, ?next = 1, ?number = 0

- ways(0, 8, 0)
- ways(0, 7, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 8 \* 0 + 0

### ways(1, 9, 0)

Clause 17, line 46:

?n = 0, ?tables = 9, ?same = 0, ?fewer = 8, ?less = 0, ?most = 12, ?next = 1, ?number = 0

- ways(0, 9, 0)
- ways(0, 8, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 9 \* 0 + 0

### ways(1, 10, 0)

Clause 17, line 46:

?n = 0, ?tables = 10, ?same = 0, ?fewer = 9, ?less = 0, ?most = 12, ?next = 1, ?number = 0

- ways(0, 10, 0)
- ways(0, 9, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 10 \* 0 + 0

### ways(1, 11, 0)

Clause 17, line 46:

?n = 0, ?tables = 11, ?same = 0, ?fewer = 10, ?less = 0, ?most = 12, ?next = 1, ?number = 0

- ways(0, 11, 0)
- ways(0, 10, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 11 \* 0 + 0

### ways(1, 12, 0)

Clause 17, line 46:

?n = 0, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 0, ?most = 12, ?next = 1, ?number = 0

- ways(0, 12, 0)
- ways(0, 11, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 12 \* 0 + 0

### ways(2, 5, 0)

Clause 17, line 46:

?n = 1, ?tables = 5, ?same = 0, ?fewer = 4, ?less = 0, ?most = 12, ?next = 2, ?number = 0

- ways(1, 5, 0)
- ways(1, 4, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 5 \* 0 + 0

### ways(2, 6, 0)

Clause 17, line 46:

?n = 1, ?tables = 6, ?same = 0, ?fewer = 5, ?less = 0, ?most = 12, ?next = 2, ?number = 0

- ways(1, 6, 0)
- ways(1, 5, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 6 \* 0 + 0

### ways(2, 7, 0)

Clause 17, line 46:

?n = 1, ?tables = 7, ?same = 0, ?fewer = 6, ?less = 0, ?most = 12, ?next = 2, ?number = 0

- ways(1, 7, 0)
- ways(1, 6, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 7 \* 0 + 0

### ways(2, 8, 0)

Clause 17, line 46:

?n = 1, ?tables = 8, ?same = 0, ?fewer = 7, ?less = 0, ?most = 12, ?next = 2, ?number = 0

- ways(1, 8, 0)
- ways(1, 7, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 8 \* 0 + 0

### ways(2, 9, 0)

Clause 17, line 46:

?n = 1, ?tables = 9, ?same = 0, ?fewer = 8, ?less = 0, ?most = 12, ?next = 2, ?number = 0

- ways(1, 9, 0)
- ways(1, 8, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 9 \* 0 + 0

### ways(2, 10, 0)

Clause 17, line 46:

?n = 1, ?tables = 10, ?same = 0, ?fewer = 9, ?less = 0, ?most = 12, ?next = 2, ?number = 0

- ways(1, 10, 0)
- ways(1, 9, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 10 \* 0 + 0

### ways(2, 11, 0)

Clause 17, line 46:

?n = 1, ?tables = 11, ?same = 0, ?fewer = 10, ?less = 0, ?most = 12, ?next = 2, ?number = 0

- ways(1, 11, 0)
- ways(1, 10, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 11 \* 0 + 0

### ways(2, 12, 0)

Clause 17, line 46:

?n = 1, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 0, ?most = 12, ?next = 2, ?number = 0

- ways(1, 12, 0)
- ways(1, 11, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 12 \* 0 + 0

### ways(3, 5, 0)

Clause 17, line 46:

?n = 2, ?tables = 5, ?same = 0, ?fewer = 4, ?less = 0, ?most = 12, ?next = 3, ?number = 0

- ways(2, 5, 0)
- ways(2, 4, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 5 \* 0 + 0

### ways(3, 6, 0)

Clause 17, line 46:

?n = 2, ?tables = 6, ?same = 0, ?fewer = 5, ?less = 0, ?most = 12, ?next = 3, ?number = 0

- ways(2, 6, 0)
- ways(2, 5, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 6 \* 0 + 0

### ways(3, 7, 0)

Clause 17, line 46:

?n = 2, ?tables = 7, ?same = 0, ?fewer = 6, ?less = 0, ?most = 12, ?next = 3, ?number = 0

- ways(2, 7, 0)
- ways(2, 6, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 7 \* 0 + 0

### ways(3, 8, 0)

Clause 17, line 46:

?n = 2, ?tables = 8, ?same = 0, ?fewer = 7, ?less = 0, ?most = 12, ?next = 3, ?number = 0

- ways(2, 8, 0)
- ways(2, 7, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 8 \* 0 + 0

### ways(3, 9, 0)

Clause 17, line 46:

?n = 2, ?tables = 9, ?same = 0, ?fewer = 8, ?less = 0, ?most = 12, ?next = 3, ?number = 0

- ways(2, 9, 0)
- ways(2, 8, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 9 \* 0 + 0

### ways(3, 10, 0)

Clause 17, line 46:

?n = 2, ?tables = 10, ?same = 0, ?fewer = 9, ?less = 0, ?most = 12, ?next = 3, ?number = 0

- ways(2, 10, 0)
- ways(2, 9, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 10 \* 0 + 0

### ways(3, 11, 0)

Clause 17, line 46:

?n = 2, ?tables = 11, ?same = 0, ?fewer = 10, ?less = 0, ?most = 12, ?next = 3, ?number = 0

- ways(2, 11, 0)
- ways(2, 10, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 11 \* 0 + 0

### ways(3, 12, 0)

Clause 17, line 46:

?n = 2, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 0, ?most = 12, ?next = 3, ?number = 0

- ways(2, 12, 0)
- ways(2, 11, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 12 \* 0 + 0

### ways(4, 5, 0)

Clause 17, line 46:

?n = 3, ?tables = 5, ?same = 0, ?fewer = 4, ?less = 0, ?most = 12, ?next = 4, ?number = 0

- ways(3, 5, 0)
- ways(3, 4, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 5 \* 0 + 0

### ways(4, 6, 0)

Clause 17, line 46:

?n = 3, ?tables = 6, ?same = 0, ?fewer = 5, ?less = 0, ?most = 12, ?next = 4, ?number = 0

- ways(3, 6, 0)
- ways(3, 5, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 6 \* 0 + 0

### ways(4, 7, 0)

Clause 17, line 46:

?n = 3, ?tables = 7, ?same = 0, ?fewer = 6, ?less = 0, ?most = 12, ?next = 4, ?number = 0

- ways(3, 7, 0)
- ways(3, 6, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 7 \* 0 + 0

### ways(4, 8, 0)

Clause 17, line 46:

?n = 3, ?tables = 8, ?same = 0, ?fewer = 7, ?less = 0, ?most = 12, ?next = 4, ?number = 0

- ways(3, 8, 0)
- ways(3, 7, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 8 \* 0 + 0

### ways(4, 9, 0)

Clause 17, line 46:

?n = 3, ?tables = 9, ?same = 0, ?fewer = 8, ?less = 0, ?most = 12, ?next = 4, ?number = 0

- ways(3, 9, 0)
- ways(3, 8, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 9 \* 0 + 0

### ways(4, 10, 0)

Clause 17, line 46:

?n = 3, ?tables = 10, ?same = 0, ?fewer = 9, ?less = 0, ?most = 12, ?next = 4, ?number = 0

- ways(3, 10, 0)
- ways(3, 9, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 10 \* 0 + 0

### ways(4, 11, 0)

Clause 17, line 46:

?n = 3, ?tables = 11, ?same = 0, ?fewer = 10, ?less = 0, ?most = 12, ?next = 4, ?number = 0

- ways(3, 11, 0)
- ways(3, 10, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 11 \* 0 + 0

### ways(4, 12, 0)

Clause 17, line 46:

?n = 3, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 0, ?most = 12, ?next = 4, ?number = 0

- ways(3, 12, 0)
- ways(3, 11, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 12 \* 0 + 0

### ways(5, 5, 1)

Clause 17, line 46:

?n = 4, ?tables = 5, ?same = 0, ?fewer = 4, ?less = 1, ?most = 12, ?next = 5, ?number = 1

- ways(4, 5, 0)
- ways(4, 4, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 5 \* 0 + 1

### ways(5, 6, 0)

Clause 17, line 46:

?n = 4, ?tables = 6, ?same = 0, ?fewer = 5, ?less = 0, ?most = 12, ?next = 5, ?number = 0

- ways(4, 6, 0)
- ways(4, 5, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 6 \* 0 + 0

### ways(5, 7, 0)

Clause 17, line 46:

?n = 4, ?tables = 7, ?same = 0, ?fewer = 6, ?less = 0, ?most = 12, ?next = 5, ?number = 0

- ways(4, 7, 0)
- ways(4, 6, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 7 \* 0 + 0

### ways(5, 8, 0)

Clause 17, line 46:

?n = 4, ?tables = 8, ?same = 0, ?fewer = 7, ?less = 0, ?most = 12, ?next = 5, ?number = 0

- ways(4, 8, 0)
- ways(4, 7, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 8 \* 0 + 0

### ways(5, 9, 0)

Clause 17, line 46:

?n = 4, ?tables = 9, ?same = 0, ?fewer = 8, ?less = 0, ?most = 12, ?next = 5, ?number = 0

- ways(4, 9, 0)
- ways(4, 8, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 9 \* 0 + 0

### ways(5, 10, 0)

Clause 17, line 46:

?n = 4, ?tables = 10, ?same = 0, ?fewer = 9, ?less = 0, ?most = 12, ?next = 5, ?number = 0

- ways(4, 10, 0)
- ways(4, 9, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 10 \* 0 + 0

### ways(5, 11, 0)

Clause 17, line 46:

?n = 4, ?tables = 11, ?same = 0, ?fewer = 10, ?less = 0, ?most = 12, ?next = 5, ?number = 0

- ways(4, 11, 0)
- ways(4, 10, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 11 \* 0 + 0

### ways(5, 12, 0)

Clause 17, line 46:

?n = 4, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 0, ?most = 12, ?next = 5, ?number = 0

- ways(4, 12, 0)
- ways(4, 11, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 12 \* 0 + 0

### ways(6, 5, 15)

Clause 17, line 46:

?n = 5, ?tables = 5, ?same = 1, ?fewer = 4, ?less = 10, ?most = 12, ?next = 6, ?number = 15

- ways(5, 5, 1)
- ways(5, 4, 10)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 15 = 5 \* 1 + 10

### ways(6, 6, 1)

Clause 17, line 46:

?n = 5, ?tables = 6, ?same = 0, ?fewer = 5, ?less = 1, ?most = 12, ?next = 6, ?number = 1

- ways(5, 6, 0)
- ways(5, 5, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 6 \* 0 + 1

### ways(6, 7, 0)

Clause 17, line 46:

?n = 5, ?tables = 7, ?same = 0, ?fewer = 6, ?less = 0, ?most = 12, ?next = 6, ?number = 0

- ways(5, 7, 0)
- ways(5, 6, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 7 \* 0 + 0

### ways(6, 8, 0)

Clause 17, line 46:

?n = 5, ?tables = 8, ?same = 0, ?fewer = 7, ?less = 0, ?most = 12, ?next = 6, ?number = 0

- ways(5, 8, 0)
- ways(5, 7, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 8 \* 0 + 0

### ways(6, 9, 0)

Clause 17, line 46:

?n = 5, ?tables = 9, ?same = 0, ?fewer = 8, ?less = 0, ?most = 12, ?next = 6, ?number = 0

- ways(5, 9, 0)
- ways(5, 8, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 9 \* 0 + 0

### ways(6, 10, 0)

Clause 17, line 46:

?n = 5, ?tables = 10, ?same = 0, ?fewer = 9, ?less = 0, ?most = 12, ?next = 6, ?number = 0

- ways(5, 10, 0)
- ways(5, 9, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 10 \* 0 + 0

### ways(6, 11, 0)

Clause 17, line 46:

?n = 5, ?tables = 11, ?same = 0, ?fewer = 10, ?less = 0, ?most = 12, ?next = 6, ?number = 0

- ways(5, 11, 0)
- ways(5, 10, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 11 \* 0 + 0

### ways(6, 12, 0)

Clause 17, line 46:

?n = 5, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 0, ?most = 12, ?next = 6, ?number = 0

- ways(5, 12, 0)
- ways(5, 11, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 12 \* 0 + 0

### ways(7, 0, 0)

Clause 16, line 37:

?n = 6, ?number = 0, ?most = 12, ?next = 7

- ways(6, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12

### ways(7, 5, 140)

Clause 17, line 46:

?n = 6, ?tables = 5, ?same = 15, ?fewer = 4, ?less = 65, ?most = 12, ?next = 7, ?number = 140

- ways(6, 5, 15)
- ways(6, 4, 65)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 140 = 5 \* 15 + 65

### ways(7, 6, 21)

Clause 17, line 46:

?n = 6, ?tables = 6, ?same = 1, ?fewer = 5, ?less = 15, ?most = 12, ?next = 7, ?number = 21

- ways(6, 6, 1)
- ways(6, 5, 15)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 21 = 6 \* 1 + 15

### ways(7, 7, 1)

Clause 17, line 46:

?n = 6, ?tables = 7, ?same = 0, ?fewer = 6, ?less = 1, ?most = 12, ?next = 7, ?number = 1

- ways(6, 7, 0)
- ways(6, 6, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 7 \* 0 + 1

### ways(7, 8, 0)

Clause 17, line 46:

?n = 6, ?tables = 8, ?same = 0, ?fewer = 7, ?less = 0, ?most = 12, ?next = 7, ?number = 0

- ways(6, 8, 0)
- ways(6, 7, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 8 \* 0 + 0

### ways(7, 9, 0)

Clause 17, line 46:

?n = 6, ?tables = 9, ?same = 0, ?fewer = 8, ?less = 0, ?most = 12, ?next = 7, ?number = 0

- ways(6, 9, 0)
- ways(6, 8, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 9 \* 0 + 0

### ways(7, 10, 0)

Clause 17, line 46:

?n = 6, ?tables = 10, ?same = 0, ?fewer = 9, ?less = 0, ?most = 12, ?next = 7, ?number = 0

- ways(6, 10, 0)
- ways(6, 9, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 10 \* 0 + 0

### ways(7, 11, 0)

Clause 17, line 46:

?n = 6, ?tables = 11, ?same = 0, ?fewer = 10, ?less = 0, ?most = 12, ?next = 7, ?number = 0

- ways(6, 11, 0)
- ways(6, 10, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 11 \* 0 + 0

### ways(7, 12, 0)

Clause 17, line 46:

?n = 6, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 0, ?most = 12, ?next = 7, ?number = 0

- ways(6, 12, 0)
- ways(6, 11, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 12 \* 0 + 0

### ways(8, 0, 0)

Clause 16, line 37:

?n = 7, ?number = 0, ?most = 12, ?next = 8

- ways(7, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12

### ways(8, 1, 1)

Clause 17, line 46:

?n = 7, ?tables = 1, ?same = 1, ?fewer = 0, ?less = 0, ?most = 12, ?next = 8, ?number = 1

- ways(7, 1, 1)
- ways(7, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 1 + 0

### ways(8, 5, 1050)

Clause 17, line 46:

?n = 7, ?tables = 5, ?same = 140, ?fewer = 4, ?less = 350, ?most = 12, ?next = 8, ?number = 1050

- ways(7, 5, 140)
- ways(7, 4, 350)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 1050 = 5 \* 140 + 350

### ways(8, 6, 266)

Clause 17, line 46:

?n = 7, ?tables = 6, ?same = 21, ?fewer = 5, ?less = 140, ?most = 12, ?next = 8, ?number = 266

- ways(7, 6, 21)
- ways(7, 5, 140)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 266 = 6 \* 21 + 140

### ways(8, 7, 28)

Clause 17, line 46:

?n = 7, ?tables = 7, ?same = 1, ?fewer = 6, ?less = 21, ?most = 12, ?next = 8, ?number = 28

- ways(7, 7, 1)
- ways(7, 6, 21)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 28 = 7 \* 1 + 21

### ways(8, 8, 1)

Clause 17, line 46:

?n = 7, ?tables = 8, ?same = 0, ?fewer = 7, ?less = 1, ?most = 12, ?next = 8, ?number = 1

- ways(7, 8, 0)
- ways(7, 7, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 8 \* 0 + 1

### ways(8, 9, 0)

Clause 17, line 46:

?n = 7, ?tables = 9, ?same = 0, ?fewer = 8, ?less = 0, ?most = 12, ?next = 8, ?number = 0

- ways(7, 9, 0)
- ways(7, 8, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 9 \* 0 + 0

### ways(8, 10, 0)

Clause 17, line 46:

?n = 7, ?tables = 10, ?same = 0, ?fewer = 9, ?less = 0, ?most = 12, ?next = 8, ?number = 0

- ways(7, 10, 0)
- ways(7, 9, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 10 \* 0 + 0

### ways(8, 11, 0)

Clause 17, line 46:

?n = 7, ?tables = 11, ?same = 0, ?fewer = 10, ?less = 0, ?most = 12, ?next = 8, ?number = 0

- ways(7, 11, 0)
- ways(7, 10, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 11 \* 0 + 0

### ways(8, 12, 0)

Clause 17, line 46:

?n = 7, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 0, ?most = 12, ?next = 8, ?number = 0

- ways(7, 12, 0)
- ways(7, 11, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 12 \* 0 + 0

### ways(9, 0, 0)

Clause 16, line 37:

?n = 8, ?number = 0, ?most = 12, ?next = 9

- ways(8, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12

### ways(9, 1, 1)

Clause 17, line 46:

?n = 8, ?tables = 1, ?same = 1, ?fewer = 0, ?less = 0, ?most = 12, ?next = 9, ?number = 1

- ways(8, 1, 1)
- ways(8, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 1 + 0

### ways(9, 2, 255)

Clause 17, line 46:

?n = 8, ?tables = 2, ?same = 127, ?fewer = 1, ?less = 1, ?most = 12, ?next = 9, ?number = 255

- ways(8, 2, 127)
- ways(8, 1, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 255 = 2 \* 127 + 1

### ways(9, 5, 6951)

Clause 17, line 46:

?n = 8, ?tables = 5, ?same = 1050, ?fewer = 4, ?less = 1701, ?most = 12, ?next = 9, ?number = 6951

- ways(8, 5, 1050)
- ways(8, 4, 1701)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 6951 = 5 \* 1050 + 1701

### ways(9, 6, 2646)

Clause 17, line 46:

?n = 8, ?tables = 6, ?same = 266, ?fewer = 5, ?less = 1050, ?most = 12, ?next = 9, ?number = 2646

- ways(8, 6, 266)
- ways(8, 5, 1050)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 2646 = 6 \* 266 + 1050

### ways(9, 7, 462)

Clause 17, line 46:

?n = 8, ?tables = 7, ?same = 28, ?fewer = 6, ?less = 266, ?most = 12, ?next = 9, ?number = 462

- ways(8, 7, 28)
- ways(8, 6, 266)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 462 = 7 \* 28 + 266

### ways(9, 8, 36)

Clause 17, line 46:

?n = 8, ?tables = 8, ?same = 1, ?fewer = 7, ?less = 28, ?most = 12, ?next = 9, ?number = 36

- ways(8, 8, 1)
- ways(8, 7, 28)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 36 = 8 \* 1 + 28

### ways(9, 9, 1)

Clause 17, line 46:

?n = 8, ?tables = 9, ?same = 0, ?fewer = 8, ?less = 1, ?most = 12, ?next = 9, ?number = 1

- ways(8, 9, 0)
- ways(8, 8, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 9 \* 0 + 1

### ways(9, 10, 0)

Clause 17, line 46:

?n = 8, ?tables = 10, ?same = 0, ?fewer = 9, ?less = 0, ?most = 12, ?next = 9, ?number = 0

- ways(8, 10, 0)
- ways(8, 9, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 10 \* 0 + 0

### ways(9, 11, 0)

Clause 17, line 46:

?n = 8, ?tables = 11, ?same = 0, ?fewer = 10, ?less = 0, ?most = 12, ?next = 9, ?number = 0

- ways(8, 11, 0)
- ways(8, 10, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 11 \* 0 + 0

### ways(9, 12, 0)

Clause 17, line 46:

?n = 8, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 0, ?most = 12, ?next = 9, ?number = 0

- ways(8, 12, 0)
- ways(8, 11, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 12 \* 0 + 0

### ways(10, 0, 0)

Clause 16, line 37:

?n = 9, ?number = 0, ?most = 12, ?next = 10

- ways(9, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12

### ways(10, 1, 1)

Clause 17, line 46:

?n = 9, ?tables = 1, ?same = 1, ?fewer = 0, ?less = 0, ?most = 12, ?next = 10, ?number = 1

- ways(9, 1, 1)
- ways(9, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 1 + 0

### ways(10, 2, 511)

Clause 17, line 46:

?n = 9, ?tables = 2, ?same = 255, ?fewer = 1, ?less = 1, ?most = 12, ?next = 10, ?number = 511

- ways(9, 2, 255)
- ways(9, 1, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 511 = 2 \* 255 + 1

### ways(10, 3, 9330)

Clause 17, line 46:

?n = 9, ?tables = 3, ?same = 3025, ?fewer = 2, ?less = 255, ?most = 12, ?next = 10, ?number = 9330

- ways(9, 3, 3025)
- ways(9, 2, 255)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 9330 = 3 \* 3025 + 255

### ways(10, 5, 42525)

Clause 17, line 46:

?n = 9, ?tables = 5, ?same = 6951, ?fewer = 4, ?less = 7770, ?most = 12, ?next = 10, ?number = 42525

- ways(9, 5, 6951)
- ways(9, 4, 7770)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 42525 = 5 \* 6951 + 7770

### ways(10, 6, 22827)

Clause 17, line 46:

?n = 9, ?tables = 6, ?same = 2646, ?fewer = 5, ?less = 6951, ?most = 12, ?next = 10, ?number = 22827

- ways(9, 6, 2646)
- ways(9, 5, 6951)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 22827 = 6 \* 2646 + 6951

### ways(10, 7, 5880)

Clause 17, line 46:

?n = 9, ?tables = 7, ?same = 462, ?fewer = 6, ?less = 2646, ?most = 12, ?next = 10, ?number = 5880

- ways(9, 7, 462)
- ways(9, 6, 2646)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 5880 = 7 \* 462 + 2646

### ways(10, 8, 750)

Clause 17, line 46:

?n = 9, ?tables = 8, ?same = 36, ?fewer = 7, ?less = 462, ?most = 12, ?next = 10, ?number = 750

- ways(9, 8, 36)
- ways(9, 7, 462)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 750 = 8 \* 36 + 462

### ways(10, 9, 45)

Clause 17, line 46:

?n = 9, ?tables = 9, ?same = 1, ?fewer = 8, ?less = 36, ?most = 12, ?next = 10, ?number = 45

- ways(9, 9, 1)
- ways(9, 8, 36)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 45 = 9 \* 1 + 36

### ways(10, 10, 1)

Clause 17, line 46:

?n = 9, ?tables = 10, ?same = 0, ?fewer = 9, ?less = 1, ?most = 12, ?next = 10, ?number = 1

- ways(9, 10, 0)
- ways(9, 9, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 10 \* 0 + 1

### ways(10, 11, 0)

Clause 17, line 46:

?n = 9, ?tables = 11, ?same = 0, ?fewer = 10, ?less = 0, ?most = 12, ?next = 10, ?number = 0

- ways(9, 11, 0)
- ways(9, 10, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 11 \* 0 + 0

### ways(10, 12, 0)

Clause 17, line 46:

?n = 9, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 0, ?most = 12, ?next = 10, ?number = 0

- ways(9, 12, 0)
- ways(9, 11, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 12 \* 0 + 0

### ways(11, 0, 0)

Clause 16, line 37:

?n = 10, ?number = 0, ?most = 12, ?next = 11

- ways(10, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12

### ways(11, 1, 1)

Clause 17, line 46:

?n = 10, ?tables = 1, ?same = 1, ?fewer = 0, ?less = 0, ?most = 12, ?next = 11, ?number = 1

- ways(10, 1, 1)
- ways(10, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 1 + 0

### ways(11, 2, 1023)

Clause 17, line 46:

?n = 10, ?tables = 2, ?same = 511, ?fewer = 1, ?less = 1, ?most = 12, ?next = 11, ?number = 1023

- ways(10, 2, 511)
- ways(10, 1, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 1023 = 2 \* 511 + 1

### ways(11, 3, 28501)

Clause 17, line 46:

?n = 10, ?tables = 3, ?same = 9330, ?fewer = 2, ?less = 511, ?most = 12, ?next = 11, ?number = 28501

- ways(10, 3, 9330)
- ways(10, 2, 511)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 28501 = 3 \* 9330 + 511

### ways(11, 4, 145750)

Clause 17, line 46:

?n = 10, ?tables = 4, ?same = 34105, ?fewer = 3, ?less = 9330, ?most = 12, ?next = 11, ?number = 145750

- ways(10, 4, 34105)
- ways(10, 3, 9330)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 145750 = 4 \* 34105 + 9330

### ways(11, 5, 246730)

Clause 17, line 46:

?n = 10, ?tables = 5, ?same = 42525, ?fewer = 4, ?less = 34105, ?most = 12, ?next = 11, ?number = 246730

- ways(10, 5, 42525)
- ways(10, 4, 34105)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 246730 = 5 \* 42525 + 34105

### ways(11, 6, 179487)

Clause 17, line 46:

?n = 10, ?tables = 6, ?same = 22827, ?fewer = 5, ?less = 42525, ?most = 12, ?next = 11, ?number = 179487

- ways(10, 6, 22827)
- ways(10, 5, 42525)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 179487 = 6 \* 22827 + 42525

### ways(11, 7, 63987)

Clause 17, line 46:

?n = 10, ?tables = 7, ?same = 5880, ?fewer = 6, ?less = 22827, ?most = 12, ?next = 11, ?number = 63987

- ways(10, 7, 5880)
- ways(10, 6, 22827)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 63987 = 7 \* 5880 + 22827

### ways(11, 8, 11880)

Clause 17, line 46:

?n = 10, ?tables = 8, ?same = 750, ?fewer = 7, ?less = 5880, ?most = 12, ?next = 11, ?number = 11880

- ways(10, 8, 750)
- ways(10, 7, 5880)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 11880 = 8 \* 750 + 5880

### ways(11, 9, 1155)

Clause 17, line 46:

?n = 10, ?tables = 9, ?same = 45, ?fewer = 8, ?less = 750, ?most = 12, ?next = 11, ?number = 1155

- ways(10, 9, 45)
- ways(10, 8, 750)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 1155 = 9 \* 45 + 750

### ways(11, 10, 55)

Clause 17, line 46:

?n = 10, ?tables = 10, ?same = 1, ?fewer = 9, ?less = 45, ?most = 12, ?next = 11, ?number = 55

- ways(10, 10, 1)
- ways(10, 9, 45)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 55 = 10 \* 1 + 45

### ways(11, 11, 1)

Clause 17, line 46:

?n = 10, ?tables = 11, ?same = 0, ?fewer = 10, ?less = 1, ?most = 12, ?next = 11, ?number = 1

- ways(10, 11, 0)
- ways(10, 10, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 11 \* 0 + 1

### ways(11, 12, 0)

Clause 17, line 46:

?n = 10, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 0, ?most = 12, ?next = 11, ?number = 0

- ways(10, 12, 0)
- ways(10, 11, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 12
- ?same must be a number
- ?less must be a number
- 0 = 12 \* 0 + 0

### ways(12, 0, 0)

Clause 16, line 37:

?n = 11, ?number = 0, ?most = 12, ?next = 12

- ways(11, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12

### ways(12, 1, 1)

Clause 17, line 46:

?n = 11, ?tables = 1, ?same = 1, ?fewer = 0, ?less = 0, ?most = 12, ?next = 12, ?number = 1

- ways(11, 1, 1)
- ways(11, 0, 0)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 1 = 0 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 1 \* 1 + 0

### ways(12, 2, 2047)

Clause 17, line 46:

?n = 11, ?tables = 2, ?same = 1023, ?fewer = 1, ?less = 1, ?most = 12, ?next = 12, ?number = 2047

- ways(11, 2, 1023)
- ways(11, 1, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 2 = 1 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 2047 = 2 \* 1023 + 1

### ways(12, 3, 86526)

Clause 17, line 46:

?n = 11, ?tables = 3, ?same = 28501, ?fewer = 2, ?less = 1023, ?most = 12, ?next = 12, ?number = 86526

- ways(11, 3, 28501)
- ways(11, 2, 1023)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 3 = 2 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 86526 = 3 \* 28501 + 1023

### ways(12, 4, 611501)

Clause 17, line 46:

?n = 11, ?tables = 4, ?same = 145750, ?fewer = 3, ?less = 28501, ?most = 12, ?next = 12, ?number = 611501

- ways(11, 4, 145750)
- ways(11, 3, 28501)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 4 = 3 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 611501 = 4 \* 145750 + 28501

### ways(12, 5, 1379400)

Clause 17, line 46:

?n = 11, ?tables = 5, ?same = 246730, ?fewer = 4, ?less = 145750, ?most = 12, ?next = 12, ?number = 1379400

- ways(11, 5, 246730)
- ways(11, 4, 145750)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 5 = 4 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 1379400 = 5 \* 246730 + 145750

### ways(12, 6, 1323652)

Clause 17, line 46:

?n = 11, ?tables = 6, ?same = 179487, ?fewer = 5, ?less = 246730, ?most = 12, ?next = 12, ?number = 1323652

- ways(11, 6, 179487)
- ways(11, 5, 246730)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 6 = 5 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 1323652 = 6 \* 179487 + 246730

### ways(12, 7, 627396)

Clause 17, line 46:

?n = 11, ?tables = 7, ?same = 63987, ?fewer = 6, ?less = 179487, ?most = 12, ?next = 12, ?number = 627396

- ways(11, 7, 63987)
- ways(11, 6, 179487)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 7 = 6 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 627396 = 7 \* 63987 + 179487

### ways(12, 8, 159027)

Clause 17, line 46:

?n = 11, ?tables = 8, ?same = 11880, ?fewer = 7, ?less = 63987, ?most = 12, ?next = 12, ?number = 159027

- ways(11, 8, 11880)
- ways(11, 7, 63987)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 8 = 7 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 159027 = 8 \* 11880 + 63987

### ways(12, 9, 22275)

Clause 17, line 46:

?n = 11, ?tables = 9, ?same = 1155, ?fewer = 8, ?less = 11880, ?most = 12, ?next = 12, ?number = 22275

- ways(11, 9, 1155)
- ways(11, 8, 11880)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 9 = 8 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 22275 = 9 \* 1155 + 11880

### ways(12, 10, 1705)

Clause 17, line 46:

?n = 11, ?tables = 10, ?same = 55, ?fewer = 9, ?less = 1155, ?most = 12, ?next = 12, ?number = 1705

- ways(11, 10, 55)
- ways(11, 9, 1155)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 10 = 9 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 1705 = 10 \* 55 + 1155

### ways(12, 11, 66)

Clause 17, line 46:

?n = 11, ?tables = 11, ?same = 1, ?fewer = 10, ?less = 55, ?most = 12, ?next = 12, ?number = 66

- ways(11, 11, 1)
- ways(11, 10, 55)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 11 = 10 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 66 = 11 \* 1 + 55

### ways(12, 12, 1)

Clause 17, line 46:

?n = 11, ?tables = 12, ?same = 0, ?fewer = 11, ?less = 1, ?most = 12, ?next = 12, ?number = 1

- ways(11, 12, 0)
- ways(11, 11, 1)
- guests(12)
- ?n must be a whole number, because it counts
- ?tables must be a number
- ?fewer must be a number
- 12 = 11 + 1
- ?n must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 12
- ?same must be a number
- ?less must be a number
- 1 = 12 \* 0 + 1

### question 2(1379400)

Clause 21, line 64:

?number = 1379400

- ways(12, 5, 1379400)

### question 3(115975)

Clause 23, line 65:

?number = 115975

- bell(10, 115975)

### bell(10, 115975)

Clause 18, line 56:

?guests = 10, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], ?number = 115975

- tables(10)
- every ?A for ways(10, ?B, ?A), ?ways must be a number: \[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\]
- 115975 = sum(\[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\])

### 115975 = sum(\[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\])

Clause 214:

`L` = \[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], `N` = 115975

- md:added(\[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, 115975)

### bell(0, 1)

Clause 18, line 56:

?guests = 0, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], ?number = 1

- tables(0)
- every ?A for ways(0, ?B, ?A), ?ways must be a number: \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\]
- 1 = sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\])

### 1 = sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\])

Clause 214:

`L` = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], `N` = 1

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

### bell(1, 1)

Clause 18, line 56:

?guests = 1, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], ?number = 1

- tables(1)
- every ?A for ways(1, ?B, ?A), ?ways must be a number: \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\]
- 1 = sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\])

### bell(2, 2)

Clause 18, line 56:

?guests = 2, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], ?number = 2

- tables(2)
- every ?A for ways(2, ?B, ?A), ?ways must be a number: \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\]
- 2 = sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\])

### 2 = sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\])

Clause 214:

`L` = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], `N` = 2

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

### bell(3, 5)

Clause 18, line 56:

?guests = 3, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], ?number = 5

- tables(3)
- every ?A for ways(3, ?B, ?A), ?ways must be a number: \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\]
- 5 = sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\])

### 5 = sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\])

Clause 214:

`L` = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], `N` = 5

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

### bell(4, 15)

Clause 18, line 56:

?guests = 4, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], ?number = 15

- tables(4)
- every ?A for ways(4, ?B, ?A), ?ways must be a number: \[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\]
- 15 = sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\])

### 15 = sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\])

Clause 214:

`L` = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], `N` = 15

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

### bell(5, 52)

Clause 18, line 56:

?guests = 5, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], ?number = 52

- tables(5)
- every ?A for ways(5, ?B, ?A), ?ways must be a number: \[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\]
- 52 = sum(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\])

### 52 = sum(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\])

Clause 214:

`L` = \[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], `N` = 52

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

### bell(6, 203)

Clause 18, line 56:

?guests = 6, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], ?number = 203

- tables(6)
- every ?A for ways(6, ?B, ?A), ?ways must be a number: \[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\]
- 203 = sum(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\])

### 203 = sum(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\])

Clause 214:

`L` = \[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], `N` = 203

- md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

### bell(7, 877)

Clause 18, line 56:

?guests = 7, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], ?number = 877

- tables(7)
- every ?A for ways(7, ?B, ?A), ?ways must be a number: \[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\]
- 877 = sum(\[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\])

### 877 = sum(\[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\])

Clause 214:

`L` = \[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], `N` = 877

- md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

### bell(8, 4140)

Clause 18, line 56:

?guests = 8, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], ?number = 4140

- tables(8)
- every ?A for ways(8, ?B, ?A), ?ways must be a number: \[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\]
- 4140 = sum(\[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\])

### 4140 = sum(\[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\])

Clause 214:

`L` = \[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], `N` = 4140

- md:added(\[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

### bell(9, 21147)

Clause 18, line 56:

?guests = 9, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], ?number = 21147

- tables(9)
- every ?A for ways(9, ?B, ?A), ?ways must be a number: \[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\]
- 21147 = sum(\[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\])

### 21147 = sum(\[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\])

Clause 214:

`L` = \[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], `N` = 21147

- md:added(\[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, 21147)

### bell(11, 678570)

Clause 18, line 56:

?guests = 11, ?ways = ?A, ?tables = ?B, `List0` = \[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], ?number = 678570

- tables(11)
- every ?A for ways(11, ?B, ?A), ?ways must be a number: \[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\]
- 678570 = sum(\[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\])

### 678570 = sum(\[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\])

Clause 214:

`L` = \[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], `N` = 678570

- md:added(\[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 0, none, 678570)

### bell(12, 4213597)

Clause 18, line 56:

?guests = 12, ?ways = ?A, ?tables = ?B, `List0` = \[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], ?number = 4213597

- tables(12)
- every ?A for ways(12, ?B, ?A), ?ways must be a number: \[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\]
- 4213597 = sum(\[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\])

### 4213597 = sum(\[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\])

Clause 214:

`L` = \[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], `N` = 4213597

- md:added(\[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 0, none, 4213597)

### question 4(4213597)

Clause 25, line 66:

?number = 4213597

- bell(12, 4213597)

### check 1 holds(0, 0)

Clause 27, line 72:

?guests = 0, ?number = 0

- ways(0, 2, 0)
- tables(0)
- ?number must be a number
- ?guests must be a number
- 2 \* 0 = max(0, 2 ^ 0 - 2)

### check 1 holds(1, 0)

Clause 27, line 72:

?guests = 1, ?number = 0

- ways(1, 2, 0)
- tables(1)
- ?number must be a number
- ?guests must be a number
- 2 \* 0 = max(0, 2 ^ 1 - 2)

### check 1 holds(2, 1)

Clause 27, line 72:

?guests = 2, ?number = 1

- ways(2, 2, 1)
- tables(2)
- ?number must be a number
- ?guests must be a number
- 2 \* 1 = max(0, 2 ^ 2 - 2)

### check 1 holds(3, 3)

Clause 27, line 72:

?guests = 3, ?number = 3

- ways(3, 2, 3)
- tables(3)
- ?number must be a number
- ?guests must be a number
- 2 \* 3 = max(0, 2 ^ 3 - 2)

### check 1 holds(4, 7)

Clause 27, line 72:

?guests = 4, ?number = 7

- ways(4, 2, 7)
- tables(4)
- ?number must be a number
- ?guests must be a number
- 2 \* 7 = max(0, 2 ^ 4 - 2)

### check 1 holds(5, 15)

Clause 27, line 72:

?guests = 5, ?number = 15

- ways(5, 2, 15)
- tables(5)
- ?number must be a number
- ?guests must be a number
- 2 \* 15 = max(0, 2 ^ 5 - 2)

### check 1 holds(6, 31)

Clause 27, line 72:

?guests = 6, ?number = 31

- ways(6, 2, 31)
- tables(6)
- ?number must be a number
- ?guests must be a number
- 2 \* 31 = max(0, 2 ^ 6 - 2)

### check 1 holds(7, 63)

Clause 27, line 72:

?guests = 7, ?number = 63

- ways(7, 2, 63)
- tables(7)
- ?number must be a number
- ?guests must be a number
- 2 \* 63 = max(0, 2 ^ 7 - 2)

### check 1 holds(8, 127)

Clause 27, line 72:

?guests = 8, ?number = 127

- ways(8, 2, 127)
- tables(8)
- ?number must be a number
- ?guests must be a number
- 2 \* 127 = max(0, 2 ^ 8 - 2)

### check 1 holds(9, 255)

Clause 27, line 72:

?guests = 9, ?number = 255

- ways(9, 2, 255)
- tables(9)
- ?number must be a number
- ?guests must be a number
- 2 \* 255 = max(0, 2 ^ 9 - 2)

### check 1 holds(10, 511)

Clause 27, line 72:

?guests = 10, ?number = 511

- ways(10, 2, 511)
- tables(10)
- ?number must be a number
- ?guests must be a number
- 2 \* 511 = max(0, 2 ^ 10 - 2)

### check 1 holds(11, 1023)

Clause 27, line 72:

?guests = 11, ?number = 1023

- ways(11, 2, 1023)
- tables(11)
- ?number must be a number
- ?guests must be a number
- 2 \* 1023 = max(0, 2 ^ 11 - 2)

### check 1 holds(12, 2047)

Clause 27, line 72:

?guests = 12, ?number = 2047

- ways(12, 2, 2047)
- tables(12)
- ?number must be a number
- ?guests must be a number
- 2 \* 2047 = max(0, 2 ^ 12 - 2)

### check 2 holds(0, 1)

Clause 31, line 79:

?guests = 0, ?number = 1

- bell(0, 1)
- tables(0)
- ?number must be a number or a date
- 1 \>= 1

### check 2 holds(1, 1)

Clause 31, line 79:

?guests = 1, ?number = 1

- bell(1, 1)
- tables(1)
- ?number must be a number or a date
- 1 \>= 1

### check 2 holds(2, 2)

Clause 31, line 79:

?guests = 2, ?number = 2

- bell(2, 2)
- tables(2)
- ?number must be a number or a date
- 2 \>= 1

### check 2 holds(3, 5)

Clause 31, line 79:

?guests = 3, ?number = 5

- bell(3, 5)
- tables(3)
- ?number must be a number or a date
- 5 \>= 1

### check 2 holds(4, 15)

Clause 31, line 79:

?guests = 4, ?number = 15

- bell(4, 15)
- tables(4)
- ?number must be a number or a date
- 15 \>= 1

### check 2 holds(5, 52)

Clause 31, line 79:

?guests = 5, ?number = 52

- bell(5, 52)
- tables(5)
- ?number must be a number or a date
- 52 \>= 1

### check 2 holds(6, 203)

Clause 31, line 79:

?guests = 6, ?number = 203

- bell(6, 203)
- tables(6)
- ?number must be a number or a date
- 203 \>= 1

### check 2 holds(7, 877)

Clause 31, line 79:

?guests = 7, ?number = 877

- bell(7, 877)
- tables(7)
- ?number must be a number or a date
- 877 \>= 1

### check 2 holds(8, 4140)

Clause 31, line 79:

?guests = 8, ?number = 4140

- bell(8, 4140)
- tables(8)
- ?number must be a number or a date
- 4140 \>= 1

### check 2 holds(9, 21147)

Clause 31, line 79:

?guests = 9, ?number = 21147

- bell(9, 21147)
- tables(9)
- ?number must be a number or a date
- 21147 \>= 1

### check 2 holds(10, 115975)

Clause 31, line 79:

?guests = 10, ?number = 115975

- bell(10, 115975)
- tables(10)
- ?number must be a number or a date
- 115975 \>= 1

### check 2 holds(11, 678570)

Clause 31, line 79:

?guests = 11, ?number = 678570

- bell(11, 678570)
- tables(11)
- ?number must be a number or a date
- 678570 \>= 1

### check 2 holds(12, 4213597)

Clause 31, line 79:

?guests = 12, ?number = 4213597

- bell(12, 4213597)
- tables(12)
- ?number must be a number or a date
- 4213597 \>= 1

## Derived facts

### question 1(?C)

- question 1(34105)

### ways(?C, ?D, ?E)

- ways(0, 0, 1)
- ways(0, 1, 0)
- ways(0, 2, 0)
- ways(0, 3, 0)
- ways(0, 4, 0)
- ways(0, 5, 0)
- ways(0, 6, 0)
- ways(0, 7, 0)
- ways(0, 8, 0)
- ways(0, 9, 0)
- ways(0, 10, 0)
- ways(0, 11, 0)
- ways(0, 12, 0)
- ways(1, 0, 0)
- ways(1, 1, 1)
- ways(1, 2, 0)
- ways(1, 3, 0)
- ways(1, 4, 0)
- ways(1, 5, 0)
- ways(1, 6, 0)
- ways(1, 7, 0)
- ways(1, 8, 0)
- ways(1, 9, 0)
- ways(1, 10, 0)
- ways(1, 11, 0)
- ways(1, 12, 0)
- ways(2, 0, 0)
- ways(2, 1, 1)
- ways(2, 2, 1)
- ways(2, 3, 0)
- ways(2, 4, 0)
- ways(2, 5, 0)
- ways(2, 6, 0)
- ways(2, 7, 0)
- ways(2, 8, 0)
- ways(2, 9, 0)
- ways(2, 10, 0)
- ways(2, 11, 0)
- ways(2, 12, 0)
- ways(3, 0, 0)
- ways(3, 1, 1)
- ways(3, 2, 3)
- ways(3, 3, 1)
- ways(3, 4, 0)
- ways(3, 5, 0)
- ways(3, 6, 0)
- ways(3, 7, 0)
- ways(3, 8, 0)
- ways(3, 9, 0)
- ways(3, 10, 0)
- ways(3, 11, 0)
- ways(3, 12, 0)
- ways(4, 0, 0)
- ways(4, 1, 1)
- ways(4, 2, 7)
- ways(4, 3, 6)
- ways(4, 4, 1)
- ways(4, 5, 0)
- ways(4, 6, 0)
- ways(4, 7, 0)
- ways(4, 8, 0)
- ways(4, 9, 0)
- ways(4, 10, 0)
- ways(4, 11, 0)
- ways(4, 12, 0)
- ways(5, 0, 0)
- ways(5, 1, 1)
- ways(5, 2, 15)
- ways(5, 3, 25)
- ways(5, 4, 10)
- ways(5, 5, 1)
- ways(5, 6, 0)
- ways(5, 7, 0)
- ways(5, 8, 0)
- ways(5, 9, 0)
- ways(5, 10, 0)
- ways(5, 11, 0)
- ways(5, 12, 0)
- ways(6, 0, 0)
- ways(6, 1, 1)
- ways(6, 2, 31)
- ways(6, 3, 90)
- ways(6, 4, 65)
- ways(6, 5, 15)
- ways(6, 6, 1)
- ways(6, 7, 0)
- ways(6, 8, 0)
- ways(6, 9, 0)
- ways(6, 10, 0)
- ways(6, 11, 0)
- ways(6, 12, 0)
- ways(7, 0, 0)
- ways(7, 1, 1)
- ways(7, 2, 63)
- ways(7, 3, 301)
- ways(7, 4, 350)
- ways(7, 5, 140)
- ways(7, 6, 21)
- ways(7, 7, 1)
- ways(7, 8, 0)
- ways(7, 9, 0)
- ways(7, 10, 0)
- ways(7, 11, 0)
- ways(7, 12, 0)
- ways(8, 0, 0)
- ways(8, 1, 1)
- ways(8, 2, 127)
- ways(8, 3, 966)
- ways(8, 4, 1701)
- ways(8, 5, 1050)
- ways(8, 6, 266)
- ways(8, 7, 28)
- ways(8, 8, 1)
- ways(8, 9, 0)
- ways(8, 10, 0)
- ways(8, 11, 0)
- ways(8, 12, 0)
- ways(9, 0, 0)
- ways(9, 1, 1)
- ways(9, 2, 255)
- ways(9, 3, 3025)
- ways(9, 4, 7770)
- ways(9, 5, 6951)
- ways(9, 6, 2646)
- ways(9, 7, 462)
- ways(9, 8, 36)
- ways(9, 9, 1)
- ways(9, 10, 0)
- ways(9, 11, 0)
- ways(9, 12, 0)
- ways(10, 0, 0)
- ways(10, 1, 1)
- ways(10, 2, 511)
- ways(10, 3, 9330)
- ways(10, 4, 34105)
- ways(10, 5, 42525)
- ways(10, 6, 22827)
- ways(10, 7, 5880)
- ways(10, 8, 750)
- ways(10, 9, 45)
- ways(10, 10, 1)
- ways(10, 11, 0)
- ways(10, 12, 0)
- ways(11, 0, 0)
- ways(11, 1, 1)
- ways(11, 2, 1023)
- ways(11, 3, 28501)
- ways(11, 4, 145750)
- ways(11, 5, 246730)
- ways(11, 6, 179487)
- ways(11, 7, 63987)
- ways(11, 8, 11880)
- ways(11, 9, 1155)
- ways(11, 10, 55)
- ways(11, 11, 1)
- ways(11, 12, 0)
- ways(12, 0, 0)
- ways(12, 1, 1)
- ways(12, 2, 2047)
- ways(12, 3, 86526)
- ways(12, 4, 611501)
- ways(12, 5, 1379400)
- ways(12, 6, 1323652)
- ways(12, 7, 627396)
- ways(12, 8, 159027)
- ways(12, 9, 22275)
- ways(12, 10, 1705)
- ways(12, 11, 66)
- ways(12, 12, 1)

### question 2(?C)

- question 2(1379400)

### question 3(?C)

- question 3(115975)

### bell(?C, ?D)

- bell(0, 1)
- bell(1, 1)
- bell(2, 2)
- bell(3, 5)
- bell(4, 15)
- bell(5, 52)
- bell(6, 203)
- bell(7, 877)
- bell(8, 4140)
- bell(9, 21147)
- bell(10, 115975)
- bell(11, 678570)
- bell(12, 4213597)

### question 4(?C)

- question 4(4213597)

### check 1 holds(?C, ?D)

- check 1 holds(0, 0)
- check 1 holds(1, 0)
- check 1 holds(2, 1)
- check 1 holds(3, 3)
- check 1 holds(4, 7)
- check 1 holds(5, 15)
- check 1 holds(6, 31)
- check 1 holds(7, 63)
- check 1 holds(8, 127)
- check 1 holds(9, 255)
- check 1 holds(10, 511)
- check 1 holds(11, 1023)
- check 1 holds(12, 2047)

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(0, 1)
- check 2 holds(1, 1)
- check 2 holds(2, 2)
- check 2 holds(3, 5)
- check 2 holds(4, 15)
- check 2 holds(5, 52)
- check 2 holds(6, 203)
- check 2 holds(7, 877)
- check 2 holds(8, 4140)
- check 2 holds(9, 21147)
- check 2 holds(10, 115975)
- check 2 holds(11, 678570)
- check 2 holds(12, 4213597)

### check 2 fails(?C, ?D)

No answers.

## Calls

### question 1(?A)

- question 1(34105)

### ways(10, 4, ?B)

- ways(10, 4, 34105)

### md:number(0)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 0), [0]))`)

- md:is(1, `max(0, struct('md:native', sub(1, 0), [0]))`)

### md:eval(`max(0, struct('md:native', sub(1, 0), [0]))`, ?D)

- md:eval(`max(0, struct('md:native', sub(1, 0), [0]))`, 1)

### md:eval\_args(\[0, md:native(`sub(1, 0)`, \[0\])\], ?E)

- md:eval\_args(\[0, md:native(`sub(1, 0)`, \[0\])\], \[0, 1\])

### md:eval(md:native(`sub(1, 0)`, \[0\]), ?F)

- md:eval(md:native(`sub(1, 0)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:apply(max, \[0, 1\], ?G)

- md:apply(max, \[0, 1\], 1)

### md:calculate(max, \[0, 1\], ?H)

- md:calculate(max, \[0, 1\], 1)

### md:order(0, 1, ?I)

- md:order(0, 1, "\<")

### md:srl\_compare(0, 1, ?J)

- md:srl\_compare(0, 1, "\<")

### md:number(1)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 1), [1]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 1), [1]))`)

### md:eval(`max(0, struct('md:native', sub(1, 1), [1]))`, ?K)

- md:eval(`max(0, struct('md:native', sub(1, 1), [1]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 1)`, \[1\])\], ?L)

- md:eval\_args(\[0, md:native(`sub(1, 1)`, \[1\])\], \[0, 0\])

### md:eval(md:native(`sub(1, 1)`, \[1\]), ?M)

- md:eval(md:native(`sub(1, 1)`, \[1\]), 0)

### md:all\_native(\[1\])

Yes.

### md:apply(max, \[0, 0\], ?N)

- md:apply(max, \[0, 0\], 0)

### md:calculate(max, \[0, 0\], ?O)

- md:calculate(max, \[0, 0\], 0)

### md:order(0, 0, ?P)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?Q)

- md:srl\_compare(0, 0, "=")

### md:number(2)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 2), [2]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 2), [2]))`)

### md:eval(`max(0, struct('md:native', sub(1, 2), [2]))`, ?R)

- md:eval(`max(0, struct('md:native', sub(1, 2), [2]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 2)`, \[2\])\], ?S)

- md:eval\_args(\[0, md:native(`sub(1, 2)`, \[2\])\], \[0, -1\])

### md:eval(md:native(`sub(1, 2)`, \[2\]), ?T)

- md:eval(md:native(`sub(1, 2)`, \[2\]), -1)

### md:all\_native(\[2\])

Yes.

### md:apply(max, \[0, -1\], ?U)

- md:apply(max, \[0, -1\], 0)

### md:calculate(max, \[0, -1\], ?V)

- md:calculate(max, \[0, -1\], 0)

### md:order(0, -1, ?W)

- md:order(0, -1, "\>")

### md:srl\_compare(0, -1, ?X)

- md:srl\_compare(0, -1, "\>")

### md:number(3)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 3), [3]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 3), [3]))`)

### md:eval(`max(0, struct('md:native', sub(1, 3), [3]))`, ?Y)

- md:eval(`max(0, struct('md:native', sub(1, 3), [3]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 3)`, \[3\])\], ?Z)

- md:eval\_args(\[0, md:native(`sub(1, 3)`, \[3\])\], \[0, -2\])

### md:eval(md:native(`sub(1, 3)`, \[3\]), ?A1)

- md:eval(md:native(`sub(1, 3)`, \[3\]), -2)

### md:all\_native(\[3\])

Yes.

### md:apply(max, \[0, -2\], ?B1)

- md:apply(max, \[0, -2\], 0)

### md:calculate(max, \[0, -2\], ?C1)

- md:calculate(max, \[0, -2\], 0)

### md:order(0, -2, ?D1)

- md:order(0, -2, "\>")

### md:srl\_compare(0, -2, ?E1)

- md:srl\_compare(0, -2, "\>")

### md:number(4)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 4), [4]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 4), [4]))`)

### md:eval(`max(0, struct('md:native', sub(1, 4), [4]))`, ?F1)

- md:eval(`max(0, struct('md:native', sub(1, 4), [4]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 4)`, \[4\])\], ?G1)

- md:eval\_args(\[0, md:native(`sub(1, 4)`, \[4\])\], \[0, -3\])

### md:eval(md:native(`sub(1, 4)`, \[4\]), ?H1)

- md:eval(md:native(`sub(1, 4)`, \[4\]), -3)

### md:all\_native(\[4\])

Yes.

### md:apply(max, \[0, -3\], ?I1)

- md:apply(max, \[0, -3\], 0)

### md:calculate(max, \[0, -3\], ?J1)

- md:calculate(max, \[0, -3\], 0)

### md:order(0, -3, ?K1)

- md:order(0, -3, "\>")

### md:srl\_compare(0, -3, ?L1)

- md:srl\_compare(0, -3, "\>")

### md:number(5)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 5), [5]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 5), [5]))`)

### md:eval(`max(0, struct('md:native', sub(1, 5), [5]))`, ?M1)

- md:eval(`max(0, struct('md:native', sub(1, 5), [5]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 5)`, \[5\])\], ?N1)

- md:eval\_args(\[0, md:native(`sub(1, 5)`, \[5\])\], \[0, -4\])

### md:eval(md:native(`sub(1, 5)`, \[5\]), ?O1)

- md:eval(md:native(`sub(1, 5)`, \[5\]), -4)

### md:all\_native(\[5\])

Yes.

### md:apply(max, \[0, -4\], ?P1)

- md:apply(max, \[0, -4\], 0)

### md:calculate(max, \[0, -4\], ?Q1)

- md:calculate(max, \[0, -4\], 0)

### md:order(0, -4, ?R1)

- md:order(0, -4, "\>")

### md:srl\_compare(0, -4, ?S1)

- md:srl\_compare(0, -4, "\>")

### md:number(6)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 6), [6]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 6), [6]))`)

### md:eval(`max(0, struct('md:native', sub(1, 6), [6]))`, ?T1)

- md:eval(`max(0, struct('md:native', sub(1, 6), [6]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 6)`, \[6\])\], ?U1)

- md:eval\_args(\[0, md:native(`sub(1, 6)`, \[6\])\], \[0, -5\])

### md:eval(md:native(`sub(1, 6)`, \[6\]), ?V1)

- md:eval(md:native(`sub(1, 6)`, \[6\]), -5)

### md:all\_native(\[6\])

Yes.

### md:apply(max, \[0, -5\], ?W1)

- md:apply(max, \[0, -5\], 0)

### md:calculate(max, \[0, -5\], ?X1)

- md:calculate(max, \[0, -5\], 0)

### md:order(0, -5, ?Y1)

- md:order(0, -5, "\>")

### md:srl\_compare(0, -5, ?Z1)

- md:srl\_compare(0, -5, "\>")

### md:number(7)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 7), [7]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 7), [7]))`)

### md:eval(`max(0, struct('md:native', sub(1, 7), [7]))`, ?A2)

- md:eval(`max(0, struct('md:native', sub(1, 7), [7]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 7)`, \[7\])\], ?B2)

- md:eval\_args(\[0, md:native(`sub(1, 7)`, \[7\])\], \[0, -6\])

### md:eval(md:native(`sub(1, 7)`, \[7\]), ?C2)

- md:eval(md:native(`sub(1, 7)`, \[7\]), -6)

### md:all\_native(\[7\])

Yes.

### md:apply(max, \[0, -6\], ?D2)

- md:apply(max, \[0, -6\], 0)

### md:calculate(max, \[0, -6\], ?E2)

- md:calculate(max, \[0, -6\], 0)

### md:order(0, -6, ?F2)

- md:order(0, -6, "\>")

### md:srl\_compare(0, -6, ?G2)

- md:srl\_compare(0, -6, "\>")

### md:number(8)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 8), [8]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 8), [8]))`)

### md:eval(`max(0, struct('md:native', sub(1, 8), [8]))`, ?H2)

- md:eval(`max(0, struct('md:native', sub(1, 8), [8]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 8)`, \[8\])\], ?I2)

- md:eval\_args(\[0, md:native(`sub(1, 8)`, \[8\])\], \[0, -7\])

### md:eval(md:native(`sub(1, 8)`, \[8\]), ?J2)

- md:eval(md:native(`sub(1, 8)`, \[8\]), -7)

### md:all\_native(\[8\])

Yes.

### md:apply(max, \[0, -7\], ?K2)

- md:apply(max, \[0, -7\], 0)

### md:calculate(max, \[0, -7\], ?L2)

- md:calculate(max, \[0, -7\], 0)

### md:order(0, -7, ?M2)

- md:order(0, -7, "\>")

### md:srl\_compare(0, -7, ?N2)

- md:srl\_compare(0, -7, "\>")

### md:number(9)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 9), [9]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 9), [9]))`)

### md:eval(`max(0, struct('md:native', sub(1, 9), [9]))`, ?O2)

- md:eval(`max(0, struct('md:native', sub(1, 9), [9]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 9)`, \[9\])\], ?P2)

- md:eval\_args(\[0, md:native(`sub(1, 9)`, \[9\])\], \[0, -8\])

### md:eval(md:native(`sub(1, 9)`, \[9\]), ?Q2)

- md:eval(md:native(`sub(1, 9)`, \[9\]), -8)

### md:all\_native(\[9\])

Yes.

### md:apply(max, \[0, -8\], ?R2)

- md:apply(max, \[0, -8\], 0)

### md:calculate(max, \[0, -8\], ?S2)

- md:calculate(max, \[0, -8\], 0)

### md:order(0, -8, ?T2)

- md:order(0, -8, "\>")

### md:srl\_compare(0, -8, ?U2)

- md:srl\_compare(0, -8, "\>")

### md:number(10)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 10), [10]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 10), [10]))`)

### md:eval(`max(0, struct('md:native', sub(1, 10), [10]))`, ?V2)

- md:eval(`max(0, struct('md:native', sub(1, 10), [10]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 10)`, \[10\])\], ?W2)

- md:eval\_args(\[0, md:native(`sub(1, 10)`, \[10\])\], \[0, -9\])

### md:eval(md:native(`sub(1, 10)`, \[10\]), ?X2)

- md:eval(md:native(`sub(1, 10)`, \[10\]), -9)

### md:all\_native(\[10\])

Yes.

### md:apply(max, \[0, -9\], ?Y2)

- md:apply(max, \[0, -9\], 0)

### md:calculate(max, \[0, -9\], ?Z2)

- md:calculate(max, \[0, -9\], 0)

### md:order(0, -9, ?A3)

- md:order(0, -9, "\>")

### md:srl\_compare(0, -9, ?B3)

- md:srl\_compare(0, -9, "\>")

### md:number(11)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 11), [11]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 11), [11]))`)

### md:eval(`max(0, struct('md:native', sub(1, 11), [11]))`, ?C3)

- md:eval(`max(0, struct('md:native', sub(1, 11), [11]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 11)`, \[11\])\], ?D3)

- md:eval\_args(\[0, md:native(`sub(1, 11)`, \[11\])\], \[0, -10\])

### md:eval(md:native(`sub(1, 11)`, \[11\]), ?E3)

- md:eval(md:native(`sub(1, 11)`, \[11\]), -10)

### md:all\_native(\[11\])

Yes.

### md:apply(max, \[0, -10\], ?F3)

- md:apply(max, \[0, -10\], 0)

### md:calculate(max, \[0, -10\], ?G3)

- md:calculate(max, \[0, -10\], 0)

### md:order(0, -10, ?H3)

- md:order(0, -10, "\>")

### md:srl\_compare(0, -10, ?I3)

- md:srl\_compare(0, -10, "\>")

### md:number(12)

Yes.

### md:is(?C, `max(0, struct('md:native', sub(1, 12), [12]))`)

- md:is(0, `max(0, struct('md:native', sub(1, 12), [12]))`)

### md:eval(`max(0, struct('md:native', sub(1, 12), [12]))`, ?J3)

- md:eval(`max(0, struct('md:native', sub(1, 12), [12]))`, 0)

### md:eval\_args(\[0, md:native(`sub(1, 12)`, \[12\])\], ?K3)

- md:eval\_args(\[0, md:native(`sub(1, 12)`, \[12\])\], \[0, -11\])

### md:eval(md:native(`sub(1, 12)`, \[12\]), ?L3)

- md:eval(md:native(`sub(1, 12)`, \[12\]), -11)

### md:all\_native(\[12\])

Yes.

### md:apply(max, \[0, -11\], ?M3)

- md:apply(max, \[0, -11\], 0)

### md:calculate(max, \[0, -11\], ?N3)

- md:calculate(max, \[0, -11\], 0)

### md:order(0, -11, ?O3)

- md:order(0, -11, "\>")

### md:srl\_compare(0, -11, ?P3)

- md:srl\_compare(0, -11, "\>")

### ways(?Q3, 0, ?R3)

- ways(0, 0, 1)
- ways(1, 0, 0)
- ways(2, 0, 0)
- ways(3, 0, 0)
- ways(4, 0, 0)
- ways(5, 0, 0)
- ways(6, 0, 0)
- ways(7, 0, 0)
- ways(8, 0, 0)
- ways(9, 0, 0)
- ways(10, 0, 0)
- ways(11, 0, 0)
- ways(12, 0, 0)

### md:is(?S3, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?T3)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:ordered(12)

Yes.

### md:compare(le, 1, 12)

Yes.

### md:order(1, 12, ?U3)

- md:order(1, 12, "\<")

### md:srl\_compare(1, 12, ?V3)

- md:srl\_compare(1, 12, "\<")

### md:is(?S3, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?W3)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:compare(le, 2, 12)

Yes.

### md:order(2, 12, ?X3)

- md:order(2, 12, "\<")

### md:srl\_compare(2, 12, ?Y3)

- md:srl\_compare(2, 12, "\<")

### md:is(?S3, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?Z3)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:compare(le, 3, 12)

Yes.

### md:order(3, 12, ?A4)

- md:order(3, 12, "\<")

### md:srl\_compare(3, 12, ?B4)

- md:srl\_compare(3, 12, "\<")

### md:is(?S3, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?C4)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:compare(le, 4, 12)

Yes.

### md:order(4, 12, ?D4)

- md:order(4, 12, "\<")

### md:srl\_compare(4, 12, ?E4)

- md:srl\_compare(4, 12, "\<")

### md:is(?S3, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?F4)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:compare(le, 5, 12)

Yes.

### md:order(5, 12, ?G4)

- md:order(5, 12, "\<")

### md:srl\_compare(5, 12, ?H4)

- md:srl\_compare(5, 12, "\<")

### md:is(?S3, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?I4)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:compare(le, 6, 12)

Yes.

### md:order(6, 12, ?J4)

- md:order(6, 12, "\<")

### md:srl\_compare(6, 12, ?K4)

- md:srl\_compare(6, 12, "\<")

### md:is(?S3, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?L4)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:compare(le, 7, 12)

Yes.

### md:order(7, 12, ?M4)

- md:order(7, 12, "\<")

### md:srl\_compare(7, 12, ?N4)

- md:srl\_compare(7, 12, "\<")

### md:is(?S3, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?O4)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:compare(le, 8, 12)

Yes.

### md:order(8, 12, ?P4)

- md:order(8, 12, "\<")

### md:srl\_compare(8, 12, ?Q4)

- md:srl\_compare(8, 12, "\<")

### md:is(?S3, md:native(`add(8, 1)`, \[8\]))

- md:is(9, md:native(`add(8, 1)`, \[8\]))

### md:eval(md:native(`add(8, 1)`, \[8\]), ?R4)

- md:eval(md:native(`add(8, 1)`, \[8\]), 9)

### md:compare(le, 9, 12)

Yes.

### md:order(9, 12, ?S4)

- md:order(9, 12, "\<")

### md:srl\_compare(9, 12, ?T4)

- md:srl\_compare(9, 12, "\<")

### md:is(?S3, md:native(`add(9, 1)`, \[9\]))

- md:is(10, md:native(`add(9, 1)`, \[9\]))

### md:eval(md:native(`add(9, 1)`, \[9\]), ?U4)

- md:eval(md:native(`add(9, 1)`, \[9\]), 10)

### md:compare(le, 10, 12)

Yes.

### md:order(10, 12, ?V4)

- md:order(10, 12, "\<")

### md:srl\_compare(10, 12, ?W4)

- md:srl\_compare(10, 12, "\<")

### md:is(?S3, md:native(`add(10, 1)`, \[10\]))

- md:is(11, md:native(`add(10, 1)`, \[10\]))

### md:eval(md:native(`add(10, 1)`, \[10\]), ?X4)

- md:eval(md:native(`add(10, 1)`, \[10\]), 11)

### md:compare(le, 11, 12)

Yes.

### md:order(11, 12, ?Y4)

- md:order(11, 12, "\<")

### md:srl\_compare(11, 12, ?Z4)

- md:srl\_compare(11, 12, "\<")

### md:is(?S3, md:native(`add(11, 1)`, \[11\]))

- md:is(12, md:native(`add(11, 1)`, \[11\]))

### md:eval(md:native(`add(11, 1)`, \[11\]), ?A5)

- md:eval(md:native(`add(11, 1)`, \[11\]), 12)

### md:compare(le, 12, 12)

Yes.

### md:order(12, 12, ?B5)

- md:order(12, 12, "=")

### md:srl\_compare(12, 12, ?C5)

- md:srl\_compare(12, 12, "=")

### md:is(?S3, md:native(`add(12, 1)`, \[12\]))

- md:is(13, md:native(`add(12, 1)`, \[12\]))

### md:eval(md:native(`add(12, 1)`, \[12\]), ?D5)

- md:eval(md:native(`add(12, 1)`, \[12\]), 13)

### md:compare(le, 13, 12)

No.

### md:order(13, 12, ?E5)

- md:order(13, 12, "\>")

### md:srl\_compare(13, 12, ?F5)

- md:srl\_compare(13, 12, "\>")

### ways(?G5, ?H5, ?I5)

- ways(0, 0, 1)
- ways(0, 1, 0)
- ways(0, 2, 0)
- ways(0, 3, 0)
- ways(0, 4, 0)
- ways(0, 5, 0)
- ways(0, 6, 0)
- ways(0, 7, 0)
- ways(0, 8, 0)
- ways(0, 9, 0)
- ways(0, 10, 0)
- ways(0, 11, 0)
- ways(0, 12, 0)
- ways(1, 0, 0)
- ways(1, 1, 1)
- ways(1, 2, 0)
- ways(1, 3, 0)
- ways(1, 4, 0)
- ways(1, 5, 0)
- ways(1, 6, 0)
- ways(1, 7, 0)
- ways(1, 8, 0)
- ways(1, 9, 0)
- ways(1, 10, 0)
- ways(1, 11, 0)
- ways(1, 12, 0)
- ways(2, 0, 0)
- ways(2, 1, 1)
- ways(2, 2, 1)
- ways(2, 3, 0)
- ways(2, 4, 0)
- ways(2, 5, 0)
- ways(2, 6, 0)
- ways(2, 7, 0)
- ways(2, 8, 0)
- ways(2, 9, 0)
- ways(2, 10, 0)
- ways(2, 11, 0)
- ways(2, 12, 0)
- ways(3, 0, 0)
- ways(3, 1, 1)
- ways(3, 2, 3)
- ways(3, 3, 1)
- ways(3, 4, 0)
- ways(3, 5, 0)
- ways(3, 6, 0)
- ways(3, 7, 0)
- ways(3, 8, 0)
- ways(3, 9, 0)
- ways(3, 10, 0)
- ways(3, 11, 0)
- ways(3, 12, 0)
- ways(4, 0, 0)
- ways(4, 1, 1)
- ways(4, 2, 7)
- ways(4, 3, 6)
- ways(4, 4, 1)
- ways(4, 5, 0)
- ways(4, 6, 0)
- ways(4, 7, 0)
- ways(4, 8, 0)
- ways(4, 9, 0)
- ways(4, 10, 0)
- ways(4, 11, 0)
- ways(4, 12, 0)
- ways(5, 0, 0)
- ways(5, 1, 1)
- ways(5, 2, 15)
- ways(5, 3, 25)
- ways(5, 4, 10)
- ways(5, 5, 1)
- ways(5, 6, 0)
- ways(5, 7, 0)
- ways(5, 8, 0)
- ways(5, 9, 0)
- ways(5, 10, 0)
- ways(5, 11, 0)
- ways(5, 12, 0)
- ways(6, 0, 0)
- ways(6, 1, 1)
- ways(6, 2, 31)
- ways(6, 3, 90)
- ways(6, 4, 65)
- ways(6, 5, 15)
- ways(6, 6, 1)
- ways(6, 7, 0)
- ways(6, 8, 0)
- ways(6, 9, 0)
- ways(6, 10, 0)
- ways(6, 11, 0)
- ways(6, 12, 0)
- ways(7, 0, 0)
- ways(7, 1, 1)
- ways(7, 2, 63)
- ways(7, 3, 301)
- ways(7, 4, 350)
- ways(7, 5, 140)
- ways(7, 6, 21)
- ways(7, 7, 1)
- ways(7, 8, 0)
- ways(7, 9, 0)
- ways(7, 10, 0)
- ways(7, 11, 0)
- ways(7, 12, 0)
- ways(8, 0, 0)
- ways(8, 1, 1)
- ways(8, 2, 127)
- ways(8, 3, 966)
- ways(8, 4, 1701)
- ways(8, 5, 1050)
- ways(8, 6, 266)
- ways(8, 7, 28)
- ways(8, 8, 1)
- ways(8, 9, 0)
- ways(8, 10, 0)
- ways(8, 11, 0)
- ways(8, 12, 0)
- ways(9, 0, 0)
- ways(9, 1, 1)
- ways(9, 2, 255)
- ways(9, 3, 3025)
- ways(9, 4, 7770)
- ways(9, 5, 6951)
- ways(9, 6, 2646)
- ways(9, 7, 462)
- ways(9, 8, 36)
- ways(9, 9, 1)
- ways(9, 10, 0)
- ways(9, 11, 0)
- ways(9, 12, 0)
- ways(10, 0, 0)
- ways(10, 1, 1)
- ways(10, 2, 511)
- ways(10, 3, 9330)
- ways(10, 4, 34105)
- ways(10, 5, 42525)
- ways(10, 6, 22827)
- ways(10, 7, 5880)
- ways(10, 8, 750)
- ways(10, 9, 45)
- ways(10, 10, 1)
- ways(10, 11, 0)
- ways(10, 12, 0)
- ways(11, 0, 0)
- ways(11, 1, 1)
- ways(11, 2, 1023)
- ways(11, 3, 28501)
- ways(11, 4, 145750)
- ways(11, 5, 246730)
- ways(11, 6, 179487)
- ways(11, 7, 63987)
- ways(11, 8, 11880)
- ways(11, 9, 1155)
- ways(11, 10, 55)
- ways(11, 11, 1)
- ways(11, 12, 0)
- ways(12, 0, 0)
- ways(12, 1, 1)
- ways(12, 2, 2047)
- ways(12, 3, 86526)
- ways(12, 4, 611501)
- ways(12, 5, 1379400)
- ways(12, 6, 1323652)
- ways(12, 7, 627396)
- ways(12, 8, 159027)
- ways(12, 9, 22275)
- ways(12, 10, 1705)
- ways(12, 11, 66)
- ways(12, 12, 1)

### ways(0, ?J5, ?K5)

- ways(0, 0, 1)
- ways(0, 1, 0)
- ways(0, 2, 0)
- ways(0, 3, 0)
- ways(0, 4, 0)
- ways(0, 5, 0)
- ways(0, 6, 0)
- ways(0, 7, 0)
- ways(0, 8, 0)
- ways(0, 9, 0)
- ways(0, 10, 0)
- ways(0, 11, 0)
- ways(0, 12, 0)

### md:compare(eq, 0, md:native(`add(0, 1)`, \[0\]))

No.

### md:compare(eq, 0, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(0, 2, ?L5)

- md:order(0, 2, "\<")

### md:srl\_compare(0, 2, ?M5)

- md:srl\_compare(0, 2, "\<")

### md:compare(eq, 0, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(0, 3, ?N5)

- md:order(0, 3, "\<")

### md:srl\_compare(0, 3, ?O5)

- md:srl\_compare(0, 3, "\<")

### md:compare(eq, 0, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(0, 4, ?P5)

- md:order(0, 4, "\<")

### md:srl\_compare(0, 4, ?Q5)

- md:srl\_compare(0, 4, "\<")

### md:compare(eq, 0, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(0, 5, ?R5)

- md:order(0, 5, "\<")

### md:srl\_compare(0, 5, ?S5)

- md:srl\_compare(0, 5, "\<")

### md:compare(eq, 0, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(0, 6, ?T5)

- md:order(0, 6, "\<")

### md:srl\_compare(0, 6, ?U5)

- md:srl\_compare(0, 6, "\<")

### md:compare(eq, 0, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(0, 7, ?V5)

- md:order(0, 7, "\<")

### md:srl\_compare(0, 7, ?W5)

- md:srl\_compare(0, 7, "\<")

### md:compare(eq, 0, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(0, 8, ?X5)

- md:order(0, 8, "\<")

### md:srl\_compare(0, 8, ?Y5)

- md:srl\_compare(0, 8, "\<")

### md:compare(eq, 0, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(0, 9, ?Z5)

- md:order(0, 9, "\<")

### md:srl\_compare(0, 9, ?A6)

- md:srl\_compare(0, 9, "\<")

### md:compare(eq, 0, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(0, 10, ?B6)

- md:order(0, 10, "\<")

### md:srl\_compare(0, 10, ?C6)

- md:srl\_compare(0, 10, "\<")

### md:compare(eq, 0, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(0, 11, ?D6)

- md:order(0, 11, "\<")

### md:srl\_compare(0, 11, ?E6)

- md:srl\_compare(0, 11, "\<")

### md:compare(eq, 0, md:native(`add(11, 1)`, \[11\]))

No.

### md:order(0, 12, ?F6)

- md:order(0, 12, "\<")

### md:srl\_compare(0, 12, ?G6)

- md:srl\_compare(0, 12, "\<")

### md:compare(eq, 0, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(0, 13, ?H6)

- md:order(0, 13, "\<")

### md:srl\_compare(0, 13, ?I6)

- md:srl\_compare(0, 13, "\<")

### md:compare(eq, 1, md:native(`add(0, 1)`, \[0\]))

Yes.

### md:order(1, 1, ?J6)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?K6)

- md:srl\_compare(1, 1, "=")

### md:is(?L6, md:native(`add(mul(1, 0), 1)`, \[1, 0, 1\]))

- md:is(1, md:native(`add(mul(1, 0), 1)`, \[1, 0, 1\]))

### md:eval(md:native(`add(mul(1, 0), 1)`, \[1, 0, 1\]), ?M6)

- md:eval(md:native(`add(mul(1, 0), 1)`, \[1, 0, 1\]), 1)

### md:all\_native(\[1, 0, 1\])

Yes.

### md:compare(eq, 1, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(1, 2, ?N6)

- md:order(1, 2, "\<")

### md:srl\_compare(1, 2, ?O6)

- md:srl\_compare(1, 2, "\<")

### md:compare(eq, 1, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(1, 3, ?P6)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?Q6)

- md:srl\_compare(1, 3, "\<")

### md:compare(eq, 1, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(1, 4, ?R6)

- md:order(1, 4, "\<")

### md:srl\_compare(1, 4, ?S6)

- md:srl\_compare(1, 4, "\<")

### md:compare(eq, 1, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(1, 5, ?T6)

- md:order(1, 5, "\<")

### md:srl\_compare(1, 5, ?U6)

- md:srl\_compare(1, 5, "\<")

### md:compare(eq, 1, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(1, 6, ?V6)

- md:order(1, 6, "\<")

### md:srl\_compare(1, 6, ?W6)

- md:srl\_compare(1, 6, "\<")

### md:compare(eq, 1, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(1, 7, ?X6)

- md:order(1, 7, "\<")

### md:srl\_compare(1, 7, ?Y6)

- md:srl\_compare(1, 7, "\<")

### md:compare(eq, 1, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(1, 8, ?Z6)

- md:order(1, 8, "\<")

### md:srl\_compare(1, 8, ?A7)

- md:srl\_compare(1, 8, "\<")

### md:compare(eq, 1, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(1, 9, ?B7)

- md:order(1, 9, "\<")

### md:srl\_compare(1, 9, ?C7)

- md:srl\_compare(1, 9, "\<")

### md:compare(eq, 1, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(1, 10, ?D7)

- md:order(1, 10, "\<")

### md:srl\_compare(1, 10, ?E7)

- md:srl\_compare(1, 10, "\<")

### md:compare(eq, 1, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(1, 11, ?F7)

- md:order(1, 11, "\<")

### md:srl\_compare(1, 11, ?G7)

- md:srl\_compare(1, 11, "\<")

### md:compare(eq, 1, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 1, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(1, 13, ?H7)

- md:order(1, 13, "\<")

### md:srl\_compare(1, 13, ?I7)

- md:srl\_compare(1, 13, "\<")

### md:compare(eq, 2, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(2, 1, ?J7)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?K7)

- md:srl\_compare(2, 1, "\>")

### md:compare(eq, 2, md:native(`add(1, 1)`, \[1\]))

Yes.

### md:order(2, 2, ?L7)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?M7)

- md:srl\_compare(2, 2, "=")

### md:is(?L6, md:native(`add(mul(2, 0), 0)`, \[2, 0, 0\]))

- md:is(0, md:native(`add(mul(2, 0), 0)`, \[2, 0, 0\]))

### md:eval(md:native(`add(mul(2, 0), 0)`, \[2, 0, 0\]), ?N7)

- md:eval(md:native(`add(mul(2, 0), 0)`, \[2, 0, 0\]), 0)

### md:all\_native(\[2, 0, 0\])

Yes.

### md:compare(eq, 2, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(2, 3, ?O7)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?P7)

- md:srl\_compare(2, 3, "\<")

### md:compare(eq, 2, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(2, 4, ?Q7)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?R7)

- md:srl\_compare(2, 4, "\<")

### md:compare(eq, 2, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(2, 5, ?S7)

- md:order(2, 5, "\<")

### md:srl\_compare(2, 5, ?T7)

- md:srl\_compare(2, 5, "\<")

### md:compare(eq, 2, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(2, 6, ?U7)

- md:order(2, 6, "\<")

### md:srl\_compare(2, 6, ?V7)

- md:srl\_compare(2, 6, "\<")

### md:compare(eq, 2, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(2, 7, ?W7)

- md:order(2, 7, "\<")

### md:srl\_compare(2, 7, ?X7)

- md:srl\_compare(2, 7, "\<")

### md:compare(eq, 2, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(2, 8, ?Y7)

- md:order(2, 8, "\<")

### md:srl\_compare(2, 8, ?Z7)

- md:srl\_compare(2, 8, "\<")

### md:compare(eq, 2, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(2, 9, ?A8)

- md:order(2, 9, "\<")

### md:srl\_compare(2, 9, ?B8)

- md:srl\_compare(2, 9, "\<")

### md:compare(eq, 2, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(2, 10, ?C8)

- md:order(2, 10, "\<")

### md:srl\_compare(2, 10, ?D8)

- md:srl\_compare(2, 10, "\<")

### md:compare(eq, 2, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(2, 11, ?E8)

- md:order(2, 11, "\<")

### md:srl\_compare(2, 11, ?F8)

- md:srl\_compare(2, 11, "\<")

### md:compare(eq, 2, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 2, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(2, 13, ?G8)

- md:order(2, 13, "\<")

### md:srl\_compare(2, 13, ?H8)

- md:srl\_compare(2, 13, "\<")

### md:compare(eq, 3, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(3, 1, ?I8)

- md:order(3, 1, "\>")

### md:srl\_compare(3, 1, ?J8)

- md:srl\_compare(3, 1, "\>")

### md:compare(eq, 3, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(3, 2, ?K8)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?L8)

- md:srl\_compare(3, 2, "\>")

### md:compare(eq, 3, md:native(`add(2, 1)`, \[2\]))

Yes.

### md:order(3, 3, ?M8)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?N8)

- md:srl\_compare(3, 3, "=")

### md:is(?L6, md:native(`add(mul(3, 0), 0)`, \[3, 0, 0\]))

- md:is(0, md:native(`add(mul(3, 0), 0)`, \[3, 0, 0\]))

### md:eval(md:native(`add(mul(3, 0), 0)`, \[3, 0, 0\]), ?O8)

- md:eval(md:native(`add(mul(3, 0), 0)`, \[3, 0, 0\]), 0)

### md:all\_native(\[3, 0, 0\])

Yes.

### md:compare(eq, 3, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(3, 4, ?P8)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?Q8)

- md:srl\_compare(3, 4, "\<")

### md:compare(eq, 3, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(3, 5, ?R8)

- md:order(3, 5, "\<")

### md:srl\_compare(3, 5, ?S8)

- md:srl\_compare(3, 5, "\<")

### md:compare(eq, 3, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(3, 6, ?T8)

- md:order(3, 6, "\<")

### md:srl\_compare(3, 6, ?U8)

- md:srl\_compare(3, 6, "\<")

### md:compare(eq, 3, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(3, 7, ?V8)

- md:order(3, 7, "\<")

### md:srl\_compare(3, 7, ?W8)

- md:srl\_compare(3, 7, "\<")

### md:compare(eq, 3, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(3, 8, ?X8)

- md:order(3, 8, "\<")

### md:srl\_compare(3, 8, ?Y8)

- md:srl\_compare(3, 8, "\<")

### md:compare(eq, 3, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(3, 9, ?Z8)

- md:order(3, 9, "\<")

### md:srl\_compare(3, 9, ?A9)

- md:srl\_compare(3, 9, "\<")

### md:compare(eq, 3, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(3, 10, ?B9)

- md:order(3, 10, "\<")

### md:srl\_compare(3, 10, ?C9)

- md:srl\_compare(3, 10, "\<")

### md:compare(eq, 3, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(3, 11, ?D9)

- md:order(3, 11, "\<")

### md:srl\_compare(3, 11, ?E9)

- md:srl\_compare(3, 11, "\<")

### md:compare(eq, 3, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 3, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(3, 13, ?F9)

- md:order(3, 13, "\<")

### md:srl\_compare(3, 13, ?G9)

- md:srl\_compare(3, 13, "\<")

### md:compare(eq, 4, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(4, 1, ?H9)

- md:order(4, 1, "\>")

### md:srl\_compare(4, 1, ?I9)

- md:srl\_compare(4, 1, "\>")

### md:compare(eq, 4, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(4, 2, ?J9)

- md:order(4, 2, "\>")

### md:srl\_compare(4, 2, ?K9)

- md:srl\_compare(4, 2, "\>")

### md:compare(eq, 4, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(4, 3, ?L9)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?M9)

- md:srl\_compare(4, 3, "\>")

### md:compare(eq, 4, md:native(`add(3, 1)`, \[3\]))

Yes.

### md:order(4, 4, ?N9)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?O9)

- md:srl\_compare(4, 4, "=")

### md:is(?L6, md:native(`add(mul(4, 0), 0)`, \[4, 0, 0\]))

- md:is(0, md:native(`add(mul(4, 0), 0)`, \[4, 0, 0\]))

### md:eval(md:native(`add(mul(4, 0), 0)`, \[4, 0, 0\]), ?P9)

- md:eval(md:native(`add(mul(4, 0), 0)`, \[4, 0, 0\]), 0)

### md:all\_native(\[4, 0, 0\])

Yes.

### md:compare(eq, 4, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(4, 5, ?Q9)

- md:order(4, 5, "\<")

### md:srl\_compare(4, 5, ?R9)

- md:srl\_compare(4, 5, "\<")

### md:compare(eq, 4, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(4, 6, ?S9)

- md:order(4, 6, "\<")

### md:srl\_compare(4, 6, ?T9)

- md:srl\_compare(4, 6, "\<")

### md:compare(eq, 4, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(4, 7, ?U9)

- md:order(4, 7, "\<")

### md:srl\_compare(4, 7, ?V9)

- md:srl\_compare(4, 7, "\<")

### md:compare(eq, 4, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(4, 8, ?W9)

- md:order(4, 8, "\<")

### md:srl\_compare(4, 8, ?X9)

- md:srl\_compare(4, 8, "\<")

### md:compare(eq, 4, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(4, 9, ?Y9)

- md:order(4, 9, "\<")

### md:srl\_compare(4, 9, ?Z9)

- md:srl\_compare(4, 9, "\<")

### md:compare(eq, 4, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(4, 10, ?A10)

- md:order(4, 10, "\<")

### md:srl\_compare(4, 10, ?B10)

- md:srl\_compare(4, 10, "\<")

### md:compare(eq, 4, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(4, 11, ?C10)

- md:order(4, 11, "\<")

### md:srl\_compare(4, 11, ?D10)

- md:srl\_compare(4, 11, "\<")

### md:compare(eq, 4, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 4, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(4, 13, ?E10)

- md:order(4, 13, "\<")

### md:srl\_compare(4, 13, ?F10)

- md:srl\_compare(4, 13, "\<")

### md:compare(eq, 5, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(5, 1, ?G10)

- md:order(5, 1, "\>")

### md:srl\_compare(5, 1, ?H10)

- md:srl\_compare(5, 1, "\>")

### md:compare(eq, 5, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(5, 2, ?I10)

- md:order(5, 2, "\>")

### md:srl\_compare(5, 2, ?J10)

- md:srl\_compare(5, 2, "\>")

### md:compare(eq, 5, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(5, 3, ?K10)

- md:order(5, 3, "\>")

### md:srl\_compare(5, 3, ?L10)

- md:srl\_compare(5, 3, "\>")

### md:compare(eq, 5, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(5, 4, ?M10)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?N10)

- md:srl\_compare(5, 4, "\>")

### md:compare(eq, 5, md:native(`add(4, 1)`, \[4\]))

Yes.

### md:order(5, 5, ?O10)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?P10)

- md:srl\_compare(5, 5, "=")

### md:is(?L6, md:native(`add(mul(5, 0), 0)`, \[5, 0, 0\]))

- md:is(0, md:native(`add(mul(5, 0), 0)`, \[5, 0, 0\]))

### md:eval(md:native(`add(mul(5, 0), 0)`, \[5, 0, 0\]), ?Q10)

- md:eval(md:native(`add(mul(5, 0), 0)`, \[5, 0, 0\]), 0)

### md:all\_native(\[5, 0, 0\])

Yes.

### md:compare(eq, 5, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(5, 6, ?R10)

- md:order(5, 6, "\<")

### md:srl\_compare(5, 6, ?S10)

- md:srl\_compare(5, 6, "\<")

### md:compare(eq, 5, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(5, 7, ?T10)

- md:order(5, 7, "\<")

### md:srl\_compare(5, 7, ?U10)

- md:srl\_compare(5, 7, "\<")

### md:compare(eq, 5, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(5, 8, ?V10)

- md:order(5, 8, "\<")

### md:srl\_compare(5, 8, ?W10)

- md:srl\_compare(5, 8, "\<")

### md:compare(eq, 5, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(5, 9, ?X10)

- md:order(5, 9, "\<")

### md:srl\_compare(5, 9, ?Y10)

- md:srl\_compare(5, 9, "\<")

### md:compare(eq, 5, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(5, 10, ?Z10)

- md:order(5, 10, "\<")

### md:srl\_compare(5, 10, ?A11)

- md:srl\_compare(5, 10, "\<")

### md:compare(eq, 5, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(5, 11, ?B11)

- md:order(5, 11, "\<")

### md:srl\_compare(5, 11, ?C11)

- md:srl\_compare(5, 11, "\<")

### md:compare(eq, 5, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 5, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(5, 13, ?D11)

- md:order(5, 13, "\<")

### md:srl\_compare(5, 13, ?E11)

- md:srl\_compare(5, 13, "\<")

### md:compare(eq, 6, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(6, 1, ?F11)

- md:order(6, 1, "\>")

### md:srl\_compare(6, 1, ?G11)

- md:srl\_compare(6, 1, "\>")

### md:compare(eq, 6, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(6, 2, ?H11)

- md:order(6, 2, "\>")

### md:srl\_compare(6, 2, ?I11)

- md:srl\_compare(6, 2, "\>")

### md:compare(eq, 6, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(6, 3, ?J11)

- md:order(6, 3, "\>")

### md:srl\_compare(6, 3, ?K11)

- md:srl\_compare(6, 3, "\>")

### md:compare(eq, 6, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(6, 4, ?L11)

- md:order(6, 4, "\>")

### md:srl\_compare(6, 4, ?M11)

- md:srl\_compare(6, 4, "\>")

### md:compare(eq, 6, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(6, 5, ?N11)

- md:order(6, 5, "\>")

### md:srl\_compare(6, 5, ?O11)

- md:srl\_compare(6, 5, "\>")

### md:compare(eq, 6, md:native(`add(5, 1)`, \[5\]))

Yes.

### md:order(6, 6, ?P11)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?Q11)

- md:srl\_compare(6, 6, "=")

### md:is(?L6, md:native(`add(mul(6, 0), 0)`, \[6, 0, 0\]))

- md:is(0, md:native(`add(mul(6, 0), 0)`, \[6, 0, 0\]))

### md:eval(md:native(`add(mul(6, 0), 0)`, \[6, 0, 0\]), ?R11)

- md:eval(md:native(`add(mul(6, 0), 0)`, \[6, 0, 0\]), 0)

### md:all\_native(\[6, 0, 0\])

Yes.

### md:compare(eq, 6, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(6, 7, ?S11)

- md:order(6, 7, "\<")

### md:srl\_compare(6, 7, ?T11)

- md:srl\_compare(6, 7, "\<")

### md:compare(eq, 6, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(6, 8, ?U11)

- md:order(6, 8, "\<")

### md:srl\_compare(6, 8, ?V11)

- md:srl\_compare(6, 8, "\<")

### md:compare(eq, 6, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(6, 9, ?W11)

- md:order(6, 9, "\<")

### md:srl\_compare(6, 9, ?X11)

- md:srl\_compare(6, 9, "\<")

### md:compare(eq, 6, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(6, 10, ?Y11)

- md:order(6, 10, "\<")

### md:srl\_compare(6, 10, ?Z11)

- md:srl\_compare(6, 10, "\<")

### md:compare(eq, 6, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(6, 11, ?A12)

- md:order(6, 11, "\<")

### md:srl\_compare(6, 11, ?B12)

- md:srl\_compare(6, 11, "\<")

### md:compare(eq, 6, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 6, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(6, 13, ?C12)

- md:order(6, 13, "\<")

### md:srl\_compare(6, 13, ?D12)

- md:srl\_compare(6, 13, "\<")

### md:compare(eq, 7, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(7, 1, ?E12)

- md:order(7, 1, "\>")

### md:srl\_compare(7, 1, ?F12)

- md:srl\_compare(7, 1, "\>")

### md:compare(eq, 7, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(7, 2, ?G12)

- md:order(7, 2, "\>")

### md:srl\_compare(7, 2, ?H12)

- md:srl\_compare(7, 2, "\>")

### md:compare(eq, 7, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(7, 3, ?I12)

- md:order(7, 3, "\>")

### md:srl\_compare(7, 3, ?J12)

- md:srl\_compare(7, 3, "\>")

### md:compare(eq, 7, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(7, 4, ?K12)

- md:order(7, 4, "\>")

### md:srl\_compare(7, 4, ?L12)

- md:srl\_compare(7, 4, "\>")

### md:compare(eq, 7, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(7, 5, ?M12)

- md:order(7, 5, "\>")

### md:srl\_compare(7, 5, ?N12)

- md:srl\_compare(7, 5, "\>")

### md:compare(eq, 7, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(7, 6, ?O12)

- md:order(7, 6, "\>")

### md:srl\_compare(7, 6, ?P12)

- md:srl\_compare(7, 6, "\>")

### md:compare(eq, 7, md:native(`add(6, 1)`, \[6\]))

Yes.

### md:order(7, 7, ?Q12)

- md:order(7, 7, "=")

### md:srl\_compare(7, 7, ?R12)

- md:srl\_compare(7, 7, "=")

### md:is(?L6, md:native(`add(mul(7, 0), 0)`, \[7, 0, 0\]))

- md:is(0, md:native(`add(mul(7, 0), 0)`, \[7, 0, 0\]))

### md:eval(md:native(`add(mul(7, 0), 0)`, \[7, 0, 0\]), ?S12)

- md:eval(md:native(`add(mul(7, 0), 0)`, \[7, 0, 0\]), 0)

### md:all\_native(\[7, 0, 0\])

Yes.

### md:compare(eq, 7, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(7, 8, ?T12)

- md:order(7, 8, "\<")

### md:srl\_compare(7, 8, ?U12)

- md:srl\_compare(7, 8, "\<")

### md:compare(eq, 7, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(7, 9, ?V12)

- md:order(7, 9, "\<")

### md:srl\_compare(7, 9, ?W12)

- md:srl\_compare(7, 9, "\<")

### md:compare(eq, 7, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(7, 10, ?X12)

- md:order(7, 10, "\<")

### md:srl\_compare(7, 10, ?Y12)

- md:srl\_compare(7, 10, "\<")

### md:compare(eq, 7, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(7, 11, ?Z12)

- md:order(7, 11, "\<")

### md:srl\_compare(7, 11, ?A13)

- md:srl\_compare(7, 11, "\<")

### md:compare(eq, 7, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 7, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(7, 13, ?B13)

- md:order(7, 13, "\<")

### md:srl\_compare(7, 13, ?C13)

- md:srl\_compare(7, 13, "\<")

### md:compare(eq, 8, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(8, 1, ?D13)

- md:order(8, 1, "\>")

### md:srl\_compare(8, 1, ?E13)

- md:srl\_compare(8, 1, "\>")

### md:compare(eq, 8, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(8, 2, ?F13)

- md:order(8, 2, "\>")

### md:srl\_compare(8, 2, ?G13)

- md:srl\_compare(8, 2, "\>")

### md:compare(eq, 8, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(8, 3, ?H13)

- md:order(8, 3, "\>")

### md:srl\_compare(8, 3, ?I13)

- md:srl\_compare(8, 3, "\>")

### md:compare(eq, 8, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(8, 4, ?J13)

- md:order(8, 4, "\>")

### md:srl\_compare(8, 4, ?K13)

- md:srl\_compare(8, 4, "\>")

### md:compare(eq, 8, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(8, 5, ?L13)

- md:order(8, 5, "\>")

### md:srl\_compare(8, 5, ?M13)

- md:srl\_compare(8, 5, "\>")

### md:compare(eq, 8, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(8, 6, ?N13)

- md:order(8, 6, "\>")

### md:srl\_compare(8, 6, ?O13)

- md:srl\_compare(8, 6, "\>")

### md:compare(eq, 8, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(8, 7, ?P13)

- md:order(8, 7, "\>")

### md:srl\_compare(8, 7, ?Q13)

- md:srl\_compare(8, 7, "\>")

### md:compare(eq, 8, md:native(`add(7, 1)`, \[7\]))

Yes.

### md:order(8, 8, ?R13)

- md:order(8, 8, "=")

### md:srl\_compare(8, 8, ?S13)

- md:srl\_compare(8, 8, "=")

### md:is(?L6, md:native(`add(mul(8, 0), 0)`, \[8, 0, 0\]))

- md:is(0, md:native(`add(mul(8, 0), 0)`, \[8, 0, 0\]))

### md:eval(md:native(`add(mul(8, 0), 0)`, \[8, 0, 0\]), ?T13)

- md:eval(md:native(`add(mul(8, 0), 0)`, \[8, 0, 0\]), 0)

### md:all\_native(\[8, 0, 0\])

Yes.

### md:compare(eq, 8, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(8, 9, ?U13)

- md:order(8, 9, "\<")

### md:srl\_compare(8, 9, ?V13)

- md:srl\_compare(8, 9, "\<")

### md:compare(eq, 8, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(8, 10, ?W13)

- md:order(8, 10, "\<")

### md:srl\_compare(8, 10, ?X13)

- md:srl\_compare(8, 10, "\<")

### md:compare(eq, 8, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(8, 11, ?Y13)

- md:order(8, 11, "\<")

### md:srl\_compare(8, 11, ?Z13)

- md:srl\_compare(8, 11, "\<")

### md:compare(eq, 8, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 8, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(8, 13, ?A14)

- md:order(8, 13, "\<")

### md:srl\_compare(8, 13, ?B14)

- md:srl\_compare(8, 13, "\<")

### md:compare(eq, 9, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(9, 1, ?C14)

- md:order(9, 1, "\>")

### md:srl\_compare(9, 1, ?D14)

- md:srl\_compare(9, 1, "\>")

### md:compare(eq, 9, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(9, 2, ?E14)

- md:order(9, 2, "\>")

### md:srl\_compare(9, 2, ?F14)

- md:srl\_compare(9, 2, "\>")

### md:compare(eq, 9, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(9, 3, ?G14)

- md:order(9, 3, "\>")

### md:srl\_compare(9, 3, ?H14)

- md:srl\_compare(9, 3, "\>")

### md:compare(eq, 9, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(9, 4, ?I14)

- md:order(9, 4, "\>")

### md:srl\_compare(9, 4, ?J14)

- md:srl\_compare(9, 4, "\>")

### md:compare(eq, 9, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(9, 5, ?K14)

- md:order(9, 5, "\>")

### md:srl\_compare(9, 5, ?L14)

- md:srl\_compare(9, 5, "\>")

### md:compare(eq, 9, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(9, 6, ?M14)

- md:order(9, 6, "\>")

### md:srl\_compare(9, 6, ?N14)

- md:srl\_compare(9, 6, "\>")

### md:compare(eq, 9, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(9, 7, ?O14)

- md:order(9, 7, "\>")

### md:srl\_compare(9, 7, ?P14)

- md:srl\_compare(9, 7, "\>")

### md:compare(eq, 9, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(9, 8, ?Q14)

- md:order(9, 8, "\>")

### md:srl\_compare(9, 8, ?R14)

- md:srl\_compare(9, 8, "\>")

### md:compare(eq, 9, md:native(`add(8, 1)`, \[8\]))

Yes.

### md:order(9, 9, ?S14)

- md:order(9, 9, "=")

### md:srl\_compare(9, 9, ?T14)

- md:srl\_compare(9, 9, "=")

### md:is(?L6, md:native(`add(mul(9, 0), 0)`, \[9, 0, 0\]))

- md:is(0, md:native(`add(mul(9, 0), 0)`, \[9, 0, 0\]))

### md:eval(md:native(`add(mul(9, 0), 0)`, \[9, 0, 0\]), ?U14)

- md:eval(md:native(`add(mul(9, 0), 0)`, \[9, 0, 0\]), 0)

### md:all\_native(\[9, 0, 0\])

Yes.

### md:compare(eq, 9, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(9, 10, ?V14)

- md:order(9, 10, "\<")

### md:srl\_compare(9, 10, ?W14)

- md:srl\_compare(9, 10, "\<")

### md:compare(eq, 9, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(9, 11, ?X14)

- md:order(9, 11, "\<")

### md:srl\_compare(9, 11, ?Y14)

- md:srl\_compare(9, 11, "\<")

### md:compare(eq, 9, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 9, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(9, 13, ?Z14)

- md:order(9, 13, "\<")

### md:srl\_compare(9, 13, ?A15)

- md:srl\_compare(9, 13, "\<")

### md:compare(eq, 10, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(10, 1, ?B15)

- md:order(10, 1, "\>")

### md:srl\_compare(10, 1, ?C15)

- md:srl\_compare(10, 1, "\>")

### md:compare(eq, 10, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(10, 2, ?D15)

- md:order(10, 2, "\>")

### md:srl\_compare(10, 2, ?E15)

- md:srl\_compare(10, 2, "\>")

### md:compare(eq, 10, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(10, 3, ?F15)

- md:order(10, 3, "\>")

### md:srl\_compare(10, 3, ?G15)

- md:srl\_compare(10, 3, "\>")

### md:compare(eq, 10, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(10, 4, ?H15)

- md:order(10, 4, "\>")

### md:srl\_compare(10, 4, ?I15)

- md:srl\_compare(10, 4, "\>")

### md:compare(eq, 10, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(10, 5, ?J15)

- md:order(10, 5, "\>")

### md:srl\_compare(10, 5, ?K15)

- md:srl\_compare(10, 5, "\>")

### md:compare(eq, 10, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(10, 6, ?L15)

- md:order(10, 6, "\>")

### md:srl\_compare(10, 6, ?M15)

- md:srl\_compare(10, 6, "\>")

### md:compare(eq, 10, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(10, 7, ?N15)

- md:order(10, 7, "\>")

### md:srl\_compare(10, 7, ?O15)

- md:srl\_compare(10, 7, "\>")

### md:compare(eq, 10, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(10, 8, ?P15)

- md:order(10, 8, "\>")

### md:srl\_compare(10, 8, ?Q15)

- md:srl\_compare(10, 8, "\>")

### md:compare(eq, 10, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(10, 9, ?R15)

- md:order(10, 9, "\>")

### md:srl\_compare(10, 9, ?S15)

- md:srl\_compare(10, 9, "\>")

### md:compare(eq, 10, md:native(`add(9, 1)`, \[9\]))

Yes.

### md:order(10, 10, ?T15)

- md:order(10, 10, "=")

### md:srl\_compare(10, 10, ?U15)

- md:srl\_compare(10, 10, "=")

### md:is(?L6, md:native(`add(mul(10, 0), 0)`, \[10, 0, 0\]))

- md:is(0, md:native(`add(mul(10, 0), 0)`, \[10, 0, 0\]))

### md:eval(md:native(`add(mul(10, 0), 0)`, \[10, 0, 0\]), ?V15)

- md:eval(md:native(`add(mul(10, 0), 0)`, \[10, 0, 0\]), 0)

### md:all\_native(\[10, 0, 0\])

Yes.

### md:compare(eq, 10, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(10, 11, ?W15)

- md:order(10, 11, "\<")

### md:srl\_compare(10, 11, ?X15)

- md:srl\_compare(10, 11, "\<")

### md:compare(eq, 10, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 10, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(10, 13, ?Y15)

- md:order(10, 13, "\<")

### md:srl\_compare(10, 13, ?Z15)

- md:srl\_compare(10, 13, "\<")

### md:compare(eq, 11, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(11, 1, ?A16)

- md:order(11, 1, "\>")

### md:srl\_compare(11, 1, ?B16)

- md:srl\_compare(11, 1, "\>")

### md:compare(eq, 11, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(11, 2, ?C16)

- md:order(11, 2, "\>")

### md:srl\_compare(11, 2, ?D16)

- md:srl\_compare(11, 2, "\>")

### md:compare(eq, 11, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(11, 3, ?E16)

- md:order(11, 3, "\>")

### md:srl\_compare(11, 3, ?F16)

- md:srl\_compare(11, 3, "\>")

### md:compare(eq, 11, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(11, 4, ?G16)

- md:order(11, 4, "\>")

### md:srl\_compare(11, 4, ?H16)

- md:srl\_compare(11, 4, "\>")

### md:compare(eq, 11, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(11, 5, ?I16)

- md:order(11, 5, "\>")

### md:srl\_compare(11, 5, ?J16)

- md:srl\_compare(11, 5, "\>")

### md:compare(eq, 11, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(11, 6, ?K16)

- md:order(11, 6, "\>")

### md:srl\_compare(11, 6, ?L16)

- md:srl\_compare(11, 6, "\>")

### md:compare(eq, 11, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(11, 7, ?M16)

- md:order(11, 7, "\>")

### md:srl\_compare(11, 7, ?N16)

- md:srl\_compare(11, 7, "\>")

### md:compare(eq, 11, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(11, 8, ?O16)

- md:order(11, 8, "\>")

### md:srl\_compare(11, 8, ?P16)

- md:srl\_compare(11, 8, "\>")

### md:compare(eq, 11, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(11, 9, ?Q16)

- md:order(11, 9, "\>")

### md:srl\_compare(11, 9, ?R16)

- md:srl\_compare(11, 9, "\>")

### md:compare(eq, 11, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(11, 10, ?S16)

- md:order(11, 10, "\>")

### md:srl\_compare(11, 10, ?T16)

- md:srl\_compare(11, 10, "\>")

### md:compare(eq, 11, md:native(`add(10, 1)`, \[10\]))

Yes.

### md:order(11, 11, ?U16)

- md:order(11, 11, "=")

### md:srl\_compare(11, 11, ?V16)

- md:srl\_compare(11, 11, "=")

### md:is(?L6, md:native(`add(mul(11, 0), 0)`, \[11, 0, 0\]))

- md:is(0, md:native(`add(mul(11, 0), 0)`, \[11, 0, 0\]))

### md:eval(md:native(`add(mul(11, 0), 0)`, \[11, 0, 0\]), ?W16)

- md:eval(md:native(`add(mul(11, 0), 0)`, \[11, 0, 0\]), 0)

### md:all\_native(\[11, 0, 0\])

Yes.

### md:compare(eq, 11, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 11, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(11, 13, ?X16)

- md:order(11, 13, "\<")

### md:srl\_compare(11, 13, ?Y16)

- md:srl\_compare(11, 13, "\<")

### md:compare(eq, 12, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(12, 1, ?Z16)

- md:order(12, 1, "\>")

### md:srl\_compare(12, 1, ?A17)

- md:srl\_compare(12, 1, "\>")

### md:compare(eq, 12, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(12, 2, ?B17)

- md:order(12, 2, "\>")

### md:srl\_compare(12, 2, ?C17)

- md:srl\_compare(12, 2, "\>")

### md:compare(eq, 12, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(12, 3, ?D17)

- md:order(12, 3, "\>")

### md:srl\_compare(12, 3, ?E17)

- md:srl\_compare(12, 3, "\>")

### md:compare(eq, 12, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(12, 4, ?F17)

- md:order(12, 4, "\>")

### md:srl\_compare(12, 4, ?G17)

- md:srl\_compare(12, 4, "\>")

### md:compare(eq, 12, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(12, 5, ?H17)

- md:order(12, 5, "\>")

### md:srl\_compare(12, 5, ?I17)

- md:srl\_compare(12, 5, "\>")

### md:compare(eq, 12, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(12, 6, ?J17)

- md:order(12, 6, "\>")

### md:srl\_compare(12, 6, ?K17)

- md:srl\_compare(12, 6, "\>")

### md:compare(eq, 12, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(12, 7, ?L17)

- md:order(12, 7, "\>")

### md:srl\_compare(12, 7, ?M17)

- md:srl\_compare(12, 7, "\>")

### md:compare(eq, 12, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(12, 8, ?N17)

- md:order(12, 8, "\>")

### md:srl\_compare(12, 8, ?O17)

- md:srl\_compare(12, 8, "\>")

### md:compare(eq, 12, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(12, 9, ?P17)

- md:order(12, 9, "\>")

### md:srl\_compare(12, 9, ?Q17)

- md:srl\_compare(12, 9, "\>")

### md:compare(eq, 12, md:native(`add(9, 1)`, \[9\]))

No.

### md:order(12, 10, ?R17)

- md:order(12, 10, "\>")

### md:srl\_compare(12, 10, ?S17)

- md:srl\_compare(12, 10, "\>")

### md:compare(eq, 12, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(12, 11, ?T17)

- md:order(12, 11, "\>")

### md:srl\_compare(12, 11, ?U17)

- md:srl\_compare(12, 11, "\>")

### md:compare(eq, 12, md:native(`add(11, 1)`, \[11\]))

Yes.

### md:is(?L6, md:native(`add(mul(12, 0), 0)`, \[12, 0, 0\]))

- md:is(0, md:native(`add(mul(12, 0), 0)`, \[12, 0, 0\]))

### md:eval(md:native(`add(mul(12, 0), 0)`, \[12, 0, 0\]), ?V17)

- md:eval(md:native(`add(mul(12, 0), 0)`, \[12, 0, 0\]), 0)

### md:all\_native(\[12, 0, 0\])

Yes.

### md:compare(eq, 12, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(12, 13, ?W17)

- md:order(12, 13, "\<")

### md:srl\_compare(12, 13, ?X17)

- md:srl\_compare(12, 13, "\<")

### ways(1, ?J5, ?K5)

- ways(1, 0, 0)
- ways(1, 1, 1)
- ways(1, 2, 0)
- ways(1, 3, 0)
- ways(1, 4, 0)
- ways(1, 5, 0)
- ways(1, 6, 0)
- ways(1, 7, 0)
- ways(1, 8, 0)
- ways(1, 9, 0)
- ways(1, 10, 0)
- ways(1, 11, 0)
- ways(1, 12, 0)

### md:is(?L6, md:native(`add(mul(1, 1), 0)`, \[1, 1, 0\]))

- md:is(1, md:native(`add(mul(1, 1), 0)`, \[1, 1, 0\]))

### md:eval(md:native(`add(mul(1, 1), 0)`, \[1, 1, 0\]), ?Y17)

- md:eval(md:native(`add(mul(1, 1), 0)`, \[1, 1, 0\]), 1)

### md:all\_native(\[1, 1, 0\])

Yes.

### md:is(?L6, md:native(`add(mul(2, 0), 1)`, \[2, 0, 1\]))

- md:is(1, md:native(`add(mul(2, 0), 1)`, \[2, 0, 1\]))

### md:eval(md:native(`add(mul(2, 0), 1)`, \[2, 0, 1\]), ?Z17)

- md:eval(md:native(`add(mul(2, 0), 1)`, \[2, 0, 1\]), 1)

### md:all\_native(\[2, 0, 1\])

Yes.

### ways(2, ?J5, ?K5)

- ways(2, 0, 0)
- ways(2, 1, 1)
- ways(2, 2, 1)
- ways(2, 3, 0)
- ways(2, 4, 0)
- ways(2, 5, 0)
- ways(2, 6, 0)
- ways(2, 7, 0)
- ways(2, 8, 0)
- ways(2, 9, 0)
- ways(2, 10, 0)
- ways(2, 11, 0)
- ways(2, 12, 0)

### md:is(?L6, md:native(`add(mul(2, 1), 1)`, \[2, 1, 1\]))

- md:is(3, md:native(`add(mul(2, 1), 1)`, \[2, 1, 1\]))

### md:eval(md:native(`add(mul(2, 1), 1)`, \[2, 1, 1\]), ?A18)

- md:eval(md:native(`add(mul(2, 1), 1)`, \[2, 1, 1\]), 3)

### md:all\_native(\[2, 1, 1\])

Yes.

### md:is(?L6, md:native(`add(mul(3, 0), 1)`, \[3, 0, 1\]))

- md:is(1, md:native(`add(mul(3, 0), 1)`, \[3, 0, 1\]))

### md:eval(md:native(`add(mul(3, 0), 1)`, \[3, 0, 1\]), ?B18)

- md:eval(md:native(`add(mul(3, 0), 1)`, \[3, 0, 1\]), 1)

### md:all\_native(\[3, 0, 1\])

Yes.

### ways(3, ?J5, ?K5)

- ways(3, 0, 0)
- ways(3, 1, 1)
- ways(3, 2, 3)
- ways(3, 3, 1)
- ways(3, 4, 0)
- ways(3, 5, 0)
- ways(3, 6, 0)
- ways(3, 7, 0)
- ways(3, 8, 0)
- ways(3, 9, 0)
- ways(3, 10, 0)
- ways(3, 11, 0)
- ways(3, 12, 0)

### md:is(?L6, md:native(`add(mul(2, 3), 1)`, \[2, 3, 1\]))

- md:is(7, md:native(`add(mul(2, 3), 1)`, \[2, 3, 1\]))

### md:eval(md:native(`add(mul(2, 3), 1)`, \[2, 3, 1\]), ?C18)

- md:eval(md:native(`add(mul(2, 3), 1)`, \[2, 3, 1\]), 7)

### md:all\_native(\[2, 3, 1\])

Yes.

### md:is(?L6, md:native(`add(mul(3, 1), 3)`, \[3, 1, 3\]))

- md:is(6, md:native(`add(mul(3, 1), 3)`, \[3, 1, 3\]))

### md:eval(md:native(`add(mul(3, 1), 3)`, \[3, 1, 3\]), ?D18)

- md:eval(md:native(`add(mul(3, 1), 3)`, \[3, 1, 3\]), 6)

### md:all\_native(\[3, 1, 3\])

Yes.

### md:is(?L6, md:native(`add(mul(4, 0), 1)`, \[4, 0, 1\]))

- md:is(1, md:native(`add(mul(4, 0), 1)`, \[4, 0, 1\]))

### md:eval(md:native(`add(mul(4, 0), 1)`, \[4, 0, 1\]), ?E18)

- md:eval(md:native(`add(mul(4, 0), 1)`, \[4, 0, 1\]), 1)

### md:all\_native(\[4, 0, 1\])

Yes.

### ways(4, ?J5, ?K5)

- ways(4, 0, 0)
- ways(4, 1, 1)
- ways(4, 2, 7)
- ways(4, 3, 6)
- ways(4, 4, 1)
- ways(4, 5, 0)
- ways(4, 6, 0)
- ways(4, 7, 0)
- ways(4, 8, 0)
- ways(4, 9, 0)
- ways(4, 10, 0)
- ways(4, 11, 0)
- ways(4, 12, 0)

### md:is(?L6, md:native(`add(mul(2, 7), 1)`, \[2, 7, 1\]))

- md:is(15, md:native(`add(mul(2, 7), 1)`, \[2, 7, 1\]))

### md:eval(md:native(`add(mul(2, 7), 1)`, \[2, 7, 1\]), ?F18)

- md:eval(md:native(`add(mul(2, 7), 1)`, \[2, 7, 1\]), 15)

### md:all\_native(\[2, 7, 1\])

Yes.

### md:is(?L6, md:native(`add(mul(3, 6), 7)`, \[3, 6, 7\]))

- md:is(25, md:native(`add(mul(3, 6), 7)`, \[3, 6, 7\]))

### md:eval(md:native(`add(mul(3, 6), 7)`, \[3, 6, 7\]), ?G18)

- md:eval(md:native(`add(mul(3, 6), 7)`, \[3, 6, 7\]), 25)

### md:all\_native(\[3, 6, 7\])

Yes.

### md:is(?L6, md:native(`add(mul(4, 1), 6)`, \[4, 1, 6\]))

- md:is(10, md:native(`add(mul(4, 1), 6)`, \[4, 1, 6\]))

### md:eval(md:native(`add(mul(4, 1), 6)`, \[4, 1, 6\]), ?H18)

- md:eval(md:native(`add(mul(4, 1), 6)`, \[4, 1, 6\]), 10)

### md:all\_native(\[4, 1, 6\])

Yes.

### md:is(?L6, md:native(`add(mul(5, 0), 1)`, \[5, 0, 1\]))

- md:is(1, md:native(`add(mul(5, 0), 1)`, \[5, 0, 1\]))

### md:eval(md:native(`add(mul(5, 0), 1)`, \[5, 0, 1\]), ?I18)

- md:eval(md:native(`add(mul(5, 0), 1)`, \[5, 0, 1\]), 1)

### md:all\_native(\[5, 0, 1\])

Yes.

### ways(5, ?J5, ?K5)

- ways(5, 0, 0)
- ways(5, 1, 1)
- ways(5, 2, 15)
- ways(5, 3, 25)
- ways(5, 4, 10)
- ways(5, 5, 1)
- ways(5, 6, 0)
- ways(5, 7, 0)
- ways(5, 8, 0)
- ways(5, 9, 0)
- ways(5, 10, 0)
- ways(5, 11, 0)
- ways(5, 12, 0)

### md:number(15)

Yes.

### md:is(?L6, md:native(`add(mul(2, 15), 1)`, \[2, 15, 1\]))

- md:is(31, md:native(`add(mul(2, 15), 1)`, \[2, 15, 1\]))

### md:eval(md:native(`add(mul(2, 15), 1)`, \[2, 15, 1\]), ?J18)

- md:eval(md:native(`add(mul(2, 15), 1)`, \[2, 15, 1\]), 31)

### md:all\_native(\[2, 15, 1\])

Yes.

### md:number(25)

Yes.

### md:is(?L6, md:native(`add(mul(3, 25), 15)`, \[3, 25, 15\]))

- md:is(90, md:native(`add(mul(3, 25), 15)`, \[3, 25, 15\]))

### md:eval(md:native(`add(mul(3, 25), 15)`, \[3, 25, 15\]), ?K18)

- md:eval(md:native(`add(mul(3, 25), 15)`, \[3, 25, 15\]), 90)

### md:all\_native(\[3, 25, 15\])

Yes.

### md:all\_native(\[15\])

Yes.

### md:is(?L6, md:native(`add(mul(4, 10), 25)`, \[4, 10, 25\]))

- md:is(65, md:native(`add(mul(4, 10), 25)`, \[4, 10, 25\]))

### md:eval(md:native(`add(mul(4, 10), 25)`, \[4, 10, 25\]), ?L18)

- md:eval(md:native(`add(mul(4, 10), 25)`, \[4, 10, 25\]), 65)

### md:all\_native(\[4, 10, 25\])

Yes.

### md:all\_native(\[25\])

Yes.

### md:is(?L6, md:native(`add(mul(5, 1), 10)`, \[5, 1, 10\]))

- md:is(15, md:native(`add(mul(5, 1), 10)`, \[5, 1, 10\]))

### md:eval(md:native(`add(mul(5, 1), 10)`, \[5, 1, 10\]), ?M18)

- md:eval(md:native(`add(mul(5, 1), 10)`, \[5, 1, 10\]), 15)

### md:all\_native(\[5, 1, 10\])

Yes.

### md:is(?L6, md:native(`add(mul(6, 0), 1)`, \[6, 0, 1\]))

- md:is(1, md:native(`add(mul(6, 0), 1)`, \[6, 0, 1\]))

### md:eval(md:native(`add(mul(6, 0), 1)`, \[6, 0, 1\]), ?N18)

- md:eval(md:native(`add(mul(6, 0), 1)`, \[6, 0, 1\]), 1)

### md:all\_native(\[6, 0, 1\])

Yes.

### ways(6, ?J5, ?K5)

- ways(6, 0, 0)
- ways(6, 1, 1)
- ways(6, 2, 31)
- ways(6, 3, 90)
- ways(6, 4, 65)
- ways(6, 5, 15)
- ways(6, 6, 1)
- ways(6, 7, 0)
- ways(6, 8, 0)
- ways(6, 9, 0)
- ways(6, 10, 0)
- ways(6, 11, 0)
- ways(6, 12, 0)

### md:number(31)

Yes.

### md:is(?L6, md:native(`add(mul(2, 31), 1)`, \[2, 31, 1\]))

- md:is(63, md:native(`add(mul(2, 31), 1)`, \[2, 31, 1\]))

### md:eval(md:native(`add(mul(2, 31), 1)`, \[2, 31, 1\]), ?O18)

- md:eval(md:native(`add(mul(2, 31), 1)`, \[2, 31, 1\]), 63)

### md:all\_native(\[2, 31, 1\])

Yes.

### md:number(90)

Yes.

### md:is(?L6, md:native(`add(mul(3, 90), 31)`, \[3, 90, 31\]))

- md:is(301, md:native(`add(mul(3, 90), 31)`, \[3, 90, 31\]))

### md:eval(md:native(`add(mul(3, 90), 31)`, \[3, 90, 31\]), ?P18)

- md:eval(md:native(`add(mul(3, 90), 31)`, \[3, 90, 31\]), 301)

### md:all\_native(\[3, 90, 31\])

Yes.

### md:all\_native(\[31\])

Yes.

### md:number(65)

Yes.

### md:is(?L6, md:native(`add(mul(4, 65), 90)`, \[4, 65, 90\]))

- md:is(350, md:native(`add(mul(4, 65), 90)`, \[4, 65, 90\]))

### md:eval(md:native(`add(mul(4, 65), 90)`, \[4, 65, 90\]), ?Q18)

- md:eval(md:native(`add(mul(4, 65), 90)`, \[4, 65, 90\]), 350)

### md:all\_native(\[4, 65, 90\])

Yes.

### md:all\_native(\[90\])

Yes.

### md:is(?L6, md:native(`add(mul(5, 15), 65)`, \[5, 15, 65\]))

- md:is(140, md:native(`add(mul(5, 15), 65)`, \[5, 15, 65\]))

### md:eval(md:native(`add(mul(5, 15), 65)`, \[5, 15, 65\]), ?R18)

- md:eval(md:native(`add(mul(5, 15), 65)`, \[5, 15, 65\]), 140)

### md:all\_native(\[5, 15, 65\])

Yes.

### md:all\_native(\[65\])

Yes.

### md:is(?L6, md:native(`add(mul(6, 1), 15)`, \[6, 1, 15\]))

- md:is(21, md:native(`add(mul(6, 1), 15)`, \[6, 1, 15\]))

### md:eval(md:native(`add(mul(6, 1), 15)`, \[6, 1, 15\]), ?S18)

- md:eval(md:native(`add(mul(6, 1), 15)`, \[6, 1, 15\]), 21)

### md:all\_native(\[6, 1, 15\])

Yes.

### md:is(?L6, md:native(`add(mul(7, 0), 1)`, \[7, 0, 1\]))

- md:is(1, md:native(`add(mul(7, 0), 1)`, \[7, 0, 1\]))

### md:eval(md:native(`add(mul(7, 0), 1)`, \[7, 0, 1\]), ?T18)

- md:eval(md:native(`add(mul(7, 0), 1)`, \[7, 0, 1\]), 1)

### md:all\_native(\[7, 0, 1\])

Yes.

### ways(7, ?J5, ?K5)

- ways(7, 0, 0)
- ways(7, 1, 1)
- ways(7, 2, 63)
- ways(7, 3, 301)
- ways(7, 4, 350)
- ways(7, 5, 140)
- ways(7, 6, 21)
- ways(7, 7, 1)
- ways(7, 8, 0)
- ways(7, 9, 0)
- ways(7, 10, 0)
- ways(7, 11, 0)
- ways(7, 12, 0)

### md:number(63)

Yes.

### md:is(?L6, md:native(`add(mul(2, 63), 1)`, \[2, 63, 1\]))

- md:is(127, md:native(`add(mul(2, 63), 1)`, \[2, 63, 1\]))

### md:eval(md:native(`add(mul(2, 63), 1)`, \[2, 63, 1\]), ?U18)

- md:eval(md:native(`add(mul(2, 63), 1)`, \[2, 63, 1\]), 127)

### md:all\_native(\[2, 63, 1\])

Yes.

### md:number(301)

Yes.

### md:is(?L6, md:native(`add(mul(3, 301), 63)`, \[3, 301, 63\]))

- md:is(966, md:native(`add(mul(3, 301), 63)`, \[3, 301, 63\]))

### md:eval(md:native(`add(mul(3, 301), 63)`, \[3, 301, 63\]), ?V18)

- md:eval(md:native(`add(mul(3, 301), 63)`, \[3, 301, 63\]), 966)

### md:all\_native(\[3, 301, 63\])

Yes.

### md:all\_native(\[63\])

Yes.

### md:number(350)

Yes.

### md:is(?L6, md:native(`add(mul(4, 350), 301)`, \[4, 350, 301\]))

- md:is(1701, md:native(`add(mul(4, 350), 301)`, \[4, 350, 301\]))

### md:eval(md:native(`add(mul(4, 350), 301)`, \[4, 350, 301\]), ?W18)

- md:eval(md:native(`add(mul(4, 350), 301)`, \[4, 350, 301\]), 1701)

### md:all\_native(\[4, 350, 301\])

Yes.

### md:all\_native(\[301\])

Yes.

### md:number(140)

Yes.

### md:is(?L6, md:native(`add(mul(5, 140), 350)`, \[5, 140, 350\]))

- md:is(1050, md:native(`add(mul(5, 140), 350)`, \[5, 140, 350\]))

### md:eval(md:native(`add(mul(5, 140), 350)`, \[5, 140, 350\]), ?X18)

- md:eval(md:native(`add(mul(5, 140), 350)`, \[5, 140, 350\]), 1050)

### md:all\_native(\[5, 140, 350\])

Yes.

### md:all\_native(\[350\])

Yes.

### md:number(21)

Yes.

### md:is(?L6, md:native(`add(mul(6, 21), 140)`, \[6, 21, 140\]))

- md:is(266, md:native(`add(mul(6, 21), 140)`, \[6, 21, 140\]))

### md:eval(md:native(`add(mul(6, 21), 140)`, \[6, 21, 140\]), ?Y18)

- md:eval(md:native(`add(mul(6, 21), 140)`, \[6, 21, 140\]), 266)

### md:all\_native(\[6, 21, 140\])

Yes.

### md:all\_native(\[140\])

Yes.

### md:is(?L6, md:native(`add(mul(7, 1), 21)`, \[7, 1, 21\]))

- md:is(28, md:native(`add(mul(7, 1), 21)`, \[7, 1, 21\]))

### md:eval(md:native(`add(mul(7, 1), 21)`, \[7, 1, 21\]), ?Z18)

- md:eval(md:native(`add(mul(7, 1), 21)`, \[7, 1, 21\]), 28)

### md:all\_native(\[7, 1, 21\])

Yes.

### md:all\_native(\[21\])

Yes.

### md:is(?L6, md:native(`add(mul(8, 0), 1)`, \[8, 0, 1\]))

- md:is(1, md:native(`add(mul(8, 0), 1)`, \[8, 0, 1\]))

### md:eval(md:native(`add(mul(8, 0), 1)`, \[8, 0, 1\]), ?A19)

- md:eval(md:native(`add(mul(8, 0), 1)`, \[8, 0, 1\]), 1)

### md:all\_native(\[8, 0, 1\])

Yes.

### ways(8, ?J5, ?K5)

- ways(8, 0, 0)
- ways(8, 1, 1)
- ways(8, 2, 127)
- ways(8, 3, 966)
- ways(8, 4, 1701)
- ways(8, 5, 1050)
- ways(8, 6, 266)
- ways(8, 7, 28)
- ways(8, 8, 1)
- ways(8, 9, 0)
- ways(8, 10, 0)
- ways(8, 11, 0)
- ways(8, 12, 0)

### md:number(127)

Yes.

### md:is(?L6, md:native(`add(mul(2, 127), 1)`, \[2, 127, 1\]))

- md:is(255, md:native(`add(mul(2, 127), 1)`, \[2, 127, 1\]))

### md:eval(md:native(`add(mul(2, 127), 1)`, \[2, 127, 1\]), ?B19)

- md:eval(md:native(`add(mul(2, 127), 1)`, \[2, 127, 1\]), 255)

### md:all\_native(\[2, 127, 1\])

Yes.

### md:number(966)

Yes.

### md:is(?L6, md:native(`add(mul(3, 966), 127)`, \[3, 966, 127\]))

- md:is(3025, md:native(`add(mul(3, 966), 127)`, \[3, 966, 127\]))

### md:eval(md:native(`add(mul(3, 966), 127)`, \[3, 966, 127\]), ?C19)

- md:eval(md:native(`add(mul(3, 966), 127)`, \[3, 966, 127\]), 3025)

### md:all\_native(\[3, 966, 127\])

Yes.

### md:all\_native(\[127\])

Yes.

### md:number(1701)

Yes.

### md:is(?L6, md:native(`add(mul(4, 1701), 966)`, \[4, 1701, 966\]))

- md:is(7770, md:native(`add(mul(4, 1701), 966)`, \[4, 1701, 966\]))

### md:eval(md:native(`add(mul(4, 1701), 966)`, \[4, 1701, 966\]), ?D19)

- md:eval(md:native(`add(mul(4, 1701), 966)`, \[4, 1701, 966\]), 7770)

### md:all\_native(\[4, 1701, 966\])

Yes.

### md:all\_native(\[966\])

Yes.

### md:number(1050)

Yes.

### md:is(?L6, md:native(`add(mul(5, 1050), 1701)`, \[5, 1050, 1701\]))

- md:is(6951, md:native(`add(mul(5, 1050), 1701)`, \[5, 1050, 1701\]))

### md:eval(md:native(`add(mul(5, 1050), 1701)`, \[5, 1050, 1701\]), ?E19)

- md:eval(md:native(`add(mul(5, 1050), 1701)`, \[5, 1050, 1701\]), 6951)

### md:all\_native(\[5, 1050, 1701\])

Yes.

### md:all\_native(\[1701\])

Yes.

### md:number(266)

Yes.

### md:is(?L6, md:native(`add(mul(6, 266), 1050)`, \[6, 266, 1050\]))

- md:is(2646, md:native(`add(mul(6, 266), 1050)`, \[6, 266, 1050\]))

### md:eval(md:native(`add(mul(6, 266), 1050)`, \[6, 266, 1050\]), ?F19)

- md:eval(md:native(`add(mul(6, 266), 1050)`, \[6, 266, 1050\]), 2646)

### md:all\_native(\[6, 266, 1050\])

Yes.

### md:all\_native(\[1050\])

Yes.

### md:number(28)

Yes.

### md:is(?L6, md:native(`add(mul(7, 28), 266)`, \[7, 28, 266\]))

- md:is(462, md:native(`add(mul(7, 28), 266)`, \[7, 28, 266\]))

### md:eval(md:native(`add(mul(7, 28), 266)`, \[7, 28, 266\]), ?G19)

- md:eval(md:native(`add(mul(7, 28), 266)`, \[7, 28, 266\]), 462)

### md:all\_native(\[7, 28, 266\])

Yes.

### md:all\_native(\[266\])

Yes.

### md:is(?L6, md:native(`add(mul(8, 1), 28)`, \[8, 1, 28\]))

- md:is(36, md:native(`add(mul(8, 1), 28)`, \[8, 1, 28\]))

### md:eval(md:native(`add(mul(8, 1), 28)`, \[8, 1, 28\]), ?H19)

- md:eval(md:native(`add(mul(8, 1), 28)`, \[8, 1, 28\]), 36)

### md:all\_native(\[8, 1, 28\])

Yes.

### md:all\_native(\[28\])

Yes.

### md:is(?L6, md:native(`add(mul(9, 0), 1)`, \[9, 0, 1\]))

- md:is(1, md:native(`add(mul(9, 0), 1)`, \[9, 0, 1\]))

### md:eval(md:native(`add(mul(9, 0), 1)`, \[9, 0, 1\]), ?I19)

- md:eval(md:native(`add(mul(9, 0), 1)`, \[9, 0, 1\]), 1)

### md:all\_native(\[9, 0, 1\])

Yes.

### ways(9, ?J5, ?K5)

- ways(9, 0, 0)
- ways(9, 1, 1)
- ways(9, 2, 255)
- ways(9, 3, 3025)
- ways(9, 4, 7770)
- ways(9, 5, 6951)
- ways(9, 6, 2646)
- ways(9, 7, 462)
- ways(9, 8, 36)
- ways(9, 9, 1)
- ways(9, 10, 0)
- ways(9, 11, 0)
- ways(9, 12, 0)

### md:number(255)

Yes.

### md:is(?L6, md:native(`add(mul(2, 255), 1)`, \[2, 255, 1\]))

- md:is(511, md:native(`add(mul(2, 255), 1)`, \[2, 255, 1\]))

### md:eval(md:native(`add(mul(2, 255), 1)`, \[2, 255, 1\]), ?J19)

- md:eval(md:native(`add(mul(2, 255), 1)`, \[2, 255, 1\]), 511)

### md:all\_native(\[2, 255, 1\])

Yes.

### md:number(3025)

Yes.

### md:is(?L6, md:native(`add(mul(3, 3025), 255)`, \[3, 3025, 255\]))

- md:is(9330, md:native(`add(mul(3, 3025), 255)`, \[3, 3025, 255\]))

### md:eval(md:native(`add(mul(3, 3025), 255)`, \[3, 3025, 255\]), ?K19)

- md:eval(md:native(`add(mul(3, 3025), 255)`, \[3, 3025, 255\]), 9330)

### md:all\_native(\[3, 3025, 255\])

Yes.

### md:all\_native(\[255\])

Yes.

### md:number(7770)

Yes.

### md:is(?L6, md:native(`add(mul(4, 7770), 3025)`, \[4, 7770, 3025\]))

- md:is(34105, md:native(`add(mul(4, 7770), 3025)`, \[4, 7770, 3025\]))

### md:eval(md:native(`add(mul(4, 7770), 3025)`, \[4, 7770, 3025\]), ?L19)

- md:eval(md:native(`add(mul(4, 7770), 3025)`, \[4, 7770, 3025\]), 34105)

### md:all\_native(\[4, 7770, 3025\])

Yes.

### md:all\_native(\[3025\])

Yes.

### md:number(6951)

Yes.

### md:is(?L6, md:native(`add(mul(5, 6951), 7770)`, \[5, 6951, 7770\]))

- md:is(42525, md:native(`add(mul(5, 6951), 7770)`, \[5, 6951, 7770\]))

### md:eval(md:native(`add(mul(5, 6951), 7770)`, \[5, 6951, 7770\]), ?M19)

- md:eval(md:native(`add(mul(5, 6951), 7770)`, \[5, 6951, 7770\]), 42525)

### md:all\_native(\[5, 6951, 7770\])

Yes.

### md:all\_native(\[7770\])

Yes.

### md:number(2646)

Yes.

### md:is(?L6, md:native(`add(mul(6, 2646), 6951)`, \[6, 2646, 6951\]))

- md:is(22827, md:native(`add(mul(6, 2646), 6951)`, \[6, 2646, 6951\]))

### md:eval(md:native(`add(mul(6, 2646), 6951)`, \[6, 2646, 6951\]), ?N19)

- md:eval(md:native(`add(mul(6, 2646), 6951)`, \[6, 2646, 6951\]), 22827)

### md:all\_native(\[6, 2646, 6951\])

Yes.

### md:all\_native(\[6951\])

Yes.

### md:number(462)

Yes.

### md:is(?L6, md:native(`add(mul(7, 462), 2646)`, \[7, 462, 2646\]))

- md:is(5880, md:native(`add(mul(7, 462), 2646)`, \[7, 462, 2646\]))

### md:eval(md:native(`add(mul(7, 462), 2646)`, \[7, 462, 2646\]), ?O19)

- md:eval(md:native(`add(mul(7, 462), 2646)`, \[7, 462, 2646\]), 5880)

### md:all\_native(\[7, 462, 2646\])

Yes.

### md:all\_native(\[2646\])

Yes.

### md:number(36)

Yes.

### md:is(?L6, md:native(`add(mul(8, 36), 462)`, \[8, 36, 462\]))

- md:is(750, md:native(`add(mul(8, 36), 462)`, \[8, 36, 462\]))

### md:eval(md:native(`add(mul(8, 36), 462)`, \[8, 36, 462\]), ?P19)

- md:eval(md:native(`add(mul(8, 36), 462)`, \[8, 36, 462\]), 750)

### md:all\_native(\[8, 36, 462\])

Yes.

### md:all\_native(\[462\])

Yes.

### md:is(?L6, md:native(`add(mul(9, 1), 36)`, \[9, 1, 36\]))

- md:is(45, md:native(`add(mul(9, 1), 36)`, \[9, 1, 36\]))

### md:eval(md:native(`add(mul(9, 1), 36)`, \[9, 1, 36\]), ?Q19)

- md:eval(md:native(`add(mul(9, 1), 36)`, \[9, 1, 36\]), 45)

### md:all\_native(\[9, 1, 36\])

Yes.

### md:all\_native(\[36\])

Yes.

### md:is(?L6, md:native(`add(mul(10, 0), 1)`, \[10, 0, 1\]))

- md:is(1, md:native(`add(mul(10, 0), 1)`, \[10, 0, 1\]))

### md:eval(md:native(`add(mul(10, 0), 1)`, \[10, 0, 1\]), ?R19)

- md:eval(md:native(`add(mul(10, 0), 1)`, \[10, 0, 1\]), 1)

### md:all\_native(\[10, 0, 1\])

Yes.

### ways(10, ?J5, ?K5)

- ways(10, 0, 0)
- ways(10, 1, 1)
- ways(10, 2, 511)
- ways(10, 3, 9330)
- ways(10, 4, 34105)
- ways(10, 5, 42525)
- ways(10, 6, 22827)
- ways(10, 7, 5880)
- ways(10, 8, 750)
- ways(10, 9, 45)
- ways(10, 10, 1)
- ways(10, 11, 0)
- ways(10, 12, 0)

### md:number(511)

Yes.

### md:is(?L6, md:native(`add(mul(2, 511), 1)`, \[2, 511, 1\]))

- md:is(1023, md:native(`add(mul(2, 511), 1)`, \[2, 511, 1\]))

### md:eval(md:native(`add(mul(2, 511), 1)`, \[2, 511, 1\]), ?S19)

- md:eval(md:native(`add(mul(2, 511), 1)`, \[2, 511, 1\]), 1023)

### md:all\_native(\[2, 511, 1\])

Yes.

### md:number(9330)

Yes.

### md:is(?L6, md:native(`add(mul(3, 9330), 511)`, \[3, 9330, 511\]))

- md:is(28501, md:native(`add(mul(3, 9330), 511)`, \[3, 9330, 511\]))

### md:eval(md:native(`add(mul(3, 9330), 511)`, \[3, 9330, 511\]), ?T19)

- md:eval(md:native(`add(mul(3, 9330), 511)`, \[3, 9330, 511\]), 28501)

### md:all\_native(\[3, 9330, 511\])

Yes.

### md:all\_native(\[511\])

Yes.

### md:number(34105)

Yes.

### md:is(?L6, md:native(`add(mul(4, 34105), 9330)`, \[4, 34105, 9330\]))

- md:is(145750, md:native(`add(mul(4, 34105), 9330)`, \[4, 34105, 9330\]))

### md:eval(md:native(`add(mul(4, 34105), 9330)`, \[4, 34105, 9330\]), ?U19)

- md:eval(md:native(`add(mul(4, 34105), 9330)`, \[4, 34105, 9330\]), 145750)

### md:all\_native(\[4, 34105, 9330\])

Yes.

### md:all\_native(\[9330\])

Yes.

### md:number(42525)

Yes.

### md:is(?L6, md:native(`add(mul(5, 42525), 34105)`, \[5, 42525, 34105\]))

- md:is(246730, md:native(`add(mul(5, 42525), 34105)`, \[5, 42525, 34105\]))

### md:eval(md:native(`add(mul(5, 42525), 34105)`, \[5, 42525, 34105\]), ?V19)

- md:eval(md:native(`add(mul(5, 42525), 34105)`, \[5, 42525, 34105\]), 246730)

### md:all\_native(\[5, 42525, 34105\])

Yes.

### md:all\_native(\[34105\])

Yes.

### md:number(22827)

Yes.

### md:is(?L6, md:native(`add(mul(6, 22827), 42525)`, \[6, 22827, 42525\]))

- md:is(179487, md:native(`add(mul(6, 22827), 42525)`, \[6, 22827, 42525\]))

### md:eval(md:native(`add(mul(6, 22827), 42525)`, \[6, 22827, 42525\]), ?W19)

- md:eval(md:native(`add(mul(6, 22827), 42525)`, \[6, 22827, 42525\]), 179487)

### md:all\_native(\[6, 22827, 42525\])

Yes.

### md:all\_native(\[42525\])

Yes.

### md:number(5880)

Yes.

### md:is(?L6, md:native(`add(mul(7, 5880), 22827)`, \[7, 5880, 22827\]))

- md:is(63987, md:native(`add(mul(7, 5880), 22827)`, \[7, 5880, 22827\]))

### md:eval(md:native(`add(mul(7, 5880), 22827)`, \[7, 5880, 22827\]), ?X19)

- md:eval(md:native(`add(mul(7, 5880), 22827)`, \[7, 5880, 22827\]), 63987)

### md:all\_native(\[7, 5880, 22827\])

Yes.

### md:all\_native(\[22827\])

Yes.

### md:number(750)

Yes.

### md:is(?L6, md:native(`add(mul(8, 750), 5880)`, \[8, 750, 5880\]))

- md:is(11880, md:native(`add(mul(8, 750), 5880)`, \[8, 750, 5880\]))

### md:eval(md:native(`add(mul(8, 750), 5880)`, \[8, 750, 5880\]), ?Y19)

- md:eval(md:native(`add(mul(8, 750), 5880)`, \[8, 750, 5880\]), 11880)

### md:all\_native(\[8, 750, 5880\])

Yes.

### md:all\_native(\[5880\])

Yes.

### md:number(45)

Yes.

### md:is(?L6, md:native(`add(mul(9, 45), 750)`, \[9, 45, 750\]))

- md:is(1155, md:native(`add(mul(9, 45), 750)`, \[9, 45, 750\]))

### md:eval(md:native(`add(mul(9, 45), 750)`, \[9, 45, 750\]), ?Z19)

- md:eval(md:native(`add(mul(9, 45), 750)`, \[9, 45, 750\]), 1155)

### md:all\_native(\[9, 45, 750\])

Yes.

### md:all\_native(\[750\])

Yes.

### md:is(?L6, md:native(`add(mul(10, 1), 45)`, \[10, 1, 45\]))

- md:is(55, md:native(`add(mul(10, 1), 45)`, \[10, 1, 45\]))

### md:eval(md:native(`add(mul(10, 1), 45)`, \[10, 1, 45\]), ?A20)

- md:eval(md:native(`add(mul(10, 1), 45)`, \[10, 1, 45\]), 55)

### md:all\_native(\[10, 1, 45\])

Yes.

### md:all\_native(\[45\])

Yes.

### md:is(?L6, md:native(`add(mul(11, 0), 1)`, \[11, 0, 1\]))

- md:is(1, md:native(`add(mul(11, 0), 1)`, \[11, 0, 1\]))

### md:eval(md:native(`add(mul(11, 0), 1)`, \[11, 0, 1\]), ?B20)

- md:eval(md:native(`add(mul(11, 0), 1)`, \[11, 0, 1\]), 1)

### md:all\_native(\[11, 0, 1\])

Yes.

### ways(11, ?J5, ?K5)

- ways(11, 0, 0)
- ways(11, 1, 1)
- ways(11, 2, 1023)
- ways(11, 3, 28501)
- ways(11, 4, 145750)
- ways(11, 5, 246730)
- ways(11, 6, 179487)
- ways(11, 7, 63987)
- ways(11, 8, 11880)
- ways(11, 9, 1155)
- ways(11, 10, 55)
- ways(11, 11, 1)
- ways(11, 12, 0)

### md:number(1023)

Yes.

### md:is(?L6, md:native(`add(mul(2, 1023), 1)`, \[2, 1023, 1\]))

- md:is(2047, md:native(`add(mul(2, 1023), 1)`, \[2, 1023, 1\]))

### md:eval(md:native(`add(mul(2, 1023), 1)`, \[2, 1023, 1\]), ?C20)

- md:eval(md:native(`add(mul(2, 1023), 1)`, \[2, 1023, 1\]), 2047)

### md:all\_native(\[2, 1023, 1\])

Yes.

### md:number(28501)

Yes.

### md:is(?L6, md:native(`add(mul(3, 28501), 1023)`, \[3, 28501, 1023\]))

- md:is(86526, md:native(`add(mul(3, 28501), 1023)`, \[3, 28501, 1023\]))

### md:eval(md:native(`add(mul(3, 28501), 1023)`, \[3, 28501, 1023\]), ?D20)

- md:eval(md:native(`add(mul(3, 28501), 1023)`, \[3, 28501, 1023\]), 86526)

### md:all\_native(\[3, 28501, 1023\])

Yes.

### md:all\_native(\[1023\])

Yes.

### md:number(145750)

Yes.

### md:is(?L6, md:native(`add(mul(4, 145750), 28501)`, \[4, 145750, 28501\]))

- md:is(611501, md:native(`add(mul(4, 145750), 28501)`, \[4, 145750, 28501\]))

### md:eval(md:native(`add(mul(4, 145750), 28501)`, \[4, 145750, 28501\]), ?E20)

- md:eval(md:native(`add(mul(4, 145750), 28501)`, \[4, 145750, 28501\]), 611501)

### md:all\_native(\[4, 145750, 28501\])

Yes.

### md:all\_native(\[28501\])

Yes.

### md:number(246730)

Yes.

### md:is(?L6, md:native(`add(mul(5, 246730), 145750)`, \[5, 246730, 145750\]))

- md:is(1379400, md:native(`add(mul(5, 246730), 145750)`, \[5, 246730, 145750\]))

### md:eval(md:native(`add(mul(5, 246730), 145750)`, \[5, 246730, 145750\]), ?F20)

- md:eval(md:native(`add(mul(5, 246730), 145750)`, \[5, 246730, 145750\]), 1379400)

### md:all\_native(\[5, 246730, 145750\])

Yes.

### md:all\_native(\[145750\])

Yes.

### md:number(179487)

Yes.

### md:is(?L6, md:native(`add(mul(6, 179487), 246730)`, \[6, 179487, 246730\]))

- md:is(1323652, md:native(`add(mul(6, 179487), 246730)`, \[6, 179487, 246730\]))

### md:eval(md:native(`add(mul(6, 179487), 246730)`, \[6, 179487, 246730\]), ?G20)

- md:eval(md:native(`add(mul(6, 179487), 246730)`, \[6, 179487, 246730\]), 1323652)

### md:all\_native(\[6, 179487, 246730\])

Yes.

### md:all\_native(\[246730\])

Yes.

### md:number(63987)

Yes.

### md:is(?L6, md:native(`add(mul(7, 63987), 179487)`, \[7, 63987, 179487\]))

- md:is(627396, md:native(`add(mul(7, 63987), 179487)`, \[7, 63987, 179487\]))

### md:eval(md:native(`add(mul(7, 63987), 179487)`, \[7, 63987, 179487\]), ?H20)

- md:eval(md:native(`add(mul(7, 63987), 179487)`, \[7, 63987, 179487\]), 627396)

### md:all\_native(\[7, 63987, 179487\])

Yes.

### md:all\_native(\[179487\])

Yes.

### md:number(11880)

Yes.

### md:is(?L6, md:native(`add(mul(8, 11880), 63987)`, \[8, 11880, 63987\]))

- md:is(159027, md:native(`add(mul(8, 11880), 63987)`, \[8, 11880, 63987\]))

### md:eval(md:native(`add(mul(8, 11880), 63987)`, \[8, 11880, 63987\]), ?I20)

- md:eval(md:native(`add(mul(8, 11880), 63987)`, \[8, 11880, 63987\]), 159027)

### md:all\_native(\[8, 11880, 63987\])

Yes.

### md:all\_native(\[63987\])

Yes.

### md:number(1155)

Yes.

### md:is(?L6, md:native(`add(mul(9, 1155), 11880)`, \[9, 1155, 11880\]))

- md:is(22275, md:native(`add(mul(9, 1155), 11880)`, \[9, 1155, 11880\]))

### md:eval(md:native(`add(mul(9, 1155), 11880)`, \[9, 1155, 11880\]), ?J20)

- md:eval(md:native(`add(mul(9, 1155), 11880)`, \[9, 1155, 11880\]), 22275)

### md:all\_native(\[9, 1155, 11880\])

Yes.

### md:all\_native(\[11880\])

Yes.

### md:number(55)

Yes.

### md:is(?L6, md:native(`add(mul(10, 55), 1155)`, \[10, 55, 1155\]))

- md:is(1705, md:native(`add(mul(10, 55), 1155)`, \[10, 55, 1155\]))

### md:eval(md:native(`add(mul(10, 55), 1155)`, \[10, 55, 1155\]), ?K20)

- md:eval(md:native(`add(mul(10, 55), 1155)`, \[10, 55, 1155\]), 1705)

### md:all\_native(\[10, 55, 1155\])

Yes.

### md:all\_native(\[1155\])

Yes.

### md:is(?L6, md:native(`add(mul(11, 1), 55)`, \[11, 1, 55\]))

- md:is(66, md:native(`add(mul(11, 1), 55)`, \[11, 1, 55\]))

### md:eval(md:native(`add(mul(11, 1), 55)`, \[11, 1, 55\]), ?L20)

- md:eval(md:native(`add(mul(11, 1), 55)`, \[11, 1, 55\]), 66)

### md:all\_native(\[11, 1, 55\])

Yes.

### md:all\_native(\[55\])

Yes.

### md:is(?L6, md:native(`add(mul(12, 0), 1)`, \[12, 0, 1\]))

- md:is(1, md:native(`add(mul(12, 0), 1)`, \[12, 0, 1\]))

### md:eval(md:native(`add(mul(12, 0), 1)`, \[12, 0, 1\]), ?M20)

- md:eval(md:native(`add(mul(12, 0), 1)`, \[12, 0, 1\]), 1)

### md:all\_native(\[12, 0, 1\])

Yes.

### ways(12, ?J5, ?K5)

- ways(12, 0, 0)
- ways(12, 1, 1)
- ways(12, 2, 2047)
- ways(12, 3, 86526)
- ways(12, 4, 611501)
- ways(12, 5, 1379400)
- ways(12, 6, 1323652)
- ways(12, 7, 627396)
- ways(12, 8, 159027)
- ways(12, 9, 22275)
- ways(12, 10, 1705)
- ways(12, 11, 66)
- ways(12, 12, 1)

### question 2(?N20)

- question 2(1379400)

### ways(12, 5, ?O20)

- ways(12, 5, 1379400)

### question 3(?P20)

- question 3(115975)

### bell(10, ?Q20)

- bell(10, 115975)

### md:sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], ?R20)

- md:sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 1)

### md:sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], ?R20)

- md:sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 2)

### md:sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], ?R20)

- md:sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 5)

### md:sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], ?R20)

- md:sum(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 15)

### md:sum(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], ?R20)

- md:sum(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 52)

### md:sum(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], ?R20)

- md:sum(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 203)

### md:sum(\[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], ?R20)

- md:sum(\[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 877)

### md:sum(\[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], ?R20)

- md:sum(\[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 4140)

### md:sum(\[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], ?R20)

- md:sum(\[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 21147)

### md:sum(\[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], ?R20)

- md:sum(\[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 115975)

### md:sum(\[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], ?R20)

- md:sum(\[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 678570)

### md:number(2047)

Yes.

### md:number(86526)

Yes.

### md:number(611501)

Yes.

### md:number(1379400)

Yes.

### md:number(1323652)

Yes.

### md:number(627396)

Yes.

### md:number(159027)

Yes.

### md:number(22275)

Yes.

### md:number(1705)

Yes.

### md:number(66)

Yes.

### md:sum(\[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], ?R20)

- md:sum(\[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 4213597)

### md:added(\[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 0, none, ?S20)

- md:added(\[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 0, none, 4213597)

### md:run(sum, \[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], ?T20, ?U20)

No answers.

### md:exactly(0, 0, ?V20)

- md:exactly(0, 0, 0)

### md:added(\[1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 0, none, ?W20)

- md:added(\[1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 0, none, 4213597)

### md:run(sum, \[1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], ?X20, ?Y20)

No answers.

### md:exactly(0, 1, ?Z20)

- md:exactly(0, 1, 1)

### md:added(\[1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 1, none, ?A21)

- md:added(\[1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 1, none, 4213597)

### md:run(sum, \[1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], ?B21, ?C21)

No answers.

### md:exactly(1, 1, ?D21)

- md:exactly(1, 1, 2)

### md:added(\[66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 2, none, ?E21)

- md:added(\[66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 2, none, 4213597)

### md:run(sum, \[66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], ?F21, ?G21)

No answers.

### md:exactly(2, 66, ?H21)

- md:exactly(2, 66, 68)

### md:added(\[1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 68, none, ?I21)

- md:added(\[1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 68, none, 4213597)

### md:run(sum, \[1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], ?J21, ?K21)

No answers.

### md:exactly(68, 1705, ?L21)

- md:exactly(68, 1705, 1773)

### md:added(\[2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 1773, none, ?M21)

- md:added(\[2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 1773, none, 4213597)

### md:run(sum, \[2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], ?N21, ?O21)

No answers.

### md:exactly(1773, 2047, ?P21)

- md:exactly(1773, 2047, 3820)

### md:added(\[22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 3820, none, ?Q21)

- md:added(\[22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 3820, none, 4213597)

### md:run(sum, \[22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], ?R21, ?S21)

No answers.

### md:exactly(3820, 22275, ?T21)

- md:exactly(3820, 22275, 26095)

### md:added(\[86526, 159027, 611501, 627396, 1323652, 1379400\], 26095, none, ?U21)

- md:added(\[86526, 159027, 611501, 627396, 1323652, 1379400\], 26095, none, 4213597)

### md:run(sum, \[86526, 159027, 611501, 627396, 1323652, 1379400\], ?V21, ?W21)

No answers.

### md:exactly(26095, 86526, ?X21)

- md:exactly(26095, 86526, 112621)

### md:added(\[159027, 611501, 627396, 1323652, 1379400\], 112621, none, ?Y21)

- md:added(\[159027, 611501, 627396, 1323652, 1379400\], 112621, none, 4213597)

### md:run(sum, \[159027, 611501, 627396, 1323652, 1379400\], ?Z21, ?A22)

No answers.

### md:exactly(112621, 159027, ?B22)

- md:exactly(112621, 159027, 271648)

### md:added(\[611501, 627396, 1323652, 1379400\], 271648, none, ?C22)

- md:added(\[611501, 627396, 1323652, 1379400\], 271648, none, 4213597)

### md:run(sum, \[611501, 627396, 1323652, 1379400\], ?D22, ?E22)

No answers.

### md:exactly(271648, 611501, ?F22)

- md:exactly(271648, 611501, 883149)

### md:added(\[627396, 1323652, 1379400\], 883149, none, ?G22)

- md:added(\[627396, 1323652, 1379400\], 883149, none, 4213597)

### md:run(sum, \[627396, 1323652, 1379400\], ?H22, ?I22)

No answers.

### md:exactly(883149, 627396, ?J22)

- md:exactly(883149, 627396, 1510545)

### md:added(\[1323652, 1379400\], 1510545, none, ?K22)

- md:added(\[1323652, 1379400\], 1510545, none, 4213597)

### md:run(sum, \[1323652, 1379400\], ?L22, ?M22)

No answers.

### md:exactly(1510545, 1323652, ?N22)

- md:exactly(1510545, 1323652, 2834197)

### md:added(\[1379400\], 2834197, none, ?O22)

- md:added(\[1379400\], 2834197, none, 4213597)

### md:run(sum, \[1379400\], ?P22, ?Q22)

No answers.

### md:exactly(2834197, 1379400, ?R22)

- md:exactly(2834197, 1379400, 4213597)

### md:added("\[\]", 4213597, none, ?S22)

- md:added("\[\]", 4213597, none, 4213597)

### md:added(\[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 0, none, ?T22)

- md:added(\[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 0, none, 678570)

### md:run(sum, \[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], ?U22, ?V22)

No answers.

### md:added(\[0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 0, none, ?W22)

- md:added(\[0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 0, none, 678570)

### md:run(sum, \[0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], ?X22, ?Y22)

No answers.

### md:added(\[1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 0, none, ?Z22)

- md:added(\[1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 0, none, 678570)

### md:run(sum, \[1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], ?A23, ?B23)

No answers.

### md:added(\[1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 1, none, ?C23)

- md:added(\[1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 1, none, 678570)

### md:run(sum, \[1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], ?D23, ?E23)

No answers.

### md:added(\[55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 2, none, ?F23)

- md:added(\[55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 2, none, 678570)

### md:run(sum, \[55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], ?G23, ?H23)

No answers.

### md:exactly(2, 55, ?I23)

- md:exactly(2, 55, 57)

### md:added(\[1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 57, none, ?J23)

- md:added(\[1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 57, none, 678570)

### md:run(sum, \[1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], ?K23, ?L23)

No answers.

### md:exactly(57, 1023, ?M23)

- md:exactly(57, 1023, 1080)

### md:added(\[1155, 11880, 28501, 63987, 145750, 179487, 246730\], 1080, none, ?N23)

- md:added(\[1155, 11880, 28501, 63987, 145750, 179487, 246730\], 1080, none, 678570)

### md:run(sum, \[1155, 11880, 28501, 63987, 145750, 179487, 246730\], ?O23, ?P23)

No answers.

### md:exactly(1080, 1155, ?Q23)

- md:exactly(1080, 1155, 2235)

### md:added(\[11880, 28501, 63987, 145750, 179487, 246730\], 2235, none, ?R23)

- md:added(\[11880, 28501, 63987, 145750, 179487, 246730\], 2235, none, 678570)

### md:run(sum, \[11880, 28501, 63987, 145750, 179487, 246730\], ?S23, ?T23)

No answers.

### md:exactly(2235, 11880, ?U23)

- md:exactly(2235, 11880, 14115)

### md:added(\[28501, 63987, 145750, 179487, 246730\], 14115, none, ?V23)

- md:added(\[28501, 63987, 145750, 179487, 246730\], 14115, none, 678570)

### md:run(sum, \[28501, 63987, 145750, 179487, 246730\], ?W23, ?X23)

No answers.

### md:exactly(14115, 28501, ?Y23)

- md:exactly(14115, 28501, 42616)

### md:added(\[63987, 145750, 179487, 246730\], 42616, none, ?Z23)

- md:added(\[63987, 145750, 179487, 246730\], 42616, none, 678570)

### md:run(sum, \[63987, 145750, 179487, 246730\], ?A24, ?B24)

No answers.

### md:exactly(42616, 63987, ?C24)

- md:exactly(42616, 63987, 106603)

### md:added(\[145750, 179487, 246730\], 106603, none, ?D24)

- md:added(\[145750, 179487, 246730\], 106603, none, 678570)

### md:run(sum, \[145750, 179487, 246730\], ?E24, ?F24)

No answers.

### md:exactly(106603, 145750, ?G24)

- md:exactly(106603, 145750, 252353)

### md:added(\[179487, 246730\], 252353, none, ?H24)

- md:added(\[179487, 246730\], 252353, none, 678570)

### md:run(sum, \[179487, 246730\], ?I24, ?J24)

No answers.

### md:exactly(252353, 179487, ?K24)

- md:exactly(252353, 179487, 431840)

### md:added(\[246730\], 431840, none, ?L24)

- md:added(\[246730\], 431840, none, 678570)

### md:run(sum, \[246730\], ?M24, ?N24)

No answers.

### md:exactly(431840, 246730, ?O24)

- md:exactly(431840, 246730, 678570)

### md:added("\[\]", 678570, none, ?P24)

- md:added("\[\]", 678570, none, 678570)

### md:added(\[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, ?Q24)

- md:added(\[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, 115975)

### md:run(sum, \[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], ?R24, ?S24)

No answers.

### md:added(\[0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, ?T24)

- md:added(\[0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, 115975)

### md:run(sum, \[0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], ?U24, ?V24)

No answers.

### md:added(\[0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, ?W24)

- md:added(\[0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, 115975)

### md:run(sum, \[0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], ?X24, ?Y24)

No answers.

### md:added(\[1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, ?Z24)

- md:added(\[1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, 115975)

### md:run(sum, \[1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], ?A25, ?B25)

No answers.

### md:added(\[1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 1, none, ?C25)

- md:added(\[1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 1, none, 115975)

### md:run(sum, \[1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], ?D25, ?E25)

No answers.

### md:added(\[45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 2, none, ?F25)

- md:added(\[45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 2, none, 115975)

### md:run(sum, \[45, 511, 750, 5880, 9330, 22827, 34105, 42525\], ?G25, ?H25)

No answers.

### md:exactly(2, 45, ?I25)

- md:exactly(2, 45, 47)

### md:added(\[511, 750, 5880, 9330, 22827, 34105, 42525\], 47, none, ?J25)

- md:added(\[511, 750, 5880, 9330, 22827, 34105, 42525\], 47, none, 115975)

### md:run(sum, \[511, 750, 5880, 9330, 22827, 34105, 42525\], ?K25, ?L25)

No answers.

### md:exactly(47, 511, ?M25)

- md:exactly(47, 511, 558)

### md:added(\[750, 5880, 9330, 22827, 34105, 42525\], 558, none, ?N25)

- md:added(\[750, 5880, 9330, 22827, 34105, 42525\], 558, none, 115975)

### md:run(sum, \[750, 5880, 9330, 22827, 34105, 42525\], ?O25, ?P25)

No answers.

### md:exactly(558, 750, ?Q25)

- md:exactly(558, 750, 1308)

### md:added(\[5880, 9330, 22827, 34105, 42525\], 1308, none, ?R25)

- md:added(\[5880, 9330, 22827, 34105, 42525\], 1308, none, 115975)

### md:run(sum, \[5880, 9330, 22827, 34105, 42525\], ?S25, ?T25)

No answers.

### md:exactly(1308, 5880, ?U25)

- md:exactly(1308, 5880, 7188)

### md:added(\[9330, 22827, 34105, 42525\], 7188, none, ?V25)

- md:added(\[9330, 22827, 34105, 42525\], 7188, none, 115975)

### md:run(sum, \[9330, 22827, 34105, 42525\], ?W25, ?X25)

No answers.

### md:exactly(7188, 9330, ?Y25)

- md:exactly(7188, 9330, 16518)

### md:added(\[22827, 34105, 42525\], 16518, none, ?Z25)

- md:added(\[22827, 34105, 42525\], 16518, none, 115975)

### md:run(sum, \[22827, 34105, 42525\], ?A26, ?B26)

No answers.

### md:exactly(16518, 22827, ?C26)

- md:exactly(16518, 22827, 39345)

### md:added(\[34105, 42525\], 39345, none, ?D26)

- md:added(\[34105, 42525\], 39345, none, 115975)

### md:run(sum, \[34105, 42525\], ?E26, ?F26)

No answers.

### md:exactly(39345, 34105, ?G26)

- md:exactly(39345, 34105, 73450)

### md:added(\[42525\], 73450, none, ?H26)

- md:added(\[42525\], 73450, none, 115975)

### md:run(sum, \[42525\], ?I26, ?J26)

No answers.

### md:exactly(73450, 42525, ?K26)

- md:exactly(73450, 42525, 115975)

### md:added("\[\]", 115975, none, ?L26)

- md:added("\[\]", 115975, none, 115975)

### md:added(\[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, ?M26)

- md:added(\[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, 21147)

### md:run(sum, \[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], ?N26, ?O26)

No answers.

### md:added(\[0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, ?P26)

- md:added(\[0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, 21147)

### md:run(sum, \[0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], ?Q26, ?R26)

No answers.

### md:added(\[0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, ?S26)

- md:added(\[0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, 21147)

### md:run(sum, \[0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], ?T26, ?U26)

No answers.

### md:added(\[0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, ?V26)

- md:added(\[0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, 21147)

### md:run(sum, \[0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], ?W26, ?X26)

No answers.

### md:added(\[1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, ?Y26)

- md:added(\[1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, 21147)

### md:run(sum, \[1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], ?Z26, ?A27)

No answers.

### md:added(\[1, 36, 255, 462, 2646, 3025, 6951, 7770\], 1, none, ?B27)

- md:added(\[1, 36, 255, 462, 2646, 3025, 6951, 7770\], 1, none, 21147)

### md:run(sum, \[1, 36, 255, 462, 2646, 3025, 6951, 7770\], ?C27, ?D27)

No answers.

### md:added(\[36, 255, 462, 2646, 3025, 6951, 7770\], 2, none, ?E27)

- md:added(\[36, 255, 462, 2646, 3025, 6951, 7770\], 2, none, 21147)

### md:run(sum, \[36, 255, 462, 2646, 3025, 6951, 7770\], ?F27, ?G27)

No answers.

### md:exactly(2, 36, ?H27)

- md:exactly(2, 36, 38)

### md:added(\[255, 462, 2646, 3025, 6951, 7770\], 38, none, ?I27)

- md:added(\[255, 462, 2646, 3025, 6951, 7770\], 38, none, 21147)

### md:run(sum, \[255, 462, 2646, 3025, 6951, 7770\], ?J27, ?K27)

No answers.

### md:exactly(38, 255, ?L27)

- md:exactly(38, 255, 293)

### md:added(\[462, 2646, 3025, 6951, 7770\], 293, none, ?M27)

- md:added(\[462, 2646, 3025, 6951, 7770\], 293, none, 21147)

### md:run(sum, \[462, 2646, 3025, 6951, 7770\], ?N27, ?O27)

No answers.

### md:exactly(293, 462, ?P27)

- md:exactly(293, 462, 755)

### md:added(\[2646, 3025, 6951, 7770\], 755, none, ?Q27)

- md:added(\[2646, 3025, 6951, 7770\], 755, none, 21147)

### md:run(sum, \[2646, 3025, 6951, 7770\], ?R27, ?S27)

No answers.

### md:exactly(755, 2646, ?T27)

- md:exactly(755, 2646, 3401)

### md:added(\[3025, 6951, 7770\], 3401, none, ?U27)

- md:added(\[3025, 6951, 7770\], 3401, none, 21147)

### md:run(sum, \[3025, 6951, 7770\], ?V27, ?W27)

No answers.

### md:exactly(3401, 3025, ?X27)

- md:exactly(3401, 3025, 6426)

### md:added(\[6951, 7770\], 6426, none, ?Y27)

- md:added(\[6951, 7770\], 6426, none, 21147)

### md:run(sum, \[6951, 7770\], ?Z27, ?A28)

No answers.

### md:exactly(6426, 6951, ?B28)

- md:exactly(6426, 6951, 13377)

### md:added(\[7770\], 13377, none, ?C28)

- md:added(\[7770\], 13377, none, 21147)

### md:run(sum, \[7770\], ?D28, ?E28)

No answers.

### md:exactly(13377, 7770, ?F28)

- md:exactly(13377, 7770, 21147)

### md:added("\[\]", 21147, none, ?G28)

- md:added("\[\]", 21147, none, 21147)

### md:added(\[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, ?H28)

- md:added(\[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

### md:run(sum, \[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], ?I28, ?J28)

No answers.

### md:added(\[0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, ?K28)

- md:added(\[0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

### md:run(sum, \[0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], ?L28, ?M28)

No answers.

### md:added(\[0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, ?N28)

- md:added(\[0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

### md:run(sum, \[0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], ?O28, ?P28)

No answers.

### md:added(\[0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, ?Q28)

- md:added(\[0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

### md:run(sum, \[0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], ?R28, ?S28)

No answers.

### md:added(\[0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, ?T28)

- md:added(\[0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

### md:run(sum, \[0, 1, 1, 28, 127, 266, 966, 1050, 1701\], ?U28, ?V28)

No answers.

### md:added(\[1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, ?W28)

- md:added(\[1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

### md:run(sum, \[1, 1, 28, 127, 266, 966, 1050, 1701\], ?X28, ?Y28)

No answers.

### md:added(\[1, 28, 127, 266, 966, 1050, 1701\], 1, none, ?Z28)

- md:added(\[1, 28, 127, 266, 966, 1050, 1701\], 1, none, 4140)

### md:run(sum, \[1, 28, 127, 266, 966, 1050, 1701\], ?A29, ?B29)

No answers.

### md:added(\[28, 127, 266, 966, 1050, 1701\], 2, none, ?C29)

- md:added(\[28, 127, 266, 966, 1050, 1701\], 2, none, 4140)

### md:run(sum, \[28, 127, 266, 966, 1050, 1701\], ?D29, ?E29)

No answers.

### md:exactly(2, 28, ?F29)

- md:exactly(2, 28, 30)

### md:added(\[127, 266, 966, 1050, 1701\], 30, none, ?G29)

- md:added(\[127, 266, 966, 1050, 1701\], 30, none, 4140)

### md:run(sum, \[127, 266, 966, 1050, 1701\], ?H29, ?I29)

No answers.

### md:exactly(30, 127, ?J29)

- md:exactly(30, 127, 157)

### md:added(\[266, 966, 1050, 1701\], 157, none, ?K29)

- md:added(\[266, 966, 1050, 1701\], 157, none, 4140)

### md:run(sum, \[266, 966, 1050, 1701\], ?L29, ?M29)

No answers.

### md:exactly(157, 266, ?N29)

- md:exactly(157, 266, 423)

### md:added(\[966, 1050, 1701\], 423, none, ?O29)

- md:added(\[966, 1050, 1701\], 423, none, 4140)

### md:run(sum, \[966, 1050, 1701\], ?P29, ?Q29)

No answers.

### md:exactly(423, 966, ?R29)

- md:exactly(423, 966, 1389)

### md:added(\[1050, 1701\], 1389, none, ?S29)

- md:added(\[1050, 1701\], 1389, none, 4140)

### md:run(sum, \[1050, 1701\], ?T29, ?U29)

No answers.

### md:exactly(1389, 1050, ?V29)

- md:exactly(1389, 1050, 2439)

### md:added(\[1701\], 2439, none, ?W29)

- md:added(\[1701\], 2439, none, 4140)

### md:run(sum, \[1701\], ?X29, ?Y29)

No answers.

### md:exactly(2439, 1701, ?Z29)

- md:exactly(2439, 1701, 4140)

### md:added("\[\]", 4140, none, ?A30)

- md:added("\[\]", 4140, none, 4140)

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, ?B30)

- md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], ?C30, ?D30)

No answers.

### md:added(\[0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, ?E30)

- md:added(\[0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

### md:run(sum, \[0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], ?F30, ?G30)

No answers.

### md:added(\[0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, ?H30)

- md:added(\[0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

### md:run(sum, \[0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], ?I30, ?J30)

No answers.

### md:added(\[0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, ?K30)

- md:added(\[0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

### md:run(sum, \[0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], ?L30, ?M30)

No answers.

### md:added(\[0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, ?N30)

- md:added(\[0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

### md:run(sum, \[0, 0, 1, 1, 21, 63, 140, 301, 350\], ?O30, ?P30)

No answers.

### md:added(\[0, 1, 1, 21, 63, 140, 301, 350\], 0, none, ?Q30)

- md:added(\[0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

### md:run(sum, \[0, 1, 1, 21, 63, 140, 301, 350\], ?R30, ?S30)

No answers.

### md:added(\[1, 1, 21, 63, 140, 301, 350\], 0, none, ?T30)

- md:added(\[1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

### md:run(sum, \[1, 1, 21, 63, 140, 301, 350\], ?U30, ?V30)

No answers.

### md:added(\[1, 21, 63, 140, 301, 350\], 1, none, ?W30)

- md:added(\[1, 21, 63, 140, 301, 350\], 1, none, 877)

### md:run(sum, \[1, 21, 63, 140, 301, 350\], ?X30, ?Y30)

No answers.

### md:added(\[21, 63, 140, 301, 350\], 2, none, ?Z30)

- md:added(\[21, 63, 140, 301, 350\], 2, none, 877)

### md:run(sum, \[21, 63, 140, 301, 350\], ?A31, ?B31)

No answers.

### md:exactly(2, 21, ?C31)

- md:exactly(2, 21, 23)

### md:added(\[63, 140, 301, 350\], 23, none, ?D31)

- md:added(\[63, 140, 301, 350\], 23, none, 877)

### md:run(sum, \[63, 140, 301, 350\], ?E31, ?F31)

No answers.

### md:exactly(23, 63, ?G31)

- md:exactly(23, 63, 86)

### md:added(\[140, 301, 350\], 86, none, ?H31)

- md:added(\[140, 301, 350\], 86, none, 877)

### md:run(sum, \[140, 301, 350\], ?I31, ?J31)

No answers.

### md:exactly(86, 140, ?K31)

- md:exactly(86, 140, 226)

### md:added(\[301, 350\], 226, none, ?L31)

- md:added(\[301, 350\], 226, none, 877)

### md:run(sum, \[301, 350\], ?M31, ?N31)

No answers.

### md:exactly(226, 301, ?O31)

- md:exactly(226, 301, 527)

### md:added(\[350\], 527, none, ?P31)

- md:added(\[350\], 527, none, 877)

### md:run(sum, \[350\], ?Q31, ?R31)

No answers.

### md:exactly(527, 350, ?S31)

- md:exactly(527, 350, 877)

### md:added("\[\]", 877, none, ?T31)

- md:added("\[\]", 877, none, 877)

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, ?U31)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], ?V31, ?W31)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, ?X31)

- md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], ?Y31, ?Z31)

No answers.

### md:added(\[0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, ?A32)

- md:added(\[0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

### md:run(sum, \[0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], ?B32, ?C32)

No answers.

### md:added(\[0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, ?D32)

- md:added(\[0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

### md:run(sum, \[0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], ?E32, ?F32)

No answers.

### md:added(\[0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, ?G32)

- md:added(\[0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

### md:run(sum, \[0, 0, 0, 1, 1, 15, 31, 65, 90\], ?H32, ?I32)

No answers.

### md:added(\[0, 0, 1, 1, 15, 31, 65, 90\], 0, none, ?J32)

- md:added(\[0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

### md:run(sum, \[0, 0, 1, 1, 15, 31, 65, 90\], ?K32, ?L32)

No answers.

### md:added(\[0, 1, 1, 15, 31, 65, 90\], 0, none, ?M32)

- md:added(\[0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

### md:run(sum, \[0, 1, 1, 15, 31, 65, 90\], ?N32, ?O32)

No answers.

### md:added(\[1, 1, 15, 31, 65, 90\], 0, none, ?P32)

- md:added(\[1, 1, 15, 31, 65, 90\], 0, none, 203)

### md:run(sum, \[1, 1, 15, 31, 65, 90\], ?Q32, ?R32)

No answers.

### md:added(\[1, 15, 31, 65, 90\], 1, none, ?S32)

- md:added(\[1, 15, 31, 65, 90\], 1, none, 203)

### md:run(sum, \[1, 15, 31, 65, 90\], ?T32, ?U32)

No answers.

### md:added(\[15, 31, 65, 90\], 2, none, ?V32)

- md:added(\[15, 31, 65, 90\], 2, none, 203)

### md:run(sum, \[15, 31, 65, 90\], ?W32, ?X32)

No answers.

### md:exactly(2, 15, ?Y32)

- md:exactly(2, 15, 17)

### md:added(\[31, 65, 90\], 17, none, ?Z32)

- md:added(\[31, 65, 90\], 17, none, 203)

### md:run(sum, \[31, 65, 90\], ?A33, ?B33)

No answers.

### md:exactly(17, 31, ?C33)

- md:exactly(17, 31, 48)

### md:added(\[65, 90\], 48, none, ?D33)

- md:added(\[65, 90\], 48, none, 203)

### md:run(sum, \[65, 90\], ?E33, ?F33)

No answers.

### md:exactly(48, 65, ?G33)

- md:exactly(48, 65, 113)

### md:added(\[90\], 113, none, ?H33)

- md:added(\[90\], 113, none, 203)

### md:run(sum, \[90\], ?I33, ?J33)

No answers.

### md:exactly(113, 90, ?K33)

- md:exactly(113, 90, 203)

### md:added("\[\]", 203, none, ?L33)

- md:added("\[\]", 203, none, 203)

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, ?M33)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], ?N33, ?O33)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, ?P33)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], ?Q33, ?R33)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, ?S33)

- md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], ?T33, ?U33)

No answers.

### md:added(\[0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, ?V33)

- md:added(\[0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

### md:run(sum, \[0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], ?W33, ?X33)

No answers.

### md:added(\[0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, ?Y33)

- md:added(\[0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

### md:run(sum, \[0, 0, 0, 0, 1, 1, 10, 15, 25\], ?Z33, ?A34)

No answers.

### md:added(\[0, 0, 0, 1, 1, 10, 15, 25\], 0, none, ?B34)

- md:added(\[0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

### md:run(sum, \[0, 0, 0, 1, 1, 10, 15, 25\], ?C34, ?D34)

No answers.

### md:added(\[0, 0, 1, 1, 10, 15, 25\], 0, none, ?E34)

- md:added(\[0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

### md:run(sum, \[0, 0, 1, 1, 10, 15, 25\], ?F34, ?G34)

No answers.

### md:added(\[0, 1, 1, 10, 15, 25\], 0, none, ?H34)

- md:added(\[0, 1, 1, 10, 15, 25\], 0, none, 52)

### md:run(sum, \[0, 1, 1, 10, 15, 25\], ?I34, ?J34)

No answers.

### md:added(\[1, 1, 10, 15, 25\], 0, none, ?K34)

- md:added(\[1, 1, 10, 15, 25\], 0, none, 52)

### md:run(sum, \[1, 1, 10, 15, 25\], ?L34, ?M34)

No answers.

### md:added(\[1, 10, 15, 25\], 1, none, ?N34)

- md:added(\[1, 10, 15, 25\], 1, none, 52)

### md:run(sum, \[1, 10, 15, 25\], ?O34, ?P34)

No answers.

### md:added(\[10, 15, 25\], 2, none, ?Q34)

- md:added(\[10, 15, 25\], 2, none, 52)

### md:run(sum, \[10, 15, 25\], ?R34, ?S34)

No answers.

### md:exactly(2, 10, ?T34)

- md:exactly(2, 10, 12)

### md:added(\[15, 25\], 12, none, ?U34)

- md:added(\[15, 25\], 12, none, 52)

### md:run(sum, \[15, 25\], ?V34, ?W34)

No answers.

### md:exactly(12, 15, ?X34)

- md:exactly(12, 15, 27)

### md:added(\[25\], 27, none, ?Y34)

- md:added(\[25\], 27, none, 52)

### md:run(sum, \[25\], ?Z34, ?A35)

No answers.

### md:exactly(27, 25, ?B35)

- md:exactly(27, 25, 52)

### md:added("\[\]", 52, none, ?C35)

- md:added("\[\]", 52, none, 52)

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, ?D35)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], ?E35, ?F35)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, ?G35)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], ?H35, ?I35)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, ?J35)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], ?K35, ?L35)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, ?M35)

- md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], ?N35, ?O35)

No answers.

### md:added(\[0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, ?P35)

- md:added(\[0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

### md:run(sum, \[0, 0, 0, 0, 0, 1, 1, 6, 7\], ?Q35, ?R35)

No answers.

### md:added(\[0, 0, 0, 0, 1, 1, 6, 7\], 0, none, ?S35)

- md:added(\[0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

### md:run(sum, \[0, 0, 0, 0, 1, 1, 6, 7\], ?T35, ?U35)

No answers.

### md:added(\[0, 0, 0, 1, 1, 6, 7\], 0, none, ?V35)

- md:added(\[0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

### md:run(sum, \[0, 0, 0, 1, 1, 6, 7\], ?W35, ?X35)

No answers.

### md:added(\[0, 0, 1, 1, 6, 7\], 0, none, ?Y35)

- md:added(\[0, 0, 1, 1, 6, 7\], 0, none, 15)

### md:run(sum, \[0, 0, 1, 1, 6, 7\], ?Z35, ?A36)

No answers.

### md:added(\[0, 1, 1, 6, 7\], 0, none, ?B36)

- md:added(\[0, 1, 1, 6, 7\], 0, none, 15)

### md:run(sum, \[0, 1, 1, 6, 7\], ?C36, ?D36)

No answers.

### md:added(\[1, 1, 6, 7\], 0, none, ?E36)

- md:added(\[1, 1, 6, 7\], 0, none, 15)

### md:run(sum, \[1, 1, 6, 7\], ?F36, ?G36)

No answers.

### md:added(\[1, 6, 7\], 1, none, ?H36)

- md:added(\[1, 6, 7\], 1, none, 15)

### md:run(sum, \[1, 6, 7\], ?I36, ?J36)

No answers.

### md:added(\[6, 7\], 2, none, ?K36)

- md:added(\[6, 7\], 2, none, 15)

### md:run(sum, \[6, 7\], ?L36, ?M36)

No answers.

### md:exactly(2, 6, ?N36)

- md:exactly(2, 6, 8)

### md:added(\[7\], 8, none, ?O36)

- md:added(\[7\], 8, none, 15)

### md:run(sum, \[7\], ?P36, ?Q36)

No answers.

### md:exactly(8, 7, ?R36)

- md:exactly(8, 7, 15)

### md:added("\[\]", 15, none, ?S36)

- md:added("\[\]", 15, none, 15)

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, ?T36)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], ?U36, ?V36)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, ?W36)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], ?X36, ?Y36)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, ?Z36)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], ?A37, ?B37)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, ?C37)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], ?D37, ?E37)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, ?F37)

- md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 1, 1, 3\], ?G37, ?H37)

No answers.

### md:added(\[0, 0, 0, 0, 0, 1, 1, 3\], 0, none, ?I37)

- md:added(\[0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

### md:run(sum, \[0, 0, 0, 0, 0, 1, 1, 3\], ?J37, ?K37)

No answers.

### md:added(\[0, 0, 0, 0, 1, 1, 3\], 0, none, ?L37)

- md:added(\[0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

### md:run(sum, \[0, 0, 0, 0, 1, 1, 3\], ?M37, ?N37)

No answers.

### md:added(\[0, 0, 0, 1, 1, 3\], 0, none, ?O37)

- md:added(\[0, 0, 0, 1, 1, 3\], 0, none, 5)

### md:run(sum, \[0, 0, 0, 1, 1, 3\], ?P37, ?Q37)

No answers.

### md:added(\[0, 0, 1, 1, 3\], 0, none, ?R37)

- md:added(\[0, 0, 1, 1, 3\], 0, none, 5)

### md:run(sum, \[0, 0, 1, 1, 3\], ?S37, ?T37)

No answers.

### md:added(\[0, 1, 1, 3\], 0, none, ?U37)

- md:added(\[0, 1, 1, 3\], 0, none, 5)

### md:run(sum, \[0, 1, 1, 3\], ?V37, ?W37)

No answers.

### md:added(\[1, 1, 3\], 0, none, ?X37)

- md:added(\[1, 1, 3\], 0, none, 5)

### md:run(sum, \[1, 1, 3\], ?Y37, ?Z37)

No answers.

### md:added(\[1, 3\], 1, none, ?A38)

- md:added(\[1, 3\], 1, none, 5)

### md:run(sum, \[1, 3\], ?B38, ?C38)

No answers.

### md:added(\[3\], 2, none, ?D38)

- md:added(\[3\], 2, none, 5)

### md:run(sum, \[3\], ?E38, ?F38)

No answers.

### md:exactly(2, 3, ?G38)

- md:exactly(2, 3, 5)

### md:added("\[\]", 5, none, ?H38)

- md:added("\[\]", 5, none, 5)

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, ?I38)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], ?J38, ?K38)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, ?L38)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], ?M38, ?N38)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, ?O38)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], ?P38, ?Q38)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, ?R38)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], ?S38, ?T38)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, ?U38)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 1, 1\], ?V38, ?W38)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1\], 0, none, ?X38)

- md:added(\[0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 1, 1\], ?Y38, ?Z38)

No answers.

### md:added(\[0, 0, 0, 0, 0, 1, 1\], 0, none, ?A39)

- md:added(\[0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 0, 0, 0, 0, 1, 1\], ?B39, ?C39)

No answers.

### md:added(\[0, 0, 0, 0, 1, 1\], 0, none, ?D39)

- md:added(\[0, 0, 0, 0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 0, 0, 0, 1, 1\], ?E39, ?F39)

No answers.

### md:added(\[0, 0, 0, 1, 1\], 0, none, ?G39)

- md:added(\[0, 0, 0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 0, 0, 1, 1\], ?H39, ?I39)

No answers.

### md:added(\[0, 0, 1, 1\], 0, none, ?J39)

- md:added(\[0, 0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 0, 1, 1\], ?K39, ?L39)

No answers.

### md:added(\[0, 1, 1\], 0, none, ?M39)

- md:added(\[0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 1, 1\], ?N39, ?O39)

No answers.

### md:added(\[1, 1\], 0, none, ?P39)

- md:added(\[1, 1\], 0, none, 2)

### md:run(sum, \[1, 1\], ?Q39, ?R39)

No answers.

### md:added(\[1\], 1, none, ?S39)

- md:added(\[1\], 1, none, 2)

### md:run(sum, \[1\], ?T39, ?U39)

No answers.

### md:added("\[\]", 2, none, ?V39)

- md:added("\[\]", 2, none, 2)

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, ?W39)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], ?X39, ?Y39)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, ?Z39)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], ?A40, ?B40)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, ?C40)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], ?D40, ?E40)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, ?F40)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], ?G40, ?H40)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, ?I40)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 0, 1\], ?J40, ?K40)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1\], 0, none, ?L40)

- md:added(\[0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 0, 1\], ?M40, ?N40)

No answers.

### md:added(\[0, 0, 0, 0, 0, 0, 1\], 0, none, ?O40)

- md:added(\[0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

### md:run(sum, \[0, 0, 0, 0, 0, 0, 1\], ?P40, ?Q40)

No answers.

### md:added(\[0, 0, 0, 0, 0, 1\], 0, none, ?R40)

- md:added(\[0, 0, 0, 0, 0, 1\], 0, none, 1)

### md:run(sum, \[0, 0, 0, 0, 0, 1\], ?S40, ?T40)

No answers.

### md:added(\[0, 0, 0, 0, 1\], 0, none, ?U40)

- md:added(\[0, 0, 0, 0, 1\], 0, none, 1)

### md:run(sum, \[0, 0, 0, 0, 1\], ?V40, ?W40)

No answers.

### md:added(\[0, 0, 0, 1\], 0, none, ?X40)

- md:added(\[0, 0, 0, 1\], 0, none, 1)

### md:run(sum, \[0, 0, 0, 1\], ?Y40, ?Z40)

No answers.

### md:added(\[0, 0, 1\], 0, none, ?A41)

- md:added(\[0, 0, 1\], 0, none, 1)

### md:run(sum, \[0, 0, 1\], ?B41, ?C41)

No answers.

### md:added(\[0, 1\], 0, none, ?D41)

- md:added(\[0, 1\], 0, none, 1)

### md:run(sum, \[0, 1\], ?E41, ?F41)

No answers.

### md:added(\[1\], 0, none, ?G41)

- md:added(\[1\], 0, none, 1)

### md:added("\[\]", 1, none, ?H41)

- md:added("\[\]", 1, none, 1)

### question 4(?I41)

- question 4(4213597)

### bell(12, ?J41)

- bell(12, 4213597)

### check 1 holds(?K41, ?L41)

- check 1 holds(0, 0)
- check 1 holds(1, 0)
- check 1 holds(2, 1)
- check 1 holds(3, 3)
- check 1 holds(4, 7)
- check 1 holds(5, 15)
- check 1 holds(6, 31)
- check 1 holds(7, 63)
- check 1 holds(8, 127)
- check 1 holds(9, 255)
- check 1 holds(10, 511)
- check 1 holds(11, 1023)
- check 1 holds(12, 2047)

### ways(?M41, 2, ?N41)

- ways(0, 2, 0)
- ways(1, 2, 0)
- ways(2, 2, 1)
- ways(3, 2, 3)
- ways(4, 2, 7)
- ways(5, 2, 15)
- ways(6, 2, 31)
- ways(7, 2, 63)
- ways(8, 2, 127)
- ways(9, 2, 255)
- ways(10, 2, 511)
- ways(11, 2, 1023)
- ways(12, 2, 2047)

### md:compare(eq, md:native(`mul(2, 0)`, \[0\]), `max(0, sub(pow(2, 0), 2))`)

Yes.

### md:eval(md:native(`mul(2, 0)`, \[0\]), ?O41)

- md:eval(md:native(`mul(2, 0)`, \[0\]), 0)

### md:eval(`max(0, sub(pow(2, 0), 2))`, ?P41)

- md:eval(`max(0, sub(pow(2, 0), 2))`, 0)

### md:eval\_args(\[0, `sub(pow(2, 0), 2)`\], ?Q41)

- md:eval\_args(\[0, `sub(pow(2, 0), 2)`\], \[0, -1\])

### md:eval(`sub(pow(2, 0), 2)`, ?R41)

- md:eval(`sub(pow(2, 0), 2)`, -1)

### md:eval\_args(\[`pow(2, 0)`, 2\], ?S41)

- md:eval\_args(\[`pow(2, 0)`, 2\], \[1, 2\])

### md:eval(`pow(2, 0)`, ?T41)

- md:eval(`pow(2, 0)`, 1)

### md:eval\_args(\[2, 0\], ?U41)

- md:eval\_args(\[2, 0\], \[2, 0\])

### md:apply(pow, \[2, 0\], ?V41)

- md:apply(pow, \[2, 0\], 1)

### md:calculate(pow, \[2, 0\], ?W41)

- md:calculate(pow, \[2, 0\], 1)

### md:shortest(1, 0, ?X41)

- md:shortest(1, 0, 1)

### md:apply(sub, \[1, 2\], ?Y41)

- md:apply(sub, \[1, 2\], -1)

### md:calculate(sub, \[1, 2\], ?Z41)

- md:calculate(sub, \[1, 2\], -1)

### md:shortest(-1, 0, ?A42)

- md:shortest(-1, 0, -1)

### md:compare(eq, md:native(`mul(2, 0)`, \[0\]), `max(0, sub(pow(2, 1), 2))`)

Yes.

### md:eval(`max(0, sub(pow(2, 1), 2))`, ?B42)

- md:eval(`max(0, sub(pow(2, 1), 2))`, 0)

### md:eval\_args(\[0, `sub(pow(2, 1), 2)`\], ?C42)

- md:eval\_args(\[0, `sub(pow(2, 1), 2)`\], \[0, 0\])

### md:eval(`sub(pow(2, 1), 2)`, ?D42)

- md:eval(`sub(pow(2, 1), 2)`, 0)

### md:eval\_args(\[`pow(2, 1)`, 2\], ?E42)

- md:eval\_args(\[`pow(2, 1)`, 2\], \[2, 2\])

### md:eval(`pow(2, 1)`, ?F42)

- md:eval(`pow(2, 1)`, 2)

### md:eval\_args(\[2, 1\], ?G42)

- md:eval\_args(\[2, 1\], \[2, 1\])

### md:apply(pow, \[2, 1\], ?H42)

- md:apply(pow, \[2, 1\], 2)

### md:calculate(pow, \[2, 1\], ?I42)

- md:calculate(pow, \[2, 1\], 2)

### md:shortest(2, 0, ?J42)

- md:shortest(2, 0, 2)

### md:apply(sub, \[2, 2\], ?K42)

- md:apply(sub, \[2, 2\], 0)

### md:calculate(sub, \[2, 2\], ?L42)

- md:calculate(sub, \[2, 2\], 0)

### md:shortest(0, 0, ?M42)

- md:shortest(0, 0, 0)

### md:compare(eq, md:native(`mul(2, 1)`, \[1\]), `max(0, sub(pow(2, 2), 2))`)

Yes.

### md:eval(md:native(`mul(2, 1)`, \[1\]), ?N42)

- md:eval(md:native(`mul(2, 1)`, \[1\]), 2)

### md:eval(`max(0, sub(pow(2, 2), 2))`, ?O42)

- md:eval(`max(0, sub(pow(2, 2), 2))`, 2)

### md:eval\_args(\[0, `sub(pow(2, 2), 2)`\], ?P42)

- md:eval\_args(\[0, `sub(pow(2, 2), 2)`\], \[0, 2\])

### md:eval(`sub(pow(2, 2), 2)`, ?Q42)

- md:eval(`sub(pow(2, 2), 2)`, 2)

### md:eval\_args(\[`pow(2, 2)`, 2\], ?R42)

- md:eval\_args(\[`pow(2, 2)`, 2\], \[4, 2\])

### md:eval(`pow(2, 2)`, ?S42)

- md:eval(`pow(2, 2)`, 4)

### md:eval\_args(\[2, 2\], ?T42)

- md:eval\_args(\[2, 2\], \[2, 2\])

### md:apply(pow, \[2, 2\], ?U42)

- md:apply(pow, \[2, 2\], 4)

### md:calculate(pow, \[2, 2\], ?V42)

- md:calculate(pow, \[2, 2\], 4)

### md:shortest(4, 0, ?W42)

- md:shortest(4, 0, 4)

### md:apply(sub, \[4, 2\], ?X42)

- md:apply(sub, \[4, 2\], 2)

### md:calculate(sub, \[4, 2\], ?Y42)

- md:calculate(sub, \[4, 2\], 2)

### md:apply(max, \[0, 2\], ?Z42)

- md:apply(max, \[0, 2\], 2)

### md:calculate(max, \[0, 2\], ?A43)

- md:calculate(max, \[0, 2\], 2)

### md:compare(eq, md:native(`mul(2, 3)`, \[3\]), `max(0, sub(pow(2, 3), 2))`)

Yes.

### md:eval(md:native(`mul(2, 3)`, \[3\]), ?B43)

- md:eval(md:native(`mul(2, 3)`, \[3\]), 6)

### md:eval(`max(0, sub(pow(2, 3), 2))`, ?C43)

- md:eval(`max(0, sub(pow(2, 3), 2))`, 6)

### md:eval\_args(\[0, `sub(pow(2, 3), 2)`\], ?D43)

- md:eval\_args(\[0, `sub(pow(2, 3), 2)`\], \[0, 6\])

### md:eval(`sub(pow(2, 3), 2)`, ?E43)

- md:eval(`sub(pow(2, 3), 2)`, 6)

### md:eval\_args(\[`pow(2, 3)`, 2\], ?F43)

- md:eval\_args(\[`pow(2, 3)`, 2\], \[8, 2\])

### md:eval(`pow(2, 3)`, ?G43)

- md:eval(`pow(2, 3)`, 8)

### md:eval\_args(\[2, 3\], ?H43)

- md:eval\_args(\[2, 3\], \[2, 3\])

### md:apply(pow, \[2, 3\], ?I43)

- md:apply(pow, \[2, 3\], 8)

### md:calculate(pow, \[2, 3\], ?J43)

- md:calculate(pow, \[2, 3\], 8)

### md:shortest(8, 0, ?K43)

- md:shortest(8, 0, 8)

### md:apply(sub, \[8, 2\], ?L43)

- md:apply(sub, \[8, 2\], 6)

### md:calculate(sub, \[8, 2\], ?M43)

- md:calculate(sub, \[8, 2\], 6)

### md:shortest(6, 0, ?N43)

- md:shortest(6, 0, 6)

### md:apply(max, \[0, 6\], ?O43)

- md:apply(max, \[0, 6\], 6)

### md:calculate(max, \[0, 6\], ?P43)

- md:calculate(max, \[0, 6\], 6)

### md:compare(eq, md:native(`mul(2, 7)`, \[7\]), `max(0, sub(pow(2, 4), 2))`)

Yes.

### md:eval(md:native(`mul(2, 7)`, \[7\]), ?Q43)

- md:eval(md:native(`mul(2, 7)`, \[7\]), 14)

### md:eval(`max(0, sub(pow(2, 4), 2))`, ?R43)

- md:eval(`max(0, sub(pow(2, 4), 2))`, 14)

### md:eval\_args(\[0, `sub(pow(2, 4), 2)`\], ?S43)

- md:eval\_args(\[0, `sub(pow(2, 4), 2)`\], \[0, 14\])

### md:eval(`sub(pow(2, 4), 2)`, ?T43)

- md:eval(`sub(pow(2, 4), 2)`, 14)

### md:eval\_args(\[`pow(2, 4)`, 2\], ?U43)

- md:eval\_args(\[`pow(2, 4)`, 2\], \[16, 2\])

### md:eval(`pow(2, 4)`, ?V43)

- md:eval(`pow(2, 4)`, 16)

### md:eval\_args(\[2, 4\], ?W43)

- md:eval\_args(\[2, 4\], \[2, 4\])

### md:apply(pow, \[2, 4\], ?X43)

- md:apply(pow, \[2, 4\], 16)

### md:calculate(pow, \[2, 4\], ?Y43)

- md:calculate(pow, \[2, 4\], 16)

### md:shortest(16, 0, ?Z43)

- md:shortest(16, 0, 16)

### md:apply(sub, \[16, 2\], ?A44)

- md:apply(sub, \[16, 2\], 14)

### md:calculate(sub, \[16, 2\], ?B44)

- md:calculate(sub, \[16, 2\], 14)

### md:shortest(14, 0, ?C44)

- md:shortest(14, 0, 14)

### md:apply(max, \[0, 14\], ?D44)

- md:apply(max, \[0, 14\], 14)

### md:calculate(max, \[0, 14\], ?E44)

- md:calculate(max, \[0, 14\], 14)

### md:order(0, 14, ?F44)

- md:order(0, 14, "\<")

### md:srl\_compare(0, 14, ?G44)

- md:srl\_compare(0, 14, "\<")

### md:order(14, 14, ?H44)

- md:order(14, 14, "=")

### md:srl\_compare(14, 14, ?I44)

- md:srl\_compare(14, 14, "=")

### md:compare(eq, md:native(`mul(2, 15)`, \[15\]), `max(0, sub(pow(2, 5), 2))`)

Yes.

### md:eval(md:native(`mul(2, 15)`, \[15\]), ?J44)

- md:eval(md:native(`mul(2, 15)`, \[15\]), 30)

### md:eval(`max(0, sub(pow(2, 5), 2))`, ?K44)

- md:eval(`max(0, sub(pow(2, 5), 2))`, 30)

### md:eval\_args(\[0, `sub(pow(2, 5), 2)`\], ?L44)

- md:eval\_args(\[0, `sub(pow(2, 5), 2)`\], \[0, 30\])

### md:eval(`sub(pow(2, 5), 2)`, ?M44)

- md:eval(`sub(pow(2, 5), 2)`, 30)

### md:eval\_args(\[`pow(2, 5)`, 2\], ?N44)

- md:eval\_args(\[`pow(2, 5)`, 2\], \[32, 2\])

### md:eval(`pow(2, 5)`, ?O44)

- md:eval(`pow(2, 5)`, 32)

### md:eval\_args(\[2, 5\], ?P44)

- md:eval\_args(\[2, 5\], \[2, 5\])

### md:apply(pow, \[2, 5\], ?Q44)

- md:apply(pow, \[2, 5\], 32)

### md:calculate(pow, \[2, 5\], ?R44)

- md:calculate(pow, \[2, 5\], 32)

### md:shortest(32, 0, ?S44)

- md:shortest(32, 0, 32)

### md:apply(sub, \[32, 2\], ?T44)

- md:apply(sub, \[32, 2\], 30)

### md:calculate(sub, \[32, 2\], ?U44)

- md:calculate(sub, \[32, 2\], 30)

### md:shortest(30, 0, ?V44)

- md:shortest(30, 0, 30)

### md:apply(max, \[0, 30\], ?W44)

- md:apply(max, \[0, 30\], 30)

### md:calculate(max, \[0, 30\], ?X44)

- md:calculate(max, \[0, 30\], 30)

### md:order(0, 30, ?Y44)

- md:order(0, 30, "\<")

### md:srl\_compare(0, 30, ?Z44)

- md:srl\_compare(0, 30, "\<")

### md:order(30, 30, ?A45)

- md:order(30, 30, "=")

### md:srl\_compare(30, 30, ?B45)

- md:srl\_compare(30, 30, "=")

### md:compare(eq, md:native(`mul(2, 31)`, \[31\]), `max(0, sub(pow(2, 6), 2))`)

Yes.

### md:eval(md:native(`mul(2, 31)`, \[31\]), ?C45)

- md:eval(md:native(`mul(2, 31)`, \[31\]), 62)

### md:eval(`max(0, sub(pow(2, 6), 2))`, ?D45)

- md:eval(`max(0, sub(pow(2, 6), 2))`, 62)

### md:eval\_args(\[0, `sub(pow(2, 6), 2)`\], ?E45)

- md:eval\_args(\[0, `sub(pow(2, 6), 2)`\], \[0, 62\])

### md:eval(`sub(pow(2, 6), 2)`, ?F45)

- md:eval(`sub(pow(2, 6), 2)`, 62)

### md:eval\_args(\[`pow(2, 6)`, 2\], ?G45)

- md:eval\_args(\[`pow(2, 6)`, 2\], \[64, 2\])

### md:eval(`pow(2, 6)`, ?H45)

- md:eval(`pow(2, 6)`, 64)

### md:eval\_args(\[2, 6\], ?I45)

- md:eval\_args(\[2, 6\], \[2, 6\])

### md:apply(pow, \[2, 6\], ?J45)

- md:apply(pow, \[2, 6\], 64)

### md:calculate(pow, \[2, 6\], ?K45)

- md:calculate(pow, \[2, 6\], 64)

### md:shortest(64, 0, ?L45)

- md:shortest(64, 0, 64)

### md:apply(sub, \[64, 2\], ?M45)

- md:apply(sub, \[64, 2\], 62)

### md:calculate(sub, \[64, 2\], ?N45)

- md:calculate(sub, \[64, 2\], 62)

### md:shortest(62, 0, ?O45)

- md:shortest(62, 0, 62)

### md:apply(max, \[0, 62\], ?P45)

- md:apply(max, \[0, 62\], 62)

### md:calculate(max, \[0, 62\], ?Q45)

- md:calculate(max, \[0, 62\], 62)

### md:order(0, 62, ?R45)

- md:order(0, 62, "\<")

### md:srl\_compare(0, 62, ?S45)

- md:srl\_compare(0, 62, "\<")

### md:order(62, 62, ?T45)

- md:order(62, 62, "=")

### md:srl\_compare(62, 62, ?U45)

- md:srl\_compare(62, 62, "=")

### md:compare(eq, md:native(`mul(2, 63)`, \[63\]), `max(0, sub(pow(2, 7), 2))`)

Yes.

### md:eval(md:native(`mul(2, 63)`, \[63\]), ?V45)

- md:eval(md:native(`mul(2, 63)`, \[63\]), 126)

### md:eval(`max(0, sub(pow(2, 7), 2))`, ?W45)

- md:eval(`max(0, sub(pow(2, 7), 2))`, 126)

### md:eval\_args(\[0, `sub(pow(2, 7), 2)`\], ?X45)

- md:eval\_args(\[0, `sub(pow(2, 7), 2)`\], \[0, 126\])

### md:eval(`sub(pow(2, 7), 2)`, ?Y45)

- md:eval(`sub(pow(2, 7), 2)`, 126)

### md:eval\_args(\[`pow(2, 7)`, 2\], ?Z45)

- md:eval\_args(\[`pow(2, 7)`, 2\], \[128, 2\])

### md:eval(`pow(2, 7)`, ?A46)

- md:eval(`pow(2, 7)`, 128)

### md:eval\_args(\[2, 7\], ?B46)

- md:eval\_args(\[2, 7\], \[2, 7\])

### md:apply(pow, \[2, 7\], ?C46)

- md:apply(pow, \[2, 7\], 128)

### md:calculate(pow, \[2, 7\], ?D46)

- md:calculate(pow, \[2, 7\], 128)

### md:shortest(128, 0, ?E46)

- md:shortest(128, 0, 128)

### md:apply(sub, \[128, 2\], ?F46)

- md:apply(sub, \[128, 2\], 126)

### md:calculate(sub, \[128, 2\], ?G46)

- md:calculate(sub, \[128, 2\], 126)

### md:shortest(126, 0, ?H46)

- md:shortest(126, 0, 126)

### md:apply(max, \[0, 126\], ?I46)

- md:apply(max, \[0, 126\], 126)

### md:calculate(max, \[0, 126\], ?J46)

- md:calculate(max, \[0, 126\], 126)

### md:order(0, 126, ?K46)

- md:order(0, 126, "\<")

### md:srl\_compare(0, 126, ?L46)

- md:srl\_compare(0, 126, "\<")

### md:order(126, 126, ?M46)

- md:order(126, 126, "=")

### md:srl\_compare(126, 126, ?N46)

- md:srl\_compare(126, 126, "=")

### md:compare(eq, md:native(`mul(2, 127)`, \[127\]), `max(0, sub(pow(2, 8), 2))`)

Yes.

### md:eval(md:native(`mul(2, 127)`, \[127\]), ?O46)

- md:eval(md:native(`mul(2, 127)`, \[127\]), 254)

### md:eval(`max(0, sub(pow(2, 8), 2))`, ?P46)

- md:eval(`max(0, sub(pow(2, 8), 2))`, 254)

### md:eval\_args(\[0, `sub(pow(2, 8), 2)`\], ?Q46)

- md:eval\_args(\[0, `sub(pow(2, 8), 2)`\], \[0, 254\])

### md:eval(`sub(pow(2, 8), 2)`, ?R46)

- md:eval(`sub(pow(2, 8), 2)`, 254)

### md:eval\_args(\[`pow(2, 8)`, 2\], ?S46)

- md:eval\_args(\[`pow(2, 8)`, 2\], \[256, 2\])

### md:eval(`pow(2, 8)`, ?T46)

- md:eval(`pow(2, 8)`, 256)

### md:eval\_args(\[2, 8\], ?U46)

- md:eval\_args(\[2, 8\], \[2, 8\])

### md:apply(pow, \[2, 8\], ?V46)

- md:apply(pow, \[2, 8\], 256)

### md:calculate(pow, \[2, 8\], ?W46)

- md:calculate(pow, \[2, 8\], 256)

### md:shortest(256, 0, ?X46)

- md:shortest(256, 0, 256)

### md:apply(sub, \[256, 2\], ?Y46)

- md:apply(sub, \[256, 2\], 254)

### md:calculate(sub, \[256, 2\], ?Z46)

- md:calculate(sub, \[256, 2\], 254)

### md:shortest(254, 0, ?A47)

- md:shortest(254, 0, 254)

### md:apply(max, \[0, 254\], ?B47)

- md:apply(max, \[0, 254\], 254)

### md:calculate(max, \[0, 254\], ?C47)

- md:calculate(max, \[0, 254\], 254)

### md:order(0, 254, ?D47)

- md:order(0, 254, "\<")

### md:srl\_compare(0, 254, ?E47)

- md:srl\_compare(0, 254, "\<")

### md:order(254, 254, ?F47)

- md:order(254, 254, "=")

### md:srl\_compare(254, 254, ?G47)

- md:srl\_compare(254, 254, "=")

### md:compare(eq, md:native(`mul(2, 255)`, \[255\]), `max(0, sub(pow(2, 9), 2))`)

Yes.

### md:eval(md:native(`mul(2, 255)`, \[255\]), ?H47)

- md:eval(md:native(`mul(2, 255)`, \[255\]), 510)

### md:eval(`max(0, sub(pow(2, 9), 2))`, ?I47)

- md:eval(`max(0, sub(pow(2, 9), 2))`, 510)

### md:eval\_args(\[0, `sub(pow(2, 9), 2)`\], ?J47)

- md:eval\_args(\[0, `sub(pow(2, 9), 2)`\], \[0, 510\])

### md:eval(`sub(pow(2, 9), 2)`, ?K47)

- md:eval(`sub(pow(2, 9), 2)`, 510)

### md:eval\_args(\[`pow(2, 9)`, 2\], ?L47)

- md:eval\_args(\[`pow(2, 9)`, 2\], \[512, 2\])

### md:eval(`pow(2, 9)`, ?M47)

- md:eval(`pow(2, 9)`, 512)

### md:eval\_args(\[2, 9\], ?N47)

- md:eval\_args(\[2, 9\], \[2, 9\])

### md:apply(pow, \[2, 9\], ?O47)

- md:apply(pow, \[2, 9\], 512)

### md:calculate(pow, \[2, 9\], ?P47)

- md:calculate(pow, \[2, 9\], 512)

### md:shortest(512, 0, ?Q47)

- md:shortest(512, 0, 512)

### md:apply(sub, \[512, 2\], ?R47)

- md:apply(sub, \[512, 2\], 510)

### md:calculate(sub, \[512, 2\], ?S47)

- md:calculate(sub, \[512, 2\], 510)

### md:shortest(510, 0, ?T47)

- md:shortest(510, 0, 510)

### md:apply(max, \[0, 510\], ?U47)

- md:apply(max, \[0, 510\], 510)

### md:calculate(max, \[0, 510\], ?V47)

- md:calculate(max, \[0, 510\], 510)

### md:order(0, 510, ?W47)

- md:order(0, 510, "\<")

### md:srl\_compare(0, 510, ?X47)

- md:srl\_compare(0, 510, "\<")

### md:order(510, 510, ?Y47)

- md:order(510, 510, "=")

### md:srl\_compare(510, 510, ?Z47)

- md:srl\_compare(510, 510, "=")

### md:compare(eq, md:native(`mul(2, 511)`, \[511\]), `max(0, sub(pow(2, 10), 2))`)

Yes.

### md:eval(md:native(`mul(2, 511)`, \[511\]), ?A48)

- md:eval(md:native(`mul(2, 511)`, \[511\]), 1022)

### md:eval(`max(0, sub(pow(2, 10), 2))`, ?B48)

- md:eval(`max(0, sub(pow(2, 10), 2))`, 1022)

### md:eval\_args(\[0, `sub(pow(2, 10), 2)`\], ?C48)

- md:eval\_args(\[0, `sub(pow(2, 10), 2)`\], \[0, 1022\])

### md:eval(`sub(pow(2, 10), 2)`, ?D48)

- md:eval(`sub(pow(2, 10), 2)`, 1022)

### md:eval\_args(\[`pow(2, 10)`, 2\], ?E48)

- md:eval\_args(\[`pow(2, 10)`, 2\], \[1024, 2\])

### md:eval(`pow(2, 10)`, ?F48)

- md:eval(`pow(2, 10)`, 1024)

### md:eval\_args(\[2, 10\], ?G48)

- md:eval\_args(\[2, 10\], \[2, 10\])

### md:apply(pow, \[2, 10\], ?H48)

- md:apply(pow, \[2, 10\], 1024)

### md:calculate(pow, \[2, 10\], ?I48)

- md:calculate(pow, \[2, 10\], 1024)

### md:shortest(1024, 0, ?J48)

- md:shortest(1024, 0, 1024)

### md:apply(sub, \[1024, 2\], ?K48)

- md:apply(sub, \[1024, 2\], 1022)

### md:calculate(sub, \[1024, 2\], ?L48)

- md:calculate(sub, \[1024, 2\], 1022)

### md:shortest(1022, 0, ?M48)

- md:shortest(1022, 0, 1022)

### md:apply(max, \[0, 1022\], ?N48)

- md:apply(max, \[0, 1022\], 1022)

### md:calculate(max, \[0, 1022\], ?O48)

- md:calculate(max, \[0, 1022\], 1022)

### md:order(0, 1022, ?P48)

- md:order(0, 1022, "\<")

### md:srl\_compare(0, 1022, ?Q48)

- md:srl\_compare(0, 1022, "\<")

### md:order(1022, 1022, ?R48)

- md:order(1022, 1022, "=")

### md:srl\_compare(1022, 1022, ?S48)

- md:srl\_compare(1022, 1022, "=")

### md:compare(eq, md:native(`mul(2, 1023)`, \[1023\]), `max(0, sub(pow(2, 11), 2))`)

Yes.

### md:eval(md:native(`mul(2, 1023)`, \[1023\]), ?T48)

- md:eval(md:native(`mul(2, 1023)`, \[1023\]), 2046)

### md:eval(`max(0, sub(pow(2, 11), 2))`, ?U48)

- md:eval(`max(0, sub(pow(2, 11), 2))`, 2046)

### md:eval\_args(\[0, `sub(pow(2, 11), 2)`\], ?V48)

- md:eval\_args(\[0, `sub(pow(2, 11), 2)`\], \[0, 2046\])

### md:eval(`sub(pow(2, 11), 2)`, ?W48)

- md:eval(`sub(pow(2, 11), 2)`, 2046)

### md:eval\_args(\[`pow(2, 11)`, 2\], ?X48)

- md:eval\_args(\[`pow(2, 11)`, 2\], \[2048, 2\])

### md:eval(`pow(2, 11)`, ?Y48)

- md:eval(`pow(2, 11)`, 2048)

### md:eval\_args(\[2, 11\], ?Z48)

- md:eval\_args(\[2, 11\], \[2, 11\])

### md:apply(pow, \[2, 11\], ?A49)

- md:apply(pow, \[2, 11\], 2048)

### md:calculate(pow, \[2, 11\], ?B49)

- md:calculate(pow, \[2, 11\], 2048)

### md:shortest(2048, 0, ?C49)

- md:shortest(2048, 0, 2048)

### md:apply(sub, \[2048, 2\], ?D49)

- md:apply(sub, \[2048, 2\], 2046)

### md:calculate(sub, \[2048, 2\], ?E49)

- md:calculate(sub, \[2048, 2\], 2046)

### md:shortest(2046, 0, ?F49)

- md:shortest(2046, 0, 2046)

### md:apply(max, \[0, 2046\], ?G49)

- md:apply(max, \[0, 2046\], 2046)

### md:calculate(max, \[0, 2046\], ?H49)

- md:calculate(max, \[0, 2046\], 2046)

### md:order(0, 2046, ?I49)

- md:order(0, 2046, "\<")

### md:srl\_compare(0, 2046, ?J49)

- md:srl\_compare(0, 2046, "\<")

### md:order(2046, 2046, ?K49)

- md:order(2046, 2046, "=")

### md:srl\_compare(2046, 2046, ?L49)

- md:srl\_compare(2046, 2046, "=")

### md:compare(eq, md:native(`mul(2, 2047)`, \[2047\]), `max(0, sub(pow(2, 12), 2))`)

Yes.

### md:eval(md:native(`mul(2, 2047)`, \[2047\]), ?M49)

- md:eval(md:native(`mul(2, 2047)`, \[2047\]), 4094)

### md:all\_native(\[2047\])

Yes.

### md:eval(`max(0, sub(pow(2, 12), 2))`, ?N49)

- md:eval(`max(0, sub(pow(2, 12), 2))`, 4094)

### md:eval\_args(\[0, `sub(pow(2, 12), 2)`\], ?O49)

- md:eval\_args(\[0, `sub(pow(2, 12), 2)`\], \[0, 4094\])

### md:eval(`sub(pow(2, 12), 2)`, ?P49)

- md:eval(`sub(pow(2, 12), 2)`, 4094)

### md:eval\_args(\[`pow(2, 12)`, 2\], ?Q49)

- md:eval\_args(\[`pow(2, 12)`, 2\], \[4096, 2\])

### md:eval(`pow(2, 12)`, ?R49)

- md:eval(`pow(2, 12)`, 4096)

### md:eval\_args(\[2, 12\], ?S49)

- md:eval\_args(\[2, 12\], \[2, 12\])

### md:apply(pow, \[2, 12\], ?T49)

- md:apply(pow, \[2, 12\], 4096)

### md:calculate(pow, \[2, 12\], ?U49)

- md:calculate(pow, \[2, 12\], 4096)

### md:shortest(4096, 0, ?V49)

- md:shortest(4096, 0, 4096)

### md:apply(sub, \[4096, 2\], ?W49)

- md:apply(sub, \[4096, 2\], 4094)

### md:calculate(sub, \[4096, 2\], ?X49)

- md:calculate(sub, \[4096, 2\], 4094)

### md:shortest(4094, 0, ?Y49)

- md:shortest(4094, 0, 4094)

### md:apply(max, \[0, 4094\], ?Z49)

- md:apply(max, \[0, 4094\], 4094)

### md:calculate(max, \[0, 4094\], ?A50)

- md:calculate(max, \[0, 4094\], 4094)

### md:order(0, 4094, ?B50)

- md:order(0, 4094, "\<")

### md:srl\_compare(0, 4094, ?C50)

- md:srl\_compare(0, 4094, "\<")

### md:order(4094, 4094, ?D50)

- md:order(4094, 4094, "=")

### md:srl\_compare(4094, 4094, ?E50)

- md:srl\_compare(4094, 4094, "=")

### check 1 fails(?F50, ?G50)

No answers.

### check 1 holds(0, 0)

Yes.

### check 1 holds(1, 0)

Yes.

### check 1 holds(2, 1)

Yes.

### check 1 holds(3, 3)

Yes.

### check 1 holds(4, 7)

Yes.

### check 1 holds(5, 15)

Yes.

### check 1 holds(6, 31)

Yes.

### check 1 holds(7, 63)

Yes.

### check 1 holds(8, 127)

Yes.

### check 1 holds(9, 255)

Yes.

### check 1 holds(10, 511)

Yes.

### check 1 holds(11, 1023)

Yes.

### check 1 holds(12, 2047)

Yes.

### check 2 holds(?H50, ?I50)

- check 2 holds(0, 1)
- check 2 holds(1, 1)
- check 2 holds(2, 2)
- check 2 holds(3, 5)
- check 2 holds(4, 15)
- check 2 holds(5, 52)
- check 2 holds(6, 203)
- check 2 holds(7, 877)
- check 2 holds(8, 4140)
- check 2 holds(9, 21147)
- check 2 holds(10, 115975)
- check 2 holds(11, 678570)
- check 2 holds(12, 4213597)

### bell(?J50, ?K50)

- bell(0, 1)
- bell(1, 1)
- bell(2, 2)
- bell(3, 5)
- bell(4, 15)
- bell(5, 52)
- bell(6, 203)
- bell(7, 877)
- bell(8, 4140)
- bell(9, 21147)
- bell(10, 115975)
- bell(11, 678570)
- bell(12, 4213597)

### md:ordered(1)

Yes.

### md:compare(ge, 1, 1)

Yes.

### md:ordered(2)

Yes.

### md:compare(ge, 2, 1)

Yes.

### md:ordered(5)

Yes.

### md:compare(ge, 5, 1)

Yes.

### md:ordered(15)

Yes.

### md:compare(ge, 15, 1)

Yes.

### md:order(15, 1, ?L50)

- md:order(15, 1, "\>")

### md:srl\_compare(15, 1, ?M50)

- md:srl\_compare(15, 1, "\>")

### md:ordered(52)

Yes.

### md:number(52)

Yes.

### md:compare(ge, 52, 1)

Yes.

### md:order(52, 1, ?N50)

- md:order(52, 1, "\>")

### md:srl\_compare(52, 1, ?O50)

- md:srl\_compare(52, 1, "\>")

### md:ordered(203)

Yes.

### md:number(203)

Yes.

### md:compare(ge, 203, 1)

Yes.

### md:order(203, 1, ?P50)

- md:order(203, 1, "\>")

### md:srl\_compare(203, 1, ?Q50)

- md:srl\_compare(203, 1, "\>")

### md:ordered(877)

Yes.

### md:number(877)

Yes.

### md:compare(ge, 877, 1)

Yes.

### md:order(877, 1, ?R50)

- md:order(877, 1, "\>")

### md:srl\_compare(877, 1, ?S50)

- md:srl\_compare(877, 1, "\>")

### md:ordered(4140)

Yes.

### md:number(4140)

Yes.

### md:compare(ge, 4140, 1)

Yes.

### md:order(4140, 1, ?T50)

- md:order(4140, 1, "\>")

### md:srl\_compare(4140, 1, ?U50)

- md:srl\_compare(4140, 1, "\>")

### md:ordered(21147)

Yes.

### md:number(21147)

Yes.

### md:compare(ge, 21147, 1)

Yes.

### md:order(21147, 1, ?V50)

- md:order(21147, 1, "\>")

### md:srl\_compare(21147, 1, ?W50)

- md:srl\_compare(21147, 1, "\>")

### md:ordered(115975)

Yes.

### md:number(115975)

Yes.

### md:compare(ge, 115975, 1)

Yes.

### md:order(115975, 1, ?X50)

- md:order(115975, 1, "\>")

### md:srl\_compare(115975, 1, ?Y50)

- md:srl\_compare(115975, 1, "\>")

### md:ordered(678570)

Yes.

### md:number(678570)

Yes.

### md:compare(ge, 678570, 1)

Yes.

### md:order(678570, 1, ?Z50)

- md:order(678570, 1, "\>")

### md:srl\_compare(678570, 1, ?A51)

- md:srl\_compare(678570, 1, "\>")

### md:ordered(4213597)

Yes.

### md:number(4213597)

Yes.

### md:compare(ge, 4213597, 1)

Yes.

### md:order(4213597, 1, ?B51)

- md:order(4213597, 1, "\>")

### md:srl\_compare(4213597, 1, ?C51)

- md:srl\_compare(4213597, 1, "\>")

### check 2 fails(?D51, ?E51)

No answers.

### check 2 holds(0, 1)

Yes.

### check 2 holds(1, 1)

Yes.

### check 2 holds(2, 2)

Yes.

### check 2 holds(3, 5)

Yes.

### check 2 holds(4, 15)

Yes.

### check 2 holds(5, 52)

Yes.

### check 2 holds(6, 203)

Yes.

### check 2 holds(7, 877)

Yes.

### check 2 holds(8, 4140)

Yes.

### check 2 holds(9, 21147)

Yes.

### check 2 holds(10, 115975)

Yes.

### check 2 holds(11, 678570)

Yes.

### check 2 holds(12, 4213597)

Yes.

### ways(4, 2, 7)

Yes.

### ways(10, 4, 34105)

Yes.

### ways(12, 5, 1379400)

Yes.

### bell(4, 15)

Yes.

### bell(10, 115975)

Yes.

### bell(12, 4213597)

Yes.

### md:added(\[0, 1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 0, none, 4213597)

Yes.

### md:added(\[1, 1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 0, none, 4213597)

Yes.

### md:added(\[1, 66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 1, none, 4213597)

Yes.

### md:added(\[66, 1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 2, none, 4213597)

Yes.

### md:added(\[1705, 2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 68, none, 4213597)

Yes.

### md:added(\[2047, 22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 1773, none, 4213597)

Yes.

### md:added(\[22275, 86526, 159027, 611501, 627396, 1323652, 1379400\], 3820, none, 4213597)

Yes.

### md:added(\[86526, 159027, 611501, 627396, 1323652, 1379400\], 26095, none, 4213597)

Yes.

### md:added(\[159027, 611501, 627396, 1323652, 1379400\], 112621, none, 4213597)

Yes.

### md:added(\[611501, 627396, 1323652, 1379400\], 271648, none, 4213597)

Yes.

### md:added(\[627396, 1323652, 1379400\], 883149, none, 4213597)

Yes.

### md:added(\[1323652, 1379400\], 1510545, none, 4213597)

Yes.

### md:added(\[1379400\], 2834197, none, 4213597)

Yes.

### md:added("\[\]", 4213597, none, 4213597)

Yes.

### md:added(\[0, 0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 0, none, 678570)

Yes.

### md:added(\[0, 1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 0, none, 678570)

Yes.

### md:added(\[1, 1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 0, none, 678570)

Yes.

### md:added(\[1, 55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 1, none, 678570)

Yes.

### md:added(\[55, 1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 2, none, 678570)

Yes.

### md:added(\[1023, 1155, 11880, 28501, 63987, 145750, 179487, 246730\], 57, none, 678570)

Yes.

### md:added(\[1155, 11880, 28501, 63987, 145750, 179487, 246730\], 1080, none, 678570)

Yes.

### md:added(\[11880, 28501, 63987, 145750, 179487, 246730\], 2235, none, 678570)

Yes.

### md:added(\[28501, 63987, 145750, 179487, 246730\], 14115, none, 678570)

Yes.

### md:added(\[63987, 145750, 179487, 246730\], 42616, none, 678570)

Yes.

### md:added(\[145750, 179487, 246730\], 106603, none, 678570)

Yes.

### md:added(\[179487, 246730\], 252353, none, 678570)

Yes.

### md:added(\[246730\], 431840, none, 678570)

Yes.

### md:added("\[\]", 678570, none, 678570)

Yes.

### md:added(\[0, 0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, 115975)

Yes.

### md:added(\[0, 0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, 115975)

Yes.

### md:added(\[0, 1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, 115975)

Yes.

### md:added(\[1, 1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 0, none, 115975)

Yes.

### md:added(\[1, 45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 1, none, 115975)

Yes.

### md:added(\[45, 511, 750, 5880, 9330, 22827, 34105, 42525\], 2, none, 115975)

Yes.

### md:added(\[511, 750, 5880, 9330, 22827, 34105, 42525\], 47, none, 115975)

Yes.

### md:added(\[750, 5880, 9330, 22827, 34105, 42525\], 558, none, 115975)

Yes.

### md:added(\[5880, 9330, 22827, 34105, 42525\], 1308, none, 115975)

Yes.

### md:added(\[9330, 22827, 34105, 42525\], 7188, none, 115975)

Yes.

### md:added(\[22827, 34105, 42525\], 16518, none, 115975)

Yes.

### md:added(\[34105, 42525\], 39345, none, 115975)

Yes.

### md:added(\[42525\], 73450, none, 115975)

Yes.

### md:added("\[\]", 115975, none, 115975)

Yes.

### md:added(\[0, 0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, 21147)

Yes.

### md:added(\[0, 0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, 21147)

Yes.

### md:added(\[0, 0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, 21147)

Yes.

### md:added(\[0, 1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, 21147)

Yes.

### md:added(\[1, 1, 36, 255, 462, 2646, 3025, 6951, 7770\], 0, none, 21147)

Yes.

### md:added(\[1, 36, 255, 462, 2646, 3025, 6951, 7770\], 1, none, 21147)

Yes.

### md:added(\[36, 255, 462, 2646, 3025, 6951, 7770\], 2, none, 21147)

Yes.

### md:added(\[255, 462, 2646, 3025, 6951, 7770\], 38, none, 21147)

Yes.

### md:added(\[462, 2646, 3025, 6951, 7770\], 293, none, 21147)

Yes.

### md:added(\[2646, 3025, 6951, 7770\], 755, none, 21147)

Yes.

### md:added(\[3025, 6951, 7770\], 3401, none, 21147)

Yes.

### md:added(\[6951, 7770\], 6426, none, 21147)

Yes.

### md:added(\[7770\], 13377, none, 21147)

Yes.

### md:added("\[\]", 21147, none, 21147)

Yes.

### md:added(\[0, 0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

Yes.

### md:added(\[0, 0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

Yes.

### md:added(\[0, 0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

Yes.

### md:added(\[0, 0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

Yes.

### md:added(\[0, 1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

Yes.

### md:added(\[1, 1, 28, 127, 266, 966, 1050, 1701\], 0, none, 4140)

Yes.

### md:added(\[1, 28, 127, 266, 966, 1050, 1701\], 1, none, 4140)

Yes.

### md:added(\[28, 127, 266, 966, 1050, 1701\], 2, none, 4140)

Yes.

### md:added(\[127, 266, 966, 1050, 1701\], 30, none, 4140)

Yes.

### md:added(\[266, 966, 1050, 1701\], 157, none, 4140)

Yes.

### md:added(\[966, 1050, 1701\], 423, none, 4140)

Yes.

### md:added(\[1050, 1701\], 1389, none, 4140)

Yes.

### md:added(\[1701\], 2439, none, 4140)

Yes.

### md:added("\[\]", 4140, none, 4140)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

Yes.

### md:added(\[0, 0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

Yes.

### md:added(\[0, 0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

Yes.

### md:added(\[0, 0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

Yes.

### md:added(\[0, 0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

Yes.

### md:added(\[0, 1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

Yes.

### md:added(\[1, 1, 21, 63, 140, 301, 350\], 0, none, 877)

Yes.

### md:added(\[1, 21, 63, 140, 301, 350\], 1, none, 877)

Yes.

### md:added(\[21, 63, 140, 301, 350\], 2, none, 877)

Yes.

### md:added(\[63, 140, 301, 350\], 23, none, 877)

Yes.

### md:added(\[140, 301, 350\], 86, none, 877)

Yes.

### md:added(\[301, 350\], 226, none, 877)

Yes.

### md:added(\[350\], 527, none, 877)

Yes.

### md:added("\[\]", 877, none, 877)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

Yes.

### md:added(\[0, 0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

Yes.

### md:added(\[0, 0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

Yes.

### md:added(\[0, 0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

Yes.

### md:added(\[0, 0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

Yes.

### md:added(\[0, 1, 1, 15, 31, 65, 90\], 0, none, 203)

Yes.

### md:added(\[1, 1, 15, 31, 65, 90\], 0, none, 203)

Yes.

### md:added(\[1, 15, 31, 65, 90\], 1, none, 203)

Yes.

### md:added(\[15, 31, 65, 90\], 2, none, 203)

Yes.

### md:added(\[31, 65, 90\], 17, none, 203)

Yes.

### md:added(\[65, 90\], 48, none, 203)

Yes.

### md:added(\[90\], 113, none, 203)

Yes.

### md:added("\[\]", 203, none, 203)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

Yes.

### md:added(\[0, 0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

Yes.

### md:added(\[0, 0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

Yes.

### md:added(\[0, 0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

Yes.

### md:added(\[0, 0, 1, 1, 10, 15, 25\], 0, none, 52)

Yes.

### md:added(\[0, 1, 1, 10, 15, 25\], 0, none, 52)

Yes.

### md:added(\[1, 1, 10, 15, 25\], 0, none, 52)

Yes.

### md:added(\[1, 10, 15, 25\], 1, none, 52)

Yes.

### md:added(\[10, 15, 25\], 2, none, 52)

Yes.

### md:added(\[15, 25\], 12, none, 52)

Yes.

### md:added(\[25\], 27, none, 52)

Yes.

### md:added("\[\]", 52, none, 52)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

Yes.

### md:added(\[0, 0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

Yes.

### md:added(\[0, 0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

Yes.

### md:added(\[0, 0, 0, 1, 1, 6, 7\], 0, none, 15)

Yes.

### md:added(\[0, 0, 1, 1, 6, 7\], 0, none, 15)

Yes.

### md:added(\[0, 1, 1, 6, 7\], 0, none, 15)

Yes.

### md:added(\[1, 1, 6, 7\], 0, none, 15)

Yes.

### md:added(\[1, 6, 7\], 1, none, 15)

Yes.

### md:added(\[6, 7\], 2, none, 15)

Yes.

### md:added(\[7\], 8, none, 15)

Yes.

### md:added("\[\]", 15, none, 15)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

Yes.

### md:added(\[0, 0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

Yes.

### md:added(\[0, 0, 0, 0, 1, 1, 3\], 0, none, 5)

Yes.

### md:added(\[0, 0, 0, 1, 1, 3\], 0, none, 5)

Yes.

### md:added(\[0, 0, 1, 1, 3\], 0, none, 5)

Yes.

### md:added(\[0, 1, 1, 3\], 0, none, 5)

Yes.

### md:added(\[1, 1, 3\], 0, none, 5)

Yes.

### md:added(\[1, 3\], 1, none, 5)

Yes.

### md:added(\[3\], 2, none, 5)

Yes.

### md:added("\[\]", 5, none, 5)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[0, 0, 0, 0, 0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[0, 0, 0, 0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[0, 0, 0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[0, 0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[1, 1\], 0, none, 2)

Yes.

### md:added(\[1\], 1, none, 2)

Yes.

### md:added("\[\]", 2, none, 2)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

Yes.

### md:added(\[0, 0, 0, 0, 0, 0, 1\], 0, none, 1)

Yes.

### md:added(\[0, 0, 0, 0, 0, 1\], 0, none, 1)

Yes.

### md:added(\[0, 0, 0, 0, 1\], 0, none, 1)

Yes.

### md:added(\[0, 0, 0, 1\], 0, none, 1)

Yes.

### md:added(\[0, 0, 1\], 0, none, 1)

Yes.

### md:added(\[0, 1\], 0, none, 1)

Yes.

### md:added(\[1\], 0, none, 1)

Yes.

### md:added("\[\]", 1, none, 1)

Yes.
