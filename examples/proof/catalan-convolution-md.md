# Proof in Logic Markdown

## Answers

### catalan(?n, ?number)

- catalan(0, 1)
- catalan(1, 1)
- catalan(2, 2)
- catalan(3, 5)
- catalan(4, 14)
- catalan(5, 42)
- catalan(6, 132)
- catalan(7, 429)
- catalan(8, 1430)
- catalan(9, 4862)
- catalan(10, 16796)
- catalan(11, 58786)
- catalan(12, 208012)

### ways(?what, ?number)

- ways(polygon with 6 sides, 14)
- ways(product of 13 factors, 208012)
- ways(polygon with 14 sides, 208012)

### together(?sum)

- together(6918)

## Check results

### catalan(?n, ?number)

- [x] catalan(0, 1)
- [x] catalan(1, 1)
- [x] catalan(2, 2)
- [x] catalan(3, 5)
- [x] catalan(4, 14)
- [x] catalan(5, 42)
- [x] catalan(6, 132)
- [x] catalan(7, 429)
- [x] catalan(8, 1430)
- [x] catalan(9, 4862)
- [x] catalan(10, 16796)
- [x] catalan(11, 58786)
- [x] catalan(12, 208012)

## Steps

### question 1(0, 1)

Clause 13, line 73:

?n = 0, ?number = 1

- catalan(0, 1)

### catalan(0, 1)

Clause 8, line 44:

?round = 0, ?n = 0, ?old = \[1\], ?number = 1, ?new = "\[\]", ?restOld = \[1\], ?restNew = \[1\], ?sum = 0

- work(0, 0, \[1\], \[1\], \[1\], \[1\], 0)

### work(0, 0, \[1\], \[1\], \[1\], \[1\], 0)

Clause 5, line 24:

?last = 12

- last(12)

### question 1(1, 1)

Clause 13, line 73:

?n = 1, ?number = 1

- catalan(1, 1)

### catalan(1, 1)

Clause 8, line 44:

?round = 2, ?n = 1, ?old = \[1, 1\], ?number = 1, ?new = \[1\], ?restOld = \[1, 1\], ?restNew = \[1, 1\], ?sum = 0

- work(2, 1, \[1, 1\], \[1, 1\], \[1, 1\], \[1, 1\], 0)

### work(2, 1, \[1, 1\], \[1, 1\], \[1, 1\], \[1, 1\], 0)

Clause 7, line 35:

?round = 1, ?n = 0, ?old = \[1\], ?new = \[1\], ?sum = 1, ?last = 12, ?next = 2, ?more = 1, `Joined0` = \[1, 1\], `Joined1` = \[1, 1\]

- work(1, 0, \[1\], \[1\], "\[\]", "\[\]", 1)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 2 = 1 + 1
- 2 \<= 200
- ?n must be a number
- 1 = 0 + 1
- ?last must be a number or a date
- 1 \<= 12
- \[1, 1\] = (...\[1\], 1)
- \[1, 1\] = (...\[1\], 1)

### work(1, 0, \[1\], \[1\], "\[\]", "\[\]", 1)

Clause 6, line 28:

?round = 0, ?n = 0, ?old = \[1\], ?new = \[1\], ?a = 1, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 0, ?next = 1, ?sum = 1

- work(0, 0, \[1\], \[1\], \[1\], \[1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 1 = 0 + 1
- 1 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 1 = 0 + 1 \* 1

### question 1(2, 2)

Clause 13, line 73:

?n = 2, ?number = 2

- catalan(2, 2)

### catalan(2, 2)

Clause 8, line 44:

?round = 5, ?n = 2, ?old = \[1, 1, 2\], ?number = 2, ?new = \[1, 1\], ?restOld = \[1, 1, 2\], ?restNew = \[2, 1, 1\], ?sum = 0

- work(5, 2, \[1, 1, 2\], \[2, 1, 1\], \[1, 1, 2\], \[2, 1, 1\], 0)

### work(5, 2, \[1, 1, 2\], \[2, 1, 1\], \[1, 1, 2\], \[2, 1, 1\], 0)

Clause 7, line 35:

?round = 4, ?n = 1, ?old = \[1, 1\], ?new = \[1, 1\], ?sum = 2, ?last = 12, ?next = 5, ?more = 2, `Joined0` = \[1, 1, 2\], `Joined1` = \[1, 1, 2\]

- work(4, 1, \[1, 1\], \[1, 1\], "\[\]", "\[\]", 2)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 5 = 4 + 1
- 5 \<= 200
- ?n must be a number
- 2 = 1 + 1
- ?last must be a number or a date
- 2 \<= 12
- \[1, 1, 2\] = (...\[1, 1\], 2)
- \[1, 1, 2\] = (...\[1, 1\], 2)

### work(4, 1, \[1, 1\], \[1, 1\], "\[\]", "\[\]", 2)

Clause 6, line 28:

?round = 3, ?n = 1, ?old = \[1, 1\], ?new = \[1, 1\], ?a = 1, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 1, ?next = 4, ?sum = 2

- work(3, 1, \[1, 1\], \[1, 1\], \[1\], \[1\], 1)
- ?round must be a whole number, because it counts
- ?round must be a number
- 4 = 3 + 1
- 4 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 2 = 1 + 1 \* 1

### work(3, 1, \[1, 1\], \[1, 1\], \[1\], \[1\], 1)

Clause 6, line 28:

?round = 2, ?n = 1, ?old = \[1, 1\], ?new = \[1, 1\], ?a = 1, ?restOld = \[1\], ?b = 1, ?restNew = \[1\], ?before = 0, ?next = 3, ?sum = 1

- work(2, 1, \[1, 1\], \[1, 1\], \[1, 1\], \[1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 3 = 2 + 1
- 3 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 1 = 0 + 1 \* 1

### question 1(3, 5)

Clause 13, line 73:

?n = 3, ?number = 5

- catalan(3, 5)

### catalan(3, 5)

Clause 8, line 44:

?round = 9, ?n = 3, ?old = \[1, 1, 2, 5\], ?number = 5, ?new = \[2, 1, 1\], ?restOld = \[1, 1, 2, 5\], ?restNew = \[5, 2, 1, 1\], ?sum = 0

- work(9, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[1, 1, 2, 5\], \[5, 2, 1, 1\], 0)

### work(9, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[1, 1, 2, 5\], \[5, 2, 1, 1\], 0)

Clause 7, line 35:

?round = 8, ?n = 2, ?old = \[1, 1, 2\], ?new = \[2, 1, 1\], ?sum = 5, ?last = 12, ?next = 9, ?more = 3, `Joined0` = \[1, 1, 2, 5\], `Joined1` = \[1, 1, 2, 5\]

- work(8, 2, \[1, 1, 2\], \[2, 1, 1\], "\[\]", "\[\]", 5)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 9 = 8 + 1
- 9 \<= 200
- ?n must be a number
- 3 = 2 + 1
- ?last must be a number or a date
- 3 \<= 12
- \[1, 1, 2, 5\] = (...\[1, 1, 2\], 5)
- \[1, 1, 2, 5\] = (...\[1, 1, 2\], 5)

### work(8, 2, \[1, 1, 2\], \[2, 1, 1\], "\[\]", "\[\]", 5)

Clause 6, line 28:

?round = 7, ?n = 2, ?old = \[1, 1, 2\], ?new = \[2, 1, 1\], ?a = 2, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 3, ?next = 8, ?sum = 5

- work(7, 2, \[1, 1, 2\], \[2, 1, 1\], \[2\], \[1\], 3)
- ?round must be a whole number, because it counts
- ?round must be a number
- 8 = 7 + 1
- 8 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 5 = 3 + 2 \* 1

### work(7, 2, \[1, 1, 2\], \[2, 1, 1\], \[2\], \[1\], 3)

Clause 6, line 28:

?round = 6, ?n = 2, ?old = \[1, 1, 2\], ?new = \[2, 1, 1\], ?a = 1, ?restOld = \[2\], ?b = 1, ?restNew = \[1\], ?before = 2, ?next = 7, ?sum = 3

- work(6, 2, \[1, 1, 2\], \[2, 1, 1\], \[1, 2\], \[1, 1\], 2)
- ?round must be a whole number, because it counts
- ?round must be a number
- 7 = 6 + 1
- 7 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 3 = 2 + 1 \* 1

### work(6, 2, \[1, 1, 2\], \[2, 1, 1\], \[1, 2\], \[1, 1\], 2)

Clause 6, line 28:

?round = 5, ?n = 2, ?old = \[1, 1, 2\], ?new = \[2, 1, 1\], ?a = 1, ?restOld = \[1, 2\], ?b = 2, ?restNew = \[1, 1\], ?before = 0, ?next = 6, ?sum = 2

- work(5, 2, \[1, 1, 2\], \[2, 1, 1\], \[1, 1, 2\], \[2, 1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 6 = 5 + 1
- 6 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 2 = 0 + 1 \* 2

### question 1(4, 14)

Clause 13, line 73:

?n = 4, ?number = 14

- catalan(4, 14)

### catalan(4, 14)

Clause 8, line 44:

?round = 14, ?n = 4, ?old = \[1, 1, 2, 5, 14\], ?number = 14, ?new = \[5, 2, 1, 1\], ?restOld = \[1, 1, 2, 5, 14\], ?restNew = \[14, 5, 2, 1, 1\], ?sum = 0

- work(14, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], 0)

### work(14, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], 0)

Clause 7, line 35:

?round = 13, ?n = 3, ?old = \[1, 1, 2, 5\], ?new = \[5, 2, 1, 1\], ?sum = 14, ?last = 12, ?next = 14, ?more = 4, `Joined0` = \[1, 1, 2, 5, 14\], `Joined1` = \[1, 1, 2, 5, 14\]

- work(13, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], "\[\]", "\[\]", 14)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 14 = 13 + 1
- 14 \<= 200
- ?n must be a number
- 4 = 3 + 1
- ?last must be a number or a date
- 4 \<= 12
- \[1, 1, 2, 5, 14\] = (...\[1, 1, 2, 5\], 14)
- \[1, 1, 2, 5, 14\] = (...\[1, 1, 2, 5\], 14)

### work(13, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], "\[\]", "\[\]", 14)

Clause 6, line 28:

?round = 12, ?n = 3, ?old = \[1, 1, 2, 5\], ?new = \[5, 2, 1, 1\], ?a = 5, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 9, ?next = 13, ?sum = 14

- work(12, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[5\], \[1\], 9)
- ?round must be a whole number, because it counts
- ?round must be a number
- 13 = 12 + 1
- 13 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 14 = 9 + 5 \* 1

### work(12, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[5\], \[1\], 9)

Clause 6, line 28:

?round = 11, ?n = 3, ?old = \[1, 1, 2, 5\], ?new = \[5, 2, 1, 1\], ?a = 2, ?restOld = \[5\], ?b = 1, ?restNew = \[1\], ?before = 7, ?next = 12, ?sum = 9

- work(11, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[2, 5\], \[1, 1\], 7)
- ?round must be a whole number, because it counts
- ?round must be a number
- 12 = 11 + 1
- 12 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 9 = 7 + 2 \* 1

### work(11, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[2, 5\], \[1, 1\], 7)

Clause 6, line 28:

?round = 10, ?n = 3, ?old = \[1, 1, 2, 5\], ?new = \[5, 2, 1, 1\], ?a = 1, ?restOld = \[2, 5\], ?b = 2, ?restNew = \[1, 1\], ?before = 5, ?next = 11, ?sum = 7

- work(10, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[1, 2, 5\], \[2, 1, 1\], 5)
- ?round must be a whole number, because it counts
- ?round must be a number
- 11 = 10 + 1
- 11 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 7 = 5 + 1 \* 2

### work(10, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[1, 2, 5\], \[2, 1, 1\], 5)

Clause 6, line 28:

?round = 9, ?n = 3, ?old = \[1, 1, 2, 5\], ?new = \[5, 2, 1, 1\], ?a = 1, ?restOld = \[1, 2, 5\], ?b = 5, ?restNew = \[2, 1, 1\], ?before = 0, ?next = 10, ?sum = 5

- work(9, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[1, 1, 2, 5\], \[5, 2, 1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 10 = 9 + 1
- 10 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 5 = 0 + 1 \* 5

### question 1(5, 42)

Clause 13, line 73:

?n = 5, ?number = 42

- catalan(5, 42)

### catalan(5, 42)

Clause 8, line 44:

?round = 20, ?n = 5, ?old = \[1, 1, 2, 5, 14, 42\], ?number = 42, ?new = \[14, 5, 2, 1, 1\], ?restOld = \[1, 1, 2, 5, 14, 42\], ?restNew = \[42, 14, 5, 2, 1, 1\], ?sum = 0

- work(20, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], 0)

### work(20, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], 0)

Clause 7, line 35:

?round = 19, ?n = 4, ?old = \[1, 1, 2, 5, 14\], ?new = \[14, 5, 2, 1, 1\], ?sum = 42, ?last = 12, ?next = 20, ?more = 5, `Joined0` = \[1, 1, 2, 5, 14, 42\], `Joined1` = \[1, 1, 2, 5, 14, 42\]

- work(19, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], "\[\]", "\[\]", 42)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 20 = 19 + 1
- 20 \<= 200
- ?n must be a number
- 5 = 4 + 1
- ?last must be a number or a date
- 5 \<= 12
- \[1, 1, 2, 5, 14, 42\] = (...\[1, 1, 2, 5, 14\], 42)
- \[1, 1, 2, 5, 14, 42\] = (...\[1, 1, 2, 5, 14\], 42)

### work(19, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], "\[\]", "\[\]", 42)

Clause 6, line 28:

?round = 18, ?n = 4, ?old = \[1, 1, 2, 5, 14\], ?new = \[14, 5, 2, 1, 1\], ?a = 14, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 28, ?next = 19, ?sum = 42

- work(18, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[14\], \[1\], 28)
- ?round must be a whole number, because it counts
- ?round must be a number
- 19 = 18 + 1
- 19 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 42 = 28 + 14 \* 1

### work(18, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[14\], \[1\], 28)

Clause 6, line 28:

?round = 17, ?n = 4, ?old = \[1, 1, 2, 5, 14\], ?new = \[14, 5, 2, 1, 1\], ?a = 5, ?restOld = \[14\], ?b = 1, ?restNew = \[1\], ?before = 23, ?next = 18, ?sum = 28

- work(17, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[5, 14\], \[1, 1\], 23)
- ?round must be a whole number, because it counts
- ?round must be a number
- 18 = 17 + 1
- 18 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 28 = 23 + 5 \* 1

### work(17, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[5, 14\], \[1, 1\], 23)

Clause 6, line 28:

?round = 16, ?n = 4, ?old = \[1, 1, 2, 5, 14\], ?new = \[14, 5, 2, 1, 1\], ?a = 2, ?restOld = \[5, 14\], ?b = 2, ?restNew = \[1, 1\], ?before = 19, ?next = 17, ?sum = 23

- work(16, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[2, 5, 14\], \[2, 1, 1\], 19)
- ?round must be a whole number, because it counts
- ?round must be a number
- 17 = 16 + 1
- 17 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 23 = 19 + 2 \* 2

### work(16, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[2, 5, 14\], \[2, 1, 1\], 19)

Clause 6, line 28:

?round = 15, ?n = 4, ?old = \[1, 1, 2, 5, 14\], ?new = \[14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[2, 5, 14\], ?b = 5, ?restNew = \[2, 1, 1\], ?before = 14, ?next = 16, ?sum = 19

- work(15, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[1, 2, 5, 14\], \[5, 2, 1, 1\], 14)
- ?round must be a whole number, because it counts
- ?round must be a number
- 16 = 15 + 1
- 16 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 19 = 14 + 1 \* 5

### work(15, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[1, 2, 5, 14\], \[5, 2, 1, 1\], 14)

Clause 6, line 28:

?round = 14, ?n = 4, ?old = \[1, 1, 2, 5, 14\], ?new = \[14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[1, 2, 5, 14\], ?b = 14, ?restNew = \[5, 2, 1, 1\], ?before = 0, ?next = 15, ?sum = 14

- work(14, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 15 = 14 + 1
- 15 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 14 = 0 + 1 \* 14

### question 1(6, 132)

Clause 13, line 73:

?n = 6, ?number = 132

- catalan(6, 132)

### catalan(6, 132)

Clause 8, line 44:

?round = 27, ?n = 6, ?old = \[1, 1, 2, 5, 14, 42, 132\], ?number = 132, ?new = \[42, 14, 5, 2, 1, 1\], ?restOld = \[1, 1, 2, 5, 14, 42, 132\], ?restNew = \[132, 42, 14, 5, 2, 1, 1\], ?sum = 0

- work(27, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], 0)

### work(27, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], 0)

Clause 7, line 35:

?round = 26, ?n = 5, ?old = \[1, 1, 2, 5, 14, 42\], ?new = \[42, 14, 5, 2, 1, 1\], ?sum = 132, ?last = 12, ?next = 27, ?more = 6, `Joined0` = \[1, 1, 2, 5, 14, 42, 132\], `Joined1` = \[1, 1, 2, 5, 14, 42, 132\]

- work(26, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 132)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 27 = 26 + 1
- 27 \<= 200
- ?n must be a number
- 6 = 5 + 1
- ?last must be a number or a date
- 6 \<= 12
- \[1, 1, 2, 5, 14, 42, 132\] = (...\[1, 1, 2, 5, 14, 42\], 132)
- \[1, 1, 2, 5, 14, 42, 132\] = (...\[1, 1, 2, 5, 14, 42\], 132)

### work(26, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 132)

Clause 6, line 28:

?round = 25, ?n = 5, ?old = \[1, 1, 2, 5, 14, 42\], ?new = \[42, 14, 5, 2, 1, 1\], ?a = 42, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 90, ?next = 26, ?sum = 132

- work(25, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[42\], \[1\], 90)
- ?round must be a whole number, because it counts
- ?round must be a number
- 26 = 25 + 1
- 26 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 132 = 90 + 42 \* 1

### work(25, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[42\], \[1\], 90)

Clause 6, line 28:

?round = 24, ?n = 5, ?old = \[1, 1, 2, 5, 14, 42\], ?new = \[42, 14, 5, 2, 1, 1\], ?a = 14, ?restOld = \[42\], ?b = 1, ?restNew = \[1\], ?before = 76, ?next = 25, ?sum = 90

- work(24, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[14, 42\], \[1, 1\], 76)
- ?round must be a whole number, because it counts
- ?round must be a number
- 25 = 24 + 1
- 25 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 90 = 76 + 14 \* 1

### work(24, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[14, 42\], \[1, 1\], 76)

Clause 6, line 28:

?round = 23, ?n = 5, ?old = \[1, 1, 2, 5, 14, 42\], ?new = \[42, 14, 5, 2, 1, 1\], ?a = 5, ?restOld = \[14, 42\], ?b = 2, ?restNew = \[1, 1\], ?before = 66, ?next = 24, ?sum = 76

- work(23, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[5, 14, 42\], \[2, 1, 1\], 66)
- ?round must be a whole number, because it counts
- ?round must be a number
- 24 = 23 + 1
- 24 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 76 = 66 + 5 \* 2

### work(23, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[5, 14, 42\], \[2, 1, 1\], 66)

Clause 6, line 28:

?round = 22, ?n = 5, ?old = \[1, 1, 2, 5, 14, 42\], ?new = \[42, 14, 5, 2, 1, 1\], ?a = 2, ?restOld = \[5, 14, 42\], ?b = 5, ?restNew = \[2, 1, 1\], ?before = 56, ?next = 23, ?sum = 66

- work(22, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42\], \[5, 2, 1, 1\], 56)
- ?round must be a whole number, because it counts
- ?round must be a number
- 23 = 22 + 1
- 23 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 66 = 56 + 2 \* 5

### work(22, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42\], \[5, 2, 1, 1\], 56)

Clause 6, line 28:

?round = 21, ?n = 5, ?old = \[1, 1, 2, 5, 14, 42\], ?new = \[42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[2, 5, 14, 42\], ?b = 14, ?restNew = \[5, 2, 1, 1\], ?before = 42, ?next = 22, ?sum = 56

- work(21, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42\], \[14, 5, 2, 1, 1\], 42)
- ?round must be a whole number, because it counts
- ?round must be a number
- 22 = 21 + 1
- 22 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 56 = 42 + 1 \* 14

### work(21, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42\], \[14, 5, 2, 1, 1\], 42)

Clause 6, line 28:

?round = 20, ?n = 5, ?old = \[1, 1, 2, 5, 14, 42\], ?new = \[42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[1, 2, 5, 14, 42\], ?b = 42, ?restNew = \[14, 5, 2, 1, 1\], ?before = 0, ?next = 21, ?sum = 42

- work(20, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 21 = 20 + 1
- 21 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 42 = 0 + 1 \* 42

### question 1(7, 429)

Clause 13, line 73:

?n = 7, ?number = 429

- catalan(7, 429)

### catalan(7, 429)

Clause 8, line 44:

?round = 35, ?n = 7, ?old = \[1, 1, 2, 5, 14, 42, 132, 429\], ?number = 429, ?new = \[132, 42, 14, 5, 2, 1, 1\], ?restOld = \[1, 1, 2, 5, 14, 42, 132, 429\], ?restNew = \[429, 132, 42, 14, 5, 2, 1, 1\], ?sum = 0

- work(35, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], 0)

### work(35, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], 0)

Clause 7, line 35:

?round = 34, ?n = 6, ?old = \[1, 1, 2, 5, 14, 42, 132\], ?new = \[132, 42, 14, 5, 2, 1, 1\], ?sum = 429, ?last = 12, ?next = 35, ?more = 7, `Joined0` = \[1, 1, 2, 5, 14, 42, 132, 429\], `Joined1` = \[1, 1, 2, 5, 14, 42, 132, 429\]

- work(34, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 429)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 35 = 34 + 1
- 35 \<= 200
- ?n must be a number
- 7 = 6 + 1
- ?last must be a number or a date
- 7 \<= 12
- \[1, 1, 2, 5, 14, 42, 132, 429\] = (...\[1, 1, 2, 5, 14, 42, 132\], 429)
- \[1, 1, 2, 5, 14, 42, 132, 429\] = (...\[1, 1, 2, 5, 14, 42, 132\], 429)

### work(34, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 429)

Clause 6, line 28:

?round = 33, ?n = 6, ?old = \[1, 1, 2, 5, 14, 42, 132\], ?new = \[132, 42, 14, 5, 2, 1, 1\], ?a = 132, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 297, ?next = 34, ?sum = 429

- work(33, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[132\], \[1\], 297)
- ?round must be a whole number, because it counts
- ?round must be a number
- 34 = 33 + 1
- 34 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 429 = 297 + 132 \* 1

### work(33, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[132\], \[1\], 297)

Clause 6, line 28:

?round = 32, ?n = 6, ?old = \[1, 1, 2, 5, 14, 42, 132\], ?new = \[132, 42, 14, 5, 2, 1, 1\], ?a = 42, ?restOld = \[132\], ?b = 1, ?restNew = \[1\], ?before = 255, ?next = 33, ?sum = 297

- work(32, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[42, 132\], \[1, 1\], 255)
- ?round must be a whole number, because it counts
- ?round must be a number
- 33 = 32 + 1
- 33 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 297 = 255 + 42 \* 1

### work(32, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[42, 132\], \[1, 1\], 255)

Clause 6, line 28:

?round = 31, ?n = 6, ?old = \[1, 1, 2, 5, 14, 42, 132\], ?new = \[132, 42, 14, 5, 2, 1, 1\], ?a = 14, ?restOld = \[42, 132\], ?b = 2, ?restNew = \[1, 1\], ?before = 227, ?next = 32, ?sum = 255

- work(31, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132\], \[2, 1, 1\], 227)
- ?round must be a whole number, because it counts
- ?round must be a number
- 32 = 31 + 1
- 32 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 255 = 227 + 14 \* 2

### work(31, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132\], \[2, 1, 1\], 227)

Clause 6, line 28:

?round = 30, ?n = 6, ?old = \[1, 1, 2, 5, 14, 42, 132\], ?new = \[132, 42, 14, 5, 2, 1, 1\], ?a = 5, ?restOld = \[14, 42, 132\], ?b = 5, ?restNew = \[2, 1, 1\], ?before = 202, ?next = 31, ?sum = 227

- work(30, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132\], \[5, 2, 1, 1\], 202)
- ?round must be a whole number, because it counts
- ?round must be a number
- 31 = 30 + 1
- 31 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 227 = 202 + 5 \* 5

### work(30, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132\], \[5, 2, 1, 1\], 202)

Clause 6, line 28:

?round = 29, ?n = 6, ?old = \[1, 1, 2, 5, 14, 42, 132\], ?new = \[132, 42, 14, 5, 2, 1, 1\], ?a = 2, ?restOld = \[5, 14, 42, 132\], ?b = 14, ?restNew = \[5, 2, 1, 1\], ?before = 174, ?next = 30, ?sum = 202

- work(29, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132\], \[14, 5, 2, 1, 1\], 174)
- ?round must be a whole number, because it counts
- ?round must be a number
- 30 = 29 + 1
- 30 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 202 = 174 + 2 \* 14

### work(29, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132\], \[14, 5, 2, 1, 1\], 174)

Clause 6, line 28:

?round = 28, ?n = 6, ?old = \[1, 1, 2, 5, 14, 42, 132\], ?new = \[132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[2, 5, 14, 42, 132\], ?b = 42, ?restNew = \[14, 5, 2, 1, 1\], ?before = 132, ?next = 29, ?sum = 174

- work(28, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132\], \[42, 14, 5, 2, 1, 1\], 132)
- ?round must be a whole number, because it counts
- ?round must be a number
- 29 = 28 + 1
- 29 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 174 = 132 + 1 \* 42

### work(28, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132\], \[42, 14, 5, 2, 1, 1\], 132)

Clause 6, line 28:

?round = 27, ?n = 6, ?old = \[1, 1, 2, 5, 14, 42, 132\], ?new = \[132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[1, 2, 5, 14, 42, 132\], ?b = 132, ?restNew = \[42, 14, 5, 2, 1, 1\], ?before = 0, ?next = 28, ?sum = 132

- work(27, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 28 = 27 + 1
- 28 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 132 = 0 + 1 \* 132

### question 1(8, 1430)

Clause 13, line 73:

?n = 8, ?number = 1430

- catalan(8, 1430)

### catalan(8, 1430)

Clause 8, line 44:

?round = 44, ?n = 8, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?number = 1430, ?new = \[429, 132, 42, 14, 5, 2, 1, 1\], ?restOld = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?restNew = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?sum = 0

- work(44, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)

### work(44, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)

Clause 7, line 35:

?round = 43, ?n = 7, ?old = \[1, 1, 2, 5, 14, 42, 132, 429\], ?new = \[429, 132, 42, 14, 5, 2, 1, 1\], ?sum = 1430, ?last = 12, ?next = 44, ?more = 8, `Joined0` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], `Joined1` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\]

- work(43, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 1430)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 44 = 43 + 1
- 44 \<= 200
- ?n must be a number
- 8 = 7 + 1
- ?last must be a number or a date
- 8 \<= 12
- \[1, 1, 2, 5, 14, 42, 132, 429, 1430\] = (...\[1, 1, 2, 5, 14, 42, 132, 429\], 1430)
- \[1, 1, 2, 5, 14, 42, 132, 429, 1430\] = (...\[1, 1, 2, 5, 14, 42, 132, 429\], 1430)

### work(43, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 1430)

Clause 6, line 28:

?round = 42, ?n = 7, ?old = \[1, 1, 2, 5, 14, 42, 132, 429\], ?new = \[429, 132, 42, 14, 5, 2, 1, 1\], ?a = 429, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 1001, ?next = 43, ?sum = 1430

- work(42, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[429\], \[1\], 1001)
- ?round must be a whole number, because it counts
- ?round must be a number
- 43 = 42 + 1
- 43 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 1430 = 1001 + 429 \* 1

### work(42, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[429\], \[1\], 1001)

Clause 6, line 28:

?round = 41, ?n = 7, ?old = \[1, 1, 2, 5, 14, 42, 132, 429\], ?new = \[429, 132, 42, 14, 5, 2, 1, 1\], ?a = 132, ?restOld = \[429\], ?b = 1, ?restNew = \[1\], ?before = 869, ?next = 42, ?sum = 1001

- work(41, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429\], \[1, 1\], 869)
- ?round must be a whole number, because it counts
- ?round must be a number
- 42 = 41 + 1
- 42 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 1001 = 869 + 132 \* 1

### work(41, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429\], \[1, 1\], 869)

Clause 6, line 28:

?round = 40, ?n = 7, ?old = \[1, 1, 2, 5, 14, 42, 132, 429\], ?new = \[429, 132, 42, 14, 5, 2, 1, 1\], ?a = 42, ?restOld = \[132, 429\], ?b = 2, ?restNew = \[1, 1\], ?before = 785, ?next = 41, ?sum = 869

- work(40, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429\], \[2, 1, 1\], 785)
- ?round must be a whole number, because it counts
- ?round must be a number
- 41 = 40 + 1
- 41 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 869 = 785 + 42 \* 2

### work(40, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429\], \[2, 1, 1\], 785)

Clause 6, line 28:

?round = 39, ?n = 7, ?old = \[1, 1, 2, 5, 14, 42, 132, 429\], ?new = \[429, 132, 42, 14, 5, 2, 1, 1\], ?a = 14, ?restOld = \[42, 132, 429\], ?b = 5, ?restNew = \[2, 1, 1\], ?before = 715, ?next = 40, ?sum = 785

- work(39, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429\], \[5, 2, 1, 1\], 715)
- ?round must be a whole number, because it counts
- ?round must be a number
- 40 = 39 + 1
- 40 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 785 = 715 + 14 \* 5

### work(39, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429\], \[5, 2, 1, 1\], 715)

Clause 6, line 28:

?round = 38, ?n = 7, ?old = \[1, 1, 2, 5, 14, 42, 132, 429\], ?new = \[429, 132, 42, 14, 5, 2, 1, 1\], ?a = 5, ?restOld = \[14, 42, 132, 429\], ?b = 14, ?restNew = \[5, 2, 1, 1\], ?before = 645, ?next = 39, ?sum = 715

- work(38, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429\], \[14, 5, 2, 1, 1\], 645)
- ?round must be a whole number, because it counts
- ?round must be a number
- 39 = 38 + 1
- 39 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 715 = 645 + 5 \* 14

### work(38, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429\], \[14, 5, 2, 1, 1\], 645)

Clause 6, line 28:

?round = 37, ?n = 7, ?old = \[1, 1, 2, 5, 14, 42, 132, 429\], ?new = \[429, 132, 42, 14, 5, 2, 1, 1\], ?a = 2, ?restOld = \[5, 14, 42, 132, 429\], ?b = 42, ?restNew = \[14, 5, 2, 1, 1\], ?before = 561, ?next = 38, ?sum = 645

- work(37, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429\], \[42, 14, 5, 2, 1, 1\], 561)
- ?round must be a whole number, because it counts
- ?round must be a number
- 38 = 37 + 1
- 38 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 645 = 561 + 2 \* 42

### work(37, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429\], \[42, 14, 5, 2, 1, 1\], 561)

Clause 6, line 28:

?round = 36, ?n = 7, ?old = \[1, 1, 2, 5, 14, 42, 132, 429\], ?new = \[429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[2, 5, 14, 42, 132, 429\], ?b = 132, ?restNew = \[42, 14, 5, 2, 1, 1\], ?before = 429, ?next = 37, ?sum = 561

- work(36, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429\], \[132, 42, 14, 5, 2, 1, 1\], 429)
- ?round must be a whole number, because it counts
- ?round must be a number
- 37 = 36 + 1
- 37 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 561 = 429 + 1 \* 132

### work(36, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429\], \[132, 42, 14, 5, 2, 1, 1\], 429)

Clause 6, line 28:

?round = 35, ?n = 7, ?old = \[1, 1, 2, 5, 14, 42, 132, 429\], ?new = \[429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[1, 2, 5, 14, 42, 132, 429\], ?b = 429, ?restNew = \[132, 42, 14, 5, 2, 1, 1\], ?before = 0, ?next = 36, ?sum = 429

- work(35, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 36 = 35 + 1
- 36 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 429 = 0 + 1 \* 429

### question 1(9, 4862)

Clause 13, line 73:

?n = 9, ?number = 4862

- catalan(9, 4862)

### catalan(9, 4862)

Clause 8, line 44:

?round = 54, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?number = 4862, ?new = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?restOld = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?restNew = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?sum = 0

- work(54, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)

### work(54, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)

Clause 7, line 35:

?round = 53, ?n = 8, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?new = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?sum = 4862, ?last = 12, ?next = 54, ?more = 9, `Joined0` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], `Joined1` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\]

- work(53, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 4862)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 54 = 53 + 1
- 54 \<= 200
- ?n must be a number
- 9 = 8 + 1
- ?last must be a number or a date
- 9 \<= 12
- \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\] = (...\[1, 1, 2, 5, 14, 42, 132, 429, 1430\], 4862)
- \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\] = (...\[1, 1, 2, 5, 14, 42, 132, 429, 1430\], 4862)

### work(53, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 4862)

Clause 6, line 28:

?round = 52, ?n = 8, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?new = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1430, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 3432, ?next = 53, ?sum = 4862

- work(52, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430\], \[1\], 3432)
- ?round must be a whole number, because it counts
- ?round must be a number
- 53 = 52 + 1
- 53 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 4862 = 3432 + 1430 \* 1

### work(52, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430\], \[1\], 3432)

Clause 6, line 28:

?round = 51, ?n = 8, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?new = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 429, ?restOld = \[1430\], ?b = 1, ?restNew = \[1\], ?before = 3003, ?next = 52, ?sum = 3432

- work(51, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430\], \[1, 1\], 3003)
- ?round must be a whole number, because it counts
- ?round must be a number
- 52 = 51 + 1
- 52 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 3432 = 3003 + 429 \* 1

### work(51, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430\], \[1, 1\], 3003)

Clause 6, line 28:

?round = 50, ?n = 8, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?new = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 132, ?restOld = \[429, 1430\], ?b = 2, ?restNew = \[1, 1\], ?before = 2739, ?next = 51, ?sum = 3003

- work(50, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430\], \[2, 1, 1\], 2739)
- ?round must be a whole number, because it counts
- ?round must be a number
- 51 = 50 + 1
- 51 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 3003 = 2739 + 132 \* 2

### work(50, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430\], \[2, 1, 1\], 2739)

Clause 6, line 28:

?round = 49, ?n = 8, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?new = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 42, ?restOld = \[132, 429, 1430\], ?b = 5, ?restNew = \[2, 1, 1\], ?before = 2529, ?next = 50, ?sum = 2739

- work(49, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430\], \[5, 2, 1, 1\], 2529)
- ?round must be a whole number, because it counts
- ?round must be a number
- 50 = 49 + 1
- 50 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 2739 = 2529 + 42 \* 5

### work(49, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430\], \[5, 2, 1, 1\], 2529)

Clause 6, line 28:

?round = 48, ?n = 8, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?new = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 14, ?restOld = \[42, 132, 429, 1430\], ?b = 14, ?restNew = \[5, 2, 1, 1\], ?before = 2333, ?next = 49, ?sum = 2529

- work(48, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430\], \[14, 5, 2, 1, 1\], 2333)
- ?round must be a whole number, because it counts
- ?round must be a number
- 49 = 48 + 1
- 49 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 2529 = 2333 + 14 \* 14

### work(48, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430\], \[14, 5, 2, 1, 1\], 2333)

Clause 6, line 28:

?round = 47, ?n = 8, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?new = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 5, ?restOld = \[14, 42, 132, 429, 1430\], ?b = 42, ?restNew = \[14, 5, 2, 1, 1\], ?before = 2123, ?next = 48, ?sum = 2333

- work(47, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430\], \[42, 14, 5, 2, 1, 1\], 2123)
- ?round must be a whole number, because it counts
- ?round must be a number
- 48 = 47 + 1
- 48 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 2333 = 2123 + 5 \* 42

### work(47, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430\], \[42, 14, 5, 2, 1, 1\], 2123)

Clause 6, line 28:

?round = 46, ?n = 8, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?new = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 2, ?restOld = \[5, 14, 42, 132, 429, 1430\], ?b = 132, ?restNew = \[42, 14, 5, 2, 1, 1\], ?before = 1859, ?next = 47, ?sum = 2123

- work(46, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430\], \[132, 42, 14, 5, 2, 1, 1\], 1859)
- ?round must be a whole number, because it counts
- ?round must be a number
- 47 = 46 + 1
- 47 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 2123 = 1859 + 2 \* 132

### work(46, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430\], \[132, 42, 14, 5, 2, 1, 1\], 1859)

Clause 6, line 28:

?round = 45, ?n = 8, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?new = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[2, 5, 14, 42, 132, 429, 1430\], ?b = 429, ?restNew = \[132, 42, 14, 5, 2, 1, 1\], ?before = 1430, ?next = 46, ?sum = 1859

- work(45, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430\], \[429, 132, 42, 14, 5, 2, 1, 1\], 1430)
- ?round must be a whole number, because it counts
- ?round must be a number
- 46 = 45 + 1
- 46 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 1859 = 1430 + 1 \* 429

### work(45, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430\], \[429, 132, 42, 14, 5, 2, 1, 1\], 1430)

Clause 6, line 28:

?round = 44, ?n = 8, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], ?new = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[1, 2, 5, 14, 42, 132, 429, 1430\], ?b = 1430, ?restNew = \[429, 132, 42, 14, 5, 2, 1, 1\], ?before = 0, ?next = 45, ?sum = 1430

- work(44, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 45 = 44 + 1
- 45 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 1430 = 0 + 1 \* 1430

### question 1(10, 16796)

Clause 13, line 73:

?n = 10, ?number = 16796

- catalan(10, 16796)

### catalan(10, 16796)

Clause 8, line 44:

?round = 65, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?number = 16796, ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?restOld = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?restNew = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?sum = 0

- work(65, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)

### work(65, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)

Clause 7, line 35:

?round = 64, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?sum = 16796, ?last = 12, ?next = 65, ?more = 10, `Joined0` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], `Joined1` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\]

- work(64, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 16796)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 65 = 64 + 1
- 65 \<= 200
- ?n must be a number
- 10 = 9 + 1
- ?last must be a number or a date
- 10 \<= 12
- \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\] = (...\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], 16796)
- \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\] = (...\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], 16796)

### work(64, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 16796)

Clause 6, line 28:

?round = 63, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 4862, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 11934, ?next = 64, ?sum = 16796

- work(63, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862\], \[1\], 11934)
- ?round must be a whole number, because it counts
- ?round must be a number
- 64 = 63 + 1
- 64 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 16796 = 11934 + 4862 \* 1

### work(63, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862\], \[1\], 11934)

Clause 6, line 28:

?round = 62, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1430, ?restOld = \[4862\], ?b = 1, ?restNew = \[1\], ?before = 10504, ?next = 63, ?sum = 11934

- work(62, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862\], \[1, 1\], 10504)
- ?round must be a whole number, because it counts
- ?round must be a number
- 63 = 62 + 1
- 63 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 11934 = 10504 + 1430 \* 1

### work(62, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862\], \[1, 1\], 10504)

Clause 6, line 28:

?round = 61, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 429, ?restOld = \[1430, 4862\], ?b = 2, ?restNew = \[1, 1\], ?before = 9646, ?next = 62, ?sum = 10504

- work(61, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862\], \[2, 1, 1\], 9646)
- ?round must be a whole number, because it counts
- ?round must be a number
- 62 = 61 + 1
- 62 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 10504 = 9646 + 429 \* 2

### work(61, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862\], \[2, 1, 1\], 9646)

Clause 6, line 28:

?round = 60, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 132, ?restOld = \[429, 1430, 4862\], ?b = 5, ?restNew = \[2, 1, 1\], ?before = 8986, ?next = 61, ?sum = 9646

- work(60, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862\], \[5, 2, 1, 1\], 8986)
- ?round must be a whole number, because it counts
- ?round must be a number
- 61 = 60 + 1
- 61 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 9646 = 8986 + 132 \* 5

### work(60, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862\], \[5, 2, 1, 1\], 8986)

Clause 6, line 28:

?round = 59, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 42, ?restOld = \[132, 429, 1430, 4862\], ?b = 14, ?restNew = \[5, 2, 1, 1\], ?before = 8398, ?next = 60, ?sum = 8986

- work(59, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862\], \[14, 5, 2, 1, 1\], 8398)
- ?round must be a whole number, because it counts
- ?round must be a number
- 60 = 59 + 1
- 60 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 8986 = 8398 + 42 \* 14

### work(59, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862\], \[14, 5, 2, 1, 1\], 8398)

Clause 6, line 28:

?round = 58, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 14, ?restOld = \[42, 132, 429, 1430, 4862\], ?b = 42, ?restNew = \[14, 5, 2, 1, 1\], ?before = 7810, ?next = 59, ?sum = 8398

- work(58, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862\], \[42, 14, 5, 2, 1, 1\], 7810)
- ?round must be a whole number, because it counts
- ?round must be a number
- 59 = 58 + 1
- 59 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 8398 = 7810 + 14 \* 42

### work(58, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862\], \[42, 14, 5, 2, 1, 1\], 7810)

Clause 6, line 28:

?round = 57, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 5, ?restOld = \[14, 42, 132, 429, 1430, 4862\], ?b = 132, ?restNew = \[42, 14, 5, 2, 1, 1\], ?before = 7150, ?next = 58, ?sum = 7810

- work(57, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862\], \[132, 42, 14, 5, 2, 1, 1\], 7150)
- ?round must be a whole number, because it counts
- ?round must be a number
- 58 = 57 + 1
- 58 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 7810 = 7150 + 5 \* 132

### work(57, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862\], \[132, 42, 14, 5, 2, 1, 1\], 7150)

Clause 6, line 28:

?round = 56, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 2, ?restOld = \[5, 14, 42, 132, 429, 1430, 4862\], ?b = 429, ?restNew = \[132, 42, 14, 5, 2, 1, 1\], ?before = 6292, ?next = 57, ?sum = 7150

- work(56, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862\], \[429, 132, 42, 14, 5, 2, 1, 1\], 6292)
- ?round must be a whole number, because it counts
- ?round must be a number
- 57 = 56 + 1
- 57 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 7150 = 6292 + 2 \* 429

### work(56, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862\], \[429, 132, 42, 14, 5, 2, 1, 1\], 6292)

Clause 6, line 28:

?round = 55, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[2, 5, 14, 42, 132, 429, 1430, 4862\], ?b = 1430, ?restNew = \[429, 132, 42, 14, 5, 2, 1, 1\], ?before = 4862, ?next = 56, ?sum = 6292

- work(55, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 4862)
- ?round must be a whole number, because it counts
- ?round must be a number
- 56 = 55 + 1
- 56 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 6292 = 4862 + 1 \* 1430

### work(55, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 4862)

Clause 6, line 28:

?round = 54, ?n = 9, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?new = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?b = 4862, ?restNew = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?before = 0, ?next = 55, ?sum = 4862

- work(54, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 55 = 54 + 1
- 55 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 4862 = 0 + 1 \* 4862

### question 1(11, 58786)

Clause 13, line 73:

?n = 11, ?number = 58786

- catalan(11, 58786)

### catalan(11, 58786)

Clause 8, line 44:

?round = 77, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?number = 58786, ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?restOld = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?restNew = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?sum = 0

- work(77, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)

### work(77, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)

Clause 7, line 35:

?round = 76, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?sum = 58786, ?last = 12, ?next = 77, ?more = 11, `Joined0` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], `Joined1` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\]

- work(76, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 58786)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 77 = 76 + 1
- 77 \<= 200
- ?n must be a number
- 11 = 10 + 1
- ?last must be a number or a date
- 11 \<= 12
- \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\] = (...\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], 58786)
- \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\] = (...\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], 58786)

### work(76, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 58786)

Clause 6, line 28:

?round = 75, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 16796, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 41990, ?next = 76, ?sum = 58786

- work(75, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796\], \[1\], 41990)
- ?round must be a whole number, because it counts
- ?round must be a number
- 76 = 75 + 1
- 76 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 58786 = 41990 + 16796 \* 1

### work(75, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796\], \[1\], 41990)

Clause 6, line 28:

?round = 74, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 4862, ?restOld = \[16796\], ?b = 1, ?restNew = \[1\], ?before = 37128, ?next = 75, ?sum = 41990

- work(74, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796\], \[1, 1\], 37128)
- ?round must be a whole number, because it counts
- ?round must be a number
- 75 = 74 + 1
- 75 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 41990 = 37128 + 4862 \* 1

### work(74, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796\], \[1, 1\], 37128)

Clause 6, line 28:

?round = 73, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1430, ?restOld = \[4862, 16796\], ?b = 2, ?restNew = \[1, 1\], ?before = 34268, ?next = 74, ?sum = 37128

- work(73, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796\], \[2, 1, 1\], 34268)
- ?round must be a whole number, because it counts
- ?round must be a number
- 74 = 73 + 1
- 74 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 37128 = 34268 + 1430 \* 2

### work(73, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796\], \[2, 1, 1\], 34268)

Clause 6, line 28:

?round = 72, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 429, ?restOld = \[1430, 4862, 16796\], ?b = 5, ?restNew = \[2, 1, 1\], ?before = 32123, ?next = 73, ?sum = 34268

- work(72, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796\], \[5, 2, 1, 1\], 32123)
- ?round must be a whole number, because it counts
- ?round must be a number
- 73 = 72 + 1
- 73 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 34268 = 32123 + 429 \* 5

### work(72, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796\], \[5, 2, 1, 1\], 32123)

Clause 6, line 28:

?round = 71, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 132, ?restOld = \[429, 1430, 4862, 16796\], ?b = 14, ?restNew = \[5, 2, 1, 1\], ?before = 30275, ?next = 72, ?sum = 32123

- work(71, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796\], \[14, 5, 2, 1, 1\], 30275)
- ?round must be a whole number, because it counts
- ?round must be a number
- 72 = 71 + 1
- 72 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 32123 = 30275 + 132 \* 14

### work(71, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796\], \[14, 5, 2, 1, 1\], 30275)

Clause 6, line 28:

?round = 70, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 42, ?restOld = \[132, 429, 1430, 4862, 16796\], ?b = 42, ?restNew = \[14, 5, 2, 1, 1\], ?before = 28511, ?next = 71, ?sum = 30275

- work(70, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796\], \[42, 14, 5, 2, 1, 1\], 28511)
- ?round must be a whole number, because it counts
- ?round must be a number
- 71 = 70 + 1
- 71 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 30275 = 28511 + 42 \* 42

### work(70, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796\], \[42, 14, 5, 2, 1, 1\], 28511)

Clause 6, line 28:

?round = 69, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 14, ?restOld = \[42, 132, 429, 1430, 4862, 16796\], ?b = 132, ?restNew = \[42, 14, 5, 2, 1, 1\], ?before = 26663, ?next = 70, ?sum = 28511

- work(69, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796\], \[132, 42, 14, 5, 2, 1, 1\], 26663)
- ?round must be a whole number, because it counts
- ?round must be a number
- 70 = 69 + 1
- 70 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 28511 = 26663 + 14 \* 132

### work(69, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796\], \[132, 42, 14, 5, 2, 1, 1\], 26663)

Clause 6, line 28:

?round = 68, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 5, ?restOld = \[14, 42, 132, 429, 1430, 4862, 16796\], ?b = 429, ?restNew = \[132, 42, 14, 5, 2, 1, 1\], ?before = 24518, ?next = 69, ?sum = 26663

- work(68, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796\], \[429, 132, 42, 14, 5, 2, 1, 1\], 24518)
- ?round must be a whole number, because it counts
- ?round must be a number
- 69 = 68 + 1
- 69 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 26663 = 24518 + 5 \* 429

### work(68, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796\], \[429, 132, 42, 14, 5, 2, 1, 1\], 24518)

Clause 6, line 28:

?round = 67, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 2, ?restOld = \[5, 14, 42, 132, 429, 1430, 4862, 16796\], ?b = 1430, ?restNew = \[429, 132, 42, 14, 5, 2, 1, 1\], ?before = 21658, ?next = 68, ?sum = 24518

- work(67, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 21658)
- ?round must be a whole number, because it counts
- ?round must be a number
- 68 = 67 + 1
- 68 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 24518 = 21658 + 2 \* 1430

### work(67, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 21658)

Clause 6, line 28:

?round = 66, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?b = 4862, ?restNew = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?before = 16796, ?next = 67, ?sum = 21658

- work(66, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 16796)
- ?round must be a whole number, because it counts
- ?round must be a number
- 67 = 66 + 1
- 67 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 21658 = 16796 + 1 \* 4862

### work(66, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 16796)

Clause 6, line 28:

?round = 65, ?n = 10, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?new = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], ?b = 16796, ?restNew = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?before = 0, ?next = 66, ?sum = 16796

- work(65, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 66 = 65 + 1
- 66 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 16796 = 0 + 1 \* 16796

### question 1(12, 208012)

Clause 13, line 73:

?n = 12, ?number = 208012

- catalan(12, 208012)

### catalan(12, 208012)

Clause 8, line 44:

?round = 90, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?number = 208012, ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?restOld = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?restNew = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?sum = 0

- work(90, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)

### work(90, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)

Clause 7, line 35:

?round = 89, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?sum = 208012, ?last = 12, ?next = 90, ?more = 12, `Joined0` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], `Joined1` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\]

- work(89, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 208012)
- last(12)
- ?round must be a whole number, because it counts
- ?round must be a number
- 90 = 89 + 1
- 90 \<= 200
- ?n must be a number
- 12 = 11 + 1
- ?last must be a number or a date
- 12 \<= 12
- \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\] = (...\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], 208012)
- \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\] = (...\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], 208012)

### work(89, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 208012)

Clause 6, line 28:

?round = 88, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 58786, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 149226, ?next = 89, ?sum = 208012

- work(88, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[58786\], \[1\], 149226)
- ?round must be a whole number, because it counts
- ?round must be a number
- 89 = 88 + 1
- 89 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 208012 = 149226 + 58786 \* 1

### work(88, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[58786\], \[1\], 149226)

Clause 6, line 28:

?round = 87, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 16796, ?restOld = \[58786\], ?b = 1, ?restNew = \[1\], ?before = 132430, ?next = 88, ?sum = 149226

- work(87, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796, 58786\], \[1, 1\], 132430)
- ?round must be a whole number, because it counts
- ?round must be a number
- 88 = 87 + 1
- 88 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 149226 = 132430 + 16796 \* 1

### work(87, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796, 58786\], \[1, 1\], 132430)

Clause 6, line 28:

?round = 86, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 4862, ?restOld = \[16796, 58786\], ?b = 2, ?restNew = \[1, 1\], ?before = 122706, ?next = 87, ?sum = 132430

- work(86, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796, 58786\], \[2, 1, 1\], 122706)
- ?round must be a whole number, because it counts
- ?round must be a number
- 87 = 86 + 1
- 87 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 132430 = 122706 + 4862 \* 2

### work(86, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796, 58786\], \[2, 1, 1\], 122706)

Clause 6, line 28:

?round = 85, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1430, ?restOld = \[4862, 16796, 58786\], ?b = 5, ?restNew = \[2, 1, 1\], ?before = 115556, ?next = 86, ?sum = 122706

- work(85, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796, 58786\], \[5, 2, 1, 1\], 115556)
- ?round must be a whole number, because it counts
- ?round must be a number
- 86 = 85 + 1
- 86 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 122706 = 115556 + 1430 \* 5

### work(85, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796, 58786\], \[5, 2, 1, 1\], 115556)

Clause 6, line 28:

?round = 84, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 429, ?restOld = \[1430, 4862, 16796, 58786\], ?b = 14, ?restNew = \[5, 2, 1, 1\], ?before = 109550, ?next = 85, ?sum = 115556

- work(84, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796, 58786\], \[14, 5, 2, 1, 1\], 109550)
- ?round must be a whole number, because it counts
- ?round must be a number
- 85 = 84 + 1
- 85 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 115556 = 109550 + 429 \* 14

### work(84, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796, 58786\], \[14, 5, 2, 1, 1\], 109550)

Clause 6, line 28:

?round = 83, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 132, ?restOld = \[429, 1430, 4862, 16796, 58786\], ?b = 42, ?restNew = \[14, 5, 2, 1, 1\], ?before = 104006, ?next = 84, ?sum = 109550

- work(83, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796, 58786\], \[42, 14, 5, 2, 1, 1\], 104006)
- ?round must be a whole number, because it counts
- ?round must be a number
- 84 = 83 + 1
- 84 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 109550 = 104006 + 132 \* 42

### work(83, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796, 58786\], \[42, 14, 5, 2, 1, 1\], 104006)

Clause 6, line 28:

?round = 82, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 42, ?restOld = \[132, 429, 1430, 4862, 16796, 58786\], ?b = 132, ?restNew = \[42, 14, 5, 2, 1, 1\], ?before = 98462, ?next = 83, ?sum = 104006

- work(82, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796, 58786\], \[132, 42, 14, 5, 2, 1, 1\], 98462)
- ?round must be a whole number, because it counts
- ?round must be a number
- 83 = 82 + 1
- 83 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 104006 = 98462 + 42 \* 132

### work(82, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796, 58786\], \[132, 42, 14, 5, 2, 1, 1\], 98462)

Clause 6, line 28:

?round = 81, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 14, ?restOld = \[42, 132, 429, 1430, 4862, 16796, 58786\], ?b = 429, ?restNew = \[132, 42, 14, 5, 2, 1, 1\], ?before = 92456, ?next = 82, ?sum = 98462

- work(81, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[429, 132, 42, 14, 5, 2, 1, 1\], 92456)
- ?round must be a whole number, because it counts
- ?round must be a number
- 82 = 81 + 1
- 82 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 98462 = 92456 + 14 \* 429

### work(81, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[429, 132, 42, 14, 5, 2, 1, 1\], 92456)

Clause 6, line 28:

?round = 80, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 5, ?restOld = \[14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?b = 1430, ?restNew = \[429, 132, 42, 14, 5, 2, 1, 1\], ?before = 85306, ?next = 81, ?sum = 92456

- work(80, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 85306)
- ?round must be a whole number, because it counts
- ?round must be a number
- 81 = 80 + 1
- 81 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 92456 = 85306 + 5 \* 1430

### work(80, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 85306)

Clause 6, line 28:

?round = 79, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 2, ?restOld = \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?b = 4862, ?restNew = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?before = 75582, ?next = 80, ?sum = 85306

- work(79, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 75582)
- ?round must be a whole number, because it counts
- ?round must be a number
- 80 = 79 + 1
- 80 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 85306 = 75582 + 2 \* 4862

### work(79, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 75582)

Clause 6, line 28:

?round = 78, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?b = 16796, ?restNew = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?before = 58786, ?next = 79, ?sum = 75582

- work(78, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 58786)
- ?round must be a whole number, because it counts
- ?round must be a number
- 79 = 78 + 1
- 79 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 75582 = 58786 + 1 \* 16796

### work(78, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 58786)

Clause 6, line 28:

?round = 77, ?n = 11, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?new = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], ?b = 58786, ?restNew = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?before = 0, ?next = 78, ?sum = 58786

- work(77, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 78 = 77 + 1
- 78 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 58786 = 0 + 1 \* 58786

### work(91, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 208012)

Clause 6, line 28:

?round = 90, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?b = 208012, ?restNew = \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?before = 0, ?next = 91, ?sum = 208012

- work(90, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- ?round must be a whole number, because it counts
- ?round must be a number
- 91 = 90 + 1
- 91 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 208012 = 0 + 1 \* 208012

### work(92, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 266798)

Clause 6, line 28:

?round = 91, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1, ?restOld = \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?b = 58786, ?restNew = \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?before = 208012, ?next = 92, ?sum = 266798

- work(91, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 208012)
- ?round must be a whole number, because it counts
- ?round must be a number
- 92 = 91 + 1
- 92 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 266798 = 208012 + 1 \* 58786

### work(93, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 300390)

Clause 6, line 28:

?round = 92, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 2, ?restOld = \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?b = 16796, ?restNew = \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?before = 266798, ?next = 93, ?sum = 300390

- work(92, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 266798)
- ?round must be a whole number, because it counts
- ?round must be a number
- 93 = 92 + 1
- 93 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 300390 = 266798 + 2 \* 16796

### work(94, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 324700)

Clause 6, line 28:

?round = 93, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 5, ?restOld = \[14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?b = 4862, ?restNew = \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?before = 300390, ?next = 94, ?sum = 324700

- work(93, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 300390)
- ?round must be a whole number, because it counts
- ?round must be a number
- 94 = 93 + 1
- 94 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 324700 = 300390 + 5 \* 4862

### work(95, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[429, 132, 42, 14, 5, 2, 1, 1\], 344720)

Clause 6, line 28:

?round = 94, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 14, ?restOld = \[42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?b = 1430, ?restNew = \[429, 132, 42, 14, 5, 2, 1, 1\], ?before = 324700, ?next = 95, ?sum = 344720

- work(94, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 324700)
- ?round must be a whole number, because it counts
- ?round must be a number
- 95 = 94 + 1
- 95 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 344720 = 324700 + 14 \* 1430

### work(96, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796, 58786, 208012\], \[132, 42, 14, 5, 2, 1, 1\], 362738)

Clause 6, line 28:

?round = 95, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 42, ?restOld = \[132, 429, 1430, 4862, 16796, 58786, 208012\], ?b = 429, ?restNew = \[132, 42, 14, 5, 2, 1, 1\], ?before = 344720, ?next = 96, ?sum = 362738

- work(95, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[429, 132, 42, 14, 5, 2, 1, 1\], 344720)
- ?round must be a whole number, because it counts
- ?round must be a number
- 96 = 95 + 1
- 96 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 362738 = 344720 + 42 \* 429

### work(97, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796, 58786, 208012\], \[42, 14, 5, 2, 1, 1\], 380162)

Clause 6, line 28:

?round = 96, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 132, ?restOld = \[429, 1430, 4862, 16796, 58786, 208012\], ?b = 132, ?restNew = \[42, 14, 5, 2, 1, 1\], ?before = 362738, ?next = 97, ?sum = 380162

- work(96, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796, 58786, 208012\], \[132, 42, 14, 5, 2, 1, 1\], 362738)
- ?round must be a whole number, because it counts
- ?round must be a number
- 97 = 96 + 1
- 97 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 380162 = 362738 + 132 \* 132

### work(98, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796, 58786, 208012\], \[14, 5, 2, 1, 1\], 398180)

Clause 6, line 28:

?round = 97, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 429, ?restOld = \[1430, 4862, 16796, 58786, 208012\], ?b = 42, ?restNew = \[14, 5, 2, 1, 1\], ?before = 380162, ?next = 98, ?sum = 398180

- work(97, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796, 58786, 208012\], \[42, 14, 5, 2, 1, 1\], 380162)
- ?round must be a whole number, because it counts
- ?round must be a number
- 98 = 97 + 1
- 98 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 398180 = 380162 + 429 \* 42

### work(99, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796, 58786, 208012\], \[5, 2, 1, 1\], 418200)

Clause 6, line 28:

?round = 98, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 1430, ?restOld = \[4862, 16796, 58786, 208012\], ?b = 14, ?restNew = \[5, 2, 1, 1\], ?before = 398180, ?next = 99, ?sum = 418200

- work(98, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796, 58786, 208012\], \[14, 5, 2, 1, 1\], 398180)
- ?round must be a whole number, because it counts
- ?round must be a number
- 99 = 98 + 1
- 99 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 418200 = 398180 + 1430 \* 14

### work(100, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796, 58786, 208012\], \[2, 1, 1\], 442510)

Clause 6, line 28:

?round = 99, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 4862, ?restOld = \[16796, 58786, 208012\], ?b = 5, ?restNew = \[2, 1, 1\], ?before = 418200, ?next = 100, ?sum = 442510

- work(99, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796, 58786, 208012\], \[5, 2, 1, 1\], 418200)
- ?round must be a whole number, because it counts
- ?round must be a number
- 100 = 99 + 1
- 100 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 442510 = 418200 + 4862 \* 5

### work(101, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[58786, 208012\], \[1, 1\], 476102)

Clause 6, line 28:

?round = 100, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 16796, ?restOld = \[58786, 208012\], ?b = 2, ?restNew = \[1, 1\], ?before = 442510, ?next = 101, ?sum = 476102

- work(100, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796, 58786, 208012\], \[2, 1, 1\], 442510)
- ?round must be a whole number, because it counts
- ?round must be a number
- 101 = 100 + 1
- 101 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 476102 = 442510 + 16796 \* 2

### work(102, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[208012\], \[1\], 534888)

Clause 6, line 28:

?round = 101, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 58786, ?restOld = \[208012\], ?b = 1, ?restNew = \[1\], ?before = 476102, ?next = 102, ?sum = 534888

- work(101, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[58786, 208012\], \[1, 1\], 476102)
- ?round must be a whole number, because it counts
- ?round must be a number
- 102 = 101 + 1
- 102 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 534888 = 476102 + 58786 \* 1

### work(103, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 742900)

Clause 6, line 28:

?round = 102, ?n = 12, ?old = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], ?new = \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], ?a = 208012, ?restOld = "\[\]", ?b = 1, ?restNew = "\[\]", ?before = 534888, ?next = 103, ?sum = 742900

- work(102, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[208012\], \[1\], 534888)
- ?round must be a whole number, because it counts
- ?round must be a number
- 103 = 102 + 1
- 103 \<= 200
- ?before must be a number
- ?a must be a number
- ?b must be a number
- 742900 = 534888 + 208012 \* 1

### question 2(polygon with 6 sides, 14)

Clause 15, line 74:

?what = polygon with 6 sides, ?number = 14

- ways(polygon with 6 sides, 14)

### ways(polygon with 6 sides, 14)

Clause 10, line 57:

?what = polygon with 6 sides, ?n = 4, ?number = 14

- asked(polygon with 6 sides, 4)
- catalan(4, 14)

### question 2(product of 13 factors, 208012)

Clause 15, line 74:

?what = product of 13 factors, ?number = 208012

- ways(product of 13 factors, 208012)

### ways(product of 13 factors, 208012)

Clause 10, line 57:

?what = product of 13 factors, ?n = 12, ?number = 208012

- asked(product of 13 factors, 12)
- catalan(12, 208012)

### question 2(polygon with 14 sides, 208012)

Clause 15, line 74:

?what = polygon with 14 sides, ?number = 208012

- ways(polygon with 14 sides, 208012)

### ways(polygon with 14 sides, 208012)

Clause 10, line 57:

?what = polygon with 14 sides, ?n = 12, ?number = 208012

- asked(polygon with 14 sides, 12)
- catalan(12, 208012)

### question 3(6918)

Clause 17, line 75:

?sum = 6918

- together(6918)

### together(6918)

Clause 12, line 67:

?number = ?A, ?n = ?B, `List0` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?sum = 6918

- every ?A for early(?B, ?A), ?number must be a number: \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\]
- 6918 = sum(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\])

### 6918 = sum(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\])

Clause 200:

`L` = \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], `N` = 6918

- md:added(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], 0, none, 6918)

### early(0, 1)

Clause 11, line 62:

?n = 0, ?number = 1

- catalan(0, 1)
- ?n must be a number or a date
- 0 \< 10

### early(1, 1)

Clause 11, line 62:

?n = 1, ?number = 1

- catalan(1, 1)
- ?n must be a number or a date
- 1 \< 10

### early(2, 2)

Clause 11, line 62:

?n = 2, ?number = 2

- catalan(2, 2)
- ?n must be a number or a date
- 2 \< 10

### early(3, 5)

Clause 11, line 62:

?n = 3, ?number = 5

- catalan(3, 5)
- ?n must be a number or a date
- 3 \< 10

### early(4, 14)

Clause 11, line 62:

?n = 4, ?number = 14

- catalan(4, 14)
- ?n must be a number or a date
- 4 \< 10

### early(5, 42)

Clause 11, line 62:

?n = 5, ?number = 42

- catalan(5, 42)
- ?n must be a number or a date
- 5 \< 10

### early(6, 132)

Clause 11, line 62:

?n = 6, ?number = 132

- catalan(6, 132)
- ?n must be a number or a date
- 6 \< 10

### early(7, 429)

Clause 11, line 62:

?n = 7, ?number = 429

- catalan(7, 429)
- ?n must be a number or a date
- 7 \< 10

### early(8, 1430)

Clause 11, line 62:

?n = 8, ?number = 1430

- catalan(8, 1430)
- ?n must be a number or a date
- 8 \< 10

### early(9, 4862)

Clause 11, line 62:

?n = 9, ?number = 4862

- catalan(9, 4862)
- ?n must be a number or a date
- 9 \< 10

### check 1 holds(0, 1)

Clause 19, line 81:

?n = 0, ?number = 1, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(0, 1)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 0 \<= 12
- every "\[\]" for wrong(0): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(1, 1)

Clause 19, line 81:

?n = 1, ?number = 1, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(1, 1)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 1 \<= 12
- every "\[\]" for wrong(1): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(2, 2)

Clause 19, line 81:

?n = 2, ?number = 2, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(2, 2)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 2 \<= 12
- every "\[\]" for wrong(2): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(3, 5)

Clause 19, line 81:

?n = 3, ?number = 5, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(3, 5)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 3 \<= 12
- every "\[\]" for wrong(3): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(4, 14)

Clause 19, line 81:

?n = 4, ?number = 14, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(4, 14)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 4 \<= 12
- every "\[\]" for wrong(4): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(5, 42)

Clause 19, line 81:

?n = 5, ?number = 42, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(5, 42)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 5 \<= 12
- every "\[\]" for wrong(5): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(6, 132)

Clause 19, line 81:

?n = 6, ?number = 132, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(6, 132)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 6 \<= 12
- every "\[\]" for wrong(6): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(7, 429)

Clause 19, line 81:

?n = 7, ?number = 429, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(7, 429)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 7 \<= 12
- every "\[\]" for wrong(7): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(8, 1430)

Clause 19, line 81:

?n = 8, ?number = 1430, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(8, 1430)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 8 \<= 12
- every "\[\]" for wrong(8): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(9, 4862)

Clause 19, line 81:

?n = 9, ?number = 4862, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(9, 4862)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 9 \<= 12
- every "\[\]" for wrong(9): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(10, 16796)

Clause 19, line 81:

?n = 10, ?number = 16796, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(10, 16796)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 10 \<= 12
- every "\[\]" for wrong(10): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(11, 58786)

Clause 19, line 81:

?n = 11, ?number = 58786, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(11, 58786)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 11 \<= 12
- every "\[\]" for wrong(11): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(12, 208012)

Clause 19, line 81:

?n = 12, ?number = 208012, ?last = 12, `List0` = "\[\]", `Total0` = 0

- catalan(12, 208012)
- last(12)
- ?n must be a number or a date
- ?last must be a number or a date
- 12 \<= 12
- every "\[\]" for wrong(12): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?C, ?D)

- question 1(0, 1)
- question 1(1, 1)
- question 1(2, 2)
- question 1(3, 5)
- question 1(4, 14)
- question 1(5, 42)
- question 1(6, 132)
- question 1(7, 429)
- question 1(8, 1430)
- question 1(9, 4862)
- question 1(10, 16796)
- question 1(11, 58786)
- question 1(12, 208012)

### catalan(?C, ?D)

- catalan(0, 1)
- catalan(1, 1)
- catalan(2, 2)
- catalan(3, 5)
- catalan(4, 14)
- catalan(5, 42)
- catalan(6, 132)
- catalan(7, 429)
- catalan(8, 1430)
- catalan(9, 4862)
- catalan(10, 16796)
- catalan(11, 58786)
- catalan(12, 208012)

### work(?C, ?D, ?E, ?F, ?G, ?H, ?I)

- work(0, 0, \[1\], \[1\], \[1\], \[1\], 0)
- work(1, 0, \[1\], \[1\], "\[\]", "\[\]", 1)
- work(2, 1, \[1, 1\], \[1, 1\], \[1, 1\], \[1, 1\], 0)
- work(3, 1, \[1, 1\], \[1, 1\], \[1\], \[1\], 1)
- work(4, 1, \[1, 1\], \[1, 1\], "\[\]", "\[\]", 2)
- work(5, 2, \[1, 1, 2\], \[2, 1, 1\], \[1, 1, 2\], \[2, 1, 1\], 0)
- work(6, 2, \[1, 1, 2\], \[2, 1, 1\], \[1, 2\], \[1, 1\], 2)
- work(7, 2, \[1, 1, 2\], \[2, 1, 1\], \[2\], \[1\], 3)
- work(8, 2, \[1, 1, 2\], \[2, 1, 1\], "\[\]", "\[\]", 5)
- work(9, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[1, 1, 2, 5\], \[5, 2, 1, 1\], 0)
- work(10, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[1, 2, 5\], \[2, 1, 1\], 5)
- work(11, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[2, 5\], \[1, 1\], 7)
- work(12, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[5\], \[1\], 9)
- work(13, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], "\[\]", "\[\]", 14)
- work(14, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], 0)
- work(15, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[1, 2, 5, 14\], \[5, 2, 1, 1\], 14)
- work(16, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[2, 5, 14\], \[2, 1, 1\], 19)
- work(17, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[5, 14\], \[1, 1\], 23)
- work(18, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[14\], \[1\], 28)
- work(19, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], "\[\]", "\[\]", 42)
- work(20, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], 0)
- work(21, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42\], \[14, 5, 2, 1, 1\], 42)
- work(22, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42\], \[5, 2, 1, 1\], 56)
- work(23, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[5, 14, 42\], \[2, 1, 1\], 66)
- work(24, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[14, 42\], \[1, 1\], 76)
- work(25, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[42\], \[1\], 90)
- work(26, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 132)
- work(27, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], 0)
- work(28, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132\], \[42, 14, 5, 2, 1, 1\], 132)
- work(29, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132\], \[14, 5, 2, 1, 1\], 174)
- work(30, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132\], \[5, 2, 1, 1\], 202)
- work(31, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132\], \[2, 1, 1\], 227)
- work(32, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[42, 132\], \[1, 1\], 255)
- work(33, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[132\], \[1\], 297)
- work(34, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 429)
- work(35, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(36, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429\], \[132, 42, 14, 5, 2, 1, 1\], 429)
- work(37, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429\], \[42, 14, 5, 2, 1, 1\], 561)
- work(38, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429\], \[14, 5, 2, 1, 1\], 645)
- work(39, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429\], \[5, 2, 1, 1\], 715)
- work(40, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429\], \[2, 1, 1\], 785)
- work(41, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429\], \[1, 1\], 869)
- work(42, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[429\], \[1\], 1001)
- work(43, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 1430)
- work(44, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(45, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430\], \[429, 132, 42, 14, 5, 2, 1, 1\], 1430)
- work(46, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430\], \[132, 42, 14, 5, 2, 1, 1\], 1859)
- work(47, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430\], \[42, 14, 5, 2, 1, 1\], 2123)
- work(48, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430\], \[14, 5, 2, 1, 1\], 2333)
- work(49, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430\], \[5, 2, 1, 1\], 2529)
- work(50, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430\], \[2, 1, 1\], 2739)
- work(51, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430\], \[1, 1\], 3003)
- work(52, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430\], \[1\], 3432)
- work(53, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 4862)
- work(54, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(55, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 4862)
- work(56, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862\], \[429, 132, 42, 14, 5, 2, 1, 1\], 6292)
- work(57, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862\], \[132, 42, 14, 5, 2, 1, 1\], 7150)
- work(58, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862\], \[42, 14, 5, 2, 1, 1\], 7810)
- work(59, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862\], \[14, 5, 2, 1, 1\], 8398)
- work(60, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862\], \[5, 2, 1, 1\], 8986)
- work(61, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862\], \[2, 1, 1\], 9646)
- work(62, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862\], \[1, 1\], 10504)
- work(63, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862\], \[1\], 11934)
- work(64, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 16796)
- work(65, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(66, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 16796)
- work(67, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 21658)
- work(68, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796\], \[429, 132, 42, 14, 5, 2, 1, 1\], 24518)
- work(69, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796\], \[132, 42, 14, 5, 2, 1, 1\], 26663)
- work(70, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796\], \[42, 14, 5, 2, 1, 1\], 28511)
- work(71, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796\], \[14, 5, 2, 1, 1\], 30275)
- work(72, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796\], \[5, 2, 1, 1\], 32123)
- work(73, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796\], \[2, 1, 1\], 34268)
- work(74, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796\], \[1, 1\], 37128)
- work(75, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796\], \[1\], 41990)
- work(76, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 58786)
- work(77, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(78, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 58786)
- work(79, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 75582)
- work(80, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 85306)
- work(81, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[429, 132, 42, 14, 5, 2, 1, 1\], 92456)
- work(82, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796, 58786\], \[132, 42, 14, 5, 2, 1, 1\], 98462)
- work(83, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796, 58786\], \[42, 14, 5, 2, 1, 1\], 104006)
- work(84, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796, 58786\], \[14, 5, 2, 1, 1\], 109550)
- work(85, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796, 58786\], \[5, 2, 1, 1\], 115556)
- work(86, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796, 58786\], \[2, 1, 1\], 122706)
- work(87, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796, 58786\], \[1, 1\], 132430)
- work(88, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[58786\], \[1\], 149226)
- work(89, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 208012)
- work(90, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(91, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 208012)
- work(92, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 266798)
- work(93, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 300390)
- work(94, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 324700)
- work(95, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[429, 132, 42, 14, 5, 2, 1, 1\], 344720)
- work(96, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796, 58786, 208012\], \[132, 42, 14, 5, 2, 1, 1\], 362738)
- work(97, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796, 58786, 208012\], \[42, 14, 5, 2, 1, 1\], 380162)
- work(98, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796, 58786, 208012\], \[14, 5, 2, 1, 1\], 398180)
- work(99, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796, 58786, 208012\], \[5, 2, 1, 1\], 418200)
- work(100, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796, 58786, 208012\], \[2, 1, 1\], 442510)
- work(101, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[58786, 208012\], \[1, 1\], 476102)
- work(102, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[208012\], \[1\], 534888)
- work(103, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 742900)

### question 2(?C, ?D)

- question 2(polygon with 6 sides, 14)
- question 2(product of 13 factors, 208012)
- question 2(polygon with 14 sides, 208012)

### ways(?C, ?D)

- ways(polygon with 6 sides, 14)
- ways(product of 13 factors, 208012)
- ways(polygon with 14 sides, 208012)

### question 3(?C)

- question 3(6918)

### together(?C)

- together(6918)

### early(?C, ?D)

- early(0, 1)
- early(1, 1)
- early(2, 2)
- early(3, 5)
- early(4, 14)
- early(5, 42)
- early(6, 132)
- early(7, 429)
- early(8, 1430)
- early(9, 4862)

### check 1 holds(?C, ?D)

- check 1 holds(0, 1)
- check 1 holds(1, 1)
- check 1 holds(2, 2)
- check 1 holds(3, 5)
- check 1 holds(4, 14)
- check 1 holds(5, 42)
- check 1 holds(6, 132)
- check 1 holds(7, 429)
- check 1 holds(8, 1430)
- check 1 holds(9, 4862)
- check 1 holds(10, 16796)
- check 1 holds(11, 58786)
- check 1 holds(12, 208012)

### wrong(?C)

No answers.

### check 1 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(0, 1)
- question 1(1, 1)
- question 1(2, 2)
- question 1(3, 5)
- question 1(4, 14)
- question 1(5, 42)
- question 1(6, 132)
- question 1(7, 429)
- question 1(8, 1430)
- question 1(9, 4862)
- question 1(10, 16796)
- question 1(11, 58786)
- question 1(12, 208012)

### catalan(?C, ?D)

- catalan(0, 1)
- catalan(1, 1)
- catalan(2, 2)
- catalan(3, 5)
- catalan(4, 14)
- catalan(5, 42)
- catalan(6, 132)
- catalan(7, 429)
- catalan(8, 1430)
- catalan(9, 4862)
- catalan(10, 16796)
- catalan(11, 58786)
- catalan(12, 208012)

### work(?E, ?F, ?G, `[H, ...I]`, ?J, ?K, ?L)

- work(0, 0, \[1\], \[1\], \[1\], \[1\], 0)
- work(1, 0, \[1\], \[1\], "\[\]", "\[\]", 1)
- work(2, 1, \[1, 1\], \[1, 1\], \[1, 1\], \[1, 1\], 0)
- work(3, 1, \[1, 1\], \[1, 1\], \[1\], \[1\], 1)
- work(4, 1, \[1, 1\], \[1, 1\], "\[\]", "\[\]", 2)
- work(5, 2, \[1, 1, 2\], \[2, 1, 1\], \[1, 1, 2\], \[2, 1, 1\], 0)
- work(6, 2, \[1, 1, 2\], \[2, 1, 1\], \[1, 2\], \[1, 1\], 2)
- work(7, 2, \[1, 1, 2\], \[2, 1, 1\], \[2\], \[1\], 3)
- work(8, 2, \[1, 1, 2\], \[2, 1, 1\], "\[\]", "\[\]", 5)
- work(9, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[1, 1, 2, 5\], \[5, 2, 1, 1\], 0)
- work(10, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[1, 2, 5\], \[2, 1, 1\], 5)
- work(11, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[2, 5\], \[1, 1\], 7)
- work(12, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[5\], \[1\], 9)
- work(13, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], "\[\]", "\[\]", 14)
- work(14, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], 0)
- work(15, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[1, 2, 5, 14\], \[5, 2, 1, 1\], 14)
- work(16, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[2, 5, 14\], \[2, 1, 1\], 19)
- work(17, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[5, 14\], \[1, 1\], 23)
- work(18, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[14\], \[1\], 28)
- work(19, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], "\[\]", "\[\]", 42)
- work(20, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], 0)
- work(21, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42\], \[14, 5, 2, 1, 1\], 42)
- work(22, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42\], \[5, 2, 1, 1\], 56)
- work(23, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[5, 14, 42\], \[2, 1, 1\], 66)
- work(24, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[14, 42\], \[1, 1\], 76)
- work(25, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[42\], \[1\], 90)
- work(26, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 132)
- work(27, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], 0)
- work(28, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132\], \[42, 14, 5, 2, 1, 1\], 132)
- work(29, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132\], \[14, 5, 2, 1, 1\], 174)
- work(30, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132\], \[5, 2, 1, 1\], 202)
- work(31, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132\], \[2, 1, 1\], 227)
- work(32, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[42, 132\], \[1, 1\], 255)
- work(33, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[132\], \[1\], 297)
- work(34, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 429)
- work(35, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(36, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429\], \[132, 42, 14, 5, 2, 1, 1\], 429)
- work(37, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429\], \[42, 14, 5, 2, 1, 1\], 561)
- work(38, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429\], \[14, 5, 2, 1, 1\], 645)
- work(39, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429\], \[5, 2, 1, 1\], 715)
- work(40, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429\], \[2, 1, 1\], 785)
- work(41, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429\], \[1, 1\], 869)
- work(42, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[429\], \[1\], 1001)
- work(43, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 1430)
- work(44, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(45, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430\], \[429, 132, 42, 14, 5, 2, 1, 1\], 1430)
- work(46, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430\], \[132, 42, 14, 5, 2, 1, 1\], 1859)
- work(47, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430\], \[42, 14, 5, 2, 1, 1\], 2123)
- work(48, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430\], \[14, 5, 2, 1, 1\], 2333)
- work(49, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430\], \[5, 2, 1, 1\], 2529)
- work(50, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430\], \[2, 1, 1\], 2739)
- work(51, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430\], \[1, 1\], 3003)
- work(52, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430\], \[1\], 3432)
- work(53, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 4862)
- work(54, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(55, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 4862)
- work(56, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862\], \[429, 132, 42, 14, 5, 2, 1, 1\], 6292)
- work(57, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862\], \[132, 42, 14, 5, 2, 1, 1\], 7150)
- work(58, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862\], \[42, 14, 5, 2, 1, 1\], 7810)
- work(59, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862\], \[14, 5, 2, 1, 1\], 8398)
- work(60, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862\], \[5, 2, 1, 1\], 8986)
- work(61, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862\], \[2, 1, 1\], 9646)
- work(62, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862\], \[1, 1\], 10504)
- work(63, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862\], \[1\], 11934)
- work(64, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 16796)
- work(65, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(66, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 16796)
- work(67, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 21658)
- work(68, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796\], \[429, 132, 42, 14, 5, 2, 1, 1\], 24518)
- work(69, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796\], \[132, 42, 14, 5, 2, 1, 1\], 26663)
- work(70, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796\], \[42, 14, 5, 2, 1, 1\], 28511)
- work(71, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796\], \[14, 5, 2, 1, 1\], 30275)
- work(72, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796\], \[5, 2, 1, 1\], 32123)
- work(73, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796\], \[2, 1, 1\], 34268)
- work(74, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796\], \[1, 1\], 37128)
- work(75, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796\], \[1\], 41990)
- work(76, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 58786)
- work(77, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(78, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 58786)
- work(79, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 75582)
- work(80, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 85306)
- work(81, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[429, 132, 42, 14, 5, 2, 1, 1\], 92456)
- work(82, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796, 58786\], \[132, 42, 14, 5, 2, 1, 1\], 98462)
- work(83, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796, 58786\], \[42, 14, 5, 2, 1, 1\], 104006)
- work(84, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796, 58786\], \[14, 5, 2, 1, 1\], 109550)
- work(85, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796, 58786\], \[5, 2, 1, 1\], 115556)
- work(86, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796, 58786\], \[2, 1, 1\], 122706)
- work(87, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796, 58786\], \[1, 1\], 132430)
- work(88, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[58786\], \[1\], 149226)
- work(89, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 208012)
- work(90, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(91, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 208012)
- work(92, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 266798)
- work(93, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 300390)
- work(94, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 324700)
- work(95, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[429, 132, 42, 14, 5, 2, 1, 1\], 344720)
- work(96, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796, 58786, 208012\], \[132, 42, 14, 5, 2, 1, 1\], 362738)
- work(97, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796, 58786, 208012\], \[42, 14, 5, 2, 1, 1\], 380162)
- work(98, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796, 58786, 208012\], \[14, 5, 2, 1, 1\], 398180)
- work(99, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796, 58786, 208012\], \[5, 2, 1, 1\], 418200)
- work(100, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796, 58786, 208012\], \[2, 1, 1\], 442510)
- work(101, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[58786, 208012\], \[1, 1\], 476102)
- work(102, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[208012\], \[1\], 534888)
- work(103, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 742900)

### work(?M, ?N, ?O, ?P, `[Q, ...R]`, `[S, ...T]`, ?U)

- work(0, 0, \[1\], \[1\], \[1\], \[1\], 0)
- work(2, 1, \[1, 1\], \[1, 1\], \[1, 1\], \[1, 1\], 0)
- work(3, 1, \[1, 1\], \[1, 1\], \[1\], \[1\], 1)
- work(5, 2, \[1, 1, 2\], \[2, 1, 1\], \[1, 1, 2\], \[2, 1, 1\], 0)
- work(6, 2, \[1, 1, 2\], \[2, 1, 1\], \[1, 2\], \[1, 1\], 2)
- work(7, 2, \[1, 1, 2\], \[2, 1, 1\], \[2\], \[1\], 3)
- work(9, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[1, 1, 2, 5\], \[5, 2, 1, 1\], 0)
- work(10, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[1, 2, 5\], \[2, 1, 1\], 5)
- work(11, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[2, 5\], \[1, 1\], 7)
- work(12, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], \[5\], \[1\], 9)
- work(14, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], 0)
- work(15, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[1, 2, 5, 14\], \[5, 2, 1, 1\], 14)
- work(16, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[2, 5, 14\], \[2, 1, 1\], 19)
- work(17, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[5, 14\], \[1, 1\], 23)
- work(18, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], \[14\], \[1\], 28)
- work(20, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], 0)
- work(21, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42\], \[14, 5, 2, 1, 1\], 42)
- work(22, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42\], \[5, 2, 1, 1\], 56)
- work(23, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[5, 14, 42\], \[2, 1, 1\], 66)
- work(24, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[14, 42\], \[1, 1\], 76)
- work(25, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], \[42\], \[1\], 90)
- work(27, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], 0)
- work(28, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132\], \[42, 14, 5, 2, 1, 1\], 132)
- work(29, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132\], \[14, 5, 2, 1, 1\], 174)
- work(30, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132\], \[5, 2, 1, 1\], 202)
- work(31, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132\], \[2, 1, 1\], 227)
- work(32, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[42, 132\], \[1, 1\], 255)
- work(33, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], \[132\], \[1\], 297)
- work(35, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(36, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429\], \[132, 42, 14, 5, 2, 1, 1\], 429)
- work(37, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429\], \[42, 14, 5, 2, 1, 1\], 561)
- work(38, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429\], \[14, 5, 2, 1, 1\], 645)
- work(39, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429\], \[5, 2, 1, 1\], 715)
- work(40, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429\], \[2, 1, 1\], 785)
- work(41, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429\], \[1, 1\], 869)
- work(42, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], \[429\], \[1\], 1001)
- work(44, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(45, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430\], \[429, 132, 42, 14, 5, 2, 1, 1\], 1430)
- work(46, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430\], \[132, 42, 14, 5, 2, 1, 1\], 1859)
- work(47, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430\], \[42, 14, 5, 2, 1, 1\], 2123)
- work(48, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430\], \[14, 5, 2, 1, 1\], 2333)
- work(49, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430\], \[5, 2, 1, 1\], 2529)
- work(50, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430\], \[2, 1, 1\], 2739)
- work(51, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430\], \[1, 1\], 3003)
- work(52, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430\], \[1\], 3432)
- work(54, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(55, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 4862)
- work(56, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862\], \[429, 132, 42, 14, 5, 2, 1, 1\], 6292)
- work(57, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862\], \[132, 42, 14, 5, 2, 1, 1\], 7150)
- work(58, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862\], \[42, 14, 5, 2, 1, 1\], 7810)
- work(59, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862\], \[14, 5, 2, 1, 1\], 8398)
- work(60, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862\], \[5, 2, 1, 1\], 8986)
- work(61, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862\], \[2, 1, 1\], 9646)
- work(62, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862\], \[1, 1\], 10504)
- work(63, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862\], \[1\], 11934)
- work(65, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(66, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 16796)
- work(67, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 21658)
- work(68, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796\], \[429, 132, 42, 14, 5, 2, 1, 1\], 24518)
- work(69, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796\], \[132, 42, 14, 5, 2, 1, 1\], 26663)
- work(70, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796\], \[42, 14, 5, 2, 1, 1\], 28511)
- work(71, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796\], \[14, 5, 2, 1, 1\], 30275)
- work(72, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796\], \[5, 2, 1, 1\], 32123)
- work(73, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796\], \[2, 1, 1\], 34268)
- work(74, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796\], \[1, 1\], 37128)
- work(75, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796\], \[1\], 41990)
- work(77, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(78, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 58786)
- work(79, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 75582)
- work(80, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 85306)
- work(81, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[429, 132, 42, 14, 5, 2, 1, 1\], 92456)
- work(82, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796, 58786\], \[132, 42, 14, 5, 2, 1, 1\], 98462)
- work(83, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796, 58786\], \[42, 14, 5, 2, 1, 1\], 104006)
- work(84, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796, 58786\], \[14, 5, 2, 1, 1\], 109550)
- work(85, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796, 58786\], \[5, 2, 1, 1\], 115556)
- work(86, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796, 58786\], \[2, 1, 1\], 122706)
- work(87, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796, 58786\], \[1, 1\], 132430)
- work(88, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[58786\], \[1\], 149226)
- work(90, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 0)
- work(91, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 208012)
- work(92, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 266798)
- work(93, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], 300390)
- work(94, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], 324700)
- work(95, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[429, 132, 42, 14, 5, 2, 1, 1\], 344720)
- work(96, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[132, 429, 1430, 4862, 16796, 58786, 208012\], \[132, 42, 14, 5, 2, 1, 1\], 362738)
- work(97, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[429, 1430, 4862, 16796, 58786, 208012\], \[42, 14, 5, 2, 1, 1\], 380162)
- work(98, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[1430, 4862, 16796, 58786, 208012\], \[14, 5, 2, 1, 1\], 398180)
- work(99, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[4862, 16796, 58786, 208012\], \[5, 2, 1, 1\], 418200)
- work(100, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[16796, 58786, 208012\], \[2, 1, 1\], 442510)
- work(101, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[58786, 208012\], \[1, 1\], 476102)
- work(102, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], \[208012\], \[1\], 534888)

### md:number(0)

Yes.

### md:is(?V, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?W)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 200)

Yes.

### md:order(1, 200, ?X)

- md:order(1, 200, "\<")

### md:srl\_compare(1, 200, ?Y)

- md:srl\_compare(1, 200, "\<")

### md:number(1)

Yes.

### md:is(?Z, md:native(`add(0, mul(1, 1))`, \[0, 1, 1\]))

- md:is(1, md:native(`add(0, mul(1, 1))`, \[0, 1, 1\]))

### md:eval(md:native(`add(0, mul(1, 1))`, \[0, 1, 1\]), ?A1)

- md:eval(md:native(`add(0, mul(1, 1))`, \[0, 1, 1\]), 1)

### md:all\_native(\[0, 1, 1\])

Yes.

### md:all\_native(\[1\])

Yes.

### md:number(2)

Yes.

### md:is(?V, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?B1)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 200)

Yes.

### md:order(3, 200, ?C1)

- md:order(3, 200, "\<")

### md:srl\_compare(3, 200, ?D1)

- md:srl\_compare(3, 200, "\<")

### md:number(3)

Yes.

### md:is(?V, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?E1)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 200)

Yes.

### md:order(4, 200, ?F1)

- md:order(4, 200, "\<")

### md:srl\_compare(4, 200, ?G1)

- md:srl\_compare(4, 200, "\<")

### md:is(?Z, md:native(`add(1, mul(1, 1))`, \[1, 1, 1\]))

- md:is(2, md:native(`add(1, mul(1, 1))`, \[1, 1, 1\]))

### md:eval(md:native(`add(1, mul(1, 1))`, \[1, 1, 1\]), ?H1)

- md:eval(md:native(`add(1, mul(1, 1))`, \[1, 1, 1\]), 2)

### md:all\_native(\[1, 1, 1\])

Yes.

### md:number(5)

Yes.

### md:is(?V, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?I1)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 200)

Yes.

### md:order(6, 200, ?J1)

- md:order(6, 200, "\<")

### md:srl\_compare(6, 200, ?K1)

- md:srl\_compare(6, 200, "\<")

### md:is(?Z, md:native(`add(0, mul(1, 2))`, \[0, 1, 2\]))

- md:is(2, md:native(`add(0, mul(1, 2))`, \[0, 1, 2\]))

### md:eval(md:native(`add(0, mul(1, 2))`, \[0, 1, 2\]), ?L1)

- md:eval(md:native(`add(0, mul(1, 2))`, \[0, 1, 2\]), 2)

### md:all\_native(\[0, 1, 2\])

Yes.

### md:number(6)

Yes.

### md:is(?V, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?M1)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:all\_native(\[6\])

Yes.

### md:compare(le, 7, 200)

Yes.

### md:order(7, 200, ?N1)

- md:order(7, 200, "\<")

### md:srl\_compare(7, 200, ?O1)

- md:srl\_compare(7, 200, "\<")

### md:is(?Z, md:native(`add(2, mul(1, 1))`, \[2, 1, 1\]))

- md:is(3, md:native(`add(2, mul(1, 1))`, \[2, 1, 1\]))

### md:eval(md:native(`add(2, mul(1, 1))`, \[2, 1, 1\]), ?P1)

- md:eval(md:native(`add(2, mul(1, 1))`, \[2, 1, 1\]), 3)

### md:all\_native(\[2, 1, 1\])

Yes.

### md:number(7)

Yes.

### md:is(?V, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?Q1)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:all\_native(\[7\])

Yes.

### md:compare(le, 8, 200)

Yes.

### md:order(8, 200, ?R1)

- md:order(8, 200, "\<")

### md:srl\_compare(8, 200, ?S1)

- md:srl\_compare(8, 200, "\<")

### md:is(?Z, md:native(`add(3, mul(2, 1))`, \[3, 2, 1\]))

- md:is(5, md:native(`add(3, mul(2, 1))`, \[3, 2, 1\]))

### md:eval(md:native(`add(3, mul(2, 1))`, \[3, 2, 1\]), ?T1)

- md:eval(md:native(`add(3, mul(2, 1))`, \[3, 2, 1\]), 5)

### md:all\_native(\[3, 2, 1\])

Yes.

### md:number(9)

Yes.

### md:is(?V, md:native(`add(9, 1)`, \[9\]))

- md:is(10, md:native(`add(9, 1)`, \[9\]))

### md:eval(md:native(`add(9, 1)`, \[9\]), ?U1)

- md:eval(md:native(`add(9, 1)`, \[9\]), 10)

### md:all\_native(\[9\])

Yes.

### md:compare(le, 10, 200)

Yes.

### md:order(10, 200, ?V1)

- md:order(10, 200, "\<")

### md:srl\_compare(10, 200, ?W1)

- md:srl\_compare(10, 200, "\<")

### md:is(?Z, md:native(`add(0, mul(1, 5))`, \[0, 1, 5\]))

- md:is(5, md:native(`add(0, mul(1, 5))`, \[0, 1, 5\]))

### md:eval(md:native(`add(0, mul(1, 5))`, \[0, 1, 5\]), ?X1)

- md:eval(md:native(`add(0, mul(1, 5))`, \[0, 1, 5\]), 5)

### md:all\_native(\[0, 1, 5\])

Yes.

### md:number(10)

Yes.

### md:is(?V, md:native(`add(10, 1)`, \[10\]))

- md:is(11, md:native(`add(10, 1)`, \[10\]))

### md:eval(md:native(`add(10, 1)`, \[10\]), ?Y1)

- md:eval(md:native(`add(10, 1)`, \[10\]), 11)

### md:all\_native(\[10\])

Yes.

### md:compare(le, 11, 200)

Yes.

### md:order(11, 200, ?Z1)

- md:order(11, 200, "\<")

### md:srl\_compare(11, 200, ?A2)

- md:srl\_compare(11, 200, "\<")

### md:is(?Z, md:native(`add(5, mul(1, 2))`, \[5, 1, 2\]))

- md:is(7, md:native(`add(5, mul(1, 2))`, \[5, 1, 2\]))

### md:eval(md:native(`add(5, mul(1, 2))`, \[5, 1, 2\]), ?B2)

- md:eval(md:native(`add(5, mul(1, 2))`, \[5, 1, 2\]), 7)

### md:all\_native(\[5, 1, 2\])

Yes.

### md:number(11)

Yes.

### md:is(?V, md:native(`add(11, 1)`, \[11\]))

- md:is(12, md:native(`add(11, 1)`, \[11\]))

### md:eval(md:native(`add(11, 1)`, \[11\]), ?C2)

- md:eval(md:native(`add(11, 1)`, \[11\]), 12)

### md:all\_native(\[11\])

Yes.

### md:compare(le, 12, 200)

Yes.

### md:order(12, 200, ?D2)

- md:order(12, 200, "\<")

### md:srl\_compare(12, 200, ?E2)

- md:srl\_compare(12, 200, "\<")

### md:is(?Z, md:native(`add(7, mul(2, 1))`, \[7, 2, 1\]))

- md:is(9, md:native(`add(7, mul(2, 1))`, \[7, 2, 1\]))

### md:eval(md:native(`add(7, mul(2, 1))`, \[7, 2, 1\]), ?F2)

- md:eval(md:native(`add(7, mul(2, 1))`, \[7, 2, 1\]), 9)

### md:all\_native(\[7, 2, 1\])

Yes.

### md:number(12)

Yes.

### md:is(?V, md:native(`add(12, 1)`, \[12\]))

- md:is(13, md:native(`add(12, 1)`, \[12\]))

### md:eval(md:native(`add(12, 1)`, \[12\]), ?G2)

- md:eval(md:native(`add(12, 1)`, \[12\]), 13)

### md:all\_native(\[12\])

Yes.

### md:compare(le, 13, 200)

Yes.

### md:order(13, 200, ?H2)

- md:order(13, 200, "\<")

### md:srl\_compare(13, 200, ?I2)

- md:srl\_compare(13, 200, "\<")

### md:is(?Z, md:native(`add(9, mul(5, 1))`, \[9, 5, 1\]))

- md:is(14, md:native(`add(9, mul(5, 1))`, \[9, 5, 1\]))

### md:eval(md:native(`add(9, mul(5, 1))`, \[9, 5, 1\]), ?J2)

- md:eval(md:native(`add(9, mul(5, 1))`, \[9, 5, 1\]), 14)

### md:all\_native(\[9, 5, 1\])

Yes.

### md:number(14)

Yes.

### md:is(?V, md:native(`add(14, 1)`, \[14\]))

- md:is(15, md:native(`add(14, 1)`, \[14\]))

### md:eval(md:native(`add(14, 1)`, \[14\]), ?K2)

- md:eval(md:native(`add(14, 1)`, \[14\]), 15)

### md:all\_native(\[14\])

Yes.

### md:compare(le, 15, 200)

Yes.

### md:order(15, 200, ?L2)

- md:order(15, 200, "\<")

### md:srl\_compare(15, 200, ?M2)

- md:srl\_compare(15, 200, "\<")

### md:is(?Z, md:native(`add(0, mul(1, 14))`, \[0, 1, 14\]))

- md:is(14, md:native(`add(0, mul(1, 14))`, \[0, 1, 14\]))

### md:eval(md:native(`add(0, mul(1, 14))`, \[0, 1, 14\]), ?N2)

- md:eval(md:native(`add(0, mul(1, 14))`, \[0, 1, 14\]), 14)

### md:all\_native(\[0, 1, 14\])

Yes.

### md:number(15)

Yes.

### md:is(?V, md:native(`add(15, 1)`, \[15\]))

- md:is(16, md:native(`add(15, 1)`, \[15\]))

### md:eval(md:native(`add(15, 1)`, \[15\]), ?O2)

- md:eval(md:native(`add(15, 1)`, \[15\]), 16)

### md:all\_native(\[15\])

Yes.

### md:compare(le, 16, 200)

Yes.

### md:order(16, 200, ?P2)

- md:order(16, 200, "\<")

### md:srl\_compare(16, 200, ?Q2)

- md:srl\_compare(16, 200, "\<")

### md:is(?Z, md:native(`add(14, mul(1, 5))`, \[14, 1, 5\]))

- md:is(19, md:native(`add(14, mul(1, 5))`, \[14, 1, 5\]))

### md:eval(md:native(`add(14, mul(1, 5))`, \[14, 1, 5\]), ?R2)

- md:eval(md:native(`add(14, mul(1, 5))`, \[14, 1, 5\]), 19)

### md:all\_native(\[14, 1, 5\])

Yes.

### md:number(16)

Yes.

### md:is(?V, md:native(`add(16, 1)`, \[16\]))

- md:is(17, md:native(`add(16, 1)`, \[16\]))

### md:eval(md:native(`add(16, 1)`, \[16\]), ?S2)

- md:eval(md:native(`add(16, 1)`, \[16\]), 17)

### md:all\_native(\[16\])

Yes.

### md:compare(le, 17, 200)

Yes.

### md:order(17, 200, ?T2)

- md:order(17, 200, "\<")

### md:srl\_compare(17, 200, ?U2)

- md:srl\_compare(17, 200, "\<")

### md:number(19)

Yes.

### md:is(?Z, md:native(`add(19, mul(2, 2))`, \[19, 2, 2\]))

- md:is(23, md:native(`add(19, mul(2, 2))`, \[19, 2, 2\]))

### md:eval(md:native(`add(19, mul(2, 2))`, \[19, 2, 2\]), ?V2)

- md:eval(md:native(`add(19, mul(2, 2))`, \[19, 2, 2\]), 23)

### md:all\_native(\[19, 2, 2\])

Yes.

### md:number(17)

Yes.

### md:is(?V, md:native(`add(17, 1)`, \[17\]))

- md:is(18, md:native(`add(17, 1)`, \[17\]))

### md:eval(md:native(`add(17, 1)`, \[17\]), ?W2)

- md:eval(md:native(`add(17, 1)`, \[17\]), 18)

### md:all\_native(\[17\])

Yes.

### md:compare(le, 18, 200)

Yes.

### md:order(18, 200, ?X2)

- md:order(18, 200, "\<")

### md:srl\_compare(18, 200, ?Y2)

- md:srl\_compare(18, 200, "\<")

### md:number(23)

Yes.

### md:is(?Z, md:native(`add(23, mul(5, 1))`, \[23, 5, 1\]))

- md:is(28, md:native(`add(23, mul(5, 1))`, \[23, 5, 1\]))

### md:eval(md:native(`add(23, mul(5, 1))`, \[23, 5, 1\]), ?Z2)

- md:eval(md:native(`add(23, mul(5, 1))`, \[23, 5, 1\]), 28)

### md:all\_native(\[23, 5, 1\])

Yes.

### md:number(18)

Yes.

### md:is(?V, md:native(`add(18, 1)`, \[18\]))

- md:is(19, md:native(`add(18, 1)`, \[18\]))

### md:eval(md:native(`add(18, 1)`, \[18\]), ?A3)

- md:eval(md:native(`add(18, 1)`, \[18\]), 19)

### md:all\_native(\[18\])

Yes.

### md:compare(le, 19, 200)

Yes.

### md:order(19, 200, ?B3)

- md:order(19, 200, "\<")

### md:srl\_compare(19, 200, ?C3)

- md:srl\_compare(19, 200, "\<")

### md:number(28)

Yes.

### md:is(?Z, md:native(`add(28, mul(14, 1))`, \[28, 14, 1\]))

- md:is(42, md:native(`add(28, mul(14, 1))`, \[28, 14, 1\]))

### md:eval(md:native(`add(28, mul(14, 1))`, \[28, 14, 1\]), ?D3)

- md:eval(md:native(`add(28, mul(14, 1))`, \[28, 14, 1\]), 42)

### md:all\_native(\[28, 14, 1\])

Yes.

### md:number(20)

Yes.

### md:is(?V, md:native(`add(20, 1)`, \[20\]))

- md:is(21, md:native(`add(20, 1)`, \[20\]))

### md:eval(md:native(`add(20, 1)`, \[20\]), ?E3)

- md:eval(md:native(`add(20, 1)`, \[20\]), 21)

### md:all\_native(\[20\])

Yes.

### md:compare(le, 21, 200)

Yes.

### md:order(21, 200, ?F3)

- md:order(21, 200, "\<")

### md:srl\_compare(21, 200, ?G3)

- md:srl\_compare(21, 200, "\<")

### md:number(42)

Yes.

### md:is(?Z, md:native(`add(0, mul(1, 42))`, \[0, 1, 42\]))

- md:is(42, md:native(`add(0, mul(1, 42))`, \[0, 1, 42\]))

### md:eval(md:native(`add(0, mul(1, 42))`, \[0, 1, 42\]), ?H3)

- md:eval(md:native(`add(0, mul(1, 42))`, \[0, 1, 42\]), 42)

### md:all\_native(\[0, 1, 42\])

Yes.

### md:all\_native(\[42\])

Yes.

### md:number(21)

Yes.

### md:is(?V, md:native(`add(21, 1)`, \[21\]))

- md:is(22, md:native(`add(21, 1)`, \[21\]))

### md:eval(md:native(`add(21, 1)`, \[21\]), ?I3)

- md:eval(md:native(`add(21, 1)`, \[21\]), 22)

### md:all\_native(\[21\])

Yes.

### md:compare(le, 22, 200)

Yes.

### md:order(22, 200, ?J3)

- md:order(22, 200, "\<")

### md:srl\_compare(22, 200, ?K3)

- md:srl\_compare(22, 200, "\<")

### md:is(?Z, md:native(`add(42, mul(1, 14))`, \[42, 1, 14\]))

- md:is(56, md:native(`add(42, mul(1, 14))`, \[42, 1, 14\]))

### md:eval(md:native(`add(42, mul(1, 14))`, \[42, 1, 14\]), ?L3)

- md:eval(md:native(`add(42, mul(1, 14))`, \[42, 1, 14\]), 56)

### md:all\_native(\[42, 1, 14\])

Yes.

### md:number(22)

Yes.

### md:is(?V, md:native(`add(22, 1)`, \[22\]))

- md:is(23, md:native(`add(22, 1)`, \[22\]))

### md:eval(md:native(`add(22, 1)`, \[22\]), ?M3)

- md:eval(md:native(`add(22, 1)`, \[22\]), 23)

### md:all\_native(\[22\])

Yes.

### md:compare(le, 23, 200)

Yes.

### md:order(23, 200, ?N3)

- md:order(23, 200, "\<")

### md:srl\_compare(23, 200, ?O3)

- md:srl\_compare(23, 200, "\<")

### md:number(56)

Yes.

### md:is(?Z, md:native(`add(56, mul(2, 5))`, \[56, 2, 5\]))

- md:is(66, md:native(`add(56, mul(2, 5))`, \[56, 2, 5\]))

### md:eval(md:native(`add(56, mul(2, 5))`, \[56, 2, 5\]), ?P3)

- md:eval(md:native(`add(56, mul(2, 5))`, \[56, 2, 5\]), 66)

### md:all\_native(\[56, 2, 5\])

Yes.

### md:is(?V, md:native(`add(23, 1)`, \[23\]))

- md:is(24, md:native(`add(23, 1)`, \[23\]))

### md:eval(md:native(`add(23, 1)`, \[23\]), ?Q3)

- md:eval(md:native(`add(23, 1)`, \[23\]), 24)

### md:all\_native(\[23\])

Yes.

### md:compare(le, 24, 200)

Yes.

### md:order(24, 200, ?R3)

- md:order(24, 200, "\<")

### md:srl\_compare(24, 200, ?S3)

- md:srl\_compare(24, 200, "\<")

### md:number(66)

Yes.

### md:is(?Z, md:native(`add(66, mul(5, 2))`, \[66, 5, 2\]))

- md:is(76, md:native(`add(66, mul(5, 2))`, \[66, 5, 2\]))

### md:eval(md:native(`add(66, mul(5, 2))`, \[66, 5, 2\]), ?T3)

- md:eval(md:native(`add(66, mul(5, 2))`, \[66, 5, 2\]), 76)

### md:all\_native(\[66, 5, 2\])

Yes.

### md:number(24)

Yes.

### md:is(?V, md:native(`add(24, 1)`, \[24\]))

- md:is(25, md:native(`add(24, 1)`, \[24\]))

### md:eval(md:native(`add(24, 1)`, \[24\]), ?U3)

- md:eval(md:native(`add(24, 1)`, \[24\]), 25)

### md:all\_native(\[24\])

Yes.

### md:compare(le, 25, 200)

Yes.

### md:order(25, 200, ?V3)

- md:order(25, 200, "\<")

### md:srl\_compare(25, 200, ?W3)

- md:srl\_compare(25, 200, "\<")

### md:number(76)

Yes.

### md:is(?Z, md:native(`add(76, mul(14, 1))`, \[76, 14, 1\]))

- md:is(90, md:native(`add(76, mul(14, 1))`, \[76, 14, 1\]))

### md:eval(md:native(`add(76, mul(14, 1))`, \[76, 14, 1\]), ?X3)

- md:eval(md:native(`add(76, mul(14, 1))`, \[76, 14, 1\]), 90)

### md:all\_native(\[76, 14, 1\])

Yes.

### md:number(25)

Yes.

### md:is(?V, md:native(`add(25, 1)`, \[25\]))

- md:is(26, md:native(`add(25, 1)`, \[25\]))

### md:eval(md:native(`add(25, 1)`, \[25\]), ?Y3)

- md:eval(md:native(`add(25, 1)`, \[25\]), 26)

### md:all\_native(\[25\])

Yes.

### md:compare(le, 26, 200)

Yes.

### md:order(26, 200, ?Z3)

- md:order(26, 200, "\<")

### md:srl\_compare(26, 200, ?A4)

- md:srl\_compare(26, 200, "\<")

### md:number(90)

Yes.

### md:is(?Z, md:native(`add(90, mul(42, 1))`, \[90, 42, 1\]))

- md:is(132, md:native(`add(90, mul(42, 1))`, \[90, 42, 1\]))

### md:eval(md:native(`add(90, mul(42, 1))`, \[90, 42, 1\]), ?B4)

- md:eval(md:native(`add(90, mul(42, 1))`, \[90, 42, 1\]), 132)

### md:all\_native(\[90, 42, 1\])

Yes.

### md:number(27)

Yes.

### md:is(?V, md:native(`add(27, 1)`, \[27\]))

- md:is(28, md:native(`add(27, 1)`, \[27\]))

### md:eval(md:native(`add(27, 1)`, \[27\]), ?C4)

- md:eval(md:native(`add(27, 1)`, \[27\]), 28)

### md:all\_native(\[27\])

Yes.

### md:compare(le, 28, 200)

Yes.

### md:order(28, 200, ?D4)

- md:order(28, 200, "\<")

### md:srl\_compare(28, 200, ?E4)

- md:srl\_compare(28, 200, "\<")

### md:number(132)

Yes.

### md:is(?Z, md:native(`add(0, mul(1, 132))`, \[0, 1, 132\]))

- md:is(132, md:native(`add(0, mul(1, 132))`, \[0, 1, 132\]))

### md:eval(md:native(`add(0, mul(1, 132))`, \[0, 1, 132\]), ?F4)

- md:eval(md:native(`add(0, mul(1, 132))`, \[0, 1, 132\]), 132)

### md:all\_native(\[0, 1, 132\])

Yes.

### md:all\_native(\[132\])

Yes.

### md:is(?V, md:native(`add(28, 1)`, \[28\]))

- md:is(29, md:native(`add(28, 1)`, \[28\]))

### md:eval(md:native(`add(28, 1)`, \[28\]), ?G4)

- md:eval(md:native(`add(28, 1)`, \[28\]), 29)

### md:all\_native(\[28\])

Yes.

### md:compare(le, 29, 200)

Yes.

### md:order(29, 200, ?H4)

- md:order(29, 200, "\<")

### md:srl\_compare(29, 200, ?I4)

- md:srl\_compare(29, 200, "\<")

### md:is(?Z, md:native(`add(132, mul(1, 42))`, \[132, 1, 42\]))

- md:is(174, md:native(`add(132, mul(1, 42))`, \[132, 1, 42\]))

### md:eval(md:native(`add(132, mul(1, 42))`, \[132, 1, 42\]), ?J4)

- md:eval(md:native(`add(132, mul(1, 42))`, \[132, 1, 42\]), 174)

### md:all\_native(\[132, 1, 42\])

Yes.

### md:number(29)

Yes.

### md:is(?V, md:native(`add(29, 1)`, \[29\]))

- md:is(30, md:native(`add(29, 1)`, \[29\]))

### md:eval(md:native(`add(29, 1)`, \[29\]), ?K4)

- md:eval(md:native(`add(29, 1)`, \[29\]), 30)

### md:all\_native(\[29\])

Yes.

### md:compare(le, 30, 200)

Yes.

### md:order(30, 200, ?L4)

- md:order(30, 200, "\<")

### md:srl\_compare(30, 200, ?M4)

- md:srl\_compare(30, 200, "\<")

### md:number(174)

Yes.

### md:is(?Z, md:native(`add(174, mul(2, 14))`, \[174, 2, 14\]))

- md:is(202, md:native(`add(174, mul(2, 14))`, \[174, 2, 14\]))

### md:eval(md:native(`add(174, mul(2, 14))`, \[174, 2, 14\]), ?N4)

- md:eval(md:native(`add(174, mul(2, 14))`, \[174, 2, 14\]), 202)

### md:all\_native(\[174, 2, 14\])

Yes.

### md:number(30)

Yes.

### md:is(?V, md:native(`add(30, 1)`, \[30\]))

- md:is(31, md:native(`add(30, 1)`, \[30\]))

### md:eval(md:native(`add(30, 1)`, \[30\]), ?O4)

- md:eval(md:native(`add(30, 1)`, \[30\]), 31)

### md:all\_native(\[30\])

Yes.

### md:compare(le, 31, 200)

Yes.

### md:order(31, 200, ?P4)

- md:order(31, 200, "\<")

### md:srl\_compare(31, 200, ?Q4)

- md:srl\_compare(31, 200, "\<")

### md:number(202)

Yes.

### md:is(?Z, md:native(`add(202, mul(5, 5))`, \[202, 5, 5\]))

- md:is(227, md:native(`add(202, mul(5, 5))`, \[202, 5, 5\]))

### md:eval(md:native(`add(202, mul(5, 5))`, \[202, 5, 5\]), ?R4)

- md:eval(md:native(`add(202, mul(5, 5))`, \[202, 5, 5\]), 227)

### md:all\_native(\[202, 5, 5\])

Yes.

### md:number(31)

Yes.

### md:is(?V, md:native(`add(31, 1)`, \[31\]))

- md:is(32, md:native(`add(31, 1)`, \[31\]))

### md:eval(md:native(`add(31, 1)`, \[31\]), ?S4)

- md:eval(md:native(`add(31, 1)`, \[31\]), 32)

### md:all\_native(\[31\])

Yes.

### md:compare(le, 32, 200)

Yes.

### md:order(32, 200, ?T4)

- md:order(32, 200, "\<")

### md:srl\_compare(32, 200, ?U4)

- md:srl\_compare(32, 200, "\<")

### md:number(227)

Yes.

### md:is(?Z, md:native(`add(227, mul(14, 2))`, \[227, 14, 2\]))

- md:is(255, md:native(`add(227, mul(14, 2))`, \[227, 14, 2\]))

### md:eval(md:native(`add(227, mul(14, 2))`, \[227, 14, 2\]), ?V4)

- md:eval(md:native(`add(227, mul(14, 2))`, \[227, 14, 2\]), 255)

### md:all\_native(\[227, 14, 2\])

Yes.

### md:number(32)

Yes.

### md:is(?V, md:native(`add(32, 1)`, \[32\]))

- md:is(33, md:native(`add(32, 1)`, \[32\]))

### md:eval(md:native(`add(32, 1)`, \[32\]), ?W4)

- md:eval(md:native(`add(32, 1)`, \[32\]), 33)

### md:all\_native(\[32\])

Yes.

### md:compare(le, 33, 200)

Yes.

### md:order(33, 200, ?X4)

- md:order(33, 200, "\<")

### md:srl\_compare(33, 200, ?Y4)

- md:srl\_compare(33, 200, "\<")

### md:number(255)

Yes.

### md:is(?Z, md:native(`add(255, mul(42, 1))`, \[255, 42, 1\]))

- md:is(297, md:native(`add(255, mul(42, 1))`, \[255, 42, 1\]))

### md:eval(md:native(`add(255, mul(42, 1))`, \[255, 42, 1\]), ?Z4)

- md:eval(md:native(`add(255, mul(42, 1))`, \[255, 42, 1\]), 297)

### md:all\_native(\[255, 42, 1\])

Yes.

### md:number(33)

Yes.

### md:is(?V, md:native(`add(33, 1)`, \[33\]))

- md:is(34, md:native(`add(33, 1)`, \[33\]))

### md:eval(md:native(`add(33, 1)`, \[33\]), ?A5)

- md:eval(md:native(`add(33, 1)`, \[33\]), 34)

### md:all\_native(\[33\])

Yes.

### md:compare(le, 34, 200)

Yes.

### md:order(34, 200, ?B5)

- md:order(34, 200, "\<")

### md:srl\_compare(34, 200, ?C5)

- md:srl\_compare(34, 200, "\<")

### md:number(297)

Yes.

### md:is(?Z, md:native(`add(297, mul(132, 1))`, \[297, 132, 1\]))

- md:is(429, md:native(`add(297, mul(132, 1))`, \[297, 132, 1\]))

### md:eval(md:native(`add(297, mul(132, 1))`, \[297, 132, 1\]), ?D5)

- md:eval(md:native(`add(297, mul(132, 1))`, \[297, 132, 1\]), 429)

### md:all\_native(\[297, 132, 1\])

Yes.

### md:number(35)

Yes.

### md:is(?V, md:native(`add(35, 1)`, \[35\]))

- md:is(36, md:native(`add(35, 1)`, \[35\]))

### md:eval(md:native(`add(35, 1)`, \[35\]), ?E5)

- md:eval(md:native(`add(35, 1)`, \[35\]), 36)

### md:all\_native(\[35\])

Yes.

### md:compare(le, 36, 200)

Yes.

### md:order(36, 200, ?F5)

- md:order(36, 200, "\<")

### md:srl\_compare(36, 200, ?G5)

- md:srl\_compare(36, 200, "\<")

### md:number(429)

Yes.

### md:is(?Z, md:native(`add(0, mul(1, 429))`, \[0, 1, 429\]))

- md:is(429, md:native(`add(0, mul(1, 429))`, \[0, 1, 429\]))

### md:eval(md:native(`add(0, mul(1, 429))`, \[0, 1, 429\]), ?H5)

- md:eval(md:native(`add(0, mul(1, 429))`, \[0, 1, 429\]), 429)

### md:all\_native(\[0, 1, 429\])

Yes.

### md:all\_native(\[429\])

Yes.

### md:number(36)

Yes.

### md:is(?V, md:native(`add(36, 1)`, \[36\]))

- md:is(37, md:native(`add(36, 1)`, \[36\]))

### md:eval(md:native(`add(36, 1)`, \[36\]), ?I5)

- md:eval(md:native(`add(36, 1)`, \[36\]), 37)

### md:all\_native(\[36\])

Yes.

### md:compare(le, 37, 200)

Yes.

### md:order(37, 200, ?J5)

- md:order(37, 200, "\<")

### md:srl\_compare(37, 200, ?K5)

- md:srl\_compare(37, 200, "\<")

### md:is(?Z, md:native(`add(429, mul(1, 132))`, \[429, 1, 132\]))

- md:is(561, md:native(`add(429, mul(1, 132))`, \[429, 1, 132\]))

### md:eval(md:native(`add(429, mul(1, 132))`, \[429, 1, 132\]), ?L5)

- md:eval(md:native(`add(429, mul(1, 132))`, \[429, 1, 132\]), 561)

### md:all\_native(\[429, 1, 132\])

Yes.

### md:number(37)

Yes.

### md:is(?V, md:native(`add(37, 1)`, \[37\]))

- md:is(38, md:native(`add(37, 1)`, \[37\]))

### md:eval(md:native(`add(37, 1)`, \[37\]), ?M5)

- md:eval(md:native(`add(37, 1)`, \[37\]), 38)

### md:all\_native(\[37\])

Yes.

### md:compare(le, 38, 200)

Yes.

### md:order(38, 200, ?N5)

- md:order(38, 200, "\<")

### md:srl\_compare(38, 200, ?O5)

- md:srl\_compare(38, 200, "\<")

### md:number(561)

Yes.

### md:is(?Z, md:native(`add(561, mul(2, 42))`, \[561, 2, 42\]))

- md:is(645, md:native(`add(561, mul(2, 42))`, \[561, 2, 42\]))

### md:eval(md:native(`add(561, mul(2, 42))`, \[561, 2, 42\]), ?P5)

- md:eval(md:native(`add(561, mul(2, 42))`, \[561, 2, 42\]), 645)

### md:all\_native(\[561, 2, 42\])

Yes.

### md:number(38)

Yes.

### md:is(?V, md:native(`add(38, 1)`, \[38\]))

- md:is(39, md:native(`add(38, 1)`, \[38\]))

### md:eval(md:native(`add(38, 1)`, \[38\]), ?Q5)

- md:eval(md:native(`add(38, 1)`, \[38\]), 39)

### md:all\_native(\[38\])

Yes.

### md:compare(le, 39, 200)

Yes.

### md:order(39, 200, ?R5)

- md:order(39, 200, "\<")

### md:srl\_compare(39, 200, ?S5)

- md:srl\_compare(39, 200, "\<")

### md:number(645)

Yes.

### md:is(?Z, md:native(`add(645, mul(5, 14))`, \[645, 5, 14\]))

- md:is(715, md:native(`add(645, mul(5, 14))`, \[645, 5, 14\]))

### md:eval(md:native(`add(645, mul(5, 14))`, \[645, 5, 14\]), ?T5)

- md:eval(md:native(`add(645, mul(5, 14))`, \[645, 5, 14\]), 715)

### md:all\_native(\[645, 5, 14\])

Yes.

### md:number(39)

Yes.

### md:is(?V, md:native(`add(39, 1)`, \[39\]))

- md:is(40, md:native(`add(39, 1)`, \[39\]))

### md:eval(md:native(`add(39, 1)`, \[39\]), ?U5)

- md:eval(md:native(`add(39, 1)`, \[39\]), 40)

### md:all\_native(\[39\])

Yes.

### md:compare(le, 40, 200)

Yes.

### md:order(40, 200, ?V5)

- md:order(40, 200, "\<")

### md:srl\_compare(40, 200, ?W5)

- md:srl\_compare(40, 200, "\<")

### md:number(715)

Yes.

### md:is(?Z, md:native(`add(715, mul(14, 5))`, \[715, 14, 5\]))

- md:is(785, md:native(`add(715, mul(14, 5))`, \[715, 14, 5\]))

### md:eval(md:native(`add(715, mul(14, 5))`, \[715, 14, 5\]), ?X5)

- md:eval(md:native(`add(715, mul(14, 5))`, \[715, 14, 5\]), 785)

### md:all\_native(\[715, 14, 5\])

Yes.

### md:number(40)

Yes.

### md:is(?V, md:native(`add(40, 1)`, \[40\]))

- md:is(41, md:native(`add(40, 1)`, \[40\]))

### md:eval(md:native(`add(40, 1)`, \[40\]), ?Y5)

- md:eval(md:native(`add(40, 1)`, \[40\]), 41)

### md:all\_native(\[40\])

Yes.

### md:compare(le, 41, 200)

Yes.

### md:order(41, 200, ?Z5)

- md:order(41, 200, "\<")

### md:srl\_compare(41, 200, ?A6)

- md:srl\_compare(41, 200, "\<")

### md:number(785)

Yes.

### md:is(?Z, md:native(`add(785, mul(42, 2))`, \[785, 42, 2\]))

- md:is(869, md:native(`add(785, mul(42, 2))`, \[785, 42, 2\]))

### md:eval(md:native(`add(785, mul(42, 2))`, \[785, 42, 2\]), ?B6)

- md:eval(md:native(`add(785, mul(42, 2))`, \[785, 42, 2\]), 869)

### md:all\_native(\[785, 42, 2\])

Yes.

### md:number(41)

Yes.

### md:is(?V, md:native(`add(41, 1)`, \[41\]))

- md:is(42, md:native(`add(41, 1)`, \[41\]))

### md:eval(md:native(`add(41, 1)`, \[41\]), ?C6)

- md:eval(md:native(`add(41, 1)`, \[41\]), 42)

### md:all\_native(\[41\])

Yes.

### md:compare(le, 42, 200)

Yes.

### md:order(42, 200, ?D6)

- md:order(42, 200, "\<")

### md:srl\_compare(42, 200, ?E6)

- md:srl\_compare(42, 200, "\<")

### md:number(869)

Yes.

### md:is(?Z, md:native(`add(869, mul(132, 1))`, \[869, 132, 1\]))

- md:is(1001, md:native(`add(869, mul(132, 1))`, \[869, 132, 1\]))

### md:eval(md:native(`add(869, mul(132, 1))`, \[869, 132, 1\]), ?F6)

- md:eval(md:native(`add(869, mul(132, 1))`, \[869, 132, 1\]), 1001)

### md:all\_native(\[869, 132, 1\])

Yes.

### md:is(?V, md:native(`add(42, 1)`, \[42\]))

- md:is(43, md:native(`add(42, 1)`, \[42\]))

### md:eval(md:native(`add(42, 1)`, \[42\]), ?G6)

- md:eval(md:native(`add(42, 1)`, \[42\]), 43)

### md:compare(le, 43, 200)

Yes.

### md:order(43, 200, ?H6)

- md:order(43, 200, "\<")

### md:srl\_compare(43, 200, ?I6)

- md:srl\_compare(43, 200, "\<")

### md:number(1001)

Yes.

### md:is(?Z, md:native(`add(1001, mul(429, 1))`, \[1001, 429, 1\]))

- md:is(1430, md:native(`add(1001, mul(429, 1))`, \[1001, 429, 1\]))

### md:eval(md:native(`add(1001, mul(429, 1))`, \[1001, 429, 1\]), ?J6)

- md:eval(md:native(`add(1001, mul(429, 1))`, \[1001, 429, 1\]), 1430)

### md:all\_native(\[1001, 429, 1\])

Yes.

### md:number(44)

Yes.

### md:is(?V, md:native(`add(44, 1)`, \[44\]))

- md:is(45, md:native(`add(44, 1)`, \[44\]))

### md:eval(md:native(`add(44, 1)`, \[44\]), ?K6)

- md:eval(md:native(`add(44, 1)`, \[44\]), 45)

### md:all\_native(\[44\])

Yes.

### md:compare(le, 45, 200)

Yes.

### md:order(45, 200, ?L6)

- md:order(45, 200, "\<")

### md:srl\_compare(45, 200, ?M6)

- md:srl\_compare(45, 200, "\<")

### md:number(1430)

Yes.

### md:is(?Z, md:native(`add(0, mul(1, 1430))`, \[0, 1, 1430\]))

- md:is(1430, md:native(`add(0, mul(1, 1430))`, \[0, 1, 1430\]))

### md:eval(md:native(`add(0, mul(1, 1430))`, \[0, 1, 1430\]), ?N6)

- md:eval(md:native(`add(0, mul(1, 1430))`, \[0, 1, 1430\]), 1430)

### md:all\_native(\[0, 1, 1430\])

Yes.

### md:all\_native(\[1430\])

Yes.

### md:number(45)

Yes.

### md:is(?V, md:native(`add(45, 1)`, \[45\]))

- md:is(46, md:native(`add(45, 1)`, \[45\]))

### md:eval(md:native(`add(45, 1)`, \[45\]), ?O6)

- md:eval(md:native(`add(45, 1)`, \[45\]), 46)

### md:all\_native(\[45\])

Yes.

### md:compare(le, 46, 200)

Yes.

### md:order(46, 200, ?P6)

- md:order(46, 200, "\<")

### md:srl\_compare(46, 200, ?Q6)

- md:srl\_compare(46, 200, "\<")

### md:is(?Z, md:native(`add(1430, mul(1, 429))`, \[1430, 1, 429\]))

- md:is(1859, md:native(`add(1430, mul(1, 429))`, \[1430, 1, 429\]))

### md:eval(md:native(`add(1430, mul(1, 429))`, \[1430, 1, 429\]), ?R6)

- md:eval(md:native(`add(1430, mul(1, 429))`, \[1430, 1, 429\]), 1859)

### md:all\_native(\[1430, 1, 429\])

Yes.

### md:number(46)

Yes.

### md:is(?V, md:native(`add(46, 1)`, \[46\]))

- md:is(47, md:native(`add(46, 1)`, \[46\]))

### md:eval(md:native(`add(46, 1)`, \[46\]), ?S6)

- md:eval(md:native(`add(46, 1)`, \[46\]), 47)

### md:all\_native(\[46\])

Yes.

### md:compare(le, 47, 200)

Yes.

### md:order(47, 200, ?T6)

- md:order(47, 200, "\<")

### md:srl\_compare(47, 200, ?U6)

- md:srl\_compare(47, 200, "\<")

### md:number(1859)

Yes.

### md:is(?Z, md:native(`add(1859, mul(2, 132))`, \[1859, 2, 132\]))

- md:is(2123, md:native(`add(1859, mul(2, 132))`, \[1859, 2, 132\]))

### md:eval(md:native(`add(1859, mul(2, 132))`, \[1859, 2, 132\]), ?V6)

- md:eval(md:native(`add(1859, mul(2, 132))`, \[1859, 2, 132\]), 2123)

### md:all\_native(\[1859, 2, 132\])

Yes.

### md:number(47)

Yes.

### md:is(?V, md:native(`add(47, 1)`, \[47\]))

- md:is(48, md:native(`add(47, 1)`, \[47\]))

### md:eval(md:native(`add(47, 1)`, \[47\]), ?W6)

- md:eval(md:native(`add(47, 1)`, \[47\]), 48)

### md:all\_native(\[47\])

Yes.

### md:compare(le, 48, 200)

Yes.

### md:order(48, 200, ?X6)

- md:order(48, 200, "\<")

### md:srl\_compare(48, 200, ?Y6)

- md:srl\_compare(48, 200, "\<")

### md:number(2123)

Yes.

### md:is(?Z, md:native(`add(2123, mul(5, 42))`, \[2123, 5, 42\]))

- md:is(2333, md:native(`add(2123, mul(5, 42))`, \[2123, 5, 42\]))

### md:eval(md:native(`add(2123, mul(5, 42))`, \[2123, 5, 42\]), ?Z6)

- md:eval(md:native(`add(2123, mul(5, 42))`, \[2123, 5, 42\]), 2333)

### md:all\_native(\[2123, 5, 42\])

Yes.

### md:number(48)

Yes.

### md:is(?V, md:native(`add(48, 1)`, \[48\]))

- md:is(49, md:native(`add(48, 1)`, \[48\]))

### md:eval(md:native(`add(48, 1)`, \[48\]), ?A7)

- md:eval(md:native(`add(48, 1)`, \[48\]), 49)

### md:all\_native(\[48\])

Yes.

### md:compare(le, 49, 200)

Yes.

### md:order(49, 200, ?B7)

- md:order(49, 200, "\<")

### md:srl\_compare(49, 200, ?C7)

- md:srl\_compare(49, 200, "\<")

### md:number(2333)

Yes.

### md:is(?Z, md:native(`add(2333, mul(14, 14))`, \[2333, 14, 14\]))

- md:is(2529, md:native(`add(2333, mul(14, 14))`, \[2333, 14, 14\]))

### md:eval(md:native(`add(2333, mul(14, 14))`, \[2333, 14, 14\]), ?D7)

- md:eval(md:native(`add(2333, mul(14, 14))`, \[2333, 14, 14\]), 2529)

### md:all\_native(\[2333, 14, 14\])

Yes.

### md:number(49)

Yes.

### md:is(?V, md:native(`add(49, 1)`, \[49\]))

- md:is(50, md:native(`add(49, 1)`, \[49\]))

### md:eval(md:native(`add(49, 1)`, \[49\]), ?E7)

- md:eval(md:native(`add(49, 1)`, \[49\]), 50)

### md:all\_native(\[49\])

Yes.

### md:compare(le, 50, 200)

Yes.

### md:order(50, 200, ?F7)

- md:order(50, 200, "\<")

### md:srl\_compare(50, 200, ?G7)

- md:srl\_compare(50, 200, "\<")

### md:number(2529)

Yes.

### md:is(?Z, md:native(`add(2529, mul(42, 5))`, \[2529, 42, 5\]))

- md:is(2739, md:native(`add(2529, mul(42, 5))`, \[2529, 42, 5\]))

### md:eval(md:native(`add(2529, mul(42, 5))`, \[2529, 42, 5\]), ?H7)

- md:eval(md:native(`add(2529, mul(42, 5))`, \[2529, 42, 5\]), 2739)

### md:all\_native(\[2529, 42, 5\])

Yes.

### md:number(50)

Yes.

### md:is(?V, md:native(`add(50, 1)`, \[50\]))

- md:is(51, md:native(`add(50, 1)`, \[50\]))

### md:eval(md:native(`add(50, 1)`, \[50\]), ?I7)

- md:eval(md:native(`add(50, 1)`, \[50\]), 51)

### md:all\_native(\[50\])

Yes.

### md:compare(le, 51, 200)

Yes.

### md:order(51, 200, ?J7)

- md:order(51, 200, "\<")

### md:srl\_compare(51, 200, ?K7)

- md:srl\_compare(51, 200, "\<")

### md:number(2739)

Yes.

### md:is(?Z, md:native(`add(2739, mul(132, 2))`, \[2739, 132, 2\]))

- md:is(3003, md:native(`add(2739, mul(132, 2))`, \[2739, 132, 2\]))

### md:eval(md:native(`add(2739, mul(132, 2))`, \[2739, 132, 2\]), ?L7)

- md:eval(md:native(`add(2739, mul(132, 2))`, \[2739, 132, 2\]), 3003)

### md:all\_native(\[2739, 132, 2\])

Yes.

### md:number(51)

Yes.

### md:is(?V, md:native(`add(51, 1)`, \[51\]))

- md:is(52, md:native(`add(51, 1)`, \[51\]))

### md:eval(md:native(`add(51, 1)`, \[51\]), ?M7)

- md:eval(md:native(`add(51, 1)`, \[51\]), 52)

### md:all\_native(\[51\])

Yes.

### md:compare(le, 52, 200)

Yes.

### md:order(52, 200, ?N7)

- md:order(52, 200, "\<")

### md:srl\_compare(52, 200, ?O7)

- md:srl\_compare(52, 200, "\<")

### md:number(3003)

Yes.

### md:is(?Z, md:native(`add(3003, mul(429, 1))`, \[3003, 429, 1\]))

- md:is(3432, md:native(`add(3003, mul(429, 1))`, \[3003, 429, 1\]))

### md:eval(md:native(`add(3003, mul(429, 1))`, \[3003, 429, 1\]), ?P7)

- md:eval(md:native(`add(3003, mul(429, 1))`, \[3003, 429, 1\]), 3432)

### md:all\_native(\[3003, 429, 1\])

Yes.

### md:number(52)

Yes.

### md:is(?V, md:native(`add(52, 1)`, \[52\]))

- md:is(53, md:native(`add(52, 1)`, \[52\]))

### md:eval(md:native(`add(52, 1)`, \[52\]), ?Q7)

- md:eval(md:native(`add(52, 1)`, \[52\]), 53)

### md:all\_native(\[52\])

Yes.

### md:compare(le, 53, 200)

Yes.

### md:order(53, 200, ?R7)

- md:order(53, 200, "\<")

### md:srl\_compare(53, 200, ?S7)

- md:srl\_compare(53, 200, "\<")

### md:number(3432)

Yes.

### md:is(?Z, md:native(`add(3432, mul(1430, 1))`, \[3432, 1430, 1\]))

- md:is(4862, md:native(`add(3432, mul(1430, 1))`, \[3432, 1430, 1\]))

### md:eval(md:native(`add(3432, mul(1430, 1))`, \[3432, 1430, 1\]), ?T7)

- md:eval(md:native(`add(3432, mul(1430, 1))`, \[3432, 1430, 1\]), 4862)

### md:all\_native(\[3432, 1430, 1\])

Yes.

### md:number(54)

Yes.

### md:is(?V, md:native(`add(54, 1)`, \[54\]))

- md:is(55, md:native(`add(54, 1)`, \[54\]))

### md:eval(md:native(`add(54, 1)`, \[54\]), ?U7)

- md:eval(md:native(`add(54, 1)`, \[54\]), 55)

### md:all\_native(\[54\])

Yes.

### md:compare(le, 55, 200)

Yes.

### md:order(55, 200, ?V7)

- md:order(55, 200, "\<")

### md:srl\_compare(55, 200, ?W7)

- md:srl\_compare(55, 200, "\<")

### md:number(4862)

Yes.

### md:is(?Z, md:native(`add(0, mul(1, 4862))`, \[0, 1, 4862\]))

- md:is(4862, md:native(`add(0, mul(1, 4862))`, \[0, 1, 4862\]))

### md:eval(md:native(`add(0, mul(1, 4862))`, \[0, 1, 4862\]), ?X7)

- md:eval(md:native(`add(0, mul(1, 4862))`, \[0, 1, 4862\]), 4862)

### md:all\_native(\[0, 1, 4862\])

Yes.

### md:all\_native(\[4862\])

Yes.

### md:number(55)

Yes.

### md:is(?V, md:native(`add(55, 1)`, \[55\]))

- md:is(56, md:native(`add(55, 1)`, \[55\]))

### md:eval(md:native(`add(55, 1)`, \[55\]), ?Y7)

- md:eval(md:native(`add(55, 1)`, \[55\]), 56)

### md:all\_native(\[55\])

Yes.

### md:compare(le, 56, 200)

Yes.

### md:order(56, 200, ?Z7)

- md:order(56, 200, "\<")

### md:srl\_compare(56, 200, ?A8)

- md:srl\_compare(56, 200, "\<")

### md:is(?Z, md:native(`add(4862, mul(1, 1430))`, \[4862, 1, 1430\]))

- md:is(6292, md:native(`add(4862, mul(1, 1430))`, \[4862, 1, 1430\]))

### md:eval(md:native(`add(4862, mul(1, 1430))`, \[4862, 1, 1430\]), ?B8)

- md:eval(md:native(`add(4862, mul(1, 1430))`, \[4862, 1, 1430\]), 6292)

### md:all\_native(\[4862, 1, 1430\])

Yes.

### md:is(?V, md:native(`add(56, 1)`, \[56\]))

- md:is(57, md:native(`add(56, 1)`, \[56\]))

### md:eval(md:native(`add(56, 1)`, \[56\]), ?C8)

- md:eval(md:native(`add(56, 1)`, \[56\]), 57)

### md:all\_native(\[56\])

Yes.

### md:compare(le, 57, 200)

Yes.

### md:order(57, 200, ?D8)

- md:order(57, 200, "\<")

### md:srl\_compare(57, 200, ?E8)

- md:srl\_compare(57, 200, "\<")

### md:number(6292)

Yes.

### md:is(?Z, md:native(`add(6292, mul(2, 429))`, \[6292, 2, 429\]))

- md:is(7150, md:native(`add(6292, mul(2, 429))`, \[6292, 2, 429\]))

### md:eval(md:native(`add(6292, mul(2, 429))`, \[6292, 2, 429\]), ?F8)

- md:eval(md:native(`add(6292, mul(2, 429))`, \[6292, 2, 429\]), 7150)

### md:all\_native(\[6292, 2, 429\])

Yes.

### md:number(57)

Yes.

### md:is(?V, md:native(`add(57, 1)`, \[57\]))

- md:is(58, md:native(`add(57, 1)`, \[57\]))

### md:eval(md:native(`add(57, 1)`, \[57\]), ?G8)

- md:eval(md:native(`add(57, 1)`, \[57\]), 58)

### md:all\_native(\[57\])

Yes.

### md:compare(le, 58, 200)

Yes.

### md:order(58, 200, ?H8)

- md:order(58, 200, "\<")

### md:srl\_compare(58, 200, ?I8)

- md:srl\_compare(58, 200, "\<")

### md:number(7150)

Yes.

### md:is(?Z, md:native(`add(7150, mul(5, 132))`, \[7150, 5, 132\]))

- md:is(7810, md:native(`add(7150, mul(5, 132))`, \[7150, 5, 132\]))

### md:eval(md:native(`add(7150, mul(5, 132))`, \[7150, 5, 132\]), ?J8)

- md:eval(md:native(`add(7150, mul(5, 132))`, \[7150, 5, 132\]), 7810)

### md:all\_native(\[7150, 5, 132\])

Yes.

### md:number(58)

Yes.

### md:is(?V, md:native(`add(58, 1)`, \[58\]))

- md:is(59, md:native(`add(58, 1)`, \[58\]))

### md:eval(md:native(`add(58, 1)`, \[58\]), ?K8)

- md:eval(md:native(`add(58, 1)`, \[58\]), 59)

### md:all\_native(\[58\])

Yes.

### md:compare(le, 59, 200)

Yes.

### md:order(59, 200, ?L8)

- md:order(59, 200, "\<")

### md:srl\_compare(59, 200, ?M8)

- md:srl\_compare(59, 200, "\<")

### md:number(7810)

Yes.

### md:is(?Z, md:native(`add(7810, mul(14, 42))`, \[7810, 14, 42\]))

- md:is(8398, md:native(`add(7810, mul(14, 42))`, \[7810, 14, 42\]))

### md:eval(md:native(`add(7810, mul(14, 42))`, \[7810, 14, 42\]), ?N8)

- md:eval(md:native(`add(7810, mul(14, 42))`, \[7810, 14, 42\]), 8398)

### md:all\_native(\[7810, 14, 42\])

Yes.

### md:number(59)

Yes.

### md:is(?V, md:native(`add(59, 1)`, \[59\]))

- md:is(60, md:native(`add(59, 1)`, \[59\]))

### md:eval(md:native(`add(59, 1)`, \[59\]), ?O8)

- md:eval(md:native(`add(59, 1)`, \[59\]), 60)

### md:all\_native(\[59\])

Yes.

### md:compare(le, 60, 200)

Yes.

### md:order(60, 200, ?P8)

- md:order(60, 200, "\<")

### md:srl\_compare(60, 200, ?Q8)

- md:srl\_compare(60, 200, "\<")

### md:number(8398)

Yes.

### md:is(?Z, md:native(`add(8398, mul(42, 14))`, \[8398, 42, 14\]))

- md:is(8986, md:native(`add(8398, mul(42, 14))`, \[8398, 42, 14\]))

### md:eval(md:native(`add(8398, mul(42, 14))`, \[8398, 42, 14\]), ?R8)

- md:eval(md:native(`add(8398, mul(42, 14))`, \[8398, 42, 14\]), 8986)

### md:all\_native(\[8398, 42, 14\])

Yes.

### md:number(60)

Yes.

### md:is(?V, md:native(`add(60, 1)`, \[60\]))

- md:is(61, md:native(`add(60, 1)`, \[60\]))

### md:eval(md:native(`add(60, 1)`, \[60\]), ?S8)

- md:eval(md:native(`add(60, 1)`, \[60\]), 61)

### md:all\_native(\[60\])

Yes.

### md:compare(le, 61, 200)

Yes.

### md:order(61, 200, ?T8)

- md:order(61, 200, "\<")

### md:srl\_compare(61, 200, ?U8)

- md:srl\_compare(61, 200, "\<")

### md:number(8986)

Yes.

### md:is(?Z, md:native(`add(8986, mul(132, 5))`, \[8986, 132, 5\]))

- md:is(9646, md:native(`add(8986, mul(132, 5))`, \[8986, 132, 5\]))

### md:eval(md:native(`add(8986, mul(132, 5))`, \[8986, 132, 5\]), ?V8)

- md:eval(md:native(`add(8986, mul(132, 5))`, \[8986, 132, 5\]), 9646)

### md:all\_native(\[8986, 132, 5\])

Yes.

### md:number(61)

Yes.

### md:is(?V, md:native(`add(61, 1)`, \[61\]))

- md:is(62, md:native(`add(61, 1)`, \[61\]))

### md:eval(md:native(`add(61, 1)`, \[61\]), ?W8)

- md:eval(md:native(`add(61, 1)`, \[61\]), 62)

### md:all\_native(\[61\])

Yes.

### md:compare(le, 62, 200)

Yes.

### md:order(62, 200, ?X8)

- md:order(62, 200, "\<")

### md:srl\_compare(62, 200, ?Y8)

- md:srl\_compare(62, 200, "\<")

### md:number(9646)

Yes.

### md:is(?Z, md:native(`add(9646, mul(429, 2))`, \[9646, 429, 2\]))

- md:is(10504, md:native(`add(9646, mul(429, 2))`, \[9646, 429, 2\]))

### md:eval(md:native(`add(9646, mul(429, 2))`, \[9646, 429, 2\]), ?Z8)

- md:eval(md:native(`add(9646, mul(429, 2))`, \[9646, 429, 2\]), 10504)

### md:all\_native(\[9646, 429, 2\])

Yes.

### md:number(62)

Yes.

### md:is(?V, md:native(`add(62, 1)`, \[62\]))

- md:is(63, md:native(`add(62, 1)`, \[62\]))

### md:eval(md:native(`add(62, 1)`, \[62\]), ?A9)

- md:eval(md:native(`add(62, 1)`, \[62\]), 63)

### md:all\_native(\[62\])

Yes.

### md:compare(le, 63, 200)

Yes.

### md:order(63, 200, ?B9)

- md:order(63, 200, "\<")

### md:srl\_compare(63, 200, ?C9)

- md:srl\_compare(63, 200, "\<")

### md:number(10504)

Yes.

### md:is(?Z, md:native(`add(10504, mul(1430, 1))`, \[10504, 1430, 1\]))

- md:is(11934, md:native(`add(10504, mul(1430, 1))`, \[10504, 1430, 1\]))

### md:eval(md:native(`add(10504, mul(1430, 1))`, \[10504, 1430, 1\]), ?D9)

- md:eval(md:native(`add(10504, mul(1430, 1))`, \[10504, 1430, 1\]), 11934)

### md:all\_native(\[10504, 1430, 1\])

Yes.

### md:number(63)

Yes.

### md:is(?V, md:native(`add(63, 1)`, \[63\]))

- md:is(64, md:native(`add(63, 1)`, \[63\]))

### md:eval(md:native(`add(63, 1)`, \[63\]), ?E9)

- md:eval(md:native(`add(63, 1)`, \[63\]), 64)

### md:all\_native(\[63\])

Yes.

### md:compare(le, 64, 200)

Yes.

### md:order(64, 200, ?F9)

- md:order(64, 200, "\<")

### md:srl\_compare(64, 200, ?G9)

- md:srl\_compare(64, 200, "\<")

### md:number(11934)

Yes.

### md:is(?Z, md:native(`add(11934, mul(4862, 1))`, \[11934, 4862, 1\]))

- md:is(16796, md:native(`add(11934, mul(4862, 1))`, \[11934, 4862, 1\]))

### md:eval(md:native(`add(11934, mul(4862, 1))`, \[11934, 4862, 1\]), ?H9)

- md:eval(md:native(`add(11934, mul(4862, 1))`, \[11934, 4862, 1\]), 16796)

### md:all\_native(\[11934, 4862, 1\])

Yes.

### md:number(65)

Yes.

### md:is(?V, md:native(`add(65, 1)`, \[65\]))

- md:is(66, md:native(`add(65, 1)`, \[65\]))

### md:eval(md:native(`add(65, 1)`, \[65\]), ?I9)

- md:eval(md:native(`add(65, 1)`, \[65\]), 66)

### md:all\_native(\[65\])

Yes.

### md:compare(le, 66, 200)

Yes.

### md:order(66, 200, ?J9)

- md:order(66, 200, "\<")

### md:srl\_compare(66, 200, ?K9)

- md:srl\_compare(66, 200, "\<")

### md:number(16796)

Yes.

### md:is(?Z, md:native(`add(0, mul(1, 16796))`, \[0, 1, 16796\]))

- md:is(16796, md:native(`add(0, mul(1, 16796))`, \[0, 1, 16796\]))

### md:eval(md:native(`add(0, mul(1, 16796))`, \[0, 1, 16796\]), ?L9)

- md:eval(md:native(`add(0, mul(1, 16796))`, \[0, 1, 16796\]), 16796)

### md:all\_native(\[0, 1, 16796\])

Yes.

### md:all\_native(\[16796\])

Yes.

### md:is(?V, md:native(`add(66, 1)`, \[66\]))

- md:is(67, md:native(`add(66, 1)`, \[66\]))

### md:eval(md:native(`add(66, 1)`, \[66\]), ?M9)

- md:eval(md:native(`add(66, 1)`, \[66\]), 67)

### md:all\_native(\[66\])

Yes.

### md:compare(le, 67, 200)

Yes.

### md:order(67, 200, ?N9)

- md:order(67, 200, "\<")

### md:srl\_compare(67, 200, ?O9)

- md:srl\_compare(67, 200, "\<")

### md:is(?Z, md:native(`add(16796, mul(1, 4862))`, \[16796, 1, 4862\]))

- md:is(21658, md:native(`add(16796, mul(1, 4862))`, \[16796, 1, 4862\]))

### md:eval(md:native(`add(16796, mul(1, 4862))`, \[16796, 1, 4862\]), ?P9)

- md:eval(md:native(`add(16796, mul(1, 4862))`, \[16796, 1, 4862\]), 21658)

### md:all\_native(\[16796, 1, 4862\])

Yes.

### md:number(67)

Yes.

### md:is(?V, md:native(`add(67, 1)`, \[67\]))

- md:is(68, md:native(`add(67, 1)`, \[67\]))

### md:eval(md:native(`add(67, 1)`, \[67\]), ?Q9)

- md:eval(md:native(`add(67, 1)`, \[67\]), 68)

### md:all\_native(\[67\])

Yes.

### md:compare(le, 68, 200)

Yes.

### md:order(68, 200, ?R9)

- md:order(68, 200, "\<")

### md:srl\_compare(68, 200, ?S9)

- md:srl\_compare(68, 200, "\<")

### md:number(21658)

Yes.

### md:is(?Z, md:native(`add(21658, mul(2, 1430))`, \[21658, 2, 1430\]))

- md:is(24518, md:native(`add(21658, mul(2, 1430))`, \[21658, 2, 1430\]))

### md:eval(md:native(`add(21658, mul(2, 1430))`, \[21658, 2, 1430\]), ?T9)

- md:eval(md:native(`add(21658, mul(2, 1430))`, \[21658, 2, 1430\]), 24518)

### md:all\_native(\[21658, 2, 1430\])

Yes.

### md:number(68)

Yes.

### md:is(?V, md:native(`add(68, 1)`, \[68\]))

- md:is(69, md:native(`add(68, 1)`, \[68\]))

### md:eval(md:native(`add(68, 1)`, \[68\]), ?U9)

- md:eval(md:native(`add(68, 1)`, \[68\]), 69)

### md:all\_native(\[68\])

Yes.

### md:compare(le, 69, 200)

Yes.

### md:order(69, 200, ?V9)

- md:order(69, 200, "\<")

### md:srl\_compare(69, 200, ?W9)

- md:srl\_compare(69, 200, "\<")

### md:number(24518)

Yes.

### md:is(?Z, md:native(`add(24518, mul(5, 429))`, \[24518, 5, 429\]))

- md:is(26663, md:native(`add(24518, mul(5, 429))`, \[24518, 5, 429\]))

### md:eval(md:native(`add(24518, mul(5, 429))`, \[24518, 5, 429\]), ?X9)

- md:eval(md:native(`add(24518, mul(5, 429))`, \[24518, 5, 429\]), 26663)

### md:all\_native(\[24518, 5, 429\])

Yes.

### md:number(69)

Yes.

### md:is(?V, md:native(`add(69, 1)`, \[69\]))

- md:is(70, md:native(`add(69, 1)`, \[69\]))

### md:eval(md:native(`add(69, 1)`, \[69\]), ?Y9)

- md:eval(md:native(`add(69, 1)`, \[69\]), 70)

### md:all\_native(\[69\])

Yes.

### md:compare(le, 70, 200)

Yes.

### md:order(70, 200, ?Z9)

- md:order(70, 200, "\<")

### md:srl\_compare(70, 200, ?A10)

- md:srl\_compare(70, 200, "\<")

### md:number(26663)

Yes.

### md:is(?Z, md:native(`add(26663, mul(14, 132))`, \[26663, 14, 132\]))

- md:is(28511, md:native(`add(26663, mul(14, 132))`, \[26663, 14, 132\]))

### md:eval(md:native(`add(26663, mul(14, 132))`, \[26663, 14, 132\]), ?B10)

- md:eval(md:native(`add(26663, mul(14, 132))`, \[26663, 14, 132\]), 28511)

### md:all\_native(\[26663, 14, 132\])

Yes.

### md:number(70)

Yes.

### md:is(?V, md:native(`add(70, 1)`, \[70\]))

- md:is(71, md:native(`add(70, 1)`, \[70\]))

### md:eval(md:native(`add(70, 1)`, \[70\]), ?C10)

- md:eval(md:native(`add(70, 1)`, \[70\]), 71)

### md:all\_native(\[70\])

Yes.

### md:compare(le, 71, 200)

Yes.

### md:order(71, 200, ?D10)

- md:order(71, 200, "\<")

### md:srl\_compare(71, 200, ?E10)

- md:srl\_compare(71, 200, "\<")

### md:number(28511)

Yes.

### md:is(?Z, md:native(`add(28511, mul(42, 42))`, \[28511, 42, 42\]))

- md:is(30275, md:native(`add(28511, mul(42, 42))`, \[28511, 42, 42\]))

### md:eval(md:native(`add(28511, mul(42, 42))`, \[28511, 42, 42\]), ?F10)

- md:eval(md:native(`add(28511, mul(42, 42))`, \[28511, 42, 42\]), 30275)

### md:all\_native(\[28511, 42, 42\])

Yes.

### md:number(71)

Yes.

### md:is(?V, md:native(`add(71, 1)`, \[71\]))

- md:is(72, md:native(`add(71, 1)`, \[71\]))

### md:eval(md:native(`add(71, 1)`, \[71\]), ?G10)

- md:eval(md:native(`add(71, 1)`, \[71\]), 72)

### md:all\_native(\[71\])

Yes.

### md:compare(le, 72, 200)

Yes.

### md:order(72, 200, ?H10)

- md:order(72, 200, "\<")

### md:srl\_compare(72, 200, ?I10)

- md:srl\_compare(72, 200, "\<")

### md:number(30275)

Yes.

### md:is(?Z, md:native(`add(30275, mul(132, 14))`, \[30275, 132, 14\]))

- md:is(32123, md:native(`add(30275, mul(132, 14))`, \[30275, 132, 14\]))

### md:eval(md:native(`add(30275, mul(132, 14))`, \[30275, 132, 14\]), ?J10)

- md:eval(md:native(`add(30275, mul(132, 14))`, \[30275, 132, 14\]), 32123)

### md:all\_native(\[30275, 132, 14\])

Yes.

### md:number(72)

Yes.

### md:is(?V, md:native(`add(72, 1)`, \[72\]))

- md:is(73, md:native(`add(72, 1)`, \[72\]))

### md:eval(md:native(`add(72, 1)`, \[72\]), ?K10)

- md:eval(md:native(`add(72, 1)`, \[72\]), 73)

### md:all\_native(\[72\])

Yes.

### md:compare(le, 73, 200)

Yes.

### md:order(73, 200, ?L10)

- md:order(73, 200, "\<")

### md:srl\_compare(73, 200, ?M10)

- md:srl\_compare(73, 200, "\<")

### md:number(32123)

Yes.

### md:is(?Z, md:native(`add(32123, mul(429, 5))`, \[32123, 429, 5\]))

- md:is(34268, md:native(`add(32123, mul(429, 5))`, \[32123, 429, 5\]))

### md:eval(md:native(`add(32123, mul(429, 5))`, \[32123, 429, 5\]), ?N10)

- md:eval(md:native(`add(32123, mul(429, 5))`, \[32123, 429, 5\]), 34268)

### md:all\_native(\[32123, 429, 5\])

Yes.

### md:number(73)

Yes.

### md:is(?V, md:native(`add(73, 1)`, \[73\]))

- md:is(74, md:native(`add(73, 1)`, \[73\]))

### md:eval(md:native(`add(73, 1)`, \[73\]), ?O10)

- md:eval(md:native(`add(73, 1)`, \[73\]), 74)

### md:all\_native(\[73\])

Yes.

### md:compare(le, 74, 200)

Yes.

### md:order(74, 200, ?P10)

- md:order(74, 200, "\<")

### md:srl\_compare(74, 200, ?Q10)

- md:srl\_compare(74, 200, "\<")

### md:number(34268)

Yes.

### md:is(?Z, md:native(`add(34268, mul(1430, 2))`, \[34268, 1430, 2\]))

- md:is(37128, md:native(`add(34268, mul(1430, 2))`, \[34268, 1430, 2\]))

### md:eval(md:native(`add(34268, mul(1430, 2))`, \[34268, 1430, 2\]), ?R10)

- md:eval(md:native(`add(34268, mul(1430, 2))`, \[34268, 1430, 2\]), 37128)

### md:all\_native(\[34268, 1430, 2\])

Yes.

### md:number(74)

Yes.

### md:is(?V, md:native(`add(74, 1)`, \[74\]))

- md:is(75, md:native(`add(74, 1)`, \[74\]))

### md:eval(md:native(`add(74, 1)`, \[74\]), ?S10)

- md:eval(md:native(`add(74, 1)`, \[74\]), 75)

### md:all\_native(\[74\])

Yes.

### md:compare(le, 75, 200)

Yes.

### md:order(75, 200, ?T10)

- md:order(75, 200, "\<")

### md:srl\_compare(75, 200, ?U10)

- md:srl\_compare(75, 200, "\<")

### md:number(37128)

Yes.

### md:is(?Z, md:native(`add(37128, mul(4862, 1))`, \[37128, 4862, 1\]))

- md:is(41990, md:native(`add(37128, mul(4862, 1))`, \[37128, 4862, 1\]))

### md:eval(md:native(`add(37128, mul(4862, 1))`, \[37128, 4862, 1\]), ?V10)

- md:eval(md:native(`add(37128, mul(4862, 1))`, \[37128, 4862, 1\]), 41990)

### md:all\_native(\[37128, 4862, 1\])

Yes.

### md:number(75)

Yes.

### md:is(?V, md:native(`add(75, 1)`, \[75\]))

- md:is(76, md:native(`add(75, 1)`, \[75\]))

### md:eval(md:native(`add(75, 1)`, \[75\]), ?W10)

- md:eval(md:native(`add(75, 1)`, \[75\]), 76)

### md:all\_native(\[75\])

Yes.

### md:compare(le, 76, 200)

Yes.

### md:order(76, 200, ?X10)

- md:order(76, 200, "\<")

### md:srl\_compare(76, 200, ?Y10)

- md:srl\_compare(76, 200, "\<")

### md:number(41990)

Yes.

### md:is(?Z, md:native(`add(41990, mul(16796, 1))`, \[41990, 16796, 1\]))

- md:is(58786, md:native(`add(41990, mul(16796, 1))`, \[41990, 16796, 1\]))

### md:eval(md:native(`add(41990, mul(16796, 1))`, \[41990, 16796, 1\]), ?Z10)

- md:eval(md:native(`add(41990, mul(16796, 1))`, \[41990, 16796, 1\]), 58786)

### md:all\_native(\[41990, 16796, 1\])

Yes.

### md:number(77)

Yes.

### md:is(?V, md:native(`add(77, 1)`, \[77\]))

- md:is(78, md:native(`add(77, 1)`, \[77\]))

### md:eval(md:native(`add(77, 1)`, \[77\]), ?A11)

- md:eval(md:native(`add(77, 1)`, \[77\]), 78)

### md:all\_native(\[77\])

Yes.

### md:compare(le, 78, 200)

Yes.

### md:order(78, 200, ?B11)

- md:order(78, 200, "\<")

### md:srl\_compare(78, 200, ?C11)

- md:srl\_compare(78, 200, "\<")

### md:number(58786)

Yes.

### md:is(?Z, md:native(`add(0, mul(1, 58786))`, \[0, 1, 58786\]))

- md:is(58786, md:native(`add(0, mul(1, 58786))`, \[0, 1, 58786\]))

### md:eval(md:native(`add(0, mul(1, 58786))`, \[0, 1, 58786\]), ?D11)

- md:eval(md:native(`add(0, mul(1, 58786))`, \[0, 1, 58786\]), 58786)

### md:all\_native(\[0, 1, 58786\])

Yes.

### md:all\_native(\[58786\])

Yes.

### md:number(78)

Yes.

### md:is(?V, md:native(`add(78, 1)`, \[78\]))

- md:is(79, md:native(`add(78, 1)`, \[78\]))

### md:eval(md:native(`add(78, 1)`, \[78\]), ?E11)

- md:eval(md:native(`add(78, 1)`, \[78\]), 79)

### md:all\_native(\[78\])

Yes.

### md:compare(le, 79, 200)

Yes.

### md:order(79, 200, ?F11)

- md:order(79, 200, "\<")

### md:srl\_compare(79, 200, ?G11)

- md:srl\_compare(79, 200, "\<")

### md:is(?Z, md:native(`add(58786, mul(1, 16796))`, \[58786, 1, 16796\]))

- md:is(75582, md:native(`add(58786, mul(1, 16796))`, \[58786, 1, 16796\]))

### md:eval(md:native(`add(58786, mul(1, 16796))`, \[58786, 1, 16796\]), ?H11)

- md:eval(md:native(`add(58786, mul(1, 16796))`, \[58786, 1, 16796\]), 75582)

### md:all\_native(\[58786, 1, 16796\])

Yes.

### md:number(79)

Yes.

### md:is(?V, md:native(`add(79, 1)`, \[79\]))

- md:is(80, md:native(`add(79, 1)`, \[79\]))

### md:eval(md:native(`add(79, 1)`, \[79\]), ?I11)

- md:eval(md:native(`add(79, 1)`, \[79\]), 80)

### md:all\_native(\[79\])

Yes.

### md:compare(le, 80, 200)

Yes.

### md:order(80, 200, ?J11)

- md:order(80, 200, "\<")

### md:srl\_compare(80, 200, ?K11)

- md:srl\_compare(80, 200, "\<")

### md:number(75582)

Yes.

### md:is(?Z, md:native(`add(75582, mul(2, 4862))`, \[75582, 2, 4862\]))

- md:is(85306, md:native(`add(75582, mul(2, 4862))`, \[75582, 2, 4862\]))

### md:eval(md:native(`add(75582, mul(2, 4862))`, \[75582, 2, 4862\]), ?L11)

- md:eval(md:native(`add(75582, mul(2, 4862))`, \[75582, 2, 4862\]), 85306)

### md:all\_native(\[75582, 2, 4862\])

Yes.

### md:number(80)

Yes.

### md:is(?V, md:native(`add(80, 1)`, \[80\]))

- md:is(81, md:native(`add(80, 1)`, \[80\]))

### md:eval(md:native(`add(80, 1)`, \[80\]), ?M11)

- md:eval(md:native(`add(80, 1)`, \[80\]), 81)

### md:all\_native(\[80\])

Yes.

### md:compare(le, 81, 200)

Yes.

### md:order(81, 200, ?N11)

- md:order(81, 200, "\<")

### md:srl\_compare(81, 200, ?O11)

- md:srl\_compare(81, 200, "\<")

### md:number(85306)

Yes.

### md:is(?Z, md:native(`add(85306, mul(5, 1430))`, \[85306, 5, 1430\]))

- md:is(92456, md:native(`add(85306, mul(5, 1430))`, \[85306, 5, 1430\]))

### md:eval(md:native(`add(85306, mul(5, 1430))`, \[85306, 5, 1430\]), ?P11)

- md:eval(md:native(`add(85306, mul(5, 1430))`, \[85306, 5, 1430\]), 92456)

### md:all\_native(\[85306, 5, 1430\])

Yes.

### md:number(81)

Yes.

### md:is(?V, md:native(`add(81, 1)`, \[81\]))

- md:is(82, md:native(`add(81, 1)`, \[81\]))

### md:eval(md:native(`add(81, 1)`, \[81\]), ?Q11)

- md:eval(md:native(`add(81, 1)`, \[81\]), 82)

### md:all\_native(\[81\])

Yes.

### md:compare(le, 82, 200)

Yes.

### md:order(82, 200, ?R11)

- md:order(82, 200, "\<")

### md:srl\_compare(82, 200, ?S11)

- md:srl\_compare(82, 200, "\<")

### md:number(92456)

Yes.

### md:is(?Z, md:native(`add(92456, mul(14, 429))`, \[92456, 14, 429\]))

- md:is(98462, md:native(`add(92456, mul(14, 429))`, \[92456, 14, 429\]))

### md:eval(md:native(`add(92456, mul(14, 429))`, \[92456, 14, 429\]), ?T11)

- md:eval(md:native(`add(92456, mul(14, 429))`, \[92456, 14, 429\]), 98462)

### md:all\_native(\[92456, 14, 429\])

Yes.

### md:number(82)

Yes.

### md:is(?V, md:native(`add(82, 1)`, \[82\]))

- md:is(83, md:native(`add(82, 1)`, \[82\]))

### md:eval(md:native(`add(82, 1)`, \[82\]), ?U11)

- md:eval(md:native(`add(82, 1)`, \[82\]), 83)

### md:all\_native(\[82\])

Yes.

### md:compare(le, 83, 200)

Yes.

### md:order(83, 200, ?V11)

- md:order(83, 200, "\<")

### md:srl\_compare(83, 200, ?W11)

- md:srl\_compare(83, 200, "\<")

### md:number(98462)

Yes.

### md:is(?Z, md:native(`add(98462, mul(42, 132))`, \[98462, 42, 132\]))

- md:is(104006, md:native(`add(98462, mul(42, 132))`, \[98462, 42, 132\]))

### md:eval(md:native(`add(98462, mul(42, 132))`, \[98462, 42, 132\]), ?X11)

- md:eval(md:native(`add(98462, mul(42, 132))`, \[98462, 42, 132\]), 104006)

### md:all\_native(\[98462, 42, 132\])

Yes.

### md:number(83)

Yes.

### md:is(?V, md:native(`add(83, 1)`, \[83\]))

- md:is(84, md:native(`add(83, 1)`, \[83\]))

### md:eval(md:native(`add(83, 1)`, \[83\]), ?Y11)

- md:eval(md:native(`add(83, 1)`, \[83\]), 84)

### md:all\_native(\[83\])

Yes.

### md:compare(le, 84, 200)

Yes.

### md:order(84, 200, ?Z11)

- md:order(84, 200, "\<")

### md:srl\_compare(84, 200, ?A12)

- md:srl\_compare(84, 200, "\<")

### md:number(104006)

Yes.

### md:is(?Z, md:native(`add(104006, mul(132, 42))`, \[104006, 132, 42\]))

- md:is(109550, md:native(`add(104006, mul(132, 42))`, \[104006, 132, 42\]))

### md:eval(md:native(`add(104006, mul(132, 42))`, \[104006, 132, 42\]), ?B12)

- md:eval(md:native(`add(104006, mul(132, 42))`, \[104006, 132, 42\]), 109550)

### md:all\_native(\[104006, 132, 42\])

Yes.

### md:number(84)

Yes.

### md:is(?V, md:native(`add(84, 1)`, \[84\]))

- md:is(85, md:native(`add(84, 1)`, \[84\]))

### md:eval(md:native(`add(84, 1)`, \[84\]), ?C12)

- md:eval(md:native(`add(84, 1)`, \[84\]), 85)

### md:all\_native(\[84\])

Yes.

### md:compare(le, 85, 200)

Yes.

### md:order(85, 200, ?D12)

- md:order(85, 200, "\<")

### md:srl\_compare(85, 200, ?E12)

- md:srl\_compare(85, 200, "\<")

### md:number(109550)

Yes.

### md:is(?Z, md:native(`add(109550, mul(429, 14))`, \[109550, 429, 14\]))

- md:is(115556, md:native(`add(109550, mul(429, 14))`, \[109550, 429, 14\]))

### md:eval(md:native(`add(109550, mul(429, 14))`, \[109550, 429, 14\]), ?F12)

- md:eval(md:native(`add(109550, mul(429, 14))`, \[109550, 429, 14\]), 115556)

### md:all\_native(\[109550, 429, 14\])

Yes.

### md:number(85)

Yes.

### md:is(?V, md:native(`add(85, 1)`, \[85\]))

- md:is(86, md:native(`add(85, 1)`, \[85\]))

### md:eval(md:native(`add(85, 1)`, \[85\]), ?G12)

- md:eval(md:native(`add(85, 1)`, \[85\]), 86)

### md:all\_native(\[85\])

Yes.

### md:compare(le, 86, 200)

Yes.

### md:order(86, 200, ?H12)

- md:order(86, 200, "\<")

### md:srl\_compare(86, 200, ?I12)

- md:srl\_compare(86, 200, "\<")

### md:number(115556)

Yes.

### md:is(?Z, md:native(`add(115556, mul(1430, 5))`, \[115556, 1430, 5\]))

- md:is(122706, md:native(`add(115556, mul(1430, 5))`, \[115556, 1430, 5\]))

### md:eval(md:native(`add(115556, mul(1430, 5))`, \[115556, 1430, 5\]), ?J12)

- md:eval(md:native(`add(115556, mul(1430, 5))`, \[115556, 1430, 5\]), 122706)

### md:all\_native(\[115556, 1430, 5\])

Yes.

### md:number(86)

Yes.

### md:is(?V, md:native(`add(86, 1)`, \[86\]))

- md:is(87, md:native(`add(86, 1)`, \[86\]))

### md:eval(md:native(`add(86, 1)`, \[86\]), ?K12)

- md:eval(md:native(`add(86, 1)`, \[86\]), 87)

### md:all\_native(\[86\])

Yes.

### md:compare(le, 87, 200)

Yes.

### md:order(87, 200, ?L12)

- md:order(87, 200, "\<")

### md:srl\_compare(87, 200, ?M12)

- md:srl\_compare(87, 200, "\<")

### md:number(122706)

Yes.

### md:is(?Z, md:native(`add(122706, mul(4862, 2))`, \[122706, 4862, 2\]))

- md:is(132430, md:native(`add(122706, mul(4862, 2))`, \[122706, 4862, 2\]))

### md:eval(md:native(`add(122706, mul(4862, 2))`, \[122706, 4862, 2\]), ?N12)

- md:eval(md:native(`add(122706, mul(4862, 2))`, \[122706, 4862, 2\]), 132430)

### md:all\_native(\[122706, 4862, 2\])

Yes.

### md:number(87)

Yes.

### md:is(?V, md:native(`add(87, 1)`, \[87\]))

- md:is(88, md:native(`add(87, 1)`, \[87\]))

### md:eval(md:native(`add(87, 1)`, \[87\]), ?O12)

- md:eval(md:native(`add(87, 1)`, \[87\]), 88)

### md:all\_native(\[87\])

Yes.

### md:compare(le, 88, 200)

Yes.

### md:order(88, 200, ?P12)

- md:order(88, 200, "\<")

### md:srl\_compare(88, 200, ?Q12)

- md:srl\_compare(88, 200, "\<")

### md:number(132430)

Yes.

### md:is(?Z, md:native(`add(132430, mul(16796, 1))`, \[132430, 16796, 1\]))

- md:is(149226, md:native(`add(132430, mul(16796, 1))`, \[132430, 16796, 1\]))

### md:eval(md:native(`add(132430, mul(16796, 1))`, \[132430, 16796, 1\]), ?R12)

- md:eval(md:native(`add(132430, mul(16796, 1))`, \[132430, 16796, 1\]), 149226)

### md:all\_native(\[132430, 16796, 1\])

Yes.

### md:number(88)

Yes.

### md:is(?V, md:native(`add(88, 1)`, \[88\]))

- md:is(89, md:native(`add(88, 1)`, \[88\]))

### md:eval(md:native(`add(88, 1)`, \[88\]), ?S12)

- md:eval(md:native(`add(88, 1)`, \[88\]), 89)

### md:all\_native(\[88\])

Yes.

### md:compare(le, 89, 200)

Yes.

### md:order(89, 200, ?T12)

- md:order(89, 200, "\<")

### md:srl\_compare(89, 200, ?U12)

- md:srl\_compare(89, 200, "\<")

### md:number(149226)

Yes.

### md:is(?Z, md:native(`add(149226, mul(58786, 1))`, \[149226, 58786, 1\]))

- md:is(208012, md:native(`add(149226, mul(58786, 1))`, \[149226, 58786, 1\]))

### md:eval(md:native(`add(149226, mul(58786, 1))`, \[149226, 58786, 1\]), ?V12)

- md:eval(md:native(`add(149226, mul(58786, 1))`, \[149226, 58786, 1\]), 208012)

### md:all\_native(\[149226, 58786, 1\])

Yes.

### md:is(?V, md:native(`add(90, 1)`, \[90\]))

- md:is(91, md:native(`add(90, 1)`, \[90\]))

### md:eval(md:native(`add(90, 1)`, \[90\]), ?W12)

- md:eval(md:native(`add(90, 1)`, \[90\]), 91)

### md:all\_native(\[90\])

Yes.

### md:compare(le, 91, 200)

Yes.

### md:order(91, 200, ?X12)

- md:order(91, 200, "\<")

### md:srl\_compare(91, 200, ?Y12)

- md:srl\_compare(91, 200, "\<")

### md:number(208012)

Yes.

### md:is(?Z, md:native(`add(0, mul(1, 208012))`, \[0, 1, 208012\]))

- md:is(208012, md:native(`add(0, mul(1, 208012))`, \[0, 1, 208012\]))

### md:eval(md:native(`add(0, mul(1, 208012))`, \[0, 1, 208012\]), ?Z12)

- md:eval(md:native(`add(0, mul(1, 208012))`, \[0, 1, 208012\]), 208012)

### md:all\_native(\[0, 1, 208012\])

Yes.

### md:all\_native(\[208012\])

Yes.

### md:number(91)

Yes.

### md:is(?V, md:native(`add(91, 1)`, \[91\]))

- md:is(92, md:native(`add(91, 1)`, \[91\]))

### md:eval(md:native(`add(91, 1)`, \[91\]), ?A13)

- md:eval(md:native(`add(91, 1)`, \[91\]), 92)

### md:all\_native(\[91\])

Yes.

### md:compare(le, 92, 200)

Yes.

### md:order(92, 200, ?B13)

- md:order(92, 200, "\<")

### md:srl\_compare(92, 200, ?C13)

- md:srl\_compare(92, 200, "\<")

### md:is(?Z, md:native(`add(208012, mul(1, 58786))`, \[208012, 1, 58786\]))

- md:is(266798, md:native(`add(208012, mul(1, 58786))`, \[208012, 1, 58786\]))

### md:eval(md:native(`add(208012, mul(1, 58786))`, \[208012, 1, 58786\]), ?D13)

- md:eval(md:native(`add(208012, mul(1, 58786))`, \[208012, 1, 58786\]), 266798)

### md:all\_native(\[208012, 1, 58786\])

Yes.

### md:number(92)

Yes.

### md:is(?V, md:native(`add(92, 1)`, \[92\]))

- md:is(93, md:native(`add(92, 1)`, \[92\]))

### md:eval(md:native(`add(92, 1)`, \[92\]), ?E13)

- md:eval(md:native(`add(92, 1)`, \[92\]), 93)

### md:all\_native(\[92\])

Yes.

### md:compare(le, 93, 200)

Yes.

### md:order(93, 200, ?F13)

- md:order(93, 200, "\<")

### md:srl\_compare(93, 200, ?G13)

- md:srl\_compare(93, 200, "\<")

### md:number(266798)

Yes.

### md:is(?Z, md:native(`add(266798, mul(2, 16796))`, \[266798, 2, 16796\]))

- md:is(300390, md:native(`add(266798, mul(2, 16796))`, \[266798, 2, 16796\]))

### md:eval(md:native(`add(266798, mul(2, 16796))`, \[266798, 2, 16796\]), ?H13)

- md:eval(md:native(`add(266798, mul(2, 16796))`, \[266798, 2, 16796\]), 300390)

### md:all\_native(\[266798, 2, 16796\])

Yes.

### md:number(93)

Yes.

### md:is(?V, md:native(`add(93, 1)`, \[93\]))

- md:is(94, md:native(`add(93, 1)`, \[93\]))

### md:eval(md:native(`add(93, 1)`, \[93\]), ?I13)

- md:eval(md:native(`add(93, 1)`, \[93\]), 94)

### md:all\_native(\[93\])

Yes.

### md:compare(le, 94, 200)

Yes.

### md:order(94, 200, ?J13)

- md:order(94, 200, "\<")

### md:srl\_compare(94, 200, ?K13)

- md:srl\_compare(94, 200, "\<")

### md:number(300390)

Yes.

### md:is(?Z, md:native(`add(300390, mul(5, 4862))`, \[300390, 5, 4862\]))

- md:is(324700, md:native(`add(300390, mul(5, 4862))`, \[300390, 5, 4862\]))

### md:eval(md:native(`add(300390, mul(5, 4862))`, \[300390, 5, 4862\]), ?L13)

- md:eval(md:native(`add(300390, mul(5, 4862))`, \[300390, 5, 4862\]), 324700)

### md:all\_native(\[300390, 5, 4862\])

Yes.

### md:number(94)

Yes.

### md:is(?V, md:native(`add(94, 1)`, \[94\]))

- md:is(95, md:native(`add(94, 1)`, \[94\]))

### md:eval(md:native(`add(94, 1)`, \[94\]), ?M13)

- md:eval(md:native(`add(94, 1)`, \[94\]), 95)

### md:all\_native(\[94\])

Yes.

### md:compare(le, 95, 200)

Yes.

### md:order(95, 200, ?N13)

- md:order(95, 200, "\<")

### md:srl\_compare(95, 200, ?O13)

- md:srl\_compare(95, 200, "\<")

### md:number(324700)

Yes.

### md:is(?Z, md:native(`add(324700, mul(14, 1430))`, \[324700, 14, 1430\]))

- md:is(344720, md:native(`add(324700, mul(14, 1430))`, \[324700, 14, 1430\]))

### md:eval(md:native(`add(324700, mul(14, 1430))`, \[324700, 14, 1430\]), ?P13)

- md:eval(md:native(`add(324700, mul(14, 1430))`, \[324700, 14, 1430\]), 344720)

### md:all\_native(\[324700, 14, 1430\])

Yes.

### md:number(95)

Yes.

### md:is(?V, md:native(`add(95, 1)`, \[95\]))

- md:is(96, md:native(`add(95, 1)`, \[95\]))

### md:eval(md:native(`add(95, 1)`, \[95\]), ?Q13)

- md:eval(md:native(`add(95, 1)`, \[95\]), 96)

### md:all\_native(\[95\])

Yes.

### md:compare(le, 96, 200)

Yes.

### md:order(96, 200, ?R13)

- md:order(96, 200, "\<")

### md:srl\_compare(96, 200, ?S13)

- md:srl\_compare(96, 200, "\<")

### md:number(344720)

Yes.

### md:is(?Z, md:native(`add(344720, mul(42, 429))`, \[344720, 42, 429\]))

- md:is(362738, md:native(`add(344720, mul(42, 429))`, \[344720, 42, 429\]))

### md:eval(md:native(`add(344720, mul(42, 429))`, \[344720, 42, 429\]), ?T13)

- md:eval(md:native(`add(344720, mul(42, 429))`, \[344720, 42, 429\]), 362738)

### md:all\_native(\[344720, 42, 429\])

Yes.

### md:number(96)

Yes.

### md:is(?V, md:native(`add(96, 1)`, \[96\]))

- md:is(97, md:native(`add(96, 1)`, \[96\]))

### md:eval(md:native(`add(96, 1)`, \[96\]), ?U13)

- md:eval(md:native(`add(96, 1)`, \[96\]), 97)

### md:all\_native(\[96\])

Yes.

### md:compare(le, 97, 200)

Yes.

### md:order(97, 200, ?V13)

- md:order(97, 200, "\<")

### md:srl\_compare(97, 200, ?W13)

- md:srl\_compare(97, 200, "\<")

### md:number(362738)

Yes.

### md:is(?Z, md:native(`add(362738, mul(132, 132))`, \[362738, 132, 132\]))

- md:is(380162, md:native(`add(362738, mul(132, 132))`, \[362738, 132, 132\]))

### md:eval(md:native(`add(362738, mul(132, 132))`, \[362738, 132, 132\]), ?X13)

- md:eval(md:native(`add(362738, mul(132, 132))`, \[362738, 132, 132\]), 380162)

### md:all\_native(\[362738, 132, 132\])

Yes.

### md:number(97)

Yes.

### md:is(?V, md:native(`add(97, 1)`, \[97\]))

- md:is(98, md:native(`add(97, 1)`, \[97\]))

### md:eval(md:native(`add(97, 1)`, \[97\]), ?Y13)

- md:eval(md:native(`add(97, 1)`, \[97\]), 98)

### md:all\_native(\[97\])

Yes.

### md:compare(le, 98, 200)

Yes.

### md:order(98, 200, ?Z13)

- md:order(98, 200, "\<")

### md:srl\_compare(98, 200, ?A14)

- md:srl\_compare(98, 200, "\<")

### md:number(380162)

Yes.

### md:is(?Z, md:native(`add(380162, mul(429, 42))`, \[380162, 429, 42\]))

- md:is(398180, md:native(`add(380162, mul(429, 42))`, \[380162, 429, 42\]))

### md:eval(md:native(`add(380162, mul(429, 42))`, \[380162, 429, 42\]), ?B14)

- md:eval(md:native(`add(380162, mul(429, 42))`, \[380162, 429, 42\]), 398180)

### md:all\_native(\[380162, 429, 42\])

Yes.

### md:number(98)

Yes.

### md:is(?V, md:native(`add(98, 1)`, \[98\]))

- md:is(99, md:native(`add(98, 1)`, \[98\]))

### md:eval(md:native(`add(98, 1)`, \[98\]), ?C14)

- md:eval(md:native(`add(98, 1)`, \[98\]), 99)

### md:all\_native(\[98\])

Yes.

### md:compare(le, 99, 200)

Yes.

### md:order(99, 200, ?D14)

- md:order(99, 200, "\<")

### md:srl\_compare(99, 200, ?E14)

- md:srl\_compare(99, 200, "\<")

### md:number(398180)

Yes.

### md:is(?Z, md:native(`add(398180, mul(1430, 14))`, \[398180, 1430, 14\]))

- md:is(418200, md:native(`add(398180, mul(1430, 14))`, \[398180, 1430, 14\]))

### md:eval(md:native(`add(398180, mul(1430, 14))`, \[398180, 1430, 14\]), ?F14)

- md:eval(md:native(`add(398180, mul(1430, 14))`, \[398180, 1430, 14\]), 418200)

### md:all\_native(\[398180, 1430, 14\])

Yes.

### md:number(99)

Yes.

### md:is(?V, md:native(`add(99, 1)`, \[99\]))

- md:is(100, md:native(`add(99, 1)`, \[99\]))

### md:eval(md:native(`add(99, 1)`, \[99\]), ?G14)

- md:eval(md:native(`add(99, 1)`, \[99\]), 100)

### md:all\_native(\[99\])

Yes.

### md:compare(le, 100, 200)

Yes.

### md:order(100, 200, ?H14)

- md:order(100, 200, "\<")

### md:srl\_compare(100, 200, ?I14)

- md:srl\_compare(100, 200, "\<")

### md:number(418200)

Yes.

### md:is(?Z, md:native(`add(418200, mul(4862, 5))`, \[418200, 4862, 5\]))

- md:is(442510, md:native(`add(418200, mul(4862, 5))`, \[418200, 4862, 5\]))

### md:eval(md:native(`add(418200, mul(4862, 5))`, \[418200, 4862, 5\]), ?J14)

- md:eval(md:native(`add(418200, mul(4862, 5))`, \[418200, 4862, 5\]), 442510)

### md:all\_native(\[418200, 4862, 5\])

Yes.

### md:number(100)

Yes.

### md:is(?V, md:native(`add(100, 1)`, \[100\]))

- md:is(101, md:native(`add(100, 1)`, \[100\]))

### md:eval(md:native(`add(100, 1)`, \[100\]), ?K14)

- md:eval(md:native(`add(100, 1)`, \[100\]), 101)

### md:all\_native(\[100\])

Yes.

### md:compare(le, 101, 200)

Yes.

### md:order(101, 200, ?L14)

- md:order(101, 200, "\<")

### md:srl\_compare(101, 200, ?M14)

- md:srl\_compare(101, 200, "\<")

### md:number(442510)

Yes.

### md:is(?Z, md:native(`add(442510, mul(16796, 2))`, \[442510, 16796, 2\]))

- md:is(476102, md:native(`add(442510, mul(16796, 2))`, \[442510, 16796, 2\]))

### md:eval(md:native(`add(442510, mul(16796, 2))`, \[442510, 16796, 2\]), ?N14)

- md:eval(md:native(`add(442510, mul(16796, 2))`, \[442510, 16796, 2\]), 476102)

### md:all\_native(\[442510, 16796, 2\])

Yes.

### md:number(101)

Yes.

### md:is(?V, md:native(`add(101, 1)`, \[101\]))

- md:is(102, md:native(`add(101, 1)`, \[101\]))

### md:eval(md:native(`add(101, 1)`, \[101\]), ?O14)

- md:eval(md:native(`add(101, 1)`, \[101\]), 102)

### md:all\_native(\[101\])

Yes.

### md:compare(le, 102, 200)

Yes.

### md:order(102, 200, ?P14)

- md:order(102, 200, "\<")

### md:srl\_compare(102, 200, ?Q14)

- md:srl\_compare(102, 200, "\<")

### md:number(476102)

Yes.

### md:is(?Z, md:native(`add(476102, mul(58786, 1))`, \[476102, 58786, 1\]))

- md:is(534888, md:native(`add(476102, mul(58786, 1))`, \[476102, 58786, 1\]))

### md:eval(md:native(`add(476102, mul(58786, 1))`, \[476102, 58786, 1\]), ?R14)

- md:eval(md:native(`add(476102, mul(58786, 1))`, \[476102, 58786, 1\]), 534888)

### md:all\_native(\[476102, 58786, 1\])

Yes.

### md:number(102)

Yes.

### md:is(?V, md:native(`add(102, 1)`, \[102\]))

- md:is(103, md:native(`add(102, 1)`, \[102\]))

### md:eval(md:native(`add(102, 1)`, \[102\]), ?S14)

- md:eval(md:native(`add(102, 1)`, \[102\]), 103)

### md:all\_native(\[102\])

Yes.

### md:compare(le, 103, 200)

Yes.

### md:order(103, 200, ?T14)

- md:order(103, 200, "\<")

### md:srl\_compare(103, 200, ?U14)

- md:srl\_compare(103, 200, "\<")

### md:number(534888)

Yes.

### md:is(?Z, md:native(`add(534888, mul(208012, 1))`, \[534888, 208012, 1\]))

- md:is(742900, md:native(`add(534888, mul(208012, 1))`, \[534888, 208012, 1\]))

### md:eval(md:native(`add(534888, mul(208012, 1))`, \[534888, 208012, 1\]), ?V14)

- md:eval(md:native(`add(534888, mul(208012, 1))`, \[534888, 208012, 1\]), 742900)

### md:all\_native(\[534888, 208012, 1\])

Yes.

### work(?W14, ?X14, ?Y14, ?Z14, "\[\]", "\[\]", ?A15)

- work(1, 0, \[1\], \[1\], "\[\]", "\[\]", 1)
- work(4, 1, \[1, 1\], \[1, 1\], "\[\]", "\[\]", 2)
- work(8, 2, \[1, 1, 2\], \[2, 1, 1\], "\[\]", "\[\]", 5)
- work(13, 3, \[1, 1, 2, 5\], \[5, 2, 1, 1\], "\[\]", "\[\]", 14)
- work(19, 4, \[1, 1, 2, 5, 14\], \[14, 5, 2, 1, 1\], "\[\]", "\[\]", 42)
- work(26, 5, \[1, 1, 2, 5, 14, 42\], \[42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 132)
- work(34, 6, \[1, 1, 2, 5, 14, 42, 132\], \[132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 429)
- work(43, 7, \[1, 1, 2, 5, 14, 42, 132, 429\], \[429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 1430)
- work(53, 8, \[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 4862)
- work(64, 9, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 16796)
- work(76, 10, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 58786)
- work(89, 11, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 208012)
- work(103, 12, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\], \[208012, 58786, 16796, 4862, 1430, 429, 132, 42, 14, 5, 2, 1, 1\], "\[\]", "\[\]", 742900)

### md:is(?B15, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?C15)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:compare(le, 2, 200)

Yes.

### md:order(2, 200, ?D15)

- md:order(2, 200, "\<")

### md:srl\_compare(2, 200, ?E15)

- md:srl\_compare(2, 200, "\<")

### md:ordered(12)

Yes.

### md:compare(le, 1, 12)

Yes.

### md:order(1, 12, ?F15)

- md:order(1, 12, "\<")

### md:srl\_compare(1, 12, ?G15)

- md:srl\_compare(1, 12, "\<")

### md:join(\[`all([1])`, `one(1)`\], ?H15)

- md:join(\[`all([1])`, `one(1)`\], \[1, 1\])

### md:list(\[1\])

Yes.

### md:join(\[`one(1)`\], ?I15)

- md:join(\[`one(1)`\], \[1\])

### md:join("\[\]", ?J15)

- md:join("\[\]", "\[\]")

### md:append(\[1\], \[1\], ?K15)

- md:append(\[1\], \[1\], \[1, 1\])

### md:append("\[\]", \[1\], ?L15)

- md:append("\[\]", \[1\], \[1\])

### md:number(4)

Yes.

### md:is(?B15, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?M15)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 200)

Yes.

### md:order(5, 200, ?N15)

- md:order(5, 200, "\<")

### md:srl\_compare(5, 200, ?O15)

- md:srl\_compare(5, 200, "\<")

### md:compare(le, 2, 12)

Yes.

### md:order(2, 12, ?P15)

- md:order(2, 12, "\<")

### md:srl\_compare(2, 12, ?Q15)

- md:srl\_compare(2, 12, "\<")

### md:join(\[`all([1, 1])`, `one(2)`\], ?H15)

- md:join(\[`all([1, 1])`, `one(2)`\], \[1, 1, 2\])

### md:list(\[1, 1\])

Yes.

### md:join(\[`one(2)`\], ?R15)

- md:join(\[`one(2)`\], \[2\])

### md:append(\[1, 1\], \[2\], ?S15)

- md:append(\[1, 1\], \[2\], \[1, 1, 2\])

### md:append(\[1\], \[2\], ?T15)

- md:append(\[1\], \[2\], \[1, 2\])

### md:append("\[\]", \[2\], ?U15)

- md:append("\[\]", \[2\], \[2\])

### md:number(8)

Yes.

### md:is(?B15, md:native(`add(8, 1)`, \[8\]))

- md:is(9, md:native(`add(8, 1)`, \[8\]))

### md:eval(md:native(`add(8, 1)`, \[8\]), ?V15)

- md:eval(md:native(`add(8, 1)`, \[8\]), 9)

### md:all\_native(\[8\])

Yes.

### md:compare(le, 9, 200)

Yes.

### md:order(9, 200, ?W15)

- md:order(9, 200, "\<")

### md:srl\_compare(9, 200, ?X15)

- md:srl\_compare(9, 200, "\<")

### md:compare(le, 3, 12)

Yes.

### md:order(3, 12, ?Y15)

- md:order(3, 12, "\<")

### md:srl\_compare(3, 12, ?Z15)

- md:srl\_compare(3, 12, "\<")

### md:join(\[`all([1, 1, 2])`, `one(5)`\], ?H15)

- md:join(\[`all([1, 1, 2])`, `one(5)`\], \[1, 1, 2, 5\])

### md:list(\[1, 1, 2\])

Yes.

### md:join(\[`one(5)`\], ?A16)

- md:join(\[`one(5)`\], \[5\])

### md:append(\[1, 1, 2\], \[5\], ?B16)

- md:append(\[1, 1, 2\], \[5\], \[1, 1, 2, 5\])

### md:append(\[1, 2\], \[5\], ?C16)

- md:append(\[1, 2\], \[5\], \[1, 2, 5\])

### md:append(\[2\], \[5\], ?D16)

- md:append(\[2\], \[5\], \[2, 5\])

### md:append("\[\]", \[5\], ?E16)

- md:append("\[\]", \[5\], \[5\])

### md:number(13)

Yes.

### md:is(?B15, md:native(`add(13, 1)`, \[13\]))

- md:is(14, md:native(`add(13, 1)`, \[13\]))

### md:eval(md:native(`add(13, 1)`, \[13\]), ?F16)

- md:eval(md:native(`add(13, 1)`, \[13\]), 14)

### md:all\_native(\[13\])

Yes.

### md:compare(le, 14, 200)

Yes.

### md:order(14, 200, ?G16)

- md:order(14, 200, "\<")

### md:srl\_compare(14, 200, ?H16)

- md:srl\_compare(14, 200, "\<")

### md:compare(le, 4, 12)

Yes.

### md:order(4, 12, ?I16)

- md:order(4, 12, "\<")

### md:srl\_compare(4, 12, ?J16)

- md:srl\_compare(4, 12, "\<")

### md:join(\[`all([1, 1, 2, 5])`, `one(14)`\], ?H15)

- md:join(\[`all([1, 1, 2, 5])`, `one(14)`\], \[1, 1, 2, 5, 14\])

### md:list(\[1, 1, 2, 5\])

Yes.

### md:join(\[`one(14)`\], ?K16)

- md:join(\[`one(14)`\], \[14\])

### md:append(\[1, 1, 2, 5\], \[14\], ?L16)

- md:append(\[1, 1, 2, 5\], \[14\], \[1, 1, 2, 5, 14\])

### md:append(\[1, 2, 5\], \[14\], ?M16)

- md:append(\[1, 2, 5\], \[14\], \[1, 2, 5, 14\])

### md:append(\[2, 5\], \[14\], ?N16)

- md:append(\[2, 5\], \[14\], \[2, 5, 14\])

### md:append(\[5\], \[14\], ?O16)

- md:append(\[5\], \[14\], \[5, 14\])

### md:append("\[\]", \[14\], ?P16)

- md:append("\[\]", \[14\], \[14\])

### md:is(?B15, md:native(`add(19, 1)`, \[19\]))

- md:is(20, md:native(`add(19, 1)`, \[19\]))

### md:eval(md:native(`add(19, 1)`, \[19\]), ?Q16)

- md:eval(md:native(`add(19, 1)`, \[19\]), 20)

### md:all\_native(\[19\])

Yes.

### md:compare(le, 20, 200)

Yes.

### md:order(20, 200, ?R16)

- md:order(20, 200, "\<")

### md:srl\_compare(20, 200, ?S16)

- md:srl\_compare(20, 200, "\<")

### md:compare(le, 5, 12)

Yes.

### md:order(5, 12, ?T16)

- md:order(5, 12, "\<")

### md:srl\_compare(5, 12, ?U16)

- md:srl\_compare(5, 12, "\<")

### md:join(\[`all([1, 1, 2, 5, 14])`, `one(42)`\], ?H15)

- md:join(\[`all([1, 1, 2, 5, 14])`, `one(42)`\], \[1, 1, 2, 5, 14, 42\])

### md:list(\[1, 1, 2, 5, 14\])

Yes.

### md:join(\[`one(42)`\], ?V16)

- md:join(\[`one(42)`\], \[42\])

### md:append(\[1, 1, 2, 5, 14\], \[42\], ?W16)

- md:append(\[1, 1, 2, 5, 14\], \[42\], \[1, 1, 2, 5, 14, 42\])

### md:append(\[1, 2, 5, 14\], \[42\], ?X16)

- md:append(\[1, 2, 5, 14\], \[42\], \[1, 2, 5, 14, 42\])

### md:append(\[2, 5, 14\], \[42\], ?Y16)

- md:append(\[2, 5, 14\], \[42\], \[2, 5, 14, 42\])

### md:append(\[5, 14\], \[42\], ?Z16)

- md:append(\[5, 14\], \[42\], \[5, 14, 42\])

### md:append(\[14\], \[42\], ?A17)

- md:append(\[14\], \[42\], \[14, 42\])

### md:append("\[\]", \[42\], ?B17)

- md:append("\[\]", \[42\], \[42\])

### md:number(26)

Yes.

### md:is(?B15, md:native(`add(26, 1)`, \[26\]))

- md:is(27, md:native(`add(26, 1)`, \[26\]))

### md:eval(md:native(`add(26, 1)`, \[26\]), ?C17)

- md:eval(md:native(`add(26, 1)`, \[26\]), 27)

### md:all\_native(\[26\])

Yes.

### md:compare(le, 27, 200)

Yes.

### md:order(27, 200, ?D17)

- md:order(27, 200, "\<")

### md:srl\_compare(27, 200, ?E17)

- md:srl\_compare(27, 200, "\<")

### md:compare(le, 6, 12)

Yes.

### md:order(6, 12, ?F17)

- md:order(6, 12, "\<")

### md:srl\_compare(6, 12, ?G17)

- md:srl\_compare(6, 12, "\<")

### md:join(\[`all([1, 1, 2, 5, 14, 42])`, `one(132)`\], ?H15)

- md:join(\[`all([1, 1, 2, 5, 14, 42])`, `one(132)`\], \[1, 1, 2, 5, 14, 42, 132\])

### md:list(\[1, 1, 2, 5, 14, 42\])

Yes.

### md:join(\[`one(132)`\], ?H17)

- md:join(\[`one(132)`\], \[132\])

### md:append(\[1, 1, 2, 5, 14, 42\], \[132\], ?I17)

- md:append(\[1, 1, 2, 5, 14, 42\], \[132\], \[1, 1, 2, 5, 14, 42, 132\])

### md:append(\[1, 2, 5, 14, 42\], \[132\], ?J17)

- md:append(\[1, 2, 5, 14, 42\], \[132\], \[1, 2, 5, 14, 42, 132\])

### md:append(\[2, 5, 14, 42\], \[132\], ?K17)

- md:append(\[2, 5, 14, 42\], \[132\], \[2, 5, 14, 42, 132\])

### md:append(\[5, 14, 42\], \[132\], ?L17)

- md:append(\[5, 14, 42\], \[132\], \[5, 14, 42, 132\])

### md:append(\[14, 42\], \[132\], ?M17)

- md:append(\[14, 42\], \[132\], \[14, 42, 132\])

### md:append(\[42\], \[132\], ?N17)

- md:append(\[42\], \[132\], \[42, 132\])

### md:append("\[\]", \[132\], ?O17)

- md:append("\[\]", \[132\], \[132\])

### md:number(34)

Yes.

### md:is(?B15, md:native(`add(34, 1)`, \[34\]))

- md:is(35, md:native(`add(34, 1)`, \[34\]))

### md:eval(md:native(`add(34, 1)`, \[34\]), ?P17)

- md:eval(md:native(`add(34, 1)`, \[34\]), 35)

### md:all\_native(\[34\])

Yes.

### md:compare(le, 35, 200)

Yes.

### md:order(35, 200, ?Q17)

- md:order(35, 200, "\<")

### md:srl\_compare(35, 200, ?R17)

- md:srl\_compare(35, 200, "\<")

### md:compare(le, 7, 12)

Yes.

### md:order(7, 12, ?S17)

- md:order(7, 12, "\<")

### md:srl\_compare(7, 12, ?T17)

- md:srl\_compare(7, 12, "\<")

### md:join(\[`all([1, 1, 2, 5, 14, 42, 132])`, `one(429)`\], ?H15)

- md:join(\[`all([1, 1, 2, 5, 14, 42, 132])`, `one(429)`\], \[1, 1, 2, 5, 14, 42, 132, 429\])

### md:list(\[1, 1, 2, 5, 14, 42, 132\])

Yes.

### md:join(\[`one(429)`\], ?U17)

- md:join(\[`one(429)`\], \[429\])

### md:append(\[1, 1, 2, 5, 14, 42, 132\], \[429\], ?V17)

- md:append(\[1, 1, 2, 5, 14, 42, 132\], \[429\], \[1, 1, 2, 5, 14, 42, 132, 429\])

### md:append(\[1, 2, 5, 14, 42, 132\], \[429\], ?W17)

- md:append(\[1, 2, 5, 14, 42, 132\], \[429\], \[1, 2, 5, 14, 42, 132, 429\])

### md:append(\[2, 5, 14, 42, 132\], \[429\], ?X17)

- md:append(\[2, 5, 14, 42, 132\], \[429\], \[2, 5, 14, 42, 132, 429\])

### md:append(\[5, 14, 42, 132\], \[429\], ?Y17)

- md:append(\[5, 14, 42, 132\], \[429\], \[5, 14, 42, 132, 429\])

### md:append(\[14, 42, 132\], \[429\], ?Z17)

- md:append(\[14, 42, 132\], \[429\], \[14, 42, 132, 429\])

### md:append(\[42, 132\], \[429\], ?A18)

- md:append(\[42, 132\], \[429\], \[42, 132, 429\])

### md:append(\[132\], \[429\], ?B18)

- md:append(\[132\], \[429\], \[132, 429\])

### md:append("\[\]", \[429\], ?C18)

- md:append("\[\]", \[429\], \[429\])

### md:number(43)

Yes.

### md:is(?B15, md:native(`add(43, 1)`, \[43\]))

- md:is(44, md:native(`add(43, 1)`, \[43\]))

### md:eval(md:native(`add(43, 1)`, \[43\]), ?D18)

- md:eval(md:native(`add(43, 1)`, \[43\]), 44)

### md:all\_native(\[43\])

Yes.

### md:compare(le, 44, 200)

Yes.

### md:order(44, 200, ?E18)

- md:order(44, 200, "\<")

### md:srl\_compare(44, 200, ?F18)

- md:srl\_compare(44, 200, "\<")

### md:compare(le, 8, 12)

Yes.

### md:order(8, 12, ?G18)

- md:order(8, 12, "\<")

### md:srl\_compare(8, 12, ?H18)

- md:srl\_compare(8, 12, "\<")

### md:join(\[`all([1, 1, 2, 5, 14, 42, 132, 429])`, `one(1430)`\], ?H15)

- md:join(\[`all([1, 1, 2, 5, 14, 42, 132, 429])`, `one(1430)`\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430\])

### md:list(\[1, 1, 2, 5, 14, 42, 132, 429\])

Yes.

### md:join(\[`one(1430)`\], ?I18)

- md:join(\[`one(1430)`\], \[1430\])

### md:append(\[1, 1, 2, 5, 14, 42, 132, 429\], \[1430\], ?J18)

- md:append(\[1, 1, 2, 5, 14, 42, 132, 429\], \[1430\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430\])

### md:append(\[1, 2, 5, 14, 42, 132, 429\], \[1430\], ?K18)

- md:append(\[1, 2, 5, 14, 42, 132, 429\], \[1430\], \[1, 2, 5, 14, 42, 132, 429, 1430\])

### md:append(\[2, 5, 14, 42, 132, 429\], \[1430\], ?L18)

- md:append(\[2, 5, 14, 42, 132, 429\], \[1430\], \[2, 5, 14, 42, 132, 429, 1430\])

### md:append(\[5, 14, 42, 132, 429\], \[1430\], ?M18)

- md:append(\[5, 14, 42, 132, 429\], \[1430\], \[5, 14, 42, 132, 429, 1430\])

### md:append(\[14, 42, 132, 429\], \[1430\], ?N18)

- md:append(\[14, 42, 132, 429\], \[1430\], \[14, 42, 132, 429, 1430\])

### md:append(\[42, 132, 429\], \[1430\], ?O18)

- md:append(\[42, 132, 429\], \[1430\], \[42, 132, 429, 1430\])

### md:append(\[132, 429\], \[1430\], ?P18)

- md:append(\[132, 429\], \[1430\], \[132, 429, 1430\])

### md:append(\[429\], \[1430\], ?Q18)

- md:append(\[429\], \[1430\], \[429, 1430\])

### md:append("\[\]", \[1430\], ?R18)

- md:append("\[\]", \[1430\], \[1430\])

### md:number(53)

Yes.

### md:is(?B15, md:native(`add(53, 1)`, \[53\]))

- md:is(54, md:native(`add(53, 1)`, \[53\]))

### md:eval(md:native(`add(53, 1)`, \[53\]), ?S18)

- md:eval(md:native(`add(53, 1)`, \[53\]), 54)

### md:all\_native(\[53\])

Yes.

### md:compare(le, 54, 200)

Yes.

### md:order(54, 200, ?T18)

- md:order(54, 200, "\<")

### md:srl\_compare(54, 200, ?U18)

- md:srl\_compare(54, 200, "\<")

### md:compare(le, 9, 12)

Yes.

### md:order(9, 12, ?V18)

- md:order(9, 12, "\<")

### md:srl\_compare(9, 12, ?W18)

- md:srl\_compare(9, 12, "\<")

### md:join(\[`all([1, 1, 2, 5, 14, 42, 132, 429, 1430])`, `one(4862)`\], ?H15)

- md:join(\[`all([1, 1, 2, 5, 14, 42, 132, 429, 1430])`, `one(4862)`\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\])

### md:list(\[1, 1, 2, 5, 14, 42, 132, 429, 1430\])

Yes.

### md:join(\[`one(4862)`\], ?X18)

- md:join(\[`one(4862)`\], \[4862\])

### md:append(\[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[4862\], ?Y18)

- md:append(\[1, 1, 2, 5, 14, 42, 132, 429, 1430\], \[4862\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\])

### md:append(\[1, 2, 5, 14, 42, 132, 429, 1430\], \[4862\], ?Z18)

- md:append(\[1, 2, 5, 14, 42, 132, 429, 1430\], \[4862\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862\])

### md:append(\[2, 5, 14, 42, 132, 429, 1430\], \[4862\], ?A19)

- md:append(\[2, 5, 14, 42, 132, 429, 1430\], \[4862\], \[2, 5, 14, 42, 132, 429, 1430, 4862\])

### md:append(\[5, 14, 42, 132, 429, 1430\], \[4862\], ?B19)

- md:append(\[5, 14, 42, 132, 429, 1430\], \[4862\], \[5, 14, 42, 132, 429, 1430, 4862\])

### md:append(\[14, 42, 132, 429, 1430\], \[4862\], ?C19)

- md:append(\[14, 42, 132, 429, 1430\], \[4862\], \[14, 42, 132, 429, 1430, 4862\])

### md:append(\[42, 132, 429, 1430\], \[4862\], ?D19)

- md:append(\[42, 132, 429, 1430\], \[4862\], \[42, 132, 429, 1430, 4862\])

### md:append(\[132, 429, 1430\], \[4862\], ?E19)

- md:append(\[132, 429, 1430\], \[4862\], \[132, 429, 1430, 4862\])

### md:append(\[429, 1430\], \[4862\], ?F19)

- md:append(\[429, 1430\], \[4862\], \[429, 1430, 4862\])

### md:append(\[1430\], \[4862\], ?G19)

- md:append(\[1430\], \[4862\], \[1430, 4862\])

### md:append("\[\]", \[4862\], ?H19)

- md:append("\[\]", \[4862\], \[4862\])

### md:number(64)

Yes.

### md:is(?B15, md:native(`add(64, 1)`, \[64\]))

- md:is(65, md:native(`add(64, 1)`, \[64\]))

### md:eval(md:native(`add(64, 1)`, \[64\]), ?I19)

- md:eval(md:native(`add(64, 1)`, \[64\]), 65)

### md:all\_native(\[64\])

Yes.

### md:compare(le, 65, 200)

Yes.

### md:order(65, 200, ?J19)

- md:order(65, 200, "\<")

### md:srl\_compare(65, 200, ?K19)

- md:srl\_compare(65, 200, "\<")

### md:compare(le, 10, 12)

Yes.

### md:order(10, 12, ?L19)

- md:order(10, 12, "\<")

### md:srl\_compare(10, 12, ?M19)

- md:srl\_compare(10, 12, "\<")

### md:join(\[`all([1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862])`, `one(16796)`\], ?H15)

- md:join(\[`all([1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862])`, `one(16796)`\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\])

### md:list(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\])

Yes.

### md:join(\[`one(16796)`\], ?N19)

- md:join(\[`one(16796)`\], \[16796\])

### md:append(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[16796\], ?O19)

- md:append(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[16796\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\])

### md:append(\[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[16796\], ?P19)

- md:append(\[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], \[16796\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\])

### md:append(\[2, 5, 14, 42, 132, 429, 1430, 4862\], \[16796\], ?Q19)

- md:append(\[2, 5, 14, 42, 132, 429, 1430, 4862\], \[16796\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796\])

### md:append(\[5, 14, 42, 132, 429, 1430, 4862\], \[16796\], ?R19)

- md:append(\[5, 14, 42, 132, 429, 1430, 4862\], \[16796\], \[5, 14, 42, 132, 429, 1430, 4862, 16796\])

### md:append(\[14, 42, 132, 429, 1430, 4862\], \[16796\], ?S19)

- md:append(\[14, 42, 132, 429, 1430, 4862\], \[16796\], \[14, 42, 132, 429, 1430, 4862, 16796\])

### md:append(\[42, 132, 429, 1430, 4862\], \[16796\], ?T19)

- md:append(\[42, 132, 429, 1430, 4862\], \[16796\], \[42, 132, 429, 1430, 4862, 16796\])

### md:append(\[132, 429, 1430, 4862\], \[16796\], ?U19)

- md:append(\[132, 429, 1430, 4862\], \[16796\], \[132, 429, 1430, 4862, 16796\])

### md:append(\[429, 1430, 4862\], \[16796\], ?V19)

- md:append(\[429, 1430, 4862\], \[16796\], \[429, 1430, 4862, 16796\])

### md:append(\[1430, 4862\], \[16796\], ?W19)

- md:append(\[1430, 4862\], \[16796\], \[1430, 4862, 16796\])

### md:append(\[4862\], \[16796\], ?X19)

- md:append(\[4862\], \[16796\], \[4862, 16796\])

### md:append("\[\]", \[16796\], ?Y19)

- md:append("\[\]", \[16796\], \[16796\])

### md:is(?B15, md:native(`add(76, 1)`, \[76\]))

- md:is(77, md:native(`add(76, 1)`, \[76\]))

### md:eval(md:native(`add(76, 1)`, \[76\]), ?Z19)

- md:eval(md:native(`add(76, 1)`, \[76\]), 77)

### md:all\_native(\[76\])

Yes.

### md:compare(le, 77, 200)

Yes.

### md:order(77, 200, ?A20)

- md:order(77, 200, "\<")

### md:srl\_compare(77, 200, ?B20)

- md:srl\_compare(77, 200, "\<")

### md:compare(le, 11, 12)

Yes.

### md:order(11, 12, ?C20)

- md:order(11, 12, "\<")

### md:srl\_compare(11, 12, ?D20)

- md:srl\_compare(11, 12, "\<")

### md:join(\[`all([1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796])`, `one(58786)`\], ?H15)

- md:join(\[`all([1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796])`, `one(58786)`\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\])

### md:list(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\])

Yes.

### md:join(\[`one(58786)`\], ?E20)

- md:join(\[`one(58786)`\], \[58786\])

### md:append(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[58786\], ?F20)

- md:append(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[58786\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\])

### md:append(\[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[58786\], ?G20)

- md:append(\[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[58786\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\])

### md:append(\[2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[58786\], ?H20)

- md:append(\[2, 5, 14, 42, 132, 429, 1430, 4862, 16796\], \[58786\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\])

### md:append(\[5, 14, 42, 132, 429, 1430, 4862, 16796\], \[58786\], ?I20)

- md:append(\[5, 14, 42, 132, 429, 1430, 4862, 16796\], \[58786\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\])

### md:append(\[14, 42, 132, 429, 1430, 4862, 16796\], \[58786\], ?J20)

- md:append(\[14, 42, 132, 429, 1430, 4862, 16796\], \[58786\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786\])

### md:append(\[42, 132, 429, 1430, 4862, 16796\], \[58786\], ?K20)

- md:append(\[42, 132, 429, 1430, 4862, 16796\], \[58786\], \[42, 132, 429, 1430, 4862, 16796, 58786\])

### md:append(\[132, 429, 1430, 4862, 16796\], \[58786\], ?L20)

- md:append(\[132, 429, 1430, 4862, 16796\], \[58786\], \[132, 429, 1430, 4862, 16796, 58786\])

### md:append(\[429, 1430, 4862, 16796\], \[58786\], ?M20)

- md:append(\[429, 1430, 4862, 16796\], \[58786\], \[429, 1430, 4862, 16796, 58786\])

### md:append(\[1430, 4862, 16796\], \[58786\], ?N20)

- md:append(\[1430, 4862, 16796\], \[58786\], \[1430, 4862, 16796, 58786\])

### md:append(\[4862, 16796\], \[58786\], ?O20)

- md:append(\[4862, 16796\], \[58786\], \[4862, 16796, 58786\])

### md:append(\[16796\], \[58786\], ?P20)

- md:append(\[16796\], \[58786\], \[16796, 58786\])

### md:append("\[\]", \[58786\], ?Q20)

- md:append("\[\]", \[58786\], \[58786\])

### md:number(89)

Yes.

### md:is(?B15, md:native(`add(89, 1)`, \[89\]))

- md:is(90, md:native(`add(89, 1)`, \[89\]))

### md:eval(md:native(`add(89, 1)`, \[89\]), ?R20)

- md:eval(md:native(`add(89, 1)`, \[89\]), 90)

### md:all\_native(\[89\])

Yes.

### md:compare(le, 90, 200)

Yes.

### md:order(90, 200, ?S20)

- md:order(90, 200, "\<")

### md:srl\_compare(90, 200, ?T20)

- md:srl\_compare(90, 200, "\<")

### md:compare(le, 12, 12)

Yes.

### md:order(12, 12, ?U20)

- md:order(12, 12, "=")

### md:srl\_compare(12, 12, ?V20)

- md:srl\_compare(12, 12, "=")

### md:join(\[`all([1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786])`, `one(208012)`\], ?H15)

- md:join(\[`all([1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786])`, `one(208012)`\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\])

### md:list(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\])

Yes.

### md:join(\[`one(208012)`\], ?W20)

- md:join(\[`one(208012)`\], \[208012\])

### md:append(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], ?X20)

- md:append(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\])

### md:append(\[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], ?Y20)

- md:append(\[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], \[1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\])

### md:append(\[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], ?Z20)

- md:append(\[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], \[2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\])

### md:append(\[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], ?A21)

- md:append(\[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], \[5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\])

### md:append(\[14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], ?B21)

- md:append(\[14, 42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], \[14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012\])

### md:append(\[42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], ?C21)

- md:append(\[42, 132, 429, 1430, 4862, 16796, 58786\], \[208012\], \[42, 132, 429, 1430, 4862, 16796, 58786, 208012\])

### md:append(\[132, 429, 1430, 4862, 16796, 58786\], \[208012\], ?D21)

- md:append(\[132, 429, 1430, 4862, 16796, 58786\], \[208012\], \[132, 429, 1430, 4862, 16796, 58786, 208012\])

### md:append(\[429, 1430, 4862, 16796, 58786\], \[208012\], ?E21)

- md:append(\[429, 1430, 4862, 16796, 58786\], \[208012\], \[429, 1430, 4862, 16796, 58786, 208012\])

### md:append(\[1430, 4862, 16796, 58786\], \[208012\], ?F21)

- md:append(\[1430, 4862, 16796, 58786\], \[208012\], \[1430, 4862, 16796, 58786, 208012\])

### md:append(\[4862, 16796, 58786\], \[208012\], ?G21)

- md:append(\[4862, 16796, 58786\], \[208012\], \[4862, 16796, 58786, 208012\])

### md:append(\[16796, 58786\], \[208012\], ?H21)

- md:append(\[16796, 58786\], \[208012\], \[16796, 58786, 208012\])

### md:append(\[58786\], \[208012\], ?I21)

- md:append(\[58786\], \[208012\], \[58786, 208012\])

### md:append("\[\]", \[208012\], ?J21)

- md:append("\[\]", \[208012\], \[208012\])

### md:number(103)

Yes.

### md:is(?B15, md:native(`add(103, 1)`, \[103\]))

- md:is(104, md:native(`add(103, 1)`, \[103\]))

### md:eval(md:native(`add(103, 1)`, \[103\]), ?K21)

- md:eval(md:native(`add(103, 1)`, \[103\]), 104)

### md:all\_native(\[103\])

Yes.

### md:compare(le, 104, 200)

Yes.

### md:order(104, 200, ?L21)

- md:order(104, 200, "\<")

### md:srl\_compare(104, 200, ?M21)

- md:srl\_compare(104, 200, "\<")

### md:compare(le, 13, 12)

No.

### md:order(13, 12, ?N21)

- md:order(13, 12, "\>")

### md:srl\_compare(13, 12, ?O21)

- md:srl\_compare(13, 12, "\>")

### question 2(?P21, ?Q21)

- question 2(polygon with 6 sides, 14)
- question 2(product of 13 factors, 208012)
- question 2(polygon with 14 sides, 208012)

### ways(?R21, ?S21)

- ways(polygon with 6 sides, 14)
- ways(product of 13 factors, 208012)
- ways(polygon with 14 sides, 208012)

### catalan(12, ?T21)

- catalan(12, 208012)

### catalan(4, ?T21)

- catalan(4, 14)

### question 3(?U21)

- question 3(6918)

### together(?V21)

- together(6918)

### early(?W21, ?X21)

- early(0, 1)
- early(1, 1)
- early(2, 2)
- early(3, 5)
- early(4, 14)
- early(5, 42)
- early(6, 132)
- early(7, 429)
- early(8, 1430)
- early(9, 4862)

### md:sum(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?Y21)

- md:sum(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], 6918)

### md:added(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], 0, none, ?Z21)

- md:added(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], 0, none, 6918)

### md:run(sum, \[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?A22, ?B22)

No answers.

### md:exactly(0, 1, ?C22)

- md:exactly(0, 1, 1)

### md:added(\[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], 1, none, ?D22)

- md:added(\[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], 1, none, 6918)

### md:run(sum, \[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], ?E22, ?F22)

No answers.

### md:exactly(1, 1, ?G22)

- md:exactly(1, 1, 2)

### md:added(\[2, 5, 14, 42, 132, 429, 1430, 4862\], 2, none, ?H22)

- md:added(\[2, 5, 14, 42, 132, 429, 1430, 4862\], 2, none, 6918)

### md:run(sum, \[2, 5, 14, 42, 132, 429, 1430, 4862\], ?I22, ?J22)

No answers.

### md:exactly(2, 2, ?K22)

- md:exactly(2, 2, 4)

### md:added(\[5, 14, 42, 132, 429, 1430, 4862\], 4, none, ?L22)

- md:added(\[5, 14, 42, 132, 429, 1430, 4862\], 4, none, 6918)

### md:run(sum, \[5, 14, 42, 132, 429, 1430, 4862\], ?M22, ?N22)

No answers.

### md:exactly(4, 5, ?O22)

- md:exactly(4, 5, 9)

### md:added(\[14, 42, 132, 429, 1430, 4862\], 9, none, ?P22)

- md:added(\[14, 42, 132, 429, 1430, 4862\], 9, none, 6918)

### md:run(sum, \[14, 42, 132, 429, 1430, 4862\], ?Q22, ?R22)

No answers.

### md:exactly(9, 14, ?S22)

- md:exactly(9, 14, 23)

### md:added(\[42, 132, 429, 1430, 4862\], 23, none, ?T22)

- md:added(\[42, 132, 429, 1430, 4862\], 23, none, 6918)

### md:run(sum, \[42, 132, 429, 1430, 4862\], ?U22, ?V22)

No answers.

### md:exactly(23, 42, ?W22)

- md:exactly(23, 42, 65)

### md:added(\[132, 429, 1430, 4862\], 65, none, ?X22)

- md:added(\[132, 429, 1430, 4862\], 65, none, 6918)

### md:run(sum, \[132, 429, 1430, 4862\], ?Y22, ?Z22)

No answers.

### md:exactly(65, 132, ?A23)

- md:exactly(65, 132, 197)

### md:added(\[429, 1430, 4862\], 197, none, ?B23)

- md:added(\[429, 1430, 4862\], 197, none, 6918)

### md:run(sum, \[429, 1430, 4862\], ?C23, ?D23)

No answers.

### md:exactly(197, 429, ?E23)

- md:exactly(197, 429, 626)

### md:added(\[1430, 4862\], 626, none, ?F23)

- md:added(\[1430, 4862\], 626, none, 6918)

### md:run(sum, \[1430, 4862\], ?G23, ?H23)

No answers.

### md:exactly(626, 1430, ?I23)

- md:exactly(626, 1430, 2056)

### md:added(\[4862\], 2056, none, ?J23)

- md:added(\[4862\], 2056, none, 6918)

### md:run(sum, \[4862\], ?K23, ?L23)

No answers.

### md:exactly(2056, 4862, ?M23)

- md:exactly(2056, 4862, 6918)

### md:added("\[\]", 6918, none, ?N23)

- md:added("\[\]", 6918, none, 6918)

### md:ordered(0)

Yes.

### md:compare(lt, 0, 10)

Yes.

### md:order(0, 10, ?O23)

- md:order(0, 10, "\<")

### md:srl\_compare(0, 10, ?P23)

- md:srl\_compare(0, 10, "\<")

### md:ordered(1)

Yes.

### md:compare(lt, 1, 10)

Yes.

### md:order(1, 10, ?Q23)

- md:order(1, 10, "\<")

### md:srl\_compare(1, 10, ?R23)

- md:srl\_compare(1, 10, "\<")

### md:ordered(2)

Yes.

### md:compare(lt, 2, 10)

Yes.

### md:order(2, 10, ?S23)

- md:order(2, 10, "\<")

### md:srl\_compare(2, 10, ?T23)

- md:srl\_compare(2, 10, "\<")

### md:ordered(3)

Yes.

### md:compare(lt, 3, 10)

Yes.

### md:order(3, 10, ?U23)

- md:order(3, 10, "\<")

### md:srl\_compare(3, 10, ?V23)

- md:srl\_compare(3, 10, "\<")

### md:ordered(4)

Yes.

### md:compare(lt, 4, 10)

Yes.

### md:order(4, 10, ?W23)

- md:order(4, 10, "\<")

### md:srl\_compare(4, 10, ?X23)

- md:srl\_compare(4, 10, "\<")

### md:ordered(5)

Yes.

### md:compare(lt, 5, 10)

Yes.

### md:order(5, 10, ?Y23)

- md:order(5, 10, "\<")

### md:srl\_compare(5, 10, ?Z23)

- md:srl\_compare(5, 10, "\<")

### md:ordered(6)

Yes.

### md:compare(lt, 6, 10)

Yes.

### md:order(6, 10, ?A24)

- md:order(6, 10, "\<")

### md:srl\_compare(6, 10, ?B24)

- md:srl\_compare(6, 10, "\<")

### md:ordered(7)

Yes.

### md:compare(lt, 7, 10)

Yes.

### md:order(7, 10, ?C24)

- md:order(7, 10, "\<")

### md:srl\_compare(7, 10, ?D24)

- md:srl\_compare(7, 10, "\<")

### md:ordered(8)

Yes.

### md:compare(lt, 8, 10)

Yes.

### md:order(8, 10, ?E24)

- md:order(8, 10, "\<")

### md:srl\_compare(8, 10, ?F24)

- md:srl\_compare(8, 10, "\<")

### md:ordered(9)

Yes.

### md:compare(lt, 9, 10)

Yes.

### md:order(9, 10, ?G24)

- md:order(9, 10, "\<")

### md:srl\_compare(9, 10, ?H24)

- md:srl\_compare(9, 10, "\<")

### md:ordered(10)

Yes.

### md:compare(lt, 10, 10)

No.

### md:order(10, 10, ?I24)

- md:order(10, 10, "=")

### md:srl\_compare(10, 10, ?J24)

- md:srl\_compare(10, 10, "=")

### md:ordered(11)

Yes.

### md:compare(lt, 11, 10)

No.

### md:order(11, 10, ?K24)

- md:order(11, 10, "\>")

### md:srl\_compare(11, 10, ?L24)

- md:srl\_compare(11, 10, "\>")

### md:compare(lt, 12, 10)

No.

### md:order(12, 10, ?M24)

- md:order(12, 10, "\>")

### md:srl\_compare(12, 10, ?N24)

- md:srl\_compare(12, 10, "\>")

### check 1 holds(?O24, ?P24)

- check 1 holds(0, 1)
- check 1 holds(1, 1)
- check 1 holds(2, 2)
- check 1 holds(3, 5)
- check 1 holds(4, 14)
- check 1 holds(5, 42)
- check 1 holds(6, 132)
- check 1 holds(7, 429)
- check 1 holds(8, 1430)
- check 1 holds(9, 4862)
- check 1 holds(10, 16796)
- check 1 holds(11, 58786)
- check 1 holds(12, 208012)

### md:compare(le, 0, 12)

Yes.

### md:order(0, 12, ?Q24)

- md:order(0, 12, "\<")

### md:srl\_compare(0, 12, ?R24)

- md:srl\_compare(0, 12, "\<")

### wrong(0)

No.

### md:count("\[\]", ?S24)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?T24)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?U24)

- md:srl\_compare(0, 0, "=")

### wrong(1)

No.

### wrong(2)

No.

### wrong(3)

No.

### wrong(4)

No.

### wrong(5)

No.

### wrong(6)

No.

### wrong(7)

No.

### wrong(8)

No.

### wrong(9)

No.

### wrong(10)

No.

### wrong(11)

No.

### wrong(12)

No.

### md:compare(eq, 0, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(0, 1, ?V24)

- md:order(0, 1, "\<")

### md:srl\_compare(0, 1, ?W24)

- md:srl\_compare(0, 1, "\<")

### md:compare(eq, 0, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(0, 2, ?X24)

- md:order(0, 2, "\<")

### md:srl\_compare(0, 2, ?Y24)

- md:srl\_compare(0, 2, "\<")

### md:compare(eq, 0, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(0, 3, ?Z24)

- md:order(0, 3, "\<")

### md:srl\_compare(0, 3, ?A25)

- md:srl\_compare(0, 3, "\<")

### md:compare(eq, 0, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(0, 4, ?B25)

- md:order(0, 4, "\<")

### md:srl\_compare(0, 4, ?C25)

- md:srl\_compare(0, 4, "\<")

### md:compare(eq, 0, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(0, 5, ?D25)

- md:order(0, 5, "\<")

### md:srl\_compare(0, 5, ?E25)

- md:srl\_compare(0, 5, "\<")

### md:compare(eq, 0, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(0, 6, ?F25)

- md:order(0, 6, "\<")

### md:srl\_compare(0, 6, ?G25)

- md:srl\_compare(0, 6, "\<")

### md:compare(eq, 0, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(0, 7, ?H25)

- md:order(0, 7, "\<")

### md:srl\_compare(0, 7, ?I25)

- md:srl\_compare(0, 7, "\<")

### md:compare(eq, 0, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(0, 8, ?J25)

- md:order(0, 8, "\<")

### md:srl\_compare(0, 8, ?K25)

- md:srl\_compare(0, 8, "\<")

### md:compare(eq, 0, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(0, 9, ?L25)

- md:order(0, 9, "\<")

### md:srl\_compare(0, 9, ?M25)

- md:srl\_compare(0, 9, "\<")

### md:compare(eq, 0, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 0, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(0, 11, ?N25)

- md:order(0, 11, "\<")

### md:srl\_compare(0, 11, ?O25)

- md:srl\_compare(0, 11, "\<")

### md:compare(eq, 0, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 0, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(0, 13, ?P25)

- md:order(0, 13, "\<")

### md:srl\_compare(0, 13, ?Q25)

- md:srl\_compare(0, 13, "\<")

### md:compare(eq, 1, md:native(`add(0, 1)`, \[0\]))

Yes.

### md:order(1, 1, ?R25)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?S25)

- md:srl\_compare(1, 1, "=")

### md:compare(ne, md:native(`mul(add(1, 1), 1)`, \[1, 1\]), md:native(`mul(sub(mul(4, 1), 2), 1)`, \[1, 1\]))

No.

### md:eval(md:native(`mul(add(1, 1), 1)`, \[1, 1\]), ?T25)

- md:eval(md:native(`mul(add(1, 1), 1)`, \[1, 1\]), 2)

### md:all\_native(\[1, 1\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:eval(md:native(`mul(sub(mul(4, 1), 2), 1)`, \[1, 1\]), ?U25)

- md:eval(md:native(`mul(sub(mul(4, 1), 2), 1)`, \[1, 1\]), 2)

### md:order(2, 2, ?V25)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?W25)

- md:srl\_compare(2, 2, "=")

### md:compare(eq, 1, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(1, 2, ?X25)

- md:order(1, 2, "\<")

### md:srl\_compare(1, 2, ?Y25)

- md:srl\_compare(1, 2, "\<")

### md:compare(eq, 1, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(1, 3, ?Z25)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?A26)

- md:srl\_compare(1, 3, "\<")

### md:compare(eq, 1, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(1, 4, ?B26)

- md:order(1, 4, "\<")

### md:srl\_compare(1, 4, ?C26)

- md:srl\_compare(1, 4, "\<")

### md:compare(eq, 1, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(1, 5, ?D26)

- md:order(1, 5, "\<")

### md:srl\_compare(1, 5, ?E26)

- md:srl\_compare(1, 5, "\<")

### md:compare(eq, 1, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(1, 6, ?F26)

- md:order(1, 6, "\<")

### md:srl\_compare(1, 6, ?G26)

- md:srl\_compare(1, 6, "\<")

### md:compare(eq, 1, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(1, 7, ?H26)

- md:order(1, 7, "\<")

### md:srl\_compare(1, 7, ?I26)

- md:srl\_compare(1, 7, "\<")

### md:compare(eq, 1, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(1, 8, ?J26)

- md:order(1, 8, "\<")

### md:srl\_compare(1, 8, ?K26)

- md:srl\_compare(1, 8, "\<")

### md:compare(eq, 1, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(1, 9, ?L26)

- md:order(1, 9, "\<")

### md:srl\_compare(1, 9, ?M26)

- md:srl\_compare(1, 9, "\<")

### md:compare(eq, 1, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 1, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(1, 11, ?N26)

- md:order(1, 11, "\<")

### md:srl\_compare(1, 11, ?O26)

- md:srl\_compare(1, 11, "\<")

### md:compare(eq, 1, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 1, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(1, 13, ?P26)

- md:order(1, 13, "\<")

### md:srl\_compare(1, 13, ?Q26)

- md:srl\_compare(1, 13, "\<")

### md:compare(eq, 2, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(2, 1, ?R26)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?S26)

- md:srl\_compare(2, 1, "\>")

### md:compare(eq, 2, md:native(`add(1, 1)`, \[1\]))

Yes.

### md:compare(ne, md:native(`mul(add(2, 1), 2)`, \[2, 2\]), md:native(`mul(sub(mul(4, 2), 2), 1)`, \[2, 1\]))

No.

### md:eval(md:native(`mul(add(2, 1), 2)`, \[2, 2\]), ?T26)

- md:eval(md:native(`mul(add(2, 1), 2)`, \[2, 2\]), 6)

### md:all\_native(\[2, 2\])

Yes.

### md:eval(md:native(`mul(sub(mul(4, 2), 2), 1)`, \[2, 1\]), ?U26)

- md:eval(md:native(`mul(sub(mul(4, 2), 2), 1)`, \[2, 1\]), 6)

### md:all\_native(\[2, 1\])

Yes.

### md:order(6, 6, ?V26)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?W26)

- md:srl\_compare(6, 6, "=")

### md:compare(eq, 2, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(2, 3, ?X26)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?Y26)

- md:srl\_compare(2, 3, "\<")

### md:compare(eq, 2, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(2, 4, ?Z26)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?A27)

- md:srl\_compare(2, 4, "\<")

### md:compare(eq, 2, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(2, 5, ?B27)

- md:order(2, 5, "\<")

### md:srl\_compare(2, 5, ?C27)

- md:srl\_compare(2, 5, "\<")

### md:compare(eq, 2, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(2, 6, ?D27)

- md:order(2, 6, "\<")

### md:srl\_compare(2, 6, ?E27)

- md:srl\_compare(2, 6, "\<")

### md:compare(eq, 2, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(2, 7, ?F27)

- md:order(2, 7, "\<")

### md:srl\_compare(2, 7, ?G27)

- md:srl\_compare(2, 7, "\<")

### md:compare(eq, 2, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(2, 8, ?H27)

- md:order(2, 8, "\<")

### md:srl\_compare(2, 8, ?I27)

- md:srl\_compare(2, 8, "\<")

### md:compare(eq, 2, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(2, 9, ?J27)

- md:order(2, 9, "\<")

### md:srl\_compare(2, 9, ?K27)

- md:srl\_compare(2, 9, "\<")

### md:compare(eq, 2, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 2, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(2, 11, ?L27)

- md:order(2, 11, "\<")

### md:srl\_compare(2, 11, ?M27)

- md:srl\_compare(2, 11, "\<")

### md:compare(eq, 2, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 2, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(2, 13, ?N27)

- md:order(2, 13, "\<")

### md:srl\_compare(2, 13, ?O27)

- md:srl\_compare(2, 13, "\<")

### md:compare(eq, 3, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(3, 1, ?P27)

- md:order(3, 1, "\>")

### md:srl\_compare(3, 1, ?Q27)

- md:srl\_compare(3, 1, "\>")

### md:compare(eq, 3, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(3, 2, ?R27)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?S27)

- md:srl\_compare(3, 2, "\>")

### md:compare(eq, 3, md:native(`add(2, 1)`, \[2\]))

Yes.

### md:order(3, 3, ?T27)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?U27)

- md:srl\_compare(3, 3, "=")

### md:compare(ne, md:native(`mul(add(3, 1), 5)`, \[3, 5\]), md:native(`mul(sub(mul(4, 3), 2), 2)`, \[3, 2\]))

No.

### md:eval(md:native(`mul(add(3, 1), 5)`, \[3, 5\]), ?V27)

- md:eval(md:native(`mul(add(3, 1), 5)`, \[3, 5\]), 20)

### md:all\_native(\[3, 5\])

Yes.

### md:eval(md:native(`mul(sub(mul(4, 3), 2), 2)`, \[3, 2\]), ?W27)

- md:eval(md:native(`mul(sub(mul(4, 3), 2), 2)`, \[3, 2\]), 20)

### md:all\_native(\[3, 2\])

Yes.

### md:order(20, 20, ?X27)

- md:order(20, 20, "=")

### md:srl\_compare(20, 20, ?Y27)

- md:srl\_compare(20, 20, "=")

### md:compare(eq, 3, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(3, 4, ?Z27)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?A28)

- md:srl\_compare(3, 4, "\<")

### md:compare(eq, 3, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(3, 5, ?B28)

- md:order(3, 5, "\<")

### md:srl\_compare(3, 5, ?C28)

- md:srl\_compare(3, 5, "\<")

### md:compare(eq, 3, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(3, 6, ?D28)

- md:order(3, 6, "\<")

### md:srl\_compare(3, 6, ?E28)

- md:srl\_compare(3, 6, "\<")

### md:compare(eq, 3, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(3, 7, ?F28)

- md:order(3, 7, "\<")

### md:srl\_compare(3, 7, ?G28)

- md:srl\_compare(3, 7, "\<")

### md:compare(eq, 3, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(3, 8, ?H28)

- md:order(3, 8, "\<")

### md:srl\_compare(3, 8, ?I28)

- md:srl\_compare(3, 8, "\<")

### md:compare(eq, 3, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(3, 9, ?J28)

- md:order(3, 9, "\<")

### md:srl\_compare(3, 9, ?K28)

- md:srl\_compare(3, 9, "\<")

### md:compare(eq, 3, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 3, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(3, 11, ?L28)

- md:order(3, 11, "\<")

### md:srl\_compare(3, 11, ?M28)

- md:srl\_compare(3, 11, "\<")

### md:compare(eq, 3, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 3, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(3, 13, ?N28)

- md:order(3, 13, "\<")

### md:srl\_compare(3, 13, ?O28)

- md:srl\_compare(3, 13, "\<")

### md:compare(eq, 4, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(4, 1, ?P28)

- md:order(4, 1, "\>")

### md:srl\_compare(4, 1, ?Q28)

- md:srl\_compare(4, 1, "\>")

### md:compare(eq, 4, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(4, 2, ?R28)

- md:order(4, 2, "\>")

### md:srl\_compare(4, 2, ?S28)

- md:srl\_compare(4, 2, "\>")

### md:compare(eq, 4, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(4, 3, ?T28)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?U28)

- md:srl\_compare(4, 3, "\>")

### md:compare(eq, 4, md:native(`add(3, 1)`, \[3\]))

Yes.

### md:order(4, 4, ?V28)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?W28)

- md:srl\_compare(4, 4, "=")

### md:compare(ne, md:native(`mul(add(4, 1), 14)`, \[4, 14\]), md:native(`mul(sub(mul(4, 4), 2), 5)`, \[4, 5\]))

No.

### md:eval(md:native(`mul(add(4, 1), 14)`, \[4, 14\]), ?X28)

- md:eval(md:native(`mul(add(4, 1), 14)`, \[4, 14\]), 70)

### md:all\_native(\[4, 14\])

Yes.

### md:eval(md:native(`mul(sub(mul(4, 4), 2), 5)`, \[4, 5\]), ?Y28)

- md:eval(md:native(`mul(sub(mul(4, 4), 2), 5)`, \[4, 5\]), 70)

### md:all\_native(\[4, 5\])

Yes.

### md:order(70, 70, ?Z28)

- md:order(70, 70, "=")

### md:srl\_compare(70, 70, ?A29)

- md:srl\_compare(70, 70, "=")

### md:compare(eq, 4, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(4, 5, ?B29)

- md:order(4, 5, "\<")

### md:srl\_compare(4, 5, ?C29)

- md:srl\_compare(4, 5, "\<")

### md:compare(eq, 4, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(4, 6, ?D29)

- md:order(4, 6, "\<")

### md:srl\_compare(4, 6, ?E29)

- md:srl\_compare(4, 6, "\<")

### md:compare(eq, 4, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(4, 7, ?F29)

- md:order(4, 7, "\<")

### md:srl\_compare(4, 7, ?G29)

- md:srl\_compare(4, 7, "\<")

### md:compare(eq, 4, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(4, 8, ?H29)

- md:order(4, 8, "\<")

### md:srl\_compare(4, 8, ?I29)

- md:srl\_compare(4, 8, "\<")

### md:compare(eq, 4, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(4, 9, ?J29)

- md:order(4, 9, "\<")

### md:srl\_compare(4, 9, ?K29)

- md:srl\_compare(4, 9, "\<")

### md:compare(eq, 4, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 4, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(4, 11, ?L29)

- md:order(4, 11, "\<")

### md:srl\_compare(4, 11, ?M29)

- md:srl\_compare(4, 11, "\<")

### md:compare(eq, 4, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 4, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(4, 13, ?N29)

- md:order(4, 13, "\<")

### md:srl\_compare(4, 13, ?O29)

- md:srl\_compare(4, 13, "\<")

### md:compare(eq, 5, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(5, 1, ?P29)

- md:order(5, 1, "\>")

### md:srl\_compare(5, 1, ?Q29)

- md:srl\_compare(5, 1, "\>")

### md:compare(eq, 5, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(5, 2, ?R29)

- md:order(5, 2, "\>")

### md:srl\_compare(5, 2, ?S29)

- md:srl\_compare(5, 2, "\>")

### md:compare(eq, 5, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(5, 3, ?T29)

- md:order(5, 3, "\>")

### md:srl\_compare(5, 3, ?U29)

- md:srl\_compare(5, 3, "\>")

### md:compare(eq, 5, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(5, 4, ?V29)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?W29)

- md:srl\_compare(5, 4, "\>")

### md:compare(eq, 5, md:native(`add(4, 1)`, \[4\]))

Yes.

### md:order(5, 5, ?X29)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?Y29)

- md:srl\_compare(5, 5, "=")

### md:compare(ne, md:native(`mul(add(5, 1), 42)`, \[5, 42\]), md:native(`mul(sub(mul(4, 5), 2), 14)`, \[5, 14\]))

No.

### md:eval(md:native(`mul(add(5, 1), 42)`, \[5, 42\]), ?Z29)

- md:eval(md:native(`mul(add(5, 1), 42)`, \[5, 42\]), 252)

### md:all\_native(\[5, 42\])

Yes.

### md:eval(md:native(`mul(sub(mul(4, 5), 2), 14)`, \[5, 14\]), ?A30)

- md:eval(md:native(`mul(sub(mul(4, 5), 2), 14)`, \[5, 14\]), 252)

### md:all\_native(\[5, 14\])

Yes.

### md:order(252, 252, ?B30)

- md:order(252, 252, "=")

### md:srl\_compare(252, 252, ?C30)

- md:srl\_compare(252, 252, "=")

### md:compare(eq, 5, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(5, 6, ?D30)

- md:order(5, 6, "\<")

### md:srl\_compare(5, 6, ?E30)

- md:srl\_compare(5, 6, "\<")

### md:compare(eq, 5, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(5, 7, ?F30)

- md:order(5, 7, "\<")

### md:srl\_compare(5, 7, ?G30)

- md:srl\_compare(5, 7, "\<")

### md:compare(eq, 5, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(5, 8, ?H30)

- md:order(5, 8, "\<")

### md:srl\_compare(5, 8, ?I30)

- md:srl\_compare(5, 8, "\<")

### md:compare(eq, 5, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(5, 9, ?J30)

- md:order(5, 9, "\<")

### md:srl\_compare(5, 9, ?K30)

- md:srl\_compare(5, 9, "\<")

### md:compare(eq, 5, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 5, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(5, 11, ?L30)

- md:order(5, 11, "\<")

### md:srl\_compare(5, 11, ?M30)

- md:srl\_compare(5, 11, "\<")

### md:compare(eq, 5, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 5, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(5, 13, ?N30)

- md:order(5, 13, "\<")

### md:srl\_compare(5, 13, ?O30)

- md:srl\_compare(5, 13, "\<")

### md:compare(eq, 6, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(6, 1, ?P30)

- md:order(6, 1, "\>")

### md:srl\_compare(6, 1, ?Q30)

- md:srl\_compare(6, 1, "\>")

### md:compare(eq, 6, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(6, 2, ?R30)

- md:order(6, 2, "\>")

### md:srl\_compare(6, 2, ?S30)

- md:srl\_compare(6, 2, "\>")

### md:compare(eq, 6, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(6, 3, ?T30)

- md:order(6, 3, "\>")

### md:srl\_compare(6, 3, ?U30)

- md:srl\_compare(6, 3, "\>")

### md:compare(eq, 6, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(6, 4, ?V30)

- md:order(6, 4, "\>")

### md:srl\_compare(6, 4, ?W30)

- md:srl\_compare(6, 4, "\>")

### md:compare(eq, 6, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(6, 5, ?X30)

- md:order(6, 5, "\>")

### md:srl\_compare(6, 5, ?Y30)

- md:srl\_compare(6, 5, "\>")

### md:compare(eq, 6, md:native(`add(5, 1)`, \[5\]))

Yes.

### md:compare(ne, md:native(`mul(add(6, 1), 132)`, \[6, 132\]), md:native(`mul(sub(mul(4, 6), 2), 42)`, \[6, 42\]))

No.

### md:eval(md:native(`mul(add(6, 1), 132)`, \[6, 132\]), ?Z30)

- md:eval(md:native(`mul(add(6, 1), 132)`, \[6, 132\]), 924)

### md:all\_native(\[6, 132\])

Yes.

### md:eval(md:native(`mul(sub(mul(4, 6), 2), 42)`, \[6, 42\]), ?A31)

- md:eval(md:native(`mul(sub(mul(4, 6), 2), 42)`, \[6, 42\]), 924)

### md:all\_native(\[6, 42\])

Yes.

### md:order(924, 924, ?B31)

- md:order(924, 924, "=")

### md:srl\_compare(924, 924, ?C31)

- md:srl\_compare(924, 924, "=")

### md:compare(eq, 6, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(6, 7, ?D31)

- md:order(6, 7, "\<")

### md:srl\_compare(6, 7, ?E31)

- md:srl\_compare(6, 7, "\<")

### md:compare(eq, 6, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(6, 8, ?F31)

- md:order(6, 8, "\<")

### md:srl\_compare(6, 8, ?G31)

- md:srl\_compare(6, 8, "\<")

### md:compare(eq, 6, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(6, 9, ?H31)

- md:order(6, 9, "\<")

### md:srl\_compare(6, 9, ?I31)

- md:srl\_compare(6, 9, "\<")

### md:compare(eq, 6, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 6, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(6, 11, ?J31)

- md:order(6, 11, "\<")

### md:srl\_compare(6, 11, ?K31)

- md:srl\_compare(6, 11, "\<")

### md:compare(eq, 6, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 6, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(6, 13, ?L31)

- md:order(6, 13, "\<")

### md:srl\_compare(6, 13, ?M31)

- md:srl\_compare(6, 13, "\<")

### md:compare(eq, 7, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(7, 1, ?N31)

- md:order(7, 1, "\>")

### md:srl\_compare(7, 1, ?O31)

- md:srl\_compare(7, 1, "\>")

### md:compare(eq, 7, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(7, 2, ?P31)

- md:order(7, 2, "\>")

### md:srl\_compare(7, 2, ?Q31)

- md:srl\_compare(7, 2, "\>")

### md:compare(eq, 7, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(7, 3, ?R31)

- md:order(7, 3, "\>")

### md:srl\_compare(7, 3, ?S31)

- md:srl\_compare(7, 3, "\>")

### md:compare(eq, 7, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(7, 4, ?T31)

- md:order(7, 4, "\>")

### md:srl\_compare(7, 4, ?U31)

- md:srl\_compare(7, 4, "\>")

### md:compare(eq, 7, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(7, 5, ?V31)

- md:order(7, 5, "\>")

### md:srl\_compare(7, 5, ?W31)

- md:srl\_compare(7, 5, "\>")

### md:compare(eq, 7, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(7, 6, ?X31)

- md:order(7, 6, "\>")

### md:srl\_compare(7, 6, ?Y31)

- md:srl\_compare(7, 6, "\>")

### md:compare(eq, 7, md:native(`add(6, 1)`, \[6\]))

Yes.

### md:order(7, 7, ?Z31)

- md:order(7, 7, "=")

### md:srl\_compare(7, 7, ?A32)

- md:srl\_compare(7, 7, "=")

### md:compare(ne, md:native(`mul(add(7, 1), 429)`, \[7, 429\]), md:native(`mul(sub(mul(4, 7), 2), 132)`, \[7, 132\]))

No.

### md:eval(md:native(`mul(add(7, 1), 429)`, \[7, 429\]), ?B32)

- md:eval(md:native(`mul(add(7, 1), 429)`, \[7, 429\]), 3432)

### md:all\_native(\[7, 429\])

Yes.

### md:eval(md:native(`mul(sub(mul(4, 7), 2), 132)`, \[7, 132\]), ?C32)

- md:eval(md:native(`mul(sub(mul(4, 7), 2), 132)`, \[7, 132\]), 3432)

### md:all\_native(\[7, 132\])

Yes.

### md:order(3432, 3432, ?D32)

- md:order(3432, 3432, "=")

### md:srl\_compare(3432, 3432, ?E32)

- md:srl\_compare(3432, 3432, "=")

### md:compare(eq, 7, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(7, 8, ?F32)

- md:order(7, 8, "\<")

### md:srl\_compare(7, 8, ?G32)

- md:srl\_compare(7, 8, "\<")

### md:compare(eq, 7, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(7, 9, ?H32)

- md:order(7, 9, "\<")

### md:srl\_compare(7, 9, ?I32)

- md:srl\_compare(7, 9, "\<")

### md:compare(eq, 7, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 7, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(7, 11, ?J32)

- md:order(7, 11, "\<")

### md:srl\_compare(7, 11, ?K32)

- md:srl\_compare(7, 11, "\<")

### md:compare(eq, 7, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 7, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(7, 13, ?L32)

- md:order(7, 13, "\<")

### md:srl\_compare(7, 13, ?M32)

- md:srl\_compare(7, 13, "\<")

### md:compare(eq, 8, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(8, 1, ?N32)

- md:order(8, 1, "\>")

### md:srl\_compare(8, 1, ?O32)

- md:srl\_compare(8, 1, "\>")

### md:compare(eq, 8, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(8, 2, ?P32)

- md:order(8, 2, "\>")

### md:srl\_compare(8, 2, ?Q32)

- md:srl\_compare(8, 2, "\>")

### md:compare(eq, 8, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(8, 3, ?R32)

- md:order(8, 3, "\>")

### md:srl\_compare(8, 3, ?S32)

- md:srl\_compare(8, 3, "\>")

### md:compare(eq, 8, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(8, 4, ?T32)

- md:order(8, 4, "\>")

### md:srl\_compare(8, 4, ?U32)

- md:srl\_compare(8, 4, "\>")

### md:compare(eq, 8, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(8, 5, ?V32)

- md:order(8, 5, "\>")

### md:srl\_compare(8, 5, ?W32)

- md:srl\_compare(8, 5, "\>")

### md:compare(eq, 8, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(8, 6, ?X32)

- md:order(8, 6, "\>")

### md:srl\_compare(8, 6, ?Y32)

- md:srl\_compare(8, 6, "\>")

### md:compare(eq, 8, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(8, 7, ?Z32)

- md:order(8, 7, "\>")

### md:srl\_compare(8, 7, ?A33)

- md:srl\_compare(8, 7, "\>")

### md:compare(eq, 8, md:native(`add(7, 1)`, \[7\]))

Yes.

### md:order(8, 8, ?B33)

- md:order(8, 8, "=")

### md:srl\_compare(8, 8, ?C33)

- md:srl\_compare(8, 8, "=")

### md:compare(ne, md:native(`mul(add(8, 1), 1430)`, \[8, 1430\]), md:native(`mul(sub(mul(4, 8), 2), 429)`, \[8, 429\]))

No.

### md:eval(md:native(`mul(add(8, 1), 1430)`, \[8, 1430\]), ?D33)

- md:eval(md:native(`mul(add(8, 1), 1430)`, \[8, 1430\]), 12870)

### md:all\_native(\[8, 1430\])

Yes.

### md:eval(md:native(`mul(sub(mul(4, 8), 2), 429)`, \[8, 429\]), ?E33)

- md:eval(md:native(`mul(sub(mul(4, 8), 2), 429)`, \[8, 429\]), 12870)

### md:all\_native(\[8, 429\])

Yes.

### md:order(12870, 12870, ?F33)

- md:order(12870, 12870, "=")

### md:srl\_compare(12870, 12870, ?G33)

- md:srl\_compare(12870, 12870, "=")

### md:compare(eq, 8, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(8, 9, ?H33)

- md:order(8, 9, "\<")

### md:srl\_compare(8, 9, ?I33)

- md:srl\_compare(8, 9, "\<")

### md:compare(eq, 8, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 8, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(8, 11, ?J33)

- md:order(8, 11, "\<")

### md:srl\_compare(8, 11, ?K33)

- md:srl\_compare(8, 11, "\<")

### md:compare(eq, 8, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 8, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(8, 13, ?L33)

- md:order(8, 13, "\<")

### md:srl\_compare(8, 13, ?M33)

- md:srl\_compare(8, 13, "\<")

### md:compare(eq, 9, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(9, 1, ?N33)

- md:order(9, 1, "\>")

### md:srl\_compare(9, 1, ?O33)

- md:srl\_compare(9, 1, "\>")

### md:compare(eq, 9, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(9, 2, ?P33)

- md:order(9, 2, "\>")

### md:srl\_compare(9, 2, ?Q33)

- md:srl\_compare(9, 2, "\>")

### md:compare(eq, 9, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(9, 3, ?R33)

- md:order(9, 3, "\>")

### md:srl\_compare(9, 3, ?S33)

- md:srl\_compare(9, 3, "\>")

### md:compare(eq, 9, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(9, 4, ?T33)

- md:order(9, 4, "\>")

### md:srl\_compare(9, 4, ?U33)

- md:srl\_compare(9, 4, "\>")

### md:compare(eq, 9, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(9, 5, ?V33)

- md:order(9, 5, "\>")

### md:srl\_compare(9, 5, ?W33)

- md:srl\_compare(9, 5, "\>")

### md:compare(eq, 9, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(9, 6, ?X33)

- md:order(9, 6, "\>")

### md:srl\_compare(9, 6, ?Y33)

- md:srl\_compare(9, 6, "\>")

### md:compare(eq, 9, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(9, 7, ?Z33)

- md:order(9, 7, "\>")

### md:srl\_compare(9, 7, ?A34)

- md:srl\_compare(9, 7, "\>")

### md:compare(eq, 9, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(9, 8, ?B34)

- md:order(9, 8, "\>")

### md:srl\_compare(9, 8, ?C34)

- md:srl\_compare(9, 8, "\>")

### md:compare(eq, 9, md:native(`add(8, 1)`, \[8\]))

Yes.

### md:order(9, 9, ?D34)

- md:order(9, 9, "=")

### md:srl\_compare(9, 9, ?E34)

- md:srl\_compare(9, 9, "=")

### md:compare(ne, md:native(`mul(add(9, 1), 4862)`, \[9, 4862\]), md:native(`mul(sub(mul(4, 9), 2), 1430)`, \[9, 1430\]))

No.

### md:eval(md:native(`mul(add(9, 1), 4862)`, \[9, 4862\]), ?F34)

- md:eval(md:native(`mul(add(9, 1), 4862)`, \[9, 4862\]), 48620)

### md:all\_native(\[9, 4862\])

Yes.

### md:eval(md:native(`mul(sub(mul(4, 9), 2), 1430)`, \[9, 1430\]), ?G34)

- md:eval(md:native(`mul(sub(mul(4, 9), 2), 1430)`, \[9, 1430\]), 48620)

### md:all\_native(\[9, 1430\])

Yes.

### md:order(48620, 48620, ?H34)

- md:order(48620, 48620, "=")

### md:srl\_compare(48620, 48620, ?I34)

- md:srl\_compare(48620, 48620, "=")

### md:compare(eq, 9, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 9, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(9, 11, ?J34)

- md:order(9, 11, "\<")

### md:srl\_compare(9, 11, ?K34)

- md:srl\_compare(9, 11, "\<")

### md:compare(eq, 9, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 9, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(9, 13, ?L34)

- md:order(9, 13, "\<")

### md:srl\_compare(9, 13, ?M34)

- md:srl\_compare(9, 13, "\<")

### md:compare(eq, 10, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(10, 1, ?N34)

- md:order(10, 1, "\>")

### md:srl\_compare(10, 1, ?O34)

- md:srl\_compare(10, 1, "\>")

### md:compare(eq, 10, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(10, 2, ?P34)

- md:order(10, 2, "\>")

### md:srl\_compare(10, 2, ?Q34)

- md:srl\_compare(10, 2, "\>")

### md:compare(eq, 10, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(10, 3, ?R34)

- md:order(10, 3, "\>")

### md:srl\_compare(10, 3, ?S34)

- md:srl\_compare(10, 3, "\>")

### md:compare(eq, 10, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(10, 4, ?T34)

- md:order(10, 4, "\>")

### md:srl\_compare(10, 4, ?U34)

- md:srl\_compare(10, 4, "\>")

### md:compare(eq, 10, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(10, 5, ?V34)

- md:order(10, 5, "\>")

### md:srl\_compare(10, 5, ?W34)

- md:srl\_compare(10, 5, "\>")

### md:compare(eq, 10, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(10, 6, ?X34)

- md:order(10, 6, "\>")

### md:srl\_compare(10, 6, ?Y34)

- md:srl\_compare(10, 6, "\>")

### md:compare(eq, 10, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(10, 7, ?Z34)

- md:order(10, 7, "\>")

### md:srl\_compare(10, 7, ?A35)

- md:srl\_compare(10, 7, "\>")

### md:compare(eq, 10, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(10, 8, ?B35)

- md:order(10, 8, "\>")

### md:srl\_compare(10, 8, ?C35)

- md:srl\_compare(10, 8, "\>")

### md:compare(eq, 10, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(10, 9, ?D35)

- md:order(10, 9, "\>")

### md:srl\_compare(10, 9, ?E35)

- md:srl\_compare(10, 9, "\>")

### md:compare(eq, 10, md:native(`add(9, 1)`, \[9\]))

Yes.

### md:compare(ne, md:native(`mul(add(10, 1), 16796)`, \[10, 16796\]), md:native(`mul(sub(mul(4, 10), 2), 4862)`, \[10, 4862\]))

No.

### md:eval(md:native(`mul(add(10, 1), 16796)`, \[10, 16796\]), ?F35)

- md:eval(md:native(`mul(add(10, 1), 16796)`, \[10, 16796\]), 184756)

### md:all\_native(\[10, 16796\])

Yes.

### md:eval(md:native(`mul(sub(mul(4, 10), 2), 4862)`, \[10, 4862\]), ?G35)

- md:eval(md:native(`mul(sub(mul(4, 10), 2), 4862)`, \[10, 4862\]), 184756)

### md:all\_native(\[10, 4862\])

Yes.

### md:order(184756, 184756, ?H35)

- md:order(184756, 184756, "=")

### md:srl\_compare(184756, 184756, ?I35)

- md:srl\_compare(184756, 184756, "=")

### md:compare(eq, 10, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(10, 11, ?J35)

- md:order(10, 11, "\<")

### md:srl\_compare(10, 11, ?K35)

- md:srl\_compare(10, 11, "\<")

### md:compare(eq, 10, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 10, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(10, 13, ?L35)

- md:order(10, 13, "\<")

### md:srl\_compare(10, 13, ?M35)

- md:srl\_compare(10, 13, "\<")

### md:compare(eq, 11, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(11, 1, ?N35)

- md:order(11, 1, "\>")

### md:srl\_compare(11, 1, ?O35)

- md:srl\_compare(11, 1, "\>")

### md:compare(eq, 11, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(11, 2, ?P35)

- md:order(11, 2, "\>")

### md:srl\_compare(11, 2, ?Q35)

- md:srl\_compare(11, 2, "\>")

### md:compare(eq, 11, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(11, 3, ?R35)

- md:order(11, 3, "\>")

### md:srl\_compare(11, 3, ?S35)

- md:srl\_compare(11, 3, "\>")

### md:compare(eq, 11, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(11, 4, ?T35)

- md:order(11, 4, "\>")

### md:srl\_compare(11, 4, ?U35)

- md:srl\_compare(11, 4, "\>")

### md:compare(eq, 11, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(11, 5, ?V35)

- md:order(11, 5, "\>")

### md:srl\_compare(11, 5, ?W35)

- md:srl\_compare(11, 5, "\>")

### md:compare(eq, 11, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(11, 6, ?X35)

- md:order(11, 6, "\>")

### md:srl\_compare(11, 6, ?Y35)

- md:srl\_compare(11, 6, "\>")

### md:compare(eq, 11, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(11, 7, ?Z35)

- md:order(11, 7, "\>")

### md:srl\_compare(11, 7, ?A36)

- md:srl\_compare(11, 7, "\>")

### md:compare(eq, 11, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(11, 8, ?B36)

- md:order(11, 8, "\>")

### md:srl\_compare(11, 8, ?C36)

- md:srl\_compare(11, 8, "\>")

### md:compare(eq, 11, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(11, 9, ?D36)

- md:order(11, 9, "\>")

### md:srl\_compare(11, 9, ?E36)

- md:srl\_compare(11, 9, "\>")

### md:compare(eq, 11, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 11, md:native(`add(10, 1)`, \[10\]))

Yes.

### md:order(11, 11, ?F36)

- md:order(11, 11, "=")

### md:srl\_compare(11, 11, ?G36)

- md:srl\_compare(11, 11, "=")

### md:compare(ne, md:native(`mul(add(11, 1), 58786)`, \[11, 58786\]), md:native(`mul(sub(mul(4, 11), 2), 16796)`, \[11, 16796\]))

No.

### md:eval(md:native(`mul(add(11, 1), 58786)`, \[11, 58786\]), ?H36)

- md:eval(md:native(`mul(add(11, 1), 58786)`, \[11, 58786\]), 705432)

### md:all\_native(\[11, 58786\])

Yes.

### md:eval(md:native(`mul(sub(mul(4, 11), 2), 16796)`, \[11, 16796\]), ?I36)

- md:eval(md:native(`mul(sub(mul(4, 11), 2), 16796)`, \[11, 16796\]), 705432)

### md:all\_native(\[11, 16796\])

Yes.

### md:order(705432, 705432, ?J36)

- md:order(705432, 705432, "=")

### md:srl\_compare(705432, 705432, ?K36)

- md:srl\_compare(705432, 705432, "=")

### md:compare(eq, 11, md:native(`add(11, 1)`, \[11\]))

No.

### md:compare(eq, 11, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(11, 13, ?L36)

- md:order(11, 13, "\<")

### md:srl\_compare(11, 13, ?M36)

- md:srl\_compare(11, 13, "\<")

### md:compare(eq, 12, md:native(`add(0, 1)`, \[0\]))

No.

### md:order(12, 1, ?N36)

- md:order(12, 1, "\>")

### md:srl\_compare(12, 1, ?O36)

- md:srl\_compare(12, 1, "\>")

### md:compare(eq, 12, md:native(`add(1, 1)`, \[1\]))

No.

### md:order(12, 2, ?P36)

- md:order(12, 2, "\>")

### md:srl\_compare(12, 2, ?Q36)

- md:srl\_compare(12, 2, "\>")

### md:compare(eq, 12, md:native(`add(2, 1)`, \[2\]))

No.

### md:order(12, 3, ?R36)

- md:order(12, 3, "\>")

### md:srl\_compare(12, 3, ?S36)

- md:srl\_compare(12, 3, "\>")

### md:compare(eq, 12, md:native(`add(3, 1)`, \[3\]))

No.

### md:order(12, 4, ?T36)

- md:order(12, 4, "\>")

### md:srl\_compare(12, 4, ?U36)

- md:srl\_compare(12, 4, "\>")

### md:compare(eq, 12, md:native(`add(4, 1)`, \[4\]))

No.

### md:order(12, 5, ?V36)

- md:order(12, 5, "\>")

### md:srl\_compare(12, 5, ?W36)

- md:srl\_compare(12, 5, "\>")

### md:compare(eq, 12, md:native(`add(5, 1)`, \[5\]))

No.

### md:order(12, 6, ?X36)

- md:order(12, 6, "\>")

### md:srl\_compare(12, 6, ?Y36)

- md:srl\_compare(12, 6, "\>")

### md:compare(eq, 12, md:native(`add(6, 1)`, \[6\]))

No.

### md:order(12, 7, ?Z36)

- md:order(12, 7, "\>")

### md:srl\_compare(12, 7, ?A37)

- md:srl\_compare(12, 7, "\>")

### md:compare(eq, 12, md:native(`add(7, 1)`, \[7\]))

No.

### md:order(12, 8, ?B37)

- md:order(12, 8, "\>")

### md:srl\_compare(12, 8, ?C37)

- md:srl\_compare(12, 8, "\>")

### md:compare(eq, 12, md:native(`add(8, 1)`, \[8\]))

No.

### md:order(12, 9, ?D37)

- md:order(12, 9, "\>")

### md:srl\_compare(12, 9, ?E37)

- md:srl\_compare(12, 9, "\>")

### md:compare(eq, 12, md:native(`add(9, 1)`, \[9\]))

No.

### md:compare(eq, 12, md:native(`add(10, 1)`, \[10\]))

No.

### md:order(12, 11, ?F37)

- md:order(12, 11, "\>")

### md:srl\_compare(12, 11, ?G37)

- md:srl\_compare(12, 11, "\>")

### md:compare(eq, 12, md:native(`add(11, 1)`, \[11\]))

Yes.

### md:compare(ne, md:native(`mul(add(12, 1), 208012)`, \[12, 208012\]), md:native(`mul(sub(mul(4, 12), 2), 58786)`, \[12, 58786\]))

No.

### md:eval(md:native(`mul(add(12, 1), 208012)`, \[12, 208012\]), ?H37)

- md:eval(md:native(`mul(add(12, 1), 208012)`, \[12, 208012\]), 2704156)

### md:all\_native(\[12, 208012\])

Yes.

### md:eval(md:native(`mul(sub(mul(4, 12), 2), 58786)`, \[12, 58786\]), ?I37)

- md:eval(md:native(`mul(sub(mul(4, 12), 2), 58786)`, \[12, 58786\]), 2704156)

### md:all\_native(\[12, 58786\])

Yes.

### md:order(2704156, 2704156, ?J37)

- md:order(2704156, 2704156, "=")

### md:srl\_compare(2704156, 2704156, ?K37)

- md:srl\_compare(2704156, 2704156, "=")

### md:compare(eq, 12, md:native(`add(12, 1)`, \[12\]))

No.

### md:order(12, 13, ?L37)

- md:order(12, 13, "\<")

### md:srl\_compare(12, 13, ?M37)

- md:srl\_compare(12, 13, "\<")

### check 1 fails(?N37, ?O37)

No answers.

### check 1 holds(0, 1)

Yes.

### check 1 holds(1, 1)

Yes.

### check 1 holds(2, 2)

Yes.

### check 1 holds(3, 5)

Yes.

### check 1 holds(4, 14)

Yes.

### check 1 holds(5, 42)

Yes.

### check 1 holds(6, 132)

Yes.

### check 1 holds(7, 429)

Yes.

### check 1 holds(8, 1430)

Yes.

### check 1 holds(9, 4862)

Yes.

### check 1 holds(10, 16796)

Yes.

### check 1 holds(11, 58786)

Yes.

### check 1 holds(12, 208012)

Yes.

### catalan(4, 14)

Yes.

### ways(polygon with 14 sides, 208012)

Yes.

### together(6918)

Yes.

### md:added(\[1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862\], 0, none, 6918)

Yes.

### md:added(\[1, 2, 5, 14, 42, 132, 429, 1430, 4862\], 1, none, 6918)

Yes.

### md:added(\[2, 5, 14, 42, 132, 429, 1430, 4862\], 2, none, 6918)

Yes.

### md:added(\[5, 14, 42, 132, 429, 1430, 4862\], 4, none, 6918)

Yes.

### md:added(\[14, 42, 132, 429, 1430, 4862\], 9, none, 6918)

Yes.

### md:added(\[42, 132, 429, 1430, 4862\], 23, none, 6918)

Yes.

### md:added(\[132, 429, 1430, 4862\], 65, none, 6918)

Yes.

### md:added(\[429, 1430, 4862\], 197, none, 6918)

Yes.

### md:added(\[1430, 4862\], 626, none, 6918)

Yes.

### md:added(\[4862\], 2056, none, 6918)

Yes.

### md:added("\[\]", 6918, none, 6918)

Yes.
