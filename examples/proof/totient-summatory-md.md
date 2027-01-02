# Proof in Logic Markdown

## Answers

### shown(?n, ?left)

- shown(36, 12)
- shown(97, 96)
- shown(84, 24)

### upto(30, ?sum)

- upto(30, 278)

## Check results

### shown(?n, ?left)

- [x] shown(36, 12)
- [x] shown(97, 96)
- [x] shown(84, 24)

## Steps

### question 1(36, 12)

Clause 44, line 112:

?n = 36, ?left = 12

- shown(36, 12)

### shown(36, 12)

Clause 43, line 105:

?n = 36, ?left = 12

- asked(36)
- phi(36, 12)

### phi(36, 12)

Clause 40, line 85:

?n = 36, ?k = ?A, `List0` = \[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 34, 36\], `Total0` = 24, ?left = 12

- wanted(36)
- every ?A for crossed(36, ?A): \[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 34, 36\]
- 24 = count(\[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 34, 36\])
- ?n must be a number
- 12 = 36 - 24

### wanted(36)

Clause 36, line 60:

?n = 36

- asked(36)

### question 1(97, 96)

Clause 44, line 112:

?n = 97, ?left = 96

- shown(97, 96)

### shown(97, 96)

Clause 43, line 105:

?n = 97, ?left = 96

- asked(97)
- phi(97, 96)

### phi(97, 96)

Clause 40, line 85:

?n = 97, ?k = ?A, `List0` = \[97\], `Total0` = 1, ?left = 96

- wanted(97)
- every ?A for crossed(97, ?A): \[97\]
- 1 = count(\[97\])
- ?n must be a number
- 96 = 97 - 1

### wanted(97)

Clause 36, line 60:

?n = 97

- asked(97)

### question 1(84, 24)

Clause 44, line 112:

?n = 84, ?left = 24

- shown(84, 24)

### shown(84, 24)

Clause 43, line 105:

?n = 84, ?left = 24

- asked(84)
- phi(84, 24)

### phi(84, 24)

Clause 40, line 85:

?n = 84, ?k = ?A, `List0` = \[2, 3, 4, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48, 49, 50, 51, 52, 54, 56, 57, 58, 60, 62, 63, 64, 66, 68, 69, 70, 72, 74, 75, 76, 77, 78, 80, 81, 82, 84\], `Total0` = 60, ?left = 24

- wanted(84)
- every ?A for crossed(84, ?A): \[2, 3, 4, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48, 49, 50, 51, 52, 54, 56, 57, 58, 60, 62, 63, 64, 66, 68, 69, 70, 72, 74, 75, 76, 77, 78, 80, 81, 82, 84\]
- 60 = count(\[2, 3, 4, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48, 49, 50, 51, 52, 54, 56, 57, 58, 60, 62, 63, 64, 66, 68, 69, 70, 72, 74, 75, 76, 77, 78, 80, 81, 82, 84\])
- ?n must be a number
- 24 = 84 - 60

### wanted(84)

Clause 36, line 60:

?n = 84

- asked(84)

### phi(1, 1)

Clause 40, line 85:

?n = 1, ?k = ?A, `List0` = "\[\]", `Total0` = 0, ?left = 1

- wanted(1)
- every ?A for crossed(1, ?A): \[\]
- 0 = count(\[\])
- ?n must be a number
- 1 = 1 - 0

### wanted(1)

Clause 37, line 64:

?n = 1

- number(1)
- ?n must be a number or a date
- 1 \<= 30

### number(1)

Clause 35, line 54:

?a = 0, ?b = 1, ?n = 1

- tens(0)
- ones(1)
- ?a must be a number
- ?b must be a number
- 1 = 10 \* 0 + 1

### phi(2, 1)

Clause 40, line 85:

?n = 2, ?k = ?A, `List0` = \[2\], `Total0` = 1, ?left = 1

- wanted(2)
- every ?A for crossed(2, ?A): \[2\]
- 1 = count(\[2\])
- ?n must be a number
- 1 = 2 - 1

### wanted(2)

Clause 37, line 64:

?n = 2

- number(2)
- ?n must be a number or a date
- 2 \<= 30

### number(2)

Clause 35, line 54:

?a = 0, ?b = 2, ?n = 2

- tens(0)
- ones(2)
- ?a must be a number
- ?b must be a number
- 2 = 10 \* 0 + 2

### phi(3, 2)

Clause 40, line 85:

?n = 3, ?k = ?A, `List0` = \[3\], `Total0` = 1, ?left = 2

- wanted(3)
- every ?A for crossed(3, ?A): \[3\]
- 1 = count(\[3\])
- ?n must be a number
- 2 = 3 - 1

### wanted(3)

Clause 37, line 64:

?n = 3

- number(3)
- ?n must be a number or a date
- 3 \<= 30

### number(3)

Clause 35, line 54:

?a = 0, ?b = 3, ?n = 3

- tens(0)
- ones(3)
- ?a must be a number
- ?b must be a number
- 3 = 10 \* 0 + 3

### phi(4, 2)

Clause 40, line 85:

?n = 4, ?k = ?A, `List0` = \[2, 4\], `Total0` = 2, ?left = 2

- wanted(4)
- every ?A for crossed(4, ?A): \[2, 4\]
- 2 = count(\[2, 4\])
- ?n must be a number
- 2 = 4 - 2

### wanted(4)

Clause 37, line 64:

?n = 4

- number(4)
- ?n must be a number or a date
- 4 \<= 30

### number(4)

Clause 35, line 54:

?a = 0, ?b = 4, ?n = 4

- tens(0)
- ones(4)
- ?a must be a number
- ?b must be a number
- 4 = 10 \* 0 + 4

### phi(5, 4)

Clause 40, line 85:

?n = 5, ?k = ?A, `List0` = \[5\], `Total0` = 1, ?left = 4

- wanted(5)
- every ?A for crossed(5, ?A): \[5\]
- 1 = count(\[5\])
- ?n must be a number
- 4 = 5 - 1

### wanted(5)

Clause 37, line 64:

?n = 5

- number(5)
- ?n must be a number or a date
- 5 \<= 30

### number(5)

Clause 35, line 54:

?a = 0, ?b = 5, ?n = 5

- tens(0)
- ones(5)
- ?a must be a number
- ?b must be a number
- 5 = 10 \* 0 + 5

### phi(6, 2)

Clause 40, line 85:

?n = 6, ?k = ?A, `List0` = \[2, 3, 4, 6\], `Total0` = 4, ?left = 2

- wanted(6)
- every ?A for crossed(6, ?A): \[2, 3, 4, 6\]
- 4 = count(\[2, 3, 4, 6\])
- ?n must be a number
- 2 = 6 - 4

### wanted(6)

Clause 37, line 64:

?n = 6

- number(6)
- ?n must be a number or a date
- 6 \<= 30

### number(6)

Clause 35, line 54:

?a = 0, ?b = 6, ?n = 6

- tens(0)
- ones(6)
- ?a must be a number
- ?b must be a number
- 6 = 10 \* 0 + 6

### phi(7, 6)

Clause 40, line 85:

?n = 7, ?k = ?A, `List0` = \[7\], `Total0` = 1, ?left = 6

- wanted(7)
- every ?A for crossed(7, ?A): \[7\]
- 1 = count(\[7\])
- ?n must be a number
- 6 = 7 - 1

### wanted(7)

Clause 37, line 64:

?n = 7

- number(7)
- ?n must be a number or a date
- 7 \<= 30

### number(7)

Clause 35, line 54:

?a = 0, ?b = 7, ?n = 7

- tens(0)
- ones(7)
- ?a must be a number
- ?b must be a number
- 7 = 10 \* 0 + 7

### phi(8, 4)

Clause 40, line 85:

?n = 8, ?k = ?A, `List0` = \[2, 4, 6, 8\], `Total0` = 4, ?left = 4

- wanted(8)
- every ?A for crossed(8, ?A): \[2, 4, 6, 8\]
- 4 = count(\[2, 4, 6, 8\])
- ?n must be a number
- 4 = 8 - 4

### wanted(8)

Clause 37, line 64:

?n = 8

- number(8)
- ?n must be a number or a date
- 8 \<= 30

### number(8)

Clause 35, line 54:

?a = 0, ?b = 8, ?n = 8

- tens(0)
- ones(8)
- ?a must be a number
- ?b must be a number
- 8 = 10 \* 0 + 8

### phi(9, 6)

Clause 40, line 85:

?n = 9, ?k = ?A, `List0` = \[3, 6, 9\], `Total0` = 3, ?left = 6

- wanted(9)
- every ?A for crossed(9, ?A): \[3, 6, 9\]
- 3 = count(\[3, 6, 9\])
- ?n must be a number
- 6 = 9 - 3

### wanted(9)

Clause 37, line 64:

?n = 9

- number(9)
- ?n must be a number or a date
- 9 \<= 30

### number(9)

Clause 35, line 54:

?a = 0, ?b = 9, ?n = 9

- tens(0)
- ones(9)
- ?a must be a number
- ?b must be a number
- 9 = 10 \* 0 + 9

### phi(10, 4)

Clause 40, line 85:

?n = 10, ?k = ?A, `List0` = \[2, 4, 5, 6, 8, 10\], `Total0` = 6, ?left = 4

- wanted(10)
- every ?A for crossed(10, ?A): \[2, 4, 5, 6, 8, 10\]
- 6 = count(\[2, 4, 5, 6, 8, 10\])
- ?n must be a number
- 4 = 10 - 6

### wanted(10)

Clause 37, line 64:

?n = 10

- number(10)
- ?n must be a number or a date
- 10 \<= 30

### number(10)

Clause 35, line 54:

?a = 0, ?b = 10, ?n = 10

- tens(0)
- ones(10)
- ?a must be a number
- ?b must be a number
- 10 = 10 \* 0 + 10

### phi(11, 10)

Clause 40, line 85:

?n = 11, ?k = ?A, `List0` = \[11\], `Total0` = 1, ?left = 10

- wanted(11)
- every ?A for crossed(11, ?A): \[11\]
- 1 = count(\[11\])
- ?n must be a number
- 10 = 11 - 1

### wanted(11)

Clause 37, line 64:

?n = 11

- number(11)
- ?n must be a number or a date
- 11 \<= 30

### number(11)

Clause 35, line 54:

?a = 1, ?b = 1, ?n = 11

- tens(1)
- ones(1)
- ?a must be a number
- ?b must be a number
- 11 = 10 \* 1 + 1

### phi(12, 4)

Clause 40, line 85:

?n = 12, ?k = ?A, `List0` = \[2, 3, 4, 6, 8, 9, 10, 12\], `Total0` = 8, ?left = 4

- wanted(12)
- every ?A for crossed(12, ?A): \[2, 3, 4, 6, 8, 9, 10, 12\]
- 8 = count(\[2, 3, 4, 6, 8, 9, 10, 12\])
- ?n must be a number
- 4 = 12 - 8

### wanted(12)

Clause 37, line 64:

?n = 12

- number(12)
- ?n must be a number or a date
- 12 \<= 30

### number(12)

Clause 35, line 54:

?a = 1, ?b = 2, ?n = 12

- tens(1)
- ones(2)
- ?a must be a number
- ?b must be a number
- 12 = 10 \* 1 + 2

### phi(13, 12)

Clause 40, line 85:

?n = 13, ?k = ?A, `List0` = \[13\], `Total0` = 1, ?left = 12

- wanted(13)
- every ?A for crossed(13, ?A): \[13\]
- 1 = count(\[13\])
- ?n must be a number
- 12 = 13 - 1

### wanted(13)

Clause 37, line 64:

?n = 13

- number(13)
- ?n must be a number or a date
- 13 \<= 30

### number(13)

Clause 35, line 54:

?a = 1, ?b = 3, ?n = 13

- tens(1)
- ones(3)
- ?a must be a number
- ?b must be a number
- 13 = 10 \* 1 + 3

### phi(14, 6)

Clause 40, line 85:

?n = 14, ?k = ?A, `List0` = \[2, 4, 6, 7, 8, 10, 12, 14\], `Total0` = 8, ?left = 6

- wanted(14)
- every ?A for crossed(14, ?A): \[2, 4, 6, 7, 8, 10, 12, 14\]
- 8 = count(\[2, 4, 6, 7, 8, 10, 12, 14\])
- ?n must be a number
- 6 = 14 - 8

### wanted(14)

Clause 37, line 64:

?n = 14

- number(14)
- ?n must be a number or a date
- 14 \<= 30

### number(14)

Clause 35, line 54:

?a = 1, ?b = 4, ?n = 14

- tens(1)
- ones(4)
- ?a must be a number
- ?b must be a number
- 14 = 10 \* 1 + 4

### phi(15, 8)

Clause 40, line 85:

?n = 15, ?k = ?A, `List0` = \[3, 5, 6, 9, 10, 12, 15\], `Total0` = 7, ?left = 8

- wanted(15)
- every ?A for crossed(15, ?A): \[3, 5, 6, 9, 10, 12, 15\]
- 7 = count(\[3, 5, 6, 9, 10, 12, 15\])
- ?n must be a number
- 8 = 15 - 7

### wanted(15)

Clause 37, line 64:

?n = 15

- number(15)
- ?n must be a number or a date
- 15 \<= 30

### number(15)

Clause 35, line 54:

?a = 1, ?b = 5, ?n = 15

- tens(1)
- ones(5)
- ?a must be a number
- ?b must be a number
- 15 = 10 \* 1 + 5

### phi(16, 8)

Clause 40, line 85:

?n = 16, ?k = ?A, `List0` = \[2, 4, 6, 8, 10, 12, 14, 16\], `Total0` = 8, ?left = 8

- wanted(16)
- every ?A for crossed(16, ?A): \[2, 4, 6, 8, 10, 12, 14, 16\]
- 8 = count(\[2, 4, 6, 8, 10, 12, 14, 16\])
- ?n must be a number
- 8 = 16 - 8

### wanted(16)

Clause 37, line 64:

?n = 16

- number(16)
- ?n must be a number or a date
- 16 \<= 30

### number(16)

Clause 35, line 54:

?a = 1, ?b = 6, ?n = 16

- tens(1)
- ones(6)
- ?a must be a number
- ?b must be a number
- 16 = 10 \* 1 + 6

### phi(17, 16)

Clause 40, line 85:

?n = 17, ?k = ?A, `List0` = \[17\], `Total0` = 1, ?left = 16

- wanted(17)
- every ?A for crossed(17, ?A): \[17\]
- 1 = count(\[17\])
- ?n must be a number
- 16 = 17 - 1

### wanted(17)

Clause 37, line 64:

?n = 17

- number(17)
- ?n must be a number or a date
- 17 \<= 30

### number(17)

Clause 35, line 54:

?a = 1, ?b = 7, ?n = 17

- tens(1)
- ones(7)
- ?a must be a number
- ?b must be a number
- 17 = 10 \* 1 + 7

### phi(18, 6)

Clause 40, line 85:

?n = 18, ?k = ?A, `List0` = \[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18\], `Total0` = 12, ?left = 6

- wanted(18)
- every ?A for crossed(18, ?A): \[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18\]
- 12 = count(\[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18\])
- ?n must be a number
- 6 = 18 - 12

### wanted(18)

Clause 37, line 64:

?n = 18

- number(18)
- ?n must be a number or a date
- 18 \<= 30

### number(18)

Clause 35, line 54:

?a = 1, ?b = 8, ?n = 18

- tens(1)
- ones(8)
- ?a must be a number
- ?b must be a number
- 18 = 10 \* 1 + 8

### phi(19, 18)

Clause 40, line 85:

?n = 19, ?k = ?A, `List0` = \[19\], `Total0` = 1, ?left = 18

- wanted(19)
- every ?A for crossed(19, ?A): \[19\]
- 1 = count(\[19\])
- ?n must be a number
- 18 = 19 - 1

### wanted(19)

Clause 37, line 64:

?n = 19

- number(19)
- ?n must be a number or a date
- 19 \<= 30

### number(19)

Clause 35, line 54:

?a = 1, ?b = 9, ?n = 19

- tens(1)
- ones(9)
- ?a must be a number
- ?b must be a number
- 19 = 10 \* 1 + 9

### phi(20, 8)

Clause 40, line 85:

?n = 20, ?k = ?A, `List0` = \[2, 4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20\], `Total0` = 12, ?left = 8

- wanted(20)
- every ?A for crossed(20, ?A): \[2, 4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20\]
- 12 = count(\[2, 4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20\])
- ?n must be a number
- 8 = 20 - 12

### wanted(20)

Clause 37, line 64:

?n = 20

- number(20)
- ?n must be a number or a date
- 20 \<= 30

### number(20)

Clause 35, line 54:

?a = 1, ?b = 10, ?n = 20

- tens(1)
- ones(10)
- ?a must be a number
- ?b must be a number
- 20 = 10 \* 1 + 10

### phi(21, 12)

Clause 40, line 85:

?n = 21, ?k = ?A, `List0` = \[3, 6, 7, 9, 12, 14, 15, 18, 21\], `Total0` = 9, ?left = 12

- wanted(21)
- every ?A for crossed(21, ?A): \[3, 6, 7, 9, 12, 14, 15, 18, 21\]
- 9 = count(\[3, 6, 7, 9, 12, 14, 15, 18, 21\])
- ?n must be a number
- 12 = 21 - 9

### wanted(21)

Clause 37, line 64:

?n = 21

- number(21)
- ?n must be a number or a date
- 21 \<= 30

### number(21)

Clause 35, line 54:

?a = 2, ?b = 1, ?n = 21

- tens(2)
- ones(1)
- ?a must be a number
- ?b must be a number
- 21 = 10 \* 2 + 1

### phi(22, 10)

Clause 40, line 85:

?n = 22, ?k = ?A, `List0` = \[2, 4, 6, 8, 10, 11, 12, 14, 16, 18, 20, 22\], `Total0` = 12, ?left = 10

- wanted(22)
- every ?A for crossed(22, ?A): \[2, 4, 6, 8, 10, 11, 12, 14, 16, 18, 20, 22\]
- 12 = count(\[2, 4, 6, 8, 10, 11, 12, 14, 16, 18, 20, 22\])
- ?n must be a number
- 10 = 22 - 12

### wanted(22)

Clause 37, line 64:

?n = 22

- number(22)
- ?n must be a number or a date
- 22 \<= 30

### number(22)

Clause 35, line 54:

?a = 2, ?b = 2, ?n = 22

- tens(2)
- ones(2)
- ?a must be a number
- ?b must be a number
- 22 = 10 \* 2 + 2

### phi(23, 22)

Clause 40, line 85:

?n = 23, ?k = ?A, `List0` = \[23\], `Total0` = 1, ?left = 22

- wanted(23)
- every ?A for crossed(23, ?A): \[23\]
- 1 = count(\[23\])
- ?n must be a number
- 22 = 23 - 1

### wanted(23)

Clause 37, line 64:

?n = 23

- number(23)
- ?n must be a number or a date
- 23 \<= 30

### number(23)

Clause 35, line 54:

?a = 2, ?b = 3, ?n = 23

- tens(2)
- ones(3)
- ?a must be a number
- ?b must be a number
- 23 = 10 \* 2 + 3

### phi(24, 8)

Clause 40, line 85:

?n = 24, ?k = ?A, `List0` = \[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24\], `Total0` = 16, ?left = 8

- wanted(24)
- every ?A for crossed(24, ?A): \[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24\]
- 16 = count(\[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24\])
- ?n must be a number
- 8 = 24 - 16

### wanted(24)

Clause 37, line 64:

?n = 24

- number(24)
- ?n must be a number or a date
- 24 \<= 30

### number(24)

Clause 35, line 54:

?a = 2, ?b = 4, ?n = 24

- tens(2)
- ones(4)
- ?a must be a number
- ?b must be a number
- 24 = 10 \* 2 + 4

### phi(25, 20)

Clause 40, line 85:

?n = 25, ?k = ?A, `List0` = \[5, 10, 15, 20, 25\], `Total0` = 5, ?left = 20

- wanted(25)
- every ?A for crossed(25, ?A): \[5, 10, 15, 20, 25\]
- 5 = count(\[5, 10, 15, 20, 25\])
- ?n must be a number
- 20 = 25 - 5

### wanted(25)

Clause 37, line 64:

?n = 25

- number(25)
- ?n must be a number or a date
- 25 \<= 30

### number(25)

Clause 35, line 54:

?a = 2, ?b = 5, ?n = 25

- tens(2)
- ones(5)
- ?a must be a number
- ?b must be a number
- 25 = 10 \* 2 + 5

### phi(26, 12)

Clause 40, line 85:

?n = 26, ?k = ?A, `List0` = \[2, 4, 6, 8, 10, 12, 13, 14, 16, 18, 20, 22, 24, 26\], `Total0` = 14, ?left = 12

- wanted(26)
- every ?A for crossed(26, ?A): \[2, 4, 6, 8, 10, 12, 13, 14, 16, 18, 20, 22, 24, 26\]
- 14 = count(\[2, 4, 6, 8, 10, 12, 13, 14, 16, 18, 20, 22, 24, 26\])
- ?n must be a number
- 12 = 26 - 14

### wanted(26)

Clause 37, line 64:

?n = 26

- number(26)
- ?n must be a number or a date
- 26 \<= 30

### number(26)

Clause 35, line 54:

?a = 2, ?b = 6, ?n = 26

- tens(2)
- ones(6)
- ?a must be a number
- ?b must be a number
- 26 = 10 \* 2 + 6

### phi(27, 18)

Clause 40, line 85:

?n = 27, ?k = ?A, `List0` = \[3, 6, 9, 12, 15, 18, 21, 24, 27\], `Total0` = 9, ?left = 18

- wanted(27)
- every ?A for crossed(27, ?A): \[3, 6, 9, 12, 15, 18, 21, 24, 27\]
- 9 = count(\[3, 6, 9, 12, 15, 18, 21, 24, 27\])
- ?n must be a number
- 18 = 27 - 9

### wanted(27)

Clause 37, line 64:

?n = 27

- number(27)
- ?n must be a number or a date
- 27 \<= 30

### number(27)

Clause 35, line 54:

?a = 2, ?b = 7, ?n = 27

- tens(2)
- ones(7)
- ?a must be a number
- ?b must be a number
- 27 = 10 \* 2 + 7

### phi(28, 12)

Clause 40, line 85:

?n = 28, ?k = ?A, `List0` = \[2, 4, 6, 7, 8, 10, 12, 14, 16, 18, 20, 21, 22, 24, 26, 28\], `Total0` = 16, ?left = 12

- wanted(28)
- every ?A for crossed(28, ?A): \[2, 4, 6, 7, 8, 10, 12, 14, 16, 18, 20, 21, 22, 24, 26, 28\]
- 16 = count(\[2, 4, 6, 7, 8, 10, 12, 14, 16, 18, 20, 21, 22, 24, 26, 28\])
- ?n must be a number
- 12 = 28 - 16

### wanted(28)

Clause 37, line 64:

?n = 28

- number(28)
- ?n must be a number or a date
- 28 \<= 30

### number(28)

Clause 35, line 54:

?a = 2, ?b = 8, ?n = 28

- tens(2)
- ones(8)
- ?a must be a number
- ?b must be a number
- 28 = 10 \* 2 + 8

### phi(29, 28)

Clause 40, line 85:

?n = 29, ?k = ?A, `List0` = \[29\], `Total0` = 1, ?left = 28

- wanted(29)
- every ?A for crossed(29, ?A): \[29\]
- 1 = count(\[29\])
- ?n must be a number
- 28 = 29 - 1

### wanted(29)

Clause 37, line 64:

?n = 29

- number(29)
- ?n must be a number or a date
- 29 \<= 30

### number(29)

Clause 35, line 54:

?a = 2, ?b = 9, ?n = 29

- tens(2)
- ones(9)
- ?a must be a number
- ?b must be a number
- 29 = 10 \* 2 + 9

### phi(30, 8)

Clause 40, line 85:

?n = 30, ?k = ?A, `List0` = \[2, 3, 4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30\], `Total0` = 22, ?left = 8

- wanted(30)
- every ?A for crossed(30, ?A): \[2, 3, 4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30\]
- 22 = count(\[2, 3, 4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30\])
- ?n must be a number
- 8 = 30 - 22

### wanted(30)

Clause 37, line 64:

?n = 30

- number(30)
- ?n must be a number or a date
- 30 \<= 30

### number(30)

Clause 35, line 54:

?a = 2, ?b = 10, ?n = 30

- tens(2)
- ones(10)
- ?a must be a number
- ?b must be a number
- 30 = 10 \* 2 + 10

### crossed(36, 2)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 2

- divides(2, 36)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 36
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 36)

Clause 38, line 69:

?d = 2, ?n = 36

- number(2)
- wanted(36)
- ?n must be a number
- ?d must be a number
- mod(36, 2) = 0

### crossed(36, 4)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 4

- divides(2, 36)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 36
- ?d must be a number
- mod(4, 2) = 0

### crossed(36, 6)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 6

- divides(2, 36)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 36
- ?d must be a number
- mod(6, 2) = 0

### crossed(36, 8)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 8

- divides(2, 36)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 36
- ?d must be a number
- mod(8, 2) = 0

### crossed(36, 10)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 10

- divides(2, 36)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 36
- ?d must be a number
- mod(10, 2) = 0

### crossed(36, 12)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 12

- divides(2, 36)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 36
- ?d must be a number
- mod(12, 2) = 0

### crossed(36, 14)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 14

- divides(2, 36)
- prime(2)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 36
- ?d must be a number
- mod(14, 2) = 0

### crossed(36, 16)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 16

- divides(2, 36)
- prime(2)
- number(16)
- ?k must be a number or a date
- ?n must be a number or a date
- 16 \<= 36
- ?d must be a number
- mod(16, 2) = 0

### crossed(36, 18)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 18

- divides(2, 36)
- prime(2)
- number(18)
- ?k must be a number or a date
- ?n must be a number or a date
- 18 \<= 36
- ?d must be a number
- mod(18, 2) = 0

### crossed(36, 20)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 20

- divides(2, 36)
- prime(2)
- number(20)
- ?k must be a number or a date
- ?n must be a number or a date
- 20 \<= 36
- ?d must be a number
- mod(20, 2) = 0

### crossed(36, 22)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 22

- divides(2, 36)
- prime(2)
- number(22)
- ?k must be a number or a date
- ?n must be a number or a date
- 22 \<= 36
- ?d must be a number
- mod(22, 2) = 0

### crossed(36, 24)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 24

- divides(2, 36)
- prime(2)
- number(24)
- ?k must be a number or a date
- ?n must be a number or a date
- 24 \<= 36
- ?d must be a number
- mod(24, 2) = 0

### crossed(36, 26)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 26

- divides(2, 36)
- prime(2)
- number(26)
- ?k must be a number or a date
- ?n must be a number or a date
- 26 \<= 36
- ?d must be a number
- mod(26, 2) = 0

### crossed(36, 28)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 28

- divides(2, 36)
- prime(2)
- number(28)
- ?k must be a number or a date
- ?n must be a number or a date
- 28 \<= 36
- ?d must be a number
- mod(28, 2) = 0

### crossed(36, 30)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 30

- divides(2, 36)
- prime(2)
- number(30)
- ?k must be a number or a date
- ?n must be a number or a date
- 30 \<= 36
- ?d must be a number
- mod(30, 2) = 0

### crossed(36, 32)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 32

- divides(2, 36)
- prime(2)
- number(32)
- ?k must be a number or a date
- ?n must be a number or a date
- 32 \<= 36
- ?d must be a number
- mod(32, 2) = 0

### number(32)

Clause 35, line 54:

?a = 3, ?b = 2, ?n = 32

- tens(3)
- ones(2)
- ?a must be a number
- ?b must be a number
- 32 = 10 \* 3 + 2

### crossed(36, 34)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 34

- divides(2, 36)
- prime(2)
- number(34)
- ?k must be a number or a date
- ?n must be a number or a date
- 34 \<= 36
- ?d must be a number
- mod(34, 2) = 0

### number(34)

Clause 35, line 54:

?a = 3, ?b = 4, ?n = 34

- tens(3)
- ones(4)
- ?a must be a number
- ?b must be a number
- 34 = 10 \* 3 + 4

### crossed(36, 36)

Clause 39, line 77:

?d = 2, ?n = 36, ?k = 36

- divides(2, 36)
- prime(2)
- number(36)
- ?k must be a number or a date
- ?n must be a number or a date
- 36 \<= 36
- ?d must be a number
- mod(36, 2) = 0

### number(36)

Clause 35, line 54:

?a = 3, ?b = 6, ?n = 36

- tens(3)
- ones(6)
- ?a must be a number
- ?b must be a number
- 36 = 10 \* 3 + 6

### crossed(84, 2)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 2

- divides(2, 84)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 84
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 84)

Clause 38, line 69:

?d = 2, ?n = 84

- number(2)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 2) = 0

### crossed(84, 4)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 4

- divides(2, 84)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 84
- ?d must be a number
- mod(4, 2) = 0

### crossed(84, 6)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 6

- divides(2, 84)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 84
- ?d must be a number
- mod(6, 2) = 0

### crossed(84, 8)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 8

- divides(2, 84)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 84
- ?d must be a number
- mod(8, 2) = 0

### crossed(84, 10)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 10

- divides(2, 84)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 84
- ?d must be a number
- mod(10, 2) = 0

### crossed(84, 12)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 12

- divides(2, 84)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 84
- ?d must be a number
- mod(12, 2) = 0

### crossed(84, 14)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 14

- divides(2, 84)
- prime(2)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 84
- ?d must be a number
- mod(14, 2) = 0

### crossed(84, 16)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 16

- divides(2, 84)
- prime(2)
- number(16)
- ?k must be a number or a date
- ?n must be a number or a date
- 16 \<= 84
- ?d must be a number
- mod(16, 2) = 0

### crossed(84, 18)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 18

- divides(2, 84)
- prime(2)
- number(18)
- ?k must be a number or a date
- ?n must be a number or a date
- 18 \<= 84
- ?d must be a number
- mod(18, 2) = 0

### crossed(84, 20)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 20

- divides(2, 84)
- prime(2)
- number(20)
- ?k must be a number or a date
- ?n must be a number or a date
- 20 \<= 84
- ?d must be a number
- mod(20, 2) = 0

### crossed(84, 22)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 22

- divides(2, 84)
- prime(2)
- number(22)
- ?k must be a number or a date
- ?n must be a number or a date
- 22 \<= 84
- ?d must be a number
- mod(22, 2) = 0

### crossed(84, 24)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 24

- divides(2, 84)
- prime(2)
- number(24)
- ?k must be a number or a date
- ?n must be a number or a date
- 24 \<= 84
- ?d must be a number
- mod(24, 2) = 0

### crossed(84, 26)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 26

- divides(2, 84)
- prime(2)
- number(26)
- ?k must be a number or a date
- ?n must be a number or a date
- 26 \<= 84
- ?d must be a number
- mod(26, 2) = 0

### crossed(84, 28)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 28

- divides(2, 84)
- prime(2)
- number(28)
- ?k must be a number or a date
- ?n must be a number or a date
- 28 \<= 84
- ?d must be a number
- mod(28, 2) = 0

### crossed(84, 30)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 30

- divides(2, 84)
- prime(2)
- number(30)
- ?k must be a number or a date
- ?n must be a number or a date
- 30 \<= 84
- ?d must be a number
- mod(30, 2) = 0

### crossed(84, 32)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 32

- divides(2, 84)
- prime(2)
- number(32)
- ?k must be a number or a date
- ?n must be a number or a date
- 32 \<= 84
- ?d must be a number
- mod(32, 2) = 0

### crossed(84, 34)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 34

- divides(2, 84)
- prime(2)
- number(34)
- ?k must be a number or a date
- ?n must be a number or a date
- 34 \<= 84
- ?d must be a number
- mod(34, 2) = 0

### crossed(84, 36)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 36

- divides(2, 84)
- prime(2)
- number(36)
- ?k must be a number or a date
- ?n must be a number or a date
- 36 \<= 84
- ?d must be a number
- mod(36, 2) = 0

### crossed(84, 38)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 38

- divides(2, 84)
- prime(2)
- number(38)
- ?k must be a number or a date
- ?n must be a number or a date
- 38 \<= 84
- ?d must be a number
- mod(38, 2) = 0

### number(38)

Clause 35, line 54:

?a = 3, ?b = 8, ?n = 38

- tens(3)
- ones(8)
- ?a must be a number
- ?b must be a number
- 38 = 10 \* 3 + 8

### crossed(84, 40)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 40

- divides(2, 84)
- prime(2)
- number(40)
- ?k must be a number or a date
- ?n must be a number or a date
- 40 \<= 84
- ?d must be a number
- mod(40, 2) = 0

### number(40)

Clause 35, line 54:

?a = 3, ?b = 10, ?n = 40

- tens(3)
- ones(10)
- ?a must be a number
- ?b must be a number
- 40 = 10 \* 3 + 10

### crossed(84, 42)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 42

- divides(2, 84)
- prime(2)
- number(42)
- ?k must be a number or a date
- ?n must be a number or a date
- 42 \<= 84
- ?d must be a number
- mod(42, 2) = 0

### number(42)

Clause 35, line 54:

?a = 4, ?b = 2, ?n = 42

- tens(4)
- ones(2)
- ?a must be a number
- ?b must be a number
- 42 = 10 \* 4 + 2

### crossed(84, 44)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 44

- divides(2, 84)
- prime(2)
- number(44)
- ?k must be a number or a date
- ?n must be a number or a date
- 44 \<= 84
- ?d must be a number
- mod(44, 2) = 0

### number(44)

Clause 35, line 54:

?a = 4, ?b = 4, ?n = 44

- tens(4)
- ones(4)
- ?a must be a number
- ?b must be a number
- 44 = 10 \* 4 + 4

### crossed(84, 46)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 46

- divides(2, 84)
- prime(2)
- number(46)
- ?k must be a number or a date
- ?n must be a number or a date
- 46 \<= 84
- ?d must be a number
- mod(46, 2) = 0

### number(46)

Clause 35, line 54:

?a = 4, ?b = 6, ?n = 46

- tens(4)
- ones(6)
- ?a must be a number
- ?b must be a number
- 46 = 10 \* 4 + 6

### crossed(84, 48)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 48

- divides(2, 84)
- prime(2)
- number(48)
- ?k must be a number or a date
- ?n must be a number or a date
- 48 \<= 84
- ?d must be a number
- mod(48, 2) = 0

### number(48)

Clause 35, line 54:

?a = 4, ?b = 8, ?n = 48

- tens(4)
- ones(8)
- ?a must be a number
- ?b must be a number
- 48 = 10 \* 4 + 8

### crossed(84, 50)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 50

- divides(2, 84)
- prime(2)
- number(50)
- ?k must be a number or a date
- ?n must be a number or a date
- 50 \<= 84
- ?d must be a number
- mod(50, 2) = 0

### number(50)

Clause 35, line 54:

?a = 4, ?b = 10, ?n = 50

- tens(4)
- ones(10)
- ?a must be a number
- ?b must be a number
- 50 = 10 \* 4 + 10

### crossed(84, 52)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 52

- divides(2, 84)
- prime(2)
- number(52)
- ?k must be a number or a date
- ?n must be a number or a date
- 52 \<= 84
- ?d must be a number
- mod(52, 2) = 0

### number(52)

Clause 35, line 54:

?a = 5, ?b = 2, ?n = 52

- tens(5)
- ones(2)
- ?a must be a number
- ?b must be a number
- 52 = 10 \* 5 + 2

### crossed(84, 54)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 54

- divides(2, 84)
- prime(2)
- number(54)
- ?k must be a number or a date
- ?n must be a number or a date
- 54 \<= 84
- ?d must be a number
- mod(54, 2) = 0

### number(54)

Clause 35, line 54:

?a = 5, ?b = 4, ?n = 54

- tens(5)
- ones(4)
- ?a must be a number
- ?b must be a number
- 54 = 10 \* 5 + 4

### crossed(84, 56)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 56

- divides(2, 84)
- prime(2)
- number(56)
- ?k must be a number or a date
- ?n must be a number or a date
- 56 \<= 84
- ?d must be a number
- mod(56, 2) = 0

### number(56)

Clause 35, line 54:

?a = 5, ?b = 6, ?n = 56

- tens(5)
- ones(6)
- ?a must be a number
- ?b must be a number
- 56 = 10 \* 5 + 6

### crossed(84, 58)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 58

- divides(2, 84)
- prime(2)
- number(58)
- ?k must be a number or a date
- ?n must be a number or a date
- 58 \<= 84
- ?d must be a number
- mod(58, 2) = 0

### number(58)

Clause 35, line 54:

?a = 5, ?b = 8, ?n = 58

- tens(5)
- ones(8)
- ?a must be a number
- ?b must be a number
- 58 = 10 \* 5 + 8

### crossed(84, 60)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 60

- divides(2, 84)
- prime(2)
- number(60)
- ?k must be a number or a date
- ?n must be a number or a date
- 60 \<= 84
- ?d must be a number
- mod(60, 2) = 0

### number(60)

Clause 35, line 54:

?a = 5, ?b = 10, ?n = 60

- tens(5)
- ones(10)
- ?a must be a number
- ?b must be a number
- 60 = 10 \* 5 + 10

### crossed(84, 62)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 62

- divides(2, 84)
- prime(2)
- number(62)
- ?k must be a number or a date
- ?n must be a number or a date
- 62 \<= 84
- ?d must be a number
- mod(62, 2) = 0

### number(62)

Clause 35, line 54:

?a = 6, ?b = 2, ?n = 62

- tens(6)
- ones(2)
- ?a must be a number
- ?b must be a number
- 62 = 10 \* 6 + 2

### crossed(84, 64)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 64

- divides(2, 84)
- prime(2)
- number(64)
- ?k must be a number or a date
- ?n must be a number or a date
- 64 \<= 84
- ?d must be a number
- mod(64, 2) = 0

### number(64)

Clause 35, line 54:

?a = 6, ?b = 4, ?n = 64

- tens(6)
- ones(4)
- ?a must be a number
- ?b must be a number
- 64 = 10 \* 6 + 4

### crossed(84, 66)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 66

- divides(2, 84)
- prime(2)
- number(66)
- ?k must be a number or a date
- ?n must be a number or a date
- 66 \<= 84
- ?d must be a number
- mod(66, 2) = 0

### number(66)

Clause 35, line 54:

?a = 6, ?b = 6, ?n = 66

- tens(6)
- ones(6)
- ?a must be a number
- ?b must be a number
- 66 = 10 \* 6 + 6

### crossed(84, 68)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 68

- divides(2, 84)
- prime(2)
- number(68)
- ?k must be a number or a date
- ?n must be a number or a date
- 68 \<= 84
- ?d must be a number
- mod(68, 2) = 0

### number(68)

Clause 35, line 54:

?a = 6, ?b = 8, ?n = 68

- tens(6)
- ones(8)
- ?a must be a number
- ?b must be a number
- 68 = 10 \* 6 + 8

### crossed(84, 70)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 70

- divides(2, 84)
- prime(2)
- number(70)
- ?k must be a number or a date
- ?n must be a number or a date
- 70 \<= 84
- ?d must be a number
- mod(70, 2) = 0

### number(70)

Clause 35, line 54:

?a = 6, ?b = 10, ?n = 70

- tens(6)
- ones(10)
- ?a must be a number
- ?b must be a number
- 70 = 10 \* 6 + 10

### crossed(84, 72)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 72

- divides(2, 84)
- prime(2)
- number(72)
- ?k must be a number or a date
- ?n must be a number or a date
- 72 \<= 84
- ?d must be a number
- mod(72, 2) = 0

### number(72)

Clause 35, line 54:

?a = 7, ?b = 2, ?n = 72

- tens(7)
- ones(2)
- ?a must be a number
- ?b must be a number
- 72 = 10 \* 7 + 2

### crossed(84, 74)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 74

- divides(2, 84)
- prime(2)
- number(74)
- ?k must be a number or a date
- ?n must be a number or a date
- 74 \<= 84
- ?d must be a number
- mod(74, 2) = 0

### number(74)

Clause 35, line 54:

?a = 7, ?b = 4, ?n = 74

- tens(7)
- ones(4)
- ?a must be a number
- ?b must be a number
- 74 = 10 \* 7 + 4

### crossed(84, 76)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 76

- divides(2, 84)
- prime(2)
- number(76)
- ?k must be a number or a date
- ?n must be a number or a date
- 76 \<= 84
- ?d must be a number
- mod(76, 2) = 0

### number(76)

Clause 35, line 54:

?a = 7, ?b = 6, ?n = 76

- tens(7)
- ones(6)
- ?a must be a number
- ?b must be a number
- 76 = 10 \* 7 + 6

### crossed(84, 78)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 78

- divides(2, 84)
- prime(2)
- number(78)
- ?k must be a number or a date
- ?n must be a number or a date
- 78 \<= 84
- ?d must be a number
- mod(78, 2) = 0

### number(78)

Clause 35, line 54:

?a = 7, ?b = 8, ?n = 78

- tens(7)
- ones(8)
- ?a must be a number
- ?b must be a number
- 78 = 10 \* 7 + 8

### crossed(84, 80)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 80

- divides(2, 84)
- prime(2)
- number(80)
- ?k must be a number or a date
- ?n must be a number or a date
- 80 \<= 84
- ?d must be a number
- mod(80, 2) = 0

### number(80)

Clause 35, line 54:

?a = 7, ?b = 10, ?n = 80

- tens(7)
- ones(10)
- ?a must be a number
- ?b must be a number
- 80 = 10 \* 7 + 10

### crossed(84, 82)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 82

- divides(2, 84)
- prime(2)
- number(82)
- ?k must be a number or a date
- ?n must be a number or a date
- 82 \<= 84
- ?d must be a number
- mod(82, 2) = 0

### number(82)

Clause 35, line 54:

?a = 8, ?b = 2, ?n = 82

- tens(8)
- ones(2)
- ?a must be a number
- ?b must be a number
- 82 = 10 \* 8 + 2

### crossed(84, 84)

Clause 39, line 77:

?d = 2, ?n = 84, ?k = 84

- divides(2, 84)
- prime(2)
- number(84)
- ?k must be a number or a date
- ?n must be a number or a date
- 84 \<= 84
- ?d must be a number
- mod(84, 2) = 0

### number(84)

Clause 35, line 54:

?a = 8, ?b = 4, ?n = 84

- tens(8)
- ones(4)
- ?a must be a number
- ?b must be a number
- 84 = 10 \* 8 + 4

### crossed(2, 2)

Clause 39, line 77:

?d = 2, ?n = 2, ?k = 2

- divides(2, 2)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 2
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 2)

Clause 38, line 69:

?d = 2, ?n = 2

- number(2)
- wanted(2)
- ?n must be a number
- ?d must be a number
- mod(2, 2) = 0

### crossed(4, 2)

Clause 39, line 77:

?d = 2, ?n = 4, ?k = 2

- divides(2, 4)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 4
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 4)

Clause 38, line 69:

?d = 2, ?n = 4

- number(2)
- wanted(4)
- ?n must be a number
- ?d must be a number
- mod(4, 2) = 0

### crossed(4, 4)

Clause 39, line 77:

?d = 2, ?n = 4, ?k = 4

- divides(2, 4)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 4
- ?d must be a number
- mod(4, 2) = 0

### crossed(6, 2)

Clause 39, line 77:

?d = 2, ?n = 6, ?k = 2

- divides(2, 6)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 6
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 6)

Clause 38, line 69:

?d = 2, ?n = 6

- number(2)
- wanted(6)
- ?n must be a number
- ?d must be a number
- mod(6, 2) = 0

### crossed(6, 4)

Clause 39, line 77:

?d = 2, ?n = 6, ?k = 4

- divides(2, 6)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 6
- ?d must be a number
- mod(4, 2) = 0

### crossed(6, 6)

Clause 39, line 77:

?d = 2, ?n = 6, ?k = 6

- divides(2, 6)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 6
- ?d must be a number
- mod(6, 2) = 0

### crossed(8, 2)

Clause 39, line 77:

?d = 2, ?n = 8, ?k = 2

- divides(2, 8)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 8
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 8)

Clause 38, line 69:

?d = 2, ?n = 8

- number(2)
- wanted(8)
- ?n must be a number
- ?d must be a number
- mod(8, 2) = 0

### crossed(8, 4)

Clause 39, line 77:

?d = 2, ?n = 8, ?k = 4

- divides(2, 8)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 8
- ?d must be a number
- mod(4, 2) = 0

### crossed(8, 6)

Clause 39, line 77:

?d = 2, ?n = 8, ?k = 6

- divides(2, 8)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 8
- ?d must be a number
- mod(6, 2) = 0

### crossed(8, 8)

Clause 39, line 77:

?d = 2, ?n = 8, ?k = 8

- divides(2, 8)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 8
- ?d must be a number
- mod(8, 2) = 0

### crossed(10, 2)

Clause 39, line 77:

?d = 2, ?n = 10, ?k = 2

- divides(2, 10)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 10
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 10)

Clause 38, line 69:

?d = 2, ?n = 10

- number(2)
- wanted(10)
- ?n must be a number
- ?d must be a number
- mod(10, 2) = 0

### crossed(10, 4)

Clause 39, line 77:

?d = 2, ?n = 10, ?k = 4

- divides(2, 10)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 10
- ?d must be a number
- mod(4, 2) = 0

### crossed(10, 6)

Clause 39, line 77:

?d = 2, ?n = 10, ?k = 6

- divides(2, 10)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 10
- ?d must be a number
- mod(6, 2) = 0

### crossed(10, 8)

Clause 39, line 77:

?d = 2, ?n = 10, ?k = 8

- divides(2, 10)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 10
- ?d must be a number
- mod(8, 2) = 0

### crossed(10, 10)

Clause 39, line 77:

?d = 2, ?n = 10, ?k = 10

- divides(2, 10)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 10
- ?d must be a number
- mod(10, 2) = 0

### crossed(12, 2)

Clause 39, line 77:

?d = 2, ?n = 12, ?k = 2

- divides(2, 12)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 12
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 12)

Clause 38, line 69:

?d = 2, ?n = 12

- number(2)
- wanted(12)
- ?n must be a number
- ?d must be a number
- mod(12, 2) = 0

### crossed(12, 4)

Clause 39, line 77:

?d = 2, ?n = 12, ?k = 4

- divides(2, 12)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 12
- ?d must be a number
- mod(4, 2) = 0

### crossed(12, 6)

Clause 39, line 77:

?d = 2, ?n = 12, ?k = 6

- divides(2, 12)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 12
- ?d must be a number
- mod(6, 2) = 0

### crossed(12, 8)

Clause 39, line 77:

?d = 2, ?n = 12, ?k = 8

- divides(2, 12)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 12
- ?d must be a number
- mod(8, 2) = 0

### crossed(12, 10)

Clause 39, line 77:

?d = 2, ?n = 12, ?k = 10

- divides(2, 12)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 12
- ?d must be a number
- mod(10, 2) = 0

### crossed(12, 12)

Clause 39, line 77:

?d = 2, ?n = 12, ?k = 12

- divides(2, 12)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 12
- ?d must be a number
- mod(12, 2) = 0

### crossed(14, 2)

Clause 39, line 77:

?d = 2, ?n = 14, ?k = 2

- divides(2, 14)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 14
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 14)

Clause 38, line 69:

?d = 2, ?n = 14

- number(2)
- wanted(14)
- ?n must be a number
- ?d must be a number
- mod(14, 2) = 0

### crossed(14, 4)

Clause 39, line 77:

?d = 2, ?n = 14, ?k = 4

- divides(2, 14)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 14
- ?d must be a number
- mod(4, 2) = 0

### crossed(14, 6)

Clause 39, line 77:

?d = 2, ?n = 14, ?k = 6

- divides(2, 14)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 14
- ?d must be a number
- mod(6, 2) = 0

### crossed(14, 8)

Clause 39, line 77:

?d = 2, ?n = 14, ?k = 8

- divides(2, 14)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 14
- ?d must be a number
- mod(8, 2) = 0

### crossed(14, 10)

Clause 39, line 77:

?d = 2, ?n = 14, ?k = 10

- divides(2, 14)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 14
- ?d must be a number
- mod(10, 2) = 0

### crossed(14, 12)

Clause 39, line 77:

?d = 2, ?n = 14, ?k = 12

- divides(2, 14)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 14
- ?d must be a number
- mod(12, 2) = 0

### crossed(14, 14)

Clause 39, line 77:

?d = 2, ?n = 14, ?k = 14

- divides(2, 14)
- prime(2)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 14
- ?d must be a number
- mod(14, 2) = 0

### crossed(16, 2)

Clause 39, line 77:

?d = 2, ?n = 16, ?k = 2

- divides(2, 16)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 16
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 16)

Clause 38, line 69:

?d = 2, ?n = 16

- number(2)
- wanted(16)
- ?n must be a number
- ?d must be a number
- mod(16, 2) = 0

### crossed(16, 4)

Clause 39, line 77:

?d = 2, ?n = 16, ?k = 4

- divides(2, 16)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 16
- ?d must be a number
- mod(4, 2) = 0

### crossed(16, 6)

Clause 39, line 77:

?d = 2, ?n = 16, ?k = 6

- divides(2, 16)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 16
- ?d must be a number
- mod(6, 2) = 0

### crossed(16, 8)

Clause 39, line 77:

?d = 2, ?n = 16, ?k = 8

- divides(2, 16)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 16
- ?d must be a number
- mod(8, 2) = 0

### crossed(16, 10)

Clause 39, line 77:

?d = 2, ?n = 16, ?k = 10

- divides(2, 16)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 16
- ?d must be a number
- mod(10, 2) = 0

### crossed(16, 12)

Clause 39, line 77:

?d = 2, ?n = 16, ?k = 12

- divides(2, 16)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 16
- ?d must be a number
- mod(12, 2) = 0

### crossed(16, 14)

Clause 39, line 77:

?d = 2, ?n = 16, ?k = 14

- divides(2, 16)
- prime(2)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 16
- ?d must be a number
- mod(14, 2) = 0

### crossed(16, 16)

Clause 39, line 77:

?d = 2, ?n = 16, ?k = 16

- divides(2, 16)
- prime(2)
- number(16)
- ?k must be a number or a date
- ?n must be a number or a date
- 16 \<= 16
- ?d must be a number
- mod(16, 2) = 0

### crossed(18, 2)

Clause 39, line 77:

?d = 2, ?n = 18, ?k = 2

- divides(2, 18)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 18
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 18)

Clause 38, line 69:

?d = 2, ?n = 18

- number(2)
- wanted(18)
- ?n must be a number
- ?d must be a number
- mod(18, 2) = 0

### crossed(18, 4)

Clause 39, line 77:

?d = 2, ?n = 18, ?k = 4

- divides(2, 18)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 18
- ?d must be a number
- mod(4, 2) = 0

### crossed(18, 6)

Clause 39, line 77:

?d = 2, ?n = 18, ?k = 6

- divides(2, 18)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 18
- ?d must be a number
- mod(6, 2) = 0

### crossed(18, 8)

Clause 39, line 77:

?d = 2, ?n = 18, ?k = 8

- divides(2, 18)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 18
- ?d must be a number
- mod(8, 2) = 0

### crossed(18, 10)

Clause 39, line 77:

?d = 2, ?n = 18, ?k = 10

- divides(2, 18)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 18
- ?d must be a number
- mod(10, 2) = 0

### crossed(18, 12)

Clause 39, line 77:

?d = 2, ?n = 18, ?k = 12

- divides(2, 18)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 18
- ?d must be a number
- mod(12, 2) = 0

### crossed(18, 14)

Clause 39, line 77:

?d = 2, ?n = 18, ?k = 14

- divides(2, 18)
- prime(2)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 18
- ?d must be a number
- mod(14, 2) = 0

### crossed(18, 16)

Clause 39, line 77:

?d = 2, ?n = 18, ?k = 16

- divides(2, 18)
- prime(2)
- number(16)
- ?k must be a number or a date
- ?n must be a number or a date
- 16 \<= 18
- ?d must be a number
- mod(16, 2) = 0

### crossed(18, 18)

Clause 39, line 77:

?d = 2, ?n = 18, ?k = 18

- divides(2, 18)
- prime(2)
- number(18)
- ?k must be a number or a date
- ?n must be a number or a date
- 18 \<= 18
- ?d must be a number
- mod(18, 2) = 0

### crossed(20, 2)

Clause 39, line 77:

?d = 2, ?n = 20, ?k = 2

- divides(2, 20)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 20
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 20)

Clause 38, line 69:

?d = 2, ?n = 20

- number(2)
- wanted(20)
- ?n must be a number
- ?d must be a number
- mod(20, 2) = 0

### crossed(20, 4)

Clause 39, line 77:

?d = 2, ?n = 20, ?k = 4

- divides(2, 20)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 20
- ?d must be a number
- mod(4, 2) = 0

### crossed(20, 6)

Clause 39, line 77:

?d = 2, ?n = 20, ?k = 6

- divides(2, 20)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 20
- ?d must be a number
- mod(6, 2) = 0

### crossed(20, 8)

Clause 39, line 77:

?d = 2, ?n = 20, ?k = 8

- divides(2, 20)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 20
- ?d must be a number
- mod(8, 2) = 0

### crossed(20, 10)

Clause 39, line 77:

?d = 2, ?n = 20, ?k = 10

- divides(2, 20)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 20
- ?d must be a number
- mod(10, 2) = 0

### crossed(20, 12)

Clause 39, line 77:

?d = 2, ?n = 20, ?k = 12

- divides(2, 20)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 20
- ?d must be a number
- mod(12, 2) = 0

### crossed(20, 14)

Clause 39, line 77:

?d = 2, ?n = 20, ?k = 14

- divides(2, 20)
- prime(2)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 20
- ?d must be a number
- mod(14, 2) = 0

### crossed(20, 16)

Clause 39, line 77:

?d = 2, ?n = 20, ?k = 16

- divides(2, 20)
- prime(2)
- number(16)
- ?k must be a number or a date
- ?n must be a number or a date
- 16 \<= 20
- ?d must be a number
- mod(16, 2) = 0

### crossed(20, 18)

Clause 39, line 77:

?d = 2, ?n = 20, ?k = 18

- divides(2, 20)
- prime(2)
- number(18)
- ?k must be a number or a date
- ?n must be a number or a date
- 18 \<= 20
- ?d must be a number
- mod(18, 2) = 0

### crossed(20, 20)

Clause 39, line 77:

?d = 2, ?n = 20, ?k = 20

- divides(2, 20)
- prime(2)
- number(20)
- ?k must be a number or a date
- ?n must be a number or a date
- 20 \<= 20
- ?d must be a number
- mod(20, 2) = 0

### crossed(22, 2)

Clause 39, line 77:

?d = 2, ?n = 22, ?k = 2

- divides(2, 22)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 22
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 22)

Clause 38, line 69:

?d = 2, ?n = 22

- number(2)
- wanted(22)
- ?n must be a number
- ?d must be a number
- mod(22, 2) = 0

### crossed(22, 4)

Clause 39, line 77:

?d = 2, ?n = 22, ?k = 4

- divides(2, 22)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 22
- ?d must be a number
- mod(4, 2) = 0

### crossed(22, 6)

Clause 39, line 77:

?d = 2, ?n = 22, ?k = 6

- divides(2, 22)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 22
- ?d must be a number
- mod(6, 2) = 0

### crossed(22, 8)

Clause 39, line 77:

?d = 2, ?n = 22, ?k = 8

- divides(2, 22)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 22
- ?d must be a number
- mod(8, 2) = 0

### crossed(22, 10)

Clause 39, line 77:

?d = 2, ?n = 22, ?k = 10

- divides(2, 22)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 22
- ?d must be a number
- mod(10, 2) = 0

### crossed(22, 12)

Clause 39, line 77:

?d = 2, ?n = 22, ?k = 12

- divides(2, 22)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 22
- ?d must be a number
- mod(12, 2) = 0

### crossed(22, 14)

Clause 39, line 77:

?d = 2, ?n = 22, ?k = 14

- divides(2, 22)
- prime(2)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 22
- ?d must be a number
- mod(14, 2) = 0

### crossed(22, 16)

Clause 39, line 77:

?d = 2, ?n = 22, ?k = 16

- divides(2, 22)
- prime(2)
- number(16)
- ?k must be a number or a date
- ?n must be a number or a date
- 16 \<= 22
- ?d must be a number
- mod(16, 2) = 0

### crossed(22, 18)

Clause 39, line 77:

?d = 2, ?n = 22, ?k = 18

- divides(2, 22)
- prime(2)
- number(18)
- ?k must be a number or a date
- ?n must be a number or a date
- 18 \<= 22
- ?d must be a number
- mod(18, 2) = 0

### crossed(22, 20)

Clause 39, line 77:

?d = 2, ?n = 22, ?k = 20

- divides(2, 22)
- prime(2)
- number(20)
- ?k must be a number or a date
- ?n must be a number or a date
- 20 \<= 22
- ?d must be a number
- mod(20, 2) = 0

### crossed(22, 22)

Clause 39, line 77:

?d = 2, ?n = 22, ?k = 22

- divides(2, 22)
- prime(2)
- number(22)
- ?k must be a number or a date
- ?n must be a number or a date
- 22 \<= 22
- ?d must be a number
- mod(22, 2) = 0

### crossed(24, 2)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 2

- divides(2, 24)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 24
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 24)

Clause 38, line 69:

?d = 2, ?n = 24

- number(2)
- wanted(24)
- ?n must be a number
- ?d must be a number
- mod(24, 2) = 0

### crossed(24, 4)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 4

- divides(2, 24)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 24
- ?d must be a number
- mod(4, 2) = 0

### crossed(24, 6)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 6

- divides(2, 24)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 24
- ?d must be a number
- mod(6, 2) = 0

### crossed(24, 8)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 8

- divides(2, 24)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 24
- ?d must be a number
- mod(8, 2) = 0

### crossed(24, 10)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 10

- divides(2, 24)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 24
- ?d must be a number
- mod(10, 2) = 0

### crossed(24, 12)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 12

- divides(2, 24)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 24
- ?d must be a number
- mod(12, 2) = 0

### crossed(24, 14)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 14

- divides(2, 24)
- prime(2)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 24
- ?d must be a number
- mod(14, 2) = 0

### crossed(24, 16)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 16

- divides(2, 24)
- prime(2)
- number(16)
- ?k must be a number or a date
- ?n must be a number or a date
- 16 \<= 24
- ?d must be a number
- mod(16, 2) = 0

### crossed(24, 18)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 18

- divides(2, 24)
- prime(2)
- number(18)
- ?k must be a number or a date
- ?n must be a number or a date
- 18 \<= 24
- ?d must be a number
- mod(18, 2) = 0

### crossed(24, 20)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 20

- divides(2, 24)
- prime(2)
- number(20)
- ?k must be a number or a date
- ?n must be a number or a date
- 20 \<= 24
- ?d must be a number
- mod(20, 2) = 0

### crossed(24, 22)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 22

- divides(2, 24)
- prime(2)
- number(22)
- ?k must be a number or a date
- ?n must be a number or a date
- 22 \<= 24
- ?d must be a number
- mod(22, 2) = 0

### crossed(24, 24)

Clause 39, line 77:

?d = 2, ?n = 24, ?k = 24

- divides(2, 24)
- prime(2)
- number(24)
- ?k must be a number or a date
- ?n must be a number or a date
- 24 \<= 24
- ?d must be a number
- mod(24, 2) = 0

### crossed(26, 2)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 2

- divides(2, 26)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 26
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 26)

Clause 38, line 69:

?d = 2, ?n = 26

- number(2)
- wanted(26)
- ?n must be a number
- ?d must be a number
- mod(26, 2) = 0

### crossed(26, 4)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 4

- divides(2, 26)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 26
- ?d must be a number
- mod(4, 2) = 0

### crossed(26, 6)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 6

- divides(2, 26)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 26
- ?d must be a number
- mod(6, 2) = 0

### crossed(26, 8)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 8

- divides(2, 26)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 26
- ?d must be a number
- mod(8, 2) = 0

### crossed(26, 10)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 10

- divides(2, 26)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 26
- ?d must be a number
- mod(10, 2) = 0

### crossed(26, 12)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 12

- divides(2, 26)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 26
- ?d must be a number
- mod(12, 2) = 0

### crossed(26, 14)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 14

- divides(2, 26)
- prime(2)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 26
- ?d must be a number
- mod(14, 2) = 0

### crossed(26, 16)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 16

- divides(2, 26)
- prime(2)
- number(16)
- ?k must be a number or a date
- ?n must be a number or a date
- 16 \<= 26
- ?d must be a number
- mod(16, 2) = 0

### crossed(26, 18)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 18

- divides(2, 26)
- prime(2)
- number(18)
- ?k must be a number or a date
- ?n must be a number or a date
- 18 \<= 26
- ?d must be a number
- mod(18, 2) = 0

### crossed(26, 20)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 20

- divides(2, 26)
- prime(2)
- number(20)
- ?k must be a number or a date
- ?n must be a number or a date
- 20 \<= 26
- ?d must be a number
- mod(20, 2) = 0

### crossed(26, 22)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 22

- divides(2, 26)
- prime(2)
- number(22)
- ?k must be a number or a date
- ?n must be a number or a date
- 22 \<= 26
- ?d must be a number
- mod(22, 2) = 0

### crossed(26, 24)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 24

- divides(2, 26)
- prime(2)
- number(24)
- ?k must be a number or a date
- ?n must be a number or a date
- 24 \<= 26
- ?d must be a number
- mod(24, 2) = 0

### crossed(26, 26)

Clause 39, line 77:

?d = 2, ?n = 26, ?k = 26

- divides(2, 26)
- prime(2)
- number(26)
- ?k must be a number or a date
- ?n must be a number or a date
- 26 \<= 26
- ?d must be a number
- mod(26, 2) = 0

### crossed(28, 2)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 2

- divides(2, 28)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 28
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 28)

Clause 38, line 69:

?d = 2, ?n = 28

- number(2)
- wanted(28)
- ?n must be a number
- ?d must be a number
- mod(28, 2) = 0

### crossed(28, 4)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 4

- divides(2, 28)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 28
- ?d must be a number
- mod(4, 2) = 0

### crossed(28, 6)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 6

- divides(2, 28)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 28
- ?d must be a number
- mod(6, 2) = 0

### crossed(28, 8)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 8

- divides(2, 28)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 28
- ?d must be a number
- mod(8, 2) = 0

### crossed(28, 10)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 10

- divides(2, 28)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 28
- ?d must be a number
- mod(10, 2) = 0

### crossed(28, 12)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 12

- divides(2, 28)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 28
- ?d must be a number
- mod(12, 2) = 0

### crossed(28, 14)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 14

- divides(2, 28)
- prime(2)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 28
- ?d must be a number
- mod(14, 2) = 0

### crossed(28, 16)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 16

- divides(2, 28)
- prime(2)
- number(16)
- ?k must be a number or a date
- ?n must be a number or a date
- 16 \<= 28
- ?d must be a number
- mod(16, 2) = 0

### crossed(28, 18)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 18

- divides(2, 28)
- prime(2)
- number(18)
- ?k must be a number or a date
- ?n must be a number or a date
- 18 \<= 28
- ?d must be a number
- mod(18, 2) = 0

### crossed(28, 20)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 20

- divides(2, 28)
- prime(2)
- number(20)
- ?k must be a number or a date
- ?n must be a number or a date
- 20 \<= 28
- ?d must be a number
- mod(20, 2) = 0

### crossed(28, 22)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 22

- divides(2, 28)
- prime(2)
- number(22)
- ?k must be a number or a date
- ?n must be a number or a date
- 22 \<= 28
- ?d must be a number
- mod(22, 2) = 0

### crossed(28, 24)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 24

- divides(2, 28)
- prime(2)
- number(24)
- ?k must be a number or a date
- ?n must be a number or a date
- 24 \<= 28
- ?d must be a number
- mod(24, 2) = 0

### crossed(28, 26)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 26

- divides(2, 28)
- prime(2)
- number(26)
- ?k must be a number or a date
- ?n must be a number or a date
- 26 \<= 28
- ?d must be a number
- mod(26, 2) = 0

### crossed(28, 28)

Clause 39, line 77:

?d = 2, ?n = 28, ?k = 28

- divides(2, 28)
- prime(2)
- number(28)
- ?k must be a number or a date
- ?n must be a number or a date
- 28 \<= 28
- ?d must be a number
- mod(28, 2) = 0

### crossed(30, 2)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 2

- divides(2, 30)
- prime(2)
- number(2)
- ?k must be a number or a date
- ?n must be a number or a date
- 2 \<= 30
- ?d must be a number
- mod(2, 2) = 0

### divides(2, 30)

Clause 38, line 69:

?d = 2, ?n = 30

- number(2)
- wanted(30)
- ?n must be a number
- ?d must be a number
- mod(30, 2) = 0

### crossed(30, 4)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 4

- divides(2, 30)
- prime(2)
- number(4)
- ?k must be a number or a date
- ?n must be a number or a date
- 4 \<= 30
- ?d must be a number
- mod(4, 2) = 0

### crossed(30, 6)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 6

- divides(2, 30)
- prime(2)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 30
- ?d must be a number
- mod(6, 2) = 0

### crossed(30, 8)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 8

- divides(2, 30)
- prime(2)
- number(8)
- ?k must be a number or a date
- ?n must be a number or a date
- 8 \<= 30
- ?d must be a number
- mod(8, 2) = 0

### crossed(30, 10)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 10

- divides(2, 30)
- prime(2)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 30
- ?d must be a number
- mod(10, 2) = 0

### crossed(30, 12)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 12

- divides(2, 30)
- prime(2)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 30
- ?d must be a number
- mod(12, 2) = 0

### crossed(30, 14)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 14

- divides(2, 30)
- prime(2)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 30
- ?d must be a number
- mod(14, 2) = 0

### crossed(30, 16)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 16

- divides(2, 30)
- prime(2)
- number(16)
- ?k must be a number or a date
- ?n must be a number or a date
- 16 \<= 30
- ?d must be a number
- mod(16, 2) = 0

### crossed(30, 18)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 18

- divides(2, 30)
- prime(2)
- number(18)
- ?k must be a number or a date
- ?n must be a number or a date
- 18 \<= 30
- ?d must be a number
- mod(18, 2) = 0

### crossed(30, 20)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 20

- divides(2, 30)
- prime(2)
- number(20)
- ?k must be a number or a date
- ?n must be a number or a date
- 20 \<= 30
- ?d must be a number
- mod(20, 2) = 0

### crossed(30, 22)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 22

- divides(2, 30)
- prime(2)
- number(22)
- ?k must be a number or a date
- ?n must be a number or a date
- 22 \<= 30
- ?d must be a number
- mod(22, 2) = 0

### crossed(30, 24)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 24

- divides(2, 30)
- prime(2)
- number(24)
- ?k must be a number or a date
- ?n must be a number or a date
- 24 \<= 30
- ?d must be a number
- mod(24, 2) = 0

### crossed(30, 26)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 26

- divides(2, 30)
- prime(2)
- number(26)
- ?k must be a number or a date
- ?n must be a number or a date
- 26 \<= 30
- ?d must be a number
- mod(26, 2) = 0

### crossed(30, 28)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 28

- divides(2, 30)
- prime(2)
- number(28)
- ?k must be a number or a date
- ?n must be a number or a date
- 28 \<= 30
- ?d must be a number
- mod(28, 2) = 0

### crossed(30, 30)

Clause 39, line 77:

?d = 2, ?n = 30, ?k = 30

- divides(2, 30)
- prime(2)
- number(30)
- ?k must be a number or a date
- ?n must be a number or a date
- 30 \<= 30
- ?d must be a number
- mod(30, 2) = 0

### crossed(36, 3)

Clause 39, line 77:

?d = 3, ?n = 36, ?k = 3

- divides(3, 36)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 36
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 36)

Clause 38, line 69:

?d = 3, ?n = 36

- number(3)
- wanted(36)
- ?n must be a number
- ?d must be a number
- mod(36, 3) = 0

### crossed(36, 9)

Clause 39, line 77:

?d = 3, ?n = 36, ?k = 9

- divides(3, 36)
- prime(3)
- number(9)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 36
- ?d must be a number
- mod(9, 3) = 0

### crossed(36, 15)

Clause 39, line 77:

?d = 3, ?n = 36, ?k = 15

- divides(3, 36)
- prime(3)
- number(15)
- ?k must be a number or a date
- ?n must be a number or a date
- 15 \<= 36
- ?d must be a number
- mod(15, 3) = 0

### crossed(36, 21)

Clause 39, line 77:

?d = 3, ?n = 36, ?k = 21

- divides(3, 36)
- prime(3)
- number(21)
- ?k must be a number or a date
- ?n must be a number or a date
- 21 \<= 36
- ?d must be a number
- mod(21, 3) = 0

### crossed(36, 27)

Clause 39, line 77:

?d = 3, ?n = 36, ?k = 27

- divides(3, 36)
- prime(3)
- number(27)
- ?k must be a number or a date
- ?n must be a number or a date
- 27 \<= 36
- ?d must be a number
- mod(27, 3) = 0

### crossed(36, 33)

Clause 39, line 77:

?d = 3, ?n = 36, ?k = 33

- divides(3, 36)
- prime(3)
- number(33)
- ?k must be a number or a date
- ?n must be a number or a date
- 33 \<= 36
- ?d must be a number
- mod(33, 3) = 0

### number(33)

Clause 35, line 54:

?a = 3, ?b = 3, ?n = 33

- tens(3)
- ones(3)
- ?a must be a number
- ?b must be a number
- 33 = 10 \* 3 + 3

### crossed(84, 3)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 3

- divides(3, 84)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 84
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 84)

Clause 38, line 69:

?d = 3, ?n = 84

- number(3)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 3) = 0

### crossed(84, 9)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 9

- divides(3, 84)
- prime(3)
- number(9)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 84
- ?d must be a number
- mod(9, 3) = 0

### crossed(84, 15)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 15

- divides(3, 84)
- prime(3)
- number(15)
- ?k must be a number or a date
- ?n must be a number or a date
- 15 \<= 84
- ?d must be a number
- mod(15, 3) = 0

### crossed(84, 21)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 21

- divides(3, 84)
- prime(3)
- number(21)
- ?k must be a number or a date
- ?n must be a number or a date
- 21 \<= 84
- ?d must be a number
- mod(21, 3) = 0

### crossed(84, 27)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 27

- divides(3, 84)
- prime(3)
- number(27)
- ?k must be a number or a date
- ?n must be a number or a date
- 27 \<= 84
- ?d must be a number
- mod(27, 3) = 0

### crossed(84, 33)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 33

- divides(3, 84)
- prime(3)
- number(33)
- ?k must be a number or a date
- ?n must be a number or a date
- 33 \<= 84
- ?d must be a number
- mod(33, 3) = 0

### crossed(84, 39)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 39

- divides(3, 84)
- prime(3)
- number(39)
- ?k must be a number or a date
- ?n must be a number or a date
- 39 \<= 84
- ?d must be a number
- mod(39, 3) = 0

### number(39)

Clause 35, line 54:

?a = 3, ?b = 9, ?n = 39

- tens(3)
- ones(9)
- ?a must be a number
- ?b must be a number
- 39 = 10 \* 3 + 9

### crossed(84, 45)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 45

- divides(3, 84)
- prime(3)
- number(45)
- ?k must be a number or a date
- ?n must be a number or a date
- 45 \<= 84
- ?d must be a number
- mod(45, 3) = 0

### number(45)

Clause 35, line 54:

?a = 4, ?b = 5, ?n = 45

- tens(4)
- ones(5)
- ?a must be a number
- ?b must be a number
- 45 = 10 \* 4 + 5

### crossed(84, 51)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 51

- divides(3, 84)
- prime(3)
- number(51)
- ?k must be a number or a date
- ?n must be a number or a date
- 51 \<= 84
- ?d must be a number
- mod(51, 3) = 0

### number(51)

Clause 35, line 54:

?a = 5, ?b = 1, ?n = 51

- tens(5)
- ones(1)
- ?a must be a number
- ?b must be a number
- 51 = 10 \* 5 + 1

### crossed(84, 57)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 57

- divides(3, 84)
- prime(3)
- number(57)
- ?k must be a number or a date
- ?n must be a number or a date
- 57 \<= 84
- ?d must be a number
- mod(57, 3) = 0

### number(57)

Clause 35, line 54:

?a = 5, ?b = 7, ?n = 57

- tens(5)
- ones(7)
- ?a must be a number
- ?b must be a number
- 57 = 10 \* 5 + 7

### crossed(84, 63)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 63

- divides(3, 84)
- prime(3)
- number(63)
- ?k must be a number or a date
- ?n must be a number or a date
- 63 \<= 84
- ?d must be a number
- mod(63, 3) = 0

### number(63)

Clause 35, line 54:

?a = 6, ?b = 3, ?n = 63

- tens(6)
- ones(3)
- ?a must be a number
- ?b must be a number
- 63 = 10 \* 6 + 3

### crossed(84, 69)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 69

- divides(3, 84)
- prime(3)
- number(69)
- ?k must be a number or a date
- ?n must be a number or a date
- 69 \<= 84
- ?d must be a number
- mod(69, 3) = 0

### number(69)

Clause 35, line 54:

?a = 6, ?b = 9, ?n = 69

- tens(6)
- ones(9)
- ?a must be a number
- ?b must be a number
- 69 = 10 \* 6 + 9

### crossed(84, 75)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 75

- divides(3, 84)
- prime(3)
- number(75)
- ?k must be a number or a date
- ?n must be a number or a date
- 75 \<= 84
- ?d must be a number
- mod(75, 3) = 0

### number(75)

Clause 35, line 54:

?a = 7, ?b = 5, ?n = 75

- tens(7)
- ones(5)
- ?a must be a number
- ?b must be a number
- 75 = 10 \* 7 + 5

### crossed(84, 81)

Clause 39, line 77:

?d = 3, ?n = 84, ?k = 81

- divides(3, 84)
- prime(3)
- number(81)
- ?k must be a number or a date
- ?n must be a number or a date
- 81 \<= 84
- ?d must be a number
- mod(81, 3) = 0

### number(81)

Clause 35, line 54:

?a = 8, ?b = 1, ?n = 81

- tens(8)
- ones(1)
- ?a must be a number
- ?b must be a number
- 81 = 10 \* 8 + 1

### crossed(3, 3)

Clause 39, line 77:

?d = 3, ?n = 3, ?k = 3

- divides(3, 3)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 3
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 3)

Clause 38, line 69:

?d = 3, ?n = 3

- number(3)
- wanted(3)
- ?n must be a number
- ?d must be a number
- mod(3, 3) = 0

### crossed(6, 3)

Clause 39, line 77:

?d = 3, ?n = 6, ?k = 3

- divides(3, 6)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 6
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 6)

Clause 38, line 69:

?d = 3, ?n = 6

- number(3)
- wanted(6)
- ?n must be a number
- ?d must be a number
- mod(6, 3) = 0

### crossed(9, 3)

Clause 39, line 77:

?d = 3, ?n = 9, ?k = 3

- divides(3, 9)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 9
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 9)

Clause 38, line 69:

?d = 3, ?n = 9

- number(3)
- wanted(9)
- ?n must be a number
- ?d must be a number
- mod(9, 3) = 0

### crossed(9, 6)

Clause 39, line 77:

?d = 3, ?n = 9, ?k = 6

- divides(3, 9)
- prime(3)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 9
- ?d must be a number
- mod(6, 3) = 0

### crossed(9, 9)

Clause 39, line 77:

?d = 3, ?n = 9, ?k = 9

- divides(3, 9)
- prime(3)
- number(9)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 9
- ?d must be a number
- mod(9, 3) = 0

### crossed(12, 3)

Clause 39, line 77:

?d = 3, ?n = 12, ?k = 3

- divides(3, 12)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 12
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 12)

Clause 38, line 69:

?d = 3, ?n = 12

- number(3)
- wanted(12)
- ?n must be a number
- ?d must be a number
- mod(12, 3) = 0

### crossed(12, 9)

Clause 39, line 77:

?d = 3, ?n = 12, ?k = 9

- divides(3, 12)
- prime(3)
- number(9)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 12
- ?d must be a number
- mod(9, 3) = 0

### crossed(15, 3)

Clause 39, line 77:

?d = 3, ?n = 15, ?k = 3

- divides(3, 15)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 15
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 15)

Clause 38, line 69:

?d = 3, ?n = 15

- number(3)
- wanted(15)
- ?n must be a number
- ?d must be a number
- mod(15, 3) = 0

### crossed(15, 6)

Clause 39, line 77:

?d = 3, ?n = 15, ?k = 6

- divides(3, 15)
- prime(3)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 15
- ?d must be a number
- mod(6, 3) = 0

### crossed(15, 9)

Clause 39, line 77:

?d = 3, ?n = 15, ?k = 9

- divides(3, 15)
- prime(3)
- number(9)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 15
- ?d must be a number
- mod(9, 3) = 0

### crossed(15, 12)

Clause 39, line 77:

?d = 3, ?n = 15, ?k = 12

- divides(3, 15)
- prime(3)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 15
- ?d must be a number
- mod(12, 3) = 0

### crossed(15, 15)

Clause 39, line 77:

?d = 3, ?n = 15, ?k = 15

- divides(3, 15)
- prime(3)
- number(15)
- ?k must be a number or a date
- ?n must be a number or a date
- 15 \<= 15
- ?d must be a number
- mod(15, 3) = 0

### crossed(18, 3)

Clause 39, line 77:

?d = 3, ?n = 18, ?k = 3

- divides(3, 18)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 18
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 18)

Clause 38, line 69:

?d = 3, ?n = 18

- number(3)
- wanted(18)
- ?n must be a number
- ?d must be a number
- mod(18, 3) = 0

### crossed(18, 9)

Clause 39, line 77:

?d = 3, ?n = 18, ?k = 9

- divides(3, 18)
- prime(3)
- number(9)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 18
- ?d must be a number
- mod(9, 3) = 0

### crossed(18, 15)

Clause 39, line 77:

?d = 3, ?n = 18, ?k = 15

- divides(3, 18)
- prime(3)
- number(15)
- ?k must be a number or a date
- ?n must be a number or a date
- 15 \<= 18
- ?d must be a number
- mod(15, 3) = 0

### crossed(21, 3)

Clause 39, line 77:

?d = 3, ?n = 21, ?k = 3

- divides(3, 21)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 21
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 21)

Clause 38, line 69:

?d = 3, ?n = 21

- number(3)
- wanted(21)
- ?n must be a number
- ?d must be a number
- mod(21, 3) = 0

### crossed(21, 6)

Clause 39, line 77:

?d = 3, ?n = 21, ?k = 6

- divides(3, 21)
- prime(3)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 21
- ?d must be a number
- mod(6, 3) = 0

### crossed(21, 9)

Clause 39, line 77:

?d = 3, ?n = 21, ?k = 9

- divides(3, 21)
- prime(3)
- number(9)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 21
- ?d must be a number
- mod(9, 3) = 0

### crossed(21, 12)

Clause 39, line 77:

?d = 3, ?n = 21, ?k = 12

- divides(3, 21)
- prime(3)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 21
- ?d must be a number
- mod(12, 3) = 0

### crossed(21, 15)

Clause 39, line 77:

?d = 3, ?n = 21, ?k = 15

- divides(3, 21)
- prime(3)
- number(15)
- ?k must be a number or a date
- ?n must be a number or a date
- 15 \<= 21
- ?d must be a number
- mod(15, 3) = 0

### crossed(21, 18)

Clause 39, line 77:

?d = 3, ?n = 21, ?k = 18

- divides(3, 21)
- prime(3)
- number(18)
- ?k must be a number or a date
- ?n must be a number or a date
- 18 \<= 21
- ?d must be a number
- mod(18, 3) = 0

### crossed(21, 21)

Clause 39, line 77:

?d = 3, ?n = 21, ?k = 21

- divides(3, 21)
- prime(3)
- number(21)
- ?k must be a number or a date
- ?n must be a number or a date
- 21 \<= 21
- ?d must be a number
- mod(21, 3) = 0

### crossed(24, 3)

Clause 39, line 77:

?d = 3, ?n = 24, ?k = 3

- divides(3, 24)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 24
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 24)

Clause 38, line 69:

?d = 3, ?n = 24

- number(3)
- wanted(24)
- ?n must be a number
- ?d must be a number
- mod(24, 3) = 0

### crossed(24, 9)

Clause 39, line 77:

?d = 3, ?n = 24, ?k = 9

- divides(3, 24)
- prime(3)
- number(9)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 24
- ?d must be a number
- mod(9, 3) = 0

### crossed(24, 15)

Clause 39, line 77:

?d = 3, ?n = 24, ?k = 15

- divides(3, 24)
- prime(3)
- number(15)
- ?k must be a number or a date
- ?n must be a number or a date
- 15 \<= 24
- ?d must be a number
- mod(15, 3) = 0

### crossed(24, 21)

Clause 39, line 77:

?d = 3, ?n = 24, ?k = 21

- divides(3, 24)
- prime(3)
- number(21)
- ?k must be a number or a date
- ?n must be a number or a date
- 21 \<= 24
- ?d must be a number
- mod(21, 3) = 0

### crossed(27, 3)

Clause 39, line 77:

?d = 3, ?n = 27, ?k = 3

- divides(3, 27)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 27
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 27)

Clause 38, line 69:

?d = 3, ?n = 27

- number(3)
- wanted(27)
- ?n must be a number
- ?d must be a number
- mod(27, 3) = 0

### crossed(27, 6)

Clause 39, line 77:

?d = 3, ?n = 27, ?k = 6

- divides(3, 27)
- prime(3)
- number(6)
- ?k must be a number or a date
- ?n must be a number or a date
- 6 \<= 27
- ?d must be a number
- mod(6, 3) = 0

### crossed(27, 9)

Clause 39, line 77:

?d = 3, ?n = 27, ?k = 9

- divides(3, 27)
- prime(3)
- number(9)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 27
- ?d must be a number
- mod(9, 3) = 0

### crossed(27, 12)

Clause 39, line 77:

?d = 3, ?n = 27, ?k = 12

- divides(3, 27)
- prime(3)
- number(12)
- ?k must be a number or a date
- ?n must be a number or a date
- 12 \<= 27
- ?d must be a number
- mod(12, 3) = 0

### crossed(27, 15)

Clause 39, line 77:

?d = 3, ?n = 27, ?k = 15

- divides(3, 27)
- prime(3)
- number(15)
- ?k must be a number or a date
- ?n must be a number or a date
- 15 \<= 27
- ?d must be a number
- mod(15, 3) = 0

### crossed(27, 18)

Clause 39, line 77:

?d = 3, ?n = 27, ?k = 18

- divides(3, 27)
- prime(3)
- number(18)
- ?k must be a number or a date
- ?n must be a number or a date
- 18 \<= 27
- ?d must be a number
- mod(18, 3) = 0

### crossed(27, 21)

Clause 39, line 77:

?d = 3, ?n = 27, ?k = 21

- divides(3, 27)
- prime(3)
- number(21)
- ?k must be a number or a date
- ?n must be a number or a date
- 21 \<= 27
- ?d must be a number
- mod(21, 3) = 0

### crossed(27, 24)

Clause 39, line 77:

?d = 3, ?n = 27, ?k = 24

- divides(3, 27)
- prime(3)
- number(24)
- ?k must be a number or a date
- ?n must be a number or a date
- 24 \<= 27
- ?d must be a number
- mod(24, 3) = 0

### crossed(27, 27)

Clause 39, line 77:

?d = 3, ?n = 27, ?k = 27

- divides(3, 27)
- prime(3)
- number(27)
- ?k must be a number or a date
- ?n must be a number or a date
- 27 \<= 27
- ?d must be a number
- mod(27, 3) = 0

### crossed(30, 3)

Clause 39, line 77:

?d = 3, ?n = 30, ?k = 3

- divides(3, 30)
- prime(3)
- number(3)
- ?k must be a number or a date
- ?n must be a number or a date
- 3 \<= 30
- ?d must be a number
- mod(3, 3) = 0

### divides(3, 30)

Clause 38, line 69:

?d = 3, ?n = 30

- number(3)
- wanted(30)
- ?n must be a number
- ?d must be a number
- mod(30, 3) = 0

### crossed(30, 9)

Clause 39, line 77:

?d = 3, ?n = 30, ?k = 9

- divides(3, 30)
- prime(3)
- number(9)
- ?k must be a number or a date
- ?n must be a number or a date
- 9 \<= 30
- ?d must be a number
- mod(9, 3) = 0

### crossed(30, 15)

Clause 39, line 77:

?d = 3, ?n = 30, ?k = 15

- divides(3, 30)
- prime(3)
- number(15)
- ?k must be a number or a date
- ?n must be a number or a date
- 15 \<= 30
- ?d must be a number
- mod(15, 3) = 0

### crossed(30, 21)

Clause 39, line 77:

?d = 3, ?n = 30, ?k = 21

- divides(3, 30)
- prime(3)
- number(21)
- ?k must be a number or a date
- ?n must be a number or a date
- 21 \<= 30
- ?d must be a number
- mod(21, 3) = 0

### crossed(30, 27)

Clause 39, line 77:

?d = 3, ?n = 30, ?k = 27

- divides(3, 30)
- prime(3)
- number(27)
- ?k must be a number or a date
- ?n must be a number or a date
- 27 \<= 30
- ?d must be a number
- mod(27, 3) = 0

### crossed(5, 5)

Clause 39, line 77:

?d = 5, ?n = 5, ?k = 5

- divides(5, 5)
- prime(5)
- number(5)
- ?k must be a number or a date
- ?n must be a number or a date
- 5 \<= 5
- ?d must be a number
- mod(5, 5) = 0

### divides(5, 5)

Clause 38, line 69:

?d = 5, ?n = 5

- number(5)
- wanted(5)
- ?n must be a number
- ?d must be a number
- mod(5, 5) = 0

### crossed(10, 5)

Clause 39, line 77:

?d = 5, ?n = 10, ?k = 5

- divides(5, 10)
- prime(5)
- number(5)
- ?k must be a number or a date
- ?n must be a number or a date
- 5 \<= 10
- ?d must be a number
- mod(5, 5) = 0

### divides(5, 10)

Clause 38, line 69:

?d = 5, ?n = 10

- number(5)
- wanted(10)
- ?n must be a number
- ?d must be a number
- mod(10, 5) = 0

### crossed(15, 5)

Clause 39, line 77:

?d = 5, ?n = 15, ?k = 5

- divides(5, 15)
- prime(5)
- number(5)
- ?k must be a number or a date
- ?n must be a number or a date
- 5 \<= 15
- ?d must be a number
- mod(5, 5) = 0

### divides(5, 15)

Clause 38, line 69:

?d = 5, ?n = 15

- number(5)
- wanted(15)
- ?n must be a number
- ?d must be a number
- mod(15, 5) = 0

### crossed(15, 10)

Clause 39, line 77:

?d = 5, ?n = 15, ?k = 10

- divides(5, 15)
- prime(5)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 15
- ?d must be a number
- mod(10, 5) = 0

### crossed(20, 5)

Clause 39, line 77:

?d = 5, ?n = 20, ?k = 5

- divides(5, 20)
- prime(5)
- number(5)
- ?k must be a number or a date
- ?n must be a number or a date
- 5 \<= 20
- ?d must be a number
- mod(5, 5) = 0

### divides(5, 20)

Clause 38, line 69:

?d = 5, ?n = 20

- number(5)
- wanted(20)
- ?n must be a number
- ?d must be a number
- mod(20, 5) = 0

### crossed(20, 15)

Clause 39, line 77:

?d = 5, ?n = 20, ?k = 15

- divides(5, 20)
- prime(5)
- number(15)
- ?k must be a number or a date
- ?n must be a number or a date
- 15 \<= 20
- ?d must be a number
- mod(15, 5) = 0

### crossed(25, 5)

Clause 39, line 77:

?d = 5, ?n = 25, ?k = 5

- divides(5, 25)
- prime(5)
- number(5)
- ?k must be a number or a date
- ?n must be a number or a date
- 5 \<= 25
- ?d must be a number
- mod(5, 5) = 0

### divides(5, 25)

Clause 38, line 69:

?d = 5, ?n = 25

- number(5)
- wanted(25)
- ?n must be a number
- ?d must be a number
- mod(25, 5) = 0

### crossed(25, 10)

Clause 39, line 77:

?d = 5, ?n = 25, ?k = 10

- divides(5, 25)
- prime(5)
- number(10)
- ?k must be a number or a date
- ?n must be a number or a date
- 10 \<= 25
- ?d must be a number
- mod(10, 5) = 0

### crossed(25, 15)

Clause 39, line 77:

?d = 5, ?n = 25, ?k = 15

- divides(5, 25)
- prime(5)
- number(15)
- ?k must be a number or a date
- ?n must be a number or a date
- 15 \<= 25
- ?d must be a number
- mod(15, 5) = 0

### crossed(25, 20)

Clause 39, line 77:

?d = 5, ?n = 25, ?k = 20

- divides(5, 25)
- prime(5)
- number(20)
- ?k must be a number or a date
- ?n must be a number or a date
- 20 \<= 25
- ?d must be a number
- mod(20, 5) = 0

### crossed(25, 25)

Clause 39, line 77:

?d = 5, ?n = 25, ?k = 25

- divides(5, 25)
- prime(5)
- number(25)
- ?k must be a number or a date
- ?n must be a number or a date
- 25 \<= 25
- ?d must be a number
- mod(25, 5) = 0

### crossed(30, 5)

Clause 39, line 77:

?d = 5, ?n = 30, ?k = 5

- divides(5, 30)
- prime(5)
- number(5)
- ?k must be a number or a date
- ?n must be a number or a date
- 5 \<= 30
- ?d must be a number
- mod(5, 5) = 0

### divides(5, 30)

Clause 38, line 69:

?d = 5, ?n = 30

- number(5)
- wanted(30)
- ?n must be a number
- ?d must be a number
- mod(30, 5) = 0

### crossed(30, 25)

Clause 39, line 77:

?d = 5, ?n = 30, ?k = 25

- divides(5, 30)
- prime(5)
- number(25)
- ?k must be a number or a date
- ?n must be a number or a date
- 25 \<= 30
- ?d must be a number
- mod(25, 5) = 0

### crossed(84, 7)

Clause 39, line 77:

?d = 7, ?n = 84, ?k = 7

- divides(7, 84)
- prime(7)
- number(7)
- ?k must be a number or a date
- ?n must be a number or a date
- 7 \<= 84
- ?d must be a number
- mod(7, 7) = 0

### divides(7, 84)

Clause 38, line 69:

?d = 7, ?n = 84

- number(7)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 7) = 0

### crossed(84, 35)

Clause 39, line 77:

?d = 7, ?n = 84, ?k = 35

- divides(7, 84)
- prime(7)
- number(35)
- ?k must be a number or a date
- ?n must be a number or a date
- 35 \<= 84
- ?d must be a number
- mod(35, 7) = 0

### number(35)

Clause 35, line 54:

?a = 3, ?b = 5, ?n = 35

- tens(3)
- ones(5)
- ?a must be a number
- ?b must be a number
- 35 = 10 \* 3 + 5

### crossed(84, 49)

Clause 39, line 77:

?d = 7, ?n = 84, ?k = 49

- divides(7, 84)
- prime(7)
- number(49)
- ?k must be a number or a date
- ?n must be a number or a date
- 49 \<= 84
- ?d must be a number
- mod(49, 7) = 0

### number(49)

Clause 35, line 54:

?a = 4, ?b = 9, ?n = 49

- tens(4)
- ones(9)
- ?a must be a number
- ?b must be a number
- 49 = 10 \* 4 + 9

### crossed(84, 77)

Clause 39, line 77:

?d = 7, ?n = 84, ?k = 77

- divides(7, 84)
- prime(7)
- number(77)
- ?k must be a number or a date
- ?n must be a number or a date
- 77 \<= 84
- ?d must be a number
- mod(77, 7) = 0

### number(77)

Clause 35, line 54:

?a = 7, ?b = 7, ?n = 77

- tens(7)
- ones(7)
- ?a must be a number
- ?b must be a number
- 77 = 10 \* 7 + 7

### crossed(7, 7)

Clause 39, line 77:

?d = 7, ?n = 7, ?k = 7

- divides(7, 7)
- prime(7)
- number(7)
- ?k must be a number or a date
- ?n must be a number or a date
- 7 \<= 7
- ?d must be a number
- mod(7, 7) = 0

### divides(7, 7)

Clause 38, line 69:

?d = 7, ?n = 7

- number(7)
- wanted(7)
- ?n must be a number
- ?d must be a number
- mod(7, 7) = 0

### crossed(14, 7)

Clause 39, line 77:

?d = 7, ?n = 14, ?k = 7

- divides(7, 14)
- prime(7)
- number(7)
- ?k must be a number or a date
- ?n must be a number or a date
- 7 \<= 14
- ?d must be a number
- mod(7, 7) = 0

### divides(7, 14)

Clause 38, line 69:

?d = 7, ?n = 14

- number(7)
- wanted(14)
- ?n must be a number
- ?d must be a number
- mod(14, 7) = 0

### crossed(21, 7)

Clause 39, line 77:

?d = 7, ?n = 21, ?k = 7

- divides(7, 21)
- prime(7)
- number(7)
- ?k must be a number or a date
- ?n must be a number or a date
- 7 \<= 21
- ?d must be a number
- mod(7, 7) = 0

### divides(7, 21)

Clause 38, line 69:

?d = 7, ?n = 21

- number(7)
- wanted(21)
- ?n must be a number
- ?d must be a number
- mod(21, 7) = 0

### crossed(21, 14)

Clause 39, line 77:

?d = 7, ?n = 21, ?k = 14

- divides(7, 21)
- prime(7)
- number(14)
- ?k must be a number or a date
- ?n must be a number or a date
- 14 \<= 21
- ?d must be a number
- mod(14, 7) = 0

### crossed(28, 7)

Clause 39, line 77:

?d = 7, ?n = 28, ?k = 7

- divides(7, 28)
- prime(7)
- number(7)
- ?k must be a number or a date
- ?n must be a number or a date
- 7 \<= 28
- ?d must be a number
- mod(7, 7) = 0

### divides(7, 28)

Clause 38, line 69:

?d = 7, ?n = 28

- number(7)
- wanted(28)
- ?n must be a number
- ?d must be a number
- mod(28, 7) = 0

### crossed(28, 21)

Clause 39, line 77:

?d = 7, ?n = 28, ?k = 21

- divides(7, 28)
- prime(7)
- number(21)
- ?k must be a number or a date
- ?n must be a number or a date
- 21 \<= 28
- ?d must be a number
- mod(21, 7) = 0

### crossed(11, 11)

Clause 39, line 77:

?d = 11, ?n = 11, ?k = 11

- divides(11, 11)
- prime(11)
- number(11)
- ?k must be a number or a date
- ?n must be a number or a date
- 11 \<= 11
- ?d must be a number
- mod(11, 11) = 0

### divides(11, 11)

Clause 38, line 69:

?d = 11, ?n = 11

- number(11)
- wanted(11)
- ?n must be a number
- ?d must be a number
- mod(11, 11) = 0

### crossed(22, 11)

Clause 39, line 77:

?d = 11, ?n = 22, ?k = 11

- divides(11, 22)
- prime(11)
- number(11)
- ?k must be a number or a date
- ?n must be a number or a date
- 11 \<= 22
- ?d must be a number
- mod(11, 11) = 0

### divides(11, 22)

Clause 38, line 69:

?d = 11, ?n = 22

- number(11)
- wanted(22)
- ?n must be a number
- ?d must be a number
- mod(22, 11) = 0

### crossed(13, 13)

Clause 39, line 77:

?d = 13, ?n = 13, ?k = 13

- divides(13, 13)
- prime(13)
- number(13)
- ?k must be a number or a date
- ?n must be a number or a date
- 13 \<= 13
- ?d must be a number
- mod(13, 13) = 0

### divides(13, 13)

Clause 38, line 69:

?d = 13, ?n = 13

- number(13)
- wanted(13)
- ?n must be a number
- ?d must be a number
- mod(13, 13) = 0

### crossed(26, 13)

Clause 39, line 77:

?d = 13, ?n = 26, ?k = 13

- divides(13, 26)
- prime(13)
- number(13)
- ?k must be a number or a date
- ?n must be a number or a date
- 13 \<= 26
- ?d must be a number
- mod(13, 13) = 0

### divides(13, 26)

Clause 38, line 69:

?d = 13, ?n = 26

- number(13)
- wanted(26)
- ?n must be a number
- ?d must be a number
- mod(26, 13) = 0

### crossed(17, 17)

Clause 39, line 77:

?d = 17, ?n = 17, ?k = 17

- divides(17, 17)
- prime(17)
- number(17)
- ?k must be a number or a date
- ?n must be a number or a date
- 17 \<= 17
- ?d must be a number
- mod(17, 17) = 0

### divides(17, 17)

Clause 38, line 69:

?d = 17, ?n = 17

- number(17)
- wanted(17)
- ?n must be a number
- ?d must be a number
- mod(17, 17) = 0

### crossed(19, 19)

Clause 39, line 77:

?d = 19, ?n = 19, ?k = 19

- divides(19, 19)
- prime(19)
- number(19)
- ?k must be a number or a date
- ?n must be a number or a date
- 19 \<= 19
- ?d must be a number
- mod(19, 19) = 0

### divides(19, 19)

Clause 38, line 69:

?d = 19, ?n = 19

- number(19)
- wanted(19)
- ?n must be a number
- ?d must be a number
- mod(19, 19) = 0

### crossed(23, 23)

Clause 39, line 77:

?d = 23, ?n = 23, ?k = 23

- divides(23, 23)
- prime(23)
- number(23)
- ?k must be a number or a date
- ?n must be a number or a date
- 23 \<= 23
- ?d must be a number
- mod(23, 23) = 0

### divides(23, 23)

Clause 38, line 69:

?d = 23, ?n = 23

- number(23)
- wanted(23)
- ?n must be a number
- ?d must be a number
- mod(23, 23) = 0

### crossed(29, 29)

Clause 39, line 77:

?d = 29, ?n = 29, ?k = 29

- divides(29, 29)
- prime(29)
- number(29)
- ?k must be a number or a date
- ?n must be a number or a date
- 29 \<= 29
- ?d must be a number
- mod(29, 29) = 0

### divides(29, 29)

Clause 38, line 69:

?d = 29, ?n = 29

- number(29)
- wanted(29)
- ?n must be a number
- ?d must be a number
- mod(29, 29) = 0

### crossed(97, 97)

Clause 39, line 77:

?d = 97, ?n = 97, ?k = 97

- divides(97, 97)
- prime(97)
- number(97)
- ?k must be a number or a date
- ?n must be a number or a date
- 97 \<= 97
- ?d must be a number
- mod(97, 97) = 0

### divides(97, 97)

Clause 38, line 69:

?d = 97, ?n = 97

- number(97)
- wanted(97)
- ?n must be a number
- ?d must be a number
- mod(97, 97) = 0

### number(97)

Clause 35, line 54:

?a = 9, ?b = 7, ?n = 97

- tens(9)
- ones(7)
- ?a must be a number
- ?b must be a number
- 97 = 10 \* 9 + 7

### number(31)

Clause 35, line 54:

?a = 3, ?b = 1, ?n = 31

- tens(3)
- ones(1)
- ?a must be a number
- ?b must be a number
- 31 = 10 \* 3 + 1

### number(37)

Clause 35, line 54:

?a = 3, ?b = 7, ?n = 37

- tens(3)
- ones(7)
- ?a must be a number
- ?b must be a number
- 37 = 10 \* 3 + 7

### number(41)

Clause 35, line 54:

?a = 4, ?b = 1, ?n = 41

- tens(4)
- ones(1)
- ?a must be a number
- ?b must be a number
- 41 = 10 \* 4 + 1

### number(43)

Clause 35, line 54:

?a = 4, ?b = 3, ?n = 43

- tens(4)
- ones(3)
- ?a must be a number
- ?b must be a number
- 43 = 10 \* 4 + 3

### number(47)

Clause 35, line 54:

?a = 4, ?b = 7, ?n = 47

- tens(4)
- ones(7)
- ?a must be a number
- ?b must be a number
- 47 = 10 \* 4 + 7

### number(53)

Clause 35, line 54:

?a = 5, ?b = 3, ?n = 53

- tens(5)
- ones(3)
- ?a must be a number
- ?b must be a number
- 53 = 10 \* 5 + 3

### number(55)

Clause 35, line 54:

?a = 5, ?b = 5, ?n = 55

- tens(5)
- ones(5)
- ?a must be a number
- ?b must be a number
- 55 = 10 \* 5 + 5

### number(59)

Clause 35, line 54:

?a = 5, ?b = 9, ?n = 59

- tens(5)
- ones(9)
- ?a must be a number
- ?b must be a number
- 59 = 10 \* 5 + 9

### number(61)

Clause 35, line 54:

?a = 6, ?b = 1, ?n = 61

- tens(6)
- ones(1)
- ?a must be a number
- ?b must be a number
- 61 = 10 \* 6 + 1

### number(65)

Clause 35, line 54:

?a = 6, ?b = 5, ?n = 65

- tens(6)
- ones(5)
- ?a must be a number
- ?b must be a number
- 65 = 10 \* 6 + 5

### number(67)

Clause 35, line 54:

?a = 6, ?b = 7, ?n = 67

- tens(6)
- ones(7)
- ?a must be a number
- ?b must be a number
- 67 = 10 \* 6 + 7

### number(71)

Clause 35, line 54:

?a = 7, ?b = 1, ?n = 71

- tens(7)
- ones(1)
- ?a must be a number
- ?b must be a number
- 71 = 10 \* 7 + 1

### number(73)

Clause 35, line 54:

?a = 7, ?b = 3, ?n = 73

- tens(7)
- ones(3)
- ?a must be a number
- ?b must be a number
- 73 = 10 \* 7 + 3

### number(79)

Clause 35, line 54:

?a = 7, ?b = 9, ?n = 79

- tens(7)
- ones(9)
- ?a must be a number
- ?b must be a number
- 79 = 10 \* 7 + 9

### number(83)

Clause 35, line 54:

?a = 8, ?b = 3, ?n = 83

- tens(8)
- ones(3)
- ?a must be a number
- ?b must be a number
- 83 = 10 \* 8 + 3

### number(85)

Clause 35, line 54:

?a = 8, ?b = 5, ?n = 85

- tens(8)
- ones(5)
- ?a must be a number
- ?b must be a number
- 85 = 10 \* 8 + 5

### number(86)

Clause 35, line 54:

?a = 8, ?b = 6, ?n = 86

- tens(8)
- ones(6)
- ?a must be a number
- ?b must be a number
- 86 = 10 \* 8 + 6

### number(87)

Clause 35, line 54:

?a = 8, ?b = 7, ?n = 87

- tens(8)
- ones(7)
- ?a must be a number
- ?b must be a number
- 87 = 10 \* 8 + 7

### number(88)

Clause 35, line 54:

?a = 8, ?b = 8, ?n = 88

- tens(8)
- ones(8)
- ?a must be a number
- ?b must be a number
- 88 = 10 \* 8 + 8

### number(89)

Clause 35, line 54:

?a = 8, ?b = 9, ?n = 89

- tens(8)
- ones(9)
- ?a must be a number
- ?b must be a number
- 89 = 10 \* 8 + 9

### number(90)

Clause 35, line 54:

?a = 8, ?b = 10, ?n = 90

- tens(8)
- ones(10)
- ?a must be a number
- ?b must be a number
- 90 = 10 \* 8 + 10

### number(91)

Clause 35, line 54:

?a = 9, ?b = 1, ?n = 91

- tens(9)
- ones(1)
- ?a must be a number
- ?b must be a number
- 91 = 10 \* 9 + 1

### number(92)

Clause 35, line 54:

?a = 9, ?b = 2, ?n = 92

- tens(9)
- ones(2)
- ?a must be a number
- ?b must be a number
- 92 = 10 \* 9 + 2

### number(93)

Clause 35, line 54:

?a = 9, ?b = 3, ?n = 93

- tens(9)
- ones(3)
- ?a must be a number
- ?b must be a number
- 93 = 10 \* 9 + 3

### number(94)

Clause 35, line 54:

?a = 9, ?b = 4, ?n = 94

- tens(9)
- ones(4)
- ?a must be a number
- ?b must be a number
- 94 = 10 \* 9 + 4

### number(95)

Clause 35, line 54:

?a = 9, ?b = 5, ?n = 95

- tens(9)
- ones(5)
- ?a must be a number
- ?b must be a number
- 95 = 10 \* 9 + 5

### number(96)

Clause 35, line 54:

?a = 9, ?b = 6, ?n = 96

- tens(9)
- ones(6)
- ?a must be a number
- ?b must be a number
- 96 = 10 \* 9 + 6

### number(98)

Clause 35, line 54:

?a = 9, ?b = 8, ?n = 98

- tens(9)
- ones(8)
- ?a must be a number
- ?b must be a number
- 98 = 10 \* 9 + 8

### number(99)

Clause 35, line 54:

?a = 9, ?b = 9, ?n = 99

- tens(9)
- ones(9)
- ?a must be a number
- ?b must be a number
- 99 = 10 \* 9 + 9

### number(100)

Clause 35, line 54:

?a = 9, ?b = 10, ?n = 100

- tens(9)
- ones(10)
- ?a must be a number
- ?b must be a number
- 100 = 10 \* 9 + 10

### divides(1, 36)

Clause 38, line 69:

?d = 1, ?n = 36

- number(1)
- wanted(36)
- ?n must be a number
- ?d must be a number
- mod(36, 1) = 0

### divides(1, 97)

Clause 38, line 69:

?d = 1, ?n = 97

- number(1)
- wanted(97)
- ?n must be a number
- ?d must be a number
- mod(97, 1) = 0

### divides(1, 84)

Clause 38, line 69:

?d = 1, ?n = 84

- number(1)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 1) = 0

### divides(1, 1)

Clause 38, line 69:

?d = 1, ?n = 1

- number(1)
- wanted(1)
- ?n must be a number
- ?d must be a number
- mod(1, 1) = 0

### divides(1, 2)

Clause 38, line 69:

?d = 1, ?n = 2

- number(1)
- wanted(2)
- ?n must be a number
- ?d must be a number
- mod(2, 1) = 0

### divides(1, 3)

Clause 38, line 69:

?d = 1, ?n = 3

- number(1)
- wanted(3)
- ?n must be a number
- ?d must be a number
- mod(3, 1) = 0

### divides(1, 4)

Clause 38, line 69:

?d = 1, ?n = 4

- number(1)
- wanted(4)
- ?n must be a number
- ?d must be a number
- mod(4, 1) = 0

### divides(1, 5)

Clause 38, line 69:

?d = 1, ?n = 5

- number(1)
- wanted(5)
- ?n must be a number
- ?d must be a number
- mod(5, 1) = 0

### divides(1, 6)

Clause 38, line 69:

?d = 1, ?n = 6

- number(1)
- wanted(6)
- ?n must be a number
- ?d must be a number
- mod(6, 1) = 0

### divides(1, 7)

Clause 38, line 69:

?d = 1, ?n = 7

- number(1)
- wanted(7)
- ?n must be a number
- ?d must be a number
- mod(7, 1) = 0

### divides(1, 8)

Clause 38, line 69:

?d = 1, ?n = 8

- number(1)
- wanted(8)
- ?n must be a number
- ?d must be a number
- mod(8, 1) = 0

### divides(1, 9)

Clause 38, line 69:

?d = 1, ?n = 9

- number(1)
- wanted(9)
- ?n must be a number
- ?d must be a number
- mod(9, 1) = 0

### divides(1, 10)

Clause 38, line 69:

?d = 1, ?n = 10

- number(1)
- wanted(10)
- ?n must be a number
- ?d must be a number
- mod(10, 1) = 0

### divides(1, 11)

Clause 38, line 69:

?d = 1, ?n = 11

- number(1)
- wanted(11)
- ?n must be a number
- ?d must be a number
- mod(11, 1) = 0

### divides(1, 12)

Clause 38, line 69:

?d = 1, ?n = 12

- number(1)
- wanted(12)
- ?n must be a number
- ?d must be a number
- mod(12, 1) = 0

### divides(1, 13)

Clause 38, line 69:

?d = 1, ?n = 13

- number(1)
- wanted(13)
- ?n must be a number
- ?d must be a number
- mod(13, 1) = 0

### divides(1, 14)

Clause 38, line 69:

?d = 1, ?n = 14

- number(1)
- wanted(14)
- ?n must be a number
- ?d must be a number
- mod(14, 1) = 0

### divides(1, 15)

Clause 38, line 69:

?d = 1, ?n = 15

- number(1)
- wanted(15)
- ?n must be a number
- ?d must be a number
- mod(15, 1) = 0

### divides(1, 16)

Clause 38, line 69:

?d = 1, ?n = 16

- number(1)
- wanted(16)
- ?n must be a number
- ?d must be a number
- mod(16, 1) = 0

### divides(1, 17)

Clause 38, line 69:

?d = 1, ?n = 17

- number(1)
- wanted(17)
- ?n must be a number
- ?d must be a number
- mod(17, 1) = 0

### divides(1, 18)

Clause 38, line 69:

?d = 1, ?n = 18

- number(1)
- wanted(18)
- ?n must be a number
- ?d must be a number
- mod(18, 1) = 0

### divides(1, 19)

Clause 38, line 69:

?d = 1, ?n = 19

- number(1)
- wanted(19)
- ?n must be a number
- ?d must be a number
- mod(19, 1) = 0

### divides(1, 20)

Clause 38, line 69:

?d = 1, ?n = 20

- number(1)
- wanted(20)
- ?n must be a number
- ?d must be a number
- mod(20, 1) = 0

### divides(1, 21)

Clause 38, line 69:

?d = 1, ?n = 21

- number(1)
- wanted(21)
- ?n must be a number
- ?d must be a number
- mod(21, 1) = 0

### divides(1, 22)

Clause 38, line 69:

?d = 1, ?n = 22

- number(1)
- wanted(22)
- ?n must be a number
- ?d must be a number
- mod(22, 1) = 0

### divides(1, 23)

Clause 38, line 69:

?d = 1, ?n = 23

- number(1)
- wanted(23)
- ?n must be a number
- ?d must be a number
- mod(23, 1) = 0

### divides(1, 24)

Clause 38, line 69:

?d = 1, ?n = 24

- number(1)
- wanted(24)
- ?n must be a number
- ?d must be a number
- mod(24, 1) = 0

### divides(1, 25)

Clause 38, line 69:

?d = 1, ?n = 25

- number(1)
- wanted(25)
- ?n must be a number
- ?d must be a number
- mod(25, 1) = 0

### divides(1, 26)

Clause 38, line 69:

?d = 1, ?n = 26

- number(1)
- wanted(26)
- ?n must be a number
- ?d must be a number
- mod(26, 1) = 0

### divides(1, 27)

Clause 38, line 69:

?d = 1, ?n = 27

- number(1)
- wanted(27)
- ?n must be a number
- ?d must be a number
- mod(27, 1) = 0

### divides(1, 28)

Clause 38, line 69:

?d = 1, ?n = 28

- number(1)
- wanted(28)
- ?n must be a number
- ?d must be a number
- mod(28, 1) = 0

### divides(1, 29)

Clause 38, line 69:

?d = 1, ?n = 29

- number(1)
- wanted(29)
- ?n must be a number
- ?d must be a number
- mod(29, 1) = 0

### divides(1, 30)

Clause 38, line 69:

?d = 1, ?n = 30

- number(1)
- wanted(30)
- ?n must be a number
- ?d must be a number
- mod(30, 1) = 0

### divides(4, 36)

Clause 38, line 69:

?d = 4, ?n = 36

- number(4)
- wanted(36)
- ?n must be a number
- ?d must be a number
- mod(36, 4) = 0

### divides(4, 84)

Clause 38, line 69:

?d = 4, ?n = 84

- number(4)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 4) = 0

### divides(4, 4)

Clause 38, line 69:

?d = 4, ?n = 4

- number(4)
- wanted(4)
- ?n must be a number
- ?d must be a number
- mod(4, 4) = 0

### divides(4, 8)

Clause 38, line 69:

?d = 4, ?n = 8

- number(4)
- wanted(8)
- ?n must be a number
- ?d must be a number
- mod(8, 4) = 0

### divides(4, 12)

Clause 38, line 69:

?d = 4, ?n = 12

- number(4)
- wanted(12)
- ?n must be a number
- ?d must be a number
- mod(12, 4) = 0

### divides(4, 16)

Clause 38, line 69:

?d = 4, ?n = 16

- number(4)
- wanted(16)
- ?n must be a number
- ?d must be a number
- mod(16, 4) = 0

### divides(4, 20)

Clause 38, line 69:

?d = 4, ?n = 20

- number(4)
- wanted(20)
- ?n must be a number
- ?d must be a number
- mod(20, 4) = 0

### divides(4, 24)

Clause 38, line 69:

?d = 4, ?n = 24

- number(4)
- wanted(24)
- ?n must be a number
- ?d must be a number
- mod(24, 4) = 0

### divides(4, 28)

Clause 38, line 69:

?d = 4, ?n = 28

- number(4)
- wanted(28)
- ?n must be a number
- ?d must be a number
- mod(28, 4) = 0

### divides(6, 36)

Clause 38, line 69:

?d = 6, ?n = 36

- number(6)
- wanted(36)
- ?n must be a number
- ?d must be a number
- mod(36, 6) = 0

### divides(6, 84)

Clause 38, line 69:

?d = 6, ?n = 84

- number(6)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 6) = 0

### divides(6, 6)

Clause 38, line 69:

?d = 6, ?n = 6

- number(6)
- wanted(6)
- ?n must be a number
- ?d must be a number
- mod(6, 6) = 0

### divides(6, 12)

Clause 38, line 69:

?d = 6, ?n = 12

- number(6)
- wanted(12)
- ?n must be a number
- ?d must be a number
- mod(12, 6) = 0

### divides(6, 18)

Clause 38, line 69:

?d = 6, ?n = 18

- number(6)
- wanted(18)
- ?n must be a number
- ?d must be a number
- mod(18, 6) = 0

### divides(6, 24)

Clause 38, line 69:

?d = 6, ?n = 24

- number(6)
- wanted(24)
- ?n must be a number
- ?d must be a number
- mod(24, 6) = 0

### divides(6, 30)

Clause 38, line 69:

?d = 6, ?n = 30

- number(6)
- wanted(30)
- ?n must be a number
- ?d must be a number
- mod(30, 6) = 0

### divides(8, 8)

Clause 38, line 69:

?d = 8, ?n = 8

- number(8)
- wanted(8)
- ?n must be a number
- ?d must be a number
- mod(8, 8) = 0

### divides(8, 16)

Clause 38, line 69:

?d = 8, ?n = 16

- number(8)
- wanted(16)
- ?n must be a number
- ?d must be a number
- mod(16, 8) = 0

### divides(8, 24)

Clause 38, line 69:

?d = 8, ?n = 24

- number(8)
- wanted(24)
- ?n must be a number
- ?d must be a number
- mod(24, 8) = 0

### divides(9, 36)

Clause 38, line 69:

?d = 9, ?n = 36

- number(9)
- wanted(36)
- ?n must be a number
- ?d must be a number
- mod(36, 9) = 0

### divides(9, 9)

Clause 38, line 69:

?d = 9, ?n = 9

- number(9)
- wanted(9)
- ?n must be a number
- ?d must be a number
- mod(9, 9) = 0

### divides(9, 18)

Clause 38, line 69:

?d = 9, ?n = 18

- number(9)
- wanted(18)
- ?n must be a number
- ?d must be a number
- mod(18, 9) = 0

### divides(9, 27)

Clause 38, line 69:

?d = 9, ?n = 27

- number(9)
- wanted(27)
- ?n must be a number
- ?d must be a number
- mod(27, 9) = 0

### divides(10, 10)

Clause 38, line 69:

?d = 10, ?n = 10

- number(10)
- wanted(10)
- ?n must be a number
- ?d must be a number
- mod(10, 10) = 0

### divides(10, 20)

Clause 38, line 69:

?d = 10, ?n = 20

- number(10)
- wanted(20)
- ?n must be a number
- ?d must be a number
- mod(20, 10) = 0

### divides(10, 30)

Clause 38, line 69:

?d = 10, ?n = 30

- number(10)
- wanted(30)
- ?n must be a number
- ?d must be a number
- mod(30, 10) = 0

### divides(12, 36)

Clause 38, line 69:

?d = 12, ?n = 36

- number(12)
- wanted(36)
- ?n must be a number
- ?d must be a number
- mod(36, 12) = 0

### divides(12, 84)

Clause 38, line 69:

?d = 12, ?n = 84

- number(12)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 12) = 0

### divides(12, 12)

Clause 38, line 69:

?d = 12, ?n = 12

- number(12)
- wanted(12)
- ?n must be a number
- ?d must be a number
- mod(12, 12) = 0

### divides(12, 24)

Clause 38, line 69:

?d = 12, ?n = 24

- number(12)
- wanted(24)
- ?n must be a number
- ?d must be a number
- mod(24, 12) = 0

### divides(14, 84)

Clause 38, line 69:

?d = 14, ?n = 84

- number(14)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 14) = 0

### divides(14, 14)

Clause 38, line 69:

?d = 14, ?n = 14

- number(14)
- wanted(14)
- ?n must be a number
- ?d must be a number
- mod(14, 14) = 0

### divides(14, 28)

Clause 38, line 69:

?d = 14, ?n = 28

- number(14)
- wanted(28)
- ?n must be a number
- ?d must be a number
- mod(28, 14) = 0

### divides(15, 15)

Clause 38, line 69:

?d = 15, ?n = 15

- number(15)
- wanted(15)
- ?n must be a number
- ?d must be a number
- mod(15, 15) = 0

### divides(15, 30)

Clause 38, line 69:

?d = 15, ?n = 30

- number(15)
- wanted(30)
- ?n must be a number
- ?d must be a number
- mod(30, 15) = 0

### divides(16, 16)

Clause 38, line 69:

?d = 16, ?n = 16

- number(16)
- wanted(16)
- ?n must be a number
- ?d must be a number
- mod(16, 16) = 0

### divides(18, 36)

Clause 38, line 69:

?d = 18, ?n = 36

- number(18)
- wanted(36)
- ?n must be a number
- ?d must be a number
- mod(36, 18) = 0

### divides(18, 18)

Clause 38, line 69:

?d = 18, ?n = 18

- number(18)
- wanted(18)
- ?n must be a number
- ?d must be a number
- mod(18, 18) = 0

### divides(20, 20)

Clause 38, line 69:

?d = 20, ?n = 20

- number(20)
- wanted(20)
- ?n must be a number
- ?d must be a number
- mod(20, 20) = 0

### divides(21, 84)

Clause 38, line 69:

?d = 21, ?n = 84

- number(21)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 21) = 0

### divides(21, 21)

Clause 38, line 69:

?d = 21, ?n = 21

- number(21)
- wanted(21)
- ?n must be a number
- ?d must be a number
- mod(21, 21) = 0

### divides(22, 22)

Clause 38, line 69:

?d = 22, ?n = 22

- number(22)
- wanted(22)
- ?n must be a number
- ?d must be a number
- mod(22, 22) = 0

### divides(24, 24)

Clause 38, line 69:

?d = 24, ?n = 24

- number(24)
- wanted(24)
- ?n must be a number
- ?d must be a number
- mod(24, 24) = 0

### divides(25, 25)

Clause 38, line 69:

?d = 25, ?n = 25

- number(25)
- wanted(25)
- ?n must be a number
- ?d must be a number
- mod(25, 25) = 0

### divides(26, 26)

Clause 38, line 69:

?d = 26, ?n = 26

- number(26)
- wanted(26)
- ?n must be a number
- ?d must be a number
- mod(26, 26) = 0

### divides(27, 27)

Clause 38, line 69:

?d = 27, ?n = 27

- number(27)
- wanted(27)
- ?n must be a number
- ?d must be a number
- mod(27, 27) = 0

### divides(28, 84)

Clause 38, line 69:

?d = 28, ?n = 84

- number(28)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 28) = 0

### divides(28, 28)

Clause 38, line 69:

?d = 28, ?n = 28

- number(28)
- wanted(28)
- ?n must be a number
- ?d must be a number
- mod(28, 28) = 0

### divides(30, 30)

Clause 38, line 69:

?d = 30, ?n = 30

- number(30)
- wanted(30)
- ?n must be a number
- ?d must be a number
- mod(30, 30) = 0

### divides(36, 36)

Clause 38, line 69:

?d = 36, ?n = 36

- number(36)
- wanted(36)
- ?n must be a number
- ?d must be a number
- mod(36, 36) = 0

### divides(42, 84)

Clause 38, line 69:

?d = 42, ?n = 84

- number(42)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 42) = 0

### divides(84, 84)

Clause 38, line 69:

?d = 84, ?n = 84

- number(84)
- wanted(84)
- ?n must be a number
- ?d must be a number
- mod(84, 84) = 0

### question 2(278)

Clause 46, line 113:

?sum = 278

- upto(30, 278)

### upto(30, 278)

Clause 42, line 96:

?n = 29, ?before = 270, ?number = 30, ?left = 8, ?next = 30, ?sum = 278

- upto(29, 270)
- phi(30, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 30 = 29 + 1
- 30 \<= 30
- 30 = 30
- ?before must be a number
- ?left must be a number
- 278 = 270 + 8

### upto(29, 270)

Clause 42, line 96:

?n = 28, ?before = 242, ?number = 29, ?left = 28, ?next = 29, ?sum = 270

- upto(28, 242)
- phi(29, 28)
- ?n must be a whole number, because it counts
- ?n must be a number
- 29 = 28 + 1
- 29 \<= 30
- 29 = 29
- ?before must be a number
- ?left must be a number
- 270 = 242 + 28

### upto(28, 242)

Clause 42, line 96:

?n = 27, ?before = 230, ?number = 28, ?left = 12, ?next = 28, ?sum = 242

- upto(27, 230)
- phi(28, 12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 28 = 27 + 1
- 28 \<= 30
- 28 = 28
- ?before must be a number
- ?left must be a number
- 242 = 230 + 12

### upto(27, 230)

Clause 42, line 96:

?n = 26, ?before = 212, ?number = 27, ?left = 18, ?next = 27, ?sum = 230

- upto(26, 212)
- phi(27, 18)
- ?n must be a whole number, because it counts
- ?n must be a number
- 27 = 26 + 1
- 27 \<= 30
- 27 = 27
- ?before must be a number
- ?left must be a number
- 230 = 212 + 18

### upto(26, 212)

Clause 42, line 96:

?n = 25, ?before = 200, ?number = 26, ?left = 12, ?next = 26, ?sum = 212

- upto(25, 200)
- phi(26, 12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 26 = 25 + 1
- 26 \<= 30
- 26 = 26
- ?before must be a number
- ?left must be a number
- 212 = 200 + 12

### upto(25, 200)

Clause 42, line 96:

?n = 24, ?before = 180, ?number = 25, ?left = 20, ?next = 25, ?sum = 200

- upto(24, 180)
- phi(25, 20)
- ?n must be a whole number, because it counts
- ?n must be a number
- 25 = 24 + 1
- 25 \<= 30
- 25 = 25
- ?before must be a number
- ?left must be a number
- 200 = 180 + 20

### upto(24, 180)

Clause 42, line 96:

?n = 23, ?before = 172, ?number = 24, ?left = 8, ?next = 24, ?sum = 180

- upto(23, 172)
- phi(24, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 24 = 23 + 1
- 24 \<= 30
- 24 = 24
- ?before must be a number
- ?left must be a number
- 180 = 172 + 8

### upto(23, 172)

Clause 42, line 96:

?n = 22, ?before = 150, ?number = 23, ?left = 22, ?next = 23, ?sum = 172

- upto(22, 150)
- phi(23, 22)
- ?n must be a whole number, because it counts
- ?n must be a number
- 23 = 22 + 1
- 23 \<= 30
- 23 = 23
- ?before must be a number
- ?left must be a number
- 172 = 150 + 22

### upto(22, 150)

Clause 42, line 96:

?n = 21, ?before = 140, ?number = 22, ?left = 10, ?next = 22, ?sum = 150

- upto(21, 140)
- phi(22, 10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 22 = 21 + 1
- 22 \<= 30
- 22 = 22
- ?before must be a number
- ?left must be a number
- 150 = 140 + 10

### upto(21, 140)

Clause 42, line 96:

?n = 20, ?before = 128, ?number = 21, ?left = 12, ?next = 21, ?sum = 140

- upto(20, 128)
- phi(21, 12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 21 = 20 + 1
- 21 \<= 30
- 21 = 21
- ?before must be a number
- ?left must be a number
- 140 = 128 + 12

### upto(20, 128)

Clause 42, line 96:

?n = 19, ?before = 120, ?number = 20, ?left = 8, ?next = 20, ?sum = 128

- upto(19, 120)
- phi(20, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 20 = 19 + 1
- 20 \<= 30
- 20 = 20
- ?before must be a number
- ?left must be a number
- 128 = 120 + 8

### upto(19, 120)

Clause 42, line 96:

?n = 18, ?before = 102, ?number = 19, ?left = 18, ?next = 19, ?sum = 120

- upto(18, 102)
- phi(19, 18)
- ?n must be a whole number, because it counts
- ?n must be a number
- 19 = 18 + 1
- 19 \<= 30
- 19 = 19
- ?before must be a number
- ?left must be a number
- 120 = 102 + 18

### upto(18, 102)

Clause 42, line 96:

?n = 17, ?before = 96, ?number = 18, ?left = 6, ?next = 18, ?sum = 102

- upto(17, 96)
- phi(18, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 18 = 17 + 1
- 18 \<= 30
- 18 = 18
- ?before must be a number
- ?left must be a number
- 102 = 96 + 6

### upto(17, 96)

Clause 42, line 96:

?n = 16, ?before = 80, ?number = 17, ?left = 16, ?next = 17, ?sum = 96

- upto(16, 80)
- phi(17, 16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 17 = 16 + 1
- 17 \<= 30
- 17 = 17
- ?before must be a number
- ?left must be a number
- 96 = 80 + 16

### upto(16, 80)

Clause 42, line 96:

?n = 15, ?before = 72, ?number = 16, ?left = 8, ?next = 16, ?sum = 80

- upto(15, 72)
- phi(16, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 16 = 15 + 1
- 16 \<= 30
- 16 = 16
- ?before must be a number
- ?left must be a number
- 80 = 72 + 8

### upto(15, 72)

Clause 42, line 96:

?n = 14, ?before = 64, ?number = 15, ?left = 8, ?next = 15, ?sum = 72

- upto(14, 64)
- phi(15, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- 15 \<= 30
- 15 = 15
- ?before must be a number
- ?left must be a number
- 72 = 64 + 8

### upto(14, 64)

Clause 42, line 96:

?n = 13, ?before = 58, ?number = 14, ?left = 6, ?next = 14, ?sum = 64

- upto(13, 58)
- phi(14, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- 14 \<= 30
- 14 = 14
- ?before must be a number
- ?left must be a number
- 64 = 58 + 6

### upto(13, 58)

Clause 42, line 96:

?n = 12, ?before = 46, ?number = 13, ?left = 12, ?next = 13, ?sum = 58

- upto(12, 46)
- phi(13, 12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- 13 \<= 30
- 13 = 13
- ?before must be a number
- ?left must be a number
- 58 = 46 + 12

### upto(12, 46)

Clause 42, line 96:

?n = 11, ?before = 42, ?number = 12, ?left = 4, ?next = 12, ?sum = 46

- upto(11, 42)
- phi(12, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- 12 \<= 30
- 12 = 12
- ?before must be a number
- ?left must be a number
- 46 = 42 + 4

### upto(11, 42)

Clause 42, line 96:

?n = 10, ?before = 32, ?number = 11, ?left = 10, ?next = 11, ?sum = 42

- upto(10, 32)
- phi(11, 10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- 11 \<= 30
- 11 = 11
- ?before must be a number
- ?left must be a number
- 42 = 32 + 10

### upto(10, 32)

Clause 42, line 96:

?n = 9, ?before = 28, ?number = 10, ?left = 4, ?next = 10, ?sum = 32

- upto(9, 28)
- phi(10, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- 10 \<= 30
- 10 = 10
- ?before must be a number
- ?left must be a number
- 32 = 28 + 4

### upto(9, 28)

Clause 42, line 96:

?n = 8, ?before = 22, ?number = 9, ?left = 6, ?next = 9, ?sum = 28

- upto(8, 22)
- phi(9, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- 9 \<= 30
- 9 = 9
- ?before must be a number
- ?left must be a number
- 28 = 22 + 6

### upto(8, 22)

Clause 42, line 96:

?n = 7, ?before = 18, ?number = 8, ?left = 4, ?next = 8, ?sum = 22

- upto(7, 18)
- phi(8, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 30
- 8 = 8
- ?before must be a number
- ?left must be a number
- 22 = 18 + 4

### upto(7, 18)

Clause 42, line 96:

?n = 6, ?before = 12, ?number = 7, ?left = 6, ?next = 7, ?sum = 18

- upto(6, 12)
- phi(7, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 30
- 7 = 7
- ?before must be a number
- ?left must be a number
- 18 = 12 + 6

### upto(6, 12)

Clause 42, line 96:

?n = 5, ?before = 10, ?number = 6, ?left = 2, ?next = 6, ?sum = 12

- upto(5, 10)
- phi(6, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 30
- 6 = 6
- ?before must be a number
- ?left must be a number
- 12 = 10 + 2

### upto(5, 10)

Clause 42, line 96:

?n = 4, ?before = 6, ?number = 5, ?left = 4, ?next = 5, ?sum = 10

- upto(4, 6)
- phi(5, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 30
- 5 = 5
- ?before must be a number
- ?left must be a number
- 10 = 6 + 4

### upto(4, 6)

Clause 42, line 96:

?n = 3, ?before = 4, ?number = 4, ?left = 2, ?next = 4, ?sum = 6

- upto(3, 4)
- phi(4, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 30
- 4 = 4
- ?before must be a number
- ?left must be a number
- 6 = 4 + 2

### upto(3, 4)

Clause 42, line 96:

?n = 2, ?before = 2, ?number = 3, ?left = 2, ?next = 3, ?sum = 4

- upto(2, 2)
- phi(3, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 30
- 3 = 3
- ?before must be a number
- ?left must be a number
- 4 = 2 + 2

### upto(2, 2)

Clause 42, line 96:

?n = 1, ?before = 1, ?number = 2, ?left = 1, ?next = 2, ?sum = 2

- upto(1, 1)
- phi(2, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 30
- 2 = 2
- ?before must be a number
- ?left must be a number
- 2 = 1 + 1

### upto(1, 1)

Clause 42, line 96:

?n = 0, ?before = 0, ?number = 1, ?left = 1, ?next = 1, ?sum = 1

- upto(0, 0)
- phi(1, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 30
- 1 = 1
- ?before must be a number
- ?left must be a number
- 1 = 0 + 1

### upto(0, 0)

Clause 41, line 92:

- wanted(30)

### check 1 holds(36, 12)

Clause 48, line 119:

?n = 36, ?left = 12

- shown(36, 12)
- asked(36)
- ?left must be a number
- mod(12, 2) = 0
- 12 \>= 2
- ?n must be a number or a date
- 12 \< 36

### check 1 holds(97, 96)

Clause 48, line 119:

?n = 97, ?left = 96

- shown(97, 96)
- asked(97)
- ?left must be a number
- mod(96, 2) = 0
- 96 \>= 2
- ?n must be a number or a date
- 96 \< 97

### check 1 holds(84, 24)

Clause 48, line 119:

?n = 84, ?left = 24

- shown(84, 24)
- asked(84)
- ?left must be a number
- mod(24, 2) = 0
- 24 \>= 2
- ?n must be a number or a date
- 24 \< 84

## Derived facts

### question 1(?B, ?C)

- question 1(36, 12)
- question 1(97, 96)
- question 1(84, 24)

### shown(?B, ?C)

- shown(36, 12)
- shown(97, 96)
- shown(84, 24)

### phi(?B, ?C)

- phi(36, 12)
- phi(97, 96)
- phi(84, 24)
- phi(1, 1)
- phi(2, 1)
- phi(3, 2)
- phi(4, 2)
- phi(5, 4)
- phi(6, 2)
- phi(7, 6)
- phi(8, 4)
- phi(9, 6)
- phi(10, 4)
- phi(11, 10)
- phi(12, 4)
- phi(13, 12)
- phi(14, 6)
- phi(15, 8)
- phi(16, 8)
- phi(17, 16)
- phi(18, 6)
- phi(19, 18)
- phi(20, 8)
- phi(21, 12)
- phi(22, 10)
- phi(23, 22)
- phi(24, 8)
- phi(25, 20)
- phi(26, 12)
- phi(27, 18)
- phi(28, 12)
- phi(29, 28)
- phi(30, 8)

### wanted(?B)

- wanted(36)
- wanted(97)
- wanted(84)
- wanted(1)
- wanted(2)
- wanted(3)
- wanted(4)
- wanted(5)
- wanted(6)
- wanted(7)
- wanted(8)
- wanted(9)
- wanted(10)
- wanted(11)
- wanted(12)
- wanted(13)
- wanted(14)
- wanted(15)
- wanted(16)
- wanted(17)
- wanted(18)
- wanted(19)
- wanted(20)
- wanted(21)
- wanted(22)
- wanted(23)
- wanted(24)
- wanted(25)
- wanted(26)
- wanted(27)
- wanted(28)
- wanted(29)
- wanted(30)

### crossed(?B, ?C)

- crossed(36, 2)
- crossed(36, 4)
- crossed(36, 6)
- crossed(36, 8)
- crossed(36, 10)
- crossed(36, 12)
- crossed(36, 14)
- crossed(36, 16)
- crossed(36, 18)
- crossed(36, 20)
- crossed(36, 22)
- crossed(36, 24)
- crossed(36, 26)
- crossed(36, 28)
- crossed(36, 30)
- crossed(36, 32)
- crossed(36, 34)
- crossed(36, 36)
- crossed(84, 2)
- crossed(84, 4)
- crossed(84, 6)
- crossed(84, 8)
- crossed(84, 10)
- crossed(84, 12)
- crossed(84, 14)
- crossed(84, 16)
- crossed(84, 18)
- crossed(84, 20)
- crossed(84, 22)
- crossed(84, 24)
- crossed(84, 26)
- crossed(84, 28)
- crossed(84, 30)
- crossed(84, 32)
- crossed(84, 34)
- crossed(84, 36)
- crossed(84, 38)
- crossed(84, 40)
- crossed(84, 42)
- crossed(84, 44)
- crossed(84, 46)
- crossed(84, 48)
- crossed(84, 50)
- crossed(84, 52)
- crossed(84, 54)
- crossed(84, 56)
- crossed(84, 58)
- crossed(84, 60)
- crossed(84, 62)
- crossed(84, 64)
- crossed(84, 66)
- crossed(84, 68)
- crossed(84, 70)
- crossed(84, 72)
- crossed(84, 74)
- crossed(84, 76)
- crossed(84, 78)
- crossed(84, 80)
- crossed(84, 82)
- crossed(84, 84)
- crossed(2, 2)
- crossed(4, 2)
- crossed(4, 4)
- crossed(6, 2)
- crossed(6, 4)
- crossed(6, 6)
- crossed(8, 2)
- crossed(8, 4)
- crossed(8, 6)
- crossed(8, 8)
- crossed(10, 2)
- crossed(10, 4)
- crossed(10, 6)
- crossed(10, 8)
- crossed(10, 10)
- crossed(12, 2)
- crossed(12, 4)
- crossed(12, 6)
- crossed(12, 8)
- crossed(12, 10)
- crossed(12, 12)
- crossed(14, 2)
- crossed(14, 4)
- crossed(14, 6)
- crossed(14, 8)
- crossed(14, 10)
- crossed(14, 12)
- crossed(14, 14)
- crossed(16, 2)
- crossed(16, 4)
- crossed(16, 6)
- crossed(16, 8)
- crossed(16, 10)
- crossed(16, 12)
- crossed(16, 14)
- crossed(16, 16)
- crossed(18, 2)
- crossed(18, 4)
- crossed(18, 6)
- crossed(18, 8)
- crossed(18, 10)
- crossed(18, 12)
- crossed(18, 14)
- crossed(18, 16)
- crossed(18, 18)
- crossed(20, 2)
- crossed(20, 4)
- crossed(20, 6)
- crossed(20, 8)
- crossed(20, 10)
- crossed(20, 12)
- crossed(20, 14)
- crossed(20, 16)
- crossed(20, 18)
- crossed(20, 20)
- crossed(22, 2)
- crossed(22, 4)
- crossed(22, 6)
- crossed(22, 8)
- crossed(22, 10)
- crossed(22, 12)
- crossed(22, 14)
- crossed(22, 16)
- crossed(22, 18)
- crossed(22, 20)
- crossed(22, 22)
- crossed(24, 2)
- crossed(24, 4)
- crossed(24, 6)
- crossed(24, 8)
- crossed(24, 10)
- crossed(24, 12)
- crossed(24, 14)
- crossed(24, 16)
- crossed(24, 18)
- crossed(24, 20)
- crossed(24, 22)
- crossed(24, 24)
- crossed(26, 2)
- crossed(26, 4)
- crossed(26, 6)
- crossed(26, 8)
- crossed(26, 10)
- crossed(26, 12)
- crossed(26, 14)
- crossed(26, 16)
- crossed(26, 18)
- crossed(26, 20)
- crossed(26, 22)
- crossed(26, 24)
- crossed(26, 26)
- crossed(28, 2)
- crossed(28, 4)
- crossed(28, 6)
- crossed(28, 8)
- crossed(28, 10)
- crossed(28, 12)
- crossed(28, 14)
- crossed(28, 16)
- crossed(28, 18)
- crossed(28, 20)
- crossed(28, 22)
- crossed(28, 24)
- crossed(28, 26)
- crossed(28, 28)
- crossed(30, 2)
- crossed(30, 4)
- crossed(30, 6)
- crossed(30, 8)
- crossed(30, 10)
- crossed(30, 12)
- crossed(30, 14)
- crossed(30, 16)
- crossed(30, 18)
- crossed(30, 20)
- crossed(30, 22)
- crossed(30, 24)
- crossed(30, 26)
- crossed(30, 28)
- crossed(30, 30)
- crossed(36, 3)
- crossed(36, 9)
- crossed(36, 15)
- crossed(36, 21)
- crossed(36, 27)
- crossed(36, 33)
- crossed(84, 3)
- crossed(84, 9)
- crossed(84, 15)
- crossed(84, 21)
- crossed(84, 27)
- crossed(84, 33)
- crossed(84, 39)
- crossed(84, 45)
- crossed(84, 51)
- crossed(84, 57)
- crossed(84, 63)
- crossed(84, 69)
- crossed(84, 75)
- crossed(84, 81)
- crossed(3, 3)
- crossed(6, 3)
- crossed(9, 3)
- crossed(9, 6)
- crossed(9, 9)
- crossed(12, 3)
- crossed(12, 9)
- crossed(15, 3)
- crossed(15, 6)
- crossed(15, 9)
- crossed(15, 12)
- crossed(15, 15)
- crossed(18, 3)
- crossed(18, 9)
- crossed(18, 15)
- crossed(21, 3)
- crossed(21, 6)
- crossed(21, 9)
- crossed(21, 12)
- crossed(21, 15)
- crossed(21, 18)
- crossed(21, 21)
- crossed(24, 3)
- crossed(24, 9)
- crossed(24, 15)
- crossed(24, 21)
- crossed(27, 3)
- crossed(27, 6)
- crossed(27, 9)
- crossed(27, 12)
- crossed(27, 15)
- crossed(27, 18)
- crossed(27, 21)
- crossed(27, 24)
- crossed(27, 27)
- crossed(30, 3)
- crossed(30, 9)
- crossed(30, 15)
- crossed(30, 21)
- crossed(30, 27)
- crossed(5, 5)
- crossed(10, 5)
- crossed(15, 5)
- crossed(15, 10)
- crossed(20, 5)
- crossed(20, 15)
- crossed(25, 5)
- crossed(25, 10)
- crossed(25, 15)
- crossed(25, 20)
- crossed(25, 25)
- crossed(30, 5)
- crossed(30, 25)
- crossed(84, 7)
- crossed(84, 35)
- crossed(84, 49)
- crossed(84, 77)
- crossed(7, 7)
- crossed(14, 7)
- crossed(21, 7)
- crossed(21, 14)
- crossed(28, 7)
- crossed(28, 21)
- crossed(11, 11)
- crossed(22, 11)
- crossed(13, 13)
- crossed(26, 13)
- crossed(17, 17)
- crossed(19, 19)
- crossed(23, 23)
- crossed(29, 29)
- crossed(97, 97)

### number(?B)

- number(1)
- number(2)
- number(3)
- number(4)
- number(5)
- number(6)
- number(7)
- number(8)
- number(9)
- number(10)
- number(11)
- number(12)
- number(13)
- number(14)
- number(15)
- number(16)
- number(17)
- number(18)
- number(19)
- number(20)
- number(21)
- number(22)
- number(23)
- number(24)
- number(25)
- number(26)
- number(27)
- number(28)
- number(29)
- number(30)
- number(31)
- number(32)
- number(33)
- number(34)
- number(35)
- number(36)
- number(37)
- number(38)
- number(39)
- number(40)
- number(41)
- number(42)
- number(43)
- number(44)
- number(45)
- number(46)
- number(47)
- number(48)
- number(49)
- number(50)
- number(51)
- number(52)
- number(53)
- number(54)
- number(55)
- number(56)
- number(57)
- number(58)
- number(59)
- number(60)
- number(61)
- number(62)
- number(63)
- number(64)
- number(65)
- number(66)
- number(67)
- number(68)
- number(69)
- number(70)
- number(71)
- number(72)
- number(73)
- number(74)
- number(75)
- number(76)
- number(77)
- number(78)
- number(79)
- number(80)
- number(81)
- number(82)
- number(83)
- number(84)
- number(85)
- number(86)
- number(87)
- number(88)
- number(89)
- number(90)
- number(91)
- number(92)
- number(93)
- number(94)
- number(95)
- number(96)
- number(97)
- number(98)
- number(99)
- number(100)

### divides(?B, ?C)

- divides(1, 36)
- divides(1, 97)
- divides(1, 84)
- divides(1, 1)
- divides(1, 2)
- divides(1, 3)
- divides(1, 4)
- divides(1, 5)
- divides(1, 6)
- divides(1, 7)
- divides(1, 8)
- divides(1, 9)
- divides(1, 10)
- divides(1, 11)
- divides(1, 12)
- divides(1, 13)
- divides(1, 14)
- divides(1, 15)
- divides(1, 16)
- divides(1, 17)
- divides(1, 18)
- divides(1, 19)
- divides(1, 20)
- divides(1, 21)
- divides(1, 22)
- divides(1, 23)
- divides(1, 24)
- divides(1, 25)
- divides(1, 26)
- divides(1, 27)
- divides(1, 28)
- divides(1, 29)
- divides(1, 30)
- divides(2, 36)
- divides(2, 84)
- divides(2, 2)
- divides(2, 4)
- divides(2, 6)
- divides(2, 8)
- divides(2, 10)
- divides(2, 12)
- divides(2, 14)
- divides(2, 16)
- divides(2, 18)
- divides(2, 20)
- divides(2, 22)
- divides(2, 24)
- divides(2, 26)
- divides(2, 28)
- divides(2, 30)
- divides(3, 36)
- divides(3, 84)
- divides(3, 3)
- divides(3, 6)
- divides(3, 9)
- divides(3, 12)
- divides(3, 15)
- divides(3, 18)
- divides(3, 21)
- divides(3, 24)
- divides(3, 27)
- divides(3, 30)
- divides(4, 36)
- divides(4, 84)
- divides(4, 4)
- divides(4, 8)
- divides(4, 12)
- divides(4, 16)
- divides(4, 20)
- divides(4, 24)
- divides(4, 28)
- divides(5, 5)
- divides(5, 10)
- divides(5, 15)
- divides(5, 20)
- divides(5, 25)
- divides(5, 30)
- divides(6, 36)
- divides(6, 84)
- divides(6, 6)
- divides(6, 12)
- divides(6, 18)
- divides(6, 24)
- divides(6, 30)
- divides(7, 84)
- divides(7, 7)
- divides(7, 14)
- divides(7, 21)
- divides(7, 28)
- divides(8, 8)
- divides(8, 16)
- divides(8, 24)
- divides(9, 36)
- divides(9, 9)
- divides(9, 18)
- divides(9, 27)
- divides(10, 10)
- divides(10, 20)
- divides(10, 30)
- divides(11, 11)
- divides(11, 22)
- divides(12, 36)
- divides(12, 84)
- divides(12, 12)
- divides(12, 24)
- divides(13, 13)
- divides(13, 26)
- divides(14, 84)
- divides(14, 14)
- divides(14, 28)
- divides(15, 15)
- divides(15, 30)
- divides(16, 16)
- divides(17, 17)
- divides(18, 36)
- divides(18, 18)
- divides(19, 19)
- divides(20, 20)
- divides(21, 84)
- divides(21, 21)
- divides(22, 22)
- divides(23, 23)
- divides(24, 24)
- divides(25, 25)
- divides(26, 26)
- divides(27, 27)
- divides(28, 84)
- divides(28, 28)
- divides(29, 29)
- divides(30, 30)
- divides(36, 36)
- divides(42, 84)
- divides(84, 84)
- divides(97, 97)

### question 2(?B)

- question 2(278)

### upto(?B, ?C)

- upto(0, 0)
- upto(1, 1)
- upto(2, 2)
- upto(3, 4)
- upto(4, 6)
- upto(5, 10)
- upto(6, 12)
- upto(7, 18)
- upto(8, 22)
- upto(9, 28)
- upto(10, 32)
- upto(11, 42)
- upto(12, 46)
- upto(13, 58)
- upto(14, 64)
- upto(15, 72)
- upto(16, 80)
- upto(17, 96)
- upto(18, 102)
- upto(19, 120)
- upto(20, 128)
- upto(21, 140)
- upto(22, 150)
- upto(23, 172)
- upto(24, 180)
- upto(25, 200)
- upto(26, 212)
- upto(27, 230)
- upto(28, 242)
- upto(29, 270)
- upto(30, 278)

### check 1 holds(?B, ?C)

- check 1 holds(36, 12)
- check 1 holds(97, 96)
- check 1 holds(84, 24)

### check 1 fails(?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(36, 12)
- question 1(97, 96)
- question 1(84, 24)

### shown(?C, ?D)

- shown(36, 12)
- shown(97, 96)
- shown(84, 24)

### phi(36, ?E)

- phi(36, 12)

### phi(97, ?E)

- phi(97, 96)

### phi(84, ?E)

- phi(84, 24)

### wanted(?F)

- wanted(36)
- wanted(97)
- wanted(84)
- wanted(1)
- wanted(2)
- wanted(3)
- wanted(4)
- wanted(5)
- wanted(6)
- wanted(7)
- wanted(8)
- wanted(9)
- wanted(10)
- wanted(11)
- wanted(12)
- wanted(13)
- wanted(14)
- wanted(15)
- wanted(16)
- wanted(17)
- wanted(18)
- wanted(19)
- wanted(20)
- wanted(21)
- wanted(22)
- wanted(23)
- wanted(24)
- wanted(25)
- wanted(26)
- wanted(27)
- wanted(28)
- wanted(29)
- wanted(30)

### crossed(36, ?G)

- crossed(36, 2)
- crossed(36, 4)
- crossed(36, 6)
- crossed(36, 8)
- crossed(36, 10)
- crossed(36, 12)
- crossed(36, 14)
- crossed(36, 16)
- crossed(36, 18)
- crossed(36, 20)
- crossed(36, 22)
- crossed(36, 24)
- crossed(36, 26)
- crossed(36, 28)
- crossed(36, 30)
- crossed(36, 32)
- crossed(36, 34)
- crossed(36, 36)
- crossed(36, 3)
- crossed(36, 9)
- crossed(36, 15)
- crossed(36, 21)
- crossed(36, 27)
- crossed(36, 33)

### md:count(\[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 34, 36\], ?H)

- md:count(\[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 34, 36\], 24)

### crossed(97, ?G)

- crossed(97, 97)

### md:count(\[97\], ?H)

- md:count(\[97\], 1)

### crossed(84, ?G)

- crossed(84, 2)
- crossed(84, 4)
- crossed(84, 6)
- crossed(84, 8)
- crossed(84, 10)
- crossed(84, 12)
- crossed(84, 14)
- crossed(84, 16)
- crossed(84, 18)
- crossed(84, 20)
- crossed(84, 22)
- crossed(84, 24)
- crossed(84, 26)
- crossed(84, 28)
- crossed(84, 30)
- crossed(84, 32)
- crossed(84, 34)
- crossed(84, 36)
- crossed(84, 38)
- crossed(84, 40)
- crossed(84, 42)
- crossed(84, 44)
- crossed(84, 46)
- crossed(84, 48)
- crossed(84, 50)
- crossed(84, 52)
- crossed(84, 54)
- crossed(84, 56)
- crossed(84, 58)
- crossed(84, 60)
- crossed(84, 62)
- crossed(84, 64)
- crossed(84, 66)
- crossed(84, 68)
- crossed(84, 70)
- crossed(84, 72)
- crossed(84, 74)
- crossed(84, 76)
- crossed(84, 78)
- crossed(84, 80)
- crossed(84, 82)
- crossed(84, 84)
- crossed(84, 3)
- crossed(84, 9)
- crossed(84, 15)
- crossed(84, 21)
- crossed(84, 27)
- crossed(84, 33)
- crossed(84, 39)
- crossed(84, 45)
- crossed(84, 51)
- crossed(84, 57)
- crossed(84, 63)
- crossed(84, 69)
- crossed(84, 75)
- crossed(84, 81)
- crossed(84, 7)
- crossed(84, 35)
- crossed(84, 49)
- crossed(84, 77)

### md:count(\[2, 3, 4, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48, 49, 50, 51, 52, 54, 56, 57, 58, 60, 62, 63, 64, 66, 68, 69, 70, 72, 74, 75, 76, 77, 78, 80, 81, 82, 84\], ?H)

- md:count(\[2, 3, 4, 6, 7, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 34, 35, 36, 38, 39, 40, 42, 44, 45, 46, 48, 49, 50, 51, 52, 54, 56, 57, 58, 60, 62, 63, 64, 66, 68, 69, 70, 72, 74, 75, 76, 77, 78, 80, 81, 82, 84\], 60)

### crossed(1, ?G)

No answers.

### md:count("\[\]", ?H)

- md:count("\[\]", 0)

### crossed(2, ?G)

- crossed(2, 2)

### md:count(\[2\], ?H)

- md:count(\[2\], 1)

### crossed(3, ?G)

- crossed(3, 3)

### md:count(\[3\], ?H)

- md:count(\[3\], 1)

### crossed(4, ?G)

- crossed(4, 2)
- crossed(4, 4)

### md:count(\[2, 4\], ?H)

- md:count(\[2, 4\], 2)

### crossed(5, ?G)

- crossed(5, 5)

### md:count(\[5\], ?H)

- md:count(\[5\], 1)

### crossed(6, ?G)

- crossed(6, 2)
- crossed(6, 4)
- crossed(6, 6)
- crossed(6, 3)

### md:count(\[2, 3, 4, 6\], ?H)

- md:count(\[2, 3, 4, 6\], 4)

### crossed(7, ?G)

- crossed(7, 7)

### md:count(\[7\], ?H)

- md:count(\[7\], 1)

### crossed(8, ?G)

- crossed(8, 2)
- crossed(8, 4)
- crossed(8, 6)
- crossed(8, 8)

### md:count(\[2, 4, 6, 8\], ?H)

- md:count(\[2, 4, 6, 8\], 4)

### crossed(9, ?G)

- crossed(9, 3)
- crossed(9, 6)
- crossed(9, 9)

### md:count(\[3, 6, 9\], ?H)

- md:count(\[3, 6, 9\], 3)

### crossed(10, ?G)

- crossed(10, 2)
- crossed(10, 4)
- crossed(10, 6)
- crossed(10, 8)
- crossed(10, 10)
- crossed(10, 5)

### md:count(\[2, 4, 5, 6, 8, 10\], ?H)

- md:count(\[2, 4, 5, 6, 8, 10\], 6)

### crossed(11, ?G)

- crossed(11, 11)

### md:count(\[11\], ?H)

- md:count(\[11\], 1)

### crossed(12, ?G)

- crossed(12, 2)
- crossed(12, 4)
- crossed(12, 6)
- crossed(12, 8)
- crossed(12, 10)
- crossed(12, 12)
- crossed(12, 3)
- crossed(12, 9)

### md:count(\[2, 3, 4, 6, 8, 9, 10, 12\], ?H)

- md:count(\[2, 3, 4, 6, 8, 9, 10, 12\], 8)

### crossed(13, ?G)

- crossed(13, 13)

### md:count(\[13\], ?H)

- md:count(\[13\], 1)

### crossed(14, ?G)

- crossed(14, 2)
- crossed(14, 4)
- crossed(14, 6)
- crossed(14, 8)
- crossed(14, 10)
- crossed(14, 12)
- crossed(14, 14)
- crossed(14, 7)

### md:count(\[2, 4, 6, 7, 8, 10, 12, 14\], ?H)

- md:count(\[2, 4, 6, 7, 8, 10, 12, 14\], 8)

### crossed(15, ?G)

- crossed(15, 3)
- crossed(15, 6)
- crossed(15, 9)
- crossed(15, 12)
- crossed(15, 15)
- crossed(15, 5)
- crossed(15, 10)

### md:count(\[3, 5, 6, 9, 10, 12, 15\], ?H)

- md:count(\[3, 5, 6, 9, 10, 12, 15\], 7)

### crossed(16, ?G)

- crossed(16, 2)
- crossed(16, 4)
- crossed(16, 6)
- crossed(16, 8)
- crossed(16, 10)
- crossed(16, 12)
- crossed(16, 14)
- crossed(16, 16)

### md:count(\[2, 4, 6, 8, 10, 12, 14, 16\], ?H)

- md:count(\[2, 4, 6, 8, 10, 12, 14, 16\], 8)

### crossed(17, ?G)

- crossed(17, 17)

### md:count(\[17\], ?H)

- md:count(\[17\], 1)

### crossed(18, ?G)

- crossed(18, 2)
- crossed(18, 4)
- crossed(18, 6)
- crossed(18, 8)
- crossed(18, 10)
- crossed(18, 12)
- crossed(18, 14)
- crossed(18, 16)
- crossed(18, 18)
- crossed(18, 3)
- crossed(18, 9)
- crossed(18, 15)

### md:count(\[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18\], ?H)

- md:count(\[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18\], 12)

### crossed(19, ?G)

- crossed(19, 19)

### md:count(\[19\], ?H)

- md:count(\[19\], 1)

### crossed(20, ?G)

- crossed(20, 2)
- crossed(20, 4)
- crossed(20, 6)
- crossed(20, 8)
- crossed(20, 10)
- crossed(20, 12)
- crossed(20, 14)
- crossed(20, 16)
- crossed(20, 18)
- crossed(20, 20)
- crossed(20, 5)
- crossed(20, 15)

### md:count(\[2, 4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20\], ?H)

- md:count(\[2, 4, 5, 6, 8, 10, 12, 14, 15, 16, 18, 20\], 12)

### crossed(21, ?G)

- crossed(21, 3)
- crossed(21, 6)
- crossed(21, 9)
- crossed(21, 12)
- crossed(21, 15)
- crossed(21, 18)
- crossed(21, 21)
- crossed(21, 7)
- crossed(21, 14)

### md:count(\[3, 6, 7, 9, 12, 14, 15, 18, 21\], ?H)

- md:count(\[3, 6, 7, 9, 12, 14, 15, 18, 21\], 9)

### crossed(22, ?G)

- crossed(22, 2)
- crossed(22, 4)
- crossed(22, 6)
- crossed(22, 8)
- crossed(22, 10)
- crossed(22, 12)
- crossed(22, 14)
- crossed(22, 16)
- crossed(22, 18)
- crossed(22, 20)
- crossed(22, 22)
- crossed(22, 11)

### md:count(\[2, 4, 6, 8, 10, 11, 12, 14, 16, 18, 20, 22\], ?H)

- md:count(\[2, 4, 6, 8, 10, 11, 12, 14, 16, 18, 20, 22\], 12)

### crossed(23, ?G)

- crossed(23, 23)

### md:count(\[23\], ?H)

- md:count(\[23\], 1)

### crossed(24, ?G)

- crossed(24, 2)
- crossed(24, 4)
- crossed(24, 6)
- crossed(24, 8)
- crossed(24, 10)
- crossed(24, 12)
- crossed(24, 14)
- crossed(24, 16)
- crossed(24, 18)
- crossed(24, 20)
- crossed(24, 22)
- crossed(24, 24)
- crossed(24, 3)
- crossed(24, 9)
- crossed(24, 15)
- crossed(24, 21)

### md:count(\[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24\], ?H)

- md:count(\[2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24\], 16)

### crossed(25, ?G)

- crossed(25, 5)
- crossed(25, 10)
- crossed(25, 15)
- crossed(25, 20)
- crossed(25, 25)

### md:count(\[5, 10, 15, 20, 25\], ?H)

- md:count(\[5, 10, 15, 20, 25\], 5)

### crossed(26, ?G)

- crossed(26, 2)
- crossed(26, 4)
- crossed(26, 6)
- crossed(26, 8)
- crossed(26, 10)
- crossed(26, 12)
- crossed(26, 14)
- crossed(26, 16)
- crossed(26, 18)
- crossed(26, 20)
- crossed(26, 22)
- crossed(26, 24)
- crossed(26, 26)
- crossed(26, 13)

### md:count(\[2, 4, 6, 8, 10, 12, 13, 14, 16, 18, 20, 22, 24, 26\], ?H)

- md:count(\[2, 4, 6, 8, 10, 12, 13, 14, 16, 18, 20, 22, 24, 26\], 14)

### crossed(27, ?G)

- crossed(27, 3)
- crossed(27, 6)
- crossed(27, 9)
- crossed(27, 12)
- crossed(27, 15)
- crossed(27, 18)
- crossed(27, 21)
- crossed(27, 24)
- crossed(27, 27)

### md:count(\[3, 6, 9, 12, 15, 18, 21, 24, 27\], ?H)

- md:count(\[3, 6, 9, 12, 15, 18, 21, 24, 27\], 9)

### crossed(28, ?G)

- crossed(28, 2)
- crossed(28, 4)
- crossed(28, 6)
- crossed(28, 8)
- crossed(28, 10)
- crossed(28, 12)
- crossed(28, 14)
- crossed(28, 16)
- crossed(28, 18)
- crossed(28, 20)
- crossed(28, 22)
- crossed(28, 24)
- crossed(28, 26)
- crossed(28, 28)
- crossed(28, 7)
- crossed(28, 21)

### md:count(\[2, 4, 6, 7, 8, 10, 12, 14, 16, 18, 20, 21, 22, 24, 26, 28\], ?H)

- md:count(\[2, 4, 6, 7, 8, 10, 12, 14, 16, 18, 20, 21, 22, 24, 26, 28\], 16)

### crossed(29, ?G)

- crossed(29, 29)

### md:count(\[29\], ?H)

- md:count(\[29\], 1)

### crossed(30, ?G)

- crossed(30, 2)
- crossed(30, 4)
- crossed(30, 6)
- crossed(30, 8)
- crossed(30, 10)
- crossed(30, 12)
- crossed(30, 14)
- crossed(30, 16)
- crossed(30, 18)
- crossed(30, 20)
- crossed(30, 22)
- crossed(30, 24)
- crossed(30, 26)
- crossed(30, 28)
- crossed(30, 30)
- crossed(30, 3)
- crossed(30, 9)
- crossed(30, 15)
- crossed(30, 21)
- crossed(30, 27)
- crossed(30, 5)
- crossed(30, 25)

### md:count(\[2, 3, 4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30\], ?H)

- md:count(\[2, 3, 4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30\], 22)

### number(?I)

- number(1)
- number(2)
- number(3)
- number(4)
- number(5)
- number(6)
- number(7)
- number(8)
- number(9)
- number(10)
- number(11)
- number(12)
- number(13)
- number(14)
- number(15)
- number(16)
- number(17)
- number(18)
- number(19)
- number(20)
- number(21)
- number(22)
- number(23)
- number(24)
- number(25)
- number(26)
- number(27)
- number(28)
- number(29)
- number(30)
- number(31)
- number(32)
- number(33)
- number(34)
- number(35)
- number(36)
- number(37)
- number(38)
- number(39)
- number(40)
- number(41)
- number(42)
- number(43)
- number(44)
- number(45)
- number(46)
- number(47)
- number(48)
- number(49)
- number(50)
- number(51)
- number(52)
- number(53)
- number(54)
- number(55)
- number(56)
- number(57)
- number(58)
- number(59)
- number(60)
- number(61)
- number(62)
- number(63)
- number(64)
- number(65)
- number(66)
- number(67)
- number(68)
- number(69)
- number(70)
- number(71)
- number(72)
- number(73)
- number(74)
- number(75)
- number(76)
- number(77)
- number(78)
- number(79)
- number(80)
- number(81)
- number(82)
- number(83)
- number(84)
- number(85)
- number(86)
- number(87)
- number(88)
- number(89)
- number(90)
- number(91)
- number(92)
- number(93)
- number(94)
- number(95)
- number(96)
- number(97)
- number(98)
- number(99)
- number(100)

### divides(?J, ?K)

- divides(1, 36)
- divides(1, 97)
- divides(1, 84)
- divides(1, 1)
- divides(1, 2)
- divides(1, 3)
- divides(1, 4)
- divides(1, 5)
- divides(1, 6)
- divides(1, 7)
- divides(1, 8)
- divides(1, 9)
- divides(1, 10)
- divides(1, 11)
- divides(1, 12)
- divides(1, 13)
- divides(1, 14)
- divides(1, 15)
- divides(1, 16)
- divides(1, 17)
- divides(1, 18)
- divides(1, 19)
- divides(1, 20)
- divides(1, 21)
- divides(1, 22)
- divides(1, 23)
- divides(1, 24)
- divides(1, 25)
- divides(1, 26)
- divides(1, 27)
- divides(1, 28)
- divides(1, 29)
- divides(1, 30)
- divides(2, 36)
- divides(2, 84)
- divides(2, 2)
- divides(2, 4)
- divides(2, 6)
- divides(2, 8)
- divides(2, 10)
- divides(2, 12)
- divides(2, 14)
- divides(2, 16)
- divides(2, 18)
- divides(2, 20)
- divides(2, 22)
- divides(2, 24)
- divides(2, 26)
- divides(2, 28)
- divides(2, 30)
- divides(3, 36)
- divides(3, 84)
- divides(3, 3)
- divides(3, 6)
- divides(3, 9)
- divides(3, 12)
- divides(3, 15)
- divides(3, 18)
- divides(3, 21)
- divides(3, 24)
- divides(3, 27)
- divides(3, 30)
- divides(4, 36)
- divides(4, 84)
- divides(4, 4)
- divides(4, 8)
- divides(4, 12)
- divides(4, 16)
- divides(4, 20)
- divides(4, 24)
- divides(4, 28)
- divides(5, 5)
- divides(5, 10)
- divides(5, 15)
- divides(5, 20)
- divides(5, 25)
- divides(5, 30)
- divides(6, 36)
- divides(6, 84)
- divides(6, 6)
- divides(6, 12)
- divides(6, 18)
- divides(6, 24)
- divides(6, 30)
- divides(7, 84)
- divides(7, 7)
- divides(7, 14)
- divides(7, 21)
- divides(7, 28)
- divides(8, 8)
- divides(8, 16)
- divides(8, 24)
- divides(9, 36)
- divides(9, 9)
- divides(9, 18)
- divides(9, 27)
- divides(10, 10)
- divides(10, 20)
- divides(10, 30)
- divides(11, 11)
- divides(11, 22)
- divides(12, 36)
- divides(12, 84)
- divides(12, 12)
- divides(12, 24)
- divides(13, 13)
- divides(13, 26)
- divides(14, 84)
- divides(14, 14)
- divides(14, 28)
- divides(15, 15)
- divides(15, 30)
- divides(16, 16)
- divides(17, 17)
- divides(18, 36)
- divides(18, 18)
- divides(19, 19)
- divides(20, 20)
- divides(21, 84)
- divides(21, 21)
- divides(22, 22)
- divides(23, 23)
- divides(24, 24)
- divides(25, 25)
- divides(26, 26)
- divides(27, 27)
- divides(28, 84)
- divides(28, 28)
- divides(29, 29)
- divides(30, 30)
- divides(36, 36)
- divides(42, 84)
- divides(84, 84)
- divides(97, 97)

### question 2(?L)

- question 2(278)

### upto(30, ?M)

- upto(30, 278)

### wanted(30)

Yes.

### upto(?N, ?O)

- upto(0, 0)
- upto(1, 1)
- upto(2, 2)
- upto(3, 4)
- upto(4, 6)
- upto(5, 10)
- upto(6, 12)
- upto(7, 18)
- upto(8, 22)
- upto(9, 28)
- upto(10, 32)
- upto(11, 42)
- upto(12, 46)
- upto(13, 58)
- upto(14, 64)
- upto(15, 72)
- upto(16, 80)
- upto(17, 96)
- upto(18, 102)
- upto(19, 120)
- upto(20, 128)
- upto(21, 140)
- upto(22, 150)
- upto(23, 172)
- upto(24, 180)
- upto(25, 200)
- upto(26, 212)
- upto(27, 230)
- upto(28, 242)
- upto(29, 270)
- upto(30, 278)

### phi(?P, ?Q)

- phi(36, 12)
- phi(97, 96)
- phi(84, 24)
- phi(1, 1)
- phi(2, 1)
- phi(3, 2)
- phi(4, 2)
- phi(5, 4)
- phi(6, 2)
- phi(7, 6)
- phi(8, 4)
- phi(9, 6)
- phi(10, 4)
- phi(11, 10)
- phi(12, 4)
- phi(13, 12)
- phi(14, 6)
- phi(15, 8)
- phi(16, 8)
- phi(17, 16)
- phi(18, 6)
- phi(19, 18)
- phi(20, 8)
- phi(21, 12)
- phi(22, 10)
- phi(23, 22)
- phi(24, 8)
- phi(25, 20)
- phi(26, 12)
- phi(27, 18)
- phi(28, 12)
- phi(29, 28)
- phi(30, 8)

### check 1 holds(?R, ?S)

- check 1 holds(36, 12)
- check 1 holds(97, 96)
- check 1 holds(84, 24)

### check 1 fails(?T, ?U)

No answers.

### check 1 holds(36, 12)

Yes.

### check 1 holds(97, 96)

Yes.

### check 1 holds(84, 24)

Yes.

### shown(36, 12)

Yes.

### shown(97, 96)

Yes.

### shown(84, 24)

Yes.

### upto(4, 6)

Yes.

### upto(30, 278)

Yes.

### shown(30, 8)

No.
