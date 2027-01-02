# Proof in Logic Markdown

## Answers

### remainder(?base, ?power, ?by, ?result)

- remainder(7, 560, 561, 1)
- remainder(2, 1000, 1009, 942)
- remainder(12345678901234567890, 12345, 1000000007, 418431219)

### passes(?by)

- passes(561)

## Check results

### remainder(?base, ?power, ?by, ?result)

- [x] remainder(7, 560, 561, 1)
- [x] remainder(2, 1000, 1009, 942)
- [x] remainder(12345678901234567890, 12345, 1000000007, 418431219)

### passes(?by)

- [x] passes(561)

## Steps

### question 1(7, 560, 561, 1)

Clause 10, line 57:

?base = 7, ?power = 560, ?by = 561, ?result = 1

- remainder(7, 560, 561, 1)

### remainder(7, 560, 561, 1)

Clause 7, line 36:

?base = 7, ?power = 560, ?by = 561, ?round = 10, ?x = 256, ?result = 1

- step(7, 560, 561, 10, 256, 0, 1)

### step(7, 560, 561, 10, 256, 0, 1)

Clause 6, line 25:

?base = 7, ?power = 560, ?by = 561, ?round = 9, ?x = 511, ?left = 1, ?before = 460, ?most = 100, ?next = 10, ?half = 0, ?square = 256, ?result = 1

- step(7, 560, 561, 9, 511, 1, 460)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?round must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 100
- ?left must be a number
- 0 = (1 - mod(1, 2)) / 2
- ?x must be a number
- ?by must be a number
- 256 = mod(511 \* 511, 561)
- ?before must be a number
- 1 = mod(460 \* 511 ^ mod(1, 2), 561)

### step(7, 560, 561, 9, 511, 1, 460)

Clause 6, line 25:

?base = 7, ?power = 560, ?by = 561, ?round = 8, ?x = 103, ?left = 2, ?before = 460, ?most = 100, ?next = 9, ?half = 1, ?square = 511, ?result = 460

- step(7, 560, 561, 8, 103, 2, 460)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?round must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 100
- ?left must be a number
- 1 = (2 - mod(2, 2)) / 2
- ?x must be a number
- ?by must be a number
- 511 = mod(103 \* 103, 561)
- ?before must be a number
- 460 = mod(460 \* 103 ^ mod(2, 2), 561)

### step(7, 560, 561, 8, 103, 2, 460)

Clause 6, line 25:

?base = 7, ?power = 560, ?by = 561, ?round = 7, ?x = 460, ?left = 4, ?before = 460, ?most = 100, ?next = 8, ?half = 2, ?square = 103, ?result = 460

- step(7, 560, 561, 7, 460, 4, 460)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?round must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 100
- ?left must be a number
- 2 = (4 - mod(4, 2)) / 2
- ?x must be a number
- ?by must be a number
- 103 = mod(460 \* 460, 561)
- ?before must be a number
- 460 = mod(460 \* 460 ^ mod(4, 2), 561)

### step(7, 560, 561, 7, 460, 4, 460)

Clause 6, line 25:

?base = 7, ?power = 560, ?by = 561, ?round = 6, ?x = 256, ?left = 8, ?before = 460, ?most = 100, ?next = 7, ?half = 4, ?square = 460, ?result = 460

- step(7, 560, 561, 6, 256, 8, 460)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?round must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 100
- ?left must be a number
- 4 = (8 - mod(8, 2)) / 2
- ?x must be a number
- ?by must be a number
- 460 = mod(256 \* 256, 561)
- ?before must be a number
- 460 = mod(460 \* 256 ^ mod(8, 2), 561)

### step(7, 560, 561, 6, 256, 8, 460)

Clause 6, line 25:

?base = 7, ?power = 560, ?by = 561, ?round = 5, ?x = 511, ?left = 17, ?before = 103, ?most = 100, ?next = 6, ?half = 8, ?square = 256, ?result = 460

- step(7, 560, 561, 5, 511, 17, 103)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 17 \> 0
- ?round must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 100
- ?left must be a number
- 8 = (17 - mod(17, 2)) / 2
- ?x must be a number
- ?by must be a number
- 256 = mod(511 \* 511, 561)
- ?before must be a number
- 460 = mod(103 \* 511 ^ mod(17, 2), 561)

### step(7, 560, 561, 5, 511, 17, 103)

Clause 6, line 25:

?base = 7, ?power = 560, ?by = 561, ?round = 4, ?x = 103, ?left = 35, ?before = 1, ?most = 100, ?next = 5, ?half = 17, ?square = 511, ?result = 103

- step(7, 560, 561, 4, 103, 35, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 35 \> 0
- ?round must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 100
- ?left must be a number
- 17 = (35 - mod(35, 2)) / 2
- ?x must be a number
- ?by must be a number
- 511 = mod(103 \* 103, 561)
- ?before must be a number
- 103 = mod(1 \* 103 ^ mod(35, 2), 561)

### step(7, 560, 561, 4, 103, 35, 1)

Clause 6, line 25:

?base = 7, ?power = 560, ?by = 561, ?round = 3, ?x = 526, ?left = 70, ?before = 1, ?most = 100, ?next = 4, ?half = 35, ?square = 103, ?result = 1

- step(7, 560, 561, 3, 526, 70, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 70 \> 0
- ?round must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 100
- ?left must be a number
- 35 = (70 - mod(70, 2)) / 2
- ?x must be a number
- ?by must be a number
- 103 = mod(526 \* 526, 561)
- ?before must be a number
- 1 = mod(1 \* 526 ^ mod(70, 2), 561)

### step(7, 560, 561, 3, 526, 70, 1)

Clause 6, line 25:

?base = 7, ?power = 560, ?by = 561, ?round = 2, ?x = 157, ?left = 140, ?before = 1, ?most = 100, ?next = 3, ?half = 70, ?square = 526, ?result = 1

- step(7, 560, 561, 2, 157, 140, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 140 \> 0
- ?round must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?left must be a number
- 70 = (140 - mod(140, 2)) / 2
- ?x must be a number
- ?by must be a number
- 526 = mod(157 \* 157, 561)
- ?before must be a number
- 1 = mod(1 \* 157 ^ mod(140, 2), 561)

### step(7, 560, 561, 2, 157, 140, 1)

Clause 6, line 25:

?base = 7, ?power = 560, ?by = 561, ?round = 1, ?x = 49, ?left = 280, ?before = 1, ?most = 100, ?next = 2, ?half = 140, ?square = 157, ?result = 1

- step(7, 560, 561, 1, 49, 280, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 280 \> 0
- ?round must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?left must be a number
- 140 = (280 - mod(280, 2)) / 2
- ?x must be a number
- ?by must be a number
- 157 = mod(49 \* 49, 561)
- ?before must be a number
- 1 = mod(1 \* 49 ^ mod(280, 2), 561)

### step(7, 560, 561, 1, 49, 280, 1)

Clause 6, line 25:

?base = 7, ?power = 560, ?by = 561, ?round = 0, ?x = 7, ?left = 560, ?before = 1, ?most = 100, ?next = 1, ?half = 280, ?square = 49, ?result = 1

- step(7, 560, 561, 0, 7, 560, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 560 \> 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?left must be a number
- 280 = (560 - mod(560, 2)) / 2
- ?x must be a number
- ?by must be a number
- 49 = mod(7 \* 7, 561)
- ?before must be a number
- 1 = mod(1 \* 7 ^ mod(560, 2), 561)

### step(7, 560, 561, 0, 7, 560, 1)

Clause 5, line 19:

?base = 7, ?power = 560, ?by = 561

- task(7, 560, 561)

### question 1(2, 1000, 1009, 942)

Clause 10, line 57:

?base = 2, ?power = 1000, ?by = 1009, ?result = 942

- remainder(2, 1000, 1009, 942)

### remainder(2, 1000, 1009, 942)

Clause 7, line 36:

?base = 2, ?power = 1000, ?by = 1009, ?round = 10, ?x = 960, ?result = 942

- step(2, 1000, 1009, 10, 960, 0, 942)

### step(2, 1000, 1009, 10, 960, 0, 942)

Clause 6, line 25:

?base = 2, ?power = 1000, ?by = 1009, ?round = 9, ?x = 256, ?left = 1, ?before = 453, ?most = 100, ?next = 10, ?half = 0, ?square = 960, ?result = 942

- step(2, 1000, 1009, 9, 256, 1, 453)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?round must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 100
- ?left must be a number
- 0 = (1 - mod(1, 2)) / 2
- ?x must be a number
- ?by must be a number
- 960 = mod(256 \* 256, 1009)
- ?before must be a number
- 942 = mod(453 \* 256 ^ mod(1, 2), 1009)

### step(2, 1000, 1009, 9, 256, 1, 453)

Clause 6, line 25:

?base = 2, ?power = 1000, ?by = 1009, ?round = 8, ?x = 993, ?left = 3, ?before = 287, ?most = 100, ?next = 9, ?half = 1, ?square = 256, ?result = 453

- step(2, 1000, 1009, 8, 993, 3, 287)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?round must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 100
- ?left must be a number
- 1 = (3 - mod(3, 2)) / 2
- ?x must be a number
- ?by must be a number
- 256 = mod(993 \* 993, 1009)
- ?before must be a number
- 453 = mod(287 \* 993 ^ mod(3, 2), 1009)

### step(2, 1000, 1009, 8, 993, 3, 287)

Clause 6, line 25:

?base = 2, ?power = 1000, ?by = 1009, ?round = 7, ?x = 142, ?left = 7, ?before = 606, ?most = 100, ?next = 8, ?half = 3, ?square = 993, ?result = 287

- step(2, 1000, 1009, 7, 142, 7, 606)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?round must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 100
- ?left must be a number
- 3 = (7 - mod(7, 2)) / 2
- ?x must be a number
- ?by must be a number
- 993 = mod(142 \* 142, 1009)
- ?before must be a number
- 287 = mod(606 \* 142 ^ mod(7, 2), 1009)

### step(2, 1000, 1009, 7, 142, 7, 606)

Clause 6, line 25:

?base = 2, ?power = 1000, ?by = 1009, ?round = 6, ?x = 384, ?left = 15, ?before = 175, ?most = 100, ?next = 7, ?half = 7, ?square = 142, ?result = 606

- step(2, 1000, 1009, 6, 384, 15, 175)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 15 \> 0
- ?round must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 100
- ?left must be a number
- 7 = (15 - mod(15, 2)) / 2
- ?x must be a number
- ?by must be a number
- 142 = mod(384 \* 384, 1009)
- ?before must be a number
- 606 = mod(175 \* 384 ^ mod(15, 2), 1009)

### step(2, 1000, 1009, 6, 384, 15, 175)

Clause 6, line 25:

?base = 2, ?power = 1000, ?by = 1009, ?round = 5, ?x = 383, ?left = 31, ?before = 256, ?most = 100, ?next = 6, ?half = 15, ?square = 384, ?result = 175

- step(2, 1000, 1009, 5, 383, 31, 256)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 31 \> 0
- ?round must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 100
- ?left must be a number
- 15 = (31 - mod(31, 2)) / 2
- ?x must be a number
- ?by must be a number
- 384 = mod(383 \* 383, 1009)
- ?before must be a number
- 175 = mod(256 \* 383 ^ mod(31, 2), 1009)

### step(2, 1000, 1009, 5, 383, 31, 256)

Clause 6, line 25:

?base = 2, ?power = 1000, ?by = 1009, ?round = 4, ?x = 960, ?left = 62, ?before = 256, ?most = 100, ?next = 5, ?half = 31, ?square = 383, ?result = 256

- step(2, 1000, 1009, 4, 960, 62, 256)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 62 \> 0
- ?round must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 100
- ?left must be a number
- 31 = (62 - mod(62, 2)) / 2
- ?x must be a number
- ?by must be a number
- 383 = mod(960 \* 960, 1009)
- ?before must be a number
- 256 = mod(256 \* 960 ^ mod(62, 2), 1009)

### step(2, 1000, 1009, 4, 960, 62, 256)

Clause 6, line 25:

?base = 2, ?power = 1000, ?by = 1009, ?round = 3, ?x = 256, ?left = 125, ?before = 1, ?most = 100, ?next = 4, ?half = 62, ?square = 960, ?result = 256

- step(2, 1000, 1009, 3, 256, 125, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 125 \> 0
- ?round must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 100
- ?left must be a number
- 62 = (125 - mod(125, 2)) / 2
- ?x must be a number
- ?by must be a number
- 960 = mod(256 \* 256, 1009)
- ?before must be a number
- 256 = mod(1 \* 256 ^ mod(125, 2), 1009)

### step(2, 1000, 1009, 3, 256, 125, 1)

Clause 6, line 25:

?base = 2, ?power = 1000, ?by = 1009, ?round = 2, ?x = 16, ?left = 250, ?before = 1, ?most = 100, ?next = 3, ?half = 125, ?square = 256, ?result = 1

- step(2, 1000, 1009, 2, 16, 250, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 250 \> 0
- ?round must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?left must be a number
- 125 = (250 - mod(250, 2)) / 2
- ?x must be a number
- ?by must be a number
- 256 = mod(16 \* 16, 1009)
- ?before must be a number
- 1 = mod(1 \* 16 ^ mod(250, 2), 1009)

### step(2, 1000, 1009, 2, 16, 250, 1)

Clause 6, line 25:

?base = 2, ?power = 1000, ?by = 1009, ?round = 1, ?x = 4, ?left = 500, ?before = 1, ?most = 100, ?next = 2, ?half = 250, ?square = 16, ?result = 1

- step(2, 1000, 1009, 1, 4, 500, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 500 \> 0
- ?round must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?left must be a number
- 250 = (500 - mod(500, 2)) / 2
- ?x must be a number
- ?by must be a number
- 16 = mod(4 \* 4, 1009)
- ?before must be a number
- 1 = mod(1 \* 4 ^ mod(500, 2), 1009)

### step(2, 1000, 1009, 1, 4, 500, 1)

Clause 6, line 25:

?base = 2, ?power = 1000, ?by = 1009, ?round = 0, ?x = 2, ?left = 1000, ?before = 1, ?most = 100, ?next = 1, ?half = 500, ?square = 4, ?result = 1

- step(2, 1000, 1009, 0, 2, 1000, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 1000 \> 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?left must be a number
- 500 = (1000 - mod(1000, 2)) / 2
- ?x must be a number
- ?by must be a number
- 4 = mod(2 \* 2, 1009)
- ?before must be a number
- 1 = mod(1 \* 2 ^ mod(1000, 2), 1009)

### step(2, 1000, 1009, 0, 2, 1000, 1)

Clause 5, line 19:

?base = 2, ?power = 1000, ?by = 1009

- task(2, 1000, 1009)

### question 1(12345678901234567890, 12345, 1000000007, 418431219)

Clause 10, line 57:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?result = 418431219

- remainder(12345678901234567890, 12345, 1000000007, 418431219)

### remainder(12345678901234567890, 12345, 1000000007, 418431219)

Clause 7, line 36:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 14, ?x = 986181167, ?result = 418431219

- step(12345678901234567890, 12345, 1000000007, 14, 986181167, 0, 418431219)

### step(12345678901234567890, 12345, 1000000007, 14, 986181167, 0, 418431219)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 13, ?x = 69061299, ?left = 1, ?before = 704384720, ?most = 100, ?next = 14, ?half = 0, ?square = 986181167, ?result = 418431219

- step(12345678901234567890, 12345, 1000000007, 13, 69061299, 1, 704384720)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?round must be a number
- 14 = 13 + 1
- ?most must be a number or a date
- 14 \<= 100
- ?left must be a number
- 0 = (1 - mod(1, 2)) / 2
- ?x must be a number
- ?by must be a number
- 986181167 = mod(69061299 \* 69061299, 1000000007)
- ?before must be a number
- 418431219 = mod(704384720 \* 69061299 ^ mod(1, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 13, 69061299, 1, 704384720)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 12, ?x = 836472507, ?left = 3, ?before = 339804985, ?most = 100, ?next = 13, ?half = 1, ?square = 69061299, ?result = 704384720

- step(12345678901234567890, 12345, 1000000007, 12, 836472507, 3, 339804985)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?round must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 100
- ?left must be a number
- 1 = (3 - mod(3, 2)) / 2
- ?x must be a number
- ?by must be a number
- 69061299 = mod(836472507 \* 836472507, 1000000007)
- ?before must be a number
- 704384720 = mod(339804985 \* 836472507 ^ mod(3, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 12, 836472507, 3, 339804985)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 11, ?x = 44749300, ?left = 6, ?before = 339804985, ?most = 100, ?next = 12, ?half = 3, ?square = 836472507, ?result = 339804985

- step(12345678901234567890, 12345, 1000000007, 11, 44749300, 6, 339804985)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?round must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 100
- ?left must be a number
- 3 = (6 - mod(6, 2)) / 2
- ?x must be a number
- ?by must be a number
- 836472507 = mod(44749300 \* 44749300, 1000000007)
- ?before must be a number
- 339804985 = mod(339804985 \* 44749300 ^ mod(6, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 11, 44749300, 6, 339804985)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 10, ?x = 414205226, ?left = 12, ?before = 339804985, ?most = 100, ?next = 11, ?half = 6, ?square = 44749300, ?result = 339804985

- step(12345678901234567890, 12345, 1000000007, 10, 414205226, 12, 339804985)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 12 \> 0
- ?round must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 100
- ?left must be a number
- 6 = (12 - mod(12, 2)) / 2
- ?x must be a number
- ?by must be a number
- 44749300 = mod(414205226 \* 414205226, 1000000007)
- ?before must be a number
- 339804985 = mod(339804985 \* 414205226 ^ mod(12, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 10, 414205226, 12, 339804985)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 9, ?x = 331501860, ?left = 24, ?before = 339804985, ?most = 100, ?next = 10, ?half = 12, ?square = 414205226, ?result = 339804985

- step(12345678901234567890, 12345, 1000000007, 9, 331501860, 24, 339804985)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 24 \> 0
- ?round must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 100
- ?left must be a number
- 12 = (24 - mod(24, 2)) / 2
- ?x must be a number
- ?by must be a number
- 414205226 = mod(331501860 \* 331501860, 1000000007)
- ?before must be a number
- 339804985 = mod(339804985 \* 331501860 ^ mod(24, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 9, 331501860, 24, 339804985)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 8, ?x = 711107001, ?left = 48, ?before = 339804985, ?most = 100, ?next = 9, ?half = 24, ?square = 331501860, ?result = 339804985

- step(12345678901234567890, 12345, 1000000007, 8, 711107001, 48, 339804985)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 48 \> 0
- ?round must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 100
- ?left must be a number
- 24 = (48 - mod(48, 2)) / 2
- ?x must be a number
- ?by must be a number
- 331501860 = mod(711107001 \* 711107001, 1000000007)
- ?before must be a number
- 339804985 = mod(339804985 \* 711107001 ^ mod(48, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 8, 711107001, 48, 339804985)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 7, ?x = 382755884, ?left = 96, ?before = 339804985, ?most = 100, ?next = 8, ?half = 48, ?square = 711107001, ?result = 339804985

- step(12345678901234567890, 12345, 1000000007, 7, 382755884, 96, 339804985)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 96 \> 0
- ?round must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 100
- ?left must be a number
- 48 = (96 - mod(96, 2)) / 2
- ?x must be a number
- ?by must be a number
- 711107001 = mod(382755884 \* 382755884, 1000000007)
- ?before must be a number
- 339804985 = mod(339804985 \* 382755884 ^ mod(96, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 7, 382755884, 96, 339804985)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 6, ?x = 818084874, ?left = 192, ?before = 339804985, ?most = 100, ?next = 7, ?half = 96, ?square = 382755884, ?result = 339804985

- step(12345678901234567890, 12345, 1000000007, 6, 818084874, 192, 339804985)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 192 \> 0
- ?round must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 100
- ?left must be a number
- 96 = (192 - mod(192, 2)) / 2
- ?x must be a number
- ?by must be a number
- 382755884 = mod(818084874 \* 818084874, 1000000007)
- ?before must be a number
- 339804985 = mod(339804985 \* 818084874 ^ mod(192, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 6, 818084874, 192, 339804985)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 5, ?x = 331160847, ?left = 385, ?before = 410944683, ?most = 100, ?next = 6, ?half = 192, ?square = 818084874, ?result = 339804985

- step(12345678901234567890, 12345, 1000000007, 5, 331160847, 385, 410944683)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 385 \> 0
- ?round must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 100
- ?left must be a number
- 192 = (385 - mod(385, 2)) / 2
- ?x must be a number
- ?by must be a number
- 818084874 = mod(331160847 \* 331160847, 1000000007)
- ?before must be a number
- 339804985 = mod(410944683 \* 331160847 ^ mod(385, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 5, 331160847, 385, 410944683)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 4, ?x = 468723893, ?left = 771, ?before = 381832171, ?most = 100, ?next = 5, ?half = 385, ?square = 331160847, ?result = 410944683

- step(12345678901234567890, 12345, 1000000007, 4, 468723893, 771, 381832171)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 771 \> 0
- ?round must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 100
- ?left must be a number
- 385 = (771 - mod(771, 2)) / 2
- ?x must be a number
- ?by must be a number
- 331160847 = mod(468723893 \* 468723893, 1000000007)
- ?before must be a number
- 410944683 = mod(381832171 \* 468723893 ^ mod(771, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 4, 468723893, 771, 381832171)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 3, ?x = 876837961, ?left = 1543, ?before = 814816192, ?most = 100, ?next = 4, ?half = 771, ?square = 468723893, ?result = 381832171

- step(12345678901234567890, 12345, 1000000007, 3, 876837961, 1543, 814816192)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 1543 \> 0
- ?round must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 100
- ?left must be a number
- 771 = (1543 - mod(1543, 2)) / 2
- ?x must be a number
- ?by must be a number
- 468723893 = mod(876837961 \* 876837961, 1000000007)
- ?before must be a number
- 381832171 = mod(814816192 \* 876837961 ^ mod(1543, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 3, 876837961, 1543, 814816192)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 2, ?x = 719373247, ?left = 3086, ?before = 814816192, ?most = 100, ?next = 3, ?half = 1543, ?square = 876837961, ?result = 814816192

- step(12345678901234567890, 12345, 1000000007, 2, 719373247, 3086, 814816192)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 3086 \> 0
- ?round must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?left must be a number
- 1543 = (3086 - mod(3086, 2)) / 2
- ?x must be a number
- ?by must be a number
- 876837961 = mod(719373247 \* 719373247, 1000000007)
- ?before must be a number
- 814816192 = mod(814816192 \* 719373247 ^ mod(3086, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 2, 719373247, 3086, 814816192)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 1, ?x = 97902910, ?left = 6172, ?before = 814816192, ?most = 100, ?next = 2, ?half = 3086, ?square = 719373247, ?result = 814816192

- step(12345678901234567890, 12345, 1000000007, 1, 97902910, 6172, 814816192)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 6172 \> 0
- ?round must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?left must be a number
- 3086 = (6172 - mod(6172, 2)) / 2
- ?x must be a number
- ?by must be a number
- 719373247 = mod(97902910 \* 97902910, 1000000007)
- ?before must be a number
- 814816192 = mod(814816192 \* 97902910 ^ mod(6172, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 1, 97902910, 6172, 814816192)

Clause 6, line 25:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?round = 0, ?x = 12345678901234567890, ?left = 12345, ?before = 1, ?most = 100, ?next = 1, ?half = 6172, ?square = 97902910, ?result = 814816192

- step(12345678901234567890, 12345, 1000000007, 0, 12345678901234567890, 12345, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- ?left must be a number or a date
- 12345 \> 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?left must be a number
- 6172 = (12345 - mod(12345, 2)) / 2
- ?x must be a number
- ?by must be a number
- 97902910 = mod(12345678901234567890 \* 12345678901234567890, 1000000007)
- ?before must be a number
- 814816192 = mod(1 \* 12345678901234567890 ^ mod(12345, 2), 1000000007)

### step(12345678901234567890, 12345, 1000000007, 0, 12345678901234567890, 12345, 1)

Clause 5, line 19:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007

- task(12345678901234567890, 12345, 1000000007)

### question 2(561)

Clause 12, line 58:

?by = 561

- passes(561)

### passes(561)

Clause 8, line 42:

?base = 7, ?power = 560, ?by = 561

- remainder(7, 560, 561, 1)
- ?power must be a number
- ?by must be a number
- 560 = 561 - 1

### check 1 holds(7, 560, 561, 1)

Clause 14, line 64:

?base = 7, ?power = 560, ?by = 561, ?result = 1, `List0` = "\[\]", `Total0` = 0

- remainder(7, 560, 561, 1)
- task(7, 560, 561)
- every "\[\]" for clash(7, 560, 561): \[\]
- 0 = count(\[\])
- 0 = 0
- ?result must be a number or a date
- 1 \>= 0
- ?result must be a number or a date
- ?by must be a number or a date
- 1 \< 561

### check 1 holds(2, 1000, 1009, 942)

Clause 14, line 64:

?base = 2, ?power = 1000, ?by = 1009, ?result = 942, `List0` = "\[\]", `Total0` = 0

- remainder(2, 1000, 1009, 942)
- task(2, 1000, 1009)
- every "\[\]" for clash(2, 1000, 1009): \[\]
- 0 = count(\[\])
- 0 = 0
- ?result must be a number or a date
- 942 \>= 0
- ?result must be a number or a date
- ?by must be a number or a date
- 942 \< 1009

### check 1 holds(12345678901234567890, 12345, 1000000007, 418431219)

Clause 14, line 64:

?base = 12345678901234567890, ?power = 12345, ?by = 1000000007, ?result = 418431219, `List0` = "\[\]", `Total0` = 0

- remainder(12345678901234567890, 12345, 1000000007, 418431219)
- task(12345678901234567890, 12345, 1000000007)
- every "\[\]" for clash(12345678901234567890, 12345, 1000000007): \[\]
- 0 = count(\[\])
- 0 = 0
- ?result must be a number or a date
- 418431219 \>= 0
- ?result must be a number or a date
- ?by must be a number or a date
- 418431219 \< 1000000007

### check 2 holds(561)

Clause 18, line 71:

?by = 561, ?base = 7, ?power = 560

- passes(561)
- task(7, 560, 561)
- ?by must be a number
- 561 = 3 \* 11 \* 17

## Derived facts

### question 1(?A, ?B, ?C, ?D)

- question 1(7, 560, 561, 1)
- question 1(2, 1000, 1009, 942)
- question 1(12345678901234567890, 12345, 1000000007, 418431219)

### remainder(?A, ?B, ?C, ?D)

- remainder(7, 560, 561, 1)
- remainder(2, 1000, 1009, 942)
- remainder(12345678901234567890, 12345, 1000000007, 418431219)

### step(?A, ?B, ?C, ?D, ?E, ?F, ?G)

- step(7, 560, 561, 0, 7, 560, 1)
- step(2, 1000, 1009, 0, 2, 1000, 1)
- step(12345678901234567890, 12345, 1000000007, 0, 12345678901234567890, 12345, 1)
- step(7, 560, 561, 1, 49, 280, 1)
- step(2, 1000, 1009, 1, 4, 500, 1)
- step(12345678901234567890, 12345, 1000000007, 1, 97902910, 6172, 814816192)
- step(7, 560, 561, 2, 157, 140, 1)
- step(2, 1000, 1009, 2, 16, 250, 1)
- step(12345678901234567890, 12345, 1000000007, 2, 719373247, 3086, 814816192)
- step(7, 560, 561, 3, 526, 70, 1)
- step(2, 1000, 1009, 3, 256, 125, 1)
- step(12345678901234567890, 12345, 1000000007, 3, 876837961, 1543, 814816192)
- step(7, 560, 561, 4, 103, 35, 1)
- step(2, 1000, 1009, 4, 960, 62, 256)
- step(12345678901234567890, 12345, 1000000007, 4, 468723893, 771, 381832171)
- step(7, 560, 561, 5, 511, 17, 103)
- step(2, 1000, 1009, 5, 383, 31, 256)
- step(12345678901234567890, 12345, 1000000007, 5, 331160847, 385, 410944683)
- step(7, 560, 561, 6, 256, 8, 460)
- step(2, 1000, 1009, 6, 384, 15, 175)
- step(12345678901234567890, 12345, 1000000007, 6, 818084874, 192, 339804985)
- step(7, 560, 561, 7, 460, 4, 460)
- step(2, 1000, 1009, 7, 142, 7, 606)
- step(12345678901234567890, 12345, 1000000007, 7, 382755884, 96, 339804985)
- step(7, 560, 561, 8, 103, 2, 460)
- step(2, 1000, 1009, 8, 993, 3, 287)
- step(12345678901234567890, 12345, 1000000007, 8, 711107001, 48, 339804985)
- step(7, 560, 561, 9, 511, 1, 460)
- step(2, 1000, 1009, 9, 256, 1, 453)
- step(12345678901234567890, 12345, 1000000007, 9, 331501860, 24, 339804985)
- step(7, 560, 561, 10, 256, 0, 1)
- step(2, 1000, 1009, 10, 960, 0, 942)
- step(12345678901234567890, 12345, 1000000007, 10, 414205226, 12, 339804985)
- step(12345678901234567890, 12345, 1000000007, 11, 44749300, 6, 339804985)
- step(12345678901234567890, 12345, 1000000007, 12, 836472507, 3, 339804985)
- step(12345678901234567890, 12345, 1000000007, 13, 69061299, 1, 704384720)
- step(12345678901234567890, 12345, 1000000007, 14, 986181167, 0, 418431219)

### question 2(?A)

- question 2(561)

### passes(?A)

- passes(561)

### check 1 holds(?A, ?B, ?C, ?D)

- check 1 holds(7, 560, 561, 1)
- check 1 holds(2, 1000, 1009, 942)
- check 1 holds(12345678901234567890, 12345, 1000000007, 418431219)

### clash(?A, ?B, ?C)

No answers.

### check 1 fails(?A, ?B, ?C, ?D)

No answers.

### check 2 holds(?A)

- check 2 holds(561)

### check 2 fails(?A)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(7, 560, 561, 1)
- question 1(2, 1000, 1009, 942)
- question 1(12345678901234567890, 12345, 1000000007, 418431219)

### remainder(?E, ?F, ?G, ?H)

- remainder(7, 560, 561, 1)
- remainder(2, 1000, 1009, 942)
- remainder(12345678901234567890, 12345, 1000000007, 418431219)

### step(?I, ?J, ?K, ?L, ?M, 0, ?N)

- step(7, 560, 561, 10, 256, 0, 1)
- step(2, 1000, 1009, 10, 960, 0, 942)
- step(12345678901234567890, 12345, 1000000007, 14, 986181167, 0, 418431219)

### step(?O, ?P, ?Q, ?R, ?S, ?T, ?U)

- step(7, 560, 561, 0, 7, 560, 1)
- step(2, 1000, 1009, 0, 2, 1000, 1)
- step(12345678901234567890, 12345, 1000000007, 0, 12345678901234567890, 12345, 1)
- step(7, 560, 561, 1, 49, 280, 1)
- step(2, 1000, 1009, 1, 4, 500, 1)
- step(12345678901234567890, 12345, 1000000007, 1, 97902910, 6172, 814816192)
- step(7, 560, 561, 2, 157, 140, 1)
- step(2, 1000, 1009, 2, 16, 250, 1)
- step(12345678901234567890, 12345, 1000000007, 2, 719373247, 3086, 814816192)
- step(7, 560, 561, 3, 526, 70, 1)
- step(2, 1000, 1009, 3, 256, 125, 1)
- step(12345678901234567890, 12345, 1000000007, 3, 876837961, 1543, 814816192)
- step(7, 560, 561, 4, 103, 35, 1)
- step(2, 1000, 1009, 4, 960, 62, 256)
- step(12345678901234567890, 12345, 1000000007, 4, 468723893, 771, 381832171)
- step(7, 560, 561, 5, 511, 17, 103)
- step(2, 1000, 1009, 5, 383, 31, 256)
- step(12345678901234567890, 12345, 1000000007, 5, 331160847, 385, 410944683)
- step(7, 560, 561, 6, 256, 8, 460)
- step(2, 1000, 1009, 6, 384, 15, 175)
- step(12345678901234567890, 12345, 1000000007, 6, 818084874, 192, 339804985)
- step(7, 560, 561, 7, 460, 4, 460)
- step(2, 1000, 1009, 7, 142, 7, 606)
- step(12345678901234567890, 12345, 1000000007, 7, 382755884, 96, 339804985)
- step(7, 560, 561, 8, 103, 2, 460)
- step(2, 1000, 1009, 8, 993, 3, 287)
- step(12345678901234567890, 12345, 1000000007, 8, 711107001, 48, 339804985)
- step(7, 560, 561, 9, 511, 1, 460)
- step(2, 1000, 1009, 9, 256, 1, 453)
- step(12345678901234567890, 12345, 1000000007, 9, 331501860, 24, 339804985)
- step(7, 560, 561, 10, 256, 0, 1)
- step(2, 1000, 1009, 10, 960, 0, 942)
- step(12345678901234567890, 12345, 1000000007, 10, 414205226, 12, 339804985)
- step(12345678901234567890, 12345, 1000000007, 11, 44749300, 6, 339804985)
- step(12345678901234567890, 12345, 1000000007, 12, 836472507, 3, 339804985)
- step(12345678901234567890, 12345, 1000000007, 13, 69061299, 1, 704384720)
- step(12345678901234567890, 12345, 1000000007, 14, 986181167, 0, 418431219)

### md:ordered(560)

Yes.

### md:number(560)

Yes.

### md:compare(gt, 560, 0)

Yes.

### md:order(560, 0, ?V)

- md:order(560, 0, "\>")

### md:srl\_compare(560, 0, ?W)

- md:srl\_compare(560, 0, "\>")

### md:number(0)

Yes.

### md:is(?X, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?Y)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(100)

Yes.

### md:number(100)

Yes.

### md:compare(le, 1, 100)

Yes.

### md:order(1, 100, ?Z)

- md:order(1, 100, "\<")

### md:srl\_compare(1, 100, ?A1)

- md:srl\_compare(1, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(560, mod(560, 2)), [560]), 2)`)

- md:is(280, `div(struct('md:native', sub(560, mod(560, 2)), [560]), 2)`)

### md:eval(`div(struct('md:native', sub(560, mod(560, 2)), [560]), 2)`, ?C1)

- md:eval(`div(struct('md:native', sub(560, mod(560, 2)), [560]), 2)`, 280)

### md:eval\_args(\[md:native(`sub(560, mod(560, 2))`, \[560\]), 2\], ?D1)

- md:eval\_args(\[md:native(`sub(560, mod(560, 2))`, \[560\]), 2\], \[560, 2\])

### md:eval(md:native(`sub(560, mod(560, 2))`, \[560\]), ?E1)

- md:eval(md:native(`sub(560, mod(560, 2))`, \[560\]), 560)

### md:all\_native(\[560\])

Yes.

### md:apply(div, \[560, 2\], ?F1)

- md:apply(div, \[560, 2\], 280)

### md:calculate(div, \[560, 2\], ?G1)

- md:calculate(div, \[560, 2\], 280)

### md:srl\_calculate(div, `decimal(560, 0)`, `decimal(2, 0)`, `decimal(H1, I1)`)

- md:srl\_calculate(div, `decimal(560, 0)`, `decimal(2, 0)`, `decimal(280, 0)`)

### md:srl\_decimal\_places(1, 280, ?J1)

- md:srl\_decimal\_places(1, 280, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?K1, ?L1)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?M1, ?N1)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?O1, ?P1)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?Q1, ?R1)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 280, 1, 0, 0, ?S1)

- md:srl\_decimal\_precision(1, 280, 1, 0, 0, 0)

### md:srl\_decimal\_round(280, 0, 1, ?T1)

- md:srl\_decimal\_round(280, 0, 1, 280)

### md:srl\_decimal\_round\_(-1, 280, ?U1)

- md:srl\_decimal\_round\_(-1, 280, 280)

### md:srl\_decimal\_quotient\_sign(560, 2, 280, ?V1)

- md:srl\_decimal\_quotient\_sign(560, 2, 280, 280)

### md:srl\_float\_operand(`decimal(560, 0)`)

No.

### md:shortest(280, 0, ?W1)

- md:shortest(280, 0, 280)

### md:number(7)

Yes.

### md:number(561)

Yes.

### md:is(?X1, md:native(`mod(mul(7, 7), 561)`, \[7, 561\]))

- md:is(49, md:native(`mod(mul(7, 7), 561)`, \[7, 561\]))

### md:eval(md:native(`mod(mul(7, 7), 561)`, \[7, 561\]), ?Y1)

- md:eval(md:native(`mod(mul(7, 7), 561)`, \[7, 561\]), 49)

### md:all\_native(\[7, 561\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:number(1)

Yes.

### md:is(?Z1, `mod(mul(1, pow(7, struct('md:native', mod(560, 2), [560]))), 561)`)

- md:is(1, `mod(mul(1, pow(7, struct('md:native', mod(560, 2), [560]))), 561)`)

### md:eval(`mod(mul(1, pow(7, struct('md:native', mod(560, 2), [560]))), 561)`, ?A2)

- md:eval(`mod(mul(1, pow(7, struct('md:native', mod(560, 2), [560]))), 561)`, 1)

### md:eval\_args(\[`mul(1, pow(7, struct('md:native', mod(560, 2), [560])))`, 561\], ?B2)

- md:eval\_args(\[`mul(1, pow(7, struct('md:native', mod(560, 2), [560])))`, 561\], \[1, 561\])

### md:eval(`mul(1, pow(7, struct('md:native', mod(560, 2), [560])))`, ?C2)

- md:eval(`mul(1, pow(7, struct('md:native', mod(560, 2), [560])))`, 1)

### md:eval\_args(\[1, `pow(7, struct('md:native', mod(560, 2), [560]))`\], ?D2)

- md:eval\_args(\[1, `pow(7, struct('md:native', mod(560, 2), [560]))`\], \[1, 1\])

### md:eval(`pow(7, struct('md:native', mod(560, 2), [560]))`, ?E2)

- md:eval(`pow(7, struct('md:native', mod(560, 2), [560]))`, 1)

### md:eval\_args(\[7, md:native(`mod(560, 2)`, \[560\])\], ?F2)

- md:eval\_args(\[7, md:native(`mod(560, 2)`, \[560\])\], \[7, 0\])

### md:eval(md:native(`mod(560, 2)`, \[560\]), ?G2)

- md:eval(md:native(`mod(560, 2)`, \[560\]), 0)

### md:apply(pow, \[7, 0\], ?H2)

- md:apply(pow, \[7, 0\], 1)

### md:calculate(pow, \[7, 0\], ?I2)

- md:calculate(pow, \[7, 0\], 1)

### md:shortest(1, 0, ?J2)

- md:shortest(1, 0, 1)

### md:apply(mul, \[1, 1\], ?K2)

- md:apply(mul, \[1, 1\], 1)

### md:calculate(mul, \[1, 1\], ?L2)

- md:calculate(mul, \[1, 1\], 1)

### md:apply(mod, \[1, 561\], ?M2)

- md:apply(mod, \[1, 561\], 1)

### md:parts(1, ?N2, ?O2)

- md:parts(1, 1, 0)

### md:parts(561, ?P2, ?Q2)

- md:parts(561, 561, 0)

### md:ordered(1000)

Yes.

### md:number(1000)

Yes.

### md:compare(gt, 1000, 0)

Yes.

### md:order(1000, 0, ?R2)

- md:order(1000, 0, "\>")

### md:srl\_compare(1000, 0, ?S2)

- md:srl\_compare(1000, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(1000, mod(1000, 2)), [1000]), 2)`)

- md:is(500, `div(struct('md:native', sub(1000, mod(1000, 2)), [1000]), 2)`)

### md:eval(`div(struct('md:native', sub(1000, mod(1000, 2)), [1000]), 2)`, ?T2)

- md:eval(`div(struct('md:native', sub(1000, mod(1000, 2)), [1000]), 2)`, 500)

### md:eval\_args(\[md:native(`sub(1000, mod(1000, 2))`, \[1000\]), 2\], ?U2)

- md:eval\_args(\[md:native(`sub(1000, mod(1000, 2))`, \[1000\]), 2\], \[1000, 2\])

### md:eval(md:native(`sub(1000, mod(1000, 2))`, \[1000\]), ?V2)

- md:eval(md:native(`sub(1000, mod(1000, 2))`, \[1000\]), 1000)

### md:all\_native(\[1000\])

Yes.

### md:apply(div, \[1000, 2\], ?W2)

- md:apply(div, \[1000, 2\], 500)

### md:calculate(div, \[1000, 2\], ?X2)

- md:calculate(div, \[1000, 2\], 500)

### md:srl\_calculate(div, `decimal(1000, 0)`, `decimal(2, 0)`, `decimal(Y2, Z2)`)

- md:srl\_calculate(div, `decimal(1000, 0)`, `decimal(2, 0)`, `decimal(500, 0)`)

### md:srl\_decimal\_places(1, 500, ?A3)

- md:srl\_decimal\_places(1, 500, 0)

### md:srl\_decimal\_precision(1, 500, 1, 0, 0, ?B3)

- md:srl\_decimal\_precision(1, 500, 1, 0, 0, 0)

### md:srl\_decimal\_round(500, 0, 1, ?C3)

- md:srl\_decimal\_round(500, 0, 1, 500)

### md:srl\_decimal\_round\_(-1, 500, ?D3)

- md:srl\_decimal\_round\_(-1, 500, 500)

### md:srl\_decimal\_quotient\_sign(1000, 2, 500, ?E3)

- md:srl\_decimal\_quotient\_sign(1000, 2, 500, 500)

### md:srl\_float\_operand(`decimal(1000, 0)`)

No.

### md:shortest(500, 0, ?F3)

- md:shortest(500, 0, 500)

### md:number(2)

Yes.

### md:number(1009)

Yes.

### md:is(?X1, md:native(`mod(mul(2, 2), 1009)`, \[2, 1009\]))

- md:is(4, md:native(`mod(mul(2, 2), 1009)`, \[2, 1009\]))

### md:eval(md:native(`mod(mul(2, 2), 1009)`, \[2, 1009\]), ?G3)

- md:eval(md:native(`mod(mul(2, 2), 1009)`, \[2, 1009\]), 4)

### md:all\_native(\[2, 1009\])

Yes.

### md:is(?Z1, `mod(mul(1, pow(2, struct('md:native', mod(1000, 2), [1000]))), 1009)`)

- md:is(1, `mod(mul(1, pow(2, struct('md:native', mod(1000, 2), [1000]))), 1009)`)

### md:eval(`mod(mul(1, pow(2, struct('md:native', mod(1000, 2), [1000]))), 1009)`, ?H3)

- md:eval(`mod(mul(1, pow(2, struct('md:native', mod(1000, 2), [1000]))), 1009)`, 1)

### md:eval\_args(\[`mul(1, pow(2, struct('md:native', mod(1000, 2), [1000])))`, 1009\], ?I3)

- md:eval\_args(\[`mul(1, pow(2, struct('md:native', mod(1000, 2), [1000])))`, 1009\], \[1, 1009\])

### md:eval(`mul(1, pow(2, struct('md:native', mod(1000, 2), [1000])))`, ?J3)

- md:eval(`mul(1, pow(2, struct('md:native', mod(1000, 2), [1000])))`, 1)

### md:eval\_args(\[1, `pow(2, struct('md:native', mod(1000, 2), [1000]))`\], ?K3)

- md:eval\_args(\[1, `pow(2, struct('md:native', mod(1000, 2), [1000]))`\], \[1, 1\])

### md:eval(`pow(2, struct('md:native', mod(1000, 2), [1000]))`, ?L3)

- md:eval(`pow(2, struct('md:native', mod(1000, 2), [1000]))`, 1)

### md:eval\_args(\[2, md:native(`mod(1000, 2)`, \[1000\])\], ?M3)

- md:eval\_args(\[2, md:native(`mod(1000, 2)`, \[1000\])\], \[2, 0\])

### md:eval(md:native(`mod(1000, 2)`, \[1000\]), ?N3)

- md:eval(md:native(`mod(1000, 2)`, \[1000\]), 0)

### md:apply(pow, \[2, 0\], ?O3)

- md:apply(pow, \[2, 0\], 1)

### md:calculate(pow, \[2, 0\], ?P3)

- md:calculate(pow, \[2, 0\], 1)

### md:apply(mod, \[1, 1009\], ?Q3)

- md:apply(mod, \[1, 1009\], 1)

### md:parts(1009, ?R3, ?S3)

- md:parts(1009, 1009, 0)

### md:ordered(12345)

Yes.

### md:number(12345)

Yes.

### md:compare(gt, 12345, 0)

Yes.

### md:order(12345, 0, ?T3)

- md:order(12345, 0, "\>")

### md:srl\_compare(12345, 0, ?U3)

- md:srl\_compare(12345, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(12345, mod(12345, 2)), [12345]), 2)`)

- md:is(6172, `div(struct('md:native', sub(12345, mod(12345, 2)), [12345]), 2)`)

### md:eval(`div(struct('md:native', sub(12345, mod(12345, 2)), [12345]), 2)`, ?V3)

- md:eval(`div(struct('md:native', sub(12345, mod(12345, 2)), [12345]), 2)`, 6172)

### md:eval\_args(\[md:native(`sub(12345, mod(12345, 2))`, \[12345\]), 2\], ?W3)

- md:eval\_args(\[md:native(`sub(12345, mod(12345, 2))`, \[12345\]), 2\], \[12344, 2\])

### md:eval(md:native(`sub(12345, mod(12345, 2))`, \[12345\]), ?X3)

- md:eval(md:native(`sub(12345, mod(12345, 2))`, \[12345\]), 12344)

### md:all\_native(\[12345\])

Yes.

### md:apply(div, \[12344, 2\], ?Y3)

- md:apply(div, \[12344, 2\], 6172)

### md:calculate(div, \[12344, 2\], ?Z3)

- md:calculate(div, \[12344, 2\], 6172)

### md:srl\_calculate(div, `decimal(12344, 0)`, `decimal(2, 0)`, `decimal(A4, B4)`)

- md:srl\_calculate(div, `decimal(12344, 0)`, `decimal(2, 0)`, `decimal(6172, 0)`)

### md:srl\_decimal\_places(1, 6172, ?C4)

- md:srl\_decimal\_places(1, 6172, 0)

### md:srl\_decimal\_precision(1, 6172, 1, 0, 0, ?D4)

- md:srl\_decimal\_precision(1, 6172, 1, 0, 0, 0)

### md:srl\_decimal\_round(6172, 0, 1, ?E4)

- md:srl\_decimal\_round(6172, 0, 1, 6172)

### md:srl\_decimal\_round\_(-1, 6172, ?F4)

- md:srl\_decimal\_round\_(-1, 6172, 6172)

### md:srl\_decimal\_quotient\_sign(12344, 2, 6172, ?G4)

- md:srl\_decimal\_quotient\_sign(12344, 2, 6172, 6172)

### md:srl\_float\_operand(`decimal(12344, 0)`)

No.

### md:shortest(6172, 0, ?H4)

- md:shortest(6172, 0, 6172)

### md:number(12345678901234567890)

Yes.

### md:number(1000000007)

Yes.

### md:is(?X1, md:native(`mod(mul(12345678901234567890, 12345678901234567890), 1000000007)`, \[12345678901234567890, 1000000007\]))

- md:is(97902910, md:native(`mod(mul(12345678901234567890, 12345678901234567890), 1000000007)`, \[12345678901234567890, 1000000007\]))

### md:eval(md:native(`mod(mul(12345678901234567890, 12345678901234567890), 1000000007)`, \[12345678901234567890, 1000000007\]), ?I4)

- md:eval(md:native(`mod(mul(12345678901234567890, 12345678901234567890), 1000000007)`, \[12345678901234567890, 1000000007\]), 97902910)

### md:all\_native(\[12345678901234567890, 1000000007\])

Yes.

### md:is(?Z1, `mod(mul(1, pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345]))), 1000000007)`)

- md:is(814816192, `mod(mul(1, pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345]))), 1000000007)`)

### md:eval(`mod(mul(1, pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345]))), 1000000007)`, ?J4)

- md:eval(`mod(mul(1, pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345]))), 1000000007)`, 814816192)

### md:eval\_args(\[`mul(1, pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345])))`, 1000000007\], ?K4)

- md:eval\_args(\[`mul(1, pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345])))`, 1000000007\], \[12345678901234567890, 1000000007\])

### md:eval(`mul(1, pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345])))`, ?L4)

- md:eval(`mul(1, pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345])))`, 12345678901234567890)

### md:eval\_args(\[1, `pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345]))`\], ?M4)

- md:eval\_args(\[1, `pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345]))`\], \[1, 12345678901234567890\])

### md:eval(`pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345]))`, ?N4)

- md:eval(`pow(12345678901234567890, struct('md:native', mod(12345, 2), [12345]))`, 12345678901234567890)

### md:eval\_args(\[12345678901234567890, md:native(`mod(12345, 2)`, \[12345\])\], ?O4)

- md:eval\_args(\[12345678901234567890, md:native(`mod(12345, 2)`, \[12345\])\], \[12345678901234567890, 1\])

### md:eval(md:native(`mod(12345, 2)`, \[12345\]), ?P4)

- md:eval(md:native(`mod(12345, 2)`, \[12345\]), 1)

### md:apply(pow, \[12345678901234567890, 1\], ?Q4)

- md:apply(pow, \[12345678901234567890, 1\], 12345678901234567890)

### md:calculate(pow, \[12345678901234567890, 1\], ?R4)

- md:calculate(pow, \[12345678901234567890, 1\], 12345678901234567890)

### md:shortest(12345678901234567890, 0, ?S4)

- md:shortest(12345678901234567890, 0, 12345678901234567890)

### md:apply(mul, \[1, 12345678901234567890\], ?T4)

- md:apply(mul, \[1, 12345678901234567890\], 12345678901234567890)

### md:calculate(mul, \[1, 12345678901234567890\], ?U4)

- md:calculate(mul, \[1, 12345678901234567890\], 12345678901234567890)

### md:apply(mod, \[12345678901234567890, 1000000007\], ?V4)

- md:apply(mod, \[12345678901234567890, 1000000007\], 814816192)

### md:parts(12345678901234567890, ?W4, ?X4)

- md:parts(12345678901234567890, 12345678901234567890, 0)

### md:parts(1000000007, ?Y4, ?Z4)

- md:parts(1000000007, 1000000007, 0)

### md:shortest(814816192, 0, ?A5)

- md:shortest(814816192, 0, 814816192)

### md:ordered(280)

Yes.

### md:number(280)

Yes.

### md:compare(gt, 280, 0)

Yes.

### md:order(280, 0, ?B5)

- md:order(280, 0, "\>")

### md:srl\_compare(280, 0, ?C5)

- md:srl\_compare(280, 0, "\>")

### md:is(?X, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?D5)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 100)

Yes.

### md:order(2, 100, ?E5)

- md:order(2, 100, "\<")

### md:srl\_compare(2, 100, ?F5)

- md:srl\_compare(2, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(280, mod(280, 2)), [280]), 2)`)

- md:is(140, `div(struct('md:native', sub(280, mod(280, 2)), [280]), 2)`)

### md:eval(`div(struct('md:native', sub(280, mod(280, 2)), [280]), 2)`, ?G5)

- md:eval(`div(struct('md:native', sub(280, mod(280, 2)), [280]), 2)`, 140)

### md:eval\_args(\[md:native(`sub(280, mod(280, 2))`, \[280\]), 2\], ?H5)

- md:eval\_args(\[md:native(`sub(280, mod(280, 2))`, \[280\]), 2\], \[280, 2\])

### md:eval(md:native(`sub(280, mod(280, 2))`, \[280\]), ?I5)

- md:eval(md:native(`sub(280, mod(280, 2))`, \[280\]), 280)

### md:all\_native(\[280\])

Yes.

### md:apply(div, \[280, 2\], ?J5)

- md:apply(div, \[280, 2\], 140)

### md:calculate(div, \[280, 2\], ?K5)

- md:calculate(div, \[280, 2\], 140)

### md:srl\_calculate(div, `decimal(280, 0)`, `decimal(2, 0)`, `decimal(L5, M5)`)

- md:srl\_calculate(div, `decimal(280, 0)`, `decimal(2, 0)`, `decimal(140, 0)`)

### md:srl\_decimal\_places(1, 140, ?N5)

- md:srl\_decimal\_places(1, 140, 0)

### md:srl\_decimal\_precision(1, 140, 1, 0, 0, ?O5)

- md:srl\_decimal\_precision(1, 140, 1, 0, 0, 0)

### md:srl\_decimal\_round(140, 0, 1, ?P5)

- md:srl\_decimal\_round(140, 0, 1, 140)

### md:srl\_decimal\_round\_(-1, 140, ?Q5)

- md:srl\_decimal\_round\_(-1, 140, 140)

### md:srl\_decimal\_quotient\_sign(280, 2, 140, ?R5)

- md:srl\_decimal\_quotient\_sign(280, 2, 140, 140)

### md:srl\_float\_operand(`decimal(280, 0)`)

No.

### md:shortest(140, 0, ?S5)

- md:shortest(140, 0, 140)

### md:number(49)

Yes.

### md:is(?X1, md:native(`mod(mul(49, 49), 561)`, \[49, 561\]))

- md:is(157, md:native(`mod(mul(49, 49), 561)`, \[49, 561\]))

### md:eval(md:native(`mod(mul(49, 49), 561)`, \[49, 561\]), ?T5)

- md:eval(md:native(`mod(mul(49, 49), 561)`, \[49, 561\]), 157)

### md:all\_native(\[49, 561\])

Yes.

### md:is(?Z1, `mod(mul(1, pow(49, struct('md:native', mod(280, 2), [280]))), 561)`)

- md:is(1, `mod(mul(1, pow(49, struct('md:native', mod(280, 2), [280]))), 561)`)

### md:eval(`mod(mul(1, pow(49, struct('md:native', mod(280, 2), [280]))), 561)`, ?U5)

- md:eval(`mod(mul(1, pow(49, struct('md:native', mod(280, 2), [280]))), 561)`, 1)

### md:eval\_args(\[`mul(1, pow(49, struct('md:native', mod(280, 2), [280])))`, 561\], ?V5)

- md:eval\_args(\[`mul(1, pow(49, struct('md:native', mod(280, 2), [280])))`, 561\], \[1, 561\])

### md:eval(`mul(1, pow(49, struct('md:native', mod(280, 2), [280])))`, ?W5)

- md:eval(`mul(1, pow(49, struct('md:native', mod(280, 2), [280])))`, 1)

### md:eval\_args(\[1, `pow(49, struct('md:native', mod(280, 2), [280]))`\], ?X5)

- md:eval\_args(\[1, `pow(49, struct('md:native', mod(280, 2), [280]))`\], \[1, 1\])

### md:eval(`pow(49, struct('md:native', mod(280, 2), [280]))`, ?Y5)

- md:eval(`pow(49, struct('md:native', mod(280, 2), [280]))`, 1)

### md:eval\_args(\[49, md:native(`mod(280, 2)`, \[280\])\], ?Z5)

- md:eval\_args(\[49, md:native(`mod(280, 2)`, \[280\])\], \[49, 0\])

### md:eval(md:native(`mod(280, 2)`, \[280\]), ?A6)

- md:eval(md:native(`mod(280, 2)`, \[280\]), 0)

### md:apply(pow, \[49, 0\], ?B6)

- md:apply(pow, \[49, 0\], 1)

### md:calculate(pow, \[49, 0\], ?C6)

- md:calculate(pow, \[49, 0\], 1)

### md:ordered(500)

Yes.

### md:number(500)

Yes.

### md:compare(gt, 500, 0)

Yes.

### md:order(500, 0, ?D6)

- md:order(500, 0, "\>")

### md:srl\_compare(500, 0, ?E6)

- md:srl\_compare(500, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(500, mod(500, 2)), [500]), 2)`)

- md:is(250, `div(struct('md:native', sub(500, mod(500, 2)), [500]), 2)`)

### md:eval(`div(struct('md:native', sub(500, mod(500, 2)), [500]), 2)`, ?F6)

- md:eval(`div(struct('md:native', sub(500, mod(500, 2)), [500]), 2)`, 250)

### md:eval\_args(\[md:native(`sub(500, mod(500, 2))`, \[500\]), 2\], ?G6)

- md:eval\_args(\[md:native(`sub(500, mod(500, 2))`, \[500\]), 2\], \[500, 2\])

### md:eval(md:native(`sub(500, mod(500, 2))`, \[500\]), ?H6)

- md:eval(md:native(`sub(500, mod(500, 2))`, \[500\]), 500)

### md:all\_native(\[500\])

Yes.

### md:apply(div, \[500, 2\], ?I6)

- md:apply(div, \[500, 2\], 250)

### md:calculate(div, \[500, 2\], ?J6)

- md:calculate(div, \[500, 2\], 250)

### md:srl\_calculate(div, `decimal(500, 0)`, `decimal(2, 0)`, `decimal(K6, L6)`)

- md:srl\_calculate(div, `decimal(500, 0)`, `decimal(2, 0)`, `decimal(250, 0)`)

### md:srl\_decimal\_places(1, 250, ?M6)

- md:srl\_decimal\_places(1, 250, 0)

### md:srl\_decimal\_precision(1, 250, 1, 0, 0, ?N6)

- md:srl\_decimal\_precision(1, 250, 1, 0, 0, 0)

### md:srl\_decimal\_round(250, 0, 1, ?O6)

- md:srl\_decimal\_round(250, 0, 1, 250)

### md:srl\_decimal\_round\_(-1, 250, ?P6)

- md:srl\_decimal\_round\_(-1, 250, 250)

### md:srl\_decimal\_quotient\_sign(500, 2, 250, ?Q6)

- md:srl\_decimal\_quotient\_sign(500, 2, 250, 250)

### md:srl\_float\_operand(`decimal(500, 0)`)

No.

### md:shortest(250, 0, ?R6)

- md:shortest(250, 0, 250)

### md:number(4)

Yes.

### md:is(?X1, md:native(`mod(mul(4, 4), 1009)`, \[4, 1009\]))

- md:is(16, md:native(`mod(mul(4, 4), 1009)`, \[4, 1009\]))

### md:eval(md:native(`mod(mul(4, 4), 1009)`, \[4, 1009\]), ?S6)

- md:eval(md:native(`mod(mul(4, 4), 1009)`, \[4, 1009\]), 16)

### md:all\_native(\[4, 1009\])

Yes.

### md:is(?Z1, `mod(mul(1, pow(4, struct('md:native', mod(500, 2), [500]))), 1009)`)

- md:is(1, `mod(mul(1, pow(4, struct('md:native', mod(500, 2), [500]))), 1009)`)

### md:eval(`mod(mul(1, pow(4, struct('md:native', mod(500, 2), [500]))), 1009)`, ?T6)

- md:eval(`mod(mul(1, pow(4, struct('md:native', mod(500, 2), [500]))), 1009)`, 1)

### md:eval\_args(\[`mul(1, pow(4, struct('md:native', mod(500, 2), [500])))`, 1009\], ?U6)

- md:eval\_args(\[`mul(1, pow(4, struct('md:native', mod(500, 2), [500])))`, 1009\], \[1, 1009\])

### md:eval(`mul(1, pow(4, struct('md:native', mod(500, 2), [500])))`, ?V6)

- md:eval(`mul(1, pow(4, struct('md:native', mod(500, 2), [500])))`, 1)

### md:eval\_args(\[1, `pow(4, struct('md:native', mod(500, 2), [500]))`\], ?W6)

- md:eval\_args(\[1, `pow(4, struct('md:native', mod(500, 2), [500]))`\], \[1, 1\])

### md:eval(`pow(4, struct('md:native', mod(500, 2), [500]))`, ?X6)

- md:eval(`pow(4, struct('md:native', mod(500, 2), [500]))`, 1)

### md:eval\_args(\[4, md:native(`mod(500, 2)`, \[500\])\], ?Y6)

- md:eval\_args(\[4, md:native(`mod(500, 2)`, \[500\])\], \[4, 0\])

### md:eval(md:native(`mod(500, 2)`, \[500\]), ?Z6)

- md:eval(md:native(`mod(500, 2)`, \[500\]), 0)

### md:apply(pow, \[4, 0\], ?A7)

- md:apply(pow, \[4, 0\], 1)

### md:calculate(pow, \[4, 0\], ?B7)

- md:calculate(pow, \[4, 0\], 1)

### md:ordered(6172)

Yes.

### md:number(6172)

Yes.

### md:compare(gt, 6172, 0)

Yes.

### md:order(6172, 0, ?C7)

- md:order(6172, 0, "\>")

### md:srl\_compare(6172, 0, ?D7)

- md:srl\_compare(6172, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(6172, mod(6172, 2)), [6172]), 2)`)

- md:is(3086, `div(struct('md:native', sub(6172, mod(6172, 2)), [6172]), 2)`)

### md:eval(`div(struct('md:native', sub(6172, mod(6172, 2)), [6172]), 2)`, ?E7)

- md:eval(`div(struct('md:native', sub(6172, mod(6172, 2)), [6172]), 2)`, 3086)

### md:eval\_args(\[md:native(`sub(6172, mod(6172, 2))`, \[6172\]), 2\], ?F7)

- md:eval\_args(\[md:native(`sub(6172, mod(6172, 2))`, \[6172\]), 2\], \[6172, 2\])

### md:eval(md:native(`sub(6172, mod(6172, 2))`, \[6172\]), ?G7)

- md:eval(md:native(`sub(6172, mod(6172, 2))`, \[6172\]), 6172)

### md:all\_native(\[6172\])

Yes.

### md:apply(div, \[6172, 2\], ?H7)

- md:apply(div, \[6172, 2\], 3086)

### md:calculate(div, \[6172, 2\], ?I7)

- md:calculate(div, \[6172, 2\], 3086)

### md:srl\_calculate(div, `decimal(6172, 0)`, `decimal(2, 0)`, `decimal(J7, K7)`)

- md:srl\_calculate(div, `decimal(6172, 0)`, `decimal(2, 0)`, `decimal(3086, 0)`)

### md:srl\_decimal\_places(1, 3086, ?L7)

- md:srl\_decimal\_places(1, 3086, 0)

### md:srl\_decimal\_precision(1, 3086, 1, 0, 0, ?M7)

- md:srl\_decimal\_precision(1, 3086, 1, 0, 0, 0)

### md:srl\_decimal\_round(3086, 0, 1, ?N7)

- md:srl\_decimal\_round(3086, 0, 1, 3086)

### md:srl\_decimal\_round\_(-1, 3086, ?O7)

- md:srl\_decimal\_round\_(-1, 3086, 3086)

### md:srl\_decimal\_quotient\_sign(6172, 2, 3086, ?P7)

- md:srl\_decimal\_quotient\_sign(6172, 2, 3086, 3086)

### md:srl\_float\_operand(`decimal(6172, 0)`)

No.

### md:shortest(3086, 0, ?Q7)

- md:shortest(3086, 0, 3086)

### md:number(97902910)

Yes.

### md:is(?X1, md:native(`mod(mul(97902910, 97902910), 1000000007)`, \[97902910, 1000000007\]))

- md:is(719373247, md:native(`mod(mul(97902910, 97902910), 1000000007)`, \[97902910, 1000000007\]))

### md:eval(md:native(`mod(mul(97902910, 97902910), 1000000007)`, \[97902910, 1000000007\]), ?R7)

- md:eval(md:native(`mod(mul(97902910, 97902910), 1000000007)`, \[97902910, 1000000007\]), 719373247)

### md:all\_native(\[97902910, 1000000007\])

Yes.

### md:number(814816192)

Yes.

### md:is(?Z1, `mod(mul(814816192, pow(97902910, struct('md:native', mod(6172, 2), [6172]))), 1000000007)`)

- md:is(814816192, `mod(mul(814816192, pow(97902910, struct('md:native', mod(6172, 2), [6172]))), 1000000007)`)

### md:eval(`mod(mul(814816192, pow(97902910, struct('md:native', mod(6172, 2), [6172]))), 1000000007)`, ?S7)

- md:eval(`mod(mul(814816192, pow(97902910, struct('md:native', mod(6172, 2), [6172]))), 1000000007)`, 814816192)

### md:eval\_args(\[`mul(814816192, pow(97902910, struct('md:native', mod(6172, 2), [6172])))`, 1000000007\], ?T7)

- md:eval\_args(\[`mul(814816192, pow(97902910, struct('md:native', mod(6172, 2), [6172])))`, 1000000007\], \[814816192, 1000000007\])

### md:eval(`mul(814816192, pow(97902910, struct('md:native', mod(6172, 2), [6172])))`, ?U7)

- md:eval(`mul(814816192, pow(97902910, struct('md:native', mod(6172, 2), [6172])))`, 814816192)

### md:eval\_args(\[814816192, `pow(97902910, struct('md:native', mod(6172, 2), [6172]))`\], ?V7)

- md:eval\_args(\[814816192, `pow(97902910, struct('md:native', mod(6172, 2), [6172]))`\], \[814816192, 1\])

### md:eval(`pow(97902910, struct('md:native', mod(6172, 2), [6172]))`, ?W7)

- md:eval(`pow(97902910, struct('md:native', mod(6172, 2), [6172]))`, 1)

### md:eval\_args(\[97902910, md:native(`mod(6172, 2)`, \[6172\])\], ?X7)

- md:eval\_args(\[97902910, md:native(`mod(6172, 2)`, \[6172\])\], \[97902910, 0\])

### md:eval(md:native(`mod(6172, 2)`, \[6172\]), ?Y7)

- md:eval(md:native(`mod(6172, 2)`, \[6172\]), 0)

### md:apply(pow, \[97902910, 0\], ?Z7)

- md:apply(pow, \[97902910, 0\], 1)

### md:calculate(pow, \[97902910, 0\], ?A8)

- md:calculate(pow, \[97902910, 0\], 1)

### md:apply(mul, \[814816192, 1\], ?B8)

- md:apply(mul, \[814816192, 1\], 814816192)

### md:calculate(mul, \[814816192, 1\], ?C8)

- md:calculate(mul, \[814816192, 1\], 814816192)

### md:apply(mod, \[814816192, 1000000007\], ?D8)

- md:apply(mod, \[814816192, 1000000007\], 814816192)

### md:parts(814816192, ?E8, ?F8)

- md:parts(814816192, 814816192, 0)

### md:ordered(140)

Yes.

### md:number(140)

Yes.

### md:compare(gt, 140, 0)

Yes.

### md:order(140, 0, ?G8)

- md:order(140, 0, "\>")

### md:srl\_compare(140, 0, ?H8)

- md:srl\_compare(140, 0, "\>")

### md:is(?X, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?I8)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 100)

Yes.

### md:order(3, 100, ?J8)

- md:order(3, 100, "\<")

### md:srl\_compare(3, 100, ?K8)

- md:srl\_compare(3, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(140, mod(140, 2)), [140]), 2)`)

- md:is(70, `div(struct('md:native', sub(140, mod(140, 2)), [140]), 2)`)

### md:eval(`div(struct('md:native', sub(140, mod(140, 2)), [140]), 2)`, ?L8)

- md:eval(`div(struct('md:native', sub(140, mod(140, 2)), [140]), 2)`, 70)

### md:eval\_args(\[md:native(`sub(140, mod(140, 2))`, \[140\]), 2\], ?M8)

- md:eval\_args(\[md:native(`sub(140, mod(140, 2))`, \[140\]), 2\], \[140, 2\])

### md:eval(md:native(`sub(140, mod(140, 2))`, \[140\]), ?N8)

- md:eval(md:native(`sub(140, mod(140, 2))`, \[140\]), 140)

### md:all\_native(\[140\])

Yes.

### md:apply(div, \[140, 2\], ?O8)

- md:apply(div, \[140, 2\], 70)

### md:calculate(div, \[140, 2\], ?P8)

- md:calculate(div, \[140, 2\], 70)

### md:srl\_calculate(div, `decimal(140, 0)`, `decimal(2, 0)`, `decimal(Q8, R8)`)

- md:srl\_calculate(div, `decimal(140, 0)`, `decimal(2, 0)`, `decimal(70, 0)`)

### md:srl\_decimal\_places(1, 70, ?S8)

- md:srl\_decimal\_places(1, 70, 0)

### md:srl\_decimal\_precision(1, 70, 1, 0, 0, ?T8)

- md:srl\_decimal\_precision(1, 70, 1, 0, 0, 0)

### md:srl\_decimal\_round(70, 0, 1, ?U8)

- md:srl\_decimal\_round(70, 0, 1, 70)

### md:srl\_decimal\_round\_(-1, 70, ?V8)

- md:srl\_decimal\_round\_(-1, 70, 70)

### md:srl\_decimal\_quotient\_sign(140, 2, 70, ?W8)

- md:srl\_decimal\_quotient\_sign(140, 2, 70, 70)

### md:srl\_float\_operand(`decimal(140, 0)`)

No.

### md:shortest(70, 0, ?X8)

- md:shortest(70, 0, 70)

### md:number(157)

Yes.

### md:is(?X1, md:native(`mod(mul(157, 157), 561)`, \[157, 561\]))

- md:is(526, md:native(`mod(mul(157, 157), 561)`, \[157, 561\]))

### md:eval(md:native(`mod(mul(157, 157), 561)`, \[157, 561\]), ?Y8)

- md:eval(md:native(`mod(mul(157, 157), 561)`, \[157, 561\]), 526)

### md:all\_native(\[157, 561\])

Yes.

### md:is(?Z1, `mod(mul(1, pow(157, struct('md:native', mod(140, 2), [140]))), 561)`)

- md:is(1, `mod(mul(1, pow(157, struct('md:native', mod(140, 2), [140]))), 561)`)

### md:eval(`mod(mul(1, pow(157, struct('md:native', mod(140, 2), [140]))), 561)`, ?Z8)

- md:eval(`mod(mul(1, pow(157, struct('md:native', mod(140, 2), [140]))), 561)`, 1)

### md:eval\_args(\[`mul(1, pow(157, struct('md:native', mod(140, 2), [140])))`, 561\], ?A9)

- md:eval\_args(\[`mul(1, pow(157, struct('md:native', mod(140, 2), [140])))`, 561\], \[1, 561\])

### md:eval(`mul(1, pow(157, struct('md:native', mod(140, 2), [140])))`, ?B9)

- md:eval(`mul(1, pow(157, struct('md:native', mod(140, 2), [140])))`, 1)

### md:eval\_args(\[1, `pow(157, struct('md:native', mod(140, 2), [140]))`\], ?C9)

- md:eval\_args(\[1, `pow(157, struct('md:native', mod(140, 2), [140]))`\], \[1, 1\])

### md:eval(`pow(157, struct('md:native', mod(140, 2), [140]))`, ?D9)

- md:eval(`pow(157, struct('md:native', mod(140, 2), [140]))`, 1)

### md:eval\_args(\[157, md:native(`mod(140, 2)`, \[140\])\], ?E9)

- md:eval\_args(\[157, md:native(`mod(140, 2)`, \[140\])\], \[157, 0\])

### md:eval(md:native(`mod(140, 2)`, \[140\]), ?F9)

- md:eval(md:native(`mod(140, 2)`, \[140\]), 0)

### md:apply(pow, \[157, 0\], ?G9)

- md:apply(pow, \[157, 0\], 1)

### md:calculate(pow, \[157, 0\], ?H9)

- md:calculate(pow, \[157, 0\], 1)

### md:ordered(250)

Yes.

### md:number(250)

Yes.

### md:compare(gt, 250, 0)

Yes.

### md:order(250, 0, ?I9)

- md:order(250, 0, "\>")

### md:srl\_compare(250, 0, ?J9)

- md:srl\_compare(250, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(250, mod(250, 2)), [250]), 2)`)

- md:is(125, `div(struct('md:native', sub(250, mod(250, 2)), [250]), 2)`)

### md:eval(`div(struct('md:native', sub(250, mod(250, 2)), [250]), 2)`, ?K9)

- md:eval(`div(struct('md:native', sub(250, mod(250, 2)), [250]), 2)`, 125)

### md:eval\_args(\[md:native(`sub(250, mod(250, 2))`, \[250\]), 2\], ?L9)

- md:eval\_args(\[md:native(`sub(250, mod(250, 2))`, \[250\]), 2\], \[250, 2\])

### md:eval(md:native(`sub(250, mod(250, 2))`, \[250\]), ?M9)

- md:eval(md:native(`sub(250, mod(250, 2))`, \[250\]), 250)

### md:all\_native(\[250\])

Yes.

### md:apply(div, \[250, 2\], ?N9)

- md:apply(div, \[250, 2\], 125)

### md:calculate(div, \[250, 2\], ?O9)

- md:calculate(div, \[250, 2\], 125)

### md:srl\_calculate(div, `decimal(250, 0)`, `decimal(2, 0)`, `decimal(P9, Q9)`)

- md:srl\_calculate(div, `decimal(250, 0)`, `decimal(2, 0)`, `decimal(125, 0)`)

### md:srl\_decimal\_places(1, 125, ?R9)

- md:srl\_decimal\_places(1, 125, 0)

### md:srl\_decimal\_precision(1, 125, 1, 0, 0, ?S9)

- md:srl\_decimal\_precision(1, 125, 1, 0, 0, 0)

### md:srl\_decimal\_round(125, 0, 1, ?T9)

- md:srl\_decimal\_round(125, 0, 1, 125)

### md:srl\_decimal\_round\_(-1, 125, ?U9)

- md:srl\_decimal\_round\_(-1, 125, 125)

### md:srl\_decimal\_quotient\_sign(250, 2, 125, ?V9)

- md:srl\_decimal\_quotient\_sign(250, 2, 125, 125)

### md:srl\_float\_operand(`decimal(250, 0)`)

No.

### md:shortest(125, 0, ?W9)

- md:shortest(125, 0, 125)

### md:number(16)

Yes.

### md:is(?X1, md:native(`mod(mul(16, 16), 1009)`, \[16, 1009\]))

- md:is(256, md:native(`mod(mul(16, 16), 1009)`, \[16, 1009\]))

### md:eval(md:native(`mod(mul(16, 16), 1009)`, \[16, 1009\]), ?X9)

- md:eval(md:native(`mod(mul(16, 16), 1009)`, \[16, 1009\]), 256)

### md:all\_native(\[16, 1009\])

Yes.

### md:is(?Z1, `mod(mul(1, pow(16, struct('md:native', mod(250, 2), [250]))), 1009)`)

- md:is(1, `mod(mul(1, pow(16, struct('md:native', mod(250, 2), [250]))), 1009)`)

### md:eval(`mod(mul(1, pow(16, struct('md:native', mod(250, 2), [250]))), 1009)`, ?Y9)

- md:eval(`mod(mul(1, pow(16, struct('md:native', mod(250, 2), [250]))), 1009)`, 1)

### md:eval\_args(\[`mul(1, pow(16, struct('md:native', mod(250, 2), [250])))`, 1009\], ?Z9)

- md:eval\_args(\[`mul(1, pow(16, struct('md:native', mod(250, 2), [250])))`, 1009\], \[1, 1009\])

### md:eval(`mul(1, pow(16, struct('md:native', mod(250, 2), [250])))`, ?A10)

- md:eval(`mul(1, pow(16, struct('md:native', mod(250, 2), [250])))`, 1)

### md:eval\_args(\[1, `pow(16, struct('md:native', mod(250, 2), [250]))`\], ?B10)

- md:eval\_args(\[1, `pow(16, struct('md:native', mod(250, 2), [250]))`\], \[1, 1\])

### md:eval(`pow(16, struct('md:native', mod(250, 2), [250]))`, ?C10)

- md:eval(`pow(16, struct('md:native', mod(250, 2), [250]))`, 1)

### md:eval\_args(\[16, md:native(`mod(250, 2)`, \[250\])\], ?D10)

- md:eval\_args(\[16, md:native(`mod(250, 2)`, \[250\])\], \[16, 0\])

### md:eval(md:native(`mod(250, 2)`, \[250\]), ?E10)

- md:eval(md:native(`mod(250, 2)`, \[250\]), 0)

### md:apply(pow, \[16, 0\], ?F10)

- md:apply(pow, \[16, 0\], 1)

### md:calculate(pow, \[16, 0\], ?G10)

- md:calculate(pow, \[16, 0\], 1)

### md:ordered(3086)

Yes.

### md:number(3086)

Yes.

### md:compare(gt, 3086, 0)

Yes.

### md:order(3086, 0, ?H10)

- md:order(3086, 0, "\>")

### md:srl\_compare(3086, 0, ?I10)

- md:srl\_compare(3086, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(3086, mod(3086, 2)), [3086]), 2)`)

- md:is(1543, `div(struct('md:native', sub(3086, mod(3086, 2)), [3086]), 2)`)

### md:eval(`div(struct('md:native', sub(3086, mod(3086, 2)), [3086]), 2)`, ?J10)

- md:eval(`div(struct('md:native', sub(3086, mod(3086, 2)), [3086]), 2)`, 1543)

### md:eval\_args(\[md:native(`sub(3086, mod(3086, 2))`, \[3086\]), 2\], ?K10)

- md:eval\_args(\[md:native(`sub(3086, mod(3086, 2))`, \[3086\]), 2\], \[3086, 2\])

### md:eval(md:native(`sub(3086, mod(3086, 2))`, \[3086\]), ?L10)

- md:eval(md:native(`sub(3086, mod(3086, 2))`, \[3086\]), 3086)

### md:all\_native(\[3086\])

Yes.

### md:apply(div, \[3086, 2\], ?M10)

- md:apply(div, \[3086, 2\], 1543)

### md:calculate(div, \[3086, 2\], ?N10)

- md:calculate(div, \[3086, 2\], 1543)

### md:srl\_calculate(div, `decimal(3086, 0)`, `decimal(2, 0)`, `decimal(O10, P10)`)

- md:srl\_calculate(div, `decimal(3086, 0)`, `decimal(2, 0)`, `decimal(1543, 0)`)

### md:srl\_decimal\_places(1, 1543, ?Q10)

- md:srl\_decimal\_places(1, 1543, 0)

### md:srl\_decimal\_precision(1, 1543, 1, 0, 0, ?R10)

- md:srl\_decimal\_precision(1, 1543, 1, 0, 0, 0)

### md:srl\_decimal\_round(1543, 0, 1, ?S10)

- md:srl\_decimal\_round(1543, 0, 1, 1543)

### md:srl\_decimal\_round\_(-1, 1543, ?T10)

- md:srl\_decimal\_round\_(-1, 1543, 1543)

### md:srl\_decimal\_quotient\_sign(3086, 2, 1543, ?U10)

- md:srl\_decimal\_quotient\_sign(3086, 2, 1543, 1543)

### md:srl\_float\_operand(`decimal(3086, 0)`)

No.

### md:shortest(1543, 0, ?V10)

- md:shortest(1543, 0, 1543)

### md:number(719373247)

Yes.

### md:is(?X1, md:native(`mod(mul(719373247, 719373247), 1000000007)`, \[719373247, 1000000007\]))

- md:is(876837961, md:native(`mod(mul(719373247, 719373247), 1000000007)`, \[719373247, 1000000007\]))

### md:eval(md:native(`mod(mul(719373247, 719373247), 1000000007)`, \[719373247, 1000000007\]), ?W10)

- md:eval(md:native(`mod(mul(719373247, 719373247), 1000000007)`, \[719373247, 1000000007\]), 876837961)

### md:all\_native(\[719373247, 1000000007\])

Yes.

### md:is(?Z1, `mod(mul(814816192, pow(719373247, struct('md:native', mod(3086, 2), [3086]))), 1000000007)`)

- md:is(814816192, `mod(mul(814816192, pow(719373247, struct('md:native', mod(3086, 2), [3086]))), 1000000007)`)

### md:eval(`mod(mul(814816192, pow(719373247, struct('md:native', mod(3086, 2), [3086]))), 1000000007)`, ?X10)

- md:eval(`mod(mul(814816192, pow(719373247, struct('md:native', mod(3086, 2), [3086]))), 1000000007)`, 814816192)

### md:eval\_args(\[`mul(814816192, pow(719373247, struct('md:native', mod(3086, 2), [3086])))`, 1000000007\], ?Y10)

- md:eval\_args(\[`mul(814816192, pow(719373247, struct('md:native', mod(3086, 2), [3086])))`, 1000000007\], \[814816192, 1000000007\])

### md:eval(`mul(814816192, pow(719373247, struct('md:native', mod(3086, 2), [3086])))`, ?Z10)

- md:eval(`mul(814816192, pow(719373247, struct('md:native', mod(3086, 2), [3086])))`, 814816192)

### md:eval\_args(\[814816192, `pow(719373247, struct('md:native', mod(3086, 2), [3086]))`\], ?A11)

- md:eval\_args(\[814816192, `pow(719373247, struct('md:native', mod(3086, 2), [3086]))`\], \[814816192, 1\])

### md:eval(`pow(719373247, struct('md:native', mod(3086, 2), [3086]))`, ?B11)

- md:eval(`pow(719373247, struct('md:native', mod(3086, 2), [3086]))`, 1)

### md:eval\_args(\[719373247, md:native(`mod(3086, 2)`, \[3086\])\], ?C11)

- md:eval\_args(\[719373247, md:native(`mod(3086, 2)`, \[3086\])\], \[719373247, 0\])

### md:eval(md:native(`mod(3086, 2)`, \[3086\]), ?D11)

- md:eval(md:native(`mod(3086, 2)`, \[3086\]), 0)

### md:apply(pow, \[719373247, 0\], ?E11)

- md:apply(pow, \[719373247, 0\], 1)

### md:calculate(pow, \[719373247, 0\], ?F11)

- md:calculate(pow, \[719373247, 0\], 1)

### md:ordered(70)

Yes.

### md:number(70)

Yes.

### md:compare(gt, 70, 0)

Yes.

### md:order(70, 0, ?G11)

- md:order(70, 0, "\>")

### md:srl\_compare(70, 0, ?H11)

- md:srl\_compare(70, 0, "\>")

### md:number(3)

Yes.

### md:is(?X, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?I11)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 100)

Yes.

### md:order(4, 100, ?J11)

- md:order(4, 100, "\<")

### md:srl\_compare(4, 100, ?K11)

- md:srl\_compare(4, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(70, mod(70, 2)), [70]), 2)`)

- md:is(35, `div(struct('md:native', sub(70, mod(70, 2)), [70]), 2)`)

### md:eval(`div(struct('md:native', sub(70, mod(70, 2)), [70]), 2)`, ?L11)

- md:eval(`div(struct('md:native', sub(70, mod(70, 2)), [70]), 2)`, 35)

### md:eval\_args(\[md:native(`sub(70, mod(70, 2))`, \[70\]), 2\], ?M11)

- md:eval\_args(\[md:native(`sub(70, mod(70, 2))`, \[70\]), 2\], \[70, 2\])

### md:eval(md:native(`sub(70, mod(70, 2))`, \[70\]), ?N11)

- md:eval(md:native(`sub(70, mod(70, 2))`, \[70\]), 70)

### md:all\_native(\[70\])

Yes.

### md:apply(div, \[70, 2\], ?O11)

- md:apply(div, \[70, 2\], 35)

### md:calculate(div, \[70, 2\], ?P11)

- md:calculate(div, \[70, 2\], 35)

### md:srl\_calculate(div, `decimal(70, 0)`, `decimal(2, 0)`, `decimal(Q11, R11)`)

- md:srl\_calculate(div, `decimal(70, 0)`, `decimal(2, 0)`, `decimal(35, 0)`)

### md:srl\_decimal\_places(1, 35, ?S11)

- md:srl\_decimal\_places(1, 35, 0)

### md:srl\_decimal\_precision(1, 35, 1, 0, 0, ?T11)

- md:srl\_decimal\_precision(1, 35, 1, 0, 0, 0)

### md:srl\_decimal\_round(35, 0, 1, ?U11)

- md:srl\_decimal\_round(35, 0, 1, 35)

### md:srl\_decimal\_round\_(-1, 35, ?V11)

- md:srl\_decimal\_round\_(-1, 35, 35)

### md:srl\_decimal\_quotient\_sign(70, 2, 35, ?W11)

- md:srl\_decimal\_quotient\_sign(70, 2, 35, 35)

### md:srl\_float\_operand(`decimal(70, 0)`)

No.

### md:shortest(35, 0, ?X11)

- md:shortest(35, 0, 35)

### md:number(526)

Yes.

### md:is(?X1, md:native(`mod(mul(526, 526), 561)`, \[526, 561\]))

- md:is(103, md:native(`mod(mul(526, 526), 561)`, \[526, 561\]))

### md:eval(md:native(`mod(mul(526, 526), 561)`, \[526, 561\]), ?Y11)

- md:eval(md:native(`mod(mul(526, 526), 561)`, \[526, 561\]), 103)

### md:all\_native(\[526, 561\])

Yes.

### md:is(?Z1, `mod(mul(1, pow(526, struct('md:native', mod(70, 2), [70]))), 561)`)

- md:is(1, `mod(mul(1, pow(526, struct('md:native', mod(70, 2), [70]))), 561)`)

### md:eval(`mod(mul(1, pow(526, struct('md:native', mod(70, 2), [70]))), 561)`, ?Z11)

- md:eval(`mod(mul(1, pow(526, struct('md:native', mod(70, 2), [70]))), 561)`, 1)

### md:eval\_args(\[`mul(1, pow(526, struct('md:native', mod(70, 2), [70])))`, 561\], ?A12)

- md:eval\_args(\[`mul(1, pow(526, struct('md:native', mod(70, 2), [70])))`, 561\], \[1, 561\])

### md:eval(`mul(1, pow(526, struct('md:native', mod(70, 2), [70])))`, ?B12)

- md:eval(`mul(1, pow(526, struct('md:native', mod(70, 2), [70])))`, 1)

### md:eval\_args(\[1, `pow(526, struct('md:native', mod(70, 2), [70]))`\], ?C12)

- md:eval\_args(\[1, `pow(526, struct('md:native', mod(70, 2), [70]))`\], \[1, 1\])

### md:eval(`pow(526, struct('md:native', mod(70, 2), [70]))`, ?D12)

- md:eval(`pow(526, struct('md:native', mod(70, 2), [70]))`, 1)

### md:eval\_args(\[526, md:native(`mod(70, 2)`, \[70\])\], ?E12)

- md:eval\_args(\[526, md:native(`mod(70, 2)`, \[70\])\], \[526, 0\])

### md:eval(md:native(`mod(70, 2)`, \[70\]), ?F12)

- md:eval(md:native(`mod(70, 2)`, \[70\]), 0)

### md:apply(pow, \[526, 0\], ?G12)

- md:apply(pow, \[526, 0\], 1)

### md:calculate(pow, \[526, 0\], ?H12)

- md:calculate(pow, \[526, 0\], 1)

### md:ordered(125)

Yes.

### md:number(125)

Yes.

### md:compare(gt, 125, 0)

Yes.

### md:order(125, 0, ?I12)

- md:order(125, 0, "\>")

### md:srl\_compare(125, 0, ?J12)

- md:srl\_compare(125, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(125, mod(125, 2)), [125]), 2)`)

- md:is(62, `div(struct('md:native', sub(125, mod(125, 2)), [125]), 2)`)

### md:eval(`div(struct('md:native', sub(125, mod(125, 2)), [125]), 2)`, ?K12)

- md:eval(`div(struct('md:native', sub(125, mod(125, 2)), [125]), 2)`, 62)

### md:eval\_args(\[md:native(`sub(125, mod(125, 2))`, \[125\]), 2\], ?L12)

- md:eval\_args(\[md:native(`sub(125, mod(125, 2))`, \[125\]), 2\], \[124, 2\])

### md:eval(md:native(`sub(125, mod(125, 2))`, \[125\]), ?M12)

- md:eval(md:native(`sub(125, mod(125, 2))`, \[125\]), 124)

### md:all\_native(\[125\])

Yes.

### md:apply(div, \[124, 2\], ?N12)

- md:apply(div, \[124, 2\], 62)

### md:calculate(div, \[124, 2\], ?O12)

- md:calculate(div, \[124, 2\], 62)

### md:srl\_calculate(div, `decimal(124, 0)`, `decimal(2, 0)`, `decimal(P12, Q12)`)

- md:srl\_calculate(div, `decimal(124, 0)`, `decimal(2, 0)`, `decimal(62, 0)`)

### md:srl\_decimal\_places(1, 62, ?R12)

- md:srl\_decimal\_places(1, 62, 0)

### md:srl\_decimal\_precision(1, 62, 1, 0, 0, ?S12)

- md:srl\_decimal\_precision(1, 62, 1, 0, 0, 0)

### md:srl\_decimal\_round(62, 0, 1, ?T12)

- md:srl\_decimal\_round(62, 0, 1, 62)

### md:srl\_decimal\_round\_(-1, 62, ?U12)

- md:srl\_decimal\_round\_(-1, 62, 62)

### md:srl\_decimal\_quotient\_sign(124, 2, 62, ?V12)

- md:srl\_decimal\_quotient\_sign(124, 2, 62, 62)

### md:srl\_float\_operand(`decimal(124, 0)`)

No.

### md:shortest(62, 0, ?W12)

- md:shortest(62, 0, 62)

### md:number(256)

Yes.

### md:is(?X1, md:native(`mod(mul(256, 256), 1009)`, \[256, 1009\]))

- md:is(960, md:native(`mod(mul(256, 256), 1009)`, \[256, 1009\]))

### md:eval(md:native(`mod(mul(256, 256), 1009)`, \[256, 1009\]), ?X12)

- md:eval(md:native(`mod(mul(256, 256), 1009)`, \[256, 1009\]), 960)

### md:all\_native(\[256, 1009\])

Yes.

### md:is(?Z1, `mod(mul(1, pow(256, struct('md:native', mod(125, 2), [125]))), 1009)`)

- md:is(256, `mod(mul(1, pow(256, struct('md:native', mod(125, 2), [125]))), 1009)`)

### md:eval(`mod(mul(1, pow(256, struct('md:native', mod(125, 2), [125]))), 1009)`, ?Y12)

- md:eval(`mod(mul(1, pow(256, struct('md:native', mod(125, 2), [125]))), 1009)`, 256)

### md:eval\_args(\[`mul(1, pow(256, struct('md:native', mod(125, 2), [125])))`, 1009\], ?Z12)

- md:eval\_args(\[`mul(1, pow(256, struct('md:native', mod(125, 2), [125])))`, 1009\], \[256, 1009\])

### md:eval(`mul(1, pow(256, struct('md:native', mod(125, 2), [125])))`, ?A13)

- md:eval(`mul(1, pow(256, struct('md:native', mod(125, 2), [125])))`, 256)

### md:eval\_args(\[1, `pow(256, struct('md:native', mod(125, 2), [125]))`\], ?B13)

- md:eval\_args(\[1, `pow(256, struct('md:native', mod(125, 2), [125]))`\], \[1, 256\])

### md:eval(`pow(256, struct('md:native', mod(125, 2), [125]))`, ?C13)

- md:eval(`pow(256, struct('md:native', mod(125, 2), [125]))`, 256)

### md:eval\_args(\[256, md:native(`mod(125, 2)`, \[125\])\], ?D13)

- md:eval\_args(\[256, md:native(`mod(125, 2)`, \[125\])\], \[256, 1\])

### md:eval(md:native(`mod(125, 2)`, \[125\]), ?E13)

- md:eval(md:native(`mod(125, 2)`, \[125\]), 1)

### md:apply(pow, \[256, 1\], ?F13)

- md:apply(pow, \[256, 1\], 256)

### md:calculate(pow, \[256, 1\], ?G13)

- md:calculate(pow, \[256, 1\], 256)

### md:shortest(256, 0, ?H13)

- md:shortest(256, 0, 256)

### md:apply(mul, \[1, 256\], ?I13)

- md:apply(mul, \[1, 256\], 256)

### md:calculate(mul, \[1, 256\], ?J13)

- md:calculate(mul, \[1, 256\], 256)

### md:apply(mod, \[256, 1009\], ?K13)

- md:apply(mod, \[256, 1009\], 256)

### md:parts(256, ?L13, ?M13)

- md:parts(256, 256, 0)

### md:ordered(1543)

Yes.

### md:number(1543)

Yes.

### md:compare(gt, 1543, 0)

Yes.

### md:order(1543, 0, ?N13)

- md:order(1543, 0, "\>")

### md:srl\_compare(1543, 0, ?O13)

- md:srl\_compare(1543, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(1543, mod(1543, 2)), [1543]), 2)`)

- md:is(771, `div(struct('md:native', sub(1543, mod(1543, 2)), [1543]), 2)`)

### md:eval(`div(struct('md:native', sub(1543, mod(1543, 2)), [1543]), 2)`, ?P13)

- md:eval(`div(struct('md:native', sub(1543, mod(1543, 2)), [1543]), 2)`, 771)

### md:eval\_args(\[md:native(`sub(1543, mod(1543, 2))`, \[1543\]), 2\], ?Q13)

- md:eval\_args(\[md:native(`sub(1543, mod(1543, 2))`, \[1543\]), 2\], \[1542, 2\])

### md:eval(md:native(`sub(1543, mod(1543, 2))`, \[1543\]), ?R13)

- md:eval(md:native(`sub(1543, mod(1543, 2))`, \[1543\]), 1542)

### md:all\_native(\[1543\])

Yes.

### md:apply(div, \[1542, 2\], ?S13)

- md:apply(div, \[1542, 2\], 771)

### md:calculate(div, \[1542, 2\], ?T13)

- md:calculate(div, \[1542, 2\], 771)

### md:srl\_calculate(div, `decimal(1542, 0)`, `decimal(2, 0)`, `decimal(U13, V13)`)

- md:srl\_calculate(div, `decimal(1542, 0)`, `decimal(2, 0)`, `decimal(771, 0)`)

### md:srl\_decimal\_places(1, 771, ?W13)

- md:srl\_decimal\_places(1, 771, 0)

### md:srl\_decimal\_precision(1, 771, 1, 0, 0, ?X13)

- md:srl\_decimal\_precision(1, 771, 1, 0, 0, 0)

### md:srl\_decimal\_round(771, 0, 1, ?Y13)

- md:srl\_decimal\_round(771, 0, 1, 771)

### md:srl\_decimal\_round\_(-1, 771, ?Z13)

- md:srl\_decimal\_round\_(-1, 771, 771)

### md:srl\_decimal\_quotient\_sign(1542, 2, 771, ?A14)

- md:srl\_decimal\_quotient\_sign(1542, 2, 771, 771)

### md:srl\_float\_operand(`decimal(1542, 0)`)

No.

### md:shortest(771, 0, ?B14)

- md:shortest(771, 0, 771)

### md:number(876837961)

Yes.

### md:is(?X1, md:native(`mod(mul(876837961, 876837961), 1000000007)`, \[876837961, 1000000007\]))

- md:is(468723893, md:native(`mod(mul(876837961, 876837961), 1000000007)`, \[876837961, 1000000007\]))

### md:eval(md:native(`mod(mul(876837961, 876837961), 1000000007)`, \[876837961, 1000000007\]), ?C14)

- md:eval(md:native(`mod(mul(876837961, 876837961), 1000000007)`, \[876837961, 1000000007\]), 468723893)

### md:all\_native(\[876837961, 1000000007\])

Yes.

### md:is(?Z1, `mod(mul(814816192, pow(876837961, struct('md:native', mod(1543, 2), [1543]))), 1000000007)`)

- md:is(381832171, `mod(mul(814816192, pow(876837961, struct('md:native', mod(1543, 2), [1543]))), 1000000007)`)

### md:eval(`mod(mul(814816192, pow(876837961, struct('md:native', mod(1543, 2), [1543]))), 1000000007)`, ?D14)

- md:eval(`mod(mul(814816192, pow(876837961, struct('md:native', mod(1543, 2), [1543]))), 1000000007)`, 381832171)

### md:eval\_args(\[`mul(814816192, pow(876837961, struct('md:native', mod(1543, 2), [1543])))`, 1000000007\], ?E14)

- md:eval\_args(\[`mul(814816192, pow(876837961, struct('md:native', mod(1543, 2), [1543])))`, 1000000007\], \[714461768383064512, 1000000007\])

### md:eval(`mul(814816192, pow(876837961, struct('md:native', mod(1543, 2), [1543])))`, ?F14)

- md:eval(`mul(814816192, pow(876837961, struct('md:native', mod(1543, 2), [1543])))`, 714461768383064512)

### md:eval\_args(\[814816192, `pow(876837961, struct('md:native', mod(1543, 2), [1543]))`\], ?G14)

- md:eval\_args(\[814816192, `pow(876837961, struct('md:native', mod(1543, 2), [1543]))`\], \[814816192, 876837961\])

### md:eval(`pow(876837961, struct('md:native', mod(1543, 2), [1543]))`, ?H14)

- md:eval(`pow(876837961, struct('md:native', mod(1543, 2), [1543]))`, 876837961)

### md:eval\_args(\[876837961, md:native(`mod(1543, 2)`, \[1543\])\], ?I14)

- md:eval\_args(\[876837961, md:native(`mod(1543, 2)`, \[1543\])\], \[876837961, 1\])

### md:eval(md:native(`mod(1543, 2)`, \[1543\]), ?J14)

- md:eval(md:native(`mod(1543, 2)`, \[1543\]), 1)

### md:apply(pow, \[876837961, 1\], ?K14)

- md:apply(pow, \[876837961, 1\], 876837961)

### md:calculate(pow, \[876837961, 1\], ?L14)

- md:calculate(pow, \[876837961, 1\], 876837961)

### md:shortest(876837961, 0, ?M14)

- md:shortest(876837961, 0, 876837961)

### md:apply(mul, \[814816192, 876837961\], ?N14)

- md:apply(mul, \[814816192, 876837961\], 714461768383064512)

### md:calculate(mul, \[814816192, 876837961\], ?O14)

- md:calculate(mul, \[814816192, 876837961\], 714461768383064512)

### md:shortest(714461768383064512, 0, ?P14)

- md:shortest(714461768383064512, 0, 714461768383064512)

### md:apply(mod, \[714461768383064512, 1000000007\], ?Q14)

- md:apply(mod, \[714461768383064512, 1000000007\], 381832171)

### md:parts(714461768383064512, ?R14, ?S14)

- md:parts(714461768383064512, 714461768383064512, 0)

### md:shortest(381832171, 0, ?T14)

- md:shortest(381832171, 0, 381832171)

### md:ordered(35)

Yes.

### md:number(35)

Yes.

### md:compare(gt, 35, 0)

Yes.

### md:order(35, 0, ?U14)

- md:order(35, 0, "\>")

### md:srl\_compare(35, 0, ?V14)

- md:srl\_compare(35, 0, "\>")

### md:is(?X, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?W14)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 100)

Yes.

### md:order(5, 100, ?X14)

- md:order(5, 100, "\<")

### md:srl\_compare(5, 100, ?Y14)

- md:srl\_compare(5, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(35, mod(35, 2)), [35]), 2)`)

- md:is(17, `div(struct('md:native', sub(35, mod(35, 2)), [35]), 2)`)

### md:eval(`div(struct('md:native', sub(35, mod(35, 2)), [35]), 2)`, ?Z14)

- md:eval(`div(struct('md:native', sub(35, mod(35, 2)), [35]), 2)`, 17)

### md:eval\_args(\[md:native(`sub(35, mod(35, 2))`, \[35\]), 2\], ?A15)

- md:eval\_args(\[md:native(`sub(35, mod(35, 2))`, \[35\]), 2\], \[34, 2\])

### md:eval(md:native(`sub(35, mod(35, 2))`, \[35\]), ?B15)

- md:eval(md:native(`sub(35, mod(35, 2))`, \[35\]), 34)

### md:all\_native(\[35\])

Yes.

### md:apply(div, \[34, 2\], ?C15)

- md:apply(div, \[34, 2\], 17)

### md:calculate(div, \[34, 2\], ?D15)

- md:calculate(div, \[34, 2\], 17)

### md:srl\_calculate(div, `decimal(34, 0)`, `decimal(2, 0)`, `decimal(E15, F15)`)

- md:srl\_calculate(div, `decimal(34, 0)`, `decimal(2, 0)`, `decimal(17, 0)`)

### md:srl\_decimal\_places(1, 17, ?G15)

- md:srl\_decimal\_places(1, 17, 0)

### md:srl\_decimal\_precision(1, 17, 1, 0, 0, ?H15)

- md:srl\_decimal\_precision(1, 17, 1, 0, 0, 0)

### md:srl\_decimal\_round(17, 0, 1, ?I15)

- md:srl\_decimal\_round(17, 0, 1, 17)

### md:srl\_decimal\_round\_(-1, 17, ?J15)

- md:srl\_decimal\_round\_(-1, 17, 17)

### md:srl\_decimal\_quotient\_sign(34, 2, 17, ?K15)

- md:srl\_decimal\_quotient\_sign(34, 2, 17, 17)

### md:srl\_float\_operand(`decimal(34, 0)`)

No.

### md:shortest(17, 0, ?L15)

- md:shortest(17, 0, 17)

### md:number(103)

Yes.

### md:is(?X1, md:native(`mod(mul(103, 103), 561)`, \[103, 561\]))

- md:is(511, md:native(`mod(mul(103, 103), 561)`, \[103, 561\]))

### md:eval(md:native(`mod(mul(103, 103), 561)`, \[103, 561\]), ?M15)

- md:eval(md:native(`mod(mul(103, 103), 561)`, \[103, 561\]), 511)

### md:all\_native(\[103, 561\])

Yes.

### md:is(?Z1, `mod(mul(1, pow(103, struct('md:native', mod(35, 2), [35]))), 561)`)

- md:is(103, `mod(mul(1, pow(103, struct('md:native', mod(35, 2), [35]))), 561)`)

### md:eval(`mod(mul(1, pow(103, struct('md:native', mod(35, 2), [35]))), 561)`, ?N15)

- md:eval(`mod(mul(1, pow(103, struct('md:native', mod(35, 2), [35]))), 561)`, 103)

### md:eval\_args(\[`mul(1, pow(103, struct('md:native', mod(35, 2), [35])))`, 561\], ?O15)

- md:eval\_args(\[`mul(1, pow(103, struct('md:native', mod(35, 2), [35])))`, 561\], \[103, 561\])

### md:eval(`mul(1, pow(103, struct('md:native', mod(35, 2), [35])))`, ?P15)

- md:eval(`mul(1, pow(103, struct('md:native', mod(35, 2), [35])))`, 103)

### md:eval\_args(\[1, `pow(103, struct('md:native', mod(35, 2), [35]))`\], ?Q15)

- md:eval\_args(\[1, `pow(103, struct('md:native', mod(35, 2), [35]))`\], \[1, 103\])

### md:eval(`pow(103, struct('md:native', mod(35, 2), [35]))`, ?R15)

- md:eval(`pow(103, struct('md:native', mod(35, 2), [35]))`, 103)

### md:eval\_args(\[103, md:native(`mod(35, 2)`, \[35\])\], ?S15)

- md:eval\_args(\[103, md:native(`mod(35, 2)`, \[35\])\], \[103, 1\])

### md:eval(md:native(`mod(35, 2)`, \[35\]), ?T15)

- md:eval(md:native(`mod(35, 2)`, \[35\]), 1)

### md:apply(pow, \[103, 1\], ?U15)

- md:apply(pow, \[103, 1\], 103)

### md:calculate(pow, \[103, 1\], ?V15)

- md:calculate(pow, \[103, 1\], 103)

### md:shortest(103, 0, ?W15)

- md:shortest(103, 0, 103)

### md:apply(mul, \[1, 103\], ?X15)

- md:apply(mul, \[1, 103\], 103)

### md:calculate(mul, \[1, 103\], ?Y15)

- md:calculate(mul, \[1, 103\], 103)

### md:apply(mod, \[103, 561\], ?Z15)

- md:apply(mod, \[103, 561\], 103)

### md:parts(103, ?A16, ?B16)

- md:parts(103, 103, 0)

### md:ordered(62)

Yes.

### md:number(62)

Yes.

### md:compare(gt, 62, 0)

Yes.

### md:order(62, 0, ?C16)

- md:order(62, 0, "\>")

### md:srl\_compare(62, 0, ?D16)

- md:srl\_compare(62, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(62, mod(62, 2)), [62]), 2)`)

- md:is(31, `div(struct('md:native', sub(62, mod(62, 2)), [62]), 2)`)

### md:eval(`div(struct('md:native', sub(62, mod(62, 2)), [62]), 2)`, ?E16)

- md:eval(`div(struct('md:native', sub(62, mod(62, 2)), [62]), 2)`, 31)

### md:eval\_args(\[md:native(`sub(62, mod(62, 2))`, \[62\]), 2\], ?F16)

- md:eval\_args(\[md:native(`sub(62, mod(62, 2))`, \[62\]), 2\], \[62, 2\])

### md:eval(md:native(`sub(62, mod(62, 2))`, \[62\]), ?G16)

- md:eval(md:native(`sub(62, mod(62, 2))`, \[62\]), 62)

### md:all\_native(\[62\])

Yes.

### md:apply(div, \[62, 2\], ?H16)

- md:apply(div, \[62, 2\], 31)

### md:calculate(div, \[62, 2\], ?I16)

- md:calculate(div, \[62, 2\], 31)

### md:srl\_calculate(div, `decimal(62, 0)`, `decimal(2, 0)`, `decimal(J16, K16)`)

- md:srl\_calculate(div, `decimal(62, 0)`, `decimal(2, 0)`, `decimal(31, 0)`)

### md:srl\_decimal\_places(1, 31, ?L16)

- md:srl\_decimal\_places(1, 31, 0)

### md:srl\_decimal\_precision(1, 31, 1, 0, 0, ?M16)

- md:srl\_decimal\_precision(1, 31, 1, 0, 0, 0)

### md:srl\_decimal\_round(31, 0, 1, ?N16)

- md:srl\_decimal\_round(31, 0, 1, 31)

### md:srl\_decimal\_round\_(-1, 31, ?O16)

- md:srl\_decimal\_round\_(-1, 31, 31)

### md:srl\_decimal\_quotient\_sign(62, 2, 31, ?P16)

- md:srl\_decimal\_quotient\_sign(62, 2, 31, 31)

### md:srl\_float\_operand(`decimal(62, 0)`)

No.

### md:shortest(31, 0, ?Q16)

- md:shortest(31, 0, 31)

### md:number(960)

Yes.

### md:is(?X1, md:native(`mod(mul(960, 960), 1009)`, \[960, 1009\]))

- md:is(383, md:native(`mod(mul(960, 960), 1009)`, \[960, 1009\]))

### md:eval(md:native(`mod(mul(960, 960), 1009)`, \[960, 1009\]), ?R16)

- md:eval(md:native(`mod(mul(960, 960), 1009)`, \[960, 1009\]), 383)

### md:all\_native(\[960, 1009\])

Yes.

### md:is(?Z1, `mod(mul(256, pow(960, struct('md:native', mod(62, 2), [62]))), 1009)`)

- md:is(256, `mod(mul(256, pow(960, struct('md:native', mod(62, 2), [62]))), 1009)`)

### md:eval(`mod(mul(256, pow(960, struct('md:native', mod(62, 2), [62]))), 1009)`, ?S16)

- md:eval(`mod(mul(256, pow(960, struct('md:native', mod(62, 2), [62]))), 1009)`, 256)

### md:eval\_args(\[`mul(256, pow(960, struct('md:native', mod(62, 2), [62])))`, 1009\], ?T16)

- md:eval\_args(\[`mul(256, pow(960, struct('md:native', mod(62, 2), [62])))`, 1009\], \[256, 1009\])

### md:eval(`mul(256, pow(960, struct('md:native', mod(62, 2), [62])))`, ?U16)

- md:eval(`mul(256, pow(960, struct('md:native', mod(62, 2), [62])))`, 256)

### md:eval\_args(\[256, `pow(960, struct('md:native', mod(62, 2), [62]))`\], ?V16)

- md:eval\_args(\[256, `pow(960, struct('md:native', mod(62, 2), [62]))`\], \[256, 1\])

### md:eval(`pow(960, struct('md:native', mod(62, 2), [62]))`, ?W16)

- md:eval(`pow(960, struct('md:native', mod(62, 2), [62]))`, 1)

### md:eval\_args(\[960, md:native(`mod(62, 2)`, \[62\])\], ?X16)

- md:eval\_args(\[960, md:native(`mod(62, 2)`, \[62\])\], \[960, 0\])

### md:eval(md:native(`mod(62, 2)`, \[62\]), ?Y16)

- md:eval(md:native(`mod(62, 2)`, \[62\]), 0)

### md:apply(pow, \[960, 0\], ?Z16)

- md:apply(pow, \[960, 0\], 1)

### md:calculate(pow, \[960, 0\], ?A17)

- md:calculate(pow, \[960, 0\], 1)

### md:apply(mul, \[256, 1\], ?B17)

- md:apply(mul, \[256, 1\], 256)

### md:calculate(mul, \[256, 1\], ?C17)

- md:calculate(mul, \[256, 1\], 256)

### md:ordered(771)

Yes.

### md:number(771)

Yes.

### md:compare(gt, 771, 0)

Yes.

### md:order(771, 0, ?D17)

- md:order(771, 0, "\>")

### md:srl\_compare(771, 0, ?E17)

- md:srl\_compare(771, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(771, mod(771, 2)), [771]), 2)`)

- md:is(385, `div(struct('md:native', sub(771, mod(771, 2)), [771]), 2)`)

### md:eval(`div(struct('md:native', sub(771, mod(771, 2)), [771]), 2)`, ?F17)

- md:eval(`div(struct('md:native', sub(771, mod(771, 2)), [771]), 2)`, 385)

### md:eval\_args(\[md:native(`sub(771, mod(771, 2))`, \[771\]), 2\], ?G17)

- md:eval\_args(\[md:native(`sub(771, mod(771, 2))`, \[771\]), 2\], \[770, 2\])

### md:eval(md:native(`sub(771, mod(771, 2))`, \[771\]), ?H17)

- md:eval(md:native(`sub(771, mod(771, 2))`, \[771\]), 770)

### md:all\_native(\[771\])

Yes.

### md:apply(div, \[770, 2\], ?I17)

- md:apply(div, \[770, 2\], 385)

### md:calculate(div, \[770, 2\], ?J17)

- md:calculate(div, \[770, 2\], 385)

### md:srl\_calculate(div, `decimal(770, 0)`, `decimal(2, 0)`, `decimal(K17, L17)`)

- md:srl\_calculate(div, `decimal(770, 0)`, `decimal(2, 0)`, `decimal(385, 0)`)

### md:srl\_decimal\_places(1, 385, ?M17)

- md:srl\_decimal\_places(1, 385, 0)

### md:srl\_decimal\_precision(1, 385, 1, 0, 0, ?N17)

- md:srl\_decimal\_precision(1, 385, 1, 0, 0, 0)

### md:srl\_decimal\_round(385, 0, 1, ?O17)

- md:srl\_decimal\_round(385, 0, 1, 385)

### md:srl\_decimal\_round\_(-1, 385, ?P17)

- md:srl\_decimal\_round\_(-1, 385, 385)

### md:srl\_decimal\_quotient\_sign(770, 2, 385, ?Q17)

- md:srl\_decimal\_quotient\_sign(770, 2, 385, 385)

### md:srl\_float\_operand(`decimal(770, 0)`)

No.

### md:shortest(385, 0, ?R17)

- md:shortest(385, 0, 385)

### md:number(468723893)

Yes.

### md:is(?X1, md:native(`mod(mul(468723893, 468723893), 1000000007)`, \[468723893, 1000000007\]))

- md:is(331160847, md:native(`mod(mul(468723893, 468723893), 1000000007)`, \[468723893, 1000000007\]))

### md:eval(md:native(`mod(mul(468723893, 468723893), 1000000007)`, \[468723893, 1000000007\]), ?S17)

- md:eval(md:native(`mod(mul(468723893, 468723893), 1000000007)`, \[468723893, 1000000007\]), 331160847)

### md:all\_native(\[468723893, 1000000007\])

Yes.

### md:number(381832171)

Yes.

### md:is(?Z1, `mod(mul(381832171, pow(468723893, struct('md:native', mod(771, 2), [771]))), 1000000007)`)

- md:is(410944683, `mod(mul(381832171, pow(468723893, struct('md:native', mod(771, 2), [771]))), 1000000007)`)

### md:eval(`mod(mul(381832171, pow(468723893, struct('md:native', mod(771, 2), [771]))), 1000000007)`, ?T17)

- md:eval(`mod(mul(381832171, pow(468723893, struct('md:native', mod(771, 2), [771]))), 1000000007)`, 410944683)

### md:eval\_args(\[`mul(381832171, pow(468723893, struct('md:native', mod(771, 2), [771])))`, 1000000007\], ?U17)

- md:eval\_args(\[`mul(381832171, pow(468723893, struct('md:native', mod(771, 2), [771])))`, 1000000007\], \[178973861663761703, 1000000007\])

### md:eval(`mul(381832171, pow(468723893, struct('md:native', mod(771, 2), [771])))`, ?V17)

- md:eval(`mul(381832171, pow(468723893, struct('md:native', mod(771, 2), [771])))`, 178973861663761703)

### md:eval\_args(\[381832171, `pow(468723893, struct('md:native', mod(771, 2), [771]))`\], ?W17)

- md:eval\_args(\[381832171, `pow(468723893, struct('md:native', mod(771, 2), [771]))`\], \[381832171, 468723893\])

### md:eval(`pow(468723893, struct('md:native', mod(771, 2), [771]))`, ?X17)

- md:eval(`pow(468723893, struct('md:native', mod(771, 2), [771]))`, 468723893)

### md:eval\_args(\[468723893, md:native(`mod(771, 2)`, \[771\])\], ?Y17)

- md:eval\_args(\[468723893, md:native(`mod(771, 2)`, \[771\])\], \[468723893, 1\])

### md:eval(md:native(`mod(771, 2)`, \[771\]), ?Z17)

- md:eval(md:native(`mod(771, 2)`, \[771\]), 1)

### md:apply(pow, \[468723893, 1\], ?A18)

- md:apply(pow, \[468723893, 1\], 468723893)

### md:calculate(pow, \[468723893, 1\], ?B18)

- md:calculate(pow, \[468723893, 1\], 468723893)

### md:shortest(468723893, 0, ?C18)

- md:shortest(468723893, 0, 468723893)

### md:apply(mul, \[381832171, 468723893\], ?D18)

- md:apply(mul, \[381832171, 468723893\], 178973861663761703)

### md:calculate(mul, \[381832171, 468723893\], ?E18)

- md:calculate(mul, \[381832171, 468723893\], 178973861663761703)

### md:shortest(178973861663761703, 0, ?F18)

- md:shortest(178973861663761703, 0, 178973861663761703)

### md:apply(mod, \[178973861663761703, 1000000007\], ?G18)

- md:apply(mod, \[178973861663761703, 1000000007\], 410944683)

### md:parts(178973861663761703, ?H18, ?I18)

- md:parts(178973861663761703, 178973861663761703, 0)

### md:shortest(410944683, 0, ?J18)

- md:shortest(410944683, 0, 410944683)

### md:ordered(17)

Yes.

### md:number(17)

Yes.

### md:compare(gt, 17, 0)

Yes.

### md:order(17, 0, ?K18)

- md:order(17, 0, "\>")

### md:srl\_compare(17, 0, ?L18)

- md:srl\_compare(17, 0, "\>")

### md:number(5)

Yes.

### md:is(?X, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?M18)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 100)

Yes.

### md:order(6, 100, ?N18)

- md:order(6, 100, "\<")

### md:srl\_compare(6, 100, ?O18)

- md:srl\_compare(6, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(17, mod(17, 2)), [17]), 2)`)

- md:is(8, `div(struct('md:native', sub(17, mod(17, 2)), [17]), 2)`)

### md:eval(`div(struct('md:native', sub(17, mod(17, 2)), [17]), 2)`, ?P18)

- md:eval(`div(struct('md:native', sub(17, mod(17, 2)), [17]), 2)`, 8)

### md:eval\_args(\[md:native(`sub(17, mod(17, 2))`, \[17\]), 2\], ?Q18)

- md:eval\_args(\[md:native(`sub(17, mod(17, 2))`, \[17\]), 2\], \[16, 2\])

### md:eval(md:native(`sub(17, mod(17, 2))`, \[17\]), ?R18)

- md:eval(md:native(`sub(17, mod(17, 2))`, \[17\]), 16)

### md:all\_native(\[17\])

Yes.

### md:apply(div, \[16, 2\], ?S18)

- md:apply(div, \[16, 2\], 8)

### md:calculate(div, \[16, 2\], ?T18)

- md:calculate(div, \[16, 2\], 8)

### md:srl\_calculate(div, `decimal(16, 0)`, `decimal(2, 0)`, `decimal(U18, V18)`)

- md:srl\_calculate(div, `decimal(16, 0)`, `decimal(2, 0)`, `decimal(8, 0)`)

### md:srl\_decimal\_places(1, 8, ?W18)

- md:srl\_decimal\_places(1, 8, 0)

### md:srl\_decimal\_precision(1, 8, 1, 0, 0, ?X18)

- md:srl\_decimal\_precision(1, 8, 1, 0, 0, 0)

### md:srl\_decimal\_round(8, 0, 1, ?Y18)

- md:srl\_decimal\_round(8, 0, 1, 8)

### md:srl\_decimal\_round\_(-1, 8, ?Z18)

- md:srl\_decimal\_round\_(-1, 8, 8)

### md:srl\_decimal\_quotient\_sign(16, 2, 8, ?A19)

- md:srl\_decimal\_quotient\_sign(16, 2, 8, 8)

### md:srl\_float\_operand(`decimal(16, 0)`)

No.

### md:shortest(8, 0, ?B19)

- md:shortest(8, 0, 8)

### md:number(511)

Yes.

### md:is(?X1, md:native(`mod(mul(511, 511), 561)`, \[511, 561\]))

- md:is(256, md:native(`mod(mul(511, 511), 561)`, \[511, 561\]))

### md:eval(md:native(`mod(mul(511, 511), 561)`, \[511, 561\]), ?C19)

- md:eval(md:native(`mod(mul(511, 511), 561)`, \[511, 561\]), 256)

### md:all\_native(\[511, 561\])

Yes.

### md:is(?Z1, `mod(mul(103, pow(511, struct('md:native', mod(17, 2), [17]))), 561)`)

- md:is(460, `mod(mul(103, pow(511, struct('md:native', mod(17, 2), [17]))), 561)`)

### md:eval(`mod(mul(103, pow(511, struct('md:native', mod(17, 2), [17]))), 561)`, ?D19)

- md:eval(`mod(mul(103, pow(511, struct('md:native', mod(17, 2), [17]))), 561)`, 460)

### md:eval\_args(\[`mul(103, pow(511, struct('md:native', mod(17, 2), [17])))`, 561\], ?E19)

- md:eval\_args(\[`mul(103, pow(511, struct('md:native', mod(17, 2), [17])))`, 561\], \[52633, 561\])

### md:eval(`mul(103, pow(511, struct('md:native', mod(17, 2), [17])))`, ?F19)

- md:eval(`mul(103, pow(511, struct('md:native', mod(17, 2), [17])))`, 52633)

### md:eval\_args(\[103, `pow(511, struct('md:native', mod(17, 2), [17]))`\], ?G19)

- md:eval\_args(\[103, `pow(511, struct('md:native', mod(17, 2), [17]))`\], \[103, 511\])

### md:eval(`pow(511, struct('md:native', mod(17, 2), [17]))`, ?H19)

- md:eval(`pow(511, struct('md:native', mod(17, 2), [17]))`, 511)

### md:eval\_args(\[511, md:native(`mod(17, 2)`, \[17\])\], ?I19)

- md:eval\_args(\[511, md:native(`mod(17, 2)`, \[17\])\], \[511, 1\])

### md:eval(md:native(`mod(17, 2)`, \[17\]), ?J19)

- md:eval(md:native(`mod(17, 2)`, \[17\]), 1)

### md:apply(pow, \[511, 1\], ?K19)

- md:apply(pow, \[511, 1\], 511)

### md:calculate(pow, \[511, 1\], ?L19)

- md:calculate(pow, \[511, 1\], 511)

### md:shortest(511, 0, ?M19)

- md:shortest(511, 0, 511)

### md:apply(mul, \[103, 511\], ?N19)

- md:apply(mul, \[103, 511\], 52633)

### md:calculate(mul, \[103, 511\], ?O19)

- md:calculate(mul, \[103, 511\], 52633)

### md:shortest(52633, 0, ?P19)

- md:shortest(52633, 0, 52633)

### md:apply(mod, \[52633, 561\], ?Q19)

- md:apply(mod, \[52633, 561\], 460)

### md:parts(52633, ?R19, ?S19)

- md:parts(52633, 52633, 0)

### md:shortest(460, 0, ?T19)

- md:shortest(460, 0, 460)

### md:ordered(31)

Yes.

### md:number(31)

Yes.

### md:compare(gt, 31, 0)

Yes.

### md:order(31, 0, ?U19)

- md:order(31, 0, "\>")

### md:srl\_compare(31, 0, ?V19)

- md:srl\_compare(31, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(31, mod(31, 2)), [31]), 2)`)

- md:is(15, `div(struct('md:native', sub(31, mod(31, 2)), [31]), 2)`)

### md:eval(`div(struct('md:native', sub(31, mod(31, 2)), [31]), 2)`, ?W19)

- md:eval(`div(struct('md:native', sub(31, mod(31, 2)), [31]), 2)`, 15)

### md:eval\_args(\[md:native(`sub(31, mod(31, 2))`, \[31\]), 2\], ?X19)

- md:eval\_args(\[md:native(`sub(31, mod(31, 2))`, \[31\]), 2\], \[30, 2\])

### md:eval(md:native(`sub(31, mod(31, 2))`, \[31\]), ?Y19)

- md:eval(md:native(`sub(31, mod(31, 2))`, \[31\]), 30)

### md:all\_native(\[31\])

Yes.

### md:apply(div, \[30, 2\], ?Z19)

- md:apply(div, \[30, 2\], 15)

### md:calculate(div, \[30, 2\], ?A20)

- md:calculate(div, \[30, 2\], 15)

### md:srl\_calculate(div, `decimal(30, 0)`, `decimal(2, 0)`, `decimal(B20, C20)`)

- md:srl\_calculate(div, `decimal(30, 0)`, `decimal(2, 0)`, `decimal(15, 0)`)

### md:srl\_decimal\_places(1, 15, ?D20)

- md:srl\_decimal\_places(1, 15, 0)

### md:srl\_decimal\_precision(1, 15, 1, 0, 0, ?E20)

- md:srl\_decimal\_precision(1, 15, 1, 0, 0, 0)

### md:srl\_decimal\_round(15, 0, 1, ?F20)

- md:srl\_decimal\_round(15, 0, 1, 15)

### md:srl\_decimal\_round\_(-1, 15, ?G20)

- md:srl\_decimal\_round\_(-1, 15, 15)

### md:srl\_decimal\_quotient\_sign(30, 2, 15, ?H20)

- md:srl\_decimal\_quotient\_sign(30, 2, 15, 15)

### md:srl\_float\_operand(`decimal(30, 0)`)

No.

### md:shortest(15, 0, ?I20)

- md:shortest(15, 0, 15)

### md:number(383)

Yes.

### md:is(?X1, md:native(`mod(mul(383, 383), 1009)`, \[383, 1009\]))

- md:is(384, md:native(`mod(mul(383, 383), 1009)`, \[383, 1009\]))

### md:eval(md:native(`mod(mul(383, 383), 1009)`, \[383, 1009\]), ?J20)

- md:eval(md:native(`mod(mul(383, 383), 1009)`, \[383, 1009\]), 384)

### md:all\_native(\[383, 1009\])

Yes.

### md:is(?Z1, `mod(mul(256, pow(383, struct('md:native', mod(31, 2), [31]))), 1009)`)

- md:is(175, `mod(mul(256, pow(383, struct('md:native', mod(31, 2), [31]))), 1009)`)

### md:eval(`mod(mul(256, pow(383, struct('md:native', mod(31, 2), [31]))), 1009)`, ?K20)

- md:eval(`mod(mul(256, pow(383, struct('md:native', mod(31, 2), [31]))), 1009)`, 175)

### md:eval\_args(\[`mul(256, pow(383, struct('md:native', mod(31, 2), [31])))`, 1009\], ?L20)

- md:eval\_args(\[`mul(256, pow(383, struct('md:native', mod(31, 2), [31])))`, 1009\], \[98048, 1009\])

### md:eval(`mul(256, pow(383, struct('md:native', mod(31, 2), [31])))`, ?M20)

- md:eval(`mul(256, pow(383, struct('md:native', mod(31, 2), [31])))`, 98048)

### md:eval\_args(\[256, `pow(383, struct('md:native', mod(31, 2), [31]))`\], ?N20)

- md:eval\_args(\[256, `pow(383, struct('md:native', mod(31, 2), [31]))`\], \[256, 383\])

### md:eval(`pow(383, struct('md:native', mod(31, 2), [31]))`, ?O20)

- md:eval(`pow(383, struct('md:native', mod(31, 2), [31]))`, 383)

### md:eval\_args(\[383, md:native(`mod(31, 2)`, \[31\])\], ?P20)

- md:eval\_args(\[383, md:native(`mod(31, 2)`, \[31\])\], \[383, 1\])

### md:eval(md:native(`mod(31, 2)`, \[31\]), ?Q20)

- md:eval(md:native(`mod(31, 2)`, \[31\]), 1)

### md:apply(pow, \[383, 1\], ?R20)

- md:apply(pow, \[383, 1\], 383)

### md:calculate(pow, \[383, 1\], ?S20)

- md:calculate(pow, \[383, 1\], 383)

### md:shortest(383, 0, ?T20)

- md:shortest(383, 0, 383)

### md:apply(mul, \[256, 383\], ?U20)

- md:apply(mul, \[256, 383\], 98048)

### md:calculate(mul, \[256, 383\], ?V20)

- md:calculate(mul, \[256, 383\], 98048)

### md:shortest(98048, 0, ?W20)

- md:shortest(98048, 0, 98048)

### md:apply(mod, \[98048, 1009\], ?X20)

- md:apply(mod, \[98048, 1009\], 175)

### md:parts(98048, ?Y20, ?Z20)

- md:parts(98048, 98048, 0)

### md:shortest(175, 0, ?A21)

- md:shortest(175, 0, 175)

### md:ordered(385)

Yes.

### md:number(385)

Yes.

### md:compare(gt, 385, 0)

Yes.

### md:order(385, 0, ?B21)

- md:order(385, 0, "\>")

### md:srl\_compare(385, 0, ?C21)

- md:srl\_compare(385, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(385, mod(385, 2)), [385]), 2)`)

- md:is(192, `div(struct('md:native', sub(385, mod(385, 2)), [385]), 2)`)

### md:eval(`div(struct('md:native', sub(385, mod(385, 2)), [385]), 2)`, ?D21)

- md:eval(`div(struct('md:native', sub(385, mod(385, 2)), [385]), 2)`, 192)

### md:eval\_args(\[md:native(`sub(385, mod(385, 2))`, \[385\]), 2\], ?E21)

- md:eval\_args(\[md:native(`sub(385, mod(385, 2))`, \[385\]), 2\], \[384, 2\])

### md:eval(md:native(`sub(385, mod(385, 2))`, \[385\]), ?F21)

- md:eval(md:native(`sub(385, mod(385, 2))`, \[385\]), 384)

### md:all\_native(\[385\])

Yes.

### md:apply(div, \[384, 2\], ?G21)

- md:apply(div, \[384, 2\], 192)

### md:calculate(div, \[384, 2\], ?H21)

- md:calculate(div, \[384, 2\], 192)

### md:srl\_calculate(div, `decimal(384, 0)`, `decimal(2, 0)`, `decimal(I21, J21)`)

- md:srl\_calculate(div, `decimal(384, 0)`, `decimal(2, 0)`, `decimal(192, 0)`)

### md:srl\_decimal\_places(1, 192, ?K21)

- md:srl\_decimal\_places(1, 192, 0)

### md:srl\_decimal\_precision(1, 192, 1, 0, 0, ?L21)

- md:srl\_decimal\_precision(1, 192, 1, 0, 0, 0)

### md:srl\_decimal\_round(192, 0, 1, ?M21)

- md:srl\_decimal\_round(192, 0, 1, 192)

### md:srl\_decimal\_round\_(-1, 192, ?N21)

- md:srl\_decimal\_round\_(-1, 192, 192)

### md:srl\_decimal\_quotient\_sign(384, 2, 192, ?O21)

- md:srl\_decimal\_quotient\_sign(384, 2, 192, 192)

### md:srl\_float\_operand(`decimal(384, 0)`)

No.

### md:shortest(192, 0, ?P21)

- md:shortest(192, 0, 192)

### md:number(331160847)

Yes.

### md:is(?X1, md:native(`mod(mul(331160847, 331160847), 1000000007)`, \[331160847, 1000000007\]))

- md:is(818084874, md:native(`mod(mul(331160847, 331160847), 1000000007)`, \[331160847, 1000000007\]))

### md:eval(md:native(`mod(mul(331160847, 331160847), 1000000007)`, \[331160847, 1000000007\]), ?Q21)

- md:eval(md:native(`mod(mul(331160847, 331160847), 1000000007)`, \[331160847, 1000000007\]), 818084874)

### md:all\_native(\[331160847, 1000000007\])

Yes.

### md:number(410944683)

Yes.

### md:is(?Z1, `mod(mul(410944683, pow(331160847, struct('md:native', mod(385, 2), [385]))), 1000000007)`)

- md:is(339804985, `mod(mul(410944683, pow(331160847, struct('md:native', mod(385, 2), [385]))), 1000000007)`)

### md:eval(`mod(mul(410944683, pow(331160847, struct('md:native', mod(385, 2), [385]))), 1000000007)`, ?R21)

- md:eval(`mod(mul(410944683, pow(331160847, struct('md:native', mod(385, 2), [385]))), 1000000007)`, 339804985)

### md:eval\_args(\[`mul(410944683, pow(331160847, struct('md:native', mod(385, 2), [385])))`, 1000000007\], ?S21)

- md:eval\_args(\[`mul(410944683, pow(331160847, struct('md:native', mod(385, 2), [385])))`, 1000000007\], \[136088789292426501, 1000000007\])

### md:eval(`mul(410944683, pow(331160847, struct('md:native', mod(385, 2), [385])))`, ?T21)

- md:eval(`mul(410944683, pow(331160847, struct('md:native', mod(385, 2), [385])))`, 136088789292426501)

### md:eval\_args(\[410944683, `pow(331160847, struct('md:native', mod(385, 2), [385]))`\], ?U21)

- md:eval\_args(\[410944683, `pow(331160847, struct('md:native', mod(385, 2), [385]))`\], \[410944683, 331160847\])

### md:eval(`pow(331160847, struct('md:native', mod(385, 2), [385]))`, ?V21)

- md:eval(`pow(331160847, struct('md:native', mod(385, 2), [385]))`, 331160847)

### md:eval\_args(\[331160847, md:native(`mod(385, 2)`, \[385\])\], ?W21)

- md:eval\_args(\[331160847, md:native(`mod(385, 2)`, \[385\])\], \[331160847, 1\])

### md:eval(md:native(`mod(385, 2)`, \[385\]), ?X21)

- md:eval(md:native(`mod(385, 2)`, \[385\]), 1)

### md:apply(pow, \[331160847, 1\], ?Y21)

- md:apply(pow, \[331160847, 1\], 331160847)

### md:calculate(pow, \[331160847, 1\], ?Z21)

- md:calculate(pow, \[331160847, 1\], 331160847)

### md:shortest(331160847, 0, ?A22)

- md:shortest(331160847, 0, 331160847)

### md:apply(mul, \[410944683, 331160847\], ?B22)

- md:apply(mul, \[410944683, 331160847\], 136088789292426501)

### md:calculate(mul, \[410944683, 331160847\], ?C22)

- md:calculate(mul, \[410944683, 331160847\], 136088789292426501)

### md:shortest(136088789292426501, 0, ?D22)

- md:shortest(136088789292426501, 0, 136088789292426501)

### md:apply(mod, \[136088789292426501, 1000000007\], ?E22)

- md:apply(mod, \[136088789292426501, 1000000007\], 339804985)

### md:parts(136088789292426501, ?F22, ?G22)

- md:parts(136088789292426501, 136088789292426501, 0)

### md:shortest(339804985, 0, ?H22)

- md:shortest(339804985, 0, 339804985)

### md:ordered(8)

Yes.

### md:number(8)

Yes.

### md:compare(gt, 8, 0)

Yes.

### md:order(8, 0, ?I22)

- md:order(8, 0, "\>")

### md:srl\_compare(8, 0, ?J22)

- md:srl\_compare(8, 0, "\>")

### md:number(6)

Yes.

### md:is(?X, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?K22)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:all\_native(\[6\])

Yes.

### md:compare(le, 7, 100)

Yes.

### md:order(7, 100, ?L22)

- md:order(7, 100, "\<")

### md:srl\_compare(7, 100, ?M22)

- md:srl\_compare(7, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(8, mod(8, 2)), [8]), 2)`)

- md:is(4, `div(struct('md:native', sub(8, mod(8, 2)), [8]), 2)`)

### md:eval(`div(struct('md:native', sub(8, mod(8, 2)), [8]), 2)`, ?N22)

- md:eval(`div(struct('md:native', sub(8, mod(8, 2)), [8]), 2)`, 4)

### md:eval\_args(\[md:native(`sub(8, mod(8, 2))`, \[8\]), 2\], ?O22)

- md:eval\_args(\[md:native(`sub(8, mod(8, 2))`, \[8\]), 2\], \[8, 2\])

### md:eval(md:native(`sub(8, mod(8, 2))`, \[8\]), ?P22)

- md:eval(md:native(`sub(8, mod(8, 2))`, \[8\]), 8)

### md:all\_native(\[8\])

Yes.

### md:apply(div, \[8, 2\], ?Q22)

- md:apply(div, \[8, 2\], 4)

### md:calculate(div, \[8, 2\], ?R22)

- md:calculate(div, \[8, 2\], 4)

### md:srl\_calculate(div, `decimal(8, 0)`, `decimal(2, 0)`, `decimal(S22, T22)`)

- md:srl\_calculate(div, `decimal(8, 0)`, `decimal(2, 0)`, `decimal(4, 0)`)

### md:srl\_decimal\_places(1, 4, ?U22)

- md:srl\_decimal\_places(1, 4, 0)

### md:srl\_decimal\_precision(1, 4, 1, 0, 0, ?V22)

- md:srl\_decimal\_precision(1, 4, 1, 0, 0, 0)

### md:srl\_decimal\_round(4, 0, 1, ?W22)

- md:srl\_decimal\_round(4, 0, 1, 4)

### md:srl\_decimal\_round\_(-1, 4, ?X22)

- md:srl\_decimal\_round\_(-1, 4, 4)

### md:srl\_decimal\_quotient\_sign(8, 2, 4, ?Y22)

- md:srl\_decimal\_quotient\_sign(8, 2, 4, 4)

### md:srl\_float\_operand(`decimal(8, 0)`)

No.

### md:shortest(4, 0, ?Z22)

- md:shortest(4, 0, 4)

### md:is(?X1, md:native(`mod(mul(256, 256), 561)`, \[256, 561\]))

- md:is(460, md:native(`mod(mul(256, 256), 561)`, \[256, 561\]))

### md:eval(md:native(`mod(mul(256, 256), 561)`, \[256, 561\]), ?A23)

- md:eval(md:native(`mod(mul(256, 256), 561)`, \[256, 561\]), 460)

### md:all\_native(\[256, 561\])

Yes.

### md:number(460)

Yes.

### md:is(?Z1, `mod(mul(460, pow(256, struct('md:native', mod(8, 2), [8]))), 561)`)

- md:is(460, `mod(mul(460, pow(256, struct('md:native', mod(8, 2), [8]))), 561)`)

### md:eval(`mod(mul(460, pow(256, struct('md:native', mod(8, 2), [8]))), 561)`, ?B23)

- md:eval(`mod(mul(460, pow(256, struct('md:native', mod(8, 2), [8]))), 561)`, 460)

### md:eval\_args(\[`mul(460, pow(256, struct('md:native', mod(8, 2), [8])))`, 561\], ?C23)

- md:eval\_args(\[`mul(460, pow(256, struct('md:native', mod(8, 2), [8])))`, 561\], \[460, 561\])

### md:eval(`mul(460, pow(256, struct('md:native', mod(8, 2), [8])))`, ?D23)

- md:eval(`mul(460, pow(256, struct('md:native', mod(8, 2), [8])))`, 460)

### md:eval\_args(\[460, `pow(256, struct('md:native', mod(8, 2), [8]))`\], ?E23)

- md:eval\_args(\[460, `pow(256, struct('md:native', mod(8, 2), [8]))`\], \[460, 1\])

### md:eval(`pow(256, struct('md:native', mod(8, 2), [8]))`, ?F23)

- md:eval(`pow(256, struct('md:native', mod(8, 2), [8]))`, 1)

### md:eval\_args(\[256, md:native(`mod(8, 2)`, \[8\])\], ?G23)

- md:eval\_args(\[256, md:native(`mod(8, 2)`, \[8\])\], \[256, 0\])

### md:eval(md:native(`mod(8, 2)`, \[8\]), ?H23)

- md:eval(md:native(`mod(8, 2)`, \[8\]), 0)

### md:apply(pow, \[256, 0\], ?I23)

- md:apply(pow, \[256, 0\], 1)

### md:calculate(pow, \[256, 0\], ?J23)

- md:calculate(pow, \[256, 0\], 1)

### md:apply(mul, \[460, 1\], ?K23)

- md:apply(mul, \[460, 1\], 460)

### md:calculate(mul, \[460, 1\], ?L23)

- md:calculate(mul, \[460, 1\], 460)

### md:apply(mod, \[460, 561\], ?M23)

- md:apply(mod, \[460, 561\], 460)

### md:parts(460, ?N23, ?O23)

- md:parts(460, 460, 0)

### md:ordered(15)

Yes.

### md:number(15)

Yes.

### md:compare(gt, 15, 0)

Yes.

### md:order(15, 0, ?P23)

- md:order(15, 0, "\>")

### md:srl\_compare(15, 0, ?Q23)

- md:srl\_compare(15, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(15, mod(15, 2)), [15]), 2)`)

- md:is(7, `div(struct('md:native', sub(15, mod(15, 2)), [15]), 2)`)

### md:eval(`div(struct('md:native', sub(15, mod(15, 2)), [15]), 2)`, ?R23)

- md:eval(`div(struct('md:native', sub(15, mod(15, 2)), [15]), 2)`, 7)

### md:eval\_args(\[md:native(`sub(15, mod(15, 2))`, \[15\]), 2\], ?S23)

- md:eval\_args(\[md:native(`sub(15, mod(15, 2))`, \[15\]), 2\], \[14, 2\])

### md:eval(md:native(`sub(15, mod(15, 2))`, \[15\]), ?T23)

- md:eval(md:native(`sub(15, mod(15, 2))`, \[15\]), 14)

### md:all\_native(\[15\])

Yes.

### md:apply(div, \[14, 2\], ?U23)

- md:apply(div, \[14, 2\], 7)

### md:calculate(div, \[14, 2\], ?V23)

- md:calculate(div, \[14, 2\], 7)

### md:srl\_calculate(div, `decimal(14, 0)`, `decimal(2, 0)`, `decimal(W23, X23)`)

- md:srl\_calculate(div, `decimal(14, 0)`, `decimal(2, 0)`, `decimal(7, 0)`)

### md:srl\_decimal\_places(1, 7, ?Y23)

- md:srl\_decimal\_places(1, 7, 0)

### md:srl\_decimal\_precision(1, 7, 1, 0, 0, ?Z23)

- md:srl\_decimal\_precision(1, 7, 1, 0, 0, 0)

### md:srl\_decimal\_round(7, 0, 1, ?A24)

- md:srl\_decimal\_round(7, 0, 1, 7)

### md:srl\_decimal\_round\_(-1, 7, ?B24)

- md:srl\_decimal\_round\_(-1, 7, 7)

### md:srl\_decimal\_quotient\_sign(14, 2, 7, ?C24)

- md:srl\_decimal\_quotient\_sign(14, 2, 7, 7)

### md:srl\_float\_operand(`decimal(14, 0)`)

No.

### md:shortest(7, 0, ?D24)

- md:shortest(7, 0, 7)

### md:number(384)

Yes.

### md:is(?X1, md:native(`mod(mul(384, 384), 1009)`, \[384, 1009\]))

- md:is(142, md:native(`mod(mul(384, 384), 1009)`, \[384, 1009\]))

### md:eval(md:native(`mod(mul(384, 384), 1009)`, \[384, 1009\]), ?E24)

- md:eval(md:native(`mod(mul(384, 384), 1009)`, \[384, 1009\]), 142)

### md:all\_native(\[384, 1009\])

Yes.

### md:number(175)

Yes.

### md:is(?Z1, `mod(mul(175, pow(384, struct('md:native', mod(15, 2), [15]))), 1009)`)

- md:is(606, `mod(mul(175, pow(384, struct('md:native', mod(15, 2), [15]))), 1009)`)

### md:eval(`mod(mul(175, pow(384, struct('md:native', mod(15, 2), [15]))), 1009)`, ?F24)

- md:eval(`mod(mul(175, pow(384, struct('md:native', mod(15, 2), [15]))), 1009)`, 606)

### md:eval\_args(\[`mul(175, pow(384, struct('md:native', mod(15, 2), [15])))`, 1009\], ?G24)

- md:eval\_args(\[`mul(175, pow(384, struct('md:native', mod(15, 2), [15])))`, 1009\], \[67200, 1009\])

### md:eval(`mul(175, pow(384, struct('md:native', mod(15, 2), [15])))`, ?H24)

- md:eval(`mul(175, pow(384, struct('md:native', mod(15, 2), [15])))`, 67200)

### md:eval\_args(\[175, `pow(384, struct('md:native', mod(15, 2), [15]))`\], ?I24)

- md:eval\_args(\[175, `pow(384, struct('md:native', mod(15, 2), [15]))`\], \[175, 384\])

### md:eval(`pow(384, struct('md:native', mod(15, 2), [15]))`, ?J24)

- md:eval(`pow(384, struct('md:native', mod(15, 2), [15]))`, 384)

### md:eval\_args(\[384, md:native(`mod(15, 2)`, \[15\])\], ?K24)

- md:eval\_args(\[384, md:native(`mod(15, 2)`, \[15\])\], \[384, 1\])

### md:eval(md:native(`mod(15, 2)`, \[15\]), ?L24)

- md:eval(md:native(`mod(15, 2)`, \[15\]), 1)

### md:apply(pow, \[384, 1\], ?M24)

- md:apply(pow, \[384, 1\], 384)

### md:calculate(pow, \[384, 1\], ?N24)

- md:calculate(pow, \[384, 1\], 384)

### md:shortest(384, 0, ?O24)

- md:shortest(384, 0, 384)

### md:apply(mul, \[175, 384\], ?P24)

- md:apply(mul, \[175, 384\], 67200)

### md:calculate(mul, \[175, 384\], ?Q24)

- md:calculate(mul, \[175, 384\], 67200)

### md:shortest(67200, 0, ?R24)

- md:shortest(67200, 0, 67200)

### md:apply(mod, \[67200, 1009\], ?S24)

- md:apply(mod, \[67200, 1009\], 606)

### md:parts(67200, ?T24, ?U24)

- md:parts(67200, 67200, 0)

### md:shortest(606, 0, ?V24)

- md:shortest(606, 0, 606)

### md:ordered(192)

Yes.

### md:number(192)

Yes.

### md:compare(gt, 192, 0)

Yes.

### md:order(192, 0, ?W24)

- md:order(192, 0, "\>")

### md:srl\_compare(192, 0, ?X24)

- md:srl\_compare(192, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(192, mod(192, 2)), [192]), 2)`)

- md:is(96, `div(struct('md:native', sub(192, mod(192, 2)), [192]), 2)`)

### md:eval(`div(struct('md:native', sub(192, mod(192, 2)), [192]), 2)`, ?Y24)

- md:eval(`div(struct('md:native', sub(192, mod(192, 2)), [192]), 2)`, 96)

### md:eval\_args(\[md:native(`sub(192, mod(192, 2))`, \[192\]), 2\], ?Z24)

- md:eval\_args(\[md:native(`sub(192, mod(192, 2))`, \[192\]), 2\], \[192, 2\])

### md:eval(md:native(`sub(192, mod(192, 2))`, \[192\]), ?A25)

- md:eval(md:native(`sub(192, mod(192, 2))`, \[192\]), 192)

### md:all\_native(\[192\])

Yes.

### md:apply(div, \[192, 2\], ?B25)

- md:apply(div, \[192, 2\], 96)

### md:calculate(div, \[192, 2\], ?C25)

- md:calculate(div, \[192, 2\], 96)

### md:srl\_calculate(div, `decimal(192, 0)`, `decimal(2, 0)`, `decimal(D25, E25)`)

- md:srl\_calculate(div, `decimal(192, 0)`, `decimal(2, 0)`, `decimal(96, 0)`)

### md:srl\_decimal\_places(1, 96, ?F25)

- md:srl\_decimal\_places(1, 96, 0)

### md:srl\_decimal\_precision(1, 96, 1, 0, 0, ?G25)

- md:srl\_decimal\_precision(1, 96, 1, 0, 0, 0)

### md:srl\_decimal\_round(96, 0, 1, ?H25)

- md:srl\_decimal\_round(96, 0, 1, 96)

### md:srl\_decimal\_round\_(-1, 96, ?I25)

- md:srl\_decimal\_round\_(-1, 96, 96)

### md:srl\_decimal\_quotient\_sign(192, 2, 96, ?J25)

- md:srl\_decimal\_quotient\_sign(192, 2, 96, 96)

### md:srl\_float\_operand(`decimal(192, 0)`)

No.

### md:shortest(96, 0, ?K25)

- md:shortest(96, 0, 96)

### md:number(818084874)

Yes.

### md:is(?X1, md:native(`mod(mul(818084874, 818084874), 1000000007)`, \[818084874, 1000000007\]))

- md:is(382755884, md:native(`mod(mul(818084874, 818084874), 1000000007)`, \[818084874, 1000000007\]))

### md:eval(md:native(`mod(mul(818084874, 818084874), 1000000007)`, \[818084874, 1000000007\]), ?L25)

- md:eval(md:native(`mod(mul(818084874, 818084874), 1000000007)`, \[818084874, 1000000007\]), 382755884)

### md:all\_native(\[818084874, 1000000007\])

Yes.

### md:number(339804985)

Yes.

### md:is(?Z1, `mod(mul(339804985, pow(818084874, struct('md:native', mod(192, 2), [192]))), 1000000007)`)

- md:is(339804985, `mod(mul(339804985, pow(818084874, struct('md:native', mod(192, 2), [192]))), 1000000007)`)

### md:eval(`mod(mul(339804985, pow(818084874, struct('md:native', mod(192, 2), [192]))), 1000000007)`, ?M25)

- md:eval(`mod(mul(339804985, pow(818084874, struct('md:native', mod(192, 2), [192]))), 1000000007)`, 339804985)

### md:eval\_args(\[`mul(339804985, pow(818084874, struct('md:native', mod(192, 2), [192])))`, 1000000007\], ?N25)

- md:eval\_args(\[`mul(339804985, pow(818084874, struct('md:native', mod(192, 2), [192])))`, 1000000007\], \[339804985, 1000000007\])

### md:eval(`mul(339804985, pow(818084874, struct('md:native', mod(192, 2), [192])))`, ?O25)

- md:eval(`mul(339804985, pow(818084874, struct('md:native', mod(192, 2), [192])))`, 339804985)

### md:eval\_args(\[339804985, `pow(818084874, struct('md:native', mod(192, 2), [192]))`\], ?P25)

- md:eval\_args(\[339804985, `pow(818084874, struct('md:native', mod(192, 2), [192]))`\], \[339804985, 1\])

### md:eval(`pow(818084874, struct('md:native', mod(192, 2), [192]))`, ?Q25)

- md:eval(`pow(818084874, struct('md:native', mod(192, 2), [192]))`, 1)

### md:eval\_args(\[818084874, md:native(`mod(192, 2)`, \[192\])\], ?R25)

- md:eval\_args(\[818084874, md:native(`mod(192, 2)`, \[192\])\], \[818084874, 0\])

### md:eval(md:native(`mod(192, 2)`, \[192\]), ?S25)

- md:eval(md:native(`mod(192, 2)`, \[192\]), 0)

### md:apply(pow, \[818084874, 0\], ?T25)

- md:apply(pow, \[818084874, 0\], 1)

### md:calculate(pow, \[818084874, 0\], ?U25)

- md:calculate(pow, \[818084874, 0\], 1)

### md:apply(mul, \[339804985, 1\], ?V25)

- md:apply(mul, \[339804985, 1\], 339804985)

### md:calculate(mul, \[339804985, 1\], ?W25)

- md:calculate(mul, \[339804985, 1\], 339804985)

### md:apply(mod, \[339804985, 1000000007\], ?X25)

- md:apply(mod, \[339804985, 1000000007\], 339804985)

### md:parts(339804985, ?Y25, ?Z25)

- md:parts(339804985, 339804985, 0)

### md:ordered(4)

Yes.

### md:compare(gt, 4, 0)

Yes.

### md:order(4, 0, ?A26)

- md:order(4, 0, "\>")

### md:srl\_compare(4, 0, ?B26)

- md:srl\_compare(4, 0, "\>")

### md:is(?X, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?C26)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:all\_native(\[7\])

Yes.

### md:compare(le, 8, 100)

Yes.

### md:order(8, 100, ?D26)

- md:order(8, 100, "\<")

### md:srl\_compare(8, 100, ?E26)

- md:srl\_compare(8, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(4, mod(4, 2)), [4]), 2)`)

- md:is(2, `div(struct('md:native', sub(4, mod(4, 2)), [4]), 2)`)

### md:eval(`div(struct('md:native', sub(4, mod(4, 2)), [4]), 2)`, ?F26)

- md:eval(`div(struct('md:native', sub(4, mod(4, 2)), [4]), 2)`, 2)

### md:eval\_args(\[md:native(`sub(4, mod(4, 2))`, \[4\]), 2\], ?G26)

- md:eval\_args(\[md:native(`sub(4, mod(4, 2))`, \[4\]), 2\], \[4, 2\])

### md:eval(md:native(`sub(4, mod(4, 2))`, \[4\]), ?H26)

- md:eval(md:native(`sub(4, mod(4, 2))`, \[4\]), 4)

### md:apply(div, \[4, 2\], ?I26)

- md:apply(div, \[4, 2\], 2)

### md:calculate(div, \[4, 2\], ?J26)

- md:calculate(div, \[4, 2\], 2)

### md:srl\_calculate(div, `decimal(4, 0)`, `decimal(2, 0)`, `decimal(K26, L26)`)

- md:srl\_calculate(div, `decimal(4, 0)`, `decimal(2, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?M26)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?N26)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?O26)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?P26)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(4, 2, 2, ?Q26)

- md:srl\_decimal\_quotient\_sign(4, 2, 2, 2)

### md:srl\_float\_operand(`decimal(4, 0)`)

No.

### md:shortest(2, 0, ?R26)

- md:shortest(2, 0, 2)

### md:is(?X1, md:native(`mod(mul(460, 460), 561)`, \[460, 561\]))

- md:is(103, md:native(`mod(mul(460, 460), 561)`, \[460, 561\]))

### md:eval(md:native(`mod(mul(460, 460), 561)`, \[460, 561\]), ?S26)

- md:eval(md:native(`mod(mul(460, 460), 561)`, \[460, 561\]), 103)

### md:all\_native(\[460, 561\])

Yes.

### md:is(?Z1, `mod(mul(460, pow(460, struct('md:native', mod(4, 2), [4]))), 561)`)

- md:is(460, `mod(mul(460, pow(460, struct('md:native', mod(4, 2), [4]))), 561)`)

### md:eval(`mod(mul(460, pow(460, struct('md:native', mod(4, 2), [4]))), 561)`, ?T26)

- md:eval(`mod(mul(460, pow(460, struct('md:native', mod(4, 2), [4]))), 561)`, 460)

### md:eval\_args(\[`mul(460, pow(460, struct('md:native', mod(4, 2), [4])))`, 561\], ?U26)

- md:eval\_args(\[`mul(460, pow(460, struct('md:native', mod(4, 2), [4])))`, 561\], \[460, 561\])

### md:eval(`mul(460, pow(460, struct('md:native', mod(4, 2), [4])))`, ?V26)

- md:eval(`mul(460, pow(460, struct('md:native', mod(4, 2), [4])))`, 460)

### md:eval\_args(\[460, `pow(460, struct('md:native', mod(4, 2), [4]))`\], ?W26)

- md:eval\_args(\[460, `pow(460, struct('md:native', mod(4, 2), [4]))`\], \[460, 1\])

### md:eval(`pow(460, struct('md:native', mod(4, 2), [4]))`, ?X26)

- md:eval(`pow(460, struct('md:native', mod(4, 2), [4]))`, 1)

### md:eval\_args(\[460, md:native(`mod(4, 2)`, \[4\])\], ?Y26)

- md:eval\_args(\[460, md:native(`mod(4, 2)`, \[4\])\], \[460, 0\])

### md:eval(md:native(`mod(4, 2)`, \[4\]), ?Z26)

- md:eval(md:native(`mod(4, 2)`, \[4\]), 0)

### md:apply(pow, \[460, 0\], ?A27)

- md:apply(pow, \[460, 0\], 1)

### md:calculate(pow, \[460, 0\], ?B27)

- md:calculate(pow, \[460, 0\], 1)

### md:ordered(7)

Yes.

### md:compare(gt, 7, 0)

Yes.

### md:order(7, 0, ?C27)

- md:order(7, 0, "\>")

### md:srl\_compare(7, 0, ?D27)

- md:srl\_compare(7, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(7, mod(7, 2)), [7]), 2)`)

- md:is(3, `div(struct('md:native', sub(7, mod(7, 2)), [7]), 2)`)

### md:eval(`div(struct('md:native', sub(7, mod(7, 2)), [7]), 2)`, ?E27)

- md:eval(`div(struct('md:native', sub(7, mod(7, 2)), [7]), 2)`, 3)

### md:eval\_args(\[md:native(`sub(7, mod(7, 2))`, \[7\]), 2\], ?F27)

- md:eval\_args(\[md:native(`sub(7, mod(7, 2))`, \[7\]), 2\], \[6, 2\])

### md:eval(md:native(`sub(7, mod(7, 2))`, \[7\]), ?G27)

- md:eval(md:native(`sub(7, mod(7, 2))`, \[7\]), 6)

### md:apply(div, \[6, 2\], ?H27)

- md:apply(div, \[6, 2\], 3)

### md:calculate(div, \[6, 2\], ?I27)

- md:calculate(div, \[6, 2\], 3)

### md:srl\_calculate(div, `decimal(6, 0)`, `decimal(2, 0)`, `decimal(J27, K27)`)

- md:srl\_calculate(div, `decimal(6, 0)`, `decimal(2, 0)`, `decimal(3, 0)`)

### md:srl\_decimal\_places(1, 3, ?L27)

- md:srl\_decimal\_places(1, 3, 0)

### md:srl\_decimal\_precision(1, 3, 1, 0, 0, ?M27)

- md:srl\_decimal\_precision(1, 3, 1, 0, 0, 0)

### md:srl\_decimal\_round(3, 0, 1, ?N27)

- md:srl\_decimal\_round(3, 0, 1, 3)

### md:srl\_decimal\_round\_(-1, 3, ?O27)

- md:srl\_decimal\_round\_(-1, 3, 3)

### md:srl\_decimal\_quotient\_sign(6, 2, 3, ?P27)

- md:srl\_decimal\_quotient\_sign(6, 2, 3, 3)

### md:srl\_float\_operand(`decimal(6, 0)`)

No.

### md:shortest(3, 0, ?Q27)

- md:shortest(3, 0, 3)

### md:number(142)

Yes.

### md:is(?X1, md:native(`mod(mul(142, 142), 1009)`, \[142, 1009\]))

- md:is(993, md:native(`mod(mul(142, 142), 1009)`, \[142, 1009\]))

### md:eval(md:native(`mod(mul(142, 142), 1009)`, \[142, 1009\]), ?R27)

- md:eval(md:native(`mod(mul(142, 142), 1009)`, \[142, 1009\]), 993)

### md:all\_native(\[142, 1009\])

Yes.

### md:number(606)

Yes.

### md:is(?Z1, `mod(mul(606, pow(142, struct('md:native', mod(7, 2), [7]))), 1009)`)

- md:is(287, `mod(mul(606, pow(142, struct('md:native', mod(7, 2), [7]))), 1009)`)

### md:eval(`mod(mul(606, pow(142, struct('md:native', mod(7, 2), [7]))), 1009)`, ?S27)

- md:eval(`mod(mul(606, pow(142, struct('md:native', mod(7, 2), [7]))), 1009)`, 287)

### md:eval\_args(\[`mul(606, pow(142, struct('md:native', mod(7, 2), [7])))`, 1009\], ?T27)

- md:eval\_args(\[`mul(606, pow(142, struct('md:native', mod(7, 2), [7])))`, 1009\], \[86052, 1009\])

### md:eval(`mul(606, pow(142, struct('md:native', mod(7, 2), [7])))`, ?U27)

- md:eval(`mul(606, pow(142, struct('md:native', mod(7, 2), [7])))`, 86052)

### md:eval\_args(\[606, `pow(142, struct('md:native', mod(7, 2), [7]))`\], ?V27)

- md:eval\_args(\[606, `pow(142, struct('md:native', mod(7, 2), [7]))`\], \[606, 142\])

### md:eval(`pow(142, struct('md:native', mod(7, 2), [7]))`, ?W27)

- md:eval(`pow(142, struct('md:native', mod(7, 2), [7]))`, 142)

### md:eval\_args(\[142, md:native(`mod(7, 2)`, \[7\])\], ?X27)

- md:eval\_args(\[142, md:native(`mod(7, 2)`, \[7\])\], \[142, 1\])

### md:eval(md:native(`mod(7, 2)`, \[7\]), ?Y27)

- md:eval(md:native(`mod(7, 2)`, \[7\]), 1)

### md:apply(pow, \[142, 1\], ?Z27)

- md:apply(pow, \[142, 1\], 142)

### md:calculate(pow, \[142, 1\], ?A28)

- md:calculate(pow, \[142, 1\], 142)

### md:shortest(142, 0, ?B28)

- md:shortest(142, 0, 142)

### md:apply(mul, \[606, 142\], ?C28)

- md:apply(mul, \[606, 142\], 86052)

### md:calculate(mul, \[606, 142\], ?D28)

- md:calculate(mul, \[606, 142\], 86052)

### md:shortest(86052, 0, ?E28)

- md:shortest(86052, 0, 86052)

### md:apply(mod, \[86052, 1009\], ?F28)

- md:apply(mod, \[86052, 1009\], 287)

### md:parts(86052, ?G28, ?H28)

- md:parts(86052, 86052, 0)

### md:shortest(287, 0, ?I28)

- md:shortest(287, 0, 287)

### md:ordered(96)

Yes.

### md:number(96)

Yes.

### md:compare(gt, 96, 0)

Yes.

### md:order(96, 0, ?J28)

- md:order(96, 0, "\>")

### md:srl\_compare(96, 0, ?K28)

- md:srl\_compare(96, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(96, mod(96, 2)), [96]), 2)`)

- md:is(48, `div(struct('md:native', sub(96, mod(96, 2)), [96]), 2)`)

### md:eval(`div(struct('md:native', sub(96, mod(96, 2)), [96]), 2)`, ?L28)

- md:eval(`div(struct('md:native', sub(96, mod(96, 2)), [96]), 2)`, 48)

### md:eval\_args(\[md:native(`sub(96, mod(96, 2))`, \[96\]), 2\], ?M28)

- md:eval\_args(\[md:native(`sub(96, mod(96, 2))`, \[96\]), 2\], \[96, 2\])

### md:eval(md:native(`sub(96, mod(96, 2))`, \[96\]), ?N28)

- md:eval(md:native(`sub(96, mod(96, 2))`, \[96\]), 96)

### md:all\_native(\[96\])

Yes.

### md:apply(div, \[96, 2\], ?O28)

- md:apply(div, \[96, 2\], 48)

### md:calculate(div, \[96, 2\], ?P28)

- md:calculate(div, \[96, 2\], 48)

### md:srl\_calculate(div, `decimal(96, 0)`, `decimal(2, 0)`, `decimal(Q28, R28)`)

- md:srl\_calculate(div, `decimal(96, 0)`, `decimal(2, 0)`, `decimal(48, 0)`)

### md:srl\_decimal\_places(1, 48, ?S28)

- md:srl\_decimal\_places(1, 48, 0)

### md:srl\_decimal\_precision(1, 48, 1, 0, 0, ?T28)

- md:srl\_decimal\_precision(1, 48, 1, 0, 0, 0)

### md:srl\_decimal\_round(48, 0, 1, ?U28)

- md:srl\_decimal\_round(48, 0, 1, 48)

### md:srl\_decimal\_round\_(-1, 48, ?V28)

- md:srl\_decimal\_round\_(-1, 48, 48)

### md:srl\_decimal\_quotient\_sign(96, 2, 48, ?W28)

- md:srl\_decimal\_quotient\_sign(96, 2, 48, 48)

### md:srl\_float\_operand(`decimal(96, 0)`)

No.

### md:shortest(48, 0, ?X28)

- md:shortest(48, 0, 48)

### md:number(382755884)

Yes.

### md:is(?X1, md:native(`mod(mul(382755884, 382755884), 1000000007)`, \[382755884, 1000000007\]))

- md:is(711107001, md:native(`mod(mul(382755884, 382755884), 1000000007)`, \[382755884, 1000000007\]))

### md:eval(md:native(`mod(mul(382755884, 382755884), 1000000007)`, \[382755884, 1000000007\]), ?Y28)

- md:eval(md:native(`mod(mul(382755884, 382755884), 1000000007)`, \[382755884, 1000000007\]), 711107001)

### md:all\_native(\[382755884, 1000000007\])

Yes.

### md:is(?Z1, `mod(mul(339804985, pow(382755884, struct('md:native', mod(96, 2), [96]))), 1000000007)`)

- md:is(339804985, `mod(mul(339804985, pow(382755884, struct('md:native', mod(96, 2), [96]))), 1000000007)`)

### md:eval(`mod(mul(339804985, pow(382755884, struct('md:native', mod(96, 2), [96]))), 1000000007)`, ?Z28)

- md:eval(`mod(mul(339804985, pow(382755884, struct('md:native', mod(96, 2), [96]))), 1000000007)`, 339804985)

### md:eval\_args(\[`mul(339804985, pow(382755884, struct('md:native', mod(96, 2), [96])))`, 1000000007\], ?A29)

- md:eval\_args(\[`mul(339804985, pow(382755884, struct('md:native', mod(96, 2), [96])))`, 1000000007\], \[339804985, 1000000007\])

### md:eval(`mul(339804985, pow(382755884, struct('md:native', mod(96, 2), [96])))`, ?B29)

- md:eval(`mul(339804985, pow(382755884, struct('md:native', mod(96, 2), [96])))`, 339804985)

### md:eval\_args(\[339804985, `pow(382755884, struct('md:native', mod(96, 2), [96]))`\], ?C29)

- md:eval\_args(\[339804985, `pow(382755884, struct('md:native', mod(96, 2), [96]))`\], \[339804985, 1\])

### md:eval(`pow(382755884, struct('md:native', mod(96, 2), [96]))`, ?D29)

- md:eval(`pow(382755884, struct('md:native', mod(96, 2), [96]))`, 1)

### md:eval\_args(\[382755884, md:native(`mod(96, 2)`, \[96\])\], ?E29)

- md:eval\_args(\[382755884, md:native(`mod(96, 2)`, \[96\])\], \[382755884, 0\])

### md:eval(md:native(`mod(96, 2)`, \[96\]), ?F29)

- md:eval(md:native(`mod(96, 2)`, \[96\]), 0)

### md:apply(pow, \[382755884, 0\], ?G29)

- md:apply(pow, \[382755884, 0\], 1)

### md:calculate(pow, \[382755884, 0\], ?H29)

- md:calculate(pow, \[382755884, 0\], 1)

### md:ordered(2)

Yes.

### md:compare(gt, 2, 0)

Yes.

### md:order(2, 0, ?I29)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?J29)

- md:srl\_compare(2, 0, "\>")

### md:is(?X, md:native(`add(8, 1)`, \[8\]))

- md:is(9, md:native(`add(8, 1)`, \[8\]))

### md:eval(md:native(`add(8, 1)`, \[8\]), ?K29)

- md:eval(md:native(`add(8, 1)`, \[8\]), 9)

### md:compare(le, 9, 100)

Yes.

### md:order(9, 100, ?L29)

- md:order(9, 100, "\<")

### md:srl\_compare(9, 100, ?M29)

- md:srl\_compare(9, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(2, mod(2, 2)), [2]), 2)`)

- md:is(1, `div(struct('md:native', sub(2, mod(2, 2)), [2]), 2)`)

### md:eval(`div(struct('md:native', sub(2, mod(2, 2)), [2]), 2)`, ?N29)

- md:eval(`div(struct('md:native', sub(2, mod(2, 2)), [2]), 2)`, 1)

### md:eval\_args(\[md:native(`sub(2, mod(2, 2))`, \[2\]), 2\], ?O29)

- md:eval\_args(\[md:native(`sub(2, mod(2, 2))`, \[2\]), 2\], \[2, 2\])

### md:eval(md:native(`sub(2, mod(2, 2))`, \[2\]), ?P29)

- md:eval(md:native(`sub(2, mod(2, 2))`, \[2\]), 2)

### md:apply(div, \[2, 2\], ?Q29)

- md:apply(div, \[2, 2\], 1)

### md:calculate(div, \[2, 2\], ?R29)

- md:calculate(div, \[2, 2\], 1)

### md:srl\_calculate(div, `decimal(2, 0)`, `decimal(2, 0)`, `decimal(S29, T29)`)

- md:srl\_calculate(div, `decimal(2, 0)`, `decimal(2, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_places(1, 1, ?U29)

- md:srl\_decimal\_places(1, 1, 0)

### md:srl\_decimal\_precision(1, 1, 1, 0, 0, ?V29)

- md:srl\_decimal\_precision(1, 1, 1, 0, 0, 0)

### md:srl\_decimal\_round(1, 0, 1, ?W29)

- md:srl\_decimal\_round(1, 0, 1, 1)

### md:srl\_decimal\_round\_(-1, 1, ?X29)

- md:srl\_decimal\_round\_(-1, 1, 1)

### md:srl\_decimal\_quotient\_sign(2, 2, 1, ?Y29)

- md:srl\_decimal\_quotient\_sign(2, 2, 1, 1)

### md:srl\_float\_operand(`decimal(2, 0)`)

No.

### md:is(?Z1, `mod(mul(460, pow(103, struct('md:native', mod(2, 2), [2]))), 561)`)

- md:is(460, `mod(mul(460, pow(103, struct('md:native', mod(2, 2), [2]))), 561)`)

### md:eval(`mod(mul(460, pow(103, struct('md:native', mod(2, 2), [2]))), 561)`, ?Z29)

- md:eval(`mod(mul(460, pow(103, struct('md:native', mod(2, 2), [2]))), 561)`, 460)

### md:eval\_args(\[`mul(460, pow(103, struct('md:native', mod(2, 2), [2])))`, 561\], ?A30)

- md:eval\_args(\[`mul(460, pow(103, struct('md:native', mod(2, 2), [2])))`, 561\], \[460, 561\])

### md:eval(`mul(460, pow(103, struct('md:native', mod(2, 2), [2])))`, ?B30)

- md:eval(`mul(460, pow(103, struct('md:native', mod(2, 2), [2])))`, 460)

### md:eval\_args(\[460, `pow(103, struct('md:native', mod(2, 2), [2]))`\], ?C30)

- md:eval\_args(\[460, `pow(103, struct('md:native', mod(2, 2), [2]))`\], \[460, 1\])

### md:eval(`pow(103, struct('md:native', mod(2, 2), [2]))`, ?D30)

- md:eval(`pow(103, struct('md:native', mod(2, 2), [2]))`, 1)

### md:eval\_args(\[103, md:native(`mod(2, 2)`, \[2\])\], ?E30)

- md:eval\_args(\[103, md:native(`mod(2, 2)`, \[2\])\], \[103, 0\])

### md:eval(md:native(`mod(2, 2)`, \[2\]), ?F30)

- md:eval(md:native(`mod(2, 2)`, \[2\]), 0)

### md:apply(pow, \[103, 0\], ?G30)

- md:apply(pow, \[103, 0\], 1)

### md:calculate(pow, \[103, 0\], ?H30)

- md:calculate(pow, \[103, 0\], 1)

### md:ordered(3)

Yes.

### md:compare(gt, 3, 0)

Yes.

### md:order(3, 0, ?I30)

- md:order(3, 0, "\>")

### md:srl\_compare(3, 0, ?J30)

- md:srl\_compare(3, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(3, mod(3, 2)), [3]), 2)`)

- md:is(1, `div(struct('md:native', sub(3, mod(3, 2)), [3]), 2)`)

### md:eval(`div(struct('md:native', sub(3, mod(3, 2)), [3]), 2)`, ?K30)

- md:eval(`div(struct('md:native', sub(3, mod(3, 2)), [3]), 2)`, 1)

### md:eval\_args(\[md:native(`sub(3, mod(3, 2))`, \[3\]), 2\], ?L30)

- md:eval\_args(\[md:native(`sub(3, mod(3, 2))`, \[3\]), 2\], \[2, 2\])

### md:eval(md:native(`sub(3, mod(3, 2))`, \[3\]), ?M30)

- md:eval(md:native(`sub(3, mod(3, 2))`, \[3\]), 2)

### md:number(993)

Yes.

### md:is(?X1, md:native(`mod(mul(993, 993), 1009)`, \[993, 1009\]))

- md:is(256, md:native(`mod(mul(993, 993), 1009)`, \[993, 1009\]))

### md:eval(md:native(`mod(mul(993, 993), 1009)`, \[993, 1009\]), ?N30)

- md:eval(md:native(`mod(mul(993, 993), 1009)`, \[993, 1009\]), 256)

### md:all\_native(\[993, 1009\])

Yes.

### md:number(287)

Yes.

### md:is(?Z1, `mod(mul(287, pow(993, struct('md:native', mod(3, 2), [3]))), 1009)`)

- md:is(453, `mod(mul(287, pow(993, struct('md:native', mod(3, 2), [3]))), 1009)`)

### md:eval(`mod(mul(287, pow(993, struct('md:native', mod(3, 2), [3]))), 1009)`, ?O30)

- md:eval(`mod(mul(287, pow(993, struct('md:native', mod(3, 2), [3]))), 1009)`, 453)

### md:eval\_args(\[`mul(287, pow(993, struct('md:native', mod(3, 2), [3])))`, 1009\], ?P30)

- md:eval\_args(\[`mul(287, pow(993, struct('md:native', mod(3, 2), [3])))`, 1009\], \[284991, 1009\])

### md:eval(`mul(287, pow(993, struct('md:native', mod(3, 2), [3])))`, ?Q30)

- md:eval(`mul(287, pow(993, struct('md:native', mod(3, 2), [3])))`, 284991)

### md:eval\_args(\[287, `pow(993, struct('md:native', mod(3, 2), [3]))`\], ?R30)

- md:eval\_args(\[287, `pow(993, struct('md:native', mod(3, 2), [3]))`\], \[287, 993\])

### md:eval(`pow(993, struct('md:native', mod(3, 2), [3]))`, ?S30)

- md:eval(`pow(993, struct('md:native', mod(3, 2), [3]))`, 993)

### md:eval\_args(\[993, md:native(`mod(3, 2)`, \[3\])\], ?T30)

- md:eval\_args(\[993, md:native(`mod(3, 2)`, \[3\])\], \[993, 1\])

### md:eval(md:native(`mod(3, 2)`, \[3\]), ?U30)

- md:eval(md:native(`mod(3, 2)`, \[3\]), 1)

### md:apply(pow, \[993, 1\], ?V30)

- md:apply(pow, \[993, 1\], 993)

### md:calculate(pow, \[993, 1\], ?W30)

- md:calculate(pow, \[993, 1\], 993)

### md:shortest(993, 0, ?X30)

- md:shortest(993, 0, 993)

### md:apply(mul, \[287, 993\], ?Y30)

- md:apply(mul, \[287, 993\], 284991)

### md:calculate(mul, \[287, 993\], ?Z30)

- md:calculate(mul, \[287, 993\], 284991)

### md:shortest(284991, 0, ?A31)

- md:shortest(284991, 0, 284991)

### md:apply(mod, \[284991, 1009\], ?B31)

- md:apply(mod, \[284991, 1009\], 453)

### md:parts(284991, ?C31, ?D31)

- md:parts(284991, 284991, 0)

### md:shortest(453, 0, ?E31)

- md:shortest(453, 0, 453)

### md:ordered(48)

Yes.

### md:number(48)

Yes.

### md:compare(gt, 48, 0)

Yes.

### md:order(48, 0, ?F31)

- md:order(48, 0, "\>")

### md:srl\_compare(48, 0, ?G31)

- md:srl\_compare(48, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(48, mod(48, 2)), [48]), 2)`)

- md:is(24, `div(struct('md:native', sub(48, mod(48, 2)), [48]), 2)`)

### md:eval(`div(struct('md:native', sub(48, mod(48, 2)), [48]), 2)`, ?H31)

- md:eval(`div(struct('md:native', sub(48, mod(48, 2)), [48]), 2)`, 24)

### md:eval\_args(\[md:native(`sub(48, mod(48, 2))`, \[48\]), 2\], ?I31)

- md:eval\_args(\[md:native(`sub(48, mod(48, 2))`, \[48\]), 2\], \[48, 2\])

### md:eval(md:native(`sub(48, mod(48, 2))`, \[48\]), ?J31)

- md:eval(md:native(`sub(48, mod(48, 2))`, \[48\]), 48)

### md:all\_native(\[48\])

Yes.

### md:apply(div, \[48, 2\], ?K31)

- md:apply(div, \[48, 2\], 24)

### md:calculate(div, \[48, 2\], ?L31)

- md:calculate(div, \[48, 2\], 24)

### md:srl\_calculate(div, `decimal(48, 0)`, `decimal(2, 0)`, `decimal(M31, N31)`)

- md:srl\_calculate(div, `decimal(48, 0)`, `decimal(2, 0)`, `decimal(24, 0)`)

### md:srl\_decimal\_places(1, 24, ?O31)

- md:srl\_decimal\_places(1, 24, 0)

### md:srl\_decimal\_precision(1, 24, 1, 0, 0, ?P31)

- md:srl\_decimal\_precision(1, 24, 1, 0, 0, 0)

### md:srl\_decimal\_round(24, 0, 1, ?Q31)

- md:srl\_decimal\_round(24, 0, 1, 24)

### md:srl\_decimal\_round\_(-1, 24, ?R31)

- md:srl\_decimal\_round\_(-1, 24, 24)

### md:srl\_decimal\_quotient\_sign(48, 2, 24, ?S31)

- md:srl\_decimal\_quotient\_sign(48, 2, 24, 24)

### md:srl\_float\_operand(`decimal(48, 0)`)

No.

### md:shortest(24, 0, ?T31)

- md:shortest(24, 0, 24)

### md:number(711107001)

Yes.

### md:is(?X1, md:native(`mod(mul(711107001, 711107001), 1000000007)`, \[711107001, 1000000007\]))

- md:is(331501860, md:native(`mod(mul(711107001, 711107001), 1000000007)`, \[711107001, 1000000007\]))

### md:eval(md:native(`mod(mul(711107001, 711107001), 1000000007)`, \[711107001, 1000000007\]), ?U31)

- md:eval(md:native(`mod(mul(711107001, 711107001), 1000000007)`, \[711107001, 1000000007\]), 331501860)

### md:all\_native(\[711107001, 1000000007\])

Yes.

### md:is(?Z1, `mod(mul(339804985, pow(711107001, struct('md:native', mod(48, 2), [48]))), 1000000007)`)

- md:is(339804985, `mod(mul(339804985, pow(711107001, struct('md:native', mod(48, 2), [48]))), 1000000007)`)

### md:eval(`mod(mul(339804985, pow(711107001, struct('md:native', mod(48, 2), [48]))), 1000000007)`, ?V31)

- md:eval(`mod(mul(339804985, pow(711107001, struct('md:native', mod(48, 2), [48]))), 1000000007)`, 339804985)

### md:eval\_args(\[`mul(339804985, pow(711107001, struct('md:native', mod(48, 2), [48])))`, 1000000007\], ?W31)

- md:eval\_args(\[`mul(339804985, pow(711107001, struct('md:native', mod(48, 2), [48])))`, 1000000007\], \[339804985, 1000000007\])

### md:eval(`mul(339804985, pow(711107001, struct('md:native', mod(48, 2), [48])))`, ?X31)

- md:eval(`mul(339804985, pow(711107001, struct('md:native', mod(48, 2), [48])))`, 339804985)

### md:eval\_args(\[339804985, `pow(711107001, struct('md:native', mod(48, 2), [48]))`\], ?Y31)

- md:eval\_args(\[339804985, `pow(711107001, struct('md:native', mod(48, 2), [48]))`\], \[339804985, 1\])

### md:eval(`pow(711107001, struct('md:native', mod(48, 2), [48]))`, ?Z31)

- md:eval(`pow(711107001, struct('md:native', mod(48, 2), [48]))`, 1)

### md:eval\_args(\[711107001, md:native(`mod(48, 2)`, \[48\])\], ?A32)

- md:eval\_args(\[711107001, md:native(`mod(48, 2)`, \[48\])\], \[711107001, 0\])

### md:eval(md:native(`mod(48, 2)`, \[48\]), ?B32)

- md:eval(md:native(`mod(48, 2)`, \[48\]), 0)

### md:apply(pow, \[711107001, 0\], ?C32)

- md:apply(pow, \[711107001, 0\], 1)

### md:calculate(pow, \[711107001, 0\], ?D32)

- md:calculate(pow, \[711107001, 0\], 1)

### md:ordered(1)

Yes.

### md:compare(gt, 1, 0)

Yes.

### md:order(1, 0, ?E32)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?F32)

- md:srl\_compare(1, 0, "\>")

### md:number(9)

Yes.

### md:is(?X, md:native(`add(9, 1)`, \[9\]))

- md:is(10, md:native(`add(9, 1)`, \[9\]))

### md:eval(md:native(`add(9, 1)`, \[9\]), ?G32)

- md:eval(md:native(`add(9, 1)`, \[9\]), 10)

### md:all\_native(\[9\])

Yes.

### md:compare(le, 10, 100)

Yes.

### md:order(10, 100, ?H32)

- md:order(10, 100, "\<")

### md:srl\_compare(10, 100, ?I32)

- md:srl\_compare(10, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(1, mod(1, 2)), [1]), 2)`)

- md:is(0, `div(struct('md:native', sub(1, mod(1, 2)), [1]), 2)`)

### md:eval(`div(struct('md:native', sub(1, mod(1, 2)), [1]), 2)`, ?J32)

- md:eval(`div(struct('md:native', sub(1, mod(1, 2)), [1]), 2)`, 0)

### md:eval\_args(\[md:native(`sub(1, mod(1, 2))`, \[1\]), 2\], ?K32)

- md:eval\_args(\[md:native(`sub(1, mod(1, 2))`, \[1\]), 2\], \[0, 2\])

### md:eval(md:native(`sub(1, mod(1, 2))`, \[1\]), ?L32)

- md:eval(md:native(`sub(1, mod(1, 2))`, \[1\]), 0)

### md:apply(div, \[0, 2\], ?M32)

- md:apply(div, \[0, 2\], 0)

### md:calculate(div, \[0, 2\], ?N32)

- md:calculate(div, \[0, 2\], 0)

### md:srl\_calculate(div, `decimal(0, 0)`, `decimal(2, 0)`, `decimal(O32, P32)`)

- md:srl\_calculate(div, `decimal(0, 0)`, `decimal(2, 0)`, `decimal(0, 0)`)

### md:srl\_decimal\_places(1, 0, ?Q32)

- md:srl\_decimal\_places(1, 0, 0)

### md:srl\_decimal\_precision(1, 0, 1, 0, 0, ?R32)

- md:srl\_decimal\_precision(1, 0, 1, 0, 0, 0)

### md:srl\_decimal\_round(0, 0, 1, ?S32)

- md:srl\_decimal\_round(0, 0, 1, 0)

### md:srl\_decimal\_round\_(-1, 0, ?T32)

- md:srl\_decimal\_round\_(-1, 0, 0)

### md:srl\_decimal\_quotient\_sign(0, 2, 0, ?U32)

- md:srl\_decimal\_quotient\_sign(0, 2, 0, 0)

### md:srl\_float\_operand(`decimal(0, 0)`)

No.

### md:shortest(0, 0, ?V32)

- md:shortest(0, 0, 0)

### md:is(?Z1, `mod(mul(460, pow(511, struct('md:native', mod(1, 2), [1]))), 561)`)

- md:is(1, `mod(mul(460, pow(511, struct('md:native', mod(1, 2), [1]))), 561)`)

### md:eval(`mod(mul(460, pow(511, struct('md:native', mod(1, 2), [1]))), 561)`, ?W32)

- md:eval(`mod(mul(460, pow(511, struct('md:native', mod(1, 2), [1]))), 561)`, 1)

### md:eval\_args(\[`mul(460, pow(511, struct('md:native', mod(1, 2), [1])))`, 561\], ?X32)

- md:eval\_args(\[`mul(460, pow(511, struct('md:native', mod(1, 2), [1])))`, 561\], \[235060, 561\])

### md:eval(`mul(460, pow(511, struct('md:native', mod(1, 2), [1])))`, ?Y32)

- md:eval(`mul(460, pow(511, struct('md:native', mod(1, 2), [1])))`, 235060)

### md:eval\_args(\[460, `pow(511, struct('md:native', mod(1, 2), [1]))`\], ?Z32)

- md:eval\_args(\[460, `pow(511, struct('md:native', mod(1, 2), [1]))`\], \[460, 511\])

### md:eval(`pow(511, struct('md:native', mod(1, 2), [1]))`, ?A33)

- md:eval(`pow(511, struct('md:native', mod(1, 2), [1]))`, 511)

### md:eval\_args(\[511, md:native(`mod(1, 2)`, \[1\])\], ?B33)

- md:eval\_args(\[511, md:native(`mod(1, 2)`, \[1\])\], \[511, 1\])

### md:eval(md:native(`mod(1, 2)`, \[1\]), ?C33)

- md:eval(md:native(`mod(1, 2)`, \[1\]), 1)

### md:apply(mul, \[460, 511\], ?D33)

- md:apply(mul, \[460, 511\], 235060)

### md:calculate(mul, \[460, 511\], ?E33)

- md:calculate(mul, \[460, 511\], 235060)

### md:shortest(235060, 0, ?F33)

- md:shortest(235060, 0, 235060)

### md:apply(mod, \[235060, 561\], ?G33)

- md:apply(mod, \[235060, 561\], 1)

### md:parts(235060, ?H33, ?I33)

- md:parts(235060, 235060, 0)

### md:number(453)

Yes.

### md:is(?Z1, `mod(mul(453, pow(256, struct('md:native', mod(1, 2), [1]))), 1009)`)

- md:is(942, `mod(mul(453, pow(256, struct('md:native', mod(1, 2), [1]))), 1009)`)

### md:eval(`mod(mul(453, pow(256, struct('md:native', mod(1, 2), [1]))), 1009)`, ?J33)

- md:eval(`mod(mul(453, pow(256, struct('md:native', mod(1, 2), [1]))), 1009)`, 942)

### md:eval\_args(\[`mul(453, pow(256, struct('md:native', mod(1, 2), [1])))`, 1009\], ?K33)

- md:eval\_args(\[`mul(453, pow(256, struct('md:native', mod(1, 2), [1])))`, 1009\], \[115968, 1009\])

### md:eval(`mul(453, pow(256, struct('md:native', mod(1, 2), [1])))`, ?L33)

- md:eval(`mul(453, pow(256, struct('md:native', mod(1, 2), [1])))`, 115968)

### md:eval\_args(\[453, `pow(256, struct('md:native', mod(1, 2), [1]))`\], ?M33)

- md:eval\_args(\[453, `pow(256, struct('md:native', mod(1, 2), [1]))`\], \[453, 256\])

### md:eval(`pow(256, struct('md:native', mod(1, 2), [1]))`, ?N33)

- md:eval(`pow(256, struct('md:native', mod(1, 2), [1]))`, 256)

### md:eval\_args(\[256, md:native(`mod(1, 2)`, \[1\])\], ?O33)

- md:eval\_args(\[256, md:native(`mod(1, 2)`, \[1\])\], \[256, 1\])

### md:apply(mul, \[453, 256\], ?P33)

- md:apply(mul, \[453, 256\], 115968)

### md:calculate(mul, \[453, 256\], ?Q33)

- md:calculate(mul, \[453, 256\], 115968)

### md:shortest(115968, 0, ?R33)

- md:shortest(115968, 0, 115968)

### md:apply(mod, \[115968, 1009\], ?S33)

- md:apply(mod, \[115968, 1009\], 942)

### md:parts(115968, ?T33, ?U33)

- md:parts(115968, 115968, 0)

### md:shortest(942, 0, ?V33)

- md:shortest(942, 0, 942)

### md:ordered(24)

Yes.

### md:number(24)

Yes.

### md:compare(gt, 24, 0)

Yes.

### md:order(24, 0, ?W33)

- md:order(24, 0, "\>")

### md:srl\_compare(24, 0, ?X33)

- md:srl\_compare(24, 0, "\>")

### md:is(?B1, `div(struct('md:native', sub(24, mod(24, 2)), [24]), 2)`)

- md:is(12, `div(struct('md:native', sub(24, mod(24, 2)), [24]), 2)`)

### md:eval(`div(struct('md:native', sub(24, mod(24, 2)), [24]), 2)`, ?Y33)

- md:eval(`div(struct('md:native', sub(24, mod(24, 2)), [24]), 2)`, 12)

### md:eval\_args(\[md:native(`sub(24, mod(24, 2))`, \[24\]), 2\], ?Z33)

- md:eval\_args(\[md:native(`sub(24, mod(24, 2))`, \[24\]), 2\], \[24, 2\])

### md:eval(md:native(`sub(24, mod(24, 2))`, \[24\]), ?A34)

- md:eval(md:native(`sub(24, mod(24, 2))`, \[24\]), 24)

### md:all\_native(\[24\])

Yes.

### md:apply(div, \[24, 2\], ?B34)

- md:apply(div, \[24, 2\], 12)

### md:calculate(div, \[24, 2\], ?C34)

- md:calculate(div, \[24, 2\], 12)

### md:srl\_calculate(div, `decimal(24, 0)`, `decimal(2, 0)`, `decimal(D34, E34)`)

- md:srl\_calculate(div, `decimal(24, 0)`, `decimal(2, 0)`, `decimal(12, 0)`)

### md:srl\_decimal\_places(1, 12, ?F34)

- md:srl\_decimal\_places(1, 12, 0)

### md:srl\_decimal\_precision(1, 12, 1, 0, 0, ?G34)

- md:srl\_decimal\_precision(1, 12, 1, 0, 0, 0)

### md:srl\_decimal\_round(12, 0, 1, ?H34)

- md:srl\_decimal\_round(12, 0, 1, 12)

### md:srl\_decimal\_round\_(-1, 12, ?I34)

- md:srl\_decimal\_round\_(-1, 12, 12)

### md:srl\_decimal\_quotient\_sign(24, 2, 12, ?J34)

- md:srl\_decimal\_quotient\_sign(24, 2, 12, 12)

### md:srl\_float\_operand(`decimal(24, 0)`)

No.

### md:shortest(12, 0, ?K34)

- md:shortest(12, 0, 12)

### md:number(331501860)

Yes.

### md:is(?X1, md:native(`mod(mul(331501860, 331501860), 1000000007)`, \[331501860, 1000000007\]))

- md:is(414205226, md:native(`mod(mul(331501860, 331501860), 1000000007)`, \[331501860, 1000000007\]))

### md:eval(md:native(`mod(mul(331501860, 331501860), 1000000007)`, \[331501860, 1000000007\]), ?L34)

- md:eval(md:native(`mod(mul(331501860, 331501860), 1000000007)`, \[331501860, 1000000007\]), 414205226)

### md:all\_native(\[331501860, 1000000007\])

Yes.

### md:is(?Z1, `mod(mul(339804985, pow(331501860, struct('md:native', mod(24, 2), [24]))), 1000000007)`)

- md:is(339804985, `mod(mul(339804985, pow(331501860, struct('md:native', mod(24, 2), [24]))), 1000000007)`)

### md:eval(`mod(mul(339804985, pow(331501860, struct('md:native', mod(24, 2), [24]))), 1000000007)`, ?M34)

- md:eval(`mod(mul(339804985, pow(331501860, struct('md:native', mod(24, 2), [24]))), 1000000007)`, 339804985)

### md:eval\_args(\[`mul(339804985, pow(331501860, struct('md:native', mod(24, 2), [24])))`, 1000000007\], ?N34)

- md:eval\_args(\[`mul(339804985, pow(331501860, struct('md:native', mod(24, 2), [24])))`, 1000000007\], \[339804985, 1000000007\])

### md:eval(`mul(339804985, pow(331501860, struct('md:native', mod(24, 2), [24])))`, ?O34)

- md:eval(`mul(339804985, pow(331501860, struct('md:native', mod(24, 2), [24])))`, 339804985)

### md:eval\_args(\[339804985, `pow(331501860, struct('md:native', mod(24, 2), [24]))`\], ?P34)

- md:eval\_args(\[339804985, `pow(331501860, struct('md:native', mod(24, 2), [24]))`\], \[339804985, 1\])

### md:eval(`pow(331501860, struct('md:native', mod(24, 2), [24]))`, ?Q34)

- md:eval(`pow(331501860, struct('md:native', mod(24, 2), [24]))`, 1)

### md:eval\_args(\[331501860, md:native(`mod(24, 2)`, \[24\])\], ?R34)

- md:eval\_args(\[331501860, md:native(`mod(24, 2)`, \[24\])\], \[331501860, 0\])

### md:eval(md:native(`mod(24, 2)`, \[24\]), ?S34)

- md:eval(md:native(`mod(24, 2)`, \[24\]), 0)

### md:apply(pow, \[331501860, 0\], ?T34)

- md:apply(pow, \[331501860, 0\], 1)

### md:calculate(pow, \[331501860, 0\], ?U34)

- md:calculate(pow, \[331501860, 0\], 1)

### md:ordered(0)

Yes.

### md:compare(gt, 0, 0)

No.

### md:order(0, 0, ?V34)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?W34)

- md:srl\_compare(0, 0, "=")

### md:ordered(12)

Yes.

### md:number(12)

Yes.

### md:compare(gt, 12, 0)

Yes.

### md:order(12, 0, ?X34)

- md:order(12, 0, "\>")

### md:srl\_compare(12, 0, ?Y34)

- md:srl\_compare(12, 0, "\>")

### md:number(10)

Yes.

### md:is(?X, md:native(`add(10, 1)`, \[10\]))

- md:is(11, md:native(`add(10, 1)`, \[10\]))

### md:eval(md:native(`add(10, 1)`, \[10\]), ?Z34)

- md:eval(md:native(`add(10, 1)`, \[10\]), 11)

### md:all\_native(\[10\])

Yes.

### md:compare(le, 11, 100)

Yes.

### md:order(11, 100, ?A35)

- md:order(11, 100, "\<")

### md:srl\_compare(11, 100, ?B35)

- md:srl\_compare(11, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(12, mod(12, 2)), [12]), 2)`)

- md:is(6, `div(struct('md:native', sub(12, mod(12, 2)), [12]), 2)`)

### md:eval(`div(struct('md:native', sub(12, mod(12, 2)), [12]), 2)`, ?C35)

- md:eval(`div(struct('md:native', sub(12, mod(12, 2)), [12]), 2)`, 6)

### md:eval\_args(\[md:native(`sub(12, mod(12, 2))`, \[12\]), 2\], ?D35)

- md:eval\_args(\[md:native(`sub(12, mod(12, 2))`, \[12\]), 2\], \[12, 2\])

### md:eval(md:native(`sub(12, mod(12, 2))`, \[12\]), ?E35)

- md:eval(md:native(`sub(12, mod(12, 2))`, \[12\]), 12)

### md:all\_native(\[12\])

Yes.

### md:apply(div, \[12, 2\], ?F35)

- md:apply(div, \[12, 2\], 6)

### md:calculate(div, \[12, 2\], ?G35)

- md:calculate(div, \[12, 2\], 6)

### md:srl\_calculate(div, `decimal(12, 0)`, `decimal(2, 0)`, `decimal(H35, I35)`)

- md:srl\_calculate(div, `decimal(12, 0)`, `decimal(2, 0)`, `decimal(6, 0)`)

### md:srl\_decimal\_places(1, 6, ?J35)

- md:srl\_decimal\_places(1, 6, 0)

### md:srl\_decimal\_precision(1, 6, 1, 0, 0, ?K35)

- md:srl\_decimal\_precision(1, 6, 1, 0, 0, 0)

### md:srl\_decimal\_round(6, 0, 1, ?L35)

- md:srl\_decimal\_round(6, 0, 1, 6)

### md:srl\_decimal\_round\_(-1, 6, ?M35)

- md:srl\_decimal\_round\_(-1, 6, 6)

### md:srl\_decimal\_quotient\_sign(12, 2, 6, ?N35)

- md:srl\_decimal\_quotient\_sign(12, 2, 6, 6)

### md:srl\_float\_operand(`decimal(12, 0)`)

No.

### md:shortest(6, 0, ?O35)

- md:shortest(6, 0, 6)

### md:number(414205226)

Yes.

### md:is(?X1, md:native(`mod(mul(414205226, 414205226), 1000000007)`, \[414205226, 1000000007\]))

- md:is(44749300, md:native(`mod(mul(414205226, 414205226), 1000000007)`, \[414205226, 1000000007\]))

### md:eval(md:native(`mod(mul(414205226, 414205226), 1000000007)`, \[414205226, 1000000007\]), ?P35)

- md:eval(md:native(`mod(mul(414205226, 414205226), 1000000007)`, \[414205226, 1000000007\]), 44749300)

### md:all\_native(\[414205226, 1000000007\])

Yes.

### md:is(?Z1, `mod(mul(339804985, pow(414205226, struct('md:native', mod(12, 2), [12]))), 1000000007)`)

- md:is(339804985, `mod(mul(339804985, pow(414205226, struct('md:native', mod(12, 2), [12]))), 1000000007)`)

### md:eval(`mod(mul(339804985, pow(414205226, struct('md:native', mod(12, 2), [12]))), 1000000007)`, ?Q35)

- md:eval(`mod(mul(339804985, pow(414205226, struct('md:native', mod(12, 2), [12]))), 1000000007)`, 339804985)

### md:eval\_args(\[`mul(339804985, pow(414205226, struct('md:native', mod(12, 2), [12])))`, 1000000007\], ?R35)

- md:eval\_args(\[`mul(339804985, pow(414205226, struct('md:native', mod(12, 2), [12])))`, 1000000007\], \[339804985, 1000000007\])

### md:eval(`mul(339804985, pow(414205226, struct('md:native', mod(12, 2), [12])))`, ?S35)

- md:eval(`mul(339804985, pow(414205226, struct('md:native', mod(12, 2), [12])))`, 339804985)

### md:eval\_args(\[339804985, `pow(414205226, struct('md:native', mod(12, 2), [12]))`\], ?T35)

- md:eval\_args(\[339804985, `pow(414205226, struct('md:native', mod(12, 2), [12]))`\], \[339804985, 1\])

### md:eval(`pow(414205226, struct('md:native', mod(12, 2), [12]))`, ?U35)

- md:eval(`pow(414205226, struct('md:native', mod(12, 2), [12]))`, 1)

### md:eval\_args(\[414205226, md:native(`mod(12, 2)`, \[12\])\], ?V35)

- md:eval\_args(\[414205226, md:native(`mod(12, 2)`, \[12\])\], \[414205226, 0\])

### md:eval(md:native(`mod(12, 2)`, \[12\]), ?W35)

- md:eval(md:native(`mod(12, 2)`, \[12\]), 0)

### md:apply(pow, \[414205226, 0\], ?X35)

- md:apply(pow, \[414205226, 0\], 1)

### md:calculate(pow, \[414205226, 0\], ?Y35)

- md:calculate(pow, \[414205226, 0\], 1)

### md:ordered(6)

Yes.

### md:compare(gt, 6, 0)

Yes.

### md:order(6, 0, ?Z35)

- md:order(6, 0, "\>")

### md:srl\_compare(6, 0, ?A36)

- md:srl\_compare(6, 0, "\>")

### md:number(11)

Yes.

### md:is(?X, md:native(`add(11, 1)`, \[11\]))

- md:is(12, md:native(`add(11, 1)`, \[11\]))

### md:eval(md:native(`add(11, 1)`, \[11\]), ?B36)

- md:eval(md:native(`add(11, 1)`, \[11\]), 12)

### md:all\_native(\[11\])

Yes.

### md:compare(le, 12, 100)

Yes.

### md:order(12, 100, ?C36)

- md:order(12, 100, "\<")

### md:srl\_compare(12, 100, ?D36)

- md:srl\_compare(12, 100, "\<")

### md:is(?B1, `div(struct('md:native', sub(6, mod(6, 2)), [6]), 2)`)

- md:is(3, `div(struct('md:native', sub(6, mod(6, 2)), [6]), 2)`)

### md:eval(`div(struct('md:native', sub(6, mod(6, 2)), [6]), 2)`, ?E36)

- md:eval(`div(struct('md:native', sub(6, mod(6, 2)), [6]), 2)`, 3)

### md:eval\_args(\[md:native(`sub(6, mod(6, 2))`, \[6\]), 2\], ?F36)

- md:eval\_args(\[md:native(`sub(6, mod(6, 2))`, \[6\]), 2\], \[6, 2\])

### md:eval(md:native(`sub(6, mod(6, 2))`, \[6\]), ?G36)

- md:eval(md:native(`sub(6, mod(6, 2))`, \[6\]), 6)

### md:number(44749300)

Yes.

### md:is(?X1, md:native(`mod(mul(44749300, 44749300), 1000000007)`, \[44749300, 1000000007\]))

- md:is(836472507, md:native(`mod(mul(44749300, 44749300), 1000000007)`, \[44749300, 1000000007\]))

### md:eval(md:native(`mod(mul(44749300, 44749300), 1000000007)`, \[44749300, 1000000007\]), ?H36)

- md:eval(md:native(`mod(mul(44749300, 44749300), 1000000007)`, \[44749300, 1000000007\]), 836472507)

### md:all\_native(\[44749300, 1000000007\])

Yes.

### md:is(?Z1, `mod(mul(339804985, pow(44749300, struct('md:native', mod(6, 2), [6]))), 1000000007)`)

- md:is(339804985, `mod(mul(339804985, pow(44749300, struct('md:native', mod(6, 2), [6]))), 1000000007)`)

### md:eval(`mod(mul(339804985, pow(44749300, struct('md:native', mod(6, 2), [6]))), 1000000007)`, ?I36)

- md:eval(`mod(mul(339804985, pow(44749300, struct('md:native', mod(6, 2), [6]))), 1000000007)`, 339804985)

### md:eval\_args(\[`mul(339804985, pow(44749300, struct('md:native', mod(6, 2), [6])))`, 1000000007\], ?J36)

- md:eval\_args(\[`mul(339804985, pow(44749300, struct('md:native', mod(6, 2), [6])))`, 1000000007\], \[339804985, 1000000007\])

### md:eval(`mul(339804985, pow(44749300, struct('md:native', mod(6, 2), [6])))`, ?K36)

- md:eval(`mul(339804985, pow(44749300, struct('md:native', mod(6, 2), [6])))`, 339804985)

### md:eval\_args(\[339804985, `pow(44749300, struct('md:native', mod(6, 2), [6]))`\], ?L36)

- md:eval\_args(\[339804985, `pow(44749300, struct('md:native', mod(6, 2), [6]))`\], \[339804985, 1\])

### md:eval(`pow(44749300, struct('md:native', mod(6, 2), [6]))`, ?M36)

- md:eval(`pow(44749300, struct('md:native', mod(6, 2), [6]))`, 1)

### md:eval\_args(\[44749300, md:native(`mod(6, 2)`, \[6\])\], ?N36)

- md:eval\_args(\[44749300, md:native(`mod(6, 2)`, \[6\])\], \[44749300, 0\])

### md:eval(md:native(`mod(6, 2)`, \[6\]), ?O36)

- md:eval(md:native(`mod(6, 2)`, \[6\]), 0)

### md:apply(pow, \[44749300, 0\], ?P36)

- md:apply(pow, \[44749300, 0\], 1)

### md:calculate(pow, \[44749300, 0\], ?Q36)

- md:calculate(pow, \[44749300, 0\], 1)

### md:is(?X, md:native(`add(12, 1)`, \[12\]))

- md:is(13, md:native(`add(12, 1)`, \[12\]))

### md:eval(md:native(`add(12, 1)`, \[12\]), ?R36)

- md:eval(md:native(`add(12, 1)`, \[12\]), 13)

### md:compare(le, 13, 100)

Yes.

### md:order(13, 100, ?S36)

- md:order(13, 100, "\<")

### md:srl\_compare(13, 100, ?T36)

- md:srl\_compare(13, 100, "\<")

### md:number(836472507)

Yes.

### md:is(?X1, md:native(`mod(mul(836472507, 836472507), 1000000007)`, \[836472507, 1000000007\]))

- md:is(69061299, md:native(`mod(mul(836472507, 836472507), 1000000007)`, \[836472507, 1000000007\]))

### md:eval(md:native(`mod(mul(836472507, 836472507), 1000000007)`, \[836472507, 1000000007\]), ?U36)

- md:eval(md:native(`mod(mul(836472507, 836472507), 1000000007)`, \[836472507, 1000000007\]), 69061299)

### md:all\_native(\[836472507, 1000000007\])

Yes.

### md:is(?Z1, `mod(mul(339804985, pow(836472507, struct('md:native', mod(3, 2), [3]))), 1000000007)`)

- md:is(704384720, `mod(mul(339804985, pow(836472507, struct('md:native', mod(3, 2), [3]))), 1000000007)`)

### md:eval(`mod(mul(339804985, pow(836472507, struct('md:native', mod(3, 2), [3]))), 1000000007)`, ?V36)

- md:eval(`mod(mul(339804985, pow(836472507, struct('md:native', mod(3, 2), [3]))), 1000000007)`, 704384720)

### md:eval\_args(\[`mul(339804985, pow(836472507, struct('md:native', mod(3, 2), [3])))`, 1000000007\], ?W36)

- md:eval\_args(\[`mul(339804985, pow(836472507, struct('md:native', mod(3, 2), [3])))`, 1000000007\], \[284237527694047395, 1000000007\])

### md:eval(`mul(339804985, pow(836472507, struct('md:native', mod(3, 2), [3])))`, ?X36)

- md:eval(`mul(339804985, pow(836472507, struct('md:native', mod(3, 2), [3])))`, 284237527694047395)

### md:eval\_args(\[339804985, `pow(836472507, struct('md:native', mod(3, 2), [3]))`\], ?Y36)

- md:eval\_args(\[339804985, `pow(836472507, struct('md:native', mod(3, 2), [3]))`\], \[339804985, 836472507\])

### md:eval(`pow(836472507, struct('md:native', mod(3, 2), [3]))`, ?Z36)

- md:eval(`pow(836472507, struct('md:native', mod(3, 2), [3]))`, 836472507)

### md:eval\_args(\[836472507, md:native(`mod(3, 2)`, \[3\])\], ?A37)

- md:eval\_args(\[836472507, md:native(`mod(3, 2)`, \[3\])\], \[836472507, 1\])

### md:apply(pow, \[836472507, 1\], ?B37)

- md:apply(pow, \[836472507, 1\], 836472507)

### md:calculate(pow, \[836472507, 1\], ?C37)

- md:calculate(pow, \[836472507, 1\], 836472507)

### md:shortest(836472507, 0, ?D37)

- md:shortest(836472507, 0, 836472507)

### md:apply(mul, \[339804985, 836472507\], ?E37)

- md:apply(mul, \[339804985, 836472507\], 284237527694047395)

### md:calculate(mul, \[339804985, 836472507\], ?F37)

- md:calculate(mul, \[339804985, 836472507\], 284237527694047395)

### md:shortest(284237527694047395, 0, ?G37)

- md:shortest(284237527694047395, 0, 284237527694047395)

### md:apply(mod, \[284237527694047395, 1000000007\], ?H37)

- md:apply(mod, \[284237527694047395, 1000000007\], 704384720)

### md:parts(284237527694047395, ?I37, ?J37)

- md:parts(284237527694047395, 284237527694047395, 0)

### md:shortest(704384720, 0, ?K37)

- md:shortest(704384720, 0, 704384720)

### md:number(13)

Yes.

### md:is(?X, md:native(`add(13, 1)`, \[13\]))

- md:is(14, md:native(`add(13, 1)`, \[13\]))

### md:eval(md:native(`add(13, 1)`, \[13\]), ?L37)

- md:eval(md:native(`add(13, 1)`, \[13\]), 14)

### md:all\_native(\[13\])

Yes.

### md:compare(le, 14, 100)

Yes.

### md:order(14, 100, ?M37)

- md:order(14, 100, "\<")

### md:srl\_compare(14, 100, ?N37)

- md:srl\_compare(14, 100, "\<")

### md:number(69061299)

Yes.

### md:is(?X1, md:native(`mod(mul(69061299, 69061299), 1000000007)`, \[69061299, 1000000007\]))

- md:is(986181167, md:native(`mod(mul(69061299, 69061299), 1000000007)`, \[69061299, 1000000007\]))

### md:eval(md:native(`mod(mul(69061299, 69061299), 1000000007)`, \[69061299, 1000000007\]), ?O37)

- md:eval(md:native(`mod(mul(69061299, 69061299), 1000000007)`, \[69061299, 1000000007\]), 986181167)

### md:all\_native(\[69061299, 1000000007\])

Yes.

### md:number(704384720)

Yes.

### md:is(?Z1, `mod(mul(704384720, pow(69061299, struct('md:native', mod(1, 2), [1]))), 1000000007)`)

- md:is(418431219, `mod(mul(704384720, pow(69061299, struct('md:native', mod(1, 2), [1]))), 1000000007)`)

### md:eval(`mod(mul(704384720, pow(69061299, struct('md:native', mod(1, 2), [1]))), 1000000007)`, ?P37)

- md:eval(`mod(mul(704384720, pow(69061299, struct('md:native', mod(1, 2), [1]))), 1000000007)`, 418431219)

### md:eval\_args(\[`mul(704384720, pow(69061299, struct('md:native', mod(1, 2), [1])))`, 1000000007\], ?Q37)

- md:eval\_args(\[`mul(704384720, pow(69061299, struct('md:native', mod(1, 2), [1])))`, 1000000007\], \[48645723758951280, 1000000007\])

### md:eval(`mul(704384720, pow(69061299, struct('md:native', mod(1, 2), [1])))`, ?R37)

- md:eval(`mul(704384720, pow(69061299, struct('md:native', mod(1, 2), [1])))`, 48645723758951280)

### md:eval\_args(\[704384720, `pow(69061299, struct('md:native', mod(1, 2), [1]))`\], ?S37)

- md:eval\_args(\[704384720, `pow(69061299, struct('md:native', mod(1, 2), [1]))`\], \[704384720, 69061299\])

### md:eval(`pow(69061299, struct('md:native', mod(1, 2), [1]))`, ?T37)

- md:eval(`pow(69061299, struct('md:native', mod(1, 2), [1]))`, 69061299)

### md:eval\_args(\[69061299, md:native(`mod(1, 2)`, \[1\])\], ?U37)

- md:eval\_args(\[69061299, md:native(`mod(1, 2)`, \[1\])\], \[69061299, 1\])

### md:apply(pow, \[69061299, 1\], ?V37)

- md:apply(pow, \[69061299, 1\], 69061299)

### md:calculate(pow, \[69061299, 1\], ?W37)

- md:calculate(pow, \[69061299, 1\], 69061299)

### md:shortest(69061299, 0, ?X37)

- md:shortest(69061299, 0, 69061299)

### md:apply(mul, \[704384720, 69061299\], ?Y37)

- md:apply(mul, \[704384720, 69061299\], 48645723758951280)

### md:calculate(mul, \[704384720, 69061299\], ?Z37)

- md:calculate(mul, \[704384720, 69061299\], 48645723758951280)

### md:shortest(48645723758951280, 0, ?A38)

- md:shortest(48645723758951280, 0, 48645723758951280)

### md:apply(mod, \[48645723758951280, 1000000007\], ?B38)

- md:apply(mod, \[48645723758951280, 1000000007\], 418431219)

### md:parts(48645723758951280, ?C38, ?D38)

- md:parts(48645723758951280, 48645723758951280, 0)

### md:shortest(418431219, 0, ?E38)

- md:shortest(418431219, 0, 418431219)

### question 2(?F38)

- question 2(561)

### passes(?G38)

- passes(561)

### remainder(?H38, ?I38, ?J38, 1)

- remainder(7, 560, 561, 1)

### md:compare(eq, 560, md:native(`sub(561, 1)`, \[561\]))

Yes.

### md:eval(md:native(`sub(561, 1)`, \[561\]), ?K38)

- md:eval(md:native(`sub(561, 1)`, \[561\]), 560)

### md:all\_native(\[561\])

Yes.

### md:order(560, 560, ?L38)

- md:order(560, 560, "=")

### md:srl\_compare(560, 560, ?M38)

- md:srl\_compare(560, 560, "=")

### check 1 holds(?N38, ?O38, ?P38, ?Q38)

- check 1 holds(7, 560, 561, 1)
- check 1 holds(2, 1000, 1009, 942)
- check 1 holds(12345678901234567890, 12345, 1000000007, 418431219)

### clash(7, 560, 561)

No.

### md:count("\[\]", ?R38)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:compare(ge, 1, 0)

Yes.

### md:ordered(561)

Yes.

### md:compare(lt, 1, 561)

Yes.

### md:order(1, 561, ?S38)

- md:order(1, 561, "\<")

### md:srl\_compare(1, 561, ?T38)

- md:srl\_compare(1, 561, "\<")

### clash(2, 1000, 1009)

No.

### md:ordered(942)

Yes.

### md:number(942)

Yes.

### md:compare(ge, 942, 0)

Yes.

### md:order(942, 0, ?U38)

- md:order(942, 0, "\>")

### md:srl\_compare(942, 0, ?V38)

- md:srl\_compare(942, 0, "\>")

### md:ordered(1009)

Yes.

### md:compare(lt, 942, 1009)

Yes.

### md:order(942, 1009, ?W38)

- md:order(942, 1009, "\<")

### md:srl\_compare(942, 1009, ?X38)

- md:srl\_compare(942, 1009, "\<")

### clash(12345678901234567890, 12345, 1000000007)

No.

### md:ordered(418431219)

Yes.

### md:number(418431219)

Yes.

### md:compare(ge, 418431219, 0)

Yes.

### md:order(418431219, 0, ?Y38)

- md:order(418431219, 0, "\>")

### md:srl\_compare(418431219, 0, ?Z38)

- md:srl\_compare(418431219, 0, "\>")

### md:ordered(1000000007)

Yes.

### md:compare(lt, 418431219, 1000000007)

Yes.

### md:order(418431219, 1000000007, ?A39)

- md:order(418431219, 1000000007, "\<")

### md:srl\_compare(418431219, 1000000007, ?B39)

- md:srl\_compare(418431219, 1000000007, "\<")

### md:compare(le, 560, 1000)

Yes.

### md:order(560, 1000, ?C39)

- md:order(560, 1000, "\<")

### md:srl\_compare(560, 1000, ?D39)

- md:srl\_compare(560, 1000, "\<")

### md:compare(ne, 1, `mod(pow(7, 560), 561)`)

No.

### md:eval(`mod(pow(7, 560), 561)`, ?E39)

- md:eval(`mod(pow(7, 560), 561)`, 1)

### md:eval\_args(\[`pow(7, 560)`, 561\], ?F39)

- md:eval\_args(\[`pow(7, 560)`, 561\], \[179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001, 561\])

### md:eval(`pow(7, 560)`, ?G39)

- md:eval(`pow(7, 560)`, 179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001)

### md:eval\_args(\[7, 560\], ?H39)

- md:eval\_args(\[7, 560\], \[7, 560\])

### md:apply(pow, \[7, 560\], ?I39)

- md:apply(pow, \[7, 560\], 179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001)

### md:calculate(pow, \[7, 560\], ?J39)

- md:calculate(pow, \[7, 560\], 179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001)

### md:shortest(179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001, 0, ?K39)

- md:shortest(179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001, 0, 179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001)

### md:apply(mod, \[179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001, 561\], ?L39)

- md:apply(mod, \[179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001, 561\], 1)

### md:parts(179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001, ?M39, ?N39)

- md:parts(179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001, 179846672920572906577258722224560336083856608137007342561612636144396089769552955665549135995604075608096691162101184113545972526638255004784055311390598542305958357097082391225061077433281620117130013826448606281708665937931659796736755253074977366471063146923373865223501532185753076292710887401801774392779475679510556311966981952826025487057204699261913973664257857993744045143447531121540574215969802961003872086163860991702035506591312847029674260362509156745965136001, 0)

### md:order(1, 1, ?O39)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?P39)

- md:srl\_compare(1, 1, "=")

### md:compare(le, 1000, 1000)

Yes.

### md:order(1000, 1000, ?Q39)

- md:order(1000, 1000, "=")

### md:srl\_compare(1000, 1000, ?R39)

- md:srl\_compare(1000, 1000, "=")

### md:compare(ne, 942, `mod(pow(2, 1000), 1009)`)

No.

### md:eval(`mod(pow(2, 1000), 1009)`, ?S39)

- md:eval(`mod(pow(2, 1000), 1009)`, 942)

### md:eval\_args(\[`pow(2, 1000)`, 1009\], ?T39)

- md:eval\_args(\[`pow(2, 1000)`, 1009\], \[10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376, 1009\])

### md:eval(`pow(2, 1000)`, ?U39)

- md:eval(`pow(2, 1000)`, 10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376)

### md:eval\_args(\[2, 1000\], ?V39)

- md:eval\_args(\[2, 1000\], \[2, 1000\])

### md:apply(pow, \[2, 1000\], ?W39)

- md:apply(pow, \[2, 1000\], 10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376)

### md:calculate(pow, \[2, 1000\], ?X39)

- md:calculate(pow, \[2, 1000\], 10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376)

### md:shortest(10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376, 0, ?Y39)

- md:shortest(10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376, 0, 10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376)

### md:apply(mod, \[10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376, 1009\], ?Z39)

- md:apply(mod, \[10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376, 1009\], 942)

### md:parts(10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376, ?A40, ?B40)

- md:parts(10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376, 10715086071862673209484250490600018105614048117055336074437503883703510511249361224931983788156958581275946729175531468251871452856923140435984577574698574803934567774824230985421074605062371141877954182153046474983581941267398767559165543946077062914571196477686542167660429831652624386837205668069376, 0)

### md:order(942, 942, ?C40)

- md:order(942, 942, "=")

### md:srl\_compare(942, 942, ?D40)

- md:srl\_compare(942, 942, "=")

### md:compare(le, 12345, 1000)

No.

### md:order(12345, 1000, ?E40)

- md:order(12345, 1000, "\>")

### md:srl\_compare(12345, 1000, ?F40)

- md:srl\_compare(12345, 1000, "\>")

### check 1 fails(?G40, ?H40, ?I40, ?J40)

No answers.

### check 1 holds(7, 560, 561, 1)

Yes.

### check 1 holds(2, 1000, 1009, 942)

Yes.

### check 1 holds(12345678901234567890, 12345, 1000000007, 418431219)

Yes.

### check 2 holds(?K40)

- check 2 holds(561)

### md:compare(eq, 561, md:native(`mul(mul(3, 11), 17)`, "\[\]"))

Yes.

### md:eval(md:native(`mul(mul(3, 11), 17)`, "\[\]"), ?L40)

- md:eval(md:native(`mul(mul(3, 11), 17)`, "\[\]"), 561)

### md:order(561, 561, ?M40)

- md:order(561, 561, "=")

### md:srl\_compare(561, 561, ?N40)

- md:srl\_compare(561, 561, "=")

### check 2 fails(?O40)

No answers.

### check 2 holds(561)

Yes.

### remainder(7, 560, 561, 1)

Yes.

### remainder(2, 1000, 1009, 942)

Yes.

### passes(561)

Yes.

### remainder(12345678901234567890, 12345, 1000000007, 418431219)

Yes.
