# Proof in Logic Markdown

## Answers

### choose(22, 8, ?ways)

- choose(22, 8, 319770)

### together(?ways)

- together(319770)

### choose(24, 12, ?ways)

- choose(24, 12, 2704156)

### choose(100, 50, ?ways)

- choose(100, 50, 100891344545564193334812497256)

### row\_sum(?n, ?sum)

- row\_sum(12, 4096)

## Check results

### together(?ways)

- [x] together(319770)

### row\_sum(?n, ?sum)

- [x] row\_sum(12, 4096)

## Steps

### question 1(319770)

Clause 15, line 76:

?ways = 319770

- choose(22, 8, 319770)

### choose(22, 8, 319770)

Clause 10, line 38:

?n = 22, ?k = 8, ?all = 1124000727777607680000, ?chosen = 40320, ?left = 14, ?others = 87178291200, ?ways = 319770

- asked(22, 8)
- factorial(22, 1124000727777607680000)
- factorial(8, 40320)
- factorial(14, 87178291200)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 14 = 22 - 8
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 319770 = 1124000727777607680000 / (40320 \* 87178291200)

### asked(22, 8)

Clause 6, line 17.

### factorial(22, 1124000727777607680000)

Clause 9, line 29:

?n = 21, ?before = 51090942171709440000, ?next = 22, ?product = 1124000727777607680000

- factorial(21, 51090942171709440000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 22 = 21 + 1
- 22 \<= 100
- ?before must be a number
- 1124000727777607680000 = 51090942171709440000 \* 22

### factorial(21, 51090942171709440000)

Clause 9, line 29:

?n = 20, ?before = 2432902008176640000, ?next = 21, ?product = 51090942171709440000

- factorial(20, 2432902008176640000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 21 = 20 + 1
- 21 \<= 100
- ?before must be a number
- 51090942171709440000 = 2432902008176640000 \* 21

### factorial(20, 2432902008176640000)

Clause 9, line 29:

?n = 19, ?before = 121645100408832000, ?next = 20, ?product = 2432902008176640000

- factorial(19, 121645100408832000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 20 = 19 + 1
- 20 \<= 100
- ?before must be a number
- 2432902008176640000 = 121645100408832000 \* 20

### factorial(19, 121645100408832000)

Clause 9, line 29:

?n = 18, ?before = 6402373705728000, ?next = 19, ?product = 121645100408832000

- factorial(18, 6402373705728000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 19 = 18 + 1
- 19 \<= 100
- ?before must be a number
- 121645100408832000 = 6402373705728000 \* 19

### factorial(18, 6402373705728000)

Clause 9, line 29:

?n = 17, ?before = 355687428096000, ?next = 18, ?product = 6402373705728000

- factorial(17, 355687428096000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 18 = 17 + 1
- 18 \<= 100
- ?before must be a number
- 6402373705728000 = 355687428096000 \* 18

### factorial(17, 355687428096000)

Clause 9, line 29:

?n = 16, ?before = 20922789888000, ?next = 17, ?product = 355687428096000

- factorial(16, 20922789888000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 17 = 16 + 1
- 17 \<= 100
- ?before must be a number
- 355687428096000 = 20922789888000 \* 17

### factorial(16, 20922789888000)

Clause 9, line 29:

?n = 15, ?before = 1307674368000, ?next = 16, ?product = 20922789888000

- factorial(15, 1307674368000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 16 = 15 + 1
- 16 \<= 100
- ?before must be a number
- 20922789888000 = 1307674368000 \* 16

### factorial(15, 1307674368000)

Clause 9, line 29:

?n = 14, ?before = 87178291200, ?next = 15, ?product = 1307674368000

- factorial(14, 87178291200)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- 15 \<= 100
- ?before must be a number
- 1307674368000 = 87178291200 \* 15

### factorial(14, 87178291200)

Clause 9, line 29:

?n = 13, ?before = 6227020800, ?next = 14, ?product = 87178291200

- factorial(13, 6227020800)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- 14 \<= 100
- ?before must be a number
- 87178291200 = 6227020800 \* 14

### factorial(13, 6227020800)

Clause 9, line 29:

?n = 12, ?before = 479001600, ?next = 13, ?product = 6227020800

- factorial(12, 479001600)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- 13 \<= 100
- ?before must be a number
- 6227020800 = 479001600 \* 13

### factorial(12, 479001600)

Clause 9, line 29:

?n = 11, ?before = 39916800, ?next = 12, ?product = 479001600

- factorial(11, 39916800)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- 12 \<= 100
- ?before must be a number
- 479001600 = 39916800 \* 12

### factorial(11, 39916800)

Clause 9, line 29:

?n = 10, ?before = 3628800, ?next = 11, ?product = 39916800

- factorial(10, 3628800)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- 11 \<= 100
- ?before must be a number
- 39916800 = 3628800 \* 11

### factorial(10, 3628800)

Clause 9, line 29:

?n = 9, ?before = 362880, ?next = 10, ?product = 3628800

- factorial(9, 362880)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- 10 \<= 100
- ?before must be a number
- 3628800 = 362880 \* 10

### factorial(9, 362880)

Clause 9, line 29:

?n = 8, ?before = 40320, ?next = 9, ?product = 362880

- factorial(8, 40320)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- 9 \<= 100
- ?before must be a number
- 362880 = 40320 \* 9

### factorial(8, 40320)

Clause 9, line 29:

?n = 7, ?before = 5040, ?next = 8, ?product = 40320

- factorial(7, 5040)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 100
- ?before must be a number
- 40320 = 5040 \* 8

### factorial(7, 5040)

Clause 9, line 29:

?n = 6, ?before = 720, ?next = 7, ?product = 5040

- factorial(6, 720)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 100
- ?before must be a number
- 5040 = 720 \* 7

### factorial(6, 720)

Clause 9, line 29:

?n = 5, ?before = 120, ?next = 6, ?product = 720

- factorial(5, 120)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 100
- ?before must be a number
- 720 = 120 \* 6

### factorial(5, 120)

Clause 9, line 29:

?n = 4, ?before = 24, ?next = 5, ?product = 120

- factorial(4, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 100
- ?before must be a number
- 120 = 24 \* 5

### factorial(4, 24)

Clause 9, line 29:

?n = 3, ?before = 6, ?next = 4, ?product = 24

- factorial(3, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 100
- ?before must be a number
- 24 = 6 \* 4

### factorial(3, 6)

Clause 9, line 29:

?n = 2, ?before = 2, ?next = 3, ?product = 6

- factorial(2, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 100
- ?before must be a number
- 6 = 2 \* 3

### factorial(2, 2)

Clause 9, line 29:

?n = 1, ?before = 1, ?next = 2, ?product = 2

- factorial(1, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 100
- ?before must be a number
- 2 = 1 \* 2

### factorial(1, 1)

Clause 9, line 29:

?n = 0, ?before = 1, ?next = 1, ?product = 1

- factorial(0, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 100
- ?before must be a number
- 1 = 1 \* 1

### factorial(0, 1)

Clause 8, line 25:

- row(12)

### choose(10, 0, 1)

Clause 10, line 38:

?n = 10, ?k = 0, ?all = 3628800, ?chosen = 1, ?left = 10, ?others = 3628800, ?ways = 1

- asked(10, 0)
- factorial(10, 3628800)
- factorial(0, 1)
- factorial(10, 3628800)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 10 = 10 - 0
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 1 = 3628800 / (1 \* 3628800)

### asked(10, 0)

Clause 11, line 49:

?group = teachers, ?n = 10, ?k = 0, ?any = 1

- group(teachers, 10)
- factorial(0, 1)
- ?k must be a number or a date
- ?n must be a number or a date
- 0 \<= 10

### choose(10, 1, 10)

Clause 10, line 38:

?n = 10, ?k = 1, ?all = 3628800, ?chosen = 1, ?left = 9, ?others = 362880, ?ways = 10

- asked(10, 1)
- factorial(10, 3628800)
- factorial(1, 1)
- factorial(9, 362880)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 9 = 10 - 1
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 10 = 3628800 / (1 \* 362880)

### asked(10, 1)

Clause 11, line 49:

?group = teachers, ?n = 10, ?k = 1, ?any = 1

- group(teachers, 10)
- factorial(1, 1)
- ?k must be a number or a date
- ?n must be a number or a date
- 1 \<= 10

### choose(10, 2, 45)

Clause 10, line 38:

?n = 10, ?k = 2, ?all = 3628800, ?chosen = 2, ?left = 8, ?others = 40320, ?ways = 45

- asked(10, 2)
- factorial(10, 3628800)
- factorial(2, 2)
- factorial(8, 40320)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 8 = 10 - 2
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 45 = 3628800 / (2 \* 40320)

### asked(10, 2)

Clause 11, line 49:

?group = teachers, ?n = 10, ?k = 2, ?any = 2

- group(teachers, 10)
- factorial(2, 2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 10

### choose(10, 3, 120)

Clause 10, line 38:

?n = 10, ?k = 3, ?all = 3628800, ?chosen = 6, ?left = 7, ?others = 5040, ?ways = 120

- asked(10, 3)
- factorial(10, 3628800)
- factorial(3, 6)
- factorial(7, 5040)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 7 = 10 - 3
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 120 = 3628800 / (6 \* 5040)

### asked(10, 3)

Clause 11, line 49:

?group = teachers, ?n = 10, ?k = 3, ?any = 6

- group(teachers, 10)
- factorial(3, 6)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 10

### choose(10, 4, 210)

Clause 10, line 38:

?n = 10, ?k = 4, ?all = 3628800, ?chosen = 24, ?left = 6, ?others = 720, ?ways = 210

- asked(10, 4)
- factorial(10, 3628800)
- factorial(4, 24)
- factorial(6, 720)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 6 = 10 - 4
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 210 = 3628800 / (24 \* 720)

### asked(10, 4)

Clause 11, line 49:

?group = teachers, ?n = 10, ?k = 4, ?any = 24

- group(teachers, 10)
- factorial(4, 24)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 10

### choose(10, 5, 252)

Clause 10, line 38:

?n = 10, ?k = 5, ?all = 3628800, ?chosen = 120, ?left = 5, ?others = 120, ?ways = 252

- asked(10, 5)
- factorial(10, 3628800)
- factorial(5, 120)
- factorial(5, 120)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 5 = 10 - 5
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 252 = 3628800 / (120 \* 120)

### asked(10, 5)

Clause 11, line 49:

?group = teachers, ?n = 10, ?k = 5, ?any = 120

- group(teachers, 10)
- factorial(5, 120)
- ?k must be a number or a date
- ?n must be a number or a date
- 5 \<= 10

### choose(10, 6, 210)

Clause 10, line 38:

?n = 10, ?k = 6, ?all = 3628800, ?chosen = 720, ?left = 4, ?others = 24, ?ways = 210

- asked(10, 6)
- factorial(10, 3628800)
- factorial(6, 720)
- factorial(4, 24)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 4 = 10 - 6
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 210 = 3628800 / (720 \* 24)

### asked(10, 6)

Clause 11, line 49:

?group = teachers, ?n = 10, ?k = 6, ?any = 720

- group(teachers, 10)
- factorial(6, 720)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 10

### choose(10, 7, 120)

Clause 10, line 38:

?n = 10, ?k = 7, ?all = 3628800, ?chosen = 5040, ?left = 3, ?others = 6, ?ways = 120

- asked(10, 7)
- factorial(10, 3628800)
- factorial(7, 5040)
- factorial(3, 6)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 3 = 10 - 7
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 120 = 3628800 / (5040 \* 6)

### asked(10, 7)

Clause 11, line 49:

?group = teachers, ?n = 10, ?k = 7, ?any = 5040

- group(teachers, 10)
- factorial(7, 5040)
- ?k must be a number or a date
- ?n must be a number or a date
- 7 \<= 10

### choose(10, 8, 45)

Clause 10, line 38:

?n = 10, ?k = 8, ?all = 3628800, ?chosen = 40320, ?left = 2, ?others = 2, ?ways = 45

- asked(10, 8)
- factorial(10, 3628800)
- factorial(8, 40320)
- factorial(2, 2)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 2 = 10 - 8
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 45 = 3628800 / (40320 \* 2)

### asked(10, 8)

Clause 11, line 49:

?group = teachers, ?n = 10, ?k = 8, ?any = 40320

- group(teachers, 10)
- factorial(8, 40320)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 10

### choose(10, 9, 10)

Clause 10, line 38:

?n = 10, ?k = 9, ?all = 3628800, ?chosen = 362880, ?left = 1, ?others = 1, ?ways = 10

- asked(10, 9)
- factorial(10, 3628800)
- factorial(9, 362880)
- factorial(1, 1)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 1 = 10 - 9
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 10 = 3628800 / (362880 \* 1)

### asked(10, 9)

Clause 11, line 49:

?group = teachers, ?n = 10, ?k = 9, ?any = 362880

- group(teachers, 10)
- factorial(9, 362880)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 10

### choose(10, 10, 1)

Clause 10, line 38:

?n = 10, ?k = 10, ?all = 3628800, ?chosen = 3628800, ?left = 0, ?others = 1, ?ways = 1

- asked(10, 10)
- factorial(10, 3628800)
- factorial(10, 3628800)
- factorial(0, 1)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 0 = 10 - 10
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 1 = 3628800 / (3628800 \* 1)

### asked(10, 10)

Clause 11, line 49:

?group = teachers, ?n = 10, ?k = 10, ?any = 3628800

- group(teachers, 10)
- factorial(10, 3628800)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 10

### choose(12, 0, 1)

Clause 10, line 38:

?n = 12, ?k = 0, ?all = 479001600, ?chosen = 1, ?left = 12, ?others = 479001600, ?ways = 1

- asked(12, 0)
- factorial(12, 479001600)
- factorial(0, 1)
- factorial(12, 479001600)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 12 = 12 - 0
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 1 = 479001600 / (1 \* 479001600)

### asked(12, 0)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 0, ?any = 1

- group(students, 12)
- factorial(0, 1)
- ?k must be a number or a date
- ?n must be a number or a date
- 0 \<= 12

### choose(12, 1, 12)

Clause 10, line 38:

?n = 12, ?k = 1, ?all = 479001600, ?chosen = 1, ?left = 11, ?others = 39916800, ?ways = 12

- asked(12, 1)
- factorial(12, 479001600)
- factorial(1, 1)
- factorial(11, 39916800)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 11 = 12 - 1
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 12 = 479001600 / (1 \* 39916800)

### asked(12, 1)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 1, ?any = 1

- group(students, 12)
- factorial(1, 1)
- ?k must be a number or a date
- ?n must be a number or a date
- 1 \<= 12

### choose(12, 2, 66)

Clause 10, line 38:

?n = 12, ?k = 2, ?all = 479001600, ?chosen = 2, ?left = 10, ?others = 3628800, ?ways = 66

- asked(12, 2)
- factorial(12, 479001600)
- factorial(2, 2)
- factorial(10, 3628800)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 10 = 12 - 2
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 66 = 479001600 / (2 \* 3628800)

### asked(12, 2)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 2, ?any = 2

- group(students, 12)
- factorial(2, 2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 12

### choose(12, 3, 220)

Clause 10, line 38:

?n = 12, ?k = 3, ?all = 479001600, ?chosen = 6, ?left = 9, ?others = 362880, ?ways = 220

- asked(12, 3)
- factorial(12, 479001600)
- factorial(3, 6)
- factorial(9, 362880)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 9 = 12 - 3
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 220 = 479001600 / (6 \* 362880)

### asked(12, 3)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 3, ?any = 6

- group(students, 12)
- factorial(3, 6)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 12

### choose(12, 4, 495)

Clause 10, line 38:

?n = 12, ?k = 4, ?all = 479001600, ?chosen = 24, ?left = 8, ?others = 40320, ?ways = 495

- asked(12, 4)
- factorial(12, 479001600)
- factorial(4, 24)
- factorial(8, 40320)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 8 = 12 - 4
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 495 = 479001600 / (24 \* 40320)

### asked(12, 4)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 4, ?any = 24

- group(students, 12)
- factorial(4, 24)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 12

### choose(12, 5, 792)

Clause 10, line 38:

?n = 12, ?k = 5, ?all = 479001600, ?chosen = 120, ?left = 7, ?others = 5040, ?ways = 792

- asked(12, 5)
- factorial(12, 479001600)
- factorial(5, 120)
- factorial(7, 5040)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 7 = 12 - 5
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 792 = 479001600 / (120 \* 5040)

### asked(12, 5)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 5, ?any = 120

- group(students, 12)
- factorial(5, 120)
- ?k must be a number or a date
- ?n must be a number or a date
- 5 \<= 12

### choose(12, 6, 924)

Clause 10, line 38:

?n = 12, ?k = 6, ?all = 479001600, ?chosen = 720, ?left = 6, ?others = 720, ?ways = 924

- asked(12, 6)
- factorial(12, 479001600)
- factorial(6, 720)
- factorial(6, 720)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 6 = 12 - 6
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 924 = 479001600 / (720 \* 720)

### asked(12, 6)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 6, ?any = 720

- group(students, 12)
- factorial(6, 720)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 12

### choose(12, 7, 792)

Clause 10, line 38:

?n = 12, ?k = 7, ?all = 479001600, ?chosen = 5040, ?left = 5, ?others = 120, ?ways = 792

- asked(12, 7)
- factorial(12, 479001600)
- factorial(7, 5040)
- factorial(5, 120)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 5 = 12 - 7
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 792 = 479001600 / (5040 \* 120)

### asked(12, 7)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 7, ?any = 5040

- group(students, 12)
- factorial(7, 5040)
- ?k must be a number or a date
- ?n must be a number or a date
- 7 \<= 12

### choose(12, 8, 495)

Clause 10, line 38:

?n = 12, ?k = 8, ?all = 479001600, ?chosen = 40320, ?left = 4, ?others = 24, ?ways = 495

- asked(12, 8)
- factorial(12, 479001600)
- factorial(8, 40320)
- factorial(4, 24)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 4 = 12 - 8
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 495 = 479001600 / (40320 \* 24)

### asked(12, 8)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 8, ?any = 40320

- group(students, 12)
- factorial(8, 40320)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 12

### choose(12, 9, 220)

Clause 10, line 38:

?n = 12, ?k = 9, ?all = 479001600, ?chosen = 362880, ?left = 3, ?others = 6, ?ways = 220

- asked(12, 9)
- factorial(12, 479001600)
- factorial(9, 362880)
- factorial(3, 6)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 3 = 12 - 9
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 220 = 479001600 / (362880 \* 6)

### asked(12, 9)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 9, ?any = 362880

- group(students, 12)
- factorial(9, 362880)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 12

### choose(12, 10, 66)

Clause 10, line 38:

?n = 12, ?k = 10, ?all = 479001600, ?chosen = 3628800, ?left = 2, ?others = 2, ?ways = 66

- asked(12, 10)
- factorial(12, 479001600)
- factorial(10, 3628800)
- factorial(2, 2)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 2 = 12 - 10
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 66 = 479001600 / (3628800 \* 2)

### asked(12, 10)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 10, ?any = 3628800

- group(students, 12)
- factorial(10, 3628800)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 12

### choose(12, 11, 12)

Clause 10, line 38:

?n = 12, ?k = 11, ?all = 479001600, ?chosen = 39916800, ?left = 1, ?others = 1, ?ways = 12

- asked(12, 11)
- factorial(12, 479001600)
- factorial(11, 39916800)
- factorial(1, 1)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 1 = 12 - 11
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 12 = 479001600 / (39916800 \* 1)

### asked(12, 11)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 11, ?any = 39916800

- group(students, 12)
- factorial(11, 39916800)
- ?k must be a number or a date
- ?n must be a number or a date
- 11 \<= 12

### choose(12, 12, 1)

Clause 10, line 38:

?n = 12, ?k = 12, ?all = 479001600, ?chosen = 479001600, ?left = 0, ?others = 1, ?ways = 1

- asked(12, 12)
- factorial(12, 479001600)
- factorial(12, 479001600)
- factorial(0, 1)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 0 = 12 - 12
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 1 = 479001600 / (479001600 \* 1)

### asked(12, 12)

Clause 11, line 49:

?group = students, ?n = 12, ?k = 12, ?any = 479001600

- group(students, 12)
- factorial(12, 479001600)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 12

### choose(24, 12, 2704156)

Clause 10, line 38:

?n = 24, ?k = 12, ?all = 620448401733239439360000, ?chosen = 479001600, ?left = 12, ?others = 479001600, ?ways = 2704156

- asked(24, 12)
- factorial(24, 620448401733239439360000)
- factorial(12, 479001600)
- factorial(12, 479001600)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 12 = 24 - 12
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 2704156 = 620448401733239439360000 / (479001600 \* 479001600)

### asked(24, 12)

Clause 4, line 15.

### factorial(24, 620448401733239439360000)

Clause 9, line 29:

?n = 23, ?before = 25852016738884976640000, ?next = 24, ?product = 620448401733239439360000

- factorial(23, 25852016738884976640000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 24 = 23 + 1
- 24 \<= 100
- ?before must be a number
- 620448401733239439360000 = 25852016738884976640000 \* 24

### factorial(23, 25852016738884976640000)

Clause 9, line 29:

?n = 22, ?before = 1124000727777607680000, ?next = 23, ?product = 25852016738884976640000

- factorial(22, 1124000727777607680000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 23 = 22 + 1
- 23 \<= 100
- ?before must be a number
- 25852016738884976640000 = 1124000727777607680000 \* 23

### choose(100, 50, 100891344545564193334812497256)

Clause 10, line 38:

?n = 100, ?k = 50, ?all = 93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, ?chosen = 30414093201713378043612608166064768844377641568960512000000000000, ?left = 50, ?others = 30414093201713378043612608166064768844377641568960512000000000000, ?ways = 100891344545564193334812497256

- asked(100, 50)
- factorial(100, 93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000)
- factorial(50, 30414093201713378043612608166064768844377641568960512000000000000)
- factorial(50, 30414093201713378043612608166064768844377641568960512000000000000)
- ?left must be a number
- ?n must be a number
- ?k must be a number
- 50 = 100 - 50
- ?all must be a number
- ?chosen must be a number
- ?others must be a number
- 100891344545564193334812497256 = 93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000 / (30414093201713378043612608166064768844377641568960512000000000000 \* 30414093201713378043612608166064768844377641568960512000000000000)

### asked(100, 50)

Clause 5, line 16.

### factorial(100, 93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000)

Clause 9, line 29:

?n = 99, ?before = 933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000, ?next = 100, ?product = 93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000

- factorial(99, 933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 100 = 99 + 1
- 100 \<= 100
- ?before must be a number
- 93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000 = 933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000 \* 100

### factorial(99, 933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000)

Clause 9, line 29:

?n = 98, ?before = 9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000, ?next = 99, ?product = 933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000

- factorial(98, 9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 99 = 98 + 1
- 99 \<= 100
- ?before must be a number
- 933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000 = 9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000 \* 99

### factorial(98, 9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000)

Clause 9, line 29:

?n = 97, ?before = 96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000, ?next = 98, ?product = 9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000

- factorial(97, 96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 98 = 97 + 1
- 98 \<= 100
- ?before must be a number
- 9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000 = 96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000 \* 98

### factorial(97, 96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000)

Clause 9, line 29:

?n = 96, ?before = 991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000, ?next = 97, ?product = 96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000

- factorial(96, 991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 97 = 96 + 1
- 97 \<= 100
- ?before must be a number
- 96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000 = 991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000 \* 97

### factorial(96, 991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000)

Clause 9, line 29:

?n = 95, ?before = 10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000, ?next = 96, ?product = 991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000

- factorial(95, 10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 96 = 95 + 1
- 96 \<= 100
- ?before must be a number
- 991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000 = 10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000 \* 96

### factorial(95, 10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000)

Clause 9, line 29:

?n = 94, ?before = 108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000, ?next = 95, ?product = 10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000

- factorial(94, 108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 95 = 94 + 1
- 95 \<= 100
- ?before must be a number
- 10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000 = 108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000 \* 95

### factorial(94, 108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000)

Clause 9, line 29:

?n = 93, ?before = 1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000, ?next = 94, ?product = 108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000

- factorial(93, 1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 94 = 93 + 1
- 94 \<= 100
- ?before must be a number
- 108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000 = 1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000 \* 94

### factorial(93, 1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000)

Clause 9, line 29:

?n = 92, ?before = 12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000, ?next = 93, ?product = 1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000

- factorial(92, 12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 93 = 92 + 1
- 93 \<= 100
- ?before must be a number
- 1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000 = 12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000 \* 93

### factorial(92, 12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000)

Clause 9, line 29:

?n = 91, ?before = 135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000, ?next = 92, ?product = 12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000

- factorial(91, 135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 92 = 91 + 1
- 92 \<= 100
- ?before must be a number
- 12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000 = 135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000 \* 92

### factorial(91, 135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000)

Clause 9, line 29:

?n = 90, ?before = 1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000, ?next = 91, ?product = 135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000

- factorial(90, 1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 91 = 90 + 1
- 91 \<= 100
- ?before must be a number
- 135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000 = 1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000 \* 91

### factorial(90, 1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000)

Clause 9, line 29:

?n = 89, ?before = 16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000, ?next = 90, ?product = 1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000

- factorial(89, 16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 90 = 89 + 1
- 90 \<= 100
- ?before must be a number
- 1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000 = 16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000 \* 90

### factorial(89, 16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000)

Clause 9, line 29:

?n = 88, ?before = 185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000, ?next = 89, ?product = 16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000

- factorial(88, 185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 89 = 88 + 1
- 89 \<= 100
- ?before must be a number
- 16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000 = 185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000 \* 89

### factorial(88, 185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000)

Clause 9, line 29:

?n = 87, ?before = 2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000, ?next = 88, ?product = 185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000

- factorial(87, 2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 88 = 87 + 1
- 88 \<= 100
- ?before must be a number
- 185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000 = 2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000 \* 88

### factorial(87, 2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000)

Clause 9, line 29:

?n = 86, ?before = 24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000, ?next = 87, ?product = 2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000

- factorial(86, 24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 87 = 86 + 1
- 87 \<= 100
- ?before must be a number
- 2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000 = 24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000 \* 87

### factorial(86, 24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000)

Clause 9, line 29:

?n = 85, ?before = 281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000, ?next = 86, ?product = 24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000

- factorial(85, 281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 86 = 85 + 1
- 86 \<= 100
- ?before must be a number
- 24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000 = 281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000 \* 86

### factorial(85, 281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000)

Clause 9, line 29:

?n = 84, ?before = 3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000, ?next = 85, ?product = 281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000

- factorial(84, 3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 85 = 84 + 1
- 85 \<= 100
- ?before must be a number
- 281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000 = 3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000 \* 85

### factorial(84, 3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000)

Clause 9, line 29:

?n = 83, ?before = 39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000, ?next = 84, ?product = 3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000

- factorial(83, 39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 84 = 83 + 1
- 84 \<= 100
- ?before must be a number
- 3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000 = 39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000 \* 84

### factorial(83, 39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000)

Clause 9, line 29:

?n = 82, ?before = 475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000, ?next = 83, ?product = 39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000

- factorial(82, 475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 83 = 82 + 1
- 83 \<= 100
- ?before must be a number
- 39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000 = 475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000 \* 83

### factorial(82, 475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000)

Clause 9, line 29:

?n = 81, ?before = 5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000, ?next = 82, ?product = 475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000

- factorial(81, 5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 82 = 81 + 1
- 82 \<= 100
- ?before must be a number
- 475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000 = 5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000 \* 82

### factorial(81, 5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000)

Clause 9, line 29:

?n = 80, ?before = 71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000, ?next = 81, ?product = 5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000

- factorial(80, 71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 81 = 80 + 1
- 81 \<= 100
- ?before must be a number
- 5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000 = 71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000 \* 81

### factorial(80, 71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000)

Clause 9, line 29:

?n = 79, ?before = 894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000, ?next = 80, ?product = 71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000

- factorial(79, 894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 80 = 79 + 1
- 80 \<= 100
- ?before must be a number
- 71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000 = 894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000 \* 80

### factorial(79, 894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000)

Clause 9, line 29:

?n = 78, ?before = 11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000, ?next = 79, ?product = 894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000

- factorial(78, 11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 79 = 78 + 1
- 79 \<= 100
- ?before must be a number
- 894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000 = 11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000 \* 79

### factorial(78, 11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000)

Clause 9, line 29:

?n = 77, ?before = 145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000, ?next = 78, ?product = 11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000

- factorial(77, 145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 78 = 77 + 1
- 78 \<= 100
- ?before must be a number
- 11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000 = 145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000 \* 78

### factorial(77, 145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000)

Clause 9, line 29:

?n = 76, ?before = 1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000, ?next = 77, ?product = 145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000

- factorial(76, 1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 77 = 76 + 1
- 77 \<= 100
- ?before must be a number
- 145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000 = 1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000 \* 77

### factorial(76, 1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000)

Clause 9, line 29:

?n = 75, ?before = 24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000, ?next = 76, ?product = 1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000

- factorial(75, 24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 76 = 75 + 1
- 76 \<= 100
- ?before must be a number
- 1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000 = 24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000 \* 76

### factorial(75, 24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000)

Clause 9, line 29:

?n = 74, ?before = 330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000, ?next = 75, ?product = 24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000

- factorial(74, 330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 75 = 74 + 1
- 75 \<= 100
- ?before must be a number
- 24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000 = 330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000 \* 75

### factorial(74, 330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000)

Clause 9, line 29:

?n = 73, ?before = 4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000, ?next = 74, ?product = 330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000

- factorial(73, 4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 74 = 73 + 1
- 74 \<= 100
- ?before must be a number
- 330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000 = 4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000 \* 74

### factorial(73, 4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000)

Clause 9, line 29:

?n = 72, ?before = 61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000, ?next = 73, ?product = 4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000

- factorial(72, 61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 73 = 72 + 1
- 73 \<= 100
- ?before must be a number
- 4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000 = 61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000 \* 73

### factorial(72, 61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000)

Clause 9, line 29:

?n = 71, ?before = 850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000, ?next = 72, ?product = 61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000

- factorial(71, 850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 72 = 71 + 1
- 72 \<= 100
- ?before must be a number
- 61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000 = 850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000 \* 72

### factorial(71, 850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000)

Clause 9, line 29:

?n = 70, ?before = 11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000, ?next = 71, ?product = 850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000

- factorial(70, 11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 71 = 70 + 1
- 71 \<= 100
- ?before must be a number
- 850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000 = 11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000 \* 71

### factorial(70, 11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000)

Clause 9, line 29:

?n = 69, ?before = 171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000, ?next = 70, ?product = 11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000

- factorial(69, 171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 70 = 69 + 1
- 70 \<= 100
- ?before must be a number
- 11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000 = 171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000 \* 70

### factorial(69, 171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000)

Clause 9, line 29:

?n = 68, ?before = 2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000, ?next = 69, ?product = 171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000

- factorial(68, 2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 69 = 68 + 1
- 69 \<= 100
- ?before must be a number
- 171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000 = 2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000 \* 69

### factorial(68, 2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000)

Clause 9, line 29:

?n = 67, ?before = 36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000, ?next = 68, ?product = 2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000

- factorial(67, 36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 68 = 67 + 1
- 68 \<= 100
- ?before must be a number
- 2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000 = 36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000 \* 68

### factorial(67, 36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000)

Clause 9, line 29:

?n = 66, ?before = 544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000, ?next = 67, ?product = 36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000

- factorial(66, 544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 67 = 66 + 1
- 67 \<= 100
- ?before must be a number
- 36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000 = 544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000 \* 67

### factorial(66, 544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000)

Clause 9, line 29:

?n = 65, ?before = 8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000, ?next = 66, ?product = 544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000

- factorial(65, 8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 66 = 65 + 1
- 66 \<= 100
- ?before must be a number
- 544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000 = 8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000 \* 66

### factorial(65, 8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000)

Clause 9, line 29:

?n = 64, ?before = 126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000, ?next = 65, ?product = 8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000

- factorial(64, 126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 65 = 64 + 1
- 65 \<= 100
- ?before must be a number
- 8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000 = 126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000 \* 65

### factorial(64, 126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000)

Clause 9, line 29:

?n = 63, ?before = 1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000, ?next = 64, ?product = 126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000

- factorial(63, 1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 64 = 63 + 1
- 64 \<= 100
- ?before must be a number
- 126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000 = 1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000 \* 64

### factorial(63, 1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000)

Clause 9, line 29:

?n = 62, ?before = 31469973260387937525653122354950764088012280797258232192163168247821107200000000000000, ?next = 63, ?product = 1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000

- factorial(62, 31469973260387937525653122354950764088012280797258232192163168247821107200000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 63 = 62 + 1
- 63 \<= 100
- ?before must be a number
- 1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000 = 31469973260387937525653122354950764088012280797258232192163168247821107200000000000000 \* 63

### factorial(62, 31469973260387937525653122354950764088012280797258232192163168247821107200000000000000)

Clause 9, line 29:

?n = 61, ?before = 507580213877224798800856812176625227226004528988036003099405939480985600000000000000, ?next = 62, ?product = 31469973260387937525653122354950764088012280797258232192163168247821107200000000000000

- factorial(61, 507580213877224798800856812176625227226004528988036003099405939480985600000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 62 = 61 + 1
- 62 \<= 100
- ?before must be a number
- 31469973260387937525653122354950764088012280797258232192163168247821107200000000000000 = 507580213877224798800856812176625227226004528988036003099405939480985600000000000000 \* 62

### factorial(61, 507580213877224798800856812176625227226004528988036003099405939480985600000000000000)

Clause 9, line 29:

?n = 60, ?before = 8320987112741390144276341183223364380754172606361245952449277696409600000000000000, ?next = 61, ?product = 507580213877224798800856812176625227226004528988036003099405939480985600000000000000

- factorial(60, 8320987112741390144276341183223364380754172606361245952449277696409600000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 61 = 60 + 1
- 61 \<= 100
- ?before must be a number
- 507580213877224798800856812176625227226004528988036003099405939480985600000000000000 = 8320987112741390144276341183223364380754172606361245952449277696409600000000000000 \* 61

### factorial(60, 8320987112741390144276341183223364380754172606361245952449277696409600000000000000)

Clause 9, line 29:

?n = 59, ?before = 138683118545689835737939019720389406345902876772687432540821294940160000000000000, ?next = 60, ?product = 8320987112741390144276341183223364380754172606361245952449277696409600000000000000

- factorial(59, 138683118545689835737939019720389406345902876772687432540821294940160000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 60 = 59 + 1
- 60 \<= 100
- ?before must be a number
- 8320987112741390144276341183223364380754172606361245952449277696409600000000000000 = 138683118545689835737939019720389406345902876772687432540821294940160000000000000 \* 60

### factorial(59, 138683118545689835737939019720389406345902876772687432540821294940160000000000000)

Clause 9, line 29:

?n = 58, ?before = 2350561331282878571829474910515074683828862318181142924420699914240000000000000, ?next = 59, ?product = 138683118545689835737939019720389406345902876772687432540821294940160000000000000

- factorial(58, 2350561331282878571829474910515074683828862318181142924420699914240000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 59 = 58 + 1
- 59 \<= 100
- ?before must be a number
- 138683118545689835737939019720389406345902876772687432540821294940160000000000000 = 2350561331282878571829474910515074683828862318181142924420699914240000000000000 \* 59

### factorial(58, 2350561331282878571829474910515074683828862318181142924420699914240000000000000)

Clause 9, line 29:

?n = 57, ?before = 40526919504877216755680601905432322134980384796226602145184481280000000000000, ?next = 58, ?product = 2350561331282878571829474910515074683828862318181142924420699914240000000000000

- factorial(57, 40526919504877216755680601905432322134980384796226602145184481280000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 58 = 57 + 1
- 58 \<= 100
- ?before must be a number
- 2350561331282878571829474910515074683828862318181142924420699914240000000000000 = 40526919504877216755680601905432322134980384796226602145184481280000000000000 \* 58

### factorial(57, 40526919504877216755680601905432322134980384796226602145184481280000000000000)

Clause 9, line 29:

?n = 56, ?before = 710998587804863451854045647463724949736497978881168458687447040000000000000, ?next = 57, ?product = 40526919504877216755680601905432322134980384796226602145184481280000000000000

- factorial(56, 710998587804863451854045647463724949736497978881168458687447040000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 57 = 56 + 1
- 57 \<= 100
- ?before must be a number
- 40526919504877216755680601905432322134980384796226602145184481280000000000000 = 710998587804863451854045647463724949736497978881168458687447040000000000000 \* 57

### factorial(56, 710998587804863451854045647463724949736497978881168458687447040000000000000)

Clause 9, line 29:

?n = 55, ?before = 12696403353658275925965100847566516959580321051449436762275840000000000000, ?next = 56, ?product = 710998587804863451854045647463724949736497978881168458687447040000000000000

- factorial(55, 12696403353658275925965100847566516959580321051449436762275840000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 56 = 55 + 1
- 56 \<= 100
- ?before must be a number
- 710998587804863451854045647463724949736497978881168458687447040000000000000 = 12696403353658275925965100847566516959580321051449436762275840000000000000 \* 56

### factorial(55, 12696403353658275925965100847566516959580321051449436762275840000000000000)

Clause 9, line 29:

?n = 54, ?before = 230843697339241380472092742683027581083278564571807941132288000000000000, ?next = 55, ?product = 12696403353658275925965100847566516959580321051449436762275840000000000000

- factorial(54, 230843697339241380472092742683027581083278564571807941132288000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 55 = 54 + 1
- 55 \<= 100
- ?before must be a number
- 12696403353658275925965100847566516959580321051449436762275840000000000000 = 230843697339241380472092742683027581083278564571807941132288000000000000 \* 55

### factorial(54, 230843697339241380472092742683027581083278564571807941132288000000000000)

Clause 9, line 29:

?n = 53, ?before = 4274883284060025564298013753389399649690343788366813724672000000000000, ?next = 54, ?product = 230843697339241380472092742683027581083278564571807941132288000000000000

- factorial(53, 4274883284060025564298013753389399649690343788366813724672000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 54 = 53 + 1
- 54 \<= 100
- ?before must be a number
- 230843697339241380472092742683027581083278564571807941132288000000000000 = 4274883284060025564298013753389399649690343788366813724672000000000000 \* 54

### factorial(53, 4274883284060025564298013753389399649690343788366813724672000000000000)

Clause 9, line 29:

?n = 52, ?before = 80658175170943878571660636856403766975289505440883277824000000000000, ?next = 53, ?product = 4274883284060025564298013753389399649690343788366813724672000000000000

- factorial(52, 80658175170943878571660636856403766975289505440883277824000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 53 = 52 + 1
- 53 \<= 100
- ?before must be a number
- 4274883284060025564298013753389399649690343788366813724672000000000000 = 80658175170943878571660636856403766975289505440883277824000000000000 \* 53

### factorial(52, 80658175170943878571660636856403766975289505440883277824000000000000)

Clause 9, line 29:

?n = 51, ?before = 1551118753287382280224243016469303211063259720016986112000000000000, ?next = 52, ?product = 80658175170943878571660636856403766975289505440883277824000000000000

- factorial(51, 1551118753287382280224243016469303211063259720016986112000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 52 = 51 + 1
- 52 \<= 100
- ?before must be a number
- 80658175170943878571660636856403766975289505440883277824000000000000 = 1551118753287382280224243016469303211063259720016986112000000000000 \* 52

### factorial(51, 1551118753287382280224243016469303211063259720016986112000000000000)

Clause 9, line 29:

?n = 50, ?before = 30414093201713378043612608166064768844377641568960512000000000000, ?next = 51, ?product = 1551118753287382280224243016469303211063259720016986112000000000000

- factorial(50, 30414093201713378043612608166064768844377641568960512000000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 51 = 50 + 1
- 51 \<= 100
- ?before must be a number
- 1551118753287382280224243016469303211063259720016986112000000000000 = 30414093201713378043612608166064768844377641568960512000000000000 \* 51

### factorial(50, 30414093201713378043612608166064768844377641568960512000000000000)

Clause 9, line 29:

?n = 49, ?before = 608281864034267560872252163321295376887552831379210240000000000, ?next = 50, ?product = 30414093201713378043612608166064768844377641568960512000000000000

- factorial(49, 608281864034267560872252163321295376887552831379210240000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 50 = 49 + 1
- 50 \<= 100
- ?before must be a number
- 30414093201713378043612608166064768844377641568960512000000000000 = 608281864034267560872252163321295376887552831379210240000000000 \* 50

### factorial(49, 608281864034267560872252163321295376887552831379210240000000000)

Clause 9, line 29:

?n = 48, ?before = 12413915592536072670862289047373375038521486354677760000000000, ?next = 49, ?product = 608281864034267560872252163321295376887552831379210240000000000

- factorial(48, 12413915592536072670862289047373375038521486354677760000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 49 = 48 + 1
- 49 \<= 100
- ?before must be a number
- 608281864034267560872252163321295376887552831379210240000000000 = 12413915592536072670862289047373375038521486354677760000000000 \* 49

### factorial(48, 12413915592536072670862289047373375038521486354677760000000000)

Clause 9, line 29:

?n = 47, ?before = 258623241511168180642964355153611979969197632389120000000000, ?next = 48, ?product = 12413915592536072670862289047373375038521486354677760000000000

- factorial(47, 258623241511168180642964355153611979969197632389120000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 48 = 47 + 1
- 48 \<= 100
- ?before must be a number
- 12413915592536072670862289047373375038521486354677760000000000 = 258623241511168180642964355153611979969197632389120000000000 \* 48

### factorial(47, 258623241511168180642964355153611979969197632389120000000000)

Clause 9, line 29:

?n = 46, ?before = 5502622159812088949850305428800254892961651752960000000000, ?next = 47, ?product = 258623241511168180642964355153611979969197632389120000000000

- factorial(46, 5502622159812088949850305428800254892961651752960000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 47 = 46 + 1
- 47 \<= 100
- ?before must be a number
- 258623241511168180642964355153611979969197632389120000000000 = 5502622159812088949850305428800254892961651752960000000000 \* 47

### factorial(46, 5502622159812088949850305428800254892961651752960000000000)

Clause 9, line 29:

?n = 45, ?before = 119622220865480194561963161495657715064383733760000000000, ?next = 46, ?product = 5502622159812088949850305428800254892961651752960000000000

- factorial(45, 119622220865480194561963161495657715064383733760000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 46 = 45 + 1
- 46 \<= 100
- ?before must be a number
- 5502622159812088949850305428800254892961651752960000000000 = 119622220865480194561963161495657715064383733760000000000 \* 46

### factorial(45, 119622220865480194561963161495657715064383733760000000000)

Clause 9, line 29:

?n = 44, ?before = 2658271574788448768043625811014615890319638528000000000, ?next = 45, ?product = 119622220865480194561963161495657715064383733760000000000

- factorial(44, 2658271574788448768043625811014615890319638528000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 45 = 44 + 1
- 45 \<= 100
- ?before must be a number
- 119622220865480194561963161495657715064383733760000000000 = 2658271574788448768043625811014615890319638528000000000 \* 45

### factorial(44, 2658271574788448768043625811014615890319638528000000000)

Clause 9, line 29:

?n = 43, ?before = 60415263063373835637355132068513997507264512000000000, ?next = 44, ?product = 2658271574788448768043625811014615890319638528000000000

- factorial(43, 60415263063373835637355132068513997507264512000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 44 = 43 + 1
- 44 \<= 100
- ?before must be a number
- 2658271574788448768043625811014615890319638528000000000 = 60415263063373835637355132068513997507264512000000000 \* 44

### factorial(43, 60415263063373835637355132068513997507264512000000000)

Clause 9, line 29:

?n = 42, ?before = 1405006117752879898543142606244511569936384000000000, ?next = 43, ?product = 60415263063373835637355132068513997507264512000000000

- factorial(42, 1405006117752879898543142606244511569936384000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 43 = 42 + 1
- 43 \<= 100
- ?before must be a number
- 60415263063373835637355132068513997507264512000000000 = 1405006117752879898543142606244511569936384000000000 \* 43

### factorial(42, 1405006117752879898543142606244511569936384000000000)

Clause 9, line 29:

?n = 41, ?before = 33452526613163807108170062053440751665152000000000, ?next = 42, ?product = 1405006117752879898543142606244511569936384000000000

- factorial(41, 33452526613163807108170062053440751665152000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 42 = 41 + 1
- 42 \<= 100
- ?before must be a number
- 1405006117752879898543142606244511569936384000000000 = 33452526613163807108170062053440751665152000000000 \* 42

### factorial(41, 33452526613163807108170062053440751665152000000000)

Clause 9, line 29:

?n = 40, ?before = 815915283247897734345611269596115894272000000000, ?next = 41, ?product = 33452526613163807108170062053440751665152000000000

- factorial(40, 815915283247897734345611269596115894272000000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 41 = 40 + 1
- 41 \<= 100
- ?before must be a number
- 33452526613163807108170062053440751665152000000000 = 815915283247897734345611269596115894272000000000 \* 41

### factorial(40, 815915283247897734345611269596115894272000000000)

Clause 9, line 29:

?n = 39, ?before = 20397882081197443358640281739902897356800000000, ?next = 40, ?product = 815915283247897734345611269596115894272000000000

- factorial(39, 20397882081197443358640281739902897356800000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 40 = 39 + 1
- 40 \<= 100
- ?before must be a number
- 815915283247897734345611269596115894272000000000 = 20397882081197443358640281739902897356800000000 \* 40

### factorial(39, 20397882081197443358640281739902897356800000000)

Clause 9, line 29:

?n = 38, ?before = 523022617466601111760007224100074291200000000, ?next = 39, ?product = 20397882081197443358640281739902897356800000000

- factorial(38, 523022617466601111760007224100074291200000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 39 = 38 + 1
- 39 \<= 100
- ?before must be a number
- 20397882081197443358640281739902897356800000000 = 523022617466601111760007224100074291200000000 \* 39

### factorial(38, 523022617466601111760007224100074291200000000)

Clause 9, line 29:

?n = 37, ?before = 13763753091226345046315979581580902400000000, ?next = 38, ?product = 523022617466601111760007224100074291200000000

- factorial(37, 13763753091226345046315979581580902400000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 38 = 37 + 1
- 38 \<= 100
- ?before must be a number
- 523022617466601111760007224100074291200000000 = 13763753091226345046315979581580902400000000 \* 38

### factorial(37, 13763753091226345046315979581580902400000000)

Clause 9, line 29:

?n = 36, ?before = 371993326789901217467999448150835200000000, ?next = 37, ?product = 13763753091226345046315979581580902400000000

- factorial(36, 371993326789901217467999448150835200000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 37 = 36 + 1
- 37 \<= 100
- ?before must be a number
- 13763753091226345046315979581580902400000000 = 371993326789901217467999448150835200000000 \* 37

### factorial(36, 371993326789901217467999448150835200000000)

Clause 9, line 29:

?n = 35, ?before = 10333147966386144929666651337523200000000, ?next = 36, ?product = 371993326789901217467999448150835200000000

- factorial(35, 10333147966386144929666651337523200000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 36 = 35 + 1
- 36 \<= 100
- ?before must be a number
- 371993326789901217467999448150835200000000 = 10333147966386144929666651337523200000000 \* 36

### factorial(35, 10333147966386144929666651337523200000000)

Clause 9, line 29:

?n = 34, ?before = 295232799039604140847618609643520000000, ?next = 35, ?product = 10333147966386144929666651337523200000000

- factorial(34, 295232799039604140847618609643520000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 35 = 34 + 1
- 35 \<= 100
- ?before must be a number
- 10333147966386144929666651337523200000000 = 295232799039604140847618609643520000000 \* 35

### factorial(34, 295232799039604140847618609643520000000)

Clause 9, line 29:

?n = 33, ?before = 8683317618811886495518194401280000000, ?next = 34, ?product = 295232799039604140847618609643520000000

- factorial(33, 8683317618811886495518194401280000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 34 = 33 + 1
- 34 \<= 100
- ?before must be a number
- 295232799039604140847618609643520000000 = 8683317618811886495518194401280000000 \* 34

### factorial(33, 8683317618811886495518194401280000000)

Clause 9, line 29:

?n = 32, ?before = 263130836933693530167218012160000000, ?next = 33, ?product = 8683317618811886495518194401280000000

- factorial(32, 263130836933693530167218012160000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 33 = 32 + 1
- 33 \<= 100
- ?before must be a number
- 8683317618811886495518194401280000000 = 263130836933693530167218012160000000 \* 33

### factorial(32, 263130836933693530167218012160000000)

Clause 9, line 29:

?n = 31, ?before = 8222838654177922817725562880000000, ?next = 32, ?product = 263130836933693530167218012160000000

- factorial(31, 8222838654177922817725562880000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 32 = 31 + 1
- 32 \<= 100
- ?before must be a number
- 263130836933693530167218012160000000 = 8222838654177922817725562880000000 \* 32

### factorial(31, 8222838654177922817725562880000000)

Clause 9, line 29:

?n = 30, ?before = 265252859812191058636308480000000, ?next = 31, ?product = 8222838654177922817725562880000000

- factorial(30, 265252859812191058636308480000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 31 = 30 + 1
- 31 \<= 100
- ?before must be a number
- 8222838654177922817725562880000000 = 265252859812191058636308480000000 \* 31

### factorial(30, 265252859812191058636308480000000)

Clause 9, line 29:

?n = 29, ?before = 8841761993739701954543616000000, ?next = 30, ?product = 265252859812191058636308480000000

- factorial(29, 8841761993739701954543616000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 30 = 29 + 1
- 30 \<= 100
- ?before must be a number
- 265252859812191058636308480000000 = 8841761993739701954543616000000 \* 30

### factorial(29, 8841761993739701954543616000000)

Clause 9, line 29:

?n = 28, ?before = 304888344611713860501504000000, ?next = 29, ?product = 8841761993739701954543616000000

- factorial(28, 304888344611713860501504000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 29 = 28 + 1
- 29 \<= 100
- ?before must be a number
- 8841761993739701954543616000000 = 304888344611713860501504000000 \* 29

### factorial(28, 304888344611713860501504000000)

Clause 9, line 29:

?n = 27, ?before = 10888869450418352160768000000, ?next = 28, ?product = 304888344611713860501504000000

- factorial(27, 10888869450418352160768000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 28 = 27 + 1
- 28 \<= 100
- ?before must be a number
- 304888344611713860501504000000 = 10888869450418352160768000000 \* 28

### factorial(27, 10888869450418352160768000000)

Clause 9, line 29:

?n = 26, ?before = 403291461126605635584000000, ?next = 27, ?product = 10888869450418352160768000000

- factorial(26, 403291461126605635584000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 27 = 26 + 1
- 27 \<= 100
- ?before must be a number
- 10888869450418352160768000000 = 403291461126605635584000000 \* 27

### factorial(26, 403291461126605635584000000)

Clause 9, line 29:

?n = 25, ?before = 15511210043330985984000000, ?next = 26, ?product = 403291461126605635584000000

- factorial(25, 15511210043330985984000000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 26 = 25 + 1
- 26 \<= 100
- ?before must be a number
- 403291461126605635584000000 = 15511210043330985984000000 \* 26

### factorial(25, 15511210043330985984000000)

Clause 9, line 29:

?n = 24, ?before = 620448401733239439360000, ?next = 25, ?product = 15511210043330985984000000

- factorial(24, 620448401733239439360000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 25 = 24 + 1
- 25 \<= 100
- ?before must be a number
- 15511210043330985984000000 = 620448401733239439360000 \* 25

### question 2(319770)

Clause 17, line 77:

?ways = 319770

- together(319770)

### together(319770)

Clause 13, line 65:

?some = ?A, ?students = ?B, ?teachers = ?C, `List0` = \[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], ?ways = 319770

- every ?A for split(?B, ?C, ?A), ?some must be a number: \[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\]
- 319770 = sum(\[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\])

### 319770 = sum(\[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\])

Clause 212:

`L` = \[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], `N` = 319770

- md:added(\[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], 0, none, 319770)

### split(0, 8, 45)

Clause 12, line 55:

?s = 12, ?t = 10, ?places = 8, ?students = 0, ?a = 1, ?teachers = 8, ?b = 45, ?ways = 45

- group(students, 12)
- group(teachers, 10)
- places(8)
- choose(12, 0, 1)
- choose(10, 8, 45)
- ?teachers must be a number
- ?places must be a number
- ?students must be a number
- 8 = 8 - 0
- ?a must be a number
- ?b must be a number
- 45 = 1 \* 45

### split(1, 7, 1440)

Clause 12, line 55:

?s = 12, ?t = 10, ?places = 8, ?students = 1, ?a = 12, ?teachers = 7, ?b = 120, ?ways = 1440

- group(students, 12)
- group(teachers, 10)
- places(8)
- choose(12, 1, 12)
- choose(10, 7, 120)
- ?teachers must be a number
- ?places must be a number
- ?students must be a number
- 7 = 8 - 1
- ?a must be a number
- ?b must be a number
- 1440 = 12 \* 120

### split(2, 6, 13860)

Clause 12, line 55:

?s = 12, ?t = 10, ?places = 8, ?students = 2, ?a = 66, ?teachers = 6, ?b = 210, ?ways = 13860

- group(students, 12)
- group(teachers, 10)
- places(8)
- choose(12, 2, 66)
- choose(10, 6, 210)
- ?teachers must be a number
- ?places must be a number
- ?students must be a number
- 6 = 8 - 2
- ?a must be a number
- ?b must be a number
- 13860 = 66 \* 210

### split(3, 5, 55440)

Clause 12, line 55:

?s = 12, ?t = 10, ?places = 8, ?students = 3, ?a = 220, ?teachers = 5, ?b = 252, ?ways = 55440

- group(students, 12)
- group(teachers, 10)
- places(8)
- choose(12, 3, 220)
- choose(10, 5, 252)
- ?teachers must be a number
- ?places must be a number
- ?students must be a number
- 5 = 8 - 3
- ?a must be a number
- ?b must be a number
- 55440 = 220 \* 252

### split(4, 4, 103950)

Clause 12, line 55:

?s = 12, ?t = 10, ?places = 8, ?students = 4, ?a = 495, ?teachers = 4, ?b = 210, ?ways = 103950

- group(students, 12)
- group(teachers, 10)
- places(8)
- choose(12, 4, 495)
- choose(10, 4, 210)
- ?teachers must be a number
- ?places must be a number
- ?students must be a number
- 4 = 8 - 4
- ?a must be a number
- ?b must be a number
- 103950 = 495 \* 210

### split(5, 3, 95040)

Clause 12, line 55:

?s = 12, ?t = 10, ?places = 8, ?students = 5, ?a = 792, ?teachers = 3, ?b = 120, ?ways = 95040

- group(students, 12)
- group(teachers, 10)
- places(8)
- choose(12, 5, 792)
- choose(10, 3, 120)
- ?teachers must be a number
- ?places must be a number
- ?students must be a number
- 3 = 8 - 5
- ?a must be a number
- ?b must be a number
- 95040 = 792 \* 120

### split(6, 2, 41580)

Clause 12, line 55:

?s = 12, ?t = 10, ?places = 8, ?students = 6, ?a = 924, ?teachers = 2, ?b = 45, ?ways = 41580

- group(students, 12)
- group(teachers, 10)
- places(8)
- choose(12, 6, 924)
- choose(10, 2, 45)
- ?teachers must be a number
- ?places must be a number
- ?students must be a number
- 2 = 8 - 6
- ?a must be a number
- ?b must be a number
- 41580 = 924 \* 45

### split(7, 1, 7920)

Clause 12, line 55:

?s = 12, ?t = 10, ?places = 8, ?students = 7, ?a = 792, ?teachers = 1, ?b = 10, ?ways = 7920

- group(students, 12)
- group(teachers, 10)
- places(8)
- choose(12, 7, 792)
- choose(10, 1, 10)
- ?teachers must be a number
- ?places must be a number
- ?students must be a number
- 1 = 8 - 7
- ?a must be a number
- ?b must be a number
- 7920 = 792 \* 10

### split(8, 0, 495)

Clause 12, line 55:

?s = 12, ?t = 10, ?places = 8, ?students = 8, ?a = 495, ?teachers = 0, ?b = 1, ?ways = 495

- group(students, 12)
- group(teachers, 10)
- places(8)
- choose(12, 8, 495)
- choose(10, 0, 1)
- ?teachers must be a number
- ?places must be a number
- ?students must be a number
- 0 = 8 - 8
- ?a must be a number
- ?b must be a number
- 495 = 495 \* 1

### question 3(2704156)

Clause 19, line 78:

?ways = 2704156

- choose(24, 12, 2704156)

### question 4(100891344545564193334812497256)

Clause 21, line 79:

?ways = 100891344545564193334812497256

- choose(100, 50, 100891344545564193334812497256)

### question 5(12, 4096)

Clause 23, line 80:

?n = 12, ?sum = 4096

- row\_sum(12, 4096)

### row\_sum(12, 4096)

Clause 14, line 69:

?n = 12, ?ways = ?D, ?k = ?E, `List0` = \[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], ?sum = 4096

- row(12)
- every ?D for choose(12, ?E, ?D), ?ways must be a number: \[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\]
- 4096 = sum(\[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\])

### 4096 = sum(\[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\])

Clause 212:

`L` = \[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], `N` = 4096

- md:added(\[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 0, none, 4096)

### check 1 holds(319770)

Clause 25, line 86:

?ways = 319770

- together(319770)
- choose(22, 8, 319770)

### check 2 holds(12, 4096)

Clause 29, line 92:

?n = 12, ?sum = 4096

- row\_sum(12, 4096)
- ?sum must be a number
- ?n must be a number
- 4096 = 2 ^ 12

## Derived facts

### question 1(?F)

- question 1(319770)

### choose(?F, ?G, ?H)

- choose(10, 0, 1)
- choose(10, 1, 10)
- choose(10, 2, 45)
- choose(10, 3, 120)
- choose(10, 4, 210)
- choose(10, 5, 252)
- choose(10, 6, 210)
- choose(10, 7, 120)
- choose(10, 8, 45)
- choose(10, 9, 10)
- choose(10, 10, 1)
- choose(12, 0, 1)
- choose(12, 1, 12)
- choose(12, 2, 66)
- choose(12, 3, 220)
- choose(12, 4, 495)
- choose(12, 5, 792)
- choose(12, 6, 924)
- choose(12, 7, 792)
- choose(12, 8, 495)
- choose(12, 9, 220)
- choose(12, 10, 66)
- choose(12, 11, 12)
- choose(12, 12, 1)
- choose(22, 8, 319770)
- choose(24, 12, 2704156)
- choose(100, 50, 100891344545564193334812497256)

### asked(?F, ?G)

- asked(12, 0)
- asked(12, 1)
- asked(10, 0)
- asked(10, 1)
- asked(12, 2)
- asked(10, 2)
- asked(12, 3)
- asked(10, 3)
- asked(12, 4)
- asked(10, 4)
- asked(12, 5)
- asked(10, 5)
- asked(12, 6)
- asked(10, 6)
- asked(12, 7)
- asked(10, 7)
- asked(12, 8)
- asked(10, 8)
- asked(12, 9)
- asked(10, 9)
- asked(12, 10)
- asked(10, 10)
- asked(12, 11)
- asked(12, 12)

### factorial(?F, ?G)

- factorial(0, 1)
- factorial(1, 1)
- factorial(2, 2)
- factorial(3, 6)
- factorial(4, 24)
- factorial(5, 120)
- factorial(6, 720)
- factorial(7, 5040)
- factorial(8, 40320)
- factorial(9, 362880)
- factorial(10, 3628800)
- factorial(11, 39916800)
- factorial(12, 479001600)
- factorial(13, 6227020800)
- factorial(14, 87178291200)
- factorial(15, 1307674368000)
- factorial(16, 20922789888000)
- factorial(17, 355687428096000)
- factorial(18, 6402373705728000)
- factorial(19, 121645100408832000)
- factorial(20, 2432902008176640000)
- factorial(21, 51090942171709440000)
- factorial(22, 1124000727777607680000)
- factorial(23, 25852016738884976640000)
- factorial(24, 620448401733239439360000)
- factorial(25, 15511210043330985984000000)
- factorial(26, 403291461126605635584000000)
- factorial(27, 10888869450418352160768000000)
- factorial(28, 304888344611713860501504000000)
- factorial(29, 8841761993739701954543616000000)
- factorial(30, 265252859812191058636308480000000)
- factorial(31, 8222838654177922817725562880000000)
- factorial(32, 263130836933693530167218012160000000)
- factorial(33, 8683317618811886495518194401280000000)
- factorial(34, 295232799039604140847618609643520000000)
- factorial(35, 10333147966386144929666651337523200000000)
- factorial(36, 371993326789901217467999448150835200000000)
- factorial(37, 13763753091226345046315979581580902400000000)
- factorial(38, 523022617466601111760007224100074291200000000)
- factorial(39, 20397882081197443358640281739902897356800000000)
- factorial(40, 815915283247897734345611269596115894272000000000)
- factorial(41, 33452526613163807108170062053440751665152000000000)
- factorial(42, 1405006117752879898543142606244511569936384000000000)
- factorial(43, 60415263063373835637355132068513997507264512000000000)
- factorial(44, 2658271574788448768043625811014615890319638528000000000)
- factorial(45, 119622220865480194561963161495657715064383733760000000000)
- factorial(46, 5502622159812088949850305428800254892961651752960000000000)
- factorial(47, 258623241511168180642964355153611979969197632389120000000000)
- factorial(48, 12413915592536072670862289047373375038521486354677760000000000)
- factorial(49, 608281864034267560872252163321295376887552831379210240000000000)
- factorial(50, 30414093201713378043612608166064768844377641568960512000000000000)
- factorial(51, 1551118753287382280224243016469303211063259720016986112000000000000)
- factorial(52, 80658175170943878571660636856403766975289505440883277824000000000000)
- factorial(53, 4274883284060025564298013753389399649690343788366813724672000000000000)
- factorial(54, 230843697339241380472092742683027581083278564571807941132288000000000000)
- factorial(55, 12696403353658275925965100847566516959580321051449436762275840000000000000)
- factorial(56, 710998587804863451854045647463724949736497978881168458687447040000000000000)
- factorial(57, 40526919504877216755680601905432322134980384796226602145184481280000000000000)
- factorial(58, 2350561331282878571829474910515074683828862318181142924420699914240000000000000)
- factorial(59, 138683118545689835737939019720389406345902876772687432540821294940160000000000000)
- factorial(60, 8320987112741390144276341183223364380754172606361245952449277696409600000000000000)
- factorial(61, 507580213877224798800856812176625227226004528988036003099405939480985600000000000000)
- factorial(62, 31469973260387937525653122354950764088012280797258232192163168247821107200000000000000)
- factorial(63, 1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000)
- factorial(64, 126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000)
- factorial(65, 8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000)
- factorial(66, 544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000)
- factorial(67, 36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000)
- factorial(68, 2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000)
- factorial(69, 171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000)
- factorial(70, 11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000)
- factorial(71, 850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000)
- factorial(72, 61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000)
- factorial(73, 4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000)
- factorial(74, 330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000)
- factorial(75, 24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000)
- factorial(76, 1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000)
- factorial(77, 145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000)
- factorial(78, 11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000)
- factorial(79, 894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000)
- factorial(80, 71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000)
- factorial(81, 5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000)
- factorial(82, 475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000)
- factorial(83, 39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000)
- factorial(84, 3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000)
- factorial(85, 281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000)
- factorial(86, 24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000)
- factorial(87, 2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000)
- factorial(88, 185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000)
- factorial(89, 16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000)
- factorial(90, 1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000)
- factorial(91, 135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000)
- factorial(92, 12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000)
- factorial(93, 1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000)
- factorial(94, 108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000)
- factorial(95, 10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000)
- factorial(96, 991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000)
- factorial(97, 96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000)
- factorial(98, 9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000)
- factorial(99, 933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000)
- factorial(100, 93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000)

### question 2(?F)

- question 2(319770)

### together(?F)

- together(319770)

### split(?F, ?G, ?H)

- split(0, 8, 45)
- split(1, 7, 1440)
- split(2, 6, 13860)
- split(3, 5, 55440)
- split(4, 4, 103950)
- split(5, 3, 95040)
- split(6, 2, 41580)
- split(7, 1, 7920)
- split(8, 0, 495)

### question 3(?F)

- question 3(2704156)

### question 4(?F)

- question 4(100891344545564193334812497256)

### question 5(?F, ?G)

- question 5(12, 4096)

### row\_sum(?F, ?G)

- row\_sum(12, 4096)

### check 1 holds(?F)

- check 1 holds(319770)

### check 1 fails(?F)

No answers.

### check 2 holds(?F, ?G)

- check 2 holds(12, 4096)

### check 2 fails(?F, ?G)

No answers.

## Calls

### question 1(?A)

- question 1(319770)

### choose(22, 8, ?B)

- choose(22, 8, 319770)

### asked(?C, ?D)

- asked(12, 0)
- asked(12, 1)
- asked(10, 0)
- asked(10, 1)
- asked(12, 2)
- asked(10, 2)
- asked(12, 3)
- asked(10, 3)
- asked(12, 4)
- asked(10, 4)
- asked(12, 5)
- asked(10, 5)
- asked(12, 6)
- asked(10, 6)
- asked(12, 7)
- asked(10, 7)
- asked(12, 8)
- asked(10, 8)
- asked(12, 9)
- asked(10, 9)
- asked(12, 10)
- asked(10, 10)
- asked(12, 11)
- asked(12, 12)
- asked(24, 12)
- asked(100, 50)
- asked(22, 8)

### factorial(12, ?E)

- factorial(12, 479001600)

### factorial(0, ?F)

- factorial(0, 1)

### factorial(?G, ?H)

- factorial(0, 1)
- factorial(1, 1)
- factorial(2, 2)
- factorial(3, 6)
- factorial(4, 24)
- factorial(5, 120)
- factorial(6, 720)
- factorial(7, 5040)
- factorial(8, 40320)
- factorial(9, 362880)
- factorial(10, 3628800)
- factorial(11, 39916800)
- factorial(12, 479001600)
- factorial(13, 6227020800)
- factorial(14, 87178291200)
- factorial(15, 1307674368000)
- factorial(16, 20922789888000)
- factorial(17, 355687428096000)
- factorial(18, 6402373705728000)
- factorial(19, 121645100408832000)
- factorial(20, 2432902008176640000)
- factorial(21, 51090942171709440000)
- factorial(22, 1124000727777607680000)
- factorial(23, 25852016738884976640000)
- factorial(24, 620448401733239439360000)
- factorial(25, 15511210043330985984000000)
- factorial(26, 403291461126605635584000000)
- factorial(27, 10888869450418352160768000000)
- factorial(28, 304888344611713860501504000000)
- factorial(29, 8841761993739701954543616000000)
- factorial(30, 265252859812191058636308480000000)
- factorial(31, 8222838654177922817725562880000000)
- factorial(32, 263130836933693530167218012160000000)
- factorial(33, 8683317618811886495518194401280000000)
- factorial(34, 295232799039604140847618609643520000000)
- factorial(35, 10333147966386144929666651337523200000000)
- factorial(36, 371993326789901217467999448150835200000000)
- factorial(37, 13763753091226345046315979581580902400000000)
- factorial(38, 523022617466601111760007224100074291200000000)
- factorial(39, 20397882081197443358640281739902897356800000000)
- factorial(40, 815915283247897734345611269596115894272000000000)
- factorial(41, 33452526613163807108170062053440751665152000000000)
- factorial(42, 1405006117752879898543142606244511569936384000000000)
- factorial(43, 60415263063373835637355132068513997507264512000000000)
- factorial(44, 2658271574788448768043625811014615890319638528000000000)
- factorial(45, 119622220865480194561963161495657715064383733760000000000)
- factorial(46, 5502622159812088949850305428800254892961651752960000000000)
- factorial(47, 258623241511168180642964355153611979969197632389120000000000)
- factorial(48, 12413915592536072670862289047373375038521486354677760000000000)
- factorial(49, 608281864034267560872252163321295376887552831379210240000000000)
- factorial(50, 30414093201713378043612608166064768844377641568960512000000000000)
- factorial(51, 1551118753287382280224243016469303211063259720016986112000000000000)
- factorial(52, 80658175170943878571660636856403766975289505440883277824000000000000)
- factorial(53, 4274883284060025564298013753389399649690343788366813724672000000000000)
- factorial(54, 230843697339241380472092742683027581083278564571807941132288000000000000)
- factorial(55, 12696403353658275925965100847566516959580321051449436762275840000000000000)
- factorial(56, 710998587804863451854045647463724949736497978881168458687447040000000000000)
- factorial(57, 40526919504877216755680601905432322134980384796226602145184481280000000000000)
- factorial(58, 2350561331282878571829474910515074683828862318181142924420699914240000000000000)
- factorial(59, 138683118545689835737939019720389406345902876772687432540821294940160000000000000)
- factorial(60, 8320987112741390144276341183223364380754172606361245952449277696409600000000000000)
- factorial(61, 507580213877224798800856812176625227226004528988036003099405939480985600000000000000)
- factorial(62, 31469973260387937525653122354950764088012280797258232192163168247821107200000000000000)
- factorial(63, 1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000)
- factorial(64, 126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000)
- factorial(65, 8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000)
- factorial(66, 544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000)
- factorial(67, 36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000)
- factorial(68, 2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000)
- factorial(69, 171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000)
- factorial(70, 11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000)
- factorial(71, 850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000)
- factorial(72, 61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000)
- factorial(73, 4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000)
- factorial(74, 330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000)
- factorial(75, 24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000)
- factorial(76, 1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000)
- factorial(77, 145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000)
- factorial(78, 11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000)
- factorial(79, 894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000)
- factorial(80, 71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000)
- factorial(81, 5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000)
- factorial(82, 475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000)
- factorial(83, 39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000)
- factorial(84, 3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000)
- factorial(85, 281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000)
- factorial(86, 24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000)
- factorial(87, 2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000)
- factorial(88, 185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000)
- factorial(89, 16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000)
- factorial(90, 1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000)
- factorial(91, 135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000)
- factorial(92, 12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000)
- factorial(93, 1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000)
- factorial(94, 108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000)
- factorial(95, 10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000)
- factorial(96, 991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000)
- factorial(97, 96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000)
- factorial(98, 9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000)
- factorial(99, 933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000)
- factorial(100, 93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000)

### md:number(0)

Yes.

### md:number(12)

Yes.

### md:compare(eq, 0, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:eval(md:native(`sub(12, 0)`, \[12, 0\]), ?I)

- md:eval(md:native(`sub(12, 0)`, \[12, 0\]), 12)

### md:all\_native(\[12, 0\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(0, 12, ?J)

- md:order(0, 12, "\<")

### md:srl\_compare(0, 12, ?K)

- md:srl\_compare(0, 12, "\<")

### md:number(1)

Yes.

### md:compare(eq, 1, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(1, 12, ?L)

- md:order(1, 12, "\<")

### md:srl\_compare(1, 12, ?M)

- md:srl\_compare(1, 12, "\<")

### md:number(2)

Yes.

### md:compare(eq, 2, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(2, 12, ?N)

- md:order(2, 12, "\<")

### md:srl\_compare(2, 12, ?O)

- md:srl\_compare(2, 12, "\<")

### md:number(3)

Yes.

### md:compare(eq, 3, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(3, 12, ?P)

- md:order(3, 12, "\<")

### md:srl\_compare(3, 12, ?Q)

- md:srl\_compare(3, 12, "\<")

### md:number(4)

Yes.

### md:compare(eq, 4, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(4, 12, ?R)

- md:order(4, 12, "\<")

### md:srl\_compare(4, 12, ?S)

- md:srl\_compare(4, 12, "\<")

### md:number(5)

Yes.

### md:compare(eq, 5, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(5, 12, ?T)

- md:order(5, 12, "\<")

### md:srl\_compare(5, 12, ?U)

- md:srl\_compare(5, 12, "\<")

### md:number(6)

Yes.

### md:compare(eq, 6, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(6, 12, ?V)

- md:order(6, 12, "\<")

### md:srl\_compare(6, 12, ?W)

- md:srl\_compare(6, 12, "\<")

### md:number(7)

Yes.

### md:compare(eq, 7, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(7, 12, ?X)

- md:order(7, 12, "\<")

### md:srl\_compare(7, 12, ?Y)

- md:srl\_compare(7, 12, "\<")

### md:number(8)

Yes.

### md:compare(eq, 8, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(8, 12, ?Z)

- md:order(8, 12, "\<")

### md:srl\_compare(8, 12, ?A1)

- md:srl\_compare(8, 12, "\<")

### md:number(9)

Yes.

### md:compare(eq, 9, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(9, 12, ?B1)

- md:order(9, 12, "\<")

### md:srl\_compare(9, 12, ?C1)

- md:srl\_compare(9, 12, "\<")

### md:number(10)

Yes.

### md:compare(eq, 10, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(10, 12, ?D1)

- md:order(10, 12, "\<")

### md:srl\_compare(10, 12, ?E1)

- md:srl\_compare(10, 12, "\<")

### md:number(11)

Yes.

### md:compare(eq, 11, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(11, 12, ?F1)

- md:order(11, 12, "\<")

### md:srl\_compare(11, 12, ?G1)

- md:srl\_compare(11, 12, "\<")

### md:compare(eq, 12, md:native(`sub(12, 0)`, \[12, 0\]))

Yes.

### md:order(12, 12, ?H1)

- md:order(12, 12, "=")

### md:srl\_compare(12, 12, ?I1)

- md:srl\_compare(12, 12, "=")

### md:number(479001600)

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(1, 479001600), [1, 479001600]))`)

- md:is(1, `div(479001600, struct('md:native', mul(1, 479001600), [1, 479001600]))`)

### md:eval(`div(479001600, struct('md:native', mul(1, 479001600), [1, 479001600]))`, ?K1)

- md:eval(`div(479001600, struct('md:native', mul(1, 479001600), [1, 479001600]))`, 1)

### md:eval\_args(\[479001600, md:native(`mul(1, 479001600)`, \[1, 479001600\])\], ?L1)

- md:eval\_args(\[479001600, md:native(`mul(1, 479001600)`, \[1, 479001600\])\], \[479001600, 479001600\])

### md:eval(md:native(`mul(1, 479001600)`, \[1, 479001600\]), ?M1)

- md:eval(md:native(`mul(1, 479001600)`, \[1, 479001600\]), 479001600)

### md:all\_native(\[1, 479001600\])

Yes.

### md:apply(div, \[479001600, 479001600\], ?N1)

- md:apply(div, \[479001600, 479001600\], 1)

### md:calculate(div, \[479001600, 479001600\], ?O1)

- md:calculate(div, \[479001600, 479001600\], 1)

### md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(479001600, 0)`, `decimal(P1, Q1)`)

- md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(479001600, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_places(1, 1, ?R1)

- md:srl\_decimal\_places(1, 1, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?S1, ?T1)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?U1, ?V1)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?W1, ?X1)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?Y1, ?Z1)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 1, 1, 0, 0, ?A2)

- md:srl\_decimal\_precision(1, 1, 1, 0, 0, 0)

### md:srl\_decimal\_round(1, 0, 1, ?B2)

- md:srl\_decimal\_round(1, 0, 1, 1)

### md:srl\_decimal\_round\_(-1, 1, ?C2)

- md:srl\_decimal\_round\_(-1, 1, 1)

### md:srl\_decimal\_quotient\_sign(479001600, 479001600, 1, ?D2)

- md:srl\_decimal\_quotient\_sign(479001600, 479001600, 1, 1)

### md:srl\_float\_operand(`decimal(479001600, 0)`)

No.

### md:shortest(1, 0, ?E2)

- md:shortest(1, 0, 1)

### md:number(13)

Yes.

### md:compare(eq, 13, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(13, 12, ?F2)

- md:order(13, 12, "\>")

### md:srl\_compare(13, 12, ?G2)

- md:srl\_compare(13, 12, "\>")

### md:number(14)

Yes.

### md:compare(eq, 14, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(14, 12, ?H2)

- md:order(14, 12, "\>")

### md:srl\_compare(14, 12, ?I2)

- md:srl\_compare(14, 12, "\>")

### md:number(15)

Yes.

### md:compare(eq, 15, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(15, 12, ?J2)

- md:order(15, 12, "\>")

### md:srl\_compare(15, 12, ?K2)

- md:srl\_compare(15, 12, "\>")

### md:number(16)

Yes.

### md:compare(eq, 16, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(16, 12, ?L2)

- md:order(16, 12, "\>")

### md:srl\_compare(16, 12, ?M2)

- md:srl\_compare(16, 12, "\>")

### md:number(17)

Yes.

### md:compare(eq, 17, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(17, 12, ?N2)

- md:order(17, 12, "\>")

### md:srl\_compare(17, 12, ?O2)

- md:srl\_compare(17, 12, "\>")

### md:number(18)

Yes.

### md:compare(eq, 18, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(18, 12, ?P2)

- md:order(18, 12, "\>")

### md:srl\_compare(18, 12, ?Q2)

- md:srl\_compare(18, 12, "\>")

### md:number(19)

Yes.

### md:compare(eq, 19, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(19, 12, ?R2)

- md:order(19, 12, "\>")

### md:srl\_compare(19, 12, ?S2)

- md:srl\_compare(19, 12, "\>")

### md:number(20)

Yes.

### md:compare(eq, 20, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(20, 12, ?T2)

- md:order(20, 12, "\>")

### md:srl\_compare(20, 12, ?U2)

- md:srl\_compare(20, 12, "\>")

### md:number(21)

Yes.

### md:compare(eq, 21, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(21, 12, ?V2)

- md:order(21, 12, "\>")

### md:srl\_compare(21, 12, ?W2)

- md:srl\_compare(21, 12, "\>")

### md:number(22)

Yes.

### md:compare(eq, 22, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(22, 12, ?X2)

- md:order(22, 12, "\>")

### md:srl\_compare(22, 12, ?Y2)

- md:srl\_compare(22, 12, "\>")

### md:number(23)

Yes.

### md:compare(eq, 23, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(23, 12, ?Z2)

- md:order(23, 12, "\>")

### md:srl\_compare(23, 12, ?A3)

- md:srl\_compare(23, 12, "\>")

### md:number(24)

Yes.

### md:compare(eq, 24, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(24, 12, ?B3)

- md:order(24, 12, "\>")

### md:srl\_compare(24, 12, ?C3)

- md:srl\_compare(24, 12, "\>")

### md:number(25)

Yes.

### md:compare(eq, 25, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(25, 12, ?D3)

- md:order(25, 12, "\>")

### md:srl\_compare(25, 12, ?E3)

- md:srl\_compare(25, 12, "\>")

### md:number(26)

Yes.

### md:compare(eq, 26, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(26, 12, ?F3)

- md:order(26, 12, "\>")

### md:srl\_compare(26, 12, ?G3)

- md:srl\_compare(26, 12, "\>")

### md:number(27)

Yes.

### md:compare(eq, 27, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(27, 12, ?H3)

- md:order(27, 12, "\>")

### md:srl\_compare(27, 12, ?I3)

- md:srl\_compare(27, 12, "\>")

### md:number(28)

Yes.

### md:compare(eq, 28, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(28, 12, ?J3)

- md:order(28, 12, "\>")

### md:srl\_compare(28, 12, ?K3)

- md:srl\_compare(28, 12, "\>")

### md:number(29)

Yes.

### md:compare(eq, 29, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(29, 12, ?L3)

- md:order(29, 12, "\>")

### md:srl\_compare(29, 12, ?M3)

- md:srl\_compare(29, 12, "\>")

### md:number(30)

Yes.

### md:compare(eq, 30, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(30, 12, ?N3)

- md:order(30, 12, "\>")

### md:srl\_compare(30, 12, ?O3)

- md:srl\_compare(30, 12, "\>")

### md:number(31)

Yes.

### md:compare(eq, 31, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(31, 12, ?P3)

- md:order(31, 12, "\>")

### md:srl\_compare(31, 12, ?Q3)

- md:srl\_compare(31, 12, "\>")

### md:number(32)

Yes.

### md:compare(eq, 32, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(32, 12, ?R3)

- md:order(32, 12, "\>")

### md:srl\_compare(32, 12, ?S3)

- md:srl\_compare(32, 12, "\>")

### md:number(33)

Yes.

### md:compare(eq, 33, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(33, 12, ?T3)

- md:order(33, 12, "\>")

### md:srl\_compare(33, 12, ?U3)

- md:srl\_compare(33, 12, "\>")

### md:number(34)

Yes.

### md:compare(eq, 34, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(34, 12, ?V3)

- md:order(34, 12, "\>")

### md:srl\_compare(34, 12, ?W3)

- md:srl\_compare(34, 12, "\>")

### md:number(35)

Yes.

### md:compare(eq, 35, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(35, 12, ?X3)

- md:order(35, 12, "\>")

### md:srl\_compare(35, 12, ?Y3)

- md:srl\_compare(35, 12, "\>")

### md:number(36)

Yes.

### md:compare(eq, 36, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(36, 12, ?Z3)

- md:order(36, 12, "\>")

### md:srl\_compare(36, 12, ?A4)

- md:srl\_compare(36, 12, "\>")

### md:number(37)

Yes.

### md:compare(eq, 37, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(37, 12, ?B4)

- md:order(37, 12, "\>")

### md:srl\_compare(37, 12, ?C4)

- md:srl\_compare(37, 12, "\>")

### md:number(38)

Yes.

### md:compare(eq, 38, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(38, 12, ?D4)

- md:order(38, 12, "\>")

### md:srl\_compare(38, 12, ?E4)

- md:srl\_compare(38, 12, "\>")

### md:number(39)

Yes.

### md:compare(eq, 39, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(39, 12, ?F4)

- md:order(39, 12, "\>")

### md:srl\_compare(39, 12, ?G4)

- md:srl\_compare(39, 12, "\>")

### md:number(40)

Yes.

### md:compare(eq, 40, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(40, 12, ?H4)

- md:order(40, 12, "\>")

### md:srl\_compare(40, 12, ?I4)

- md:srl\_compare(40, 12, "\>")

### md:number(41)

Yes.

### md:compare(eq, 41, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(41, 12, ?J4)

- md:order(41, 12, "\>")

### md:srl\_compare(41, 12, ?K4)

- md:srl\_compare(41, 12, "\>")

### md:number(42)

Yes.

### md:compare(eq, 42, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(42, 12, ?L4)

- md:order(42, 12, "\>")

### md:srl\_compare(42, 12, ?M4)

- md:srl\_compare(42, 12, "\>")

### md:number(43)

Yes.

### md:compare(eq, 43, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(43, 12, ?N4)

- md:order(43, 12, "\>")

### md:srl\_compare(43, 12, ?O4)

- md:srl\_compare(43, 12, "\>")

### md:number(44)

Yes.

### md:compare(eq, 44, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(44, 12, ?P4)

- md:order(44, 12, "\>")

### md:srl\_compare(44, 12, ?Q4)

- md:srl\_compare(44, 12, "\>")

### md:number(45)

Yes.

### md:compare(eq, 45, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(45, 12, ?R4)

- md:order(45, 12, "\>")

### md:srl\_compare(45, 12, ?S4)

- md:srl\_compare(45, 12, "\>")

### md:number(46)

Yes.

### md:compare(eq, 46, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(46, 12, ?T4)

- md:order(46, 12, "\>")

### md:srl\_compare(46, 12, ?U4)

- md:srl\_compare(46, 12, "\>")

### md:number(47)

Yes.

### md:compare(eq, 47, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(47, 12, ?V4)

- md:order(47, 12, "\>")

### md:srl\_compare(47, 12, ?W4)

- md:srl\_compare(47, 12, "\>")

### md:number(48)

Yes.

### md:compare(eq, 48, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(48, 12, ?X4)

- md:order(48, 12, "\>")

### md:srl\_compare(48, 12, ?Y4)

- md:srl\_compare(48, 12, "\>")

### md:number(49)

Yes.

### md:compare(eq, 49, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(49, 12, ?Z4)

- md:order(49, 12, "\>")

### md:srl\_compare(49, 12, ?A5)

- md:srl\_compare(49, 12, "\>")

### md:number(50)

Yes.

### md:compare(eq, 50, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(50, 12, ?B5)

- md:order(50, 12, "\>")

### md:srl\_compare(50, 12, ?C5)

- md:srl\_compare(50, 12, "\>")

### md:number(51)

Yes.

### md:compare(eq, 51, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(51, 12, ?D5)

- md:order(51, 12, "\>")

### md:srl\_compare(51, 12, ?E5)

- md:srl\_compare(51, 12, "\>")

### md:number(52)

Yes.

### md:compare(eq, 52, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(52, 12, ?F5)

- md:order(52, 12, "\>")

### md:srl\_compare(52, 12, ?G5)

- md:srl\_compare(52, 12, "\>")

### md:number(53)

Yes.

### md:compare(eq, 53, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(53, 12, ?H5)

- md:order(53, 12, "\>")

### md:srl\_compare(53, 12, ?I5)

- md:srl\_compare(53, 12, "\>")

### md:number(54)

Yes.

### md:compare(eq, 54, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(54, 12, ?J5)

- md:order(54, 12, "\>")

### md:srl\_compare(54, 12, ?K5)

- md:srl\_compare(54, 12, "\>")

### md:number(55)

Yes.

### md:compare(eq, 55, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(55, 12, ?L5)

- md:order(55, 12, "\>")

### md:srl\_compare(55, 12, ?M5)

- md:srl\_compare(55, 12, "\>")

### md:number(56)

Yes.

### md:compare(eq, 56, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(56, 12, ?N5)

- md:order(56, 12, "\>")

### md:srl\_compare(56, 12, ?O5)

- md:srl\_compare(56, 12, "\>")

### md:number(57)

Yes.

### md:compare(eq, 57, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(57, 12, ?P5)

- md:order(57, 12, "\>")

### md:srl\_compare(57, 12, ?Q5)

- md:srl\_compare(57, 12, "\>")

### md:number(58)

Yes.

### md:compare(eq, 58, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(58, 12, ?R5)

- md:order(58, 12, "\>")

### md:srl\_compare(58, 12, ?S5)

- md:srl\_compare(58, 12, "\>")

### md:number(59)

Yes.

### md:compare(eq, 59, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(59, 12, ?T5)

- md:order(59, 12, "\>")

### md:srl\_compare(59, 12, ?U5)

- md:srl\_compare(59, 12, "\>")

### md:number(60)

Yes.

### md:compare(eq, 60, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(60, 12, ?V5)

- md:order(60, 12, "\>")

### md:srl\_compare(60, 12, ?W5)

- md:srl\_compare(60, 12, "\>")

### md:number(61)

Yes.

### md:compare(eq, 61, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(61, 12, ?X5)

- md:order(61, 12, "\>")

### md:srl\_compare(61, 12, ?Y5)

- md:srl\_compare(61, 12, "\>")

### md:number(62)

Yes.

### md:compare(eq, 62, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(62, 12, ?Z5)

- md:order(62, 12, "\>")

### md:srl\_compare(62, 12, ?A6)

- md:srl\_compare(62, 12, "\>")

### md:number(63)

Yes.

### md:compare(eq, 63, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(63, 12, ?B6)

- md:order(63, 12, "\>")

### md:srl\_compare(63, 12, ?C6)

- md:srl\_compare(63, 12, "\>")

### md:number(64)

Yes.

### md:compare(eq, 64, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(64, 12, ?D6)

- md:order(64, 12, "\>")

### md:srl\_compare(64, 12, ?E6)

- md:srl\_compare(64, 12, "\>")

### md:number(65)

Yes.

### md:compare(eq, 65, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(65, 12, ?F6)

- md:order(65, 12, "\>")

### md:srl\_compare(65, 12, ?G6)

- md:srl\_compare(65, 12, "\>")

### md:number(66)

Yes.

### md:compare(eq, 66, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(66, 12, ?H6)

- md:order(66, 12, "\>")

### md:srl\_compare(66, 12, ?I6)

- md:srl\_compare(66, 12, "\>")

### md:number(67)

Yes.

### md:compare(eq, 67, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(67, 12, ?J6)

- md:order(67, 12, "\>")

### md:srl\_compare(67, 12, ?K6)

- md:srl\_compare(67, 12, "\>")

### md:number(68)

Yes.

### md:compare(eq, 68, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(68, 12, ?L6)

- md:order(68, 12, "\>")

### md:srl\_compare(68, 12, ?M6)

- md:srl\_compare(68, 12, "\>")

### md:number(69)

Yes.

### md:compare(eq, 69, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(69, 12, ?N6)

- md:order(69, 12, "\>")

### md:srl\_compare(69, 12, ?O6)

- md:srl\_compare(69, 12, "\>")

### md:number(70)

Yes.

### md:compare(eq, 70, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(70, 12, ?P6)

- md:order(70, 12, "\>")

### md:srl\_compare(70, 12, ?Q6)

- md:srl\_compare(70, 12, "\>")

### md:number(71)

Yes.

### md:compare(eq, 71, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(71, 12, ?R6)

- md:order(71, 12, "\>")

### md:srl\_compare(71, 12, ?S6)

- md:srl\_compare(71, 12, "\>")

### md:number(72)

Yes.

### md:compare(eq, 72, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(72, 12, ?T6)

- md:order(72, 12, "\>")

### md:srl\_compare(72, 12, ?U6)

- md:srl\_compare(72, 12, "\>")

### md:number(73)

Yes.

### md:compare(eq, 73, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(73, 12, ?V6)

- md:order(73, 12, "\>")

### md:srl\_compare(73, 12, ?W6)

- md:srl\_compare(73, 12, "\>")

### md:number(74)

Yes.

### md:compare(eq, 74, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(74, 12, ?X6)

- md:order(74, 12, "\>")

### md:srl\_compare(74, 12, ?Y6)

- md:srl\_compare(74, 12, "\>")

### md:number(75)

Yes.

### md:compare(eq, 75, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(75, 12, ?Z6)

- md:order(75, 12, "\>")

### md:srl\_compare(75, 12, ?A7)

- md:srl\_compare(75, 12, "\>")

### md:number(76)

Yes.

### md:compare(eq, 76, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(76, 12, ?B7)

- md:order(76, 12, "\>")

### md:srl\_compare(76, 12, ?C7)

- md:srl\_compare(76, 12, "\>")

### md:number(77)

Yes.

### md:compare(eq, 77, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(77, 12, ?D7)

- md:order(77, 12, "\>")

### md:srl\_compare(77, 12, ?E7)

- md:srl\_compare(77, 12, "\>")

### md:number(78)

Yes.

### md:compare(eq, 78, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(78, 12, ?F7)

- md:order(78, 12, "\>")

### md:srl\_compare(78, 12, ?G7)

- md:srl\_compare(78, 12, "\>")

### md:number(79)

Yes.

### md:compare(eq, 79, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(79, 12, ?H7)

- md:order(79, 12, "\>")

### md:srl\_compare(79, 12, ?I7)

- md:srl\_compare(79, 12, "\>")

### md:number(80)

Yes.

### md:compare(eq, 80, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(80, 12, ?J7)

- md:order(80, 12, "\>")

### md:srl\_compare(80, 12, ?K7)

- md:srl\_compare(80, 12, "\>")

### md:number(81)

Yes.

### md:compare(eq, 81, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(81, 12, ?L7)

- md:order(81, 12, "\>")

### md:srl\_compare(81, 12, ?M7)

- md:srl\_compare(81, 12, "\>")

### md:number(82)

Yes.

### md:compare(eq, 82, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(82, 12, ?N7)

- md:order(82, 12, "\>")

### md:srl\_compare(82, 12, ?O7)

- md:srl\_compare(82, 12, "\>")

### md:number(83)

Yes.

### md:compare(eq, 83, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(83, 12, ?P7)

- md:order(83, 12, "\>")

### md:srl\_compare(83, 12, ?Q7)

- md:srl\_compare(83, 12, "\>")

### md:number(84)

Yes.

### md:compare(eq, 84, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(84, 12, ?R7)

- md:order(84, 12, "\>")

### md:srl\_compare(84, 12, ?S7)

- md:srl\_compare(84, 12, "\>")

### md:number(85)

Yes.

### md:compare(eq, 85, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(85, 12, ?T7)

- md:order(85, 12, "\>")

### md:srl\_compare(85, 12, ?U7)

- md:srl\_compare(85, 12, "\>")

### md:number(86)

Yes.

### md:compare(eq, 86, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(86, 12, ?V7)

- md:order(86, 12, "\>")

### md:srl\_compare(86, 12, ?W7)

- md:srl\_compare(86, 12, "\>")

### md:number(87)

Yes.

### md:compare(eq, 87, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(87, 12, ?X7)

- md:order(87, 12, "\>")

### md:srl\_compare(87, 12, ?Y7)

- md:srl\_compare(87, 12, "\>")

### md:number(88)

Yes.

### md:compare(eq, 88, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(88, 12, ?Z7)

- md:order(88, 12, "\>")

### md:srl\_compare(88, 12, ?A8)

- md:srl\_compare(88, 12, "\>")

### md:number(89)

Yes.

### md:compare(eq, 89, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(89, 12, ?B8)

- md:order(89, 12, "\>")

### md:srl\_compare(89, 12, ?C8)

- md:srl\_compare(89, 12, "\>")

### md:number(90)

Yes.

### md:compare(eq, 90, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(90, 12, ?D8)

- md:order(90, 12, "\>")

### md:srl\_compare(90, 12, ?E8)

- md:srl\_compare(90, 12, "\>")

### md:number(91)

Yes.

### md:compare(eq, 91, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(91, 12, ?F8)

- md:order(91, 12, "\>")

### md:srl\_compare(91, 12, ?G8)

- md:srl\_compare(91, 12, "\>")

### md:number(92)

Yes.

### md:compare(eq, 92, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(92, 12, ?H8)

- md:order(92, 12, "\>")

### md:srl\_compare(92, 12, ?I8)

- md:srl\_compare(92, 12, "\>")

### md:number(93)

Yes.

### md:compare(eq, 93, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(93, 12, ?J8)

- md:order(93, 12, "\>")

### md:srl\_compare(93, 12, ?K8)

- md:srl\_compare(93, 12, "\>")

### md:number(94)

Yes.

### md:compare(eq, 94, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(94, 12, ?L8)

- md:order(94, 12, "\>")

### md:srl\_compare(94, 12, ?M8)

- md:srl\_compare(94, 12, "\>")

### md:number(95)

Yes.

### md:compare(eq, 95, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(95, 12, ?N8)

- md:order(95, 12, "\>")

### md:srl\_compare(95, 12, ?O8)

- md:srl\_compare(95, 12, "\>")

### md:number(96)

Yes.

### md:compare(eq, 96, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(96, 12, ?P8)

- md:order(96, 12, "\>")

### md:srl\_compare(96, 12, ?Q8)

- md:srl\_compare(96, 12, "\>")

### md:number(97)

Yes.

### md:compare(eq, 97, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(97, 12, ?R8)

- md:order(97, 12, "\>")

### md:srl\_compare(97, 12, ?S8)

- md:srl\_compare(97, 12, "\>")

### md:number(98)

Yes.

### md:compare(eq, 98, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(98, 12, ?T8)

- md:order(98, 12, "\>")

### md:srl\_compare(98, 12, ?U8)

- md:srl\_compare(98, 12, "\>")

### md:number(99)

Yes.

### md:compare(eq, 99, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(99, 12, ?V8)

- md:order(99, 12, "\>")

### md:srl\_compare(99, 12, ?W8)

- md:srl\_compare(99, 12, "\>")

### md:number(100)

Yes.

### md:compare(eq, 100, md:native(`sub(12, 0)`, \[12, 0\]))

No.

### md:order(100, 12, ?X8)

- md:order(100, 12, "\>")

### md:srl\_compare(100, 12, ?Y8)

- md:srl\_compare(100, 12, "\>")

### factorial(1, ?F)

- factorial(1, 1)

### md:compare(eq, 0, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:eval(md:native(`sub(12, 1)`, \[12, 1\]), ?Z8)

- md:eval(md:native(`sub(12, 1)`, \[12, 1\]), 11)

### md:all\_native(\[12, 1\])

Yes.

### md:order(0, 11, ?A9)

- md:order(0, 11, "\<")

### md:srl\_compare(0, 11, ?B9)

- md:srl\_compare(0, 11, "\<")

### md:compare(eq, 1, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(1, 11, ?C9)

- md:order(1, 11, "\<")

### md:srl\_compare(1, 11, ?D9)

- md:srl\_compare(1, 11, "\<")

### md:compare(eq, 2, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(2, 11, ?E9)

- md:order(2, 11, "\<")

### md:srl\_compare(2, 11, ?F9)

- md:srl\_compare(2, 11, "\<")

### md:compare(eq, 3, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(3, 11, ?G9)

- md:order(3, 11, "\<")

### md:srl\_compare(3, 11, ?H9)

- md:srl\_compare(3, 11, "\<")

### md:compare(eq, 4, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(4, 11, ?I9)

- md:order(4, 11, "\<")

### md:srl\_compare(4, 11, ?J9)

- md:srl\_compare(4, 11, "\<")

### md:compare(eq, 5, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(5, 11, ?K9)

- md:order(5, 11, "\<")

### md:srl\_compare(5, 11, ?L9)

- md:srl\_compare(5, 11, "\<")

### md:compare(eq, 6, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(6, 11, ?M9)

- md:order(6, 11, "\<")

### md:srl\_compare(6, 11, ?N9)

- md:srl\_compare(6, 11, "\<")

### md:compare(eq, 7, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(7, 11, ?O9)

- md:order(7, 11, "\<")

### md:srl\_compare(7, 11, ?P9)

- md:srl\_compare(7, 11, "\<")

### md:compare(eq, 8, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(8, 11, ?Q9)

- md:order(8, 11, "\<")

### md:srl\_compare(8, 11, ?R9)

- md:srl\_compare(8, 11, "\<")

### md:compare(eq, 9, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(9, 11, ?S9)

- md:order(9, 11, "\<")

### md:srl\_compare(9, 11, ?T9)

- md:srl\_compare(9, 11, "\<")

### md:compare(eq, 10, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(10, 11, ?U9)

- md:order(10, 11, "\<")

### md:srl\_compare(10, 11, ?V9)

- md:srl\_compare(10, 11, "\<")

### md:compare(eq, 11, md:native(`sub(12, 1)`, \[12, 1\]))

Yes.

### md:order(11, 11, ?W9)

- md:order(11, 11, "=")

### md:srl\_compare(11, 11, ?X9)

- md:srl\_compare(11, 11, "=")

### md:number(39916800)

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(1, 39916800), [1, 39916800]))`)

- md:is(12, `div(479001600, struct('md:native', mul(1, 39916800), [1, 39916800]))`)

### md:eval(`div(479001600, struct('md:native', mul(1, 39916800), [1, 39916800]))`, ?Y9)

- md:eval(`div(479001600, struct('md:native', mul(1, 39916800), [1, 39916800]))`, 12)

### md:eval\_args(\[479001600, md:native(`mul(1, 39916800)`, \[1, 39916800\])\], ?Z9)

- md:eval\_args(\[479001600, md:native(`mul(1, 39916800)`, \[1, 39916800\])\], \[479001600, 39916800\])

### md:eval(md:native(`mul(1, 39916800)`, \[1, 39916800\]), ?A10)

- md:eval(md:native(`mul(1, 39916800)`, \[1, 39916800\]), 39916800)

### md:all\_native(\[1, 39916800\])

Yes.

### md:apply(div, \[479001600, 39916800\], ?B10)

- md:apply(div, \[479001600, 39916800\], 12)

### md:calculate(div, \[479001600, 39916800\], ?C10)

- md:calculate(div, \[479001600, 39916800\], 12)

### md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(39916800, 0)`, `decimal(D10, E10)`)

- md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(39916800, 0)`, `decimal(12, 0)`)

### md:srl\_decimal\_places(1, 12, ?F10)

- md:srl\_decimal\_places(1, 12, 0)

### md:srl\_decimal\_precision(1, 12, 1, 0, 0, ?G10)

- md:srl\_decimal\_precision(1, 12, 1, 0, 0, 0)

### md:srl\_decimal\_round(12, 0, 1, ?H10)

- md:srl\_decimal\_round(12, 0, 1, 12)

### md:srl\_decimal\_round\_(-1, 12, ?I10)

- md:srl\_decimal\_round\_(-1, 12, 12)

### md:srl\_decimal\_quotient\_sign(479001600, 39916800, 12, ?J10)

- md:srl\_decimal\_quotient\_sign(479001600, 39916800, 12, 12)

### md:shortest(12, 0, ?K10)

- md:shortest(12, 0, 12)

### md:compare(eq, 12, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(12, 11, ?L10)

- md:order(12, 11, "\>")

### md:srl\_compare(12, 11, ?M10)

- md:srl\_compare(12, 11, "\>")

### md:compare(eq, 13, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(13, 11, ?N10)

- md:order(13, 11, "\>")

### md:srl\_compare(13, 11, ?O10)

- md:srl\_compare(13, 11, "\>")

### md:compare(eq, 14, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(14, 11, ?P10)

- md:order(14, 11, "\>")

### md:srl\_compare(14, 11, ?Q10)

- md:srl\_compare(14, 11, "\>")

### md:compare(eq, 15, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(15, 11, ?R10)

- md:order(15, 11, "\>")

### md:srl\_compare(15, 11, ?S10)

- md:srl\_compare(15, 11, "\>")

### md:compare(eq, 16, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(16, 11, ?T10)

- md:order(16, 11, "\>")

### md:srl\_compare(16, 11, ?U10)

- md:srl\_compare(16, 11, "\>")

### md:compare(eq, 17, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(17, 11, ?V10)

- md:order(17, 11, "\>")

### md:srl\_compare(17, 11, ?W10)

- md:srl\_compare(17, 11, "\>")

### md:compare(eq, 18, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(18, 11, ?X10)

- md:order(18, 11, "\>")

### md:srl\_compare(18, 11, ?Y10)

- md:srl\_compare(18, 11, "\>")

### md:compare(eq, 19, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(19, 11, ?Z10)

- md:order(19, 11, "\>")

### md:srl\_compare(19, 11, ?A11)

- md:srl\_compare(19, 11, "\>")

### md:compare(eq, 20, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(20, 11, ?B11)

- md:order(20, 11, "\>")

### md:srl\_compare(20, 11, ?C11)

- md:srl\_compare(20, 11, "\>")

### md:compare(eq, 21, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(21, 11, ?D11)

- md:order(21, 11, "\>")

### md:srl\_compare(21, 11, ?E11)

- md:srl\_compare(21, 11, "\>")

### md:compare(eq, 22, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(22, 11, ?F11)

- md:order(22, 11, "\>")

### md:srl\_compare(22, 11, ?G11)

- md:srl\_compare(22, 11, "\>")

### md:compare(eq, 23, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(23, 11, ?H11)

- md:order(23, 11, "\>")

### md:srl\_compare(23, 11, ?I11)

- md:srl\_compare(23, 11, "\>")

### md:compare(eq, 24, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(24, 11, ?J11)

- md:order(24, 11, "\>")

### md:srl\_compare(24, 11, ?K11)

- md:srl\_compare(24, 11, "\>")

### md:compare(eq, 25, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(25, 11, ?L11)

- md:order(25, 11, "\>")

### md:srl\_compare(25, 11, ?M11)

- md:srl\_compare(25, 11, "\>")

### md:compare(eq, 26, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(26, 11, ?N11)

- md:order(26, 11, "\>")

### md:srl\_compare(26, 11, ?O11)

- md:srl\_compare(26, 11, "\>")

### md:compare(eq, 27, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(27, 11, ?P11)

- md:order(27, 11, "\>")

### md:srl\_compare(27, 11, ?Q11)

- md:srl\_compare(27, 11, "\>")

### md:compare(eq, 28, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(28, 11, ?R11)

- md:order(28, 11, "\>")

### md:srl\_compare(28, 11, ?S11)

- md:srl\_compare(28, 11, "\>")

### md:compare(eq, 29, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(29, 11, ?T11)

- md:order(29, 11, "\>")

### md:srl\_compare(29, 11, ?U11)

- md:srl\_compare(29, 11, "\>")

### md:compare(eq, 30, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(30, 11, ?V11)

- md:order(30, 11, "\>")

### md:srl\_compare(30, 11, ?W11)

- md:srl\_compare(30, 11, "\>")

### md:compare(eq, 31, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(31, 11, ?X11)

- md:order(31, 11, "\>")

### md:srl\_compare(31, 11, ?Y11)

- md:srl\_compare(31, 11, "\>")

### md:compare(eq, 32, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(32, 11, ?Z11)

- md:order(32, 11, "\>")

### md:srl\_compare(32, 11, ?A12)

- md:srl\_compare(32, 11, "\>")

### md:compare(eq, 33, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(33, 11, ?B12)

- md:order(33, 11, "\>")

### md:srl\_compare(33, 11, ?C12)

- md:srl\_compare(33, 11, "\>")

### md:compare(eq, 34, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(34, 11, ?D12)

- md:order(34, 11, "\>")

### md:srl\_compare(34, 11, ?E12)

- md:srl\_compare(34, 11, "\>")

### md:compare(eq, 35, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(35, 11, ?F12)

- md:order(35, 11, "\>")

### md:srl\_compare(35, 11, ?G12)

- md:srl\_compare(35, 11, "\>")

### md:compare(eq, 36, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(36, 11, ?H12)

- md:order(36, 11, "\>")

### md:srl\_compare(36, 11, ?I12)

- md:srl\_compare(36, 11, "\>")

### md:compare(eq, 37, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(37, 11, ?J12)

- md:order(37, 11, "\>")

### md:srl\_compare(37, 11, ?K12)

- md:srl\_compare(37, 11, "\>")

### md:compare(eq, 38, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(38, 11, ?L12)

- md:order(38, 11, "\>")

### md:srl\_compare(38, 11, ?M12)

- md:srl\_compare(38, 11, "\>")

### md:compare(eq, 39, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(39, 11, ?N12)

- md:order(39, 11, "\>")

### md:srl\_compare(39, 11, ?O12)

- md:srl\_compare(39, 11, "\>")

### md:compare(eq, 40, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(40, 11, ?P12)

- md:order(40, 11, "\>")

### md:srl\_compare(40, 11, ?Q12)

- md:srl\_compare(40, 11, "\>")

### md:compare(eq, 41, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(41, 11, ?R12)

- md:order(41, 11, "\>")

### md:srl\_compare(41, 11, ?S12)

- md:srl\_compare(41, 11, "\>")

### md:compare(eq, 42, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(42, 11, ?T12)

- md:order(42, 11, "\>")

### md:srl\_compare(42, 11, ?U12)

- md:srl\_compare(42, 11, "\>")

### md:compare(eq, 43, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(43, 11, ?V12)

- md:order(43, 11, "\>")

### md:srl\_compare(43, 11, ?W12)

- md:srl\_compare(43, 11, "\>")

### md:compare(eq, 44, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(44, 11, ?X12)

- md:order(44, 11, "\>")

### md:srl\_compare(44, 11, ?Y12)

- md:srl\_compare(44, 11, "\>")

### md:compare(eq, 45, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(45, 11, ?Z12)

- md:order(45, 11, "\>")

### md:srl\_compare(45, 11, ?A13)

- md:srl\_compare(45, 11, "\>")

### md:compare(eq, 46, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(46, 11, ?B13)

- md:order(46, 11, "\>")

### md:srl\_compare(46, 11, ?C13)

- md:srl\_compare(46, 11, "\>")

### md:compare(eq, 47, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(47, 11, ?D13)

- md:order(47, 11, "\>")

### md:srl\_compare(47, 11, ?E13)

- md:srl\_compare(47, 11, "\>")

### md:compare(eq, 48, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(48, 11, ?F13)

- md:order(48, 11, "\>")

### md:srl\_compare(48, 11, ?G13)

- md:srl\_compare(48, 11, "\>")

### md:compare(eq, 49, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(49, 11, ?H13)

- md:order(49, 11, "\>")

### md:srl\_compare(49, 11, ?I13)

- md:srl\_compare(49, 11, "\>")

### md:compare(eq, 50, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(50, 11, ?J13)

- md:order(50, 11, "\>")

### md:srl\_compare(50, 11, ?K13)

- md:srl\_compare(50, 11, "\>")

### md:compare(eq, 51, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(51, 11, ?L13)

- md:order(51, 11, "\>")

### md:srl\_compare(51, 11, ?M13)

- md:srl\_compare(51, 11, "\>")

### md:compare(eq, 52, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(52, 11, ?N13)

- md:order(52, 11, "\>")

### md:srl\_compare(52, 11, ?O13)

- md:srl\_compare(52, 11, "\>")

### md:compare(eq, 53, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(53, 11, ?P13)

- md:order(53, 11, "\>")

### md:srl\_compare(53, 11, ?Q13)

- md:srl\_compare(53, 11, "\>")

### md:compare(eq, 54, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(54, 11, ?R13)

- md:order(54, 11, "\>")

### md:srl\_compare(54, 11, ?S13)

- md:srl\_compare(54, 11, "\>")

### md:compare(eq, 55, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(55, 11, ?T13)

- md:order(55, 11, "\>")

### md:srl\_compare(55, 11, ?U13)

- md:srl\_compare(55, 11, "\>")

### md:compare(eq, 56, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(56, 11, ?V13)

- md:order(56, 11, "\>")

### md:srl\_compare(56, 11, ?W13)

- md:srl\_compare(56, 11, "\>")

### md:compare(eq, 57, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(57, 11, ?X13)

- md:order(57, 11, "\>")

### md:srl\_compare(57, 11, ?Y13)

- md:srl\_compare(57, 11, "\>")

### md:compare(eq, 58, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(58, 11, ?Z13)

- md:order(58, 11, "\>")

### md:srl\_compare(58, 11, ?A14)

- md:srl\_compare(58, 11, "\>")

### md:compare(eq, 59, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(59, 11, ?B14)

- md:order(59, 11, "\>")

### md:srl\_compare(59, 11, ?C14)

- md:srl\_compare(59, 11, "\>")

### md:compare(eq, 60, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(60, 11, ?D14)

- md:order(60, 11, "\>")

### md:srl\_compare(60, 11, ?E14)

- md:srl\_compare(60, 11, "\>")

### md:compare(eq, 61, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(61, 11, ?F14)

- md:order(61, 11, "\>")

### md:srl\_compare(61, 11, ?G14)

- md:srl\_compare(61, 11, "\>")

### md:compare(eq, 62, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(62, 11, ?H14)

- md:order(62, 11, "\>")

### md:srl\_compare(62, 11, ?I14)

- md:srl\_compare(62, 11, "\>")

### md:compare(eq, 63, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(63, 11, ?J14)

- md:order(63, 11, "\>")

### md:srl\_compare(63, 11, ?K14)

- md:srl\_compare(63, 11, "\>")

### md:compare(eq, 64, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(64, 11, ?L14)

- md:order(64, 11, "\>")

### md:srl\_compare(64, 11, ?M14)

- md:srl\_compare(64, 11, "\>")

### md:compare(eq, 65, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(65, 11, ?N14)

- md:order(65, 11, "\>")

### md:srl\_compare(65, 11, ?O14)

- md:srl\_compare(65, 11, "\>")

### md:compare(eq, 66, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(66, 11, ?P14)

- md:order(66, 11, "\>")

### md:srl\_compare(66, 11, ?Q14)

- md:srl\_compare(66, 11, "\>")

### md:compare(eq, 67, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(67, 11, ?R14)

- md:order(67, 11, "\>")

### md:srl\_compare(67, 11, ?S14)

- md:srl\_compare(67, 11, "\>")

### md:compare(eq, 68, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(68, 11, ?T14)

- md:order(68, 11, "\>")

### md:srl\_compare(68, 11, ?U14)

- md:srl\_compare(68, 11, "\>")

### md:compare(eq, 69, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(69, 11, ?V14)

- md:order(69, 11, "\>")

### md:srl\_compare(69, 11, ?W14)

- md:srl\_compare(69, 11, "\>")

### md:compare(eq, 70, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(70, 11, ?X14)

- md:order(70, 11, "\>")

### md:srl\_compare(70, 11, ?Y14)

- md:srl\_compare(70, 11, "\>")

### md:compare(eq, 71, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(71, 11, ?Z14)

- md:order(71, 11, "\>")

### md:srl\_compare(71, 11, ?A15)

- md:srl\_compare(71, 11, "\>")

### md:compare(eq, 72, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(72, 11, ?B15)

- md:order(72, 11, "\>")

### md:srl\_compare(72, 11, ?C15)

- md:srl\_compare(72, 11, "\>")

### md:compare(eq, 73, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(73, 11, ?D15)

- md:order(73, 11, "\>")

### md:srl\_compare(73, 11, ?E15)

- md:srl\_compare(73, 11, "\>")

### md:compare(eq, 74, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(74, 11, ?F15)

- md:order(74, 11, "\>")

### md:srl\_compare(74, 11, ?G15)

- md:srl\_compare(74, 11, "\>")

### md:compare(eq, 75, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(75, 11, ?H15)

- md:order(75, 11, "\>")

### md:srl\_compare(75, 11, ?I15)

- md:srl\_compare(75, 11, "\>")

### md:compare(eq, 76, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(76, 11, ?J15)

- md:order(76, 11, "\>")

### md:srl\_compare(76, 11, ?K15)

- md:srl\_compare(76, 11, "\>")

### md:compare(eq, 77, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(77, 11, ?L15)

- md:order(77, 11, "\>")

### md:srl\_compare(77, 11, ?M15)

- md:srl\_compare(77, 11, "\>")

### md:compare(eq, 78, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(78, 11, ?N15)

- md:order(78, 11, "\>")

### md:srl\_compare(78, 11, ?O15)

- md:srl\_compare(78, 11, "\>")

### md:compare(eq, 79, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(79, 11, ?P15)

- md:order(79, 11, "\>")

### md:srl\_compare(79, 11, ?Q15)

- md:srl\_compare(79, 11, "\>")

### md:compare(eq, 80, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(80, 11, ?R15)

- md:order(80, 11, "\>")

### md:srl\_compare(80, 11, ?S15)

- md:srl\_compare(80, 11, "\>")

### md:compare(eq, 81, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(81, 11, ?T15)

- md:order(81, 11, "\>")

### md:srl\_compare(81, 11, ?U15)

- md:srl\_compare(81, 11, "\>")

### md:compare(eq, 82, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(82, 11, ?V15)

- md:order(82, 11, "\>")

### md:srl\_compare(82, 11, ?W15)

- md:srl\_compare(82, 11, "\>")

### md:compare(eq, 83, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(83, 11, ?X15)

- md:order(83, 11, "\>")

### md:srl\_compare(83, 11, ?Y15)

- md:srl\_compare(83, 11, "\>")

### md:compare(eq, 84, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(84, 11, ?Z15)

- md:order(84, 11, "\>")

### md:srl\_compare(84, 11, ?A16)

- md:srl\_compare(84, 11, "\>")

### md:compare(eq, 85, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(85, 11, ?B16)

- md:order(85, 11, "\>")

### md:srl\_compare(85, 11, ?C16)

- md:srl\_compare(85, 11, "\>")

### md:compare(eq, 86, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(86, 11, ?D16)

- md:order(86, 11, "\>")

### md:srl\_compare(86, 11, ?E16)

- md:srl\_compare(86, 11, "\>")

### md:compare(eq, 87, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(87, 11, ?F16)

- md:order(87, 11, "\>")

### md:srl\_compare(87, 11, ?G16)

- md:srl\_compare(87, 11, "\>")

### md:compare(eq, 88, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(88, 11, ?H16)

- md:order(88, 11, "\>")

### md:srl\_compare(88, 11, ?I16)

- md:srl\_compare(88, 11, "\>")

### md:compare(eq, 89, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(89, 11, ?J16)

- md:order(89, 11, "\>")

### md:srl\_compare(89, 11, ?K16)

- md:srl\_compare(89, 11, "\>")

### md:compare(eq, 90, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(90, 11, ?L16)

- md:order(90, 11, "\>")

### md:srl\_compare(90, 11, ?M16)

- md:srl\_compare(90, 11, "\>")

### md:compare(eq, 91, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(91, 11, ?N16)

- md:order(91, 11, "\>")

### md:srl\_compare(91, 11, ?O16)

- md:srl\_compare(91, 11, "\>")

### md:compare(eq, 92, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(92, 11, ?P16)

- md:order(92, 11, "\>")

### md:srl\_compare(92, 11, ?Q16)

- md:srl\_compare(92, 11, "\>")

### md:compare(eq, 93, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(93, 11, ?R16)

- md:order(93, 11, "\>")

### md:srl\_compare(93, 11, ?S16)

- md:srl\_compare(93, 11, "\>")

### md:compare(eq, 94, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(94, 11, ?T16)

- md:order(94, 11, "\>")

### md:srl\_compare(94, 11, ?U16)

- md:srl\_compare(94, 11, "\>")

### md:compare(eq, 95, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(95, 11, ?V16)

- md:order(95, 11, "\>")

### md:srl\_compare(95, 11, ?W16)

- md:srl\_compare(95, 11, "\>")

### md:compare(eq, 96, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(96, 11, ?X16)

- md:order(96, 11, "\>")

### md:srl\_compare(96, 11, ?Y16)

- md:srl\_compare(96, 11, "\>")

### md:compare(eq, 97, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(97, 11, ?Z16)

- md:order(97, 11, "\>")

### md:srl\_compare(97, 11, ?A17)

- md:srl\_compare(97, 11, "\>")

### md:compare(eq, 98, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(98, 11, ?B17)

- md:order(98, 11, "\>")

### md:srl\_compare(98, 11, ?C17)

- md:srl\_compare(98, 11, "\>")

### md:compare(eq, 99, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(99, 11, ?D17)

- md:order(99, 11, "\>")

### md:srl\_compare(99, 11, ?E17)

- md:srl\_compare(99, 11, "\>")

### md:compare(eq, 100, md:native(`sub(12, 1)`, \[12, 1\]))

No.

### md:order(100, 11, ?F17)

- md:order(100, 11, "\>")

### md:srl\_compare(100, 11, ?G17)

- md:srl\_compare(100, 11, "\>")

### factorial(10, ?E)

- factorial(10, 3628800)

### md:compare(eq, 0, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:eval(md:native(`sub(10, 0)`, \[10, 0\]), ?H17)

- md:eval(md:native(`sub(10, 0)`, \[10, 0\]), 10)

### md:all\_native(\[10, 0\])

Yes.

### md:order(0, 10, ?I17)

- md:order(0, 10, "\<")

### md:srl\_compare(0, 10, ?J17)

- md:srl\_compare(0, 10, "\<")

### md:compare(eq, 1, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(1, 10, ?K17)

- md:order(1, 10, "\<")

### md:srl\_compare(1, 10, ?L17)

- md:srl\_compare(1, 10, "\<")

### md:compare(eq, 2, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(2, 10, ?M17)

- md:order(2, 10, "\<")

### md:srl\_compare(2, 10, ?N17)

- md:srl\_compare(2, 10, "\<")

### md:compare(eq, 3, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(3, 10, ?O17)

- md:order(3, 10, "\<")

### md:srl\_compare(3, 10, ?P17)

- md:srl\_compare(3, 10, "\<")

### md:compare(eq, 4, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(4, 10, ?Q17)

- md:order(4, 10, "\<")

### md:srl\_compare(4, 10, ?R17)

- md:srl\_compare(4, 10, "\<")

### md:compare(eq, 5, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(5, 10, ?S17)

- md:order(5, 10, "\<")

### md:srl\_compare(5, 10, ?T17)

- md:srl\_compare(5, 10, "\<")

### md:compare(eq, 6, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(6, 10, ?U17)

- md:order(6, 10, "\<")

### md:srl\_compare(6, 10, ?V17)

- md:srl\_compare(6, 10, "\<")

### md:compare(eq, 7, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(7, 10, ?W17)

- md:order(7, 10, "\<")

### md:srl\_compare(7, 10, ?X17)

- md:srl\_compare(7, 10, "\<")

### md:compare(eq, 8, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(8, 10, ?Y17)

- md:order(8, 10, "\<")

### md:srl\_compare(8, 10, ?Z17)

- md:srl\_compare(8, 10, "\<")

### md:compare(eq, 9, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(9, 10, ?A18)

- md:order(9, 10, "\<")

### md:srl\_compare(9, 10, ?B18)

- md:srl\_compare(9, 10, "\<")

### md:compare(eq, 10, md:native(`sub(10, 0)`, \[10, 0\]))

Yes.

### md:order(10, 10, ?C18)

- md:order(10, 10, "=")

### md:srl\_compare(10, 10, ?D18)

- md:srl\_compare(10, 10, "=")

### md:number(3628800)

Yes.

### md:is(?J1, `div(3628800, struct('md:native', mul(1, 3628800), [1, 3628800]))`)

- md:is(1, `div(3628800, struct('md:native', mul(1, 3628800), [1, 3628800]))`)

### md:eval(`div(3628800, struct('md:native', mul(1, 3628800), [1, 3628800]))`, ?E18)

- md:eval(`div(3628800, struct('md:native', mul(1, 3628800), [1, 3628800]))`, 1)

### md:eval\_args(\[3628800, md:native(`mul(1, 3628800)`, \[1, 3628800\])\], ?F18)

- md:eval\_args(\[3628800, md:native(`mul(1, 3628800)`, \[1, 3628800\])\], \[3628800, 3628800\])

### md:eval(md:native(`mul(1, 3628800)`, \[1, 3628800\]), ?G18)

- md:eval(md:native(`mul(1, 3628800)`, \[1, 3628800\]), 3628800)

### md:all\_native(\[1, 3628800\])

Yes.

### md:apply(div, \[3628800, 3628800\], ?H18)

- md:apply(div, \[3628800, 3628800\], 1)

### md:calculate(div, \[3628800, 3628800\], ?I18)

- md:calculate(div, \[3628800, 3628800\], 1)

### md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(3628800, 0)`, `decimal(J18, K18)`)

- md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(3628800, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_quotient\_sign(3628800, 3628800, 1, ?L18)

- md:srl\_decimal\_quotient\_sign(3628800, 3628800, 1, 1)

### md:srl\_float\_operand(`decimal(3628800, 0)`)

No.

### md:compare(eq, 11, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(11, 10, ?M18)

- md:order(11, 10, "\>")

### md:srl\_compare(11, 10, ?N18)

- md:srl\_compare(11, 10, "\>")

### md:compare(eq, 12, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(12, 10, ?O18)

- md:order(12, 10, "\>")

### md:srl\_compare(12, 10, ?P18)

- md:srl\_compare(12, 10, "\>")

### md:compare(eq, 13, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(13, 10, ?Q18)

- md:order(13, 10, "\>")

### md:srl\_compare(13, 10, ?R18)

- md:srl\_compare(13, 10, "\>")

### md:compare(eq, 14, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(14, 10, ?S18)

- md:order(14, 10, "\>")

### md:srl\_compare(14, 10, ?T18)

- md:srl\_compare(14, 10, "\>")

### md:compare(eq, 15, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(15, 10, ?U18)

- md:order(15, 10, "\>")

### md:srl\_compare(15, 10, ?V18)

- md:srl\_compare(15, 10, "\>")

### md:compare(eq, 16, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(16, 10, ?W18)

- md:order(16, 10, "\>")

### md:srl\_compare(16, 10, ?X18)

- md:srl\_compare(16, 10, "\>")

### md:compare(eq, 17, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(17, 10, ?Y18)

- md:order(17, 10, "\>")

### md:srl\_compare(17, 10, ?Z18)

- md:srl\_compare(17, 10, "\>")

### md:compare(eq, 18, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(18, 10, ?A19)

- md:order(18, 10, "\>")

### md:srl\_compare(18, 10, ?B19)

- md:srl\_compare(18, 10, "\>")

### md:compare(eq, 19, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(19, 10, ?C19)

- md:order(19, 10, "\>")

### md:srl\_compare(19, 10, ?D19)

- md:srl\_compare(19, 10, "\>")

### md:compare(eq, 20, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(20, 10, ?E19)

- md:order(20, 10, "\>")

### md:srl\_compare(20, 10, ?F19)

- md:srl\_compare(20, 10, "\>")

### md:compare(eq, 21, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(21, 10, ?G19)

- md:order(21, 10, "\>")

### md:srl\_compare(21, 10, ?H19)

- md:srl\_compare(21, 10, "\>")

### md:compare(eq, 22, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(22, 10, ?I19)

- md:order(22, 10, "\>")

### md:srl\_compare(22, 10, ?J19)

- md:srl\_compare(22, 10, "\>")

### md:compare(eq, 23, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(23, 10, ?K19)

- md:order(23, 10, "\>")

### md:srl\_compare(23, 10, ?L19)

- md:srl\_compare(23, 10, "\>")

### md:compare(eq, 24, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(24, 10, ?M19)

- md:order(24, 10, "\>")

### md:srl\_compare(24, 10, ?N19)

- md:srl\_compare(24, 10, "\>")

### md:compare(eq, 25, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(25, 10, ?O19)

- md:order(25, 10, "\>")

### md:srl\_compare(25, 10, ?P19)

- md:srl\_compare(25, 10, "\>")

### md:compare(eq, 26, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(26, 10, ?Q19)

- md:order(26, 10, "\>")

### md:srl\_compare(26, 10, ?R19)

- md:srl\_compare(26, 10, "\>")

### md:compare(eq, 27, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(27, 10, ?S19)

- md:order(27, 10, "\>")

### md:srl\_compare(27, 10, ?T19)

- md:srl\_compare(27, 10, "\>")

### md:compare(eq, 28, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(28, 10, ?U19)

- md:order(28, 10, "\>")

### md:srl\_compare(28, 10, ?V19)

- md:srl\_compare(28, 10, "\>")

### md:compare(eq, 29, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(29, 10, ?W19)

- md:order(29, 10, "\>")

### md:srl\_compare(29, 10, ?X19)

- md:srl\_compare(29, 10, "\>")

### md:compare(eq, 30, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(30, 10, ?Y19)

- md:order(30, 10, "\>")

### md:srl\_compare(30, 10, ?Z19)

- md:srl\_compare(30, 10, "\>")

### md:compare(eq, 31, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(31, 10, ?A20)

- md:order(31, 10, "\>")

### md:srl\_compare(31, 10, ?B20)

- md:srl\_compare(31, 10, "\>")

### md:compare(eq, 32, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(32, 10, ?C20)

- md:order(32, 10, "\>")

### md:srl\_compare(32, 10, ?D20)

- md:srl\_compare(32, 10, "\>")

### md:compare(eq, 33, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(33, 10, ?E20)

- md:order(33, 10, "\>")

### md:srl\_compare(33, 10, ?F20)

- md:srl\_compare(33, 10, "\>")

### md:compare(eq, 34, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(34, 10, ?G20)

- md:order(34, 10, "\>")

### md:srl\_compare(34, 10, ?H20)

- md:srl\_compare(34, 10, "\>")

### md:compare(eq, 35, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(35, 10, ?I20)

- md:order(35, 10, "\>")

### md:srl\_compare(35, 10, ?J20)

- md:srl\_compare(35, 10, "\>")

### md:compare(eq, 36, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(36, 10, ?K20)

- md:order(36, 10, "\>")

### md:srl\_compare(36, 10, ?L20)

- md:srl\_compare(36, 10, "\>")

### md:compare(eq, 37, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(37, 10, ?M20)

- md:order(37, 10, "\>")

### md:srl\_compare(37, 10, ?N20)

- md:srl\_compare(37, 10, "\>")

### md:compare(eq, 38, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(38, 10, ?O20)

- md:order(38, 10, "\>")

### md:srl\_compare(38, 10, ?P20)

- md:srl\_compare(38, 10, "\>")

### md:compare(eq, 39, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(39, 10, ?Q20)

- md:order(39, 10, "\>")

### md:srl\_compare(39, 10, ?R20)

- md:srl\_compare(39, 10, "\>")

### md:compare(eq, 40, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(40, 10, ?S20)

- md:order(40, 10, "\>")

### md:srl\_compare(40, 10, ?T20)

- md:srl\_compare(40, 10, "\>")

### md:compare(eq, 41, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(41, 10, ?U20)

- md:order(41, 10, "\>")

### md:srl\_compare(41, 10, ?V20)

- md:srl\_compare(41, 10, "\>")

### md:compare(eq, 42, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(42, 10, ?W20)

- md:order(42, 10, "\>")

### md:srl\_compare(42, 10, ?X20)

- md:srl\_compare(42, 10, "\>")

### md:compare(eq, 43, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(43, 10, ?Y20)

- md:order(43, 10, "\>")

### md:srl\_compare(43, 10, ?Z20)

- md:srl\_compare(43, 10, "\>")

### md:compare(eq, 44, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(44, 10, ?A21)

- md:order(44, 10, "\>")

### md:srl\_compare(44, 10, ?B21)

- md:srl\_compare(44, 10, "\>")

### md:compare(eq, 45, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(45, 10, ?C21)

- md:order(45, 10, "\>")

### md:srl\_compare(45, 10, ?D21)

- md:srl\_compare(45, 10, "\>")

### md:compare(eq, 46, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(46, 10, ?E21)

- md:order(46, 10, "\>")

### md:srl\_compare(46, 10, ?F21)

- md:srl\_compare(46, 10, "\>")

### md:compare(eq, 47, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(47, 10, ?G21)

- md:order(47, 10, "\>")

### md:srl\_compare(47, 10, ?H21)

- md:srl\_compare(47, 10, "\>")

### md:compare(eq, 48, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(48, 10, ?I21)

- md:order(48, 10, "\>")

### md:srl\_compare(48, 10, ?J21)

- md:srl\_compare(48, 10, "\>")

### md:compare(eq, 49, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(49, 10, ?K21)

- md:order(49, 10, "\>")

### md:srl\_compare(49, 10, ?L21)

- md:srl\_compare(49, 10, "\>")

### md:compare(eq, 50, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(50, 10, ?M21)

- md:order(50, 10, "\>")

### md:srl\_compare(50, 10, ?N21)

- md:srl\_compare(50, 10, "\>")

### md:compare(eq, 51, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(51, 10, ?O21)

- md:order(51, 10, "\>")

### md:srl\_compare(51, 10, ?P21)

- md:srl\_compare(51, 10, "\>")

### md:compare(eq, 52, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(52, 10, ?Q21)

- md:order(52, 10, "\>")

### md:srl\_compare(52, 10, ?R21)

- md:srl\_compare(52, 10, "\>")

### md:compare(eq, 53, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(53, 10, ?S21)

- md:order(53, 10, "\>")

### md:srl\_compare(53, 10, ?T21)

- md:srl\_compare(53, 10, "\>")

### md:compare(eq, 54, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(54, 10, ?U21)

- md:order(54, 10, "\>")

### md:srl\_compare(54, 10, ?V21)

- md:srl\_compare(54, 10, "\>")

### md:compare(eq, 55, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(55, 10, ?W21)

- md:order(55, 10, "\>")

### md:srl\_compare(55, 10, ?X21)

- md:srl\_compare(55, 10, "\>")

### md:compare(eq, 56, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(56, 10, ?Y21)

- md:order(56, 10, "\>")

### md:srl\_compare(56, 10, ?Z21)

- md:srl\_compare(56, 10, "\>")

### md:compare(eq, 57, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(57, 10, ?A22)

- md:order(57, 10, "\>")

### md:srl\_compare(57, 10, ?B22)

- md:srl\_compare(57, 10, "\>")

### md:compare(eq, 58, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(58, 10, ?C22)

- md:order(58, 10, "\>")

### md:srl\_compare(58, 10, ?D22)

- md:srl\_compare(58, 10, "\>")

### md:compare(eq, 59, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(59, 10, ?E22)

- md:order(59, 10, "\>")

### md:srl\_compare(59, 10, ?F22)

- md:srl\_compare(59, 10, "\>")

### md:compare(eq, 60, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(60, 10, ?G22)

- md:order(60, 10, "\>")

### md:srl\_compare(60, 10, ?H22)

- md:srl\_compare(60, 10, "\>")

### md:compare(eq, 61, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(61, 10, ?I22)

- md:order(61, 10, "\>")

### md:srl\_compare(61, 10, ?J22)

- md:srl\_compare(61, 10, "\>")

### md:compare(eq, 62, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(62, 10, ?K22)

- md:order(62, 10, "\>")

### md:srl\_compare(62, 10, ?L22)

- md:srl\_compare(62, 10, "\>")

### md:compare(eq, 63, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(63, 10, ?M22)

- md:order(63, 10, "\>")

### md:srl\_compare(63, 10, ?N22)

- md:srl\_compare(63, 10, "\>")

### md:compare(eq, 64, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(64, 10, ?O22)

- md:order(64, 10, "\>")

### md:srl\_compare(64, 10, ?P22)

- md:srl\_compare(64, 10, "\>")

### md:compare(eq, 65, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(65, 10, ?Q22)

- md:order(65, 10, "\>")

### md:srl\_compare(65, 10, ?R22)

- md:srl\_compare(65, 10, "\>")

### md:compare(eq, 66, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(66, 10, ?S22)

- md:order(66, 10, "\>")

### md:srl\_compare(66, 10, ?T22)

- md:srl\_compare(66, 10, "\>")

### md:compare(eq, 67, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(67, 10, ?U22)

- md:order(67, 10, "\>")

### md:srl\_compare(67, 10, ?V22)

- md:srl\_compare(67, 10, "\>")

### md:compare(eq, 68, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(68, 10, ?W22)

- md:order(68, 10, "\>")

### md:srl\_compare(68, 10, ?X22)

- md:srl\_compare(68, 10, "\>")

### md:compare(eq, 69, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(69, 10, ?Y22)

- md:order(69, 10, "\>")

### md:srl\_compare(69, 10, ?Z22)

- md:srl\_compare(69, 10, "\>")

### md:compare(eq, 70, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(70, 10, ?A23)

- md:order(70, 10, "\>")

### md:srl\_compare(70, 10, ?B23)

- md:srl\_compare(70, 10, "\>")

### md:compare(eq, 71, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(71, 10, ?C23)

- md:order(71, 10, "\>")

### md:srl\_compare(71, 10, ?D23)

- md:srl\_compare(71, 10, "\>")

### md:compare(eq, 72, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(72, 10, ?E23)

- md:order(72, 10, "\>")

### md:srl\_compare(72, 10, ?F23)

- md:srl\_compare(72, 10, "\>")

### md:compare(eq, 73, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(73, 10, ?G23)

- md:order(73, 10, "\>")

### md:srl\_compare(73, 10, ?H23)

- md:srl\_compare(73, 10, "\>")

### md:compare(eq, 74, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(74, 10, ?I23)

- md:order(74, 10, "\>")

### md:srl\_compare(74, 10, ?J23)

- md:srl\_compare(74, 10, "\>")

### md:compare(eq, 75, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(75, 10, ?K23)

- md:order(75, 10, "\>")

### md:srl\_compare(75, 10, ?L23)

- md:srl\_compare(75, 10, "\>")

### md:compare(eq, 76, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(76, 10, ?M23)

- md:order(76, 10, "\>")

### md:srl\_compare(76, 10, ?N23)

- md:srl\_compare(76, 10, "\>")

### md:compare(eq, 77, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(77, 10, ?O23)

- md:order(77, 10, "\>")

### md:srl\_compare(77, 10, ?P23)

- md:srl\_compare(77, 10, "\>")

### md:compare(eq, 78, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(78, 10, ?Q23)

- md:order(78, 10, "\>")

### md:srl\_compare(78, 10, ?R23)

- md:srl\_compare(78, 10, "\>")

### md:compare(eq, 79, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(79, 10, ?S23)

- md:order(79, 10, "\>")

### md:srl\_compare(79, 10, ?T23)

- md:srl\_compare(79, 10, "\>")

### md:compare(eq, 80, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(80, 10, ?U23)

- md:order(80, 10, "\>")

### md:srl\_compare(80, 10, ?V23)

- md:srl\_compare(80, 10, "\>")

### md:compare(eq, 81, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(81, 10, ?W23)

- md:order(81, 10, "\>")

### md:srl\_compare(81, 10, ?X23)

- md:srl\_compare(81, 10, "\>")

### md:compare(eq, 82, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(82, 10, ?Y23)

- md:order(82, 10, "\>")

### md:srl\_compare(82, 10, ?Z23)

- md:srl\_compare(82, 10, "\>")

### md:compare(eq, 83, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(83, 10, ?A24)

- md:order(83, 10, "\>")

### md:srl\_compare(83, 10, ?B24)

- md:srl\_compare(83, 10, "\>")

### md:compare(eq, 84, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(84, 10, ?C24)

- md:order(84, 10, "\>")

### md:srl\_compare(84, 10, ?D24)

- md:srl\_compare(84, 10, "\>")

### md:compare(eq, 85, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(85, 10, ?E24)

- md:order(85, 10, "\>")

### md:srl\_compare(85, 10, ?F24)

- md:srl\_compare(85, 10, "\>")

### md:compare(eq, 86, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(86, 10, ?G24)

- md:order(86, 10, "\>")

### md:srl\_compare(86, 10, ?H24)

- md:srl\_compare(86, 10, "\>")

### md:compare(eq, 87, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(87, 10, ?I24)

- md:order(87, 10, "\>")

### md:srl\_compare(87, 10, ?J24)

- md:srl\_compare(87, 10, "\>")

### md:compare(eq, 88, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(88, 10, ?K24)

- md:order(88, 10, "\>")

### md:srl\_compare(88, 10, ?L24)

- md:srl\_compare(88, 10, "\>")

### md:compare(eq, 89, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(89, 10, ?M24)

- md:order(89, 10, "\>")

### md:srl\_compare(89, 10, ?N24)

- md:srl\_compare(89, 10, "\>")

### md:compare(eq, 90, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(90, 10, ?O24)

- md:order(90, 10, "\>")

### md:srl\_compare(90, 10, ?P24)

- md:srl\_compare(90, 10, "\>")

### md:compare(eq, 91, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(91, 10, ?Q24)

- md:order(91, 10, "\>")

### md:srl\_compare(91, 10, ?R24)

- md:srl\_compare(91, 10, "\>")

### md:compare(eq, 92, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(92, 10, ?S24)

- md:order(92, 10, "\>")

### md:srl\_compare(92, 10, ?T24)

- md:srl\_compare(92, 10, "\>")

### md:compare(eq, 93, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(93, 10, ?U24)

- md:order(93, 10, "\>")

### md:srl\_compare(93, 10, ?V24)

- md:srl\_compare(93, 10, "\>")

### md:compare(eq, 94, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(94, 10, ?W24)

- md:order(94, 10, "\>")

### md:srl\_compare(94, 10, ?X24)

- md:srl\_compare(94, 10, "\>")

### md:compare(eq, 95, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(95, 10, ?Y24)

- md:order(95, 10, "\>")

### md:srl\_compare(95, 10, ?Z24)

- md:srl\_compare(95, 10, "\>")

### md:compare(eq, 96, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(96, 10, ?A25)

- md:order(96, 10, "\>")

### md:srl\_compare(96, 10, ?B25)

- md:srl\_compare(96, 10, "\>")

### md:compare(eq, 97, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(97, 10, ?C25)

- md:order(97, 10, "\>")

### md:srl\_compare(97, 10, ?D25)

- md:srl\_compare(97, 10, "\>")

### md:compare(eq, 98, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(98, 10, ?E25)

- md:order(98, 10, "\>")

### md:srl\_compare(98, 10, ?F25)

- md:srl\_compare(98, 10, "\>")

### md:compare(eq, 99, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(99, 10, ?G25)

- md:order(99, 10, "\>")

### md:srl\_compare(99, 10, ?H25)

- md:srl\_compare(99, 10, "\>")

### md:compare(eq, 100, md:native(`sub(10, 0)`, \[10, 0\]))

No.

### md:order(100, 10, ?I25)

- md:order(100, 10, "\>")

### md:srl\_compare(100, 10, ?J25)

- md:srl\_compare(100, 10, "\>")

### md:compare(eq, 0, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:eval(md:native(`sub(10, 1)`, \[10, 1\]), ?K25)

- md:eval(md:native(`sub(10, 1)`, \[10, 1\]), 9)

### md:all\_native(\[10, 1\])

Yes.

### md:order(0, 9, ?L25)

- md:order(0, 9, "\<")

### md:srl\_compare(0, 9, ?M25)

- md:srl\_compare(0, 9, "\<")

### md:compare(eq, 1, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(1, 9, ?N25)

- md:order(1, 9, "\<")

### md:srl\_compare(1, 9, ?O25)

- md:srl\_compare(1, 9, "\<")

### md:compare(eq, 2, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(2, 9, ?P25)

- md:order(2, 9, "\<")

### md:srl\_compare(2, 9, ?Q25)

- md:srl\_compare(2, 9, "\<")

### md:compare(eq, 3, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(3, 9, ?R25)

- md:order(3, 9, "\<")

### md:srl\_compare(3, 9, ?S25)

- md:srl\_compare(3, 9, "\<")

### md:compare(eq, 4, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(4, 9, ?T25)

- md:order(4, 9, "\<")

### md:srl\_compare(4, 9, ?U25)

- md:srl\_compare(4, 9, "\<")

### md:compare(eq, 5, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(5, 9, ?V25)

- md:order(5, 9, "\<")

### md:srl\_compare(5, 9, ?W25)

- md:srl\_compare(5, 9, "\<")

### md:compare(eq, 6, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(6, 9, ?X25)

- md:order(6, 9, "\<")

### md:srl\_compare(6, 9, ?Y25)

- md:srl\_compare(6, 9, "\<")

### md:compare(eq, 7, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(7, 9, ?Z25)

- md:order(7, 9, "\<")

### md:srl\_compare(7, 9, ?A26)

- md:srl\_compare(7, 9, "\<")

### md:compare(eq, 8, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(8, 9, ?B26)

- md:order(8, 9, "\<")

### md:srl\_compare(8, 9, ?C26)

- md:srl\_compare(8, 9, "\<")

### md:compare(eq, 9, md:native(`sub(10, 1)`, \[10, 1\]))

Yes.

### md:order(9, 9, ?D26)

- md:order(9, 9, "=")

### md:srl\_compare(9, 9, ?E26)

- md:srl\_compare(9, 9, "=")

### md:number(362880)

Yes.

### md:is(?J1, `div(3628800, struct('md:native', mul(1, 362880), [1, 362880]))`)

- md:is(10, `div(3628800, struct('md:native', mul(1, 362880), [1, 362880]))`)

### md:eval(`div(3628800, struct('md:native', mul(1, 362880), [1, 362880]))`, ?F26)

- md:eval(`div(3628800, struct('md:native', mul(1, 362880), [1, 362880]))`, 10)

### md:eval\_args(\[3628800, md:native(`mul(1, 362880)`, \[1, 362880\])\], ?G26)

- md:eval\_args(\[3628800, md:native(`mul(1, 362880)`, \[1, 362880\])\], \[3628800, 362880\])

### md:eval(md:native(`mul(1, 362880)`, \[1, 362880\]), ?H26)

- md:eval(md:native(`mul(1, 362880)`, \[1, 362880\]), 362880)

### md:all\_native(\[1, 362880\])

Yes.

### md:apply(div, \[3628800, 362880\], ?I26)

- md:apply(div, \[3628800, 362880\], 10)

### md:calculate(div, \[3628800, 362880\], ?J26)

- md:calculate(div, \[3628800, 362880\], 10)

### md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(362880, 0)`, `decimal(K26, L26)`)

- md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(362880, 0)`, `decimal(10, 0)`)

### md:srl\_decimal\_places(1, 10, ?M26)

- md:srl\_decimal\_places(1, 10, 0)

### md:srl\_decimal\_precision(1, 10, 1, 0, 0, ?N26)

- md:srl\_decimal\_precision(1, 10, 1, 0, 0, 0)

### md:srl\_decimal\_round(10, 0, 1, ?O26)

- md:srl\_decimal\_round(10, 0, 1, 10)

### md:srl\_decimal\_round\_(-1, 10, ?P26)

- md:srl\_decimal\_round\_(-1, 10, 10)

### md:srl\_decimal\_quotient\_sign(3628800, 362880, 10, ?Q26)

- md:srl\_decimal\_quotient\_sign(3628800, 362880, 10, 10)

### md:shortest(10, 0, ?R26)

- md:shortest(10, 0, 10)

### md:compare(eq, 10, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(10, 9, ?S26)

- md:order(10, 9, "\>")

### md:srl\_compare(10, 9, ?T26)

- md:srl\_compare(10, 9, "\>")

### md:compare(eq, 11, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(11, 9, ?U26)

- md:order(11, 9, "\>")

### md:srl\_compare(11, 9, ?V26)

- md:srl\_compare(11, 9, "\>")

### md:compare(eq, 12, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(12, 9, ?W26)

- md:order(12, 9, "\>")

### md:srl\_compare(12, 9, ?X26)

- md:srl\_compare(12, 9, "\>")

### md:compare(eq, 13, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(13, 9, ?Y26)

- md:order(13, 9, "\>")

### md:srl\_compare(13, 9, ?Z26)

- md:srl\_compare(13, 9, "\>")

### md:compare(eq, 14, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(14, 9, ?A27)

- md:order(14, 9, "\>")

### md:srl\_compare(14, 9, ?B27)

- md:srl\_compare(14, 9, "\>")

### md:compare(eq, 15, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(15, 9, ?C27)

- md:order(15, 9, "\>")

### md:srl\_compare(15, 9, ?D27)

- md:srl\_compare(15, 9, "\>")

### md:compare(eq, 16, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(16, 9, ?E27)

- md:order(16, 9, "\>")

### md:srl\_compare(16, 9, ?F27)

- md:srl\_compare(16, 9, "\>")

### md:compare(eq, 17, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(17, 9, ?G27)

- md:order(17, 9, "\>")

### md:srl\_compare(17, 9, ?H27)

- md:srl\_compare(17, 9, "\>")

### md:compare(eq, 18, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(18, 9, ?I27)

- md:order(18, 9, "\>")

### md:srl\_compare(18, 9, ?J27)

- md:srl\_compare(18, 9, "\>")

### md:compare(eq, 19, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(19, 9, ?K27)

- md:order(19, 9, "\>")

### md:srl\_compare(19, 9, ?L27)

- md:srl\_compare(19, 9, "\>")

### md:compare(eq, 20, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(20, 9, ?M27)

- md:order(20, 9, "\>")

### md:srl\_compare(20, 9, ?N27)

- md:srl\_compare(20, 9, "\>")

### md:compare(eq, 21, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(21, 9, ?O27)

- md:order(21, 9, "\>")

### md:srl\_compare(21, 9, ?P27)

- md:srl\_compare(21, 9, "\>")

### md:compare(eq, 22, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(22, 9, ?Q27)

- md:order(22, 9, "\>")

### md:srl\_compare(22, 9, ?R27)

- md:srl\_compare(22, 9, "\>")

### md:compare(eq, 23, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(23, 9, ?S27)

- md:order(23, 9, "\>")

### md:srl\_compare(23, 9, ?T27)

- md:srl\_compare(23, 9, "\>")

### md:compare(eq, 24, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(24, 9, ?U27)

- md:order(24, 9, "\>")

### md:srl\_compare(24, 9, ?V27)

- md:srl\_compare(24, 9, "\>")

### md:compare(eq, 25, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(25, 9, ?W27)

- md:order(25, 9, "\>")

### md:srl\_compare(25, 9, ?X27)

- md:srl\_compare(25, 9, "\>")

### md:compare(eq, 26, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(26, 9, ?Y27)

- md:order(26, 9, "\>")

### md:srl\_compare(26, 9, ?Z27)

- md:srl\_compare(26, 9, "\>")

### md:compare(eq, 27, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(27, 9, ?A28)

- md:order(27, 9, "\>")

### md:srl\_compare(27, 9, ?B28)

- md:srl\_compare(27, 9, "\>")

### md:compare(eq, 28, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(28, 9, ?C28)

- md:order(28, 9, "\>")

### md:srl\_compare(28, 9, ?D28)

- md:srl\_compare(28, 9, "\>")

### md:compare(eq, 29, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(29, 9, ?E28)

- md:order(29, 9, "\>")

### md:srl\_compare(29, 9, ?F28)

- md:srl\_compare(29, 9, "\>")

### md:compare(eq, 30, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(30, 9, ?G28)

- md:order(30, 9, "\>")

### md:srl\_compare(30, 9, ?H28)

- md:srl\_compare(30, 9, "\>")

### md:compare(eq, 31, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(31, 9, ?I28)

- md:order(31, 9, "\>")

### md:srl\_compare(31, 9, ?J28)

- md:srl\_compare(31, 9, "\>")

### md:compare(eq, 32, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(32, 9, ?K28)

- md:order(32, 9, "\>")

### md:srl\_compare(32, 9, ?L28)

- md:srl\_compare(32, 9, "\>")

### md:compare(eq, 33, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(33, 9, ?M28)

- md:order(33, 9, "\>")

### md:srl\_compare(33, 9, ?N28)

- md:srl\_compare(33, 9, "\>")

### md:compare(eq, 34, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(34, 9, ?O28)

- md:order(34, 9, "\>")

### md:srl\_compare(34, 9, ?P28)

- md:srl\_compare(34, 9, "\>")

### md:compare(eq, 35, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(35, 9, ?Q28)

- md:order(35, 9, "\>")

### md:srl\_compare(35, 9, ?R28)

- md:srl\_compare(35, 9, "\>")

### md:compare(eq, 36, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(36, 9, ?S28)

- md:order(36, 9, "\>")

### md:srl\_compare(36, 9, ?T28)

- md:srl\_compare(36, 9, "\>")

### md:compare(eq, 37, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(37, 9, ?U28)

- md:order(37, 9, "\>")

### md:srl\_compare(37, 9, ?V28)

- md:srl\_compare(37, 9, "\>")

### md:compare(eq, 38, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(38, 9, ?W28)

- md:order(38, 9, "\>")

### md:srl\_compare(38, 9, ?X28)

- md:srl\_compare(38, 9, "\>")

### md:compare(eq, 39, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(39, 9, ?Y28)

- md:order(39, 9, "\>")

### md:srl\_compare(39, 9, ?Z28)

- md:srl\_compare(39, 9, "\>")

### md:compare(eq, 40, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(40, 9, ?A29)

- md:order(40, 9, "\>")

### md:srl\_compare(40, 9, ?B29)

- md:srl\_compare(40, 9, "\>")

### md:compare(eq, 41, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(41, 9, ?C29)

- md:order(41, 9, "\>")

### md:srl\_compare(41, 9, ?D29)

- md:srl\_compare(41, 9, "\>")

### md:compare(eq, 42, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(42, 9, ?E29)

- md:order(42, 9, "\>")

### md:srl\_compare(42, 9, ?F29)

- md:srl\_compare(42, 9, "\>")

### md:compare(eq, 43, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(43, 9, ?G29)

- md:order(43, 9, "\>")

### md:srl\_compare(43, 9, ?H29)

- md:srl\_compare(43, 9, "\>")

### md:compare(eq, 44, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(44, 9, ?I29)

- md:order(44, 9, "\>")

### md:srl\_compare(44, 9, ?J29)

- md:srl\_compare(44, 9, "\>")

### md:compare(eq, 45, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(45, 9, ?K29)

- md:order(45, 9, "\>")

### md:srl\_compare(45, 9, ?L29)

- md:srl\_compare(45, 9, "\>")

### md:compare(eq, 46, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(46, 9, ?M29)

- md:order(46, 9, "\>")

### md:srl\_compare(46, 9, ?N29)

- md:srl\_compare(46, 9, "\>")

### md:compare(eq, 47, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(47, 9, ?O29)

- md:order(47, 9, "\>")

### md:srl\_compare(47, 9, ?P29)

- md:srl\_compare(47, 9, "\>")

### md:compare(eq, 48, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(48, 9, ?Q29)

- md:order(48, 9, "\>")

### md:srl\_compare(48, 9, ?R29)

- md:srl\_compare(48, 9, "\>")

### md:compare(eq, 49, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(49, 9, ?S29)

- md:order(49, 9, "\>")

### md:srl\_compare(49, 9, ?T29)

- md:srl\_compare(49, 9, "\>")

### md:compare(eq, 50, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(50, 9, ?U29)

- md:order(50, 9, "\>")

### md:srl\_compare(50, 9, ?V29)

- md:srl\_compare(50, 9, "\>")

### md:compare(eq, 51, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(51, 9, ?W29)

- md:order(51, 9, "\>")

### md:srl\_compare(51, 9, ?X29)

- md:srl\_compare(51, 9, "\>")

### md:compare(eq, 52, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(52, 9, ?Y29)

- md:order(52, 9, "\>")

### md:srl\_compare(52, 9, ?Z29)

- md:srl\_compare(52, 9, "\>")

### md:compare(eq, 53, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(53, 9, ?A30)

- md:order(53, 9, "\>")

### md:srl\_compare(53, 9, ?B30)

- md:srl\_compare(53, 9, "\>")

### md:compare(eq, 54, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(54, 9, ?C30)

- md:order(54, 9, "\>")

### md:srl\_compare(54, 9, ?D30)

- md:srl\_compare(54, 9, "\>")

### md:compare(eq, 55, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(55, 9, ?E30)

- md:order(55, 9, "\>")

### md:srl\_compare(55, 9, ?F30)

- md:srl\_compare(55, 9, "\>")

### md:compare(eq, 56, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(56, 9, ?G30)

- md:order(56, 9, "\>")

### md:srl\_compare(56, 9, ?H30)

- md:srl\_compare(56, 9, "\>")

### md:compare(eq, 57, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(57, 9, ?I30)

- md:order(57, 9, "\>")

### md:srl\_compare(57, 9, ?J30)

- md:srl\_compare(57, 9, "\>")

### md:compare(eq, 58, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(58, 9, ?K30)

- md:order(58, 9, "\>")

### md:srl\_compare(58, 9, ?L30)

- md:srl\_compare(58, 9, "\>")

### md:compare(eq, 59, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(59, 9, ?M30)

- md:order(59, 9, "\>")

### md:srl\_compare(59, 9, ?N30)

- md:srl\_compare(59, 9, "\>")

### md:compare(eq, 60, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(60, 9, ?O30)

- md:order(60, 9, "\>")

### md:srl\_compare(60, 9, ?P30)

- md:srl\_compare(60, 9, "\>")

### md:compare(eq, 61, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(61, 9, ?Q30)

- md:order(61, 9, "\>")

### md:srl\_compare(61, 9, ?R30)

- md:srl\_compare(61, 9, "\>")

### md:compare(eq, 62, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(62, 9, ?S30)

- md:order(62, 9, "\>")

### md:srl\_compare(62, 9, ?T30)

- md:srl\_compare(62, 9, "\>")

### md:compare(eq, 63, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(63, 9, ?U30)

- md:order(63, 9, "\>")

### md:srl\_compare(63, 9, ?V30)

- md:srl\_compare(63, 9, "\>")

### md:compare(eq, 64, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(64, 9, ?W30)

- md:order(64, 9, "\>")

### md:srl\_compare(64, 9, ?X30)

- md:srl\_compare(64, 9, "\>")

### md:compare(eq, 65, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(65, 9, ?Y30)

- md:order(65, 9, "\>")

### md:srl\_compare(65, 9, ?Z30)

- md:srl\_compare(65, 9, "\>")

### md:compare(eq, 66, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(66, 9, ?A31)

- md:order(66, 9, "\>")

### md:srl\_compare(66, 9, ?B31)

- md:srl\_compare(66, 9, "\>")

### md:compare(eq, 67, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(67, 9, ?C31)

- md:order(67, 9, "\>")

### md:srl\_compare(67, 9, ?D31)

- md:srl\_compare(67, 9, "\>")

### md:compare(eq, 68, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(68, 9, ?E31)

- md:order(68, 9, "\>")

### md:srl\_compare(68, 9, ?F31)

- md:srl\_compare(68, 9, "\>")

### md:compare(eq, 69, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(69, 9, ?G31)

- md:order(69, 9, "\>")

### md:srl\_compare(69, 9, ?H31)

- md:srl\_compare(69, 9, "\>")

### md:compare(eq, 70, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(70, 9, ?I31)

- md:order(70, 9, "\>")

### md:srl\_compare(70, 9, ?J31)

- md:srl\_compare(70, 9, "\>")

### md:compare(eq, 71, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(71, 9, ?K31)

- md:order(71, 9, "\>")

### md:srl\_compare(71, 9, ?L31)

- md:srl\_compare(71, 9, "\>")

### md:compare(eq, 72, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(72, 9, ?M31)

- md:order(72, 9, "\>")

### md:srl\_compare(72, 9, ?N31)

- md:srl\_compare(72, 9, "\>")

### md:compare(eq, 73, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(73, 9, ?O31)

- md:order(73, 9, "\>")

### md:srl\_compare(73, 9, ?P31)

- md:srl\_compare(73, 9, "\>")

### md:compare(eq, 74, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(74, 9, ?Q31)

- md:order(74, 9, "\>")

### md:srl\_compare(74, 9, ?R31)

- md:srl\_compare(74, 9, "\>")

### md:compare(eq, 75, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(75, 9, ?S31)

- md:order(75, 9, "\>")

### md:srl\_compare(75, 9, ?T31)

- md:srl\_compare(75, 9, "\>")

### md:compare(eq, 76, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(76, 9, ?U31)

- md:order(76, 9, "\>")

### md:srl\_compare(76, 9, ?V31)

- md:srl\_compare(76, 9, "\>")

### md:compare(eq, 77, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(77, 9, ?W31)

- md:order(77, 9, "\>")

### md:srl\_compare(77, 9, ?X31)

- md:srl\_compare(77, 9, "\>")

### md:compare(eq, 78, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(78, 9, ?Y31)

- md:order(78, 9, "\>")

### md:srl\_compare(78, 9, ?Z31)

- md:srl\_compare(78, 9, "\>")

### md:compare(eq, 79, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(79, 9, ?A32)

- md:order(79, 9, "\>")

### md:srl\_compare(79, 9, ?B32)

- md:srl\_compare(79, 9, "\>")

### md:compare(eq, 80, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(80, 9, ?C32)

- md:order(80, 9, "\>")

### md:srl\_compare(80, 9, ?D32)

- md:srl\_compare(80, 9, "\>")

### md:compare(eq, 81, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(81, 9, ?E32)

- md:order(81, 9, "\>")

### md:srl\_compare(81, 9, ?F32)

- md:srl\_compare(81, 9, "\>")

### md:compare(eq, 82, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(82, 9, ?G32)

- md:order(82, 9, "\>")

### md:srl\_compare(82, 9, ?H32)

- md:srl\_compare(82, 9, "\>")

### md:compare(eq, 83, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(83, 9, ?I32)

- md:order(83, 9, "\>")

### md:srl\_compare(83, 9, ?J32)

- md:srl\_compare(83, 9, "\>")

### md:compare(eq, 84, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(84, 9, ?K32)

- md:order(84, 9, "\>")

### md:srl\_compare(84, 9, ?L32)

- md:srl\_compare(84, 9, "\>")

### md:compare(eq, 85, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(85, 9, ?M32)

- md:order(85, 9, "\>")

### md:srl\_compare(85, 9, ?N32)

- md:srl\_compare(85, 9, "\>")

### md:compare(eq, 86, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(86, 9, ?O32)

- md:order(86, 9, "\>")

### md:srl\_compare(86, 9, ?P32)

- md:srl\_compare(86, 9, "\>")

### md:compare(eq, 87, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(87, 9, ?Q32)

- md:order(87, 9, "\>")

### md:srl\_compare(87, 9, ?R32)

- md:srl\_compare(87, 9, "\>")

### md:compare(eq, 88, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(88, 9, ?S32)

- md:order(88, 9, "\>")

### md:srl\_compare(88, 9, ?T32)

- md:srl\_compare(88, 9, "\>")

### md:compare(eq, 89, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(89, 9, ?U32)

- md:order(89, 9, "\>")

### md:srl\_compare(89, 9, ?V32)

- md:srl\_compare(89, 9, "\>")

### md:compare(eq, 90, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(90, 9, ?W32)

- md:order(90, 9, "\>")

### md:srl\_compare(90, 9, ?X32)

- md:srl\_compare(90, 9, "\>")

### md:compare(eq, 91, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(91, 9, ?Y32)

- md:order(91, 9, "\>")

### md:srl\_compare(91, 9, ?Z32)

- md:srl\_compare(91, 9, "\>")

### md:compare(eq, 92, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(92, 9, ?A33)

- md:order(92, 9, "\>")

### md:srl\_compare(92, 9, ?B33)

- md:srl\_compare(92, 9, "\>")

### md:compare(eq, 93, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(93, 9, ?C33)

- md:order(93, 9, "\>")

### md:srl\_compare(93, 9, ?D33)

- md:srl\_compare(93, 9, "\>")

### md:compare(eq, 94, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(94, 9, ?E33)

- md:order(94, 9, "\>")

### md:srl\_compare(94, 9, ?F33)

- md:srl\_compare(94, 9, "\>")

### md:compare(eq, 95, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(95, 9, ?G33)

- md:order(95, 9, "\>")

### md:srl\_compare(95, 9, ?H33)

- md:srl\_compare(95, 9, "\>")

### md:compare(eq, 96, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(96, 9, ?I33)

- md:order(96, 9, "\>")

### md:srl\_compare(96, 9, ?J33)

- md:srl\_compare(96, 9, "\>")

### md:compare(eq, 97, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(97, 9, ?K33)

- md:order(97, 9, "\>")

### md:srl\_compare(97, 9, ?L33)

- md:srl\_compare(97, 9, "\>")

### md:compare(eq, 98, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(98, 9, ?M33)

- md:order(98, 9, "\>")

### md:srl\_compare(98, 9, ?N33)

- md:srl\_compare(98, 9, "\>")

### md:compare(eq, 99, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(99, 9, ?O33)

- md:order(99, 9, "\>")

### md:srl\_compare(99, 9, ?P33)

- md:srl\_compare(99, 9, "\>")

### md:compare(eq, 100, md:native(`sub(10, 1)`, \[10, 1\]))

No.

### md:order(100, 9, ?Q33)

- md:order(100, 9, "\>")

### md:srl\_compare(100, 9, ?R33)

- md:srl\_compare(100, 9, "\>")

### factorial(2, ?F)

- factorial(2, 2)

### md:compare(eq, 0, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:eval(md:native(`sub(12, 2)`, \[12, 2\]), ?S33)

- md:eval(md:native(`sub(12, 2)`, \[12, 2\]), 10)

### md:all\_native(\[12, 2\])

Yes.

### md:compare(eq, 1, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 2, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 3, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 4, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 5, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 6, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 7, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 8, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 9, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 10, md:native(`sub(12, 2)`, \[12, 2\]))

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(2, 3628800), [2, 3628800]))`)

- md:is(66, `div(479001600, struct('md:native', mul(2, 3628800), [2, 3628800]))`)

### md:eval(`div(479001600, struct('md:native', mul(2, 3628800), [2, 3628800]))`, ?T33)

- md:eval(`div(479001600, struct('md:native', mul(2, 3628800), [2, 3628800]))`, 66)

### md:eval\_args(\[479001600, md:native(`mul(2, 3628800)`, \[2, 3628800\])\], ?U33)

- md:eval\_args(\[479001600, md:native(`mul(2, 3628800)`, \[2, 3628800\])\], \[479001600, 7257600\])

### md:eval(md:native(`mul(2, 3628800)`, \[2, 3628800\]), ?V33)

- md:eval(md:native(`mul(2, 3628800)`, \[2, 3628800\]), 7257600)

### md:all\_native(\[2, 3628800\])

Yes.

### md:apply(div, \[479001600, 7257600\], ?W33)

- md:apply(div, \[479001600, 7257600\], 66)

### md:calculate(div, \[479001600, 7257600\], ?X33)

- md:calculate(div, \[479001600, 7257600\], 66)

### md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(7257600, 0)`, `decimal(Y33, Z33)`)

- md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(7257600, 0)`, `decimal(66, 0)`)

### md:srl\_decimal\_places(1, 66, ?A34)

- md:srl\_decimal\_places(1, 66, 0)

### md:srl\_decimal\_precision(1, 66, 1, 0, 0, ?B34)

- md:srl\_decimal\_precision(1, 66, 1, 0, 0, 0)

### md:srl\_decimal\_round(66, 0, 1, ?C34)

- md:srl\_decimal\_round(66, 0, 1, 66)

### md:srl\_decimal\_round\_(-1, 66, ?D34)

- md:srl\_decimal\_round\_(-1, 66, 66)

### md:srl\_decimal\_quotient\_sign(479001600, 7257600, 66, ?E34)

- md:srl\_decimal\_quotient\_sign(479001600, 7257600, 66, 66)

### md:shortest(66, 0, ?F34)

- md:shortest(66, 0, 66)

### md:compare(eq, 11, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 12, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 13, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 14, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 15, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 16, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 17, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 18, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 19, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 20, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 21, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 22, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 23, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 24, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 25, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 26, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 27, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 28, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 29, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 30, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 31, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 32, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 33, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 34, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 35, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 36, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 37, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 38, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 39, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 40, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 41, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 42, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 43, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 44, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 45, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 46, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 47, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 48, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 49, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 50, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 51, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 52, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 53, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 54, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 55, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 56, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 57, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 58, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 59, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 60, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 61, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 62, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 63, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 64, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 65, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 66, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 67, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 68, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 69, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 70, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 71, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 72, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 73, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 74, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 75, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 76, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 77, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 78, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 79, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 80, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 81, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 82, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 83, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 84, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 85, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 86, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 87, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 88, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 89, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 90, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 91, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 92, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 93, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 94, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 95, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 96, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 97, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 98, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 99, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 100, md:native(`sub(12, 2)`, \[12, 2\]))

No.

### md:compare(eq, 0, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:eval(md:native(`sub(10, 2)`, \[10, 2\]), ?G34)

- md:eval(md:native(`sub(10, 2)`, \[10, 2\]), 8)

### md:all\_native(\[10, 2\])

Yes.

### md:order(0, 8, ?H34)

- md:order(0, 8, "\<")

### md:srl\_compare(0, 8, ?I34)

- md:srl\_compare(0, 8, "\<")

### md:compare(eq, 1, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(1, 8, ?J34)

- md:order(1, 8, "\<")

### md:srl\_compare(1, 8, ?K34)

- md:srl\_compare(1, 8, "\<")

### md:compare(eq, 2, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(2, 8, ?L34)

- md:order(2, 8, "\<")

### md:srl\_compare(2, 8, ?M34)

- md:srl\_compare(2, 8, "\<")

### md:compare(eq, 3, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(3, 8, ?N34)

- md:order(3, 8, "\<")

### md:srl\_compare(3, 8, ?O34)

- md:srl\_compare(3, 8, "\<")

### md:compare(eq, 4, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(4, 8, ?P34)

- md:order(4, 8, "\<")

### md:srl\_compare(4, 8, ?Q34)

- md:srl\_compare(4, 8, "\<")

### md:compare(eq, 5, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(5, 8, ?R34)

- md:order(5, 8, "\<")

### md:srl\_compare(5, 8, ?S34)

- md:srl\_compare(5, 8, "\<")

### md:compare(eq, 6, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(6, 8, ?T34)

- md:order(6, 8, "\<")

### md:srl\_compare(6, 8, ?U34)

- md:srl\_compare(6, 8, "\<")

### md:compare(eq, 7, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(7, 8, ?V34)

- md:order(7, 8, "\<")

### md:srl\_compare(7, 8, ?W34)

- md:srl\_compare(7, 8, "\<")

### md:compare(eq, 8, md:native(`sub(10, 2)`, \[10, 2\]))

Yes.

### md:order(8, 8, ?X34)

- md:order(8, 8, "=")

### md:srl\_compare(8, 8, ?Y34)

- md:srl\_compare(8, 8, "=")

### md:number(40320)

Yes.

### md:is(?J1, `div(3628800, struct('md:native', mul(2, 40320), [2, 40320]))`)

- md:is(45, `div(3628800, struct('md:native', mul(2, 40320), [2, 40320]))`)

### md:eval(`div(3628800, struct('md:native', mul(2, 40320), [2, 40320]))`, ?Z34)

- md:eval(`div(3628800, struct('md:native', mul(2, 40320), [2, 40320]))`, 45)

### md:eval\_args(\[3628800, md:native(`mul(2, 40320)`, \[2, 40320\])\], ?A35)

- md:eval\_args(\[3628800, md:native(`mul(2, 40320)`, \[2, 40320\])\], \[3628800, 80640\])

### md:eval(md:native(`mul(2, 40320)`, \[2, 40320\]), ?B35)

- md:eval(md:native(`mul(2, 40320)`, \[2, 40320\]), 80640)

### md:all\_native(\[2, 40320\])

Yes.

### md:apply(div, \[3628800, 80640\], ?C35)

- md:apply(div, \[3628800, 80640\], 45)

### md:calculate(div, \[3628800, 80640\], ?D35)

- md:calculate(div, \[3628800, 80640\], 45)

### md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(80640, 0)`, `decimal(E35, F35)`)

- md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(80640, 0)`, `decimal(45, 0)`)

### md:srl\_decimal\_places(1, 45, ?G35)

- md:srl\_decimal\_places(1, 45, 0)

### md:srl\_decimal\_precision(1, 45, 1, 0, 0, ?H35)

- md:srl\_decimal\_precision(1, 45, 1, 0, 0, 0)

### md:srl\_decimal\_round(45, 0, 1, ?I35)

- md:srl\_decimal\_round(45, 0, 1, 45)

### md:srl\_decimal\_round\_(-1, 45, ?J35)

- md:srl\_decimal\_round\_(-1, 45, 45)

### md:srl\_decimal\_quotient\_sign(3628800, 80640, 45, ?K35)

- md:srl\_decimal\_quotient\_sign(3628800, 80640, 45, 45)

### md:shortest(45, 0, ?L35)

- md:shortest(45, 0, 45)

### md:compare(eq, 9, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(9, 8, ?M35)

- md:order(9, 8, "\>")

### md:srl\_compare(9, 8, ?N35)

- md:srl\_compare(9, 8, "\>")

### md:compare(eq, 10, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(10, 8, ?O35)

- md:order(10, 8, "\>")

### md:srl\_compare(10, 8, ?P35)

- md:srl\_compare(10, 8, "\>")

### md:compare(eq, 11, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(11, 8, ?Q35)

- md:order(11, 8, "\>")

### md:srl\_compare(11, 8, ?R35)

- md:srl\_compare(11, 8, "\>")

### md:compare(eq, 12, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(12, 8, ?S35)

- md:order(12, 8, "\>")

### md:srl\_compare(12, 8, ?T35)

- md:srl\_compare(12, 8, "\>")

### md:compare(eq, 13, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(13, 8, ?U35)

- md:order(13, 8, "\>")

### md:srl\_compare(13, 8, ?V35)

- md:srl\_compare(13, 8, "\>")

### md:compare(eq, 14, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(14, 8, ?W35)

- md:order(14, 8, "\>")

### md:srl\_compare(14, 8, ?X35)

- md:srl\_compare(14, 8, "\>")

### md:compare(eq, 15, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(15, 8, ?Y35)

- md:order(15, 8, "\>")

### md:srl\_compare(15, 8, ?Z35)

- md:srl\_compare(15, 8, "\>")

### md:compare(eq, 16, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(16, 8, ?A36)

- md:order(16, 8, "\>")

### md:srl\_compare(16, 8, ?B36)

- md:srl\_compare(16, 8, "\>")

### md:compare(eq, 17, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(17, 8, ?C36)

- md:order(17, 8, "\>")

### md:srl\_compare(17, 8, ?D36)

- md:srl\_compare(17, 8, "\>")

### md:compare(eq, 18, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(18, 8, ?E36)

- md:order(18, 8, "\>")

### md:srl\_compare(18, 8, ?F36)

- md:srl\_compare(18, 8, "\>")

### md:compare(eq, 19, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(19, 8, ?G36)

- md:order(19, 8, "\>")

### md:srl\_compare(19, 8, ?H36)

- md:srl\_compare(19, 8, "\>")

### md:compare(eq, 20, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(20, 8, ?I36)

- md:order(20, 8, "\>")

### md:srl\_compare(20, 8, ?J36)

- md:srl\_compare(20, 8, "\>")

### md:compare(eq, 21, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(21, 8, ?K36)

- md:order(21, 8, "\>")

### md:srl\_compare(21, 8, ?L36)

- md:srl\_compare(21, 8, "\>")

### md:compare(eq, 22, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(22, 8, ?M36)

- md:order(22, 8, "\>")

### md:srl\_compare(22, 8, ?N36)

- md:srl\_compare(22, 8, "\>")

### md:compare(eq, 23, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(23, 8, ?O36)

- md:order(23, 8, "\>")

### md:srl\_compare(23, 8, ?P36)

- md:srl\_compare(23, 8, "\>")

### md:compare(eq, 24, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(24, 8, ?Q36)

- md:order(24, 8, "\>")

### md:srl\_compare(24, 8, ?R36)

- md:srl\_compare(24, 8, "\>")

### md:compare(eq, 25, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(25, 8, ?S36)

- md:order(25, 8, "\>")

### md:srl\_compare(25, 8, ?T36)

- md:srl\_compare(25, 8, "\>")

### md:compare(eq, 26, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(26, 8, ?U36)

- md:order(26, 8, "\>")

### md:srl\_compare(26, 8, ?V36)

- md:srl\_compare(26, 8, "\>")

### md:compare(eq, 27, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(27, 8, ?W36)

- md:order(27, 8, "\>")

### md:srl\_compare(27, 8, ?X36)

- md:srl\_compare(27, 8, "\>")

### md:compare(eq, 28, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(28, 8, ?Y36)

- md:order(28, 8, "\>")

### md:srl\_compare(28, 8, ?Z36)

- md:srl\_compare(28, 8, "\>")

### md:compare(eq, 29, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(29, 8, ?A37)

- md:order(29, 8, "\>")

### md:srl\_compare(29, 8, ?B37)

- md:srl\_compare(29, 8, "\>")

### md:compare(eq, 30, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(30, 8, ?C37)

- md:order(30, 8, "\>")

### md:srl\_compare(30, 8, ?D37)

- md:srl\_compare(30, 8, "\>")

### md:compare(eq, 31, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(31, 8, ?E37)

- md:order(31, 8, "\>")

### md:srl\_compare(31, 8, ?F37)

- md:srl\_compare(31, 8, "\>")

### md:compare(eq, 32, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(32, 8, ?G37)

- md:order(32, 8, "\>")

### md:srl\_compare(32, 8, ?H37)

- md:srl\_compare(32, 8, "\>")

### md:compare(eq, 33, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(33, 8, ?I37)

- md:order(33, 8, "\>")

### md:srl\_compare(33, 8, ?J37)

- md:srl\_compare(33, 8, "\>")

### md:compare(eq, 34, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(34, 8, ?K37)

- md:order(34, 8, "\>")

### md:srl\_compare(34, 8, ?L37)

- md:srl\_compare(34, 8, "\>")

### md:compare(eq, 35, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(35, 8, ?M37)

- md:order(35, 8, "\>")

### md:srl\_compare(35, 8, ?N37)

- md:srl\_compare(35, 8, "\>")

### md:compare(eq, 36, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(36, 8, ?O37)

- md:order(36, 8, "\>")

### md:srl\_compare(36, 8, ?P37)

- md:srl\_compare(36, 8, "\>")

### md:compare(eq, 37, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(37, 8, ?Q37)

- md:order(37, 8, "\>")

### md:srl\_compare(37, 8, ?R37)

- md:srl\_compare(37, 8, "\>")

### md:compare(eq, 38, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(38, 8, ?S37)

- md:order(38, 8, "\>")

### md:srl\_compare(38, 8, ?T37)

- md:srl\_compare(38, 8, "\>")

### md:compare(eq, 39, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(39, 8, ?U37)

- md:order(39, 8, "\>")

### md:srl\_compare(39, 8, ?V37)

- md:srl\_compare(39, 8, "\>")

### md:compare(eq, 40, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(40, 8, ?W37)

- md:order(40, 8, "\>")

### md:srl\_compare(40, 8, ?X37)

- md:srl\_compare(40, 8, "\>")

### md:compare(eq, 41, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(41, 8, ?Y37)

- md:order(41, 8, "\>")

### md:srl\_compare(41, 8, ?Z37)

- md:srl\_compare(41, 8, "\>")

### md:compare(eq, 42, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(42, 8, ?A38)

- md:order(42, 8, "\>")

### md:srl\_compare(42, 8, ?B38)

- md:srl\_compare(42, 8, "\>")

### md:compare(eq, 43, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(43, 8, ?C38)

- md:order(43, 8, "\>")

### md:srl\_compare(43, 8, ?D38)

- md:srl\_compare(43, 8, "\>")

### md:compare(eq, 44, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(44, 8, ?E38)

- md:order(44, 8, "\>")

### md:srl\_compare(44, 8, ?F38)

- md:srl\_compare(44, 8, "\>")

### md:compare(eq, 45, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(45, 8, ?G38)

- md:order(45, 8, "\>")

### md:srl\_compare(45, 8, ?H38)

- md:srl\_compare(45, 8, "\>")

### md:compare(eq, 46, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(46, 8, ?I38)

- md:order(46, 8, "\>")

### md:srl\_compare(46, 8, ?J38)

- md:srl\_compare(46, 8, "\>")

### md:compare(eq, 47, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(47, 8, ?K38)

- md:order(47, 8, "\>")

### md:srl\_compare(47, 8, ?L38)

- md:srl\_compare(47, 8, "\>")

### md:compare(eq, 48, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(48, 8, ?M38)

- md:order(48, 8, "\>")

### md:srl\_compare(48, 8, ?N38)

- md:srl\_compare(48, 8, "\>")

### md:compare(eq, 49, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(49, 8, ?O38)

- md:order(49, 8, "\>")

### md:srl\_compare(49, 8, ?P38)

- md:srl\_compare(49, 8, "\>")

### md:compare(eq, 50, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(50, 8, ?Q38)

- md:order(50, 8, "\>")

### md:srl\_compare(50, 8, ?R38)

- md:srl\_compare(50, 8, "\>")

### md:compare(eq, 51, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(51, 8, ?S38)

- md:order(51, 8, "\>")

### md:srl\_compare(51, 8, ?T38)

- md:srl\_compare(51, 8, "\>")

### md:compare(eq, 52, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(52, 8, ?U38)

- md:order(52, 8, "\>")

### md:srl\_compare(52, 8, ?V38)

- md:srl\_compare(52, 8, "\>")

### md:compare(eq, 53, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(53, 8, ?W38)

- md:order(53, 8, "\>")

### md:srl\_compare(53, 8, ?X38)

- md:srl\_compare(53, 8, "\>")

### md:compare(eq, 54, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(54, 8, ?Y38)

- md:order(54, 8, "\>")

### md:srl\_compare(54, 8, ?Z38)

- md:srl\_compare(54, 8, "\>")

### md:compare(eq, 55, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(55, 8, ?A39)

- md:order(55, 8, "\>")

### md:srl\_compare(55, 8, ?B39)

- md:srl\_compare(55, 8, "\>")

### md:compare(eq, 56, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(56, 8, ?C39)

- md:order(56, 8, "\>")

### md:srl\_compare(56, 8, ?D39)

- md:srl\_compare(56, 8, "\>")

### md:compare(eq, 57, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(57, 8, ?E39)

- md:order(57, 8, "\>")

### md:srl\_compare(57, 8, ?F39)

- md:srl\_compare(57, 8, "\>")

### md:compare(eq, 58, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(58, 8, ?G39)

- md:order(58, 8, "\>")

### md:srl\_compare(58, 8, ?H39)

- md:srl\_compare(58, 8, "\>")

### md:compare(eq, 59, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(59, 8, ?I39)

- md:order(59, 8, "\>")

### md:srl\_compare(59, 8, ?J39)

- md:srl\_compare(59, 8, "\>")

### md:compare(eq, 60, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(60, 8, ?K39)

- md:order(60, 8, "\>")

### md:srl\_compare(60, 8, ?L39)

- md:srl\_compare(60, 8, "\>")

### md:compare(eq, 61, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(61, 8, ?M39)

- md:order(61, 8, "\>")

### md:srl\_compare(61, 8, ?N39)

- md:srl\_compare(61, 8, "\>")

### md:compare(eq, 62, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(62, 8, ?O39)

- md:order(62, 8, "\>")

### md:srl\_compare(62, 8, ?P39)

- md:srl\_compare(62, 8, "\>")

### md:compare(eq, 63, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(63, 8, ?Q39)

- md:order(63, 8, "\>")

### md:srl\_compare(63, 8, ?R39)

- md:srl\_compare(63, 8, "\>")

### md:compare(eq, 64, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(64, 8, ?S39)

- md:order(64, 8, "\>")

### md:srl\_compare(64, 8, ?T39)

- md:srl\_compare(64, 8, "\>")

### md:compare(eq, 65, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(65, 8, ?U39)

- md:order(65, 8, "\>")

### md:srl\_compare(65, 8, ?V39)

- md:srl\_compare(65, 8, "\>")

### md:compare(eq, 66, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(66, 8, ?W39)

- md:order(66, 8, "\>")

### md:srl\_compare(66, 8, ?X39)

- md:srl\_compare(66, 8, "\>")

### md:compare(eq, 67, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(67, 8, ?Y39)

- md:order(67, 8, "\>")

### md:srl\_compare(67, 8, ?Z39)

- md:srl\_compare(67, 8, "\>")

### md:compare(eq, 68, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(68, 8, ?A40)

- md:order(68, 8, "\>")

### md:srl\_compare(68, 8, ?B40)

- md:srl\_compare(68, 8, "\>")

### md:compare(eq, 69, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(69, 8, ?C40)

- md:order(69, 8, "\>")

### md:srl\_compare(69, 8, ?D40)

- md:srl\_compare(69, 8, "\>")

### md:compare(eq, 70, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(70, 8, ?E40)

- md:order(70, 8, "\>")

### md:srl\_compare(70, 8, ?F40)

- md:srl\_compare(70, 8, "\>")

### md:compare(eq, 71, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(71, 8, ?G40)

- md:order(71, 8, "\>")

### md:srl\_compare(71, 8, ?H40)

- md:srl\_compare(71, 8, "\>")

### md:compare(eq, 72, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(72, 8, ?I40)

- md:order(72, 8, "\>")

### md:srl\_compare(72, 8, ?J40)

- md:srl\_compare(72, 8, "\>")

### md:compare(eq, 73, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(73, 8, ?K40)

- md:order(73, 8, "\>")

### md:srl\_compare(73, 8, ?L40)

- md:srl\_compare(73, 8, "\>")

### md:compare(eq, 74, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(74, 8, ?M40)

- md:order(74, 8, "\>")

### md:srl\_compare(74, 8, ?N40)

- md:srl\_compare(74, 8, "\>")

### md:compare(eq, 75, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(75, 8, ?O40)

- md:order(75, 8, "\>")

### md:srl\_compare(75, 8, ?P40)

- md:srl\_compare(75, 8, "\>")

### md:compare(eq, 76, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(76, 8, ?Q40)

- md:order(76, 8, "\>")

### md:srl\_compare(76, 8, ?R40)

- md:srl\_compare(76, 8, "\>")

### md:compare(eq, 77, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(77, 8, ?S40)

- md:order(77, 8, "\>")

### md:srl\_compare(77, 8, ?T40)

- md:srl\_compare(77, 8, "\>")

### md:compare(eq, 78, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(78, 8, ?U40)

- md:order(78, 8, "\>")

### md:srl\_compare(78, 8, ?V40)

- md:srl\_compare(78, 8, "\>")

### md:compare(eq, 79, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(79, 8, ?W40)

- md:order(79, 8, "\>")

### md:srl\_compare(79, 8, ?X40)

- md:srl\_compare(79, 8, "\>")

### md:compare(eq, 80, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(80, 8, ?Y40)

- md:order(80, 8, "\>")

### md:srl\_compare(80, 8, ?Z40)

- md:srl\_compare(80, 8, "\>")

### md:compare(eq, 81, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(81, 8, ?A41)

- md:order(81, 8, "\>")

### md:srl\_compare(81, 8, ?B41)

- md:srl\_compare(81, 8, "\>")

### md:compare(eq, 82, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(82, 8, ?C41)

- md:order(82, 8, "\>")

### md:srl\_compare(82, 8, ?D41)

- md:srl\_compare(82, 8, "\>")

### md:compare(eq, 83, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(83, 8, ?E41)

- md:order(83, 8, "\>")

### md:srl\_compare(83, 8, ?F41)

- md:srl\_compare(83, 8, "\>")

### md:compare(eq, 84, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(84, 8, ?G41)

- md:order(84, 8, "\>")

### md:srl\_compare(84, 8, ?H41)

- md:srl\_compare(84, 8, "\>")

### md:compare(eq, 85, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(85, 8, ?I41)

- md:order(85, 8, "\>")

### md:srl\_compare(85, 8, ?J41)

- md:srl\_compare(85, 8, "\>")

### md:compare(eq, 86, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(86, 8, ?K41)

- md:order(86, 8, "\>")

### md:srl\_compare(86, 8, ?L41)

- md:srl\_compare(86, 8, "\>")

### md:compare(eq, 87, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(87, 8, ?M41)

- md:order(87, 8, "\>")

### md:srl\_compare(87, 8, ?N41)

- md:srl\_compare(87, 8, "\>")

### md:compare(eq, 88, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(88, 8, ?O41)

- md:order(88, 8, "\>")

### md:srl\_compare(88, 8, ?P41)

- md:srl\_compare(88, 8, "\>")

### md:compare(eq, 89, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(89, 8, ?Q41)

- md:order(89, 8, "\>")

### md:srl\_compare(89, 8, ?R41)

- md:srl\_compare(89, 8, "\>")

### md:compare(eq, 90, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(90, 8, ?S41)

- md:order(90, 8, "\>")

### md:srl\_compare(90, 8, ?T41)

- md:srl\_compare(90, 8, "\>")

### md:compare(eq, 91, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(91, 8, ?U41)

- md:order(91, 8, "\>")

### md:srl\_compare(91, 8, ?V41)

- md:srl\_compare(91, 8, "\>")

### md:compare(eq, 92, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(92, 8, ?W41)

- md:order(92, 8, "\>")

### md:srl\_compare(92, 8, ?X41)

- md:srl\_compare(92, 8, "\>")

### md:compare(eq, 93, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(93, 8, ?Y41)

- md:order(93, 8, "\>")

### md:srl\_compare(93, 8, ?Z41)

- md:srl\_compare(93, 8, "\>")

### md:compare(eq, 94, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(94, 8, ?A42)

- md:order(94, 8, "\>")

### md:srl\_compare(94, 8, ?B42)

- md:srl\_compare(94, 8, "\>")

### md:compare(eq, 95, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(95, 8, ?C42)

- md:order(95, 8, "\>")

### md:srl\_compare(95, 8, ?D42)

- md:srl\_compare(95, 8, "\>")

### md:compare(eq, 96, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(96, 8, ?E42)

- md:order(96, 8, "\>")

### md:srl\_compare(96, 8, ?F42)

- md:srl\_compare(96, 8, "\>")

### md:compare(eq, 97, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(97, 8, ?G42)

- md:order(97, 8, "\>")

### md:srl\_compare(97, 8, ?H42)

- md:srl\_compare(97, 8, "\>")

### md:compare(eq, 98, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(98, 8, ?I42)

- md:order(98, 8, "\>")

### md:srl\_compare(98, 8, ?J42)

- md:srl\_compare(98, 8, "\>")

### md:compare(eq, 99, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(99, 8, ?K42)

- md:order(99, 8, "\>")

### md:srl\_compare(99, 8, ?L42)

- md:srl\_compare(99, 8, "\>")

### md:compare(eq, 100, md:native(`sub(10, 2)`, \[10, 2\]))

No.

### md:order(100, 8, ?M42)

- md:order(100, 8, "\>")

### md:srl\_compare(100, 8, ?N42)

- md:srl\_compare(100, 8, "\>")

### factorial(3, ?F)

- factorial(3, 6)

### md:compare(eq, 0, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:eval(md:native(`sub(12, 3)`, \[12, 3\]), ?O42)

- md:eval(md:native(`sub(12, 3)`, \[12, 3\]), 9)

### md:all\_native(\[12, 3\])

Yes.

### md:compare(eq, 1, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 2, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 3, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 4, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 5, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 6, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 7, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 8, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 9, md:native(`sub(12, 3)`, \[12, 3\]))

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(6, 362880), [6, 362880]))`)

- md:is(220, `div(479001600, struct('md:native', mul(6, 362880), [6, 362880]))`)

### md:eval(`div(479001600, struct('md:native', mul(6, 362880), [6, 362880]))`, ?P42)

- md:eval(`div(479001600, struct('md:native', mul(6, 362880), [6, 362880]))`, 220)

### md:eval\_args(\[479001600, md:native(`mul(6, 362880)`, \[6, 362880\])\], ?Q42)

- md:eval\_args(\[479001600, md:native(`mul(6, 362880)`, \[6, 362880\])\], \[479001600, 2177280\])

### md:eval(md:native(`mul(6, 362880)`, \[6, 362880\]), ?R42)

- md:eval(md:native(`mul(6, 362880)`, \[6, 362880\]), 2177280)

### md:all\_native(\[6, 362880\])

Yes.

### md:apply(div, \[479001600, 2177280\], ?S42)

- md:apply(div, \[479001600, 2177280\], 220)

### md:calculate(div, \[479001600, 2177280\], ?T42)

- md:calculate(div, \[479001600, 2177280\], 220)

### md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(2177280, 0)`, `decimal(U42, V42)`)

- md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(2177280, 0)`, `decimal(220, 0)`)

### md:srl\_decimal\_places(1, 220, ?W42)

- md:srl\_decimal\_places(1, 220, 0)

### md:srl\_decimal\_precision(1, 220, 1, 0, 0, ?X42)

- md:srl\_decimal\_precision(1, 220, 1, 0, 0, 0)

### md:srl\_decimal\_round(220, 0, 1, ?Y42)

- md:srl\_decimal\_round(220, 0, 1, 220)

### md:srl\_decimal\_round\_(-1, 220, ?Z42)

- md:srl\_decimal\_round\_(-1, 220, 220)

### md:srl\_decimal\_quotient\_sign(479001600, 2177280, 220, ?A43)

- md:srl\_decimal\_quotient\_sign(479001600, 2177280, 220, 220)

### md:shortest(220, 0, ?B43)

- md:shortest(220, 0, 220)

### md:compare(eq, 10, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 11, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 12, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 13, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 14, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 15, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 16, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 17, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 18, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 19, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 20, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 21, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 22, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 23, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 24, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 25, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 26, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 27, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 28, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 29, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 30, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 31, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 32, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 33, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 34, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 35, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 36, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 37, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 38, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 39, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 40, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 41, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 42, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 43, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 44, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 45, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 46, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 47, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 48, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 49, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 50, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 51, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 52, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 53, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 54, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 55, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 56, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 57, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 58, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 59, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 60, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 61, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 62, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 63, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 64, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 65, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 66, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 67, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 68, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 69, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 70, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 71, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 72, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 73, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 74, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 75, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 76, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 77, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 78, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 79, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 80, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 81, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 82, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 83, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 84, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 85, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 86, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 87, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 88, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 89, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 90, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 91, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 92, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 93, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 94, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 95, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 96, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 97, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 98, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 99, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 100, md:native(`sub(12, 3)`, \[12, 3\]))

No.

### md:compare(eq, 0, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:eval(md:native(`sub(10, 3)`, \[10, 3\]), ?C43)

- md:eval(md:native(`sub(10, 3)`, \[10, 3\]), 7)

### md:all\_native(\[10, 3\])

Yes.

### md:order(0, 7, ?D43)

- md:order(0, 7, "\<")

### md:srl\_compare(0, 7, ?E43)

- md:srl\_compare(0, 7, "\<")

### md:compare(eq, 1, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(1, 7, ?F43)

- md:order(1, 7, "\<")

### md:srl\_compare(1, 7, ?G43)

- md:srl\_compare(1, 7, "\<")

### md:compare(eq, 2, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(2, 7, ?H43)

- md:order(2, 7, "\<")

### md:srl\_compare(2, 7, ?I43)

- md:srl\_compare(2, 7, "\<")

### md:compare(eq, 3, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(3, 7, ?J43)

- md:order(3, 7, "\<")

### md:srl\_compare(3, 7, ?K43)

- md:srl\_compare(3, 7, "\<")

### md:compare(eq, 4, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(4, 7, ?L43)

- md:order(4, 7, "\<")

### md:srl\_compare(4, 7, ?M43)

- md:srl\_compare(4, 7, "\<")

### md:compare(eq, 5, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(5, 7, ?N43)

- md:order(5, 7, "\<")

### md:srl\_compare(5, 7, ?O43)

- md:srl\_compare(5, 7, "\<")

### md:compare(eq, 6, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(6, 7, ?P43)

- md:order(6, 7, "\<")

### md:srl\_compare(6, 7, ?Q43)

- md:srl\_compare(6, 7, "\<")

### md:compare(eq, 7, md:native(`sub(10, 3)`, \[10, 3\]))

Yes.

### md:order(7, 7, ?R43)

- md:order(7, 7, "=")

### md:srl\_compare(7, 7, ?S43)

- md:srl\_compare(7, 7, "=")

### md:number(5040)

Yes.

### md:is(?J1, `div(3628800, struct('md:native', mul(6, 5040), [6, 5040]))`)

- md:is(120, `div(3628800, struct('md:native', mul(6, 5040), [6, 5040]))`)

### md:eval(`div(3628800, struct('md:native', mul(6, 5040), [6, 5040]))`, ?T43)

- md:eval(`div(3628800, struct('md:native', mul(6, 5040), [6, 5040]))`, 120)

### md:eval\_args(\[3628800, md:native(`mul(6, 5040)`, \[6, 5040\])\], ?U43)

- md:eval\_args(\[3628800, md:native(`mul(6, 5040)`, \[6, 5040\])\], \[3628800, 30240\])

### md:eval(md:native(`mul(6, 5040)`, \[6, 5040\]), ?V43)

- md:eval(md:native(`mul(6, 5040)`, \[6, 5040\]), 30240)

### md:all\_native(\[6, 5040\])

Yes.

### md:apply(div, \[3628800, 30240\], ?W43)

- md:apply(div, \[3628800, 30240\], 120)

### md:calculate(div, \[3628800, 30240\], ?X43)

- md:calculate(div, \[3628800, 30240\], 120)

### md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(30240, 0)`, `decimal(Y43, Z43)`)

- md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(30240, 0)`, `decimal(120, 0)`)

### md:srl\_decimal\_places(1, 120, ?A44)

- md:srl\_decimal\_places(1, 120, 0)

### md:srl\_decimal\_precision(1, 120, 1, 0, 0, ?B44)

- md:srl\_decimal\_precision(1, 120, 1, 0, 0, 0)

### md:srl\_decimal\_round(120, 0, 1, ?C44)

- md:srl\_decimal\_round(120, 0, 1, 120)

### md:srl\_decimal\_round\_(-1, 120, ?D44)

- md:srl\_decimal\_round\_(-1, 120, 120)

### md:srl\_decimal\_quotient\_sign(3628800, 30240, 120, ?E44)

- md:srl\_decimal\_quotient\_sign(3628800, 30240, 120, 120)

### md:shortest(120, 0, ?F44)

- md:shortest(120, 0, 120)

### md:compare(eq, 8, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(8, 7, ?G44)

- md:order(8, 7, "\>")

### md:srl\_compare(8, 7, ?H44)

- md:srl\_compare(8, 7, "\>")

### md:compare(eq, 9, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(9, 7, ?I44)

- md:order(9, 7, "\>")

### md:srl\_compare(9, 7, ?J44)

- md:srl\_compare(9, 7, "\>")

### md:compare(eq, 10, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(10, 7, ?K44)

- md:order(10, 7, "\>")

### md:srl\_compare(10, 7, ?L44)

- md:srl\_compare(10, 7, "\>")

### md:compare(eq, 11, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(11, 7, ?M44)

- md:order(11, 7, "\>")

### md:srl\_compare(11, 7, ?N44)

- md:srl\_compare(11, 7, "\>")

### md:compare(eq, 12, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(12, 7, ?O44)

- md:order(12, 7, "\>")

### md:srl\_compare(12, 7, ?P44)

- md:srl\_compare(12, 7, "\>")

### md:compare(eq, 13, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(13, 7, ?Q44)

- md:order(13, 7, "\>")

### md:srl\_compare(13, 7, ?R44)

- md:srl\_compare(13, 7, "\>")

### md:compare(eq, 14, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(14, 7, ?S44)

- md:order(14, 7, "\>")

### md:srl\_compare(14, 7, ?T44)

- md:srl\_compare(14, 7, "\>")

### md:compare(eq, 15, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(15, 7, ?U44)

- md:order(15, 7, "\>")

### md:srl\_compare(15, 7, ?V44)

- md:srl\_compare(15, 7, "\>")

### md:compare(eq, 16, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(16, 7, ?W44)

- md:order(16, 7, "\>")

### md:srl\_compare(16, 7, ?X44)

- md:srl\_compare(16, 7, "\>")

### md:compare(eq, 17, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(17, 7, ?Y44)

- md:order(17, 7, "\>")

### md:srl\_compare(17, 7, ?Z44)

- md:srl\_compare(17, 7, "\>")

### md:compare(eq, 18, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(18, 7, ?A45)

- md:order(18, 7, "\>")

### md:srl\_compare(18, 7, ?B45)

- md:srl\_compare(18, 7, "\>")

### md:compare(eq, 19, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(19, 7, ?C45)

- md:order(19, 7, "\>")

### md:srl\_compare(19, 7, ?D45)

- md:srl\_compare(19, 7, "\>")

### md:compare(eq, 20, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(20, 7, ?E45)

- md:order(20, 7, "\>")

### md:srl\_compare(20, 7, ?F45)

- md:srl\_compare(20, 7, "\>")

### md:compare(eq, 21, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(21, 7, ?G45)

- md:order(21, 7, "\>")

### md:srl\_compare(21, 7, ?H45)

- md:srl\_compare(21, 7, "\>")

### md:compare(eq, 22, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(22, 7, ?I45)

- md:order(22, 7, "\>")

### md:srl\_compare(22, 7, ?J45)

- md:srl\_compare(22, 7, "\>")

### md:compare(eq, 23, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(23, 7, ?K45)

- md:order(23, 7, "\>")

### md:srl\_compare(23, 7, ?L45)

- md:srl\_compare(23, 7, "\>")

### md:compare(eq, 24, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(24, 7, ?M45)

- md:order(24, 7, "\>")

### md:srl\_compare(24, 7, ?N45)

- md:srl\_compare(24, 7, "\>")

### md:compare(eq, 25, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(25, 7, ?O45)

- md:order(25, 7, "\>")

### md:srl\_compare(25, 7, ?P45)

- md:srl\_compare(25, 7, "\>")

### md:compare(eq, 26, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(26, 7, ?Q45)

- md:order(26, 7, "\>")

### md:srl\_compare(26, 7, ?R45)

- md:srl\_compare(26, 7, "\>")

### md:compare(eq, 27, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(27, 7, ?S45)

- md:order(27, 7, "\>")

### md:srl\_compare(27, 7, ?T45)

- md:srl\_compare(27, 7, "\>")

### md:compare(eq, 28, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(28, 7, ?U45)

- md:order(28, 7, "\>")

### md:srl\_compare(28, 7, ?V45)

- md:srl\_compare(28, 7, "\>")

### md:compare(eq, 29, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(29, 7, ?W45)

- md:order(29, 7, "\>")

### md:srl\_compare(29, 7, ?X45)

- md:srl\_compare(29, 7, "\>")

### md:compare(eq, 30, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(30, 7, ?Y45)

- md:order(30, 7, "\>")

### md:srl\_compare(30, 7, ?Z45)

- md:srl\_compare(30, 7, "\>")

### md:compare(eq, 31, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(31, 7, ?A46)

- md:order(31, 7, "\>")

### md:srl\_compare(31, 7, ?B46)

- md:srl\_compare(31, 7, "\>")

### md:compare(eq, 32, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(32, 7, ?C46)

- md:order(32, 7, "\>")

### md:srl\_compare(32, 7, ?D46)

- md:srl\_compare(32, 7, "\>")

### md:compare(eq, 33, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(33, 7, ?E46)

- md:order(33, 7, "\>")

### md:srl\_compare(33, 7, ?F46)

- md:srl\_compare(33, 7, "\>")

### md:compare(eq, 34, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(34, 7, ?G46)

- md:order(34, 7, "\>")

### md:srl\_compare(34, 7, ?H46)

- md:srl\_compare(34, 7, "\>")

### md:compare(eq, 35, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(35, 7, ?I46)

- md:order(35, 7, "\>")

### md:srl\_compare(35, 7, ?J46)

- md:srl\_compare(35, 7, "\>")

### md:compare(eq, 36, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(36, 7, ?K46)

- md:order(36, 7, "\>")

### md:srl\_compare(36, 7, ?L46)

- md:srl\_compare(36, 7, "\>")

### md:compare(eq, 37, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(37, 7, ?M46)

- md:order(37, 7, "\>")

### md:srl\_compare(37, 7, ?N46)

- md:srl\_compare(37, 7, "\>")

### md:compare(eq, 38, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(38, 7, ?O46)

- md:order(38, 7, "\>")

### md:srl\_compare(38, 7, ?P46)

- md:srl\_compare(38, 7, "\>")

### md:compare(eq, 39, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(39, 7, ?Q46)

- md:order(39, 7, "\>")

### md:srl\_compare(39, 7, ?R46)

- md:srl\_compare(39, 7, "\>")

### md:compare(eq, 40, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(40, 7, ?S46)

- md:order(40, 7, "\>")

### md:srl\_compare(40, 7, ?T46)

- md:srl\_compare(40, 7, "\>")

### md:compare(eq, 41, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(41, 7, ?U46)

- md:order(41, 7, "\>")

### md:srl\_compare(41, 7, ?V46)

- md:srl\_compare(41, 7, "\>")

### md:compare(eq, 42, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(42, 7, ?W46)

- md:order(42, 7, "\>")

### md:srl\_compare(42, 7, ?X46)

- md:srl\_compare(42, 7, "\>")

### md:compare(eq, 43, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(43, 7, ?Y46)

- md:order(43, 7, "\>")

### md:srl\_compare(43, 7, ?Z46)

- md:srl\_compare(43, 7, "\>")

### md:compare(eq, 44, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(44, 7, ?A47)

- md:order(44, 7, "\>")

### md:srl\_compare(44, 7, ?B47)

- md:srl\_compare(44, 7, "\>")

### md:compare(eq, 45, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(45, 7, ?C47)

- md:order(45, 7, "\>")

### md:srl\_compare(45, 7, ?D47)

- md:srl\_compare(45, 7, "\>")

### md:compare(eq, 46, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(46, 7, ?E47)

- md:order(46, 7, "\>")

### md:srl\_compare(46, 7, ?F47)

- md:srl\_compare(46, 7, "\>")

### md:compare(eq, 47, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(47, 7, ?G47)

- md:order(47, 7, "\>")

### md:srl\_compare(47, 7, ?H47)

- md:srl\_compare(47, 7, "\>")

### md:compare(eq, 48, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(48, 7, ?I47)

- md:order(48, 7, "\>")

### md:srl\_compare(48, 7, ?J47)

- md:srl\_compare(48, 7, "\>")

### md:compare(eq, 49, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(49, 7, ?K47)

- md:order(49, 7, "\>")

### md:srl\_compare(49, 7, ?L47)

- md:srl\_compare(49, 7, "\>")

### md:compare(eq, 50, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(50, 7, ?M47)

- md:order(50, 7, "\>")

### md:srl\_compare(50, 7, ?N47)

- md:srl\_compare(50, 7, "\>")

### md:compare(eq, 51, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(51, 7, ?O47)

- md:order(51, 7, "\>")

### md:srl\_compare(51, 7, ?P47)

- md:srl\_compare(51, 7, "\>")

### md:compare(eq, 52, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(52, 7, ?Q47)

- md:order(52, 7, "\>")

### md:srl\_compare(52, 7, ?R47)

- md:srl\_compare(52, 7, "\>")

### md:compare(eq, 53, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(53, 7, ?S47)

- md:order(53, 7, "\>")

### md:srl\_compare(53, 7, ?T47)

- md:srl\_compare(53, 7, "\>")

### md:compare(eq, 54, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(54, 7, ?U47)

- md:order(54, 7, "\>")

### md:srl\_compare(54, 7, ?V47)

- md:srl\_compare(54, 7, "\>")

### md:compare(eq, 55, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(55, 7, ?W47)

- md:order(55, 7, "\>")

### md:srl\_compare(55, 7, ?X47)

- md:srl\_compare(55, 7, "\>")

### md:compare(eq, 56, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(56, 7, ?Y47)

- md:order(56, 7, "\>")

### md:srl\_compare(56, 7, ?Z47)

- md:srl\_compare(56, 7, "\>")

### md:compare(eq, 57, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(57, 7, ?A48)

- md:order(57, 7, "\>")

### md:srl\_compare(57, 7, ?B48)

- md:srl\_compare(57, 7, "\>")

### md:compare(eq, 58, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(58, 7, ?C48)

- md:order(58, 7, "\>")

### md:srl\_compare(58, 7, ?D48)

- md:srl\_compare(58, 7, "\>")

### md:compare(eq, 59, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(59, 7, ?E48)

- md:order(59, 7, "\>")

### md:srl\_compare(59, 7, ?F48)

- md:srl\_compare(59, 7, "\>")

### md:compare(eq, 60, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(60, 7, ?G48)

- md:order(60, 7, "\>")

### md:srl\_compare(60, 7, ?H48)

- md:srl\_compare(60, 7, "\>")

### md:compare(eq, 61, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(61, 7, ?I48)

- md:order(61, 7, "\>")

### md:srl\_compare(61, 7, ?J48)

- md:srl\_compare(61, 7, "\>")

### md:compare(eq, 62, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(62, 7, ?K48)

- md:order(62, 7, "\>")

### md:srl\_compare(62, 7, ?L48)

- md:srl\_compare(62, 7, "\>")

### md:compare(eq, 63, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(63, 7, ?M48)

- md:order(63, 7, "\>")

### md:srl\_compare(63, 7, ?N48)

- md:srl\_compare(63, 7, "\>")

### md:compare(eq, 64, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(64, 7, ?O48)

- md:order(64, 7, "\>")

### md:srl\_compare(64, 7, ?P48)

- md:srl\_compare(64, 7, "\>")

### md:compare(eq, 65, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(65, 7, ?Q48)

- md:order(65, 7, "\>")

### md:srl\_compare(65, 7, ?R48)

- md:srl\_compare(65, 7, "\>")

### md:compare(eq, 66, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(66, 7, ?S48)

- md:order(66, 7, "\>")

### md:srl\_compare(66, 7, ?T48)

- md:srl\_compare(66, 7, "\>")

### md:compare(eq, 67, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(67, 7, ?U48)

- md:order(67, 7, "\>")

### md:srl\_compare(67, 7, ?V48)

- md:srl\_compare(67, 7, "\>")

### md:compare(eq, 68, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(68, 7, ?W48)

- md:order(68, 7, "\>")

### md:srl\_compare(68, 7, ?X48)

- md:srl\_compare(68, 7, "\>")

### md:compare(eq, 69, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(69, 7, ?Y48)

- md:order(69, 7, "\>")

### md:srl\_compare(69, 7, ?Z48)

- md:srl\_compare(69, 7, "\>")

### md:compare(eq, 70, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(70, 7, ?A49)

- md:order(70, 7, "\>")

### md:srl\_compare(70, 7, ?B49)

- md:srl\_compare(70, 7, "\>")

### md:compare(eq, 71, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(71, 7, ?C49)

- md:order(71, 7, "\>")

### md:srl\_compare(71, 7, ?D49)

- md:srl\_compare(71, 7, "\>")

### md:compare(eq, 72, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(72, 7, ?E49)

- md:order(72, 7, "\>")

### md:srl\_compare(72, 7, ?F49)

- md:srl\_compare(72, 7, "\>")

### md:compare(eq, 73, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(73, 7, ?G49)

- md:order(73, 7, "\>")

### md:srl\_compare(73, 7, ?H49)

- md:srl\_compare(73, 7, "\>")

### md:compare(eq, 74, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(74, 7, ?I49)

- md:order(74, 7, "\>")

### md:srl\_compare(74, 7, ?J49)

- md:srl\_compare(74, 7, "\>")

### md:compare(eq, 75, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(75, 7, ?K49)

- md:order(75, 7, "\>")

### md:srl\_compare(75, 7, ?L49)

- md:srl\_compare(75, 7, "\>")

### md:compare(eq, 76, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(76, 7, ?M49)

- md:order(76, 7, "\>")

### md:srl\_compare(76, 7, ?N49)

- md:srl\_compare(76, 7, "\>")

### md:compare(eq, 77, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(77, 7, ?O49)

- md:order(77, 7, "\>")

### md:srl\_compare(77, 7, ?P49)

- md:srl\_compare(77, 7, "\>")

### md:compare(eq, 78, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(78, 7, ?Q49)

- md:order(78, 7, "\>")

### md:srl\_compare(78, 7, ?R49)

- md:srl\_compare(78, 7, "\>")

### md:compare(eq, 79, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(79, 7, ?S49)

- md:order(79, 7, "\>")

### md:srl\_compare(79, 7, ?T49)

- md:srl\_compare(79, 7, "\>")

### md:compare(eq, 80, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(80, 7, ?U49)

- md:order(80, 7, "\>")

### md:srl\_compare(80, 7, ?V49)

- md:srl\_compare(80, 7, "\>")

### md:compare(eq, 81, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(81, 7, ?W49)

- md:order(81, 7, "\>")

### md:srl\_compare(81, 7, ?X49)

- md:srl\_compare(81, 7, "\>")

### md:compare(eq, 82, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(82, 7, ?Y49)

- md:order(82, 7, "\>")

### md:srl\_compare(82, 7, ?Z49)

- md:srl\_compare(82, 7, "\>")

### md:compare(eq, 83, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(83, 7, ?A50)

- md:order(83, 7, "\>")

### md:srl\_compare(83, 7, ?B50)

- md:srl\_compare(83, 7, "\>")

### md:compare(eq, 84, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(84, 7, ?C50)

- md:order(84, 7, "\>")

### md:srl\_compare(84, 7, ?D50)

- md:srl\_compare(84, 7, "\>")

### md:compare(eq, 85, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(85, 7, ?E50)

- md:order(85, 7, "\>")

### md:srl\_compare(85, 7, ?F50)

- md:srl\_compare(85, 7, "\>")

### md:compare(eq, 86, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(86, 7, ?G50)

- md:order(86, 7, "\>")

### md:srl\_compare(86, 7, ?H50)

- md:srl\_compare(86, 7, "\>")

### md:compare(eq, 87, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(87, 7, ?I50)

- md:order(87, 7, "\>")

### md:srl\_compare(87, 7, ?J50)

- md:srl\_compare(87, 7, "\>")

### md:compare(eq, 88, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(88, 7, ?K50)

- md:order(88, 7, "\>")

### md:srl\_compare(88, 7, ?L50)

- md:srl\_compare(88, 7, "\>")

### md:compare(eq, 89, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(89, 7, ?M50)

- md:order(89, 7, "\>")

### md:srl\_compare(89, 7, ?N50)

- md:srl\_compare(89, 7, "\>")

### md:compare(eq, 90, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(90, 7, ?O50)

- md:order(90, 7, "\>")

### md:srl\_compare(90, 7, ?P50)

- md:srl\_compare(90, 7, "\>")

### md:compare(eq, 91, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(91, 7, ?Q50)

- md:order(91, 7, "\>")

### md:srl\_compare(91, 7, ?R50)

- md:srl\_compare(91, 7, "\>")

### md:compare(eq, 92, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(92, 7, ?S50)

- md:order(92, 7, "\>")

### md:srl\_compare(92, 7, ?T50)

- md:srl\_compare(92, 7, "\>")

### md:compare(eq, 93, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(93, 7, ?U50)

- md:order(93, 7, "\>")

### md:srl\_compare(93, 7, ?V50)

- md:srl\_compare(93, 7, "\>")

### md:compare(eq, 94, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(94, 7, ?W50)

- md:order(94, 7, "\>")

### md:srl\_compare(94, 7, ?X50)

- md:srl\_compare(94, 7, "\>")

### md:compare(eq, 95, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(95, 7, ?Y50)

- md:order(95, 7, "\>")

### md:srl\_compare(95, 7, ?Z50)

- md:srl\_compare(95, 7, "\>")

### md:compare(eq, 96, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(96, 7, ?A51)

- md:order(96, 7, "\>")

### md:srl\_compare(96, 7, ?B51)

- md:srl\_compare(96, 7, "\>")

### md:compare(eq, 97, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(97, 7, ?C51)

- md:order(97, 7, "\>")

### md:srl\_compare(97, 7, ?D51)

- md:srl\_compare(97, 7, "\>")

### md:compare(eq, 98, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(98, 7, ?E51)

- md:order(98, 7, "\>")

### md:srl\_compare(98, 7, ?F51)

- md:srl\_compare(98, 7, "\>")

### md:compare(eq, 99, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(99, 7, ?G51)

- md:order(99, 7, "\>")

### md:srl\_compare(99, 7, ?H51)

- md:srl\_compare(99, 7, "\>")

### md:compare(eq, 100, md:native(`sub(10, 3)`, \[10, 3\]))

No.

### md:order(100, 7, ?I51)

- md:order(100, 7, "\>")

### md:srl\_compare(100, 7, ?J51)

- md:srl\_compare(100, 7, "\>")

### factorial(4, ?F)

- factorial(4, 24)

### md:compare(eq, 0, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:eval(md:native(`sub(12, 4)`, \[12, 4\]), ?K51)

- md:eval(md:native(`sub(12, 4)`, \[12, 4\]), 8)

### md:all\_native(\[12, 4\])

Yes.

### md:compare(eq, 1, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 2, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 3, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 4, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 5, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 6, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 7, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 8, md:native(`sub(12, 4)`, \[12, 4\]))

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(24, 40320), [24, 40320]))`)

- md:is(495, `div(479001600, struct('md:native', mul(24, 40320), [24, 40320]))`)

### md:eval(`div(479001600, struct('md:native', mul(24, 40320), [24, 40320]))`, ?L51)

- md:eval(`div(479001600, struct('md:native', mul(24, 40320), [24, 40320]))`, 495)

### md:eval\_args(\[479001600, md:native(`mul(24, 40320)`, \[24, 40320\])\], ?M51)

- md:eval\_args(\[479001600, md:native(`mul(24, 40320)`, \[24, 40320\])\], \[479001600, 967680\])

### md:eval(md:native(`mul(24, 40320)`, \[24, 40320\]), ?N51)

- md:eval(md:native(`mul(24, 40320)`, \[24, 40320\]), 967680)

### md:all\_native(\[24, 40320\])

Yes.

### md:apply(div, \[479001600, 967680\], ?O51)

- md:apply(div, \[479001600, 967680\], 495)

### md:calculate(div, \[479001600, 967680\], ?P51)

- md:calculate(div, \[479001600, 967680\], 495)

### md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(967680, 0)`, `decimal(Q51, R51)`)

- md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(967680, 0)`, `decimal(495, 0)`)

### md:srl\_decimal\_places(1, 495, ?S51)

- md:srl\_decimal\_places(1, 495, 0)

### md:srl\_decimal\_precision(1, 495, 1, 0, 0, ?T51)

- md:srl\_decimal\_precision(1, 495, 1, 0, 0, 0)

### md:srl\_decimal\_round(495, 0, 1, ?U51)

- md:srl\_decimal\_round(495, 0, 1, 495)

### md:srl\_decimal\_round\_(-1, 495, ?V51)

- md:srl\_decimal\_round\_(-1, 495, 495)

### md:srl\_decimal\_quotient\_sign(479001600, 967680, 495, ?W51)

- md:srl\_decimal\_quotient\_sign(479001600, 967680, 495, 495)

### md:shortest(495, 0, ?X51)

- md:shortest(495, 0, 495)

### md:compare(eq, 9, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 10, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 11, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 12, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 13, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 14, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 15, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 16, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 17, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 18, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 19, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 20, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 21, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 22, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 23, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 24, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 25, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 26, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 27, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 28, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 29, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 30, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 31, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 32, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 33, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 34, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 35, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 36, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 37, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 38, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 39, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 40, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 41, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 42, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 43, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 44, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 45, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 46, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 47, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 48, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 49, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 50, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 51, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 52, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 53, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 54, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 55, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 56, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 57, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 58, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 59, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 60, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 61, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 62, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 63, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 64, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 65, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 66, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 67, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 68, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 69, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 70, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 71, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 72, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 73, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 74, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 75, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 76, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 77, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 78, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 79, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 80, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 81, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 82, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 83, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 84, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 85, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 86, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 87, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 88, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 89, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 90, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 91, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 92, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 93, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 94, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 95, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 96, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 97, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 98, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 99, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 100, md:native(`sub(12, 4)`, \[12, 4\]))

No.

### md:compare(eq, 0, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:eval(md:native(`sub(10, 4)`, \[10, 4\]), ?Y51)

- md:eval(md:native(`sub(10, 4)`, \[10, 4\]), 6)

### md:all\_native(\[10, 4\])

Yes.

### md:order(0, 6, ?Z51)

- md:order(0, 6, "\<")

### md:srl\_compare(0, 6, ?A52)

- md:srl\_compare(0, 6, "\<")

### md:compare(eq, 1, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(1, 6, ?B52)

- md:order(1, 6, "\<")

### md:srl\_compare(1, 6, ?C52)

- md:srl\_compare(1, 6, "\<")

### md:compare(eq, 2, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(2, 6, ?D52)

- md:order(2, 6, "\<")

### md:srl\_compare(2, 6, ?E52)

- md:srl\_compare(2, 6, "\<")

### md:compare(eq, 3, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(3, 6, ?F52)

- md:order(3, 6, "\<")

### md:srl\_compare(3, 6, ?G52)

- md:srl\_compare(3, 6, "\<")

### md:compare(eq, 4, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(4, 6, ?H52)

- md:order(4, 6, "\<")

### md:srl\_compare(4, 6, ?I52)

- md:srl\_compare(4, 6, "\<")

### md:compare(eq, 5, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(5, 6, ?J52)

- md:order(5, 6, "\<")

### md:srl\_compare(5, 6, ?K52)

- md:srl\_compare(5, 6, "\<")

### md:compare(eq, 6, md:native(`sub(10, 4)`, \[10, 4\]))

Yes.

### md:order(6, 6, ?L52)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?M52)

- md:srl\_compare(6, 6, "=")

### md:number(720)

Yes.

### md:is(?J1, `div(3628800, struct('md:native', mul(24, 720), [24, 720]))`)

- md:is(210, `div(3628800, struct('md:native', mul(24, 720), [24, 720]))`)

### md:eval(`div(3628800, struct('md:native', mul(24, 720), [24, 720]))`, ?N52)

- md:eval(`div(3628800, struct('md:native', mul(24, 720), [24, 720]))`, 210)

### md:eval\_args(\[3628800, md:native(`mul(24, 720)`, \[24, 720\])\], ?O52)

- md:eval\_args(\[3628800, md:native(`mul(24, 720)`, \[24, 720\])\], \[3628800, 17280\])

### md:eval(md:native(`mul(24, 720)`, \[24, 720\]), ?P52)

- md:eval(md:native(`mul(24, 720)`, \[24, 720\]), 17280)

### md:all\_native(\[24, 720\])

Yes.

### md:apply(div, \[3628800, 17280\], ?Q52)

- md:apply(div, \[3628800, 17280\], 210)

### md:calculate(div, \[3628800, 17280\], ?R52)

- md:calculate(div, \[3628800, 17280\], 210)

### md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(17280, 0)`, `decimal(S52, T52)`)

- md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(17280, 0)`, `decimal(210, 0)`)

### md:srl\_decimal\_places(1, 210, ?U52)

- md:srl\_decimal\_places(1, 210, 0)

### md:srl\_decimal\_precision(1, 210, 1, 0, 0, ?V52)

- md:srl\_decimal\_precision(1, 210, 1, 0, 0, 0)

### md:srl\_decimal\_round(210, 0, 1, ?W52)

- md:srl\_decimal\_round(210, 0, 1, 210)

### md:srl\_decimal\_round\_(-1, 210, ?X52)

- md:srl\_decimal\_round\_(-1, 210, 210)

### md:srl\_decimal\_quotient\_sign(3628800, 17280, 210, ?Y52)

- md:srl\_decimal\_quotient\_sign(3628800, 17280, 210, 210)

### md:shortest(210, 0, ?Z52)

- md:shortest(210, 0, 210)

### md:compare(eq, 7, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(7, 6, ?A53)

- md:order(7, 6, "\>")

### md:srl\_compare(7, 6, ?B53)

- md:srl\_compare(7, 6, "\>")

### md:compare(eq, 8, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(8, 6, ?C53)

- md:order(8, 6, "\>")

### md:srl\_compare(8, 6, ?D53)

- md:srl\_compare(8, 6, "\>")

### md:compare(eq, 9, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(9, 6, ?E53)

- md:order(9, 6, "\>")

### md:srl\_compare(9, 6, ?F53)

- md:srl\_compare(9, 6, "\>")

### md:compare(eq, 10, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(10, 6, ?G53)

- md:order(10, 6, "\>")

### md:srl\_compare(10, 6, ?H53)

- md:srl\_compare(10, 6, "\>")

### md:compare(eq, 11, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(11, 6, ?I53)

- md:order(11, 6, "\>")

### md:srl\_compare(11, 6, ?J53)

- md:srl\_compare(11, 6, "\>")

### md:compare(eq, 12, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(12, 6, ?K53)

- md:order(12, 6, "\>")

### md:srl\_compare(12, 6, ?L53)

- md:srl\_compare(12, 6, "\>")

### md:compare(eq, 13, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(13, 6, ?M53)

- md:order(13, 6, "\>")

### md:srl\_compare(13, 6, ?N53)

- md:srl\_compare(13, 6, "\>")

### md:compare(eq, 14, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(14, 6, ?O53)

- md:order(14, 6, "\>")

### md:srl\_compare(14, 6, ?P53)

- md:srl\_compare(14, 6, "\>")

### md:compare(eq, 15, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(15, 6, ?Q53)

- md:order(15, 6, "\>")

### md:srl\_compare(15, 6, ?R53)

- md:srl\_compare(15, 6, "\>")

### md:compare(eq, 16, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(16, 6, ?S53)

- md:order(16, 6, "\>")

### md:srl\_compare(16, 6, ?T53)

- md:srl\_compare(16, 6, "\>")

### md:compare(eq, 17, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(17, 6, ?U53)

- md:order(17, 6, "\>")

### md:srl\_compare(17, 6, ?V53)

- md:srl\_compare(17, 6, "\>")

### md:compare(eq, 18, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(18, 6, ?W53)

- md:order(18, 6, "\>")

### md:srl\_compare(18, 6, ?X53)

- md:srl\_compare(18, 6, "\>")

### md:compare(eq, 19, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(19, 6, ?Y53)

- md:order(19, 6, "\>")

### md:srl\_compare(19, 6, ?Z53)

- md:srl\_compare(19, 6, "\>")

### md:compare(eq, 20, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(20, 6, ?A54)

- md:order(20, 6, "\>")

### md:srl\_compare(20, 6, ?B54)

- md:srl\_compare(20, 6, "\>")

### md:compare(eq, 21, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(21, 6, ?C54)

- md:order(21, 6, "\>")

### md:srl\_compare(21, 6, ?D54)

- md:srl\_compare(21, 6, "\>")

### md:compare(eq, 22, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(22, 6, ?E54)

- md:order(22, 6, "\>")

### md:srl\_compare(22, 6, ?F54)

- md:srl\_compare(22, 6, "\>")

### md:compare(eq, 23, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(23, 6, ?G54)

- md:order(23, 6, "\>")

### md:srl\_compare(23, 6, ?H54)

- md:srl\_compare(23, 6, "\>")

### md:compare(eq, 24, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(24, 6, ?I54)

- md:order(24, 6, "\>")

### md:srl\_compare(24, 6, ?J54)

- md:srl\_compare(24, 6, "\>")

### md:compare(eq, 25, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(25, 6, ?K54)

- md:order(25, 6, "\>")

### md:srl\_compare(25, 6, ?L54)

- md:srl\_compare(25, 6, "\>")

### md:compare(eq, 26, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(26, 6, ?M54)

- md:order(26, 6, "\>")

### md:srl\_compare(26, 6, ?N54)

- md:srl\_compare(26, 6, "\>")

### md:compare(eq, 27, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(27, 6, ?O54)

- md:order(27, 6, "\>")

### md:srl\_compare(27, 6, ?P54)

- md:srl\_compare(27, 6, "\>")

### md:compare(eq, 28, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(28, 6, ?Q54)

- md:order(28, 6, "\>")

### md:srl\_compare(28, 6, ?R54)

- md:srl\_compare(28, 6, "\>")

### md:compare(eq, 29, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(29, 6, ?S54)

- md:order(29, 6, "\>")

### md:srl\_compare(29, 6, ?T54)

- md:srl\_compare(29, 6, "\>")

### md:compare(eq, 30, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(30, 6, ?U54)

- md:order(30, 6, "\>")

### md:srl\_compare(30, 6, ?V54)

- md:srl\_compare(30, 6, "\>")

### md:compare(eq, 31, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(31, 6, ?W54)

- md:order(31, 6, "\>")

### md:srl\_compare(31, 6, ?X54)

- md:srl\_compare(31, 6, "\>")

### md:compare(eq, 32, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(32, 6, ?Y54)

- md:order(32, 6, "\>")

### md:srl\_compare(32, 6, ?Z54)

- md:srl\_compare(32, 6, "\>")

### md:compare(eq, 33, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(33, 6, ?A55)

- md:order(33, 6, "\>")

### md:srl\_compare(33, 6, ?B55)

- md:srl\_compare(33, 6, "\>")

### md:compare(eq, 34, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(34, 6, ?C55)

- md:order(34, 6, "\>")

### md:srl\_compare(34, 6, ?D55)

- md:srl\_compare(34, 6, "\>")

### md:compare(eq, 35, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(35, 6, ?E55)

- md:order(35, 6, "\>")

### md:srl\_compare(35, 6, ?F55)

- md:srl\_compare(35, 6, "\>")

### md:compare(eq, 36, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(36, 6, ?G55)

- md:order(36, 6, "\>")

### md:srl\_compare(36, 6, ?H55)

- md:srl\_compare(36, 6, "\>")

### md:compare(eq, 37, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(37, 6, ?I55)

- md:order(37, 6, "\>")

### md:srl\_compare(37, 6, ?J55)

- md:srl\_compare(37, 6, "\>")

### md:compare(eq, 38, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(38, 6, ?K55)

- md:order(38, 6, "\>")

### md:srl\_compare(38, 6, ?L55)

- md:srl\_compare(38, 6, "\>")

### md:compare(eq, 39, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(39, 6, ?M55)

- md:order(39, 6, "\>")

### md:srl\_compare(39, 6, ?N55)

- md:srl\_compare(39, 6, "\>")

### md:compare(eq, 40, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(40, 6, ?O55)

- md:order(40, 6, "\>")

### md:srl\_compare(40, 6, ?P55)

- md:srl\_compare(40, 6, "\>")

### md:compare(eq, 41, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(41, 6, ?Q55)

- md:order(41, 6, "\>")

### md:srl\_compare(41, 6, ?R55)

- md:srl\_compare(41, 6, "\>")

### md:compare(eq, 42, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(42, 6, ?S55)

- md:order(42, 6, "\>")

### md:srl\_compare(42, 6, ?T55)

- md:srl\_compare(42, 6, "\>")

### md:compare(eq, 43, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(43, 6, ?U55)

- md:order(43, 6, "\>")

### md:srl\_compare(43, 6, ?V55)

- md:srl\_compare(43, 6, "\>")

### md:compare(eq, 44, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(44, 6, ?W55)

- md:order(44, 6, "\>")

### md:srl\_compare(44, 6, ?X55)

- md:srl\_compare(44, 6, "\>")

### md:compare(eq, 45, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(45, 6, ?Y55)

- md:order(45, 6, "\>")

### md:srl\_compare(45, 6, ?Z55)

- md:srl\_compare(45, 6, "\>")

### md:compare(eq, 46, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(46, 6, ?A56)

- md:order(46, 6, "\>")

### md:srl\_compare(46, 6, ?B56)

- md:srl\_compare(46, 6, "\>")

### md:compare(eq, 47, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(47, 6, ?C56)

- md:order(47, 6, "\>")

### md:srl\_compare(47, 6, ?D56)

- md:srl\_compare(47, 6, "\>")

### md:compare(eq, 48, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(48, 6, ?E56)

- md:order(48, 6, "\>")

### md:srl\_compare(48, 6, ?F56)

- md:srl\_compare(48, 6, "\>")

### md:compare(eq, 49, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(49, 6, ?G56)

- md:order(49, 6, "\>")

### md:srl\_compare(49, 6, ?H56)

- md:srl\_compare(49, 6, "\>")

### md:compare(eq, 50, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(50, 6, ?I56)

- md:order(50, 6, "\>")

### md:srl\_compare(50, 6, ?J56)

- md:srl\_compare(50, 6, "\>")

### md:compare(eq, 51, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(51, 6, ?K56)

- md:order(51, 6, "\>")

### md:srl\_compare(51, 6, ?L56)

- md:srl\_compare(51, 6, "\>")

### md:compare(eq, 52, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(52, 6, ?M56)

- md:order(52, 6, "\>")

### md:srl\_compare(52, 6, ?N56)

- md:srl\_compare(52, 6, "\>")

### md:compare(eq, 53, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(53, 6, ?O56)

- md:order(53, 6, "\>")

### md:srl\_compare(53, 6, ?P56)

- md:srl\_compare(53, 6, "\>")

### md:compare(eq, 54, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(54, 6, ?Q56)

- md:order(54, 6, "\>")

### md:srl\_compare(54, 6, ?R56)

- md:srl\_compare(54, 6, "\>")

### md:compare(eq, 55, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(55, 6, ?S56)

- md:order(55, 6, "\>")

### md:srl\_compare(55, 6, ?T56)

- md:srl\_compare(55, 6, "\>")

### md:compare(eq, 56, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(56, 6, ?U56)

- md:order(56, 6, "\>")

### md:srl\_compare(56, 6, ?V56)

- md:srl\_compare(56, 6, "\>")

### md:compare(eq, 57, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(57, 6, ?W56)

- md:order(57, 6, "\>")

### md:srl\_compare(57, 6, ?X56)

- md:srl\_compare(57, 6, "\>")

### md:compare(eq, 58, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(58, 6, ?Y56)

- md:order(58, 6, "\>")

### md:srl\_compare(58, 6, ?Z56)

- md:srl\_compare(58, 6, "\>")

### md:compare(eq, 59, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(59, 6, ?A57)

- md:order(59, 6, "\>")

### md:srl\_compare(59, 6, ?B57)

- md:srl\_compare(59, 6, "\>")

### md:compare(eq, 60, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(60, 6, ?C57)

- md:order(60, 6, "\>")

### md:srl\_compare(60, 6, ?D57)

- md:srl\_compare(60, 6, "\>")

### md:compare(eq, 61, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(61, 6, ?E57)

- md:order(61, 6, "\>")

### md:srl\_compare(61, 6, ?F57)

- md:srl\_compare(61, 6, "\>")

### md:compare(eq, 62, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(62, 6, ?G57)

- md:order(62, 6, "\>")

### md:srl\_compare(62, 6, ?H57)

- md:srl\_compare(62, 6, "\>")

### md:compare(eq, 63, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(63, 6, ?I57)

- md:order(63, 6, "\>")

### md:srl\_compare(63, 6, ?J57)

- md:srl\_compare(63, 6, "\>")

### md:compare(eq, 64, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(64, 6, ?K57)

- md:order(64, 6, "\>")

### md:srl\_compare(64, 6, ?L57)

- md:srl\_compare(64, 6, "\>")

### md:compare(eq, 65, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(65, 6, ?M57)

- md:order(65, 6, "\>")

### md:srl\_compare(65, 6, ?N57)

- md:srl\_compare(65, 6, "\>")

### md:compare(eq, 66, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(66, 6, ?O57)

- md:order(66, 6, "\>")

### md:srl\_compare(66, 6, ?P57)

- md:srl\_compare(66, 6, "\>")

### md:compare(eq, 67, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(67, 6, ?Q57)

- md:order(67, 6, "\>")

### md:srl\_compare(67, 6, ?R57)

- md:srl\_compare(67, 6, "\>")

### md:compare(eq, 68, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(68, 6, ?S57)

- md:order(68, 6, "\>")

### md:srl\_compare(68, 6, ?T57)

- md:srl\_compare(68, 6, "\>")

### md:compare(eq, 69, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(69, 6, ?U57)

- md:order(69, 6, "\>")

### md:srl\_compare(69, 6, ?V57)

- md:srl\_compare(69, 6, "\>")

### md:compare(eq, 70, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(70, 6, ?W57)

- md:order(70, 6, "\>")

### md:srl\_compare(70, 6, ?X57)

- md:srl\_compare(70, 6, "\>")

### md:compare(eq, 71, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(71, 6, ?Y57)

- md:order(71, 6, "\>")

### md:srl\_compare(71, 6, ?Z57)

- md:srl\_compare(71, 6, "\>")

### md:compare(eq, 72, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(72, 6, ?A58)

- md:order(72, 6, "\>")

### md:srl\_compare(72, 6, ?B58)

- md:srl\_compare(72, 6, "\>")

### md:compare(eq, 73, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(73, 6, ?C58)

- md:order(73, 6, "\>")

### md:srl\_compare(73, 6, ?D58)

- md:srl\_compare(73, 6, "\>")

### md:compare(eq, 74, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(74, 6, ?E58)

- md:order(74, 6, "\>")

### md:srl\_compare(74, 6, ?F58)

- md:srl\_compare(74, 6, "\>")

### md:compare(eq, 75, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(75, 6, ?G58)

- md:order(75, 6, "\>")

### md:srl\_compare(75, 6, ?H58)

- md:srl\_compare(75, 6, "\>")

### md:compare(eq, 76, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(76, 6, ?I58)

- md:order(76, 6, "\>")

### md:srl\_compare(76, 6, ?J58)

- md:srl\_compare(76, 6, "\>")

### md:compare(eq, 77, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(77, 6, ?K58)

- md:order(77, 6, "\>")

### md:srl\_compare(77, 6, ?L58)

- md:srl\_compare(77, 6, "\>")

### md:compare(eq, 78, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(78, 6, ?M58)

- md:order(78, 6, "\>")

### md:srl\_compare(78, 6, ?N58)

- md:srl\_compare(78, 6, "\>")

### md:compare(eq, 79, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(79, 6, ?O58)

- md:order(79, 6, "\>")

### md:srl\_compare(79, 6, ?P58)

- md:srl\_compare(79, 6, "\>")

### md:compare(eq, 80, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(80, 6, ?Q58)

- md:order(80, 6, "\>")

### md:srl\_compare(80, 6, ?R58)

- md:srl\_compare(80, 6, "\>")

### md:compare(eq, 81, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(81, 6, ?S58)

- md:order(81, 6, "\>")

### md:srl\_compare(81, 6, ?T58)

- md:srl\_compare(81, 6, "\>")

### md:compare(eq, 82, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(82, 6, ?U58)

- md:order(82, 6, "\>")

### md:srl\_compare(82, 6, ?V58)

- md:srl\_compare(82, 6, "\>")

### md:compare(eq, 83, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(83, 6, ?W58)

- md:order(83, 6, "\>")

### md:srl\_compare(83, 6, ?X58)

- md:srl\_compare(83, 6, "\>")

### md:compare(eq, 84, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(84, 6, ?Y58)

- md:order(84, 6, "\>")

### md:srl\_compare(84, 6, ?Z58)

- md:srl\_compare(84, 6, "\>")

### md:compare(eq, 85, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(85, 6, ?A59)

- md:order(85, 6, "\>")

### md:srl\_compare(85, 6, ?B59)

- md:srl\_compare(85, 6, "\>")

### md:compare(eq, 86, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(86, 6, ?C59)

- md:order(86, 6, "\>")

### md:srl\_compare(86, 6, ?D59)

- md:srl\_compare(86, 6, "\>")

### md:compare(eq, 87, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(87, 6, ?E59)

- md:order(87, 6, "\>")

### md:srl\_compare(87, 6, ?F59)

- md:srl\_compare(87, 6, "\>")

### md:compare(eq, 88, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(88, 6, ?G59)

- md:order(88, 6, "\>")

### md:srl\_compare(88, 6, ?H59)

- md:srl\_compare(88, 6, "\>")

### md:compare(eq, 89, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(89, 6, ?I59)

- md:order(89, 6, "\>")

### md:srl\_compare(89, 6, ?J59)

- md:srl\_compare(89, 6, "\>")

### md:compare(eq, 90, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(90, 6, ?K59)

- md:order(90, 6, "\>")

### md:srl\_compare(90, 6, ?L59)

- md:srl\_compare(90, 6, "\>")

### md:compare(eq, 91, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(91, 6, ?M59)

- md:order(91, 6, "\>")

### md:srl\_compare(91, 6, ?N59)

- md:srl\_compare(91, 6, "\>")

### md:compare(eq, 92, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(92, 6, ?O59)

- md:order(92, 6, "\>")

### md:srl\_compare(92, 6, ?P59)

- md:srl\_compare(92, 6, "\>")

### md:compare(eq, 93, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(93, 6, ?Q59)

- md:order(93, 6, "\>")

### md:srl\_compare(93, 6, ?R59)

- md:srl\_compare(93, 6, "\>")

### md:compare(eq, 94, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(94, 6, ?S59)

- md:order(94, 6, "\>")

### md:srl\_compare(94, 6, ?T59)

- md:srl\_compare(94, 6, "\>")

### md:compare(eq, 95, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(95, 6, ?U59)

- md:order(95, 6, "\>")

### md:srl\_compare(95, 6, ?V59)

- md:srl\_compare(95, 6, "\>")

### md:compare(eq, 96, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(96, 6, ?W59)

- md:order(96, 6, "\>")

### md:srl\_compare(96, 6, ?X59)

- md:srl\_compare(96, 6, "\>")

### md:compare(eq, 97, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(97, 6, ?Y59)

- md:order(97, 6, "\>")

### md:srl\_compare(97, 6, ?Z59)

- md:srl\_compare(97, 6, "\>")

### md:compare(eq, 98, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(98, 6, ?A60)

- md:order(98, 6, "\>")

### md:srl\_compare(98, 6, ?B60)

- md:srl\_compare(98, 6, "\>")

### md:compare(eq, 99, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(99, 6, ?C60)

- md:order(99, 6, "\>")

### md:srl\_compare(99, 6, ?D60)

- md:srl\_compare(99, 6, "\>")

### md:compare(eq, 100, md:native(`sub(10, 4)`, \[10, 4\]))

No.

### md:order(100, 6, ?E60)

- md:order(100, 6, "\>")

### md:srl\_compare(100, 6, ?F60)

- md:srl\_compare(100, 6, "\>")

### factorial(5, ?F)

- factorial(5, 120)

### md:compare(eq, 0, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:eval(md:native(`sub(12, 5)`, \[12, 5\]), ?G60)

- md:eval(md:native(`sub(12, 5)`, \[12, 5\]), 7)

### md:all\_native(\[12, 5\])

Yes.

### md:compare(eq, 1, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 2, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 3, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 4, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 5, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 6, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 7, md:native(`sub(12, 5)`, \[12, 5\]))

Yes.

### md:number(120)

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(120, 5040), [120, 5040]))`)

- md:is(792, `div(479001600, struct('md:native', mul(120, 5040), [120, 5040]))`)

### md:eval(`div(479001600, struct('md:native', mul(120, 5040), [120, 5040]))`, ?H60)

- md:eval(`div(479001600, struct('md:native', mul(120, 5040), [120, 5040]))`, 792)

### md:eval\_args(\[479001600, md:native(`mul(120, 5040)`, \[120, 5040\])\], ?I60)

- md:eval\_args(\[479001600, md:native(`mul(120, 5040)`, \[120, 5040\])\], \[479001600, 604800\])

### md:eval(md:native(`mul(120, 5040)`, \[120, 5040\]), ?J60)

- md:eval(md:native(`mul(120, 5040)`, \[120, 5040\]), 604800)

### md:all\_native(\[120, 5040\])

Yes.

### md:apply(div, \[479001600, 604800\], ?K60)

- md:apply(div, \[479001600, 604800\], 792)

### md:calculate(div, \[479001600, 604800\], ?L60)

- md:calculate(div, \[479001600, 604800\], 792)

### md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(604800, 0)`, `decimal(M60, N60)`)

- md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(604800, 0)`, `decimal(792, 0)`)

### md:srl\_decimal\_places(1, 792, ?O60)

- md:srl\_decimal\_places(1, 792, 0)

### md:srl\_decimal\_precision(1, 792, 1, 0, 0, ?P60)

- md:srl\_decimal\_precision(1, 792, 1, 0, 0, 0)

### md:srl\_decimal\_round(792, 0, 1, ?Q60)

- md:srl\_decimal\_round(792, 0, 1, 792)

### md:srl\_decimal\_round\_(-1, 792, ?R60)

- md:srl\_decimal\_round\_(-1, 792, 792)

### md:srl\_decimal\_quotient\_sign(479001600, 604800, 792, ?S60)

- md:srl\_decimal\_quotient\_sign(479001600, 604800, 792, 792)

### md:shortest(792, 0, ?T60)

- md:shortest(792, 0, 792)

### md:compare(eq, 8, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 9, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 10, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 11, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 12, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 13, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 14, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 15, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 16, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 17, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 18, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 19, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 20, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 21, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 22, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 23, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 24, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 25, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 26, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 27, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 28, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 29, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 30, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 31, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 32, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 33, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 34, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 35, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 36, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 37, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 38, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 39, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 40, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 41, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 42, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 43, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 44, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 45, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 46, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 47, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 48, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 49, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 50, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 51, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 52, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 53, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 54, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 55, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 56, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 57, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 58, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 59, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 60, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 61, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 62, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 63, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 64, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 65, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 66, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 67, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 68, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 69, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 70, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 71, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 72, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 73, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 74, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 75, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 76, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 77, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 78, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 79, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 80, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 81, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 82, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 83, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 84, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 85, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 86, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 87, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 88, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 89, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 90, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 91, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 92, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 93, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 94, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 95, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 96, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 97, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 98, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 99, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 100, md:native(`sub(12, 5)`, \[12, 5\]))

No.

### md:compare(eq, 0, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:eval(md:native(`sub(10, 5)`, \[10, 5\]), ?U60)

- md:eval(md:native(`sub(10, 5)`, \[10, 5\]), 5)

### md:all\_native(\[10, 5\])

Yes.

### md:order(0, 5, ?V60)

- md:order(0, 5, "\<")

### md:srl\_compare(0, 5, ?W60)

- md:srl\_compare(0, 5, "\<")

### md:compare(eq, 1, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(1, 5, ?X60)

- md:order(1, 5, "\<")

### md:srl\_compare(1, 5, ?Y60)

- md:srl\_compare(1, 5, "\<")

### md:compare(eq, 2, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(2, 5, ?Z60)

- md:order(2, 5, "\<")

### md:srl\_compare(2, 5, ?A61)

- md:srl\_compare(2, 5, "\<")

### md:compare(eq, 3, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(3, 5, ?B61)

- md:order(3, 5, "\<")

### md:srl\_compare(3, 5, ?C61)

- md:srl\_compare(3, 5, "\<")

### md:compare(eq, 4, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(4, 5, ?D61)

- md:order(4, 5, "\<")

### md:srl\_compare(4, 5, ?E61)

- md:srl\_compare(4, 5, "\<")

### md:compare(eq, 5, md:native(`sub(10, 5)`, \[10, 5\]))

Yes.

### md:order(5, 5, ?F61)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?G61)

- md:srl\_compare(5, 5, "=")

### md:is(?J1, `div(3628800, struct('md:native', mul(120, 120), [120, 120]))`)

- md:is(252, `div(3628800, struct('md:native', mul(120, 120), [120, 120]))`)

### md:eval(`div(3628800, struct('md:native', mul(120, 120), [120, 120]))`, ?H61)

- md:eval(`div(3628800, struct('md:native', mul(120, 120), [120, 120]))`, 252)

### md:eval\_args(\[3628800, md:native(`mul(120, 120)`, \[120, 120\])\], ?I61)

- md:eval\_args(\[3628800, md:native(`mul(120, 120)`, \[120, 120\])\], \[3628800, 14400\])

### md:eval(md:native(`mul(120, 120)`, \[120, 120\]), ?J61)

- md:eval(md:native(`mul(120, 120)`, \[120, 120\]), 14400)

### md:all\_native(\[120, 120\])

Yes.

### md:apply(div, \[3628800, 14400\], ?K61)

- md:apply(div, \[3628800, 14400\], 252)

### md:calculate(div, \[3628800, 14400\], ?L61)

- md:calculate(div, \[3628800, 14400\], 252)

### md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(14400, 0)`, `decimal(M61, N61)`)

- md:srl\_calculate(div, `decimal(3628800, 0)`, `decimal(14400, 0)`, `decimal(252, 0)`)

### md:srl\_decimal\_places(1, 252, ?O61)

- md:srl\_decimal\_places(1, 252, 0)

### md:srl\_decimal\_precision(1, 252, 1, 0, 0, ?P61)

- md:srl\_decimal\_precision(1, 252, 1, 0, 0, 0)

### md:srl\_decimal\_round(252, 0, 1, ?Q61)

- md:srl\_decimal\_round(252, 0, 1, 252)

### md:srl\_decimal\_round\_(-1, 252, ?R61)

- md:srl\_decimal\_round\_(-1, 252, 252)

### md:srl\_decimal\_quotient\_sign(3628800, 14400, 252, ?S61)

- md:srl\_decimal\_quotient\_sign(3628800, 14400, 252, 252)

### md:shortest(252, 0, ?T61)

- md:shortest(252, 0, 252)

### md:compare(eq, 6, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(6, 5, ?U61)

- md:order(6, 5, "\>")

### md:srl\_compare(6, 5, ?V61)

- md:srl\_compare(6, 5, "\>")

### md:compare(eq, 7, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(7, 5, ?W61)

- md:order(7, 5, "\>")

### md:srl\_compare(7, 5, ?X61)

- md:srl\_compare(7, 5, "\>")

### md:compare(eq, 8, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(8, 5, ?Y61)

- md:order(8, 5, "\>")

### md:srl\_compare(8, 5, ?Z61)

- md:srl\_compare(8, 5, "\>")

### md:compare(eq, 9, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(9, 5, ?A62)

- md:order(9, 5, "\>")

### md:srl\_compare(9, 5, ?B62)

- md:srl\_compare(9, 5, "\>")

### md:compare(eq, 10, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(10, 5, ?C62)

- md:order(10, 5, "\>")

### md:srl\_compare(10, 5, ?D62)

- md:srl\_compare(10, 5, "\>")

### md:compare(eq, 11, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(11, 5, ?E62)

- md:order(11, 5, "\>")

### md:srl\_compare(11, 5, ?F62)

- md:srl\_compare(11, 5, "\>")

### md:compare(eq, 12, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(12, 5, ?G62)

- md:order(12, 5, "\>")

### md:srl\_compare(12, 5, ?H62)

- md:srl\_compare(12, 5, "\>")

### md:compare(eq, 13, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(13, 5, ?I62)

- md:order(13, 5, "\>")

### md:srl\_compare(13, 5, ?J62)

- md:srl\_compare(13, 5, "\>")

### md:compare(eq, 14, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(14, 5, ?K62)

- md:order(14, 5, "\>")

### md:srl\_compare(14, 5, ?L62)

- md:srl\_compare(14, 5, "\>")

### md:compare(eq, 15, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(15, 5, ?M62)

- md:order(15, 5, "\>")

### md:srl\_compare(15, 5, ?N62)

- md:srl\_compare(15, 5, "\>")

### md:compare(eq, 16, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(16, 5, ?O62)

- md:order(16, 5, "\>")

### md:srl\_compare(16, 5, ?P62)

- md:srl\_compare(16, 5, "\>")

### md:compare(eq, 17, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(17, 5, ?Q62)

- md:order(17, 5, "\>")

### md:srl\_compare(17, 5, ?R62)

- md:srl\_compare(17, 5, "\>")

### md:compare(eq, 18, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(18, 5, ?S62)

- md:order(18, 5, "\>")

### md:srl\_compare(18, 5, ?T62)

- md:srl\_compare(18, 5, "\>")

### md:compare(eq, 19, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(19, 5, ?U62)

- md:order(19, 5, "\>")

### md:srl\_compare(19, 5, ?V62)

- md:srl\_compare(19, 5, "\>")

### md:compare(eq, 20, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(20, 5, ?W62)

- md:order(20, 5, "\>")

### md:srl\_compare(20, 5, ?X62)

- md:srl\_compare(20, 5, "\>")

### md:compare(eq, 21, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(21, 5, ?Y62)

- md:order(21, 5, "\>")

### md:srl\_compare(21, 5, ?Z62)

- md:srl\_compare(21, 5, "\>")

### md:compare(eq, 22, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(22, 5, ?A63)

- md:order(22, 5, "\>")

### md:srl\_compare(22, 5, ?B63)

- md:srl\_compare(22, 5, "\>")

### md:compare(eq, 23, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(23, 5, ?C63)

- md:order(23, 5, "\>")

### md:srl\_compare(23, 5, ?D63)

- md:srl\_compare(23, 5, "\>")

### md:compare(eq, 24, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(24, 5, ?E63)

- md:order(24, 5, "\>")

### md:srl\_compare(24, 5, ?F63)

- md:srl\_compare(24, 5, "\>")

### md:compare(eq, 25, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(25, 5, ?G63)

- md:order(25, 5, "\>")

### md:srl\_compare(25, 5, ?H63)

- md:srl\_compare(25, 5, "\>")

### md:compare(eq, 26, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(26, 5, ?I63)

- md:order(26, 5, "\>")

### md:srl\_compare(26, 5, ?J63)

- md:srl\_compare(26, 5, "\>")

### md:compare(eq, 27, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(27, 5, ?K63)

- md:order(27, 5, "\>")

### md:srl\_compare(27, 5, ?L63)

- md:srl\_compare(27, 5, "\>")

### md:compare(eq, 28, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(28, 5, ?M63)

- md:order(28, 5, "\>")

### md:srl\_compare(28, 5, ?N63)

- md:srl\_compare(28, 5, "\>")

### md:compare(eq, 29, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(29, 5, ?O63)

- md:order(29, 5, "\>")

### md:srl\_compare(29, 5, ?P63)

- md:srl\_compare(29, 5, "\>")

### md:compare(eq, 30, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(30, 5, ?Q63)

- md:order(30, 5, "\>")

### md:srl\_compare(30, 5, ?R63)

- md:srl\_compare(30, 5, "\>")

### md:compare(eq, 31, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(31, 5, ?S63)

- md:order(31, 5, "\>")

### md:srl\_compare(31, 5, ?T63)

- md:srl\_compare(31, 5, "\>")

### md:compare(eq, 32, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(32, 5, ?U63)

- md:order(32, 5, "\>")

### md:srl\_compare(32, 5, ?V63)

- md:srl\_compare(32, 5, "\>")

### md:compare(eq, 33, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(33, 5, ?W63)

- md:order(33, 5, "\>")

### md:srl\_compare(33, 5, ?X63)

- md:srl\_compare(33, 5, "\>")

### md:compare(eq, 34, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(34, 5, ?Y63)

- md:order(34, 5, "\>")

### md:srl\_compare(34, 5, ?Z63)

- md:srl\_compare(34, 5, "\>")

### md:compare(eq, 35, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(35, 5, ?A64)

- md:order(35, 5, "\>")

### md:srl\_compare(35, 5, ?B64)

- md:srl\_compare(35, 5, "\>")

### md:compare(eq, 36, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(36, 5, ?C64)

- md:order(36, 5, "\>")

### md:srl\_compare(36, 5, ?D64)

- md:srl\_compare(36, 5, "\>")

### md:compare(eq, 37, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(37, 5, ?E64)

- md:order(37, 5, "\>")

### md:srl\_compare(37, 5, ?F64)

- md:srl\_compare(37, 5, "\>")

### md:compare(eq, 38, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(38, 5, ?G64)

- md:order(38, 5, "\>")

### md:srl\_compare(38, 5, ?H64)

- md:srl\_compare(38, 5, "\>")

### md:compare(eq, 39, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(39, 5, ?I64)

- md:order(39, 5, "\>")

### md:srl\_compare(39, 5, ?J64)

- md:srl\_compare(39, 5, "\>")

### md:compare(eq, 40, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(40, 5, ?K64)

- md:order(40, 5, "\>")

### md:srl\_compare(40, 5, ?L64)

- md:srl\_compare(40, 5, "\>")

### md:compare(eq, 41, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(41, 5, ?M64)

- md:order(41, 5, "\>")

### md:srl\_compare(41, 5, ?N64)

- md:srl\_compare(41, 5, "\>")

### md:compare(eq, 42, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(42, 5, ?O64)

- md:order(42, 5, "\>")

### md:srl\_compare(42, 5, ?P64)

- md:srl\_compare(42, 5, "\>")

### md:compare(eq, 43, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(43, 5, ?Q64)

- md:order(43, 5, "\>")

### md:srl\_compare(43, 5, ?R64)

- md:srl\_compare(43, 5, "\>")

### md:compare(eq, 44, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(44, 5, ?S64)

- md:order(44, 5, "\>")

### md:srl\_compare(44, 5, ?T64)

- md:srl\_compare(44, 5, "\>")

### md:compare(eq, 45, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(45, 5, ?U64)

- md:order(45, 5, "\>")

### md:srl\_compare(45, 5, ?V64)

- md:srl\_compare(45, 5, "\>")

### md:compare(eq, 46, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(46, 5, ?W64)

- md:order(46, 5, "\>")

### md:srl\_compare(46, 5, ?X64)

- md:srl\_compare(46, 5, "\>")

### md:compare(eq, 47, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(47, 5, ?Y64)

- md:order(47, 5, "\>")

### md:srl\_compare(47, 5, ?Z64)

- md:srl\_compare(47, 5, "\>")

### md:compare(eq, 48, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(48, 5, ?A65)

- md:order(48, 5, "\>")

### md:srl\_compare(48, 5, ?B65)

- md:srl\_compare(48, 5, "\>")

### md:compare(eq, 49, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(49, 5, ?C65)

- md:order(49, 5, "\>")

### md:srl\_compare(49, 5, ?D65)

- md:srl\_compare(49, 5, "\>")

### md:compare(eq, 50, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(50, 5, ?E65)

- md:order(50, 5, "\>")

### md:srl\_compare(50, 5, ?F65)

- md:srl\_compare(50, 5, "\>")

### md:compare(eq, 51, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(51, 5, ?G65)

- md:order(51, 5, "\>")

### md:srl\_compare(51, 5, ?H65)

- md:srl\_compare(51, 5, "\>")

### md:compare(eq, 52, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(52, 5, ?I65)

- md:order(52, 5, "\>")

### md:srl\_compare(52, 5, ?J65)

- md:srl\_compare(52, 5, "\>")

### md:compare(eq, 53, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(53, 5, ?K65)

- md:order(53, 5, "\>")

### md:srl\_compare(53, 5, ?L65)

- md:srl\_compare(53, 5, "\>")

### md:compare(eq, 54, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(54, 5, ?M65)

- md:order(54, 5, "\>")

### md:srl\_compare(54, 5, ?N65)

- md:srl\_compare(54, 5, "\>")

### md:compare(eq, 55, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(55, 5, ?O65)

- md:order(55, 5, "\>")

### md:srl\_compare(55, 5, ?P65)

- md:srl\_compare(55, 5, "\>")

### md:compare(eq, 56, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(56, 5, ?Q65)

- md:order(56, 5, "\>")

### md:srl\_compare(56, 5, ?R65)

- md:srl\_compare(56, 5, "\>")

### md:compare(eq, 57, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(57, 5, ?S65)

- md:order(57, 5, "\>")

### md:srl\_compare(57, 5, ?T65)

- md:srl\_compare(57, 5, "\>")

### md:compare(eq, 58, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(58, 5, ?U65)

- md:order(58, 5, "\>")

### md:srl\_compare(58, 5, ?V65)

- md:srl\_compare(58, 5, "\>")

### md:compare(eq, 59, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(59, 5, ?W65)

- md:order(59, 5, "\>")

### md:srl\_compare(59, 5, ?X65)

- md:srl\_compare(59, 5, "\>")

### md:compare(eq, 60, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(60, 5, ?Y65)

- md:order(60, 5, "\>")

### md:srl\_compare(60, 5, ?Z65)

- md:srl\_compare(60, 5, "\>")

### md:compare(eq, 61, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(61, 5, ?A66)

- md:order(61, 5, "\>")

### md:srl\_compare(61, 5, ?B66)

- md:srl\_compare(61, 5, "\>")

### md:compare(eq, 62, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(62, 5, ?C66)

- md:order(62, 5, "\>")

### md:srl\_compare(62, 5, ?D66)

- md:srl\_compare(62, 5, "\>")

### md:compare(eq, 63, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(63, 5, ?E66)

- md:order(63, 5, "\>")

### md:srl\_compare(63, 5, ?F66)

- md:srl\_compare(63, 5, "\>")

### md:compare(eq, 64, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(64, 5, ?G66)

- md:order(64, 5, "\>")

### md:srl\_compare(64, 5, ?H66)

- md:srl\_compare(64, 5, "\>")

### md:compare(eq, 65, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(65, 5, ?I66)

- md:order(65, 5, "\>")

### md:srl\_compare(65, 5, ?J66)

- md:srl\_compare(65, 5, "\>")

### md:compare(eq, 66, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(66, 5, ?K66)

- md:order(66, 5, "\>")

### md:srl\_compare(66, 5, ?L66)

- md:srl\_compare(66, 5, "\>")

### md:compare(eq, 67, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(67, 5, ?M66)

- md:order(67, 5, "\>")

### md:srl\_compare(67, 5, ?N66)

- md:srl\_compare(67, 5, "\>")

### md:compare(eq, 68, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(68, 5, ?O66)

- md:order(68, 5, "\>")

### md:srl\_compare(68, 5, ?P66)

- md:srl\_compare(68, 5, "\>")

### md:compare(eq, 69, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(69, 5, ?Q66)

- md:order(69, 5, "\>")

### md:srl\_compare(69, 5, ?R66)

- md:srl\_compare(69, 5, "\>")

### md:compare(eq, 70, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(70, 5, ?S66)

- md:order(70, 5, "\>")

### md:srl\_compare(70, 5, ?T66)

- md:srl\_compare(70, 5, "\>")

### md:compare(eq, 71, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(71, 5, ?U66)

- md:order(71, 5, "\>")

### md:srl\_compare(71, 5, ?V66)

- md:srl\_compare(71, 5, "\>")

### md:compare(eq, 72, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(72, 5, ?W66)

- md:order(72, 5, "\>")

### md:srl\_compare(72, 5, ?X66)

- md:srl\_compare(72, 5, "\>")

### md:compare(eq, 73, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(73, 5, ?Y66)

- md:order(73, 5, "\>")

### md:srl\_compare(73, 5, ?Z66)

- md:srl\_compare(73, 5, "\>")

### md:compare(eq, 74, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(74, 5, ?A67)

- md:order(74, 5, "\>")

### md:srl\_compare(74, 5, ?B67)

- md:srl\_compare(74, 5, "\>")

### md:compare(eq, 75, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(75, 5, ?C67)

- md:order(75, 5, "\>")

### md:srl\_compare(75, 5, ?D67)

- md:srl\_compare(75, 5, "\>")

### md:compare(eq, 76, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(76, 5, ?E67)

- md:order(76, 5, "\>")

### md:srl\_compare(76, 5, ?F67)

- md:srl\_compare(76, 5, "\>")

### md:compare(eq, 77, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(77, 5, ?G67)

- md:order(77, 5, "\>")

### md:srl\_compare(77, 5, ?H67)

- md:srl\_compare(77, 5, "\>")

### md:compare(eq, 78, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(78, 5, ?I67)

- md:order(78, 5, "\>")

### md:srl\_compare(78, 5, ?J67)

- md:srl\_compare(78, 5, "\>")

### md:compare(eq, 79, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(79, 5, ?K67)

- md:order(79, 5, "\>")

### md:srl\_compare(79, 5, ?L67)

- md:srl\_compare(79, 5, "\>")

### md:compare(eq, 80, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(80, 5, ?M67)

- md:order(80, 5, "\>")

### md:srl\_compare(80, 5, ?N67)

- md:srl\_compare(80, 5, "\>")

### md:compare(eq, 81, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(81, 5, ?O67)

- md:order(81, 5, "\>")

### md:srl\_compare(81, 5, ?P67)

- md:srl\_compare(81, 5, "\>")

### md:compare(eq, 82, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(82, 5, ?Q67)

- md:order(82, 5, "\>")

### md:srl\_compare(82, 5, ?R67)

- md:srl\_compare(82, 5, "\>")

### md:compare(eq, 83, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(83, 5, ?S67)

- md:order(83, 5, "\>")

### md:srl\_compare(83, 5, ?T67)

- md:srl\_compare(83, 5, "\>")

### md:compare(eq, 84, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(84, 5, ?U67)

- md:order(84, 5, "\>")

### md:srl\_compare(84, 5, ?V67)

- md:srl\_compare(84, 5, "\>")

### md:compare(eq, 85, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(85, 5, ?W67)

- md:order(85, 5, "\>")

### md:srl\_compare(85, 5, ?X67)

- md:srl\_compare(85, 5, "\>")

### md:compare(eq, 86, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(86, 5, ?Y67)

- md:order(86, 5, "\>")

### md:srl\_compare(86, 5, ?Z67)

- md:srl\_compare(86, 5, "\>")

### md:compare(eq, 87, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(87, 5, ?A68)

- md:order(87, 5, "\>")

### md:srl\_compare(87, 5, ?B68)

- md:srl\_compare(87, 5, "\>")

### md:compare(eq, 88, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(88, 5, ?C68)

- md:order(88, 5, "\>")

### md:srl\_compare(88, 5, ?D68)

- md:srl\_compare(88, 5, "\>")

### md:compare(eq, 89, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(89, 5, ?E68)

- md:order(89, 5, "\>")

### md:srl\_compare(89, 5, ?F68)

- md:srl\_compare(89, 5, "\>")

### md:compare(eq, 90, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(90, 5, ?G68)

- md:order(90, 5, "\>")

### md:srl\_compare(90, 5, ?H68)

- md:srl\_compare(90, 5, "\>")

### md:compare(eq, 91, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(91, 5, ?I68)

- md:order(91, 5, "\>")

### md:srl\_compare(91, 5, ?J68)

- md:srl\_compare(91, 5, "\>")

### md:compare(eq, 92, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(92, 5, ?K68)

- md:order(92, 5, "\>")

### md:srl\_compare(92, 5, ?L68)

- md:srl\_compare(92, 5, "\>")

### md:compare(eq, 93, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(93, 5, ?M68)

- md:order(93, 5, "\>")

### md:srl\_compare(93, 5, ?N68)

- md:srl\_compare(93, 5, "\>")

### md:compare(eq, 94, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(94, 5, ?O68)

- md:order(94, 5, "\>")

### md:srl\_compare(94, 5, ?P68)

- md:srl\_compare(94, 5, "\>")

### md:compare(eq, 95, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(95, 5, ?Q68)

- md:order(95, 5, "\>")

### md:srl\_compare(95, 5, ?R68)

- md:srl\_compare(95, 5, "\>")

### md:compare(eq, 96, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(96, 5, ?S68)

- md:order(96, 5, "\>")

### md:srl\_compare(96, 5, ?T68)

- md:srl\_compare(96, 5, "\>")

### md:compare(eq, 97, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(97, 5, ?U68)

- md:order(97, 5, "\>")

### md:srl\_compare(97, 5, ?V68)

- md:srl\_compare(97, 5, "\>")

### md:compare(eq, 98, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(98, 5, ?W68)

- md:order(98, 5, "\>")

### md:srl\_compare(98, 5, ?X68)

- md:srl\_compare(98, 5, "\>")

### md:compare(eq, 99, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(99, 5, ?Y68)

- md:order(99, 5, "\>")

### md:srl\_compare(99, 5, ?Z68)

- md:srl\_compare(99, 5, "\>")

### md:compare(eq, 100, md:native(`sub(10, 5)`, \[10, 5\]))

No.

### md:order(100, 5, ?A69)

- md:order(100, 5, "\>")

### md:srl\_compare(100, 5, ?B69)

- md:srl\_compare(100, 5, "\>")

### factorial(6, ?F)

- factorial(6, 720)

### md:compare(eq, 0, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:eval(md:native(`sub(12, 6)`, \[12, 6\]), ?C69)

- md:eval(md:native(`sub(12, 6)`, \[12, 6\]), 6)

### md:all\_native(\[12, 6\])

Yes.

### md:compare(eq, 1, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 2, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 3, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 4, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 5, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 6, md:native(`sub(12, 6)`, \[12, 6\]))

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(720, 720), [720, 720]))`)

- md:is(924, `div(479001600, struct('md:native', mul(720, 720), [720, 720]))`)

### md:eval(`div(479001600, struct('md:native', mul(720, 720), [720, 720]))`, ?D69)

- md:eval(`div(479001600, struct('md:native', mul(720, 720), [720, 720]))`, 924)

### md:eval\_args(\[479001600, md:native(`mul(720, 720)`, \[720, 720\])\], ?E69)

- md:eval\_args(\[479001600, md:native(`mul(720, 720)`, \[720, 720\])\], \[479001600, 518400\])

### md:eval(md:native(`mul(720, 720)`, \[720, 720\]), ?F69)

- md:eval(md:native(`mul(720, 720)`, \[720, 720\]), 518400)

### md:all\_native(\[720, 720\])

Yes.

### md:apply(div, \[479001600, 518400\], ?G69)

- md:apply(div, \[479001600, 518400\], 924)

### md:calculate(div, \[479001600, 518400\], ?H69)

- md:calculate(div, \[479001600, 518400\], 924)

### md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(518400, 0)`, `decimal(I69, J69)`)

- md:srl\_calculate(div, `decimal(479001600, 0)`, `decimal(518400, 0)`, `decimal(924, 0)`)

### md:srl\_decimal\_places(1, 924, ?K69)

- md:srl\_decimal\_places(1, 924, 0)

### md:srl\_decimal\_precision(1, 924, 1, 0, 0, ?L69)

- md:srl\_decimal\_precision(1, 924, 1, 0, 0, 0)

### md:srl\_decimal\_round(924, 0, 1, ?M69)

- md:srl\_decimal\_round(924, 0, 1, 924)

### md:srl\_decimal\_round\_(-1, 924, ?N69)

- md:srl\_decimal\_round\_(-1, 924, 924)

### md:srl\_decimal\_quotient\_sign(479001600, 518400, 924, ?O69)

- md:srl\_decimal\_quotient\_sign(479001600, 518400, 924, 924)

### md:shortest(924, 0, ?P69)

- md:shortest(924, 0, 924)

### md:compare(eq, 7, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 8, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 9, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 10, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 11, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 12, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 13, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 14, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 15, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 16, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 17, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 18, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 19, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 20, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 21, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 22, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 23, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 24, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 25, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 26, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 27, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 28, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 29, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 30, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 31, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 32, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 33, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 34, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 35, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 36, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 37, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 38, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 39, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 40, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 41, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 42, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 43, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 44, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 45, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 46, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 47, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 48, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 49, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 50, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 51, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 52, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 53, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 54, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 55, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 56, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 57, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 58, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 59, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 60, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 61, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 62, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 63, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 64, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 65, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 66, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 67, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 68, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 69, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 70, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 71, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 72, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 73, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 74, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 75, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 76, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 77, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 78, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 79, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 80, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 81, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 82, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 83, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 84, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 85, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 86, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 87, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 88, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 89, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 90, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 91, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 92, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 93, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 94, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 95, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 96, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 97, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 98, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 99, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 100, md:native(`sub(12, 6)`, \[12, 6\]))

No.

### md:compare(eq, 0, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:eval(md:native(`sub(10, 6)`, \[10, 6\]), ?Q69)

- md:eval(md:native(`sub(10, 6)`, \[10, 6\]), 4)

### md:all\_native(\[10, 6\])

Yes.

### md:order(0, 4, ?R69)

- md:order(0, 4, "\<")

### md:srl\_compare(0, 4, ?S69)

- md:srl\_compare(0, 4, "\<")

### md:compare(eq, 1, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(1, 4, ?T69)

- md:order(1, 4, "\<")

### md:srl\_compare(1, 4, ?U69)

- md:srl\_compare(1, 4, "\<")

### md:compare(eq, 2, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(2, 4, ?V69)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?W69)

- md:srl\_compare(2, 4, "\<")

### md:compare(eq, 3, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(3, 4, ?X69)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?Y69)

- md:srl\_compare(3, 4, "\<")

### md:compare(eq, 4, md:native(`sub(10, 6)`, \[10, 6\]))

Yes.

### md:order(4, 4, ?Z69)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?A70)

- md:srl\_compare(4, 4, "=")

### md:is(?J1, `div(3628800, struct('md:native', mul(720, 24), [720, 24]))`)

- md:is(210, `div(3628800, struct('md:native', mul(720, 24), [720, 24]))`)

### md:eval(`div(3628800, struct('md:native', mul(720, 24), [720, 24]))`, ?B70)

- md:eval(`div(3628800, struct('md:native', mul(720, 24), [720, 24]))`, 210)

### md:eval\_args(\[3628800, md:native(`mul(720, 24)`, \[720, 24\])\], ?C70)

- md:eval\_args(\[3628800, md:native(`mul(720, 24)`, \[720, 24\])\], \[3628800, 17280\])

### md:eval(md:native(`mul(720, 24)`, \[720, 24\]), ?D70)

- md:eval(md:native(`mul(720, 24)`, \[720, 24\]), 17280)

### md:all\_native(\[720, 24\])

Yes.

### md:compare(eq, 5, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(5, 4, ?E70)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?F70)

- md:srl\_compare(5, 4, "\>")

### md:compare(eq, 6, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(6, 4, ?G70)

- md:order(6, 4, "\>")

### md:srl\_compare(6, 4, ?H70)

- md:srl\_compare(6, 4, "\>")

### md:compare(eq, 7, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(7, 4, ?I70)

- md:order(7, 4, "\>")

### md:srl\_compare(7, 4, ?J70)

- md:srl\_compare(7, 4, "\>")

### md:compare(eq, 8, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(8, 4, ?K70)

- md:order(8, 4, "\>")

### md:srl\_compare(8, 4, ?L70)

- md:srl\_compare(8, 4, "\>")

### md:compare(eq, 9, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(9, 4, ?M70)

- md:order(9, 4, "\>")

### md:srl\_compare(9, 4, ?N70)

- md:srl\_compare(9, 4, "\>")

### md:compare(eq, 10, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(10, 4, ?O70)

- md:order(10, 4, "\>")

### md:srl\_compare(10, 4, ?P70)

- md:srl\_compare(10, 4, "\>")

### md:compare(eq, 11, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(11, 4, ?Q70)

- md:order(11, 4, "\>")

### md:srl\_compare(11, 4, ?R70)

- md:srl\_compare(11, 4, "\>")

### md:compare(eq, 12, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(12, 4, ?S70)

- md:order(12, 4, "\>")

### md:srl\_compare(12, 4, ?T70)

- md:srl\_compare(12, 4, "\>")

### md:compare(eq, 13, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(13, 4, ?U70)

- md:order(13, 4, "\>")

### md:srl\_compare(13, 4, ?V70)

- md:srl\_compare(13, 4, "\>")

### md:compare(eq, 14, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(14, 4, ?W70)

- md:order(14, 4, "\>")

### md:srl\_compare(14, 4, ?X70)

- md:srl\_compare(14, 4, "\>")

### md:compare(eq, 15, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(15, 4, ?Y70)

- md:order(15, 4, "\>")

### md:srl\_compare(15, 4, ?Z70)

- md:srl\_compare(15, 4, "\>")

### md:compare(eq, 16, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(16, 4, ?A71)

- md:order(16, 4, "\>")

### md:srl\_compare(16, 4, ?B71)

- md:srl\_compare(16, 4, "\>")

### md:compare(eq, 17, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(17, 4, ?C71)

- md:order(17, 4, "\>")

### md:srl\_compare(17, 4, ?D71)

- md:srl\_compare(17, 4, "\>")

### md:compare(eq, 18, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(18, 4, ?E71)

- md:order(18, 4, "\>")

### md:srl\_compare(18, 4, ?F71)

- md:srl\_compare(18, 4, "\>")

### md:compare(eq, 19, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(19, 4, ?G71)

- md:order(19, 4, "\>")

### md:srl\_compare(19, 4, ?H71)

- md:srl\_compare(19, 4, "\>")

### md:compare(eq, 20, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(20, 4, ?I71)

- md:order(20, 4, "\>")

### md:srl\_compare(20, 4, ?J71)

- md:srl\_compare(20, 4, "\>")

### md:compare(eq, 21, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(21, 4, ?K71)

- md:order(21, 4, "\>")

### md:srl\_compare(21, 4, ?L71)

- md:srl\_compare(21, 4, "\>")

### md:compare(eq, 22, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(22, 4, ?M71)

- md:order(22, 4, "\>")

### md:srl\_compare(22, 4, ?N71)

- md:srl\_compare(22, 4, "\>")

### md:compare(eq, 23, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(23, 4, ?O71)

- md:order(23, 4, "\>")

### md:srl\_compare(23, 4, ?P71)

- md:srl\_compare(23, 4, "\>")

### md:compare(eq, 24, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(24, 4, ?Q71)

- md:order(24, 4, "\>")

### md:srl\_compare(24, 4, ?R71)

- md:srl\_compare(24, 4, "\>")

### md:compare(eq, 25, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(25, 4, ?S71)

- md:order(25, 4, "\>")

### md:srl\_compare(25, 4, ?T71)

- md:srl\_compare(25, 4, "\>")

### md:compare(eq, 26, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(26, 4, ?U71)

- md:order(26, 4, "\>")

### md:srl\_compare(26, 4, ?V71)

- md:srl\_compare(26, 4, "\>")

### md:compare(eq, 27, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(27, 4, ?W71)

- md:order(27, 4, "\>")

### md:srl\_compare(27, 4, ?X71)

- md:srl\_compare(27, 4, "\>")

### md:compare(eq, 28, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(28, 4, ?Y71)

- md:order(28, 4, "\>")

### md:srl\_compare(28, 4, ?Z71)

- md:srl\_compare(28, 4, "\>")

### md:compare(eq, 29, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(29, 4, ?A72)

- md:order(29, 4, "\>")

### md:srl\_compare(29, 4, ?B72)

- md:srl\_compare(29, 4, "\>")

### md:compare(eq, 30, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(30, 4, ?C72)

- md:order(30, 4, "\>")

### md:srl\_compare(30, 4, ?D72)

- md:srl\_compare(30, 4, "\>")

### md:compare(eq, 31, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(31, 4, ?E72)

- md:order(31, 4, "\>")

### md:srl\_compare(31, 4, ?F72)

- md:srl\_compare(31, 4, "\>")

### md:compare(eq, 32, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(32, 4, ?G72)

- md:order(32, 4, "\>")

### md:srl\_compare(32, 4, ?H72)

- md:srl\_compare(32, 4, "\>")

### md:compare(eq, 33, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(33, 4, ?I72)

- md:order(33, 4, "\>")

### md:srl\_compare(33, 4, ?J72)

- md:srl\_compare(33, 4, "\>")

### md:compare(eq, 34, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(34, 4, ?K72)

- md:order(34, 4, "\>")

### md:srl\_compare(34, 4, ?L72)

- md:srl\_compare(34, 4, "\>")

### md:compare(eq, 35, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(35, 4, ?M72)

- md:order(35, 4, "\>")

### md:srl\_compare(35, 4, ?N72)

- md:srl\_compare(35, 4, "\>")

### md:compare(eq, 36, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(36, 4, ?O72)

- md:order(36, 4, "\>")

### md:srl\_compare(36, 4, ?P72)

- md:srl\_compare(36, 4, "\>")

### md:compare(eq, 37, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(37, 4, ?Q72)

- md:order(37, 4, "\>")

### md:srl\_compare(37, 4, ?R72)

- md:srl\_compare(37, 4, "\>")

### md:compare(eq, 38, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(38, 4, ?S72)

- md:order(38, 4, "\>")

### md:srl\_compare(38, 4, ?T72)

- md:srl\_compare(38, 4, "\>")

### md:compare(eq, 39, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(39, 4, ?U72)

- md:order(39, 4, "\>")

### md:srl\_compare(39, 4, ?V72)

- md:srl\_compare(39, 4, "\>")

### md:compare(eq, 40, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(40, 4, ?W72)

- md:order(40, 4, "\>")

### md:srl\_compare(40, 4, ?X72)

- md:srl\_compare(40, 4, "\>")

### md:compare(eq, 41, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(41, 4, ?Y72)

- md:order(41, 4, "\>")

### md:srl\_compare(41, 4, ?Z72)

- md:srl\_compare(41, 4, "\>")

### md:compare(eq, 42, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(42, 4, ?A73)

- md:order(42, 4, "\>")

### md:srl\_compare(42, 4, ?B73)

- md:srl\_compare(42, 4, "\>")

### md:compare(eq, 43, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(43, 4, ?C73)

- md:order(43, 4, "\>")

### md:srl\_compare(43, 4, ?D73)

- md:srl\_compare(43, 4, "\>")

### md:compare(eq, 44, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(44, 4, ?E73)

- md:order(44, 4, "\>")

### md:srl\_compare(44, 4, ?F73)

- md:srl\_compare(44, 4, "\>")

### md:compare(eq, 45, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(45, 4, ?G73)

- md:order(45, 4, "\>")

### md:srl\_compare(45, 4, ?H73)

- md:srl\_compare(45, 4, "\>")

### md:compare(eq, 46, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(46, 4, ?I73)

- md:order(46, 4, "\>")

### md:srl\_compare(46, 4, ?J73)

- md:srl\_compare(46, 4, "\>")

### md:compare(eq, 47, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(47, 4, ?K73)

- md:order(47, 4, "\>")

### md:srl\_compare(47, 4, ?L73)

- md:srl\_compare(47, 4, "\>")

### md:compare(eq, 48, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(48, 4, ?M73)

- md:order(48, 4, "\>")

### md:srl\_compare(48, 4, ?N73)

- md:srl\_compare(48, 4, "\>")

### md:compare(eq, 49, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(49, 4, ?O73)

- md:order(49, 4, "\>")

### md:srl\_compare(49, 4, ?P73)

- md:srl\_compare(49, 4, "\>")

### md:compare(eq, 50, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(50, 4, ?Q73)

- md:order(50, 4, "\>")

### md:srl\_compare(50, 4, ?R73)

- md:srl\_compare(50, 4, "\>")

### md:compare(eq, 51, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(51, 4, ?S73)

- md:order(51, 4, "\>")

### md:srl\_compare(51, 4, ?T73)

- md:srl\_compare(51, 4, "\>")

### md:compare(eq, 52, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(52, 4, ?U73)

- md:order(52, 4, "\>")

### md:srl\_compare(52, 4, ?V73)

- md:srl\_compare(52, 4, "\>")

### md:compare(eq, 53, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(53, 4, ?W73)

- md:order(53, 4, "\>")

### md:srl\_compare(53, 4, ?X73)

- md:srl\_compare(53, 4, "\>")

### md:compare(eq, 54, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(54, 4, ?Y73)

- md:order(54, 4, "\>")

### md:srl\_compare(54, 4, ?Z73)

- md:srl\_compare(54, 4, "\>")

### md:compare(eq, 55, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(55, 4, ?A74)

- md:order(55, 4, "\>")

### md:srl\_compare(55, 4, ?B74)

- md:srl\_compare(55, 4, "\>")

### md:compare(eq, 56, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(56, 4, ?C74)

- md:order(56, 4, "\>")

### md:srl\_compare(56, 4, ?D74)

- md:srl\_compare(56, 4, "\>")

### md:compare(eq, 57, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(57, 4, ?E74)

- md:order(57, 4, "\>")

### md:srl\_compare(57, 4, ?F74)

- md:srl\_compare(57, 4, "\>")

### md:compare(eq, 58, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(58, 4, ?G74)

- md:order(58, 4, "\>")

### md:srl\_compare(58, 4, ?H74)

- md:srl\_compare(58, 4, "\>")

### md:compare(eq, 59, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(59, 4, ?I74)

- md:order(59, 4, "\>")

### md:srl\_compare(59, 4, ?J74)

- md:srl\_compare(59, 4, "\>")

### md:compare(eq, 60, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(60, 4, ?K74)

- md:order(60, 4, "\>")

### md:srl\_compare(60, 4, ?L74)

- md:srl\_compare(60, 4, "\>")

### md:compare(eq, 61, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(61, 4, ?M74)

- md:order(61, 4, "\>")

### md:srl\_compare(61, 4, ?N74)

- md:srl\_compare(61, 4, "\>")

### md:compare(eq, 62, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(62, 4, ?O74)

- md:order(62, 4, "\>")

### md:srl\_compare(62, 4, ?P74)

- md:srl\_compare(62, 4, "\>")

### md:compare(eq, 63, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(63, 4, ?Q74)

- md:order(63, 4, "\>")

### md:srl\_compare(63, 4, ?R74)

- md:srl\_compare(63, 4, "\>")

### md:compare(eq, 64, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(64, 4, ?S74)

- md:order(64, 4, "\>")

### md:srl\_compare(64, 4, ?T74)

- md:srl\_compare(64, 4, "\>")

### md:compare(eq, 65, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(65, 4, ?U74)

- md:order(65, 4, "\>")

### md:srl\_compare(65, 4, ?V74)

- md:srl\_compare(65, 4, "\>")

### md:compare(eq, 66, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(66, 4, ?W74)

- md:order(66, 4, "\>")

### md:srl\_compare(66, 4, ?X74)

- md:srl\_compare(66, 4, "\>")

### md:compare(eq, 67, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(67, 4, ?Y74)

- md:order(67, 4, "\>")

### md:srl\_compare(67, 4, ?Z74)

- md:srl\_compare(67, 4, "\>")

### md:compare(eq, 68, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(68, 4, ?A75)

- md:order(68, 4, "\>")

### md:srl\_compare(68, 4, ?B75)

- md:srl\_compare(68, 4, "\>")

### md:compare(eq, 69, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(69, 4, ?C75)

- md:order(69, 4, "\>")

### md:srl\_compare(69, 4, ?D75)

- md:srl\_compare(69, 4, "\>")

### md:compare(eq, 70, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(70, 4, ?E75)

- md:order(70, 4, "\>")

### md:srl\_compare(70, 4, ?F75)

- md:srl\_compare(70, 4, "\>")

### md:compare(eq, 71, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(71, 4, ?G75)

- md:order(71, 4, "\>")

### md:srl\_compare(71, 4, ?H75)

- md:srl\_compare(71, 4, "\>")

### md:compare(eq, 72, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(72, 4, ?I75)

- md:order(72, 4, "\>")

### md:srl\_compare(72, 4, ?J75)

- md:srl\_compare(72, 4, "\>")

### md:compare(eq, 73, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(73, 4, ?K75)

- md:order(73, 4, "\>")

### md:srl\_compare(73, 4, ?L75)

- md:srl\_compare(73, 4, "\>")

### md:compare(eq, 74, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(74, 4, ?M75)

- md:order(74, 4, "\>")

### md:srl\_compare(74, 4, ?N75)

- md:srl\_compare(74, 4, "\>")

### md:compare(eq, 75, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(75, 4, ?O75)

- md:order(75, 4, "\>")

### md:srl\_compare(75, 4, ?P75)

- md:srl\_compare(75, 4, "\>")

### md:compare(eq, 76, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(76, 4, ?Q75)

- md:order(76, 4, "\>")

### md:srl\_compare(76, 4, ?R75)

- md:srl\_compare(76, 4, "\>")

### md:compare(eq, 77, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(77, 4, ?S75)

- md:order(77, 4, "\>")

### md:srl\_compare(77, 4, ?T75)

- md:srl\_compare(77, 4, "\>")

### md:compare(eq, 78, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(78, 4, ?U75)

- md:order(78, 4, "\>")

### md:srl\_compare(78, 4, ?V75)

- md:srl\_compare(78, 4, "\>")

### md:compare(eq, 79, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(79, 4, ?W75)

- md:order(79, 4, "\>")

### md:srl\_compare(79, 4, ?X75)

- md:srl\_compare(79, 4, "\>")

### md:compare(eq, 80, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(80, 4, ?Y75)

- md:order(80, 4, "\>")

### md:srl\_compare(80, 4, ?Z75)

- md:srl\_compare(80, 4, "\>")

### md:compare(eq, 81, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(81, 4, ?A76)

- md:order(81, 4, "\>")

### md:srl\_compare(81, 4, ?B76)

- md:srl\_compare(81, 4, "\>")

### md:compare(eq, 82, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(82, 4, ?C76)

- md:order(82, 4, "\>")

### md:srl\_compare(82, 4, ?D76)

- md:srl\_compare(82, 4, "\>")

### md:compare(eq, 83, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(83, 4, ?E76)

- md:order(83, 4, "\>")

### md:srl\_compare(83, 4, ?F76)

- md:srl\_compare(83, 4, "\>")

### md:compare(eq, 84, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(84, 4, ?G76)

- md:order(84, 4, "\>")

### md:srl\_compare(84, 4, ?H76)

- md:srl\_compare(84, 4, "\>")

### md:compare(eq, 85, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(85, 4, ?I76)

- md:order(85, 4, "\>")

### md:srl\_compare(85, 4, ?J76)

- md:srl\_compare(85, 4, "\>")

### md:compare(eq, 86, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(86, 4, ?K76)

- md:order(86, 4, "\>")

### md:srl\_compare(86, 4, ?L76)

- md:srl\_compare(86, 4, "\>")

### md:compare(eq, 87, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(87, 4, ?M76)

- md:order(87, 4, "\>")

### md:srl\_compare(87, 4, ?N76)

- md:srl\_compare(87, 4, "\>")

### md:compare(eq, 88, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(88, 4, ?O76)

- md:order(88, 4, "\>")

### md:srl\_compare(88, 4, ?P76)

- md:srl\_compare(88, 4, "\>")

### md:compare(eq, 89, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(89, 4, ?Q76)

- md:order(89, 4, "\>")

### md:srl\_compare(89, 4, ?R76)

- md:srl\_compare(89, 4, "\>")

### md:compare(eq, 90, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(90, 4, ?S76)

- md:order(90, 4, "\>")

### md:srl\_compare(90, 4, ?T76)

- md:srl\_compare(90, 4, "\>")

### md:compare(eq, 91, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(91, 4, ?U76)

- md:order(91, 4, "\>")

### md:srl\_compare(91, 4, ?V76)

- md:srl\_compare(91, 4, "\>")

### md:compare(eq, 92, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(92, 4, ?W76)

- md:order(92, 4, "\>")

### md:srl\_compare(92, 4, ?X76)

- md:srl\_compare(92, 4, "\>")

### md:compare(eq, 93, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(93, 4, ?Y76)

- md:order(93, 4, "\>")

### md:srl\_compare(93, 4, ?Z76)

- md:srl\_compare(93, 4, "\>")

### md:compare(eq, 94, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(94, 4, ?A77)

- md:order(94, 4, "\>")

### md:srl\_compare(94, 4, ?B77)

- md:srl\_compare(94, 4, "\>")

### md:compare(eq, 95, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(95, 4, ?C77)

- md:order(95, 4, "\>")

### md:srl\_compare(95, 4, ?D77)

- md:srl\_compare(95, 4, "\>")

### md:compare(eq, 96, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(96, 4, ?E77)

- md:order(96, 4, "\>")

### md:srl\_compare(96, 4, ?F77)

- md:srl\_compare(96, 4, "\>")

### md:compare(eq, 97, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(97, 4, ?G77)

- md:order(97, 4, "\>")

### md:srl\_compare(97, 4, ?H77)

- md:srl\_compare(97, 4, "\>")

### md:compare(eq, 98, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(98, 4, ?I77)

- md:order(98, 4, "\>")

### md:srl\_compare(98, 4, ?J77)

- md:srl\_compare(98, 4, "\>")

### md:compare(eq, 99, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(99, 4, ?K77)

- md:order(99, 4, "\>")

### md:srl\_compare(99, 4, ?L77)

- md:srl\_compare(99, 4, "\>")

### md:compare(eq, 100, md:native(`sub(10, 6)`, \[10, 6\]))

No.

### md:order(100, 4, ?M77)

- md:order(100, 4, "\>")

### md:srl\_compare(100, 4, ?N77)

- md:srl\_compare(100, 4, "\>")

### factorial(7, ?F)

- factorial(7, 5040)

### md:compare(eq, 0, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:eval(md:native(`sub(12, 7)`, \[12, 7\]), ?O77)

- md:eval(md:native(`sub(12, 7)`, \[12, 7\]), 5)

### md:all\_native(\[12, 7\])

Yes.

### md:compare(eq, 1, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 2, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 3, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 4, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 5, md:native(`sub(12, 7)`, \[12, 7\]))

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(5040, 120), [5040, 120]))`)

- md:is(792, `div(479001600, struct('md:native', mul(5040, 120), [5040, 120]))`)

### md:eval(`div(479001600, struct('md:native', mul(5040, 120), [5040, 120]))`, ?P77)

- md:eval(`div(479001600, struct('md:native', mul(5040, 120), [5040, 120]))`, 792)

### md:eval\_args(\[479001600, md:native(`mul(5040, 120)`, \[5040, 120\])\], ?Q77)

- md:eval\_args(\[479001600, md:native(`mul(5040, 120)`, \[5040, 120\])\], \[479001600, 604800\])

### md:eval(md:native(`mul(5040, 120)`, \[5040, 120\]), ?R77)

- md:eval(md:native(`mul(5040, 120)`, \[5040, 120\]), 604800)

### md:all\_native(\[5040, 120\])

Yes.

### md:compare(eq, 6, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 7, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 8, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 9, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 10, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 11, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 12, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 13, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 14, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 15, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 16, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 17, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 18, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 19, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 20, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 21, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 22, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 23, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 24, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 25, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 26, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 27, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 28, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 29, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 30, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 31, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 32, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 33, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 34, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 35, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 36, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 37, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 38, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 39, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 40, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 41, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 42, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 43, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 44, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 45, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 46, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 47, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 48, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 49, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 50, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 51, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 52, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 53, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 54, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 55, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 56, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 57, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 58, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 59, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 60, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 61, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 62, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 63, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 64, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 65, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 66, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 67, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 68, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 69, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 70, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 71, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 72, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 73, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 74, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 75, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 76, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 77, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 78, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 79, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 80, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 81, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 82, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 83, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 84, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 85, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 86, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 87, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 88, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 89, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 90, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 91, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 92, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 93, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 94, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 95, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 96, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 97, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 98, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 99, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 100, md:native(`sub(12, 7)`, \[12, 7\]))

No.

### md:compare(eq, 0, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:eval(md:native(`sub(10, 7)`, \[10, 7\]), ?S77)

- md:eval(md:native(`sub(10, 7)`, \[10, 7\]), 3)

### md:all\_native(\[10, 7\])

Yes.

### md:order(0, 3, ?T77)

- md:order(0, 3, "\<")

### md:srl\_compare(0, 3, ?U77)

- md:srl\_compare(0, 3, "\<")

### md:compare(eq, 1, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(1, 3, ?V77)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?W77)

- md:srl\_compare(1, 3, "\<")

### md:compare(eq, 2, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(2, 3, ?X77)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?Y77)

- md:srl\_compare(2, 3, "\<")

### md:compare(eq, 3, md:native(`sub(10, 7)`, \[10, 7\]))

Yes.

### md:order(3, 3, ?Z77)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?A78)

- md:srl\_compare(3, 3, "=")

### md:is(?J1, `div(3628800, struct('md:native', mul(5040, 6), [5040, 6]))`)

- md:is(120, `div(3628800, struct('md:native', mul(5040, 6), [5040, 6]))`)

### md:eval(`div(3628800, struct('md:native', mul(5040, 6), [5040, 6]))`, ?B78)

- md:eval(`div(3628800, struct('md:native', mul(5040, 6), [5040, 6]))`, 120)

### md:eval\_args(\[3628800, md:native(`mul(5040, 6)`, \[5040, 6\])\], ?C78)

- md:eval\_args(\[3628800, md:native(`mul(5040, 6)`, \[5040, 6\])\], \[3628800, 30240\])

### md:eval(md:native(`mul(5040, 6)`, \[5040, 6\]), ?D78)

- md:eval(md:native(`mul(5040, 6)`, \[5040, 6\]), 30240)

### md:all\_native(\[5040, 6\])

Yes.

### md:compare(eq, 4, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(4, 3, ?E78)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?F78)

- md:srl\_compare(4, 3, "\>")

### md:compare(eq, 5, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(5, 3, ?G78)

- md:order(5, 3, "\>")

### md:srl\_compare(5, 3, ?H78)

- md:srl\_compare(5, 3, "\>")

### md:compare(eq, 6, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(6, 3, ?I78)

- md:order(6, 3, "\>")

### md:srl\_compare(6, 3, ?J78)

- md:srl\_compare(6, 3, "\>")

### md:compare(eq, 7, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(7, 3, ?K78)

- md:order(7, 3, "\>")

### md:srl\_compare(7, 3, ?L78)

- md:srl\_compare(7, 3, "\>")

### md:compare(eq, 8, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(8, 3, ?M78)

- md:order(8, 3, "\>")

### md:srl\_compare(8, 3, ?N78)

- md:srl\_compare(8, 3, "\>")

### md:compare(eq, 9, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(9, 3, ?O78)

- md:order(9, 3, "\>")

### md:srl\_compare(9, 3, ?P78)

- md:srl\_compare(9, 3, "\>")

### md:compare(eq, 10, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(10, 3, ?Q78)

- md:order(10, 3, "\>")

### md:srl\_compare(10, 3, ?R78)

- md:srl\_compare(10, 3, "\>")

### md:compare(eq, 11, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(11, 3, ?S78)

- md:order(11, 3, "\>")

### md:srl\_compare(11, 3, ?T78)

- md:srl\_compare(11, 3, "\>")

### md:compare(eq, 12, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(12, 3, ?U78)

- md:order(12, 3, "\>")

### md:srl\_compare(12, 3, ?V78)

- md:srl\_compare(12, 3, "\>")

### md:compare(eq, 13, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(13, 3, ?W78)

- md:order(13, 3, "\>")

### md:srl\_compare(13, 3, ?X78)

- md:srl\_compare(13, 3, "\>")

### md:compare(eq, 14, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(14, 3, ?Y78)

- md:order(14, 3, "\>")

### md:srl\_compare(14, 3, ?Z78)

- md:srl\_compare(14, 3, "\>")

### md:compare(eq, 15, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(15, 3, ?A79)

- md:order(15, 3, "\>")

### md:srl\_compare(15, 3, ?B79)

- md:srl\_compare(15, 3, "\>")

### md:compare(eq, 16, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(16, 3, ?C79)

- md:order(16, 3, "\>")

### md:srl\_compare(16, 3, ?D79)

- md:srl\_compare(16, 3, "\>")

### md:compare(eq, 17, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(17, 3, ?E79)

- md:order(17, 3, "\>")

### md:srl\_compare(17, 3, ?F79)

- md:srl\_compare(17, 3, "\>")

### md:compare(eq, 18, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(18, 3, ?G79)

- md:order(18, 3, "\>")

### md:srl\_compare(18, 3, ?H79)

- md:srl\_compare(18, 3, "\>")

### md:compare(eq, 19, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(19, 3, ?I79)

- md:order(19, 3, "\>")

### md:srl\_compare(19, 3, ?J79)

- md:srl\_compare(19, 3, "\>")

### md:compare(eq, 20, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(20, 3, ?K79)

- md:order(20, 3, "\>")

### md:srl\_compare(20, 3, ?L79)

- md:srl\_compare(20, 3, "\>")

### md:compare(eq, 21, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(21, 3, ?M79)

- md:order(21, 3, "\>")

### md:srl\_compare(21, 3, ?N79)

- md:srl\_compare(21, 3, "\>")

### md:compare(eq, 22, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(22, 3, ?O79)

- md:order(22, 3, "\>")

### md:srl\_compare(22, 3, ?P79)

- md:srl\_compare(22, 3, "\>")

### md:compare(eq, 23, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(23, 3, ?Q79)

- md:order(23, 3, "\>")

### md:srl\_compare(23, 3, ?R79)

- md:srl\_compare(23, 3, "\>")

### md:compare(eq, 24, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(24, 3, ?S79)

- md:order(24, 3, "\>")

### md:srl\_compare(24, 3, ?T79)

- md:srl\_compare(24, 3, "\>")

### md:compare(eq, 25, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(25, 3, ?U79)

- md:order(25, 3, "\>")

### md:srl\_compare(25, 3, ?V79)

- md:srl\_compare(25, 3, "\>")

### md:compare(eq, 26, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(26, 3, ?W79)

- md:order(26, 3, "\>")

### md:srl\_compare(26, 3, ?X79)

- md:srl\_compare(26, 3, "\>")

### md:compare(eq, 27, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(27, 3, ?Y79)

- md:order(27, 3, "\>")

### md:srl\_compare(27, 3, ?Z79)

- md:srl\_compare(27, 3, "\>")

### md:compare(eq, 28, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(28, 3, ?A80)

- md:order(28, 3, "\>")

### md:srl\_compare(28, 3, ?B80)

- md:srl\_compare(28, 3, "\>")

### md:compare(eq, 29, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(29, 3, ?C80)

- md:order(29, 3, "\>")

### md:srl\_compare(29, 3, ?D80)

- md:srl\_compare(29, 3, "\>")

### md:compare(eq, 30, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(30, 3, ?E80)

- md:order(30, 3, "\>")

### md:srl\_compare(30, 3, ?F80)

- md:srl\_compare(30, 3, "\>")

### md:compare(eq, 31, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(31, 3, ?G80)

- md:order(31, 3, "\>")

### md:srl\_compare(31, 3, ?H80)

- md:srl\_compare(31, 3, "\>")

### md:compare(eq, 32, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(32, 3, ?I80)

- md:order(32, 3, "\>")

### md:srl\_compare(32, 3, ?J80)

- md:srl\_compare(32, 3, "\>")

### md:compare(eq, 33, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(33, 3, ?K80)

- md:order(33, 3, "\>")

### md:srl\_compare(33, 3, ?L80)

- md:srl\_compare(33, 3, "\>")

### md:compare(eq, 34, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(34, 3, ?M80)

- md:order(34, 3, "\>")

### md:srl\_compare(34, 3, ?N80)

- md:srl\_compare(34, 3, "\>")

### md:compare(eq, 35, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(35, 3, ?O80)

- md:order(35, 3, "\>")

### md:srl\_compare(35, 3, ?P80)

- md:srl\_compare(35, 3, "\>")

### md:compare(eq, 36, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(36, 3, ?Q80)

- md:order(36, 3, "\>")

### md:srl\_compare(36, 3, ?R80)

- md:srl\_compare(36, 3, "\>")

### md:compare(eq, 37, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(37, 3, ?S80)

- md:order(37, 3, "\>")

### md:srl\_compare(37, 3, ?T80)

- md:srl\_compare(37, 3, "\>")

### md:compare(eq, 38, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(38, 3, ?U80)

- md:order(38, 3, "\>")

### md:srl\_compare(38, 3, ?V80)

- md:srl\_compare(38, 3, "\>")

### md:compare(eq, 39, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(39, 3, ?W80)

- md:order(39, 3, "\>")

### md:srl\_compare(39, 3, ?X80)

- md:srl\_compare(39, 3, "\>")

### md:compare(eq, 40, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(40, 3, ?Y80)

- md:order(40, 3, "\>")

### md:srl\_compare(40, 3, ?Z80)

- md:srl\_compare(40, 3, "\>")

### md:compare(eq, 41, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(41, 3, ?A81)

- md:order(41, 3, "\>")

### md:srl\_compare(41, 3, ?B81)

- md:srl\_compare(41, 3, "\>")

### md:compare(eq, 42, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(42, 3, ?C81)

- md:order(42, 3, "\>")

### md:srl\_compare(42, 3, ?D81)

- md:srl\_compare(42, 3, "\>")

### md:compare(eq, 43, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(43, 3, ?E81)

- md:order(43, 3, "\>")

### md:srl\_compare(43, 3, ?F81)

- md:srl\_compare(43, 3, "\>")

### md:compare(eq, 44, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(44, 3, ?G81)

- md:order(44, 3, "\>")

### md:srl\_compare(44, 3, ?H81)

- md:srl\_compare(44, 3, "\>")

### md:compare(eq, 45, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(45, 3, ?I81)

- md:order(45, 3, "\>")

### md:srl\_compare(45, 3, ?J81)

- md:srl\_compare(45, 3, "\>")

### md:compare(eq, 46, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(46, 3, ?K81)

- md:order(46, 3, "\>")

### md:srl\_compare(46, 3, ?L81)

- md:srl\_compare(46, 3, "\>")

### md:compare(eq, 47, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(47, 3, ?M81)

- md:order(47, 3, "\>")

### md:srl\_compare(47, 3, ?N81)

- md:srl\_compare(47, 3, "\>")

### md:compare(eq, 48, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(48, 3, ?O81)

- md:order(48, 3, "\>")

### md:srl\_compare(48, 3, ?P81)

- md:srl\_compare(48, 3, "\>")

### md:compare(eq, 49, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(49, 3, ?Q81)

- md:order(49, 3, "\>")

### md:srl\_compare(49, 3, ?R81)

- md:srl\_compare(49, 3, "\>")

### md:compare(eq, 50, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(50, 3, ?S81)

- md:order(50, 3, "\>")

### md:srl\_compare(50, 3, ?T81)

- md:srl\_compare(50, 3, "\>")

### md:compare(eq, 51, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(51, 3, ?U81)

- md:order(51, 3, "\>")

### md:srl\_compare(51, 3, ?V81)

- md:srl\_compare(51, 3, "\>")

### md:compare(eq, 52, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(52, 3, ?W81)

- md:order(52, 3, "\>")

### md:srl\_compare(52, 3, ?X81)

- md:srl\_compare(52, 3, "\>")

### md:compare(eq, 53, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(53, 3, ?Y81)

- md:order(53, 3, "\>")

### md:srl\_compare(53, 3, ?Z81)

- md:srl\_compare(53, 3, "\>")

### md:compare(eq, 54, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(54, 3, ?A82)

- md:order(54, 3, "\>")

### md:srl\_compare(54, 3, ?B82)

- md:srl\_compare(54, 3, "\>")

### md:compare(eq, 55, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(55, 3, ?C82)

- md:order(55, 3, "\>")

### md:srl\_compare(55, 3, ?D82)

- md:srl\_compare(55, 3, "\>")

### md:compare(eq, 56, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(56, 3, ?E82)

- md:order(56, 3, "\>")

### md:srl\_compare(56, 3, ?F82)

- md:srl\_compare(56, 3, "\>")

### md:compare(eq, 57, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(57, 3, ?G82)

- md:order(57, 3, "\>")

### md:srl\_compare(57, 3, ?H82)

- md:srl\_compare(57, 3, "\>")

### md:compare(eq, 58, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(58, 3, ?I82)

- md:order(58, 3, "\>")

### md:srl\_compare(58, 3, ?J82)

- md:srl\_compare(58, 3, "\>")

### md:compare(eq, 59, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(59, 3, ?K82)

- md:order(59, 3, "\>")

### md:srl\_compare(59, 3, ?L82)

- md:srl\_compare(59, 3, "\>")

### md:compare(eq, 60, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(60, 3, ?M82)

- md:order(60, 3, "\>")

### md:srl\_compare(60, 3, ?N82)

- md:srl\_compare(60, 3, "\>")

### md:compare(eq, 61, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(61, 3, ?O82)

- md:order(61, 3, "\>")

### md:srl\_compare(61, 3, ?P82)

- md:srl\_compare(61, 3, "\>")

### md:compare(eq, 62, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(62, 3, ?Q82)

- md:order(62, 3, "\>")

### md:srl\_compare(62, 3, ?R82)

- md:srl\_compare(62, 3, "\>")

### md:compare(eq, 63, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(63, 3, ?S82)

- md:order(63, 3, "\>")

### md:srl\_compare(63, 3, ?T82)

- md:srl\_compare(63, 3, "\>")

### md:compare(eq, 64, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(64, 3, ?U82)

- md:order(64, 3, "\>")

### md:srl\_compare(64, 3, ?V82)

- md:srl\_compare(64, 3, "\>")

### md:compare(eq, 65, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(65, 3, ?W82)

- md:order(65, 3, "\>")

### md:srl\_compare(65, 3, ?X82)

- md:srl\_compare(65, 3, "\>")

### md:compare(eq, 66, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(66, 3, ?Y82)

- md:order(66, 3, "\>")

### md:srl\_compare(66, 3, ?Z82)

- md:srl\_compare(66, 3, "\>")

### md:compare(eq, 67, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(67, 3, ?A83)

- md:order(67, 3, "\>")

### md:srl\_compare(67, 3, ?B83)

- md:srl\_compare(67, 3, "\>")

### md:compare(eq, 68, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(68, 3, ?C83)

- md:order(68, 3, "\>")

### md:srl\_compare(68, 3, ?D83)

- md:srl\_compare(68, 3, "\>")

### md:compare(eq, 69, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(69, 3, ?E83)

- md:order(69, 3, "\>")

### md:srl\_compare(69, 3, ?F83)

- md:srl\_compare(69, 3, "\>")

### md:compare(eq, 70, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(70, 3, ?G83)

- md:order(70, 3, "\>")

### md:srl\_compare(70, 3, ?H83)

- md:srl\_compare(70, 3, "\>")

### md:compare(eq, 71, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(71, 3, ?I83)

- md:order(71, 3, "\>")

### md:srl\_compare(71, 3, ?J83)

- md:srl\_compare(71, 3, "\>")

### md:compare(eq, 72, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(72, 3, ?K83)

- md:order(72, 3, "\>")

### md:srl\_compare(72, 3, ?L83)

- md:srl\_compare(72, 3, "\>")

### md:compare(eq, 73, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(73, 3, ?M83)

- md:order(73, 3, "\>")

### md:srl\_compare(73, 3, ?N83)

- md:srl\_compare(73, 3, "\>")

### md:compare(eq, 74, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(74, 3, ?O83)

- md:order(74, 3, "\>")

### md:srl\_compare(74, 3, ?P83)

- md:srl\_compare(74, 3, "\>")

### md:compare(eq, 75, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(75, 3, ?Q83)

- md:order(75, 3, "\>")

### md:srl\_compare(75, 3, ?R83)

- md:srl\_compare(75, 3, "\>")

### md:compare(eq, 76, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(76, 3, ?S83)

- md:order(76, 3, "\>")

### md:srl\_compare(76, 3, ?T83)

- md:srl\_compare(76, 3, "\>")

### md:compare(eq, 77, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(77, 3, ?U83)

- md:order(77, 3, "\>")

### md:srl\_compare(77, 3, ?V83)

- md:srl\_compare(77, 3, "\>")

### md:compare(eq, 78, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(78, 3, ?W83)

- md:order(78, 3, "\>")

### md:srl\_compare(78, 3, ?X83)

- md:srl\_compare(78, 3, "\>")

### md:compare(eq, 79, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(79, 3, ?Y83)

- md:order(79, 3, "\>")

### md:srl\_compare(79, 3, ?Z83)

- md:srl\_compare(79, 3, "\>")

### md:compare(eq, 80, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(80, 3, ?A84)

- md:order(80, 3, "\>")

### md:srl\_compare(80, 3, ?B84)

- md:srl\_compare(80, 3, "\>")

### md:compare(eq, 81, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(81, 3, ?C84)

- md:order(81, 3, "\>")

### md:srl\_compare(81, 3, ?D84)

- md:srl\_compare(81, 3, "\>")

### md:compare(eq, 82, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(82, 3, ?E84)

- md:order(82, 3, "\>")

### md:srl\_compare(82, 3, ?F84)

- md:srl\_compare(82, 3, "\>")

### md:compare(eq, 83, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(83, 3, ?G84)

- md:order(83, 3, "\>")

### md:srl\_compare(83, 3, ?H84)

- md:srl\_compare(83, 3, "\>")

### md:compare(eq, 84, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(84, 3, ?I84)

- md:order(84, 3, "\>")

### md:srl\_compare(84, 3, ?J84)

- md:srl\_compare(84, 3, "\>")

### md:compare(eq, 85, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(85, 3, ?K84)

- md:order(85, 3, "\>")

### md:srl\_compare(85, 3, ?L84)

- md:srl\_compare(85, 3, "\>")

### md:compare(eq, 86, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(86, 3, ?M84)

- md:order(86, 3, "\>")

### md:srl\_compare(86, 3, ?N84)

- md:srl\_compare(86, 3, "\>")

### md:compare(eq, 87, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(87, 3, ?O84)

- md:order(87, 3, "\>")

### md:srl\_compare(87, 3, ?P84)

- md:srl\_compare(87, 3, "\>")

### md:compare(eq, 88, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(88, 3, ?Q84)

- md:order(88, 3, "\>")

### md:srl\_compare(88, 3, ?R84)

- md:srl\_compare(88, 3, "\>")

### md:compare(eq, 89, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(89, 3, ?S84)

- md:order(89, 3, "\>")

### md:srl\_compare(89, 3, ?T84)

- md:srl\_compare(89, 3, "\>")

### md:compare(eq, 90, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(90, 3, ?U84)

- md:order(90, 3, "\>")

### md:srl\_compare(90, 3, ?V84)

- md:srl\_compare(90, 3, "\>")

### md:compare(eq, 91, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(91, 3, ?W84)

- md:order(91, 3, "\>")

### md:srl\_compare(91, 3, ?X84)

- md:srl\_compare(91, 3, "\>")

### md:compare(eq, 92, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(92, 3, ?Y84)

- md:order(92, 3, "\>")

### md:srl\_compare(92, 3, ?Z84)

- md:srl\_compare(92, 3, "\>")

### md:compare(eq, 93, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(93, 3, ?A85)

- md:order(93, 3, "\>")

### md:srl\_compare(93, 3, ?B85)

- md:srl\_compare(93, 3, "\>")

### md:compare(eq, 94, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(94, 3, ?C85)

- md:order(94, 3, "\>")

### md:srl\_compare(94, 3, ?D85)

- md:srl\_compare(94, 3, "\>")

### md:compare(eq, 95, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(95, 3, ?E85)

- md:order(95, 3, "\>")

### md:srl\_compare(95, 3, ?F85)

- md:srl\_compare(95, 3, "\>")

### md:compare(eq, 96, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(96, 3, ?G85)

- md:order(96, 3, "\>")

### md:srl\_compare(96, 3, ?H85)

- md:srl\_compare(96, 3, "\>")

### md:compare(eq, 97, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(97, 3, ?I85)

- md:order(97, 3, "\>")

### md:srl\_compare(97, 3, ?J85)

- md:srl\_compare(97, 3, "\>")

### md:compare(eq, 98, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(98, 3, ?K85)

- md:order(98, 3, "\>")

### md:srl\_compare(98, 3, ?L85)

- md:srl\_compare(98, 3, "\>")

### md:compare(eq, 99, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(99, 3, ?M85)

- md:order(99, 3, "\>")

### md:srl\_compare(99, 3, ?N85)

- md:srl\_compare(99, 3, "\>")

### md:compare(eq, 100, md:native(`sub(10, 7)`, \[10, 7\]))

No.

### md:order(100, 3, ?O85)

- md:order(100, 3, "\>")

### md:srl\_compare(100, 3, ?P85)

- md:srl\_compare(100, 3, "\>")

### factorial(8, ?F)

- factorial(8, 40320)

### md:compare(eq, 0, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:eval(md:native(`sub(12, 8)`, \[12, 8\]), ?Q85)

- md:eval(md:native(`sub(12, 8)`, \[12, 8\]), 4)

### md:all\_native(\[12, 8\])

Yes.

### md:compare(eq, 1, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 2, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 3, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 4, md:native(`sub(12, 8)`, \[12, 8\]))

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(40320, 24), [40320, 24]))`)

- md:is(495, `div(479001600, struct('md:native', mul(40320, 24), [40320, 24]))`)

### md:eval(`div(479001600, struct('md:native', mul(40320, 24), [40320, 24]))`, ?R85)

- md:eval(`div(479001600, struct('md:native', mul(40320, 24), [40320, 24]))`, 495)

### md:eval\_args(\[479001600, md:native(`mul(40320, 24)`, \[40320, 24\])\], ?S85)

- md:eval\_args(\[479001600, md:native(`mul(40320, 24)`, \[40320, 24\])\], \[479001600, 967680\])

### md:eval(md:native(`mul(40320, 24)`, \[40320, 24\]), ?T85)

- md:eval(md:native(`mul(40320, 24)`, \[40320, 24\]), 967680)

### md:all\_native(\[40320, 24\])

Yes.

### md:compare(eq, 5, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 6, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 7, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 8, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 9, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 10, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 11, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 12, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 13, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 14, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 15, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 16, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 17, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 18, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 19, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 20, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 21, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 22, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 23, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 24, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 25, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 26, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 27, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 28, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 29, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 30, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 31, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 32, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 33, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 34, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 35, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 36, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 37, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 38, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 39, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 40, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 41, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 42, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 43, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 44, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 45, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 46, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 47, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 48, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 49, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 50, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 51, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 52, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 53, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 54, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 55, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 56, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 57, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 58, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 59, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 60, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 61, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 62, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 63, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 64, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 65, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 66, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 67, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 68, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 69, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 70, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 71, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 72, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 73, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 74, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 75, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 76, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 77, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 78, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 79, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 80, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 81, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 82, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 83, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 84, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 85, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 86, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 87, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 88, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 89, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 90, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 91, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 92, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 93, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 94, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 95, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 96, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 97, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 98, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 99, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 100, md:native(`sub(12, 8)`, \[12, 8\]))

No.

### md:compare(eq, 0, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:eval(md:native(`sub(10, 8)`, \[10, 8\]), ?U85)

- md:eval(md:native(`sub(10, 8)`, \[10, 8\]), 2)

### md:all\_native(\[10, 8\])

Yes.

### md:order(0, 2, ?V85)

- md:order(0, 2, "\<")

### md:srl\_compare(0, 2, ?W85)

- md:srl\_compare(0, 2, "\<")

### md:compare(eq, 1, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(1, 2, ?X85)

- md:order(1, 2, "\<")

### md:srl\_compare(1, 2, ?Y85)

- md:srl\_compare(1, 2, "\<")

### md:compare(eq, 2, md:native(`sub(10, 8)`, \[10, 8\]))

Yes.

### md:order(2, 2, ?Z85)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?A86)

- md:srl\_compare(2, 2, "=")

### md:is(?J1, `div(3628800, struct('md:native', mul(40320, 2), [40320, 2]))`)

- md:is(45, `div(3628800, struct('md:native', mul(40320, 2), [40320, 2]))`)

### md:eval(`div(3628800, struct('md:native', mul(40320, 2), [40320, 2]))`, ?B86)

- md:eval(`div(3628800, struct('md:native', mul(40320, 2), [40320, 2]))`, 45)

### md:eval\_args(\[3628800, md:native(`mul(40320, 2)`, \[40320, 2\])\], ?C86)

- md:eval\_args(\[3628800, md:native(`mul(40320, 2)`, \[40320, 2\])\], \[3628800, 80640\])

### md:eval(md:native(`mul(40320, 2)`, \[40320, 2\]), ?D86)

- md:eval(md:native(`mul(40320, 2)`, \[40320, 2\]), 80640)

### md:all\_native(\[40320, 2\])

Yes.

### md:compare(eq, 3, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(3, 2, ?E86)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?F86)

- md:srl\_compare(3, 2, "\>")

### md:compare(eq, 4, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(4, 2, ?G86)

- md:order(4, 2, "\>")

### md:srl\_compare(4, 2, ?H86)

- md:srl\_compare(4, 2, "\>")

### md:compare(eq, 5, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(5, 2, ?I86)

- md:order(5, 2, "\>")

### md:srl\_compare(5, 2, ?J86)

- md:srl\_compare(5, 2, "\>")

### md:compare(eq, 6, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(6, 2, ?K86)

- md:order(6, 2, "\>")

### md:srl\_compare(6, 2, ?L86)

- md:srl\_compare(6, 2, "\>")

### md:compare(eq, 7, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(7, 2, ?M86)

- md:order(7, 2, "\>")

### md:srl\_compare(7, 2, ?N86)

- md:srl\_compare(7, 2, "\>")

### md:compare(eq, 8, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(8, 2, ?O86)

- md:order(8, 2, "\>")

### md:srl\_compare(8, 2, ?P86)

- md:srl\_compare(8, 2, "\>")

### md:compare(eq, 9, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(9, 2, ?Q86)

- md:order(9, 2, "\>")

### md:srl\_compare(9, 2, ?R86)

- md:srl\_compare(9, 2, "\>")

### md:compare(eq, 10, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(10, 2, ?S86)

- md:order(10, 2, "\>")

### md:srl\_compare(10, 2, ?T86)

- md:srl\_compare(10, 2, "\>")

### md:compare(eq, 11, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(11, 2, ?U86)

- md:order(11, 2, "\>")

### md:srl\_compare(11, 2, ?V86)

- md:srl\_compare(11, 2, "\>")

### md:compare(eq, 12, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(12, 2, ?W86)

- md:order(12, 2, "\>")

### md:srl\_compare(12, 2, ?X86)

- md:srl\_compare(12, 2, "\>")

### md:compare(eq, 13, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(13, 2, ?Y86)

- md:order(13, 2, "\>")

### md:srl\_compare(13, 2, ?Z86)

- md:srl\_compare(13, 2, "\>")

### md:compare(eq, 14, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(14, 2, ?A87)

- md:order(14, 2, "\>")

### md:srl\_compare(14, 2, ?B87)

- md:srl\_compare(14, 2, "\>")

### md:compare(eq, 15, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(15, 2, ?C87)

- md:order(15, 2, "\>")

### md:srl\_compare(15, 2, ?D87)

- md:srl\_compare(15, 2, "\>")

### md:compare(eq, 16, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(16, 2, ?E87)

- md:order(16, 2, "\>")

### md:srl\_compare(16, 2, ?F87)

- md:srl\_compare(16, 2, "\>")

### md:compare(eq, 17, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(17, 2, ?G87)

- md:order(17, 2, "\>")

### md:srl\_compare(17, 2, ?H87)

- md:srl\_compare(17, 2, "\>")

### md:compare(eq, 18, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(18, 2, ?I87)

- md:order(18, 2, "\>")

### md:srl\_compare(18, 2, ?J87)

- md:srl\_compare(18, 2, "\>")

### md:compare(eq, 19, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(19, 2, ?K87)

- md:order(19, 2, "\>")

### md:srl\_compare(19, 2, ?L87)

- md:srl\_compare(19, 2, "\>")

### md:compare(eq, 20, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(20, 2, ?M87)

- md:order(20, 2, "\>")

### md:srl\_compare(20, 2, ?N87)

- md:srl\_compare(20, 2, "\>")

### md:compare(eq, 21, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(21, 2, ?O87)

- md:order(21, 2, "\>")

### md:srl\_compare(21, 2, ?P87)

- md:srl\_compare(21, 2, "\>")

### md:compare(eq, 22, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(22, 2, ?Q87)

- md:order(22, 2, "\>")

### md:srl\_compare(22, 2, ?R87)

- md:srl\_compare(22, 2, "\>")

### md:compare(eq, 23, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(23, 2, ?S87)

- md:order(23, 2, "\>")

### md:srl\_compare(23, 2, ?T87)

- md:srl\_compare(23, 2, "\>")

### md:compare(eq, 24, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(24, 2, ?U87)

- md:order(24, 2, "\>")

### md:srl\_compare(24, 2, ?V87)

- md:srl\_compare(24, 2, "\>")

### md:compare(eq, 25, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(25, 2, ?W87)

- md:order(25, 2, "\>")

### md:srl\_compare(25, 2, ?X87)

- md:srl\_compare(25, 2, "\>")

### md:compare(eq, 26, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(26, 2, ?Y87)

- md:order(26, 2, "\>")

### md:srl\_compare(26, 2, ?Z87)

- md:srl\_compare(26, 2, "\>")

### md:compare(eq, 27, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(27, 2, ?A88)

- md:order(27, 2, "\>")

### md:srl\_compare(27, 2, ?B88)

- md:srl\_compare(27, 2, "\>")

### md:compare(eq, 28, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(28, 2, ?C88)

- md:order(28, 2, "\>")

### md:srl\_compare(28, 2, ?D88)

- md:srl\_compare(28, 2, "\>")

### md:compare(eq, 29, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(29, 2, ?E88)

- md:order(29, 2, "\>")

### md:srl\_compare(29, 2, ?F88)

- md:srl\_compare(29, 2, "\>")

### md:compare(eq, 30, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(30, 2, ?G88)

- md:order(30, 2, "\>")

### md:srl\_compare(30, 2, ?H88)

- md:srl\_compare(30, 2, "\>")

### md:compare(eq, 31, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(31, 2, ?I88)

- md:order(31, 2, "\>")

### md:srl\_compare(31, 2, ?J88)

- md:srl\_compare(31, 2, "\>")

### md:compare(eq, 32, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(32, 2, ?K88)

- md:order(32, 2, "\>")

### md:srl\_compare(32, 2, ?L88)

- md:srl\_compare(32, 2, "\>")

### md:compare(eq, 33, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(33, 2, ?M88)

- md:order(33, 2, "\>")

### md:srl\_compare(33, 2, ?N88)

- md:srl\_compare(33, 2, "\>")

### md:compare(eq, 34, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(34, 2, ?O88)

- md:order(34, 2, "\>")

### md:srl\_compare(34, 2, ?P88)

- md:srl\_compare(34, 2, "\>")

### md:compare(eq, 35, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(35, 2, ?Q88)

- md:order(35, 2, "\>")

### md:srl\_compare(35, 2, ?R88)

- md:srl\_compare(35, 2, "\>")

### md:compare(eq, 36, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(36, 2, ?S88)

- md:order(36, 2, "\>")

### md:srl\_compare(36, 2, ?T88)

- md:srl\_compare(36, 2, "\>")

### md:compare(eq, 37, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(37, 2, ?U88)

- md:order(37, 2, "\>")

### md:srl\_compare(37, 2, ?V88)

- md:srl\_compare(37, 2, "\>")

### md:compare(eq, 38, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(38, 2, ?W88)

- md:order(38, 2, "\>")

### md:srl\_compare(38, 2, ?X88)

- md:srl\_compare(38, 2, "\>")

### md:compare(eq, 39, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(39, 2, ?Y88)

- md:order(39, 2, "\>")

### md:srl\_compare(39, 2, ?Z88)

- md:srl\_compare(39, 2, "\>")

### md:compare(eq, 40, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(40, 2, ?A89)

- md:order(40, 2, "\>")

### md:srl\_compare(40, 2, ?B89)

- md:srl\_compare(40, 2, "\>")

### md:compare(eq, 41, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(41, 2, ?C89)

- md:order(41, 2, "\>")

### md:srl\_compare(41, 2, ?D89)

- md:srl\_compare(41, 2, "\>")

### md:compare(eq, 42, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(42, 2, ?E89)

- md:order(42, 2, "\>")

### md:srl\_compare(42, 2, ?F89)

- md:srl\_compare(42, 2, "\>")

### md:compare(eq, 43, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(43, 2, ?G89)

- md:order(43, 2, "\>")

### md:srl\_compare(43, 2, ?H89)

- md:srl\_compare(43, 2, "\>")

### md:compare(eq, 44, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(44, 2, ?I89)

- md:order(44, 2, "\>")

### md:srl\_compare(44, 2, ?J89)

- md:srl\_compare(44, 2, "\>")

### md:compare(eq, 45, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(45, 2, ?K89)

- md:order(45, 2, "\>")

### md:srl\_compare(45, 2, ?L89)

- md:srl\_compare(45, 2, "\>")

### md:compare(eq, 46, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(46, 2, ?M89)

- md:order(46, 2, "\>")

### md:srl\_compare(46, 2, ?N89)

- md:srl\_compare(46, 2, "\>")

### md:compare(eq, 47, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(47, 2, ?O89)

- md:order(47, 2, "\>")

### md:srl\_compare(47, 2, ?P89)

- md:srl\_compare(47, 2, "\>")

### md:compare(eq, 48, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(48, 2, ?Q89)

- md:order(48, 2, "\>")

### md:srl\_compare(48, 2, ?R89)

- md:srl\_compare(48, 2, "\>")

### md:compare(eq, 49, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(49, 2, ?S89)

- md:order(49, 2, "\>")

### md:srl\_compare(49, 2, ?T89)

- md:srl\_compare(49, 2, "\>")

### md:compare(eq, 50, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(50, 2, ?U89)

- md:order(50, 2, "\>")

### md:srl\_compare(50, 2, ?V89)

- md:srl\_compare(50, 2, "\>")

### md:compare(eq, 51, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(51, 2, ?W89)

- md:order(51, 2, "\>")

### md:srl\_compare(51, 2, ?X89)

- md:srl\_compare(51, 2, "\>")

### md:compare(eq, 52, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(52, 2, ?Y89)

- md:order(52, 2, "\>")

### md:srl\_compare(52, 2, ?Z89)

- md:srl\_compare(52, 2, "\>")

### md:compare(eq, 53, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(53, 2, ?A90)

- md:order(53, 2, "\>")

### md:srl\_compare(53, 2, ?B90)

- md:srl\_compare(53, 2, "\>")

### md:compare(eq, 54, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(54, 2, ?C90)

- md:order(54, 2, "\>")

### md:srl\_compare(54, 2, ?D90)

- md:srl\_compare(54, 2, "\>")

### md:compare(eq, 55, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(55, 2, ?E90)

- md:order(55, 2, "\>")

### md:srl\_compare(55, 2, ?F90)

- md:srl\_compare(55, 2, "\>")

### md:compare(eq, 56, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(56, 2, ?G90)

- md:order(56, 2, "\>")

### md:srl\_compare(56, 2, ?H90)

- md:srl\_compare(56, 2, "\>")

### md:compare(eq, 57, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(57, 2, ?I90)

- md:order(57, 2, "\>")

### md:srl\_compare(57, 2, ?J90)

- md:srl\_compare(57, 2, "\>")

### md:compare(eq, 58, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(58, 2, ?K90)

- md:order(58, 2, "\>")

### md:srl\_compare(58, 2, ?L90)

- md:srl\_compare(58, 2, "\>")

### md:compare(eq, 59, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(59, 2, ?M90)

- md:order(59, 2, "\>")

### md:srl\_compare(59, 2, ?N90)

- md:srl\_compare(59, 2, "\>")

### md:compare(eq, 60, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(60, 2, ?O90)

- md:order(60, 2, "\>")

### md:srl\_compare(60, 2, ?P90)

- md:srl\_compare(60, 2, "\>")

### md:compare(eq, 61, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(61, 2, ?Q90)

- md:order(61, 2, "\>")

### md:srl\_compare(61, 2, ?R90)

- md:srl\_compare(61, 2, "\>")

### md:compare(eq, 62, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(62, 2, ?S90)

- md:order(62, 2, "\>")

### md:srl\_compare(62, 2, ?T90)

- md:srl\_compare(62, 2, "\>")

### md:compare(eq, 63, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(63, 2, ?U90)

- md:order(63, 2, "\>")

### md:srl\_compare(63, 2, ?V90)

- md:srl\_compare(63, 2, "\>")

### md:compare(eq, 64, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(64, 2, ?W90)

- md:order(64, 2, "\>")

### md:srl\_compare(64, 2, ?X90)

- md:srl\_compare(64, 2, "\>")

### md:compare(eq, 65, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(65, 2, ?Y90)

- md:order(65, 2, "\>")

### md:srl\_compare(65, 2, ?Z90)

- md:srl\_compare(65, 2, "\>")

### md:compare(eq, 66, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(66, 2, ?A91)

- md:order(66, 2, "\>")

### md:srl\_compare(66, 2, ?B91)

- md:srl\_compare(66, 2, "\>")

### md:compare(eq, 67, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(67, 2, ?C91)

- md:order(67, 2, "\>")

### md:srl\_compare(67, 2, ?D91)

- md:srl\_compare(67, 2, "\>")

### md:compare(eq, 68, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(68, 2, ?E91)

- md:order(68, 2, "\>")

### md:srl\_compare(68, 2, ?F91)

- md:srl\_compare(68, 2, "\>")

### md:compare(eq, 69, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(69, 2, ?G91)

- md:order(69, 2, "\>")

### md:srl\_compare(69, 2, ?H91)

- md:srl\_compare(69, 2, "\>")

### md:compare(eq, 70, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(70, 2, ?I91)

- md:order(70, 2, "\>")

### md:srl\_compare(70, 2, ?J91)

- md:srl\_compare(70, 2, "\>")

### md:compare(eq, 71, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(71, 2, ?K91)

- md:order(71, 2, "\>")

### md:srl\_compare(71, 2, ?L91)

- md:srl\_compare(71, 2, "\>")

### md:compare(eq, 72, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(72, 2, ?M91)

- md:order(72, 2, "\>")

### md:srl\_compare(72, 2, ?N91)

- md:srl\_compare(72, 2, "\>")

### md:compare(eq, 73, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(73, 2, ?O91)

- md:order(73, 2, "\>")

### md:srl\_compare(73, 2, ?P91)

- md:srl\_compare(73, 2, "\>")

### md:compare(eq, 74, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(74, 2, ?Q91)

- md:order(74, 2, "\>")

### md:srl\_compare(74, 2, ?R91)

- md:srl\_compare(74, 2, "\>")

### md:compare(eq, 75, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(75, 2, ?S91)

- md:order(75, 2, "\>")

### md:srl\_compare(75, 2, ?T91)

- md:srl\_compare(75, 2, "\>")

### md:compare(eq, 76, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(76, 2, ?U91)

- md:order(76, 2, "\>")

### md:srl\_compare(76, 2, ?V91)

- md:srl\_compare(76, 2, "\>")

### md:compare(eq, 77, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(77, 2, ?W91)

- md:order(77, 2, "\>")

### md:srl\_compare(77, 2, ?X91)

- md:srl\_compare(77, 2, "\>")

### md:compare(eq, 78, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(78, 2, ?Y91)

- md:order(78, 2, "\>")

### md:srl\_compare(78, 2, ?Z91)

- md:srl\_compare(78, 2, "\>")

### md:compare(eq, 79, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(79, 2, ?A92)

- md:order(79, 2, "\>")

### md:srl\_compare(79, 2, ?B92)

- md:srl\_compare(79, 2, "\>")

### md:compare(eq, 80, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(80, 2, ?C92)

- md:order(80, 2, "\>")

### md:srl\_compare(80, 2, ?D92)

- md:srl\_compare(80, 2, "\>")

### md:compare(eq, 81, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(81, 2, ?E92)

- md:order(81, 2, "\>")

### md:srl\_compare(81, 2, ?F92)

- md:srl\_compare(81, 2, "\>")

### md:compare(eq, 82, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(82, 2, ?G92)

- md:order(82, 2, "\>")

### md:srl\_compare(82, 2, ?H92)

- md:srl\_compare(82, 2, "\>")

### md:compare(eq, 83, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(83, 2, ?I92)

- md:order(83, 2, "\>")

### md:srl\_compare(83, 2, ?J92)

- md:srl\_compare(83, 2, "\>")

### md:compare(eq, 84, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(84, 2, ?K92)

- md:order(84, 2, "\>")

### md:srl\_compare(84, 2, ?L92)

- md:srl\_compare(84, 2, "\>")

### md:compare(eq, 85, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(85, 2, ?M92)

- md:order(85, 2, "\>")

### md:srl\_compare(85, 2, ?N92)

- md:srl\_compare(85, 2, "\>")

### md:compare(eq, 86, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(86, 2, ?O92)

- md:order(86, 2, "\>")

### md:srl\_compare(86, 2, ?P92)

- md:srl\_compare(86, 2, "\>")

### md:compare(eq, 87, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(87, 2, ?Q92)

- md:order(87, 2, "\>")

### md:srl\_compare(87, 2, ?R92)

- md:srl\_compare(87, 2, "\>")

### md:compare(eq, 88, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(88, 2, ?S92)

- md:order(88, 2, "\>")

### md:srl\_compare(88, 2, ?T92)

- md:srl\_compare(88, 2, "\>")

### md:compare(eq, 89, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(89, 2, ?U92)

- md:order(89, 2, "\>")

### md:srl\_compare(89, 2, ?V92)

- md:srl\_compare(89, 2, "\>")

### md:compare(eq, 90, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(90, 2, ?W92)

- md:order(90, 2, "\>")

### md:srl\_compare(90, 2, ?X92)

- md:srl\_compare(90, 2, "\>")

### md:compare(eq, 91, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(91, 2, ?Y92)

- md:order(91, 2, "\>")

### md:srl\_compare(91, 2, ?Z92)

- md:srl\_compare(91, 2, "\>")

### md:compare(eq, 92, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(92, 2, ?A93)

- md:order(92, 2, "\>")

### md:srl\_compare(92, 2, ?B93)

- md:srl\_compare(92, 2, "\>")

### md:compare(eq, 93, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(93, 2, ?C93)

- md:order(93, 2, "\>")

### md:srl\_compare(93, 2, ?D93)

- md:srl\_compare(93, 2, "\>")

### md:compare(eq, 94, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(94, 2, ?E93)

- md:order(94, 2, "\>")

### md:srl\_compare(94, 2, ?F93)

- md:srl\_compare(94, 2, "\>")

### md:compare(eq, 95, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(95, 2, ?G93)

- md:order(95, 2, "\>")

### md:srl\_compare(95, 2, ?H93)

- md:srl\_compare(95, 2, "\>")

### md:compare(eq, 96, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(96, 2, ?I93)

- md:order(96, 2, "\>")

### md:srl\_compare(96, 2, ?J93)

- md:srl\_compare(96, 2, "\>")

### md:compare(eq, 97, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(97, 2, ?K93)

- md:order(97, 2, "\>")

### md:srl\_compare(97, 2, ?L93)

- md:srl\_compare(97, 2, "\>")

### md:compare(eq, 98, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(98, 2, ?M93)

- md:order(98, 2, "\>")

### md:srl\_compare(98, 2, ?N93)

- md:srl\_compare(98, 2, "\>")

### md:compare(eq, 99, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(99, 2, ?O93)

- md:order(99, 2, "\>")

### md:srl\_compare(99, 2, ?P93)

- md:srl\_compare(99, 2, "\>")

### md:compare(eq, 100, md:native(`sub(10, 8)`, \[10, 8\]))

No.

### md:order(100, 2, ?Q93)

- md:order(100, 2, "\>")

### md:srl\_compare(100, 2, ?R93)

- md:srl\_compare(100, 2, "\>")

### factorial(9, ?F)

- factorial(9, 362880)

### md:compare(eq, 0, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:eval(md:native(`sub(12, 9)`, \[12, 9\]), ?S93)

- md:eval(md:native(`sub(12, 9)`, \[12, 9\]), 3)

### md:all\_native(\[12, 9\])

Yes.

### md:compare(eq, 1, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 2, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 3, md:native(`sub(12, 9)`, \[12, 9\]))

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(362880, 6), [362880, 6]))`)

- md:is(220, `div(479001600, struct('md:native', mul(362880, 6), [362880, 6]))`)

### md:eval(`div(479001600, struct('md:native', mul(362880, 6), [362880, 6]))`, ?T93)

- md:eval(`div(479001600, struct('md:native', mul(362880, 6), [362880, 6]))`, 220)

### md:eval\_args(\[479001600, md:native(`mul(362880, 6)`, \[362880, 6\])\], ?U93)

- md:eval\_args(\[479001600, md:native(`mul(362880, 6)`, \[362880, 6\])\], \[479001600, 2177280\])

### md:eval(md:native(`mul(362880, 6)`, \[362880, 6\]), ?V93)

- md:eval(md:native(`mul(362880, 6)`, \[362880, 6\]), 2177280)

### md:all\_native(\[362880, 6\])

Yes.

### md:compare(eq, 4, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 5, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 6, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 7, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 8, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 9, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 10, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 11, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 12, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 13, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 14, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 15, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 16, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 17, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 18, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 19, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 20, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 21, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 22, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 23, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 24, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 25, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 26, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 27, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 28, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 29, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 30, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 31, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 32, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 33, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 34, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 35, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 36, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 37, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 38, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 39, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 40, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 41, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 42, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 43, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 44, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 45, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 46, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 47, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 48, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 49, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 50, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 51, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 52, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 53, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 54, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 55, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 56, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 57, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 58, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 59, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 60, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 61, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 62, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 63, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 64, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 65, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 66, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 67, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 68, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 69, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 70, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 71, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 72, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 73, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 74, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 75, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 76, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 77, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 78, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 79, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 80, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 81, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 82, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 83, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 84, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 85, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 86, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 87, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 88, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 89, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 90, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 91, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 92, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 93, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 94, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 95, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 96, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 97, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 98, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 99, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 100, md:native(`sub(12, 9)`, \[12, 9\]))

No.

### md:compare(eq, 0, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:eval(md:native(`sub(10, 9)`, \[10, 9\]), ?W93)

- md:eval(md:native(`sub(10, 9)`, \[10, 9\]), 1)

### md:all\_native(\[10, 9\])

Yes.

### md:order(0, 1, ?X93)

- md:order(0, 1, "\<")

### md:srl\_compare(0, 1, ?Y93)

- md:srl\_compare(0, 1, "\<")

### md:compare(eq, 1, md:native(`sub(10, 9)`, \[10, 9\]))

Yes.

### md:order(1, 1, ?Z93)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?A94)

- md:srl\_compare(1, 1, "=")

### md:is(?J1, `div(3628800, struct('md:native', mul(362880, 1), [362880, 1]))`)

- md:is(10, `div(3628800, struct('md:native', mul(362880, 1), [362880, 1]))`)

### md:eval(`div(3628800, struct('md:native', mul(362880, 1), [362880, 1]))`, ?B94)

- md:eval(`div(3628800, struct('md:native', mul(362880, 1), [362880, 1]))`, 10)

### md:eval\_args(\[3628800, md:native(`mul(362880, 1)`, \[362880, 1\])\], ?C94)

- md:eval\_args(\[3628800, md:native(`mul(362880, 1)`, \[362880, 1\])\], \[3628800, 362880\])

### md:eval(md:native(`mul(362880, 1)`, \[362880, 1\]), ?D94)

- md:eval(md:native(`mul(362880, 1)`, \[362880, 1\]), 362880)

### md:all\_native(\[362880, 1\])

Yes.

### md:compare(eq, 2, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(2, 1, ?E94)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?F94)

- md:srl\_compare(2, 1, "\>")

### md:compare(eq, 3, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(3, 1, ?G94)

- md:order(3, 1, "\>")

### md:srl\_compare(3, 1, ?H94)

- md:srl\_compare(3, 1, "\>")

### md:compare(eq, 4, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(4, 1, ?I94)

- md:order(4, 1, "\>")

### md:srl\_compare(4, 1, ?J94)

- md:srl\_compare(4, 1, "\>")

### md:compare(eq, 5, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(5, 1, ?K94)

- md:order(5, 1, "\>")

### md:srl\_compare(5, 1, ?L94)

- md:srl\_compare(5, 1, "\>")

### md:compare(eq, 6, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(6, 1, ?M94)

- md:order(6, 1, "\>")

### md:srl\_compare(6, 1, ?N94)

- md:srl\_compare(6, 1, "\>")

### md:compare(eq, 7, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(7, 1, ?O94)

- md:order(7, 1, "\>")

### md:srl\_compare(7, 1, ?P94)

- md:srl\_compare(7, 1, "\>")

### md:compare(eq, 8, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(8, 1, ?Q94)

- md:order(8, 1, "\>")

### md:srl\_compare(8, 1, ?R94)

- md:srl\_compare(8, 1, "\>")

### md:compare(eq, 9, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(9, 1, ?S94)

- md:order(9, 1, "\>")

### md:srl\_compare(9, 1, ?T94)

- md:srl\_compare(9, 1, "\>")

### md:compare(eq, 10, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(10, 1, ?U94)

- md:order(10, 1, "\>")

### md:srl\_compare(10, 1, ?V94)

- md:srl\_compare(10, 1, "\>")

### md:compare(eq, 11, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(11, 1, ?W94)

- md:order(11, 1, "\>")

### md:srl\_compare(11, 1, ?X94)

- md:srl\_compare(11, 1, "\>")

### md:compare(eq, 12, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(12, 1, ?Y94)

- md:order(12, 1, "\>")

### md:srl\_compare(12, 1, ?Z94)

- md:srl\_compare(12, 1, "\>")

### md:compare(eq, 13, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(13, 1, ?A95)

- md:order(13, 1, "\>")

### md:srl\_compare(13, 1, ?B95)

- md:srl\_compare(13, 1, "\>")

### md:compare(eq, 14, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(14, 1, ?C95)

- md:order(14, 1, "\>")

### md:srl\_compare(14, 1, ?D95)

- md:srl\_compare(14, 1, "\>")

### md:compare(eq, 15, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(15, 1, ?E95)

- md:order(15, 1, "\>")

### md:srl\_compare(15, 1, ?F95)

- md:srl\_compare(15, 1, "\>")

### md:compare(eq, 16, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(16, 1, ?G95)

- md:order(16, 1, "\>")

### md:srl\_compare(16, 1, ?H95)

- md:srl\_compare(16, 1, "\>")

### md:compare(eq, 17, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(17, 1, ?I95)

- md:order(17, 1, "\>")

### md:srl\_compare(17, 1, ?J95)

- md:srl\_compare(17, 1, "\>")

### md:compare(eq, 18, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(18, 1, ?K95)

- md:order(18, 1, "\>")

### md:srl\_compare(18, 1, ?L95)

- md:srl\_compare(18, 1, "\>")

### md:compare(eq, 19, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(19, 1, ?M95)

- md:order(19, 1, "\>")

### md:srl\_compare(19, 1, ?N95)

- md:srl\_compare(19, 1, "\>")

### md:compare(eq, 20, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(20, 1, ?O95)

- md:order(20, 1, "\>")

### md:srl\_compare(20, 1, ?P95)

- md:srl\_compare(20, 1, "\>")

### md:compare(eq, 21, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(21, 1, ?Q95)

- md:order(21, 1, "\>")

### md:srl\_compare(21, 1, ?R95)

- md:srl\_compare(21, 1, "\>")

### md:compare(eq, 22, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(22, 1, ?S95)

- md:order(22, 1, "\>")

### md:srl\_compare(22, 1, ?T95)

- md:srl\_compare(22, 1, "\>")

### md:compare(eq, 23, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(23, 1, ?U95)

- md:order(23, 1, "\>")

### md:srl\_compare(23, 1, ?V95)

- md:srl\_compare(23, 1, "\>")

### md:compare(eq, 24, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(24, 1, ?W95)

- md:order(24, 1, "\>")

### md:srl\_compare(24, 1, ?X95)

- md:srl\_compare(24, 1, "\>")

### md:compare(eq, 25, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(25, 1, ?Y95)

- md:order(25, 1, "\>")

### md:srl\_compare(25, 1, ?Z95)

- md:srl\_compare(25, 1, "\>")

### md:compare(eq, 26, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(26, 1, ?A96)

- md:order(26, 1, "\>")

### md:srl\_compare(26, 1, ?B96)

- md:srl\_compare(26, 1, "\>")

### md:compare(eq, 27, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(27, 1, ?C96)

- md:order(27, 1, "\>")

### md:srl\_compare(27, 1, ?D96)

- md:srl\_compare(27, 1, "\>")

### md:compare(eq, 28, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(28, 1, ?E96)

- md:order(28, 1, "\>")

### md:srl\_compare(28, 1, ?F96)

- md:srl\_compare(28, 1, "\>")

### md:compare(eq, 29, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(29, 1, ?G96)

- md:order(29, 1, "\>")

### md:srl\_compare(29, 1, ?H96)

- md:srl\_compare(29, 1, "\>")

### md:compare(eq, 30, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(30, 1, ?I96)

- md:order(30, 1, "\>")

### md:srl\_compare(30, 1, ?J96)

- md:srl\_compare(30, 1, "\>")

### md:compare(eq, 31, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(31, 1, ?K96)

- md:order(31, 1, "\>")

### md:srl\_compare(31, 1, ?L96)

- md:srl\_compare(31, 1, "\>")

### md:compare(eq, 32, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(32, 1, ?M96)

- md:order(32, 1, "\>")

### md:srl\_compare(32, 1, ?N96)

- md:srl\_compare(32, 1, "\>")

### md:compare(eq, 33, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(33, 1, ?O96)

- md:order(33, 1, "\>")

### md:srl\_compare(33, 1, ?P96)

- md:srl\_compare(33, 1, "\>")

### md:compare(eq, 34, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(34, 1, ?Q96)

- md:order(34, 1, "\>")

### md:srl\_compare(34, 1, ?R96)

- md:srl\_compare(34, 1, "\>")

### md:compare(eq, 35, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(35, 1, ?S96)

- md:order(35, 1, "\>")

### md:srl\_compare(35, 1, ?T96)

- md:srl\_compare(35, 1, "\>")

### md:compare(eq, 36, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(36, 1, ?U96)

- md:order(36, 1, "\>")

### md:srl\_compare(36, 1, ?V96)

- md:srl\_compare(36, 1, "\>")

### md:compare(eq, 37, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(37, 1, ?W96)

- md:order(37, 1, "\>")

### md:srl\_compare(37, 1, ?X96)

- md:srl\_compare(37, 1, "\>")

### md:compare(eq, 38, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(38, 1, ?Y96)

- md:order(38, 1, "\>")

### md:srl\_compare(38, 1, ?Z96)

- md:srl\_compare(38, 1, "\>")

### md:compare(eq, 39, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(39, 1, ?A97)

- md:order(39, 1, "\>")

### md:srl\_compare(39, 1, ?B97)

- md:srl\_compare(39, 1, "\>")

### md:compare(eq, 40, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(40, 1, ?C97)

- md:order(40, 1, "\>")

### md:srl\_compare(40, 1, ?D97)

- md:srl\_compare(40, 1, "\>")

### md:compare(eq, 41, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(41, 1, ?E97)

- md:order(41, 1, "\>")

### md:srl\_compare(41, 1, ?F97)

- md:srl\_compare(41, 1, "\>")

### md:compare(eq, 42, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(42, 1, ?G97)

- md:order(42, 1, "\>")

### md:srl\_compare(42, 1, ?H97)

- md:srl\_compare(42, 1, "\>")

### md:compare(eq, 43, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(43, 1, ?I97)

- md:order(43, 1, "\>")

### md:srl\_compare(43, 1, ?J97)

- md:srl\_compare(43, 1, "\>")

### md:compare(eq, 44, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(44, 1, ?K97)

- md:order(44, 1, "\>")

### md:srl\_compare(44, 1, ?L97)

- md:srl\_compare(44, 1, "\>")

### md:compare(eq, 45, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(45, 1, ?M97)

- md:order(45, 1, "\>")

### md:srl\_compare(45, 1, ?N97)

- md:srl\_compare(45, 1, "\>")

### md:compare(eq, 46, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(46, 1, ?O97)

- md:order(46, 1, "\>")

### md:srl\_compare(46, 1, ?P97)

- md:srl\_compare(46, 1, "\>")

### md:compare(eq, 47, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(47, 1, ?Q97)

- md:order(47, 1, "\>")

### md:srl\_compare(47, 1, ?R97)

- md:srl\_compare(47, 1, "\>")

### md:compare(eq, 48, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(48, 1, ?S97)

- md:order(48, 1, "\>")

### md:srl\_compare(48, 1, ?T97)

- md:srl\_compare(48, 1, "\>")

### md:compare(eq, 49, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(49, 1, ?U97)

- md:order(49, 1, "\>")

### md:srl\_compare(49, 1, ?V97)

- md:srl\_compare(49, 1, "\>")

### md:compare(eq, 50, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(50, 1, ?W97)

- md:order(50, 1, "\>")

### md:srl\_compare(50, 1, ?X97)

- md:srl\_compare(50, 1, "\>")

### md:compare(eq, 51, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(51, 1, ?Y97)

- md:order(51, 1, "\>")

### md:srl\_compare(51, 1, ?Z97)

- md:srl\_compare(51, 1, "\>")

### md:compare(eq, 52, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(52, 1, ?A98)

- md:order(52, 1, "\>")

### md:srl\_compare(52, 1, ?B98)

- md:srl\_compare(52, 1, "\>")

### md:compare(eq, 53, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(53, 1, ?C98)

- md:order(53, 1, "\>")

### md:srl\_compare(53, 1, ?D98)

- md:srl\_compare(53, 1, "\>")

### md:compare(eq, 54, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(54, 1, ?E98)

- md:order(54, 1, "\>")

### md:srl\_compare(54, 1, ?F98)

- md:srl\_compare(54, 1, "\>")

### md:compare(eq, 55, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(55, 1, ?G98)

- md:order(55, 1, "\>")

### md:srl\_compare(55, 1, ?H98)

- md:srl\_compare(55, 1, "\>")

### md:compare(eq, 56, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(56, 1, ?I98)

- md:order(56, 1, "\>")

### md:srl\_compare(56, 1, ?J98)

- md:srl\_compare(56, 1, "\>")

### md:compare(eq, 57, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(57, 1, ?K98)

- md:order(57, 1, "\>")

### md:srl\_compare(57, 1, ?L98)

- md:srl\_compare(57, 1, "\>")

### md:compare(eq, 58, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(58, 1, ?M98)

- md:order(58, 1, "\>")

### md:srl\_compare(58, 1, ?N98)

- md:srl\_compare(58, 1, "\>")

### md:compare(eq, 59, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(59, 1, ?O98)

- md:order(59, 1, "\>")

### md:srl\_compare(59, 1, ?P98)

- md:srl\_compare(59, 1, "\>")

### md:compare(eq, 60, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(60, 1, ?Q98)

- md:order(60, 1, "\>")

### md:srl\_compare(60, 1, ?R98)

- md:srl\_compare(60, 1, "\>")

### md:compare(eq, 61, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(61, 1, ?S98)

- md:order(61, 1, "\>")

### md:srl\_compare(61, 1, ?T98)

- md:srl\_compare(61, 1, "\>")

### md:compare(eq, 62, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(62, 1, ?U98)

- md:order(62, 1, "\>")

### md:srl\_compare(62, 1, ?V98)

- md:srl\_compare(62, 1, "\>")

### md:compare(eq, 63, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(63, 1, ?W98)

- md:order(63, 1, "\>")

### md:srl\_compare(63, 1, ?X98)

- md:srl\_compare(63, 1, "\>")

### md:compare(eq, 64, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(64, 1, ?Y98)

- md:order(64, 1, "\>")

### md:srl\_compare(64, 1, ?Z98)

- md:srl\_compare(64, 1, "\>")

### md:compare(eq, 65, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(65, 1, ?A99)

- md:order(65, 1, "\>")

### md:srl\_compare(65, 1, ?B99)

- md:srl\_compare(65, 1, "\>")

### md:compare(eq, 66, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(66, 1, ?C99)

- md:order(66, 1, "\>")

### md:srl\_compare(66, 1, ?D99)

- md:srl\_compare(66, 1, "\>")

### md:compare(eq, 67, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(67, 1, ?E99)

- md:order(67, 1, "\>")

### md:srl\_compare(67, 1, ?F99)

- md:srl\_compare(67, 1, "\>")

### md:compare(eq, 68, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(68, 1, ?G99)

- md:order(68, 1, "\>")

### md:srl\_compare(68, 1, ?H99)

- md:srl\_compare(68, 1, "\>")

### md:compare(eq, 69, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(69, 1, ?I99)

- md:order(69, 1, "\>")

### md:srl\_compare(69, 1, ?J99)

- md:srl\_compare(69, 1, "\>")

### md:compare(eq, 70, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(70, 1, ?K99)

- md:order(70, 1, "\>")

### md:srl\_compare(70, 1, ?L99)

- md:srl\_compare(70, 1, "\>")

### md:compare(eq, 71, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(71, 1, ?M99)

- md:order(71, 1, "\>")

### md:srl\_compare(71, 1, ?N99)

- md:srl\_compare(71, 1, "\>")

### md:compare(eq, 72, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(72, 1, ?O99)

- md:order(72, 1, "\>")

### md:srl\_compare(72, 1, ?P99)

- md:srl\_compare(72, 1, "\>")

### md:compare(eq, 73, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(73, 1, ?Q99)

- md:order(73, 1, "\>")

### md:srl\_compare(73, 1, ?R99)

- md:srl\_compare(73, 1, "\>")

### md:compare(eq, 74, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(74, 1, ?S99)

- md:order(74, 1, "\>")

### md:srl\_compare(74, 1, ?T99)

- md:srl\_compare(74, 1, "\>")

### md:compare(eq, 75, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(75, 1, ?U99)

- md:order(75, 1, "\>")

### md:srl\_compare(75, 1, ?V99)

- md:srl\_compare(75, 1, "\>")

### md:compare(eq, 76, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(76, 1, ?W99)

- md:order(76, 1, "\>")

### md:srl\_compare(76, 1, ?X99)

- md:srl\_compare(76, 1, "\>")

### md:compare(eq, 77, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(77, 1, ?Y99)

- md:order(77, 1, "\>")

### md:srl\_compare(77, 1, ?Z99)

- md:srl\_compare(77, 1, "\>")

### md:compare(eq, 78, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(78, 1, ?A100)

- md:order(78, 1, "\>")

### md:srl\_compare(78, 1, ?B100)

- md:srl\_compare(78, 1, "\>")

### md:compare(eq, 79, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(79, 1, ?C100)

- md:order(79, 1, "\>")

### md:srl\_compare(79, 1, ?D100)

- md:srl\_compare(79, 1, "\>")

### md:compare(eq, 80, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(80, 1, ?E100)

- md:order(80, 1, "\>")

### md:srl\_compare(80, 1, ?F100)

- md:srl\_compare(80, 1, "\>")

### md:compare(eq, 81, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(81, 1, ?G100)

- md:order(81, 1, "\>")

### md:srl\_compare(81, 1, ?H100)

- md:srl\_compare(81, 1, "\>")

### md:compare(eq, 82, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(82, 1, ?I100)

- md:order(82, 1, "\>")

### md:srl\_compare(82, 1, ?J100)

- md:srl\_compare(82, 1, "\>")

### md:compare(eq, 83, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(83, 1, ?K100)

- md:order(83, 1, "\>")

### md:srl\_compare(83, 1, ?L100)

- md:srl\_compare(83, 1, "\>")

### md:compare(eq, 84, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(84, 1, ?M100)

- md:order(84, 1, "\>")

### md:srl\_compare(84, 1, ?N100)

- md:srl\_compare(84, 1, "\>")

### md:compare(eq, 85, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(85, 1, ?O100)

- md:order(85, 1, "\>")

### md:srl\_compare(85, 1, ?P100)

- md:srl\_compare(85, 1, "\>")

### md:compare(eq, 86, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(86, 1, ?Q100)

- md:order(86, 1, "\>")

### md:srl\_compare(86, 1, ?R100)

- md:srl\_compare(86, 1, "\>")

### md:compare(eq, 87, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(87, 1, ?S100)

- md:order(87, 1, "\>")

### md:srl\_compare(87, 1, ?T100)

- md:srl\_compare(87, 1, "\>")

### md:compare(eq, 88, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(88, 1, ?U100)

- md:order(88, 1, "\>")

### md:srl\_compare(88, 1, ?V100)

- md:srl\_compare(88, 1, "\>")

### md:compare(eq, 89, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(89, 1, ?W100)

- md:order(89, 1, "\>")

### md:srl\_compare(89, 1, ?X100)

- md:srl\_compare(89, 1, "\>")

### md:compare(eq, 90, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(90, 1, ?Y100)

- md:order(90, 1, "\>")

### md:srl\_compare(90, 1, ?Z100)

- md:srl\_compare(90, 1, "\>")

### md:compare(eq, 91, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(91, 1, ?A101)

- md:order(91, 1, "\>")

### md:srl\_compare(91, 1, ?B101)

- md:srl\_compare(91, 1, "\>")

### md:compare(eq, 92, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(92, 1, ?C101)

- md:order(92, 1, "\>")

### md:srl\_compare(92, 1, ?D101)

- md:srl\_compare(92, 1, "\>")

### md:compare(eq, 93, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(93, 1, ?E101)

- md:order(93, 1, "\>")

### md:srl\_compare(93, 1, ?F101)

- md:srl\_compare(93, 1, "\>")

### md:compare(eq, 94, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(94, 1, ?G101)

- md:order(94, 1, "\>")

### md:srl\_compare(94, 1, ?H101)

- md:srl\_compare(94, 1, "\>")

### md:compare(eq, 95, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(95, 1, ?I101)

- md:order(95, 1, "\>")

### md:srl\_compare(95, 1, ?J101)

- md:srl\_compare(95, 1, "\>")

### md:compare(eq, 96, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(96, 1, ?K101)

- md:order(96, 1, "\>")

### md:srl\_compare(96, 1, ?L101)

- md:srl\_compare(96, 1, "\>")

### md:compare(eq, 97, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(97, 1, ?M101)

- md:order(97, 1, "\>")

### md:srl\_compare(97, 1, ?N101)

- md:srl\_compare(97, 1, "\>")

### md:compare(eq, 98, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(98, 1, ?O101)

- md:order(98, 1, "\>")

### md:srl\_compare(98, 1, ?P101)

- md:srl\_compare(98, 1, "\>")

### md:compare(eq, 99, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(99, 1, ?Q101)

- md:order(99, 1, "\>")

### md:srl\_compare(99, 1, ?R101)

- md:srl\_compare(99, 1, "\>")

### md:compare(eq, 100, md:native(`sub(10, 9)`, \[10, 9\]))

No.

### md:order(100, 1, ?S101)

- md:order(100, 1, "\>")

### md:srl\_compare(100, 1, ?T101)

- md:srl\_compare(100, 1, "\>")

### md:compare(eq, 0, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:eval(md:native(`sub(12, 10)`, \[12, 10\]), ?U101)

- md:eval(md:native(`sub(12, 10)`, \[12, 10\]), 2)

### md:all\_native(\[12, 10\])

Yes.

### md:compare(eq, 1, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 2, md:native(`sub(12, 10)`, \[12, 10\]))

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(3628800, 2), [3628800, 2]))`)

- md:is(66, `div(479001600, struct('md:native', mul(3628800, 2), [3628800, 2]))`)

### md:eval(`div(479001600, struct('md:native', mul(3628800, 2), [3628800, 2]))`, ?V101)

- md:eval(`div(479001600, struct('md:native', mul(3628800, 2), [3628800, 2]))`, 66)

### md:eval\_args(\[479001600, md:native(`mul(3628800, 2)`, \[3628800, 2\])\], ?W101)

- md:eval\_args(\[479001600, md:native(`mul(3628800, 2)`, \[3628800, 2\])\], \[479001600, 7257600\])

### md:eval(md:native(`mul(3628800, 2)`, \[3628800, 2\]), ?X101)

- md:eval(md:native(`mul(3628800, 2)`, \[3628800, 2\]), 7257600)

### md:all\_native(\[3628800, 2\])

Yes.

### md:compare(eq, 3, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 4, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 5, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 6, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 7, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 8, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 9, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 10, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 11, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 12, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 13, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 14, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 15, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 16, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 17, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 18, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 19, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 20, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 21, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 22, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 23, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 24, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 25, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 26, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 27, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 28, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 29, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 30, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 31, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 32, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 33, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 34, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 35, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 36, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 37, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 38, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 39, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 40, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 41, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 42, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 43, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 44, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 45, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 46, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 47, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 48, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 49, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 50, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 51, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 52, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 53, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 54, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 55, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 56, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 57, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 58, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 59, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 60, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 61, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 62, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 63, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 64, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 65, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 66, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 67, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 68, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 69, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 70, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 71, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 72, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 73, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 74, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 75, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 76, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 77, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 78, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 79, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 80, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 81, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 82, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 83, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 84, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 85, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 86, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 87, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 88, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 89, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 90, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 91, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 92, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 93, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 94, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 95, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 96, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 97, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 98, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 99, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 100, md:native(`sub(12, 10)`, \[12, 10\]))

No.

### md:compare(eq, 0, md:native(`sub(10, 10)`, \[10, 10\]))

Yes.

### md:eval(md:native(`sub(10, 10)`, \[10, 10\]), ?Y101)

- md:eval(md:native(`sub(10, 10)`, \[10, 10\]), 0)

### md:all\_native(\[10, 10\])

Yes.

### md:order(0, 0, ?Z101)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?A102)

- md:srl\_compare(0, 0, "=")

### md:is(?J1, `div(3628800, struct('md:native', mul(3628800, 1), [3628800, 1]))`)

- md:is(1, `div(3628800, struct('md:native', mul(3628800, 1), [3628800, 1]))`)

### md:eval(`div(3628800, struct('md:native', mul(3628800, 1), [3628800, 1]))`, ?B102)

- md:eval(`div(3628800, struct('md:native', mul(3628800, 1), [3628800, 1]))`, 1)

### md:eval\_args(\[3628800, md:native(`mul(3628800, 1)`, \[3628800, 1\])\], ?C102)

- md:eval\_args(\[3628800, md:native(`mul(3628800, 1)`, \[3628800, 1\])\], \[3628800, 3628800\])

### md:eval(md:native(`mul(3628800, 1)`, \[3628800, 1\]), ?D102)

- md:eval(md:native(`mul(3628800, 1)`, \[3628800, 1\]), 3628800)

### md:all\_native(\[3628800, 1\])

Yes.

### md:compare(eq, 1, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(1, 0, ?E102)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?F102)

- md:srl\_compare(1, 0, "\>")

### md:compare(eq, 2, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(2, 0, ?G102)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?H102)

- md:srl\_compare(2, 0, "\>")

### md:compare(eq, 3, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(3, 0, ?I102)

- md:order(3, 0, "\>")

### md:srl\_compare(3, 0, ?J102)

- md:srl\_compare(3, 0, "\>")

### md:compare(eq, 4, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(4, 0, ?K102)

- md:order(4, 0, "\>")

### md:srl\_compare(4, 0, ?L102)

- md:srl\_compare(4, 0, "\>")

### md:compare(eq, 5, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(5, 0, ?M102)

- md:order(5, 0, "\>")

### md:srl\_compare(5, 0, ?N102)

- md:srl\_compare(5, 0, "\>")

### md:compare(eq, 6, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(6, 0, ?O102)

- md:order(6, 0, "\>")

### md:srl\_compare(6, 0, ?P102)

- md:srl\_compare(6, 0, "\>")

### md:compare(eq, 7, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(7, 0, ?Q102)

- md:order(7, 0, "\>")

### md:srl\_compare(7, 0, ?R102)

- md:srl\_compare(7, 0, "\>")

### md:compare(eq, 8, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(8, 0, ?S102)

- md:order(8, 0, "\>")

### md:srl\_compare(8, 0, ?T102)

- md:srl\_compare(8, 0, "\>")

### md:compare(eq, 9, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(9, 0, ?U102)

- md:order(9, 0, "\>")

### md:srl\_compare(9, 0, ?V102)

- md:srl\_compare(9, 0, "\>")

### md:compare(eq, 10, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(10, 0, ?W102)

- md:order(10, 0, "\>")

### md:srl\_compare(10, 0, ?X102)

- md:srl\_compare(10, 0, "\>")

### md:compare(eq, 11, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(11, 0, ?Y102)

- md:order(11, 0, "\>")

### md:srl\_compare(11, 0, ?Z102)

- md:srl\_compare(11, 0, "\>")

### md:compare(eq, 12, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(12, 0, ?A103)

- md:order(12, 0, "\>")

### md:srl\_compare(12, 0, ?B103)

- md:srl\_compare(12, 0, "\>")

### md:compare(eq, 13, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(13, 0, ?C103)

- md:order(13, 0, "\>")

### md:srl\_compare(13, 0, ?D103)

- md:srl\_compare(13, 0, "\>")

### md:compare(eq, 14, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(14, 0, ?E103)

- md:order(14, 0, "\>")

### md:srl\_compare(14, 0, ?F103)

- md:srl\_compare(14, 0, "\>")

### md:compare(eq, 15, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(15, 0, ?G103)

- md:order(15, 0, "\>")

### md:srl\_compare(15, 0, ?H103)

- md:srl\_compare(15, 0, "\>")

### md:compare(eq, 16, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(16, 0, ?I103)

- md:order(16, 0, "\>")

### md:srl\_compare(16, 0, ?J103)

- md:srl\_compare(16, 0, "\>")

### md:compare(eq, 17, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(17, 0, ?K103)

- md:order(17, 0, "\>")

### md:srl\_compare(17, 0, ?L103)

- md:srl\_compare(17, 0, "\>")

### md:compare(eq, 18, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(18, 0, ?M103)

- md:order(18, 0, "\>")

### md:srl\_compare(18, 0, ?N103)

- md:srl\_compare(18, 0, "\>")

### md:compare(eq, 19, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(19, 0, ?O103)

- md:order(19, 0, "\>")

### md:srl\_compare(19, 0, ?P103)

- md:srl\_compare(19, 0, "\>")

### md:compare(eq, 20, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(20, 0, ?Q103)

- md:order(20, 0, "\>")

### md:srl\_compare(20, 0, ?R103)

- md:srl\_compare(20, 0, "\>")

### md:compare(eq, 21, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(21, 0, ?S103)

- md:order(21, 0, "\>")

### md:srl\_compare(21, 0, ?T103)

- md:srl\_compare(21, 0, "\>")

### md:compare(eq, 22, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(22, 0, ?U103)

- md:order(22, 0, "\>")

### md:srl\_compare(22, 0, ?V103)

- md:srl\_compare(22, 0, "\>")

### md:compare(eq, 23, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(23, 0, ?W103)

- md:order(23, 0, "\>")

### md:srl\_compare(23, 0, ?X103)

- md:srl\_compare(23, 0, "\>")

### md:compare(eq, 24, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(24, 0, ?Y103)

- md:order(24, 0, "\>")

### md:srl\_compare(24, 0, ?Z103)

- md:srl\_compare(24, 0, "\>")

### md:compare(eq, 25, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(25, 0, ?A104)

- md:order(25, 0, "\>")

### md:srl\_compare(25, 0, ?B104)

- md:srl\_compare(25, 0, "\>")

### md:compare(eq, 26, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(26, 0, ?C104)

- md:order(26, 0, "\>")

### md:srl\_compare(26, 0, ?D104)

- md:srl\_compare(26, 0, "\>")

### md:compare(eq, 27, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(27, 0, ?E104)

- md:order(27, 0, "\>")

### md:srl\_compare(27, 0, ?F104)

- md:srl\_compare(27, 0, "\>")

### md:compare(eq, 28, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(28, 0, ?G104)

- md:order(28, 0, "\>")

### md:srl\_compare(28, 0, ?H104)

- md:srl\_compare(28, 0, "\>")

### md:compare(eq, 29, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(29, 0, ?I104)

- md:order(29, 0, "\>")

### md:srl\_compare(29, 0, ?J104)

- md:srl\_compare(29, 0, "\>")

### md:compare(eq, 30, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(30, 0, ?K104)

- md:order(30, 0, "\>")

### md:srl\_compare(30, 0, ?L104)

- md:srl\_compare(30, 0, "\>")

### md:compare(eq, 31, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(31, 0, ?M104)

- md:order(31, 0, "\>")

### md:srl\_compare(31, 0, ?N104)

- md:srl\_compare(31, 0, "\>")

### md:compare(eq, 32, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(32, 0, ?O104)

- md:order(32, 0, "\>")

### md:srl\_compare(32, 0, ?P104)

- md:srl\_compare(32, 0, "\>")

### md:compare(eq, 33, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(33, 0, ?Q104)

- md:order(33, 0, "\>")

### md:srl\_compare(33, 0, ?R104)

- md:srl\_compare(33, 0, "\>")

### md:compare(eq, 34, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(34, 0, ?S104)

- md:order(34, 0, "\>")

### md:srl\_compare(34, 0, ?T104)

- md:srl\_compare(34, 0, "\>")

### md:compare(eq, 35, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(35, 0, ?U104)

- md:order(35, 0, "\>")

### md:srl\_compare(35, 0, ?V104)

- md:srl\_compare(35, 0, "\>")

### md:compare(eq, 36, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(36, 0, ?W104)

- md:order(36, 0, "\>")

### md:srl\_compare(36, 0, ?X104)

- md:srl\_compare(36, 0, "\>")

### md:compare(eq, 37, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(37, 0, ?Y104)

- md:order(37, 0, "\>")

### md:srl\_compare(37, 0, ?Z104)

- md:srl\_compare(37, 0, "\>")

### md:compare(eq, 38, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(38, 0, ?A105)

- md:order(38, 0, "\>")

### md:srl\_compare(38, 0, ?B105)

- md:srl\_compare(38, 0, "\>")

### md:compare(eq, 39, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(39, 0, ?C105)

- md:order(39, 0, "\>")

### md:srl\_compare(39, 0, ?D105)

- md:srl\_compare(39, 0, "\>")

### md:compare(eq, 40, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(40, 0, ?E105)

- md:order(40, 0, "\>")

### md:srl\_compare(40, 0, ?F105)

- md:srl\_compare(40, 0, "\>")

### md:compare(eq, 41, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(41, 0, ?G105)

- md:order(41, 0, "\>")

### md:srl\_compare(41, 0, ?H105)

- md:srl\_compare(41, 0, "\>")

### md:compare(eq, 42, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(42, 0, ?I105)

- md:order(42, 0, "\>")

### md:srl\_compare(42, 0, ?J105)

- md:srl\_compare(42, 0, "\>")

### md:compare(eq, 43, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(43, 0, ?K105)

- md:order(43, 0, "\>")

### md:srl\_compare(43, 0, ?L105)

- md:srl\_compare(43, 0, "\>")

### md:compare(eq, 44, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(44, 0, ?M105)

- md:order(44, 0, "\>")

### md:srl\_compare(44, 0, ?N105)

- md:srl\_compare(44, 0, "\>")

### md:compare(eq, 45, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(45, 0, ?O105)

- md:order(45, 0, "\>")

### md:srl\_compare(45, 0, ?P105)

- md:srl\_compare(45, 0, "\>")

### md:compare(eq, 46, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(46, 0, ?Q105)

- md:order(46, 0, "\>")

### md:srl\_compare(46, 0, ?R105)

- md:srl\_compare(46, 0, "\>")

### md:compare(eq, 47, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(47, 0, ?S105)

- md:order(47, 0, "\>")

### md:srl\_compare(47, 0, ?T105)

- md:srl\_compare(47, 0, "\>")

### md:compare(eq, 48, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(48, 0, ?U105)

- md:order(48, 0, "\>")

### md:srl\_compare(48, 0, ?V105)

- md:srl\_compare(48, 0, "\>")

### md:compare(eq, 49, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(49, 0, ?W105)

- md:order(49, 0, "\>")

### md:srl\_compare(49, 0, ?X105)

- md:srl\_compare(49, 0, "\>")

### md:compare(eq, 50, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(50, 0, ?Y105)

- md:order(50, 0, "\>")

### md:srl\_compare(50, 0, ?Z105)

- md:srl\_compare(50, 0, "\>")

### md:compare(eq, 51, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(51, 0, ?A106)

- md:order(51, 0, "\>")

### md:srl\_compare(51, 0, ?B106)

- md:srl\_compare(51, 0, "\>")

### md:compare(eq, 52, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(52, 0, ?C106)

- md:order(52, 0, "\>")

### md:srl\_compare(52, 0, ?D106)

- md:srl\_compare(52, 0, "\>")

### md:compare(eq, 53, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(53, 0, ?E106)

- md:order(53, 0, "\>")

### md:srl\_compare(53, 0, ?F106)

- md:srl\_compare(53, 0, "\>")

### md:compare(eq, 54, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(54, 0, ?G106)

- md:order(54, 0, "\>")

### md:srl\_compare(54, 0, ?H106)

- md:srl\_compare(54, 0, "\>")

### md:compare(eq, 55, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(55, 0, ?I106)

- md:order(55, 0, "\>")

### md:srl\_compare(55, 0, ?J106)

- md:srl\_compare(55, 0, "\>")

### md:compare(eq, 56, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(56, 0, ?K106)

- md:order(56, 0, "\>")

### md:srl\_compare(56, 0, ?L106)

- md:srl\_compare(56, 0, "\>")

### md:compare(eq, 57, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(57, 0, ?M106)

- md:order(57, 0, "\>")

### md:srl\_compare(57, 0, ?N106)

- md:srl\_compare(57, 0, "\>")

### md:compare(eq, 58, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(58, 0, ?O106)

- md:order(58, 0, "\>")

### md:srl\_compare(58, 0, ?P106)

- md:srl\_compare(58, 0, "\>")

### md:compare(eq, 59, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(59, 0, ?Q106)

- md:order(59, 0, "\>")

### md:srl\_compare(59, 0, ?R106)

- md:srl\_compare(59, 0, "\>")

### md:compare(eq, 60, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(60, 0, ?S106)

- md:order(60, 0, "\>")

### md:srl\_compare(60, 0, ?T106)

- md:srl\_compare(60, 0, "\>")

### md:compare(eq, 61, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(61, 0, ?U106)

- md:order(61, 0, "\>")

### md:srl\_compare(61, 0, ?V106)

- md:srl\_compare(61, 0, "\>")

### md:compare(eq, 62, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(62, 0, ?W106)

- md:order(62, 0, "\>")

### md:srl\_compare(62, 0, ?X106)

- md:srl\_compare(62, 0, "\>")

### md:compare(eq, 63, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(63, 0, ?Y106)

- md:order(63, 0, "\>")

### md:srl\_compare(63, 0, ?Z106)

- md:srl\_compare(63, 0, "\>")

### md:compare(eq, 64, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(64, 0, ?A107)

- md:order(64, 0, "\>")

### md:srl\_compare(64, 0, ?B107)

- md:srl\_compare(64, 0, "\>")

### md:compare(eq, 65, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(65, 0, ?C107)

- md:order(65, 0, "\>")

### md:srl\_compare(65, 0, ?D107)

- md:srl\_compare(65, 0, "\>")

### md:compare(eq, 66, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(66, 0, ?E107)

- md:order(66, 0, "\>")

### md:srl\_compare(66, 0, ?F107)

- md:srl\_compare(66, 0, "\>")

### md:compare(eq, 67, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(67, 0, ?G107)

- md:order(67, 0, "\>")

### md:srl\_compare(67, 0, ?H107)

- md:srl\_compare(67, 0, "\>")

### md:compare(eq, 68, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(68, 0, ?I107)

- md:order(68, 0, "\>")

### md:srl\_compare(68, 0, ?J107)

- md:srl\_compare(68, 0, "\>")

### md:compare(eq, 69, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(69, 0, ?K107)

- md:order(69, 0, "\>")

### md:srl\_compare(69, 0, ?L107)

- md:srl\_compare(69, 0, "\>")

### md:compare(eq, 70, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(70, 0, ?M107)

- md:order(70, 0, "\>")

### md:srl\_compare(70, 0, ?N107)

- md:srl\_compare(70, 0, "\>")

### md:compare(eq, 71, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(71, 0, ?O107)

- md:order(71, 0, "\>")

### md:srl\_compare(71, 0, ?P107)

- md:srl\_compare(71, 0, "\>")

### md:compare(eq, 72, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(72, 0, ?Q107)

- md:order(72, 0, "\>")

### md:srl\_compare(72, 0, ?R107)

- md:srl\_compare(72, 0, "\>")

### md:compare(eq, 73, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(73, 0, ?S107)

- md:order(73, 0, "\>")

### md:srl\_compare(73, 0, ?T107)

- md:srl\_compare(73, 0, "\>")

### md:compare(eq, 74, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(74, 0, ?U107)

- md:order(74, 0, "\>")

### md:srl\_compare(74, 0, ?V107)

- md:srl\_compare(74, 0, "\>")

### md:compare(eq, 75, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(75, 0, ?W107)

- md:order(75, 0, "\>")

### md:srl\_compare(75, 0, ?X107)

- md:srl\_compare(75, 0, "\>")

### md:compare(eq, 76, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(76, 0, ?Y107)

- md:order(76, 0, "\>")

### md:srl\_compare(76, 0, ?Z107)

- md:srl\_compare(76, 0, "\>")

### md:compare(eq, 77, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(77, 0, ?A108)

- md:order(77, 0, "\>")

### md:srl\_compare(77, 0, ?B108)

- md:srl\_compare(77, 0, "\>")

### md:compare(eq, 78, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(78, 0, ?C108)

- md:order(78, 0, "\>")

### md:srl\_compare(78, 0, ?D108)

- md:srl\_compare(78, 0, "\>")

### md:compare(eq, 79, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(79, 0, ?E108)

- md:order(79, 0, "\>")

### md:srl\_compare(79, 0, ?F108)

- md:srl\_compare(79, 0, "\>")

### md:compare(eq, 80, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(80, 0, ?G108)

- md:order(80, 0, "\>")

### md:srl\_compare(80, 0, ?H108)

- md:srl\_compare(80, 0, "\>")

### md:compare(eq, 81, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(81, 0, ?I108)

- md:order(81, 0, "\>")

### md:srl\_compare(81, 0, ?J108)

- md:srl\_compare(81, 0, "\>")

### md:compare(eq, 82, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(82, 0, ?K108)

- md:order(82, 0, "\>")

### md:srl\_compare(82, 0, ?L108)

- md:srl\_compare(82, 0, "\>")

### md:compare(eq, 83, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(83, 0, ?M108)

- md:order(83, 0, "\>")

### md:srl\_compare(83, 0, ?N108)

- md:srl\_compare(83, 0, "\>")

### md:compare(eq, 84, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(84, 0, ?O108)

- md:order(84, 0, "\>")

### md:srl\_compare(84, 0, ?P108)

- md:srl\_compare(84, 0, "\>")

### md:compare(eq, 85, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(85, 0, ?Q108)

- md:order(85, 0, "\>")

### md:srl\_compare(85, 0, ?R108)

- md:srl\_compare(85, 0, "\>")

### md:compare(eq, 86, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(86, 0, ?S108)

- md:order(86, 0, "\>")

### md:srl\_compare(86, 0, ?T108)

- md:srl\_compare(86, 0, "\>")

### md:compare(eq, 87, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(87, 0, ?U108)

- md:order(87, 0, "\>")

### md:srl\_compare(87, 0, ?V108)

- md:srl\_compare(87, 0, "\>")

### md:compare(eq, 88, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(88, 0, ?W108)

- md:order(88, 0, "\>")

### md:srl\_compare(88, 0, ?X108)

- md:srl\_compare(88, 0, "\>")

### md:compare(eq, 89, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(89, 0, ?Y108)

- md:order(89, 0, "\>")

### md:srl\_compare(89, 0, ?Z108)

- md:srl\_compare(89, 0, "\>")

### md:compare(eq, 90, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(90, 0, ?A109)

- md:order(90, 0, "\>")

### md:srl\_compare(90, 0, ?B109)

- md:srl\_compare(90, 0, "\>")

### md:compare(eq, 91, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(91, 0, ?C109)

- md:order(91, 0, "\>")

### md:srl\_compare(91, 0, ?D109)

- md:srl\_compare(91, 0, "\>")

### md:compare(eq, 92, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(92, 0, ?E109)

- md:order(92, 0, "\>")

### md:srl\_compare(92, 0, ?F109)

- md:srl\_compare(92, 0, "\>")

### md:compare(eq, 93, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(93, 0, ?G109)

- md:order(93, 0, "\>")

### md:srl\_compare(93, 0, ?H109)

- md:srl\_compare(93, 0, "\>")

### md:compare(eq, 94, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(94, 0, ?I109)

- md:order(94, 0, "\>")

### md:srl\_compare(94, 0, ?J109)

- md:srl\_compare(94, 0, "\>")

### md:compare(eq, 95, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(95, 0, ?K109)

- md:order(95, 0, "\>")

### md:srl\_compare(95, 0, ?L109)

- md:srl\_compare(95, 0, "\>")

### md:compare(eq, 96, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(96, 0, ?M109)

- md:order(96, 0, "\>")

### md:srl\_compare(96, 0, ?N109)

- md:srl\_compare(96, 0, "\>")

### md:compare(eq, 97, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(97, 0, ?O109)

- md:order(97, 0, "\>")

### md:srl\_compare(97, 0, ?P109)

- md:srl\_compare(97, 0, "\>")

### md:compare(eq, 98, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(98, 0, ?Q109)

- md:order(98, 0, "\>")

### md:srl\_compare(98, 0, ?R109)

- md:srl\_compare(98, 0, "\>")

### md:compare(eq, 99, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(99, 0, ?S109)

- md:order(99, 0, "\>")

### md:srl\_compare(99, 0, ?T109)

- md:srl\_compare(99, 0, "\>")

### md:compare(eq, 100, md:native(`sub(10, 10)`, \[10, 10\]))

No.

### md:order(100, 0, ?U109)

- md:order(100, 0, "\>")

### md:srl\_compare(100, 0, ?V109)

- md:srl\_compare(100, 0, "\>")

### factorial(11, ?F)

- factorial(11, 39916800)

### md:compare(eq, 0, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:eval(md:native(`sub(12, 11)`, \[12, 11\]), ?W109)

- md:eval(md:native(`sub(12, 11)`, \[12, 11\]), 1)

### md:all\_native(\[12, 11\])

Yes.

### md:compare(eq, 1, md:native(`sub(12, 11)`, \[12, 11\]))

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(39916800, 1), [39916800, 1]))`)

- md:is(12, `div(479001600, struct('md:native', mul(39916800, 1), [39916800, 1]))`)

### md:eval(`div(479001600, struct('md:native', mul(39916800, 1), [39916800, 1]))`, ?X109)

- md:eval(`div(479001600, struct('md:native', mul(39916800, 1), [39916800, 1]))`, 12)

### md:eval\_args(\[479001600, md:native(`mul(39916800, 1)`, \[39916800, 1\])\], ?Y109)

- md:eval\_args(\[479001600, md:native(`mul(39916800, 1)`, \[39916800, 1\])\], \[479001600, 39916800\])

### md:eval(md:native(`mul(39916800, 1)`, \[39916800, 1\]), ?Z109)

- md:eval(md:native(`mul(39916800, 1)`, \[39916800, 1\]), 39916800)

### md:all\_native(\[39916800, 1\])

Yes.

### md:compare(eq, 2, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 3, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 4, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 5, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 6, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 7, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 8, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 9, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 10, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 11, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 12, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 13, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 14, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 15, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 16, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 17, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 18, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 19, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 20, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 21, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 22, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 23, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 24, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 25, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 26, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 27, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 28, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 29, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 30, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 31, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 32, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 33, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 34, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 35, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 36, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 37, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 38, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 39, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 40, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 41, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 42, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 43, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 44, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 45, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 46, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 47, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 48, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 49, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 50, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 51, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 52, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 53, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 54, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 55, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 56, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 57, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 58, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 59, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 60, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 61, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 62, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 63, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 64, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 65, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 66, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 67, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 68, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 69, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 70, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 71, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 72, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 73, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 74, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 75, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 76, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 77, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 78, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 79, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 80, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 81, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 82, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 83, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 84, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 85, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 86, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 87, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 88, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 89, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 90, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 91, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 92, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 93, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 94, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 95, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 96, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 97, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 98, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 99, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 100, md:native(`sub(12, 11)`, \[12, 11\]))

No.

### md:compare(eq, 0, md:native(`sub(12, 12)`, \[12, 12\]))

Yes.

### md:eval(md:native(`sub(12, 12)`, \[12, 12\]), ?A110)

- md:eval(md:native(`sub(12, 12)`, \[12, 12\]), 0)

### md:all\_native(\[12, 12\])

Yes.

### md:is(?J1, `div(479001600, struct('md:native', mul(479001600, 1), [479001600, 1]))`)

- md:is(1, `div(479001600, struct('md:native', mul(479001600, 1), [479001600, 1]))`)

### md:eval(`div(479001600, struct('md:native', mul(479001600, 1), [479001600, 1]))`, ?B110)

- md:eval(`div(479001600, struct('md:native', mul(479001600, 1), [479001600, 1]))`, 1)

### md:eval\_args(\[479001600, md:native(`mul(479001600, 1)`, \[479001600, 1\])\], ?C110)

- md:eval\_args(\[479001600, md:native(`mul(479001600, 1)`, \[479001600, 1\])\], \[479001600, 479001600\])

### md:eval(md:native(`mul(479001600, 1)`, \[479001600, 1\]), ?D110)

- md:eval(md:native(`mul(479001600, 1)`, \[479001600, 1\]), 479001600)

### md:all\_native(\[479001600, 1\])

Yes.

### md:compare(eq, 1, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 2, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 3, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 4, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 5, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 6, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 7, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 8, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 9, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 10, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 11, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 12, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 13, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 14, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 15, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 16, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 17, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 18, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 19, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 20, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 21, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 22, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 23, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 24, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 25, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 26, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 27, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 28, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 29, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 30, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 31, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 32, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 33, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 34, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 35, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 36, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 37, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 38, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 39, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 40, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 41, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 42, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 43, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 44, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 45, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 46, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 47, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 48, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 49, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 50, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 51, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 52, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 53, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 54, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 55, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 56, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 57, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 58, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 59, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 60, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 61, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 62, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 63, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 64, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 65, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 66, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 67, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 68, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 69, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 70, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 71, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 72, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 73, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 74, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 75, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 76, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 77, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 78, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 79, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 80, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 81, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 82, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 83, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 84, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 85, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 86, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 87, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 88, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 89, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 90, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 91, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 92, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 93, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 94, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 95, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 96, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 97, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 98, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 99, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### md:compare(eq, 100, md:native(`sub(12, 12)`, \[12, 12\]))

No.

### factorial(24, ?E)

- factorial(24, 620448401733239439360000)

### md:compare(eq, 0, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:eval(md:native(`sub(24, 12)`, \[24, 12\]), ?E110)

- md:eval(md:native(`sub(24, 12)`, \[24, 12\]), 12)

### md:all\_native(\[24, 12\])

Yes.

### md:compare(eq, 1, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 2, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 3, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 4, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 5, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 6, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 7, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 8, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 9, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 10, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 11, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 12, md:native(`sub(24, 12)`, \[24, 12\]))

Yes.

### md:number(620448401733239439360000)

Yes.

### md:is(?J1, `div(620448401733239439360000, struct('md:native', mul(479001600, 479001600), [479001600, 479001600]))`)

- md:is(2704156, `div(620448401733239439360000, struct('md:native', mul(479001600, 479001600), [479001600, 479001600]))`)

### md:eval(`div(620448401733239439360000, struct('md:native', mul(479001600, 479001600), [479001600, 479001600]))`, ?F110)

- md:eval(`div(620448401733239439360000, struct('md:native', mul(479001600, 479001600), [479001600, 479001600]))`, 2704156)

### md:eval\_args(\[620448401733239439360000, md:native(`mul(479001600, 479001600)`, \[479001600, 479001600\])\], ?G110)

- md:eval\_args(\[620448401733239439360000, md:native(`mul(479001600, 479001600)`, \[479001600, 479001600\])\], \[620448401733239439360000, 229442532802560000\])

### md:eval(md:native(`mul(479001600, 479001600)`, \[479001600, 479001600\]), ?H110)

- md:eval(md:native(`mul(479001600, 479001600)`, \[479001600, 479001600\]), 229442532802560000)

### md:all\_native(\[479001600, 479001600\])

Yes.

### md:apply(div, \[620448401733239439360000, 229442532802560000\], ?I110)

- md:apply(div, \[620448401733239439360000, 229442532802560000\], 2704156)

### md:calculate(div, \[620448401733239439360000, 229442532802560000\], ?J110)

- md:calculate(div, \[620448401733239439360000, 229442532802560000\], 2704156)

### md:srl\_calculate(div, `decimal(620448401733239439360000, 0)`, `decimal(229442532802560000, 0)`, `decimal(K110, L110)`)

- md:srl\_calculate(div, `decimal(620448401733239439360000, 0)`, `decimal(229442532802560000, 0)`, `decimal(2704156, 0)`)

### md:srl\_decimal\_places(1, 2704156, ?M110)

- md:srl\_decimal\_places(1, 2704156, 0)

### md:srl\_decimal\_precision(1, 2704156, 1, 0, 0, ?N110)

- md:srl\_decimal\_precision(1, 2704156, 1, 0, 0, 0)

### md:srl\_decimal\_round(2704156, 0, 1, ?O110)

- md:srl\_decimal\_round(2704156, 0, 1, 2704156)

### md:srl\_decimal\_round\_(-1, 2704156, ?P110)

- md:srl\_decimal\_round\_(-1, 2704156, 2704156)

### md:srl\_decimal\_quotient\_sign(620448401733239439360000, 229442532802560000, 2704156, ?Q110)

- md:srl\_decimal\_quotient\_sign(620448401733239439360000, 229442532802560000, 2704156, 2704156)

### md:srl\_float\_operand(`decimal(620448401733239439360000, 0)`)

No.

### md:shortest(2704156, 0, ?R110)

- md:shortest(2704156, 0, 2704156)

### md:compare(eq, 13, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 14, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 15, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 16, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 17, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 18, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 19, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 20, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 21, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 22, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 23, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 24, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 25, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 26, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 27, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 28, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 29, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 30, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 31, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 32, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 33, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 34, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 35, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 36, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 37, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 38, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 39, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 40, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 41, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 42, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 43, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 44, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 45, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 46, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 47, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 48, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 49, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 50, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 51, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 52, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 53, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 54, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 55, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 56, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 57, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 58, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 59, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 60, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 61, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 62, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 63, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 64, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 65, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 66, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 67, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 68, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 69, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 70, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 71, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 72, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 73, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 74, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 75, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 76, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 77, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 78, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 79, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 80, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 81, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 82, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 83, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 84, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 85, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 86, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 87, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 88, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 89, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 90, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 91, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 92, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 93, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 94, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 95, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 96, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 97, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 98, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 99, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### md:compare(eq, 100, md:native(`sub(24, 12)`, \[24, 12\]))

No.

### factorial(100, ?E)

- factorial(100, 93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000)

### factorial(50, ?F)

- factorial(50, 30414093201713378043612608166064768844377641568960512000000000000)

### md:compare(eq, 0, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:eval(md:native(`sub(100, 50)`, \[100, 50\]), ?S110)

- md:eval(md:native(`sub(100, 50)`, \[100, 50\]), 50)

### md:all\_native(\[100, 50\])

Yes.

### md:order(0, 50, ?T110)

- md:order(0, 50, "\<")

### md:srl\_compare(0, 50, ?U110)

- md:srl\_compare(0, 50, "\<")

### md:compare(eq, 1, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(1, 50, ?V110)

- md:order(1, 50, "\<")

### md:srl\_compare(1, 50, ?W110)

- md:srl\_compare(1, 50, "\<")

### md:compare(eq, 2, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(2, 50, ?X110)

- md:order(2, 50, "\<")

### md:srl\_compare(2, 50, ?Y110)

- md:srl\_compare(2, 50, "\<")

### md:compare(eq, 3, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(3, 50, ?Z110)

- md:order(3, 50, "\<")

### md:srl\_compare(3, 50, ?A111)

- md:srl\_compare(3, 50, "\<")

### md:compare(eq, 4, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(4, 50, ?B111)

- md:order(4, 50, "\<")

### md:srl\_compare(4, 50, ?C111)

- md:srl\_compare(4, 50, "\<")

### md:compare(eq, 5, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(5, 50, ?D111)

- md:order(5, 50, "\<")

### md:srl\_compare(5, 50, ?E111)

- md:srl\_compare(5, 50, "\<")

### md:compare(eq, 6, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(6, 50, ?F111)

- md:order(6, 50, "\<")

### md:srl\_compare(6, 50, ?G111)

- md:srl\_compare(6, 50, "\<")

### md:compare(eq, 7, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(7, 50, ?H111)

- md:order(7, 50, "\<")

### md:srl\_compare(7, 50, ?I111)

- md:srl\_compare(7, 50, "\<")

### md:compare(eq, 8, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(8, 50, ?J111)

- md:order(8, 50, "\<")

### md:srl\_compare(8, 50, ?K111)

- md:srl\_compare(8, 50, "\<")

### md:compare(eq, 9, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(9, 50, ?L111)

- md:order(9, 50, "\<")

### md:srl\_compare(9, 50, ?M111)

- md:srl\_compare(9, 50, "\<")

### md:compare(eq, 10, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(10, 50, ?N111)

- md:order(10, 50, "\<")

### md:srl\_compare(10, 50, ?O111)

- md:srl\_compare(10, 50, "\<")

### md:compare(eq, 11, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(11, 50, ?P111)

- md:order(11, 50, "\<")

### md:srl\_compare(11, 50, ?Q111)

- md:srl\_compare(11, 50, "\<")

### md:compare(eq, 12, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(12, 50, ?R111)

- md:order(12, 50, "\<")

### md:srl\_compare(12, 50, ?S111)

- md:srl\_compare(12, 50, "\<")

### md:compare(eq, 13, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(13, 50, ?T111)

- md:order(13, 50, "\<")

### md:srl\_compare(13, 50, ?U111)

- md:srl\_compare(13, 50, "\<")

### md:compare(eq, 14, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(14, 50, ?V111)

- md:order(14, 50, "\<")

### md:srl\_compare(14, 50, ?W111)

- md:srl\_compare(14, 50, "\<")

### md:compare(eq, 15, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(15, 50, ?X111)

- md:order(15, 50, "\<")

### md:srl\_compare(15, 50, ?Y111)

- md:srl\_compare(15, 50, "\<")

### md:compare(eq, 16, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(16, 50, ?Z111)

- md:order(16, 50, "\<")

### md:srl\_compare(16, 50, ?A112)

- md:srl\_compare(16, 50, "\<")

### md:compare(eq, 17, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(17, 50, ?B112)

- md:order(17, 50, "\<")

### md:srl\_compare(17, 50, ?C112)

- md:srl\_compare(17, 50, "\<")

### md:compare(eq, 18, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(18, 50, ?D112)

- md:order(18, 50, "\<")

### md:srl\_compare(18, 50, ?E112)

- md:srl\_compare(18, 50, "\<")

### md:compare(eq, 19, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(19, 50, ?F112)

- md:order(19, 50, "\<")

### md:srl\_compare(19, 50, ?G112)

- md:srl\_compare(19, 50, "\<")

### md:compare(eq, 20, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(20, 50, ?H112)

- md:order(20, 50, "\<")

### md:srl\_compare(20, 50, ?I112)

- md:srl\_compare(20, 50, "\<")

### md:compare(eq, 21, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(21, 50, ?J112)

- md:order(21, 50, "\<")

### md:srl\_compare(21, 50, ?K112)

- md:srl\_compare(21, 50, "\<")

### md:compare(eq, 22, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(22, 50, ?L112)

- md:order(22, 50, "\<")

### md:srl\_compare(22, 50, ?M112)

- md:srl\_compare(22, 50, "\<")

### md:compare(eq, 23, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(23, 50, ?N112)

- md:order(23, 50, "\<")

### md:srl\_compare(23, 50, ?O112)

- md:srl\_compare(23, 50, "\<")

### md:compare(eq, 24, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(24, 50, ?P112)

- md:order(24, 50, "\<")

### md:srl\_compare(24, 50, ?Q112)

- md:srl\_compare(24, 50, "\<")

### md:compare(eq, 25, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(25, 50, ?R112)

- md:order(25, 50, "\<")

### md:srl\_compare(25, 50, ?S112)

- md:srl\_compare(25, 50, "\<")

### md:compare(eq, 26, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(26, 50, ?T112)

- md:order(26, 50, "\<")

### md:srl\_compare(26, 50, ?U112)

- md:srl\_compare(26, 50, "\<")

### md:compare(eq, 27, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(27, 50, ?V112)

- md:order(27, 50, "\<")

### md:srl\_compare(27, 50, ?W112)

- md:srl\_compare(27, 50, "\<")

### md:compare(eq, 28, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(28, 50, ?X112)

- md:order(28, 50, "\<")

### md:srl\_compare(28, 50, ?Y112)

- md:srl\_compare(28, 50, "\<")

### md:compare(eq, 29, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(29, 50, ?Z112)

- md:order(29, 50, "\<")

### md:srl\_compare(29, 50, ?A113)

- md:srl\_compare(29, 50, "\<")

### md:compare(eq, 30, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(30, 50, ?B113)

- md:order(30, 50, "\<")

### md:srl\_compare(30, 50, ?C113)

- md:srl\_compare(30, 50, "\<")

### md:compare(eq, 31, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(31, 50, ?D113)

- md:order(31, 50, "\<")

### md:srl\_compare(31, 50, ?E113)

- md:srl\_compare(31, 50, "\<")

### md:compare(eq, 32, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(32, 50, ?F113)

- md:order(32, 50, "\<")

### md:srl\_compare(32, 50, ?G113)

- md:srl\_compare(32, 50, "\<")

### md:compare(eq, 33, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(33, 50, ?H113)

- md:order(33, 50, "\<")

### md:srl\_compare(33, 50, ?I113)

- md:srl\_compare(33, 50, "\<")

### md:compare(eq, 34, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(34, 50, ?J113)

- md:order(34, 50, "\<")

### md:srl\_compare(34, 50, ?K113)

- md:srl\_compare(34, 50, "\<")

### md:compare(eq, 35, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(35, 50, ?L113)

- md:order(35, 50, "\<")

### md:srl\_compare(35, 50, ?M113)

- md:srl\_compare(35, 50, "\<")

### md:compare(eq, 36, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(36, 50, ?N113)

- md:order(36, 50, "\<")

### md:srl\_compare(36, 50, ?O113)

- md:srl\_compare(36, 50, "\<")

### md:compare(eq, 37, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(37, 50, ?P113)

- md:order(37, 50, "\<")

### md:srl\_compare(37, 50, ?Q113)

- md:srl\_compare(37, 50, "\<")

### md:compare(eq, 38, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(38, 50, ?R113)

- md:order(38, 50, "\<")

### md:srl\_compare(38, 50, ?S113)

- md:srl\_compare(38, 50, "\<")

### md:compare(eq, 39, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(39, 50, ?T113)

- md:order(39, 50, "\<")

### md:srl\_compare(39, 50, ?U113)

- md:srl\_compare(39, 50, "\<")

### md:compare(eq, 40, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(40, 50, ?V113)

- md:order(40, 50, "\<")

### md:srl\_compare(40, 50, ?W113)

- md:srl\_compare(40, 50, "\<")

### md:compare(eq, 41, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(41, 50, ?X113)

- md:order(41, 50, "\<")

### md:srl\_compare(41, 50, ?Y113)

- md:srl\_compare(41, 50, "\<")

### md:compare(eq, 42, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(42, 50, ?Z113)

- md:order(42, 50, "\<")

### md:srl\_compare(42, 50, ?A114)

- md:srl\_compare(42, 50, "\<")

### md:compare(eq, 43, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(43, 50, ?B114)

- md:order(43, 50, "\<")

### md:srl\_compare(43, 50, ?C114)

- md:srl\_compare(43, 50, "\<")

### md:compare(eq, 44, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(44, 50, ?D114)

- md:order(44, 50, "\<")

### md:srl\_compare(44, 50, ?E114)

- md:srl\_compare(44, 50, "\<")

### md:compare(eq, 45, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(45, 50, ?F114)

- md:order(45, 50, "\<")

### md:srl\_compare(45, 50, ?G114)

- md:srl\_compare(45, 50, "\<")

### md:compare(eq, 46, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(46, 50, ?H114)

- md:order(46, 50, "\<")

### md:srl\_compare(46, 50, ?I114)

- md:srl\_compare(46, 50, "\<")

### md:compare(eq, 47, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(47, 50, ?J114)

- md:order(47, 50, "\<")

### md:srl\_compare(47, 50, ?K114)

- md:srl\_compare(47, 50, "\<")

### md:compare(eq, 48, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(48, 50, ?L114)

- md:order(48, 50, "\<")

### md:srl\_compare(48, 50, ?M114)

- md:srl\_compare(48, 50, "\<")

### md:compare(eq, 49, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(49, 50, ?N114)

- md:order(49, 50, "\<")

### md:srl\_compare(49, 50, ?O114)

- md:srl\_compare(49, 50, "\<")

### md:compare(eq, 50, md:native(`sub(100, 50)`, \[100, 50\]))

Yes.

### md:order(50, 50, ?P114)

- md:order(50, 50, "=")

### md:srl\_compare(50, 50, ?Q114)

- md:srl\_compare(50, 50, "=")

### md:number(93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000)

Yes.

### md:number(30414093201713378043612608166064768844377641568960512000000000000)

Yes.

### md:is(?J1, `div(93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, struct('md:native', mul(30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000), [30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000]))`)

- md:is(100891344545564193334812497256, `div(93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, struct('md:native', mul(30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000), [30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000]))`)

### md:eval(`div(93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, struct('md:native', mul(30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000), [30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000]))`, ?R114)

- md:eval(`div(93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, struct('md:native', mul(30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000), [30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000]))`, 100891344545564193334812497256)

### md:eval\_args(\[93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, md:native(`mul(30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000)`, \[30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000\])\], ?S114)

- md:eval\_args(\[93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, md:native(`mul(30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000)`, \[30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000\])\], \[93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, 925017065282507919013470723235883682349486807421901987706139271018810570717360434442383213140448215302144000000000000000000000000\])

### md:eval(md:native(`mul(30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000)`, \[30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000\]), ?T114)

- md:eval(md:native(`mul(30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000)`, \[30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000\]), 925017065282507919013470723235883682349486807421901987706139271018810570717360434442383213140448215302144000000000000000000000000)

### md:all\_native(\[30414093201713378043612608166064768844377641568960512000000000000, 30414093201713378043612608166064768844377641568960512000000000000\])

Yes.

### md:apply(div, \[93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, 925017065282507919013470723235883682349486807421901987706139271018810570717360434442383213140448215302144000000000000000000000000\], ?U114)

- md:apply(div, \[93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, 925017065282507919013470723235883682349486807421901987706139271018810570717360434442383213140448215302144000000000000000000000000\], 100891344545564193334812497256)

### md:calculate(div, \[93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, 925017065282507919013470723235883682349486807421901987706139271018810570717360434442383213140448215302144000000000000000000000000\], ?V114)

- md:calculate(div, \[93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, 925017065282507919013470723235883682349486807421901987706139271018810570717360434442383213140448215302144000000000000000000000000\], 100891344545564193334812497256)

### md:srl\_calculate(div, `decimal(93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, 0)`, `decimal(925017065282507919013470723235883682349486807421901987706139271018810570717360434442383213140448215302144000000000000000000000000, 0)`, `decimal(W114, X114)`)

- md:srl\_calculate(div, `decimal(93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, 0)`, `decimal(925017065282507919013470723235883682349486807421901987706139271018810570717360434442383213140448215302144000000000000000000000000, 0)`, `decimal(100891344545564193334812497256, 0)`)

### md:srl\_decimal\_places(1, 100891344545564193334812497256, ?Y114)

- md:srl\_decimal\_places(1, 100891344545564193334812497256, 0)

### md:srl\_decimal\_precision(1, 100891344545564193334812497256, 1, 0, 0, ?Z114)

- md:srl\_decimal\_precision(1, 100891344545564193334812497256, 1, 0, 0, 0)

### md:srl\_decimal\_round(100891344545564193334812497256, 0, 1, ?A115)

- md:srl\_decimal\_round(100891344545564193334812497256, 0, 1, 100891344545564193334812497256)

### md:srl\_decimal\_round\_(-1, 100891344545564193334812497256, ?B115)

- md:srl\_decimal\_round\_(-1, 100891344545564193334812497256, 100891344545564193334812497256)

### md:srl\_decimal\_quotient\_sign(93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, 925017065282507919013470723235883682349486807421901987706139271018810570717360434442383213140448215302144000000000000000000000000, 100891344545564193334812497256, ?C115)

- md:srl\_decimal\_quotient\_sign(93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, 925017065282507919013470723235883682349486807421901987706139271018810570717360434442383213140448215302144000000000000000000000000, 100891344545564193334812497256, 100891344545564193334812497256)

### md:srl\_float\_operand(`decimal(93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, 0)`)

No.

### md:shortest(100891344545564193334812497256, 0, ?D115)

- md:shortest(100891344545564193334812497256, 0, 100891344545564193334812497256)

### md:compare(eq, 51, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(51, 50, ?E115)

- md:order(51, 50, "\>")

### md:srl\_compare(51, 50, ?F115)

- md:srl\_compare(51, 50, "\>")

### md:compare(eq, 52, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(52, 50, ?G115)

- md:order(52, 50, "\>")

### md:srl\_compare(52, 50, ?H115)

- md:srl\_compare(52, 50, "\>")

### md:compare(eq, 53, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(53, 50, ?I115)

- md:order(53, 50, "\>")

### md:srl\_compare(53, 50, ?J115)

- md:srl\_compare(53, 50, "\>")

### md:compare(eq, 54, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(54, 50, ?K115)

- md:order(54, 50, "\>")

### md:srl\_compare(54, 50, ?L115)

- md:srl\_compare(54, 50, "\>")

### md:compare(eq, 55, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(55, 50, ?M115)

- md:order(55, 50, "\>")

### md:srl\_compare(55, 50, ?N115)

- md:srl\_compare(55, 50, "\>")

### md:compare(eq, 56, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(56, 50, ?O115)

- md:order(56, 50, "\>")

### md:srl\_compare(56, 50, ?P115)

- md:srl\_compare(56, 50, "\>")

### md:compare(eq, 57, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(57, 50, ?Q115)

- md:order(57, 50, "\>")

### md:srl\_compare(57, 50, ?R115)

- md:srl\_compare(57, 50, "\>")

### md:compare(eq, 58, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(58, 50, ?S115)

- md:order(58, 50, "\>")

### md:srl\_compare(58, 50, ?T115)

- md:srl\_compare(58, 50, "\>")

### md:compare(eq, 59, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(59, 50, ?U115)

- md:order(59, 50, "\>")

### md:srl\_compare(59, 50, ?V115)

- md:srl\_compare(59, 50, "\>")

### md:compare(eq, 60, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(60, 50, ?W115)

- md:order(60, 50, "\>")

### md:srl\_compare(60, 50, ?X115)

- md:srl\_compare(60, 50, "\>")

### md:compare(eq, 61, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(61, 50, ?Y115)

- md:order(61, 50, "\>")

### md:srl\_compare(61, 50, ?Z115)

- md:srl\_compare(61, 50, "\>")

### md:compare(eq, 62, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(62, 50, ?A116)

- md:order(62, 50, "\>")

### md:srl\_compare(62, 50, ?B116)

- md:srl\_compare(62, 50, "\>")

### md:compare(eq, 63, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(63, 50, ?C116)

- md:order(63, 50, "\>")

### md:srl\_compare(63, 50, ?D116)

- md:srl\_compare(63, 50, "\>")

### md:compare(eq, 64, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(64, 50, ?E116)

- md:order(64, 50, "\>")

### md:srl\_compare(64, 50, ?F116)

- md:srl\_compare(64, 50, "\>")

### md:compare(eq, 65, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(65, 50, ?G116)

- md:order(65, 50, "\>")

### md:srl\_compare(65, 50, ?H116)

- md:srl\_compare(65, 50, "\>")

### md:compare(eq, 66, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(66, 50, ?I116)

- md:order(66, 50, "\>")

### md:srl\_compare(66, 50, ?J116)

- md:srl\_compare(66, 50, "\>")

### md:compare(eq, 67, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(67, 50, ?K116)

- md:order(67, 50, "\>")

### md:srl\_compare(67, 50, ?L116)

- md:srl\_compare(67, 50, "\>")

### md:compare(eq, 68, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(68, 50, ?M116)

- md:order(68, 50, "\>")

### md:srl\_compare(68, 50, ?N116)

- md:srl\_compare(68, 50, "\>")

### md:compare(eq, 69, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(69, 50, ?O116)

- md:order(69, 50, "\>")

### md:srl\_compare(69, 50, ?P116)

- md:srl\_compare(69, 50, "\>")

### md:compare(eq, 70, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(70, 50, ?Q116)

- md:order(70, 50, "\>")

### md:srl\_compare(70, 50, ?R116)

- md:srl\_compare(70, 50, "\>")

### md:compare(eq, 71, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(71, 50, ?S116)

- md:order(71, 50, "\>")

### md:srl\_compare(71, 50, ?T116)

- md:srl\_compare(71, 50, "\>")

### md:compare(eq, 72, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(72, 50, ?U116)

- md:order(72, 50, "\>")

### md:srl\_compare(72, 50, ?V116)

- md:srl\_compare(72, 50, "\>")

### md:compare(eq, 73, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(73, 50, ?W116)

- md:order(73, 50, "\>")

### md:srl\_compare(73, 50, ?X116)

- md:srl\_compare(73, 50, "\>")

### md:compare(eq, 74, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(74, 50, ?Y116)

- md:order(74, 50, "\>")

### md:srl\_compare(74, 50, ?Z116)

- md:srl\_compare(74, 50, "\>")

### md:compare(eq, 75, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(75, 50, ?A117)

- md:order(75, 50, "\>")

### md:srl\_compare(75, 50, ?B117)

- md:srl\_compare(75, 50, "\>")

### md:compare(eq, 76, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(76, 50, ?C117)

- md:order(76, 50, "\>")

### md:srl\_compare(76, 50, ?D117)

- md:srl\_compare(76, 50, "\>")

### md:compare(eq, 77, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(77, 50, ?E117)

- md:order(77, 50, "\>")

### md:srl\_compare(77, 50, ?F117)

- md:srl\_compare(77, 50, "\>")

### md:compare(eq, 78, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(78, 50, ?G117)

- md:order(78, 50, "\>")

### md:srl\_compare(78, 50, ?H117)

- md:srl\_compare(78, 50, "\>")

### md:compare(eq, 79, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(79, 50, ?I117)

- md:order(79, 50, "\>")

### md:srl\_compare(79, 50, ?J117)

- md:srl\_compare(79, 50, "\>")

### md:compare(eq, 80, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(80, 50, ?K117)

- md:order(80, 50, "\>")

### md:srl\_compare(80, 50, ?L117)

- md:srl\_compare(80, 50, "\>")

### md:compare(eq, 81, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(81, 50, ?M117)

- md:order(81, 50, "\>")

### md:srl\_compare(81, 50, ?N117)

- md:srl\_compare(81, 50, "\>")

### md:compare(eq, 82, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(82, 50, ?O117)

- md:order(82, 50, "\>")

### md:srl\_compare(82, 50, ?P117)

- md:srl\_compare(82, 50, "\>")

### md:compare(eq, 83, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(83, 50, ?Q117)

- md:order(83, 50, "\>")

### md:srl\_compare(83, 50, ?R117)

- md:srl\_compare(83, 50, "\>")

### md:compare(eq, 84, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(84, 50, ?S117)

- md:order(84, 50, "\>")

### md:srl\_compare(84, 50, ?T117)

- md:srl\_compare(84, 50, "\>")

### md:compare(eq, 85, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(85, 50, ?U117)

- md:order(85, 50, "\>")

### md:srl\_compare(85, 50, ?V117)

- md:srl\_compare(85, 50, "\>")

### md:compare(eq, 86, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(86, 50, ?W117)

- md:order(86, 50, "\>")

### md:srl\_compare(86, 50, ?X117)

- md:srl\_compare(86, 50, "\>")

### md:compare(eq, 87, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(87, 50, ?Y117)

- md:order(87, 50, "\>")

### md:srl\_compare(87, 50, ?Z117)

- md:srl\_compare(87, 50, "\>")

### md:compare(eq, 88, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(88, 50, ?A118)

- md:order(88, 50, "\>")

### md:srl\_compare(88, 50, ?B118)

- md:srl\_compare(88, 50, "\>")

### md:compare(eq, 89, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(89, 50, ?C118)

- md:order(89, 50, "\>")

### md:srl\_compare(89, 50, ?D118)

- md:srl\_compare(89, 50, "\>")

### md:compare(eq, 90, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(90, 50, ?E118)

- md:order(90, 50, "\>")

### md:srl\_compare(90, 50, ?F118)

- md:srl\_compare(90, 50, "\>")

### md:compare(eq, 91, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(91, 50, ?G118)

- md:order(91, 50, "\>")

### md:srl\_compare(91, 50, ?H118)

- md:srl\_compare(91, 50, "\>")

### md:compare(eq, 92, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(92, 50, ?I118)

- md:order(92, 50, "\>")

### md:srl\_compare(92, 50, ?J118)

- md:srl\_compare(92, 50, "\>")

### md:compare(eq, 93, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(93, 50, ?K118)

- md:order(93, 50, "\>")

### md:srl\_compare(93, 50, ?L118)

- md:srl\_compare(93, 50, "\>")

### md:compare(eq, 94, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(94, 50, ?M118)

- md:order(94, 50, "\>")

### md:srl\_compare(94, 50, ?N118)

- md:srl\_compare(94, 50, "\>")

### md:compare(eq, 95, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(95, 50, ?O118)

- md:order(95, 50, "\>")

### md:srl\_compare(95, 50, ?P118)

- md:srl\_compare(95, 50, "\>")

### md:compare(eq, 96, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(96, 50, ?Q118)

- md:order(96, 50, "\>")

### md:srl\_compare(96, 50, ?R118)

- md:srl\_compare(96, 50, "\>")

### md:compare(eq, 97, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(97, 50, ?S118)

- md:order(97, 50, "\>")

### md:srl\_compare(97, 50, ?T118)

- md:srl\_compare(97, 50, "\>")

### md:compare(eq, 98, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(98, 50, ?U118)

- md:order(98, 50, "\>")

### md:srl\_compare(98, 50, ?V118)

- md:srl\_compare(98, 50, "\>")

### md:compare(eq, 99, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(99, 50, ?W118)

- md:order(99, 50, "\>")

### md:srl\_compare(99, 50, ?X118)

- md:srl\_compare(99, 50, "\>")

### md:compare(eq, 100, md:native(`sub(100, 50)`, \[100, 50\]))

No.

### md:order(100, 50, ?Y118)

- md:order(100, 50, "\>")

### md:srl\_compare(100, 50, ?Z118)

- md:srl\_compare(100, 50, "\>")

### factorial(22, ?E)

- factorial(22, 1124000727777607680000)

### md:compare(eq, 0, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:eval(md:native(`sub(22, 8)`, \[22, 8\]), ?A119)

- md:eval(md:native(`sub(22, 8)`, \[22, 8\]), 14)

### md:all\_native(\[22, 8\])

Yes.

### md:order(0, 14, ?B119)

- md:order(0, 14, "\<")

### md:srl\_compare(0, 14, ?C119)

- md:srl\_compare(0, 14, "\<")

### md:compare(eq, 1, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(1, 14, ?D119)

- md:order(1, 14, "\<")

### md:srl\_compare(1, 14, ?E119)

- md:srl\_compare(1, 14, "\<")

### md:compare(eq, 2, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(2, 14, ?F119)

- md:order(2, 14, "\<")

### md:srl\_compare(2, 14, ?G119)

- md:srl\_compare(2, 14, "\<")

### md:compare(eq, 3, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(3, 14, ?H119)

- md:order(3, 14, "\<")

### md:srl\_compare(3, 14, ?I119)

- md:srl\_compare(3, 14, "\<")

### md:compare(eq, 4, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(4, 14, ?J119)

- md:order(4, 14, "\<")

### md:srl\_compare(4, 14, ?K119)

- md:srl\_compare(4, 14, "\<")

### md:compare(eq, 5, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(5, 14, ?L119)

- md:order(5, 14, "\<")

### md:srl\_compare(5, 14, ?M119)

- md:srl\_compare(5, 14, "\<")

### md:compare(eq, 6, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(6, 14, ?N119)

- md:order(6, 14, "\<")

### md:srl\_compare(6, 14, ?O119)

- md:srl\_compare(6, 14, "\<")

### md:compare(eq, 7, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(7, 14, ?P119)

- md:order(7, 14, "\<")

### md:srl\_compare(7, 14, ?Q119)

- md:srl\_compare(7, 14, "\<")

### md:compare(eq, 8, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(8, 14, ?R119)

- md:order(8, 14, "\<")

### md:srl\_compare(8, 14, ?S119)

- md:srl\_compare(8, 14, "\<")

### md:compare(eq, 9, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(9, 14, ?T119)

- md:order(9, 14, "\<")

### md:srl\_compare(9, 14, ?U119)

- md:srl\_compare(9, 14, "\<")

### md:compare(eq, 10, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(10, 14, ?V119)

- md:order(10, 14, "\<")

### md:srl\_compare(10, 14, ?W119)

- md:srl\_compare(10, 14, "\<")

### md:compare(eq, 11, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(11, 14, ?X119)

- md:order(11, 14, "\<")

### md:srl\_compare(11, 14, ?Y119)

- md:srl\_compare(11, 14, "\<")

### md:compare(eq, 12, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(12, 14, ?Z119)

- md:order(12, 14, "\<")

### md:srl\_compare(12, 14, ?A120)

- md:srl\_compare(12, 14, "\<")

### md:compare(eq, 13, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(13, 14, ?B120)

- md:order(13, 14, "\<")

### md:srl\_compare(13, 14, ?C120)

- md:srl\_compare(13, 14, "\<")

### md:compare(eq, 14, md:native(`sub(22, 8)`, \[22, 8\]))

Yes.

### md:order(14, 14, ?D120)

- md:order(14, 14, "=")

### md:srl\_compare(14, 14, ?E120)

- md:srl\_compare(14, 14, "=")

### md:number(1124000727777607680000)

Yes.

### md:number(87178291200)

Yes.

### md:is(?J1, `div(1124000727777607680000, struct('md:native', mul(40320, 87178291200), [40320, 87178291200]))`)

- md:is(319770, `div(1124000727777607680000, struct('md:native', mul(40320, 87178291200), [40320, 87178291200]))`)

### md:eval(`div(1124000727777607680000, struct('md:native', mul(40320, 87178291200), [40320, 87178291200]))`, ?F120)

- md:eval(`div(1124000727777607680000, struct('md:native', mul(40320, 87178291200), [40320, 87178291200]))`, 319770)

### md:eval\_args(\[1124000727777607680000, md:native(`mul(40320, 87178291200)`, \[40320, 87178291200\])\], ?G120)

- md:eval\_args(\[1124000727777607680000, md:native(`mul(40320, 87178291200)`, \[40320, 87178291200\])\], \[1124000727777607680000, 3515028701184000\])

### md:eval(md:native(`mul(40320, 87178291200)`, \[40320, 87178291200\]), ?H120)

- md:eval(md:native(`mul(40320, 87178291200)`, \[40320, 87178291200\]), 3515028701184000)

### md:all\_native(\[40320, 87178291200\])

Yes.

### md:apply(div, \[1124000727777607680000, 3515028701184000\], ?I120)

- md:apply(div, \[1124000727777607680000, 3515028701184000\], 319770)

### md:calculate(div, \[1124000727777607680000, 3515028701184000\], ?J120)

- md:calculate(div, \[1124000727777607680000, 3515028701184000\], 319770)

### md:srl\_calculate(div, `decimal(1124000727777607680000, 0)`, `decimal(3515028701184000, 0)`, `decimal(K120, L120)`)

- md:srl\_calculate(div, `decimal(1124000727777607680000, 0)`, `decimal(3515028701184000, 0)`, `decimal(319770, 0)`)

### md:srl\_decimal\_places(1, 319770, ?M120)

- md:srl\_decimal\_places(1, 319770, 0)

### md:srl\_decimal\_precision(1, 319770, 1, 0, 0, ?N120)

- md:srl\_decimal\_precision(1, 319770, 1, 0, 0, 0)

### md:srl\_decimal\_round(319770, 0, 1, ?O120)

- md:srl\_decimal\_round(319770, 0, 1, 319770)

### md:srl\_decimal\_round\_(-1, 319770, ?P120)

- md:srl\_decimal\_round\_(-1, 319770, 319770)

### md:srl\_decimal\_quotient\_sign(1124000727777607680000, 3515028701184000, 319770, ?Q120)

- md:srl\_decimal\_quotient\_sign(1124000727777607680000, 3515028701184000, 319770, 319770)

### md:srl\_float\_operand(`decimal(1124000727777607680000, 0)`)

No.

### md:shortest(319770, 0, ?R120)

- md:shortest(319770, 0, 319770)

### md:compare(eq, 15, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(15, 14, ?S120)

- md:order(15, 14, "\>")

### md:srl\_compare(15, 14, ?T120)

- md:srl\_compare(15, 14, "\>")

### md:compare(eq, 16, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(16, 14, ?U120)

- md:order(16, 14, "\>")

### md:srl\_compare(16, 14, ?V120)

- md:srl\_compare(16, 14, "\>")

### md:compare(eq, 17, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(17, 14, ?W120)

- md:order(17, 14, "\>")

### md:srl\_compare(17, 14, ?X120)

- md:srl\_compare(17, 14, "\>")

### md:compare(eq, 18, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(18, 14, ?Y120)

- md:order(18, 14, "\>")

### md:srl\_compare(18, 14, ?Z120)

- md:srl\_compare(18, 14, "\>")

### md:compare(eq, 19, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(19, 14, ?A121)

- md:order(19, 14, "\>")

### md:srl\_compare(19, 14, ?B121)

- md:srl\_compare(19, 14, "\>")

### md:compare(eq, 20, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(20, 14, ?C121)

- md:order(20, 14, "\>")

### md:srl\_compare(20, 14, ?D121)

- md:srl\_compare(20, 14, "\>")

### md:compare(eq, 21, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(21, 14, ?E121)

- md:order(21, 14, "\>")

### md:srl\_compare(21, 14, ?F121)

- md:srl\_compare(21, 14, "\>")

### md:compare(eq, 22, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(22, 14, ?G121)

- md:order(22, 14, "\>")

### md:srl\_compare(22, 14, ?H121)

- md:srl\_compare(22, 14, "\>")

### md:compare(eq, 23, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(23, 14, ?I121)

- md:order(23, 14, "\>")

### md:srl\_compare(23, 14, ?J121)

- md:srl\_compare(23, 14, "\>")

### md:compare(eq, 24, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(24, 14, ?K121)

- md:order(24, 14, "\>")

### md:srl\_compare(24, 14, ?L121)

- md:srl\_compare(24, 14, "\>")

### md:compare(eq, 25, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(25, 14, ?M121)

- md:order(25, 14, "\>")

### md:srl\_compare(25, 14, ?N121)

- md:srl\_compare(25, 14, "\>")

### md:compare(eq, 26, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(26, 14, ?O121)

- md:order(26, 14, "\>")

### md:srl\_compare(26, 14, ?P121)

- md:srl\_compare(26, 14, "\>")

### md:compare(eq, 27, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(27, 14, ?Q121)

- md:order(27, 14, "\>")

### md:srl\_compare(27, 14, ?R121)

- md:srl\_compare(27, 14, "\>")

### md:compare(eq, 28, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(28, 14, ?S121)

- md:order(28, 14, "\>")

### md:srl\_compare(28, 14, ?T121)

- md:srl\_compare(28, 14, "\>")

### md:compare(eq, 29, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(29, 14, ?U121)

- md:order(29, 14, "\>")

### md:srl\_compare(29, 14, ?V121)

- md:srl\_compare(29, 14, "\>")

### md:compare(eq, 30, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(30, 14, ?W121)

- md:order(30, 14, "\>")

### md:srl\_compare(30, 14, ?X121)

- md:srl\_compare(30, 14, "\>")

### md:compare(eq, 31, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(31, 14, ?Y121)

- md:order(31, 14, "\>")

### md:srl\_compare(31, 14, ?Z121)

- md:srl\_compare(31, 14, "\>")

### md:compare(eq, 32, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(32, 14, ?A122)

- md:order(32, 14, "\>")

### md:srl\_compare(32, 14, ?B122)

- md:srl\_compare(32, 14, "\>")

### md:compare(eq, 33, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(33, 14, ?C122)

- md:order(33, 14, "\>")

### md:srl\_compare(33, 14, ?D122)

- md:srl\_compare(33, 14, "\>")

### md:compare(eq, 34, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(34, 14, ?E122)

- md:order(34, 14, "\>")

### md:srl\_compare(34, 14, ?F122)

- md:srl\_compare(34, 14, "\>")

### md:compare(eq, 35, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(35, 14, ?G122)

- md:order(35, 14, "\>")

### md:srl\_compare(35, 14, ?H122)

- md:srl\_compare(35, 14, "\>")

### md:compare(eq, 36, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(36, 14, ?I122)

- md:order(36, 14, "\>")

### md:srl\_compare(36, 14, ?J122)

- md:srl\_compare(36, 14, "\>")

### md:compare(eq, 37, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(37, 14, ?K122)

- md:order(37, 14, "\>")

### md:srl\_compare(37, 14, ?L122)

- md:srl\_compare(37, 14, "\>")

### md:compare(eq, 38, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(38, 14, ?M122)

- md:order(38, 14, "\>")

### md:srl\_compare(38, 14, ?N122)

- md:srl\_compare(38, 14, "\>")

### md:compare(eq, 39, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(39, 14, ?O122)

- md:order(39, 14, "\>")

### md:srl\_compare(39, 14, ?P122)

- md:srl\_compare(39, 14, "\>")

### md:compare(eq, 40, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(40, 14, ?Q122)

- md:order(40, 14, "\>")

### md:srl\_compare(40, 14, ?R122)

- md:srl\_compare(40, 14, "\>")

### md:compare(eq, 41, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(41, 14, ?S122)

- md:order(41, 14, "\>")

### md:srl\_compare(41, 14, ?T122)

- md:srl\_compare(41, 14, "\>")

### md:compare(eq, 42, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(42, 14, ?U122)

- md:order(42, 14, "\>")

### md:srl\_compare(42, 14, ?V122)

- md:srl\_compare(42, 14, "\>")

### md:compare(eq, 43, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(43, 14, ?W122)

- md:order(43, 14, "\>")

### md:srl\_compare(43, 14, ?X122)

- md:srl\_compare(43, 14, "\>")

### md:compare(eq, 44, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(44, 14, ?Y122)

- md:order(44, 14, "\>")

### md:srl\_compare(44, 14, ?Z122)

- md:srl\_compare(44, 14, "\>")

### md:compare(eq, 45, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(45, 14, ?A123)

- md:order(45, 14, "\>")

### md:srl\_compare(45, 14, ?B123)

- md:srl\_compare(45, 14, "\>")

### md:compare(eq, 46, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(46, 14, ?C123)

- md:order(46, 14, "\>")

### md:srl\_compare(46, 14, ?D123)

- md:srl\_compare(46, 14, "\>")

### md:compare(eq, 47, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(47, 14, ?E123)

- md:order(47, 14, "\>")

### md:srl\_compare(47, 14, ?F123)

- md:srl\_compare(47, 14, "\>")

### md:compare(eq, 48, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(48, 14, ?G123)

- md:order(48, 14, "\>")

### md:srl\_compare(48, 14, ?H123)

- md:srl\_compare(48, 14, "\>")

### md:compare(eq, 49, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(49, 14, ?I123)

- md:order(49, 14, "\>")

### md:srl\_compare(49, 14, ?J123)

- md:srl\_compare(49, 14, "\>")

### md:compare(eq, 50, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(50, 14, ?K123)

- md:order(50, 14, "\>")

### md:srl\_compare(50, 14, ?L123)

- md:srl\_compare(50, 14, "\>")

### md:compare(eq, 51, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(51, 14, ?M123)

- md:order(51, 14, "\>")

### md:srl\_compare(51, 14, ?N123)

- md:srl\_compare(51, 14, "\>")

### md:compare(eq, 52, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(52, 14, ?O123)

- md:order(52, 14, "\>")

### md:srl\_compare(52, 14, ?P123)

- md:srl\_compare(52, 14, "\>")

### md:compare(eq, 53, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(53, 14, ?Q123)

- md:order(53, 14, "\>")

### md:srl\_compare(53, 14, ?R123)

- md:srl\_compare(53, 14, "\>")

### md:compare(eq, 54, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(54, 14, ?S123)

- md:order(54, 14, "\>")

### md:srl\_compare(54, 14, ?T123)

- md:srl\_compare(54, 14, "\>")

### md:compare(eq, 55, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(55, 14, ?U123)

- md:order(55, 14, "\>")

### md:srl\_compare(55, 14, ?V123)

- md:srl\_compare(55, 14, "\>")

### md:compare(eq, 56, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(56, 14, ?W123)

- md:order(56, 14, "\>")

### md:srl\_compare(56, 14, ?X123)

- md:srl\_compare(56, 14, "\>")

### md:compare(eq, 57, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(57, 14, ?Y123)

- md:order(57, 14, "\>")

### md:srl\_compare(57, 14, ?Z123)

- md:srl\_compare(57, 14, "\>")

### md:compare(eq, 58, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(58, 14, ?A124)

- md:order(58, 14, "\>")

### md:srl\_compare(58, 14, ?B124)

- md:srl\_compare(58, 14, "\>")

### md:compare(eq, 59, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(59, 14, ?C124)

- md:order(59, 14, "\>")

### md:srl\_compare(59, 14, ?D124)

- md:srl\_compare(59, 14, "\>")

### md:compare(eq, 60, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(60, 14, ?E124)

- md:order(60, 14, "\>")

### md:srl\_compare(60, 14, ?F124)

- md:srl\_compare(60, 14, "\>")

### md:compare(eq, 61, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(61, 14, ?G124)

- md:order(61, 14, "\>")

### md:srl\_compare(61, 14, ?H124)

- md:srl\_compare(61, 14, "\>")

### md:compare(eq, 62, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(62, 14, ?I124)

- md:order(62, 14, "\>")

### md:srl\_compare(62, 14, ?J124)

- md:srl\_compare(62, 14, "\>")

### md:compare(eq, 63, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(63, 14, ?K124)

- md:order(63, 14, "\>")

### md:srl\_compare(63, 14, ?L124)

- md:srl\_compare(63, 14, "\>")

### md:compare(eq, 64, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(64, 14, ?M124)

- md:order(64, 14, "\>")

### md:srl\_compare(64, 14, ?N124)

- md:srl\_compare(64, 14, "\>")

### md:compare(eq, 65, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(65, 14, ?O124)

- md:order(65, 14, "\>")

### md:srl\_compare(65, 14, ?P124)

- md:srl\_compare(65, 14, "\>")

### md:compare(eq, 66, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(66, 14, ?Q124)

- md:order(66, 14, "\>")

### md:srl\_compare(66, 14, ?R124)

- md:srl\_compare(66, 14, "\>")

### md:compare(eq, 67, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(67, 14, ?S124)

- md:order(67, 14, "\>")

### md:srl\_compare(67, 14, ?T124)

- md:srl\_compare(67, 14, "\>")

### md:compare(eq, 68, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(68, 14, ?U124)

- md:order(68, 14, "\>")

### md:srl\_compare(68, 14, ?V124)

- md:srl\_compare(68, 14, "\>")

### md:compare(eq, 69, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(69, 14, ?W124)

- md:order(69, 14, "\>")

### md:srl\_compare(69, 14, ?X124)

- md:srl\_compare(69, 14, "\>")

### md:compare(eq, 70, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(70, 14, ?Y124)

- md:order(70, 14, "\>")

### md:srl\_compare(70, 14, ?Z124)

- md:srl\_compare(70, 14, "\>")

### md:compare(eq, 71, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(71, 14, ?A125)

- md:order(71, 14, "\>")

### md:srl\_compare(71, 14, ?B125)

- md:srl\_compare(71, 14, "\>")

### md:compare(eq, 72, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(72, 14, ?C125)

- md:order(72, 14, "\>")

### md:srl\_compare(72, 14, ?D125)

- md:srl\_compare(72, 14, "\>")

### md:compare(eq, 73, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(73, 14, ?E125)

- md:order(73, 14, "\>")

### md:srl\_compare(73, 14, ?F125)

- md:srl\_compare(73, 14, "\>")

### md:compare(eq, 74, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(74, 14, ?G125)

- md:order(74, 14, "\>")

### md:srl\_compare(74, 14, ?H125)

- md:srl\_compare(74, 14, "\>")

### md:compare(eq, 75, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(75, 14, ?I125)

- md:order(75, 14, "\>")

### md:srl\_compare(75, 14, ?J125)

- md:srl\_compare(75, 14, "\>")

### md:compare(eq, 76, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(76, 14, ?K125)

- md:order(76, 14, "\>")

### md:srl\_compare(76, 14, ?L125)

- md:srl\_compare(76, 14, "\>")

### md:compare(eq, 77, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(77, 14, ?M125)

- md:order(77, 14, "\>")

### md:srl\_compare(77, 14, ?N125)

- md:srl\_compare(77, 14, "\>")

### md:compare(eq, 78, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(78, 14, ?O125)

- md:order(78, 14, "\>")

### md:srl\_compare(78, 14, ?P125)

- md:srl\_compare(78, 14, "\>")

### md:compare(eq, 79, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(79, 14, ?Q125)

- md:order(79, 14, "\>")

### md:srl\_compare(79, 14, ?R125)

- md:srl\_compare(79, 14, "\>")

### md:compare(eq, 80, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(80, 14, ?S125)

- md:order(80, 14, "\>")

### md:srl\_compare(80, 14, ?T125)

- md:srl\_compare(80, 14, "\>")

### md:compare(eq, 81, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(81, 14, ?U125)

- md:order(81, 14, "\>")

### md:srl\_compare(81, 14, ?V125)

- md:srl\_compare(81, 14, "\>")

### md:compare(eq, 82, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(82, 14, ?W125)

- md:order(82, 14, "\>")

### md:srl\_compare(82, 14, ?X125)

- md:srl\_compare(82, 14, "\>")

### md:compare(eq, 83, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(83, 14, ?Y125)

- md:order(83, 14, "\>")

### md:srl\_compare(83, 14, ?Z125)

- md:srl\_compare(83, 14, "\>")

### md:compare(eq, 84, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(84, 14, ?A126)

- md:order(84, 14, "\>")

### md:srl\_compare(84, 14, ?B126)

- md:srl\_compare(84, 14, "\>")

### md:compare(eq, 85, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(85, 14, ?C126)

- md:order(85, 14, "\>")

### md:srl\_compare(85, 14, ?D126)

- md:srl\_compare(85, 14, "\>")

### md:compare(eq, 86, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(86, 14, ?E126)

- md:order(86, 14, "\>")

### md:srl\_compare(86, 14, ?F126)

- md:srl\_compare(86, 14, "\>")

### md:compare(eq, 87, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(87, 14, ?G126)

- md:order(87, 14, "\>")

### md:srl\_compare(87, 14, ?H126)

- md:srl\_compare(87, 14, "\>")

### md:compare(eq, 88, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(88, 14, ?I126)

- md:order(88, 14, "\>")

### md:srl\_compare(88, 14, ?J126)

- md:srl\_compare(88, 14, "\>")

### md:compare(eq, 89, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(89, 14, ?K126)

- md:order(89, 14, "\>")

### md:srl\_compare(89, 14, ?L126)

- md:srl\_compare(89, 14, "\>")

### md:compare(eq, 90, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(90, 14, ?M126)

- md:order(90, 14, "\>")

### md:srl\_compare(90, 14, ?N126)

- md:srl\_compare(90, 14, "\>")

### md:compare(eq, 91, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(91, 14, ?O126)

- md:order(91, 14, "\>")

### md:srl\_compare(91, 14, ?P126)

- md:srl\_compare(91, 14, "\>")

### md:compare(eq, 92, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(92, 14, ?Q126)

- md:order(92, 14, "\>")

### md:srl\_compare(92, 14, ?R126)

- md:srl\_compare(92, 14, "\>")

### md:compare(eq, 93, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(93, 14, ?S126)

- md:order(93, 14, "\>")

### md:srl\_compare(93, 14, ?T126)

- md:srl\_compare(93, 14, "\>")

### md:compare(eq, 94, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(94, 14, ?U126)

- md:order(94, 14, "\>")

### md:srl\_compare(94, 14, ?V126)

- md:srl\_compare(94, 14, "\>")

### md:compare(eq, 95, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(95, 14, ?W126)

- md:order(95, 14, "\>")

### md:srl\_compare(95, 14, ?X126)

- md:srl\_compare(95, 14, "\>")

### md:compare(eq, 96, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(96, 14, ?Y126)

- md:order(96, 14, "\>")

### md:srl\_compare(96, 14, ?Z126)

- md:srl\_compare(96, 14, "\>")

### md:compare(eq, 97, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(97, 14, ?A127)

- md:order(97, 14, "\>")

### md:srl\_compare(97, 14, ?B127)

- md:srl\_compare(97, 14, "\>")

### md:compare(eq, 98, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(98, 14, ?C127)

- md:order(98, 14, "\>")

### md:srl\_compare(98, 14, ?D127)

- md:srl\_compare(98, 14, "\>")

### md:compare(eq, 99, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(99, 14, ?E127)

- md:order(99, 14, "\>")

### md:srl\_compare(99, 14, ?F127)

- md:srl\_compare(99, 14, "\>")

### md:compare(eq, 100, md:native(`sub(22, 8)`, \[22, 8\]))

No.

### md:order(100, 14, ?G127)

- md:order(100, 14, "\>")

### md:srl\_compare(100, 14, ?H127)

- md:srl\_compare(100, 14, "\>")

### md:ordered(0)

Yes.

### md:ordered(12)

Yes.

### md:compare(le, 0, 12)

Yes.

### md:ordered(1)

Yes.

### md:compare(le, 1, 12)

Yes.

### md:ordered(2)

Yes.

### md:compare(le, 2, 12)

Yes.

### md:ordered(3)

Yes.

### md:compare(le, 3, 12)

Yes.

### md:ordered(4)

Yes.

### md:compare(le, 4, 12)

Yes.

### md:ordered(5)

Yes.

### md:compare(le, 5, 12)

Yes.

### md:ordered(6)

Yes.

### md:compare(le, 6, 12)

Yes.

### md:ordered(7)

Yes.

### md:compare(le, 7, 12)

Yes.

### md:ordered(8)

Yes.

### md:compare(le, 8, 12)

Yes.

### md:ordered(9)

Yes.

### md:compare(le, 9, 12)

Yes.

### md:ordered(10)

Yes.

### md:compare(le, 10, 12)

Yes.

### md:ordered(11)

Yes.

### md:compare(le, 11, 12)

Yes.

### md:compare(le, 12, 12)

Yes.

### md:ordered(13)

Yes.

### md:compare(le, 13, 12)

No.

### md:ordered(14)

Yes.

### md:compare(le, 14, 12)

No.

### md:ordered(15)

Yes.

### md:compare(le, 15, 12)

No.

### md:ordered(16)

Yes.

### md:compare(le, 16, 12)

No.

### md:ordered(17)

Yes.

### md:compare(le, 17, 12)

No.

### md:ordered(18)

Yes.

### md:compare(le, 18, 12)

No.

### md:ordered(19)

Yes.

### md:compare(le, 19, 12)

No.

### md:ordered(20)

Yes.

### md:compare(le, 20, 12)

No.

### md:ordered(21)

Yes.

### md:compare(le, 21, 12)

No.

### md:ordered(22)

Yes.

### md:compare(le, 22, 12)

No.

### md:ordered(23)

Yes.

### md:compare(le, 23, 12)

No.

### md:ordered(24)

Yes.

### md:compare(le, 24, 12)

No.

### md:ordered(25)

Yes.

### md:compare(le, 25, 12)

No.

### md:ordered(26)

Yes.

### md:compare(le, 26, 12)

No.

### md:ordered(27)

Yes.

### md:compare(le, 27, 12)

No.

### md:ordered(28)

Yes.

### md:compare(le, 28, 12)

No.

### md:ordered(29)

Yes.

### md:compare(le, 29, 12)

No.

### md:ordered(30)

Yes.

### md:compare(le, 30, 12)

No.

### md:ordered(31)

Yes.

### md:compare(le, 31, 12)

No.

### md:ordered(32)

Yes.

### md:compare(le, 32, 12)

No.

### md:ordered(33)

Yes.

### md:compare(le, 33, 12)

No.

### md:ordered(34)

Yes.

### md:compare(le, 34, 12)

No.

### md:ordered(35)

Yes.

### md:compare(le, 35, 12)

No.

### md:ordered(36)

Yes.

### md:compare(le, 36, 12)

No.

### md:ordered(37)

Yes.

### md:compare(le, 37, 12)

No.

### md:ordered(38)

Yes.

### md:compare(le, 38, 12)

No.

### md:ordered(39)

Yes.

### md:compare(le, 39, 12)

No.

### md:ordered(40)

Yes.

### md:compare(le, 40, 12)

No.

### md:ordered(41)

Yes.

### md:compare(le, 41, 12)

No.

### md:ordered(42)

Yes.

### md:compare(le, 42, 12)

No.

### md:ordered(43)

Yes.

### md:compare(le, 43, 12)

No.

### md:ordered(44)

Yes.

### md:compare(le, 44, 12)

No.

### md:ordered(45)

Yes.

### md:compare(le, 45, 12)

No.

### md:ordered(46)

Yes.

### md:compare(le, 46, 12)

No.

### md:ordered(47)

Yes.

### md:compare(le, 47, 12)

No.

### md:ordered(48)

Yes.

### md:compare(le, 48, 12)

No.

### md:ordered(49)

Yes.

### md:compare(le, 49, 12)

No.

### md:ordered(50)

Yes.

### md:compare(le, 50, 12)

No.

### md:ordered(51)

Yes.

### md:compare(le, 51, 12)

No.

### md:ordered(52)

Yes.

### md:compare(le, 52, 12)

No.

### md:ordered(53)

Yes.

### md:compare(le, 53, 12)

No.

### md:ordered(54)

Yes.

### md:compare(le, 54, 12)

No.

### md:ordered(55)

Yes.

### md:compare(le, 55, 12)

No.

### md:ordered(56)

Yes.

### md:compare(le, 56, 12)

No.

### md:ordered(57)

Yes.

### md:compare(le, 57, 12)

No.

### md:ordered(58)

Yes.

### md:compare(le, 58, 12)

No.

### md:ordered(59)

Yes.

### md:compare(le, 59, 12)

No.

### md:ordered(60)

Yes.

### md:compare(le, 60, 12)

No.

### md:ordered(61)

Yes.

### md:compare(le, 61, 12)

No.

### md:ordered(62)

Yes.

### md:compare(le, 62, 12)

No.

### md:ordered(63)

Yes.

### md:compare(le, 63, 12)

No.

### md:ordered(64)

Yes.

### md:compare(le, 64, 12)

No.

### md:ordered(65)

Yes.

### md:compare(le, 65, 12)

No.

### md:ordered(66)

Yes.

### md:compare(le, 66, 12)

No.

### md:ordered(67)

Yes.

### md:compare(le, 67, 12)

No.

### md:ordered(68)

Yes.

### md:compare(le, 68, 12)

No.

### md:ordered(69)

Yes.

### md:compare(le, 69, 12)

No.

### md:ordered(70)

Yes.

### md:compare(le, 70, 12)

No.

### md:ordered(71)

Yes.

### md:compare(le, 71, 12)

No.

### md:ordered(72)

Yes.

### md:compare(le, 72, 12)

No.

### md:ordered(73)

Yes.

### md:compare(le, 73, 12)

No.

### md:ordered(74)

Yes.

### md:compare(le, 74, 12)

No.

### md:ordered(75)

Yes.

### md:compare(le, 75, 12)

No.

### md:ordered(76)

Yes.

### md:compare(le, 76, 12)

No.

### md:ordered(77)

Yes.

### md:compare(le, 77, 12)

No.

### md:ordered(78)

Yes.

### md:compare(le, 78, 12)

No.

### md:ordered(79)

Yes.

### md:compare(le, 79, 12)

No.

### md:ordered(80)

Yes.

### md:compare(le, 80, 12)

No.

### md:ordered(81)

Yes.

### md:compare(le, 81, 12)

No.

### md:ordered(82)

Yes.

### md:compare(le, 82, 12)

No.

### md:ordered(83)

Yes.

### md:compare(le, 83, 12)

No.

### md:ordered(84)

Yes.

### md:compare(le, 84, 12)

No.

### md:ordered(85)

Yes.

### md:compare(le, 85, 12)

No.

### md:ordered(86)

Yes.

### md:compare(le, 86, 12)

No.

### md:ordered(87)

Yes.

### md:compare(le, 87, 12)

No.

### md:ordered(88)

Yes.

### md:compare(le, 88, 12)

No.

### md:ordered(89)

Yes.

### md:compare(le, 89, 12)

No.

### md:ordered(90)

Yes.

### md:compare(le, 90, 12)

No.

### md:ordered(91)

Yes.

### md:compare(le, 91, 12)

No.

### md:ordered(92)

Yes.

### md:compare(le, 92, 12)

No.

### md:ordered(93)

Yes.

### md:compare(le, 93, 12)

No.

### md:ordered(94)

Yes.

### md:compare(le, 94, 12)

No.

### md:ordered(95)

Yes.

### md:compare(le, 95, 12)

No.

### md:ordered(96)

Yes.

### md:compare(le, 96, 12)

No.

### md:ordered(97)

Yes.

### md:compare(le, 97, 12)

No.

### md:ordered(98)

Yes.

### md:compare(le, 98, 12)

No.

### md:ordered(99)

Yes.

### md:compare(le, 99, 12)

No.

### md:ordered(100)

Yes.

### md:compare(le, 100, 12)

No.

### md:compare(le, 0, 10)

Yes.

### md:compare(le, 1, 10)

Yes.

### md:compare(le, 2, 10)

Yes.

### md:compare(le, 3, 10)

Yes.

### md:compare(le, 4, 10)

Yes.

### md:compare(le, 5, 10)

Yes.

### md:compare(le, 6, 10)

Yes.

### md:compare(le, 7, 10)

Yes.

### md:compare(le, 8, 10)

Yes.

### md:compare(le, 9, 10)

Yes.

### md:compare(le, 10, 10)

Yes.

### md:compare(le, 11, 10)

No.

### md:compare(le, 12, 10)

No.

### md:compare(le, 13, 10)

No.

### md:compare(le, 14, 10)

No.

### md:compare(le, 15, 10)

No.

### md:compare(le, 16, 10)

No.

### md:compare(le, 17, 10)

No.

### md:compare(le, 18, 10)

No.

### md:compare(le, 19, 10)

No.

### md:compare(le, 20, 10)

No.

### md:compare(le, 21, 10)

No.

### md:compare(le, 22, 10)

No.

### md:compare(le, 23, 10)

No.

### md:compare(le, 24, 10)

No.

### md:compare(le, 25, 10)

No.

### md:compare(le, 26, 10)

No.

### md:compare(le, 27, 10)

No.

### md:compare(le, 28, 10)

No.

### md:compare(le, 29, 10)

No.

### md:compare(le, 30, 10)

No.

### md:compare(le, 31, 10)

No.

### md:compare(le, 32, 10)

No.

### md:compare(le, 33, 10)

No.

### md:compare(le, 34, 10)

No.

### md:compare(le, 35, 10)

No.

### md:compare(le, 36, 10)

No.

### md:compare(le, 37, 10)

No.

### md:compare(le, 38, 10)

No.

### md:compare(le, 39, 10)

No.

### md:compare(le, 40, 10)

No.

### md:compare(le, 41, 10)

No.

### md:compare(le, 42, 10)

No.

### md:compare(le, 43, 10)

No.

### md:compare(le, 44, 10)

No.

### md:compare(le, 45, 10)

No.

### md:compare(le, 46, 10)

No.

### md:compare(le, 47, 10)

No.

### md:compare(le, 48, 10)

No.

### md:compare(le, 49, 10)

No.

### md:compare(le, 50, 10)

No.

### md:compare(le, 51, 10)

No.

### md:compare(le, 52, 10)

No.

### md:compare(le, 53, 10)

No.

### md:compare(le, 54, 10)

No.

### md:compare(le, 55, 10)

No.

### md:compare(le, 56, 10)

No.

### md:compare(le, 57, 10)

No.

### md:compare(le, 58, 10)

No.

### md:compare(le, 59, 10)

No.

### md:compare(le, 60, 10)

No.

### md:compare(le, 61, 10)

No.

### md:compare(le, 62, 10)

No.

### md:compare(le, 63, 10)

No.

### md:compare(le, 64, 10)

No.

### md:compare(le, 65, 10)

No.

### md:compare(le, 66, 10)

No.

### md:compare(le, 67, 10)

No.

### md:compare(le, 68, 10)

No.

### md:compare(le, 69, 10)

No.

### md:compare(le, 70, 10)

No.

### md:compare(le, 71, 10)

No.

### md:compare(le, 72, 10)

No.

### md:compare(le, 73, 10)

No.

### md:compare(le, 74, 10)

No.

### md:compare(le, 75, 10)

No.

### md:compare(le, 76, 10)

No.

### md:compare(le, 77, 10)

No.

### md:compare(le, 78, 10)

No.

### md:compare(le, 79, 10)

No.

### md:compare(le, 80, 10)

No.

### md:compare(le, 81, 10)

No.

### md:compare(le, 82, 10)

No.

### md:compare(le, 83, 10)

No.

### md:compare(le, 84, 10)

No.

### md:compare(le, 85, 10)

No.

### md:compare(le, 86, 10)

No.

### md:compare(le, 87, 10)

No.

### md:compare(le, 88, 10)

No.

### md:compare(le, 89, 10)

No.

### md:compare(le, 90, 10)

No.

### md:compare(le, 91, 10)

No.

### md:compare(le, 92, 10)

No.

### md:compare(le, 93, 10)

No.

### md:compare(le, 94, 10)

No.

### md:compare(le, 95, 10)

No.

### md:compare(le, 96, 10)

No.

### md:compare(le, 97, 10)

No.

### md:compare(le, 98, 10)

No.

### md:compare(le, 99, 10)

No.

### md:compare(le, 100, 10)

No.

### md:is(?I127, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?J127)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 100)

Yes.

### md:order(1, 100, ?K127)

- md:order(1, 100, "\<")

### md:srl\_compare(1, 100, ?L127)

- md:srl\_compare(1, 100, "\<")

### md:is(?M127, md:native(`mul(1, 1)`, \[1, 1\]))

- md:is(1, md:native(`mul(1, 1)`, \[1, 1\]))

### md:eval(md:native(`mul(1, 1)`, \[1, 1\]), ?N127)

- md:eval(md:native(`mul(1, 1)`, \[1, 1\]), 1)

### md:all\_native(\[1, 1\])

Yes.

### md:is(?I127, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?O127)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 100)

Yes.

### md:order(2, 100, ?P127)

- md:order(2, 100, "\<")

### md:srl\_compare(2, 100, ?Q127)

- md:srl\_compare(2, 100, "\<")

### md:is(?M127, md:native(`mul(1, 2)`, \[1, 2\]))

- md:is(2, md:native(`mul(1, 2)`, \[1, 2\]))

### md:eval(md:native(`mul(1, 2)`, \[1, 2\]), ?R127)

- md:eval(md:native(`mul(1, 2)`, \[1, 2\]), 2)

### md:all\_native(\[1, 2\])

Yes.

### md:is(?I127, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?S127)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 100)

Yes.

### md:order(3, 100, ?T127)

- md:order(3, 100, "\<")

### md:srl\_compare(3, 100, ?U127)

- md:srl\_compare(3, 100, "\<")

### md:is(?M127, md:native(`mul(2, 3)`, \[2, 3\]))

- md:is(6, md:native(`mul(2, 3)`, \[2, 3\]))

### md:eval(md:native(`mul(2, 3)`, \[2, 3\]), ?V127)

- md:eval(md:native(`mul(2, 3)`, \[2, 3\]), 6)

### md:all\_native(\[2, 3\])

Yes.

### md:is(?I127, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?W127)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 100)

Yes.

### md:order(4, 100, ?X127)

- md:order(4, 100, "\<")

### md:srl\_compare(4, 100, ?Y127)

- md:srl\_compare(4, 100, "\<")

### md:is(?M127, md:native(`mul(6, 4)`, \[6, 4\]))

- md:is(24, md:native(`mul(6, 4)`, \[6, 4\]))

### md:eval(md:native(`mul(6, 4)`, \[6, 4\]), ?Z127)

- md:eval(md:native(`mul(6, 4)`, \[6, 4\]), 24)

### md:all\_native(\[6, 4\])

Yes.

### md:is(?I127, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?A128)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 100)

Yes.

### md:order(5, 100, ?B128)

- md:order(5, 100, "\<")

### md:srl\_compare(5, 100, ?C128)

- md:srl\_compare(5, 100, "\<")

### md:is(?M127, md:native(`mul(24, 5)`, \[24, 5\]))

- md:is(120, md:native(`mul(24, 5)`, \[24, 5\]))

### md:eval(md:native(`mul(24, 5)`, \[24, 5\]), ?D128)

- md:eval(md:native(`mul(24, 5)`, \[24, 5\]), 120)

### md:all\_native(\[24, 5\])

Yes.

### md:is(?I127, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?E128)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 100)

Yes.

### md:order(6, 100, ?F128)

- md:order(6, 100, "\<")

### md:srl\_compare(6, 100, ?G128)

- md:srl\_compare(6, 100, "\<")

### md:is(?M127, md:native(`mul(120, 6)`, \[120, 6\]))

- md:is(720, md:native(`mul(120, 6)`, \[120, 6\]))

### md:eval(md:native(`mul(120, 6)`, \[120, 6\]), ?H128)

- md:eval(md:native(`mul(120, 6)`, \[120, 6\]), 720)

### md:all\_native(\[120, 6\])

Yes.

### md:is(?I127, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?I128)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:all\_native(\[6\])

Yes.

### md:compare(le, 7, 100)

Yes.

### md:order(7, 100, ?J128)

- md:order(7, 100, "\<")

### md:srl\_compare(7, 100, ?K128)

- md:srl\_compare(7, 100, "\<")

### md:is(?M127, md:native(`mul(720, 7)`, \[720, 7\]))

- md:is(5040, md:native(`mul(720, 7)`, \[720, 7\]))

### md:eval(md:native(`mul(720, 7)`, \[720, 7\]), ?L128)

- md:eval(md:native(`mul(720, 7)`, \[720, 7\]), 5040)

### md:all\_native(\[720, 7\])

Yes.

### md:is(?I127, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?M128)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:all\_native(\[7\])

Yes.

### md:compare(le, 8, 100)

Yes.

### md:order(8, 100, ?N128)

- md:order(8, 100, "\<")

### md:srl\_compare(8, 100, ?O128)

- md:srl\_compare(8, 100, "\<")

### md:is(?M127, md:native(`mul(5040, 8)`, \[5040, 8\]))

- md:is(40320, md:native(`mul(5040, 8)`, \[5040, 8\]))

### md:eval(md:native(`mul(5040, 8)`, \[5040, 8\]), ?P128)

- md:eval(md:native(`mul(5040, 8)`, \[5040, 8\]), 40320)

### md:all\_native(\[5040, 8\])

Yes.

### md:is(?I127, md:native(`add(8, 1)`, \[8\]))

- md:is(9, md:native(`add(8, 1)`, \[8\]))

### md:eval(md:native(`add(8, 1)`, \[8\]), ?Q128)

- md:eval(md:native(`add(8, 1)`, \[8\]), 9)

### md:all\_native(\[8\])

Yes.

### md:compare(le, 9, 100)

Yes.

### md:order(9, 100, ?R128)

- md:order(9, 100, "\<")

### md:srl\_compare(9, 100, ?S128)

- md:srl\_compare(9, 100, "\<")

### md:is(?M127, md:native(`mul(40320, 9)`, \[40320, 9\]))

- md:is(362880, md:native(`mul(40320, 9)`, \[40320, 9\]))

### md:eval(md:native(`mul(40320, 9)`, \[40320, 9\]), ?T128)

- md:eval(md:native(`mul(40320, 9)`, \[40320, 9\]), 362880)

### md:all\_native(\[40320, 9\])

Yes.

### md:is(?I127, md:native(`add(9, 1)`, \[9\]))

- md:is(10, md:native(`add(9, 1)`, \[9\]))

### md:eval(md:native(`add(9, 1)`, \[9\]), ?U128)

- md:eval(md:native(`add(9, 1)`, \[9\]), 10)

### md:all\_native(\[9\])

Yes.

### md:compare(le, 10, 100)

Yes.

### md:order(10, 100, ?V128)

- md:order(10, 100, "\<")

### md:srl\_compare(10, 100, ?W128)

- md:srl\_compare(10, 100, "\<")

### md:is(?M127, md:native(`mul(362880, 10)`, \[362880, 10\]))

- md:is(3628800, md:native(`mul(362880, 10)`, \[362880, 10\]))

### md:eval(md:native(`mul(362880, 10)`, \[362880, 10\]), ?X128)

- md:eval(md:native(`mul(362880, 10)`, \[362880, 10\]), 3628800)

### md:all\_native(\[362880, 10\])

Yes.

### md:is(?I127, md:native(`add(10, 1)`, \[10\]))

- md:is(11, md:native(`add(10, 1)`, \[10\]))

### md:eval(md:native(`add(10, 1)`, \[10\]), ?Y128)

- md:eval(md:native(`add(10, 1)`, \[10\]), 11)

### md:all\_native(\[10\])

Yes.

### md:compare(le, 11, 100)

Yes.

### md:order(11, 100, ?Z128)

- md:order(11, 100, "\<")

### md:srl\_compare(11, 100, ?A129)

- md:srl\_compare(11, 100, "\<")

### md:is(?M127, md:native(`mul(3628800, 11)`, \[3628800, 11\]))

- md:is(39916800, md:native(`mul(3628800, 11)`, \[3628800, 11\]))

### md:eval(md:native(`mul(3628800, 11)`, \[3628800, 11\]), ?B129)

- md:eval(md:native(`mul(3628800, 11)`, \[3628800, 11\]), 39916800)

### md:all\_native(\[3628800, 11\])

Yes.

### md:is(?I127, md:native(`add(11, 1)`, \[11\]))

- md:is(12, md:native(`add(11, 1)`, \[11\]))

### md:eval(md:native(`add(11, 1)`, \[11\]), ?C129)

- md:eval(md:native(`add(11, 1)`, \[11\]), 12)

### md:all\_native(\[11\])

Yes.

### md:compare(le, 12, 100)

Yes.

### md:order(12, 100, ?D129)

- md:order(12, 100, "\<")

### md:srl\_compare(12, 100, ?E129)

- md:srl\_compare(12, 100, "\<")

### md:is(?M127, md:native(`mul(39916800, 12)`, \[39916800, 12\]))

- md:is(479001600, md:native(`mul(39916800, 12)`, \[39916800, 12\]))

### md:eval(md:native(`mul(39916800, 12)`, \[39916800, 12\]), ?F129)

- md:eval(md:native(`mul(39916800, 12)`, \[39916800, 12\]), 479001600)

### md:all\_native(\[39916800, 12\])

Yes.

### md:is(?I127, md:native(`add(12, 1)`, \[12\]))

- md:is(13, md:native(`add(12, 1)`, \[12\]))

### md:eval(md:native(`add(12, 1)`, \[12\]), ?G129)

- md:eval(md:native(`add(12, 1)`, \[12\]), 13)

### md:all\_native(\[12\])

Yes.

### md:compare(le, 13, 100)

Yes.

### md:order(13, 100, ?H129)

- md:order(13, 100, "\<")

### md:srl\_compare(13, 100, ?I129)

- md:srl\_compare(13, 100, "\<")

### md:is(?M127, md:native(`mul(479001600, 13)`, \[479001600, 13\]))

- md:is(6227020800, md:native(`mul(479001600, 13)`, \[479001600, 13\]))

### md:eval(md:native(`mul(479001600, 13)`, \[479001600, 13\]), ?J129)

- md:eval(md:native(`mul(479001600, 13)`, \[479001600, 13\]), 6227020800)

### md:all\_native(\[479001600, 13\])

Yes.

### md:is(?I127, md:native(`add(13, 1)`, \[13\]))

- md:is(14, md:native(`add(13, 1)`, \[13\]))

### md:eval(md:native(`add(13, 1)`, \[13\]), ?K129)

- md:eval(md:native(`add(13, 1)`, \[13\]), 14)

### md:all\_native(\[13\])

Yes.

### md:compare(le, 14, 100)

Yes.

### md:order(14, 100, ?L129)

- md:order(14, 100, "\<")

### md:srl\_compare(14, 100, ?M129)

- md:srl\_compare(14, 100, "\<")

### md:number(6227020800)

Yes.

### md:is(?M127, md:native(`mul(6227020800, 14)`, \[6227020800, 14\]))

- md:is(87178291200, md:native(`mul(6227020800, 14)`, \[6227020800, 14\]))

### md:eval(md:native(`mul(6227020800, 14)`, \[6227020800, 14\]), ?N129)

- md:eval(md:native(`mul(6227020800, 14)`, \[6227020800, 14\]), 87178291200)

### md:all\_native(\[6227020800, 14\])

Yes.

### md:is(?I127, md:native(`add(14, 1)`, \[14\]))

- md:is(15, md:native(`add(14, 1)`, \[14\]))

### md:eval(md:native(`add(14, 1)`, \[14\]), ?O129)

- md:eval(md:native(`add(14, 1)`, \[14\]), 15)

### md:all\_native(\[14\])

Yes.

### md:compare(le, 15, 100)

Yes.

### md:order(15, 100, ?P129)

- md:order(15, 100, "\<")

### md:srl\_compare(15, 100, ?Q129)

- md:srl\_compare(15, 100, "\<")

### md:is(?M127, md:native(`mul(87178291200, 15)`, \[87178291200, 15\]))

- md:is(1307674368000, md:native(`mul(87178291200, 15)`, \[87178291200, 15\]))

### md:eval(md:native(`mul(87178291200, 15)`, \[87178291200, 15\]), ?R129)

- md:eval(md:native(`mul(87178291200, 15)`, \[87178291200, 15\]), 1307674368000)

### md:all\_native(\[87178291200, 15\])

Yes.

### md:is(?I127, md:native(`add(15, 1)`, \[15\]))

- md:is(16, md:native(`add(15, 1)`, \[15\]))

### md:eval(md:native(`add(15, 1)`, \[15\]), ?S129)

- md:eval(md:native(`add(15, 1)`, \[15\]), 16)

### md:all\_native(\[15\])

Yes.

### md:compare(le, 16, 100)

Yes.

### md:order(16, 100, ?T129)

- md:order(16, 100, "\<")

### md:srl\_compare(16, 100, ?U129)

- md:srl\_compare(16, 100, "\<")

### md:number(1307674368000)

Yes.

### md:is(?M127, md:native(`mul(1307674368000, 16)`, \[1307674368000, 16\]))

- md:is(20922789888000, md:native(`mul(1307674368000, 16)`, \[1307674368000, 16\]))

### md:eval(md:native(`mul(1307674368000, 16)`, \[1307674368000, 16\]), ?V129)

- md:eval(md:native(`mul(1307674368000, 16)`, \[1307674368000, 16\]), 20922789888000)

### md:all\_native(\[1307674368000, 16\])

Yes.

### md:is(?I127, md:native(`add(16, 1)`, \[16\]))

- md:is(17, md:native(`add(16, 1)`, \[16\]))

### md:eval(md:native(`add(16, 1)`, \[16\]), ?W129)

- md:eval(md:native(`add(16, 1)`, \[16\]), 17)

### md:all\_native(\[16\])

Yes.

### md:compare(le, 17, 100)

Yes.

### md:order(17, 100, ?X129)

- md:order(17, 100, "\<")

### md:srl\_compare(17, 100, ?Y129)

- md:srl\_compare(17, 100, "\<")

### md:number(20922789888000)

Yes.

### md:is(?M127, md:native(`mul(20922789888000, 17)`, \[20922789888000, 17\]))

- md:is(355687428096000, md:native(`mul(20922789888000, 17)`, \[20922789888000, 17\]))

### md:eval(md:native(`mul(20922789888000, 17)`, \[20922789888000, 17\]), ?Z129)

- md:eval(md:native(`mul(20922789888000, 17)`, \[20922789888000, 17\]), 355687428096000)

### md:all\_native(\[20922789888000, 17\])

Yes.

### md:is(?I127, md:native(`add(17, 1)`, \[17\]))

- md:is(18, md:native(`add(17, 1)`, \[17\]))

### md:eval(md:native(`add(17, 1)`, \[17\]), ?A130)

- md:eval(md:native(`add(17, 1)`, \[17\]), 18)

### md:all\_native(\[17\])

Yes.

### md:compare(le, 18, 100)

Yes.

### md:order(18, 100, ?B130)

- md:order(18, 100, "\<")

### md:srl\_compare(18, 100, ?C130)

- md:srl\_compare(18, 100, "\<")

### md:number(355687428096000)

Yes.

### md:is(?M127, md:native(`mul(355687428096000, 18)`, \[355687428096000, 18\]))

- md:is(6402373705728000, md:native(`mul(355687428096000, 18)`, \[355687428096000, 18\]))

### md:eval(md:native(`mul(355687428096000, 18)`, \[355687428096000, 18\]), ?D130)

- md:eval(md:native(`mul(355687428096000, 18)`, \[355687428096000, 18\]), 6402373705728000)

### md:all\_native(\[355687428096000, 18\])

Yes.

### md:is(?I127, md:native(`add(18, 1)`, \[18\]))

- md:is(19, md:native(`add(18, 1)`, \[18\]))

### md:eval(md:native(`add(18, 1)`, \[18\]), ?E130)

- md:eval(md:native(`add(18, 1)`, \[18\]), 19)

### md:all\_native(\[18\])

Yes.

### md:compare(le, 19, 100)

Yes.

### md:order(19, 100, ?F130)

- md:order(19, 100, "\<")

### md:srl\_compare(19, 100, ?G130)

- md:srl\_compare(19, 100, "\<")

### md:number(6402373705728000)

Yes.

### md:is(?M127, md:native(`mul(6402373705728000, 19)`, \[6402373705728000, 19\]))

- md:is(121645100408832000, md:native(`mul(6402373705728000, 19)`, \[6402373705728000, 19\]))

### md:eval(md:native(`mul(6402373705728000, 19)`, \[6402373705728000, 19\]), ?H130)

- md:eval(md:native(`mul(6402373705728000, 19)`, \[6402373705728000, 19\]), 121645100408832000)

### md:all\_native(\[6402373705728000, 19\])

Yes.

### md:is(?I127, md:native(`add(19, 1)`, \[19\]))

- md:is(20, md:native(`add(19, 1)`, \[19\]))

### md:eval(md:native(`add(19, 1)`, \[19\]), ?I130)

- md:eval(md:native(`add(19, 1)`, \[19\]), 20)

### md:all\_native(\[19\])

Yes.

### md:compare(le, 20, 100)

Yes.

### md:order(20, 100, ?J130)

- md:order(20, 100, "\<")

### md:srl\_compare(20, 100, ?K130)

- md:srl\_compare(20, 100, "\<")

### md:number(121645100408832000)

Yes.

### md:is(?M127, md:native(`mul(121645100408832000, 20)`, \[121645100408832000, 20\]))

- md:is(2432902008176640000, md:native(`mul(121645100408832000, 20)`, \[121645100408832000, 20\]))

### md:eval(md:native(`mul(121645100408832000, 20)`, \[121645100408832000, 20\]), ?L130)

- md:eval(md:native(`mul(121645100408832000, 20)`, \[121645100408832000, 20\]), 2432902008176640000)

### md:all\_native(\[121645100408832000, 20\])

Yes.

### md:is(?I127, md:native(`add(20, 1)`, \[20\]))

- md:is(21, md:native(`add(20, 1)`, \[20\]))

### md:eval(md:native(`add(20, 1)`, \[20\]), ?M130)

- md:eval(md:native(`add(20, 1)`, \[20\]), 21)

### md:all\_native(\[20\])

Yes.

### md:compare(le, 21, 100)

Yes.

### md:order(21, 100, ?N130)

- md:order(21, 100, "\<")

### md:srl\_compare(21, 100, ?O130)

- md:srl\_compare(21, 100, "\<")

### md:number(2432902008176640000)

Yes.

### md:is(?M127, md:native(`mul(2432902008176640000, 21)`, \[2432902008176640000, 21\]))

- md:is(51090942171709440000, md:native(`mul(2432902008176640000, 21)`, \[2432902008176640000, 21\]))

### md:eval(md:native(`mul(2432902008176640000, 21)`, \[2432902008176640000, 21\]), ?P130)

- md:eval(md:native(`mul(2432902008176640000, 21)`, \[2432902008176640000, 21\]), 51090942171709440000)

### md:all\_native(\[2432902008176640000, 21\])

Yes.

### md:is(?I127, md:native(`add(21, 1)`, \[21\]))

- md:is(22, md:native(`add(21, 1)`, \[21\]))

### md:eval(md:native(`add(21, 1)`, \[21\]), ?Q130)

- md:eval(md:native(`add(21, 1)`, \[21\]), 22)

### md:all\_native(\[21\])

Yes.

### md:compare(le, 22, 100)

Yes.

### md:order(22, 100, ?R130)

- md:order(22, 100, "\<")

### md:srl\_compare(22, 100, ?S130)

- md:srl\_compare(22, 100, "\<")

### md:number(51090942171709440000)

Yes.

### md:is(?M127, md:native(`mul(51090942171709440000, 22)`, \[51090942171709440000, 22\]))

- md:is(1124000727777607680000, md:native(`mul(51090942171709440000, 22)`, \[51090942171709440000, 22\]))

### md:eval(md:native(`mul(51090942171709440000, 22)`, \[51090942171709440000, 22\]), ?T130)

- md:eval(md:native(`mul(51090942171709440000, 22)`, \[51090942171709440000, 22\]), 1124000727777607680000)

### md:all\_native(\[51090942171709440000, 22\])

Yes.

### md:is(?I127, md:native(`add(22, 1)`, \[22\]))

- md:is(23, md:native(`add(22, 1)`, \[22\]))

### md:eval(md:native(`add(22, 1)`, \[22\]), ?U130)

- md:eval(md:native(`add(22, 1)`, \[22\]), 23)

### md:all\_native(\[22\])

Yes.

### md:compare(le, 23, 100)

Yes.

### md:order(23, 100, ?V130)

- md:order(23, 100, "\<")

### md:srl\_compare(23, 100, ?W130)

- md:srl\_compare(23, 100, "\<")

### md:is(?M127, md:native(`mul(1124000727777607680000, 23)`, \[1124000727777607680000, 23\]))

- md:is(25852016738884976640000, md:native(`mul(1124000727777607680000, 23)`, \[1124000727777607680000, 23\]))

### md:eval(md:native(`mul(1124000727777607680000, 23)`, \[1124000727777607680000, 23\]), ?X130)

- md:eval(md:native(`mul(1124000727777607680000, 23)`, \[1124000727777607680000, 23\]), 25852016738884976640000)

### md:all\_native(\[1124000727777607680000, 23\])

Yes.

### md:is(?I127, md:native(`add(23, 1)`, \[23\]))

- md:is(24, md:native(`add(23, 1)`, \[23\]))

### md:eval(md:native(`add(23, 1)`, \[23\]), ?Y130)

- md:eval(md:native(`add(23, 1)`, \[23\]), 24)

### md:all\_native(\[23\])

Yes.

### md:compare(le, 24, 100)

Yes.

### md:order(24, 100, ?Z130)

- md:order(24, 100, "\<")

### md:srl\_compare(24, 100, ?A131)

- md:srl\_compare(24, 100, "\<")

### md:number(25852016738884976640000)

Yes.

### md:is(?M127, md:native(`mul(25852016738884976640000, 24)`, \[25852016738884976640000, 24\]))

- md:is(620448401733239439360000, md:native(`mul(25852016738884976640000, 24)`, \[25852016738884976640000, 24\]))

### md:eval(md:native(`mul(25852016738884976640000, 24)`, \[25852016738884976640000, 24\]), ?B131)

- md:eval(md:native(`mul(25852016738884976640000, 24)`, \[25852016738884976640000, 24\]), 620448401733239439360000)

### md:all\_native(\[25852016738884976640000, 24\])

Yes.

### md:is(?I127, md:native(`add(24, 1)`, \[24\]))

- md:is(25, md:native(`add(24, 1)`, \[24\]))

### md:eval(md:native(`add(24, 1)`, \[24\]), ?C131)

- md:eval(md:native(`add(24, 1)`, \[24\]), 25)

### md:all\_native(\[24\])

Yes.

### md:compare(le, 25, 100)

Yes.

### md:order(25, 100, ?D131)

- md:order(25, 100, "\<")

### md:srl\_compare(25, 100, ?E131)

- md:srl\_compare(25, 100, "\<")

### md:is(?M127, md:native(`mul(620448401733239439360000, 25)`, \[620448401733239439360000, 25\]))

- md:is(15511210043330985984000000, md:native(`mul(620448401733239439360000, 25)`, \[620448401733239439360000, 25\]))

### md:eval(md:native(`mul(620448401733239439360000, 25)`, \[620448401733239439360000, 25\]), ?F131)

- md:eval(md:native(`mul(620448401733239439360000, 25)`, \[620448401733239439360000, 25\]), 15511210043330985984000000)

### md:all\_native(\[620448401733239439360000, 25\])

Yes.

### md:is(?I127, md:native(`add(25, 1)`, \[25\]))

- md:is(26, md:native(`add(25, 1)`, \[25\]))

### md:eval(md:native(`add(25, 1)`, \[25\]), ?G131)

- md:eval(md:native(`add(25, 1)`, \[25\]), 26)

### md:all\_native(\[25\])

Yes.

### md:compare(le, 26, 100)

Yes.

### md:order(26, 100, ?H131)

- md:order(26, 100, "\<")

### md:srl\_compare(26, 100, ?I131)

- md:srl\_compare(26, 100, "\<")

### md:number(15511210043330985984000000)

Yes.

### md:is(?M127, md:native(`mul(15511210043330985984000000, 26)`, \[15511210043330985984000000, 26\]))

- md:is(403291461126605635584000000, md:native(`mul(15511210043330985984000000, 26)`, \[15511210043330985984000000, 26\]))

### md:eval(md:native(`mul(15511210043330985984000000, 26)`, \[15511210043330985984000000, 26\]), ?J131)

- md:eval(md:native(`mul(15511210043330985984000000, 26)`, \[15511210043330985984000000, 26\]), 403291461126605635584000000)

### md:all\_native(\[15511210043330985984000000, 26\])

Yes.

### md:is(?I127, md:native(`add(26, 1)`, \[26\]))

- md:is(27, md:native(`add(26, 1)`, \[26\]))

### md:eval(md:native(`add(26, 1)`, \[26\]), ?K131)

- md:eval(md:native(`add(26, 1)`, \[26\]), 27)

### md:all\_native(\[26\])

Yes.

### md:compare(le, 27, 100)

Yes.

### md:order(27, 100, ?L131)

- md:order(27, 100, "\<")

### md:srl\_compare(27, 100, ?M131)

- md:srl\_compare(27, 100, "\<")

### md:number(403291461126605635584000000)

Yes.

### md:is(?M127, md:native(`mul(403291461126605635584000000, 27)`, \[403291461126605635584000000, 27\]))

- md:is(10888869450418352160768000000, md:native(`mul(403291461126605635584000000, 27)`, \[403291461126605635584000000, 27\]))

### md:eval(md:native(`mul(403291461126605635584000000, 27)`, \[403291461126605635584000000, 27\]), ?N131)

- md:eval(md:native(`mul(403291461126605635584000000, 27)`, \[403291461126605635584000000, 27\]), 10888869450418352160768000000)

### md:all\_native(\[403291461126605635584000000, 27\])

Yes.

### md:is(?I127, md:native(`add(27, 1)`, \[27\]))

- md:is(28, md:native(`add(27, 1)`, \[27\]))

### md:eval(md:native(`add(27, 1)`, \[27\]), ?O131)

- md:eval(md:native(`add(27, 1)`, \[27\]), 28)

### md:all\_native(\[27\])

Yes.

### md:compare(le, 28, 100)

Yes.

### md:order(28, 100, ?P131)

- md:order(28, 100, "\<")

### md:srl\_compare(28, 100, ?Q131)

- md:srl\_compare(28, 100, "\<")

### md:number(10888869450418352160768000000)

Yes.

### md:is(?M127, md:native(`mul(10888869450418352160768000000, 28)`, \[10888869450418352160768000000, 28\]))

- md:is(304888344611713860501504000000, md:native(`mul(10888869450418352160768000000, 28)`, \[10888869450418352160768000000, 28\]))

### md:eval(md:native(`mul(10888869450418352160768000000, 28)`, \[10888869450418352160768000000, 28\]), ?R131)

- md:eval(md:native(`mul(10888869450418352160768000000, 28)`, \[10888869450418352160768000000, 28\]), 304888344611713860501504000000)

### md:all\_native(\[10888869450418352160768000000, 28\])

Yes.

### md:is(?I127, md:native(`add(28, 1)`, \[28\]))

- md:is(29, md:native(`add(28, 1)`, \[28\]))

### md:eval(md:native(`add(28, 1)`, \[28\]), ?S131)

- md:eval(md:native(`add(28, 1)`, \[28\]), 29)

### md:all\_native(\[28\])

Yes.

### md:compare(le, 29, 100)

Yes.

### md:order(29, 100, ?T131)

- md:order(29, 100, "\<")

### md:srl\_compare(29, 100, ?U131)

- md:srl\_compare(29, 100, "\<")

### md:number(304888344611713860501504000000)

Yes.

### md:is(?M127, md:native(`mul(304888344611713860501504000000, 29)`, \[304888344611713860501504000000, 29\]))

- md:is(8841761993739701954543616000000, md:native(`mul(304888344611713860501504000000, 29)`, \[304888344611713860501504000000, 29\]))

### md:eval(md:native(`mul(304888344611713860501504000000, 29)`, \[304888344611713860501504000000, 29\]), ?V131)

- md:eval(md:native(`mul(304888344611713860501504000000, 29)`, \[304888344611713860501504000000, 29\]), 8841761993739701954543616000000)

### md:all\_native(\[304888344611713860501504000000, 29\])

Yes.

### md:is(?I127, md:native(`add(29, 1)`, \[29\]))

- md:is(30, md:native(`add(29, 1)`, \[29\]))

### md:eval(md:native(`add(29, 1)`, \[29\]), ?W131)

- md:eval(md:native(`add(29, 1)`, \[29\]), 30)

### md:all\_native(\[29\])

Yes.

### md:compare(le, 30, 100)

Yes.

### md:order(30, 100, ?X131)

- md:order(30, 100, "\<")

### md:srl\_compare(30, 100, ?Y131)

- md:srl\_compare(30, 100, "\<")

### md:number(8841761993739701954543616000000)

Yes.

### md:is(?M127, md:native(`mul(8841761993739701954543616000000, 30)`, \[8841761993739701954543616000000, 30\]))

- md:is(265252859812191058636308480000000, md:native(`mul(8841761993739701954543616000000, 30)`, \[8841761993739701954543616000000, 30\]))

### md:eval(md:native(`mul(8841761993739701954543616000000, 30)`, \[8841761993739701954543616000000, 30\]), ?Z131)

- md:eval(md:native(`mul(8841761993739701954543616000000, 30)`, \[8841761993739701954543616000000, 30\]), 265252859812191058636308480000000)

### md:all\_native(\[8841761993739701954543616000000, 30\])

Yes.

### md:is(?I127, md:native(`add(30, 1)`, \[30\]))

- md:is(31, md:native(`add(30, 1)`, \[30\]))

### md:eval(md:native(`add(30, 1)`, \[30\]), ?A132)

- md:eval(md:native(`add(30, 1)`, \[30\]), 31)

### md:all\_native(\[30\])

Yes.

### md:compare(le, 31, 100)

Yes.

### md:order(31, 100, ?B132)

- md:order(31, 100, "\<")

### md:srl\_compare(31, 100, ?C132)

- md:srl\_compare(31, 100, "\<")

### md:number(265252859812191058636308480000000)

Yes.

### md:is(?M127, md:native(`mul(265252859812191058636308480000000, 31)`, \[265252859812191058636308480000000, 31\]))

- md:is(8222838654177922817725562880000000, md:native(`mul(265252859812191058636308480000000, 31)`, \[265252859812191058636308480000000, 31\]))

### md:eval(md:native(`mul(265252859812191058636308480000000, 31)`, \[265252859812191058636308480000000, 31\]), ?D132)

- md:eval(md:native(`mul(265252859812191058636308480000000, 31)`, \[265252859812191058636308480000000, 31\]), 8222838654177922817725562880000000)

### md:all\_native(\[265252859812191058636308480000000, 31\])

Yes.

### md:is(?I127, md:native(`add(31, 1)`, \[31\]))

- md:is(32, md:native(`add(31, 1)`, \[31\]))

### md:eval(md:native(`add(31, 1)`, \[31\]), ?E132)

- md:eval(md:native(`add(31, 1)`, \[31\]), 32)

### md:all\_native(\[31\])

Yes.

### md:compare(le, 32, 100)

Yes.

### md:order(32, 100, ?F132)

- md:order(32, 100, "\<")

### md:srl\_compare(32, 100, ?G132)

- md:srl\_compare(32, 100, "\<")

### md:number(8222838654177922817725562880000000)

Yes.

### md:is(?M127, md:native(`mul(8222838654177922817725562880000000, 32)`, \[8222838654177922817725562880000000, 32\]))

- md:is(263130836933693530167218012160000000, md:native(`mul(8222838654177922817725562880000000, 32)`, \[8222838654177922817725562880000000, 32\]))

### md:eval(md:native(`mul(8222838654177922817725562880000000, 32)`, \[8222838654177922817725562880000000, 32\]), ?H132)

- md:eval(md:native(`mul(8222838654177922817725562880000000, 32)`, \[8222838654177922817725562880000000, 32\]), 263130836933693530167218012160000000)

### md:all\_native(\[8222838654177922817725562880000000, 32\])

Yes.

### md:is(?I127, md:native(`add(32, 1)`, \[32\]))

- md:is(33, md:native(`add(32, 1)`, \[32\]))

### md:eval(md:native(`add(32, 1)`, \[32\]), ?I132)

- md:eval(md:native(`add(32, 1)`, \[32\]), 33)

### md:all\_native(\[32\])

Yes.

### md:compare(le, 33, 100)

Yes.

### md:order(33, 100, ?J132)

- md:order(33, 100, "\<")

### md:srl\_compare(33, 100, ?K132)

- md:srl\_compare(33, 100, "\<")

### md:number(263130836933693530167218012160000000)

Yes.

### md:is(?M127, md:native(`mul(263130836933693530167218012160000000, 33)`, \[263130836933693530167218012160000000, 33\]))

- md:is(8683317618811886495518194401280000000, md:native(`mul(263130836933693530167218012160000000, 33)`, \[263130836933693530167218012160000000, 33\]))

### md:eval(md:native(`mul(263130836933693530167218012160000000, 33)`, \[263130836933693530167218012160000000, 33\]), ?L132)

- md:eval(md:native(`mul(263130836933693530167218012160000000, 33)`, \[263130836933693530167218012160000000, 33\]), 8683317618811886495518194401280000000)

### md:all\_native(\[263130836933693530167218012160000000, 33\])

Yes.

### md:is(?I127, md:native(`add(33, 1)`, \[33\]))

- md:is(34, md:native(`add(33, 1)`, \[33\]))

### md:eval(md:native(`add(33, 1)`, \[33\]), ?M132)

- md:eval(md:native(`add(33, 1)`, \[33\]), 34)

### md:all\_native(\[33\])

Yes.

### md:compare(le, 34, 100)

Yes.

### md:order(34, 100, ?N132)

- md:order(34, 100, "\<")

### md:srl\_compare(34, 100, ?O132)

- md:srl\_compare(34, 100, "\<")

### md:number(8683317618811886495518194401280000000)

Yes.

### md:is(?M127, md:native(`mul(8683317618811886495518194401280000000, 34)`, \[8683317618811886495518194401280000000, 34\]))

- md:is(295232799039604140847618609643520000000, md:native(`mul(8683317618811886495518194401280000000, 34)`, \[8683317618811886495518194401280000000, 34\]))

### md:eval(md:native(`mul(8683317618811886495518194401280000000, 34)`, \[8683317618811886495518194401280000000, 34\]), ?P132)

- md:eval(md:native(`mul(8683317618811886495518194401280000000, 34)`, \[8683317618811886495518194401280000000, 34\]), 295232799039604140847618609643520000000)

### md:all\_native(\[8683317618811886495518194401280000000, 34\])

Yes.

### md:is(?I127, md:native(`add(34, 1)`, \[34\]))

- md:is(35, md:native(`add(34, 1)`, \[34\]))

### md:eval(md:native(`add(34, 1)`, \[34\]), ?Q132)

- md:eval(md:native(`add(34, 1)`, \[34\]), 35)

### md:all\_native(\[34\])

Yes.

### md:compare(le, 35, 100)

Yes.

### md:order(35, 100, ?R132)

- md:order(35, 100, "\<")

### md:srl\_compare(35, 100, ?S132)

- md:srl\_compare(35, 100, "\<")

### md:number(295232799039604140847618609643520000000)

Yes.

### md:is(?M127, md:native(`mul(295232799039604140847618609643520000000, 35)`, \[295232799039604140847618609643520000000, 35\]))

- md:is(10333147966386144929666651337523200000000, md:native(`mul(295232799039604140847618609643520000000, 35)`, \[295232799039604140847618609643520000000, 35\]))

### md:eval(md:native(`mul(295232799039604140847618609643520000000, 35)`, \[295232799039604140847618609643520000000, 35\]), ?T132)

- md:eval(md:native(`mul(295232799039604140847618609643520000000, 35)`, \[295232799039604140847618609643520000000, 35\]), 10333147966386144929666651337523200000000)

### md:all\_native(\[295232799039604140847618609643520000000, 35\])

Yes.

### md:is(?I127, md:native(`add(35, 1)`, \[35\]))

- md:is(36, md:native(`add(35, 1)`, \[35\]))

### md:eval(md:native(`add(35, 1)`, \[35\]), ?U132)

- md:eval(md:native(`add(35, 1)`, \[35\]), 36)

### md:all\_native(\[35\])

Yes.

### md:compare(le, 36, 100)

Yes.

### md:order(36, 100, ?V132)

- md:order(36, 100, "\<")

### md:srl\_compare(36, 100, ?W132)

- md:srl\_compare(36, 100, "\<")

### md:number(10333147966386144929666651337523200000000)

Yes.

### md:is(?M127, md:native(`mul(10333147966386144929666651337523200000000, 36)`, \[10333147966386144929666651337523200000000, 36\]))

- md:is(371993326789901217467999448150835200000000, md:native(`mul(10333147966386144929666651337523200000000, 36)`, \[10333147966386144929666651337523200000000, 36\]))

### md:eval(md:native(`mul(10333147966386144929666651337523200000000, 36)`, \[10333147966386144929666651337523200000000, 36\]), ?X132)

- md:eval(md:native(`mul(10333147966386144929666651337523200000000, 36)`, \[10333147966386144929666651337523200000000, 36\]), 371993326789901217467999448150835200000000)

### md:all\_native(\[10333147966386144929666651337523200000000, 36\])

Yes.

### md:is(?I127, md:native(`add(36, 1)`, \[36\]))

- md:is(37, md:native(`add(36, 1)`, \[36\]))

### md:eval(md:native(`add(36, 1)`, \[36\]), ?Y132)

- md:eval(md:native(`add(36, 1)`, \[36\]), 37)

### md:all\_native(\[36\])

Yes.

### md:compare(le, 37, 100)

Yes.

### md:order(37, 100, ?Z132)

- md:order(37, 100, "\<")

### md:srl\_compare(37, 100, ?A133)

- md:srl\_compare(37, 100, "\<")

### md:number(371993326789901217467999448150835200000000)

Yes.

### md:is(?M127, md:native(`mul(371993326789901217467999448150835200000000, 37)`, \[371993326789901217467999448150835200000000, 37\]))

- md:is(13763753091226345046315979581580902400000000, md:native(`mul(371993326789901217467999448150835200000000, 37)`, \[371993326789901217467999448150835200000000, 37\]))

### md:eval(md:native(`mul(371993326789901217467999448150835200000000, 37)`, \[371993326789901217467999448150835200000000, 37\]), ?B133)

- md:eval(md:native(`mul(371993326789901217467999448150835200000000, 37)`, \[371993326789901217467999448150835200000000, 37\]), 13763753091226345046315979581580902400000000)

### md:all\_native(\[371993326789901217467999448150835200000000, 37\])

Yes.

### md:is(?I127, md:native(`add(37, 1)`, \[37\]))

- md:is(38, md:native(`add(37, 1)`, \[37\]))

### md:eval(md:native(`add(37, 1)`, \[37\]), ?C133)

- md:eval(md:native(`add(37, 1)`, \[37\]), 38)

### md:all\_native(\[37\])

Yes.

### md:compare(le, 38, 100)

Yes.

### md:order(38, 100, ?D133)

- md:order(38, 100, "\<")

### md:srl\_compare(38, 100, ?E133)

- md:srl\_compare(38, 100, "\<")

### md:number(13763753091226345046315979581580902400000000)

Yes.

### md:is(?M127, md:native(`mul(13763753091226345046315979581580902400000000, 38)`, \[13763753091226345046315979581580902400000000, 38\]))

- md:is(523022617466601111760007224100074291200000000, md:native(`mul(13763753091226345046315979581580902400000000, 38)`, \[13763753091226345046315979581580902400000000, 38\]))

### md:eval(md:native(`mul(13763753091226345046315979581580902400000000, 38)`, \[13763753091226345046315979581580902400000000, 38\]), ?F133)

- md:eval(md:native(`mul(13763753091226345046315979581580902400000000, 38)`, \[13763753091226345046315979581580902400000000, 38\]), 523022617466601111760007224100074291200000000)

### md:all\_native(\[13763753091226345046315979581580902400000000, 38\])

Yes.

### md:is(?I127, md:native(`add(38, 1)`, \[38\]))

- md:is(39, md:native(`add(38, 1)`, \[38\]))

### md:eval(md:native(`add(38, 1)`, \[38\]), ?G133)

- md:eval(md:native(`add(38, 1)`, \[38\]), 39)

### md:all\_native(\[38\])

Yes.

### md:compare(le, 39, 100)

Yes.

### md:order(39, 100, ?H133)

- md:order(39, 100, "\<")

### md:srl\_compare(39, 100, ?I133)

- md:srl\_compare(39, 100, "\<")

### md:number(523022617466601111760007224100074291200000000)

Yes.

### md:is(?M127, md:native(`mul(523022617466601111760007224100074291200000000, 39)`, \[523022617466601111760007224100074291200000000, 39\]))

- md:is(20397882081197443358640281739902897356800000000, md:native(`mul(523022617466601111760007224100074291200000000, 39)`, \[523022617466601111760007224100074291200000000, 39\]))

### md:eval(md:native(`mul(523022617466601111760007224100074291200000000, 39)`, \[523022617466601111760007224100074291200000000, 39\]), ?J133)

- md:eval(md:native(`mul(523022617466601111760007224100074291200000000, 39)`, \[523022617466601111760007224100074291200000000, 39\]), 20397882081197443358640281739902897356800000000)

### md:all\_native(\[523022617466601111760007224100074291200000000, 39\])

Yes.

### md:is(?I127, md:native(`add(39, 1)`, \[39\]))

- md:is(40, md:native(`add(39, 1)`, \[39\]))

### md:eval(md:native(`add(39, 1)`, \[39\]), ?K133)

- md:eval(md:native(`add(39, 1)`, \[39\]), 40)

### md:all\_native(\[39\])

Yes.

### md:compare(le, 40, 100)

Yes.

### md:order(40, 100, ?L133)

- md:order(40, 100, "\<")

### md:srl\_compare(40, 100, ?M133)

- md:srl\_compare(40, 100, "\<")

### md:number(20397882081197443358640281739902897356800000000)

Yes.

### md:is(?M127, md:native(`mul(20397882081197443358640281739902897356800000000, 40)`, \[20397882081197443358640281739902897356800000000, 40\]))

- md:is(815915283247897734345611269596115894272000000000, md:native(`mul(20397882081197443358640281739902897356800000000, 40)`, \[20397882081197443358640281739902897356800000000, 40\]))

### md:eval(md:native(`mul(20397882081197443358640281739902897356800000000, 40)`, \[20397882081197443358640281739902897356800000000, 40\]), ?N133)

- md:eval(md:native(`mul(20397882081197443358640281739902897356800000000, 40)`, \[20397882081197443358640281739902897356800000000, 40\]), 815915283247897734345611269596115894272000000000)

### md:all\_native(\[20397882081197443358640281739902897356800000000, 40\])

Yes.

### md:is(?I127, md:native(`add(40, 1)`, \[40\]))

- md:is(41, md:native(`add(40, 1)`, \[40\]))

### md:eval(md:native(`add(40, 1)`, \[40\]), ?O133)

- md:eval(md:native(`add(40, 1)`, \[40\]), 41)

### md:all\_native(\[40\])

Yes.

### md:compare(le, 41, 100)

Yes.

### md:order(41, 100, ?P133)

- md:order(41, 100, "\<")

### md:srl\_compare(41, 100, ?Q133)

- md:srl\_compare(41, 100, "\<")

### md:number(815915283247897734345611269596115894272000000000)

Yes.

### md:is(?M127, md:native(`mul(815915283247897734345611269596115894272000000000, 41)`, \[815915283247897734345611269596115894272000000000, 41\]))

- md:is(33452526613163807108170062053440751665152000000000, md:native(`mul(815915283247897734345611269596115894272000000000, 41)`, \[815915283247897734345611269596115894272000000000, 41\]))

### md:eval(md:native(`mul(815915283247897734345611269596115894272000000000, 41)`, \[815915283247897734345611269596115894272000000000, 41\]), ?R133)

- md:eval(md:native(`mul(815915283247897734345611269596115894272000000000, 41)`, \[815915283247897734345611269596115894272000000000, 41\]), 33452526613163807108170062053440751665152000000000)

### md:all\_native(\[815915283247897734345611269596115894272000000000, 41\])

Yes.

### md:is(?I127, md:native(`add(41, 1)`, \[41\]))

- md:is(42, md:native(`add(41, 1)`, \[41\]))

### md:eval(md:native(`add(41, 1)`, \[41\]), ?S133)

- md:eval(md:native(`add(41, 1)`, \[41\]), 42)

### md:all\_native(\[41\])

Yes.

### md:compare(le, 42, 100)

Yes.

### md:order(42, 100, ?T133)

- md:order(42, 100, "\<")

### md:srl\_compare(42, 100, ?U133)

- md:srl\_compare(42, 100, "\<")

### md:number(33452526613163807108170062053440751665152000000000)

Yes.

### md:is(?M127, md:native(`mul(33452526613163807108170062053440751665152000000000, 42)`, \[33452526613163807108170062053440751665152000000000, 42\]))

- md:is(1405006117752879898543142606244511569936384000000000, md:native(`mul(33452526613163807108170062053440751665152000000000, 42)`, \[33452526613163807108170062053440751665152000000000, 42\]))

### md:eval(md:native(`mul(33452526613163807108170062053440751665152000000000, 42)`, \[33452526613163807108170062053440751665152000000000, 42\]), ?V133)

- md:eval(md:native(`mul(33452526613163807108170062053440751665152000000000, 42)`, \[33452526613163807108170062053440751665152000000000, 42\]), 1405006117752879898543142606244511569936384000000000)

### md:all\_native(\[33452526613163807108170062053440751665152000000000, 42\])

Yes.

### md:is(?I127, md:native(`add(42, 1)`, \[42\]))

- md:is(43, md:native(`add(42, 1)`, \[42\]))

### md:eval(md:native(`add(42, 1)`, \[42\]), ?W133)

- md:eval(md:native(`add(42, 1)`, \[42\]), 43)

### md:all\_native(\[42\])

Yes.

### md:compare(le, 43, 100)

Yes.

### md:order(43, 100, ?X133)

- md:order(43, 100, "\<")

### md:srl\_compare(43, 100, ?Y133)

- md:srl\_compare(43, 100, "\<")

### md:number(1405006117752879898543142606244511569936384000000000)

Yes.

### md:is(?M127, md:native(`mul(1405006117752879898543142606244511569936384000000000, 43)`, \[1405006117752879898543142606244511569936384000000000, 43\]))

- md:is(60415263063373835637355132068513997507264512000000000, md:native(`mul(1405006117752879898543142606244511569936384000000000, 43)`, \[1405006117752879898543142606244511569936384000000000, 43\]))

### md:eval(md:native(`mul(1405006117752879898543142606244511569936384000000000, 43)`, \[1405006117752879898543142606244511569936384000000000, 43\]), ?Z133)

- md:eval(md:native(`mul(1405006117752879898543142606244511569936384000000000, 43)`, \[1405006117752879898543142606244511569936384000000000, 43\]), 60415263063373835637355132068513997507264512000000000)

### md:all\_native(\[1405006117752879898543142606244511569936384000000000, 43\])

Yes.

### md:is(?I127, md:native(`add(43, 1)`, \[43\]))

- md:is(44, md:native(`add(43, 1)`, \[43\]))

### md:eval(md:native(`add(43, 1)`, \[43\]), ?A134)

- md:eval(md:native(`add(43, 1)`, \[43\]), 44)

### md:all\_native(\[43\])

Yes.

### md:compare(le, 44, 100)

Yes.

### md:order(44, 100, ?B134)

- md:order(44, 100, "\<")

### md:srl\_compare(44, 100, ?C134)

- md:srl\_compare(44, 100, "\<")

### md:number(60415263063373835637355132068513997507264512000000000)

Yes.

### md:is(?M127, md:native(`mul(60415263063373835637355132068513997507264512000000000, 44)`, \[60415263063373835637355132068513997507264512000000000, 44\]))

- md:is(2658271574788448768043625811014615890319638528000000000, md:native(`mul(60415263063373835637355132068513997507264512000000000, 44)`, \[60415263063373835637355132068513997507264512000000000, 44\]))

### md:eval(md:native(`mul(60415263063373835637355132068513997507264512000000000, 44)`, \[60415263063373835637355132068513997507264512000000000, 44\]), ?D134)

- md:eval(md:native(`mul(60415263063373835637355132068513997507264512000000000, 44)`, \[60415263063373835637355132068513997507264512000000000, 44\]), 2658271574788448768043625811014615890319638528000000000)

### md:all\_native(\[60415263063373835637355132068513997507264512000000000, 44\])

Yes.

### md:is(?I127, md:native(`add(44, 1)`, \[44\]))

- md:is(45, md:native(`add(44, 1)`, \[44\]))

### md:eval(md:native(`add(44, 1)`, \[44\]), ?E134)

- md:eval(md:native(`add(44, 1)`, \[44\]), 45)

### md:all\_native(\[44\])

Yes.

### md:compare(le, 45, 100)

Yes.

### md:order(45, 100, ?F134)

- md:order(45, 100, "\<")

### md:srl\_compare(45, 100, ?G134)

- md:srl\_compare(45, 100, "\<")

### md:number(2658271574788448768043625811014615890319638528000000000)

Yes.

### md:is(?M127, md:native(`mul(2658271574788448768043625811014615890319638528000000000, 45)`, \[2658271574788448768043625811014615890319638528000000000, 45\]))

- md:is(119622220865480194561963161495657715064383733760000000000, md:native(`mul(2658271574788448768043625811014615890319638528000000000, 45)`, \[2658271574788448768043625811014615890319638528000000000, 45\]))

### md:eval(md:native(`mul(2658271574788448768043625811014615890319638528000000000, 45)`, \[2658271574788448768043625811014615890319638528000000000, 45\]), ?H134)

- md:eval(md:native(`mul(2658271574788448768043625811014615890319638528000000000, 45)`, \[2658271574788448768043625811014615890319638528000000000, 45\]), 119622220865480194561963161495657715064383733760000000000)

### md:all\_native(\[2658271574788448768043625811014615890319638528000000000, 45\])

Yes.

### md:is(?I127, md:native(`add(45, 1)`, \[45\]))

- md:is(46, md:native(`add(45, 1)`, \[45\]))

### md:eval(md:native(`add(45, 1)`, \[45\]), ?I134)

- md:eval(md:native(`add(45, 1)`, \[45\]), 46)

### md:all\_native(\[45\])

Yes.

### md:compare(le, 46, 100)

Yes.

### md:order(46, 100, ?J134)

- md:order(46, 100, "\<")

### md:srl\_compare(46, 100, ?K134)

- md:srl\_compare(46, 100, "\<")

### md:number(119622220865480194561963161495657715064383733760000000000)

Yes.

### md:is(?M127, md:native(`mul(119622220865480194561963161495657715064383733760000000000, 46)`, \[119622220865480194561963161495657715064383733760000000000, 46\]))

- md:is(5502622159812088949850305428800254892961651752960000000000, md:native(`mul(119622220865480194561963161495657715064383733760000000000, 46)`, \[119622220865480194561963161495657715064383733760000000000, 46\]))

### md:eval(md:native(`mul(119622220865480194561963161495657715064383733760000000000, 46)`, \[119622220865480194561963161495657715064383733760000000000, 46\]), ?L134)

- md:eval(md:native(`mul(119622220865480194561963161495657715064383733760000000000, 46)`, \[119622220865480194561963161495657715064383733760000000000, 46\]), 5502622159812088949850305428800254892961651752960000000000)

### md:all\_native(\[119622220865480194561963161495657715064383733760000000000, 46\])

Yes.

### md:is(?I127, md:native(`add(46, 1)`, \[46\]))

- md:is(47, md:native(`add(46, 1)`, \[46\]))

### md:eval(md:native(`add(46, 1)`, \[46\]), ?M134)

- md:eval(md:native(`add(46, 1)`, \[46\]), 47)

### md:all\_native(\[46\])

Yes.

### md:compare(le, 47, 100)

Yes.

### md:order(47, 100, ?N134)

- md:order(47, 100, "\<")

### md:srl\_compare(47, 100, ?O134)

- md:srl\_compare(47, 100, "\<")

### md:number(5502622159812088949850305428800254892961651752960000000000)

Yes.

### md:is(?M127, md:native(`mul(5502622159812088949850305428800254892961651752960000000000, 47)`, \[5502622159812088949850305428800254892961651752960000000000, 47\]))

- md:is(258623241511168180642964355153611979969197632389120000000000, md:native(`mul(5502622159812088949850305428800254892961651752960000000000, 47)`, \[5502622159812088949850305428800254892961651752960000000000, 47\]))

### md:eval(md:native(`mul(5502622159812088949850305428800254892961651752960000000000, 47)`, \[5502622159812088949850305428800254892961651752960000000000, 47\]), ?P134)

- md:eval(md:native(`mul(5502622159812088949850305428800254892961651752960000000000, 47)`, \[5502622159812088949850305428800254892961651752960000000000, 47\]), 258623241511168180642964355153611979969197632389120000000000)

### md:all\_native(\[5502622159812088949850305428800254892961651752960000000000, 47\])

Yes.

### md:is(?I127, md:native(`add(47, 1)`, \[47\]))

- md:is(48, md:native(`add(47, 1)`, \[47\]))

### md:eval(md:native(`add(47, 1)`, \[47\]), ?Q134)

- md:eval(md:native(`add(47, 1)`, \[47\]), 48)

### md:all\_native(\[47\])

Yes.

### md:compare(le, 48, 100)

Yes.

### md:order(48, 100, ?R134)

- md:order(48, 100, "\<")

### md:srl\_compare(48, 100, ?S134)

- md:srl\_compare(48, 100, "\<")

### md:number(258623241511168180642964355153611979969197632389120000000000)

Yes.

### md:is(?M127, md:native(`mul(258623241511168180642964355153611979969197632389120000000000, 48)`, \[258623241511168180642964355153611979969197632389120000000000, 48\]))

- md:is(12413915592536072670862289047373375038521486354677760000000000, md:native(`mul(258623241511168180642964355153611979969197632389120000000000, 48)`, \[258623241511168180642964355153611979969197632389120000000000, 48\]))

### md:eval(md:native(`mul(258623241511168180642964355153611979969197632389120000000000, 48)`, \[258623241511168180642964355153611979969197632389120000000000, 48\]), ?T134)

- md:eval(md:native(`mul(258623241511168180642964355153611979969197632389120000000000, 48)`, \[258623241511168180642964355153611979969197632389120000000000, 48\]), 12413915592536072670862289047373375038521486354677760000000000)

### md:all\_native(\[258623241511168180642964355153611979969197632389120000000000, 48\])

Yes.

### md:is(?I127, md:native(`add(48, 1)`, \[48\]))

- md:is(49, md:native(`add(48, 1)`, \[48\]))

### md:eval(md:native(`add(48, 1)`, \[48\]), ?U134)

- md:eval(md:native(`add(48, 1)`, \[48\]), 49)

### md:all\_native(\[48\])

Yes.

### md:compare(le, 49, 100)

Yes.

### md:order(49, 100, ?V134)

- md:order(49, 100, "\<")

### md:srl\_compare(49, 100, ?W134)

- md:srl\_compare(49, 100, "\<")

### md:number(12413915592536072670862289047373375038521486354677760000000000)

Yes.

### md:is(?M127, md:native(`mul(12413915592536072670862289047373375038521486354677760000000000, 49)`, \[12413915592536072670862289047373375038521486354677760000000000, 49\]))

- md:is(608281864034267560872252163321295376887552831379210240000000000, md:native(`mul(12413915592536072670862289047373375038521486354677760000000000, 49)`, \[12413915592536072670862289047373375038521486354677760000000000, 49\]))

### md:eval(md:native(`mul(12413915592536072670862289047373375038521486354677760000000000, 49)`, \[12413915592536072670862289047373375038521486354677760000000000, 49\]), ?X134)

- md:eval(md:native(`mul(12413915592536072670862289047373375038521486354677760000000000, 49)`, \[12413915592536072670862289047373375038521486354677760000000000, 49\]), 608281864034267560872252163321295376887552831379210240000000000)

### md:all\_native(\[12413915592536072670862289047373375038521486354677760000000000, 49\])

Yes.

### md:is(?I127, md:native(`add(49, 1)`, \[49\]))

- md:is(50, md:native(`add(49, 1)`, \[49\]))

### md:eval(md:native(`add(49, 1)`, \[49\]), ?Y134)

- md:eval(md:native(`add(49, 1)`, \[49\]), 50)

### md:all\_native(\[49\])

Yes.

### md:compare(le, 50, 100)

Yes.

### md:order(50, 100, ?Z134)

- md:order(50, 100, "\<")

### md:srl\_compare(50, 100, ?A135)

- md:srl\_compare(50, 100, "\<")

### md:number(608281864034267560872252163321295376887552831379210240000000000)

Yes.

### md:is(?M127, md:native(`mul(608281864034267560872252163321295376887552831379210240000000000, 50)`, \[608281864034267560872252163321295376887552831379210240000000000, 50\]))

- md:is(30414093201713378043612608166064768844377641568960512000000000000, md:native(`mul(608281864034267560872252163321295376887552831379210240000000000, 50)`, \[608281864034267560872252163321295376887552831379210240000000000, 50\]))

### md:eval(md:native(`mul(608281864034267560872252163321295376887552831379210240000000000, 50)`, \[608281864034267560872252163321295376887552831379210240000000000, 50\]), ?B135)

- md:eval(md:native(`mul(608281864034267560872252163321295376887552831379210240000000000, 50)`, \[608281864034267560872252163321295376887552831379210240000000000, 50\]), 30414093201713378043612608166064768844377641568960512000000000000)

### md:all\_native(\[608281864034267560872252163321295376887552831379210240000000000, 50\])

Yes.

### md:is(?I127, md:native(`add(50, 1)`, \[50\]))

- md:is(51, md:native(`add(50, 1)`, \[50\]))

### md:eval(md:native(`add(50, 1)`, \[50\]), ?C135)

- md:eval(md:native(`add(50, 1)`, \[50\]), 51)

### md:all\_native(\[50\])

Yes.

### md:compare(le, 51, 100)

Yes.

### md:order(51, 100, ?D135)

- md:order(51, 100, "\<")

### md:srl\_compare(51, 100, ?E135)

- md:srl\_compare(51, 100, "\<")

### md:is(?M127, md:native(`mul(30414093201713378043612608166064768844377641568960512000000000000, 51)`, \[30414093201713378043612608166064768844377641568960512000000000000, 51\]))

- md:is(1551118753287382280224243016469303211063259720016986112000000000000, md:native(`mul(30414093201713378043612608166064768844377641568960512000000000000, 51)`, \[30414093201713378043612608166064768844377641568960512000000000000, 51\]))

### md:eval(md:native(`mul(30414093201713378043612608166064768844377641568960512000000000000, 51)`, \[30414093201713378043612608166064768844377641568960512000000000000, 51\]), ?F135)

- md:eval(md:native(`mul(30414093201713378043612608166064768844377641568960512000000000000, 51)`, \[30414093201713378043612608166064768844377641568960512000000000000, 51\]), 1551118753287382280224243016469303211063259720016986112000000000000)

### md:all\_native(\[30414093201713378043612608166064768844377641568960512000000000000, 51\])

Yes.

### md:is(?I127, md:native(`add(51, 1)`, \[51\]))

- md:is(52, md:native(`add(51, 1)`, \[51\]))

### md:eval(md:native(`add(51, 1)`, \[51\]), ?G135)

- md:eval(md:native(`add(51, 1)`, \[51\]), 52)

### md:all\_native(\[51\])

Yes.

### md:compare(le, 52, 100)

Yes.

### md:order(52, 100, ?H135)

- md:order(52, 100, "\<")

### md:srl\_compare(52, 100, ?I135)

- md:srl\_compare(52, 100, "\<")

### md:number(1551118753287382280224243016469303211063259720016986112000000000000)

Yes.

### md:is(?M127, md:native(`mul(1551118753287382280224243016469303211063259720016986112000000000000, 52)`, \[1551118753287382280224243016469303211063259720016986112000000000000, 52\]))

- md:is(80658175170943878571660636856403766975289505440883277824000000000000, md:native(`mul(1551118753287382280224243016469303211063259720016986112000000000000, 52)`, \[1551118753287382280224243016469303211063259720016986112000000000000, 52\]))

### md:eval(md:native(`mul(1551118753287382280224243016469303211063259720016986112000000000000, 52)`, \[1551118753287382280224243016469303211063259720016986112000000000000, 52\]), ?J135)

- md:eval(md:native(`mul(1551118753287382280224243016469303211063259720016986112000000000000, 52)`, \[1551118753287382280224243016469303211063259720016986112000000000000, 52\]), 80658175170943878571660636856403766975289505440883277824000000000000)

### md:all\_native(\[1551118753287382280224243016469303211063259720016986112000000000000, 52\])

Yes.

### md:is(?I127, md:native(`add(52, 1)`, \[52\]))

- md:is(53, md:native(`add(52, 1)`, \[52\]))

### md:eval(md:native(`add(52, 1)`, \[52\]), ?K135)

- md:eval(md:native(`add(52, 1)`, \[52\]), 53)

### md:all\_native(\[52\])

Yes.

### md:compare(le, 53, 100)

Yes.

### md:order(53, 100, ?L135)

- md:order(53, 100, "\<")

### md:srl\_compare(53, 100, ?M135)

- md:srl\_compare(53, 100, "\<")

### md:number(80658175170943878571660636856403766975289505440883277824000000000000)

Yes.

### md:is(?M127, md:native(`mul(80658175170943878571660636856403766975289505440883277824000000000000, 53)`, \[80658175170943878571660636856403766975289505440883277824000000000000, 53\]))

- md:is(4274883284060025564298013753389399649690343788366813724672000000000000, md:native(`mul(80658175170943878571660636856403766975289505440883277824000000000000, 53)`, \[80658175170943878571660636856403766975289505440883277824000000000000, 53\]))

### md:eval(md:native(`mul(80658175170943878571660636856403766975289505440883277824000000000000, 53)`, \[80658175170943878571660636856403766975289505440883277824000000000000, 53\]), ?N135)

- md:eval(md:native(`mul(80658175170943878571660636856403766975289505440883277824000000000000, 53)`, \[80658175170943878571660636856403766975289505440883277824000000000000, 53\]), 4274883284060025564298013753389399649690343788366813724672000000000000)

### md:all\_native(\[80658175170943878571660636856403766975289505440883277824000000000000, 53\])

Yes.

### md:is(?I127, md:native(`add(53, 1)`, \[53\]))

- md:is(54, md:native(`add(53, 1)`, \[53\]))

### md:eval(md:native(`add(53, 1)`, \[53\]), ?O135)

- md:eval(md:native(`add(53, 1)`, \[53\]), 54)

### md:all\_native(\[53\])

Yes.

### md:compare(le, 54, 100)

Yes.

### md:order(54, 100, ?P135)

- md:order(54, 100, "\<")

### md:srl\_compare(54, 100, ?Q135)

- md:srl\_compare(54, 100, "\<")

### md:number(4274883284060025564298013753389399649690343788366813724672000000000000)

Yes.

### md:is(?M127, md:native(`mul(4274883284060025564298013753389399649690343788366813724672000000000000, 54)`, \[4274883284060025564298013753389399649690343788366813724672000000000000, 54\]))

- md:is(230843697339241380472092742683027581083278564571807941132288000000000000, md:native(`mul(4274883284060025564298013753389399649690343788366813724672000000000000, 54)`, \[4274883284060025564298013753389399649690343788366813724672000000000000, 54\]))

### md:eval(md:native(`mul(4274883284060025564298013753389399649690343788366813724672000000000000, 54)`, \[4274883284060025564298013753389399649690343788366813724672000000000000, 54\]), ?R135)

- md:eval(md:native(`mul(4274883284060025564298013753389399649690343788366813724672000000000000, 54)`, \[4274883284060025564298013753389399649690343788366813724672000000000000, 54\]), 230843697339241380472092742683027581083278564571807941132288000000000000)

### md:all\_native(\[4274883284060025564298013753389399649690343788366813724672000000000000, 54\])

Yes.

### md:is(?I127, md:native(`add(54, 1)`, \[54\]))

- md:is(55, md:native(`add(54, 1)`, \[54\]))

### md:eval(md:native(`add(54, 1)`, \[54\]), ?S135)

- md:eval(md:native(`add(54, 1)`, \[54\]), 55)

### md:all\_native(\[54\])

Yes.

### md:compare(le, 55, 100)

Yes.

### md:order(55, 100, ?T135)

- md:order(55, 100, "\<")

### md:srl\_compare(55, 100, ?U135)

- md:srl\_compare(55, 100, "\<")

### md:number(230843697339241380472092742683027581083278564571807941132288000000000000)

Yes.

### md:is(?M127, md:native(`mul(230843697339241380472092742683027581083278564571807941132288000000000000, 55)`, \[230843697339241380472092742683027581083278564571807941132288000000000000, 55\]))

- md:is(12696403353658275925965100847566516959580321051449436762275840000000000000, md:native(`mul(230843697339241380472092742683027581083278564571807941132288000000000000, 55)`, \[230843697339241380472092742683027581083278564571807941132288000000000000, 55\]))

### md:eval(md:native(`mul(230843697339241380472092742683027581083278564571807941132288000000000000, 55)`, \[230843697339241380472092742683027581083278564571807941132288000000000000, 55\]), ?V135)

- md:eval(md:native(`mul(230843697339241380472092742683027581083278564571807941132288000000000000, 55)`, \[230843697339241380472092742683027581083278564571807941132288000000000000, 55\]), 12696403353658275925965100847566516959580321051449436762275840000000000000)

### md:all\_native(\[230843697339241380472092742683027581083278564571807941132288000000000000, 55\])

Yes.

### md:is(?I127, md:native(`add(55, 1)`, \[55\]))

- md:is(56, md:native(`add(55, 1)`, \[55\]))

### md:eval(md:native(`add(55, 1)`, \[55\]), ?W135)

- md:eval(md:native(`add(55, 1)`, \[55\]), 56)

### md:all\_native(\[55\])

Yes.

### md:compare(le, 56, 100)

Yes.

### md:order(56, 100, ?X135)

- md:order(56, 100, "\<")

### md:srl\_compare(56, 100, ?Y135)

- md:srl\_compare(56, 100, "\<")

### md:number(12696403353658275925965100847566516959580321051449436762275840000000000000)

Yes.

### md:is(?M127, md:native(`mul(12696403353658275925965100847566516959580321051449436762275840000000000000, 56)`, \[12696403353658275925965100847566516959580321051449436762275840000000000000, 56\]))

- md:is(710998587804863451854045647463724949736497978881168458687447040000000000000, md:native(`mul(12696403353658275925965100847566516959580321051449436762275840000000000000, 56)`, \[12696403353658275925965100847566516959580321051449436762275840000000000000, 56\]))

### md:eval(md:native(`mul(12696403353658275925965100847566516959580321051449436762275840000000000000, 56)`, \[12696403353658275925965100847566516959580321051449436762275840000000000000, 56\]), ?Z135)

- md:eval(md:native(`mul(12696403353658275925965100847566516959580321051449436762275840000000000000, 56)`, \[12696403353658275925965100847566516959580321051449436762275840000000000000, 56\]), 710998587804863451854045647463724949736497978881168458687447040000000000000)

### md:all\_native(\[12696403353658275925965100847566516959580321051449436762275840000000000000, 56\])

Yes.

### md:is(?I127, md:native(`add(56, 1)`, \[56\]))

- md:is(57, md:native(`add(56, 1)`, \[56\]))

### md:eval(md:native(`add(56, 1)`, \[56\]), ?A136)

- md:eval(md:native(`add(56, 1)`, \[56\]), 57)

### md:all\_native(\[56\])

Yes.

### md:compare(le, 57, 100)

Yes.

### md:order(57, 100, ?B136)

- md:order(57, 100, "\<")

### md:srl\_compare(57, 100, ?C136)

- md:srl\_compare(57, 100, "\<")

### md:number(710998587804863451854045647463724949736497978881168458687447040000000000000)

Yes.

### md:is(?M127, md:native(`mul(710998587804863451854045647463724949736497978881168458687447040000000000000, 57)`, \[710998587804863451854045647463724949736497978881168458687447040000000000000, 57\]))

- md:is(40526919504877216755680601905432322134980384796226602145184481280000000000000, md:native(`mul(710998587804863451854045647463724949736497978881168458687447040000000000000, 57)`, \[710998587804863451854045647463724949736497978881168458687447040000000000000, 57\]))

### md:eval(md:native(`mul(710998587804863451854045647463724949736497978881168458687447040000000000000, 57)`, \[710998587804863451854045647463724949736497978881168458687447040000000000000, 57\]), ?D136)

- md:eval(md:native(`mul(710998587804863451854045647463724949736497978881168458687447040000000000000, 57)`, \[710998587804863451854045647463724949736497978881168458687447040000000000000, 57\]), 40526919504877216755680601905432322134980384796226602145184481280000000000000)

### md:all\_native(\[710998587804863451854045647463724949736497978881168458687447040000000000000, 57\])

Yes.

### md:is(?I127, md:native(`add(57, 1)`, \[57\]))

- md:is(58, md:native(`add(57, 1)`, \[57\]))

### md:eval(md:native(`add(57, 1)`, \[57\]), ?E136)

- md:eval(md:native(`add(57, 1)`, \[57\]), 58)

### md:all\_native(\[57\])

Yes.

### md:compare(le, 58, 100)

Yes.

### md:order(58, 100, ?F136)

- md:order(58, 100, "\<")

### md:srl\_compare(58, 100, ?G136)

- md:srl\_compare(58, 100, "\<")

### md:number(40526919504877216755680601905432322134980384796226602145184481280000000000000)

Yes.

### md:is(?M127, md:native(`mul(40526919504877216755680601905432322134980384796226602145184481280000000000000, 58)`, \[40526919504877216755680601905432322134980384796226602145184481280000000000000, 58\]))

- md:is(2350561331282878571829474910515074683828862318181142924420699914240000000000000, md:native(`mul(40526919504877216755680601905432322134980384796226602145184481280000000000000, 58)`, \[40526919504877216755680601905432322134980384796226602145184481280000000000000, 58\]))

### md:eval(md:native(`mul(40526919504877216755680601905432322134980384796226602145184481280000000000000, 58)`, \[40526919504877216755680601905432322134980384796226602145184481280000000000000, 58\]), ?H136)

- md:eval(md:native(`mul(40526919504877216755680601905432322134980384796226602145184481280000000000000, 58)`, \[40526919504877216755680601905432322134980384796226602145184481280000000000000, 58\]), 2350561331282878571829474910515074683828862318181142924420699914240000000000000)

### md:all\_native(\[40526919504877216755680601905432322134980384796226602145184481280000000000000, 58\])

Yes.

### md:is(?I127, md:native(`add(58, 1)`, \[58\]))

- md:is(59, md:native(`add(58, 1)`, \[58\]))

### md:eval(md:native(`add(58, 1)`, \[58\]), ?I136)

- md:eval(md:native(`add(58, 1)`, \[58\]), 59)

### md:all\_native(\[58\])

Yes.

### md:compare(le, 59, 100)

Yes.

### md:order(59, 100, ?J136)

- md:order(59, 100, "\<")

### md:srl\_compare(59, 100, ?K136)

- md:srl\_compare(59, 100, "\<")

### md:number(2350561331282878571829474910515074683828862318181142924420699914240000000000000)

Yes.

### md:is(?M127, md:native(`mul(2350561331282878571829474910515074683828862318181142924420699914240000000000000, 59)`, \[2350561331282878571829474910515074683828862318181142924420699914240000000000000, 59\]))

- md:is(138683118545689835737939019720389406345902876772687432540821294940160000000000000, md:native(`mul(2350561331282878571829474910515074683828862318181142924420699914240000000000000, 59)`, \[2350561331282878571829474910515074683828862318181142924420699914240000000000000, 59\]))

### md:eval(md:native(`mul(2350561331282878571829474910515074683828862318181142924420699914240000000000000, 59)`, \[2350561331282878571829474910515074683828862318181142924420699914240000000000000, 59\]), ?L136)

- md:eval(md:native(`mul(2350561331282878571829474910515074683828862318181142924420699914240000000000000, 59)`, \[2350561331282878571829474910515074683828862318181142924420699914240000000000000, 59\]), 138683118545689835737939019720389406345902876772687432540821294940160000000000000)

### md:all\_native(\[2350561331282878571829474910515074683828862318181142924420699914240000000000000, 59\])

Yes.

### md:is(?I127, md:native(`add(59, 1)`, \[59\]))

- md:is(60, md:native(`add(59, 1)`, \[59\]))

### md:eval(md:native(`add(59, 1)`, \[59\]), ?M136)

- md:eval(md:native(`add(59, 1)`, \[59\]), 60)

### md:all\_native(\[59\])

Yes.

### md:compare(le, 60, 100)

Yes.

### md:order(60, 100, ?N136)

- md:order(60, 100, "\<")

### md:srl\_compare(60, 100, ?O136)

- md:srl\_compare(60, 100, "\<")

### md:number(138683118545689835737939019720389406345902876772687432540821294940160000000000000)

Yes.

### md:is(?M127, md:native(`mul(138683118545689835737939019720389406345902876772687432540821294940160000000000000, 60)`, \[138683118545689835737939019720389406345902876772687432540821294940160000000000000, 60\]))

- md:is(8320987112741390144276341183223364380754172606361245952449277696409600000000000000, md:native(`mul(138683118545689835737939019720389406345902876772687432540821294940160000000000000, 60)`, \[138683118545689835737939019720389406345902876772687432540821294940160000000000000, 60\]))

### md:eval(md:native(`mul(138683118545689835737939019720389406345902876772687432540821294940160000000000000, 60)`, \[138683118545689835737939019720389406345902876772687432540821294940160000000000000, 60\]), ?P136)

- md:eval(md:native(`mul(138683118545689835737939019720389406345902876772687432540821294940160000000000000, 60)`, \[138683118545689835737939019720389406345902876772687432540821294940160000000000000, 60\]), 8320987112741390144276341183223364380754172606361245952449277696409600000000000000)

### md:all\_native(\[138683118545689835737939019720389406345902876772687432540821294940160000000000000, 60\])

Yes.

### md:is(?I127, md:native(`add(60, 1)`, \[60\]))

- md:is(61, md:native(`add(60, 1)`, \[60\]))

### md:eval(md:native(`add(60, 1)`, \[60\]), ?Q136)

- md:eval(md:native(`add(60, 1)`, \[60\]), 61)

### md:all\_native(\[60\])

Yes.

### md:compare(le, 61, 100)

Yes.

### md:order(61, 100, ?R136)

- md:order(61, 100, "\<")

### md:srl\_compare(61, 100, ?S136)

- md:srl\_compare(61, 100, "\<")

### md:number(8320987112741390144276341183223364380754172606361245952449277696409600000000000000)

Yes.

### md:is(?M127, md:native(`mul(8320987112741390144276341183223364380754172606361245952449277696409600000000000000, 61)`, \[8320987112741390144276341183223364380754172606361245952449277696409600000000000000, 61\]))

- md:is(507580213877224798800856812176625227226004528988036003099405939480985600000000000000, md:native(`mul(8320987112741390144276341183223364380754172606361245952449277696409600000000000000, 61)`, \[8320987112741390144276341183223364380754172606361245952449277696409600000000000000, 61\]))

### md:eval(md:native(`mul(8320987112741390144276341183223364380754172606361245952449277696409600000000000000, 61)`, \[8320987112741390144276341183223364380754172606361245952449277696409600000000000000, 61\]), ?T136)

- md:eval(md:native(`mul(8320987112741390144276341183223364380754172606361245952449277696409600000000000000, 61)`, \[8320987112741390144276341183223364380754172606361245952449277696409600000000000000, 61\]), 507580213877224798800856812176625227226004528988036003099405939480985600000000000000)

### md:all\_native(\[8320987112741390144276341183223364380754172606361245952449277696409600000000000000, 61\])

Yes.

### md:is(?I127, md:native(`add(61, 1)`, \[61\]))

- md:is(62, md:native(`add(61, 1)`, \[61\]))

### md:eval(md:native(`add(61, 1)`, \[61\]), ?U136)

- md:eval(md:native(`add(61, 1)`, \[61\]), 62)

### md:all\_native(\[61\])

Yes.

### md:compare(le, 62, 100)

Yes.

### md:order(62, 100, ?V136)

- md:order(62, 100, "\<")

### md:srl\_compare(62, 100, ?W136)

- md:srl\_compare(62, 100, "\<")

### md:number(507580213877224798800856812176625227226004528988036003099405939480985600000000000000)

Yes.

### md:is(?M127, md:native(`mul(507580213877224798800856812176625227226004528988036003099405939480985600000000000000, 62)`, \[507580213877224798800856812176625227226004528988036003099405939480985600000000000000, 62\]))

- md:is(31469973260387937525653122354950764088012280797258232192163168247821107200000000000000, md:native(`mul(507580213877224798800856812176625227226004528988036003099405939480985600000000000000, 62)`, \[507580213877224798800856812176625227226004528988036003099405939480985600000000000000, 62\]))

### md:eval(md:native(`mul(507580213877224798800856812176625227226004528988036003099405939480985600000000000000, 62)`, \[507580213877224798800856812176625227226004528988036003099405939480985600000000000000, 62\]), ?X136)

- md:eval(md:native(`mul(507580213877224798800856812176625227226004528988036003099405939480985600000000000000, 62)`, \[507580213877224798800856812176625227226004528988036003099405939480985600000000000000, 62\]), 31469973260387937525653122354950764088012280797258232192163168247821107200000000000000)

### md:all\_native(\[507580213877224798800856812176625227226004528988036003099405939480985600000000000000, 62\])

Yes.

### md:is(?I127, md:native(`add(62, 1)`, \[62\]))

- md:is(63, md:native(`add(62, 1)`, \[62\]))

### md:eval(md:native(`add(62, 1)`, \[62\]), ?Y136)

- md:eval(md:native(`add(62, 1)`, \[62\]), 63)

### md:all\_native(\[62\])

Yes.

### md:compare(le, 63, 100)

Yes.

### md:order(63, 100, ?Z136)

- md:order(63, 100, "\<")

### md:srl\_compare(63, 100, ?A137)

- md:srl\_compare(63, 100, "\<")

### md:number(31469973260387937525653122354950764088012280797258232192163168247821107200000000000000)

Yes.

### md:is(?M127, md:native(`mul(31469973260387937525653122354950764088012280797258232192163168247821107200000000000000, 63)`, \[31469973260387937525653122354950764088012280797258232192163168247821107200000000000000, 63\]))

- md:is(1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000, md:native(`mul(31469973260387937525653122354950764088012280797258232192163168247821107200000000000000, 63)`, \[31469973260387937525653122354950764088012280797258232192163168247821107200000000000000, 63\]))

### md:eval(md:native(`mul(31469973260387937525653122354950764088012280797258232192163168247821107200000000000000, 63)`, \[31469973260387937525653122354950764088012280797258232192163168247821107200000000000000, 63\]), ?B137)

- md:eval(md:native(`mul(31469973260387937525653122354950764088012280797258232192163168247821107200000000000000, 63)`, \[31469973260387937525653122354950764088012280797258232192163168247821107200000000000000, 63\]), 1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000)

### md:all\_native(\[31469973260387937525653122354950764088012280797258232192163168247821107200000000000000, 63\])

Yes.

### md:is(?I127, md:native(`add(63, 1)`, \[63\]))

- md:is(64, md:native(`add(63, 1)`, \[63\]))

### md:eval(md:native(`add(63, 1)`, \[63\]), ?C137)

- md:eval(md:native(`add(63, 1)`, \[63\]), 64)

### md:all\_native(\[63\])

Yes.

### md:compare(le, 64, 100)

Yes.

### md:order(64, 100, ?D137)

- md:order(64, 100, "\<")

### md:srl\_compare(64, 100, ?E137)

- md:srl\_compare(64, 100, "\<")

### md:number(1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000)

Yes.

### md:is(?M127, md:native(`mul(1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000, 64)`, \[1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000, 64\]))

- md:is(126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000, md:native(`mul(1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000, 64)`, \[1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000, 64\]))

### md:eval(md:native(`mul(1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000, 64)`, \[1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000, 64\]), ?F137)

- md:eval(md:native(`mul(1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000, 64)`, \[1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000, 64\]), 126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000)

### md:all\_native(\[1982608315404440064116146708361898137544773690227268628106279599612729753600000000000000, 64\])

Yes.

### md:is(?I127, md:native(`add(64, 1)`, \[64\]))

- md:is(65, md:native(`add(64, 1)`, \[64\]))

### md:eval(md:native(`add(64, 1)`, \[64\]), ?G137)

- md:eval(md:native(`add(64, 1)`, \[64\]), 65)

### md:all\_native(\[64\])

Yes.

### md:compare(le, 65, 100)

Yes.

### md:order(65, 100, ?H137)

- md:order(65, 100, "\<")

### md:srl\_compare(65, 100, ?I137)

- md:srl\_compare(65, 100, "\<")

### md:number(126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000)

Yes.

### md:is(?M127, md:native(`mul(126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000, 65)`, \[126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000, 65\]))

- md:is(8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000, md:native(`mul(126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000, 65)`, \[126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000, 65\]))

### md:eval(md:native(`mul(126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000, 65)`, \[126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000, 65\]), ?J137)

- md:eval(md:native(`mul(126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000, 65)`, \[126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000, 65\]), 8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000)

### md:all\_native(\[126886932185884164103433389335161480802865516174545192198801894375214704230400000000000000, 65\])

Yes.

### md:is(?I127, md:native(`add(65, 1)`, \[65\]))

- md:is(66, md:native(`add(65, 1)`, \[65\]))

### md:eval(md:native(`add(65, 1)`, \[65\]), ?K137)

- md:eval(md:native(`add(65, 1)`, \[65\]), 66)

### md:all\_native(\[65\])

Yes.

### md:compare(le, 66, 100)

Yes.

### md:order(66, 100, ?L137)

- md:order(66, 100, "\<")

### md:srl\_compare(66, 100, ?M137)

- md:srl\_compare(66, 100, "\<")

### md:number(8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000)

Yes.

### md:is(?M127, md:native(`mul(8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000, 66)`, \[8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000, 66\]))

- md:is(544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000, md:native(`mul(8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000, 66)`, \[8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000, 66\]))

### md:eval(md:native(`mul(8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000, 66)`, \[8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000, 66\]), ?N137)

- md:eval(md:native(`mul(8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000, 66)`, \[8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000, 66\]), 544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000)

### md:all\_native(\[8247650592082470666723170306785496252186258551345437492922123134388955774976000000000000000, 66\])

Yes.

### md:is(?I127, md:native(`add(66, 1)`, \[66\]))

- md:is(67, md:native(`add(66, 1)`, \[66\]))

### md:eval(md:native(`add(66, 1)`, \[66\]), ?O137)

- md:eval(md:native(`add(66, 1)`, \[66\]), 67)

### md:all\_native(\[66\])

Yes.

### md:compare(le, 67, 100)

Yes.

### md:order(67, 100, ?P137)

- md:order(67, 100, "\<")

### md:srl\_compare(67, 100, ?Q137)

- md:srl\_compare(67, 100, "\<")

### md:number(544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000)

Yes.

### md:is(?M127, md:native(`mul(544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000, 67)`, \[544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000, 67\]))

- md:is(36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000, md:native(`mul(544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000, 67)`, \[544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000, 67\]))

### md:eval(md:native(`mul(544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000, 67)`, \[544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000, 67\]), ?R137)

- md:eval(md:native(`mul(544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000, 67)`, \[544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000, 67\]), 36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000)

### md:all\_native(\[544344939077443064003729240247842752644293064388798874532860126869671081148416000000000000000, 67\])

Yes.

### md:is(?I127, md:native(`add(67, 1)`, \[67\]))

- md:is(68, md:native(`add(67, 1)`, \[67\]))

### md:eval(md:native(`add(67, 1)`, \[67\]), ?S137)

- md:eval(md:native(`add(67, 1)`, \[67\]), 68)

### md:all\_native(\[67\])

Yes.

### md:compare(le, 68, 100)

Yes.

### md:order(68, 100, ?T137)

- md:order(68, 100, "\<")

### md:srl\_compare(68, 100, ?U137)

- md:srl\_compare(68, 100, "\<")

### md:number(36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000)

Yes.

### md:is(?M127, md:native(`mul(36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000, 68)`, \[36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000, 68\]))

- md:is(2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000, md:native(`mul(36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000, 68)`, \[36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000, 68\]))

### md:eval(md:native(`mul(36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000, 68)`, \[36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000, 68\]), ?V137)

- md:eval(md:native(`mul(36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000, 68)`, \[36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000, 68\]), 2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000)

### md:all\_native(\[36471110918188685288249859096605464427167635314049524593701628500267962436943872000000000000000, 68\])

Yes.

### md:is(?I127, md:native(`add(68, 1)`, \[68\]))

- md:is(69, md:native(`add(68, 1)`, \[68\]))

### md:eval(md:native(`add(68, 1)`, \[68\]), ?W137)

- md:eval(md:native(`add(68, 1)`, \[68\]), 69)

### md:all\_native(\[68\])

Yes.

### md:compare(le, 69, 100)

Yes.

### md:order(69, 100, ?X137)

- md:order(69, 100, "\<")

### md:srl\_compare(69, 100, ?Y137)

- md:srl\_compare(69, 100, "\<")

### md:number(2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000)

Yes.

### md:is(?M127, md:native(`mul(2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000, 69)`, \[2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000, 69\]))

- md:is(171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000, md:native(`mul(2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000, 69)`, \[2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000, 69\]))

### md:eval(md:native(`mul(2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000, 69)`, \[2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000, 69\]), ?Z137)

- md:eval(md:native(`mul(2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000, 69)`, \[2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000, 69\]), 171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000)

### md:all\_native(\[2480035542436830599600990418569171581047399201355367672371710738018221445712183296000000000000000, 69\])

Yes.

### md:is(?I127, md:native(`add(69, 1)`, \[69\]))

- md:is(70, md:native(`add(69, 1)`, \[69\]))

### md:eval(md:native(`add(69, 1)`, \[69\]), ?A138)

- md:eval(md:native(`add(69, 1)`, \[69\]), 70)

### md:all\_native(\[69\])

Yes.

### md:compare(le, 70, 100)

Yes.

### md:order(70, 100, ?B138)

- md:order(70, 100, "\<")

### md:srl\_compare(70, 100, ?C138)

- md:srl\_compare(70, 100, "\<")

### md:number(171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000)

Yes.

### md:is(?M127, md:native(`mul(171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000, 70)`, \[171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000, 70\]))

- md:is(11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000, md:native(`mul(171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000, 70)`, \[171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000, 70\]))

### md:eval(md:native(`mul(171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000, 70)`, \[171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000, 70\]), ?D138)

- md:eval(md:native(`mul(171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000, 70)`, \[171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000, 70\]), 11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000)

### md:all\_native(\[171122452428141311372468338881272839092270544893520369393648040923257279754140647424000000000000000, 70\])

Yes.

### md:is(?I127, md:native(`add(70, 1)`, \[70\]))

- md:is(71, md:native(`add(70, 1)`, \[70\]))

### md:eval(md:native(`add(70, 1)`, \[70\]), ?E138)

- md:eval(md:native(`add(70, 1)`, \[70\]), 71)

### md:all\_native(\[70\])

Yes.

### md:compare(le, 71, 100)

Yes.

### md:order(71, 100, ?F138)

- md:order(71, 100, "\<")

### md:srl\_compare(71, 100, ?G138)

- md:srl\_compare(71, 100, "\<")

### md:number(11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000)

Yes.

### md:is(?M127, md:native(`mul(11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000, 71)`, \[11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000, 71\]))

- md:is(850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000, md:native(`mul(11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000, 71)`, \[11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000, 71\]))

### md:eval(md:native(`mul(11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000, 71)`, \[11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000, 71\]), ?H138)

- md:eval(md:native(`mul(11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000, 71)`, \[11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000, 71\]), 850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000)

### md:all\_native(\[11978571669969891796072783721689098736458938142546425857555362864628009582789845319680000000000000000, 71\])

Yes.

### md:is(?I127, md:native(`add(71, 1)`, \[71\]))

- md:is(72, md:native(`add(71, 1)`, \[71\]))

### md:eval(md:native(`add(71, 1)`, \[71\]), ?I138)

- md:eval(md:native(`add(71, 1)`, \[71\]), 72)

### md:all\_native(\[71\])

Yes.

### md:compare(le, 72, 100)

Yes.

### md:order(72, 100, ?J138)

- md:order(72, 100, "\<")

### md:srl\_compare(72, 100, ?K138)

- md:srl\_compare(72, 100, "\<")

### md:number(850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000)

Yes.

### md:is(?M127, md:native(`mul(850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000, 72)`, \[850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000, 72\]))

- md:is(61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000, md:native(`mul(850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000, 72)`, \[850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000, 72\]))

### md:eval(md:native(`mul(850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000, 72)`, \[850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000, 72\]), ?L138)

- md:eval(md:native(`mul(850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000, 72)`, \[850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000, 72\]), 61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000)

### md:all\_native(\[850478588567862317521167644239926010288584608120796235886430763388588680378079017697280000000000000000, 72\])

Yes.

### md:is(?I127, md:native(`add(72, 1)`, \[72\]))

- md:is(73, md:native(`add(72, 1)`, \[72\]))

### md:eval(md:native(`add(72, 1)`, \[72\]), ?M138)

- md:eval(md:native(`add(72, 1)`, \[72\]), 73)

### md:all\_native(\[72\])

Yes.

### md:compare(le, 73, 100)

Yes.

### md:order(73, 100, ?N138)

- md:order(73, 100, "\<")

### md:srl\_compare(73, 100, ?O138)

- md:srl\_compare(73, 100, "\<")

### md:number(61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000)

Yes.

### md:is(?M127, md:native(`mul(61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000, 73)`, \[61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000, 73\]))

- md:is(4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000, md:native(`mul(61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000, 73)`, \[61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000, 73\]))

### md:eval(md:native(`mul(61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000, 73)`, \[61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000, 73\]), ?P138)

- md:eval(md:native(`mul(61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000, 73)`, \[61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000, 73\]), 4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000)

### md:all\_native(\[61234458376886086861524070385274672740778091784697328983823014963978384987221689274204160000000000000000, 73\])

Yes.

### md:is(?I127, md:native(`add(73, 1)`, \[73\]))

- md:is(74, md:native(`add(73, 1)`, \[73\]))

### md:eval(md:native(`add(73, 1)`, \[73\]), ?Q138)

- md:eval(md:native(`add(73, 1)`, \[73\]), 74)

### md:all\_native(\[73\])

Yes.

### md:compare(le, 74, 100)

Yes.

### md:order(74, 100, ?R138)

- md:order(74, 100, "\<")

### md:srl\_compare(74, 100, ?S138)

- md:srl\_compare(74, 100, "\<")

### md:number(4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000)

Yes.

### md:is(?M127, md:native(`mul(4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000, 74)`, \[4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000, 74\]))

- md:is(330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000, md:native(`mul(4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000, 74)`, \[4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000, 74\]))

### md:eval(md:native(`mul(4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000, 74)`, \[4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000, 74\]), ?T138)

- md:eval(md:native(`mul(4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000, 74)`, \[4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000, 74\]), 330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000)

### md:all\_native(\[4470115461512684340891257138125051110076800700282905015819080092370422104067183317016903680000000000000000, 74\])

Yes.

### md:is(?I127, md:native(`add(74, 1)`, \[74\]))

- md:is(75, md:native(`add(74, 1)`, \[74\]))

### md:eval(md:native(`add(74, 1)`, \[74\]), ?U138)

- md:eval(md:native(`add(74, 1)`, \[74\]), 75)

### md:all\_native(\[74\])

Yes.

### md:compare(le, 75, 100)

Yes.

### md:order(75, 100, ?V138)

- md:order(75, 100, "\<")

### md:srl\_compare(75, 100, ?W138)

- md:srl\_compare(75, 100, "\<")

### md:number(330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000)

Yes.

### md:is(?M127, md:native(`mul(330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000, 75)`, \[330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000, 75\]))

- md:is(24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000, md:native(`mul(330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000, 75)`, \[330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000, 75\]))

### md:eval(md:native(`mul(330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000, 75)`, \[330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000, 75\]), ?X138)

- md:eval(md:native(`mul(330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000, 75)`, \[330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000, 75\]), 24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000)

### md:all\_native(\[330788544151938641225953028221253782145683251820934971170611926835411235700971565459250872320000000000000000, 75\])

Yes.

### md:is(?I127, md:native(`add(75, 1)`, \[75\]))

- md:is(76, md:native(`add(75, 1)`, \[75\]))

### md:eval(md:native(`add(75, 1)`, \[75\]), ?Y138)

- md:eval(md:native(`add(75, 1)`, \[75\]), 76)

### md:all\_native(\[75\])

Yes.

### md:compare(le, 76, 100)

Yes.

### md:order(76, 100, ?Z138)

- md:order(76, 100, "\<")

### md:srl\_compare(76, 100, ?A139)

- md:srl\_compare(76, 100, "\<")

### md:number(24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000, 76)`, \[24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000, 76\]))

- md:is(1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000, md:native(`mul(24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000, 76)`, \[24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000, 76\]))

### md:eval(md:native(`mul(24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000, 76)`, \[24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000, 76\]), ?B139)

- md:eval(md:native(`mul(24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000, 76)`, \[24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000, 76\]), 1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000)

### md:all\_native(\[24809140811395398091946477116594033660926243886570122837795894512655842677572867409443815424000000000000000000, 76\])

Yes.

### md:is(?I127, md:native(`add(76, 1)`, \[76\]))

- md:is(77, md:native(`add(76, 1)`, \[76\]))

### md:eval(md:native(`add(76, 1)`, \[76\]), ?C139)

- md:eval(md:native(`add(76, 1)`, \[76\]), 77)

### md:all\_native(\[76\])

Yes.

### md:compare(le, 77, 100)

Yes.

### md:order(77, 100, ?D139)

- md:order(77, 100, "\<")

### md:srl\_compare(77, 100, ?E139)

- md:srl\_compare(77, 100, "\<")

### md:number(1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000, 77)`, \[1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000, 77\]))

- md:is(145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000, md:native(`mul(1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000, 77)`, \[1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000, 77\]))

### md:eval(md:native(`mul(1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000, 77)`, \[1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000, 77\]), ?F139)

- md:eval(md:native(`mul(1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000, 77)`, \[1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000, 77\]), 145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000)

### md:all\_native(\[1885494701666050254987932260861146558230394535379329335672487982961844043495537923117729972224000000000000000000, 77\])

Yes.

### md:is(?I127, md:native(`add(77, 1)`, \[77\]))

- md:is(78, md:native(`add(77, 1)`, \[77\]))

### md:eval(md:native(`add(77, 1)`, \[77\]), ?G139)

- md:eval(md:native(`add(77, 1)`, \[77\]), 78)

### md:all\_native(\[77\])

Yes.

### md:compare(le, 78, 100)

Yes.

### md:order(78, 100, ?H139)

- md:order(78, 100, "\<")

### md:srl\_compare(78, 100, ?I139)

- md:srl\_compare(78, 100, "\<")

### md:number(145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000, 78)`, \[145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000, 78\]))

- md:is(11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000, md:native(`mul(145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000, 78)`, \[145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000, 78\]))

### md:eval(md:native(`mul(145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000, 78)`, \[145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000, 78\]), ?J139)

- md:eval(md:native(`mul(145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000, 78)`, \[145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000, 78\]), 11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000)

### md:all\_native(\[145183092028285869634070784086308284983740379224208358846781574688061991349156420080065207861248000000000000000000, 78\])

Yes.

### md:is(?I127, md:native(`add(78, 1)`, \[78\]))

- md:is(79, md:native(`add(78, 1)`, \[78\]))

### md:eval(md:native(`add(78, 1)`, \[78\]), ?K139)

- md:eval(md:native(`add(78, 1)`, \[78\]), 79)

### md:all\_native(\[78\])

Yes.

### md:compare(le, 79, 100)

Yes.

### md:order(79, 100, ?L139)

- md:order(79, 100, "\<")

### md:srl\_compare(79, 100, ?M139)

- md:srl\_compare(79, 100, "\<")

### md:number(11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000, 79)`, \[11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000, 79\]))

- md:is(894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000, md:native(`mul(11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000, 79)`, \[11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000, 79\]))

### md:eval(md:native(`mul(11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000, 79)`, \[11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000, 79\]), ?N139)

- md:eval(md:native(`mul(11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000, 79)`, \[11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000, 79\]), 894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000)

### md:all\_native(\[11324281178206297831457521158732046228731749579488251990048962825668835325234200766245086213177344000000000000000000, 79\])

Yes.

### md:is(?I127, md:native(`add(79, 1)`, \[79\]))

- md:is(80, md:native(`add(79, 1)`, \[79\]))

### md:eval(md:native(`add(79, 1)`, \[79\]), ?O139)

- md:eval(md:native(`add(79, 1)`, \[79\]), 80)

### md:all\_native(\[79\])

Yes.

### md:compare(le, 80, 100)

Yes.

### md:order(80, 100, ?P139)

- md:order(80, 100, "\<")

### md:srl\_compare(80, 100, ?Q139)

- md:srl\_compare(80, 100, "\<")

### md:number(894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000, 80)`, \[894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000, 80\]))

- md:is(71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000, md:native(`mul(894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000, 80)`, \[894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000, 80\]))

### md:eval(md:native(`mul(894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000, 80)`, \[894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000, 80\]), ?R139)

- md:eval(md:native(`mul(894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000, 80)`, \[894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000, 80\]), 71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000)

### md:all\_native(\[894618213078297528685144171539831652069808216779571907213868063227837990693501860533361810841010176000000000000000000, 80\])

Yes.

### md:is(?I127, md:native(`add(80, 1)`, \[80\]))

- md:is(81, md:native(`add(80, 1)`, \[80\]))

### md:eval(md:native(`add(80, 1)`, \[80\]), ?S139)

- md:eval(md:native(`add(80, 1)`, \[80\]), 81)

### md:all\_native(\[80\])

Yes.

### md:compare(le, 81, 100)

Yes.

### md:order(81, 100, ?T139)

- md:order(81, 100, "\<")

### md:srl\_compare(81, 100, ?U139)

- md:srl\_compare(81, 100, "\<")

### md:number(71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000, 81)`, \[71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000, 81\]))

- md:is(5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000, md:native(`mul(71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000, 81)`, \[71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000, 81\]))

### md:eval(md:native(`mul(71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000, 81)`, \[71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000, 81\]), ?V139)

- md:eval(md:native(`mul(71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000, 81)`, \[71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000, 81\]), 5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000)

### md:all\_native(\[71569457046263802294811533723186532165584657342365752577109445058227039255480148842668944867280814080000000000000000000, 81\])

Yes.

### md:is(?I127, md:native(`add(81, 1)`, \[81\]))

- md:is(82, md:native(`add(81, 1)`, \[81\]))

### md:eval(md:native(`add(81, 1)`, \[81\]), ?W139)

- md:eval(md:native(`add(81, 1)`, \[81\]), 82)

### md:all\_native(\[81\])

Yes.

### md:compare(le, 82, 100)

Yes.

### md:order(82, 100, ?X139)

- md:order(82, 100, "\<")

### md:srl\_compare(82, 100, ?Y139)

- md:srl\_compare(82, 100, "\<")

### md:number(5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000, 82)`, \[5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000, 82\]))

- md:is(475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000, md:native(`mul(5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000, 82)`, \[5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000, 82\]))

### md:eval(md:native(`mul(5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000, 82)`, \[5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000, 82\]), ?Z139)

- md:eval(md:native(`mul(5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000, 82)`, \[5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000, 82\]), 475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000)

### md:all\_native(\[5797126020747367985879734231578109105412357244731625958745865049716390179693892056256184534249745940480000000000000000000, 82\])

Yes.

### md:is(?I127, md:native(`add(82, 1)`, \[82\]))

- md:is(83, md:native(`add(82, 1)`, \[82\]))

### md:eval(md:native(`add(82, 1)`, \[82\]), ?A140)

- md:eval(md:native(`add(82, 1)`, \[82\]), 83)

### md:all\_native(\[82\])

Yes.

### md:compare(le, 83, 100)

Yes.

### md:order(83, 100, ?B140)

- md:order(83, 100, "\<")

### md:srl\_compare(83, 100, ?C140)

- md:srl\_compare(83, 100, "\<")

### md:number(475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000, 83)`, \[475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000, 83\]))

- md:is(39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000, md:native(`mul(475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000, 83)`, \[475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000, 83\]))

### md:eval(md:native(`mul(475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000, 83)`, \[475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000, 83\]), ?D140)

- md:eval(md:native(`mul(475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000, 83)`, \[475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000, 83\]), 39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000)

### md:all\_native(\[475364333701284174842138206989404946643813294067993328617160934076743994734899148613007131808479167119360000000000000000000, 83\])

Yes.

### md:is(?I127, md:native(`add(83, 1)`, \[83\]))

- md:is(84, md:native(`add(83, 1)`, \[83\]))

### md:eval(md:native(`add(83, 1)`, \[83\]), ?E140)

- md:eval(md:native(`add(83, 1)`, \[83\]), 84)

### md:all\_native(\[83\])

Yes.

### md:compare(le, 84, 100)

Yes.

### md:order(84, 100, ?F140)

- md:order(84, 100, "\<")

### md:srl\_compare(84, 100, ?G140)

- md:srl\_compare(84, 100, "\<")

### md:number(39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000, 84)`, \[39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000, 84\]))

- md:is(3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000, md:native(`mul(39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000, 84)`, \[39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000, 84\]))

### md:eval(md:native(`mul(39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000, 84)`, \[39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000, 84\]), ?H140)

- md:eval(md:native(`mul(39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000, 84)`, \[39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000, 84\]), 3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000)

### md:all\_native(\[39455239697206586511897471180120610571436503407643446275224357528369751562996629334879591940103770870906880000000000000000000, 84\])

Yes.

### md:is(?I127, md:native(`add(84, 1)`, \[84\]))

- md:is(85, md:native(`add(84, 1)`, \[84\]))

### md:eval(md:native(`add(84, 1)`, \[84\]), ?I140)

- md:eval(md:native(`add(84, 1)`, \[84\]), 85)

### md:all\_native(\[84\])

Yes.

### md:compare(le, 85, 100)

Yes.

### md:order(85, 100, ?J140)

- md:order(85, 100, "\<")

### md:srl\_compare(85, 100, ?K140)

- md:srl\_compare(85, 100, "\<")

### md:number(3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000, 85)`, \[3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000, 85\]))

- md:is(281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000, md:native(`mul(3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000, 85)`, \[3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000, 85\]))

### md:eval(md:native(`mul(3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000, 85)`, \[3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000, 85\]), ?L140)

- md:eval(md:native(`mul(3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000, 85)`, \[3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000, 85\]), 281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000)

### md:all\_native(\[3314240134565353266999387579130131288000666286242049487118846032383059131291716864129885722968716753156177920000000000000000000, 85\])

Yes.

### md:is(?I127, md:native(`add(85, 1)`, \[85\]))

- md:is(86, md:native(`add(85, 1)`, \[85\]))

### md:eval(md:native(`add(85, 1)`, \[85\]), ?M140)

- md:eval(md:native(`add(85, 1)`, \[85\]), 86)

### md:all\_native(\[85\])

Yes.

### md:compare(le, 86, 100)

Yes.

### md:order(86, 100, ?N140)

- md:order(86, 100, "\<")

### md:srl\_compare(86, 100, ?O140)

- md:srl\_compare(86, 100, "\<")

### md:number(281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000, 86)`, \[281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000, 86\]))

- md:is(24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000, md:native(`mul(281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000, 86)`, \[281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000, 86\]))

### md:eval(md:native(`mul(281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000, 86)`, \[281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000, 86\]), ?P140)

- md:eval(md:native(`mul(281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000, 86)`, \[281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000, 86\]), 24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000)

### md:all\_native(\[281710411438055027694947944226061159480056634330574206405101912752560026159795933451040286452340924018275123200000000000000000000, 86\])

Yes.

### md:is(?I127, md:native(`add(86, 1)`, \[86\]))

- md:is(87, md:native(`add(86, 1)`, \[86\]))

### md:eval(md:native(`add(86, 1)`, \[86\]), ?Q140)

- md:eval(md:native(`add(86, 1)`, \[86\]), 87)

### md:all\_native(\[86\])

Yes.

### md:compare(le, 87, 100)

Yes.

### md:order(87, 100, ?R140)

- md:order(87, 100, "\<")

### md:srl\_compare(87, 100, ?S140)

- md:srl\_compare(87, 100, "\<")

### md:number(24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000, 87)`, \[24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000, 87\]))

- md:is(2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000, md:native(`mul(24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000, 87)`, \[24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000, 87\]))

### md:eval(md:native(`mul(24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000, 87)`, \[24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000, 87\]), ?T140)

- md:eval(md:native(`mul(24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000, 87)`, \[24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000, 87\]), 2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000)

### md:all\_native(\[24227095383672732381765523203441259715284870552429381750838764496720162249742450276789464634901319465571660595200000000000000000000, 87\])

Yes.

### md:is(?I127, md:native(`add(87, 1)`, \[87\]))

- md:is(88, md:native(`add(87, 1)`, \[87\]))

### md:eval(md:native(`add(87, 1)`, \[87\]), ?U140)

- md:eval(md:native(`add(87, 1)`, \[87\]), 88)

### md:all\_native(\[87\])

Yes.

### md:compare(le, 88, 100)

Yes.

### md:order(88, 100, ?V140)

- md:order(88, 100, "\<")

### md:srl\_compare(88, 100, ?W140)

- md:srl\_compare(88, 100, "\<")

### md:number(2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000, 88)`, \[2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000, 88\]))

- md:is(185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000, md:native(`mul(2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000, 88)`, \[2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000, 88\]))

### md:eval(md:native(`mul(2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000, 88)`, \[2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000, 88\]), ?X140)

- md:eval(md:native(`mul(2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000, 88)`, \[2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000, 88\]), 185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000)

### md:all\_native(\[2107757298379527717213600518699389595229783738061356212322972511214654115727593174080683423236414793504734471782400000000000000000000, 88\])

Yes.

### md:is(?I127, md:native(`add(88, 1)`, \[88\]))

- md:is(89, md:native(`add(88, 1)`, \[88\]))

### md:eval(md:native(`add(88, 1)`, \[88\]), ?Y140)

- md:eval(md:native(`add(88, 1)`, \[88\]), 89)

### md:all\_native(\[88\])

Yes.

### md:compare(le, 89, 100)

Yes.

### md:order(89, 100, ?Z140)

- md:order(89, 100, "\<")

### md:srl\_compare(89, 100, ?A141)

- md:srl\_compare(89, 100, "\<")

### md:number(185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000, 89)`, \[185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000, 89\]))

- md:is(16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000, md:native(`mul(185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000, 89)`, \[185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000, 89\]))

### md:eval(md:native(`mul(185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000, 89)`, \[185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000, 89\]), ?B141)

- md:eval(md:native(`mul(185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000, 89)`, \[185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000, 89\]), 16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000)

### md:all\_native(\[185482642257398439114796845645546284380220968949399346684421580986889562184028199319100141244804501828416633516851200000000000000000000, 89\])

Yes.

### md:is(?I127, md:native(`add(89, 1)`, \[89\]))

- md:is(90, md:native(`add(89, 1)`, \[89\]))

### md:eval(md:native(`add(89, 1)`, \[89\]), ?C141)

- md:eval(md:native(`add(89, 1)`, \[89\]), 90)

### md:all\_native(\[89\])

Yes.

### md:compare(le, 90, 100)

Yes.

### md:order(90, 100, ?D141)

- md:order(90, 100, "\<")

### md:srl\_compare(90, 100, ?E141)

- md:srl\_compare(90, 100, "\<")

### md:number(16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000, 90)`, \[16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000, 90\]))

- md:is(1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000, md:native(`mul(16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000, 90)`, \[16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000, 90\]))

### md:eval(md:native(`mul(16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000, 90)`, \[16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000, 90\]), ?F141)

- md:eval(md:native(`mul(16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000, 90)`, \[16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000, 90\]), 1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000)

### md:all\_native(\[16507955160908461081216919262453619309839666236496541854913520707833171034378509739399912570787600662729080382999756800000000000000000000, 90\])

Yes.

### md:is(?I127, md:native(`add(90, 1)`, \[90\]))

- md:is(91, md:native(`add(90, 1)`, \[90\]))

### md:eval(md:native(`add(90, 1)`, \[90\]), ?G141)

- md:eval(md:native(`add(90, 1)`, \[90\]), 91)

### md:all\_native(\[90\])

Yes.

### md:compare(le, 91, 100)

Yes.

### md:order(91, 100, ?H141)

- md:order(91, 100, "\<")

### md:srl\_compare(91, 100, ?I141)

- md:srl\_compare(91, 100, "\<")

### md:number(1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000, 91)`, \[1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000, 91\]))

- md:is(135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000, md:native(`mul(1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000, 91)`, \[1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000, 91\]))

### md:eval(md:native(`mul(1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000, 91)`, \[1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000, 91\]), ?J141)

- md:eval(md:native(`mul(1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000, 91)`, \[1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000, 91\]), 135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000)

### md:all\_native(\[1485715964481761497309522733620825737885569961284688766942216863704985393094065876545992131370884059645617234469978112000000000000000000000, 91\])

Yes.

### md:is(?I127, md:native(`add(91, 1)`, \[91\]))

- md:is(92, md:native(`add(91, 1)`, \[91\]))

### md:eval(md:native(`add(91, 1)`, \[91\]), ?K141)

- md:eval(md:native(`add(91, 1)`, \[91\]), 92)

### md:all\_native(\[91\])

Yes.

### md:compare(le, 92, 100)

Yes.

### md:order(92, 100, ?L141)

- md:order(92, 100, "\<")

### md:srl\_compare(92, 100, ?M141)

- md:srl\_compare(92, 100, "\<")

### md:number(135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000, 92)`, \[135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000, 92\]))

- md:is(12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000, md:native(`mul(135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000, 92)`, \[135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000, 92\]))

### md:eval(md:native(`mul(135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000, 92)`, \[135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000, 92\]), ?N141)

- md:eval(md:native(`mul(135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000, 92)`, \[135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000, 92\]), 12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000)

### md:all\_native(\[135200152767840296255166568759495142147586866476906677791741734597153670771559994765685283954750449427751168336768008192000000000000000000000, 92\])

Yes.

### md:is(?I127, md:native(`add(92, 1)`, \[92\]))

- md:is(93, md:native(`add(92, 1)`, \[92\]))

### md:eval(md:native(`add(92, 1)`, \[92\]), ?O141)

- md:eval(md:native(`add(92, 1)`, \[92\]), 93)

### md:all\_native(\[92\])

Yes.

### md:compare(le, 93, 100)

Yes.

### md:order(93, 100, ?P141)

- md:order(93, 100, "\<")

### md:srl\_compare(93, 100, ?Q141)

- md:srl\_compare(93, 100, "\<")

### md:number(12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000, 93)`, \[12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000, 93\]))

- md:is(1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000, md:native(`mul(12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000, 93)`, \[12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000, 93\]))

### md:eval(md:native(`mul(12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000, 93)`, \[12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000, 93\]), ?R141)

- md:eval(md:native(`mul(12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000, 93)`, \[12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000, 93\]), 1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000)

### md:all\_native(\[12438414054641307255475324325873553077577991715875414356840239582938137710983519518443046123837041347353107486982656753664000000000000000000000, 93\])

Yes.

### md:is(?I127, md:native(`add(93, 1)`, \[93\]))

- md:is(94, md:native(`add(93, 1)`, \[93\]))

### md:eval(md:native(`add(93, 1)`, \[93\]), ?S141)

- md:eval(md:native(`add(93, 1)`, \[93\]), 94)

### md:all\_native(\[93\])

Yes.

### md:compare(le, 94, 100)

Yes.

### md:order(94, 100, ?T141)

- md:order(94, 100, "\<")

### md:srl\_compare(94, 100, ?U141)

- md:srl\_compare(94, 100, "\<")

### md:number(1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000, 94)`, \[1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000, 94\]))

- md:is(108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000, md:native(`mul(1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000, 94)`, \[1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000, 94\]))

### md:eval(md:native(`mul(1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000, 94)`, \[1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000, 94\]), ?V141)

- md:eval(md:native(`mul(1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000, 94)`, \[1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000, 94\]), 108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000)

### md:all\_native(\[1156772507081641574759205162306240436214753229576413535186142281213246807121467315215203289516844845303838996289387078090752000000000000000000000, 94\])

Yes.

### md:is(?I127, md:native(`add(94, 1)`, \[94\]))

- md:is(95, md:native(`add(94, 1)`, \[94\]))

### md:eval(md:native(`add(94, 1)`, \[94\]), ?W141)

- md:eval(md:native(`add(94, 1)`, \[94\]), 95)

### md:all\_native(\[94\])

Yes.

### md:compare(le, 95, 100)

Yes.

### md:order(95, 100, ?X141)

- md:order(95, 100, "\<")

### md:srl\_compare(95, 100, ?Y141)

- md:srl\_compare(95, 100, "\<")

### md:number(108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000, 95)`, \[108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000, 95\]))

- md:is(10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000, md:native(`mul(108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000, 95)`, \[108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000, 95\]))

### md:eval(md:native(`mul(108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000, 95)`, \[108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000, 95\]), ?Z141)

- md:eval(md:native(`mul(108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000, 95)`, \[108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000, 95\]), 10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000)

### md:all\_native(\[108736615665674308027365285256786601004186803580182872307497374434045199869417927630229109214583415458560865651202385340530688000000000000000000000, 95\])

Yes.

### md:is(?I127, md:native(`add(95, 1)`, \[95\]))

- md:is(96, md:native(`add(95, 1)`, \[95\]))

### md:eval(md:native(`add(95, 1)`, \[95\]), ?A142)

- md:eval(md:native(`add(95, 1)`, \[95\]), 96)

### md:all\_native(\[95\])

Yes.

### md:compare(le, 96, 100)

Yes.

### md:order(96, 100, ?B142)

- md:order(96, 100, "\<")

### md:srl\_compare(96, 100, ?C142)

- md:srl\_compare(96, 100, "\<")

### md:number(10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000, 96)`, \[10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000, 96\]))

- md:is(991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000, md:native(`mul(10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000, 96)`, \[10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000, 96\]))

### md:eval(md:native(`mul(10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000, 96)`, \[10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000, 96\]), ?D142)

- md:eval(md:native(`mul(10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000, 96)`, \[10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000, 96\]), 991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000)

### md:all\_native(\[10329978488239059262599702099394727095397746340117372869212250571234293987594703124871765375385424468563282236864226607350415360000000000000000000000, 96\])

Yes.

### md:is(?I127, md:native(`add(96, 1)`, \[96\]))

- md:is(97, md:native(`add(96, 1)`, \[96\]))

### md:eval(md:native(`add(96, 1)`, \[96\]), ?E142)

- md:eval(md:native(`add(96, 1)`, \[96\]), 97)

### md:all\_native(\[96\])

Yes.

### md:compare(le, 97, 100)

Yes.

### md:order(97, 100, ?F142)

- md:order(97, 100, "\<")

### md:srl\_compare(97, 100, ?G142)

- md:srl\_compare(97, 100, "\<")

### md:number(991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000, 97)`, \[991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000, 97\]))

- md:is(96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000, md:native(`mul(991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000, 97)`, \[991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000, 97\]))

### md:eval(md:native(`mul(991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000, 97)`, \[991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000, 97\]), ?H142)

- md:eval(md:native(`mul(991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000, 97)`, \[991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000, 97\]), 96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000)

### md:all\_native(\[991677934870949689209571401541893801158183648651267795444376054838492222809091499987689476037000748982075094738965754305639874560000000000000000000000, 97\])

Yes.

### md:is(?I127, md:native(`add(97, 1)`, \[97\]))

- md:is(98, md:native(`add(97, 1)`, \[97\]))

### md:eval(md:native(`add(97, 1)`, \[97\]), ?I142)

- md:eval(md:native(`add(97, 1)`, \[97\]), 98)

### md:all\_native(\[97\])

Yes.

### md:compare(le, 98, 100)

Yes.

### md:order(98, 100, ?J142)

- md:order(98, 100, "\<")

### md:srl\_compare(98, 100, ?K142)

- md:srl\_compare(98, 100, "\<")

### md:number(96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000, 98)`, \[96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000, 98\]))

- md:is(9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000, md:native(`mul(96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000, 98)`, \[96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000, 98\]))

### md:eval(md:native(`mul(96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000, 98)`, \[96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000, 98\]), ?L142)

- md:eval(md:native(`mul(96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000, 98)`, \[96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000, 98\]), 9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000)

### md:all\_native(\[96192759682482119853328425949563698712343813919172976158104477319333745612481875498805879175589072651261284189679678167647067832320000000000000000000000, 98\])

Yes.

### md:is(?I127, md:native(`add(98, 1)`, \[98\]))

- md:is(99, md:native(`add(98, 1)`, \[98\]))

### md:eval(md:native(`add(98, 1)`, \[98\]), ?M142)

- md:eval(md:native(`add(98, 1)`, \[98\]), 99)

### md:all\_native(\[98\])

Yes.

### md:compare(le, 99, 100)

Yes.

### md:order(99, 100, ?N142)

- md:order(99, 100, "\<")

### md:srl\_compare(99, 100, ?O142)

- md:srl\_compare(99, 100, "\<")

### md:number(9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000, 99)`, \[9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000, 99\]))

- md:is(933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000, md:native(`mul(9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000, 99)`, \[9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000, 99\]))

### md:eval(md:native(`mul(9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000, 99)`, \[9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000, 99\]), ?P142)

- md:eval(md:native(`mul(9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000, 99)`, \[9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000, 99\]), 933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000)

### md:all\_native(\[9426890448883247745626185743057242473809693764078951663494238777294707070023223798882976159207729119823605850588608460429412647567360000000000000000000000, 99\])

Yes.

### md:is(?I127, md:native(`add(99, 1)`, \[99\]))

- md:is(100, md:native(`add(99, 1)`, \[99\]))

### md:eval(md:native(`add(99, 1)`, \[99\]), ?Q142)

- md:eval(md:native(`add(99, 1)`, \[99\]), 100)

### md:all\_native(\[99\])

Yes.

### md:compare(le, 100, 100)

Yes.

### md:order(100, 100, ?R142)

- md:order(100, 100, "=")

### md:srl\_compare(100, 100, ?S142)

- md:srl\_compare(100, 100, "=")

### md:number(933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000)

Yes.

### md:is(?M127, md:native(`mul(933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000, 100)`, \[933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000, 100\]))

- md:is(93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000, md:native(`mul(933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000, 100)`, \[933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000, 100\]))

### md:eval(md:native(`mul(933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000, 100)`, \[933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000, 100\]), ?T142)

- md:eval(md:native(`mul(933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000, 100)`, \[933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000, 100\]), 93326215443944152681699238856266700490715968264381621468592963895217599993229915608941463976156518286253697920827223758251185210916864000000000000000000000000)

### md:all\_native(\[933262154439441526816992388562667004907159682643816214685929638952175999932299156089414639761565182862536979208272237582511852109168640000000000000000000000, 100\])

Yes.

### md:is(?I127, md:native(`add(100, 1)`, \[100\]))

- md:is(101, md:native(`add(100, 1)`, \[100\]))

### md:eval(md:native(`add(100, 1)`, \[100\]), ?U142)

- md:eval(md:native(`add(100, 1)`, \[100\]), 101)

### md:all\_native(\[100\])

Yes.

### md:compare(le, 101, 100)

No.

### md:order(101, 100, ?V142)

- md:order(101, 100, "\>")

### md:srl\_compare(101, 100, ?W142)

- md:srl\_compare(101, 100, "\>")

### question 2(?X142)

- question 2(319770)

### together(?Y142)

- together(319770)

### split(?Z142, ?A143, ?B143)

- split(0, 8, 45)
- split(1, 7, 1440)
- split(2, 6, 13860)
- split(3, 5, 55440)
- split(4, 4, 103950)
- split(5, 3, 95040)
- split(6, 2, 41580)
- split(7, 1, 7920)
- split(8, 0, 495)

### md:number(1440)

Yes.

### md:number(13860)

Yes.

### md:number(55440)

Yes.

### md:number(103950)

Yes.

### md:number(95040)

Yes.

### md:number(41580)

Yes.

### md:number(7920)

Yes.

### md:number(495)

Yes.

### md:sum(\[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], ?C143)

- md:sum(\[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], 319770)

### md:added(\[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], 0, none, ?D143)

- md:added(\[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], 0, none, 319770)

### md:run(sum, \[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], ?E143, ?F143)

No answers.

### md:exactly(0, 45, ?G143)

- md:exactly(0, 45, 45)

### md:added(\[495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], 45, none, ?H143)

- md:added(\[495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], 45, none, 319770)

### md:run(sum, \[495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], ?I143, ?J143)

No answers.

### md:exactly(45, 495, ?K143)

- md:exactly(45, 495, 540)

### md:added(\[1440, 7920, 13860, 41580, 55440, 95040, 103950\], 540, none, ?L143)

- md:added(\[1440, 7920, 13860, 41580, 55440, 95040, 103950\], 540, none, 319770)

### md:run(sum, \[1440, 7920, 13860, 41580, 55440, 95040, 103950\], ?M143, ?N143)

No answers.

### md:exactly(540, 1440, ?O143)

- md:exactly(540, 1440, 1980)

### md:added(\[7920, 13860, 41580, 55440, 95040, 103950\], 1980, none, ?P143)

- md:added(\[7920, 13860, 41580, 55440, 95040, 103950\], 1980, none, 319770)

### md:run(sum, \[7920, 13860, 41580, 55440, 95040, 103950\], ?Q143, ?R143)

No answers.

### md:exactly(1980, 7920, ?S143)

- md:exactly(1980, 7920, 9900)

### md:added(\[13860, 41580, 55440, 95040, 103950\], 9900, none, ?T143)

- md:added(\[13860, 41580, 55440, 95040, 103950\], 9900, none, 319770)

### md:run(sum, \[13860, 41580, 55440, 95040, 103950\], ?U143, ?V143)

No answers.

### md:exactly(9900, 13860, ?W143)

- md:exactly(9900, 13860, 23760)

### md:added(\[41580, 55440, 95040, 103950\], 23760, none, ?X143)

- md:added(\[41580, 55440, 95040, 103950\], 23760, none, 319770)

### md:run(sum, \[41580, 55440, 95040, 103950\], ?Y143, ?Z143)

No answers.

### md:exactly(23760, 41580, ?A144)

- md:exactly(23760, 41580, 65340)

### md:added(\[55440, 95040, 103950\], 65340, none, ?B144)

- md:added(\[55440, 95040, 103950\], 65340, none, 319770)

### md:run(sum, \[55440, 95040, 103950\], ?C144, ?D144)

No answers.

### md:exactly(65340, 55440, ?E144)

- md:exactly(65340, 55440, 120780)

### md:added(\[95040, 103950\], 120780, none, ?F144)

- md:added(\[95040, 103950\], 120780, none, 319770)

### md:run(sum, \[95040, 103950\], ?G144, ?H144)

No answers.

### md:exactly(120780, 95040, ?I144)

- md:exactly(120780, 95040, 215820)

### md:added(\[103950\], 215820, none, ?J144)

- md:added(\[103950\], 215820, none, 319770)

### md:run(sum, \[103950\], ?K144, ?L144)

No answers.

### md:exactly(215820, 103950, ?M144)

- md:exactly(215820, 103950, 319770)

### md:added("\[\]", 319770, none, ?N144)

- md:added("\[\]", 319770, none, 319770)

### choose(12, ?O144, ?P144)

- choose(12, 0, 1)
- choose(12, 1, 12)
- choose(12, 2, 66)
- choose(12, 3, 220)
- choose(12, 4, 495)
- choose(12, 5, 792)
- choose(12, 6, 924)
- choose(12, 7, 792)
- choose(12, 8, 495)
- choose(12, 9, 220)
- choose(12, 10, 66)
- choose(12, 11, 12)
- choose(12, 12, 1)

### choose(10, ?Q144, ?R144)

- choose(10, 0, 1)
- choose(10, 1, 10)
- choose(10, 2, 45)
- choose(10, 3, 120)
- choose(10, 4, 210)
- choose(10, 5, 252)
- choose(10, 6, 210)
- choose(10, 7, 120)
- choose(10, 8, 45)
- choose(10, 9, 10)
- choose(10, 10, 1)

### md:compare(eq, 0, md:native(`sub(8, 0)`, \[8, 0\]))

No.

### md:eval(md:native(`sub(8, 0)`, \[8, 0\]), ?S144)

- md:eval(md:native(`sub(8, 0)`, \[8, 0\]), 8)

### md:all\_native(\[8, 0\])

Yes.

### md:compare(eq, 1, md:native(`sub(8, 0)`, \[8, 0\]))

No.

### md:compare(eq, 2, md:native(`sub(8, 0)`, \[8, 0\]))

No.

### md:compare(eq, 3, md:native(`sub(8, 0)`, \[8, 0\]))

No.

### md:compare(eq, 4, md:native(`sub(8, 0)`, \[8, 0\]))

No.

### md:compare(eq, 5, md:native(`sub(8, 0)`, \[8, 0\]))

No.

### md:compare(eq, 6, md:native(`sub(8, 0)`, \[8, 0\]))

No.

### md:compare(eq, 7, md:native(`sub(8, 0)`, \[8, 0\]))

No.

### md:compare(eq, 8, md:native(`sub(8, 0)`, \[8, 0\]))

Yes.

### md:is(?T144, md:native(`mul(1, 45)`, \[1, 45\]))

- md:is(45, md:native(`mul(1, 45)`, \[1, 45\]))

### md:eval(md:native(`mul(1, 45)`, \[1, 45\]), ?U144)

- md:eval(md:native(`mul(1, 45)`, \[1, 45\]), 45)

### md:all\_native(\[1, 45\])

Yes.

### md:compare(eq, 9, md:native(`sub(8, 0)`, \[8, 0\]))

No.

### md:compare(eq, 10, md:native(`sub(8, 0)`, \[8, 0\]))

No.

### md:compare(eq, 0, md:native(`sub(8, 1)`, \[8, 1\]))

No.

### md:eval(md:native(`sub(8, 1)`, \[8, 1\]), ?V144)

- md:eval(md:native(`sub(8, 1)`, \[8, 1\]), 7)

### md:all\_native(\[8, 1\])

Yes.

### md:compare(eq, 1, md:native(`sub(8, 1)`, \[8, 1\]))

No.

### md:compare(eq, 2, md:native(`sub(8, 1)`, \[8, 1\]))

No.

### md:compare(eq, 3, md:native(`sub(8, 1)`, \[8, 1\]))

No.

### md:compare(eq, 4, md:native(`sub(8, 1)`, \[8, 1\]))

No.

### md:compare(eq, 5, md:native(`sub(8, 1)`, \[8, 1\]))

No.

### md:compare(eq, 6, md:native(`sub(8, 1)`, \[8, 1\]))

No.

### md:compare(eq, 7, md:native(`sub(8, 1)`, \[8, 1\]))

Yes.

### md:is(?T144, md:native(`mul(12, 120)`, \[12, 120\]))

- md:is(1440, md:native(`mul(12, 120)`, \[12, 120\]))

### md:eval(md:native(`mul(12, 120)`, \[12, 120\]), ?W144)

- md:eval(md:native(`mul(12, 120)`, \[12, 120\]), 1440)

### md:all\_native(\[12, 120\])

Yes.

### md:compare(eq, 8, md:native(`sub(8, 1)`, \[8, 1\]))

No.

### md:compare(eq, 9, md:native(`sub(8, 1)`, \[8, 1\]))

No.

### md:compare(eq, 10, md:native(`sub(8, 1)`, \[8, 1\]))

No.

### md:compare(eq, 0, md:native(`sub(8, 2)`, \[8, 2\]))

No.

### md:eval(md:native(`sub(8, 2)`, \[8, 2\]), ?X144)

- md:eval(md:native(`sub(8, 2)`, \[8, 2\]), 6)

### md:all\_native(\[8, 2\])

Yes.

### md:compare(eq, 1, md:native(`sub(8, 2)`, \[8, 2\]))

No.

### md:compare(eq, 2, md:native(`sub(8, 2)`, \[8, 2\]))

No.

### md:compare(eq, 3, md:native(`sub(8, 2)`, \[8, 2\]))

No.

### md:compare(eq, 4, md:native(`sub(8, 2)`, \[8, 2\]))

No.

### md:compare(eq, 5, md:native(`sub(8, 2)`, \[8, 2\]))

No.

### md:compare(eq, 6, md:native(`sub(8, 2)`, \[8, 2\]))

Yes.

### md:number(210)

Yes.

### md:is(?T144, md:native(`mul(66, 210)`, \[66, 210\]))

- md:is(13860, md:native(`mul(66, 210)`, \[66, 210\]))

### md:eval(md:native(`mul(66, 210)`, \[66, 210\]), ?Y144)

- md:eval(md:native(`mul(66, 210)`, \[66, 210\]), 13860)

### md:all\_native(\[66, 210\])

Yes.

### md:compare(eq, 7, md:native(`sub(8, 2)`, \[8, 2\]))

No.

### md:compare(eq, 8, md:native(`sub(8, 2)`, \[8, 2\]))

No.

### md:compare(eq, 9, md:native(`sub(8, 2)`, \[8, 2\]))

No.

### md:compare(eq, 10, md:native(`sub(8, 2)`, \[8, 2\]))

No.

### md:compare(eq, 0, md:native(`sub(8, 3)`, \[8, 3\]))

No.

### md:eval(md:native(`sub(8, 3)`, \[8, 3\]), ?Z144)

- md:eval(md:native(`sub(8, 3)`, \[8, 3\]), 5)

### md:all\_native(\[8, 3\])

Yes.

### md:compare(eq, 1, md:native(`sub(8, 3)`, \[8, 3\]))

No.

### md:compare(eq, 2, md:native(`sub(8, 3)`, \[8, 3\]))

No.

### md:compare(eq, 3, md:native(`sub(8, 3)`, \[8, 3\]))

No.

### md:compare(eq, 4, md:native(`sub(8, 3)`, \[8, 3\]))

No.

### md:compare(eq, 5, md:native(`sub(8, 3)`, \[8, 3\]))

Yes.

### md:number(220)

Yes.

### md:number(252)

Yes.

### md:is(?T144, md:native(`mul(220, 252)`, \[220, 252\]))

- md:is(55440, md:native(`mul(220, 252)`, \[220, 252\]))

### md:eval(md:native(`mul(220, 252)`, \[220, 252\]), ?A145)

- md:eval(md:native(`mul(220, 252)`, \[220, 252\]), 55440)

### md:all\_native(\[220, 252\])

Yes.

### md:compare(eq, 6, md:native(`sub(8, 3)`, \[8, 3\]))

No.

### md:compare(eq, 7, md:native(`sub(8, 3)`, \[8, 3\]))

No.

### md:compare(eq, 8, md:native(`sub(8, 3)`, \[8, 3\]))

No.

### md:compare(eq, 9, md:native(`sub(8, 3)`, \[8, 3\]))

No.

### md:compare(eq, 10, md:native(`sub(8, 3)`, \[8, 3\]))

No.

### md:compare(eq, 0, md:native(`sub(8, 4)`, \[8, 4\]))

No.

### md:eval(md:native(`sub(8, 4)`, \[8, 4\]), ?B145)

- md:eval(md:native(`sub(8, 4)`, \[8, 4\]), 4)

### md:all\_native(\[8, 4\])

Yes.

### md:compare(eq, 1, md:native(`sub(8, 4)`, \[8, 4\]))

No.

### md:compare(eq, 2, md:native(`sub(8, 4)`, \[8, 4\]))

No.

### md:compare(eq, 3, md:native(`sub(8, 4)`, \[8, 4\]))

No.

### md:compare(eq, 4, md:native(`sub(8, 4)`, \[8, 4\]))

Yes.

### md:is(?T144, md:native(`mul(495, 210)`, \[495, 210\]))

- md:is(103950, md:native(`mul(495, 210)`, \[495, 210\]))

### md:eval(md:native(`mul(495, 210)`, \[495, 210\]), ?C145)

- md:eval(md:native(`mul(495, 210)`, \[495, 210\]), 103950)

### md:all\_native(\[495, 210\])

Yes.

### md:compare(eq, 5, md:native(`sub(8, 4)`, \[8, 4\]))

No.

### md:compare(eq, 6, md:native(`sub(8, 4)`, \[8, 4\]))

No.

### md:compare(eq, 7, md:native(`sub(8, 4)`, \[8, 4\]))

No.

### md:compare(eq, 8, md:native(`sub(8, 4)`, \[8, 4\]))

No.

### md:compare(eq, 9, md:native(`sub(8, 4)`, \[8, 4\]))

No.

### md:compare(eq, 10, md:native(`sub(8, 4)`, \[8, 4\]))

No.

### md:compare(eq, 0, md:native(`sub(8, 5)`, \[8, 5\]))

No.

### md:eval(md:native(`sub(8, 5)`, \[8, 5\]), ?D145)

- md:eval(md:native(`sub(8, 5)`, \[8, 5\]), 3)

### md:all\_native(\[8, 5\])

Yes.

### md:compare(eq, 1, md:native(`sub(8, 5)`, \[8, 5\]))

No.

### md:compare(eq, 2, md:native(`sub(8, 5)`, \[8, 5\]))

No.

### md:compare(eq, 3, md:native(`sub(8, 5)`, \[8, 5\]))

Yes.

### md:number(792)

Yes.

### md:is(?T144, md:native(`mul(792, 120)`, \[792, 120\]))

- md:is(95040, md:native(`mul(792, 120)`, \[792, 120\]))

### md:eval(md:native(`mul(792, 120)`, \[792, 120\]), ?E145)

- md:eval(md:native(`mul(792, 120)`, \[792, 120\]), 95040)

### md:all\_native(\[792, 120\])

Yes.

### md:compare(eq, 4, md:native(`sub(8, 5)`, \[8, 5\]))

No.

### md:compare(eq, 5, md:native(`sub(8, 5)`, \[8, 5\]))

No.

### md:compare(eq, 6, md:native(`sub(8, 5)`, \[8, 5\]))

No.

### md:compare(eq, 7, md:native(`sub(8, 5)`, \[8, 5\]))

No.

### md:compare(eq, 8, md:native(`sub(8, 5)`, \[8, 5\]))

No.

### md:compare(eq, 9, md:native(`sub(8, 5)`, \[8, 5\]))

No.

### md:compare(eq, 10, md:native(`sub(8, 5)`, \[8, 5\]))

No.

### md:compare(eq, 0, md:native(`sub(8, 6)`, \[8, 6\]))

No.

### md:eval(md:native(`sub(8, 6)`, \[8, 6\]), ?F145)

- md:eval(md:native(`sub(8, 6)`, \[8, 6\]), 2)

### md:all\_native(\[8, 6\])

Yes.

### md:compare(eq, 1, md:native(`sub(8, 6)`, \[8, 6\]))

No.

### md:compare(eq, 2, md:native(`sub(8, 6)`, \[8, 6\]))

Yes.

### md:number(924)

Yes.

### md:is(?T144, md:native(`mul(924, 45)`, \[924, 45\]))

- md:is(41580, md:native(`mul(924, 45)`, \[924, 45\]))

### md:eval(md:native(`mul(924, 45)`, \[924, 45\]), ?G145)

- md:eval(md:native(`mul(924, 45)`, \[924, 45\]), 41580)

### md:all\_native(\[924, 45\])

Yes.

### md:compare(eq, 3, md:native(`sub(8, 6)`, \[8, 6\]))

No.

### md:compare(eq, 4, md:native(`sub(8, 6)`, \[8, 6\]))

No.

### md:compare(eq, 5, md:native(`sub(8, 6)`, \[8, 6\]))

No.

### md:compare(eq, 6, md:native(`sub(8, 6)`, \[8, 6\]))

No.

### md:compare(eq, 7, md:native(`sub(8, 6)`, \[8, 6\]))

No.

### md:compare(eq, 8, md:native(`sub(8, 6)`, \[8, 6\]))

No.

### md:compare(eq, 9, md:native(`sub(8, 6)`, \[8, 6\]))

No.

### md:compare(eq, 10, md:native(`sub(8, 6)`, \[8, 6\]))

No.

### md:compare(eq, 0, md:native(`sub(8, 7)`, \[8, 7\]))

No.

### md:eval(md:native(`sub(8, 7)`, \[8, 7\]), ?H145)

- md:eval(md:native(`sub(8, 7)`, \[8, 7\]), 1)

### md:all\_native(\[8, 7\])

Yes.

### md:compare(eq, 1, md:native(`sub(8, 7)`, \[8, 7\]))

Yes.

### md:is(?T144, md:native(`mul(792, 10)`, \[792, 10\]))

- md:is(7920, md:native(`mul(792, 10)`, \[792, 10\]))

### md:eval(md:native(`mul(792, 10)`, \[792, 10\]), ?I145)

- md:eval(md:native(`mul(792, 10)`, \[792, 10\]), 7920)

### md:all\_native(\[792, 10\])

Yes.

### md:compare(eq, 2, md:native(`sub(8, 7)`, \[8, 7\]))

No.

### md:compare(eq, 3, md:native(`sub(8, 7)`, \[8, 7\]))

No.

### md:compare(eq, 4, md:native(`sub(8, 7)`, \[8, 7\]))

No.

### md:compare(eq, 5, md:native(`sub(8, 7)`, \[8, 7\]))

No.

### md:compare(eq, 6, md:native(`sub(8, 7)`, \[8, 7\]))

No.

### md:compare(eq, 7, md:native(`sub(8, 7)`, \[8, 7\]))

No.

### md:compare(eq, 8, md:native(`sub(8, 7)`, \[8, 7\]))

No.

### md:compare(eq, 9, md:native(`sub(8, 7)`, \[8, 7\]))

No.

### md:compare(eq, 10, md:native(`sub(8, 7)`, \[8, 7\]))

No.

### md:compare(eq, 0, md:native(`sub(8, 8)`, \[8, 8\]))

Yes.

### md:eval(md:native(`sub(8, 8)`, \[8, 8\]), ?J145)

- md:eval(md:native(`sub(8, 8)`, \[8, 8\]), 0)

### md:all\_native(\[8, 8\])

Yes.

### md:is(?T144, md:native(`mul(495, 1)`, \[495, 1\]))

- md:is(495, md:native(`mul(495, 1)`, \[495, 1\]))

### md:eval(md:native(`mul(495, 1)`, \[495, 1\]), ?K145)

- md:eval(md:native(`mul(495, 1)`, \[495, 1\]), 495)

### md:all\_native(\[495, 1\])

Yes.

### md:compare(eq, 1, md:native(`sub(8, 8)`, \[8, 8\]))

No.

### md:compare(eq, 2, md:native(`sub(8, 8)`, \[8, 8\]))

No.

### md:compare(eq, 3, md:native(`sub(8, 8)`, \[8, 8\]))

No.

### md:compare(eq, 4, md:native(`sub(8, 8)`, \[8, 8\]))

No.

### md:compare(eq, 5, md:native(`sub(8, 8)`, \[8, 8\]))

No.

### md:compare(eq, 6, md:native(`sub(8, 8)`, \[8, 8\]))

No.

### md:compare(eq, 7, md:native(`sub(8, 8)`, \[8, 8\]))

No.

### md:compare(eq, 8, md:native(`sub(8, 8)`, \[8, 8\]))

No.

### md:compare(eq, 9, md:native(`sub(8, 8)`, \[8, 8\]))

No.

### md:compare(eq, 10, md:native(`sub(8, 8)`, \[8, 8\]))

No.

### md:compare(eq, 0, md:native(`sub(8, 9)`, \[8, 9\]))

No.

### md:eval(md:native(`sub(8, 9)`, \[8, 9\]), ?L145)

- md:eval(md:native(`sub(8, 9)`, \[8, 9\]), -1)

### md:all\_native(\[8, 9\])

Yes.

### md:order(0, -1, ?M145)

- md:order(0, -1, "\>")

### md:srl\_compare(0, -1, ?N145)

- md:srl\_compare(0, -1, "\>")

### md:compare(eq, 1, md:native(`sub(8, 9)`, \[8, 9\]))

No.

### md:order(1, -1, ?O145)

- md:order(1, -1, "\>")

### md:srl\_compare(1, -1, ?P145)

- md:srl\_compare(1, -1, "\>")

### md:compare(eq, 2, md:native(`sub(8, 9)`, \[8, 9\]))

No.

### md:order(2, -1, ?Q145)

- md:order(2, -1, "\>")

### md:srl\_compare(2, -1, ?R145)

- md:srl\_compare(2, -1, "\>")

### md:compare(eq, 3, md:native(`sub(8, 9)`, \[8, 9\]))

No.

### md:order(3, -1, ?S145)

- md:order(3, -1, "\>")

### md:srl\_compare(3, -1, ?T145)

- md:srl\_compare(3, -1, "\>")

### md:compare(eq, 4, md:native(`sub(8, 9)`, \[8, 9\]))

No.

### md:order(4, -1, ?U145)

- md:order(4, -1, "\>")

### md:srl\_compare(4, -1, ?V145)

- md:srl\_compare(4, -1, "\>")

### md:compare(eq, 5, md:native(`sub(8, 9)`, \[8, 9\]))

No.

### md:order(5, -1, ?W145)

- md:order(5, -1, "\>")

### md:srl\_compare(5, -1, ?X145)

- md:srl\_compare(5, -1, "\>")

### md:compare(eq, 6, md:native(`sub(8, 9)`, \[8, 9\]))

No.

### md:order(6, -1, ?Y145)

- md:order(6, -1, "\>")

### md:srl\_compare(6, -1, ?Z145)

- md:srl\_compare(6, -1, "\>")

### md:compare(eq, 7, md:native(`sub(8, 9)`, \[8, 9\]))

No.

### md:order(7, -1, ?A146)

- md:order(7, -1, "\>")

### md:srl\_compare(7, -1, ?B146)

- md:srl\_compare(7, -1, "\>")

### md:compare(eq, 8, md:native(`sub(8, 9)`, \[8, 9\]))

No.

### md:order(8, -1, ?C146)

- md:order(8, -1, "\>")

### md:srl\_compare(8, -1, ?D146)

- md:srl\_compare(8, -1, "\>")

### md:compare(eq, 9, md:native(`sub(8, 9)`, \[8, 9\]))

No.

### md:order(9, -1, ?E146)

- md:order(9, -1, "\>")

### md:srl\_compare(9, -1, ?F146)

- md:srl\_compare(9, -1, "\>")

### md:compare(eq, 10, md:native(`sub(8, 9)`, \[8, 9\]))

No.

### md:order(10, -1, ?G146)

- md:order(10, -1, "\>")

### md:srl\_compare(10, -1, ?H146)

- md:srl\_compare(10, -1, "\>")

### md:compare(eq, 0, md:native(`sub(8, 10)`, \[8, 10\]))

No.

### md:eval(md:native(`sub(8, 10)`, \[8, 10\]), ?I146)

- md:eval(md:native(`sub(8, 10)`, \[8, 10\]), -2)

### md:all\_native(\[8, 10\])

Yes.

### md:order(0, -2, ?J146)

- md:order(0, -2, "\>")

### md:srl\_compare(0, -2, ?K146)

- md:srl\_compare(0, -2, "\>")

### md:compare(eq, 1, md:native(`sub(8, 10)`, \[8, 10\]))

No.

### md:order(1, -2, ?L146)

- md:order(1, -2, "\>")

### md:srl\_compare(1, -2, ?M146)

- md:srl\_compare(1, -2, "\>")

### md:compare(eq, 2, md:native(`sub(8, 10)`, \[8, 10\]))

No.

### md:order(2, -2, ?N146)

- md:order(2, -2, "\>")

### md:srl\_compare(2, -2, ?O146)

- md:srl\_compare(2, -2, "\>")

### md:compare(eq, 3, md:native(`sub(8, 10)`, \[8, 10\]))

No.

### md:order(3, -2, ?P146)

- md:order(3, -2, "\>")

### md:srl\_compare(3, -2, ?Q146)

- md:srl\_compare(3, -2, "\>")

### md:compare(eq, 4, md:native(`sub(8, 10)`, \[8, 10\]))

No.

### md:order(4, -2, ?R146)

- md:order(4, -2, "\>")

### md:srl\_compare(4, -2, ?S146)

- md:srl\_compare(4, -2, "\>")

### md:compare(eq, 5, md:native(`sub(8, 10)`, \[8, 10\]))

No.

### md:order(5, -2, ?T146)

- md:order(5, -2, "\>")

### md:srl\_compare(5, -2, ?U146)

- md:srl\_compare(5, -2, "\>")

### md:compare(eq, 6, md:native(`sub(8, 10)`, \[8, 10\]))

No.

### md:order(6, -2, ?V146)

- md:order(6, -2, "\>")

### md:srl\_compare(6, -2, ?W146)

- md:srl\_compare(6, -2, "\>")

### md:compare(eq, 7, md:native(`sub(8, 10)`, \[8, 10\]))

No.

### md:order(7, -2, ?X146)

- md:order(7, -2, "\>")

### md:srl\_compare(7, -2, ?Y146)

- md:srl\_compare(7, -2, "\>")

### md:compare(eq, 8, md:native(`sub(8, 10)`, \[8, 10\]))

No.

### md:order(8, -2, ?Z146)

- md:order(8, -2, "\>")

### md:srl\_compare(8, -2, ?A147)

- md:srl\_compare(8, -2, "\>")

### md:compare(eq, 9, md:native(`sub(8, 10)`, \[8, 10\]))

No.

### md:order(9, -2, ?B147)

- md:order(9, -2, "\>")

### md:srl\_compare(9, -2, ?C147)

- md:srl\_compare(9, -2, "\>")

### md:compare(eq, 10, md:native(`sub(8, 10)`, \[8, 10\]))

No.

### md:order(10, -2, ?D147)

- md:order(10, -2, "\>")

### md:srl\_compare(10, -2, ?E147)

- md:srl\_compare(10, -2, "\>")

### md:compare(eq, 0, md:native(`sub(8, 11)`, \[8, 11\]))

No.

### md:eval(md:native(`sub(8, 11)`, \[8, 11\]), ?F147)

- md:eval(md:native(`sub(8, 11)`, \[8, 11\]), -3)

### md:all\_native(\[8, 11\])

Yes.

### md:order(0, -3, ?G147)

- md:order(0, -3, "\>")

### md:srl\_compare(0, -3, ?H147)

- md:srl\_compare(0, -3, "\>")

### md:compare(eq, 1, md:native(`sub(8, 11)`, \[8, 11\]))

No.

### md:order(1, -3, ?I147)

- md:order(1, -3, "\>")

### md:srl\_compare(1, -3, ?J147)

- md:srl\_compare(1, -3, "\>")

### md:compare(eq, 2, md:native(`sub(8, 11)`, \[8, 11\]))

No.

### md:order(2, -3, ?K147)

- md:order(2, -3, "\>")

### md:srl\_compare(2, -3, ?L147)

- md:srl\_compare(2, -3, "\>")

### md:compare(eq, 3, md:native(`sub(8, 11)`, \[8, 11\]))

No.

### md:order(3, -3, ?M147)

- md:order(3, -3, "\>")

### md:srl\_compare(3, -3, ?N147)

- md:srl\_compare(3, -3, "\>")

### md:compare(eq, 4, md:native(`sub(8, 11)`, \[8, 11\]))

No.

### md:order(4, -3, ?O147)

- md:order(4, -3, "\>")

### md:srl\_compare(4, -3, ?P147)

- md:srl\_compare(4, -3, "\>")

### md:compare(eq, 5, md:native(`sub(8, 11)`, \[8, 11\]))

No.

### md:order(5, -3, ?Q147)

- md:order(5, -3, "\>")

### md:srl\_compare(5, -3, ?R147)

- md:srl\_compare(5, -3, "\>")

### md:compare(eq, 6, md:native(`sub(8, 11)`, \[8, 11\]))

No.

### md:order(6, -3, ?S147)

- md:order(6, -3, "\>")

### md:srl\_compare(6, -3, ?T147)

- md:srl\_compare(6, -3, "\>")

### md:compare(eq, 7, md:native(`sub(8, 11)`, \[8, 11\]))

No.

### md:order(7, -3, ?U147)

- md:order(7, -3, "\>")

### md:srl\_compare(7, -3, ?V147)

- md:srl\_compare(7, -3, "\>")

### md:compare(eq, 8, md:native(`sub(8, 11)`, \[8, 11\]))

No.

### md:order(8, -3, ?W147)

- md:order(8, -3, "\>")

### md:srl\_compare(8, -3, ?X147)

- md:srl\_compare(8, -3, "\>")

### md:compare(eq, 9, md:native(`sub(8, 11)`, \[8, 11\]))

No.

### md:order(9, -3, ?Y147)

- md:order(9, -3, "\>")

### md:srl\_compare(9, -3, ?Z147)

- md:srl\_compare(9, -3, "\>")

### md:compare(eq, 10, md:native(`sub(8, 11)`, \[8, 11\]))

No.

### md:order(10, -3, ?A148)

- md:order(10, -3, "\>")

### md:srl\_compare(10, -3, ?B148)

- md:srl\_compare(10, -3, "\>")

### md:compare(eq, 0, md:native(`sub(8, 12)`, \[8, 12\]))

No.

### md:eval(md:native(`sub(8, 12)`, \[8, 12\]), ?C148)

- md:eval(md:native(`sub(8, 12)`, \[8, 12\]), -4)

### md:all\_native(\[8, 12\])

Yes.

### md:order(0, -4, ?D148)

- md:order(0, -4, "\>")

### md:srl\_compare(0, -4, ?E148)

- md:srl\_compare(0, -4, "\>")

### md:compare(eq, 1, md:native(`sub(8, 12)`, \[8, 12\]))

No.

### md:order(1, -4, ?F148)

- md:order(1, -4, "\>")

### md:srl\_compare(1, -4, ?G148)

- md:srl\_compare(1, -4, "\>")

### md:compare(eq, 2, md:native(`sub(8, 12)`, \[8, 12\]))

No.

### md:order(2, -4, ?H148)

- md:order(2, -4, "\>")

### md:srl\_compare(2, -4, ?I148)

- md:srl\_compare(2, -4, "\>")

### md:compare(eq, 3, md:native(`sub(8, 12)`, \[8, 12\]))

No.

### md:order(3, -4, ?J148)

- md:order(3, -4, "\>")

### md:srl\_compare(3, -4, ?K148)

- md:srl\_compare(3, -4, "\>")

### md:compare(eq, 4, md:native(`sub(8, 12)`, \[8, 12\]))

No.

### md:order(4, -4, ?L148)

- md:order(4, -4, "\>")

### md:srl\_compare(4, -4, ?M148)

- md:srl\_compare(4, -4, "\>")

### md:compare(eq, 5, md:native(`sub(8, 12)`, \[8, 12\]))

No.

### md:order(5, -4, ?N148)

- md:order(5, -4, "\>")

### md:srl\_compare(5, -4, ?O148)

- md:srl\_compare(5, -4, "\>")

### md:compare(eq, 6, md:native(`sub(8, 12)`, \[8, 12\]))

No.

### md:order(6, -4, ?P148)

- md:order(6, -4, "\>")

### md:srl\_compare(6, -4, ?Q148)

- md:srl\_compare(6, -4, "\>")

### md:compare(eq, 7, md:native(`sub(8, 12)`, \[8, 12\]))

No.

### md:order(7, -4, ?R148)

- md:order(7, -4, "\>")

### md:srl\_compare(7, -4, ?S148)

- md:srl\_compare(7, -4, "\>")

### md:compare(eq, 8, md:native(`sub(8, 12)`, \[8, 12\]))

No.

### md:order(8, -4, ?T148)

- md:order(8, -4, "\>")

### md:srl\_compare(8, -4, ?U148)

- md:srl\_compare(8, -4, "\>")

### md:compare(eq, 9, md:native(`sub(8, 12)`, \[8, 12\]))

No.

### md:order(9, -4, ?V148)

- md:order(9, -4, "\>")

### md:srl\_compare(9, -4, ?W148)

- md:srl\_compare(9, -4, "\>")

### md:compare(eq, 10, md:native(`sub(8, 12)`, \[8, 12\]))

No.

### md:order(10, -4, ?X148)

- md:order(10, -4, "\>")

### md:srl\_compare(10, -4, ?Y148)

- md:srl\_compare(10, -4, "\>")

### question 3(?Z148)

- question 3(2704156)

### choose(24, 12, ?A149)

- choose(24, 12, 2704156)

### question 4(?B149)

- question 4(100891344545564193334812497256)

### choose(100, 50, ?C149)

- choose(100, 50, 100891344545564193334812497256)

### question 5(?D149, ?E149)

- question 5(12, 4096)

### row\_sum(?F149, ?G149)

- row\_sum(12, 4096)

### md:sum(\[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], ?H149)

- md:sum(\[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 4096)

### md:added(\[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 0, none, ?I149)

- md:added(\[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 0, none, 4096)

### md:run(sum, \[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], ?J149, ?K149)

No answers.

### md:exactly(0, 1, ?L149)

- md:exactly(0, 1, 1)

### md:added(\[1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 1, none, ?M149)

- md:added(\[1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 1, none, 4096)

### md:run(sum, \[1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], ?N149, ?O149)

No answers.

### md:exactly(1, 1, ?P149)

- md:exactly(1, 1, 2)

### md:added(\[12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 2, none, ?Q149)

- md:added(\[12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 2, none, 4096)

### md:run(sum, \[12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], ?R149, ?S149)

No answers.

### md:exactly(2, 12, ?T149)

- md:exactly(2, 12, 14)

### md:added(\[12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 14, none, ?U149)

- md:added(\[12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 14, none, 4096)

### md:run(sum, \[12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], ?V149, ?W149)

No answers.

### md:exactly(14, 12, ?X149)

- md:exactly(14, 12, 26)

### md:added(\[66, 66, 220, 220, 495, 495, 792, 792, 924\], 26, none, ?Y149)

- md:added(\[66, 66, 220, 220, 495, 495, 792, 792, 924\], 26, none, 4096)

### md:run(sum, \[66, 66, 220, 220, 495, 495, 792, 792, 924\], ?Z149, ?A150)

No answers.

### md:exactly(26, 66, ?B150)

- md:exactly(26, 66, 92)

### md:added(\[66, 220, 220, 495, 495, 792, 792, 924\], 92, none, ?C150)

- md:added(\[66, 220, 220, 495, 495, 792, 792, 924\], 92, none, 4096)

### md:run(sum, \[66, 220, 220, 495, 495, 792, 792, 924\], ?D150, ?E150)

No answers.

### md:exactly(92, 66, ?F150)

- md:exactly(92, 66, 158)

### md:added(\[220, 220, 495, 495, 792, 792, 924\], 158, none, ?G150)

- md:added(\[220, 220, 495, 495, 792, 792, 924\], 158, none, 4096)

### md:run(sum, \[220, 220, 495, 495, 792, 792, 924\], ?H150, ?I150)

No answers.

### md:exactly(158, 220, ?J150)

- md:exactly(158, 220, 378)

### md:added(\[220, 495, 495, 792, 792, 924\], 378, none, ?K150)

- md:added(\[220, 495, 495, 792, 792, 924\], 378, none, 4096)

### md:run(sum, \[220, 495, 495, 792, 792, 924\], ?L150, ?M150)

No answers.

### md:exactly(378, 220, ?N150)

- md:exactly(378, 220, 598)

### md:added(\[495, 495, 792, 792, 924\], 598, none, ?O150)

- md:added(\[495, 495, 792, 792, 924\], 598, none, 4096)

### md:run(sum, \[495, 495, 792, 792, 924\], ?P150, ?Q150)

No answers.

### md:exactly(598, 495, ?R150)

- md:exactly(598, 495, 1093)

### md:added(\[495, 792, 792, 924\], 1093, none, ?S150)

- md:added(\[495, 792, 792, 924\], 1093, none, 4096)

### md:run(sum, \[495, 792, 792, 924\], ?T150, ?U150)

No answers.

### md:exactly(1093, 495, ?V150)

- md:exactly(1093, 495, 1588)

### md:added(\[792, 792, 924\], 1588, none, ?W150)

- md:added(\[792, 792, 924\], 1588, none, 4096)

### md:run(sum, \[792, 792, 924\], ?X150, ?Y150)

No answers.

### md:exactly(1588, 792, ?Z150)

- md:exactly(1588, 792, 2380)

### md:added(\[792, 924\], 2380, none, ?A151)

- md:added(\[792, 924\], 2380, none, 4096)

### md:run(sum, \[792, 924\], ?B151, ?C151)

No answers.

### md:exactly(2380, 792, ?D151)

- md:exactly(2380, 792, 3172)

### md:added(\[924\], 3172, none, ?E151)

- md:added(\[924\], 3172, none, 4096)

### md:run(sum, \[924\], ?F151, ?G151)

No answers.

### md:exactly(3172, 924, ?H151)

- md:exactly(3172, 924, 4096)

### md:added("\[\]", 4096, none, ?I151)

- md:added("\[\]", 4096, none, 4096)

### check 1 holds(?J151)

- check 1 holds(319770)

### choose(22, 8, 319770)

Yes.

### check 1 fails(?K151)

No answers.

### check 1 holds(319770)

Yes.

### check 2 holds(?L151, ?M151)

- check 2 holds(12, 4096)

### md:number(4096)

Yes.

### md:compare(eq, 4096, `pow(2, 12)`)

Yes.

### md:eval(`pow(2, 12)`, ?N151)

- md:eval(`pow(2, 12)`, 4096)

### md:eval\_args(\[2, 12\], ?O151)

- md:eval\_args(\[2, 12\], \[2, 12\])

### md:apply(pow, \[2, 12\], ?P151)

- md:apply(pow, \[2, 12\], 4096)

### md:calculate(pow, \[2, 12\], ?Q151)

- md:calculate(pow, \[2, 12\], 4096)

### md:shortest(4096, 0, ?R151)

- md:shortest(4096, 0, 4096)

### md:order(4096, 4096, ?S151)

- md:order(4096, 4096, "=")

### md:srl\_compare(4096, 4096, ?T151)

- md:srl\_compare(4096, 4096, "=")

### check 2 fails(?U151, ?V151)

No answers.

### check 2 holds(12, 4096)

Yes.

### together(319770)

Yes.

### choose(24, 12, 2704156)

Yes.

### choose(100, 50, 100891344545564193334812497256)

Yes.

### row\_sum(12, 4096)

Yes.

### split(0, 8, 45)

Yes.

### md:added(\[45, 495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], 0, none, 319770)

Yes.

### md:added(\[495, 1440, 7920, 13860, 41580, 55440, 95040, 103950\], 45, none, 319770)

Yes.

### md:added(\[1440, 7920, 13860, 41580, 55440, 95040, 103950\], 540, none, 319770)

Yes.

### md:added(\[7920, 13860, 41580, 55440, 95040, 103950\], 1980, none, 319770)

Yes.

### md:added(\[13860, 41580, 55440, 95040, 103950\], 9900, none, 319770)

Yes.

### md:added(\[41580, 55440, 95040, 103950\], 23760, none, 319770)

Yes.

### md:added(\[55440, 95040, 103950\], 65340, none, 319770)

Yes.

### md:added(\[95040, 103950\], 120780, none, 319770)

Yes.

### md:added(\[103950\], 215820, none, 319770)

Yes.

### md:added("\[\]", 319770, none, 319770)

Yes.

### md:added(\[1, 1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 0, none, 4096)

Yes.

### md:added(\[1, 12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 1, none, 4096)

Yes.

### md:added(\[12, 12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 2, none, 4096)

Yes.

### md:added(\[12, 66, 66, 220, 220, 495, 495, 792, 792, 924\], 14, none, 4096)

Yes.

### md:added(\[66, 66, 220, 220, 495, 495, 792, 792, 924\], 26, none, 4096)

Yes.

### md:added(\[66, 220, 220, 495, 495, 792, 792, 924\], 92, none, 4096)

Yes.

### md:added(\[220, 220, 495, 495, 792, 792, 924\], 158, none, 4096)

Yes.

### md:added(\[220, 495, 495, 792, 792, 924\], 378, none, 4096)

Yes.

### md:added(\[495, 495, 792, 792, 924\], 598, none, 4096)

Yes.

### md:added(\[495, 792, 792, 924\], 1093, none, 4096)

Yes.

### md:added(\[792, 792, 924\], 1588, none, 4096)

Yes.

### md:added(\[792, 924\], 2380, none, 4096)

Yes.

### md:added(\[924\], 3172, none, 4096)

Yes.

### md:added("\[\]", 4096, none, 4096)

Yes.
