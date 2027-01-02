# Proof in Logic Markdown

## Answers

### best(?taken, ?value)

- best(\[1, 4, 8\], 13)

### chosen(?n, ?start, ?end, ?worth)

- chosen(1, 1, 4, 5)
- chosen(4, 4, 7, 4)
- chosen(8, 8, 11, 4)

## Check results

### best(?taken, ?value)

- [x] best(\[1, 4, 8\], 13)

## Steps

### question 1(\[1, 4, 8\], 13)

Clause 16, line 75:

?taken = \[1, 4, 8\], ?value = 13

- best(\[1, 4, 8\], 13)

### best(\[1, 4, 8\], 13)

Clause 13, line 53:

?last = 8, ?free = 11, ?taken = \[1, 4, 8\], ?value = 13, ?any = ?A, ?when = ?B, ?others = ?C, `List0` = \[0, 1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], `Total0` = 13

- last(8)
- plan(8, 11, \[1, 4, 8\], 13)
- every ?A for plan(8, ?B, ?C, ?A), ?any must be a number or a date: \[0, 1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\]
- 13 = max(\[0, 1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\])
- ?value must be a number
- 13 = 13

### plan(8, 11, \[1, 4, 8\], 13)

Clause 12, line 42:

?n = 7, ?free = 7, ?taken = \[1, 4\], ?before = 9, ?number = 8, ?start = 8, ?end = 11, ?worth = 4, ?last = 8, ?next = 8, ?value = 13, `Joined0` = \[1, 4, 8\]

- plan(7, 7, \[1, 4\], 9)
- booking(8, 8, 11, 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 = 8
- ?last must be a number or a date
- 8 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 8 \>= 7
- ?before must be a number
- ?worth must be a number
- 13 = 9 + 4
- \[1, 4, 8\] = (...\[1, 4\], 8)

### plan(7, 7, \[1, 4\], 9)

Clause 11, line 33:

?n = 6, ?free = 7, ?taken = \[1, 4\], ?value = 9, ?last = 8, ?next = 7

- plan(6, 7, \[1, 4\], 9)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 8

### plan(6, 7, \[1, 4\], 9)

Clause 11, line 33:

?n = 5, ?free = 7, ?taken = \[1, 4\], ?value = 9, ?last = 8, ?next = 6

- plan(5, 7, \[1, 4\], 9)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?last must be a number or a date
- 6 \<= 8

### plan(5, 7, \[1, 4\], 9)

Clause 11, line 33:

?n = 4, ?free = 7, ?taken = \[1, 4\], ?value = 9, ?last = 8, ?next = 5

- plan(4, 7, \[1, 4\], 9)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?last must be a number or a date
- 5 \<= 8

### plan(4, 7, \[1, 4\], 9)

Clause 12, line 42:

?n = 3, ?free = 4, ?taken = \[1\], ?before = 5, ?number = 4, ?start = 4, ?end = 7, ?worth = 4, ?last = 8, ?next = 4, ?value = 9, `Joined0` = \[1, 4\]

- plan(3, 4, \[1\], 5)
- booking(4, 4, 7, 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 = 4
- ?last must be a number or a date
- 4 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 4 \>= 4
- ?before must be a number
- ?worth must be a number
- 9 = 5 + 4
- \[1, 4\] = (...\[1\], 4)

### plan(3, 4, \[1\], 5)

Clause 11, line 33:

?n = 2, ?free = 4, ?taken = \[1\], ?value = 5, ?last = 8, ?next = 3

- plan(2, 4, \[1\], 5)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?last must be a number or a date
- 3 \<= 8

### plan(2, 4, \[1\], 5)

Clause 11, line 33:

?n = 1, ?free = 4, ?taken = \[1\], ?value = 5, ?last = 8, ?next = 2

- plan(1, 4, \[1\], 5)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?last must be a number or a date
- 2 \<= 8

### plan(1, 4, \[1\], 5)

Clause 12, line 42:

?n = 0, ?free = 0, ?taken = "\[\]", ?before = 0, ?number = 1, ?start = 1, ?end = 4, ?worth = 5, ?last = 8, ?next = 1, ?value = 5, `Joined0` = \[1\]

- plan(0, 0, "\[\]", 0)
- booking(1, 1, 4, 5)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 = 1
- ?last must be a number or a date
- 1 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 1 \>= 0
- ?before must be a number
- ?worth must be a number
- 5 = 0 + 5
- \[1\] = (..."\[\]", 1)

### plan(0, 0, "\[\]", 0)

Clause 10, line 27:

?last = 8

- last(8)

### 13 = max(\[0, 1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\])

Clause 207:

`A` = 0, `As` = \[1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], `V` = 13

- md:furthest(max, \[1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 0, 13)

### plan(1, 0, "\[\]", 0)

Clause 11, line 33:

?n = 0, ?free = 0, ?taken = "\[\]", ?value = 0, ?last = 8, ?next = 1

- plan(0, 0, "\[\]", 0)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?last must be a number or a date
- 1 \<= 8

### plan(2, 5, \[2\], 1)

Clause 12, line 42:

?n = 1, ?free = 0, ?taken = "\[\]", ?before = 0, ?number = 2, ?start = 3, ?end = 5, ?worth = 1, ?last = 8, ?next = 2, ?value = 1, `Joined0` = \[2\]

- plan(1, 0, "\[\]", 0)
- booking(2, 3, 5, 1)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 = 2
- ?last must be a number or a date
- 2 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 3 \>= 0
- ?before must be a number
- ?worth must be a number
- 1 = 0 + 1
- \[2\] = (..."\[\]", 2)

### plan(2, 0, "\[\]", 0)

Clause 11, line 33:

?n = 1, ?free = 0, ?taken = "\[\]", ?value = 0, ?last = 8, ?next = 2

- plan(1, 0, "\[\]", 0)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?last must be a number or a date
- 2 \<= 8

### plan(3, 5, \[2\], 1)

Clause 11, line 33:

?n = 2, ?free = 5, ?taken = \[2\], ?value = 1, ?last = 8, ?next = 3

- plan(2, 5, \[2\], 1)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?last must be a number or a date
- 3 \<= 8

### plan(3, 6, \[3\], 8)

Clause 12, line 42:

?n = 2, ?free = 0, ?taken = "\[\]", ?before = 0, ?number = 3, ?start = 0, ?end = 6, ?worth = 8, ?last = 8, ?next = 3, ?value = 8, `Joined0` = \[3\]

- plan(2, 0, "\[\]", 0)
- booking(3, 0, 6, 8)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 = 3
- ?last must be a number or a date
- 3 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 0 \>= 0
- ?before must be a number
- ?worth must be a number
- 8 = 0 + 8
- \[3\] = (..."\[\]", 3)

### plan(3, 0, "\[\]", 0)

Clause 11, line 33:

?n = 2, ?free = 0, ?taken = "\[\]", ?value = 0, ?last = 8, ?next = 3

- plan(2, 0, "\[\]", 0)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?last must be a number or a date
- 3 \<= 8

### plan(4, 5, \[2\], 1)

Clause 11, line 33:

?n = 3, ?free = 5, ?taken = \[2\], ?value = 1, ?last = 8, ?next = 4

- plan(3, 5, \[2\], 1)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?last must be a number or a date
- 4 \<= 8

### plan(4, 6, \[3\], 8)

Clause 11, line 33:

?n = 3, ?free = 6, ?taken = \[3\], ?value = 8, ?last = 8, ?next = 4

- plan(3, 6, \[3\], 8)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?last must be a number or a date
- 4 \<= 8

### plan(4, 7, \[4\], 4)

Clause 12, line 42:

?n = 3, ?free = 0, ?taken = "\[\]", ?before = 0, ?number = 4, ?start = 4, ?end = 7, ?worth = 4, ?last = 8, ?next = 4, ?value = 4, `Joined0` = \[4\]

- plan(3, 0, "\[\]", 0)
- booking(4, 4, 7, 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 = 4
- ?last must be a number or a date
- 4 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 4 \>= 0
- ?before must be a number
- ?worth must be a number
- 4 = 0 + 4
- \[4\] = (..."\[\]", 4)

### plan(4, 0, "\[\]", 0)

Clause 11, line 33:

?n = 3, ?free = 0, ?taken = "\[\]", ?value = 0, ?last = 8, ?next = 4

- plan(3, 0, "\[\]", 0)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?last must be a number or a date
- 4 \<= 8

### plan(4, 4, \[1\], 5)

Clause 11, line 33:

?n = 3, ?free = 4, ?taken = \[1\], ?value = 5, ?last = 8, ?next = 4

- plan(3, 4, \[1\], 5)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?last must be a number or a date
- 4 \<= 8

### plan(5, 5, \[2\], 1)

Clause 11, line 33:

?n = 4, ?free = 5, ?taken = \[2\], ?value = 1, ?last = 8, ?next = 5

- plan(4, 5, \[2\], 1)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?last must be a number or a date
- 5 \<= 8

### plan(5, 6, \[3\], 8)

Clause 11, line 33:

?n = 4, ?free = 6, ?taken = \[3\], ?value = 8, ?last = 8, ?next = 5

- plan(4, 6, \[3\], 8)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?last must be a number or a date
- 5 \<= 8

### plan(5, 7, \[4\], 4)

Clause 11, line 33:

?n = 4, ?free = 7, ?taken = \[4\], ?value = 4, ?last = 8, ?next = 5

- plan(4, 7, \[4\], 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?last must be a number or a date
- 5 \<= 8

### plan(5, 9, \[5\], 6)

Clause 12, line 42:

?n = 4, ?free = 0, ?taken = "\[\]", ?before = 0, ?number = 5, ?start = 3, ?end = 9, ?worth = 6, ?last = 8, ?next = 5, ?value = 6, `Joined0` = \[5\]

- plan(4, 0, "\[\]", 0)
- booking(5, 3, 9, 6)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 = 5
- ?last must be a number or a date
- 5 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 3 \>= 0
- ?before must be a number
- ?worth must be a number
- 6 = 0 + 6
- \[5\] = (..."\[\]", 5)

### plan(6, 9, \[2, 6\], 4)

Clause 12, line 42:

?n = 5, ?free = 5, ?taken = \[2\], ?before = 1, ?number = 6, ?start = 5, ?end = 9, ?worth = 3, ?last = 8, ?next = 6, ?value = 4, `Joined0` = \[2, 6\]

- plan(5, 5, \[2\], 1)
- booking(6, 5, 9, 3)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 = 6
- ?last must be a number or a date
- 6 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 5 \>= 5
- ?before must be a number
- ?worth must be a number
- 4 = 1 + 3
- \[2, 6\] = (...\[2\], 6)

### plan(5, 0, "\[\]", 0)

Clause 11, line 33:

?n = 4, ?free = 0, ?taken = "\[\]", ?value = 0, ?last = 8, ?next = 5

- plan(4, 0, "\[\]", 0)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?last must be a number or a date
- 5 \<= 8

### plan(5, 4, \[1\], 5)

Clause 11, line 33:

?n = 4, ?free = 4, ?taken = \[1\], ?value = 5, ?last = 8, ?next = 5

- plan(4, 4, \[1\], 5)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?last must be a number or a date
- 5 \<= 8

### plan(6, 5, \[2\], 1)

Clause 11, line 33:

?n = 5, ?free = 5, ?taken = \[2\], ?value = 1, ?last = 8, ?next = 6

- plan(5, 5, \[2\], 1)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?last must be a number or a date
- 6 \<= 8

### plan(6, 6, \[3\], 8)

Clause 11, line 33:

?n = 5, ?free = 6, ?taken = \[3\], ?value = 8, ?last = 8, ?next = 6

- plan(5, 6, \[3\], 8)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?last must be a number or a date
- 6 \<= 8

### plan(6, 7, \[4\], 4)

Clause 11, line 33:

?n = 5, ?free = 7, ?taken = \[4\], ?value = 4, ?last = 8, ?next = 6

- plan(5, 7, \[4\], 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?last must be a number or a date
- 6 \<= 8

### plan(6, 9, \[5\], 6)

Clause 11, line 33:

?n = 5, ?free = 9, ?taken = \[5\], ?value = 6, ?last = 8, ?next = 6

- plan(5, 9, \[5\], 6)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?last must be a number or a date
- 6 \<= 8

### plan(7, 9, \[2, 6\], 4)

Clause 11, line 33:

?n = 6, ?free = 9, ?taken = \[2, 6\], ?value = 4, ?last = 8, ?next = 7

- plan(6, 9, \[2, 6\], 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 8

### plan(6, 9, \[6\], 3)

Clause 12, line 42:

?n = 5, ?free = 0, ?taken = "\[\]", ?before = 0, ?number = 6, ?start = 5, ?end = 9, ?worth = 3, ?last = 8, ?next = 6, ?value = 3, `Joined0` = \[6\]

- plan(5, 0, "\[\]", 0)
- booking(6, 5, 9, 3)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 = 6
- ?last must be a number or a date
- 6 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 5 \>= 0
- ?before must be a number
- ?worth must be a number
- 3 = 0 + 3
- \[6\] = (..."\[\]", 6)

### plan(6, 9, \[1, 6\], 8)

Clause 12, line 42:

?n = 5, ?free = 4, ?taken = \[1\], ?before = 5, ?number = 6, ?start = 5, ?end = 9, ?worth = 3, ?last = 8, ?next = 6, ?value = 8, `Joined0` = \[1, 6\]

- plan(5, 4, \[1\], 5)
- booking(6, 5, 9, 3)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 = 6
- ?last must be a number or a date
- 6 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 5 \>= 4
- ?before must be a number
- ?worth must be a number
- 8 = 5 + 3
- \[1, 6\] = (...\[1\], 6)

### plan(7, 10, \[2, 7\], 3)

Clause 12, line 42:

?n = 6, ?free = 5, ?taken = \[2\], ?before = 1, ?number = 7, ?start = 6, ?end = 10, ?worth = 2, ?last = 8, ?next = 7, ?value = 3, `Joined0` = \[2, 7\]

- plan(6, 5, \[2\], 1)
- booking(7, 6, 10, 2)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 = 7
- ?last must be a number or a date
- 7 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 6 \>= 5
- ?before must be a number
- ?worth must be a number
- 3 = 1 + 2
- \[2, 7\] = (...\[2\], 7)

### plan(7, 10, \[3, 7\], 10)

Clause 12, line 42:

?n = 6, ?free = 6, ?taken = \[3\], ?before = 8, ?number = 7, ?start = 6, ?end = 10, ?worth = 2, ?last = 8, ?next = 7, ?value = 10, `Joined0` = \[3, 7\]

- plan(6, 6, \[3\], 8)
- booking(7, 6, 10, 2)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 = 7
- ?last must be a number or a date
- 7 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 6 \>= 6
- ?before must be a number
- ?worth must be a number
- 10 = 8 + 2
- \[3, 7\] = (...\[3\], 7)

### plan(6, 0, "\[\]", 0)

Clause 11, line 33:

?n = 5, ?free = 0, ?taken = "\[\]", ?value = 0, ?last = 8, ?next = 6

- plan(5, 0, "\[\]", 0)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?last must be a number or a date
- 6 \<= 8

### plan(6, 4, \[1\], 5)

Clause 11, line 33:

?n = 5, ?free = 4, ?taken = \[1\], ?value = 5, ?last = 8, ?next = 6

- plan(5, 4, \[1\], 5)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?last must be a number or a date
- 6 \<= 8

### plan(7, 5, \[2\], 1)

Clause 11, line 33:

?n = 6, ?free = 5, ?taken = \[2\], ?value = 1, ?last = 8, ?next = 7

- plan(6, 5, \[2\], 1)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 8

### plan(7, 6, \[3\], 8)

Clause 11, line 33:

?n = 6, ?free = 6, ?taken = \[3\], ?value = 8, ?last = 8, ?next = 7

- plan(6, 6, \[3\], 8)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 8

### plan(7, 7, \[4\], 4)

Clause 11, line 33:

?n = 6, ?free = 7, ?taken = \[4\], ?value = 4, ?last = 8, ?next = 7

- plan(6, 7, \[4\], 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 8

### plan(7, 9, \[5\], 6)

Clause 11, line 33:

?n = 6, ?free = 9, ?taken = \[5\], ?value = 6, ?last = 8, ?next = 7

- plan(6, 9, \[5\], 6)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 8

### plan(8, 9, \[2, 6\], 4)

Clause 11, line 33:

?n = 7, ?free = 9, ?taken = \[2, 6\], ?value = 4, ?last = 8, ?next = 8

- plan(7, 9, \[2, 6\], 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(7, 9, \[6\], 3)

Clause 11, line 33:

?n = 6, ?free = 9, ?taken = \[6\], ?value = 3, ?last = 8, ?next = 7

- plan(6, 9, \[6\], 3)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 8

### plan(7, 9, \[1, 6\], 8)

Clause 11, line 33:

?n = 6, ?free = 9, ?taken = \[1, 6\], ?value = 8, ?last = 8, ?next = 7

- plan(6, 9, \[1, 6\], 8)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 8

### plan(8, 10, \[2, 7\], 3)

Clause 11, line 33:

?n = 7, ?free = 10, ?taken = \[2, 7\], ?value = 3, ?last = 8, ?next = 8

- plan(7, 10, \[2, 7\], 3)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(8, 10, \[3, 7\], 10)

Clause 11, line 33:

?n = 7, ?free = 10, ?taken = \[3, 7\], ?value = 10, ?last = 8, ?next = 8

- plan(7, 10, \[3, 7\], 10)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(7, 10, \[7\], 2)

Clause 12, line 42:

?n = 6, ?free = 0, ?taken = "\[\]", ?before = 0, ?number = 7, ?start = 6, ?end = 10, ?worth = 2, ?last = 8, ?next = 7, ?value = 2, `Joined0` = \[7\]

- plan(6, 0, "\[\]", 0)
- booking(7, 6, 10, 2)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 = 7
- ?last must be a number or a date
- 7 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 6 \>= 0
- ?before must be a number
- ?worth must be a number
- 2 = 0 + 2
- \[7\] = (..."\[\]", 7)

### plan(7, 10, \[1, 7\], 7)

Clause 12, line 42:

?n = 6, ?free = 4, ?taken = \[1\], ?before = 5, ?number = 7, ?start = 6, ?end = 10, ?worth = 2, ?last = 8, ?next = 7, ?value = 7, `Joined0` = \[1, 7\]

- plan(6, 4, \[1\], 5)
- booking(7, 6, 10, 2)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 = 7
- ?last must be a number or a date
- 7 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 6 \>= 4
- ?before must be a number
- ?worth must be a number
- 7 = 5 + 2
- \[1, 7\] = (...\[1\], 7)

### plan(8, 11, \[2, 8\], 5)

Clause 12, line 42:

?n = 7, ?free = 5, ?taken = \[2\], ?before = 1, ?number = 8, ?start = 8, ?end = 11, ?worth = 4, ?last = 8, ?next = 8, ?value = 5, `Joined0` = \[2, 8\]

- plan(7, 5, \[2\], 1)
- booking(8, 8, 11, 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 = 8
- ?last must be a number or a date
- 8 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 8 \>= 5
- ?before must be a number
- ?worth must be a number
- 5 = 1 + 4
- \[2, 8\] = (...\[2\], 8)

### plan(8, 11, \[3, 8\], 12)

Clause 12, line 42:

?n = 7, ?free = 6, ?taken = \[3\], ?before = 8, ?number = 8, ?start = 8, ?end = 11, ?worth = 4, ?last = 8, ?next = 8, ?value = 12, `Joined0` = \[3, 8\]

- plan(7, 6, \[3\], 8)
- booking(8, 8, 11, 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 = 8
- ?last must be a number or a date
- 8 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 8 \>= 6
- ?before must be a number
- ?worth must be a number
- 12 = 8 + 4
- \[3, 8\] = (...\[3\], 8)

### plan(8, 11, \[4, 8\], 8)

Clause 12, line 42:

?n = 7, ?free = 7, ?taken = \[4\], ?before = 4, ?number = 8, ?start = 8, ?end = 11, ?worth = 4, ?last = 8, ?next = 8, ?value = 8, `Joined0` = \[4, 8\]

- plan(7, 7, \[4\], 4)
- booking(8, 8, 11, 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 = 8
- ?last must be a number or a date
- 8 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 8 \>= 7
- ?before must be a number
- ?worth must be a number
- 8 = 4 + 4
- \[4, 8\] = (...\[4\], 8)

### plan(7, 0, "\[\]", 0)

Clause 11, line 33:

?n = 6, ?free = 0, ?taken = "\[\]", ?value = 0, ?last = 8, ?next = 7

- plan(6, 0, "\[\]", 0)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 8

### plan(7, 4, \[1\], 5)

Clause 11, line 33:

?n = 6, ?free = 4, ?taken = \[1\], ?value = 5, ?last = 8, ?next = 7

- plan(6, 4, \[1\], 5)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 8

### plan(8, 5, \[2\], 1)

Clause 11, line 33:

?n = 7, ?free = 5, ?taken = \[2\], ?value = 1, ?last = 8, ?next = 8

- plan(7, 5, \[2\], 1)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(8, 6, \[3\], 8)

Clause 11, line 33:

?n = 7, ?free = 6, ?taken = \[3\], ?value = 8, ?last = 8, ?next = 8

- plan(7, 6, \[3\], 8)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(8, 7, \[4\], 4)

Clause 11, line 33:

?n = 7, ?free = 7, ?taken = \[4\], ?value = 4, ?last = 8, ?next = 8

- plan(7, 7, \[4\], 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(8, 7, \[1, 4\], 9)

Clause 11, line 33:

?n = 7, ?free = 7, ?taken = \[1, 4\], ?value = 9, ?last = 8, ?next = 8

- plan(7, 7, \[1, 4\], 9)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(8, 9, \[5\], 6)

Clause 11, line 33:

?n = 7, ?free = 9, ?taken = \[5\], ?value = 6, ?last = 8, ?next = 8

- plan(7, 9, \[5\], 6)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(8, 9, \[6\], 3)

Clause 11, line 33:

?n = 7, ?free = 9, ?taken = \[6\], ?value = 3, ?last = 8, ?next = 8

- plan(7, 9, \[6\], 3)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(8, 9, \[1, 6\], 8)

Clause 11, line 33:

?n = 7, ?free = 9, ?taken = \[1, 6\], ?value = 8, ?last = 8, ?next = 8

- plan(7, 9, \[1, 6\], 8)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(8, 10, \[7\], 2)

Clause 11, line 33:

?n = 7, ?free = 10, ?taken = \[7\], ?value = 2, ?last = 8, ?next = 8

- plan(7, 10, \[7\], 2)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(8, 10, \[1, 7\], 7)

Clause 11, line 33:

?n = 7, ?free = 10, ?taken = \[1, 7\], ?value = 7, ?last = 8, ?next = 8

- plan(7, 10, \[1, 7\], 7)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(8, 11, \[8\], 4)

Clause 12, line 42:

?n = 7, ?free = 0, ?taken = "\[\]", ?before = 0, ?number = 8, ?start = 8, ?end = 11, ?worth = 4, ?last = 8, ?next = 8, ?value = 4, `Joined0` = \[8\]

- plan(7, 0, "\[\]", 0)
- booking(8, 8, 11, 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 = 8
- ?last must be a number or a date
- 8 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 8 \>= 0
- ?before must be a number
- ?worth must be a number
- 4 = 0 + 4
- \[8\] = (..."\[\]", 8)

### plan(8, 11, \[1, 8\], 9)

Clause 12, line 42:

?n = 7, ?free = 4, ?taken = \[1\], ?before = 5, ?number = 8, ?start = 8, ?end = 11, ?worth = 4, ?last = 8, ?next = 8, ?value = 9, `Joined0` = \[1, 8\]

- plan(7, 4, \[1\], 5)
- booking(8, 8, 11, 4)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 = 8
- ?last must be a number or a date
- 8 \<= 8
- ?start must be a number or a date
- ?free must be a number or a date
- 8 \>= 4
- ?before must be a number
- ?worth must be a number
- 9 = 5 + 4
- \[1, 8\] = (...\[1\], 8)

### plan(8, 0, "\[\]", 0)

Clause 11, line 33:

?n = 7, ?free = 0, ?taken = "\[\]", ?value = 0, ?last = 8, ?next = 8

- plan(7, 0, "\[\]", 0)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### plan(8, 4, \[1\], 5)

Clause 11, line 33:

?n = 7, ?free = 4, ?taken = \[1\], ?value = 5, ?last = 8, ?next = 8

- plan(7, 4, \[1\], 5)
- last(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 8

### question 2(1, 1, 4, 5)

Clause 18, line 76:

?n = 1, ?start = 1, ?end = 4, ?worth = 5

- chosen(1, 1, 4, 5)

### chosen(1, 1, 4, 5)

Clause 14, line 59:

?taken = \[1, 4, 8\], ?value = 13, ?n = 1, ?start = 1, ?end = 4, ?worth = 5

- best(\[1, 4, 8\], 13)
- booking(1, 1, 4, 5)
- 1 in \[1, 4, 8\]

### question 2(4, 4, 7, 4)

Clause 18, line 76:

?n = 4, ?start = 4, ?end = 7, ?worth = 4

- chosen(4, 4, 7, 4)

### chosen(4, 4, 7, 4)

Clause 14, line 59:

?taken = \[1, 4, 8\], ?value = 13, ?n = 4, ?start = 4, ?end = 7, ?worth = 4

- best(\[1, 4, 8\], 13)
- booking(4, 4, 7, 4)
- 4 in \[1, 4, 8\]

### question 2(8, 8, 11, 4)

Clause 18, line 76:

?n = 8, ?start = 8, ?end = 11, ?worth = 4

- chosen(8, 8, 11, 4)

### chosen(8, 8, 11, 4)

Clause 14, line 59:

?taken = \[1, 4, 8\], ?value = 13, ?n = 8, ?start = 8, ?end = 11, ?worth = 4

- best(\[1, 4, 8\], 13)
- booking(8, 8, 11, 4)
- 8 in \[1, 4, 8\]

### check 1 holds(\[1, 4, 8\], 13)

Clause 20, line 82:

?taken = \[1, 4, 8\], ?value = 13, ?last = 8, ?n = ?D, ?m = ?E, `List0` = "\[\]", `Total0` = 0, ?worth = ?F, ?n_1 = ?G, ?start = ?H, ?end = ?I, `List1` = \[4, 4, 5\], `Total1` = 13

- best(\[1, 4, 8\], 13)
- last(8)
- every \[?D, ?E\] for clash(?D, ?E): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?F for chosen(?G, ?H, ?I, ?F), ?worth must be a number: \[4, 4, 5\]
- 13 = sum(\[4, 4, 5\])
- ?value must be a number
- 13 = 13

### 13 = sum(\[4, 4, 5\])

Clause 200:

`L` = \[4, 4, 5\], `N` = 13

- md:added(\[4, 4, 5\], 0, none, 13)

## Derived facts

### question 1(?J, ?K)

- question 1(\[1, 4, 8\], 13)

### best(?J, ?K)

- best(\[1, 4, 8\], 13)

### plan(?J, ?K, ?L, ?M)

- plan(0, 0, "\[\]", 0)
- plan(1, 0, "\[\]", 0)
- plan(1, 4, \[1\], 5)
- plan(2, 5, \[2\], 1)
- plan(2, 0, "\[\]", 0)
- plan(2, 4, \[1\], 5)
- plan(3, 5, \[2\], 1)
- plan(3, 6, \[3\], 8)
- plan(3, 0, "\[\]", 0)
- plan(3, 4, \[1\], 5)
- plan(4, 5, \[2\], 1)
- plan(4, 6, \[3\], 8)
- plan(4, 7, \[4\], 4)
- plan(4, 7, \[1, 4\], 9)
- plan(4, 0, "\[\]", 0)
- plan(4, 4, \[1\], 5)
- plan(5, 5, \[2\], 1)
- plan(5, 6, \[3\], 8)
- plan(5, 7, \[4\], 4)
- plan(5, 7, \[1, 4\], 9)
- plan(5, 9, \[5\], 6)
- plan(6, 9, \[2, 6\], 4)
- plan(5, 0, "\[\]", 0)
- plan(5, 4, \[1\], 5)
- plan(6, 5, \[2\], 1)
- plan(6, 6, \[3\], 8)
- plan(6, 7, \[4\], 4)
- plan(6, 7, \[1, 4\], 9)
- plan(6, 9, \[5\], 6)
- plan(7, 9, \[2, 6\], 4)
- plan(6, 9, \[6\], 3)
- plan(6, 9, \[1, 6\], 8)
- plan(7, 10, \[2, 7\], 3)
- plan(7, 10, \[3, 7\], 10)
- plan(6, 0, "\[\]", 0)
- plan(6, 4, \[1\], 5)
- plan(7, 5, \[2\], 1)
- plan(7, 6, \[3\], 8)
- plan(7, 7, \[4\], 4)
- plan(7, 7, \[1, 4\], 9)
- plan(7, 9, \[5\], 6)
- plan(8, 9, \[2, 6\], 4)
- plan(7, 9, \[6\], 3)
- plan(7, 9, \[1, 6\], 8)
- plan(8, 10, \[2, 7\], 3)
- plan(8, 10, \[3, 7\], 10)
- plan(7, 10, \[7\], 2)
- plan(7, 10, \[1, 7\], 7)
- plan(8, 11, \[2, 8\], 5)
- plan(8, 11, \[3, 8\], 12)
- plan(8, 11, \[4, 8\], 8)
- plan(8, 11, \[1, 4, 8\], 13)
- plan(7, 0, "\[\]", 0)
- plan(7, 4, \[1\], 5)
- plan(8, 5, \[2\], 1)
- plan(8, 6, \[3\], 8)
- plan(8, 7, \[4\], 4)
- plan(8, 7, \[1, 4\], 9)
- plan(8, 9, \[5\], 6)
- plan(8, 9, \[6\], 3)
- plan(8, 9, \[1, 6\], 8)
- plan(8, 10, \[7\], 2)
- plan(8, 10, \[1, 7\], 7)
- plan(8, 11, \[8\], 4)
- plan(8, 11, \[1, 8\], 9)
- plan(8, 0, "\[\]", 0)
- plan(8, 4, \[1\], 5)

### question 2(?J, ?K, ?L, ?M)

- question 2(1, 1, 4, 5)
- question 2(4, 4, 7, 4)
- question 2(8, 8, 11, 4)

### chosen(?J, ?K, ?L, ?M)

- chosen(1, 1, 4, 5)
- chosen(4, 4, 7, 4)
- chosen(8, 8, 11, 4)

### check 1 holds(?J, ?K)

- check 1 holds(\[1, 4, 8\], 13)

### clash(?J, ?K)

No answers.

### check 1 fails(?J, ?K)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(\[1, 4, 8\], 13)

### best(?C, ?D)

- best(\[1, 4, 8\], 13)

### plan(8, ?E, ?F, ?G)

- plan(8, 9, \[2, 6\], 4)
- plan(8, 10, \[2, 7\], 3)
- plan(8, 10, \[3, 7\], 10)
- plan(8, 11, \[2, 8\], 5)
- plan(8, 11, \[3, 8\], 12)
- plan(8, 11, \[4, 8\], 8)
- plan(8, 11, \[1, 4, 8\], 13)
- plan(8, 5, \[2\], 1)
- plan(8, 6, \[3\], 8)
- plan(8, 7, \[4\], 4)
- plan(8, 7, \[1, 4\], 9)
- plan(8, 9, \[5\], 6)
- plan(8, 9, \[6\], 3)
- plan(8, 9, \[1, 6\], 8)
- plan(8, 10, \[7\], 2)
- plan(8, 10, \[1, 7\], 7)
- plan(8, 11, \[8\], 4)
- plan(8, 11, \[1, 8\], 9)
- plan(8, 0, "\[\]", 0)
- plan(8, 4, \[1\], 5)

### md:ordered(4)

Yes.

### md:number(4)

Yes.

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:ordered(10)

Yes.

### md:number(10)

Yes.

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:ordered(12)

Yes.

### md:number(12)

Yes.

### md:ordered(8)

Yes.

### md:number(8)

Yes.

### md:ordered(13)

Yes.

### md:number(13)

Yes.

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:ordered(9)

Yes.

### md:number(9)

Yes.

### md:ordered(6)

Yes.

### md:number(6)

Yes.

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:ordered(7)

Yes.

### md:number(7)

Yes.

### md:ordered(0)

Yes.

### md:number(0)

Yes.

### md:max(\[0, 1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], ?H)

- md:max(\[0, 1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 13)

### md:compare(eq, 4, 13)

No.

### md:order(4, 13, ?I)

- md:order(4, 13, "\<")

### md:srl\_compare(4, 13, ?J)

- md:srl\_compare(4, 13, "\<")

### md:compare(eq, 3, 13)

No.

### md:order(3, 13, ?K)

- md:order(3, 13, "\<")

### md:srl\_compare(3, 13, ?L)

- md:srl\_compare(3, 13, "\<")

### md:compare(eq, 10, 13)

No.

### md:order(10, 13, ?M)

- md:order(10, 13, "\<")

### md:srl\_compare(10, 13, ?N)

- md:srl\_compare(10, 13, "\<")

### md:compare(eq, 5, 13)

No.

### md:order(5, 13, ?O)

- md:order(5, 13, "\<")

### md:srl\_compare(5, 13, ?P)

- md:srl\_compare(5, 13, "\<")

### md:compare(eq, 12, 13)

No.

### md:order(12, 13, ?Q)

- md:order(12, 13, "\<")

### md:srl\_compare(12, 13, ?R)

- md:srl\_compare(12, 13, "\<")

### md:compare(eq, 8, 13)

No.

### md:order(8, 13, ?S)

- md:order(8, 13, "\<")

### md:srl\_compare(8, 13, ?T)

- md:srl\_compare(8, 13, "\<")

### md:compare(eq, 13, 13)

Yes.

### md:order(13, 13, ?U)

- md:order(13, 13, "=")

### md:srl\_compare(13, 13, ?V)

- md:srl\_compare(13, 13, "=")

### md:compare(eq, 1, 13)

No.

### md:order(1, 13, ?W)

- md:order(1, 13, "\<")

### md:srl\_compare(1, 13, ?X)

- md:srl\_compare(1, 13, "\<")

### md:compare(eq, 9, 13)

No.

### md:order(9, 13, ?Y)

- md:order(9, 13, "\<")

### md:srl\_compare(9, 13, ?Z)

- md:srl\_compare(9, 13, "\<")

### md:compare(eq, 6, 13)

No.

### md:order(6, 13, ?A1)

- md:order(6, 13, "\<")

### md:srl\_compare(6, 13, ?B1)

- md:srl\_compare(6, 13, "\<")

### md:compare(eq, 2, 13)

No.

### md:order(2, 13, ?C1)

- md:order(2, 13, "\<")

### md:srl\_compare(2, 13, ?D1)

- md:srl\_compare(2, 13, "\<")

### md:compare(eq, 7, 13)

No.

### md:order(7, 13, ?E1)

- md:order(7, 13, "\<")

### md:srl\_compare(7, 13, ?F1)

- md:srl\_compare(7, 13, "\<")

### md:compare(eq, 0, 13)

No.

### md:order(0, 13, ?G1)

- md:order(0, 13, "\<")

### md:srl\_compare(0, 13, ?H1)

- md:srl\_compare(0, 13, "\<")

### md:furthest(max, \[1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 0, ?I1)

- md:furthest(max, \[1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 0, 13)

### md:run(max, \[1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], ?J1, ?K1)

No answers.

### md:further(max, 1, 0, ?L1)

- md:further(max, 1, 0, 1)

### md:apply(max, \[1, 0\], ?M1)

- md:apply(max, \[1, 0\], 1)

### md:calculate(max, \[1, 0\], ?N1)

- md:calculate(max, \[1, 0\], 1)

### md:order(1, 0, ?O1)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?P1)

- md:srl\_compare(1, 0, "\>")

### md:furthest(max, \[2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 1, ?Q1)

- md:furthest(max, \[2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 1, 13)

### md:run(max, \[2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], ?R1, ?S1)

No answers.

### md:further(max, 2, 1, ?T1)

- md:further(max, 2, 1, 2)

### md:apply(max, \[2, 1\], ?U1)

- md:apply(max, \[2, 1\], 2)

### md:calculate(max, \[2, 1\], ?V1)

- md:calculate(max, \[2, 1\], 2)

### md:order(2, 1, ?W1)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?X1)

- md:srl\_compare(2, 1, "\>")

### md:furthest(max, \[3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 2, ?Y1)

- md:furthest(max, \[3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 2, 13)

### md:run(max, \[3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], ?Z1, ?A2)

No answers.

### md:further(max, 3, 2, ?B2)

- md:further(max, 3, 2, 3)

### md:apply(max, \[3, 2\], ?C2)

- md:apply(max, \[3, 2\], 3)

### md:calculate(max, \[3, 2\], ?D2)

- md:calculate(max, \[3, 2\], 3)

### md:order(3, 2, ?E2)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?F2)

- md:srl\_compare(3, 2, "\>")

### md:furthest(max, \[3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 3, ?G2)

- md:furthest(max, \[3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 3, 13)

### md:run(max, \[3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], ?H2, ?I2)

No answers.

### md:further(max, 3, 3, ?J2)

- md:further(max, 3, 3, 3)

### md:apply(max, \[3, 3\], ?K2)

- md:apply(max, \[3, 3\], 3)

### md:calculate(max, \[3, 3\], ?L2)

- md:calculate(max, \[3, 3\], 3)

### md:order(3, 3, ?M2)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?N2)

- md:srl\_compare(3, 3, "=")

### md:furthest(max, \[4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 3, ?O2)

- md:furthest(max, \[4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 3, 13)

### md:run(max, \[4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], ?P2, ?Q2)

No answers.

### md:further(max, 4, 3, ?R2)

- md:further(max, 4, 3, 4)

### md:apply(max, \[4, 3\], ?S2)

- md:apply(max, \[4, 3\], 4)

### md:calculate(max, \[4, 3\], ?T2)

- md:calculate(max, \[4, 3\], 4)

### md:order(4, 3, ?U2)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?V2)

- md:srl\_compare(4, 3, "\>")

### md:furthest(max, \[4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 4, ?W2)

- md:furthest(max, \[4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 4, 13)

### md:run(max, \[4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], ?X2, ?Y2)

No answers.

### md:further(max, 4, 4, ?Z2)

- md:further(max, 4, 4, 4)

### md:apply(max, \[4, 4\], ?A3)

- md:apply(max, \[4, 4\], 4)

### md:calculate(max, \[4, 4\], ?B3)

- md:calculate(max, \[4, 4\], 4)

### md:order(4, 4, ?C3)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?D3)

- md:srl\_compare(4, 4, "=")

### md:furthest(max, \[4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 4, ?E3)

- md:furthest(max, \[4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 4, 13)

### md:run(max, \[4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], ?F3, ?G3)

No answers.

### md:furthest(max, \[5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 4, ?H3)

- md:furthest(max, \[5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 4, 13)

### md:run(max, \[5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], ?I3, ?J3)

No answers.

### md:further(max, 5, 4, ?K3)

- md:further(max, 5, 4, 5)

### md:apply(max, \[5, 4\], ?L3)

- md:apply(max, \[5, 4\], 5)

### md:calculate(max, \[5, 4\], ?M3)

- md:calculate(max, \[5, 4\], 5)

### md:order(5, 4, ?N3)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?O3)

- md:srl\_compare(5, 4, "\>")

### md:furthest(max, \[5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 5, ?P3)

- md:furthest(max, \[5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 5, 13)

### md:run(max, \[5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], ?Q3, ?R3)

No answers.

### md:further(max, 5, 5, ?S3)

- md:further(max, 5, 5, 5)

### md:apply(max, \[5, 5\], ?T3)

- md:apply(max, \[5, 5\], 5)

### md:calculate(max, \[5, 5\], ?U3)

- md:calculate(max, \[5, 5\], 5)

### md:order(5, 5, ?V3)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?W3)

- md:srl\_compare(5, 5, "=")

### md:furthest(max, \[6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 5, ?X3)

- md:furthest(max, \[6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 5, 13)

### md:run(max, \[6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], ?Y3, ?Z3)

No answers.

### md:further(max, 6, 5, ?A4)

- md:further(max, 6, 5, 6)

### md:apply(max, \[6, 5\], ?B4)

- md:apply(max, \[6, 5\], 6)

### md:calculate(max, \[6, 5\], ?C4)

- md:calculate(max, \[6, 5\], 6)

### md:order(6, 5, ?D4)

- md:order(6, 5, "\>")

### md:srl\_compare(6, 5, ?E4)

- md:srl\_compare(6, 5, "\>")

### md:furthest(max, \[7, 8, 8, 8, 9, 9, 10, 12, 13\], 6, ?F4)

- md:furthest(max, \[7, 8, 8, 8, 9, 9, 10, 12, 13\], 6, 13)

### md:run(max, \[7, 8, 8, 8, 9, 9, 10, 12, 13\], ?G4, ?H4)

No answers.

### md:further(max, 7, 6, ?I4)

- md:further(max, 7, 6, 7)

### md:apply(max, \[7, 6\], ?J4)

- md:apply(max, \[7, 6\], 7)

### md:calculate(max, \[7, 6\], ?K4)

- md:calculate(max, \[7, 6\], 7)

### md:order(7, 6, ?L4)

- md:order(7, 6, "\>")

### md:srl\_compare(7, 6, ?M4)

- md:srl\_compare(7, 6, "\>")

### md:furthest(max, \[8, 8, 8, 9, 9, 10, 12, 13\], 7, ?N4)

- md:furthest(max, \[8, 8, 8, 9, 9, 10, 12, 13\], 7, 13)

### md:run(max, \[8, 8, 8, 9, 9, 10, 12, 13\], ?O4, ?P4)

No answers.

### md:further(max, 8, 7, ?Q4)

- md:further(max, 8, 7, 8)

### md:apply(max, \[8, 7\], ?R4)

- md:apply(max, \[8, 7\], 8)

### md:calculate(max, \[8, 7\], ?S4)

- md:calculate(max, \[8, 7\], 8)

### md:order(8, 7, ?T4)

- md:order(8, 7, "\>")

### md:srl\_compare(8, 7, ?U4)

- md:srl\_compare(8, 7, "\>")

### md:furthest(max, \[8, 8, 9, 9, 10, 12, 13\], 8, ?V4)

- md:furthest(max, \[8, 8, 9, 9, 10, 12, 13\], 8, 13)

### md:run(max, \[8, 8, 9, 9, 10, 12, 13\], ?W4, ?X4)

No answers.

### md:further(max, 8, 8, ?Y4)

- md:further(max, 8, 8, 8)

### md:apply(max, \[8, 8\], ?Z4)

- md:apply(max, \[8, 8\], 8)

### md:calculate(max, \[8, 8\], ?A5)

- md:calculate(max, \[8, 8\], 8)

### md:order(8, 8, ?B5)

- md:order(8, 8, "=")

### md:srl\_compare(8, 8, ?C5)

- md:srl\_compare(8, 8, "=")

### md:furthest(max, \[8, 9, 9, 10, 12, 13\], 8, ?D5)

- md:furthest(max, \[8, 9, 9, 10, 12, 13\], 8, 13)

### md:run(max, \[8, 9, 9, 10, 12, 13\], ?E5, ?F5)

No answers.

### md:furthest(max, \[9, 9, 10, 12, 13\], 8, ?G5)

- md:furthest(max, \[9, 9, 10, 12, 13\], 8, 13)

### md:run(max, \[9, 9, 10, 12, 13\], ?H5, ?I5)

No answers.

### md:further(max, 9, 8, ?J5)

- md:further(max, 9, 8, 9)

### md:apply(max, \[9, 8\], ?K5)

- md:apply(max, \[9, 8\], 9)

### md:calculate(max, \[9, 8\], ?L5)

- md:calculate(max, \[9, 8\], 9)

### md:order(9, 8, ?M5)

- md:order(9, 8, "\>")

### md:srl\_compare(9, 8, ?N5)

- md:srl\_compare(9, 8, "\>")

### md:furthest(max, \[9, 10, 12, 13\], 9, ?O5)

- md:furthest(max, \[9, 10, 12, 13\], 9, 13)

### md:run(max, \[9, 10, 12, 13\], ?P5, ?Q5)

No answers.

### md:further(max, 9, 9, ?R5)

- md:further(max, 9, 9, 9)

### md:apply(max, \[9, 9\], ?S5)

- md:apply(max, \[9, 9\], 9)

### md:calculate(max, \[9, 9\], ?T5)

- md:calculate(max, \[9, 9\], 9)

### md:order(9, 9, ?U5)

- md:order(9, 9, "=")

### md:srl\_compare(9, 9, ?V5)

- md:srl\_compare(9, 9, "=")

### md:furthest(max, \[10, 12, 13\], 9, ?W5)

- md:furthest(max, \[10, 12, 13\], 9, 13)

### md:run(max, \[10, 12, 13\], ?X5, ?Y5)

No answers.

### md:further(max, 10, 9, ?Z5)

- md:further(max, 10, 9, 10)

### md:apply(max, \[10, 9\], ?A6)

- md:apply(max, \[10, 9\], 10)

### md:calculate(max, \[10, 9\], ?B6)

- md:calculate(max, \[10, 9\], 10)

### md:order(10, 9, ?C6)

- md:order(10, 9, "\>")

### md:srl\_compare(10, 9, ?D6)

- md:srl\_compare(10, 9, "\>")

### md:furthest(max, \[12, 13\], 10, ?E6)

- md:furthest(max, \[12, 13\], 10, 13)

### md:run(max, \[12, 13\], ?F6, ?G6)

No answers.

### md:further(max, 12, 10, ?H6)

- md:further(max, 12, 10, 12)

### md:apply(max, \[12, 10\], ?I6)

- md:apply(max, \[12, 10\], 12)

### md:calculate(max, \[12, 10\], ?J6)

- md:calculate(max, \[12, 10\], 12)

### md:order(12, 10, ?K6)

- md:order(12, 10, "\>")

### md:srl\_compare(12, 10, ?L6)

- md:srl\_compare(12, 10, "\>")

### md:furthest(max, \[13\], 12, ?M6)

- md:furthest(max, \[13\], 12, 13)

### md:run(max, \[13\], ?N6, ?O6)

No answers.

### md:further(max, 13, 12, ?P6)

- md:further(max, 13, 12, 13)

### md:apply(max, \[13, 12\], ?Q6)

- md:apply(max, \[13, 12\], 13)

### md:calculate(max, \[13, 12\], ?R6)

- md:calculate(max, \[13, 12\], 13)

### md:order(13, 12, ?S6)

- md:order(13, 12, "\>")

### md:srl\_compare(13, 12, ?T6)

- md:srl\_compare(13, 12, "\>")

### md:furthest(max, "\[\]", 13, ?U6)

- md:furthest(max, "\[\]", 13, 13)

### plan(?V6, ?W6, ?X6, ?Y6)

- plan(0, 0, "\[\]", 0)
- plan(1, 0, "\[\]", 0)
- plan(1, 4, \[1\], 5)
- plan(2, 5, \[2\], 1)
- plan(2, 0, "\[\]", 0)
- plan(2, 4, \[1\], 5)
- plan(3, 5, \[2\], 1)
- plan(3, 6, \[3\], 8)
- plan(3, 0, "\[\]", 0)
- plan(3, 4, \[1\], 5)
- plan(4, 5, \[2\], 1)
- plan(4, 6, \[3\], 8)
- plan(4, 7, \[4\], 4)
- plan(4, 7, \[1, 4\], 9)
- plan(4, 0, "\[\]", 0)
- plan(4, 4, \[1\], 5)
- plan(5, 5, \[2\], 1)
- plan(5, 6, \[3\], 8)
- plan(5, 7, \[4\], 4)
- plan(5, 7, \[1, 4\], 9)
- plan(5, 9, \[5\], 6)
- plan(6, 9, \[2, 6\], 4)
- plan(5, 0, "\[\]", 0)
- plan(5, 4, \[1\], 5)
- plan(6, 5, \[2\], 1)
- plan(6, 6, \[3\], 8)
- plan(6, 7, \[4\], 4)
- plan(6, 7, \[1, 4\], 9)
- plan(6, 9, \[5\], 6)
- plan(7, 9, \[2, 6\], 4)
- plan(6, 9, \[6\], 3)
- plan(6, 9, \[1, 6\], 8)
- plan(7, 10, \[2, 7\], 3)
- plan(7, 10, \[3, 7\], 10)
- plan(6, 0, "\[\]", 0)
- plan(6, 4, \[1\], 5)
- plan(7, 5, \[2\], 1)
- plan(7, 6, \[3\], 8)
- plan(7, 7, \[4\], 4)
- plan(7, 7, \[1, 4\], 9)
- plan(7, 9, \[5\], 6)
- plan(8, 9, \[2, 6\], 4)
- plan(7, 9, \[6\], 3)
- plan(7, 9, \[1, 6\], 8)
- plan(8, 10, \[2, 7\], 3)
- plan(8, 10, \[3, 7\], 10)
- plan(7, 10, \[7\], 2)
- plan(7, 10, \[1, 7\], 7)
- plan(8, 11, \[2, 8\], 5)
- plan(8, 11, \[3, 8\], 12)
- plan(8, 11, \[4, 8\], 8)
- plan(8, 11, \[1, 4, 8\], 13)
- plan(7, 0, "\[\]", 0)
- plan(7, 4, \[1\], 5)
- plan(8, 5, \[2\], 1)
- plan(8, 6, \[3\], 8)
- plan(8, 7, \[4\], 4)
- plan(8, 7, \[1, 4\], 9)
- plan(8, 9, \[5\], 6)
- plan(8, 9, \[6\], 3)
- plan(8, 9, \[1, 6\], 8)
- plan(8, 10, \[7\], 2)
- plan(8, 10, \[1, 7\], 7)
- plan(8, 11, \[8\], 4)
- plan(8, 11, \[1, 8\], 9)
- plan(8, 0, "\[\]", 0)
- plan(8, 4, \[1\], 5)

### md:is(?Z6, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?A7)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 8)

Yes.

### md:order(1, 8, ?B7)

- md:order(1, 8, "\<")

### md:srl\_compare(1, 8, ?C7)

- md:srl\_compare(1, 8, "\<")

### md:is(?Z6, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?D7)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 8)

Yes.

### md:order(2, 8, ?E7)

- md:order(2, 8, "\<")

### md:srl\_compare(2, 8, ?F7)

- md:srl\_compare(2, 8, "\<")

### md:is(?Z6, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?G7)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 8)

Yes.

### md:order(3, 8, ?H7)

- md:order(3, 8, "\<")

### md:srl\_compare(3, 8, ?I7)

- md:srl\_compare(3, 8, "\<")

### md:is(?Z6, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?J7)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 8)

Yes.

### md:order(4, 8, ?K7)

- md:order(4, 8, "\<")

### md:srl\_compare(4, 8, ?L7)

- md:srl\_compare(4, 8, "\<")

### md:is(?Z6, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?M7)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 8)

Yes.

### md:order(5, 8, ?N7)

- md:order(5, 8, "\<")

### md:srl\_compare(5, 8, ?O7)

- md:srl\_compare(5, 8, "\<")

### md:is(?Z6, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?P7)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 8)

Yes.

### md:order(6, 8, ?Q7)

- md:order(6, 8, "\<")

### md:srl\_compare(6, 8, ?R7)

- md:srl\_compare(6, 8, "\<")

### md:is(?Z6, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?S7)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:all\_native(\[6\])

Yes.

### md:compare(le, 7, 8)

Yes.

### md:order(7, 8, ?T7)

- md:order(7, 8, "\<")

### md:srl\_compare(7, 8, ?U7)

- md:srl\_compare(7, 8, "\<")

### md:is(?Z6, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?V7)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:all\_native(\[7\])

Yes.

### md:compare(le, 8, 8)

Yes.

### md:is(?Z6, md:native(`add(8, 1)`, \[8\]))

- md:is(9, md:native(`add(8, 1)`, \[8\]))

### md:eval(md:native(`add(8, 1)`, \[8\]), ?W7)

- md:eval(md:native(`add(8, 1)`, \[8\]), 9)

### md:all\_native(\[8\])

Yes.

### md:compare(le, 9, 8)

No.

### md:compare(ge, 1, 0)

Yes.

### md:is(?X7, md:native(`add(0, 5)`, \[0, 5\]))

- md:is(5, md:native(`add(0, 5)`, \[0, 5\]))

### md:eval(md:native(`add(0, 5)`, \[0, 5\]), ?Y7)

- md:eval(md:native(`add(0, 5)`, \[0, 5\]), 5)

### md:all\_native(\[0, 5\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:join(\[`all([])`, `one(1)`\], ?Z7)

- md:join(\[`all([])`, `one(1)`\], \[1\])

### md:list("\[\]")

Yes.

### md:join(\[`one(1)`\], ?A8)

- md:join(\[`one(1)`\], \[1\])

### md:join("\[\]", ?B8)

- md:join("\[\]", "\[\]")

### md:append("\[\]", \[1\], ?C8)

- md:append("\[\]", \[1\], \[1\])

### md:compare(ge, 3, 0)

Yes.

### md:order(3, 0, ?D8)

- md:order(3, 0, "\>")

### md:srl\_compare(3, 0, ?E8)

- md:srl\_compare(3, 0, "\>")

### md:is(?X7, md:native(`add(0, 1)`, \[0, 1\]))

- md:is(1, md:native(`add(0, 1)`, \[0, 1\]))

### md:eval(md:native(`add(0, 1)`, \[0, 1\]), ?F8)

- md:eval(md:native(`add(0, 1)`, \[0, 1\]), 1)

### md:all\_native(\[0, 1\])

Yes.

### md:join(\[`all([])`, `one(2)`\], ?Z7)

- md:join(\[`all([])`, `one(2)`\], \[2\])

### md:join(\[`one(2)`\], ?G8)

- md:join(\[`one(2)`\], \[2\])

### md:append("\[\]", \[2\], ?H8)

- md:append("\[\]", \[2\], \[2\])

### md:compare(ge, 3, 4)

No.

### md:order(3, 4, ?I8)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?J8)

- md:srl\_compare(3, 4, "\<")

### md:compare(ge, 0, 5)

No.

### md:order(0, 5, ?K8)

- md:order(0, 5, "\<")

### md:srl\_compare(0, 5, ?L8)

- md:srl\_compare(0, 5, "\<")

### md:compare(ge, 0, 0)

Yes.

### md:order(0, 0, ?M8)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?N8)

- md:srl\_compare(0, 0, "=")

### md:is(?X7, md:native(`add(0, 8)`, \[0, 8\]))

- md:is(8, md:native(`add(0, 8)`, \[0, 8\]))

### md:eval(md:native(`add(0, 8)`, \[0, 8\]), ?O8)

- md:eval(md:native(`add(0, 8)`, \[0, 8\]), 8)

### md:all\_native(\[0, 8\])

Yes.

### md:join(\[`all([])`, `one(3)`\], ?Z7)

- md:join(\[`all([])`, `one(3)`\], \[3\])

### md:join(\[`one(3)`\], ?P8)

- md:join(\[`one(3)`\], \[3\])

### md:append("\[\]", \[3\], ?Q8)

- md:append("\[\]", \[3\], \[3\])

### md:compare(ge, 0, 4)

No.

### md:order(0, 4, ?R8)

- md:order(0, 4, "\<")

### md:srl\_compare(0, 4, ?S8)

- md:srl\_compare(0, 4, "\<")

### md:compare(ge, 4, 5)

No.

### md:order(4, 5, ?T8)

- md:order(4, 5, "\<")

### md:srl\_compare(4, 5, ?U8)

- md:srl\_compare(4, 5, "\<")

### md:compare(ge, 4, 6)

No.

### md:order(4, 6, ?V8)

- md:order(4, 6, "\<")

### md:srl\_compare(4, 6, ?W8)

- md:srl\_compare(4, 6, "\<")

### md:compare(ge, 4, 0)

Yes.

### md:order(4, 0, ?X8)

- md:order(4, 0, "\>")

### md:srl\_compare(4, 0, ?Y8)

- md:srl\_compare(4, 0, "\>")

### md:is(?X7, md:native(`add(0, 4)`, \[0, 4\]))

- md:is(4, md:native(`add(0, 4)`, \[0, 4\]))

### md:eval(md:native(`add(0, 4)`, \[0, 4\]), ?Z8)

- md:eval(md:native(`add(0, 4)`, \[0, 4\]), 4)

### md:all\_native(\[0, 4\])

Yes.

### md:join(\[`all([])`, `one(4)`\], ?Z7)

- md:join(\[`all([])`, `one(4)`\], \[4\])

### md:join(\[`one(4)`\], ?A9)

- md:join(\[`one(4)`\], \[4\])

### md:append("\[\]", \[4\], ?B9)

- md:append("\[\]", \[4\], \[4\])

### md:compare(ge, 4, 4)

Yes.

### md:is(?X7, md:native(`add(5, 4)`, \[5, 4\]))

- md:is(9, md:native(`add(5, 4)`, \[5, 4\]))

### md:eval(md:native(`add(5, 4)`, \[5, 4\]), ?C9)

- md:eval(md:native(`add(5, 4)`, \[5, 4\]), 9)

### md:all\_native(\[5, 4\])

Yes.

### md:join(\[`all([1])`, `one(4)`\], ?Z7)

- md:join(\[`all([1])`, `one(4)`\], \[1, 4\])

### md:list(\[1\])

Yes.

### md:append(\[1\], \[4\], ?D9)

- md:append(\[1\], \[4\], \[1, 4\])

### md:compare(ge, 3, 5)

No.

### md:order(3, 5, ?E9)

- md:order(3, 5, "\<")

### md:srl\_compare(3, 5, ?F9)

- md:srl\_compare(3, 5, "\<")

### md:compare(ge, 3, 6)

No.

### md:order(3, 6, ?G9)

- md:order(3, 6, "\<")

### md:srl\_compare(3, 6, ?H9)

- md:srl\_compare(3, 6, "\<")

### md:compare(ge, 3, 7)

No.

### md:order(3, 7, ?I9)

- md:order(3, 7, "\<")

### md:srl\_compare(3, 7, ?J9)

- md:srl\_compare(3, 7, "\<")

### md:is(?X7, md:native(`add(0, 6)`, \[0, 6\]))

- md:is(6, md:native(`add(0, 6)`, \[0, 6\]))

### md:eval(md:native(`add(0, 6)`, \[0, 6\]), ?K9)

- md:eval(md:native(`add(0, 6)`, \[0, 6\]), 6)

### md:all\_native(\[0, 6\])

Yes.

### md:join(\[`all([])`, `one(5)`\], ?Z7)

- md:join(\[`all([])`, `one(5)`\], \[5\])

### md:join(\[`one(5)`\], ?L9)

- md:join(\[`one(5)`\], \[5\])

### md:append("\[\]", \[5\], ?M9)

- md:append("\[\]", \[5\], \[5\])

### md:compare(ge, 5, 5)

Yes.

### md:is(?X7, md:native(`add(1, 3)`, \[1, 3\]))

- md:is(4, md:native(`add(1, 3)`, \[1, 3\]))

### md:eval(md:native(`add(1, 3)`, \[1, 3\]), ?N9)

- md:eval(md:native(`add(1, 3)`, \[1, 3\]), 4)

### md:all\_native(\[1, 3\])

Yes.

### md:join(\[`all([2])`, `one(6)`\], ?Z7)

- md:join(\[`all([2])`, `one(6)`\], \[2, 6\])

### md:list(\[2\])

Yes.

### md:join(\[`one(6)`\], ?O9)

- md:join(\[`one(6)`\], \[6\])

### md:append(\[2\], \[6\], ?P9)

- md:append(\[2\], \[6\], \[2, 6\])

### md:append("\[\]", \[6\], ?Q9)

- md:append("\[\]", \[6\], \[6\])

### md:compare(ge, 5, 6)

No.

### md:order(5, 6, ?R9)

- md:order(5, 6, "\<")

### md:srl\_compare(5, 6, ?S9)

- md:srl\_compare(5, 6, "\<")

### md:compare(ge, 5, 7)

No.

### md:order(5, 7, ?T9)

- md:order(5, 7, "\<")

### md:srl\_compare(5, 7, ?U9)

- md:srl\_compare(5, 7, "\<")

### md:compare(ge, 5, 9)

No.

### md:order(5, 9, ?V9)

- md:order(5, 9, "\<")

### md:srl\_compare(5, 9, ?W9)

- md:srl\_compare(5, 9, "\<")

### md:compare(ge, 6, 9)

No.

### md:order(6, 9, ?X9)

- md:order(6, 9, "\<")

### md:srl\_compare(6, 9, ?Y9)

- md:srl\_compare(6, 9, "\<")

### md:compare(ge, 5, 0)

Yes.

### md:order(5, 0, ?Z9)

- md:order(5, 0, "\>")

### md:srl\_compare(5, 0, ?A10)

- md:srl\_compare(5, 0, "\>")

### md:is(?X7, md:native(`add(0, 3)`, \[0, 3\]))

- md:is(3, md:native(`add(0, 3)`, \[0, 3\]))

### md:eval(md:native(`add(0, 3)`, \[0, 3\]), ?B10)

- md:eval(md:native(`add(0, 3)`, \[0, 3\]), 3)

### md:all\_native(\[0, 3\])

Yes.

### md:join(\[`all([])`, `one(6)`\], ?Z7)

- md:join(\[`all([])`, `one(6)`\], \[6\])

### md:compare(ge, 5, 4)

Yes.

### md:is(?X7, md:native(`add(5, 3)`, \[5, 3\]))

- md:is(8, md:native(`add(5, 3)`, \[5, 3\]))

### md:eval(md:native(`add(5, 3)`, \[5, 3\]), ?C10)

- md:eval(md:native(`add(5, 3)`, \[5, 3\]), 8)

### md:all\_native(\[5, 3\])

Yes.

### md:join(\[`all([1])`, `one(6)`\], ?Z7)

- md:join(\[`all([1])`, `one(6)`\], \[1, 6\])

### md:append(\[1\], \[6\], ?D10)

- md:append(\[1\], \[6\], \[1, 6\])

### md:compare(ge, 6, 5)

Yes.

### md:is(?X7, md:native(`add(1, 2)`, \[1, 2\]))

- md:is(3, md:native(`add(1, 2)`, \[1, 2\]))

### md:eval(md:native(`add(1, 2)`, \[1, 2\]), ?E10)

- md:eval(md:native(`add(1, 2)`, \[1, 2\]), 3)

### md:all\_native(\[1, 2\])

Yes.

### md:join(\[`all([2])`, `one(7)`\], ?Z7)

- md:join(\[`all([2])`, `one(7)`\], \[2, 7\])

### md:join(\[`one(7)`\], ?F10)

- md:join(\[`one(7)`\], \[7\])

### md:append(\[2\], \[7\], ?G10)

- md:append(\[2\], \[7\], \[2, 7\])

### md:append("\[\]", \[7\], ?H10)

- md:append("\[\]", \[7\], \[7\])

### md:compare(ge, 6, 6)

Yes.

### md:order(6, 6, ?I10)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?J10)

- md:srl\_compare(6, 6, "=")

### md:is(?X7, md:native(`add(8, 2)`, \[8, 2\]))

- md:is(10, md:native(`add(8, 2)`, \[8, 2\]))

### md:eval(md:native(`add(8, 2)`, \[8, 2\]), ?K10)

- md:eval(md:native(`add(8, 2)`, \[8, 2\]), 10)

### md:all\_native(\[8, 2\])

Yes.

### md:join(\[`all([3])`, `one(7)`\], ?Z7)

- md:join(\[`all([3])`, `one(7)`\], \[3, 7\])

### md:list(\[3\])

Yes.

### md:append(\[3\], \[7\], ?L10)

- md:append(\[3\], \[7\], \[3, 7\])

### md:compare(ge, 6, 7)

No.

### md:order(6, 7, ?M10)

- md:order(6, 7, "\<")

### md:srl\_compare(6, 7, ?N10)

- md:srl\_compare(6, 7, "\<")

### md:compare(ge, 8, 9)

No.

### md:order(8, 9, ?O10)

- md:order(8, 9, "\<")

### md:srl\_compare(8, 9, ?P10)

- md:srl\_compare(8, 9, "\<")

### md:compare(ge, 8, 10)

No.

### md:order(8, 10, ?Q10)

- md:order(8, 10, "\<")

### md:srl\_compare(8, 10, ?R10)

- md:srl\_compare(8, 10, "\<")

### md:compare(ge, 6, 0)

Yes.

### md:order(6, 0, ?S10)

- md:order(6, 0, "\>")

### md:srl\_compare(6, 0, ?T10)

- md:srl\_compare(6, 0, "\>")

### md:is(?X7, md:native(`add(0, 2)`, \[0, 2\]))

- md:is(2, md:native(`add(0, 2)`, \[0, 2\]))

### md:eval(md:native(`add(0, 2)`, \[0, 2\]), ?U10)

- md:eval(md:native(`add(0, 2)`, \[0, 2\]), 2)

### md:all\_native(\[0, 2\])

Yes.

### md:join(\[`all([])`, `one(7)`\], ?Z7)

- md:join(\[`all([])`, `one(7)`\], \[7\])

### md:compare(ge, 6, 4)

Yes.

### md:order(6, 4, ?V10)

- md:order(6, 4, "\>")

### md:srl\_compare(6, 4, ?W10)

- md:srl\_compare(6, 4, "\>")

### md:is(?X7, md:native(`add(5, 2)`, \[5, 2\]))

- md:is(7, md:native(`add(5, 2)`, \[5, 2\]))

### md:eval(md:native(`add(5, 2)`, \[5, 2\]), ?X10)

- md:eval(md:native(`add(5, 2)`, \[5, 2\]), 7)

### md:all\_native(\[5, 2\])

Yes.

### md:join(\[`all([1])`, `one(7)`\], ?Z7)

- md:join(\[`all([1])`, `one(7)`\], \[1, 7\])

### md:append(\[1\], \[7\], ?Y10)

- md:append(\[1\], \[7\], \[1, 7\])

### md:compare(ge, 8, 5)

Yes.

### md:order(8, 5, ?Z10)

- md:order(8, 5, "\>")

### md:srl\_compare(8, 5, ?A11)

- md:srl\_compare(8, 5, "\>")

### md:is(?X7, md:native(`add(1, 4)`, \[1, 4\]))

- md:is(5, md:native(`add(1, 4)`, \[1, 4\]))

### md:eval(md:native(`add(1, 4)`, \[1, 4\]), ?B11)

- md:eval(md:native(`add(1, 4)`, \[1, 4\]), 5)

### md:all\_native(\[1, 4\])

Yes.

### md:join(\[`all([2])`, `one(8)`\], ?Z7)

- md:join(\[`all([2])`, `one(8)`\], \[2, 8\])

### md:join(\[`one(8)`\], ?C11)

- md:join(\[`one(8)`\], \[8\])

### md:append(\[2\], \[8\], ?D11)

- md:append(\[2\], \[8\], \[2, 8\])

### md:append("\[\]", \[8\], ?E11)

- md:append("\[\]", \[8\], \[8\])

### md:compare(ge, 8, 6)

Yes.

### md:order(8, 6, ?F11)

- md:order(8, 6, "\>")

### md:srl\_compare(8, 6, ?G11)

- md:srl\_compare(8, 6, "\>")

### md:is(?X7, md:native(`add(8, 4)`, \[8, 4\]))

- md:is(12, md:native(`add(8, 4)`, \[8, 4\]))

### md:eval(md:native(`add(8, 4)`, \[8, 4\]), ?H11)

- md:eval(md:native(`add(8, 4)`, \[8, 4\]), 12)

### md:all\_native(\[8, 4\])

Yes.

### md:join(\[`all([3])`, `one(8)`\], ?Z7)

- md:join(\[`all([3])`, `one(8)`\], \[3, 8\])

### md:append(\[3\], \[8\], ?I11)

- md:append(\[3\], \[8\], \[3, 8\])

### md:compare(ge, 8, 7)

Yes.

### md:is(?X7, md:native(`add(4, 4)`, \[4, 4\]))

- md:is(8, md:native(`add(4, 4)`, \[4, 4\]))

### md:eval(md:native(`add(4, 4)`, \[4, 4\]), ?J11)

- md:eval(md:native(`add(4, 4)`, \[4, 4\]), 8)

### md:all\_native(\[4, 4\])

Yes.

### md:join(\[`all([4])`, `one(8)`\], ?Z7)

- md:join(\[`all([4])`, `one(8)`\], \[4, 8\])

### md:list(\[4\])

Yes.

### md:append(\[4\], \[8\], ?K11)

- md:append(\[4\], \[8\], \[4, 8\])

### md:is(?X7, md:native(`add(9, 4)`, \[9, 4\]))

- md:is(13, md:native(`add(9, 4)`, \[9, 4\]))

### md:eval(md:native(`add(9, 4)`, \[9, 4\]), ?L11)

- md:eval(md:native(`add(9, 4)`, \[9, 4\]), 13)

### md:all\_native(\[9, 4\])

Yes.

### md:join(\[`all([1, 4])`, `one(8)`\], ?Z7)

- md:join(\[`all([1, 4])`, `one(8)`\], \[1, 4, 8\])

### md:list(\[1, 4\])

Yes.

### md:append(\[1, 4\], \[8\], ?M11)

- md:append(\[1, 4\], \[8\], \[1, 4, 8\])

### md:compare(ge, 8, 0)

Yes.

### md:order(8, 0, ?N11)

- md:order(8, 0, "\>")

### md:srl\_compare(8, 0, ?O11)

- md:srl\_compare(8, 0, "\>")

### md:join(\[`all([])`, `one(8)`\], ?Z7)

- md:join(\[`all([])`, `one(8)`\], \[8\])

### md:compare(ge, 8, 4)

Yes.

### md:order(8, 4, ?P11)

- md:order(8, 4, "\>")

### md:srl\_compare(8, 4, ?Q11)

- md:srl\_compare(8, 4, "\>")

### md:join(\[`all([1])`, `one(8)`\], ?Z7)

- md:join(\[`all([1])`, `one(8)`\], \[1, 8\])

### md:append(\[1\], \[8\], ?R11)

- md:append(\[1\], \[8\], \[1, 8\])

### question 2(?S11, ?T11, ?U11, ?V11)

- question 2(1, 1, 4, 5)
- question 2(4, 4, 7, 4)
- question 2(8, 8, 11, 4)

### chosen(?W11, ?X11, ?Y11, ?Z11)

- chosen(1, 1, 4, 5)
- chosen(4, 4, 7, 4)
- chosen(8, 8, 11, 4)

### md:in(1, \[1, 4, 8\])

Yes.

### md:list(\[1, 4, 8\])

Yes.

### md:member(1, \[1, 4, 8\])

Yes.

### md:member(1, \[4, 8\])

No.

### md:member(1, \[8\])

No.

### md:member(1, "\[\]")

No.

### md:in(2, \[1, 4, 8\])

No.

### md:member(2, \[1, 4, 8\])

No.

### md:member(2, \[4, 8\])

No.

### md:member(2, \[8\])

No.

### md:member(2, "\[\]")

No.

### md:in(3, \[1, 4, 8\])

No.

### md:member(3, \[1, 4, 8\])

No.

### md:member(3, \[4, 8\])

No.

### md:member(3, \[8\])

No.

### md:member(3, "\[\]")

No.

### md:in(4, \[1, 4, 8\])

Yes.

### md:member(4, \[1, 4, 8\])

Yes.

### md:member(4, \[4, 8\])

Yes.

### md:member(4, \[8\])

No.

### md:member(4, "\[\]")

No.

### md:in(5, \[1, 4, 8\])

No.

### md:member(5, \[1, 4, 8\])

No.

### md:member(5, \[4, 8\])

No.

### md:member(5, \[8\])

No.

### md:member(5, "\[\]")

No.

### md:in(6, \[1, 4, 8\])

No.

### md:member(6, \[1, 4, 8\])

No.

### md:member(6, \[4, 8\])

No.

### md:member(6, \[8\])

No.

### md:member(6, "\[\]")

No.

### md:in(7, \[1, 4, 8\])

No.

### md:member(7, \[1, 4, 8\])

No.

### md:member(7, \[4, 8\])

No.

### md:member(7, \[8\])

No.

### md:member(7, "\[\]")

No.

### md:in(8, \[1, 4, 8\])

Yes.

### md:member(8, \[1, 4, 8\])

Yes.

### md:member(8, \[4, 8\])

Yes.

### md:member(8, \[8\])

Yes.

### md:member(8, "\[\]")

No.

### check 1 holds(?A12, ?B12)

- check 1 holds(\[1, 4, 8\], 13)

### clash(?C12, ?D12)

No answers.

### md:count("\[\]", ?E12)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:sum(\[4, 4, 5\], ?F12)

- md:sum(\[4, 4, 5\], 13)

### md:added(\[4, 4, 5\], 0, none, ?G12)

- md:added(\[4, 4, 5\], 0, none, 13)

### md:run(sum, \[4, 4, 5\], ?H12, ?I12)

No answers.

### md:exactly(0, 4, ?J12)

- md:exactly(0, 4, 4)

### md:added(\[4, 5\], 4, none, ?K12)

- md:added(\[4, 5\], 4, none, 13)

### md:run(sum, \[4, 5\], ?L12, ?M12)

No answers.

### md:exactly(4, 4, ?N12)

- md:exactly(4, 4, 8)

### md:added(\[5\], 8, none, ?O12)

- md:added(\[5\], 8, none, 13)

### md:run(sum, \[5\], ?P12, ?Q12)

No answers.

### md:exactly(8, 5, ?R12)

- md:exactly(8, 5, 13)

### md:added("\[\]", 13, none, ?S12)

- md:added("\[\]", 13, none, 13)

### md:compare(lt, 1, 1)

No.

### md:order(1, 1, ?T12)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?U12)

- md:srl\_compare(1, 1, "=")

### md:compare(lt, 1, 4)

Yes.

### md:order(1, 4, ?V12)

- md:order(1, 4, "\<")

### md:srl\_compare(1, 4, ?W12)

- md:srl\_compare(1, 4, "\<")

### md:compare(lt, 4, 4)

No.

### md:compare(lt, 1, 8)

Yes.

### md:compare(lt, 8, 4)

No.

### md:compare(lt, 4, 1)

No.

### md:order(4, 1, ?X12)

- md:order(4, 1, "\>")

### md:srl\_compare(4, 1, ?Y12)

- md:srl\_compare(4, 1, "\>")

### md:compare(lt, 4, 8)

Yes.

### md:compare(lt, 8, 7)

No.

### md:compare(lt, 8, 1)

No.

### md:order(8, 1, ?Z12)

- md:order(8, 1, "\>")

### md:srl\_compare(8, 1, ?A13)

- md:srl\_compare(8, 1, "\>")

### md:compare(lt, 8, 8)

No.

### check 1 fails(?B13, ?C13)

No answers.

### check 1 holds(\[1, 4, 8\], 13)

Yes.

### best(\[1, 4, 8\], 13)

Yes.

### best(\[3, 8\], 12)

No.

### md:furthest(max, \[1, 2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 0, 13)

Yes.

### md:furthest(max, \[2, 3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 1, 13)

Yes.

### md:furthest(max, \[3, 3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 2, 13)

Yes.

### md:furthest(max, \[3, 4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 3, 13)

Yes.

### md:furthest(max, \[4, 4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 3, 13)

Yes.

### md:furthest(max, \[4, 4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 4, 13)

Yes.

### md:furthest(max, \[4, 5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 4, 13)

Yes.

### md:furthest(max, \[5, 5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 4, 13)

Yes.

### md:furthest(max, \[5, 6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 5, 13)

Yes.

### md:furthest(max, \[6, 7, 8, 8, 8, 9, 9, 10, 12, 13\], 5, 13)

Yes.

### md:furthest(max, \[7, 8, 8, 8, 9, 9, 10, 12, 13\], 6, 13)

Yes.

### md:furthest(max, \[8, 8, 8, 9, 9, 10, 12, 13\], 7, 13)

Yes.

### md:furthest(max, \[8, 8, 9, 9, 10, 12, 13\], 8, 13)

Yes.

### md:furthest(max, \[8, 9, 9, 10, 12, 13\], 8, 13)

Yes.

### md:furthest(max, \[9, 9, 10, 12, 13\], 8, 13)

Yes.

### md:furthest(max, \[9, 10, 12, 13\], 9, 13)

Yes.

### md:furthest(max, \[10, 12, 13\], 9, 13)

Yes.

### md:furthest(max, \[12, 13\], 10, 13)

Yes.

### md:furthest(max, \[13\], 12, 13)

Yes.

### md:furthest(max, "\[\]", 13, 13)

Yes.

### md:added(\[4, 4, 5\], 0, none, 13)

Yes.

### md:added(\[4, 5\], 4, none, 13)

Yes.

### md:added(\[5\], 8, none, 13)

Yes.

### md:added("\[\]", 13, none, 13)

Yes.
