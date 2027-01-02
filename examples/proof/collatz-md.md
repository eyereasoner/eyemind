# Proof in Logic Markdown

## Answers

### arrives(?n, ?numbers)

- arrives(1, \[1\])
- arrives(2, \[2, 1\])
- arrives(4, \[4, 2, 1\])
- arrives(8, \[8, 4, 2, 1\])
- arrives(16, \[16, 8, 4, 2, 1\])
- arrives(5, \[5, 16, 8, 4, 2, 1\])
- arrives(10, \[10, 5, 16, 8, 4, 2, 1\])
- arrives(20, \[20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(3, \[3, 10, 5, 16, 8, 4, 2, 1\])
- arrives(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- arrives(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- arrives(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### longest(?n, ?length)

- longest(18, 21)
- longest(19, 21)

### lost(?n)

No answers.

## Check results

### arrives(?n, ?numbers)

- [x] arrives(1, \[1\])
- [x] arrives(2, \[2, 1\])
- [x] arrives(4, \[4, 2, 1\])
- [x] arrives(8, \[8, 4, 2, 1\])
- [x] arrives(16, \[16, 8, 4, 2, 1\])
- [x] arrives(5, \[5, 16, 8, 4, 2, 1\])
- [x] arrives(10, \[10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(20, \[20, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(3, \[3, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- [x] arrives(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

## Steps

### question 1(1, \[1\])

Clause 22, line 86:

?n = 1, ?numbers = \[1\]

- arrives(1, \[1\])

### arrives(1, \[1\])

Clause 18, line 65:

?n = 1, ?step = 0, ?numbers = \[1\]

- path(1, 0, 1, \[1\])

### path(1, 0, 1, \[1\])

Clause 15, line 37:

?n = 1

- start(1)

### start(1)

Clause 14, line 31:

?a = 0, ?b = 1, ?n = 1

- tens(0)
- ones(1)
- ?a must be a number
- ?b must be a number
- 1 = 10 \* 0 + 1

### question 1(2, \[2, 1\])

Clause 22, line 86:

?n = 2, ?numbers = \[2, 1\]

- arrives(2, \[2, 1\])

### arrives(2, \[2, 1\])

Clause 18, line 65:

?n = 2, ?step = 1, ?numbers = \[2, 1\]

- path(2, 1, 1, \[2, 1\])

### path(2, 1, 1, \[2, 1\])

Clause 16, line 43:

?n = 2, ?step = 0, ?value = 2, ?seen = \[2\], ?most = 25, ?next = 1, ?half = 1, `Joined0` = \[2, 1\]

- path(2, 0, 2, \[2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 1 = 2 / 2
- \[2, 1\] = (...\[2\], 1)

### path(2, 0, 2, \[2\])

Clause 15, line 37:

?n = 2

- start(2)

### start(2)

Clause 14, line 31:

?a = 0, ?b = 2, ?n = 2

- tens(0)
- ones(2)
- ?a must be a number
- ?b must be a number
- 2 = 10 \* 0 + 2

### question 1(4, \[4, 2, 1\])

Clause 22, line 86:

?n = 4, ?numbers = \[4, 2, 1\]

- arrives(4, \[4, 2, 1\])

### arrives(4, \[4, 2, 1\])

Clause 18, line 65:

?n = 4, ?step = 2, ?numbers = \[4, 2, 1\]

- path(4, 2, 1, \[4, 2, 1\])

### path(4, 2, 1, \[4, 2, 1\])

Clause 16, line 43:

?n = 4, ?step = 1, ?value = 2, ?seen = \[4, 2\], ?most = 25, ?next = 2, ?half = 1, `Joined0` = \[4, 2, 1\]

- path(4, 1, 2, \[4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 1 = 2 / 2
- \[4, 2, 1\] = (...\[4, 2\], 1)

### path(4, 1, 2, \[4, 2\])

Clause 16, line 43:

?n = 4, ?step = 0, ?value = 4, ?seen = \[4\], ?most = 25, ?next = 1, ?half = 2, `Joined0` = \[4, 2\]

- path(4, 0, 4, \[4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 2 = 4 / 2
- \[4, 2\] = (...\[4\], 2)

### path(4, 0, 4, \[4\])

Clause 15, line 37:

?n = 4

- start(4)

### start(4)

Clause 14, line 31:

?a = 0, ?b = 4, ?n = 4

- tens(0)
- ones(4)
- ?a must be a number
- ?b must be a number
- 4 = 10 \* 0 + 4

### question 1(8, \[8, 4, 2, 1\])

Clause 22, line 86:

?n = 8, ?numbers = \[8, 4, 2, 1\]

- arrives(8, \[8, 4, 2, 1\])

### arrives(8, \[8, 4, 2, 1\])

Clause 18, line 65:

?n = 8, ?step = 3, ?numbers = \[8, 4, 2, 1\]

- path(8, 3, 1, \[8, 4, 2, 1\])

### path(8, 3, 1, \[8, 4, 2, 1\])

Clause 16, line 43:

?n = 8, ?step = 2, ?value = 2, ?seen = \[8, 4, 2\], ?most = 25, ?next = 3, ?half = 1, `Joined0` = \[8, 4, 2, 1\]

- path(8, 2, 2, \[8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 1 = 2 / 2
- \[8, 4, 2, 1\] = (...\[8, 4, 2\], 1)

### path(8, 2, 2, \[8, 4, 2\])

Clause 16, line 43:

?n = 8, ?step = 1, ?value = 4, ?seen = \[8, 4\], ?most = 25, ?next = 2, ?half = 2, `Joined0` = \[8, 4, 2\]

- path(8, 1, 4, \[8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 2 = 4 / 2
- \[8, 4, 2\] = (...\[8, 4\], 2)

### path(8, 1, 4, \[8, 4\])

Clause 16, line 43:

?n = 8, ?step = 0, ?value = 8, ?seen = \[8\], ?most = 25, ?next = 1, ?half = 4, `Joined0` = \[8, 4\]

- path(8, 0, 8, \[8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 4 = 8 / 2
- \[8, 4\] = (...\[8\], 4)

### path(8, 0, 8, \[8\])

Clause 15, line 37:

?n = 8

- start(8)

### start(8)

Clause 14, line 31:

?a = 0, ?b = 8, ?n = 8

- tens(0)
- ones(8)
- ?a must be a number
- ?b must be a number
- 8 = 10 \* 0 + 8

### question 1(16, \[16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 16, ?numbers = \[16, 8, 4, 2, 1\]

- arrives(16, \[16, 8, 4, 2, 1\])

### arrives(16, \[16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 16, ?step = 4, ?numbers = \[16, 8, 4, 2, 1\]

- path(16, 4, 1, \[16, 8, 4, 2, 1\])

### path(16, 4, 1, \[16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 16, ?step = 3, ?value = 2, ?seen = \[16, 8, 4, 2\], ?most = 25, ?next = 4, ?half = 1, `Joined0` = \[16, 8, 4, 2, 1\]

- path(16, 3, 2, \[16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 1 = 2 / 2
- \[16, 8, 4, 2, 1\] = (...\[16, 8, 4, 2\], 1)

### path(16, 3, 2, \[16, 8, 4, 2\])

Clause 16, line 43:

?n = 16, ?step = 2, ?value = 4, ?seen = \[16, 8, 4\], ?most = 25, ?next = 3, ?half = 2, `Joined0` = \[16, 8, 4, 2\]

- path(16, 2, 4, \[16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 2 = 4 / 2
- \[16, 8, 4, 2\] = (...\[16, 8, 4\], 2)

### path(16, 2, 4, \[16, 8, 4\])

Clause 16, line 43:

?n = 16, ?step = 1, ?value = 8, ?seen = \[16, 8\], ?most = 25, ?next = 2, ?half = 4, `Joined0` = \[16, 8, 4\]

- path(16, 1, 8, \[16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 4 = 8 / 2
- \[16, 8, 4\] = (...\[16, 8\], 4)

### path(16, 1, 8, \[16, 8\])

Clause 16, line 43:

?n = 16, ?step = 0, ?value = 16, ?seen = \[16\], ?most = 25, ?next = 1, ?half = 8, `Joined0` = \[16, 8\]

- path(16, 0, 16, \[16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 8 = 16 / 2
- \[16, 8\] = (...\[16\], 8)

### path(16, 0, 16, \[16\])

Clause 15, line 37:

?n = 16

- start(16)

### start(16)

Clause 14, line 31:

?a = 1, ?b = 6, ?n = 16

- tens(1)
- ones(6)
- ?a must be a number
- ?b must be a number
- 16 = 10 \* 1 + 6

### question 1(5, \[5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 5, ?numbers = \[5, 16, 8, 4, 2, 1\]

- arrives(5, \[5, 16, 8, 4, 2, 1\])

### arrives(5, \[5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 5, ?step = 5, ?numbers = \[5, 16, 8, 4, 2, 1\]

- path(5, 5, 1, \[5, 16, 8, 4, 2, 1\])

### path(5, 5, 1, \[5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 5, ?step = 4, ?value = 2, ?seen = \[5, 16, 8, 4, 2\], ?most = 25, ?next = 5, ?half = 1, `Joined0` = \[5, 16, 8, 4, 2, 1\]

- path(5, 4, 2, \[5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 1 = 2 / 2
- \[5, 16, 8, 4, 2, 1\] = (...\[5, 16, 8, 4, 2\], 1)

### path(5, 4, 2, \[5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 5, ?step = 3, ?value = 4, ?seen = \[5, 16, 8, 4\], ?most = 25, ?next = 4, ?half = 2, `Joined0` = \[5, 16, 8, 4, 2\]

- path(5, 3, 4, \[5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 2 = 4 / 2
- \[5, 16, 8, 4, 2\] = (...\[5, 16, 8, 4\], 2)

### path(5, 3, 4, \[5, 16, 8, 4\])

Clause 16, line 43:

?n = 5, ?step = 2, ?value = 8, ?seen = \[5, 16, 8\], ?most = 25, ?next = 3, ?half = 4, `Joined0` = \[5, 16, 8, 4\]

- path(5, 2, 8, \[5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 4 = 8 / 2
- \[5, 16, 8, 4\] = (...\[5, 16, 8\], 4)

### path(5, 2, 8, \[5, 16, 8\])

Clause 16, line 43:

?n = 5, ?step = 1, ?value = 16, ?seen = \[5, 16\], ?most = 25, ?next = 2, ?half = 8, `Joined0` = \[5, 16, 8\]

- path(5, 1, 16, \[5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 8 = 16 / 2
- \[5, 16, 8\] = (...\[5, 16\], 8)

### path(5, 1, 16, \[5, 16\])

Clause 17, line 55:

?n = 5, ?step = 0, ?value = 5, ?seen = \[5\], ?most = 25, ?next = 1, ?more = 16, `Joined0` = \[5, 16\]

- path(5, 0, 5, \[5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 16 = 3 \* 5 + 1
- \[5, 16\] = (...\[5\], 16)

### path(5, 0, 5, \[5\])

Clause 15, line 37:

?n = 5

- start(5)

### start(5)

Clause 14, line 31:

?a = 0, ?b = 5, ?n = 5

- tens(0)
- ones(5)
- ?a must be a number
- ?b must be a number
- 5 = 10 \* 0 + 5

### question 1(10, \[10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 10, ?numbers = \[10, 5, 16, 8, 4, 2, 1\]

- arrives(10, \[10, 5, 16, 8, 4, 2, 1\])

### arrives(10, \[10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 10, ?step = 6, ?numbers = \[10, 5, 16, 8, 4, 2, 1\]

- path(10, 6, 1, \[10, 5, 16, 8, 4, 2, 1\])

### path(10, 6, 1, \[10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 10, ?step = 5, ?value = 2, ?seen = \[10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 6, ?half = 1, `Joined0` = \[10, 5, 16, 8, 4, 2, 1\]

- path(10, 5, 2, \[10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 1 = 2 / 2
- \[10, 5, 16, 8, 4, 2, 1\] = (...\[10, 5, 16, 8, 4, 2\], 1)

### path(10, 5, 2, \[10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 10, ?step = 4, ?value = 4, ?seen = \[10, 5, 16, 8, 4\], ?most = 25, ?next = 5, ?half = 2, `Joined0` = \[10, 5, 16, 8, 4, 2\]

- path(10, 4, 4, \[10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 2 = 4 / 2
- \[10, 5, 16, 8, 4, 2\] = (...\[10, 5, 16, 8, 4\], 2)

### path(10, 4, 4, \[10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 10, ?step = 3, ?value = 8, ?seen = \[10, 5, 16, 8\], ?most = 25, ?next = 4, ?half = 4, `Joined0` = \[10, 5, 16, 8, 4\]

- path(10, 3, 8, \[10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 4 = 8 / 2
- \[10, 5, 16, 8, 4\] = (...\[10, 5, 16, 8\], 4)

### path(10, 3, 8, \[10, 5, 16, 8\])

Clause 16, line 43:

?n = 10, ?step = 2, ?value = 16, ?seen = \[10, 5, 16\], ?most = 25, ?next = 3, ?half = 8, `Joined0` = \[10, 5, 16, 8\]

- path(10, 2, 16, \[10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 8 = 16 / 2
- \[10, 5, 16, 8\] = (...\[10, 5, 16\], 8)

### path(10, 2, 16, \[10, 5, 16\])

Clause 17, line 55:

?n = 10, ?step = 1, ?value = 5, ?seen = \[10, 5\], ?most = 25, ?next = 2, ?more = 16, `Joined0` = \[10, 5, 16\]

- path(10, 1, 5, \[10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 16 = 3 \* 5 + 1
- \[10, 5, 16\] = (...\[10, 5\], 16)

### path(10, 1, 5, \[10, 5\])

Clause 16, line 43:

?n = 10, ?step = 0, ?value = 10, ?seen = \[10\], ?most = 25, ?next = 1, ?half = 5, `Joined0` = \[10, 5\]

- path(10, 0, 10, \[10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 5 = 10 / 2
- \[10, 5\] = (...\[10\], 5)

### path(10, 0, 10, \[10\])

Clause 15, line 37:

?n = 10

- start(10)

### start(10)

Clause 14, line 31:

?a = 0, ?b = 10, ?n = 10

- tens(0)
- ones(10)
- ?a must be a number
- ?b must be a number
- 10 = 10 \* 0 + 10

### question 1(20, \[20, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 20, ?numbers = \[20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(20, \[20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(20, \[20, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 20, ?step = 7, ?numbers = \[20, 10, 5, 16, 8, 4, 2, 1\]

- path(20, 7, 1, \[20, 10, 5, 16, 8, 4, 2, 1\])

### path(20, 7, 1, \[20, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 20, ?step = 6, ?value = 2, ?seen = \[20, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 7, ?half = 1, `Joined0` = \[20, 10, 5, 16, 8, 4, 2, 1\]

- path(20, 6, 2, \[20, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 1 = 2 / 2
- \[20, 10, 5, 16, 8, 4, 2, 1\] = (...\[20, 10, 5, 16, 8, 4, 2\], 1)

### path(20, 6, 2, \[20, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 20, ?step = 5, ?value = 4, ?seen = \[20, 10, 5, 16, 8, 4\], ?most = 25, ?next = 6, ?half = 2, `Joined0` = \[20, 10, 5, 16, 8, 4, 2\]

- path(20, 5, 4, \[20, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 2 = 4 / 2
- \[20, 10, 5, 16, 8, 4, 2\] = (...\[20, 10, 5, 16, 8, 4\], 2)

### path(20, 5, 4, \[20, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 20, ?step = 4, ?value = 8, ?seen = \[20, 10, 5, 16, 8\], ?most = 25, ?next = 5, ?half = 4, `Joined0` = \[20, 10, 5, 16, 8, 4\]

- path(20, 4, 8, \[20, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 4 = 8 / 2
- \[20, 10, 5, 16, 8, 4\] = (...\[20, 10, 5, 16, 8\], 4)

### path(20, 4, 8, \[20, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 20, ?step = 3, ?value = 16, ?seen = \[20, 10, 5, 16\], ?most = 25, ?next = 4, ?half = 8, `Joined0` = \[20, 10, 5, 16, 8\]

- path(20, 3, 16, \[20, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 8 = 16 / 2
- \[20, 10, 5, 16, 8\] = (...\[20, 10, 5, 16\], 8)

### path(20, 3, 16, \[20, 10, 5, 16\])

Clause 17, line 55:

?n = 20, ?step = 2, ?value = 5, ?seen = \[20, 10, 5\], ?most = 25, ?next = 3, ?more = 16, `Joined0` = \[20, 10, 5, 16\]

- path(20, 2, 5, \[20, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 16 = 3 \* 5 + 1
- \[20, 10, 5, 16\] = (...\[20, 10, 5\], 16)

### path(20, 2, 5, \[20, 10, 5\])

Clause 16, line 43:

?n = 20, ?step = 1, ?value = 10, ?seen = \[20, 10\], ?most = 25, ?next = 2, ?half = 5, `Joined0` = \[20, 10, 5\]

- path(20, 1, 10, \[20, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 5 = 10 / 2
- \[20, 10, 5\] = (...\[20, 10\], 5)

### path(20, 1, 10, \[20, 10\])

Clause 16, line 43:

?n = 20, ?step = 0, ?value = 20, ?seen = \[20\], ?most = 25, ?next = 1, ?half = 10, `Joined0` = \[20, 10\]

- path(20, 0, 20, \[20\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 20 \> 1
- ?value must be a number
- mod(20, 2) = 0
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 10 = 20 / 2
- \[20, 10\] = (...\[20\], 10)

### path(20, 0, 20, \[20\])

Clause 15, line 37:

?n = 20

- start(20)

### start(20)

Clause 14, line 31:

?a = 1, ?b = 10, ?n = 20

- tens(1)
- ones(10)
- ?a must be a number
- ?b must be a number
- 20 = 10 \* 1 + 10

### question 1(3, \[3, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 3, ?numbers = \[3, 10, 5, 16, 8, 4, 2, 1\]

- arrives(3, \[3, 10, 5, 16, 8, 4, 2, 1\])

### arrives(3, \[3, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 3, ?step = 7, ?numbers = \[3, 10, 5, 16, 8, 4, 2, 1\]

- path(3, 7, 1, \[3, 10, 5, 16, 8, 4, 2, 1\])

### path(3, 7, 1, \[3, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 3, ?step = 6, ?value = 2, ?seen = \[3, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 7, ?half = 1, `Joined0` = \[3, 10, 5, 16, 8, 4, 2, 1\]

- path(3, 6, 2, \[3, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 1 = 2 / 2
- \[3, 10, 5, 16, 8, 4, 2, 1\] = (...\[3, 10, 5, 16, 8, 4, 2\], 1)

### path(3, 6, 2, \[3, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 3, ?step = 5, ?value = 4, ?seen = \[3, 10, 5, 16, 8, 4\], ?most = 25, ?next = 6, ?half = 2, `Joined0` = \[3, 10, 5, 16, 8, 4, 2\]

- path(3, 5, 4, \[3, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 2 = 4 / 2
- \[3, 10, 5, 16, 8, 4, 2\] = (...\[3, 10, 5, 16, 8, 4\], 2)

### path(3, 5, 4, \[3, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 3, ?step = 4, ?value = 8, ?seen = \[3, 10, 5, 16, 8\], ?most = 25, ?next = 5, ?half = 4, `Joined0` = \[3, 10, 5, 16, 8, 4\]

- path(3, 4, 8, \[3, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 4 = 8 / 2
- \[3, 10, 5, 16, 8, 4\] = (...\[3, 10, 5, 16, 8\], 4)

### path(3, 4, 8, \[3, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 3, ?step = 3, ?value = 16, ?seen = \[3, 10, 5, 16\], ?most = 25, ?next = 4, ?half = 8, `Joined0` = \[3, 10, 5, 16, 8\]

- path(3, 3, 16, \[3, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 8 = 16 / 2
- \[3, 10, 5, 16, 8\] = (...\[3, 10, 5, 16\], 8)

### path(3, 3, 16, \[3, 10, 5, 16\])

Clause 17, line 55:

?n = 3, ?step = 2, ?value = 5, ?seen = \[3, 10, 5\], ?most = 25, ?next = 3, ?more = 16, `Joined0` = \[3, 10, 5, 16\]

- path(3, 2, 5, \[3, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 16 = 3 \* 5 + 1
- \[3, 10, 5, 16\] = (...\[3, 10, 5\], 16)

### path(3, 2, 5, \[3, 10, 5\])

Clause 16, line 43:

?n = 3, ?step = 1, ?value = 10, ?seen = \[3, 10\], ?most = 25, ?next = 2, ?half = 5, `Joined0` = \[3, 10, 5\]

- path(3, 1, 10, \[3, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 5 = 10 / 2
- \[3, 10, 5\] = (...\[3, 10\], 5)

### path(3, 1, 10, \[3, 10\])

Clause 17, line 55:

?n = 3, ?step = 0, ?value = 3, ?seen = \[3\], ?most = 25, ?next = 1, ?more = 10, `Joined0` = \[3, 10\]

- path(3, 0, 3, \[3\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 3 \> 1
- ?value must be a number
- mod(3, 2) = 1
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 10 = 3 \* 3 + 1
- \[3, 10\] = (...\[3\], 10)

### path(3, 0, 3, \[3\])

Clause 15, line 37:

?n = 3

- start(3)

### start(3)

Clause 14, line 31:

?a = 0, ?b = 3, ?n = 3

- tens(0)
- ones(3)
- ?a must be a number
- ?b must be a number
- 3 = 10 \* 0 + 3

### question 1(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 6, ?numbers = \[6, 3, 10, 5, 16, 8, 4, 2, 1\]

- arrives(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

### arrives(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 6, ?step = 8, ?numbers = \[6, 3, 10, 5, 16, 8, 4, 2, 1\]

- path(6, 8, 1, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

### path(6, 8, 1, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 6, ?step = 7, ?value = 2, ?seen = \[6, 3, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 8, ?half = 1, `Joined0` = \[6, 3, 10, 5, 16, 8, 4, 2, 1\]

- path(6, 7, 2, \[6, 3, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 25
- 1 = 2 / 2
- \[6, 3, 10, 5, 16, 8, 4, 2, 1\] = (...\[6, 3, 10, 5, 16, 8, 4, 2\], 1)

### path(6, 7, 2, \[6, 3, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 6, ?step = 6, ?value = 4, ?seen = \[6, 3, 10, 5, 16, 8, 4\], ?most = 25, ?next = 7, ?half = 2, `Joined0` = \[6, 3, 10, 5, 16, 8, 4, 2\]

- path(6, 6, 4, \[6, 3, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 2 = 4 / 2
- \[6, 3, 10, 5, 16, 8, 4, 2\] = (...\[6, 3, 10, 5, 16, 8, 4\], 2)

### path(6, 6, 4, \[6, 3, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 6, ?step = 5, ?value = 8, ?seen = \[6, 3, 10, 5, 16, 8\], ?most = 25, ?next = 6, ?half = 4, `Joined0` = \[6, 3, 10, 5, 16, 8, 4\]

- path(6, 5, 8, \[6, 3, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 4 = 8 / 2
- \[6, 3, 10, 5, 16, 8, 4\] = (...\[6, 3, 10, 5, 16, 8\], 4)

### path(6, 5, 8, \[6, 3, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 6, ?step = 4, ?value = 16, ?seen = \[6, 3, 10, 5, 16\], ?most = 25, ?next = 5, ?half = 8, `Joined0` = \[6, 3, 10, 5, 16, 8\]

- path(6, 4, 16, \[6, 3, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 8 = 16 / 2
- \[6, 3, 10, 5, 16, 8\] = (...\[6, 3, 10, 5, 16\], 8)

### path(6, 4, 16, \[6, 3, 10, 5, 16\])

Clause 17, line 55:

?n = 6, ?step = 3, ?value = 5, ?seen = \[6, 3, 10, 5\], ?most = 25, ?next = 4, ?more = 16, `Joined0` = \[6, 3, 10, 5, 16\]

- path(6, 3, 5, \[6, 3, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 16 = 3 \* 5 + 1
- \[6, 3, 10, 5, 16\] = (...\[6, 3, 10, 5\], 16)

### path(6, 3, 5, \[6, 3, 10, 5\])

Clause 16, line 43:

?n = 6, ?step = 2, ?value = 10, ?seen = \[6, 3, 10\], ?most = 25, ?next = 3, ?half = 5, `Joined0` = \[6, 3, 10, 5\]

- path(6, 2, 10, \[6, 3, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 5 = 10 / 2
- \[6, 3, 10, 5\] = (...\[6, 3, 10\], 5)

### path(6, 2, 10, \[6, 3, 10\])

Clause 17, line 55:

?n = 6, ?step = 1, ?value = 3, ?seen = \[6, 3\], ?most = 25, ?next = 2, ?more = 10, `Joined0` = \[6, 3, 10\]

- path(6, 1, 3, \[6, 3\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 3 \> 1
- ?value must be a number
- mod(3, 2) = 1
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 10 = 3 \* 3 + 1
- \[6, 3, 10\] = (...\[6, 3\], 10)

### path(6, 1, 3, \[6, 3\])

Clause 16, line 43:

?n = 6, ?step = 0, ?value = 6, ?seen = \[6\], ?most = 25, ?next = 1, ?half = 3, `Joined0` = \[6, 3\]

- path(6, 0, 6, \[6\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 6 \> 1
- ?value must be a number
- mod(6, 2) = 0
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 3 = 6 / 2
- \[6, 3\] = (...\[6\], 3)

### path(6, 0, 6, \[6\])

Clause 15, line 37:

?n = 6

- start(6)

### start(6)

Clause 14, line 31:

?a = 0, ?b = 6, ?n = 6

- tens(0)
- ones(6)
- ?a must be a number
- ?b must be a number
- 6 = 10 \* 0 + 6

### question 1(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 12, ?numbers = \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\]

- arrives(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

### arrives(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 12, ?step = 9, ?numbers = \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\]

- path(12, 9, 1, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

### path(12, 9, 1, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 12, ?step = 8, ?value = 2, ?seen = \[12, 6, 3, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 9, ?half = 1, `Joined0` = \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\]

- path(12, 8, 2, \[12, 6, 3, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 25
- 1 = 2 / 2
- \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\] = (...\[12, 6, 3, 10, 5, 16, 8, 4, 2\], 1)

### path(12, 8, 2, \[12, 6, 3, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 12, ?step = 7, ?value = 4, ?seen = \[12, 6, 3, 10, 5, 16, 8, 4\], ?most = 25, ?next = 8, ?half = 2, `Joined0` = \[12, 6, 3, 10, 5, 16, 8, 4, 2\]

- path(12, 7, 4, \[12, 6, 3, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 25
- 2 = 4 / 2
- \[12, 6, 3, 10, 5, 16, 8, 4, 2\] = (...\[12, 6, 3, 10, 5, 16, 8, 4\], 2)

### path(12, 7, 4, \[12, 6, 3, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 12, ?step = 6, ?value = 8, ?seen = \[12, 6, 3, 10, 5, 16, 8\], ?most = 25, ?next = 7, ?half = 4, `Joined0` = \[12, 6, 3, 10, 5, 16, 8, 4\]

- path(12, 6, 8, \[12, 6, 3, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 4 = 8 / 2
- \[12, 6, 3, 10, 5, 16, 8, 4\] = (...\[12, 6, 3, 10, 5, 16, 8\], 4)

### path(12, 6, 8, \[12, 6, 3, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 12, ?step = 5, ?value = 16, ?seen = \[12, 6, 3, 10, 5, 16\], ?most = 25, ?next = 6, ?half = 8, `Joined0` = \[12, 6, 3, 10, 5, 16, 8\]

- path(12, 5, 16, \[12, 6, 3, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 8 = 16 / 2
- \[12, 6, 3, 10, 5, 16, 8\] = (...\[12, 6, 3, 10, 5, 16\], 8)

### path(12, 5, 16, \[12, 6, 3, 10, 5, 16\])

Clause 17, line 55:

?n = 12, ?step = 4, ?value = 5, ?seen = \[12, 6, 3, 10, 5\], ?most = 25, ?next = 5, ?more = 16, `Joined0` = \[12, 6, 3, 10, 5, 16\]

- path(12, 4, 5, \[12, 6, 3, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 16 = 3 \* 5 + 1
- \[12, 6, 3, 10, 5, 16\] = (...\[12, 6, 3, 10, 5\], 16)

### path(12, 4, 5, \[12, 6, 3, 10, 5\])

Clause 16, line 43:

?n = 12, ?step = 3, ?value = 10, ?seen = \[12, 6, 3, 10\], ?most = 25, ?next = 4, ?half = 5, `Joined0` = \[12, 6, 3, 10, 5\]

- path(12, 3, 10, \[12, 6, 3, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 5 = 10 / 2
- \[12, 6, 3, 10, 5\] = (...\[12, 6, 3, 10\], 5)

### path(12, 3, 10, \[12, 6, 3, 10\])

Clause 17, line 55:

?n = 12, ?step = 2, ?value = 3, ?seen = \[12, 6, 3\], ?most = 25, ?next = 3, ?more = 10, `Joined0` = \[12, 6, 3, 10\]

- path(12, 2, 3, \[12, 6, 3\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 3 \> 1
- ?value must be a number
- mod(3, 2) = 1
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 10 = 3 \* 3 + 1
- \[12, 6, 3, 10\] = (...\[12, 6, 3\], 10)

### path(12, 2, 3, \[12, 6, 3\])

Clause 16, line 43:

?n = 12, ?step = 1, ?value = 6, ?seen = \[12, 6\], ?most = 25, ?next = 2, ?half = 3, `Joined0` = \[12, 6, 3\]

- path(12, 1, 6, \[12, 6\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 6 \> 1
- ?value must be a number
- mod(6, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 3 = 6 / 2
- \[12, 6, 3\] = (...\[12, 6\], 3)

### path(12, 1, 6, \[12, 6\])

Clause 16, line 43:

?n = 12, ?step = 0, ?value = 12, ?seen = \[12\], ?most = 25, ?next = 1, ?half = 6, `Joined0` = \[12, 6\]

- path(12, 0, 12, \[12\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 12 \> 1
- ?value must be a number
- mod(12, 2) = 0
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 6 = 12 / 2
- \[12, 6\] = (...\[12\], 6)

### path(12, 0, 12, \[12\])

Clause 15, line 37:

?n = 12

- start(12)

### start(12)

Clause 14, line 31:

?a = 1, ?b = 2, ?n = 12

- tens(1)
- ones(2)
- ?a must be a number
- ?b must be a number
- 12 = 10 \* 1 + 2

### question 1(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 13, ?numbers = \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 13, ?step = 9, ?numbers = \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(13, 9, 1, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### path(13, 9, 1, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 13, ?step = 8, ?value = 2, ?seen = \[13, 40, 20, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 9, ?half = 1, `Joined0` = \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(13, 8, 2, \[13, 40, 20, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 25
- 1 = 2 / 2
- \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\] = (...\[13, 40, 20, 10, 5, 16, 8, 4, 2\], 1)

### path(13, 8, 2, \[13, 40, 20, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 13, ?step = 7, ?value = 4, ?seen = \[13, 40, 20, 10, 5, 16, 8, 4\], ?most = 25, ?next = 8, ?half = 2, `Joined0` = \[13, 40, 20, 10, 5, 16, 8, 4, 2\]

- path(13, 7, 4, \[13, 40, 20, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 25
- 2 = 4 / 2
- \[13, 40, 20, 10, 5, 16, 8, 4, 2\] = (...\[13, 40, 20, 10, 5, 16, 8, 4\], 2)

### path(13, 7, 4, \[13, 40, 20, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 13, ?step = 6, ?value = 8, ?seen = \[13, 40, 20, 10, 5, 16, 8\], ?most = 25, ?next = 7, ?half = 4, `Joined0` = \[13, 40, 20, 10, 5, 16, 8, 4\]

- path(13, 6, 8, \[13, 40, 20, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 4 = 8 / 2
- \[13, 40, 20, 10, 5, 16, 8, 4\] = (...\[13, 40, 20, 10, 5, 16, 8\], 4)

### path(13, 6, 8, \[13, 40, 20, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 13, ?step = 5, ?value = 16, ?seen = \[13, 40, 20, 10, 5, 16\], ?most = 25, ?next = 6, ?half = 8, `Joined0` = \[13, 40, 20, 10, 5, 16, 8\]

- path(13, 5, 16, \[13, 40, 20, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 8 = 16 / 2
- \[13, 40, 20, 10, 5, 16, 8\] = (...\[13, 40, 20, 10, 5, 16\], 8)

### path(13, 5, 16, \[13, 40, 20, 10, 5, 16\])

Clause 17, line 55:

?n = 13, ?step = 4, ?value = 5, ?seen = \[13, 40, 20, 10, 5\], ?most = 25, ?next = 5, ?more = 16, `Joined0` = \[13, 40, 20, 10, 5, 16\]

- path(13, 4, 5, \[13, 40, 20, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 16 = 3 \* 5 + 1
- \[13, 40, 20, 10, 5, 16\] = (...\[13, 40, 20, 10, 5\], 16)

### path(13, 4, 5, \[13, 40, 20, 10, 5\])

Clause 16, line 43:

?n = 13, ?step = 3, ?value = 10, ?seen = \[13, 40, 20, 10\], ?most = 25, ?next = 4, ?half = 5, `Joined0` = \[13, 40, 20, 10, 5\]

- path(13, 3, 10, \[13, 40, 20, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 5 = 10 / 2
- \[13, 40, 20, 10, 5\] = (...\[13, 40, 20, 10\], 5)

### path(13, 3, 10, \[13, 40, 20, 10\])

Clause 16, line 43:

?n = 13, ?step = 2, ?value = 20, ?seen = \[13, 40, 20\], ?most = 25, ?next = 3, ?half = 10, `Joined0` = \[13, 40, 20, 10\]

- path(13, 2, 20, \[13, 40, 20\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 20 \> 1
- ?value must be a number
- mod(20, 2) = 0
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 10 = 20 / 2
- \[13, 40, 20, 10\] = (...\[13, 40, 20\], 10)

### path(13, 2, 20, \[13, 40, 20\])

Clause 16, line 43:

?n = 13, ?step = 1, ?value = 40, ?seen = \[13, 40\], ?most = 25, ?next = 2, ?half = 20, `Joined0` = \[13, 40, 20\]

- path(13, 1, 40, \[13, 40\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 40 \> 1
- ?value must be a number
- mod(40, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 20 = 40 / 2
- \[13, 40, 20\] = (...\[13, 40\], 20)

### path(13, 1, 40, \[13, 40\])

Clause 17, line 55:

?n = 13, ?step = 0, ?value = 13, ?seen = \[13\], ?most = 25, ?next = 1, ?more = 40, `Joined0` = \[13, 40\]

- path(13, 0, 13, \[13\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 13 \> 1
- ?value must be a number
- mod(13, 2) = 1
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 40 = 3 \* 13 + 1
- \[13, 40\] = (...\[13\], 40)

### path(13, 0, 13, \[13\])

Clause 15, line 37:

?n = 13

- start(13)

### start(13)

Clause 14, line 31:

?a = 1, ?b = 3, ?n = 13

- tens(1)
- ones(3)
- ?a must be a number
- ?b must be a number
- 13 = 10 \* 1 + 3

### question 1(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 17, ?numbers = \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 17, ?step = 12, ?numbers = \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(17, 12, 1, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### path(17, 12, 1, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 17, ?step = 11, ?value = 2, ?seen = \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 12, ?half = 1, `Joined0` = \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(17, 11, 2, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 25
- 1 = 2 / 2
- \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\] = (...\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], 1)

### path(17, 11, 2, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 17, ?step = 10, ?value = 4, ?seen = \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], ?most = 25, ?next = 11, ?half = 2, `Joined0` = \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\]

- path(17, 10, 4, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 25
- 2 = 4 / 2
- \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\] = (...\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], 2)

### path(17, 10, 4, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 17, ?step = 9, ?value = 8, ?seen = \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], ?most = 25, ?next = 10, ?half = 4, `Joined0` = \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\]

- path(17, 9, 8, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 25
- 4 = 8 / 2
- \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\] = (...\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], 4)

### path(17, 9, 8, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 17, ?step = 8, ?value = 16, ?seen = \[17, 52, 26, 13, 40, 20, 10, 5, 16\], ?most = 25, ?next = 9, ?half = 8, `Joined0` = \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\]

- path(17, 8, 16, \[17, 52, 26, 13, 40, 20, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 25
- 8 = 16 / 2
- \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\] = (...\[17, 52, 26, 13, 40, 20, 10, 5, 16\], 8)

### path(17, 8, 16, \[17, 52, 26, 13, 40, 20, 10, 5, 16\])

Clause 17, line 55:

?n = 17, ?step = 7, ?value = 5, ?seen = \[17, 52, 26, 13, 40, 20, 10, 5\], ?most = 25, ?next = 8, ?more = 16, `Joined0` = \[17, 52, 26, 13, 40, 20, 10, 5, 16\]

- path(17, 7, 5, \[17, 52, 26, 13, 40, 20, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 25
- 16 = 3 \* 5 + 1
- \[17, 52, 26, 13, 40, 20, 10, 5, 16\] = (...\[17, 52, 26, 13, 40, 20, 10, 5\], 16)

### path(17, 7, 5, \[17, 52, 26, 13, 40, 20, 10, 5\])

Clause 16, line 43:

?n = 17, ?step = 6, ?value = 10, ?seen = \[17, 52, 26, 13, 40, 20, 10\], ?most = 25, ?next = 7, ?half = 5, `Joined0` = \[17, 52, 26, 13, 40, 20, 10, 5\]

- path(17, 6, 10, \[17, 52, 26, 13, 40, 20, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 5 = 10 / 2
- \[17, 52, 26, 13, 40, 20, 10, 5\] = (...\[17, 52, 26, 13, 40, 20, 10\], 5)

### path(17, 6, 10, \[17, 52, 26, 13, 40, 20, 10\])

Clause 16, line 43:

?n = 17, ?step = 5, ?value = 20, ?seen = \[17, 52, 26, 13, 40, 20\], ?most = 25, ?next = 6, ?half = 10, `Joined0` = \[17, 52, 26, 13, 40, 20, 10\]

- path(17, 5, 20, \[17, 52, 26, 13, 40, 20\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 20 \> 1
- ?value must be a number
- mod(20, 2) = 0
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 10 = 20 / 2
- \[17, 52, 26, 13, 40, 20, 10\] = (...\[17, 52, 26, 13, 40, 20\], 10)

### path(17, 5, 20, \[17, 52, 26, 13, 40, 20\])

Clause 16, line 43:

?n = 17, ?step = 4, ?value = 40, ?seen = \[17, 52, 26, 13, 40\], ?most = 25, ?next = 5, ?half = 20, `Joined0` = \[17, 52, 26, 13, 40, 20\]

- path(17, 4, 40, \[17, 52, 26, 13, 40\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 40 \> 1
- ?value must be a number
- mod(40, 2) = 0
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 20 = 40 / 2
- \[17, 52, 26, 13, 40, 20\] = (...\[17, 52, 26, 13, 40\], 20)

### path(17, 4, 40, \[17, 52, 26, 13, 40\])

Clause 17, line 55:

?n = 17, ?step = 3, ?value = 13, ?seen = \[17, 52, 26, 13\], ?most = 25, ?next = 4, ?more = 40, `Joined0` = \[17, 52, 26, 13, 40\]

- path(17, 3, 13, \[17, 52, 26, 13\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 13 \> 1
- ?value must be a number
- mod(13, 2) = 1
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 40 = 3 \* 13 + 1
- \[17, 52, 26, 13, 40\] = (...\[17, 52, 26, 13\], 40)

### path(17, 3, 13, \[17, 52, 26, 13\])

Clause 16, line 43:

?n = 17, ?step = 2, ?value = 26, ?seen = \[17, 52, 26\], ?most = 25, ?next = 3, ?half = 13, `Joined0` = \[17, 52, 26, 13\]

- path(17, 2, 26, \[17, 52, 26\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 26 \> 1
- ?value must be a number
- mod(26, 2) = 0
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 13 = 26 / 2
- \[17, 52, 26, 13\] = (...\[17, 52, 26\], 13)

### path(17, 2, 26, \[17, 52, 26\])

Clause 16, line 43:

?n = 17, ?step = 1, ?value = 52, ?seen = \[17, 52\], ?most = 25, ?next = 2, ?half = 26, `Joined0` = \[17, 52, 26\]

- path(17, 1, 52, \[17, 52\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 52 \> 1
- ?value must be a number
- mod(52, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 26 = 52 / 2
- \[17, 52, 26\] = (...\[17, 52\], 26)

### path(17, 1, 52, \[17, 52\])

Clause 17, line 55:

?n = 17, ?step = 0, ?value = 17, ?seen = \[17\], ?most = 25, ?next = 1, ?more = 52, `Joined0` = \[17, 52\]

- path(17, 0, 17, \[17\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 17 \> 1
- ?value must be a number
- mod(17, 2) = 1
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 52 = 3 \* 17 + 1
- \[17, 52\] = (...\[17\], 52)

### path(17, 0, 17, \[17\])

Clause 15, line 37:

?n = 17

- start(17)

### start(17)

Clause 14, line 31:

?a = 1, ?b = 7, ?n = 17

- tens(1)
- ones(7)
- ?a must be a number
- ?b must be a number
- 17 = 10 \* 1 + 7

### question 1(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 11, ?numbers = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 11, ?step = 14, ?numbers = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(11, 14, 1, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### path(11, 14, 1, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 11, ?step = 13, ?value = 2, ?seen = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 14, ?half = 1, `Joined0` = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(11, 13, 2, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 14 = 13 + 1
- ?most must be a number or a date
- 14 \<= 25
- 1 = 2 / 2
- \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\] = (...\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], 1)

### path(11, 13, 2, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 11, ?step = 12, ?value = 4, ?seen = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], ?most = 25, ?next = 13, ?half = 2, `Joined0` = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\]

- path(11, 12, 4, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 25
- 2 = 4 / 2
- \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\] = (...\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], 2)

### path(11, 12, 4, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 11, ?step = 11, ?value = 8, ?seen = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], ?most = 25, ?next = 12, ?half = 4, `Joined0` = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\]

- path(11, 11, 8, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 25
- 4 = 8 / 2
- \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\] = (...\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], 4)

### path(11, 11, 8, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 11, ?step = 10, ?value = 16, ?seen = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], ?most = 25, ?next = 11, ?half = 8, `Joined0` = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\]

- path(11, 10, 16, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 25
- 8 = 16 / 2
- \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\] = (...\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], 8)

### path(11, 10, 16, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Clause 17, line 55:

?n = 11, ?step = 9, ?value = 5, ?seen = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], ?most = 25, ?next = 10, ?more = 16, `Joined0` = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\]

- path(11, 9, 5, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 25
- 16 = 3 \* 5 + 1
- \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\] = (...\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], 16)

### path(11, 9, 5, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Clause 16, line 43:

?n = 11, ?step = 8, ?value = 10, ?seen = \[11, 34, 17, 52, 26, 13, 40, 20, 10\], ?most = 25, ?next = 9, ?half = 5, `Joined0` = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\]

- path(11, 8, 10, \[11, 34, 17, 52, 26, 13, 40, 20, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 25
- 5 = 10 / 2
- \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\] = (...\[11, 34, 17, 52, 26, 13, 40, 20, 10\], 5)

### path(11, 8, 10, \[11, 34, 17, 52, 26, 13, 40, 20, 10\])

Clause 16, line 43:

?n = 11, ?step = 7, ?value = 20, ?seen = \[11, 34, 17, 52, 26, 13, 40, 20\], ?most = 25, ?next = 8, ?half = 10, `Joined0` = \[11, 34, 17, 52, 26, 13, 40, 20, 10\]

- path(11, 7, 20, \[11, 34, 17, 52, 26, 13, 40, 20\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 20 \> 1
- ?value must be a number
- mod(20, 2) = 0
- ?step must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 25
- 10 = 20 / 2
- \[11, 34, 17, 52, 26, 13, 40, 20, 10\] = (...\[11, 34, 17, 52, 26, 13, 40, 20\], 10)

### path(11, 7, 20, \[11, 34, 17, 52, 26, 13, 40, 20\])

Clause 16, line 43:

?n = 11, ?step = 6, ?value = 40, ?seen = \[11, 34, 17, 52, 26, 13, 40\], ?most = 25, ?next = 7, ?half = 20, `Joined0` = \[11, 34, 17, 52, 26, 13, 40, 20\]

- path(11, 6, 40, \[11, 34, 17, 52, 26, 13, 40\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 40 \> 1
- ?value must be a number
- mod(40, 2) = 0
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 20 = 40 / 2
- \[11, 34, 17, 52, 26, 13, 40, 20\] = (...\[11, 34, 17, 52, 26, 13, 40\], 20)

### path(11, 6, 40, \[11, 34, 17, 52, 26, 13, 40\])

Clause 17, line 55:

?n = 11, ?step = 5, ?value = 13, ?seen = \[11, 34, 17, 52, 26, 13\], ?most = 25, ?next = 6, ?more = 40, `Joined0` = \[11, 34, 17, 52, 26, 13, 40\]

- path(11, 5, 13, \[11, 34, 17, 52, 26, 13\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 13 \> 1
- ?value must be a number
- mod(13, 2) = 1
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 40 = 3 \* 13 + 1
- \[11, 34, 17, 52, 26, 13, 40\] = (...\[11, 34, 17, 52, 26, 13\], 40)

### path(11, 5, 13, \[11, 34, 17, 52, 26, 13\])

Clause 16, line 43:

?n = 11, ?step = 4, ?value = 26, ?seen = \[11, 34, 17, 52, 26\], ?most = 25, ?next = 5, ?half = 13, `Joined0` = \[11, 34, 17, 52, 26, 13\]

- path(11, 4, 26, \[11, 34, 17, 52, 26\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 26 \> 1
- ?value must be a number
- mod(26, 2) = 0
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 13 = 26 / 2
- \[11, 34, 17, 52, 26, 13\] = (...\[11, 34, 17, 52, 26\], 13)

### path(11, 4, 26, \[11, 34, 17, 52, 26\])

Clause 16, line 43:

?n = 11, ?step = 3, ?value = 52, ?seen = \[11, 34, 17, 52\], ?most = 25, ?next = 4, ?half = 26, `Joined0` = \[11, 34, 17, 52, 26\]

- path(11, 3, 52, \[11, 34, 17, 52\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 52 \> 1
- ?value must be a number
- mod(52, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 26 = 52 / 2
- \[11, 34, 17, 52, 26\] = (...\[11, 34, 17, 52\], 26)

### path(11, 3, 52, \[11, 34, 17, 52\])

Clause 17, line 55:

?n = 11, ?step = 2, ?value = 17, ?seen = \[11, 34, 17\], ?most = 25, ?next = 3, ?more = 52, `Joined0` = \[11, 34, 17, 52\]

- path(11, 2, 17, \[11, 34, 17\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 17 \> 1
- ?value must be a number
- mod(17, 2) = 1
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 52 = 3 \* 17 + 1
- \[11, 34, 17, 52\] = (...\[11, 34, 17\], 52)

### path(11, 2, 17, \[11, 34, 17\])

Clause 16, line 43:

?n = 11, ?step = 1, ?value = 34, ?seen = \[11, 34\], ?most = 25, ?next = 2, ?half = 17, `Joined0` = \[11, 34, 17\]

- path(11, 1, 34, \[11, 34\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 34 \> 1
- ?value must be a number
- mod(34, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 17 = 34 / 2
- \[11, 34, 17\] = (...\[11, 34\], 17)

### path(11, 1, 34, \[11, 34\])

Clause 17, line 55:

?n = 11, ?step = 0, ?value = 11, ?seen = \[11\], ?most = 25, ?next = 1, ?more = 34, `Joined0` = \[11, 34\]

- path(11, 0, 11, \[11\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 11 \> 1
- ?value must be a number
- mod(11, 2) = 1
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 34 = 3 \* 11 + 1
- \[11, 34\] = (...\[11\], 34)

### path(11, 0, 11, \[11\])

Clause 15, line 37:

?n = 11

- start(11)

### start(11)

Clause 14, line 31:

?a = 1, ?b = 1, ?n = 11

- tens(1)
- ones(1)
- ?a must be a number
- ?b must be a number
- 11 = 10 \* 1 + 1

### question 1(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 7, ?numbers = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 7, ?step = 16, ?numbers = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(7, 16, 1, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### path(7, 16, 1, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 7, ?step = 15, ?value = 2, ?seen = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 16, ?half = 1, `Joined0` = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(7, 15, 2, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 16 = 15 + 1
- ?most must be a number or a date
- 16 \<= 25
- 1 = 2 / 2
- \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\] = (...\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], 1)

### path(7, 15, 2, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 7, ?step = 14, ?value = 4, ?seen = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], ?most = 25, ?next = 15, ?half = 2, `Joined0` = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\]

- path(7, 14, 4, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 15 = 14 + 1
- ?most must be a number or a date
- 15 \<= 25
- 2 = 4 / 2
- \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\] = (...\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], 2)

### path(7, 14, 4, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 7, ?step = 13, ?value = 8, ?seen = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], ?most = 25, ?next = 14, ?half = 4, `Joined0` = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\]

- path(7, 13, 8, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 14 = 13 + 1
- ?most must be a number or a date
- 14 \<= 25
- 4 = 8 / 2
- \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\] = (...\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], 4)

### path(7, 13, 8, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 7, ?step = 12, ?value = 16, ?seen = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], ?most = 25, ?next = 13, ?half = 8, `Joined0` = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\]

- path(7, 12, 16, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 25
- 8 = 16 / 2
- \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\] = (...\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], 8)

### path(7, 12, 16, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Clause 17, line 55:

?n = 7, ?step = 11, ?value = 5, ?seen = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], ?most = 25, ?next = 12, ?more = 16, `Joined0` = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\]

- path(7, 11, 5, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 25
- 16 = 3 \* 5 + 1
- \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\] = (...\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], 16)

### path(7, 11, 5, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Clause 16, line 43:

?n = 7, ?step = 10, ?value = 10, ?seen = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], ?most = 25, ?next = 11, ?half = 5, `Joined0` = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\]

- path(7, 10, 10, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 25
- 5 = 10 / 2
- \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\] = (...\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], 5)

### path(7, 10, 10, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

Clause 16, line 43:

?n = 7, ?step = 9, ?value = 20, ?seen = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], ?most = 25, ?next = 10, ?half = 10, `Joined0` = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\]

- path(7, 9, 20, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 20 \> 1
- ?value must be a number
- mod(20, 2) = 0
- ?step must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 25
- 10 = 20 / 2
- \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\] = (...\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], 10)

### path(7, 9, 20, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

Clause 16, line 43:

?n = 7, ?step = 8, ?value = 40, ?seen = \[7, 22, 11, 34, 17, 52, 26, 13, 40\], ?most = 25, ?next = 9, ?half = 20, `Joined0` = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\]

- path(7, 8, 40, \[7, 22, 11, 34, 17, 52, 26, 13, 40\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 40 \> 1
- ?value must be a number
- mod(40, 2) = 0
- ?step must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 25
- 20 = 40 / 2
- \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\] = (...\[7, 22, 11, 34, 17, 52, 26, 13, 40\], 20)

### path(7, 8, 40, \[7, 22, 11, 34, 17, 52, 26, 13, 40\])

Clause 17, line 55:

?n = 7, ?step = 7, ?value = 13, ?seen = \[7, 22, 11, 34, 17, 52, 26, 13\], ?most = 25, ?next = 8, ?more = 40, `Joined0` = \[7, 22, 11, 34, 17, 52, 26, 13, 40\]

- path(7, 7, 13, \[7, 22, 11, 34, 17, 52, 26, 13\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 13 \> 1
- ?value must be a number
- mod(13, 2) = 1
- ?step must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 25
- 40 = 3 \* 13 + 1
- \[7, 22, 11, 34, 17, 52, 26, 13, 40\] = (...\[7, 22, 11, 34, 17, 52, 26, 13\], 40)

### path(7, 7, 13, \[7, 22, 11, 34, 17, 52, 26, 13\])

Clause 16, line 43:

?n = 7, ?step = 6, ?value = 26, ?seen = \[7, 22, 11, 34, 17, 52, 26\], ?most = 25, ?next = 7, ?half = 13, `Joined0` = \[7, 22, 11, 34, 17, 52, 26, 13\]

- path(7, 6, 26, \[7, 22, 11, 34, 17, 52, 26\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 26 \> 1
- ?value must be a number
- mod(26, 2) = 0
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 13 = 26 / 2
- \[7, 22, 11, 34, 17, 52, 26, 13\] = (...\[7, 22, 11, 34, 17, 52, 26\], 13)

### path(7, 6, 26, \[7, 22, 11, 34, 17, 52, 26\])

Clause 16, line 43:

?n = 7, ?step = 5, ?value = 52, ?seen = \[7, 22, 11, 34, 17, 52\], ?most = 25, ?next = 6, ?half = 26, `Joined0` = \[7, 22, 11, 34, 17, 52, 26\]

- path(7, 5, 52, \[7, 22, 11, 34, 17, 52\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 52 \> 1
- ?value must be a number
- mod(52, 2) = 0
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 26 = 52 / 2
- \[7, 22, 11, 34, 17, 52, 26\] = (...\[7, 22, 11, 34, 17, 52\], 26)

### path(7, 5, 52, \[7, 22, 11, 34, 17, 52\])

Clause 17, line 55:

?n = 7, ?step = 4, ?value = 17, ?seen = \[7, 22, 11, 34, 17\], ?most = 25, ?next = 5, ?more = 52, `Joined0` = \[7, 22, 11, 34, 17, 52\]

- path(7, 4, 17, \[7, 22, 11, 34, 17\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 17 \> 1
- ?value must be a number
- mod(17, 2) = 1
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 52 = 3 \* 17 + 1
- \[7, 22, 11, 34, 17, 52\] = (...\[7, 22, 11, 34, 17\], 52)

### path(7, 4, 17, \[7, 22, 11, 34, 17\])

Clause 16, line 43:

?n = 7, ?step = 3, ?value = 34, ?seen = \[7, 22, 11, 34\], ?most = 25, ?next = 4, ?half = 17, `Joined0` = \[7, 22, 11, 34, 17\]

- path(7, 3, 34, \[7, 22, 11, 34\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 34 \> 1
- ?value must be a number
- mod(34, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 17 = 34 / 2
- \[7, 22, 11, 34, 17\] = (...\[7, 22, 11, 34\], 17)

### path(7, 3, 34, \[7, 22, 11, 34\])

Clause 17, line 55:

?n = 7, ?step = 2, ?value = 11, ?seen = \[7, 22, 11\], ?most = 25, ?next = 3, ?more = 34, `Joined0` = \[7, 22, 11, 34\]

- path(7, 2, 11, \[7, 22, 11\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 11 \> 1
- ?value must be a number
- mod(11, 2) = 1
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 34 = 3 \* 11 + 1
- \[7, 22, 11, 34\] = (...\[7, 22, 11\], 34)

### path(7, 2, 11, \[7, 22, 11\])

Clause 16, line 43:

?n = 7, ?step = 1, ?value = 22, ?seen = \[7, 22\], ?most = 25, ?next = 2, ?half = 11, `Joined0` = \[7, 22, 11\]

- path(7, 1, 22, \[7, 22\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 22 \> 1
- ?value must be a number
- mod(22, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 11 = 22 / 2
- \[7, 22, 11\] = (...\[7, 22\], 11)

### path(7, 1, 22, \[7, 22\])

Clause 17, line 55:

?n = 7, ?step = 0, ?value = 7, ?seen = \[7\], ?most = 25, ?next = 1, ?more = 22, `Joined0` = \[7, 22\]

- path(7, 0, 7, \[7\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 7 \> 1
- ?value must be a number
- mod(7, 2) = 1
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 22 = 3 \* 7 + 1
- \[7, 22\] = (...\[7\], 22)

### path(7, 0, 7, \[7\])

Clause 15, line 37:

?n = 7

- start(7)

### start(7)

Clause 14, line 31:

?a = 0, ?b = 7, ?n = 7

- tens(0)
- ones(7)
- ?a must be a number
- ?b must be a number
- 7 = 10 \* 0 + 7

### question 1(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 14, ?numbers = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 14, ?step = 17, ?numbers = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(14, 17, 1, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### path(14, 17, 1, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 14, ?step = 16, ?value = 2, ?seen = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 17, ?half = 1, `Joined0` = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(14, 16, 2, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 17 = 16 + 1
- ?most must be a number or a date
- 17 \<= 25
- 1 = 2 / 2
- \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\] = (...\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], 1)

### path(14, 16, 2, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 14, ?step = 15, ?value = 4, ?seen = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], ?most = 25, ?next = 16, ?half = 2, `Joined0` = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\]

- path(14, 15, 4, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 16 = 15 + 1
- ?most must be a number or a date
- 16 \<= 25
- 2 = 4 / 2
- \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\] = (...\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], 2)

### path(14, 15, 4, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 14, ?step = 14, ?value = 8, ?seen = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], ?most = 25, ?next = 15, ?half = 4, `Joined0` = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\]

- path(14, 14, 8, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 15 = 14 + 1
- ?most must be a number or a date
- 15 \<= 25
- 4 = 8 / 2
- \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\] = (...\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], 4)

### path(14, 14, 8, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 14, ?step = 13, ?value = 16, ?seen = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], ?most = 25, ?next = 14, ?half = 8, `Joined0` = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\]

- path(14, 13, 16, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 14 = 13 + 1
- ?most must be a number or a date
- 14 \<= 25
- 8 = 16 / 2
- \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\] = (...\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], 8)

### path(14, 13, 16, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Clause 17, line 55:

?n = 14, ?step = 12, ?value = 5, ?seen = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], ?most = 25, ?next = 13, ?more = 16, `Joined0` = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\]

- path(14, 12, 5, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 25
- 16 = 3 \* 5 + 1
- \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\] = (...\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], 16)

### path(14, 12, 5, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Clause 16, line 43:

?n = 14, ?step = 11, ?value = 10, ?seen = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], ?most = 25, ?next = 12, ?half = 5, `Joined0` = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\]

- path(14, 11, 10, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 25
- 5 = 10 / 2
- \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\] = (...\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], 5)

### path(14, 11, 10, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

Clause 16, line 43:

?n = 14, ?step = 10, ?value = 20, ?seen = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], ?most = 25, ?next = 11, ?half = 10, `Joined0` = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\]

- path(14, 10, 20, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 20 \> 1
- ?value must be a number
- mod(20, 2) = 0
- ?step must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 25
- 10 = 20 / 2
- \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\] = (...\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], 10)

### path(14, 10, 20, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

Clause 16, line 43:

?n = 14, ?step = 9, ?value = 40, ?seen = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], ?most = 25, ?next = 10, ?half = 20, `Joined0` = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\]

- path(14, 9, 40, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 40 \> 1
- ?value must be a number
- mod(40, 2) = 0
- ?step must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 25
- 20 = 40 / 2
- \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\] = (...\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], 20)

### path(14, 9, 40, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

Clause 17, line 55:

?n = 14, ?step = 8, ?value = 13, ?seen = \[14, 7, 22, 11, 34, 17, 52, 26, 13\], ?most = 25, ?next = 9, ?more = 40, `Joined0` = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\]

- path(14, 8, 13, \[14, 7, 22, 11, 34, 17, 52, 26, 13\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 13 \> 1
- ?value must be a number
- mod(13, 2) = 1
- ?step must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 25
- 40 = 3 \* 13 + 1
- \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\] = (...\[14, 7, 22, 11, 34, 17, 52, 26, 13\], 40)

### path(14, 8, 13, \[14, 7, 22, 11, 34, 17, 52, 26, 13\])

Clause 16, line 43:

?n = 14, ?step = 7, ?value = 26, ?seen = \[14, 7, 22, 11, 34, 17, 52, 26\], ?most = 25, ?next = 8, ?half = 13, `Joined0` = \[14, 7, 22, 11, 34, 17, 52, 26, 13\]

- path(14, 7, 26, \[14, 7, 22, 11, 34, 17, 52, 26\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 26 \> 1
- ?value must be a number
- mod(26, 2) = 0
- ?step must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 25
- 13 = 26 / 2
- \[14, 7, 22, 11, 34, 17, 52, 26, 13\] = (...\[14, 7, 22, 11, 34, 17, 52, 26\], 13)

### path(14, 7, 26, \[14, 7, 22, 11, 34, 17, 52, 26\])

Clause 16, line 43:

?n = 14, ?step = 6, ?value = 52, ?seen = \[14, 7, 22, 11, 34, 17, 52\], ?most = 25, ?next = 7, ?half = 26, `Joined0` = \[14, 7, 22, 11, 34, 17, 52, 26\]

- path(14, 6, 52, \[14, 7, 22, 11, 34, 17, 52\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 52 \> 1
- ?value must be a number
- mod(52, 2) = 0
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 26 = 52 / 2
- \[14, 7, 22, 11, 34, 17, 52, 26\] = (...\[14, 7, 22, 11, 34, 17, 52\], 26)

### path(14, 6, 52, \[14, 7, 22, 11, 34, 17, 52\])

Clause 17, line 55:

?n = 14, ?step = 5, ?value = 17, ?seen = \[14, 7, 22, 11, 34, 17\], ?most = 25, ?next = 6, ?more = 52, `Joined0` = \[14, 7, 22, 11, 34, 17, 52\]

- path(14, 5, 17, \[14, 7, 22, 11, 34, 17\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 17 \> 1
- ?value must be a number
- mod(17, 2) = 1
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 52 = 3 \* 17 + 1
- \[14, 7, 22, 11, 34, 17, 52\] = (...\[14, 7, 22, 11, 34, 17\], 52)

### path(14, 5, 17, \[14, 7, 22, 11, 34, 17\])

Clause 16, line 43:

?n = 14, ?step = 4, ?value = 34, ?seen = \[14, 7, 22, 11, 34\], ?most = 25, ?next = 5, ?half = 17, `Joined0` = \[14, 7, 22, 11, 34, 17\]

- path(14, 4, 34, \[14, 7, 22, 11, 34\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 34 \> 1
- ?value must be a number
- mod(34, 2) = 0
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 17 = 34 / 2
- \[14, 7, 22, 11, 34, 17\] = (...\[14, 7, 22, 11, 34\], 17)

### path(14, 4, 34, \[14, 7, 22, 11, 34\])

Clause 17, line 55:

?n = 14, ?step = 3, ?value = 11, ?seen = \[14, 7, 22, 11\], ?most = 25, ?next = 4, ?more = 34, `Joined0` = \[14, 7, 22, 11, 34\]

- path(14, 3, 11, \[14, 7, 22, 11\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 11 \> 1
- ?value must be a number
- mod(11, 2) = 1
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 34 = 3 \* 11 + 1
- \[14, 7, 22, 11, 34\] = (...\[14, 7, 22, 11\], 34)

### path(14, 3, 11, \[14, 7, 22, 11\])

Clause 16, line 43:

?n = 14, ?step = 2, ?value = 22, ?seen = \[14, 7, 22\], ?most = 25, ?next = 3, ?half = 11, `Joined0` = \[14, 7, 22, 11\]

- path(14, 2, 22, \[14, 7, 22\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 22 \> 1
- ?value must be a number
- mod(22, 2) = 0
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 11 = 22 / 2
- \[14, 7, 22, 11\] = (...\[14, 7, 22\], 11)

### path(14, 2, 22, \[14, 7, 22\])

Clause 17, line 55:

?n = 14, ?step = 1, ?value = 7, ?seen = \[14, 7\], ?most = 25, ?next = 2, ?more = 22, `Joined0` = \[14, 7, 22\]

- path(14, 1, 7, \[14, 7\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 7 \> 1
- ?value must be a number
- mod(7, 2) = 1
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 22 = 3 \* 7 + 1
- \[14, 7, 22\] = (...\[14, 7\], 22)

### path(14, 1, 7, \[14, 7\])

Clause 16, line 43:

?n = 14, ?step = 0, ?value = 14, ?seen = \[14\], ?most = 25, ?next = 1, ?half = 7, `Joined0` = \[14, 7\]

- path(14, 0, 14, \[14\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 14 \> 1
- ?value must be a number
- mod(14, 2) = 0
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 7 = 14 / 2
- \[14, 7\] = (...\[14\], 7)

### path(14, 0, 14, \[14\])

Clause 15, line 37:

?n = 14

- start(14)

### start(14)

Clause 14, line 31:

?a = 1, ?b = 4, ?n = 14

- tens(1)
- ones(4)
- ?a must be a number
- ?b must be a number
- 14 = 10 \* 1 + 4

### question 1(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 15, ?numbers = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 15, ?step = 17, ?numbers = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(15, 17, 1, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### path(15, 17, 1, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 15, ?step = 16, ?value = 2, ?seen = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 17, ?half = 1, `Joined0` = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(15, 16, 2, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 17 = 16 + 1
- ?most must be a number or a date
- 17 \<= 25
- 1 = 2 / 2
- \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\] = (...\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], 1)

### path(15, 16, 2, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 15, ?step = 15, ?value = 4, ?seen = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], ?most = 25, ?next = 16, ?half = 2, `Joined0` = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\]

- path(15, 15, 4, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 16 = 15 + 1
- ?most must be a number or a date
- 16 \<= 25
- 2 = 4 / 2
- \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\] = (...\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], 2)

### path(15, 15, 4, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 15, ?step = 14, ?value = 8, ?seen = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], ?most = 25, ?next = 15, ?half = 4, `Joined0` = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\]

- path(15, 14, 8, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 15 = 14 + 1
- ?most must be a number or a date
- 15 \<= 25
- 4 = 8 / 2
- \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\] = (...\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], 4)

### path(15, 14, 8, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 15, ?step = 13, ?value = 16, ?seen = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], ?most = 25, ?next = 14, ?half = 8, `Joined0` = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\]

- path(15, 13, 16, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 14 = 13 + 1
- ?most must be a number or a date
- 14 \<= 25
- 8 = 16 / 2
- \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\] = (...\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], 8)

### path(15, 13, 16, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\])

Clause 17, line 55:

?n = 15, ?step = 12, ?value = 5, ?seen = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\], ?most = 25, ?next = 13, ?more = 16, `Joined0` = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\]

- path(15, 12, 5, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 25
- 16 = 3 \* 5 + 1
- \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\] = (...\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\], 16)

### path(15, 12, 5, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\])

Clause 16, line 43:

?n = 15, ?step = 11, ?value = 10, ?seen = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\], ?most = 25, ?next = 12, ?half = 5, `Joined0` = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\]

- path(15, 11, 10, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 25
- 5 = 10 / 2
- \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\] = (...\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\], 5)

### path(15, 11, 10, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\])

Clause 16, line 43:

?n = 15, ?step = 10, ?value = 20, ?seen = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\], ?most = 25, ?next = 11, ?half = 10, `Joined0` = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\]

- path(15, 10, 20, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 20 \> 1
- ?value must be a number
- mod(20, 2) = 0
- ?step must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 25
- 10 = 20 / 2
- \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\] = (...\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\], 10)

### path(15, 10, 20, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\])

Clause 16, line 43:

?n = 15, ?step = 9, ?value = 40, ?seen = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\], ?most = 25, ?next = 10, ?half = 20, `Joined0` = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\]

- path(15, 9, 40, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 40 \> 1
- ?value must be a number
- mod(40, 2) = 0
- ?step must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 25
- 20 = 40 / 2
- \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\] = (...\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\], 20)

### path(15, 9, 40, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\])

Clause 16, line 43:

?n = 15, ?step = 8, ?value = 80, ?seen = \[15, 46, 23, 70, 35, 106, 53, 160, 80\], ?most = 25, ?next = 9, ?half = 40, `Joined0` = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\]

- path(15, 8, 80, \[15, 46, 23, 70, 35, 106, 53, 160, 80\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 80 \> 1
- ?value must be a number
- mod(80, 2) = 0
- ?step must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 25
- 40 = 80 / 2
- \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\] = (...\[15, 46, 23, 70, 35, 106, 53, 160, 80\], 40)

### path(15, 8, 80, \[15, 46, 23, 70, 35, 106, 53, 160, 80\])

Clause 16, line 43:

?n = 15, ?step = 7, ?value = 160, ?seen = \[15, 46, 23, 70, 35, 106, 53, 160\], ?most = 25, ?next = 8, ?half = 80, `Joined0` = \[15, 46, 23, 70, 35, 106, 53, 160, 80\]

- path(15, 7, 160, \[15, 46, 23, 70, 35, 106, 53, 160\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 160 \> 1
- ?value must be a number
- mod(160, 2) = 0
- ?step must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 25
- 80 = 160 / 2
- \[15, 46, 23, 70, 35, 106, 53, 160, 80\] = (...\[15, 46, 23, 70, 35, 106, 53, 160\], 80)

### path(15, 7, 160, \[15, 46, 23, 70, 35, 106, 53, 160\])

Clause 17, line 55:

?n = 15, ?step = 6, ?value = 53, ?seen = \[15, 46, 23, 70, 35, 106, 53\], ?most = 25, ?next = 7, ?more = 160, `Joined0` = \[15, 46, 23, 70, 35, 106, 53, 160\]

- path(15, 6, 53, \[15, 46, 23, 70, 35, 106, 53\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 53 \> 1
- ?value must be a number
- mod(53, 2) = 1
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 160 = 3 \* 53 + 1
- \[15, 46, 23, 70, 35, 106, 53, 160\] = (...\[15, 46, 23, 70, 35, 106, 53\], 160)

### path(15, 6, 53, \[15, 46, 23, 70, 35, 106, 53\])

Clause 16, line 43:

?n = 15, ?step = 5, ?value = 106, ?seen = \[15, 46, 23, 70, 35, 106\], ?most = 25, ?next = 6, ?half = 53, `Joined0` = \[15, 46, 23, 70, 35, 106, 53\]

- path(15, 5, 106, \[15, 46, 23, 70, 35, 106\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 106 \> 1
- ?value must be a number
- mod(106, 2) = 0
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 53 = 106 / 2
- \[15, 46, 23, 70, 35, 106, 53\] = (...\[15, 46, 23, 70, 35, 106\], 53)

### path(15, 5, 106, \[15, 46, 23, 70, 35, 106\])

Clause 17, line 55:

?n = 15, ?step = 4, ?value = 35, ?seen = \[15, 46, 23, 70, 35\], ?most = 25, ?next = 5, ?more = 106, `Joined0` = \[15, 46, 23, 70, 35, 106\]

- path(15, 4, 35, \[15, 46, 23, 70, 35\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 35 \> 1
- ?value must be a number
- mod(35, 2) = 1
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 106 = 3 \* 35 + 1
- \[15, 46, 23, 70, 35, 106\] = (...\[15, 46, 23, 70, 35\], 106)

### path(15, 4, 35, \[15, 46, 23, 70, 35\])

Clause 16, line 43:

?n = 15, ?step = 3, ?value = 70, ?seen = \[15, 46, 23, 70\], ?most = 25, ?next = 4, ?half = 35, `Joined0` = \[15, 46, 23, 70, 35\]

- path(15, 3, 70, \[15, 46, 23, 70\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 70 \> 1
- ?value must be a number
- mod(70, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 35 = 70 / 2
- \[15, 46, 23, 70, 35\] = (...\[15, 46, 23, 70\], 35)

### path(15, 3, 70, \[15, 46, 23, 70\])

Clause 17, line 55:

?n = 15, ?step = 2, ?value = 23, ?seen = \[15, 46, 23\], ?most = 25, ?next = 3, ?more = 70, `Joined0` = \[15, 46, 23, 70\]

- path(15, 2, 23, \[15, 46, 23\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 23 \> 1
- ?value must be a number
- mod(23, 2) = 1
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 70 = 3 \* 23 + 1
- \[15, 46, 23, 70\] = (...\[15, 46, 23\], 70)

### path(15, 2, 23, \[15, 46, 23\])

Clause 16, line 43:

?n = 15, ?step = 1, ?value = 46, ?seen = \[15, 46\], ?most = 25, ?next = 2, ?half = 23, `Joined0` = \[15, 46, 23\]

- path(15, 1, 46, \[15, 46\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 46 \> 1
- ?value must be a number
- mod(46, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 23 = 46 / 2
- \[15, 46, 23\] = (...\[15, 46\], 23)

### path(15, 1, 46, \[15, 46\])

Clause 17, line 55:

?n = 15, ?step = 0, ?value = 15, ?seen = \[15\], ?most = 25, ?next = 1, ?more = 46, `Joined0` = \[15, 46\]

- path(15, 0, 15, \[15\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 15 \> 1
- ?value must be a number
- mod(15, 2) = 1
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 46 = 3 \* 15 + 1
- \[15, 46\] = (...\[15\], 46)

### path(15, 0, 15, \[15\])

Clause 15, line 37:

?n = 15

- start(15)

### start(15)

Clause 14, line 31:

?a = 1, ?b = 5, ?n = 15

- tens(1)
- ones(5)
- ?a must be a number
- ?b must be a number
- 15 = 10 \* 1 + 5

### question 1(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 9, ?numbers = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 9, ?step = 19, ?numbers = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(9, 19, 1, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### path(9, 19, 1, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 9, ?step = 18, ?value = 2, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 19, ?half = 1, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(9, 18, 2, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 19 = 18 + 1
- ?most must be a number or a date
- 19 \<= 25
- 1 = 2 / 2
- \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\] = (...\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], 1)

### path(9, 18, 2, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 9, ?step = 17, ?value = 4, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], ?most = 25, ?next = 18, ?half = 2, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\]

- path(9, 17, 4, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 18 = 17 + 1
- ?most must be a number or a date
- 18 \<= 25
- 2 = 4 / 2
- \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\] = (...\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], 2)

### path(9, 17, 4, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 9, ?step = 16, ?value = 8, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], ?most = 25, ?next = 17, ?half = 4, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\]

- path(9, 16, 8, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 17 = 16 + 1
- ?most must be a number or a date
- 17 \<= 25
- 4 = 8 / 2
- \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\] = (...\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], 4)

### path(9, 16, 8, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 9, ?step = 15, ?value = 16, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], ?most = 25, ?next = 16, ?half = 8, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\]

- path(9, 15, 16, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 16 = 15 + 1
- ?most must be a number or a date
- 16 \<= 25
- 8 = 16 / 2
- \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\] = (...\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], 8)

### path(9, 15, 16, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Clause 17, line 55:

?n = 9, ?step = 14, ?value = 5, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], ?most = 25, ?next = 15, ?more = 16, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\]

- path(9, 14, 5, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 15 = 14 + 1
- ?most must be a number or a date
- 15 \<= 25
- 16 = 3 \* 5 + 1
- \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\] = (...\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], 16)

### path(9, 14, 5, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Clause 16, line 43:

?n = 9, ?step = 13, ?value = 10, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], ?most = 25, ?next = 14, ?half = 5, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\]

- path(9, 13, 10, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 14 = 13 + 1
- ?most must be a number or a date
- 14 \<= 25
- 5 = 10 / 2
- \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\] = (...\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], 5)

### path(9, 13, 10, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

Clause 16, line 43:

?n = 9, ?step = 12, ?value = 20, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], ?most = 25, ?next = 13, ?half = 10, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\]

- path(9, 12, 20, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 20 \> 1
- ?value must be a number
- mod(20, 2) = 0
- ?step must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 25
- 10 = 20 / 2
- \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\] = (...\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], 10)

### path(9, 12, 20, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

Clause 16, line 43:

?n = 9, ?step = 11, ?value = 40, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], ?most = 25, ?next = 12, ?half = 20, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\]

- path(9, 11, 40, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 40 \> 1
- ?value must be a number
- mod(40, 2) = 0
- ?step must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 25
- 20 = 40 / 2
- \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\] = (...\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], 20)

### path(9, 11, 40, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

Clause 17, line 55:

?n = 9, ?step = 10, ?value = 13, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\], ?most = 25, ?next = 11, ?more = 40, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\]

- path(9, 10, 13, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 13 \> 1
- ?value must be a number
- mod(13, 2) = 1
- ?step must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 25
- 40 = 3 \* 13 + 1
- \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\] = (...\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\], 40)

### path(9, 10, 13, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])

Clause 16, line 43:

?n = 9, ?step = 9, ?value = 26, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\], ?most = 25, ?next = 10, ?half = 13, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\]

- path(9, 9, 26, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 26 \> 1
- ?value must be a number
- mod(26, 2) = 0
- ?step must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 25
- 13 = 26 / 2
- \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\] = (...\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\], 13)

### path(9, 9, 26, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])

Clause 16, line 43:

?n = 9, ?step = 8, ?value = 52, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17, 52\], ?most = 25, ?next = 9, ?half = 26, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\]

- path(9, 8, 52, \[9, 28, 14, 7, 22, 11, 34, 17, 52\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 52 \> 1
- ?value must be a number
- mod(52, 2) = 0
- ?step must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 25
- 26 = 52 / 2
- \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\] = (...\[9, 28, 14, 7, 22, 11, 34, 17, 52\], 26)

### path(9, 8, 52, \[9, 28, 14, 7, 22, 11, 34, 17, 52\])

Clause 17, line 55:

?n = 9, ?step = 7, ?value = 17, ?seen = \[9, 28, 14, 7, 22, 11, 34, 17\], ?most = 25, ?next = 8, ?more = 52, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17, 52\]

- path(9, 7, 17, \[9, 28, 14, 7, 22, 11, 34, 17\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 17 \> 1
- ?value must be a number
- mod(17, 2) = 1
- ?step must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 25
- 52 = 3 \* 17 + 1
- \[9, 28, 14, 7, 22, 11, 34, 17, 52\] = (...\[9, 28, 14, 7, 22, 11, 34, 17\], 52)

### path(9, 7, 17, \[9, 28, 14, 7, 22, 11, 34, 17\])

Clause 16, line 43:

?n = 9, ?step = 6, ?value = 34, ?seen = \[9, 28, 14, 7, 22, 11, 34\], ?most = 25, ?next = 7, ?half = 17, `Joined0` = \[9, 28, 14, 7, 22, 11, 34, 17\]

- path(9, 6, 34, \[9, 28, 14, 7, 22, 11, 34\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 34 \> 1
- ?value must be a number
- mod(34, 2) = 0
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 17 = 34 / 2
- \[9, 28, 14, 7, 22, 11, 34, 17\] = (...\[9, 28, 14, 7, 22, 11, 34\], 17)

### path(9, 6, 34, \[9, 28, 14, 7, 22, 11, 34\])

Clause 17, line 55:

?n = 9, ?step = 5, ?value = 11, ?seen = \[9, 28, 14, 7, 22, 11\], ?most = 25, ?next = 6, ?more = 34, `Joined0` = \[9, 28, 14, 7, 22, 11, 34\]

- path(9, 5, 11, \[9, 28, 14, 7, 22, 11\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 11 \> 1
- ?value must be a number
- mod(11, 2) = 1
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 34 = 3 \* 11 + 1
- \[9, 28, 14, 7, 22, 11, 34\] = (...\[9, 28, 14, 7, 22, 11\], 34)

### path(9, 5, 11, \[9, 28, 14, 7, 22, 11\])

Clause 16, line 43:

?n = 9, ?step = 4, ?value = 22, ?seen = \[9, 28, 14, 7, 22\], ?most = 25, ?next = 5, ?half = 11, `Joined0` = \[9, 28, 14, 7, 22, 11\]

- path(9, 4, 22, \[9, 28, 14, 7, 22\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 22 \> 1
- ?value must be a number
- mod(22, 2) = 0
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 11 = 22 / 2
- \[9, 28, 14, 7, 22, 11\] = (...\[9, 28, 14, 7, 22\], 11)

### path(9, 4, 22, \[9, 28, 14, 7, 22\])

Clause 17, line 55:

?n = 9, ?step = 3, ?value = 7, ?seen = \[9, 28, 14, 7\], ?most = 25, ?next = 4, ?more = 22, `Joined0` = \[9, 28, 14, 7, 22\]

- path(9, 3, 7, \[9, 28, 14, 7\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 7 \> 1
- ?value must be a number
- mod(7, 2) = 1
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 22 = 3 \* 7 + 1
- \[9, 28, 14, 7, 22\] = (...\[9, 28, 14, 7\], 22)

### path(9, 3, 7, \[9, 28, 14, 7\])

Clause 16, line 43:

?n = 9, ?step = 2, ?value = 14, ?seen = \[9, 28, 14\], ?most = 25, ?next = 3, ?half = 7, `Joined0` = \[9, 28, 14, 7\]

- path(9, 2, 14, \[9, 28, 14\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 14 \> 1
- ?value must be a number
- mod(14, 2) = 0
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 7 = 14 / 2
- \[9, 28, 14, 7\] = (...\[9, 28, 14\], 7)

### path(9, 2, 14, \[9, 28, 14\])

Clause 16, line 43:

?n = 9, ?step = 1, ?value = 28, ?seen = \[9, 28\], ?most = 25, ?next = 2, ?half = 14, `Joined0` = \[9, 28, 14\]

- path(9, 1, 28, \[9, 28\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 28 \> 1
- ?value must be a number
- mod(28, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 14 = 28 / 2
- \[9, 28, 14\] = (...\[9, 28\], 14)

### path(9, 1, 28, \[9, 28\])

Clause 17, line 55:

?n = 9, ?step = 0, ?value = 9, ?seen = \[9\], ?most = 25, ?next = 1, ?more = 28, `Joined0` = \[9, 28\]

- path(9, 0, 9, \[9\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 9 \> 1
- ?value must be a number
- mod(9, 2) = 1
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 28 = 3 \* 9 + 1
- \[9, 28\] = (...\[9\], 28)

### path(9, 0, 9, \[9\])

Clause 15, line 37:

?n = 9

- start(9)

### start(9)

Clause 14, line 31:

?a = 0, ?b = 9, ?n = 9

- tens(0)
- ones(9)
- ?a must be a number
- ?b must be a number
- 9 = 10 \* 0 + 9

### question 1(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 18, ?numbers = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 18, ?step = 20, ?numbers = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(18, 20, 1, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### path(18, 20, 1, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 18, ?step = 19, ?value = 2, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 20, ?half = 1, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(18, 19, 2, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 20 = 19 + 1
- ?most must be a number or a date
- 20 \<= 25
- 1 = 2 / 2
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], 1)

### path(18, 19, 2, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 18, ?step = 18, ?value = 4, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], ?most = 25, ?next = 19, ?half = 2, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\]

- path(18, 18, 4, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 19 = 18 + 1
- ?most must be a number or a date
- 19 \<= 25
- 2 = 4 / 2
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], 2)

### path(18, 18, 4, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 18, ?step = 17, ?value = 8, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], ?most = 25, ?next = 18, ?half = 4, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\]

- path(18, 17, 8, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 18 = 17 + 1
- ?most must be a number or a date
- 18 \<= 25
- 4 = 8 / 2
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], 4)

### path(18, 17, 8, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 18, ?step = 16, ?value = 16, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], ?most = 25, ?next = 17, ?half = 8, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\]

- path(18, 16, 16, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 17 = 16 + 1
- ?most must be a number or a date
- 17 \<= 25
- 8 = 16 / 2
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], 8)

### path(18, 16, 16, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Clause 17, line 55:

?n = 18, ?step = 15, ?value = 5, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], ?most = 25, ?next = 16, ?more = 16, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\]

- path(18, 15, 5, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 16 = 15 + 1
- ?most must be a number or a date
- 16 \<= 25
- 16 = 3 \* 5 + 1
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], 16)

### path(18, 15, 5, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Clause 16, line 43:

?n = 18, ?step = 14, ?value = 10, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], ?most = 25, ?next = 15, ?half = 5, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\]

- path(18, 14, 10, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 15 = 14 + 1
- ?most must be a number or a date
- 15 \<= 25
- 5 = 10 / 2
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], 5)

### path(18, 14, 10, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

Clause 16, line 43:

?n = 18, ?step = 13, ?value = 20, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], ?most = 25, ?next = 14, ?half = 10, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\]

- path(18, 13, 20, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 20 \> 1
- ?value must be a number
- mod(20, 2) = 0
- ?step must be a number
- 14 = 13 + 1
- ?most must be a number or a date
- 14 \<= 25
- 10 = 20 / 2
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], 10)

### path(18, 13, 20, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

Clause 16, line 43:

?n = 18, ?step = 12, ?value = 40, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], ?most = 25, ?next = 13, ?half = 20, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\]

- path(18, 12, 40, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 40 \> 1
- ?value must be a number
- mod(40, 2) = 0
- ?step must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 25
- 20 = 40 / 2
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], 20)

### path(18, 12, 40, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

Clause 17, line 55:

?n = 18, ?step = 11, ?value = 13, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\], ?most = 25, ?next = 12, ?more = 40, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\]

- path(18, 11, 13, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 13 \> 1
- ?value must be a number
- mod(13, 2) = 1
- ?step must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 25
- 40 = 3 \* 13 + 1
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\], 40)

### path(18, 11, 13, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])

Clause 16, line 43:

?n = 18, ?step = 10, ?value = 26, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\], ?most = 25, ?next = 11, ?half = 13, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\]

- path(18, 10, 26, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 26 \> 1
- ?value must be a number
- mod(26, 2) = 0
- ?step must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 25
- 13 = 26 / 2
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\], 13)

### path(18, 10, 26, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])

Clause 16, line 43:

?n = 18, ?step = 9, ?value = 52, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\], ?most = 25, ?next = 10, ?half = 26, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\]

- path(18, 9, 52, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 52 \> 1
- ?value must be a number
- mod(52, 2) = 0
- ?step must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 25
- 26 = 52 / 2
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\], 26)

### path(18, 9, 52, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\])

Clause 17, line 55:

?n = 18, ?step = 8, ?value = 17, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34, 17\], ?most = 25, ?next = 9, ?more = 52, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\]

- path(18, 8, 17, \[18, 9, 28, 14, 7, 22, 11, 34, 17\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 17 \> 1
- ?value must be a number
- mod(17, 2) = 1
- ?step must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 25
- 52 = 3 \* 17 + 1
- \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\] = (...\[18, 9, 28, 14, 7, 22, 11, 34, 17\], 52)

### path(18, 8, 17, \[18, 9, 28, 14, 7, 22, 11, 34, 17\])

Clause 16, line 43:

?n = 18, ?step = 7, ?value = 34, ?seen = \[18, 9, 28, 14, 7, 22, 11, 34\], ?most = 25, ?next = 8, ?half = 17, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34, 17\]

- path(18, 7, 34, \[18, 9, 28, 14, 7, 22, 11, 34\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 34 \> 1
- ?value must be a number
- mod(34, 2) = 0
- ?step must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 25
- 17 = 34 / 2
- \[18, 9, 28, 14, 7, 22, 11, 34, 17\] = (...\[18, 9, 28, 14, 7, 22, 11, 34\], 17)

### path(18, 7, 34, \[18, 9, 28, 14, 7, 22, 11, 34\])

Clause 17, line 55:

?n = 18, ?step = 6, ?value = 11, ?seen = \[18, 9, 28, 14, 7, 22, 11\], ?most = 25, ?next = 7, ?more = 34, `Joined0` = \[18, 9, 28, 14, 7, 22, 11, 34\]

- path(18, 6, 11, \[18, 9, 28, 14, 7, 22, 11\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 11 \> 1
- ?value must be a number
- mod(11, 2) = 1
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 34 = 3 \* 11 + 1
- \[18, 9, 28, 14, 7, 22, 11, 34\] = (...\[18, 9, 28, 14, 7, 22, 11\], 34)

### path(18, 6, 11, \[18, 9, 28, 14, 7, 22, 11\])

Clause 16, line 43:

?n = 18, ?step = 5, ?value = 22, ?seen = \[18, 9, 28, 14, 7, 22\], ?most = 25, ?next = 6, ?half = 11, `Joined0` = \[18, 9, 28, 14, 7, 22, 11\]

- path(18, 5, 22, \[18, 9, 28, 14, 7, 22\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 22 \> 1
- ?value must be a number
- mod(22, 2) = 0
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 11 = 22 / 2
- \[18, 9, 28, 14, 7, 22, 11\] = (...\[18, 9, 28, 14, 7, 22\], 11)

### path(18, 5, 22, \[18, 9, 28, 14, 7, 22\])

Clause 17, line 55:

?n = 18, ?step = 4, ?value = 7, ?seen = \[18, 9, 28, 14, 7\], ?most = 25, ?next = 5, ?more = 22, `Joined0` = \[18, 9, 28, 14, 7, 22\]

- path(18, 4, 7, \[18, 9, 28, 14, 7\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 7 \> 1
- ?value must be a number
- mod(7, 2) = 1
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 22 = 3 \* 7 + 1
- \[18, 9, 28, 14, 7, 22\] = (...\[18, 9, 28, 14, 7\], 22)

### path(18, 4, 7, \[18, 9, 28, 14, 7\])

Clause 16, line 43:

?n = 18, ?step = 3, ?value = 14, ?seen = \[18, 9, 28, 14\], ?most = 25, ?next = 4, ?half = 7, `Joined0` = \[18, 9, 28, 14, 7\]

- path(18, 3, 14, \[18, 9, 28, 14\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 14 \> 1
- ?value must be a number
- mod(14, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 7 = 14 / 2
- \[18, 9, 28, 14, 7\] = (...\[18, 9, 28, 14\], 7)

### path(18, 3, 14, \[18, 9, 28, 14\])

Clause 16, line 43:

?n = 18, ?step = 2, ?value = 28, ?seen = \[18, 9, 28\], ?most = 25, ?next = 3, ?half = 14, `Joined0` = \[18, 9, 28, 14\]

- path(18, 2, 28, \[18, 9, 28\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 28 \> 1
- ?value must be a number
- mod(28, 2) = 0
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 14 = 28 / 2
- \[18, 9, 28, 14\] = (...\[18, 9, 28\], 14)

### path(18, 2, 28, \[18, 9, 28\])

Clause 17, line 55:

?n = 18, ?step = 1, ?value = 9, ?seen = \[18, 9\], ?most = 25, ?next = 2, ?more = 28, `Joined0` = \[18, 9, 28\]

- path(18, 1, 9, \[18, 9\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 9 \> 1
- ?value must be a number
- mod(9, 2) = 1
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 28 = 3 \* 9 + 1
- \[18, 9, 28\] = (...\[18, 9\], 28)

### path(18, 1, 9, \[18, 9\])

Clause 16, line 43:

?n = 18, ?step = 0, ?value = 18, ?seen = \[18\], ?most = 25, ?next = 1, ?half = 9, `Joined0` = \[18, 9\]

- path(18, 0, 18, \[18\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 18 \> 1
- ?value must be a number
- mod(18, 2) = 0
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 9 = 18 / 2
- \[18, 9\] = (...\[18\], 9)

### path(18, 0, 18, \[18\])

Clause 15, line 37:

?n = 18

- start(18)

### start(18)

Clause 14, line 31:

?a = 1, ?b = 8, ?n = 18

- tens(1)
- ones(8)
- ?a must be a number
- ?b must be a number
- 18 = 10 \* 1 + 8

### question 1(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 22, line 86:

?n = 19, ?numbers = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 18, line 65:

?n = 19, ?step = 20, ?numbers = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(19, 20, 1, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### path(19, 20, 1, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 16, line 43:

?n = 19, ?step = 19, ?value = 2, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], ?most = 25, ?next = 20, ?half = 1, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- path(19, 19, 2, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 2 \> 1
- ?value must be a number
- mod(2, 2) = 0
- ?step must be a number
- 20 = 19 + 1
- ?most must be a number or a date
- 20 \<= 25
- 1 = 2 / 2
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], 1)

### path(19, 19, 2, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Clause 16, line 43:

?n = 19, ?step = 18, ?value = 4, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], ?most = 25, ?next = 19, ?half = 2, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\]

- path(19, 18, 4, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 4 \> 1
- ?value must be a number
- mod(4, 2) = 0
- ?step must be a number
- 19 = 18 + 1
- ?most must be a number or a date
- 19 \<= 25
- 2 = 4 / 2
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], 2)

### path(19, 18, 4, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Clause 16, line 43:

?n = 19, ?step = 17, ?value = 8, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], ?most = 25, ?next = 18, ?half = 4, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\]

- path(19, 17, 8, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 8 \> 1
- ?value must be a number
- mod(8, 2) = 0
- ?step must be a number
- 18 = 17 + 1
- ?most must be a number or a date
- 18 \<= 25
- 4 = 8 / 2
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], 4)

### path(19, 17, 8, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Clause 16, line 43:

?n = 19, ?step = 16, ?value = 16, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], ?most = 25, ?next = 17, ?half = 8, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\]

- path(19, 16, 16, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 16 \> 1
- ?value must be a number
- mod(16, 2) = 0
- ?step must be a number
- 17 = 16 + 1
- ?most must be a number or a date
- 17 \<= 25
- 8 = 16 / 2
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], 8)

### path(19, 16, 16, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Clause 17, line 55:

?n = 19, ?step = 15, ?value = 5, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], ?most = 25, ?next = 16, ?more = 16, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\]

- path(19, 15, 5, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 5 \> 1
- ?value must be a number
- mod(5, 2) = 1
- ?step must be a number
- 16 = 15 + 1
- ?most must be a number or a date
- 16 \<= 25
- 16 = 3 \* 5 + 1
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], 16)

### path(19, 15, 5, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Clause 16, line 43:

?n = 19, ?step = 14, ?value = 10, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], ?most = 25, ?next = 15, ?half = 5, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\]

- path(19, 14, 10, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 10 \> 1
- ?value must be a number
- mod(10, 2) = 0
- ?step must be a number
- 15 = 14 + 1
- ?most must be a number or a date
- 15 \<= 25
- 5 = 10 / 2
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], 5)

### path(19, 14, 10, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

Clause 16, line 43:

?n = 19, ?step = 13, ?value = 20, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], ?most = 25, ?next = 14, ?half = 10, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\]

- path(19, 13, 20, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 20 \> 1
- ?value must be a number
- mod(20, 2) = 0
- ?step must be a number
- 14 = 13 + 1
- ?most must be a number or a date
- 14 \<= 25
- 10 = 20 / 2
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], 10)

### path(19, 13, 20, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

Clause 16, line 43:

?n = 19, ?step = 12, ?value = 40, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\], ?most = 25, ?next = 13, ?half = 20, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\]

- path(19, 12, 40, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 40 \> 1
- ?value must be a number
- mod(40, 2) = 0
- ?step must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 25
- 20 = 40 / 2
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\], 20)

### path(19, 12, 40, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\])

Clause 17, line 55:

?n = 19, ?step = 11, ?value = 13, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\], ?most = 25, ?next = 12, ?more = 40, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\]

- path(19, 11, 13, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 13 \> 1
- ?value must be a number
- mod(13, 2) = 1
- ?step must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 25
- 40 = 3 \* 13 + 1
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\], 40)

### path(19, 11, 13, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\])

Clause 16, line 43:

?n = 19, ?step = 10, ?value = 26, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\], ?most = 25, ?next = 11, ?half = 13, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\]

- path(19, 10, 26, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 26 \> 1
- ?value must be a number
- mod(26, 2) = 0
- ?step must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 25
- 13 = 26 / 2
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\], 13)

### path(19, 10, 26, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\])

Clause 16, line 43:

?n = 19, ?step = 9, ?value = 52, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\], ?most = 25, ?next = 10, ?half = 26, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\]

- path(19, 9, 52, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 52 \> 1
- ?value must be a number
- mod(52, 2) = 0
- ?step must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 25
- 26 = 52 / 2
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\], 26)

### path(19, 9, 52, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\])

Clause 17, line 55:

?n = 19, ?step = 8, ?value = 17, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34, 17\], ?most = 25, ?next = 9, ?more = 52, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\]

- path(19, 8, 17, \[19, 58, 29, 88, 44, 22, 11, 34, 17\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 17 \> 1
- ?value must be a number
- mod(17, 2) = 1
- ?step must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 25
- 52 = 3 \* 17 + 1
- \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\] = (...\[19, 58, 29, 88, 44, 22, 11, 34, 17\], 52)

### path(19, 8, 17, \[19, 58, 29, 88, 44, 22, 11, 34, 17\])

Clause 16, line 43:

?n = 19, ?step = 7, ?value = 34, ?seen = \[19, 58, 29, 88, 44, 22, 11, 34\], ?most = 25, ?next = 8, ?half = 17, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34, 17\]

- path(19, 7, 34, \[19, 58, 29, 88, 44, 22, 11, 34\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 34 \> 1
- ?value must be a number
- mod(34, 2) = 0
- ?step must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 25
- 17 = 34 / 2
- \[19, 58, 29, 88, 44, 22, 11, 34, 17\] = (...\[19, 58, 29, 88, 44, 22, 11, 34\], 17)

### path(19, 7, 34, \[19, 58, 29, 88, 44, 22, 11, 34\])

Clause 17, line 55:

?n = 19, ?step = 6, ?value = 11, ?seen = \[19, 58, 29, 88, 44, 22, 11\], ?most = 25, ?next = 7, ?more = 34, `Joined0` = \[19, 58, 29, 88, 44, 22, 11, 34\]

- path(19, 6, 11, \[19, 58, 29, 88, 44, 22, 11\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 11 \> 1
- ?value must be a number
- mod(11, 2) = 1
- ?step must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 25
- 34 = 3 \* 11 + 1
- \[19, 58, 29, 88, 44, 22, 11, 34\] = (...\[19, 58, 29, 88, 44, 22, 11\], 34)

### path(19, 6, 11, \[19, 58, 29, 88, 44, 22, 11\])

Clause 16, line 43:

?n = 19, ?step = 5, ?value = 22, ?seen = \[19, 58, 29, 88, 44, 22\], ?most = 25, ?next = 6, ?half = 11, `Joined0` = \[19, 58, 29, 88, 44, 22, 11\]

- path(19, 5, 22, \[19, 58, 29, 88, 44, 22\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 22 \> 1
- ?value must be a number
- mod(22, 2) = 0
- ?step must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 25
- 11 = 22 / 2
- \[19, 58, 29, 88, 44, 22, 11\] = (...\[19, 58, 29, 88, 44, 22\], 11)

### path(19, 5, 22, \[19, 58, 29, 88, 44, 22\])

Clause 16, line 43:

?n = 19, ?step = 4, ?value = 44, ?seen = \[19, 58, 29, 88, 44\], ?most = 25, ?next = 5, ?half = 22, `Joined0` = \[19, 58, 29, 88, 44, 22\]

- path(19, 4, 44, \[19, 58, 29, 88, 44\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 44 \> 1
- ?value must be a number
- mod(44, 2) = 0
- ?step must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 25
- 22 = 44 / 2
- \[19, 58, 29, 88, 44, 22\] = (...\[19, 58, 29, 88, 44\], 22)

### path(19, 4, 44, \[19, 58, 29, 88, 44\])

Clause 16, line 43:

?n = 19, ?step = 3, ?value = 88, ?seen = \[19, 58, 29, 88\], ?most = 25, ?next = 4, ?half = 44, `Joined0` = \[19, 58, 29, 88, 44\]

- path(19, 3, 88, \[19, 58, 29, 88\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 88 \> 1
- ?value must be a number
- mod(88, 2) = 0
- ?step must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 25
- 44 = 88 / 2
- \[19, 58, 29, 88, 44\] = (...\[19, 58, 29, 88\], 44)

### path(19, 3, 88, \[19, 58, 29, 88\])

Clause 17, line 55:

?n = 19, ?step = 2, ?value = 29, ?seen = \[19, 58, 29\], ?most = 25, ?next = 3, ?more = 88, `Joined0` = \[19, 58, 29, 88\]

- path(19, 2, 29, \[19, 58, 29\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 29 \> 1
- ?value must be a number
- mod(29, 2) = 1
- ?step must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 25
- 88 = 3 \* 29 + 1
- \[19, 58, 29, 88\] = (...\[19, 58, 29\], 88)

### path(19, 2, 29, \[19, 58, 29\])

Clause 16, line 43:

?n = 19, ?step = 1, ?value = 58, ?seen = \[19, 58\], ?most = 25, ?next = 2, ?half = 29, `Joined0` = \[19, 58, 29\]

- path(19, 1, 58, \[19, 58\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 58 \> 1
- ?value must be a number
- mod(58, 2) = 0
- ?step must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 25
- 29 = 58 / 2
- \[19, 58, 29\] = (...\[19, 58\], 29)

### path(19, 1, 58, \[19, 58\])

Clause 17, line 55:

?n = 19, ?step = 0, ?value = 19, ?seen = \[19\], ?most = 25, ?next = 1, ?more = 58, `Joined0` = \[19, 58\]

- path(19, 0, 19, \[19\])
- patience(25)
- ?step must be a whole number, because it counts
- ?value must be a number or a date
- 19 \> 1
- ?value must be a number
- mod(19, 2) = 1
- ?step must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 25
- 58 = 3 \* 19 + 1
- \[19, 58\] = (...\[19\], 58)

### path(19, 0, 19, \[19\])

Clause 15, line 37:

?n = 19

- start(19)

### start(19)

Clause 14, line 31:

?a = 1, ?b = 9, ?n = 19

- tens(1)
- ones(9)
- ?a must be a number
- ?b must be a number
- 19 = 10 \* 1 + 9

### question 2(18, 21)

Clause 24, line 87:

?n = 18, ?length = 21

- longest(18, 21)

### longest(18, 21)

Clause 21, line 78:

?n = 18, ?numbers = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], ?length = 21, `Value0` = ?A, ?any = ?B, ?step = ?C, ?value = ?D, ?seen = ?E, `List0` = \[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], `Total0` = 21

- arrives(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- 21 = length(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- every ?A for path(?B, ?C, ?D, ?E), ?step must be a number, ?A = ?C + 1: \[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\]
- 21 = max(\[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\])
- 21 = 21

### 21 = max(\[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\])

Clause 221:

`A` = 1, `As` = \[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], `V` = 21

- md:furthest(max, \[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 1, 21)

### question 2(19, 21)

Clause 24, line 87:

?n = 19, ?length = 21

- longest(19, 21)

### longest(19, 21)

Clause 21, line 78:

?n = 19, ?numbers = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], ?length = 21, `Value0` = ?A, ?any = ?B, ?step = ?C, ?value = ?D, ?seen = ?E, `List0` = \[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], `Total0` = 21

- arrives(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- 21 = length(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- every ?A for path(?B, ?C, ?D, ?E), ?step must be a number, ?A = ?C + 1: \[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\]
- 21 = max(\[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\])
- 21 = 21

### arrived(1)

Clause 19, line 69:

?n = 1, ?numbers = \[1\]

- arrives(1, \[1\])

### arrived(2)

Clause 19, line 69:

?n = 2, ?numbers = \[2, 1\]

- arrives(2, \[2, 1\])

### arrived(4)

Clause 19, line 69:

?n = 4, ?numbers = \[4, 2, 1\]

- arrives(4, \[4, 2, 1\])

### arrived(8)

Clause 19, line 69:

?n = 8, ?numbers = \[8, 4, 2, 1\]

- arrives(8, \[8, 4, 2, 1\])

### arrived(16)

Clause 19, line 69:

?n = 16, ?numbers = \[16, 8, 4, 2, 1\]

- arrives(16, \[16, 8, 4, 2, 1\])

### arrived(5)

Clause 19, line 69:

?n = 5, ?numbers = \[5, 16, 8, 4, 2, 1\]

- arrives(5, \[5, 16, 8, 4, 2, 1\])

### arrived(10)

Clause 19, line 69:

?n = 10, ?numbers = \[10, 5, 16, 8, 4, 2, 1\]

- arrives(10, \[10, 5, 16, 8, 4, 2, 1\])

### arrived(20)

Clause 19, line 69:

?n = 20, ?numbers = \[20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(20, \[20, 10, 5, 16, 8, 4, 2, 1\])

### arrived(3)

Clause 19, line 69:

?n = 3, ?numbers = \[3, 10, 5, 16, 8, 4, 2, 1\]

- arrives(3, \[3, 10, 5, 16, 8, 4, 2, 1\])

### arrived(6)

Clause 19, line 69:

?n = 6, ?numbers = \[6, 3, 10, 5, 16, 8, 4, 2, 1\]

- arrives(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

### arrived(12)

Clause 19, line 69:

?n = 12, ?numbers = \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\]

- arrives(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

### arrived(13)

Clause 19, line 69:

?n = 13, ?numbers = \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrived(17)

Clause 19, line 69:

?n = 17, ?numbers = \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrived(11)

Clause 19, line 69:

?n = 11, ?numbers = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrived(7)

Clause 19, line 69:

?n = 7, ?numbers = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrived(14)

Clause 19, line 69:

?n = 14, ?numbers = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrived(15)

Clause 19, line 69:

?n = 15, ?numbers = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrived(9)

Clause 19, line 69:

?n = 9, ?numbers = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrived(18)

Clause 19, line 69:

?n = 18, ?numbers = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrived(19)

Clause 19, line 69:

?n = 19, ?numbers = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### check 1 holds(1, \[1\])

Clause 28, line 94:

?n = 1, ?numbers = \[1\]

- arrives(1, \[1\])
- start(1)
- 1 in \[1\]
- 1 in \[1\]
- 0 not in \[1\]

### check 1 holds(2, \[2, 1\])

Clause 28, line 94:

?n = 2, ?numbers = \[2, 1\]

- arrives(2, \[2, 1\])
- start(2)
- 2 in \[2, 1\]
- 1 in \[2, 1\]
- 0 not in \[2, 1\]

### check 1 holds(4, \[4, 2, 1\])

Clause 28, line 94:

?n = 4, ?numbers = \[4, 2, 1\]

- arrives(4, \[4, 2, 1\])
- start(4)
- 4 in \[4, 2, 1\]
- 1 in \[4, 2, 1\]
- 0 not in \[4, 2, 1\]

### check 1 holds(8, \[8, 4, 2, 1\])

Clause 28, line 94:

?n = 8, ?numbers = \[8, 4, 2, 1\]

- arrives(8, \[8, 4, 2, 1\])
- start(8)
- 8 in \[8, 4, 2, 1\]
- 1 in \[8, 4, 2, 1\]
- 0 not in \[8, 4, 2, 1\]

### check 1 holds(16, \[16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 16, ?numbers = \[16, 8, 4, 2, 1\]

- arrives(16, \[16, 8, 4, 2, 1\])
- start(16)
- 16 in \[16, 8, 4, 2, 1\]
- 1 in \[16, 8, 4, 2, 1\]
- 0 not in \[16, 8, 4, 2, 1\]

### check 1 holds(5, \[5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 5, ?numbers = \[5, 16, 8, 4, 2, 1\]

- arrives(5, \[5, 16, 8, 4, 2, 1\])
- start(5)
- 5 in \[5, 16, 8, 4, 2, 1\]
- 1 in \[5, 16, 8, 4, 2, 1\]
- 0 not in \[5, 16, 8, 4, 2, 1\]

### check 1 holds(10, \[10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 10, ?numbers = \[10, 5, 16, 8, 4, 2, 1\]

- arrives(10, \[10, 5, 16, 8, 4, 2, 1\])
- start(10)
- 10 in \[10, 5, 16, 8, 4, 2, 1\]
- 1 in \[10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(20, \[20, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 20, ?numbers = \[20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(20, \[20, 10, 5, 16, 8, 4, 2, 1\])
- start(20)
- 20 in \[20, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[20, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[20, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(3, \[3, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 3, ?numbers = \[3, 10, 5, 16, 8, 4, 2, 1\]

- arrives(3, \[3, 10, 5, 16, 8, 4, 2, 1\])
- start(3)
- 3 in \[3, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[3, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[3, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 6, ?numbers = \[6, 3, 10, 5, 16, 8, 4, 2, 1\]

- arrives(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- start(6)
- 6 in \[6, 3, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[6, 3, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[6, 3, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 12, ?numbers = \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\]

- arrives(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- start(12)
- 12 in \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 13, ?numbers = \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- start(13)
- 13 in \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 17, ?numbers = \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- start(17)
- 17 in \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 11, ?numbers = \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- start(11)
- 11 in \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 7, ?numbers = \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- start(7)
- 7 in \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 14, ?numbers = \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- start(14)
- 14 in \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 15, ?numbers = \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- start(15)
- 15 in \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 9, ?numbers = \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- start(9)
- 9 in \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 18, ?numbers = \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- start(18)
- 18 in \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

### check 1 holds(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Clause 28, line 94:

?n = 19, ?numbers = \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

- arrives(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- start(19)
- 19 in \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 1 in \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]
- 0 not in \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\]

## Derived facts

### question 1(?F, ?G)

- question 1(1, \[1\])
- question 1(2, \[2, 1\])
- question 1(4, \[4, 2, 1\])
- question 1(8, \[8, 4, 2, 1\])
- question 1(16, \[16, 8, 4, 2, 1\])
- question 1(5, \[5, 16, 8, 4, 2, 1\])
- question 1(10, \[10, 5, 16, 8, 4, 2, 1\])
- question 1(20, \[20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(3, \[3, 10, 5, 16, 8, 4, 2, 1\])
- question 1(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- question 1(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- question 1(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(?F, ?G)

- arrives(1, \[1\])
- arrives(2, \[2, 1\])
- arrives(4, \[4, 2, 1\])
- arrives(8, \[8, 4, 2, 1\])
- arrives(16, \[16, 8, 4, 2, 1\])
- arrives(5, \[5, 16, 8, 4, 2, 1\])
- arrives(10, \[10, 5, 16, 8, 4, 2, 1\])
- arrives(20, \[20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(3, \[3, 10, 5, 16, 8, 4, 2, 1\])
- arrives(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- arrives(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- arrives(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### path(?F, ?G, ?H, ?I)

- path(1, 0, 1, \[1\])
- path(2, 0, 2, \[2\])
- path(3, 0, 3, \[3\])
- path(4, 0, 4, \[4\])
- path(5, 0, 5, \[5\])
- path(6, 0, 6, \[6\])
- path(7, 0, 7, \[7\])
- path(8, 0, 8, \[8\])
- path(9, 0, 9, \[9\])
- path(10, 0, 10, \[10\])
- path(11, 0, 11, \[11\])
- path(12, 0, 12, \[12\])
- path(13, 0, 13, \[13\])
- path(14, 0, 14, \[14\])
- path(15, 0, 15, \[15\])
- path(16, 0, 16, \[16\])
- path(17, 0, 17, \[17\])
- path(18, 0, 18, \[18\])
- path(19, 0, 19, \[19\])
- path(20, 0, 20, \[20\])
- path(2, 1, 1, \[2, 1\])
- path(4, 1, 2, \[4, 2\])
- path(6, 1, 3, \[6, 3\])
- path(8, 1, 4, \[8, 4\])
- path(10, 1, 5, \[10, 5\])
- path(12, 1, 6, \[12, 6\])
- path(14, 1, 7, \[14, 7\])
- path(16, 1, 8, \[16, 8\])
- path(18, 1, 9, \[18, 9\])
- path(20, 1, 10, \[20, 10\])
- path(3, 1, 10, \[3, 10\])
- path(5, 1, 16, \[5, 16\])
- path(7, 1, 22, \[7, 22\])
- path(9, 1, 28, \[9, 28\])
- path(11, 1, 34, \[11, 34\])
- path(13, 1, 40, \[13, 40\])
- path(15, 1, 46, \[15, 46\])
- path(17, 1, 52, \[17, 52\])
- path(19, 1, 58, \[19, 58\])
- path(6, 2, 10, \[6, 3, 10\])
- path(10, 2, 16, \[10, 5, 16\])
- path(14, 2, 22, \[14, 7, 22\])
- path(18, 2, 28, \[18, 9, 28\])
- path(4, 2, 1, \[4, 2, 1\])
- path(8, 2, 2, \[8, 4, 2\])
- path(12, 2, 3, \[12, 6, 3\])
- path(16, 2, 4, \[16, 8, 4\])
- path(20, 2, 5, \[20, 10, 5\])
- path(3, 2, 5, \[3, 10, 5\])
- path(5, 2, 8, \[5, 16, 8\])
- path(7, 2, 11, \[7, 22, 11\])
- path(9, 2, 14, \[9, 28, 14\])
- path(11, 2, 17, \[11, 34, 17\])
- path(13, 2, 20, \[13, 40, 20\])
- path(15, 2, 23, \[15, 46, 23\])
- path(17, 2, 26, \[17, 52, 26\])
- path(19, 2, 29, \[19, 58, 29\])
- path(6, 3, 5, \[6, 3, 10, 5\])
- path(10, 3, 8, \[10, 5, 16, 8\])
- path(14, 3, 11, \[14, 7, 22, 11\])
- path(18, 3, 14, \[18, 9, 28, 14\])
- path(12, 3, 10, \[12, 6, 3, 10\])
- path(20, 3, 16, \[20, 10, 5, 16\])
- path(3, 3, 16, \[3, 10, 5, 16\])
- path(7, 3, 34, \[7, 22, 11, 34\])
- path(11, 3, 52, \[11, 34, 17, 52\])
- path(15, 3, 70, \[15, 46, 23, 70\])
- path(19, 3, 88, \[19, 58, 29, 88\])
- path(6, 4, 16, \[6, 3, 10, 5, 16\])
- path(14, 4, 34, \[14, 7, 22, 11, 34\])
- path(8, 3, 1, \[8, 4, 2, 1\])
- path(16, 3, 2, \[16, 8, 4, 2\])
- path(5, 3, 4, \[5, 16, 8, 4\])
- path(9, 3, 7, \[9, 28, 14, 7\])
- path(13, 3, 10, \[13, 40, 20, 10\])
- path(17, 3, 13, \[17, 52, 26, 13\])
- path(10, 4, 4, \[10, 5, 16, 8, 4\])
- path(18, 4, 7, \[18, 9, 28, 14, 7\])
- path(12, 4, 5, \[12, 6, 3, 10, 5\])
- path(20, 4, 8, \[20, 10, 5, 16, 8\])
- path(3, 4, 8, \[3, 10, 5, 16, 8\])
- path(7, 4, 17, \[7, 22, 11, 34, 17\])
- path(11, 4, 26, \[11, 34, 17, 52, 26\])
- path(15, 4, 35, \[15, 46, 23, 70, 35\])
- path(19, 4, 44, \[19, 58, 29, 88, 44\])
- path(6, 5, 8, \[6, 3, 10, 5, 16, 8\])
- path(14, 5, 17, \[14, 7, 22, 11, 34, 17\])
- path(9, 4, 22, \[9, 28, 14, 7, 22\])
- path(17, 4, 40, \[17, 52, 26, 13, 40\])
- path(18, 5, 22, \[18, 9, 28, 14, 7, 22\])
- path(12, 5, 16, \[12, 6, 3, 10, 5, 16\])
- path(7, 5, 52, \[7, 22, 11, 34, 17, 52\])
- path(15, 5, 106, \[15, 46, 23, 70, 35, 106\])
- path(14, 6, 52, \[14, 7, 22, 11, 34, 17, 52\])
- path(16, 4, 1, \[16, 8, 4, 2, 1\])
- path(5, 4, 2, \[5, 16, 8, 4, 2\])
- path(13, 4, 5, \[13, 40, 20, 10, 5\])
- path(10, 5, 2, \[10, 5, 16, 8, 4, 2\])
- path(20, 5, 4, \[20, 10, 5, 16, 8, 4\])
- path(3, 5, 4, \[3, 10, 5, 16, 8, 4\])
- path(11, 5, 13, \[11, 34, 17, 52, 26, 13\])
- path(19, 5, 22, \[19, 58, 29, 88, 44, 22\])
- path(6, 6, 4, \[6, 3, 10, 5, 16, 8, 4\])
- path(9, 5, 11, \[9, 28, 14, 7, 22, 11\])
- path(17, 5, 20, \[17, 52, 26, 13, 40, 20\])
- path(18, 6, 11, \[18, 9, 28, 14, 7, 22, 11\])
- path(12, 6, 8, \[12, 6, 3, 10, 5, 16, 8\])
- path(7, 6, 26, \[7, 22, 11, 34, 17, 52, 26\])
- path(15, 6, 53, \[15, 46, 23, 70, 35, 106, 53\])
- path(14, 7, 26, \[14, 7, 22, 11, 34, 17, 52, 26\])
- path(13, 5, 16, \[13, 40, 20, 10, 5, 16\])
- path(11, 6, 40, \[11, 34, 17, 52, 26, 13, 40\])
- path(9, 6, 34, \[9, 28, 14, 7, 22, 11, 34\])
- path(18, 7, 34, \[18, 9, 28, 14, 7, 22, 11, 34\])
- path(15, 7, 160, \[15, 46, 23, 70, 35, 106, 53, 160\])
- path(5, 5, 1, \[5, 16, 8, 4, 2, 1\])
- path(10, 6, 1, \[10, 5, 16, 8, 4, 2, 1\])
- path(20, 6, 2, \[20, 10, 5, 16, 8, 4, 2\])
- path(3, 6, 2, \[3, 10, 5, 16, 8, 4, 2\])
- path(19, 6, 11, \[19, 58, 29, 88, 44, 22, 11\])
- path(6, 7, 2, \[6, 3, 10, 5, 16, 8, 4, 2\])
- path(17, 6, 10, \[17, 52, 26, 13, 40, 20, 10\])
- path(12, 7, 4, \[12, 6, 3, 10, 5, 16, 8, 4\])
- path(7, 7, 13, \[7, 22, 11, 34, 17, 52, 26, 13\])
- path(14, 8, 13, \[14, 7, 22, 11, 34, 17, 52, 26, 13\])
- path(13, 6, 8, \[13, 40, 20, 10, 5, 16, 8\])
- path(11, 7, 20, \[11, 34, 17, 52, 26, 13, 40, 20\])
- path(9, 7, 17, \[9, 28, 14, 7, 22, 11, 34, 17\])
- path(18, 8, 17, \[18, 9, 28, 14, 7, 22, 11, 34, 17\])
- path(15, 8, 80, \[15, 46, 23, 70, 35, 106, 53, 160, 80\])
- path(19, 7, 34, \[19, 58, 29, 88, 44, 22, 11, 34\])
- path(7, 8, 40, \[7, 22, 11, 34, 17, 52, 26, 13, 40\])
- path(14, 9, 40, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])
- path(9, 8, 52, \[9, 28, 14, 7, 22, 11, 34, 17, 52\])
- path(18, 9, 52, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\])
- path(20, 7, 1, \[20, 10, 5, 16, 8, 4, 2, 1\])
- path(3, 7, 1, \[3, 10, 5, 16, 8, 4, 2, 1\])
- path(6, 8, 1, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- path(17, 7, 5, \[17, 52, 26, 13, 40, 20, 10, 5\])
- path(12, 8, 2, \[12, 6, 3, 10, 5, 16, 8, 4, 2\])
- path(13, 7, 4, \[13, 40, 20, 10, 5, 16, 8, 4\])
- path(11, 8, 10, \[11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(15, 9, 40, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\])
- path(19, 8, 17, \[19, 58, 29, 88, 44, 22, 11, 34, 17\])
- path(7, 9, 20, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- path(14, 10, 20, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- path(9, 9, 26, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])
- path(18, 10, 26, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])
- path(17, 8, 16, \[17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(19, 9, 52, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\])
- path(12, 9, 1, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- path(13, 8, 2, \[13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(11, 9, 5, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(15, 10, 20, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\])
- path(7, 10, 10, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(14, 11, 10, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(9, 10, 13, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])
- path(18, 11, 13, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])
- path(17, 9, 8, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(19, 10, 26, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\])
- path(11, 10, 16, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(9, 11, 40, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])
- path(18, 12, 40, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])
- path(13, 9, 1, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(15, 11, 10, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\])
- path(7, 11, 5, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(14, 12, 5, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(17, 10, 4, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(19, 11, 13, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\])
- path(11, 11, 8, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(9, 12, 20, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- path(18, 13, 20, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- path(7, 12, 16, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(14, 13, 16, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(19, 12, 40, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\])
- path(15, 12, 5, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\])
- path(17, 11, 2, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(11, 12, 4, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(9, 13, 10, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(18, 14, 10, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(7, 13, 8, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(14, 14, 8, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(19, 13, 20, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- path(15, 13, 16, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\])
- path(17, 12, 1, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(11, 13, 2, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(9, 14, 5, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(18, 15, 5, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(7, 14, 4, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(14, 15, 4, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(19, 14, 10, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(15, 14, 8, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])
- path(9, 15, 16, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(18, 16, 16, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(11, 14, 1, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(7, 15, 2, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(14, 16, 2, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(19, 15, 5, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(15, 15, 4, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])
- path(9, 16, 8, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(18, 17, 8, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(19, 16, 16, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(7, 16, 1, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(14, 17, 1, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(15, 16, 2, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(9, 17, 4, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(18, 18, 4, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(19, 17, 8, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(15, 17, 1, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(9, 18, 2, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(18, 19, 2, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(19, 18, 4, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(9, 19, 1, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(18, 20, 1, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(19, 19, 2, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(19, 20, 1, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### start(?F)

- start(1)
- start(2)
- start(3)
- start(4)
- start(5)
- start(6)
- start(7)
- start(8)
- start(9)
- start(10)
- start(11)
- start(12)
- start(13)
- start(14)
- start(15)
- start(16)
- start(17)
- start(18)
- start(19)
- start(20)

### question 2(?F, ?G)

- question 2(18, 21)
- question 2(19, 21)

### longest(?F, ?G)

- longest(18, 21)
- longest(19, 21)

### question 3(?F)

No answers.

### lost(?F)

No answers.

### arrived(?F)

- arrived(1)
- arrived(2)
- arrived(4)
- arrived(8)
- arrived(16)
- arrived(5)
- arrived(10)
- arrived(20)
- arrived(3)
- arrived(6)
- arrived(12)
- arrived(13)
- arrived(17)
- arrived(11)
- arrived(7)
- arrived(14)
- arrived(15)
- arrived(9)
- arrived(18)
- arrived(19)

### check 1 holds(?F, ?G)

- check 1 holds(1, \[1\])
- check 1 holds(2, \[2, 1\])
- check 1 holds(4, \[4, 2, 1\])
- check 1 holds(8, \[8, 4, 2, 1\])
- check 1 holds(16, \[16, 8, 4, 2, 1\])
- check 1 holds(5, \[5, 16, 8, 4, 2, 1\])
- check 1 holds(10, \[10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(20, \[20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(3, \[3, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### check 1 fails(?F, ?G)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(1, \[1\])
- question 1(2, \[2, 1\])
- question 1(4, \[4, 2, 1\])
- question 1(8, \[8, 4, 2, 1\])
- question 1(16, \[16, 8, 4, 2, 1\])
- question 1(5, \[5, 16, 8, 4, 2, 1\])
- question 1(10, \[10, 5, 16, 8, 4, 2, 1\])
- question 1(20, \[20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(3, \[3, 10, 5, 16, 8, 4, 2, 1\])
- question 1(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- question 1(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- question 1(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- question 1(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### arrives(?C, ?D)

- arrives(1, \[1\])
- arrives(2, \[2, 1\])
- arrives(4, \[4, 2, 1\])
- arrives(8, \[8, 4, 2, 1\])
- arrives(16, \[16, 8, 4, 2, 1\])
- arrives(5, \[5, 16, 8, 4, 2, 1\])
- arrives(10, \[10, 5, 16, 8, 4, 2, 1\])
- arrives(20, \[20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(3, \[3, 10, 5, 16, 8, 4, 2, 1\])
- arrives(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- arrives(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- arrives(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- arrives(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### path(?E, ?F, 1, ?G)

- path(1, 0, 1, \[1\])
- path(2, 1, 1, \[2, 1\])
- path(4, 2, 1, \[4, 2, 1\])
- path(8, 3, 1, \[8, 4, 2, 1\])
- path(16, 4, 1, \[16, 8, 4, 2, 1\])
- path(5, 5, 1, \[5, 16, 8, 4, 2, 1\])
- path(10, 6, 1, \[10, 5, 16, 8, 4, 2, 1\])
- path(20, 7, 1, \[20, 10, 5, 16, 8, 4, 2, 1\])
- path(3, 7, 1, \[3, 10, 5, 16, 8, 4, 2, 1\])
- path(6, 8, 1, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- path(12, 9, 1, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- path(13, 9, 1, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(17, 12, 1, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(11, 14, 1, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(7, 16, 1, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(14, 17, 1, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(15, 17, 1, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(9, 19, 1, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(18, 20, 1, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(19, 20, 1, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### start(?H)

- start(1)
- start(2)
- start(3)
- start(4)
- start(5)
- start(6)
- start(7)
- start(8)
- start(9)
- start(10)
- start(11)
- start(12)
- start(13)
- start(14)
- start(15)
- start(16)
- start(17)
- start(18)
- start(19)
- start(20)

### path(?I, ?J, ?K, ?L)

- path(1, 0, 1, \[1\])
- path(2, 0, 2, \[2\])
- path(3, 0, 3, \[3\])
- path(4, 0, 4, \[4\])
- path(5, 0, 5, \[5\])
- path(6, 0, 6, \[6\])
- path(7, 0, 7, \[7\])
- path(8, 0, 8, \[8\])
- path(9, 0, 9, \[9\])
- path(10, 0, 10, \[10\])
- path(11, 0, 11, \[11\])
- path(12, 0, 12, \[12\])
- path(13, 0, 13, \[13\])
- path(14, 0, 14, \[14\])
- path(15, 0, 15, \[15\])
- path(16, 0, 16, \[16\])
- path(17, 0, 17, \[17\])
- path(18, 0, 18, \[18\])
- path(19, 0, 19, \[19\])
- path(20, 0, 20, \[20\])
- path(2, 1, 1, \[2, 1\])
- path(4, 1, 2, \[4, 2\])
- path(6, 1, 3, \[6, 3\])
- path(8, 1, 4, \[8, 4\])
- path(10, 1, 5, \[10, 5\])
- path(12, 1, 6, \[12, 6\])
- path(14, 1, 7, \[14, 7\])
- path(16, 1, 8, \[16, 8\])
- path(18, 1, 9, \[18, 9\])
- path(20, 1, 10, \[20, 10\])
- path(3, 1, 10, \[3, 10\])
- path(5, 1, 16, \[5, 16\])
- path(7, 1, 22, \[7, 22\])
- path(9, 1, 28, \[9, 28\])
- path(11, 1, 34, \[11, 34\])
- path(13, 1, 40, \[13, 40\])
- path(15, 1, 46, \[15, 46\])
- path(17, 1, 52, \[17, 52\])
- path(19, 1, 58, \[19, 58\])
- path(6, 2, 10, \[6, 3, 10\])
- path(10, 2, 16, \[10, 5, 16\])
- path(14, 2, 22, \[14, 7, 22\])
- path(18, 2, 28, \[18, 9, 28\])
- path(4, 2, 1, \[4, 2, 1\])
- path(8, 2, 2, \[8, 4, 2\])
- path(12, 2, 3, \[12, 6, 3\])
- path(16, 2, 4, \[16, 8, 4\])
- path(20, 2, 5, \[20, 10, 5\])
- path(3, 2, 5, \[3, 10, 5\])
- path(5, 2, 8, \[5, 16, 8\])
- path(7, 2, 11, \[7, 22, 11\])
- path(9, 2, 14, \[9, 28, 14\])
- path(11, 2, 17, \[11, 34, 17\])
- path(13, 2, 20, \[13, 40, 20\])
- path(15, 2, 23, \[15, 46, 23\])
- path(17, 2, 26, \[17, 52, 26\])
- path(19, 2, 29, \[19, 58, 29\])
- path(6, 3, 5, \[6, 3, 10, 5\])
- path(10, 3, 8, \[10, 5, 16, 8\])
- path(14, 3, 11, \[14, 7, 22, 11\])
- path(18, 3, 14, \[18, 9, 28, 14\])
- path(12, 3, 10, \[12, 6, 3, 10\])
- path(20, 3, 16, \[20, 10, 5, 16\])
- path(3, 3, 16, \[3, 10, 5, 16\])
- path(7, 3, 34, \[7, 22, 11, 34\])
- path(11, 3, 52, \[11, 34, 17, 52\])
- path(15, 3, 70, \[15, 46, 23, 70\])
- path(19, 3, 88, \[19, 58, 29, 88\])
- path(6, 4, 16, \[6, 3, 10, 5, 16\])
- path(14, 4, 34, \[14, 7, 22, 11, 34\])
- path(8, 3, 1, \[8, 4, 2, 1\])
- path(16, 3, 2, \[16, 8, 4, 2\])
- path(5, 3, 4, \[5, 16, 8, 4\])
- path(9, 3, 7, \[9, 28, 14, 7\])
- path(13, 3, 10, \[13, 40, 20, 10\])
- path(17, 3, 13, \[17, 52, 26, 13\])
- path(10, 4, 4, \[10, 5, 16, 8, 4\])
- path(18, 4, 7, \[18, 9, 28, 14, 7\])
- path(12, 4, 5, \[12, 6, 3, 10, 5\])
- path(20, 4, 8, \[20, 10, 5, 16, 8\])
- path(3, 4, 8, \[3, 10, 5, 16, 8\])
- path(7, 4, 17, \[7, 22, 11, 34, 17\])
- path(11, 4, 26, \[11, 34, 17, 52, 26\])
- path(15, 4, 35, \[15, 46, 23, 70, 35\])
- path(19, 4, 44, \[19, 58, 29, 88, 44\])
- path(6, 5, 8, \[6, 3, 10, 5, 16, 8\])
- path(14, 5, 17, \[14, 7, 22, 11, 34, 17\])
- path(9, 4, 22, \[9, 28, 14, 7, 22\])
- path(17, 4, 40, \[17, 52, 26, 13, 40\])
- path(18, 5, 22, \[18, 9, 28, 14, 7, 22\])
- path(12, 5, 16, \[12, 6, 3, 10, 5, 16\])
- path(7, 5, 52, \[7, 22, 11, 34, 17, 52\])
- path(15, 5, 106, \[15, 46, 23, 70, 35, 106\])
- path(14, 6, 52, \[14, 7, 22, 11, 34, 17, 52\])
- path(16, 4, 1, \[16, 8, 4, 2, 1\])
- path(5, 4, 2, \[5, 16, 8, 4, 2\])
- path(13, 4, 5, \[13, 40, 20, 10, 5\])
- path(10, 5, 2, \[10, 5, 16, 8, 4, 2\])
- path(20, 5, 4, \[20, 10, 5, 16, 8, 4\])
- path(3, 5, 4, \[3, 10, 5, 16, 8, 4\])
- path(11, 5, 13, \[11, 34, 17, 52, 26, 13\])
- path(19, 5, 22, \[19, 58, 29, 88, 44, 22\])
- path(6, 6, 4, \[6, 3, 10, 5, 16, 8, 4\])
- path(9, 5, 11, \[9, 28, 14, 7, 22, 11\])
- path(17, 5, 20, \[17, 52, 26, 13, 40, 20\])
- path(18, 6, 11, \[18, 9, 28, 14, 7, 22, 11\])
- path(12, 6, 8, \[12, 6, 3, 10, 5, 16, 8\])
- path(7, 6, 26, \[7, 22, 11, 34, 17, 52, 26\])
- path(15, 6, 53, \[15, 46, 23, 70, 35, 106, 53\])
- path(14, 7, 26, \[14, 7, 22, 11, 34, 17, 52, 26\])
- path(13, 5, 16, \[13, 40, 20, 10, 5, 16\])
- path(11, 6, 40, \[11, 34, 17, 52, 26, 13, 40\])
- path(9, 6, 34, \[9, 28, 14, 7, 22, 11, 34\])
- path(18, 7, 34, \[18, 9, 28, 14, 7, 22, 11, 34\])
- path(15, 7, 160, \[15, 46, 23, 70, 35, 106, 53, 160\])
- path(5, 5, 1, \[5, 16, 8, 4, 2, 1\])
- path(10, 6, 1, \[10, 5, 16, 8, 4, 2, 1\])
- path(20, 6, 2, \[20, 10, 5, 16, 8, 4, 2\])
- path(3, 6, 2, \[3, 10, 5, 16, 8, 4, 2\])
- path(19, 6, 11, \[19, 58, 29, 88, 44, 22, 11\])
- path(6, 7, 2, \[6, 3, 10, 5, 16, 8, 4, 2\])
- path(17, 6, 10, \[17, 52, 26, 13, 40, 20, 10\])
- path(12, 7, 4, \[12, 6, 3, 10, 5, 16, 8, 4\])
- path(7, 7, 13, \[7, 22, 11, 34, 17, 52, 26, 13\])
- path(14, 8, 13, \[14, 7, 22, 11, 34, 17, 52, 26, 13\])
- path(13, 6, 8, \[13, 40, 20, 10, 5, 16, 8\])
- path(11, 7, 20, \[11, 34, 17, 52, 26, 13, 40, 20\])
- path(9, 7, 17, \[9, 28, 14, 7, 22, 11, 34, 17\])
- path(18, 8, 17, \[18, 9, 28, 14, 7, 22, 11, 34, 17\])
- path(15, 8, 80, \[15, 46, 23, 70, 35, 106, 53, 160, 80\])
- path(19, 7, 34, \[19, 58, 29, 88, 44, 22, 11, 34\])
- path(7, 8, 40, \[7, 22, 11, 34, 17, 52, 26, 13, 40\])
- path(14, 9, 40, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])
- path(9, 8, 52, \[9, 28, 14, 7, 22, 11, 34, 17, 52\])
- path(18, 9, 52, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\])
- path(20, 7, 1, \[20, 10, 5, 16, 8, 4, 2, 1\])
- path(3, 7, 1, \[3, 10, 5, 16, 8, 4, 2, 1\])
- path(6, 8, 1, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- path(17, 7, 5, \[17, 52, 26, 13, 40, 20, 10, 5\])
- path(12, 8, 2, \[12, 6, 3, 10, 5, 16, 8, 4, 2\])
- path(13, 7, 4, \[13, 40, 20, 10, 5, 16, 8, 4\])
- path(11, 8, 10, \[11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(15, 9, 40, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\])
- path(19, 8, 17, \[19, 58, 29, 88, 44, 22, 11, 34, 17\])
- path(7, 9, 20, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- path(14, 10, 20, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- path(9, 9, 26, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])
- path(18, 10, 26, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])
- path(17, 8, 16, \[17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(19, 9, 52, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\])
- path(12, 9, 1, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- path(13, 8, 2, \[13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(11, 9, 5, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(15, 10, 20, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\])
- path(7, 10, 10, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(14, 11, 10, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(9, 10, 13, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])
- path(18, 11, 13, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])
- path(17, 9, 8, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(19, 10, 26, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\])
- path(11, 10, 16, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(9, 11, 40, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])
- path(18, 12, 40, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])
- path(13, 9, 1, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(15, 11, 10, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\])
- path(7, 11, 5, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(14, 12, 5, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(17, 10, 4, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(19, 11, 13, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\])
- path(11, 11, 8, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(9, 12, 20, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- path(18, 13, 20, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- path(7, 12, 16, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(14, 13, 16, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(19, 12, 40, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\])
- path(15, 12, 5, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\])
- path(17, 11, 2, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(11, 12, 4, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(9, 13, 10, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(18, 14, 10, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(7, 13, 8, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(14, 14, 8, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(19, 13, 20, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\])
- path(15, 13, 16, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\])
- path(17, 12, 1, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(11, 13, 2, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(9, 14, 5, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(18, 15, 5, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(7, 14, 4, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(14, 15, 4, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(19, 14, 10, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])
- path(15, 14, 8, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])
- path(9, 15, 16, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(18, 16, 16, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(11, 14, 1, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(7, 15, 2, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(14, 16, 2, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(19, 15, 5, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])
- path(15, 15, 4, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])
- path(9, 16, 8, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(18, 17, 8, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(19, 16, 16, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])
- path(7, 16, 1, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(14, 17, 1, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(15, 16, 2, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(9, 17, 4, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(18, 18, 4, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(19, 17, 8, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])
- path(15, 17, 1, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(9, 18, 2, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(18, 19, 2, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(19, 18, 4, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])
- path(9, 19, 1, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(18, 20, 1, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- path(19, 19, 2, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])
- path(19, 20, 1, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:compare(gt, 1, 1)

No.

### md:order(1, 1, ?M)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?N)

- md:srl\_compare(1, 1, "=")

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:compare(gt, 2, 1)

Yes.

### md:order(2, 1, ?O)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?P)

- md:srl\_compare(2, 1, "\>")

### md:compare(eq, md:native(`mod(2, 2)`, \[2\]), 0)

Yes.

### md:eval(md:native(`mod(2, 2)`, \[2\]), ?Q)

- md:eval(md:native(`mod(2, 2)`, \[2\]), 0)

### md:all\_native(\[2\])

Yes.

### md:order(0, 0, ?R)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?S)

- md:srl\_compare(0, 0, "=")

### md:number(0)

Yes.

### md:is(?T, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?U)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(25)

Yes.

### md:number(25)

Yes.

### md:compare(le, 1, 25)

Yes.

### md:order(1, 25, ?V)

- md:order(1, 25, "\<")

### md:srl\_compare(1, 25, ?W)

- md:srl\_compare(1, 25, "\<")

### md:is(?X, `div(2, 2)`)

- md:is(1, `div(2, 2)`)

### md:eval(`div(2, 2)`, ?Y)

- md:eval(`div(2, 2)`, 1)

### md:eval\_args(\[2, 2\], ?Z)

- md:eval\_args(\[2, 2\], \[2, 2\])

### md:apply(div, \[2, 2\], ?A1)

- md:apply(div, \[2, 2\], 1)

### md:calculate(div, \[2, 2\], ?B1)

- md:calculate(div, \[2, 2\], 1)

### md:srl\_calculate(div, `decimal(2, 0)`, `decimal(2, 0)`, `decimal(C1, D1)`)

- md:srl\_calculate(div, `decimal(2, 0)`, `decimal(2, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_places(1, 1, ?E1)

- md:srl\_decimal\_places(1, 1, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?F1, ?G1)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?H1, ?I1)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?J1, ?K1)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?L1, ?M1)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 1, 1, 0, 0, ?N1)

- md:srl\_decimal\_precision(1, 1, 1, 0, 0, 0)

### md:srl\_decimal\_round(1, 0, 1, ?O1)

- md:srl\_decimal\_round(1, 0, 1, 1)

### md:srl\_decimal\_round\_(-1, 1, ?P1)

- md:srl\_decimal\_round\_(-1, 1, 1)

### md:srl\_decimal\_quotient\_sign(2, 2, 1, ?Q1)

- md:srl\_decimal\_quotient\_sign(2, 2, 1, 1)

### md:srl\_float\_operand(`decimal(2, 0)`)

No.

### md:shortest(1, 0, ?R1)

- md:shortest(1, 0, 1)

### md:join(\[`all([2])`, `one(1)`\], ?S1)

- md:join(\[`all([2])`, `one(1)`\], \[2, 1\])

### md:list(\[2\])

Yes.

### md:join(\[`one(1)`\], ?T1)

- md:join(\[`one(1)`\], \[1\])

### md:join("\[\]", ?U1)

- md:join("\[\]", "\[\]")

### md:append(\[2\], \[1\], ?V1)

- md:append(\[2\], \[1\], \[2, 1\])

### md:append("\[\]", \[1\], ?W1)

- md:append("\[\]", \[1\], \[1\])

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:compare(gt, 3, 1)

Yes.

### md:order(3, 1, ?X1)

- md:order(3, 1, "\>")

### md:srl\_compare(3, 1, ?Y1)

- md:srl\_compare(3, 1, "\>")

### md:compare(eq, md:native(`mod(3, 2)`, \[3\]), 0)

No.

### md:eval(md:native(`mod(3, 2)`, \[3\]), ?Z1)

- md:eval(md:native(`mod(3, 2)`, \[3\]), 1)

### md:all\_native(\[3\])

Yes.

### md:order(1, 0, ?A2)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?B2)

- md:srl\_compare(1, 0, "\>")

### md:ordered(4)

Yes.

### md:number(4)

Yes.

### md:compare(gt, 4, 1)

Yes.

### md:order(4, 1, ?C2)

- md:order(4, 1, "\>")

### md:srl\_compare(4, 1, ?D2)

- md:srl\_compare(4, 1, "\>")

### md:compare(eq, md:native(`mod(4, 2)`, \[4\]), 0)

Yes.

### md:eval(md:native(`mod(4, 2)`, \[4\]), ?E2)

- md:eval(md:native(`mod(4, 2)`, \[4\]), 0)

### md:all\_native(\[4\])

Yes.

### md:is(?X, `div(4, 2)`)

- md:is(2, `div(4, 2)`)

### md:eval(`div(4, 2)`, ?F2)

- md:eval(`div(4, 2)`, 2)

### md:eval\_args(\[4, 2\], ?G2)

- md:eval\_args(\[4, 2\], \[4, 2\])

### md:apply(div, \[4, 2\], ?H2)

- md:apply(div, \[4, 2\], 2)

### md:calculate(div, \[4, 2\], ?I2)

- md:calculate(div, \[4, 2\], 2)

### md:srl\_calculate(div, `decimal(4, 0)`, `decimal(2, 0)`, `decimal(J2, K2)`)

- md:srl\_calculate(div, `decimal(4, 0)`, `decimal(2, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?L2)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?M2)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?N2)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?O2)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(4, 2, 2, ?P2)

- md:srl\_decimal\_quotient\_sign(4, 2, 2, 2)

### md:srl\_float\_operand(`decimal(4, 0)`)

No.

### md:shortest(2, 0, ?Q2)

- md:shortest(2, 0, 2)

### md:join(\[`all([4])`, `one(2)`\], ?S1)

- md:join(\[`all([4])`, `one(2)`\], \[4, 2\])

### md:list(\[4\])

Yes.

### md:join(\[`one(2)`\], ?R2)

- md:join(\[`one(2)`\], \[2\])

### md:append(\[4\], \[2\], ?S2)

- md:append(\[4\], \[2\], \[4, 2\])

### md:append("\[\]", \[2\], ?T2)

- md:append("\[\]", \[2\], \[2\])

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:compare(gt, 5, 1)

Yes.

### md:order(5, 1, ?U2)

- md:order(5, 1, "\>")

### md:srl\_compare(5, 1, ?V2)

- md:srl\_compare(5, 1, "\>")

### md:compare(eq, md:native(`mod(5, 2)`, \[5\]), 0)

No.

### md:eval(md:native(`mod(5, 2)`, \[5\]), ?W2)

- md:eval(md:native(`mod(5, 2)`, \[5\]), 1)

### md:all\_native(\[5\])

Yes.

### md:ordered(6)

Yes.

### md:number(6)

Yes.

### md:compare(gt, 6, 1)

Yes.

### md:order(6, 1, ?X2)

- md:order(6, 1, "\>")

### md:srl\_compare(6, 1, ?Y2)

- md:srl\_compare(6, 1, "\>")

### md:compare(eq, md:native(`mod(6, 2)`, \[6\]), 0)

Yes.

### md:eval(md:native(`mod(6, 2)`, \[6\]), ?Z2)

- md:eval(md:native(`mod(6, 2)`, \[6\]), 0)

### md:all\_native(\[6\])

Yes.

### md:is(?X, `div(6, 2)`)

- md:is(3, `div(6, 2)`)

### md:eval(`div(6, 2)`, ?A3)

- md:eval(`div(6, 2)`, 3)

### md:eval\_args(\[6, 2\], ?B3)

- md:eval\_args(\[6, 2\], \[6, 2\])

### md:apply(div, \[6, 2\], ?C3)

- md:apply(div, \[6, 2\], 3)

### md:calculate(div, \[6, 2\], ?D3)

- md:calculate(div, \[6, 2\], 3)

### md:srl\_calculate(div, `decimal(6, 0)`, `decimal(2, 0)`, `decimal(E3, F3)`)

- md:srl\_calculate(div, `decimal(6, 0)`, `decimal(2, 0)`, `decimal(3, 0)`)

### md:srl\_decimal\_places(1, 3, ?G3)

- md:srl\_decimal\_places(1, 3, 0)

### md:srl\_decimal\_precision(1, 3, 1, 0, 0, ?H3)

- md:srl\_decimal\_precision(1, 3, 1, 0, 0, 0)

### md:srl\_decimal\_round(3, 0, 1, ?I3)

- md:srl\_decimal\_round(3, 0, 1, 3)

### md:srl\_decimal\_round\_(-1, 3, ?J3)

- md:srl\_decimal\_round\_(-1, 3, 3)

### md:srl\_decimal\_quotient\_sign(6, 2, 3, ?K3)

- md:srl\_decimal\_quotient\_sign(6, 2, 3, 3)

### md:srl\_float\_operand(`decimal(6, 0)`)

No.

### md:shortest(3, 0, ?L3)

- md:shortest(3, 0, 3)

### md:join(\[`all([6])`, `one(3)`\], ?S1)

- md:join(\[`all([6])`, `one(3)`\], \[6, 3\])

### md:list(\[6\])

Yes.

### md:join(\[`one(3)`\], ?M3)

- md:join(\[`one(3)`\], \[3\])

### md:append(\[6\], \[3\], ?N3)

- md:append(\[6\], \[3\], \[6, 3\])

### md:append("\[\]", \[3\], ?O3)

- md:append("\[\]", \[3\], \[3\])

### md:ordered(7)

Yes.

### md:number(7)

Yes.

### md:compare(gt, 7, 1)

Yes.

### md:order(7, 1, ?P3)

- md:order(7, 1, "\>")

### md:srl\_compare(7, 1, ?Q3)

- md:srl\_compare(7, 1, "\>")

### md:compare(eq, md:native(`mod(7, 2)`, \[7\]), 0)

No.

### md:eval(md:native(`mod(7, 2)`, \[7\]), ?R3)

- md:eval(md:native(`mod(7, 2)`, \[7\]), 1)

### md:all\_native(\[7\])

Yes.

### md:ordered(8)

Yes.

### md:number(8)

Yes.

### md:compare(gt, 8, 1)

Yes.

### md:order(8, 1, ?S3)

- md:order(8, 1, "\>")

### md:srl\_compare(8, 1, ?T3)

- md:srl\_compare(8, 1, "\>")

### md:compare(eq, md:native(`mod(8, 2)`, \[8\]), 0)

Yes.

### md:eval(md:native(`mod(8, 2)`, \[8\]), ?U3)

- md:eval(md:native(`mod(8, 2)`, \[8\]), 0)

### md:all\_native(\[8\])

Yes.

### md:is(?X, `div(8, 2)`)

- md:is(4, `div(8, 2)`)

### md:eval(`div(8, 2)`, ?V3)

- md:eval(`div(8, 2)`, 4)

### md:eval\_args(\[8, 2\], ?W3)

- md:eval\_args(\[8, 2\], \[8, 2\])

### md:apply(div, \[8, 2\], ?X3)

- md:apply(div, \[8, 2\], 4)

### md:calculate(div, \[8, 2\], ?Y3)

- md:calculate(div, \[8, 2\], 4)

### md:srl\_calculate(div, `decimal(8, 0)`, `decimal(2, 0)`, `decimal(Z3, A4)`)

- md:srl\_calculate(div, `decimal(8, 0)`, `decimal(2, 0)`, `decimal(4, 0)`)

### md:srl\_decimal\_places(1, 4, ?B4)

- md:srl\_decimal\_places(1, 4, 0)

### md:srl\_decimal\_precision(1, 4, 1, 0, 0, ?C4)

- md:srl\_decimal\_precision(1, 4, 1, 0, 0, 0)

### md:srl\_decimal\_round(4, 0, 1, ?D4)

- md:srl\_decimal\_round(4, 0, 1, 4)

### md:srl\_decimal\_round\_(-1, 4, ?E4)

- md:srl\_decimal\_round\_(-1, 4, 4)

### md:srl\_decimal\_quotient\_sign(8, 2, 4, ?F4)

- md:srl\_decimal\_quotient\_sign(8, 2, 4, 4)

### md:srl\_float\_operand(`decimal(8, 0)`)

No.

### md:shortest(4, 0, ?G4)

- md:shortest(4, 0, 4)

### md:join(\[`all([8])`, `one(4)`\], ?S1)

- md:join(\[`all([8])`, `one(4)`\], \[8, 4\])

### md:list(\[8\])

Yes.

### md:join(\[`one(4)`\], ?H4)

- md:join(\[`one(4)`\], \[4\])

### md:append(\[8\], \[4\], ?I4)

- md:append(\[8\], \[4\], \[8, 4\])

### md:append("\[\]", \[4\], ?J4)

- md:append("\[\]", \[4\], \[4\])

### md:ordered(9)

Yes.

### md:number(9)

Yes.

### md:compare(gt, 9, 1)

Yes.

### md:order(9, 1, ?K4)

- md:order(9, 1, "\>")

### md:srl\_compare(9, 1, ?L4)

- md:srl\_compare(9, 1, "\>")

### md:compare(eq, md:native(`mod(9, 2)`, \[9\]), 0)

No.

### md:eval(md:native(`mod(9, 2)`, \[9\]), ?M4)

- md:eval(md:native(`mod(9, 2)`, \[9\]), 1)

### md:all\_native(\[9\])

Yes.

### md:ordered(10)

Yes.

### md:number(10)

Yes.

### md:compare(gt, 10, 1)

Yes.

### md:order(10, 1, ?N4)

- md:order(10, 1, "\>")

### md:srl\_compare(10, 1, ?O4)

- md:srl\_compare(10, 1, "\>")

### md:compare(eq, md:native(`mod(10, 2)`, \[10\]), 0)

Yes.

### md:eval(md:native(`mod(10, 2)`, \[10\]), ?P4)

- md:eval(md:native(`mod(10, 2)`, \[10\]), 0)

### md:all\_native(\[10\])

Yes.

### md:is(?X, `div(10, 2)`)

- md:is(5, `div(10, 2)`)

### md:eval(`div(10, 2)`, ?Q4)

- md:eval(`div(10, 2)`, 5)

### md:eval\_args(\[10, 2\], ?R4)

- md:eval\_args(\[10, 2\], \[10, 2\])

### md:apply(div, \[10, 2\], ?S4)

- md:apply(div, \[10, 2\], 5)

### md:calculate(div, \[10, 2\], ?T4)

- md:calculate(div, \[10, 2\], 5)

### md:srl\_calculate(div, `decimal(10, 0)`, `decimal(2, 0)`, `decimal(U4, V4)`)

- md:srl\_calculate(div, `decimal(10, 0)`, `decimal(2, 0)`, `decimal(5, 0)`)

### md:srl\_decimal\_places(1, 5, ?W4)

- md:srl\_decimal\_places(1, 5, 0)

### md:srl\_decimal\_precision(1, 5, 1, 0, 0, ?X4)

- md:srl\_decimal\_precision(1, 5, 1, 0, 0, 0)

### md:srl\_decimal\_round(5, 0, 1, ?Y4)

- md:srl\_decimal\_round(5, 0, 1, 5)

### md:srl\_decimal\_round\_(-1, 5, ?Z4)

- md:srl\_decimal\_round\_(-1, 5, 5)

### md:srl\_decimal\_quotient\_sign(10, 2, 5, ?A5)

- md:srl\_decimal\_quotient\_sign(10, 2, 5, 5)

### md:srl\_float\_operand(`decimal(10, 0)`)

No.

### md:shortest(5, 0, ?B5)

- md:shortest(5, 0, 5)

### md:join(\[`all([10])`, `one(5)`\], ?S1)

- md:join(\[`all([10])`, `one(5)`\], \[10, 5\])

### md:list(\[10\])

Yes.

### md:join(\[`one(5)`\], ?C5)

- md:join(\[`one(5)`\], \[5\])

### md:append(\[10\], \[5\], ?D5)

- md:append(\[10\], \[5\], \[10, 5\])

### md:append("\[\]", \[5\], ?E5)

- md:append("\[\]", \[5\], \[5\])

### md:ordered(11)

Yes.

### md:number(11)

Yes.

### md:compare(gt, 11, 1)

Yes.

### md:order(11, 1, ?F5)

- md:order(11, 1, "\>")

### md:srl\_compare(11, 1, ?G5)

- md:srl\_compare(11, 1, "\>")

### md:compare(eq, md:native(`mod(11, 2)`, \[11\]), 0)

No.

### md:eval(md:native(`mod(11, 2)`, \[11\]), ?H5)

- md:eval(md:native(`mod(11, 2)`, \[11\]), 1)

### md:all\_native(\[11\])

Yes.

### md:ordered(12)

Yes.

### md:number(12)

Yes.

### md:compare(gt, 12, 1)

Yes.

### md:order(12, 1, ?I5)

- md:order(12, 1, "\>")

### md:srl\_compare(12, 1, ?J5)

- md:srl\_compare(12, 1, "\>")

### md:compare(eq, md:native(`mod(12, 2)`, \[12\]), 0)

Yes.

### md:eval(md:native(`mod(12, 2)`, \[12\]), ?K5)

- md:eval(md:native(`mod(12, 2)`, \[12\]), 0)

### md:all\_native(\[12\])

Yes.

### md:is(?X, `div(12, 2)`)

- md:is(6, `div(12, 2)`)

### md:eval(`div(12, 2)`, ?L5)

- md:eval(`div(12, 2)`, 6)

### md:eval\_args(\[12, 2\], ?M5)

- md:eval\_args(\[12, 2\], \[12, 2\])

### md:apply(div, \[12, 2\], ?N5)

- md:apply(div, \[12, 2\], 6)

### md:calculate(div, \[12, 2\], ?O5)

- md:calculate(div, \[12, 2\], 6)

### md:srl\_calculate(div, `decimal(12, 0)`, `decimal(2, 0)`, `decimal(P5, Q5)`)

- md:srl\_calculate(div, `decimal(12, 0)`, `decimal(2, 0)`, `decimal(6, 0)`)

### md:srl\_decimal\_places(1, 6, ?R5)

- md:srl\_decimal\_places(1, 6, 0)

### md:srl\_decimal\_precision(1, 6, 1, 0, 0, ?S5)

- md:srl\_decimal\_precision(1, 6, 1, 0, 0, 0)

### md:srl\_decimal\_round(6, 0, 1, ?T5)

- md:srl\_decimal\_round(6, 0, 1, 6)

### md:srl\_decimal\_round\_(-1, 6, ?U5)

- md:srl\_decimal\_round\_(-1, 6, 6)

### md:srl\_decimal\_quotient\_sign(12, 2, 6, ?V5)

- md:srl\_decimal\_quotient\_sign(12, 2, 6, 6)

### md:srl\_float\_operand(`decimal(12, 0)`)

No.

### md:shortest(6, 0, ?W5)

- md:shortest(6, 0, 6)

### md:join(\[`all([12])`, `one(6)`\], ?S1)

- md:join(\[`all([12])`, `one(6)`\], \[12, 6\])

### md:list(\[12\])

Yes.

### md:join(\[`one(6)`\], ?X5)

- md:join(\[`one(6)`\], \[6\])

### md:append(\[12\], \[6\], ?Y5)

- md:append(\[12\], \[6\], \[12, 6\])

### md:append("\[\]", \[6\], ?Z5)

- md:append("\[\]", \[6\], \[6\])

### md:ordered(13)

Yes.

### md:number(13)

Yes.

### md:compare(gt, 13, 1)

Yes.

### md:order(13, 1, ?A6)

- md:order(13, 1, "\>")

### md:srl\_compare(13, 1, ?B6)

- md:srl\_compare(13, 1, "\>")

### md:compare(eq, md:native(`mod(13, 2)`, \[13\]), 0)

No.

### md:eval(md:native(`mod(13, 2)`, \[13\]), ?C6)

- md:eval(md:native(`mod(13, 2)`, \[13\]), 1)

### md:all\_native(\[13\])

Yes.

### md:ordered(14)

Yes.

### md:number(14)

Yes.

### md:compare(gt, 14, 1)

Yes.

### md:order(14, 1, ?D6)

- md:order(14, 1, "\>")

### md:srl\_compare(14, 1, ?E6)

- md:srl\_compare(14, 1, "\>")

### md:compare(eq, md:native(`mod(14, 2)`, \[14\]), 0)

Yes.

### md:eval(md:native(`mod(14, 2)`, \[14\]), ?F6)

- md:eval(md:native(`mod(14, 2)`, \[14\]), 0)

### md:all\_native(\[14\])

Yes.

### md:is(?X, `div(14, 2)`)

- md:is(7, `div(14, 2)`)

### md:eval(`div(14, 2)`, ?G6)

- md:eval(`div(14, 2)`, 7)

### md:eval\_args(\[14, 2\], ?H6)

- md:eval\_args(\[14, 2\], \[14, 2\])

### md:apply(div, \[14, 2\], ?I6)

- md:apply(div, \[14, 2\], 7)

### md:calculate(div, \[14, 2\], ?J6)

- md:calculate(div, \[14, 2\], 7)

### md:srl\_calculate(div, `decimal(14, 0)`, `decimal(2, 0)`, `decimal(K6, L6)`)

- md:srl\_calculate(div, `decimal(14, 0)`, `decimal(2, 0)`, `decimal(7, 0)`)

### md:srl\_decimal\_places(1, 7, ?M6)

- md:srl\_decimal\_places(1, 7, 0)

### md:srl\_decimal\_precision(1, 7, 1, 0, 0, ?N6)

- md:srl\_decimal\_precision(1, 7, 1, 0, 0, 0)

### md:srl\_decimal\_round(7, 0, 1, ?O6)

- md:srl\_decimal\_round(7, 0, 1, 7)

### md:srl\_decimal\_round\_(-1, 7, ?P6)

- md:srl\_decimal\_round\_(-1, 7, 7)

### md:srl\_decimal\_quotient\_sign(14, 2, 7, ?Q6)

- md:srl\_decimal\_quotient\_sign(14, 2, 7, 7)

### md:srl\_float\_operand(`decimal(14, 0)`)

No.

### md:shortest(7, 0, ?R6)

- md:shortest(7, 0, 7)

### md:join(\[`all([14])`, `one(7)`\], ?S1)

- md:join(\[`all([14])`, `one(7)`\], \[14, 7\])

### md:list(\[14\])

Yes.

### md:join(\[`one(7)`\], ?S6)

- md:join(\[`one(7)`\], \[7\])

### md:append(\[14\], \[7\], ?T6)

- md:append(\[14\], \[7\], \[14, 7\])

### md:append("\[\]", \[7\], ?U6)

- md:append("\[\]", \[7\], \[7\])

### md:ordered(15)

Yes.

### md:number(15)

Yes.

### md:compare(gt, 15, 1)

Yes.

### md:order(15, 1, ?V6)

- md:order(15, 1, "\>")

### md:srl\_compare(15, 1, ?W6)

- md:srl\_compare(15, 1, "\>")

### md:compare(eq, md:native(`mod(15, 2)`, \[15\]), 0)

No.

### md:eval(md:native(`mod(15, 2)`, \[15\]), ?X6)

- md:eval(md:native(`mod(15, 2)`, \[15\]), 1)

### md:all\_native(\[15\])

Yes.

### md:ordered(16)

Yes.

### md:number(16)

Yes.

### md:compare(gt, 16, 1)

Yes.

### md:order(16, 1, ?Y6)

- md:order(16, 1, "\>")

### md:srl\_compare(16, 1, ?Z6)

- md:srl\_compare(16, 1, "\>")

### md:compare(eq, md:native(`mod(16, 2)`, \[16\]), 0)

Yes.

### md:eval(md:native(`mod(16, 2)`, \[16\]), ?A7)

- md:eval(md:native(`mod(16, 2)`, \[16\]), 0)

### md:all\_native(\[16\])

Yes.

### md:is(?X, `div(16, 2)`)

- md:is(8, `div(16, 2)`)

### md:eval(`div(16, 2)`, ?B7)

- md:eval(`div(16, 2)`, 8)

### md:eval\_args(\[16, 2\], ?C7)

- md:eval\_args(\[16, 2\], \[16, 2\])

### md:apply(div, \[16, 2\], ?D7)

- md:apply(div, \[16, 2\], 8)

### md:calculate(div, \[16, 2\], ?E7)

- md:calculate(div, \[16, 2\], 8)

### md:srl\_calculate(div, `decimal(16, 0)`, `decimal(2, 0)`, `decimal(F7, G7)`)

- md:srl\_calculate(div, `decimal(16, 0)`, `decimal(2, 0)`, `decimal(8, 0)`)

### md:srl\_decimal\_places(1, 8, ?H7)

- md:srl\_decimal\_places(1, 8, 0)

### md:srl\_decimal\_precision(1, 8, 1, 0, 0, ?I7)

- md:srl\_decimal\_precision(1, 8, 1, 0, 0, 0)

### md:srl\_decimal\_round(8, 0, 1, ?J7)

- md:srl\_decimal\_round(8, 0, 1, 8)

### md:srl\_decimal\_round\_(-1, 8, ?K7)

- md:srl\_decimal\_round\_(-1, 8, 8)

### md:srl\_decimal\_quotient\_sign(16, 2, 8, ?L7)

- md:srl\_decimal\_quotient\_sign(16, 2, 8, 8)

### md:srl\_float\_operand(`decimal(16, 0)`)

No.

### md:shortest(8, 0, ?M7)

- md:shortest(8, 0, 8)

### md:join(\[`all([16])`, `one(8)`\], ?S1)

- md:join(\[`all([16])`, `one(8)`\], \[16, 8\])

### md:list(\[16\])

Yes.

### md:join(\[`one(8)`\], ?N7)

- md:join(\[`one(8)`\], \[8\])

### md:append(\[16\], \[8\], ?O7)

- md:append(\[16\], \[8\], \[16, 8\])

### md:append("\[\]", \[8\], ?P7)

- md:append("\[\]", \[8\], \[8\])

### md:ordered(17)

Yes.

### md:number(17)

Yes.

### md:compare(gt, 17, 1)

Yes.

### md:order(17, 1, ?Q7)

- md:order(17, 1, "\>")

### md:srl\_compare(17, 1, ?R7)

- md:srl\_compare(17, 1, "\>")

### md:compare(eq, md:native(`mod(17, 2)`, \[17\]), 0)

No.

### md:eval(md:native(`mod(17, 2)`, \[17\]), ?S7)

- md:eval(md:native(`mod(17, 2)`, \[17\]), 1)

### md:all\_native(\[17\])

Yes.

### md:ordered(18)

Yes.

### md:number(18)

Yes.

### md:compare(gt, 18, 1)

Yes.

### md:order(18, 1, ?T7)

- md:order(18, 1, "\>")

### md:srl\_compare(18, 1, ?U7)

- md:srl\_compare(18, 1, "\>")

### md:compare(eq, md:native(`mod(18, 2)`, \[18\]), 0)

Yes.

### md:eval(md:native(`mod(18, 2)`, \[18\]), ?V7)

- md:eval(md:native(`mod(18, 2)`, \[18\]), 0)

### md:all\_native(\[18\])

Yes.

### md:is(?X, `div(18, 2)`)

- md:is(9, `div(18, 2)`)

### md:eval(`div(18, 2)`, ?W7)

- md:eval(`div(18, 2)`, 9)

### md:eval\_args(\[18, 2\], ?X7)

- md:eval\_args(\[18, 2\], \[18, 2\])

### md:apply(div, \[18, 2\], ?Y7)

- md:apply(div, \[18, 2\], 9)

### md:calculate(div, \[18, 2\], ?Z7)

- md:calculate(div, \[18, 2\], 9)

### md:srl\_calculate(div, `decimal(18, 0)`, `decimal(2, 0)`, `decimal(A8, B8)`)

- md:srl\_calculate(div, `decimal(18, 0)`, `decimal(2, 0)`, `decimal(9, 0)`)

### md:srl\_decimal\_places(1, 9, ?C8)

- md:srl\_decimal\_places(1, 9, 0)

### md:srl\_decimal\_precision(1, 9, 1, 0, 0, ?D8)

- md:srl\_decimal\_precision(1, 9, 1, 0, 0, 0)

### md:srl\_decimal\_round(9, 0, 1, ?E8)

- md:srl\_decimal\_round(9, 0, 1, 9)

### md:srl\_decimal\_round\_(-1, 9, ?F8)

- md:srl\_decimal\_round\_(-1, 9, 9)

### md:srl\_decimal\_quotient\_sign(18, 2, 9, ?G8)

- md:srl\_decimal\_quotient\_sign(18, 2, 9, 9)

### md:srl\_float\_operand(`decimal(18, 0)`)

No.

### md:shortest(9, 0, ?H8)

- md:shortest(9, 0, 9)

### md:join(\[`all([18])`, `one(9)`\], ?S1)

- md:join(\[`all([18])`, `one(9)`\], \[18, 9\])

### md:list(\[18\])

Yes.

### md:join(\[`one(9)`\], ?I8)

- md:join(\[`one(9)`\], \[9\])

### md:append(\[18\], \[9\], ?J8)

- md:append(\[18\], \[9\], \[18, 9\])

### md:append("\[\]", \[9\], ?K8)

- md:append("\[\]", \[9\], \[9\])

### md:ordered(19)

Yes.

### md:number(19)

Yes.

### md:compare(gt, 19, 1)

Yes.

### md:order(19, 1, ?L8)

- md:order(19, 1, "\>")

### md:srl\_compare(19, 1, ?M8)

- md:srl\_compare(19, 1, "\>")

### md:compare(eq, md:native(`mod(19, 2)`, \[19\]), 0)

No.

### md:eval(md:native(`mod(19, 2)`, \[19\]), ?N8)

- md:eval(md:native(`mod(19, 2)`, \[19\]), 1)

### md:all\_native(\[19\])

Yes.

### md:ordered(20)

Yes.

### md:number(20)

Yes.

### md:compare(gt, 20, 1)

Yes.

### md:order(20, 1, ?O8)

- md:order(20, 1, "\>")

### md:srl\_compare(20, 1, ?P8)

- md:srl\_compare(20, 1, "\>")

### md:compare(eq, md:native(`mod(20, 2)`, \[20\]), 0)

Yes.

### md:eval(md:native(`mod(20, 2)`, \[20\]), ?Q8)

- md:eval(md:native(`mod(20, 2)`, \[20\]), 0)

### md:all\_native(\[20\])

Yes.

### md:is(?X, `div(20, 2)`)

- md:is(10, `div(20, 2)`)

### md:eval(`div(20, 2)`, ?R8)

- md:eval(`div(20, 2)`, 10)

### md:eval\_args(\[20, 2\], ?S8)

- md:eval\_args(\[20, 2\], \[20, 2\])

### md:apply(div, \[20, 2\], ?T8)

- md:apply(div, \[20, 2\], 10)

### md:calculate(div, \[20, 2\], ?U8)

- md:calculate(div, \[20, 2\], 10)

### md:srl\_calculate(div, `decimal(20, 0)`, `decimal(2, 0)`, `decimal(V8, W8)`)

- md:srl\_calculate(div, `decimal(20, 0)`, `decimal(2, 0)`, `decimal(10, 0)`)

### md:srl\_decimal\_places(1, 10, ?X8)

- md:srl\_decimal\_places(1, 10, 0)

### md:srl\_decimal\_precision(1, 10, 1, 0, 0, ?Y8)

- md:srl\_decimal\_precision(1, 10, 1, 0, 0, 0)

### md:srl\_decimal\_round(10, 0, 1, ?Z8)

- md:srl\_decimal\_round(10, 0, 1, 10)

### md:srl\_decimal\_round\_(-1, 10, ?A9)

- md:srl\_decimal\_round\_(-1, 10, 10)

### md:srl\_decimal\_quotient\_sign(20, 2, 10, ?B9)

- md:srl\_decimal\_quotient\_sign(20, 2, 10, 10)

### md:srl\_float\_operand(`decimal(20, 0)`)

No.

### md:shortest(10, 0, ?C9)

- md:shortest(10, 0, 10)

### md:join(\[`all([20])`, `one(10)`\], ?S1)

- md:join(\[`all([20])`, `one(10)`\], \[20, 10\])

### md:list(\[20\])

Yes.

### md:join(\[`one(10)`\], ?D9)

- md:join(\[`one(10)`\], \[10\])

### md:append(\[20\], \[10\], ?E9)

- md:append(\[20\], \[10\], \[20, 10\])

### md:append("\[\]", \[10\], ?F9)

- md:append("\[\]", \[10\], \[10\])

### md:is(?T, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?G9)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 25)

Yes.

### md:order(2, 25, ?H9)

- md:order(2, 25, "\<")

### md:srl\_compare(2, 25, ?I9)

- md:srl\_compare(2, 25, "\<")

### md:join(\[`all([4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([4, 2])`, `one(1)`\], \[4, 2, 1\])

### md:list(\[4, 2\])

Yes.

### md:append(\[4, 2\], \[1\], ?J9)

- md:append(\[4, 2\], \[1\], \[4, 2, 1\])

### md:join(\[`all([8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([8, 4])`, `one(2)`\], \[8, 4, 2\])

### md:list(\[8, 4\])

Yes.

### md:append(\[8, 4\], \[2\], ?K9)

- md:append(\[8, 4\], \[2\], \[8, 4, 2\])

### md:join(\[`all([12, 6])`, `one(3)`\], ?S1)

- md:join(\[`all([12, 6])`, `one(3)`\], \[12, 6, 3\])

### md:list(\[12, 6\])

Yes.

### md:append(\[12, 6\], \[3\], ?L9)

- md:append(\[12, 6\], \[3\], \[12, 6, 3\])

### md:join(\[`all([16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([16, 8])`, `one(4)`\], \[16, 8, 4\])

### md:list(\[16, 8\])

Yes.

### md:append(\[16, 8\], \[4\], ?M9)

- md:append(\[16, 8\], \[4\], \[16, 8, 4\])

### md:join(\[`all([20, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([20, 10])`, `one(5)`\], \[20, 10, 5\])

### md:list(\[20, 10\])

Yes.

### md:append(\[20, 10\], \[5\], ?N9)

- md:append(\[20, 10\], \[5\], \[20, 10, 5\])

### md:join(\[`all([3, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([3, 10])`, `one(5)`\], \[3, 10, 5\])

### md:list(\[3, 10\])

Yes.

### md:append(\[3, 10\], \[5\], ?O9)

- md:append(\[3, 10\], \[5\], \[3, 10, 5\])

### md:join(\[`all([5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([5, 16])`, `one(8)`\], \[5, 16, 8\])

### md:list(\[5, 16\])

Yes.

### md:append(\[5, 16\], \[8\], ?P9)

- md:append(\[5, 16\], \[8\], \[5, 16, 8\])

### md:ordered(22)

Yes.

### md:number(22)

Yes.

### md:compare(gt, 22, 1)

Yes.

### md:order(22, 1, ?Q9)

- md:order(22, 1, "\>")

### md:srl\_compare(22, 1, ?R9)

- md:srl\_compare(22, 1, "\>")

### md:compare(eq, md:native(`mod(22, 2)`, \[22\]), 0)

Yes.

### md:eval(md:native(`mod(22, 2)`, \[22\]), ?S9)

- md:eval(md:native(`mod(22, 2)`, \[22\]), 0)

### md:all\_native(\[22\])

Yes.

### md:is(?X, `div(22, 2)`)

- md:is(11, `div(22, 2)`)

### md:eval(`div(22, 2)`, ?T9)

- md:eval(`div(22, 2)`, 11)

### md:eval\_args(\[22, 2\], ?U9)

- md:eval\_args(\[22, 2\], \[22, 2\])

### md:apply(div, \[22, 2\], ?V9)

- md:apply(div, \[22, 2\], 11)

### md:calculate(div, \[22, 2\], ?W9)

- md:calculate(div, \[22, 2\], 11)

### md:srl\_calculate(div, `decimal(22, 0)`, `decimal(2, 0)`, `decimal(X9, Y9)`)

- md:srl\_calculate(div, `decimal(22, 0)`, `decimal(2, 0)`, `decimal(11, 0)`)

### md:srl\_decimal\_places(1, 11, ?Z9)

- md:srl\_decimal\_places(1, 11, 0)

### md:srl\_decimal\_precision(1, 11, 1, 0, 0, ?A10)

- md:srl\_decimal\_precision(1, 11, 1, 0, 0, 0)

### md:srl\_decimal\_round(11, 0, 1, ?B10)

- md:srl\_decimal\_round(11, 0, 1, 11)

### md:srl\_decimal\_round\_(-1, 11, ?C10)

- md:srl\_decimal\_round\_(-1, 11, 11)

### md:srl\_decimal\_quotient\_sign(22, 2, 11, ?D10)

- md:srl\_decimal\_quotient\_sign(22, 2, 11, 11)

### md:srl\_float\_operand(`decimal(22, 0)`)

No.

### md:shortest(11, 0, ?E10)

- md:shortest(11, 0, 11)

### md:join(\[`all([7, 22])`, `one(11)`\], ?S1)

- md:join(\[`all([7, 22])`, `one(11)`\], \[7, 22, 11\])

### md:list(\[7, 22\])

Yes.

### md:join(\[`one(11)`\], ?F10)

- md:join(\[`one(11)`\], \[11\])

### md:append(\[7, 22\], \[11\], ?G10)

- md:append(\[7, 22\], \[11\], \[7, 22, 11\])

### md:append(\[22\], \[11\], ?H10)

- md:append(\[22\], \[11\], \[22, 11\])

### md:append("\[\]", \[11\], ?I10)

- md:append("\[\]", \[11\], \[11\])

### md:ordered(28)

Yes.

### md:number(28)

Yes.

### md:compare(gt, 28, 1)

Yes.

### md:order(28, 1, ?J10)

- md:order(28, 1, "\>")

### md:srl\_compare(28, 1, ?K10)

- md:srl\_compare(28, 1, "\>")

### md:compare(eq, md:native(`mod(28, 2)`, \[28\]), 0)

Yes.

### md:eval(md:native(`mod(28, 2)`, \[28\]), ?L10)

- md:eval(md:native(`mod(28, 2)`, \[28\]), 0)

### md:all\_native(\[28\])

Yes.

### md:is(?X, `div(28, 2)`)

- md:is(14, `div(28, 2)`)

### md:eval(`div(28, 2)`, ?M10)

- md:eval(`div(28, 2)`, 14)

### md:eval\_args(\[28, 2\], ?N10)

- md:eval\_args(\[28, 2\], \[28, 2\])

### md:apply(div, \[28, 2\], ?O10)

- md:apply(div, \[28, 2\], 14)

### md:calculate(div, \[28, 2\], ?P10)

- md:calculate(div, \[28, 2\], 14)

### md:srl\_calculate(div, `decimal(28, 0)`, `decimal(2, 0)`, `decimal(Q10, R10)`)

- md:srl\_calculate(div, `decimal(28, 0)`, `decimal(2, 0)`, `decimal(14, 0)`)

### md:srl\_decimal\_places(1, 14, ?S10)

- md:srl\_decimal\_places(1, 14, 0)

### md:srl\_decimal\_precision(1, 14, 1, 0, 0, ?T10)

- md:srl\_decimal\_precision(1, 14, 1, 0, 0, 0)

### md:srl\_decimal\_round(14, 0, 1, ?U10)

- md:srl\_decimal\_round(14, 0, 1, 14)

### md:srl\_decimal\_round\_(-1, 14, ?V10)

- md:srl\_decimal\_round\_(-1, 14, 14)

### md:srl\_decimal\_quotient\_sign(28, 2, 14, ?W10)

- md:srl\_decimal\_quotient\_sign(28, 2, 14, 14)

### md:srl\_float\_operand(`decimal(28, 0)`)

No.

### md:shortest(14, 0, ?X10)

- md:shortest(14, 0, 14)

### md:join(\[`all([9, 28])`, `one(14)`\], ?S1)

- md:join(\[`all([9, 28])`, `one(14)`\], \[9, 28, 14\])

### md:list(\[9, 28\])

Yes.

### md:join(\[`one(14)`\], ?Y10)

- md:join(\[`one(14)`\], \[14\])

### md:append(\[9, 28\], \[14\], ?Z10)

- md:append(\[9, 28\], \[14\], \[9, 28, 14\])

### md:append(\[28\], \[14\], ?A11)

- md:append(\[28\], \[14\], \[28, 14\])

### md:append("\[\]", \[14\], ?B11)

- md:append("\[\]", \[14\], \[14\])

### md:ordered(34)

Yes.

### md:number(34)

Yes.

### md:compare(gt, 34, 1)

Yes.

### md:order(34, 1, ?C11)

- md:order(34, 1, "\>")

### md:srl\_compare(34, 1, ?D11)

- md:srl\_compare(34, 1, "\>")

### md:compare(eq, md:native(`mod(34, 2)`, \[34\]), 0)

Yes.

### md:eval(md:native(`mod(34, 2)`, \[34\]), ?E11)

- md:eval(md:native(`mod(34, 2)`, \[34\]), 0)

### md:all\_native(\[34\])

Yes.

### md:is(?X, `div(34, 2)`)

- md:is(17, `div(34, 2)`)

### md:eval(`div(34, 2)`, ?F11)

- md:eval(`div(34, 2)`, 17)

### md:eval\_args(\[34, 2\], ?G11)

- md:eval\_args(\[34, 2\], \[34, 2\])

### md:apply(div, \[34, 2\], ?H11)

- md:apply(div, \[34, 2\], 17)

### md:calculate(div, \[34, 2\], ?I11)

- md:calculate(div, \[34, 2\], 17)

### md:srl\_calculate(div, `decimal(34, 0)`, `decimal(2, 0)`, `decimal(J11, K11)`)

- md:srl\_calculate(div, `decimal(34, 0)`, `decimal(2, 0)`, `decimal(17, 0)`)

### md:srl\_decimal\_places(1, 17, ?L11)

- md:srl\_decimal\_places(1, 17, 0)

### md:srl\_decimal\_precision(1, 17, 1, 0, 0, ?M11)

- md:srl\_decimal\_precision(1, 17, 1, 0, 0, 0)

### md:srl\_decimal\_round(17, 0, 1, ?N11)

- md:srl\_decimal\_round(17, 0, 1, 17)

### md:srl\_decimal\_round\_(-1, 17, ?O11)

- md:srl\_decimal\_round\_(-1, 17, 17)

### md:srl\_decimal\_quotient\_sign(34, 2, 17, ?P11)

- md:srl\_decimal\_quotient\_sign(34, 2, 17, 17)

### md:srl\_float\_operand(`decimal(34, 0)`)

No.

### md:shortest(17, 0, ?Q11)

- md:shortest(17, 0, 17)

### md:join(\[`all([11, 34])`, `one(17)`\], ?S1)

- md:join(\[`all([11, 34])`, `one(17)`\], \[11, 34, 17\])

### md:list(\[11, 34\])

Yes.

### md:join(\[`one(17)`\], ?R11)

- md:join(\[`one(17)`\], \[17\])

### md:append(\[11, 34\], \[17\], ?S11)

- md:append(\[11, 34\], \[17\], \[11, 34, 17\])

### md:append(\[34\], \[17\], ?T11)

- md:append(\[34\], \[17\], \[34, 17\])

### md:append("\[\]", \[17\], ?U11)

- md:append("\[\]", \[17\], \[17\])

### md:ordered(40)

Yes.

### md:number(40)

Yes.

### md:compare(gt, 40, 1)

Yes.

### md:order(40, 1, ?V11)

- md:order(40, 1, "\>")

### md:srl\_compare(40, 1, ?W11)

- md:srl\_compare(40, 1, "\>")

### md:compare(eq, md:native(`mod(40, 2)`, \[40\]), 0)

Yes.

### md:eval(md:native(`mod(40, 2)`, \[40\]), ?X11)

- md:eval(md:native(`mod(40, 2)`, \[40\]), 0)

### md:all\_native(\[40\])

Yes.

### md:is(?X, `div(40, 2)`)

- md:is(20, `div(40, 2)`)

### md:eval(`div(40, 2)`, ?Y11)

- md:eval(`div(40, 2)`, 20)

### md:eval\_args(\[40, 2\], ?Z11)

- md:eval\_args(\[40, 2\], \[40, 2\])

### md:apply(div, \[40, 2\], ?A12)

- md:apply(div, \[40, 2\], 20)

### md:calculate(div, \[40, 2\], ?B12)

- md:calculate(div, \[40, 2\], 20)

### md:srl\_calculate(div, `decimal(40, 0)`, `decimal(2, 0)`, `decimal(C12, D12)`)

- md:srl\_calculate(div, `decimal(40, 0)`, `decimal(2, 0)`, `decimal(20, 0)`)

### md:srl\_decimal\_places(1, 20, ?E12)

- md:srl\_decimal\_places(1, 20, 0)

### md:srl\_decimal\_precision(1, 20, 1, 0, 0, ?F12)

- md:srl\_decimal\_precision(1, 20, 1, 0, 0, 0)

### md:srl\_decimal\_round(20, 0, 1, ?G12)

- md:srl\_decimal\_round(20, 0, 1, 20)

### md:srl\_decimal\_round\_(-1, 20, ?H12)

- md:srl\_decimal\_round\_(-1, 20, 20)

### md:srl\_decimal\_quotient\_sign(40, 2, 20, ?I12)

- md:srl\_decimal\_quotient\_sign(40, 2, 20, 20)

### md:srl\_float\_operand(`decimal(40, 0)`)

No.

### md:shortest(20, 0, ?J12)

- md:shortest(20, 0, 20)

### md:join(\[`all([13, 40])`, `one(20)`\], ?S1)

- md:join(\[`all([13, 40])`, `one(20)`\], \[13, 40, 20\])

### md:list(\[13, 40\])

Yes.

### md:join(\[`one(20)`\], ?K12)

- md:join(\[`one(20)`\], \[20\])

### md:append(\[13, 40\], \[20\], ?L12)

- md:append(\[13, 40\], \[20\], \[13, 40, 20\])

### md:append(\[40\], \[20\], ?M12)

- md:append(\[40\], \[20\], \[40, 20\])

### md:append("\[\]", \[20\], ?N12)

- md:append("\[\]", \[20\], \[20\])

### md:ordered(46)

Yes.

### md:number(46)

Yes.

### md:compare(gt, 46, 1)

Yes.

### md:order(46, 1, ?O12)

- md:order(46, 1, "\>")

### md:srl\_compare(46, 1, ?P12)

- md:srl\_compare(46, 1, "\>")

### md:compare(eq, md:native(`mod(46, 2)`, \[46\]), 0)

Yes.

### md:eval(md:native(`mod(46, 2)`, \[46\]), ?Q12)

- md:eval(md:native(`mod(46, 2)`, \[46\]), 0)

### md:all\_native(\[46\])

Yes.

### md:is(?X, `div(46, 2)`)

- md:is(23, `div(46, 2)`)

### md:eval(`div(46, 2)`, ?R12)

- md:eval(`div(46, 2)`, 23)

### md:eval\_args(\[46, 2\], ?S12)

- md:eval\_args(\[46, 2\], \[46, 2\])

### md:apply(div, \[46, 2\], ?T12)

- md:apply(div, \[46, 2\], 23)

### md:calculate(div, \[46, 2\], ?U12)

- md:calculate(div, \[46, 2\], 23)

### md:srl\_calculate(div, `decimal(46, 0)`, `decimal(2, 0)`, `decimal(V12, W12)`)

- md:srl\_calculate(div, `decimal(46, 0)`, `decimal(2, 0)`, `decimal(23, 0)`)

### md:srl\_decimal\_places(1, 23, ?X12)

- md:srl\_decimal\_places(1, 23, 0)

### md:srl\_decimal\_precision(1, 23, 1, 0, 0, ?Y12)

- md:srl\_decimal\_precision(1, 23, 1, 0, 0, 0)

### md:srl\_decimal\_round(23, 0, 1, ?Z12)

- md:srl\_decimal\_round(23, 0, 1, 23)

### md:srl\_decimal\_round\_(-1, 23, ?A13)

- md:srl\_decimal\_round\_(-1, 23, 23)

### md:srl\_decimal\_quotient\_sign(46, 2, 23, ?B13)

- md:srl\_decimal\_quotient\_sign(46, 2, 23, 23)

### md:srl\_float\_operand(`decimal(46, 0)`)

No.

### md:shortest(23, 0, ?C13)

- md:shortest(23, 0, 23)

### md:join(\[`all([15, 46])`, `one(23)`\], ?S1)

- md:join(\[`all([15, 46])`, `one(23)`\], \[15, 46, 23\])

### md:list(\[15, 46\])

Yes.

### md:join(\[`one(23)`\], ?D13)

- md:join(\[`one(23)`\], \[23\])

### md:append(\[15, 46\], \[23\], ?E13)

- md:append(\[15, 46\], \[23\], \[15, 46, 23\])

### md:append(\[46\], \[23\], ?F13)

- md:append(\[46\], \[23\], \[46, 23\])

### md:append("\[\]", \[23\], ?G13)

- md:append("\[\]", \[23\], \[23\])

### md:ordered(52)

Yes.

### md:number(52)

Yes.

### md:compare(gt, 52, 1)

Yes.

### md:order(52, 1, ?H13)

- md:order(52, 1, "\>")

### md:srl\_compare(52, 1, ?I13)

- md:srl\_compare(52, 1, "\>")

### md:compare(eq, md:native(`mod(52, 2)`, \[52\]), 0)

Yes.

### md:eval(md:native(`mod(52, 2)`, \[52\]), ?J13)

- md:eval(md:native(`mod(52, 2)`, \[52\]), 0)

### md:all\_native(\[52\])

Yes.

### md:is(?X, `div(52, 2)`)

- md:is(26, `div(52, 2)`)

### md:eval(`div(52, 2)`, ?K13)

- md:eval(`div(52, 2)`, 26)

### md:eval\_args(\[52, 2\], ?L13)

- md:eval\_args(\[52, 2\], \[52, 2\])

### md:apply(div, \[52, 2\], ?M13)

- md:apply(div, \[52, 2\], 26)

### md:calculate(div, \[52, 2\], ?N13)

- md:calculate(div, \[52, 2\], 26)

### md:srl\_calculate(div, `decimal(52, 0)`, `decimal(2, 0)`, `decimal(O13, P13)`)

- md:srl\_calculate(div, `decimal(52, 0)`, `decimal(2, 0)`, `decimal(26, 0)`)

### md:srl\_decimal\_places(1, 26, ?Q13)

- md:srl\_decimal\_places(1, 26, 0)

### md:srl\_decimal\_precision(1, 26, 1, 0, 0, ?R13)

- md:srl\_decimal\_precision(1, 26, 1, 0, 0, 0)

### md:srl\_decimal\_round(26, 0, 1, ?S13)

- md:srl\_decimal\_round(26, 0, 1, 26)

### md:srl\_decimal\_round\_(-1, 26, ?T13)

- md:srl\_decimal\_round\_(-1, 26, 26)

### md:srl\_decimal\_quotient\_sign(52, 2, 26, ?U13)

- md:srl\_decimal\_quotient\_sign(52, 2, 26, 26)

### md:srl\_float\_operand(`decimal(52, 0)`)

No.

### md:shortest(26, 0, ?V13)

- md:shortest(26, 0, 26)

### md:join(\[`all([17, 52])`, `one(26)`\], ?S1)

- md:join(\[`all([17, 52])`, `one(26)`\], \[17, 52, 26\])

### md:list(\[17, 52\])

Yes.

### md:join(\[`one(26)`\], ?W13)

- md:join(\[`one(26)`\], \[26\])

### md:append(\[17, 52\], \[26\], ?X13)

- md:append(\[17, 52\], \[26\], \[17, 52, 26\])

### md:append(\[52\], \[26\], ?Y13)

- md:append(\[52\], \[26\], \[52, 26\])

### md:append("\[\]", \[26\], ?Z13)

- md:append("\[\]", \[26\], \[26\])

### md:ordered(58)

Yes.

### md:number(58)

Yes.

### md:compare(gt, 58, 1)

Yes.

### md:order(58, 1, ?A14)

- md:order(58, 1, "\>")

### md:srl\_compare(58, 1, ?B14)

- md:srl\_compare(58, 1, "\>")

### md:compare(eq, md:native(`mod(58, 2)`, \[58\]), 0)

Yes.

### md:eval(md:native(`mod(58, 2)`, \[58\]), ?C14)

- md:eval(md:native(`mod(58, 2)`, \[58\]), 0)

### md:all\_native(\[58\])

Yes.

### md:is(?X, `div(58, 2)`)

- md:is(29, `div(58, 2)`)

### md:eval(`div(58, 2)`, ?D14)

- md:eval(`div(58, 2)`, 29)

### md:eval\_args(\[58, 2\], ?E14)

- md:eval\_args(\[58, 2\], \[58, 2\])

### md:apply(div, \[58, 2\], ?F14)

- md:apply(div, \[58, 2\], 29)

### md:calculate(div, \[58, 2\], ?G14)

- md:calculate(div, \[58, 2\], 29)

### md:srl\_calculate(div, `decimal(58, 0)`, `decimal(2, 0)`, `decimal(H14, I14)`)

- md:srl\_calculate(div, `decimal(58, 0)`, `decimal(2, 0)`, `decimal(29, 0)`)

### md:srl\_decimal\_places(1, 29, ?J14)

- md:srl\_decimal\_places(1, 29, 0)

### md:srl\_decimal\_precision(1, 29, 1, 0, 0, ?K14)

- md:srl\_decimal\_precision(1, 29, 1, 0, 0, 0)

### md:srl\_decimal\_round(29, 0, 1, ?L14)

- md:srl\_decimal\_round(29, 0, 1, 29)

### md:srl\_decimal\_round\_(-1, 29, ?M14)

- md:srl\_decimal\_round\_(-1, 29, 29)

### md:srl\_decimal\_quotient\_sign(58, 2, 29, ?N14)

- md:srl\_decimal\_quotient\_sign(58, 2, 29, 29)

### md:srl\_float\_operand(`decimal(58, 0)`)

No.

### md:shortest(29, 0, ?O14)

- md:shortest(29, 0, 29)

### md:join(\[`all([19, 58])`, `one(29)`\], ?S1)

- md:join(\[`all([19, 58])`, `one(29)`\], \[19, 58, 29\])

### md:list(\[19, 58\])

Yes.

### md:join(\[`one(29)`\], ?P14)

- md:join(\[`one(29)`\], \[29\])

### md:append(\[19, 58\], \[29\], ?Q14)

- md:append(\[19, 58\], \[29\], \[19, 58, 29\])

### md:append(\[58\], \[29\], ?R14)

- md:append(\[58\], \[29\], \[58, 29\])

### md:append("\[\]", \[29\], ?S14)

- md:append("\[\]", \[29\], \[29\])

### md:is(?T, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?T14)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:compare(le, 3, 25)

Yes.

### md:order(3, 25, ?U14)

- md:order(3, 25, "\<")

### md:srl\_compare(3, 25, ?V14)

- md:srl\_compare(3, 25, "\<")

### md:join(\[`all([6, 3, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([6, 3, 10])`, `one(5)`\], \[6, 3, 10, 5\])

### md:list(\[6, 3, 10\])

Yes.

### md:append(\[6, 3, 10\], \[5\], ?W14)

- md:append(\[6, 3, 10\], \[5\], \[6, 3, 10, 5\])

### md:join(\[`all([10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([10, 5, 16])`, `one(8)`\], \[10, 5, 16, 8\])

### md:list(\[10, 5, 16\])

Yes.

### md:append(\[10, 5, 16\], \[8\], ?X14)

- md:append(\[10, 5, 16\], \[8\], \[10, 5, 16, 8\])

### md:join(\[`all([14, 7, 22])`, `one(11)`\], ?S1)

- md:join(\[`all([14, 7, 22])`, `one(11)`\], \[14, 7, 22, 11\])

### md:list(\[14, 7, 22\])

Yes.

### md:append(\[14, 7, 22\], \[11\], ?Y14)

- md:append(\[14, 7, 22\], \[11\], \[14, 7, 22, 11\])

### md:join(\[`all([18, 9, 28])`, `one(14)`\], ?S1)

- md:join(\[`all([18, 9, 28])`, `one(14)`\], \[18, 9, 28, 14\])

### md:list(\[18, 9, 28\])

Yes.

### md:append(\[18, 9, 28\], \[14\], ?Z14)

- md:append(\[18, 9, 28\], \[14\], \[18, 9, 28, 14\])

### md:join(\[`all([8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([8, 4, 2])`, `one(1)`\], \[8, 4, 2, 1\])

### md:list(\[8, 4, 2\])

Yes.

### md:append(\[8, 4, 2\], \[1\], ?A15)

- md:append(\[8, 4, 2\], \[1\], \[8, 4, 2, 1\])

### md:join(\[`all([16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([16, 8, 4])`, `one(2)`\], \[16, 8, 4, 2\])

### md:list(\[16, 8, 4\])

Yes.

### md:append(\[16, 8, 4\], \[2\], ?B15)

- md:append(\[16, 8, 4\], \[2\], \[16, 8, 4, 2\])

### md:join(\[`all([5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([5, 16, 8])`, `one(4)`\], \[5, 16, 8, 4\])

### md:list(\[5, 16, 8\])

Yes.

### md:append(\[5, 16, 8\], \[4\], ?C15)

- md:append(\[5, 16, 8\], \[4\], \[5, 16, 8, 4\])

### md:join(\[`all([9, 28, 14])`, `one(7)`\], ?S1)

- md:join(\[`all([9, 28, 14])`, `one(7)`\], \[9, 28, 14, 7\])

### md:list(\[9, 28, 14\])

Yes.

### md:append(\[9, 28, 14\], \[7\], ?D15)

- md:append(\[9, 28, 14\], \[7\], \[9, 28, 14, 7\])

### md:append(\[28, 14\], \[7\], ?E15)

- md:append(\[28, 14\], \[7\], \[28, 14, 7\])

### md:join(\[`all([13, 40, 20])`, `one(10)`\], ?S1)

- md:join(\[`all([13, 40, 20])`, `one(10)`\], \[13, 40, 20, 10\])

### md:list(\[13, 40, 20\])

Yes.

### md:append(\[13, 40, 20\], \[10\], ?F15)

- md:append(\[13, 40, 20\], \[10\], \[13, 40, 20, 10\])

### md:append(\[40, 20\], \[10\], ?G15)

- md:append(\[40, 20\], \[10\], \[40, 20, 10\])

### md:ordered(23)

Yes.

### md:number(23)

Yes.

### md:compare(gt, 23, 1)

Yes.

### md:order(23, 1, ?H15)

- md:order(23, 1, "\>")

### md:srl\_compare(23, 1, ?I15)

- md:srl\_compare(23, 1, "\>")

### md:compare(eq, md:native(`mod(23, 2)`, \[23\]), 0)

No.

### md:eval(md:native(`mod(23, 2)`, \[23\]), ?J15)

- md:eval(md:native(`mod(23, 2)`, \[23\]), 1)

### md:all\_native(\[23\])

Yes.

### md:ordered(26)

Yes.

### md:number(26)

Yes.

### md:compare(gt, 26, 1)

Yes.

### md:order(26, 1, ?K15)

- md:order(26, 1, "\>")

### md:srl\_compare(26, 1, ?L15)

- md:srl\_compare(26, 1, "\>")

### md:compare(eq, md:native(`mod(26, 2)`, \[26\]), 0)

Yes.

### md:eval(md:native(`mod(26, 2)`, \[26\]), ?M15)

- md:eval(md:native(`mod(26, 2)`, \[26\]), 0)

### md:all\_native(\[26\])

Yes.

### md:is(?X, `div(26, 2)`)

- md:is(13, `div(26, 2)`)

### md:eval(`div(26, 2)`, ?N15)

- md:eval(`div(26, 2)`, 13)

### md:eval\_args(\[26, 2\], ?O15)

- md:eval\_args(\[26, 2\], \[26, 2\])

### md:apply(div, \[26, 2\], ?P15)

- md:apply(div, \[26, 2\], 13)

### md:calculate(div, \[26, 2\], ?Q15)

- md:calculate(div, \[26, 2\], 13)

### md:srl\_calculate(div, `decimal(26, 0)`, `decimal(2, 0)`, `decimal(R15, S15)`)

- md:srl\_calculate(div, `decimal(26, 0)`, `decimal(2, 0)`, `decimal(13, 0)`)

### md:srl\_decimal\_places(1, 13, ?T15)

- md:srl\_decimal\_places(1, 13, 0)

### md:srl\_decimal\_precision(1, 13, 1, 0, 0, ?U15)

- md:srl\_decimal\_precision(1, 13, 1, 0, 0, 0)

### md:srl\_decimal\_round(13, 0, 1, ?V15)

- md:srl\_decimal\_round(13, 0, 1, 13)

### md:srl\_decimal\_round\_(-1, 13, ?W15)

- md:srl\_decimal\_round\_(-1, 13, 13)

### md:srl\_decimal\_quotient\_sign(26, 2, 13, ?X15)

- md:srl\_decimal\_quotient\_sign(26, 2, 13, 13)

### md:srl\_float\_operand(`decimal(26, 0)`)

No.

### md:shortest(13, 0, ?Y15)

- md:shortest(13, 0, 13)

### md:join(\[`all([17, 52, 26])`, `one(13)`\], ?S1)

- md:join(\[`all([17, 52, 26])`, `one(13)`\], \[17, 52, 26, 13\])

### md:list(\[17, 52, 26\])

Yes.

### md:join(\[`one(13)`\], ?Z15)

- md:join(\[`one(13)`\], \[13\])

### md:append(\[17, 52, 26\], \[13\], ?A16)

- md:append(\[17, 52, 26\], \[13\], \[17, 52, 26, 13\])

### md:append(\[52, 26\], \[13\], ?B16)

- md:append(\[52, 26\], \[13\], \[52, 26, 13\])

### md:append(\[26\], \[13\], ?C16)

- md:append(\[26\], \[13\], \[26, 13\])

### md:append("\[\]", \[13\], ?D16)

- md:append("\[\]", \[13\], \[13\])

### md:ordered(29)

Yes.

### md:number(29)

Yes.

### md:compare(gt, 29, 1)

Yes.

### md:order(29, 1, ?E16)

- md:order(29, 1, "\>")

### md:srl\_compare(29, 1, ?F16)

- md:srl\_compare(29, 1, "\>")

### md:compare(eq, md:native(`mod(29, 2)`, \[29\]), 0)

No.

### md:eval(md:native(`mod(29, 2)`, \[29\]), ?G16)

- md:eval(md:native(`mod(29, 2)`, \[29\]), 1)

### md:all\_native(\[29\])

Yes.

### md:is(?T, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?H16)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:compare(le, 4, 25)

Yes.

### md:order(4, 25, ?I16)

- md:order(4, 25, "\<")

### md:srl\_compare(4, 25, ?J16)

- md:srl\_compare(4, 25, "\<")

### md:join(\[`all([10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([10, 5, 16, 8])`, `one(4)`\], \[10, 5, 16, 8, 4\])

### md:list(\[10, 5, 16, 8\])

Yes.

### md:append(\[10, 5, 16, 8\], \[4\], ?K16)

- md:append(\[10, 5, 16, 8\], \[4\], \[10, 5, 16, 8, 4\])

### md:join(\[`all([18, 9, 28, 14])`, `one(7)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14])`, `one(7)`\], \[18, 9, 28, 14, 7\])

### md:list(\[18, 9, 28, 14\])

Yes.

### md:append(\[18, 9, 28, 14\], \[7\], ?L16)

- md:append(\[18, 9, 28, 14\], \[7\], \[18, 9, 28, 14, 7\])

### md:join(\[`all([12, 6, 3, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([12, 6, 3, 10])`, `one(5)`\], \[12, 6, 3, 10, 5\])

### md:list(\[12, 6, 3, 10\])

Yes.

### md:append(\[12, 6, 3, 10\], \[5\], ?M16)

- md:append(\[12, 6, 3, 10\], \[5\], \[12, 6, 3, 10, 5\])

### md:join(\[`all([20, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([20, 10, 5, 16])`, `one(8)`\], \[20, 10, 5, 16, 8\])

### md:list(\[20, 10, 5, 16\])

Yes.

### md:append(\[20, 10, 5, 16\], \[8\], ?N16)

- md:append(\[20, 10, 5, 16\], \[8\], \[20, 10, 5, 16, 8\])

### md:join(\[`all([3, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([3, 10, 5, 16])`, `one(8)`\], \[3, 10, 5, 16, 8\])

### md:list(\[3, 10, 5, 16\])

Yes.

### md:append(\[3, 10, 5, 16\], \[8\], ?O16)

- md:append(\[3, 10, 5, 16\], \[8\], \[3, 10, 5, 16, 8\])

### md:join(\[`all([7, 22, 11, 34])`, `one(17)`\], ?S1)

- md:join(\[`all([7, 22, 11, 34])`, `one(17)`\], \[7, 22, 11, 34, 17\])

### md:list(\[7, 22, 11, 34\])

Yes.

### md:append(\[7, 22, 11, 34\], \[17\], ?P16)

- md:append(\[7, 22, 11, 34\], \[17\], \[7, 22, 11, 34, 17\])

### md:append(\[22, 11, 34\], \[17\], ?Q16)

- md:append(\[22, 11, 34\], \[17\], \[22, 11, 34, 17\])

### md:join(\[`all([11, 34, 17, 52])`, `one(26)`\], ?S1)

- md:join(\[`all([11, 34, 17, 52])`, `one(26)`\], \[11, 34, 17, 52, 26\])

### md:list(\[11, 34, 17, 52\])

Yes.

### md:append(\[11, 34, 17, 52\], \[26\], ?R16)

- md:append(\[11, 34, 17, 52\], \[26\], \[11, 34, 17, 52, 26\])

### md:append(\[34, 17, 52\], \[26\], ?S16)

- md:append(\[34, 17, 52\], \[26\], \[34, 17, 52, 26\])

### md:ordered(70)

Yes.

### md:number(70)

Yes.

### md:compare(gt, 70, 1)

Yes.

### md:order(70, 1, ?T16)

- md:order(70, 1, "\>")

### md:srl\_compare(70, 1, ?U16)

- md:srl\_compare(70, 1, "\>")

### md:compare(eq, md:native(`mod(70, 2)`, \[70\]), 0)

Yes.

### md:eval(md:native(`mod(70, 2)`, \[70\]), ?V16)

- md:eval(md:native(`mod(70, 2)`, \[70\]), 0)

### md:all\_native(\[70\])

Yes.

### md:is(?X, `div(70, 2)`)

- md:is(35, `div(70, 2)`)

### md:eval(`div(70, 2)`, ?W16)

- md:eval(`div(70, 2)`, 35)

### md:eval\_args(\[70, 2\], ?X16)

- md:eval\_args(\[70, 2\], \[70, 2\])

### md:apply(div, \[70, 2\], ?Y16)

- md:apply(div, \[70, 2\], 35)

### md:calculate(div, \[70, 2\], ?Z16)

- md:calculate(div, \[70, 2\], 35)

### md:srl\_calculate(div, `decimal(70, 0)`, `decimal(2, 0)`, `decimal(A17, B17)`)

- md:srl\_calculate(div, `decimal(70, 0)`, `decimal(2, 0)`, `decimal(35, 0)`)

### md:srl\_decimal\_places(1, 35, ?C17)

- md:srl\_decimal\_places(1, 35, 0)

### md:srl\_decimal\_precision(1, 35, 1, 0, 0, ?D17)

- md:srl\_decimal\_precision(1, 35, 1, 0, 0, 0)

### md:srl\_decimal\_round(35, 0, 1, ?E17)

- md:srl\_decimal\_round(35, 0, 1, 35)

### md:srl\_decimal\_round\_(-1, 35, ?F17)

- md:srl\_decimal\_round\_(-1, 35, 35)

### md:srl\_decimal\_quotient\_sign(70, 2, 35, ?G17)

- md:srl\_decimal\_quotient\_sign(70, 2, 35, 35)

### md:srl\_float\_operand(`decimal(70, 0)`)

No.

### md:shortest(35, 0, ?H17)

- md:shortest(35, 0, 35)

### md:join(\[`all([15, 46, 23, 70])`, `one(35)`\], ?S1)

- md:join(\[`all([15, 46, 23, 70])`, `one(35)`\], \[15, 46, 23, 70, 35\])

### md:list(\[15, 46, 23, 70\])

Yes.

### md:join(\[`one(35)`\], ?I17)

- md:join(\[`one(35)`\], \[35\])

### md:append(\[15, 46, 23, 70\], \[35\], ?J17)

- md:append(\[15, 46, 23, 70\], \[35\], \[15, 46, 23, 70, 35\])

### md:append(\[46, 23, 70\], \[35\], ?K17)

- md:append(\[46, 23, 70\], \[35\], \[46, 23, 70, 35\])

### md:append(\[23, 70\], \[35\], ?L17)

- md:append(\[23, 70\], \[35\], \[23, 70, 35\])

### md:append(\[70\], \[35\], ?M17)

- md:append(\[70\], \[35\], \[70, 35\])

### md:append("\[\]", \[35\], ?N17)

- md:append("\[\]", \[35\], \[35\])

### md:ordered(88)

Yes.

### md:number(88)

Yes.

### md:compare(gt, 88, 1)

Yes.

### md:order(88, 1, ?O17)

- md:order(88, 1, "\>")

### md:srl\_compare(88, 1, ?P17)

- md:srl\_compare(88, 1, "\>")

### md:compare(eq, md:native(`mod(88, 2)`, \[88\]), 0)

Yes.

### md:eval(md:native(`mod(88, 2)`, \[88\]), ?Q17)

- md:eval(md:native(`mod(88, 2)`, \[88\]), 0)

### md:all\_native(\[88\])

Yes.

### md:is(?X, `div(88, 2)`)

- md:is(44, `div(88, 2)`)

### md:eval(`div(88, 2)`, ?R17)

- md:eval(`div(88, 2)`, 44)

### md:eval\_args(\[88, 2\], ?S17)

- md:eval\_args(\[88, 2\], \[88, 2\])

### md:apply(div, \[88, 2\], ?T17)

- md:apply(div, \[88, 2\], 44)

### md:calculate(div, \[88, 2\], ?U17)

- md:calculate(div, \[88, 2\], 44)

### md:srl\_calculate(div, `decimal(88, 0)`, `decimal(2, 0)`, `decimal(V17, W17)`)

- md:srl\_calculate(div, `decimal(88, 0)`, `decimal(2, 0)`, `decimal(44, 0)`)

### md:srl\_decimal\_places(1, 44, ?X17)

- md:srl\_decimal\_places(1, 44, 0)

### md:srl\_decimal\_precision(1, 44, 1, 0, 0, ?Y17)

- md:srl\_decimal\_precision(1, 44, 1, 0, 0, 0)

### md:srl\_decimal\_round(44, 0, 1, ?Z17)

- md:srl\_decimal\_round(44, 0, 1, 44)

### md:srl\_decimal\_round\_(-1, 44, ?A18)

- md:srl\_decimal\_round\_(-1, 44, 44)

### md:srl\_decimal\_quotient\_sign(88, 2, 44, ?B18)

- md:srl\_decimal\_quotient\_sign(88, 2, 44, 44)

### md:srl\_float\_operand(`decimal(88, 0)`)

No.

### md:shortest(44, 0, ?C18)

- md:shortest(44, 0, 44)

### md:join(\[`all([19, 58, 29, 88])`, `one(44)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88])`, `one(44)`\], \[19, 58, 29, 88, 44\])

### md:list(\[19, 58, 29, 88\])

Yes.

### md:join(\[`one(44)`\], ?D18)

- md:join(\[`one(44)`\], \[44\])

### md:append(\[19, 58, 29, 88\], \[44\], ?E18)

- md:append(\[19, 58, 29, 88\], \[44\], \[19, 58, 29, 88, 44\])

### md:append(\[58, 29, 88\], \[44\], ?F18)

- md:append(\[58, 29, 88\], \[44\], \[58, 29, 88, 44\])

### md:append(\[29, 88\], \[44\], ?G18)

- md:append(\[29, 88\], \[44\], \[29, 88, 44\])

### md:append(\[88\], \[44\], ?H18)

- md:append(\[88\], \[44\], \[88, 44\])

### md:append("\[\]", \[44\], ?I18)

- md:append("\[\]", \[44\], \[44\])

### md:is(?T, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?J18)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:compare(le, 5, 25)

Yes.

### md:order(5, 25, ?K18)

- md:order(5, 25, "\<")

### md:srl\_compare(5, 25, ?L18)

- md:srl\_compare(5, 25, "\<")

### md:join(\[`all([6, 3, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([6, 3, 10, 5, 16])`, `one(8)`\], \[6, 3, 10, 5, 16, 8\])

### md:list(\[6, 3, 10, 5, 16\])

Yes.

### md:append(\[6, 3, 10, 5, 16\], \[8\], ?M18)

- md:append(\[6, 3, 10, 5, 16\], \[8\], \[6, 3, 10, 5, 16, 8\])

### md:join(\[`all([14, 7, 22, 11, 34])`, `one(17)`\], ?S1)

- md:join(\[`all([14, 7, 22, 11, 34])`, `one(17)`\], \[14, 7, 22, 11, 34, 17\])

### md:list(\[14, 7, 22, 11, 34\])

Yes.

### md:append(\[14, 7, 22, 11, 34\], \[17\], ?N18)

- md:append(\[14, 7, 22, 11, 34\], \[17\], \[14, 7, 22, 11, 34, 17\])

### md:join(\[`all([16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([16, 8, 4, 2])`, `one(1)`\], \[16, 8, 4, 2, 1\])

### md:list(\[16, 8, 4, 2\])

Yes.

### md:append(\[16, 8, 4, 2\], \[1\], ?O18)

- md:append(\[16, 8, 4, 2\], \[1\], \[16, 8, 4, 2, 1\])

### md:join(\[`all([5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([5, 16, 8, 4])`, `one(2)`\], \[5, 16, 8, 4, 2\])

### md:list(\[5, 16, 8, 4\])

Yes.

### md:append(\[5, 16, 8, 4\], \[2\], ?P18)

- md:append(\[5, 16, 8, 4\], \[2\], \[5, 16, 8, 4, 2\])

### md:join(\[`all([13, 40, 20, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([13, 40, 20, 10])`, `one(5)`\], \[13, 40, 20, 10, 5\])

### md:list(\[13, 40, 20, 10\])

Yes.

### md:append(\[13, 40, 20, 10\], \[5\], ?Q18)

- md:append(\[13, 40, 20, 10\], \[5\], \[13, 40, 20, 10, 5\])

### md:append(\[40, 20, 10\], \[5\], ?R18)

- md:append(\[40, 20, 10\], \[5\], \[40, 20, 10, 5\])

### md:join(\[`all([10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([10, 5, 16, 8, 4])`, `one(2)`\], \[10, 5, 16, 8, 4, 2\])

### md:list(\[10, 5, 16, 8, 4\])

Yes.

### md:append(\[10, 5, 16, 8, 4\], \[2\], ?S18)

- md:append(\[10, 5, 16, 8, 4\], \[2\], \[10, 5, 16, 8, 4, 2\])

### md:join(\[`all([20, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([20, 10, 5, 16, 8])`, `one(4)`\], \[20, 10, 5, 16, 8, 4\])

### md:list(\[20, 10, 5, 16, 8\])

Yes.

### md:append(\[20, 10, 5, 16, 8\], \[4\], ?T18)

- md:append(\[20, 10, 5, 16, 8\], \[4\], \[20, 10, 5, 16, 8, 4\])

### md:join(\[`all([3, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([3, 10, 5, 16, 8])`, `one(4)`\], \[3, 10, 5, 16, 8, 4\])

### md:list(\[3, 10, 5, 16, 8\])

Yes.

### md:append(\[3, 10, 5, 16, 8\], \[4\], ?U18)

- md:append(\[3, 10, 5, 16, 8\], \[4\], \[3, 10, 5, 16, 8, 4\])

### md:join(\[`all([11, 34, 17, 52, 26])`, `one(13)`\], ?S1)

- md:join(\[`all([11, 34, 17, 52, 26])`, `one(13)`\], \[11, 34, 17, 52, 26, 13\])

### md:list(\[11, 34, 17, 52, 26\])

Yes.

### md:append(\[11, 34, 17, 52, 26\], \[13\], ?V18)

- md:append(\[11, 34, 17, 52, 26\], \[13\], \[11, 34, 17, 52, 26, 13\])

### md:append(\[34, 17, 52, 26\], \[13\], ?W18)

- md:append(\[34, 17, 52, 26\], \[13\], \[34, 17, 52, 26, 13\])

### md:ordered(35)

Yes.

### md:number(35)

Yes.

### md:compare(gt, 35, 1)

Yes.

### md:order(35, 1, ?X18)

- md:order(35, 1, "\>")

### md:srl\_compare(35, 1, ?Y18)

- md:srl\_compare(35, 1, "\>")

### md:compare(eq, md:native(`mod(35, 2)`, \[35\]), 0)

No.

### md:eval(md:native(`mod(35, 2)`, \[35\]), ?Z18)

- md:eval(md:native(`mod(35, 2)`, \[35\]), 1)

### md:all\_native(\[35\])

Yes.

### md:ordered(44)

Yes.

### md:number(44)

Yes.

### md:compare(gt, 44, 1)

Yes.

### md:order(44, 1, ?A19)

- md:order(44, 1, "\>")

### md:srl\_compare(44, 1, ?B19)

- md:srl\_compare(44, 1, "\>")

### md:compare(eq, md:native(`mod(44, 2)`, \[44\]), 0)

Yes.

### md:eval(md:native(`mod(44, 2)`, \[44\]), ?C19)

- md:eval(md:native(`mod(44, 2)`, \[44\]), 0)

### md:all\_native(\[44\])

Yes.

### md:is(?X, `div(44, 2)`)

- md:is(22, `div(44, 2)`)

### md:eval(`div(44, 2)`, ?D19)

- md:eval(`div(44, 2)`, 22)

### md:eval\_args(\[44, 2\], ?E19)

- md:eval\_args(\[44, 2\], \[44, 2\])

### md:apply(div, \[44, 2\], ?F19)

- md:apply(div, \[44, 2\], 22)

### md:calculate(div, \[44, 2\], ?G19)

- md:calculate(div, \[44, 2\], 22)

### md:srl\_calculate(div, `decimal(44, 0)`, `decimal(2, 0)`, `decimal(H19, I19)`)

- md:srl\_calculate(div, `decimal(44, 0)`, `decimal(2, 0)`, `decimal(22, 0)`)

### md:srl\_decimal\_places(1, 22, ?J19)

- md:srl\_decimal\_places(1, 22, 0)

### md:srl\_decimal\_precision(1, 22, 1, 0, 0, ?K19)

- md:srl\_decimal\_precision(1, 22, 1, 0, 0, 0)

### md:srl\_decimal\_round(22, 0, 1, ?L19)

- md:srl\_decimal\_round(22, 0, 1, 22)

### md:srl\_decimal\_round\_(-1, 22, ?M19)

- md:srl\_decimal\_round\_(-1, 22, 22)

### md:srl\_decimal\_quotient\_sign(44, 2, 22, ?N19)

- md:srl\_decimal\_quotient\_sign(44, 2, 22, 22)

### md:srl\_float\_operand(`decimal(44, 0)`)

No.

### md:shortest(22, 0, ?O19)

- md:shortest(22, 0, 22)

### md:join(\[`all([19, 58, 29, 88, 44])`, `one(22)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44])`, `one(22)`\], \[19, 58, 29, 88, 44, 22\])

### md:list(\[19, 58, 29, 88, 44\])

Yes.

### md:join(\[`one(22)`\], ?P19)

- md:join(\[`one(22)`\], \[22\])

### md:append(\[19, 58, 29, 88, 44\], \[22\], ?Q19)

- md:append(\[19, 58, 29, 88, 44\], \[22\], \[19, 58, 29, 88, 44, 22\])

### md:append(\[58, 29, 88, 44\], \[22\], ?R19)

- md:append(\[58, 29, 88, 44\], \[22\], \[58, 29, 88, 44, 22\])

### md:append(\[29, 88, 44\], \[22\], ?S19)

- md:append(\[29, 88, 44\], \[22\], \[29, 88, 44, 22\])

### md:append(\[88, 44\], \[22\], ?T19)

- md:append(\[88, 44\], \[22\], \[88, 44, 22\])

### md:append(\[44\], \[22\], ?U19)

- md:append(\[44\], \[22\], \[44, 22\])

### md:append("\[\]", \[22\], ?V19)

- md:append("\[\]", \[22\], \[22\])

### md:is(?T, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?W19)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:compare(le, 6, 25)

Yes.

### md:order(6, 25, ?X19)

- md:order(6, 25, "\<")

### md:srl\_compare(6, 25, ?Y19)

- md:srl\_compare(6, 25, "\<")

### md:join(\[`all([6, 3, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([6, 3, 10, 5, 16, 8])`, `one(4)`\], \[6, 3, 10, 5, 16, 8, 4\])

### md:list(\[6, 3, 10, 5, 16, 8\])

Yes.

### md:append(\[6, 3, 10, 5, 16, 8\], \[4\], ?Z19)

- md:append(\[6, 3, 10, 5, 16, 8\], \[4\], \[6, 3, 10, 5, 16, 8, 4\])

### md:join(\[`all([9, 28, 14, 7, 22])`, `one(11)`\], ?S1)

- md:join(\[`all([9, 28, 14, 7, 22])`, `one(11)`\], \[9, 28, 14, 7, 22, 11\])

### md:list(\[9, 28, 14, 7, 22\])

Yes.

### md:append(\[9, 28, 14, 7, 22\], \[11\], ?A20)

- md:append(\[9, 28, 14, 7, 22\], \[11\], \[9, 28, 14, 7, 22, 11\])

### md:append(\[28, 14, 7, 22\], \[11\], ?B20)

- md:append(\[28, 14, 7, 22\], \[11\], \[28, 14, 7, 22, 11\])

### md:join(\[`all([17, 52, 26, 13, 40])`, `one(20)`\], ?S1)

- md:join(\[`all([17, 52, 26, 13, 40])`, `one(20)`\], \[17, 52, 26, 13, 40, 20\])

### md:list(\[17, 52, 26, 13, 40\])

Yes.

### md:append(\[17, 52, 26, 13, 40\], \[20\], ?C20)

- md:append(\[17, 52, 26, 13, 40\], \[20\], \[17, 52, 26, 13, 40, 20\])

### md:append(\[52, 26, 13, 40\], \[20\], ?D20)

- md:append(\[52, 26, 13, 40\], \[20\], \[52, 26, 13, 40, 20\])

### md:append(\[26, 13, 40\], \[20\], ?E20)

- md:append(\[26, 13, 40\], \[20\], \[26, 13, 40, 20\])

### md:join(\[`all([18, 9, 28, 14, 7, 22])`, `one(11)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14, 7, 22])`, `one(11)`\], \[18, 9, 28, 14, 7, 22, 11\])

### md:list(\[18, 9, 28, 14, 7, 22\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22\], \[11\], ?F20)

- md:append(\[18, 9, 28, 14, 7, 22\], \[11\], \[18, 9, 28, 14, 7, 22, 11\])

### md:join(\[`all([12, 6, 3, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([12, 6, 3, 10, 5, 16])`, `one(8)`\], \[12, 6, 3, 10, 5, 16, 8\])

### md:list(\[12, 6, 3, 10, 5, 16\])

Yes.

### md:append(\[12, 6, 3, 10, 5, 16\], \[8\], ?G20)

- md:append(\[12, 6, 3, 10, 5, 16\], \[8\], \[12, 6, 3, 10, 5, 16, 8\])

### md:join(\[`all([7, 22, 11, 34, 17, 52])`, `one(26)`\], ?S1)

- md:join(\[`all([7, 22, 11, 34, 17, 52])`, `one(26)`\], \[7, 22, 11, 34, 17, 52, 26\])

### md:list(\[7, 22, 11, 34, 17, 52\])

Yes.

### md:append(\[7, 22, 11, 34, 17, 52\], \[26\], ?H20)

- md:append(\[7, 22, 11, 34, 17, 52\], \[26\], \[7, 22, 11, 34, 17, 52, 26\])

### md:append(\[22, 11, 34, 17, 52\], \[26\], ?I20)

- md:append(\[22, 11, 34, 17, 52\], \[26\], \[22, 11, 34, 17, 52, 26\])

### md:ordered(106)

Yes.

### md:number(106)

Yes.

### md:compare(gt, 106, 1)

Yes.

### md:order(106, 1, ?J20)

- md:order(106, 1, "\>")

### md:srl\_compare(106, 1, ?K20)

- md:srl\_compare(106, 1, "\>")

### md:compare(eq, md:native(`mod(106, 2)`, \[106\]), 0)

Yes.

### md:eval(md:native(`mod(106, 2)`, \[106\]), ?L20)

- md:eval(md:native(`mod(106, 2)`, \[106\]), 0)

### md:all\_native(\[106\])

Yes.

### md:is(?X, `div(106, 2)`)

- md:is(53, `div(106, 2)`)

### md:eval(`div(106, 2)`, ?M20)

- md:eval(`div(106, 2)`, 53)

### md:eval\_args(\[106, 2\], ?N20)

- md:eval\_args(\[106, 2\], \[106, 2\])

### md:apply(div, \[106, 2\], ?O20)

- md:apply(div, \[106, 2\], 53)

### md:calculate(div, \[106, 2\], ?P20)

- md:calculate(div, \[106, 2\], 53)

### md:srl\_calculate(div, `decimal(106, 0)`, `decimal(2, 0)`, `decimal(Q20, R20)`)

- md:srl\_calculate(div, `decimal(106, 0)`, `decimal(2, 0)`, `decimal(53, 0)`)

### md:srl\_decimal\_places(1, 53, ?S20)

- md:srl\_decimal\_places(1, 53, 0)

### md:srl\_decimal\_precision(1, 53, 1, 0, 0, ?T20)

- md:srl\_decimal\_precision(1, 53, 1, 0, 0, 0)

### md:srl\_decimal\_round(53, 0, 1, ?U20)

- md:srl\_decimal\_round(53, 0, 1, 53)

### md:srl\_decimal\_round\_(-1, 53, ?V20)

- md:srl\_decimal\_round\_(-1, 53, 53)

### md:srl\_decimal\_quotient\_sign(106, 2, 53, ?W20)

- md:srl\_decimal\_quotient\_sign(106, 2, 53, 53)

### md:srl\_float\_operand(`decimal(106, 0)`)

No.

### md:shortest(53, 0, ?X20)

- md:shortest(53, 0, 53)

### md:join(\[`all([15, 46, 23, 70, 35, 106])`, `one(53)`\], ?S1)

- md:join(\[`all([15, 46, 23, 70, 35, 106])`, `one(53)`\], \[15, 46, 23, 70, 35, 106, 53\])

### md:list(\[15, 46, 23, 70, 35, 106\])

Yes.

### md:join(\[`one(53)`\], ?Y20)

- md:join(\[`one(53)`\], \[53\])

### md:append(\[15, 46, 23, 70, 35, 106\], \[53\], ?Z20)

- md:append(\[15, 46, 23, 70, 35, 106\], \[53\], \[15, 46, 23, 70, 35, 106, 53\])

### md:append(\[46, 23, 70, 35, 106\], \[53\], ?A21)

- md:append(\[46, 23, 70, 35, 106\], \[53\], \[46, 23, 70, 35, 106, 53\])

### md:append(\[23, 70, 35, 106\], \[53\], ?B21)

- md:append(\[23, 70, 35, 106\], \[53\], \[23, 70, 35, 106, 53\])

### md:append(\[70, 35, 106\], \[53\], ?C21)

- md:append(\[70, 35, 106\], \[53\], \[70, 35, 106, 53\])

### md:append(\[35, 106\], \[53\], ?D21)

- md:append(\[35, 106\], \[53\], \[35, 106, 53\])

### md:append(\[106\], \[53\], ?E21)

- md:append(\[106\], \[53\], \[106, 53\])

### md:append("\[\]", \[53\], ?F21)

- md:append("\[\]", \[53\], \[53\])

### md:is(?T, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?G21)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:compare(le, 7, 25)

Yes.

### md:order(7, 25, ?H21)

- md:order(7, 25, "\<")

### md:srl\_compare(7, 25, ?I21)

- md:srl\_compare(7, 25, "\<")

### md:join(\[`all([14, 7, 22, 11, 34, 17, 52])`, `one(26)`\], ?S1)

- md:join(\[`all([14, 7, 22, 11, 34, 17, 52])`, `one(26)`\], \[14, 7, 22, 11, 34, 17, 52, 26\])

### md:list(\[14, 7, 22, 11, 34, 17, 52\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17, 52\], \[26\], ?J21)

- md:append(\[14, 7, 22, 11, 34, 17, 52\], \[26\], \[14, 7, 22, 11, 34, 17, 52, 26\])

### md:join(\[`all([5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([5, 16, 8, 4, 2])`, `one(1)`\], \[5, 16, 8, 4, 2, 1\])

### md:list(\[5, 16, 8, 4, 2\])

Yes.

### md:append(\[5, 16, 8, 4, 2\], \[1\], ?K21)

- md:append(\[5, 16, 8, 4, 2\], \[1\], \[5, 16, 8, 4, 2, 1\])

### md:join(\[`all([10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([10, 5, 16, 8, 4, 2])`, `one(1)`\], \[10, 5, 16, 8, 4, 2, 1\])

### md:list(\[10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[10, 5, 16, 8, 4, 2\], \[1\], ?L21)

- md:append(\[10, 5, 16, 8, 4, 2\], \[1\], \[10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([20, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([20, 10, 5, 16, 8, 4])`, `one(2)`\], \[20, 10, 5, 16, 8, 4, 2\])

### md:list(\[20, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[20, 10, 5, 16, 8, 4\], \[2\], ?M21)

- md:append(\[20, 10, 5, 16, 8, 4\], \[2\], \[20, 10, 5, 16, 8, 4, 2\])

### md:join(\[`all([3, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([3, 10, 5, 16, 8, 4])`, `one(2)`\], \[3, 10, 5, 16, 8, 4, 2\])

### md:list(\[3, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[3, 10, 5, 16, 8, 4\], \[2\], ?N21)

- md:append(\[3, 10, 5, 16, 8, 4\], \[2\], \[3, 10, 5, 16, 8, 4, 2\])

### md:join(\[`all([19, 58, 29, 88, 44, 22])`, `one(11)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44, 22])`, `one(11)`\], \[19, 58, 29, 88, 44, 22, 11\])

### md:list(\[19, 58, 29, 88, 44, 22\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22\], \[11\], ?O21)

- md:append(\[19, 58, 29, 88, 44, 22\], \[11\], \[19, 58, 29, 88, 44, 22, 11\])

### md:append(\[58, 29, 88, 44, 22\], \[11\], ?P21)

- md:append(\[58, 29, 88, 44, 22\], \[11\], \[58, 29, 88, 44, 22, 11\])

### md:append(\[29, 88, 44, 22\], \[11\], ?Q21)

- md:append(\[29, 88, 44, 22\], \[11\], \[29, 88, 44, 22, 11\])

### md:append(\[88, 44, 22\], \[11\], ?R21)

- md:append(\[88, 44, 22\], \[11\], \[88, 44, 22, 11\])

### md:append(\[44, 22\], \[11\], ?S21)

- md:append(\[44, 22\], \[11\], \[44, 22, 11\])

### md:join(\[`all([6, 3, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([6, 3, 10, 5, 16, 8, 4])`, `one(2)`\], \[6, 3, 10, 5, 16, 8, 4, 2\])

### md:list(\[6, 3, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[6, 3, 10, 5, 16, 8, 4\], \[2\], ?T21)

- md:append(\[6, 3, 10, 5, 16, 8, 4\], \[2\], \[6, 3, 10, 5, 16, 8, 4, 2\])

### md:join(\[`all([17, 52, 26, 13, 40, 20])`, `one(10)`\], ?S1)

- md:join(\[`all([17, 52, 26, 13, 40, 20])`, `one(10)`\], \[17, 52, 26, 13, 40, 20, 10\])

### md:list(\[17, 52, 26, 13, 40, 20\])

Yes.

### md:append(\[17, 52, 26, 13, 40, 20\], \[10\], ?U21)

- md:append(\[17, 52, 26, 13, 40, 20\], \[10\], \[17, 52, 26, 13, 40, 20, 10\])

### md:append(\[52, 26, 13, 40, 20\], \[10\], ?V21)

- md:append(\[52, 26, 13, 40, 20\], \[10\], \[52, 26, 13, 40, 20, 10\])

### md:append(\[26, 13, 40, 20\], \[10\], ?W21)

- md:append(\[26, 13, 40, 20\], \[10\], \[26, 13, 40, 20, 10\])

### md:join(\[`all([12, 6, 3, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([12, 6, 3, 10, 5, 16, 8])`, `one(4)`\], \[12, 6, 3, 10, 5, 16, 8, 4\])

### md:list(\[12, 6, 3, 10, 5, 16, 8\])

Yes.

### md:append(\[12, 6, 3, 10, 5, 16, 8\], \[4\], ?X21)

- md:append(\[12, 6, 3, 10, 5, 16, 8\], \[4\], \[12, 6, 3, 10, 5, 16, 8, 4\])

### md:join(\[`all([7, 22, 11, 34, 17, 52, 26])`, `one(13)`\], ?S1)

- md:join(\[`all([7, 22, 11, 34, 17, 52, 26])`, `one(13)`\], \[7, 22, 11, 34, 17, 52, 26, 13\])

### md:list(\[7, 22, 11, 34, 17, 52, 26\])

Yes.

### md:append(\[7, 22, 11, 34, 17, 52, 26\], \[13\], ?Y21)

- md:append(\[7, 22, 11, 34, 17, 52, 26\], \[13\], \[7, 22, 11, 34, 17, 52, 26, 13\])

### md:append(\[22, 11, 34, 17, 52, 26\], \[13\], ?Z21)

- md:append(\[22, 11, 34, 17, 52, 26\], \[13\], \[22, 11, 34, 17, 52, 26, 13\])

### md:ordered(53)

Yes.

### md:number(53)

Yes.

### md:compare(gt, 53, 1)

Yes.

### md:order(53, 1, ?A22)

- md:order(53, 1, "\>")

### md:srl\_compare(53, 1, ?B22)

- md:srl\_compare(53, 1, "\>")

### md:compare(eq, md:native(`mod(53, 2)`, \[53\]), 0)

No.

### md:eval(md:native(`mod(53, 2)`, \[53\]), ?C22)

- md:eval(md:native(`mod(53, 2)`, \[53\]), 1)

### md:all\_native(\[53\])

Yes.

### md:is(?T, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?D22)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:compare(le, 8, 25)

Yes.

### md:order(8, 25, ?E22)

- md:order(8, 25, "\<")

### md:srl\_compare(8, 25, ?F22)

- md:srl\_compare(8, 25, "\<")

### md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26])`, `one(13)`\], ?S1)

- md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26])`, `one(13)`\], \[14, 7, 22, 11, 34, 17, 52, 26, 13\])

### md:list(\[14, 7, 22, 11, 34, 17, 52, 26\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17, 52, 26\], \[13\], ?G22)

- md:append(\[14, 7, 22, 11, 34, 17, 52, 26\], \[13\], \[14, 7, 22, 11, 34, 17, 52, 26, 13\])

### md:join(\[`all([13, 40, 20, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([13, 40, 20, 10, 5, 16])`, `one(8)`\], \[13, 40, 20, 10, 5, 16, 8\])

### md:list(\[13, 40, 20, 10, 5, 16\])

Yes.

### md:append(\[13, 40, 20, 10, 5, 16\], \[8\], ?H22)

- md:append(\[13, 40, 20, 10, 5, 16\], \[8\], \[13, 40, 20, 10, 5, 16, 8\])

### md:append(\[40, 20, 10, 5, 16\], \[8\], ?I22)

- md:append(\[40, 20, 10, 5, 16\], \[8\], \[40, 20, 10, 5, 16, 8\])

### md:join(\[`all([11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], ?S1)

- md:join(\[`all([11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], \[11, 34, 17, 52, 26, 13, 40, 20\])

### md:list(\[11, 34, 17, 52, 26, 13, 40\])

Yes.

### md:append(\[11, 34, 17, 52, 26, 13, 40\], \[20\], ?J22)

- md:append(\[11, 34, 17, 52, 26, 13, 40\], \[20\], \[11, 34, 17, 52, 26, 13, 40, 20\])

### md:append(\[34, 17, 52, 26, 13, 40\], \[20\], ?K22)

- md:append(\[34, 17, 52, 26, 13, 40\], \[20\], \[34, 17, 52, 26, 13, 40, 20\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34])`, `one(17)`\], ?S1)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34])`, `one(17)`\], \[9, 28, 14, 7, 22, 11, 34, 17\])

### md:list(\[9, 28, 14, 7, 22, 11, 34\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34\], \[17\], ?L22)

- md:append(\[9, 28, 14, 7, 22, 11, 34\], \[17\], \[9, 28, 14, 7, 22, 11, 34, 17\])

### md:append(\[28, 14, 7, 22, 11, 34\], \[17\], ?M22)

- md:append(\[28, 14, 7, 22, 11, 34\], \[17\], \[28, 14, 7, 22, 11, 34, 17\])

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34])`, `one(17)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34])`, `one(17)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34\], \[17\], ?N22)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34\], \[17\], \[18, 9, 28, 14, 7, 22, 11, 34, 17\])

### md:ordered(160)

Yes.

### md:number(160)

Yes.

### md:compare(gt, 160, 1)

Yes.

### md:order(160, 1, ?O22)

- md:order(160, 1, "\>")

### md:srl\_compare(160, 1, ?P22)

- md:srl\_compare(160, 1, "\>")

### md:compare(eq, md:native(`mod(160, 2)`, \[160\]), 0)

Yes.

### md:eval(md:native(`mod(160, 2)`, \[160\]), ?Q22)

- md:eval(md:native(`mod(160, 2)`, \[160\]), 0)

### md:all\_native(\[160\])

Yes.

### md:is(?X, `div(160, 2)`)

- md:is(80, `div(160, 2)`)

### md:eval(`div(160, 2)`, ?R22)

- md:eval(`div(160, 2)`, 80)

### md:eval\_args(\[160, 2\], ?S22)

- md:eval\_args(\[160, 2\], \[160, 2\])

### md:apply(div, \[160, 2\], ?T22)

- md:apply(div, \[160, 2\], 80)

### md:calculate(div, \[160, 2\], ?U22)

- md:calculate(div, \[160, 2\], 80)

### md:srl\_calculate(div, `decimal(160, 0)`, `decimal(2, 0)`, `decimal(V22, W22)`)

- md:srl\_calculate(div, `decimal(160, 0)`, `decimal(2, 0)`, `decimal(80, 0)`)

### md:srl\_decimal\_places(1, 80, ?X22)

- md:srl\_decimal\_places(1, 80, 0)

### md:srl\_decimal\_precision(1, 80, 1, 0, 0, ?Y22)

- md:srl\_decimal\_precision(1, 80, 1, 0, 0, 0)

### md:srl\_decimal\_round(80, 0, 1, ?Z22)

- md:srl\_decimal\_round(80, 0, 1, 80)

### md:srl\_decimal\_round\_(-1, 80, ?A23)

- md:srl\_decimal\_round\_(-1, 80, 80)

### md:srl\_decimal\_quotient\_sign(160, 2, 80, ?B23)

- md:srl\_decimal\_quotient\_sign(160, 2, 80, 80)

### md:srl\_float\_operand(`decimal(160, 0)`)

No.

### md:shortest(80, 0, ?C23)

- md:shortest(80, 0, 80)

### md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160])`, `one(80)`\], ?S1)

- md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160])`, `one(80)`\], \[15, 46, 23, 70, 35, 106, 53, 160, 80\])

### md:list(\[15, 46, 23, 70, 35, 106, 53, 160\])

Yes.

### md:join(\[`one(80)`\], ?D23)

- md:join(\[`one(80)`\], \[80\])

### md:append(\[15, 46, 23, 70, 35, 106, 53, 160\], \[80\], ?E23)

- md:append(\[15, 46, 23, 70, 35, 106, 53, 160\], \[80\], \[15, 46, 23, 70, 35, 106, 53, 160, 80\])

### md:append(\[46, 23, 70, 35, 106, 53, 160\], \[80\], ?F23)

- md:append(\[46, 23, 70, 35, 106, 53, 160\], \[80\], \[46, 23, 70, 35, 106, 53, 160, 80\])

### md:append(\[23, 70, 35, 106, 53, 160\], \[80\], ?G23)

- md:append(\[23, 70, 35, 106, 53, 160\], \[80\], \[23, 70, 35, 106, 53, 160, 80\])

### md:append(\[70, 35, 106, 53, 160\], \[80\], ?H23)

- md:append(\[70, 35, 106, 53, 160\], \[80\], \[70, 35, 106, 53, 160, 80\])

### md:append(\[35, 106, 53, 160\], \[80\], ?I23)

- md:append(\[35, 106, 53, 160\], \[80\], \[35, 106, 53, 160, 80\])

### md:append(\[106, 53, 160\], \[80\], ?J23)

- md:append(\[106, 53, 160\], \[80\], \[106, 53, 160, 80\])

### md:append(\[53, 160\], \[80\], ?K23)

- md:append(\[53, 160\], \[80\], \[53, 160, 80\])

### md:append(\[160\], \[80\], ?L23)

- md:append(\[160\], \[80\], \[160, 80\])

### md:append("\[\]", \[80\], ?M23)

- md:append("\[\]", \[80\], \[80\])

### md:join(\[`all([20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[20, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[20, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[20, 10, 5, 16, 8, 4, 2\], \[1\], ?N23)

- md:append(\[20, 10, 5, 16, 8, 4, 2\], \[1\], \[20, 10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([3, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([3, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[3, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[3, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[3, 10, 5, 16, 8, 4, 2\], \[1\], ?O23)

- md:append(\[3, 10, 5, 16, 8, 4, 2\], \[1\], \[3, 10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([6, 3, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([6, 3, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[6, 3, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[6, 3, 10, 5, 16, 8, 4, 2\], \[1\], ?P23)

- md:append(\[6, 3, 10, 5, 16, 8, 4, 2\], \[1\], \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], \[17, 52, 26, 13, 40, 20, 10, 5\])

### md:list(\[17, 52, 26, 13, 40, 20, 10\])

Yes.

### md:append(\[17, 52, 26, 13, 40, 20, 10\], \[5\], ?Q23)

- md:append(\[17, 52, 26, 13, 40, 20, 10\], \[5\], \[17, 52, 26, 13, 40, 20, 10, 5\])

### md:append(\[52, 26, 13, 40, 20, 10\], \[5\], ?R23)

- md:append(\[52, 26, 13, 40, 20, 10\], \[5\], \[52, 26, 13, 40, 20, 10, 5\])

### md:append(\[26, 13, 40, 20, 10\], \[5\], ?S23)

- md:append(\[26, 13, 40, 20, 10\], \[5\], \[26, 13, 40, 20, 10, 5\])

### md:join(\[`all([12, 6, 3, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([12, 6, 3, 10, 5, 16, 8, 4])`, `one(2)`\], \[12, 6, 3, 10, 5, 16, 8, 4, 2\])

### md:list(\[12, 6, 3, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[12, 6, 3, 10, 5, 16, 8, 4\], \[2\], ?T23)

- md:append(\[12, 6, 3, 10, 5, 16, 8, 4\], \[2\], \[12, 6, 3, 10, 5, 16, 8, 4, 2\])

### md:join(\[`all([13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], \[13, 40, 20, 10, 5, 16, 8, 4\])

### md:list(\[13, 40, 20, 10, 5, 16, 8\])

Yes.

### md:append(\[13, 40, 20, 10, 5, 16, 8\], \[4\], ?U23)

- md:append(\[13, 40, 20, 10, 5, 16, 8\], \[4\], \[13, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[40, 20, 10, 5, 16, 8\], \[4\], ?V23)

- md:append(\[40, 20, 10, 5, 16, 8\], \[4\], \[40, 20, 10, 5, 16, 8, 4\])

### md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], ?S1)

- md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], \[11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:list(\[11, 34, 17, 52, 26, 13, 40, 20\])

Yes.

### md:append(\[11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?W23)

- md:append(\[11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:append(\[34, 17, 52, 26, 13, 40, 20\], \[10\], ?X23)

- md:append(\[34, 17, 52, 26, 13, 40, 20\], \[10\], \[34, 17, 52, 26, 13, 40, 20, 10\])

### md:ordered(80)

Yes.

### md:number(80)

Yes.

### md:compare(gt, 80, 1)

Yes.

### md:order(80, 1, ?Y23)

- md:order(80, 1, "\>")

### md:srl\_compare(80, 1, ?Z23)

- md:srl\_compare(80, 1, "\>")

### md:compare(eq, md:native(`mod(80, 2)`, \[80\]), 0)

Yes.

### md:eval(md:native(`mod(80, 2)`, \[80\]), ?A24)

- md:eval(md:native(`mod(80, 2)`, \[80\]), 0)

### md:all\_native(\[80\])

Yes.

### md:is(?T, md:native(`add(8, 1)`, \[8\]))

- md:is(9, md:native(`add(8, 1)`, \[8\]))

### md:eval(md:native(`add(8, 1)`, \[8\]), ?B24)

- md:eval(md:native(`add(8, 1)`, \[8\]), 9)

### md:compare(le, 9, 25)

Yes.

### md:order(9, 25, ?C24)

- md:order(9, 25, "\<")

### md:srl\_compare(9, 25, ?D24)

- md:srl\_compare(9, 25, "\<")

### md:is(?X, `div(80, 2)`)

- md:is(40, `div(80, 2)`)

### md:eval(`div(80, 2)`, ?E24)

- md:eval(`div(80, 2)`, 40)

### md:eval\_args(\[80, 2\], ?F24)

- md:eval\_args(\[80, 2\], \[80, 2\])

### md:apply(div, \[80, 2\], ?G24)

- md:apply(div, \[80, 2\], 40)

### md:calculate(div, \[80, 2\], ?H24)

- md:calculate(div, \[80, 2\], 40)

### md:srl\_calculate(div, `decimal(80, 0)`, `decimal(2, 0)`, `decimal(I24, J24)`)

- md:srl\_calculate(div, `decimal(80, 0)`, `decimal(2, 0)`, `decimal(40, 0)`)

### md:srl\_decimal\_places(1, 40, ?K24)

- md:srl\_decimal\_places(1, 40, 0)

### md:srl\_decimal\_precision(1, 40, 1, 0, 0, ?L24)

- md:srl\_decimal\_precision(1, 40, 1, 0, 0, 0)

### md:srl\_decimal\_round(40, 0, 1, ?M24)

- md:srl\_decimal\_round(40, 0, 1, 40)

### md:srl\_decimal\_round\_(-1, 40, ?N24)

- md:srl\_decimal\_round\_(-1, 40, 40)

### md:srl\_decimal\_quotient\_sign(80, 2, 40, ?O24)

- md:srl\_decimal\_quotient\_sign(80, 2, 40, 40)

### md:srl\_float\_operand(`decimal(80, 0)`)

No.

### md:shortest(40, 0, ?P24)

- md:shortest(40, 0, 40)

### md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80])`, `one(40)`\], ?S1)

- md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80])`, `one(40)`\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\])

### md:list(\[15, 46, 23, 70, 35, 106, 53, 160, 80\])

Yes.

### md:join(\[`one(40)`\], ?Q24)

- md:join(\[`one(40)`\], \[40\])

### md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80\], \[40\], ?R24)

- md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80\], \[40\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\])

### md:append(\[46, 23, 70, 35, 106, 53, 160, 80\], \[40\], ?S24)

- md:append(\[46, 23, 70, 35, 106, 53, 160, 80\], \[40\], \[46, 23, 70, 35, 106, 53, 160, 80, 40\])

### md:append(\[23, 70, 35, 106, 53, 160, 80\], \[40\], ?T24)

- md:append(\[23, 70, 35, 106, 53, 160, 80\], \[40\], \[23, 70, 35, 106, 53, 160, 80, 40\])

### md:append(\[70, 35, 106, 53, 160, 80\], \[40\], ?U24)

- md:append(\[70, 35, 106, 53, 160, 80\], \[40\], \[70, 35, 106, 53, 160, 80, 40\])

### md:append(\[35, 106, 53, 160, 80\], \[40\], ?V24)

- md:append(\[35, 106, 53, 160, 80\], \[40\], \[35, 106, 53, 160, 80, 40\])

### md:append(\[106, 53, 160, 80\], \[40\], ?W24)

- md:append(\[106, 53, 160, 80\], \[40\], \[106, 53, 160, 80, 40\])

### md:append(\[53, 160, 80\], \[40\], ?X24)

- md:append(\[53, 160, 80\], \[40\], \[53, 160, 80, 40\])

### md:append(\[160, 80\], \[40\], ?Y24)

- md:append(\[160, 80\], \[40\], \[160, 80, 40\])

### md:append(\[80\], \[40\], ?Z24)

- md:append(\[80\], \[40\], \[80, 40\])

### md:append("\[\]", \[40\], ?A25)

- md:append("\[\]", \[40\], \[40\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34])`, `one(17)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34])`, `one(17)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34\], \[17\], ?B25)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34\], \[17\], \[19, 58, 29, 88, 44, 22, 11, 34, 17\])

### md:append(\[58, 29, 88, 44, 22, 11, 34\], \[17\], ?C25)

- md:append(\[58, 29, 88, 44, 22, 11, 34\], \[17\], \[58, 29, 88, 44, 22, 11, 34, 17\])

### md:append(\[29, 88, 44, 22, 11, 34\], \[17\], ?D25)

- md:append(\[29, 88, 44, 22, 11, 34\], \[17\], \[29, 88, 44, 22, 11, 34, 17\])

### md:append(\[88, 44, 22, 11, 34\], \[17\], ?E25)

- md:append(\[88, 44, 22, 11, 34\], \[17\], \[88, 44, 22, 11, 34, 17\])

### md:append(\[44, 22, 11, 34\], \[17\], ?F25)

- md:append(\[44, 22, 11, 34\], \[17\], \[44, 22, 11, 34, 17\])

### md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], ?S1)

- md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:list(\[7, 22, 11, 34, 17, 52, 26, 13, 40\])

Yes.

### md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], ?G25)

- md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:append(\[22, 11, 34, 17, 52, 26, 13, 40\], \[20\], ?H25)

- md:append(\[22, 11, 34, 17, 52, 26, 13, 40\], \[20\], \[22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:is(?T, md:native(`add(9, 1)`, \[9\]))

- md:is(10, md:native(`add(9, 1)`, \[9\]))

### md:eval(md:native(`add(9, 1)`, \[9\]), ?I25)

- md:eval(md:native(`add(9, 1)`, \[9\]), 10)

### md:compare(le, 10, 25)

Yes.

### md:order(10, 25, ?J25)

- md:order(10, 25, "\<")

### md:srl\_compare(10, 25, ?K25)

- md:srl\_compare(10, 25, "\<")

### md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], ?S1)

- md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:list(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], ?L25)

- md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52])`, `one(26)`\], ?S1)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52])`, `one(26)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52\], \[26\], ?M25)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52\], \[26\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])

### md:append(\[28, 14, 7, 22, 11, 34, 17, 52\], \[26\], ?N25)

- md:append(\[28, 14, 7, 22, 11, 34, 17, 52\], \[26\], \[28, 14, 7, 22, 11, 34, 17, 52, 26\])

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52])`, `one(26)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52])`, `one(26)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\], \[26\], ?O25)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\], \[26\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])

### md:join(\[`all([12, 6, 3, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([12, 6, 3, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[12, 6, 3, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[12, 6, 3, 10, 5, 16, 8, 4, 2\], \[1\], ?P25)

- md:append(\[12, 6, 3, 10, 5, 16, 8, 4, 2\], \[1\], \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], \[13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:list(\[13, 40, 20, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?Q25)

- md:append(\[13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[40, 20, 10, 5, 16, 8, 4\], \[2\], ?R25)

- md:append(\[40, 20, 10, 5, 16, 8, 4\], \[2\], \[40, 20, 10, 5, 16, 8, 4, 2\])

### md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:list(\[11, 34, 17, 52, 26, 13, 40, 20, 10\])

Yes.

### md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?S25)

- md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:append(\[34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?T25)

- md:append(\[34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40])`, `one(20)`\], ?S1)

- md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40])`, `one(20)`\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\])

### md:list(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\])

Yes.

### md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\], \[20\], ?U25)

- md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40\], \[20\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\])

### md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40\], \[20\], ?V25)

- md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40\], \[20\], \[46, 23, 70, 35, 106, 53, 160, 80, 40, 20\])

### md:append(\[23, 70, 35, 106, 53, 160, 80, 40\], \[20\], ?W25)

- md:append(\[23, 70, 35, 106, 53, 160, 80, 40\], \[20\], \[23, 70, 35, 106, 53, 160, 80, 40, 20\])

### md:append(\[70, 35, 106, 53, 160, 80, 40\], \[20\], ?X25)

- md:append(\[70, 35, 106, 53, 160, 80, 40\], \[20\], \[70, 35, 106, 53, 160, 80, 40, 20\])

### md:append(\[35, 106, 53, 160, 80, 40\], \[20\], ?Y25)

- md:append(\[35, 106, 53, 160, 80, 40\], \[20\], \[35, 106, 53, 160, 80, 40, 20\])

### md:append(\[106, 53, 160, 80, 40\], \[20\], ?Z25)

- md:append(\[106, 53, 160, 80, 40\], \[20\], \[106, 53, 160, 80, 40, 20\])

### md:append(\[53, 160, 80, 40\], \[20\], ?A26)

- md:append(\[53, 160, 80, 40\], \[20\], \[53, 160, 80, 40, 20\])

### md:append(\[160, 80, 40\], \[20\], ?B26)

- md:append(\[160, 80, 40\], \[20\], \[160, 80, 40, 20\])

### md:append(\[80, 40\], \[20\], ?C26)

- md:append(\[80, 40\], \[20\], \[80, 40, 20\])

### md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], ?S1)

- md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:list(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

Yes.

### md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?D26)

- md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?E26)

- md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:is(?T, md:native(`add(10, 1)`, \[10\]))

- md:is(11, md:native(`add(10, 1)`, \[10\]))

### md:eval(md:native(`add(10, 1)`, \[10\]), ?F26)

- md:eval(md:native(`add(10, 1)`, \[10\]), 11)

### md:compare(le, 11, 25)

Yes.

### md:order(11, 25, ?G26)

- md:order(11, 25, "\<")

### md:srl\_compare(11, 25, ?H26)

- md:srl\_compare(11, 25, "\<")

### md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], ?S1)

- md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:list(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?I26)

- md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26])`, `one(13)`\], ?S1)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26])`, `one(13)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\], \[13\], ?J26)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26\], \[13\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])

### md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26\], \[13\], ?K26)

- md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26\], \[13\], \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26])`, `one(13)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26])`, `one(13)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\], \[13\], ?L26)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26\], \[13\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])

### md:join(\[`all([17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:list(\[17, 52, 26, 13, 40, 20, 10, 5, 16\])

Yes.

### md:append(\[17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?M26)

- md:append(\[17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:append(\[52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?N26)

- md:append(\[52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:append(\[26, 13, 40, 20, 10, 5, 16\], \[8\], ?O26)

- md:append(\[26, 13, 40, 20, 10, 5, 16\], \[8\], \[26, 13, 40, 20, 10, 5, 16, 8\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52])`, `one(26)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52])`, `one(26)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\], \[26\], ?P26)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\], \[26\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52\], \[26\], ?Q26)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52\], \[26\], \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26\])

### md:append(\[29, 88, 44, 22, 11, 34, 17, 52\], \[26\], ?R26)

- md:append(\[29, 88, 44, 22, 11, 34, 17, 52\], \[26\], \[29, 88, 44, 22, 11, 34, 17, 52, 26\])

### md:append(\[88, 44, 22, 11, 34, 17, 52\], \[26\], ?S26)

- md:append(\[88, 44, 22, 11, 34, 17, 52\], \[26\], \[88, 44, 22, 11, 34, 17, 52, 26\])

### md:append(\[44, 22, 11, 34, 17, 52\], \[26\], ?T26)

- md:append(\[44, 22, 11, 34, 17, 52\], \[26\], \[44, 22, 11, 34, 17, 52, 26\])

### md:join(\[`all([13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[13, 40, 20, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?U26)

- md:append(\[13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?V26)

- md:append(\[40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20])`, `one(10)`\], ?S1)

- md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20])`, `one(10)`\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\])

### md:list(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\])

Yes.

### md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\], \[10\], ?W26)

- md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20\], \[10\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\])

### md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20\], \[10\], ?X26)

- md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20\], \[10\], \[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\])

### md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20\], \[10\], ?Y26)

- md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20\], \[10\], \[23, 70, 35, 106, 53, 160, 80, 40, 20, 10\])

### md:append(\[70, 35, 106, 53, 160, 80, 40, 20\], \[10\], ?Z26)

- md:append(\[70, 35, 106, 53, 160, 80, 40, 20\], \[10\], \[70, 35, 106, 53, 160, 80, 40, 20, 10\])

### md:append(\[35, 106, 53, 160, 80, 40, 20\], \[10\], ?A27)

- md:append(\[35, 106, 53, 160, 80, 40, 20\], \[10\], \[35, 106, 53, 160, 80, 40, 20, 10\])

### md:append(\[106, 53, 160, 80, 40, 20\], \[10\], ?B27)

- md:append(\[106, 53, 160, 80, 40, 20\], \[10\], \[106, 53, 160, 80, 40, 20, 10\])

### md:append(\[53, 160, 80, 40, 20\], \[10\], ?C27)

- md:append(\[53, 160, 80, 40, 20\], \[10\], \[53, 160, 80, 40, 20, 10\])

### md:append(\[160, 80, 40, 20\], \[10\], ?D27)

- md:append(\[160, 80, 40, 20\], \[10\], \[160, 80, 40, 20, 10\])

### md:append(\[80, 40, 20\], \[10\], ?E27)

- md:append(\[80, 40, 20\], \[10\], \[80, 40, 20, 10\])

### md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:list(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

Yes.

### md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?F27)

- md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?G27)

- md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:is(?T, md:native(`add(11, 1)`, \[11\]))

- md:is(12, md:native(`add(11, 1)`, \[11\]))

### md:eval(md:native(`add(11, 1)`, \[11\]), ?H27)

- md:eval(md:native(`add(11, 1)`, \[11\]), 12)

### md:compare(le, 12, 25)

Yes.

### md:order(12, 25, ?I27)

- md:order(12, 25, "\<")

### md:srl\_compare(12, 25, ?J27)

- md:srl\_compare(12, 25, "\<")

### md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:list(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?K27)

- md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:join(\[`all([17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:list(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Yes.

### md:append(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?L27)

- md:append(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?M27)

- md:append(\[52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?N27)

- md:append(\[26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26])`, `one(13)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26])`, `one(13)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\], \[13\], ?O27)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26\], \[13\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26\], \[13\], ?P27)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26\], \[13\], \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\])

### md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26\], \[13\], ?Q27)

- md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26\], \[13\], \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13\])

### md:append(\[88, 44, 22, 11, 34, 17, 52, 26\], \[13\], ?R27)

- md:append(\[88, 44, 22, 11, 34, 17, 52, 26\], \[13\], \[88, 44, 22, 11, 34, 17, 52, 26, 13\])

### md:append(\[44, 22, 11, 34, 17, 52, 26\], \[13\], ?S27)

- md:append(\[44, 22, 11, 34, 17, 52, 26\], \[13\], \[44, 22, 11, 34, 17, 52, 26, 13\])

### md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:list(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Yes.

### md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?T27)

- md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:append(\[34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?U27)

- md:append(\[34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], ?S1)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], ?V27)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], ?W27)

- md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:is(?T, md:native(`add(12, 1)`, \[12\]))

- md:is(13, md:native(`add(12, 1)`, \[12\]))

### md:eval(md:native(`add(12, 1)`, \[12\]), ?X27)

- md:eval(md:native(`add(12, 1)`, \[12\]), 13)

### md:compare(le, 13, 25)

Yes.

### md:order(13, 25, ?Y27)

- md:order(13, 25, "\<")

### md:srl\_compare(13, 25, ?Z27)

- md:srl\_compare(13, 25, "\<")

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], ?A28)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10])`, `one(5)`\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\])

### md:list(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\])

Yes.

### md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\], \[5\], ?B28)

- md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\], \[5\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\])

### md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\], \[5\], ?C28)

- md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10\], \[5\], \[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\])

### md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10\], \[5\], ?D28)

- md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10\], \[5\], \[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\])

### md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10\], \[5\], ?E28)

- md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10\], \[5\], \[70, 35, 106, 53, 160, 80, 40, 20, 10, 5\])

### md:append(\[35, 106, 53, 160, 80, 40, 20, 10\], \[5\], ?F28)

- md:append(\[35, 106, 53, 160, 80, 40, 20, 10\], \[5\], \[35, 106, 53, 160, 80, 40, 20, 10, 5\])

### md:append(\[106, 53, 160, 80, 40, 20, 10\], \[5\], ?G28)

- md:append(\[106, 53, 160, 80, 40, 20, 10\], \[5\], \[106, 53, 160, 80, 40, 20, 10, 5\])

### md:append(\[53, 160, 80, 40, 20, 10\], \[5\], ?H28)

- md:append(\[53, 160, 80, 40, 20, 10\], \[5\], \[53, 160, 80, 40, 20, 10, 5\])

### md:append(\[160, 80, 40, 20, 10\], \[5\], ?I28)

- md:append(\[160, 80, 40, 20, 10\], \[5\], \[160, 80, 40, 20, 10, 5\])

### md:append(\[80, 40, 20, 10\], \[5\], ?J28)

- md:append(\[80, 40, 20, 10\], \[5\], \[80, 40, 20, 10, 5\])

### md:join(\[`all([17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:list(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?K28)

- md:append(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?L28)

- md:append(\[52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?M28)

- md:append(\[26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:list(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Yes.

### md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?N28)

- md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?O28)

- md:append(\[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], ?S1)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?P28)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?Q28)

- md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:is(?T, md:native(`add(13, 1)`, \[13\]))

- md:is(14, md:native(`add(13, 1)`, \[13\]))

### md:eval(md:native(`add(13, 1)`, \[13\]), ?R28)

- md:eval(md:native(`add(13, 1)`, \[13\]), 14)

### md:compare(le, 14, 25)

Yes.

### md:order(14, 25, ?S28)

- md:order(14, 25, "\<")

### md:srl\_compare(14, 25, ?T28)

- md:srl\_compare(14, 25, "\<")

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?U28)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:list(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Yes.

### md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?V28)

- md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?W28)

- md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:list(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?X28)

- md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40])`, `one(20)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], ?Y28)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], ?Z28)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], ?A29)

- md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], ?B29)

- md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], ?C29)

- md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40\], \[20\], \[44, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

### md:join(\[`all([17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?D29)

- md:append(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?E29)

- md:append(\[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?F29)

- md:append(\[26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:list(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?G29)

- md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?H29)

- md:append(\[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?I29)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?J29)

- md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:is(?T, md:native(`add(14, 1)`, \[14\]))

- md:is(15, md:native(`add(14, 1)`, \[14\]))

### md:eval(md:native(`add(14, 1)`, \[14\]), ?K29)

- md:eval(md:native(`add(14, 1)`, \[14\]), 15)

### md:compare(le, 15, 25)

Yes.

### md:order(15, 25, ?L29)

- md:order(15, 25, "\<")

### md:srl\_compare(15, 25, ?M29)

- md:srl\_compare(15, 25, "\<")

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?N29)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:list(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Yes.

### md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?O29)

- md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?P29)

- md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:list(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?Q29)

- md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20])`, `one(10)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?R29)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?S29)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?T29)

- md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?U29)

- md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], ?V29)

- md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20\], \[10\], \[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

### md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16])`, `one(8)`\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])

### md:list(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\])

Yes.

### md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], ?W29)

- md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])

### md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], ?X29)

- md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], \[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])

### md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], ?Y29)

- md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], \[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])

### md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], ?Z29)

- md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], \[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])

### md:append(\[35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], ?A30)

- md:append(\[35, 106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], \[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])

### md:append(\[106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], ?B30)

- md:append(\[106, 53, 160, 80, 40, 20, 10, 5, 16\], \[8\], \[106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])

### md:append(\[53, 160, 80, 40, 20, 10, 5, 16\], \[8\], ?C30)

- md:append(\[53, 160, 80, 40, 20, 10, 5, 16\], \[8\], \[53, 160, 80, 40, 20, 10, 5, 16, 8\])

### md:append(\[160, 80, 40, 20, 10, 5, 16\], \[8\], ?D30)

- md:append(\[160, 80, 40, 20, 10, 5, 16\], \[8\], \[160, 80, 40, 20, 10, 5, 16, 8\])

### md:append(\[80, 40, 20, 10, 5, 16\], \[8\], ?E30)

- md:append(\[80, 40, 20, 10, 5, 16\], \[8\], \[80, 40, 20, 10, 5, 16, 8\])

### md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?F30)

- md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?G30)

- md:append(\[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:list(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?H30)

- md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?I30)

- md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:is(?T, md:native(`add(15, 1)`, \[15\]))

- md:is(16, md:native(`add(15, 1)`, \[15\]))

### md:eval(md:native(`add(15, 1)`, \[15\]), ?J30)

- md:eval(md:native(`add(15, 1)`, \[15\]), 16)

### md:compare(le, 16, 25)

Yes.

### md:order(16, 25, ?K30)

- md:order(16, 25, "\<")

### md:srl\_compare(16, 25, ?L30)

- md:srl\_compare(16, 25, "\<")

### md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:list(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?M30)

- md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10])`, `one(5)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?N30)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?O30)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?P30)

- md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?Q30)

- md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], ?R30)

- md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10\], \[5\], \[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

### md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8])`, `one(4)`\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])

### md:list(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\])

Yes.

### md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], ?S30)

- md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], ?T30)

- md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], \[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], ?U30)

- md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], \[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], ?V30)

- md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], \[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], ?W30)

- md:append(\[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], \[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], ?X30)

- md:append(\[106, 53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], \[106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], ?Y30)

- md:append(\[53, 160, 80, 40, 20, 10, 5, 16, 8\], \[4\], \[53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[160, 80, 40, 20, 10, 5, 16, 8\], \[4\], ?Z30)

- md:append(\[160, 80, 40, 20, 10, 5, 16, 8\], \[4\], \[160, 80, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[80, 40, 20, 10, 5, 16, 8\], \[4\], ?A31)

- md:append(\[80, 40, 20, 10, 5, 16, 8\], \[4\], \[80, 40, 20, 10, 5, 16, 8, 4\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?B31)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?C31)

- md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:is(?T, md:native(`add(16, 1)`, \[16\]))

- md:is(17, md:native(`add(16, 1)`, \[16\]))

### md:eval(md:native(`add(16, 1)`, \[16\]), ?D31)

- md:eval(md:native(`add(16, 1)`, \[16\]), 17)

### md:compare(le, 17, 25)

Yes.

### md:order(17, 25, ?E31)

- md:order(17, 25, "\<")

### md:srl\_compare(17, 25, ?F31)

- md:srl\_compare(17, 25, "\<")

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?G31)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?H31)

- md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?I31)

- md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?J31)

- md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:list(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?K31)

- md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?L31)

- md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?M31)

- md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?N31)

- md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?O31)

- md:append(\[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?P31)

- md:append(\[106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?Q31)

- md:append(\[53, 160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?R31)

- md:append(\[160, 80, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[80, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?S31)

- md:append(\[80, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[80, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?T31)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?U31)

- md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:is(?T, md:native(`add(17, 1)`, \[17\]))

- md:is(18, md:native(`add(17, 1)`, \[17\]))

### md:eval(md:native(`add(17, 1)`, \[17\]), ?V31)

- md:eval(md:native(`add(17, 1)`, \[17\]), 18)

### md:compare(le, 18, 25)

Yes.

### md:order(18, 25, ?W31)

- md:order(18, 25, "\<")

### md:srl\_compare(18, 25, ?X31)

- md:srl\_compare(18, 25, "\<")

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?Y31)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16])`, `one(8)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?Z31)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?A32)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?B32)

- md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?C32)

- md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], ?D32)

- md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\], \[8\], \[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

### md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?E32)

- md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?F32)

- md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?G32)

- md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?H32)

- md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?I32)

- md:append(\[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?J32)

- md:append(\[106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?K32)

- md:append(\[53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?L32)

- md:append(\[160, 80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?M32)

- md:append(\[80, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?N32)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?O32)

- md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:is(?T, md:native(`add(18, 1)`, \[18\]))

- md:is(19, md:native(`add(18, 1)`, \[18\]))

### md:eval(md:native(`add(18, 1)`, \[18\]), ?P32)

- md:eval(md:native(`add(18, 1)`, \[18\]), 19)

### md:compare(le, 19, 25)

Yes.

### md:order(19, 25, ?Q32)

- md:order(19, 25, "\<")

### md:srl\_compare(19, 25, ?R32)

- md:srl\_compare(19, 25, "\<")

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?S32)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8])`, `one(4)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?T32)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?U32)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?V32)

- md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?W32)

- md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], ?X32)

- md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8\], \[4\], \[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?Y32)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?Z32)

- md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:is(?T, md:native(`add(19, 1)`, \[19\]))

- md:is(20, md:native(`add(19, 1)`, \[19\]))

### md:eval(md:native(`add(19, 1)`, \[19\]), ?A33)

- md:eval(md:native(`add(19, 1)`, \[19\]), 20)

### md:compare(le, 20, 25)

Yes.

### md:order(20, 25, ?B33)

- md:order(20, 25, "\<")

### md:srl\_compare(20, 25, ?C33)

- md:srl\_compare(20, 25, "\<")

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?D33)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4])`, `one(2)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?E33)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?F33)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?G33)

- md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?H33)

- md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], ?I33)

- md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4\], \[2\], \[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], ?S1)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2])`, `one(1)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?J33)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?K33)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?L33)

- md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?M33)

- md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], ?N33)

- md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2\], \[1\], \[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### md:compare(eq, md:native(`mod(2, 2)`, \[2\]), 1)

No.

### md:order(0, 1, ?O33)

- md:order(0, 1, "\<")

### md:srl\_compare(0, 1, ?P33)

- md:srl\_compare(0, 1, "\<")

### md:compare(eq, md:native(`mod(3, 2)`, \[3\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 3), 1)`, \[3\]))

- md:is(10, md:native(`add(mul(3, 3), 1)`, \[3\]))

### md:eval(md:native(`add(mul(3, 3), 1)`, \[3\]), ?R33)

- md:eval(md:native(`add(mul(3, 3), 1)`, \[3\]), 10)

### md:join(\[`all([3])`, `one(10)`\], ?S33)

- md:join(\[`all([3])`, `one(10)`\], \[3, 10\])

### md:list(\[3\])

Yes.

### md:append(\[3\], \[10\], ?T33)

- md:append(\[3\], \[10\], \[3, 10\])

### md:compare(eq, md:native(`mod(4, 2)`, \[4\]), 1)

No.

### md:compare(eq, md:native(`mod(5, 2)`, \[5\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 5), 1)`, \[5\]))

- md:is(16, md:native(`add(mul(3, 5), 1)`, \[5\]))

### md:eval(md:native(`add(mul(3, 5), 1)`, \[5\]), ?U33)

- md:eval(md:native(`add(mul(3, 5), 1)`, \[5\]), 16)

### md:join(\[`all([5])`, `one(16)`\], ?S33)

- md:join(\[`all([5])`, `one(16)`\], \[5, 16\])

### md:list(\[5\])

Yes.

### md:join(\[`one(16)`\], ?V33)

- md:join(\[`one(16)`\], \[16\])

### md:append(\[5\], \[16\], ?W33)

- md:append(\[5\], \[16\], \[5, 16\])

### md:append("\[\]", \[16\], ?X33)

- md:append("\[\]", \[16\], \[16\])

### md:compare(eq, md:native(`mod(6, 2)`, \[6\]), 1)

No.

### md:compare(eq, md:native(`mod(7, 2)`, \[7\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 7), 1)`, \[7\]))

- md:is(22, md:native(`add(mul(3, 7), 1)`, \[7\]))

### md:eval(md:native(`add(mul(3, 7), 1)`, \[7\]), ?Y33)

- md:eval(md:native(`add(mul(3, 7), 1)`, \[7\]), 22)

### md:join(\[`all([7])`, `one(22)`\], ?S33)

- md:join(\[`all([7])`, `one(22)`\], \[7, 22\])

### md:list(\[7\])

Yes.

### md:append(\[7\], \[22\], ?Z33)

- md:append(\[7\], \[22\], \[7, 22\])

### md:compare(eq, md:native(`mod(8, 2)`, \[8\]), 1)

No.

### md:compare(eq, md:native(`mod(9, 2)`, \[9\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 9), 1)`, \[9\]))

- md:is(28, md:native(`add(mul(3, 9), 1)`, \[9\]))

### md:eval(md:native(`add(mul(3, 9), 1)`, \[9\]), ?A34)

- md:eval(md:native(`add(mul(3, 9), 1)`, \[9\]), 28)

### md:join(\[`all([9])`, `one(28)`\], ?S33)

- md:join(\[`all([9])`, `one(28)`\], \[9, 28\])

### md:list(\[9\])

Yes.

### md:join(\[`one(28)`\], ?B34)

- md:join(\[`one(28)`\], \[28\])

### md:append(\[9\], \[28\], ?C34)

- md:append(\[9\], \[28\], \[9, 28\])

### md:append("\[\]", \[28\], ?D34)

- md:append("\[\]", \[28\], \[28\])

### md:compare(eq, md:native(`mod(10, 2)`, \[10\]), 1)

No.

### md:compare(eq, md:native(`mod(11, 2)`, \[11\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 11), 1)`, \[11\]))

- md:is(34, md:native(`add(mul(3, 11), 1)`, \[11\]))

### md:eval(md:native(`add(mul(3, 11), 1)`, \[11\]), ?E34)

- md:eval(md:native(`add(mul(3, 11), 1)`, \[11\]), 34)

### md:join(\[`all([11])`, `one(34)`\], ?S33)

- md:join(\[`all([11])`, `one(34)`\], \[11, 34\])

### md:list(\[11\])

Yes.

### md:join(\[`one(34)`\], ?F34)

- md:join(\[`one(34)`\], \[34\])

### md:append(\[11\], \[34\], ?G34)

- md:append(\[11\], \[34\], \[11, 34\])

### md:append("\[\]", \[34\], ?H34)

- md:append("\[\]", \[34\], \[34\])

### md:compare(eq, md:native(`mod(12, 2)`, \[12\]), 1)

No.

### md:compare(eq, md:native(`mod(13, 2)`, \[13\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 13), 1)`, \[13\]))

- md:is(40, md:native(`add(mul(3, 13), 1)`, \[13\]))

### md:eval(md:native(`add(mul(3, 13), 1)`, \[13\]), ?I34)

- md:eval(md:native(`add(mul(3, 13), 1)`, \[13\]), 40)

### md:join(\[`all([13])`, `one(40)`\], ?S33)

- md:join(\[`all([13])`, `one(40)`\], \[13, 40\])

### md:list(\[13\])

Yes.

### md:append(\[13\], \[40\], ?J34)

- md:append(\[13\], \[40\], \[13, 40\])

### md:compare(eq, md:native(`mod(14, 2)`, \[14\]), 1)

No.

### md:compare(eq, md:native(`mod(15, 2)`, \[15\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 15), 1)`, \[15\]))

- md:is(46, md:native(`add(mul(3, 15), 1)`, \[15\]))

### md:eval(md:native(`add(mul(3, 15), 1)`, \[15\]), ?K34)

- md:eval(md:native(`add(mul(3, 15), 1)`, \[15\]), 46)

### md:join(\[`all([15])`, `one(46)`\], ?S33)

- md:join(\[`all([15])`, `one(46)`\], \[15, 46\])

### md:list(\[15\])

Yes.

### md:join(\[`one(46)`\], ?L34)

- md:join(\[`one(46)`\], \[46\])

### md:append(\[15\], \[46\], ?M34)

- md:append(\[15\], \[46\], \[15, 46\])

### md:append("\[\]", \[46\], ?N34)

- md:append("\[\]", \[46\], \[46\])

### md:compare(eq, md:native(`mod(16, 2)`, \[16\]), 1)

No.

### md:compare(eq, md:native(`mod(17, 2)`, \[17\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 17), 1)`, \[17\]))

- md:is(52, md:native(`add(mul(3, 17), 1)`, \[17\]))

### md:eval(md:native(`add(mul(3, 17), 1)`, \[17\]), ?O34)

- md:eval(md:native(`add(mul(3, 17), 1)`, \[17\]), 52)

### md:join(\[`all([17])`, `one(52)`\], ?S33)

- md:join(\[`all([17])`, `one(52)`\], \[17, 52\])

### md:list(\[17\])

Yes.

### md:join(\[`one(52)`\], ?P34)

- md:join(\[`one(52)`\], \[52\])

### md:append(\[17\], \[52\], ?Q34)

- md:append(\[17\], \[52\], \[17, 52\])

### md:append("\[\]", \[52\], ?R34)

- md:append("\[\]", \[52\], \[52\])

### md:compare(eq, md:native(`mod(18, 2)`, \[18\]), 1)

No.

### md:compare(eq, md:native(`mod(19, 2)`, \[19\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 19), 1)`, \[19\]))

- md:is(58, md:native(`add(mul(3, 19), 1)`, \[19\]))

### md:eval(md:native(`add(mul(3, 19), 1)`, \[19\]), ?S34)

- md:eval(md:native(`add(mul(3, 19), 1)`, \[19\]), 58)

### md:join(\[`all([19])`, `one(58)`\], ?S33)

- md:join(\[`all([19])`, `one(58)`\], \[19, 58\])

### md:list(\[19\])

Yes.

### md:join(\[`one(58)`\], ?T34)

- md:join(\[`one(58)`\], \[58\])

### md:append(\[19\], \[58\], ?U34)

- md:append(\[19\], \[58\], \[19, 58\])

### md:append("\[\]", \[58\], ?V34)

- md:append("\[\]", \[58\], \[58\])

### md:compare(eq, md:native(`mod(20, 2)`, \[20\]), 1)

No.

### md:join(\[`all([6, 3])`, `one(10)`\], ?S33)

- md:join(\[`all([6, 3])`, `one(10)`\], \[6, 3, 10\])

### md:list(\[6, 3\])

Yes.

### md:append(\[6, 3\], \[10\], ?W34)

- md:append(\[6, 3\], \[10\], \[6, 3, 10\])

### md:join(\[`all([10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([10, 5])`, `one(16)`\], \[10, 5, 16\])

### md:list(\[10, 5\])

Yes.

### md:append(\[10, 5\], \[16\], ?X34)

- md:append(\[10, 5\], \[16\], \[10, 5, 16\])

### md:join(\[`all([14, 7])`, `one(22)`\], ?S33)

- md:join(\[`all([14, 7])`, `one(22)`\], \[14, 7, 22\])

### md:list(\[14, 7\])

Yes.

### md:append(\[14, 7\], \[22\], ?Y34)

- md:append(\[14, 7\], \[22\], \[14, 7, 22\])

### md:join(\[`all([18, 9])`, `one(28)`\], ?S33)

- md:join(\[`all([18, 9])`, `one(28)`\], \[18, 9, 28\])

### md:list(\[18, 9\])

Yes.

### md:append(\[18, 9\], \[28\], ?Z34)

- md:append(\[18, 9\], \[28\], \[18, 9, 28\])

### md:compare(eq, md:native(`mod(22, 2)`, \[22\]), 1)

No.

### md:compare(eq, md:native(`mod(28, 2)`, \[28\]), 1)

No.

### md:compare(eq, md:native(`mod(34, 2)`, \[34\]), 1)

No.

### md:compare(eq, md:native(`mod(40, 2)`, \[40\]), 1)

No.

### md:compare(eq, md:native(`mod(46, 2)`, \[46\]), 1)

No.

### md:compare(eq, md:native(`mod(52, 2)`, \[52\]), 1)

No.

### md:compare(eq, md:native(`mod(58, 2)`, \[58\]), 1)

No.

### md:join(\[`all([12, 6, 3])`, `one(10)`\], ?S33)

- md:join(\[`all([12, 6, 3])`, `one(10)`\], \[12, 6, 3, 10\])

### md:list(\[12, 6, 3\])

Yes.

### md:append(\[12, 6, 3\], \[10\], ?A35)

- md:append(\[12, 6, 3\], \[10\], \[12, 6, 3, 10\])

### md:join(\[`all([20, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([20, 10, 5])`, `one(16)`\], \[20, 10, 5, 16\])

### md:list(\[20, 10, 5\])

Yes.

### md:append(\[20, 10, 5\], \[16\], ?B35)

- md:append(\[20, 10, 5\], \[16\], \[20, 10, 5, 16\])

### md:join(\[`all([3, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([3, 10, 5])`, `one(16)`\], \[3, 10, 5, 16\])

### md:list(\[3, 10, 5\])

Yes.

### md:append(\[3, 10, 5\], \[16\], ?C35)

- md:append(\[3, 10, 5\], \[16\], \[3, 10, 5, 16\])

### md:join(\[`all([7, 22, 11])`, `one(34)`\], ?S33)

- md:join(\[`all([7, 22, 11])`, `one(34)`\], \[7, 22, 11, 34\])

### md:list(\[7, 22, 11\])

Yes.

### md:append(\[7, 22, 11\], \[34\], ?D35)

- md:append(\[7, 22, 11\], \[34\], \[7, 22, 11, 34\])

### md:append(\[22, 11\], \[34\], ?E35)

- md:append(\[22, 11\], \[34\], \[22, 11, 34\])

### md:join(\[`all([11, 34, 17])`, `one(52)`\], ?S33)

- md:join(\[`all([11, 34, 17])`, `one(52)`\], \[11, 34, 17, 52\])

### md:list(\[11, 34, 17\])

Yes.

### md:append(\[11, 34, 17\], \[52\], ?F35)

- md:append(\[11, 34, 17\], \[52\], \[11, 34, 17, 52\])

### md:append(\[34, 17\], \[52\], ?G35)

- md:append(\[34, 17\], \[52\], \[34, 17, 52\])

### md:compare(eq, md:native(`mod(23, 2)`, \[23\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 23), 1)`, \[23\]))

- md:is(70, md:native(`add(mul(3, 23), 1)`, \[23\]))

### md:eval(md:native(`add(mul(3, 23), 1)`, \[23\]), ?H35)

- md:eval(md:native(`add(mul(3, 23), 1)`, \[23\]), 70)

### md:join(\[`all([15, 46, 23])`, `one(70)`\], ?S33)

- md:join(\[`all([15, 46, 23])`, `one(70)`\], \[15, 46, 23, 70\])

### md:list(\[15, 46, 23\])

Yes.

### md:join(\[`one(70)`\], ?I35)

- md:join(\[`one(70)`\], \[70\])

### md:append(\[15, 46, 23\], \[70\], ?J35)

- md:append(\[15, 46, 23\], \[70\], \[15, 46, 23, 70\])

### md:append(\[46, 23\], \[70\], ?K35)

- md:append(\[46, 23\], \[70\], \[46, 23, 70\])

### md:append(\[23\], \[70\], ?L35)

- md:append(\[23\], \[70\], \[23, 70\])

### md:append("\[\]", \[70\], ?M35)

- md:append("\[\]", \[70\], \[70\])

### md:compare(eq, md:native(`mod(26, 2)`, \[26\]), 1)

No.

### md:compare(eq, md:native(`mod(29, 2)`, \[29\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 29), 1)`, \[29\]))

- md:is(88, md:native(`add(mul(3, 29), 1)`, \[29\]))

### md:eval(md:native(`add(mul(3, 29), 1)`, \[29\]), ?N35)

- md:eval(md:native(`add(mul(3, 29), 1)`, \[29\]), 88)

### md:join(\[`all([19, 58, 29])`, `one(88)`\], ?S33)

- md:join(\[`all([19, 58, 29])`, `one(88)`\], \[19, 58, 29, 88\])

### md:list(\[19, 58, 29\])

Yes.

### md:join(\[`one(88)`\], ?O35)

- md:join(\[`one(88)`\], \[88\])

### md:append(\[19, 58, 29\], \[88\], ?P35)

- md:append(\[19, 58, 29\], \[88\], \[19, 58, 29, 88\])

### md:append(\[58, 29\], \[88\], ?Q35)

- md:append(\[58, 29\], \[88\], \[58, 29, 88\])

### md:append(\[29\], \[88\], ?R35)

- md:append(\[29\], \[88\], \[29, 88\])

### md:append("\[\]", \[88\], ?S35)

- md:append("\[\]", \[88\], \[88\])

### md:join(\[`all([6, 3, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([6, 3, 10, 5])`, `one(16)`\], \[6, 3, 10, 5, 16\])

### md:list(\[6, 3, 10, 5\])

Yes.

### md:append(\[6, 3, 10, 5\], \[16\], ?T35)

- md:append(\[6, 3, 10, 5\], \[16\], \[6, 3, 10, 5, 16\])

### md:join(\[`all([14, 7, 22, 11])`, `one(34)`\], ?S33)

- md:join(\[`all([14, 7, 22, 11])`, `one(34)`\], \[14, 7, 22, 11, 34\])

### md:list(\[14, 7, 22, 11\])

Yes.

### md:append(\[14, 7, 22, 11\], \[34\], ?U35)

- md:append(\[14, 7, 22, 11\], \[34\], \[14, 7, 22, 11, 34\])

### md:compare(eq, md:native(`mod(70, 2)`, \[70\]), 1)

No.

### md:compare(eq, md:native(`mod(88, 2)`, \[88\]), 1)

No.

### md:join(\[`all([9, 28, 14, 7])`, `one(22)`\], ?S33)

- md:join(\[`all([9, 28, 14, 7])`, `one(22)`\], \[9, 28, 14, 7, 22\])

### md:list(\[9, 28, 14, 7\])

Yes.

### md:append(\[9, 28, 14, 7\], \[22\], ?V35)

- md:append(\[9, 28, 14, 7\], \[22\], \[9, 28, 14, 7, 22\])

### md:append(\[28, 14, 7\], \[22\], ?W35)

- md:append(\[28, 14, 7\], \[22\], \[28, 14, 7, 22\])

### md:join(\[`all([17, 52, 26, 13])`, `one(40)`\], ?S33)

- md:join(\[`all([17, 52, 26, 13])`, `one(40)`\], \[17, 52, 26, 13, 40\])

### md:list(\[17, 52, 26, 13\])

Yes.

### md:append(\[17, 52, 26, 13\], \[40\], ?X35)

- md:append(\[17, 52, 26, 13\], \[40\], \[17, 52, 26, 13, 40\])

### md:append(\[52, 26, 13\], \[40\], ?Y35)

- md:append(\[52, 26, 13\], \[40\], \[52, 26, 13, 40\])

### md:append(\[26, 13\], \[40\], ?Z35)

- md:append(\[26, 13\], \[40\], \[26, 13, 40\])

### md:join(\[`all([18, 9, 28, 14, 7])`, `one(22)`\], ?S33)

- md:join(\[`all([18, 9, 28, 14, 7])`, `one(22)`\], \[18, 9, 28, 14, 7, 22\])

### md:list(\[18, 9, 28, 14, 7\])

Yes.

### md:append(\[18, 9, 28, 14, 7\], \[22\], ?A36)

- md:append(\[18, 9, 28, 14, 7\], \[22\], \[18, 9, 28, 14, 7, 22\])

### md:join(\[`all([12, 6, 3, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([12, 6, 3, 10, 5])`, `one(16)`\], \[12, 6, 3, 10, 5, 16\])

### md:list(\[12, 6, 3, 10, 5\])

Yes.

### md:append(\[12, 6, 3, 10, 5\], \[16\], ?B36)

- md:append(\[12, 6, 3, 10, 5\], \[16\], \[12, 6, 3, 10, 5, 16\])

### md:join(\[`all([7, 22, 11, 34, 17])`, `one(52)`\], ?S33)

- md:join(\[`all([7, 22, 11, 34, 17])`, `one(52)`\], \[7, 22, 11, 34, 17, 52\])

### md:list(\[7, 22, 11, 34, 17\])

Yes.

### md:append(\[7, 22, 11, 34, 17\], \[52\], ?C36)

- md:append(\[7, 22, 11, 34, 17\], \[52\], \[7, 22, 11, 34, 17, 52\])

### md:append(\[22, 11, 34, 17\], \[52\], ?D36)

- md:append(\[22, 11, 34, 17\], \[52\], \[22, 11, 34, 17, 52\])

### md:compare(eq, md:native(`mod(35, 2)`, \[35\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 35), 1)`, \[35\]))

- md:is(106, md:native(`add(mul(3, 35), 1)`, \[35\]))

### md:eval(md:native(`add(mul(3, 35), 1)`, \[35\]), ?E36)

- md:eval(md:native(`add(mul(3, 35), 1)`, \[35\]), 106)

### md:join(\[`all([15, 46, 23, 70, 35])`, `one(106)`\], ?S33)

- md:join(\[`all([15, 46, 23, 70, 35])`, `one(106)`\], \[15, 46, 23, 70, 35, 106\])

### md:list(\[15, 46, 23, 70, 35\])

Yes.

### md:join(\[`one(106)`\], ?F36)

- md:join(\[`one(106)`\], \[106\])

### md:append(\[15, 46, 23, 70, 35\], \[106\], ?G36)

- md:append(\[15, 46, 23, 70, 35\], \[106\], \[15, 46, 23, 70, 35, 106\])

### md:append(\[46, 23, 70, 35\], \[106\], ?H36)

- md:append(\[46, 23, 70, 35\], \[106\], \[46, 23, 70, 35, 106\])

### md:append(\[23, 70, 35\], \[106\], ?I36)

- md:append(\[23, 70, 35\], \[106\], \[23, 70, 35, 106\])

### md:append(\[70, 35\], \[106\], ?J36)

- md:append(\[70, 35\], \[106\], \[70, 35, 106\])

### md:append(\[35\], \[106\], ?K36)

- md:append(\[35\], \[106\], \[35, 106\])

### md:append("\[\]", \[106\], ?L36)

- md:append("\[\]", \[106\], \[106\])

### md:compare(eq, md:native(`mod(44, 2)`, \[44\]), 1)

No.

### md:join(\[`all([14, 7, 22, 11, 34, 17])`, `one(52)`\], ?S33)

- md:join(\[`all([14, 7, 22, 11, 34, 17])`, `one(52)`\], \[14, 7, 22, 11, 34, 17, 52\])

### md:list(\[14, 7, 22, 11, 34, 17\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17\], \[52\], ?M36)

- md:append(\[14, 7, 22, 11, 34, 17\], \[52\], \[14, 7, 22, 11, 34, 17, 52\])

### md:compare(eq, md:native(`mod(106, 2)`, \[106\]), 1)

No.

### md:join(\[`all([13, 40, 20, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([13, 40, 20, 10, 5])`, `one(16)`\], \[13, 40, 20, 10, 5, 16\])

### md:list(\[13, 40, 20, 10, 5\])

Yes.

### md:append(\[13, 40, 20, 10, 5\], \[16\], ?N36)

- md:append(\[13, 40, 20, 10, 5\], \[16\], \[13, 40, 20, 10, 5, 16\])

### md:append(\[40, 20, 10, 5\], \[16\], ?O36)

- md:append(\[40, 20, 10, 5\], \[16\], \[40, 20, 10, 5, 16\])

### md:join(\[`all([11, 34, 17, 52, 26, 13])`, `one(40)`\], ?S33)

- md:join(\[`all([11, 34, 17, 52, 26, 13])`, `one(40)`\], \[11, 34, 17, 52, 26, 13, 40\])

### md:list(\[11, 34, 17, 52, 26, 13\])

Yes.

### md:append(\[11, 34, 17, 52, 26, 13\], \[40\], ?P36)

- md:append(\[11, 34, 17, 52, 26, 13\], \[40\], \[11, 34, 17, 52, 26, 13, 40\])

### md:append(\[34, 17, 52, 26, 13\], \[40\], ?Q36)

- md:append(\[34, 17, 52, 26, 13\], \[40\], \[34, 17, 52, 26, 13, 40\])

### md:join(\[`all([9, 28, 14, 7, 22, 11])`, `one(34)`\], ?S33)

- md:join(\[`all([9, 28, 14, 7, 22, 11])`, `one(34)`\], \[9, 28, 14, 7, 22, 11, 34\])

### md:list(\[9, 28, 14, 7, 22, 11\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11\], \[34\], ?R36)

- md:append(\[9, 28, 14, 7, 22, 11\], \[34\], \[9, 28, 14, 7, 22, 11, 34\])

### md:append(\[28, 14, 7, 22, 11\], \[34\], ?S36)

- md:append(\[28, 14, 7, 22, 11\], \[34\], \[28, 14, 7, 22, 11, 34\])

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11])`, `one(34)`\], ?S33)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11])`, `one(34)`\], \[18, 9, 28, 14, 7, 22, 11, 34\])

### md:list(\[18, 9, 28, 14, 7, 22, 11\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11\], \[34\], ?T36)

- md:append(\[18, 9, 28, 14, 7, 22, 11\], \[34\], \[18, 9, 28, 14, 7, 22, 11, 34\])

### md:compare(eq, md:native(`mod(53, 2)`, \[53\]), 1)

Yes.

### md:is(?Q33, md:native(`add(mul(3, 53), 1)`, \[53\]))

- md:is(160, md:native(`add(mul(3, 53), 1)`, \[53\]))

### md:eval(md:native(`add(mul(3, 53), 1)`, \[53\]), ?U36)

- md:eval(md:native(`add(mul(3, 53), 1)`, \[53\]), 160)

### md:join(\[`all([15, 46, 23, 70, 35, 106, 53])`, `one(160)`\], ?S33)

- md:join(\[`all([15, 46, 23, 70, 35, 106, 53])`, `one(160)`\], \[15, 46, 23, 70, 35, 106, 53, 160\])

### md:list(\[15, 46, 23, 70, 35, 106, 53\])

Yes.

### md:join(\[`one(160)`\], ?V36)

- md:join(\[`one(160)`\], \[160\])

### md:append(\[15, 46, 23, 70, 35, 106, 53\], \[160\], ?W36)

- md:append(\[15, 46, 23, 70, 35, 106, 53\], \[160\], \[15, 46, 23, 70, 35, 106, 53, 160\])

### md:append(\[46, 23, 70, 35, 106, 53\], \[160\], ?X36)

- md:append(\[46, 23, 70, 35, 106, 53\], \[160\], \[46, 23, 70, 35, 106, 53, 160\])

### md:append(\[23, 70, 35, 106, 53\], \[160\], ?Y36)

- md:append(\[23, 70, 35, 106, 53\], \[160\], \[23, 70, 35, 106, 53, 160\])

### md:append(\[70, 35, 106, 53\], \[160\], ?Z36)

- md:append(\[70, 35, 106, 53\], \[160\], \[70, 35, 106, 53, 160\])

### md:append(\[35, 106, 53\], \[160\], ?A37)

- md:append(\[35, 106, 53\], \[160\], \[35, 106, 53, 160\])

### md:append(\[106, 53\], \[160\], ?B37)

- md:append(\[106, 53\], \[160\], \[106, 53, 160\])

### md:append(\[53\], \[160\], ?C37)

- md:append(\[53\], \[160\], \[53, 160\])

### md:append("\[\]", \[160\], ?D37)

- md:append("\[\]", \[160\], \[160\])

### md:compare(eq, md:native(`mod(160, 2)`, \[160\]), 1)

No.

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11])`, `one(34)`\], ?S33)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11])`, `one(34)`\], \[19, 58, 29, 88, 44, 22, 11, 34\])

### md:list(\[19, 58, 29, 88, 44, 22, 11\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11\], \[34\], ?E37)

- md:append(\[19, 58, 29, 88, 44, 22, 11\], \[34\], \[19, 58, 29, 88, 44, 22, 11, 34\])

### md:append(\[58, 29, 88, 44, 22, 11\], \[34\], ?F37)

- md:append(\[58, 29, 88, 44, 22, 11\], \[34\], \[58, 29, 88, 44, 22, 11, 34\])

### md:append(\[29, 88, 44, 22, 11\], \[34\], ?G37)

- md:append(\[29, 88, 44, 22, 11\], \[34\], \[29, 88, 44, 22, 11, 34\])

### md:append(\[88, 44, 22, 11\], \[34\], ?H37)

- md:append(\[88, 44, 22, 11\], \[34\], \[88, 44, 22, 11, 34\])

### md:append(\[44, 22, 11\], \[34\], ?I37)

- md:append(\[44, 22, 11\], \[34\], \[44, 22, 11, 34\])

### md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13])`, `one(40)`\], ?S33)

- md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13])`, `one(40)`\], \[7, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:list(\[7, 22, 11, 34, 17, 52, 26, 13\])

Yes.

### md:append(\[7, 22, 11, 34, 17, 52, 26, 13\], \[40\], ?J37)

- md:append(\[7, 22, 11, 34, 17, 52, 26, 13\], \[40\], \[7, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:append(\[22, 11, 34, 17, 52, 26, 13\], \[40\], ?K37)

- md:append(\[22, 11, 34, 17, 52, 26, 13\], \[40\], \[22, 11, 34, 17, 52, 26, 13, 40\])

### md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13])`, `one(40)`\], ?S33)

- md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13])`, `one(40)`\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:list(\[14, 7, 22, 11, 34, 17, 52, 26, 13\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13\], \[40\], ?L37)

- md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13\], \[40\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17])`, `one(52)`\], ?S33)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17])`, `one(52)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17\], \[52\], ?M37)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17\], \[52\], \[9, 28, 14, 7, 22, 11, 34, 17, 52\])

### md:append(\[28, 14, 7, 22, 11, 34, 17\], \[52\], ?N37)

- md:append(\[28, 14, 7, 22, 11, 34, 17\], \[52\], \[28, 14, 7, 22, 11, 34, 17, 52\])

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17])`, `one(52)`\], ?S33)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17])`, `one(52)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17\], \[52\], ?O37)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17\], \[52\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52\])

### md:compare(eq, md:native(`mod(80, 2)`, \[80\]), 1)

No.

### md:join(\[`all([17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], \[17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:list(\[17, 52, 26, 13, 40, 20, 10, 5\])

Yes.

### md:append(\[17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?P37)

- md:append(\[17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:append(\[52, 26, 13, 40, 20, 10, 5\], \[16\], ?Q37)

- md:append(\[52, 26, 13, 40, 20, 10, 5\], \[16\], \[52, 26, 13, 40, 20, 10, 5, 16\])

### md:append(\[26, 13, 40, 20, 10, 5\], \[16\], ?R37)

- md:append(\[26, 13, 40, 20, 10, 5\], \[16\], \[26, 13, 40, 20, 10, 5, 16\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17])`, `one(52)`\], ?S33)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17])`, `one(52)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17\], \[52\], ?S37)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17\], \[52\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17\], \[52\], ?T37)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17\], \[52\], \[58, 29, 88, 44, 22, 11, 34, 17, 52\])

### md:append(\[29, 88, 44, 22, 11, 34, 17\], \[52\], ?U37)

- md:append(\[29, 88, 44, 22, 11, 34, 17\], \[52\], \[29, 88, 44, 22, 11, 34, 17, 52\])

### md:append(\[88, 44, 22, 11, 34, 17\], \[52\], ?V37)

- md:append(\[88, 44, 22, 11, 34, 17\], \[52\], \[88, 44, 22, 11, 34, 17, 52\])

### md:append(\[44, 22, 11, 34, 17\], \[52\], ?W37)

- md:append(\[44, 22, 11, 34, 17\], \[52\], \[44, 22, 11, 34, 17, 52\])

### md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:list(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Yes.

### md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?X37)

- md:append(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:append(\[34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?Y37)

- md:append(\[34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13])`, `one(40)`\], ?S33)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13])`, `one(40)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\], \[40\], ?Z37)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\], \[40\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13\], \[40\], ?A38)

- md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13\], \[40\], \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13])`, `one(40)`\], ?S33)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13])`, `one(40)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\], \[40\], ?B38)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13\], \[40\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:list(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Yes.

### md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?C38)

- md:append(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?D38)

- md:append(\[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:list(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Yes.

### md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?E38)

- md:append(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13])`, `one(40)`\], ?S33)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13])`, `one(40)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\], \[40\], ?F38)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\], \[40\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\], \[40\], ?G38)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13\], \[40\], \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13\], \[40\], ?H38)

- md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13\], \[40\], \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13\], \[40\], ?I38)

- md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13\], \[40\], \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:append(\[44, 22, 11, 34, 17, 52, 26, 13\], \[40\], ?J38)

- md:append(\[44, 22, 11, 34, 17, 52, 26, 13\], \[40\], \[44, 22, 11, 34, 17, 52, 26, 13, 40\])

### md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5])`, `one(16)`\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\])

### md:list(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\])

Yes.

### md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\], \[16\], ?K38)

- md:append(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\], \[16\], \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\])

### md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\], \[16\], ?L38)

- md:append(\[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\], \[16\], \[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\])

### md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\], \[16\], ?M38)

- md:append(\[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5\], \[16\], \[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\])

### md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10, 5\], \[16\], ?N38)

- md:append(\[70, 35, 106, 53, 160, 80, 40, 20, 10, 5\], \[16\], \[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16\])

### md:append(\[35, 106, 53, 160, 80, 40, 20, 10, 5\], \[16\], ?O38)

- md:append(\[35, 106, 53, 160, 80, 40, 20, 10, 5\], \[16\], \[35, 106, 53, 160, 80, 40, 20, 10, 5, 16\])

### md:append(\[106, 53, 160, 80, 40, 20, 10, 5\], \[16\], ?P38)

- md:append(\[106, 53, 160, 80, 40, 20, 10, 5\], \[16\], \[106, 53, 160, 80, 40, 20, 10, 5, 16\])

### md:append(\[53, 160, 80, 40, 20, 10, 5\], \[16\], ?Q38)

- md:append(\[53, 160, 80, 40, 20, 10, 5\], \[16\], \[53, 160, 80, 40, 20, 10, 5, 16\])

### md:append(\[160, 80, 40, 20, 10, 5\], \[16\], ?R38)

- md:append(\[160, 80, 40, 20, 10, 5\], \[16\], \[160, 80, 40, 20, 10, 5, 16\])

### md:append(\[80, 40, 20, 10, 5\], \[16\], ?S38)

- md:append(\[80, 40, 20, 10, 5\], \[16\], \[80, 40, 20, 10, 5, 16\])

### md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Yes.

### md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?T38)

- md:append(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?U38)

- md:append(\[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Yes.

### md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?V38)

- md:append(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], ?S33)

- md:join(\[`all([19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5])`, `one(16)`\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\])

Yes.

### md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?W38)

- md:append(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?X38)

- md:append(\[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?Y38)

- md:append(\[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?Z38)

- md:append(\[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], ?A39)

- md:append(\[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5\], \[16\], \[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16\])

### md:is(?B39, md:native(`add(mul(10, 0), 1)`, \[0, 1\]))

- md:is(1, md:native(`add(mul(10, 0), 1)`, \[0, 1\]))

### md:eval(md:native(`add(mul(10, 0), 1)`, \[0, 1\]), ?C39)

- md:eval(md:native(`add(mul(10, 0), 1)`, \[0, 1\]), 1)

### md:all\_native(\[0, 1\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:is(?B39, md:native(`add(mul(10, 0), 2)`, \[0, 2\]))

- md:is(2, md:native(`add(mul(10, 0), 2)`, \[0, 2\]))

### md:eval(md:native(`add(mul(10, 0), 2)`, \[0, 2\]), ?D39)

- md:eval(md:native(`add(mul(10, 0), 2)`, \[0, 2\]), 2)

### md:all\_native(\[0, 2\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 0), 3)`, \[0, 3\]))

- md:is(3, md:native(`add(mul(10, 0), 3)`, \[0, 3\]))

### md:eval(md:native(`add(mul(10, 0), 3)`, \[0, 3\]), ?E39)

- md:eval(md:native(`add(mul(10, 0), 3)`, \[0, 3\]), 3)

### md:all\_native(\[0, 3\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 0), 4)`, \[0, 4\]))

- md:is(4, md:native(`add(mul(10, 0), 4)`, \[0, 4\]))

### md:eval(md:native(`add(mul(10, 0), 4)`, \[0, 4\]), ?F39)

- md:eval(md:native(`add(mul(10, 0), 4)`, \[0, 4\]), 4)

### md:all\_native(\[0, 4\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 0), 5)`, \[0, 5\]))

- md:is(5, md:native(`add(mul(10, 0), 5)`, \[0, 5\]))

### md:eval(md:native(`add(mul(10, 0), 5)`, \[0, 5\]), ?G39)

- md:eval(md:native(`add(mul(10, 0), 5)`, \[0, 5\]), 5)

### md:all\_native(\[0, 5\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 0), 6)`, \[0, 6\]))

- md:is(6, md:native(`add(mul(10, 0), 6)`, \[0, 6\]))

### md:eval(md:native(`add(mul(10, 0), 6)`, \[0, 6\]), ?H39)

- md:eval(md:native(`add(mul(10, 0), 6)`, \[0, 6\]), 6)

### md:all\_native(\[0, 6\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 0), 7)`, \[0, 7\]))

- md:is(7, md:native(`add(mul(10, 0), 7)`, \[0, 7\]))

### md:eval(md:native(`add(mul(10, 0), 7)`, \[0, 7\]), ?I39)

- md:eval(md:native(`add(mul(10, 0), 7)`, \[0, 7\]), 7)

### md:all\_native(\[0, 7\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 0), 8)`, \[0, 8\]))

- md:is(8, md:native(`add(mul(10, 0), 8)`, \[0, 8\]))

### md:eval(md:native(`add(mul(10, 0), 8)`, \[0, 8\]), ?J39)

- md:eval(md:native(`add(mul(10, 0), 8)`, \[0, 8\]), 8)

### md:all\_native(\[0, 8\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 0), 9)`, \[0, 9\]))

- md:is(9, md:native(`add(mul(10, 0), 9)`, \[0, 9\]))

### md:eval(md:native(`add(mul(10, 0), 9)`, \[0, 9\]), ?K39)

- md:eval(md:native(`add(mul(10, 0), 9)`, \[0, 9\]), 9)

### md:all\_native(\[0, 9\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 0), 10)`, \[0, 10\]))

- md:is(10, md:native(`add(mul(10, 0), 10)`, \[0, 10\]))

### md:eval(md:native(`add(mul(10, 0), 10)`, \[0, 10\]), ?L39)

- md:eval(md:native(`add(mul(10, 0), 10)`, \[0, 10\]), 10)

### md:all\_native(\[0, 10\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 1), 1)`, \[1, 1\]))

- md:is(11, md:native(`add(mul(10, 1), 1)`, \[1, 1\]))

### md:eval(md:native(`add(mul(10, 1), 1)`, \[1, 1\]), ?M39)

- md:eval(md:native(`add(mul(10, 1), 1)`, \[1, 1\]), 11)

### md:all\_native(\[1, 1\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 1), 2)`, \[1, 2\]))

- md:is(12, md:native(`add(mul(10, 1), 2)`, \[1, 2\]))

### md:eval(md:native(`add(mul(10, 1), 2)`, \[1, 2\]), ?N39)

- md:eval(md:native(`add(mul(10, 1), 2)`, \[1, 2\]), 12)

### md:all\_native(\[1, 2\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 1), 3)`, \[1, 3\]))

- md:is(13, md:native(`add(mul(10, 1), 3)`, \[1, 3\]))

### md:eval(md:native(`add(mul(10, 1), 3)`, \[1, 3\]), ?O39)

- md:eval(md:native(`add(mul(10, 1), 3)`, \[1, 3\]), 13)

### md:all\_native(\[1, 3\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 1), 4)`, \[1, 4\]))

- md:is(14, md:native(`add(mul(10, 1), 4)`, \[1, 4\]))

### md:eval(md:native(`add(mul(10, 1), 4)`, \[1, 4\]), ?P39)

- md:eval(md:native(`add(mul(10, 1), 4)`, \[1, 4\]), 14)

### md:all\_native(\[1, 4\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 1), 5)`, \[1, 5\]))

- md:is(15, md:native(`add(mul(10, 1), 5)`, \[1, 5\]))

### md:eval(md:native(`add(mul(10, 1), 5)`, \[1, 5\]), ?Q39)

- md:eval(md:native(`add(mul(10, 1), 5)`, \[1, 5\]), 15)

### md:all\_native(\[1, 5\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 1), 6)`, \[1, 6\]))

- md:is(16, md:native(`add(mul(10, 1), 6)`, \[1, 6\]))

### md:eval(md:native(`add(mul(10, 1), 6)`, \[1, 6\]), ?R39)

- md:eval(md:native(`add(mul(10, 1), 6)`, \[1, 6\]), 16)

### md:all\_native(\[1, 6\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 1), 7)`, \[1, 7\]))

- md:is(17, md:native(`add(mul(10, 1), 7)`, \[1, 7\]))

### md:eval(md:native(`add(mul(10, 1), 7)`, \[1, 7\]), ?S39)

- md:eval(md:native(`add(mul(10, 1), 7)`, \[1, 7\]), 17)

### md:all\_native(\[1, 7\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 1), 8)`, \[1, 8\]))

- md:is(18, md:native(`add(mul(10, 1), 8)`, \[1, 8\]))

### md:eval(md:native(`add(mul(10, 1), 8)`, \[1, 8\]), ?T39)

- md:eval(md:native(`add(mul(10, 1), 8)`, \[1, 8\]), 18)

### md:all\_native(\[1, 8\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 1), 9)`, \[1, 9\]))

- md:is(19, md:native(`add(mul(10, 1), 9)`, \[1, 9\]))

### md:eval(md:native(`add(mul(10, 1), 9)`, \[1, 9\]), ?U39)

- md:eval(md:native(`add(mul(10, 1), 9)`, \[1, 9\]), 19)

### md:all\_native(\[1, 9\])

Yes.

### md:is(?B39, md:native(`add(mul(10, 1), 10)`, \[1, 10\]))

- md:is(20, md:native(`add(mul(10, 1), 10)`, \[1, 10\]))

### md:eval(md:native(`add(mul(10, 1), 10)`, \[1, 10\]), ?V39)

- md:eval(md:native(`add(mul(10, 1), 10)`, \[1, 10\]), 20)

### md:all\_native(\[1, 10\])

Yes.

### question 2(?W39, ?X39)

- question 2(18, 21)
- question 2(19, 21)

### longest(?Y39, ?Z39)

- longest(18, 21)
- longest(19, 21)

### md:length(\[1\], ?A40)

- md:length(\[1\], 1)

### md:list(\[1\])

Yes.

### md:is(?B40, md:native(`add(20, 1)`, \[20\]))

- md:is(21, md:native(`add(20, 1)`, \[20\]))

### md:eval(md:native(`add(20, 1)`, \[20\]), ?C40)

- md:eval(md:native(`add(20, 1)`, \[20\]), 21)

### md:max(\[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?D40)

- md:max(\[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 21)

### md:compare(eq, 1, 21)

No.

### md:order(1, 21, ?E40)

- md:order(1, 21, "\<")

### md:srl\_compare(1, 21, ?F40)

- md:srl\_compare(1, 21, "\<")

### md:length(\[2, 1\], ?A40)

- md:length(\[2, 1\], 2)

### md:list(\[2, 1\])

Yes.

### md:compare(eq, 2, 21)

No.

### md:order(2, 21, ?G40)

- md:order(2, 21, "\<")

### md:srl\_compare(2, 21, ?H40)

- md:srl\_compare(2, 21, "\<")

### md:length(\[4, 2, 1\], ?A40)

- md:length(\[4, 2, 1\], 3)

### md:list(\[4, 2, 1\])

Yes.

### md:compare(eq, 3, 21)

No.

### md:order(3, 21, ?I40)

- md:order(3, 21, "\<")

### md:srl\_compare(3, 21, ?J40)

- md:srl\_compare(3, 21, "\<")

### md:length(\[8, 4, 2, 1\], ?A40)

- md:length(\[8, 4, 2, 1\], 4)

### md:list(\[8, 4, 2, 1\])

Yes.

### md:compare(eq, 4, 21)

No.

### md:order(4, 21, ?K40)

- md:order(4, 21, "\<")

### md:srl\_compare(4, 21, ?L40)

- md:srl\_compare(4, 21, "\<")

### md:length(\[16, 8, 4, 2, 1\], ?A40)

- md:length(\[16, 8, 4, 2, 1\], 5)

### md:list(\[16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 5, 21)

No.

### md:order(5, 21, ?M40)

- md:order(5, 21, "\<")

### md:srl\_compare(5, 21, ?N40)

- md:srl\_compare(5, 21, "\<")

### md:length(\[5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[5, 16, 8, 4, 2, 1\], 6)

### md:list(\[5, 16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 6, 21)

No.

### md:order(6, 21, ?O40)

- md:order(6, 21, "\<")

### md:srl\_compare(6, 21, ?P40)

- md:srl\_compare(6, 21, "\<")

### md:length(\[10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[10, 5, 16, 8, 4, 2, 1\], 7)

### md:list(\[10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 7, 21)

No.

### md:order(7, 21, ?Q40)

- md:order(7, 21, "\<")

### md:srl\_compare(7, 21, ?R40)

- md:srl\_compare(7, 21, "\<")

### md:length(\[20, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[20, 10, 5, 16, 8, 4, 2, 1\], 8)

### md:list(\[20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 8, 21)

No.

### md:order(8, 21, ?S40)

- md:order(8, 21, "\<")

### md:srl\_compare(8, 21, ?T40)

- md:srl\_compare(8, 21, "\<")

### md:length(\[3, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[3, 10, 5, 16, 8, 4, 2, 1\], 8)

### md:list(\[3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:length(\[6, 3, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[6, 3, 10, 5, 16, 8, 4, 2, 1\], 9)

### md:list(\[6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 9, 21)

No.

### md:order(9, 21, ?U40)

- md:order(9, 21, "\<")

### md:srl\_compare(9, 21, ?V40)

- md:srl\_compare(9, 21, "\<")

### md:length(\[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\], 10)

### md:list(\[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 10, 21)

No.

### md:order(10, 21, ?W40)

- md:order(10, 21, "\<")

### md:srl\_compare(10, 21, ?X40)

- md:srl\_compare(10, 21, "\<")

### md:length(\[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], 10)

### md:list(\[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:length(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], 13)

### md:list(\[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 13, 21)

No.

### md:order(13, 21, ?Y40)

- md:order(13, 21, "\<")

### md:srl\_compare(13, 21, ?Z40)

- md:srl\_compare(13, 21, "\<")

### md:length(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], 15)

### md:list(\[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 15, 21)

No.

### md:order(15, 21, ?A41)

- md:order(15, 21, "\<")

### md:srl\_compare(15, 21, ?B41)

- md:srl\_compare(15, 21, "\<")

### md:length(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], 17)

### md:list(\[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 17, 21)

No.

### md:order(17, 21, ?C41)

- md:order(17, 21, "\<")

### md:srl\_compare(17, 21, ?D41)

- md:srl\_compare(17, 21, "\<")

### md:length(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], 18)

### md:list(\[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 18, 21)

No.

### md:order(18, 21, ?E41)

- md:order(18, 21, "\<")

### md:srl\_compare(18, 21, ?F41)

- md:srl\_compare(18, 21, "\<")

### md:length(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\], 18)

### md:list(\[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:length(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], 20)

### md:list(\[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 20, 21)

No.

### md:order(20, 21, ?G41)

- md:order(20, 21, "\<")

### md:srl\_compare(20, 21, ?H41)

- md:srl\_compare(20, 21, "\<")

### md:length(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], 21)

### md:list(\[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:compare(eq, 21, 21)

Yes.

### md:order(21, 21, ?I41)

- md:order(21, 21, "=")

### md:srl\_compare(21, 21, ?J41)

- md:srl\_compare(21, 21, "=")

### md:length(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], ?A40)

- md:length(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\], 21)

### md:list(\[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:furthest(max, \[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 1, ?K41)

- md:furthest(max, \[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 1, 21)

### md:run(max, \[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?L41, ?M41)

- md:run(max, \[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], \[2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 2)

### md:further(max, 2, 1, ?N41)

- md:further(max, 2, 1, 2)

### md:apply(max, \[2, 1\], ?O41)

- md:apply(max, \[2, 1\], 2)

### md:calculate(max, \[2, 1\], ?P41)

- md:calculate(max, \[2, 1\], 2)

### md:furthest(max, \[2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 2, ?Q41)

- md:furthest(max, \[2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 2, 21)

### md:run(max, \[2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?R41, ?S41)

- md:run(max, \[2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], \[4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 4)

### md:further(max, 4, 2, ?T41)

- md:further(max, 4, 2, 4)

### md:apply(max, \[4, 2\], ?U41)

- md:apply(max, \[4, 2\], 4)

### md:calculate(max, \[4, 2\], ?V41)

- md:calculate(max, \[4, 2\], 4)

### md:order(4, 2, ?W41)

- md:order(4, 2, "\>")

### md:srl\_compare(4, 2, ?X41)

- md:srl\_compare(4, 2, "\>")

### md:furthest(max, \[4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 4, ?Y41)

- md:furthest(max, \[4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 4, 21)

### md:run(max, \[4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?Z41, ?A42)

- md:run(max, \[4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], \[6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 6)

### md:further(max, 6, 4, ?B42)

- md:further(max, 6, 4, 6)

### md:apply(max, \[6, 4\], ?C42)

- md:apply(max, \[6, 4\], 6)

### md:calculate(max, \[6, 4\], ?D42)

- md:calculate(max, \[6, 4\], 6)

### md:order(6, 4, ?E42)

- md:order(6, 4, "\>")

### md:srl\_compare(6, 4, ?F42)

- md:srl\_compare(6, 4, "\>")

### md:furthest(max, \[6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 6, ?G42)

- md:furthest(max, \[6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 6, 21)

### md:run(max, \[6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?H42, ?I42)

- md:run(max, \[6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], \[8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 8)

### md:further(max, 8, 6, ?J42)

- md:further(max, 8, 6, 8)

### md:apply(max, \[8, 6\], ?K42)

- md:apply(max, \[8, 6\], 8)

### md:calculate(max, \[8, 6\], ?L42)

- md:calculate(max, \[8, 6\], 8)

### md:order(8, 6, ?M42)

- md:order(8, 6, "\>")

### md:srl\_compare(8, 6, ?N42)

- md:srl\_compare(8, 6, "\>")

### md:furthest(max, \[8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 8, ?O42)

- md:furthest(max, \[8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 8, 21)

### md:run(max, \[8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?P42, ?Q42)

- md:run(max, \[8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], \[12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 11)

### md:further(max, 11, 8, ?R42)

- md:further(max, 11, 8, 11)

### md:apply(max, \[11, 8\], ?S42)

- md:apply(max, \[11, 8\], 11)

### md:calculate(max, \[11, 8\], ?T42)

- md:calculate(max, \[11, 8\], 11)

### md:order(11, 8, ?U42)

- md:order(11, 8, "\>")

### md:srl\_compare(11, 8, ?V42)

- md:srl\_compare(11, 8, "\>")

### md:furthest(max, \[12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 11, ?W42)

- md:furthest(max, \[12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 11, 21)

### md:run(max, \[12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?X42, ?Y42)

- md:run(max, \[12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], \[16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16)

### md:shortest(16, 0, ?Z42)

- md:shortest(16, 0, 16)

### md:further(max, 16, 11, ?A43)

- md:further(max, 16, 11, 16)

### md:apply(max, \[16, 11\], ?B43)

- md:apply(max, \[16, 11\], 16)

### md:calculate(max, \[16, 11\], ?C43)

- md:calculate(max, \[16, 11\], 16)

### md:order(16, 11, ?D43)

- md:order(16, 11, "\>")

### md:srl\_compare(16, 11, ?E43)

- md:srl\_compare(16, 11, "\>")

### md:furthest(max, \[16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, ?F43)

- md:furthest(max, \[16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, 21)

### md:run(max, \[16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?G43, ?H43)

No answers.

### md:further(max, 16, 16, ?I43)

- md:further(max, 16, 16, 16)

### md:apply(max, \[16, 16\], ?J43)

- md:apply(max, \[16, 16\], 16)

### md:calculate(max, \[16, 16\], ?K43)

- md:calculate(max, \[16, 16\], 16)

### md:order(16, 16, ?L43)

- md:order(16, 16, "=")

### md:srl\_compare(16, 16, ?M43)

- md:srl\_compare(16, 16, "=")

### md:furthest(max, \[16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, ?N43)

- md:furthest(max, \[16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, 21)

### md:run(max, \[16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?O43, ?P43)

No answers.

### md:furthest(max, \[16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, ?Q43)

- md:furthest(max, \[16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, 21)

### md:run(max, \[16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?R43, ?S43)

No answers.

### md:furthest(max, \[16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, ?T43)

- md:furthest(max, \[16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, 21)

### md:run(max, \[16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?U43, ?V43)

No answers.

### md:furthest(max, \[17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, ?W43)

- md:furthest(max, \[17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, 21)

### md:run(max, \[17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?X43, ?Y43)

No answers.

### md:further(max, 17, 16, ?Z43)

- md:further(max, 17, 16, 17)

### md:apply(max, \[17, 16\], ?A44)

- md:apply(max, \[17, 16\], 17)

### md:calculate(max, \[17, 16\], ?B44)

- md:calculate(max, \[17, 16\], 17)

### md:order(17, 16, ?C44)

- md:order(17, 16, "\>")

### md:srl\_compare(17, 16, ?D44)

- md:srl\_compare(17, 16, "\>")

### md:furthest(max, \[17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, ?E44)

- md:furthest(max, \[17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

### md:run(max, \[17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?F44, ?G44)

No answers.

### md:further(max, 17, 17, ?H44)

- md:further(max, 17, 17, 17)

### md:apply(max, \[17, 17\], ?I44)

- md:apply(max, \[17, 17\], 17)

### md:calculate(max, \[17, 17\], ?J44)

- md:calculate(max, \[17, 17\], 17)

### md:order(17, 17, ?K44)

- md:order(17, 17, "=")

### md:srl\_compare(17, 17, ?L44)

- md:srl\_compare(17, 17, "=")

### md:furthest(max, \[17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, ?M44)

- md:furthest(max, \[17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

### md:run(max, \[17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?N44, ?O44)

No answers.

### md:furthest(max, \[17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, ?P44)

- md:furthest(max, \[17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

### md:run(max, \[17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?Q44, ?R44)

No answers.

### md:furthest(max, \[17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, ?S44)

- md:furthest(max, \[17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

### md:run(max, \[17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?T44, ?U44)

No answers.

### md:furthest(max, \[17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, ?V44)

- md:furthest(max, \[17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

### md:run(max, \[17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?W44, ?X44)

No answers.

### md:furthest(max, \[18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, ?Y44)

- md:furthest(max, \[18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

### md:run(max, \[18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?Z44, ?A45)

No answers.

### md:further(max, 18, 17, ?B45)

- md:further(max, 18, 17, 18)

### md:apply(max, \[18, 17\], ?C45)

- md:apply(max, \[18, 17\], 18)

### md:calculate(max, \[18, 17\], ?D45)

- md:calculate(max, \[18, 17\], 18)

### md:order(18, 17, ?E45)

- md:order(18, 17, "\>")

### md:srl\_compare(18, 17, ?F45)

- md:srl\_compare(18, 17, "\>")

### md:furthest(max, \[18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, ?G45)

- md:furthest(max, \[18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, 21)

### md:run(max, \[18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?H45, ?I45)

No answers.

### md:further(max, 18, 18, ?J45)

- md:further(max, 18, 18, 18)

### md:apply(max, \[18, 18\], ?K45)

- md:apply(max, \[18, 18\], 18)

### md:calculate(max, \[18, 18\], ?L45)

- md:calculate(max, \[18, 18\], 18)

### md:order(18, 18, ?M45)

- md:order(18, 18, "=")

### md:srl\_compare(18, 18, ?N45)

- md:srl\_compare(18, 18, "=")

### md:furthest(max, \[18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, ?O45)

- md:furthest(max, \[18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, 21)

### md:run(max, \[18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?P45, ?Q45)

No answers.

### md:furthest(max, \[18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, ?R45)

- md:furthest(max, \[18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, 21)

### md:run(max, \[18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], ?S45, ?T45)

No answers.

### md:furthest(max, \[18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, ?U45)

- md:furthest(max, \[18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, 21)

### md:run(max, \[18, 19, 19, 19, 20, 20, 20, 21, 21\], ?V45, ?W45)

No answers.

### md:furthest(max, \[19, 19, 19, 20, 20, 20, 21, 21\], 18, ?X45)

- md:furthest(max, \[19, 19, 19, 20, 20, 20, 21, 21\], 18, 21)

### md:run(max, \[19, 19, 19, 20, 20, 20, 21, 21\], ?Y45, ?Z45)

No answers.

### md:further(max, 19, 18, ?A46)

- md:further(max, 19, 18, 19)

### md:apply(max, \[19, 18\], ?B46)

- md:apply(max, \[19, 18\], 19)

### md:calculate(max, \[19, 18\], ?C46)

- md:calculate(max, \[19, 18\], 19)

### md:order(19, 18, ?D46)

- md:order(19, 18, "\>")

### md:srl\_compare(19, 18, ?E46)

- md:srl\_compare(19, 18, "\>")

### md:furthest(max, \[19, 19, 20, 20, 20, 21, 21\], 19, ?F46)

- md:furthest(max, \[19, 19, 20, 20, 20, 21, 21\], 19, 21)

### md:run(max, \[19, 19, 20, 20, 20, 21, 21\], ?G46, ?H46)

No answers.

### md:further(max, 19, 19, ?I46)

- md:further(max, 19, 19, 19)

### md:apply(max, \[19, 19\], ?J46)

- md:apply(max, \[19, 19\], 19)

### md:calculate(max, \[19, 19\], ?K46)

- md:calculate(max, \[19, 19\], 19)

### md:order(19, 19, ?L46)

- md:order(19, 19, "=")

### md:srl\_compare(19, 19, ?M46)

- md:srl\_compare(19, 19, "=")

### md:furthest(max, \[19, 20, 20, 20, 21, 21\], 19, ?N46)

- md:furthest(max, \[19, 20, 20, 20, 21, 21\], 19, 21)

### md:run(max, \[19, 20, 20, 20, 21, 21\], ?O46, ?P46)

No answers.

### md:furthest(max, \[20, 20, 20, 21, 21\], 19, ?Q46)

- md:furthest(max, \[20, 20, 20, 21, 21\], 19, 21)

### md:run(max, \[20, 20, 20, 21, 21\], ?R46, ?S46)

No answers.

### md:further(max, 20, 19, ?T46)

- md:further(max, 20, 19, 20)

### md:apply(max, \[20, 19\], ?U46)

- md:apply(max, \[20, 19\], 20)

### md:calculate(max, \[20, 19\], ?V46)

- md:calculate(max, \[20, 19\], 20)

### md:order(20, 19, ?W46)

- md:order(20, 19, "\>")

### md:srl\_compare(20, 19, ?X46)

- md:srl\_compare(20, 19, "\>")

### md:furthest(max, \[20, 20, 21, 21\], 20, ?Y46)

- md:furthest(max, \[20, 20, 21, 21\], 20, 21)

### md:run(max, \[20, 20, 21, 21\], ?Z46, ?A47)

No answers.

### md:further(max, 20, 20, ?B47)

- md:further(max, 20, 20, 20)

### md:apply(max, \[20, 20\], ?C47)

- md:apply(max, \[20, 20\], 20)

### md:calculate(max, \[20, 20\], ?D47)

- md:calculate(max, \[20, 20\], 20)

### md:order(20, 20, ?E47)

- md:order(20, 20, "=")

### md:srl\_compare(20, 20, ?F47)

- md:srl\_compare(20, 20, "=")

### md:furthest(max, \[20, 21, 21\], 20, ?G47)

- md:furthest(max, \[20, 21, 21\], 20, 21)

### md:run(max, \[20, 21, 21\], ?H47, ?I47)

No answers.

### md:furthest(max, \[21, 21\], 20, ?J47)

- md:furthest(max, \[21, 21\], 20, 21)

### md:run(max, \[21, 21\], ?K47, ?L47)

No answers.

### md:further(max, 21, 20, ?M47)

- md:further(max, 21, 20, 21)

### md:number(21)

Yes.

### md:apply(max, \[21, 20\], ?N47)

- md:apply(max, \[21, 20\], 21)

### md:calculate(max, \[21, 20\], ?O47)

- md:calculate(max, \[21, 20\], 21)

### md:order(21, 20, ?P47)

- md:order(21, 20, "\>")

### md:srl\_compare(21, 20, ?Q47)

- md:srl\_compare(21, 20, "\>")

### md:furthest(max, \[21\], 21, ?R47)

- md:furthest(max, \[21\], 21, 21)

### md:run(max, \[21\], ?S47, ?T47)

No answers.

### md:further(max, 21, 21, ?U47)

- md:further(max, 21, 21, 21)

### md:apply(max, \[21, 21\], ?V47)

- md:apply(max, \[21, 21\], 21)

### md:calculate(max, \[21, 21\], ?W47)

- md:calculate(max, \[21, 21\], 21)

### md:furthest(max, "\[\]", 21, ?X47)

- md:furthest(max, "\[\]", 21, 21)

### question 3(?Y47)

No answers.

### lost(?Z47)

No answers.

### arrived(1)

Yes.

### arrived(2)

Yes.

### arrived(3)

Yes.

### arrived(4)

Yes.

### arrived(5)

Yes.

### arrived(6)

Yes.

### arrived(7)

Yes.

### arrived(8)

Yes.

### arrived(9)

Yes.

### arrived(10)

Yes.

### arrived(11)

Yes.

### arrived(12)

Yes.

### arrived(13)

Yes.

### arrived(14)

Yes.

### arrived(15)

Yes.

### arrived(16)

Yes.

### arrived(17)

Yes.

### arrived(18)

Yes.

### arrived(19)

Yes.

### arrived(20)

Yes.

### check 1 holds(?A48, ?B48)

- check 1 holds(1, \[1\])
- check 1 holds(2, \[2, 1\])
- check 1 holds(4, \[4, 2, 1\])
- check 1 holds(8, \[8, 4, 2, 1\])
- check 1 holds(16, \[16, 8, 4, 2, 1\])
- check 1 holds(5, \[5, 16, 8, 4, 2, 1\])
- check 1 holds(10, \[10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(20, \[20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(3, \[3, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])
- check 1 holds(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

### start(1)

Yes.

### md:in(1, \[1\])

Yes.

### md:member(1, \[1\])

Yes.

### md:member(1, "\[\]")

No.

### md:in(0, \[1\])

No.

### md:member(0, \[1\])

No.

### md:member(0, "\[\]")

No.

### start(2)

Yes.

### md:in(2, \[2, 1\])

Yes.

### md:member(2, \[2, 1\])

Yes.

### md:member(2, \[1\])

No.

### md:member(2, "\[\]")

No.

### md:in(1, \[2, 1\])

Yes.

### md:member(1, \[2, 1\])

Yes.

### md:in(0, \[2, 1\])

No.

### md:member(0, \[2, 1\])

No.

### start(4)

Yes.

### md:in(4, \[4, 2, 1\])

Yes.

### md:member(4, \[4, 2, 1\])

Yes.

### md:member(4, \[2, 1\])

No.

### md:member(4, \[1\])

No.

### md:member(4, "\[\]")

No.

### md:in(1, \[4, 2, 1\])

Yes.

### md:member(1, \[4, 2, 1\])

Yes.

### md:in(0, \[4, 2, 1\])

No.

### md:member(0, \[4, 2, 1\])

No.

### start(8)

Yes.

### md:in(8, \[8, 4, 2, 1\])

Yes.

### md:member(8, \[8, 4, 2, 1\])

Yes.

### md:member(8, \[4, 2, 1\])

No.

### md:member(8, \[2, 1\])

No.

### md:member(8, \[1\])

No.

### md:member(8, "\[\]")

No.

### md:in(1, \[8, 4, 2, 1\])

Yes.

### md:member(1, \[8, 4, 2, 1\])

Yes.

### md:in(0, \[8, 4, 2, 1\])

No.

### md:member(0, \[8, 4, 2, 1\])

No.

### start(16)

Yes.

### md:in(16, \[16, 8, 4, 2, 1\])

Yes.

### md:member(16, \[16, 8, 4, 2, 1\])

Yes.

### md:member(16, \[8, 4, 2, 1\])

No.

### md:member(16, \[4, 2, 1\])

No.

### md:member(16, \[2, 1\])

No.

### md:member(16, \[1\])

No.

### md:member(16, "\[\]")

No.

### md:in(1, \[16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[16, 8, 4, 2, 1\])

No.

### md:member(0, \[16, 8, 4, 2, 1\])

No.

### start(5)

Yes.

### md:in(5, \[5, 16, 8, 4, 2, 1\])

Yes.

### md:member(5, \[5, 16, 8, 4, 2, 1\])

Yes.

### md:member(5, \[16, 8, 4, 2, 1\])

No.

### md:member(5, \[8, 4, 2, 1\])

No.

### md:member(5, \[4, 2, 1\])

No.

### md:member(5, \[2, 1\])

No.

### md:member(5, \[1\])

No.

### md:member(5, "\[\]")

No.

### md:in(1, \[5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[5, 16, 8, 4, 2, 1\])

No.

### start(10)

Yes.

### md:in(10, \[10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(10, \[10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(10, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(10, \[16, 8, 4, 2, 1\])

No.

### md:member(10, \[8, 4, 2, 1\])

No.

### md:member(10, \[4, 2, 1\])

No.

### md:member(10, \[2, 1\])

No.

### md:member(10, \[1\])

No.

### md:member(10, "\[\]")

No.

### md:in(1, \[10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[10, 5, 16, 8, 4, 2, 1\])

No.

### start(20)

Yes.

### md:in(20, \[20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(20, \[20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(20, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(20, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(20, \[16, 8, 4, 2, 1\])

No.

### md:member(20, \[8, 4, 2, 1\])

No.

### md:member(20, \[4, 2, 1\])

No.

### md:member(20, \[2, 1\])

No.

### md:member(20, \[1\])

No.

### md:member(20, "\[\]")

No.

### md:in(1, \[20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[20, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(3)

Yes.

### md:in(3, \[3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(3, \[3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(3, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(3, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(3, \[16, 8, 4, 2, 1\])

No.

### md:member(3, \[8, 4, 2, 1\])

No.

### md:member(3, \[4, 2, 1\])

No.

### md:member(3, \[2, 1\])

No.

### md:member(3, \[1\])

No.

### md:member(3, "\[\]")

No.

### md:in(1, \[3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[3, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[3, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(6)

Yes.

### md:in(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(6, \[3, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(6, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(6, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(6, \[16, 8, 4, 2, 1\])

No.

### md:member(6, \[8, 4, 2, 1\])

No.

### md:member(6, \[4, 2, 1\])

No.

### md:member(6, \[2, 1\])

No.

### md:member(6, \[1\])

No.

### md:member(6, "\[\]")

No.

### md:in(1, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(12)

Yes.

### md:in(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(12, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(12, \[3, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(12, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(12, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(12, \[16, 8, 4, 2, 1\])

No.

### md:member(12, \[8, 4, 2, 1\])

No.

### md:member(12, \[4, 2, 1\])

No.

### md:member(12, \[2, 1\])

No.

### md:member(12, \[1\])

No.

### md:member(12, "\[\]")

No.

### md:in(1, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(13)

Yes.

### md:in(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(13, \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(13, \[20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(13, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(13, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(13, \[16, 8, 4, 2, 1\])

No.

### md:member(13, \[8, 4, 2, 1\])

No.

### md:member(13, \[4, 2, 1\])

No.

### md:member(13, \[2, 1\])

No.

### md:member(13, \[1\])

No.

### md:member(13, "\[\]")

No.

### md:in(1, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(17)

Yes.

### md:in(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(17, \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(17, \[26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(17, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(17, \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(17, \[20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(17, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(17, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(17, \[16, 8, 4, 2, 1\])

No.

### md:member(17, \[8, 4, 2, 1\])

No.

### md:member(17, \[4, 2, 1\])

No.

### md:member(17, \[2, 1\])

No.

### md:member(17, \[1\])

No.

### md:member(17, "\[\]")

No.

### md:in(1, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(11)

Yes.

### md:in(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(11, \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(11, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(11, \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(11, \[26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(11, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(11, \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(11, \[20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(11, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(11, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(11, \[16, 8, 4, 2, 1\])

No.

### md:member(11, \[8, 4, 2, 1\])

No.

### md:member(11, \[4, 2, 1\])

No.

### md:member(11, \[2, 1\])

No.

### md:member(11, \[1\])

No.

### md:member(11, "\[\]")

No.

### md:in(1, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(7)

Yes.

### md:in(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(7, \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(7, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(7, \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(7, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(7, \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(7, \[26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(7, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(7, \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(7, \[20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(7, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(7, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(7, \[16, 8, 4, 2, 1\])

No.

### md:member(7, \[8, 4, 2, 1\])

No.

### md:member(7, \[4, 2, 1\])

No.

### md:member(7, \[2, 1\])

No.

### md:member(7, \[1\])

No.

### md:member(7, "\[\]")

No.

### md:in(1, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(14)

Yes.

### md:in(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(14, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(14, \[16, 8, 4, 2, 1\])

No.

### md:member(14, \[8, 4, 2, 1\])

No.

### md:member(14, \[4, 2, 1\])

No.

### md:member(14, \[2, 1\])

No.

### md:member(14, \[1\])

No.

### md:member(14, "\[\]")

No.

### md:in(1, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(15)

Yes.

### md:in(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(15, \[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(15, \[16, 8, 4, 2, 1\])

No.

### md:member(15, \[8, 4, 2, 1\])

No.

### md:member(15, \[4, 2, 1\])

No.

### md:member(15, \[2, 1\])

No.

### md:member(15, \[1\])

No.

### md:member(15, "\[\]")

No.

### md:in(1, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(9)

Yes.

### md:in(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(9, \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(9, \[16, 8, 4, 2, 1\])

No.

### md:member(9, \[8, 4, 2, 1\])

No.

### md:member(9, \[4, 2, 1\])

No.

### md:member(9, \[2, 1\])

No.

### md:member(9, \[1\])

No.

### md:member(9, "\[\]")

No.

### md:in(1, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(18)

Yes.

### md:in(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(18, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(18, \[16, 8, 4, 2, 1\])

No.

### md:member(18, \[8, 4, 2, 1\])

No.

### md:member(18, \[4, 2, 1\])

No.

### md:member(18, \[2, 1\])

No.

### md:member(18, \[1\])

No.

### md:member(18, "\[\]")

No.

### md:in(1, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### start(19)

Yes.

### md:in(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(19, \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[5, 16, 8, 4, 2, 1\])

No.

### md:member(19, \[16, 8, 4, 2, 1\])

No.

### md:member(19, \[8, 4, 2, 1\])

No.

### md:member(19, \[4, 2, 1\])

No.

### md:member(19, \[2, 1\])

No.

### md:member(19, \[1\])

No.

### md:member(19, "\[\]")

No.

### md:in(1, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:member(1, \[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### md:in(0, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### md:member(0, \[44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

No.

### check 1 fails(?C48, ?D48)

No answers.

### check 1 holds(1, \[1\])

Yes.

### check 1 holds(2, \[2, 1\])

Yes.

### check 1 holds(4, \[4, 2, 1\])

Yes.

### check 1 holds(8, \[8, 4, 2, 1\])

Yes.

### check 1 holds(16, \[16, 8, 4, 2, 1\])

Yes.

### check 1 holds(5, \[5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(10, \[10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(20, \[20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(3, \[3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(6, \[6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(12, \[12, 6, 3, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(13, \[13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(17, \[17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(11, \[11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(7, \[7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(14, \[14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(15, \[15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(9, \[9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(18, \[18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### check 1 holds(19, \[19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1\])

Yes.

### longest(18, 21)

Yes.

### longest(19, 21)

Yes.

### longest(1, 21)

No.

### longest(1, 1)

No.

### lost(1)

No.

### md:furthest(max, \[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 1, 21)

Yes.

### md:furthest(max, \[2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 2, 21)

Yes.

### md:furthest(max, \[4, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 4, 21)

Yes.

### md:furthest(max, \[6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 6, 21)

Yes.

### md:furthest(max, \[8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 8, 21)

Yes.

### md:furthest(max, \[12, 12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 14, 14, 14, 14, 14, 14, 14, 15, 15, 15, 15, 15, 15, 15, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 11, 21)

Yes.

### md:furthest(max, \[16, 16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, 21)

Yes.

### md:furthest(max, \[16, 16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, 21)

Yes.

### md:furthest(max, \[16, 16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, 21)

Yes.

### md:furthest(max, \[16, 17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, 21)

Yes.

### md:furthest(max, \[17, 17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 16, 21)

Yes.

### md:furthest(max, \[17, 17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

Yes.

### md:furthest(max, \[17, 17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

Yes.

### md:furthest(max, \[17, 17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

Yes.

### md:furthest(max, \[17, 17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

Yes.

### md:furthest(max, \[17, 18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

Yes.

### md:furthest(max, \[18, 18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 17, 21)

Yes.

### md:furthest(max, \[18, 18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, 21)

Yes.

### md:furthest(max, \[18, 18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, 21)

Yes.

### md:furthest(max, \[18, 18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, 21)

Yes.

### md:furthest(max, \[18, 19, 19, 19, 20, 20, 20, 21, 21\], 18, 21)

Yes.

### md:furthest(max, \[19, 19, 19, 20, 20, 20, 21, 21\], 18, 21)

Yes.

### md:furthest(max, \[19, 19, 20, 20, 20, 21, 21\], 19, 21)

Yes.

### md:furthest(max, \[19, 20, 20, 20, 21, 21\], 19, 21)

Yes.

### md:furthest(max, \[20, 20, 20, 21, 21\], 19, 21)

Yes.

### md:furthest(max, \[20, 20, 21, 21\], 20, 21)

Yes.

### md:furthest(max, \[20, 21, 21\], 20, 21)

Yes.

### md:furthest(max, \[21, 21\], 20, 21)

Yes.

### md:furthest(max, \[21\], 21, 21)

Yes.

### md:furthest(max, "\[\]", 21, 21)

Yes.
