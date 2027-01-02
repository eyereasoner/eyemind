# Proof in Logic Markdown

## Answers

### reachable(3)

Yes.

### reachable(11)

No.

## Check results

### reachable(?n)

- [x] reachable(0)
- [x] reachable(1)
- [x] reachable(2)
- [x] reachable(3)
- [x] reachable(4)
- [x] reachable(5)
- [x] reachable(6)
- [x] reachable(7)
- [x] reachable(8)
- [x] reachable(9)
- [x] reachable(10)

## Steps

### "$answer:0"

Clause 5, line 27:

- reachable(3)

### reachable(3)

Clause 4, line 18:

?n = 2, ?top = 10, ?next = 3

- reachable(2)
- top(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?top must be a number or a date
- 3 \<= 10

### reachable(2)

Clause 4, line 18:

?n = 1, ?top = 10, ?next = 2

- reachable(1)
- top(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?top must be a number or a date
- 2 \<= 10

### reachable(1)

Clause 4, line 18:

?n = 0, ?top = 10, ?next = 1

- reachable(0)
- top(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?top must be a number or a date
- 1 \<= 10

### reachable(0)

Clause 3, line 14:

?n = 0

- start(0)

### reachable(4)

Clause 4, line 18:

?n = 3, ?top = 10, ?next = 4

- reachable(3)
- top(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?top must be a number or a date
- 4 \<= 10

### reachable(5)

Clause 4, line 18:

?n = 4, ?top = 10, ?next = 5

- reachable(4)
- top(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?top must be a number or a date
- 5 \<= 10

### reachable(6)

Clause 4, line 18:

?n = 5, ?top = 10, ?next = 6

- reachable(5)
- top(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?top must be a number or a date
- 6 \<= 10

### reachable(7)

Clause 4, line 18:

?n = 6, ?top = 10, ?next = 7

- reachable(6)
- top(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?top must be a number or a date
- 7 \<= 10

### reachable(8)

Clause 4, line 18:

?n = 7, ?top = 10, ?next = 8

- reachable(7)
- top(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?top must be a number or a date
- 8 \<= 10

### reachable(9)

Clause 4, line 18:

?n = 8, ?top = 10, ?next = 9

- reachable(8)
- top(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?top must be a number or a date
- 9 \<= 10

### reachable(10)

Clause 4, line 18:

?n = 9, ?top = 10, ?next = 10

- reachable(9)
- top(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?top must be a number or a date
- 10 \<= 10

### check 1 holds(0)

Clause 9, line 34:

?n = 0, ?any = ?A, `List0` = \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], `Total0` = 11

- reachable(0)
- ?n must be a number or a date
- 0 \>= 0
- 0 \<= 10
- every ?A for reachable(?A): \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\]
- 11 = count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\])
- 11 = 11

### check 1 holds(1)

Clause 9, line 34:

?n = 1, ?any = ?A, `List0` = \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], `Total0` = 11

- reachable(1)
- ?n must be a number or a date
- 1 \>= 0
- 1 \<= 10
- every ?A for reachable(?A): \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\]
- 11 = count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\])
- 11 = 11

### check 1 holds(2)

Clause 9, line 34:

?n = 2, ?any = ?A, `List0` = \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], `Total0` = 11

- reachable(2)
- ?n must be a number or a date
- 2 \>= 0
- 2 \<= 10
- every ?A for reachable(?A): \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\]
- 11 = count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\])
- 11 = 11

### check 1 holds(3)

Clause 9, line 34:

?n = 3, ?any = ?A, `List0` = \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], `Total0` = 11

- reachable(3)
- ?n must be a number or a date
- 3 \>= 0
- 3 \<= 10
- every ?A for reachable(?A): \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\]
- 11 = count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\])
- 11 = 11

### check 1 holds(4)

Clause 9, line 34:

?n = 4, ?any = ?A, `List0` = \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], `Total0` = 11

- reachable(4)
- ?n must be a number or a date
- 4 \>= 0
- 4 \<= 10
- every ?A for reachable(?A): \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\]
- 11 = count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\])
- 11 = 11

### check 1 holds(5)

Clause 9, line 34:

?n = 5, ?any = ?A, `List0` = \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], `Total0` = 11

- reachable(5)
- ?n must be a number or a date
- 5 \>= 0
- 5 \<= 10
- every ?A for reachable(?A): \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\]
- 11 = count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\])
- 11 = 11

### check 1 holds(6)

Clause 9, line 34:

?n = 6, ?any = ?A, `List0` = \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], `Total0` = 11

- reachable(6)
- ?n must be a number or a date
- 6 \>= 0
- 6 \<= 10
- every ?A for reachable(?A): \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\]
- 11 = count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\])
- 11 = 11

### check 1 holds(7)

Clause 9, line 34:

?n = 7, ?any = ?A, `List0` = \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], `Total0` = 11

- reachable(7)
- ?n must be a number or a date
- 7 \>= 0
- 7 \<= 10
- every ?A for reachable(?A): \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\]
- 11 = count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\])
- 11 = 11

### check 1 holds(8)

Clause 9, line 34:

?n = 8, ?any = ?A, `List0` = \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], `Total0` = 11

- reachable(8)
- ?n must be a number or a date
- 8 \>= 0
- 8 \<= 10
- every ?A for reachable(?A): \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\]
- 11 = count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\])
- 11 = 11

### check 1 holds(9)

Clause 9, line 34:

?n = 9, ?any = ?A, `List0` = \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], `Total0` = 11

- reachable(9)
- ?n must be a number or a date
- 9 \>= 0
- 9 \<= 10
- every ?A for reachable(?A): \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\]
- 11 = count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\])
- 11 = 11

### check 1 holds(10)

Clause 9, line 34:

?n = 10, ?any = ?A, `List0` = \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], `Total0` = 11

- reachable(10)
- ?n must be a number or a date
- 10 \>= 0
- 10 \<= 10
- every ?A for reachable(?A): \[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\]
- 11 = count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\])
- 11 = 11

## Derived facts

### "$answer:0"

Yes.

### reachable(?B)

- reachable(0)
- reachable(1)
- reachable(2)
- reachable(3)
- reachable(4)
- reachable(5)
- reachable(6)
- reachable(7)
- reachable(8)
- reachable(9)
- reachable(10)

### "$answer:1"

No.

### check 1 holds(?B)

- check 1 holds(0)
- check 1 holds(1)
- check 1 holds(2)
- check 1 holds(3)
- check 1 holds(4)
- check 1 holds(5)
- check 1 holds(6)
- check 1 holds(7)
- check 1 holds(8)
- check 1 holds(9)
- check 1 holds(10)

### check 1 fails(?B)

No answers.

## Calls

### "$answer:0"

Yes.

### reachable(3)

Yes.

### reachable(?A)

- reachable(0)
- reachable(1)
- reachable(2)
- reachable(3)
- reachable(4)
- reachable(5)
- reachable(6)
- reachable(7)
- reachable(8)
- reachable(9)
- reachable(10)

### "$answer:1"

No.

### reachable(11)

No.

### check 1 holds(?B)

- check 1 holds(0)
- check 1 holds(1)
- check 1 holds(2)
- check 1 holds(3)
- check 1 holds(4)
- check 1 holds(5)
- check 1 holds(6)
- check 1 holds(7)
- check 1 holds(8)
- check 1 holds(9)
- check 1 holds(10)

### md:count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], ?C)

- md:count(\[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10\], 11)

### check 1 fails(?D)

No answers.

### check 1 holds(0)

Yes.

### check 1 holds(1)

Yes.

### check 1 holds(2)

Yes.

### check 1 holds(3)

Yes.

### check 1 holds(4)

Yes.

### check 1 holds(5)

Yes.

### check 1 holds(6)

Yes.

### check 1 holds(7)

Yes.

### check 1 holds(8)

Yes.

### check 1 holds(9)

Yes.

### check 1 holds(10)

Yes.

### reachable(0)

Yes.
