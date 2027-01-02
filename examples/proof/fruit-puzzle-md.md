# Proof in Logic Markdown

## Answers

### fruit(?apple, ?banana, ?pineapple)

- fruit(-11, -9, 5)
- fruit(-11, -4, 1)
- fruit(-5, 9, 11)
- fruit(-1, 4, 11)

## Check results

### fruit(?a, ?b, ?c)

- [x] fruit(-11, -9, 5)
- [x] fruit(-11, -4, 1)
- [x] fruit(-5, 9, 11)
- [x] fruit(-1, 4, 11)

## Steps

### question 1(-11, -9, 5)

Clause 18, line 62:

?apple = -11, ?banana = -9, ?pineapple = 5

- fruit(-11, -9, 5)

### fruit(-11, -9, 5)

Clause 17, line 53:

?a = -11, ?b = -9, ?c = 5

- pair(-11, -9)
- pair(-9, 5)
- pair(-11, 5)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- -11 \* (-11 + 5) \* (-11 + -9) + -9 \* (-9 + 5) \* (-11 + -9) + 5 \* (-9 + 5) \* (-11 + 5) = 4 \* (-9 + 5) \* (-11 + 5) \* (-11 + -9)

### pair(-11, -9)

Clause 16, line 42:

?a = -11, ?b = -9

- value(-11)
- value(-9)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -9
- -11 + -9 \>= -22
- -11 + -9 \<= 22
- -11 + -9 \!= 0

### value(-11)

Clause 15, line 33:

?a = 1, ?b = 2, ?n = -11

- nines(1)
- ones(2)
- ?a must be a number
- ?b must be a number
- -11 = 1 \* 9 + 2 - 22

### value(-9)

Clause 15, line 33:

?a = 1, ?b = 4, ?n = -9

- nines(1)
- ones(4)
- ?a must be a number
- ?b must be a number
- -9 = 1 \* 9 + 4 - 22

### pair(-9, 5)

Clause 16, line 42:

?a = -9, ?b = 5

- value(-9)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 5
- -9 + 5 \>= -22
- -9 + 5 \<= 22
- -9 + 5 \!= 0

### value(5)

Clause 15, line 33:

?a = 3, ?b = 0, ?n = 5

- nines(3)
- ones(0)
- ?a must be a number
- ?b must be a number
- 5 = 3 \* 9 + 0 - 22

### pair(-11, 5)

Clause 16, line 42:

?a = -11, ?b = 5

- value(-11)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 5
- -11 + 5 \>= -22
- -11 + 5 \<= 22
- -11 + 5 \!= 0

### question 1(-11, -4, 1)

Clause 18, line 62:

?apple = -11, ?banana = -4, ?pineapple = 1

- fruit(-11, -4, 1)

### fruit(-11, -4, 1)

Clause 17, line 53:

?a = -11, ?b = -4, ?c = 1

- pair(-11, -4)
- pair(-4, 1)
- pair(-11, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- -11 \* (-11 + 1) \* (-11 + -4) + -4 \* (-4 + 1) \* (-11 + -4) + 1 \* (-4 + 1) \* (-11 + 1) = 4 \* (-4 + 1) \* (-11 + 1) \* (-11 + -4)

### pair(-11, -4)

Clause 16, line 42:

?a = -11, ?b = -4

- value(-11)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -4
- -11 + -4 \>= -22
- -11 + -4 \<= 22
- -11 + -4 \!= 0

### value(-4)

Clause 15, line 33:

?a = 2, ?b = 0, ?n = -4

- nines(2)
- ones(0)
- ?a must be a number
- ?b must be a number
- -4 = 2 \* 9 + 0 - 22

### pair(-4, 1)

Clause 16, line 42:

?a = -4, ?b = 1

- value(-4)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 1
- -4 + 1 \>= -22
- -4 + 1 \<= 22
- -4 + 1 \!= 0

### value(1)

Clause 15, line 33:

?a = 2, ?b = 5, ?n = 1

- nines(2)
- ones(5)
- ?a must be a number
- ?b must be a number
- 1 = 2 \* 9 + 5 - 22

### pair(-11, 1)

Clause 16, line 42:

?a = -11, ?b = 1

- value(-11)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 1
- -11 + 1 \>= -22
- -11 + 1 \<= 22
- -11 + 1 \!= 0

### question 1(-5, 9, 11)

Clause 18, line 62:

?apple = -5, ?banana = 9, ?pineapple = 11

- fruit(-5, 9, 11)

### fruit(-5, 9, 11)

Clause 17, line 53:

?a = -5, ?b = 9, ?c = 11

- pair(-5, 9)
- pair(9, 11)
- pair(-5, 11)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- -5 \* (-5 + 11) \* (-5 + 9) + 9 \* (9 + 11) \* (-5 + 9) + 11 \* (9 + 11) \* (-5 + 11) = 4 \* (9 + 11) \* (-5 + 11) \* (-5 + 9)

### pair(-5, 9)

Clause 16, line 42:

?a = -5, ?b = 9

- value(-5)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 9
- -5 + 9 \>= -22
- -5 + 9 \<= 22
- -5 + 9 \!= 0

### value(-5)

Clause 15, line 33:

?a = 1, ?b = 8, ?n = -5

- nines(1)
- ones(8)
- ?a must be a number
- ?b must be a number
- -5 = 1 \* 9 + 8 - 22

### value(9)

Clause 15, line 33:

?a = 3, ?b = 4, ?n = 9

- nines(3)
- ones(4)
- ?a must be a number
- ?b must be a number
- 9 = 3 \* 9 + 4 - 22

### pair(9, 11)

Clause 16, line 42:

?a = 9, ?b = 11

- value(9)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 9 \<= 11
- 9 + 11 \>= -22
- 9 + 11 \<= 22
- 9 + 11 \!= 0

### value(11)

Clause 15, line 33:

?a = 3, ?b = 6, ?n = 11

- nines(3)
- ones(6)
- ?a must be a number
- ?b must be a number
- 11 = 3 \* 9 + 6 - 22

### pair(-5, 11)

Clause 16, line 42:

?a = -5, ?b = 11

- value(-5)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 11
- -5 + 11 \>= -22
- -5 + 11 \<= 22
- -5 + 11 \!= 0

### question 1(-1, 4, 11)

Clause 18, line 62:

?apple = -1, ?banana = 4, ?pineapple = 11

- fruit(-1, 4, 11)

### fruit(-1, 4, 11)

Clause 17, line 53:

?a = -1, ?b = 4, ?c = 11

- pair(-1, 4)
- pair(4, 11)
- pair(-1, 11)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- -1 \* (-1 + 11) \* (-1 + 4) + 4 \* (4 + 11) \* (-1 + 4) + 11 \* (4 + 11) \* (-1 + 11) = 4 \* (4 + 11) \* (-1 + 11) \* (-1 + 4)

### pair(-1, 4)

Clause 16, line 42:

?a = -1, ?b = 4

- value(-1)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 4
- -1 + 4 \>= -22
- -1 + 4 \<= 22
- -1 + 4 \!= 0

### value(-1)

Clause 15, line 33:

?a = 2, ?b = 3, ?n = -1

- nines(2)
- ones(3)
- ?a must be a number
- ?b must be a number
- -1 = 2 \* 9 + 3 - 22

### value(4)

Clause 15, line 33:

?a = 2, ?b = 8, ?n = 4

- nines(2)
- ones(8)
- ?a must be a number
- ?b must be a number
- 4 = 2 \* 9 + 8 - 22

### pair(4, 11)

Clause 16, line 42:

?a = 4, ?b = 11

- value(4)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 11
- 4 + 11 \>= -22
- 4 + 11 \<= 22
- 4 + 11 \!= 0

### pair(-1, 11)

Clause 16, line 42:

?a = -1, ?b = 11

- value(-1)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 11
- -1 + 11 \>= -22
- -1 + 11 \<= 22
- -1 + 11 \!= 0

### pair(-22, 0)

Clause 16, line 42:

?a = -22, ?b = 0

- value(-22)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 0
- -22 + 0 \>= -22
- -22 + 0 \<= 22
- -22 + 0 \!= 0

### value(-22)

Clause 15, line 33:

?a = 0, ?b = 0, ?n = -22

- nines(0)
- ones(0)
- ?a must be a number
- ?b must be a number
- -22 = 0 \* 9 + 0 - 22

### value(0)

Clause 15, line 33:

?a = 2, ?b = 4, ?n = 0

- nines(2)
- ones(4)
- ?a must be a number
- ?b must be a number
- 0 = 2 \* 9 + 4 - 22

### pair(-22, 1)

Clause 16, line 42:

?a = -22, ?b = 1

- value(-22)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 1
- -22 + 1 \>= -22
- -22 + 1 \<= 22
- -22 + 1 \!= 0

### pair(-22, 2)

Clause 16, line 42:

?a = -22, ?b = 2

- value(-22)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 2
- -22 + 2 \>= -22
- -22 + 2 \<= 22
- -22 + 2 \!= 0

### value(2)

Clause 15, line 33:

?a = 2, ?b = 6, ?n = 2

- nines(2)
- ones(6)
- ?a must be a number
- ?b must be a number
- 2 = 2 \* 9 + 6 - 22

### pair(-22, 3)

Clause 16, line 42:

?a = -22, ?b = 3

- value(-22)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 3
- -22 + 3 \>= -22
- -22 + 3 \<= 22
- -22 + 3 \!= 0

### value(3)

Clause 15, line 33:

?a = 2, ?b = 7, ?n = 3

- nines(2)
- ones(7)
- ?a must be a number
- ?b must be a number
- 3 = 2 \* 9 + 7 - 22

### pair(-22, 4)

Clause 16, line 42:

?a = -22, ?b = 4

- value(-22)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 4
- -22 + 4 \>= -22
- -22 + 4 \<= 22
- -22 + 4 \!= 0

### pair(-22, 5)

Clause 16, line 42:

?a = -22, ?b = 5

- value(-22)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 5
- -22 + 5 \>= -22
- -22 + 5 \<= 22
- -22 + 5 \!= 0

### pair(-22, 6)

Clause 16, line 42:

?a = -22, ?b = 6

- value(-22)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 6
- -22 + 6 \>= -22
- -22 + 6 \<= 22
- -22 + 6 \!= 0

### value(6)

Clause 15, line 33:

?a = 3, ?b = 1, ?n = 6

- nines(3)
- ones(1)
- ?a must be a number
- ?b must be a number
- 6 = 3 \* 9 + 1 - 22

### pair(-22, 7)

Clause 16, line 42:

?a = -22, ?b = 7

- value(-22)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 7
- -22 + 7 \>= -22
- -22 + 7 \<= 22
- -22 + 7 \!= 0

### value(7)

Clause 15, line 33:

?a = 3, ?b = 2, ?n = 7

- nines(3)
- ones(2)
- ?a must be a number
- ?b must be a number
- 7 = 3 \* 9 + 2 - 22

### pair(-22, 8)

Clause 16, line 42:

?a = -22, ?b = 8

- value(-22)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 8
- -22 + 8 \>= -22
- -22 + 8 \<= 22
- -22 + 8 \!= 0

### value(8)

Clause 15, line 33:

?a = 3, ?b = 3, ?n = 8

- nines(3)
- ones(3)
- ?a must be a number
- ?b must be a number
- 8 = 3 \* 9 + 3 - 22

### pair(-22, 9)

Clause 16, line 42:

?a = -22, ?b = 9

- value(-22)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 9
- -22 + 9 \>= -22
- -22 + 9 \<= 22
- -22 + 9 \!= 0

### pair(-22, 10)

Clause 16, line 42:

?a = -22, ?b = 10

- value(-22)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 10
- -22 + 10 \>= -22
- -22 + 10 \<= 22
- -22 + 10 \!= 0

### value(10)

Clause 15, line 33:

?a = 3, ?b = 5, ?n = 10

- nines(3)
- ones(5)
- ?a must be a number
- ?b must be a number
- 10 = 3 \* 9 + 5 - 22

### pair(-22, 11)

Clause 16, line 42:

?a = -22, ?b = 11

- value(-22)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 11
- -22 + 11 \>= -22
- -22 + 11 \<= 22
- -22 + 11 \!= 0

### pair(-22, 12)

Clause 16, line 42:

?a = -22, ?b = 12

- value(-22)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 12
- -22 + 12 \>= -22
- -22 + 12 \<= 22
- -22 + 12 \!= 0

### value(12)

Clause 15, line 33:

?a = 3, ?b = 7, ?n = 12

- nines(3)
- ones(7)
- ?a must be a number
- ?b must be a number
- 12 = 3 \* 9 + 7 - 22

### pair(-22, 13)

Clause 16, line 42:

?a = -22, ?b = 13

- value(-22)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 13
- -22 + 13 \>= -22
- -22 + 13 \<= 22
- -22 + 13 \!= 0

### value(13)

Clause 15, line 33:

?a = 3, ?b = 8, ?n = 13

- nines(3)
- ones(8)
- ?a must be a number
- ?b must be a number
- 13 = 3 \* 9 + 8 - 22

### pair(-22, 14)

Clause 16, line 42:

?a = -22, ?b = 14

- value(-22)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 14
- -22 + 14 \>= -22
- -22 + 14 \<= 22
- -22 + 14 \!= 0

### value(14)

Clause 15, line 33:

?a = 4, ?b = 0, ?n = 14

- nines(4)
- ones(0)
- ?a must be a number
- ?b must be a number
- 14 = 4 \* 9 + 0 - 22

### pair(-22, 15)

Clause 16, line 42:

?a = -22, ?b = 15

- value(-22)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 15
- -22 + 15 \>= -22
- -22 + 15 \<= 22
- -22 + 15 \!= 0

### value(15)

Clause 15, line 33:

?a = 4, ?b = 1, ?n = 15

- nines(4)
- ones(1)
- ?a must be a number
- ?b must be a number
- 15 = 4 \* 9 + 1 - 22

### pair(-22, 16)

Clause 16, line 42:

?a = -22, ?b = 16

- value(-22)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 16
- -22 + 16 \>= -22
- -22 + 16 \<= 22
- -22 + 16 \!= 0

### value(16)

Clause 15, line 33:

?a = 4, ?b = 2, ?n = 16

- nines(4)
- ones(2)
- ?a must be a number
- ?b must be a number
- 16 = 4 \* 9 + 2 - 22

### pair(-22, 17)

Clause 16, line 42:

?a = -22, ?b = 17

- value(-22)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 17
- -22 + 17 \>= -22
- -22 + 17 \<= 22
- -22 + 17 \!= 0

### value(17)

Clause 15, line 33:

?a = 4, ?b = 3, ?n = 17

- nines(4)
- ones(3)
- ?a must be a number
- ?b must be a number
- 17 = 4 \* 9 + 3 - 22

### pair(-22, 18)

Clause 16, line 42:

?a = -22, ?b = 18

- value(-22)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 18
- -22 + 18 \>= -22
- -22 + 18 \<= 22
- -22 + 18 \!= 0

### value(18)

Clause 15, line 33:

?a = 4, ?b = 4, ?n = 18

- nines(4)
- ones(4)
- ?a must be a number
- ?b must be a number
- 18 = 4 \* 9 + 4 - 22

### pair(-22, 19)

Clause 16, line 42:

?a = -22, ?b = 19

- value(-22)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 19
- -22 + 19 \>= -22
- -22 + 19 \<= 22
- -22 + 19 \!= 0

### value(19)

Clause 15, line 33:

?a = 4, ?b = 5, ?n = 19

- nines(4)
- ones(5)
- ?a must be a number
- ?b must be a number
- 19 = 4 \* 9 + 5 - 22

### pair(-22, 20)

Clause 16, line 42:

?a = -22, ?b = 20

- value(-22)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 20
- -22 + 20 \>= -22
- -22 + 20 \<= 22
- -22 + 20 \!= 0

### value(20)

Clause 15, line 33:

?a = 4, ?b = 6, ?n = 20

- nines(4)
- ones(6)
- ?a must be a number
- ?b must be a number
- 20 = 4 \* 9 + 6 - 22

### pair(-22, 21)

Clause 16, line 42:

?a = -22, ?b = 21

- value(-22)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -22 \<= 21
- -22 + 21 \>= -22
- -22 + 21 \<= 22
- -22 + 21 \!= 0

### value(21)

Clause 15, line 33:

?a = 4, ?b = 7, ?n = 21

- nines(4)
- ones(7)
- ?a must be a number
- ?b must be a number
- 21 = 4 \* 9 + 7 - 22

### pair(-21, -1)

Clause 16, line 42:

?a = -21, ?b = -1

- value(-21)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= -1
- -21 + -1 \>= -22
- -21 + -1 \<= 22
- -21 + -1 \!= 0

### value(-21)

Clause 15, line 33:

?a = 0, ?b = 1, ?n = -21

- nines(0)
- ones(1)
- ?a must be a number
- ?b must be a number
- -21 = 0 \* 9 + 1 - 22

### pair(-21, 0)

Clause 16, line 42:

?a = -21, ?b = 0

- value(-21)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 0
- -21 + 0 \>= -22
- -21 + 0 \<= 22
- -21 + 0 \!= 0

### pair(-21, 1)

Clause 16, line 42:

?a = -21, ?b = 1

- value(-21)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 1
- -21 + 1 \>= -22
- -21 + 1 \<= 22
- -21 + 1 \!= 0

### pair(-21, 2)

Clause 16, line 42:

?a = -21, ?b = 2

- value(-21)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 2
- -21 + 2 \>= -22
- -21 + 2 \<= 22
- -21 + 2 \!= 0

### pair(-21, 3)

Clause 16, line 42:

?a = -21, ?b = 3

- value(-21)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 3
- -21 + 3 \>= -22
- -21 + 3 \<= 22
- -21 + 3 \!= 0

### pair(-21, 4)

Clause 16, line 42:

?a = -21, ?b = 4

- value(-21)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 4
- -21 + 4 \>= -22
- -21 + 4 \<= 22
- -21 + 4 \!= 0

### pair(-21, 5)

Clause 16, line 42:

?a = -21, ?b = 5

- value(-21)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 5
- -21 + 5 \>= -22
- -21 + 5 \<= 22
- -21 + 5 \!= 0

### pair(-21, 6)

Clause 16, line 42:

?a = -21, ?b = 6

- value(-21)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 6
- -21 + 6 \>= -22
- -21 + 6 \<= 22
- -21 + 6 \!= 0

### pair(-21, 7)

Clause 16, line 42:

?a = -21, ?b = 7

- value(-21)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 7
- -21 + 7 \>= -22
- -21 + 7 \<= 22
- -21 + 7 \!= 0

### pair(-21, 8)

Clause 16, line 42:

?a = -21, ?b = 8

- value(-21)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 8
- -21 + 8 \>= -22
- -21 + 8 \<= 22
- -21 + 8 \!= 0

### pair(-21, 9)

Clause 16, line 42:

?a = -21, ?b = 9

- value(-21)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 9
- -21 + 9 \>= -22
- -21 + 9 \<= 22
- -21 + 9 \!= 0

### pair(-21, 10)

Clause 16, line 42:

?a = -21, ?b = 10

- value(-21)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 10
- -21 + 10 \>= -22
- -21 + 10 \<= 22
- -21 + 10 \!= 0

### pair(-21, 11)

Clause 16, line 42:

?a = -21, ?b = 11

- value(-21)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 11
- -21 + 11 \>= -22
- -21 + 11 \<= 22
- -21 + 11 \!= 0

### pair(-21, 12)

Clause 16, line 42:

?a = -21, ?b = 12

- value(-21)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 12
- -21 + 12 \>= -22
- -21 + 12 \<= 22
- -21 + 12 \!= 0

### pair(-21, 13)

Clause 16, line 42:

?a = -21, ?b = 13

- value(-21)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 13
- -21 + 13 \>= -22
- -21 + 13 \<= 22
- -21 + 13 \!= 0

### pair(-21, 14)

Clause 16, line 42:

?a = -21, ?b = 14

- value(-21)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 14
- -21 + 14 \>= -22
- -21 + 14 \<= 22
- -21 + 14 \!= 0

### pair(-21, 15)

Clause 16, line 42:

?a = -21, ?b = 15

- value(-21)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 15
- -21 + 15 \>= -22
- -21 + 15 \<= 22
- -21 + 15 \!= 0

### pair(-21, 16)

Clause 16, line 42:

?a = -21, ?b = 16

- value(-21)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 16
- -21 + 16 \>= -22
- -21 + 16 \<= 22
- -21 + 16 \!= 0

### pair(-21, 17)

Clause 16, line 42:

?a = -21, ?b = 17

- value(-21)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 17
- -21 + 17 \>= -22
- -21 + 17 \<= 22
- -21 + 17 \!= 0

### pair(-21, 18)

Clause 16, line 42:

?a = -21, ?b = 18

- value(-21)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 18
- -21 + 18 \>= -22
- -21 + 18 \<= 22
- -21 + 18 \!= 0

### pair(-21, 19)

Clause 16, line 42:

?a = -21, ?b = 19

- value(-21)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 19
- -21 + 19 \>= -22
- -21 + 19 \<= 22
- -21 + 19 \!= 0

### pair(-21, 20)

Clause 16, line 42:

?a = -21, ?b = 20

- value(-21)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 20
- -21 + 20 \>= -22
- -21 + 20 \<= 22
- -21 + 20 \!= 0

### pair(-21, 22)

Clause 16, line 42:

?a = -21, ?b = 22

- value(-21)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -21 \<= 22
- -21 + 22 \>= -22
- -21 + 22 \<= 22
- -21 + 22 \!= 0

### value(22)

Clause 15, line 33:

?a = 4, ?b = 8, ?n = 22

- nines(4)
- ones(8)
- ?a must be a number
- ?b must be a number
- 22 = 4 \* 9 + 8 - 22

### pair(-20, -2)

Clause 16, line 42:

?a = -20, ?b = -2

- value(-20)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= -2
- -20 + -2 \>= -22
- -20 + -2 \<= 22
- -20 + -2 \!= 0

### value(-20)

Clause 15, line 33:

?a = 0, ?b = 2, ?n = -20

- nines(0)
- ones(2)
- ?a must be a number
- ?b must be a number
- -20 = 0 \* 9 + 2 - 22

### value(-2)

Clause 15, line 33:

?a = 2, ?b = 2, ?n = -2

- nines(2)
- ones(2)
- ?a must be a number
- ?b must be a number
- -2 = 2 \* 9 + 2 - 22

### pair(-20, -1)

Clause 16, line 42:

?a = -20, ?b = -1

- value(-20)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= -1
- -20 + -1 \>= -22
- -20 + -1 \<= 22
- -20 + -1 \!= 0

### pair(-20, 0)

Clause 16, line 42:

?a = -20, ?b = 0

- value(-20)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 0
- -20 + 0 \>= -22
- -20 + 0 \<= 22
- -20 + 0 \!= 0

### pair(-20, 1)

Clause 16, line 42:

?a = -20, ?b = 1

- value(-20)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 1
- -20 + 1 \>= -22
- -20 + 1 \<= 22
- -20 + 1 \!= 0

### pair(-20, 2)

Clause 16, line 42:

?a = -20, ?b = 2

- value(-20)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 2
- -20 + 2 \>= -22
- -20 + 2 \<= 22
- -20 + 2 \!= 0

### pair(-20, 3)

Clause 16, line 42:

?a = -20, ?b = 3

- value(-20)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 3
- -20 + 3 \>= -22
- -20 + 3 \<= 22
- -20 + 3 \!= 0

### pair(-20, 4)

Clause 16, line 42:

?a = -20, ?b = 4

- value(-20)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 4
- -20 + 4 \>= -22
- -20 + 4 \<= 22
- -20 + 4 \!= 0

### pair(-20, 5)

Clause 16, line 42:

?a = -20, ?b = 5

- value(-20)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 5
- -20 + 5 \>= -22
- -20 + 5 \<= 22
- -20 + 5 \!= 0

### pair(-20, 6)

Clause 16, line 42:

?a = -20, ?b = 6

- value(-20)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 6
- -20 + 6 \>= -22
- -20 + 6 \<= 22
- -20 + 6 \!= 0

### pair(-20, 7)

Clause 16, line 42:

?a = -20, ?b = 7

- value(-20)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 7
- -20 + 7 \>= -22
- -20 + 7 \<= 22
- -20 + 7 \!= 0

### pair(-20, 8)

Clause 16, line 42:

?a = -20, ?b = 8

- value(-20)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 8
- -20 + 8 \>= -22
- -20 + 8 \<= 22
- -20 + 8 \!= 0

### pair(-20, 9)

Clause 16, line 42:

?a = -20, ?b = 9

- value(-20)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 9
- -20 + 9 \>= -22
- -20 + 9 \<= 22
- -20 + 9 \!= 0

### pair(-20, 10)

Clause 16, line 42:

?a = -20, ?b = 10

- value(-20)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 10
- -20 + 10 \>= -22
- -20 + 10 \<= 22
- -20 + 10 \!= 0

### pair(-20, 11)

Clause 16, line 42:

?a = -20, ?b = 11

- value(-20)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 11
- -20 + 11 \>= -22
- -20 + 11 \<= 22
- -20 + 11 \!= 0

### pair(-20, 12)

Clause 16, line 42:

?a = -20, ?b = 12

- value(-20)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 12
- -20 + 12 \>= -22
- -20 + 12 \<= 22
- -20 + 12 \!= 0

### pair(-20, 13)

Clause 16, line 42:

?a = -20, ?b = 13

- value(-20)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 13
- -20 + 13 \>= -22
- -20 + 13 \<= 22
- -20 + 13 \!= 0

### pair(-20, 14)

Clause 16, line 42:

?a = -20, ?b = 14

- value(-20)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 14
- -20 + 14 \>= -22
- -20 + 14 \<= 22
- -20 + 14 \!= 0

### pair(-20, 15)

Clause 16, line 42:

?a = -20, ?b = 15

- value(-20)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 15
- -20 + 15 \>= -22
- -20 + 15 \<= 22
- -20 + 15 \!= 0

### pair(-20, 16)

Clause 16, line 42:

?a = -20, ?b = 16

- value(-20)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 16
- -20 + 16 \>= -22
- -20 + 16 \<= 22
- -20 + 16 \!= 0

### pair(-20, 17)

Clause 16, line 42:

?a = -20, ?b = 17

- value(-20)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 17
- -20 + 17 \>= -22
- -20 + 17 \<= 22
- -20 + 17 \!= 0

### pair(-20, 18)

Clause 16, line 42:

?a = -20, ?b = 18

- value(-20)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 18
- -20 + 18 \>= -22
- -20 + 18 \<= 22
- -20 + 18 \!= 0

### pair(-20, 19)

Clause 16, line 42:

?a = -20, ?b = 19

- value(-20)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 19
- -20 + 19 \>= -22
- -20 + 19 \<= 22
- -20 + 19 \!= 0

### pair(-20, 21)

Clause 16, line 42:

?a = -20, ?b = 21

- value(-20)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 21
- -20 + 21 \>= -22
- -20 + 21 \<= 22
- -20 + 21 \!= 0

### pair(-20, 22)

Clause 16, line 42:

?a = -20, ?b = 22

- value(-20)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -20 \<= 22
- -20 + 22 \>= -22
- -20 + 22 \<= 22
- -20 + 22 \!= 0

### pair(-19, -3)

Clause 16, line 42:

?a = -19, ?b = -3

- value(-19)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= -3
- -19 + -3 \>= -22
- -19 + -3 \<= 22
- -19 + -3 \!= 0

### value(-19)

Clause 15, line 33:

?a = 0, ?b = 3, ?n = -19

- nines(0)
- ones(3)
- ?a must be a number
- ?b must be a number
- -19 = 0 \* 9 + 3 - 22

### value(-3)

Clause 15, line 33:

?a = 2, ?b = 1, ?n = -3

- nines(2)
- ones(1)
- ?a must be a number
- ?b must be a number
- -3 = 2 \* 9 + 1 - 22

### pair(-19, -2)

Clause 16, line 42:

?a = -19, ?b = -2

- value(-19)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= -2
- -19 + -2 \>= -22
- -19 + -2 \<= 22
- -19 + -2 \!= 0

### pair(-19, -1)

Clause 16, line 42:

?a = -19, ?b = -1

- value(-19)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= -1
- -19 + -1 \>= -22
- -19 + -1 \<= 22
- -19 + -1 \!= 0

### pair(-19, 0)

Clause 16, line 42:

?a = -19, ?b = 0

- value(-19)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 0
- -19 + 0 \>= -22
- -19 + 0 \<= 22
- -19 + 0 \!= 0

### pair(-19, 1)

Clause 16, line 42:

?a = -19, ?b = 1

- value(-19)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 1
- -19 + 1 \>= -22
- -19 + 1 \<= 22
- -19 + 1 \!= 0

### pair(-19, 2)

Clause 16, line 42:

?a = -19, ?b = 2

- value(-19)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 2
- -19 + 2 \>= -22
- -19 + 2 \<= 22
- -19 + 2 \!= 0

### pair(-19, 3)

Clause 16, line 42:

?a = -19, ?b = 3

- value(-19)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 3
- -19 + 3 \>= -22
- -19 + 3 \<= 22
- -19 + 3 \!= 0

### pair(-19, 4)

Clause 16, line 42:

?a = -19, ?b = 4

- value(-19)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 4
- -19 + 4 \>= -22
- -19 + 4 \<= 22
- -19 + 4 \!= 0

### pair(-19, 5)

Clause 16, line 42:

?a = -19, ?b = 5

- value(-19)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 5
- -19 + 5 \>= -22
- -19 + 5 \<= 22
- -19 + 5 \!= 0

### pair(-19, 6)

Clause 16, line 42:

?a = -19, ?b = 6

- value(-19)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 6
- -19 + 6 \>= -22
- -19 + 6 \<= 22
- -19 + 6 \!= 0

### pair(-19, 7)

Clause 16, line 42:

?a = -19, ?b = 7

- value(-19)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 7
- -19 + 7 \>= -22
- -19 + 7 \<= 22
- -19 + 7 \!= 0

### pair(-19, 8)

Clause 16, line 42:

?a = -19, ?b = 8

- value(-19)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 8
- -19 + 8 \>= -22
- -19 + 8 \<= 22
- -19 + 8 \!= 0

### pair(-19, 9)

Clause 16, line 42:

?a = -19, ?b = 9

- value(-19)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 9
- -19 + 9 \>= -22
- -19 + 9 \<= 22
- -19 + 9 \!= 0

### pair(-19, 10)

Clause 16, line 42:

?a = -19, ?b = 10

- value(-19)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 10
- -19 + 10 \>= -22
- -19 + 10 \<= 22
- -19 + 10 \!= 0

### pair(-19, 11)

Clause 16, line 42:

?a = -19, ?b = 11

- value(-19)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 11
- -19 + 11 \>= -22
- -19 + 11 \<= 22
- -19 + 11 \!= 0

### pair(-19, 12)

Clause 16, line 42:

?a = -19, ?b = 12

- value(-19)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 12
- -19 + 12 \>= -22
- -19 + 12 \<= 22
- -19 + 12 \!= 0

### pair(-19, 13)

Clause 16, line 42:

?a = -19, ?b = 13

- value(-19)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 13
- -19 + 13 \>= -22
- -19 + 13 \<= 22
- -19 + 13 \!= 0

### pair(-19, 14)

Clause 16, line 42:

?a = -19, ?b = 14

- value(-19)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 14
- -19 + 14 \>= -22
- -19 + 14 \<= 22
- -19 + 14 \!= 0

### pair(-19, 15)

Clause 16, line 42:

?a = -19, ?b = 15

- value(-19)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 15
- -19 + 15 \>= -22
- -19 + 15 \<= 22
- -19 + 15 \!= 0

### pair(-19, 16)

Clause 16, line 42:

?a = -19, ?b = 16

- value(-19)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 16
- -19 + 16 \>= -22
- -19 + 16 \<= 22
- -19 + 16 \!= 0

### pair(-19, 17)

Clause 16, line 42:

?a = -19, ?b = 17

- value(-19)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 17
- -19 + 17 \>= -22
- -19 + 17 \<= 22
- -19 + 17 \!= 0

### pair(-19, 18)

Clause 16, line 42:

?a = -19, ?b = 18

- value(-19)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 18
- -19 + 18 \>= -22
- -19 + 18 \<= 22
- -19 + 18 \!= 0

### pair(-19, 20)

Clause 16, line 42:

?a = -19, ?b = 20

- value(-19)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 20
- -19 + 20 \>= -22
- -19 + 20 \<= 22
- -19 + 20 \!= 0

### pair(-19, 21)

Clause 16, line 42:

?a = -19, ?b = 21

- value(-19)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 21
- -19 + 21 \>= -22
- -19 + 21 \<= 22
- -19 + 21 \!= 0

### pair(-19, 22)

Clause 16, line 42:

?a = -19, ?b = 22

- value(-19)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -19 \<= 22
- -19 + 22 \>= -22
- -19 + 22 \<= 22
- -19 + 22 \!= 0

### pair(-18, -4)

Clause 16, line 42:

?a = -18, ?b = -4

- value(-18)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= -4
- -18 + -4 \>= -22
- -18 + -4 \<= 22
- -18 + -4 \!= 0

### value(-18)

Clause 15, line 33:

?a = 0, ?b = 4, ?n = -18

- nines(0)
- ones(4)
- ?a must be a number
- ?b must be a number
- -18 = 0 \* 9 + 4 - 22

### pair(-18, -3)

Clause 16, line 42:

?a = -18, ?b = -3

- value(-18)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= -3
- -18 + -3 \>= -22
- -18 + -3 \<= 22
- -18 + -3 \!= 0

### pair(-18, -2)

Clause 16, line 42:

?a = -18, ?b = -2

- value(-18)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= -2
- -18 + -2 \>= -22
- -18 + -2 \<= 22
- -18 + -2 \!= 0

### pair(-18, -1)

Clause 16, line 42:

?a = -18, ?b = -1

- value(-18)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= -1
- -18 + -1 \>= -22
- -18 + -1 \<= 22
- -18 + -1 \!= 0

### pair(-18, 0)

Clause 16, line 42:

?a = -18, ?b = 0

- value(-18)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 0
- -18 + 0 \>= -22
- -18 + 0 \<= 22
- -18 + 0 \!= 0

### pair(-18, 1)

Clause 16, line 42:

?a = -18, ?b = 1

- value(-18)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 1
- -18 + 1 \>= -22
- -18 + 1 \<= 22
- -18 + 1 \!= 0

### pair(-18, 2)

Clause 16, line 42:

?a = -18, ?b = 2

- value(-18)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 2
- -18 + 2 \>= -22
- -18 + 2 \<= 22
- -18 + 2 \!= 0

### pair(-18, 3)

Clause 16, line 42:

?a = -18, ?b = 3

- value(-18)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 3
- -18 + 3 \>= -22
- -18 + 3 \<= 22
- -18 + 3 \!= 0

### pair(-18, 4)

Clause 16, line 42:

?a = -18, ?b = 4

- value(-18)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 4
- -18 + 4 \>= -22
- -18 + 4 \<= 22
- -18 + 4 \!= 0

### pair(-18, 5)

Clause 16, line 42:

?a = -18, ?b = 5

- value(-18)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 5
- -18 + 5 \>= -22
- -18 + 5 \<= 22
- -18 + 5 \!= 0

### pair(-18, 6)

Clause 16, line 42:

?a = -18, ?b = 6

- value(-18)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 6
- -18 + 6 \>= -22
- -18 + 6 \<= 22
- -18 + 6 \!= 0

### pair(-18, 7)

Clause 16, line 42:

?a = -18, ?b = 7

- value(-18)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 7
- -18 + 7 \>= -22
- -18 + 7 \<= 22
- -18 + 7 \!= 0

### pair(-18, 8)

Clause 16, line 42:

?a = -18, ?b = 8

- value(-18)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 8
- -18 + 8 \>= -22
- -18 + 8 \<= 22
- -18 + 8 \!= 0

### pair(-18, 9)

Clause 16, line 42:

?a = -18, ?b = 9

- value(-18)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 9
- -18 + 9 \>= -22
- -18 + 9 \<= 22
- -18 + 9 \!= 0

### pair(-18, 10)

Clause 16, line 42:

?a = -18, ?b = 10

- value(-18)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 10
- -18 + 10 \>= -22
- -18 + 10 \<= 22
- -18 + 10 \!= 0

### pair(-18, 11)

Clause 16, line 42:

?a = -18, ?b = 11

- value(-18)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 11
- -18 + 11 \>= -22
- -18 + 11 \<= 22
- -18 + 11 \!= 0

### pair(-18, 12)

Clause 16, line 42:

?a = -18, ?b = 12

- value(-18)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 12
- -18 + 12 \>= -22
- -18 + 12 \<= 22
- -18 + 12 \!= 0

### pair(-18, 13)

Clause 16, line 42:

?a = -18, ?b = 13

- value(-18)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 13
- -18 + 13 \>= -22
- -18 + 13 \<= 22
- -18 + 13 \!= 0

### pair(-18, 14)

Clause 16, line 42:

?a = -18, ?b = 14

- value(-18)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 14
- -18 + 14 \>= -22
- -18 + 14 \<= 22
- -18 + 14 \!= 0

### pair(-18, 15)

Clause 16, line 42:

?a = -18, ?b = 15

- value(-18)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 15
- -18 + 15 \>= -22
- -18 + 15 \<= 22
- -18 + 15 \!= 0

### pair(-18, 16)

Clause 16, line 42:

?a = -18, ?b = 16

- value(-18)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 16
- -18 + 16 \>= -22
- -18 + 16 \<= 22
- -18 + 16 \!= 0

### pair(-18, 17)

Clause 16, line 42:

?a = -18, ?b = 17

- value(-18)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 17
- -18 + 17 \>= -22
- -18 + 17 \<= 22
- -18 + 17 \!= 0

### pair(-18, 19)

Clause 16, line 42:

?a = -18, ?b = 19

- value(-18)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 19
- -18 + 19 \>= -22
- -18 + 19 \<= 22
- -18 + 19 \!= 0

### pair(-18, 20)

Clause 16, line 42:

?a = -18, ?b = 20

- value(-18)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 20
- -18 + 20 \>= -22
- -18 + 20 \<= 22
- -18 + 20 \!= 0

### pair(-18, 21)

Clause 16, line 42:

?a = -18, ?b = 21

- value(-18)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 21
- -18 + 21 \>= -22
- -18 + 21 \<= 22
- -18 + 21 \!= 0

### pair(-18, 22)

Clause 16, line 42:

?a = -18, ?b = 22

- value(-18)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -18 \<= 22
- -18 + 22 \>= -22
- -18 + 22 \<= 22
- -18 + 22 \!= 0

### pair(-17, -5)

Clause 16, line 42:

?a = -17, ?b = -5

- value(-17)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= -5
- -17 + -5 \>= -22
- -17 + -5 \<= 22
- -17 + -5 \!= 0

### value(-17)

Clause 15, line 33:

?a = 0, ?b = 5, ?n = -17

- nines(0)
- ones(5)
- ?a must be a number
- ?b must be a number
- -17 = 0 \* 9 + 5 - 22

### pair(-17, -4)

Clause 16, line 42:

?a = -17, ?b = -4

- value(-17)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= -4
- -17 + -4 \>= -22
- -17 + -4 \<= 22
- -17 + -4 \!= 0

### pair(-17, -3)

Clause 16, line 42:

?a = -17, ?b = -3

- value(-17)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= -3
- -17 + -3 \>= -22
- -17 + -3 \<= 22
- -17 + -3 \!= 0

### pair(-17, -2)

Clause 16, line 42:

?a = -17, ?b = -2

- value(-17)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= -2
- -17 + -2 \>= -22
- -17 + -2 \<= 22
- -17 + -2 \!= 0

### pair(-17, -1)

Clause 16, line 42:

?a = -17, ?b = -1

- value(-17)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= -1
- -17 + -1 \>= -22
- -17 + -1 \<= 22
- -17 + -1 \!= 0

### pair(-17, 0)

Clause 16, line 42:

?a = -17, ?b = 0

- value(-17)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 0
- -17 + 0 \>= -22
- -17 + 0 \<= 22
- -17 + 0 \!= 0

### pair(-17, 1)

Clause 16, line 42:

?a = -17, ?b = 1

- value(-17)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 1
- -17 + 1 \>= -22
- -17 + 1 \<= 22
- -17 + 1 \!= 0

### pair(-17, 2)

Clause 16, line 42:

?a = -17, ?b = 2

- value(-17)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 2
- -17 + 2 \>= -22
- -17 + 2 \<= 22
- -17 + 2 \!= 0

### pair(-17, 3)

Clause 16, line 42:

?a = -17, ?b = 3

- value(-17)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 3
- -17 + 3 \>= -22
- -17 + 3 \<= 22
- -17 + 3 \!= 0

### pair(-17, 4)

Clause 16, line 42:

?a = -17, ?b = 4

- value(-17)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 4
- -17 + 4 \>= -22
- -17 + 4 \<= 22
- -17 + 4 \!= 0

### pair(-17, 5)

Clause 16, line 42:

?a = -17, ?b = 5

- value(-17)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 5
- -17 + 5 \>= -22
- -17 + 5 \<= 22
- -17 + 5 \!= 0

### pair(-17, 6)

Clause 16, line 42:

?a = -17, ?b = 6

- value(-17)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 6
- -17 + 6 \>= -22
- -17 + 6 \<= 22
- -17 + 6 \!= 0

### pair(-17, 7)

Clause 16, line 42:

?a = -17, ?b = 7

- value(-17)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 7
- -17 + 7 \>= -22
- -17 + 7 \<= 22
- -17 + 7 \!= 0

### pair(-17, 8)

Clause 16, line 42:

?a = -17, ?b = 8

- value(-17)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 8
- -17 + 8 \>= -22
- -17 + 8 \<= 22
- -17 + 8 \!= 0

### pair(-17, 9)

Clause 16, line 42:

?a = -17, ?b = 9

- value(-17)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 9
- -17 + 9 \>= -22
- -17 + 9 \<= 22
- -17 + 9 \!= 0

### pair(-17, 10)

Clause 16, line 42:

?a = -17, ?b = 10

- value(-17)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 10
- -17 + 10 \>= -22
- -17 + 10 \<= 22
- -17 + 10 \!= 0

### pair(-17, 11)

Clause 16, line 42:

?a = -17, ?b = 11

- value(-17)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 11
- -17 + 11 \>= -22
- -17 + 11 \<= 22
- -17 + 11 \!= 0

### pair(-17, 12)

Clause 16, line 42:

?a = -17, ?b = 12

- value(-17)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 12
- -17 + 12 \>= -22
- -17 + 12 \<= 22
- -17 + 12 \!= 0

### pair(-17, 13)

Clause 16, line 42:

?a = -17, ?b = 13

- value(-17)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 13
- -17 + 13 \>= -22
- -17 + 13 \<= 22
- -17 + 13 \!= 0

### pair(-17, 14)

Clause 16, line 42:

?a = -17, ?b = 14

- value(-17)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 14
- -17 + 14 \>= -22
- -17 + 14 \<= 22
- -17 + 14 \!= 0

### pair(-17, 15)

Clause 16, line 42:

?a = -17, ?b = 15

- value(-17)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 15
- -17 + 15 \>= -22
- -17 + 15 \<= 22
- -17 + 15 \!= 0

### pair(-17, 16)

Clause 16, line 42:

?a = -17, ?b = 16

- value(-17)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 16
- -17 + 16 \>= -22
- -17 + 16 \<= 22
- -17 + 16 \!= 0

### pair(-17, 18)

Clause 16, line 42:

?a = -17, ?b = 18

- value(-17)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 18
- -17 + 18 \>= -22
- -17 + 18 \<= 22
- -17 + 18 \!= 0

### pair(-17, 19)

Clause 16, line 42:

?a = -17, ?b = 19

- value(-17)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 19
- -17 + 19 \>= -22
- -17 + 19 \<= 22
- -17 + 19 \!= 0

### pair(-17, 20)

Clause 16, line 42:

?a = -17, ?b = 20

- value(-17)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 20
- -17 + 20 \>= -22
- -17 + 20 \<= 22
- -17 + 20 \!= 0

### pair(-17, 21)

Clause 16, line 42:

?a = -17, ?b = 21

- value(-17)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 21
- -17 + 21 \>= -22
- -17 + 21 \<= 22
- -17 + 21 \!= 0

### pair(-17, 22)

Clause 16, line 42:

?a = -17, ?b = 22

- value(-17)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -17 \<= 22
- -17 + 22 \>= -22
- -17 + 22 \<= 22
- -17 + 22 \!= 0

### pair(-16, -6)

Clause 16, line 42:

?a = -16, ?b = -6

- value(-16)
- value(-6)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= -6
- -16 + -6 \>= -22
- -16 + -6 \<= 22
- -16 + -6 \!= 0

### value(-16)

Clause 15, line 33:

?a = 0, ?b = 6, ?n = -16

- nines(0)
- ones(6)
- ?a must be a number
- ?b must be a number
- -16 = 0 \* 9 + 6 - 22

### value(-6)

Clause 15, line 33:

?a = 1, ?b = 7, ?n = -6

- nines(1)
- ones(7)
- ?a must be a number
- ?b must be a number
- -6 = 1 \* 9 + 7 - 22

### pair(-16, -5)

Clause 16, line 42:

?a = -16, ?b = -5

- value(-16)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= -5
- -16 + -5 \>= -22
- -16 + -5 \<= 22
- -16 + -5 \!= 0

### pair(-16, -4)

Clause 16, line 42:

?a = -16, ?b = -4

- value(-16)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= -4
- -16 + -4 \>= -22
- -16 + -4 \<= 22
- -16 + -4 \!= 0

### pair(-16, -3)

Clause 16, line 42:

?a = -16, ?b = -3

- value(-16)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= -3
- -16 + -3 \>= -22
- -16 + -3 \<= 22
- -16 + -3 \!= 0

### pair(-16, -2)

Clause 16, line 42:

?a = -16, ?b = -2

- value(-16)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= -2
- -16 + -2 \>= -22
- -16 + -2 \<= 22
- -16 + -2 \!= 0

### pair(-16, -1)

Clause 16, line 42:

?a = -16, ?b = -1

- value(-16)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= -1
- -16 + -1 \>= -22
- -16 + -1 \<= 22
- -16 + -1 \!= 0

### pair(-16, 0)

Clause 16, line 42:

?a = -16, ?b = 0

- value(-16)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 0
- -16 + 0 \>= -22
- -16 + 0 \<= 22
- -16 + 0 \!= 0

### pair(-16, 1)

Clause 16, line 42:

?a = -16, ?b = 1

- value(-16)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 1
- -16 + 1 \>= -22
- -16 + 1 \<= 22
- -16 + 1 \!= 0

### pair(-16, 2)

Clause 16, line 42:

?a = -16, ?b = 2

- value(-16)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 2
- -16 + 2 \>= -22
- -16 + 2 \<= 22
- -16 + 2 \!= 0

### pair(-16, 3)

Clause 16, line 42:

?a = -16, ?b = 3

- value(-16)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 3
- -16 + 3 \>= -22
- -16 + 3 \<= 22
- -16 + 3 \!= 0

### pair(-16, 4)

Clause 16, line 42:

?a = -16, ?b = 4

- value(-16)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 4
- -16 + 4 \>= -22
- -16 + 4 \<= 22
- -16 + 4 \!= 0

### pair(-16, 5)

Clause 16, line 42:

?a = -16, ?b = 5

- value(-16)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 5
- -16 + 5 \>= -22
- -16 + 5 \<= 22
- -16 + 5 \!= 0

### pair(-16, 6)

Clause 16, line 42:

?a = -16, ?b = 6

- value(-16)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 6
- -16 + 6 \>= -22
- -16 + 6 \<= 22
- -16 + 6 \!= 0

### pair(-16, 7)

Clause 16, line 42:

?a = -16, ?b = 7

- value(-16)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 7
- -16 + 7 \>= -22
- -16 + 7 \<= 22
- -16 + 7 \!= 0

### pair(-16, 8)

Clause 16, line 42:

?a = -16, ?b = 8

- value(-16)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 8
- -16 + 8 \>= -22
- -16 + 8 \<= 22
- -16 + 8 \!= 0

### pair(-16, 9)

Clause 16, line 42:

?a = -16, ?b = 9

- value(-16)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 9
- -16 + 9 \>= -22
- -16 + 9 \<= 22
- -16 + 9 \!= 0

### pair(-16, 10)

Clause 16, line 42:

?a = -16, ?b = 10

- value(-16)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 10
- -16 + 10 \>= -22
- -16 + 10 \<= 22
- -16 + 10 \!= 0

### pair(-16, 11)

Clause 16, line 42:

?a = -16, ?b = 11

- value(-16)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 11
- -16 + 11 \>= -22
- -16 + 11 \<= 22
- -16 + 11 \!= 0

### pair(-16, 12)

Clause 16, line 42:

?a = -16, ?b = 12

- value(-16)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 12
- -16 + 12 \>= -22
- -16 + 12 \<= 22
- -16 + 12 \!= 0

### pair(-16, 13)

Clause 16, line 42:

?a = -16, ?b = 13

- value(-16)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 13
- -16 + 13 \>= -22
- -16 + 13 \<= 22
- -16 + 13 \!= 0

### pair(-16, 14)

Clause 16, line 42:

?a = -16, ?b = 14

- value(-16)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 14
- -16 + 14 \>= -22
- -16 + 14 \<= 22
- -16 + 14 \!= 0

### pair(-16, 15)

Clause 16, line 42:

?a = -16, ?b = 15

- value(-16)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 15
- -16 + 15 \>= -22
- -16 + 15 \<= 22
- -16 + 15 \!= 0

### pair(-16, 17)

Clause 16, line 42:

?a = -16, ?b = 17

- value(-16)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 17
- -16 + 17 \>= -22
- -16 + 17 \<= 22
- -16 + 17 \!= 0

### pair(-16, 18)

Clause 16, line 42:

?a = -16, ?b = 18

- value(-16)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 18
- -16 + 18 \>= -22
- -16 + 18 \<= 22
- -16 + 18 \!= 0

### pair(-16, 19)

Clause 16, line 42:

?a = -16, ?b = 19

- value(-16)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 19
- -16 + 19 \>= -22
- -16 + 19 \<= 22
- -16 + 19 \!= 0

### pair(-16, 20)

Clause 16, line 42:

?a = -16, ?b = 20

- value(-16)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 20
- -16 + 20 \>= -22
- -16 + 20 \<= 22
- -16 + 20 \!= 0

### pair(-16, 21)

Clause 16, line 42:

?a = -16, ?b = 21

- value(-16)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 21
- -16 + 21 \>= -22
- -16 + 21 \<= 22
- -16 + 21 \!= 0

### pair(-16, 22)

Clause 16, line 42:

?a = -16, ?b = 22

- value(-16)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -16 \<= 22
- -16 + 22 \>= -22
- -16 + 22 \<= 22
- -16 + 22 \!= 0

### pair(-15, -7)

Clause 16, line 42:

?a = -15, ?b = -7

- value(-15)
- value(-7)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= -7
- -15 + -7 \>= -22
- -15 + -7 \<= 22
- -15 + -7 \!= 0

### value(-15)

Clause 15, line 33:

?a = 0, ?b = 7, ?n = -15

- nines(0)
- ones(7)
- ?a must be a number
- ?b must be a number
- -15 = 0 \* 9 + 7 - 22

### value(-7)

Clause 15, line 33:

?a = 1, ?b = 6, ?n = -7

- nines(1)
- ones(6)
- ?a must be a number
- ?b must be a number
- -7 = 1 \* 9 + 6 - 22

### pair(-15, -6)

Clause 16, line 42:

?a = -15, ?b = -6

- value(-15)
- value(-6)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= -6
- -15 + -6 \>= -22
- -15 + -6 \<= 22
- -15 + -6 \!= 0

### pair(-15, -5)

Clause 16, line 42:

?a = -15, ?b = -5

- value(-15)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= -5
- -15 + -5 \>= -22
- -15 + -5 \<= 22
- -15 + -5 \!= 0

### pair(-15, -4)

Clause 16, line 42:

?a = -15, ?b = -4

- value(-15)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= -4
- -15 + -4 \>= -22
- -15 + -4 \<= 22
- -15 + -4 \!= 0

### pair(-15, -3)

Clause 16, line 42:

?a = -15, ?b = -3

- value(-15)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= -3
- -15 + -3 \>= -22
- -15 + -3 \<= 22
- -15 + -3 \!= 0

### pair(-15, -2)

Clause 16, line 42:

?a = -15, ?b = -2

- value(-15)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= -2
- -15 + -2 \>= -22
- -15 + -2 \<= 22
- -15 + -2 \!= 0

### pair(-15, -1)

Clause 16, line 42:

?a = -15, ?b = -1

- value(-15)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= -1
- -15 + -1 \>= -22
- -15 + -1 \<= 22
- -15 + -1 \!= 0

### pair(-15, 0)

Clause 16, line 42:

?a = -15, ?b = 0

- value(-15)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 0
- -15 + 0 \>= -22
- -15 + 0 \<= 22
- -15 + 0 \!= 0

### pair(-15, 1)

Clause 16, line 42:

?a = -15, ?b = 1

- value(-15)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 1
- -15 + 1 \>= -22
- -15 + 1 \<= 22
- -15 + 1 \!= 0

### pair(-15, 2)

Clause 16, line 42:

?a = -15, ?b = 2

- value(-15)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 2
- -15 + 2 \>= -22
- -15 + 2 \<= 22
- -15 + 2 \!= 0

### pair(-15, 3)

Clause 16, line 42:

?a = -15, ?b = 3

- value(-15)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 3
- -15 + 3 \>= -22
- -15 + 3 \<= 22
- -15 + 3 \!= 0

### pair(-15, 4)

Clause 16, line 42:

?a = -15, ?b = 4

- value(-15)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 4
- -15 + 4 \>= -22
- -15 + 4 \<= 22
- -15 + 4 \!= 0

### pair(-15, 5)

Clause 16, line 42:

?a = -15, ?b = 5

- value(-15)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 5
- -15 + 5 \>= -22
- -15 + 5 \<= 22
- -15 + 5 \!= 0

### pair(-15, 6)

Clause 16, line 42:

?a = -15, ?b = 6

- value(-15)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 6
- -15 + 6 \>= -22
- -15 + 6 \<= 22
- -15 + 6 \!= 0

### pair(-15, 7)

Clause 16, line 42:

?a = -15, ?b = 7

- value(-15)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 7
- -15 + 7 \>= -22
- -15 + 7 \<= 22
- -15 + 7 \!= 0

### pair(-15, 8)

Clause 16, line 42:

?a = -15, ?b = 8

- value(-15)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 8
- -15 + 8 \>= -22
- -15 + 8 \<= 22
- -15 + 8 \!= 0

### pair(-15, 9)

Clause 16, line 42:

?a = -15, ?b = 9

- value(-15)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 9
- -15 + 9 \>= -22
- -15 + 9 \<= 22
- -15 + 9 \!= 0

### pair(-15, 10)

Clause 16, line 42:

?a = -15, ?b = 10

- value(-15)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 10
- -15 + 10 \>= -22
- -15 + 10 \<= 22
- -15 + 10 \!= 0

### pair(-15, 11)

Clause 16, line 42:

?a = -15, ?b = 11

- value(-15)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 11
- -15 + 11 \>= -22
- -15 + 11 \<= 22
- -15 + 11 \!= 0

### pair(-15, 12)

Clause 16, line 42:

?a = -15, ?b = 12

- value(-15)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 12
- -15 + 12 \>= -22
- -15 + 12 \<= 22
- -15 + 12 \!= 0

### pair(-15, 13)

Clause 16, line 42:

?a = -15, ?b = 13

- value(-15)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 13
- -15 + 13 \>= -22
- -15 + 13 \<= 22
- -15 + 13 \!= 0

### pair(-15, 14)

Clause 16, line 42:

?a = -15, ?b = 14

- value(-15)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 14
- -15 + 14 \>= -22
- -15 + 14 \<= 22
- -15 + 14 \!= 0

### pair(-15, 16)

Clause 16, line 42:

?a = -15, ?b = 16

- value(-15)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 16
- -15 + 16 \>= -22
- -15 + 16 \<= 22
- -15 + 16 \!= 0

### pair(-15, 17)

Clause 16, line 42:

?a = -15, ?b = 17

- value(-15)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 17
- -15 + 17 \>= -22
- -15 + 17 \<= 22
- -15 + 17 \!= 0

### pair(-15, 18)

Clause 16, line 42:

?a = -15, ?b = 18

- value(-15)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 18
- -15 + 18 \>= -22
- -15 + 18 \<= 22
- -15 + 18 \!= 0

### pair(-15, 19)

Clause 16, line 42:

?a = -15, ?b = 19

- value(-15)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 19
- -15 + 19 \>= -22
- -15 + 19 \<= 22
- -15 + 19 \!= 0

### pair(-15, 20)

Clause 16, line 42:

?a = -15, ?b = 20

- value(-15)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 20
- -15 + 20 \>= -22
- -15 + 20 \<= 22
- -15 + 20 \!= 0

### pair(-15, 21)

Clause 16, line 42:

?a = -15, ?b = 21

- value(-15)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 21
- -15 + 21 \>= -22
- -15 + 21 \<= 22
- -15 + 21 \!= 0

### pair(-15, 22)

Clause 16, line 42:

?a = -15, ?b = 22

- value(-15)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -15 \<= 22
- -15 + 22 \>= -22
- -15 + 22 \<= 22
- -15 + 22 \!= 0

### pair(-14, -8)

Clause 16, line 42:

?a = -14, ?b = -8

- value(-14)
- value(-8)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= -8
- -14 + -8 \>= -22
- -14 + -8 \<= 22
- -14 + -8 \!= 0

### value(-14)

Clause 15, line 33:

?a = 0, ?b = 8, ?n = -14

- nines(0)
- ones(8)
- ?a must be a number
- ?b must be a number
- -14 = 0 \* 9 + 8 - 22

### value(-8)

Clause 15, line 33:

?a = 1, ?b = 5, ?n = -8

- nines(1)
- ones(5)
- ?a must be a number
- ?b must be a number
- -8 = 1 \* 9 + 5 - 22

### pair(-14, -7)

Clause 16, line 42:

?a = -14, ?b = -7

- value(-14)
- value(-7)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= -7
- -14 + -7 \>= -22
- -14 + -7 \<= 22
- -14 + -7 \!= 0

### pair(-14, -6)

Clause 16, line 42:

?a = -14, ?b = -6

- value(-14)
- value(-6)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= -6
- -14 + -6 \>= -22
- -14 + -6 \<= 22
- -14 + -6 \!= 0

### pair(-14, -5)

Clause 16, line 42:

?a = -14, ?b = -5

- value(-14)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= -5
- -14 + -5 \>= -22
- -14 + -5 \<= 22
- -14 + -5 \!= 0

### pair(-14, -4)

Clause 16, line 42:

?a = -14, ?b = -4

- value(-14)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= -4
- -14 + -4 \>= -22
- -14 + -4 \<= 22
- -14 + -4 \!= 0

### pair(-14, -3)

Clause 16, line 42:

?a = -14, ?b = -3

- value(-14)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= -3
- -14 + -3 \>= -22
- -14 + -3 \<= 22
- -14 + -3 \!= 0

### pair(-14, -2)

Clause 16, line 42:

?a = -14, ?b = -2

- value(-14)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= -2
- -14 + -2 \>= -22
- -14 + -2 \<= 22
- -14 + -2 \!= 0

### pair(-14, -1)

Clause 16, line 42:

?a = -14, ?b = -1

- value(-14)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= -1
- -14 + -1 \>= -22
- -14 + -1 \<= 22
- -14 + -1 \!= 0

### pair(-14, 0)

Clause 16, line 42:

?a = -14, ?b = 0

- value(-14)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 0
- -14 + 0 \>= -22
- -14 + 0 \<= 22
- -14 + 0 \!= 0

### pair(-14, 1)

Clause 16, line 42:

?a = -14, ?b = 1

- value(-14)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 1
- -14 + 1 \>= -22
- -14 + 1 \<= 22
- -14 + 1 \!= 0

### pair(-14, 2)

Clause 16, line 42:

?a = -14, ?b = 2

- value(-14)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 2
- -14 + 2 \>= -22
- -14 + 2 \<= 22
- -14 + 2 \!= 0

### pair(-14, 3)

Clause 16, line 42:

?a = -14, ?b = 3

- value(-14)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 3
- -14 + 3 \>= -22
- -14 + 3 \<= 22
- -14 + 3 \!= 0

### pair(-14, 4)

Clause 16, line 42:

?a = -14, ?b = 4

- value(-14)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 4
- -14 + 4 \>= -22
- -14 + 4 \<= 22
- -14 + 4 \!= 0

### pair(-14, 5)

Clause 16, line 42:

?a = -14, ?b = 5

- value(-14)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 5
- -14 + 5 \>= -22
- -14 + 5 \<= 22
- -14 + 5 \!= 0

### pair(-14, 6)

Clause 16, line 42:

?a = -14, ?b = 6

- value(-14)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 6
- -14 + 6 \>= -22
- -14 + 6 \<= 22
- -14 + 6 \!= 0

### pair(-14, 7)

Clause 16, line 42:

?a = -14, ?b = 7

- value(-14)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 7
- -14 + 7 \>= -22
- -14 + 7 \<= 22
- -14 + 7 \!= 0

### pair(-14, 8)

Clause 16, line 42:

?a = -14, ?b = 8

- value(-14)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 8
- -14 + 8 \>= -22
- -14 + 8 \<= 22
- -14 + 8 \!= 0

### pair(-14, 9)

Clause 16, line 42:

?a = -14, ?b = 9

- value(-14)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 9
- -14 + 9 \>= -22
- -14 + 9 \<= 22
- -14 + 9 \!= 0

### pair(-14, 10)

Clause 16, line 42:

?a = -14, ?b = 10

- value(-14)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 10
- -14 + 10 \>= -22
- -14 + 10 \<= 22
- -14 + 10 \!= 0

### pair(-14, 11)

Clause 16, line 42:

?a = -14, ?b = 11

- value(-14)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 11
- -14 + 11 \>= -22
- -14 + 11 \<= 22
- -14 + 11 \!= 0

### pair(-14, 12)

Clause 16, line 42:

?a = -14, ?b = 12

- value(-14)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 12
- -14 + 12 \>= -22
- -14 + 12 \<= 22
- -14 + 12 \!= 0

### pair(-14, 13)

Clause 16, line 42:

?a = -14, ?b = 13

- value(-14)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 13
- -14 + 13 \>= -22
- -14 + 13 \<= 22
- -14 + 13 \!= 0

### pair(-14, 15)

Clause 16, line 42:

?a = -14, ?b = 15

- value(-14)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 15
- -14 + 15 \>= -22
- -14 + 15 \<= 22
- -14 + 15 \!= 0

### pair(-14, 16)

Clause 16, line 42:

?a = -14, ?b = 16

- value(-14)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 16
- -14 + 16 \>= -22
- -14 + 16 \<= 22
- -14 + 16 \!= 0

### pair(-14, 17)

Clause 16, line 42:

?a = -14, ?b = 17

- value(-14)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 17
- -14 + 17 \>= -22
- -14 + 17 \<= 22
- -14 + 17 \!= 0

### pair(-14, 18)

Clause 16, line 42:

?a = -14, ?b = 18

- value(-14)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 18
- -14 + 18 \>= -22
- -14 + 18 \<= 22
- -14 + 18 \!= 0

### pair(-14, 19)

Clause 16, line 42:

?a = -14, ?b = 19

- value(-14)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 19
- -14 + 19 \>= -22
- -14 + 19 \<= 22
- -14 + 19 \!= 0

### pair(-14, 20)

Clause 16, line 42:

?a = -14, ?b = 20

- value(-14)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 20
- -14 + 20 \>= -22
- -14 + 20 \<= 22
- -14 + 20 \!= 0

### pair(-14, 21)

Clause 16, line 42:

?a = -14, ?b = 21

- value(-14)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 21
- -14 + 21 \>= -22
- -14 + 21 \<= 22
- -14 + 21 \!= 0

### pair(-14, 22)

Clause 16, line 42:

?a = -14, ?b = 22

- value(-14)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -14 \<= 22
- -14 + 22 \>= -22
- -14 + 22 \<= 22
- -14 + 22 \!= 0

### pair(-13, -9)

Clause 16, line 42:

?a = -13, ?b = -9

- value(-13)
- value(-9)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= -9
- -13 + -9 \>= -22
- -13 + -9 \<= 22
- -13 + -9 \!= 0

### value(-13)

Clause 15, line 33:

?a = 1, ?b = 0, ?n = -13

- nines(1)
- ones(0)
- ?a must be a number
- ?b must be a number
- -13 = 1 \* 9 + 0 - 22

### pair(-13, -8)

Clause 16, line 42:

?a = -13, ?b = -8

- value(-13)
- value(-8)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= -8
- -13 + -8 \>= -22
- -13 + -8 \<= 22
- -13 + -8 \!= 0

### pair(-13, -7)

Clause 16, line 42:

?a = -13, ?b = -7

- value(-13)
- value(-7)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= -7
- -13 + -7 \>= -22
- -13 + -7 \<= 22
- -13 + -7 \!= 0

### pair(-13, -6)

Clause 16, line 42:

?a = -13, ?b = -6

- value(-13)
- value(-6)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= -6
- -13 + -6 \>= -22
- -13 + -6 \<= 22
- -13 + -6 \!= 0

### pair(-13, -5)

Clause 16, line 42:

?a = -13, ?b = -5

- value(-13)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= -5
- -13 + -5 \>= -22
- -13 + -5 \<= 22
- -13 + -5 \!= 0

### pair(-13, -4)

Clause 16, line 42:

?a = -13, ?b = -4

- value(-13)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= -4
- -13 + -4 \>= -22
- -13 + -4 \<= 22
- -13 + -4 \!= 0

### pair(-13, -3)

Clause 16, line 42:

?a = -13, ?b = -3

- value(-13)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= -3
- -13 + -3 \>= -22
- -13 + -3 \<= 22
- -13 + -3 \!= 0

### pair(-13, -2)

Clause 16, line 42:

?a = -13, ?b = -2

- value(-13)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= -2
- -13 + -2 \>= -22
- -13 + -2 \<= 22
- -13 + -2 \!= 0

### pair(-13, -1)

Clause 16, line 42:

?a = -13, ?b = -1

- value(-13)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= -1
- -13 + -1 \>= -22
- -13 + -1 \<= 22
- -13 + -1 \!= 0

### pair(-13, 0)

Clause 16, line 42:

?a = -13, ?b = 0

- value(-13)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 0
- -13 + 0 \>= -22
- -13 + 0 \<= 22
- -13 + 0 \!= 0

### pair(-13, 1)

Clause 16, line 42:

?a = -13, ?b = 1

- value(-13)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 1
- -13 + 1 \>= -22
- -13 + 1 \<= 22
- -13 + 1 \!= 0

### pair(-13, 2)

Clause 16, line 42:

?a = -13, ?b = 2

- value(-13)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 2
- -13 + 2 \>= -22
- -13 + 2 \<= 22
- -13 + 2 \!= 0

### pair(-13, 3)

Clause 16, line 42:

?a = -13, ?b = 3

- value(-13)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 3
- -13 + 3 \>= -22
- -13 + 3 \<= 22
- -13 + 3 \!= 0

### pair(-13, 4)

Clause 16, line 42:

?a = -13, ?b = 4

- value(-13)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 4
- -13 + 4 \>= -22
- -13 + 4 \<= 22
- -13 + 4 \!= 0

### pair(-13, 5)

Clause 16, line 42:

?a = -13, ?b = 5

- value(-13)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 5
- -13 + 5 \>= -22
- -13 + 5 \<= 22
- -13 + 5 \!= 0

### pair(-13, 6)

Clause 16, line 42:

?a = -13, ?b = 6

- value(-13)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 6
- -13 + 6 \>= -22
- -13 + 6 \<= 22
- -13 + 6 \!= 0

### pair(-13, 7)

Clause 16, line 42:

?a = -13, ?b = 7

- value(-13)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 7
- -13 + 7 \>= -22
- -13 + 7 \<= 22
- -13 + 7 \!= 0

### pair(-13, 8)

Clause 16, line 42:

?a = -13, ?b = 8

- value(-13)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 8
- -13 + 8 \>= -22
- -13 + 8 \<= 22
- -13 + 8 \!= 0

### pair(-13, 9)

Clause 16, line 42:

?a = -13, ?b = 9

- value(-13)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 9
- -13 + 9 \>= -22
- -13 + 9 \<= 22
- -13 + 9 \!= 0

### pair(-13, 10)

Clause 16, line 42:

?a = -13, ?b = 10

- value(-13)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 10
- -13 + 10 \>= -22
- -13 + 10 \<= 22
- -13 + 10 \!= 0

### pair(-13, 11)

Clause 16, line 42:

?a = -13, ?b = 11

- value(-13)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 11
- -13 + 11 \>= -22
- -13 + 11 \<= 22
- -13 + 11 \!= 0

### pair(-13, 12)

Clause 16, line 42:

?a = -13, ?b = 12

- value(-13)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 12
- -13 + 12 \>= -22
- -13 + 12 \<= 22
- -13 + 12 \!= 0

### pair(-13, 14)

Clause 16, line 42:

?a = -13, ?b = 14

- value(-13)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 14
- -13 + 14 \>= -22
- -13 + 14 \<= 22
- -13 + 14 \!= 0

### pair(-13, 15)

Clause 16, line 42:

?a = -13, ?b = 15

- value(-13)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 15
- -13 + 15 \>= -22
- -13 + 15 \<= 22
- -13 + 15 \!= 0

### pair(-13, 16)

Clause 16, line 42:

?a = -13, ?b = 16

- value(-13)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 16
- -13 + 16 \>= -22
- -13 + 16 \<= 22
- -13 + 16 \!= 0

### pair(-13, 17)

Clause 16, line 42:

?a = -13, ?b = 17

- value(-13)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 17
- -13 + 17 \>= -22
- -13 + 17 \<= 22
- -13 + 17 \!= 0

### pair(-13, 18)

Clause 16, line 42:

?a = -13, ?b = 18

- value(-13)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 18
- -13 + 18 \>= -22
- -13 + 18 \<= 22
- -13 + 18 \!= 0

### pair(-13, 19)

Clause 16, line 42:

?a = -13, ?b = 19

- value(-13)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 19
- -13 + 19 \>= -22
- -13 + 19 \<= 22
- -13 + 19 \!= 0

### pair(-13, 20)

Clause 16, line 42:

?a = -13, ?b = 20

- value(-13)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 20
- -13 + 20 \>= -22
- -13 + 20 \<= 22
- -13 + 20 \!= 0

### pair(-13, 21)

Clause 16, line 42:

?a = -13, ?b = 21

- value(-13)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 21
- -13 + 21 \>= -22
- -13 + 21 \<= 22
- -13 + 21 \!= 0

### pair(-13, 22)

Clause 16, line 42:

?a = -13, ?b = 22

- value(-13)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -13 \<= 22
- -13 + 22 \>= -22
- -13 + 22 \<= 22
- -13 + 22 \!= 0

### pair(-12, -10)

Clause 16, line 42:

?a = -12, ?b = -10

- value(-12)
- value(-10)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= -10
- -12 + -10 \>= -22
- -12 + -10 \<= 22
- -12 + -10 \!= 0

### value(-12)

Clause 15, line 33:

?a = 1, ?b = 1, ?n = -12

- nines(1)
- ones(1)
- ?a must be a number
- ?b must be a number
- -12 = 1 \* 9 + 1 - 22

### value(-10)

Clause 15, line 33:

?a = 1, ?b = 3, ?n = -10

- nines(1)
- ones(3)
- ?a must be a number
- ?b must be a number
- -10 = 1 \* 9 + 3 - 22

### pair(-12, -9)

Clause 16, line 42:

?a = -12, ?b = -9

- value(-12)
- value(-9)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= -9
- -12 + -9 \>= -22
- -12 + -9 \<= 22
- -12 + -9 \!= 0

### pair(-12, -8)

Clause 16, line 42:

?a = -12, ?b = -8

- value(-12)
- value(-8)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= -8
- -12 + -8 \>= -22
- -12 + -8 \<= 22
- -12 + -8 \!= 0

### pair(-12, -7)

Clause 16, line 42:

?a = -12, ?b = -7

- value(-12)
- value(-7)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= -7
- -12 + -7 \>= -22
- -12 + -7 \<= 22
- -12 + -7 \!= 0

### pair(-12, -6)

Clause 16, line 42:

?a = -12, ?b = -6

- value(-12)
- value(-6)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= -6
- -12 + -6 \>= -22
- -12 + -6 \<= 22
- -12 + -6 \!= 0

### pair(-12, -5)

Clause 16, line 42:

?a = -12, ?b = -5

- value(-12)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= -5
- -12 + -5 \>= -22
- -12 + -5 \<= 22
- -12 + -5 \!= 0

### pair(-12, -4)

Clause 16, line 42:

?a = -12, ?b = -4

- value(-12)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= -4
- -12 + -4 \>= -22
- -12 + -4 \<= 22
- -12 + -4 \!= 0

### pair(-12, -3)

Clause 16, line 42:

?a = -12, ?b = -3

- value(-12)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= -3
- -12 + -3 \>= -22
- -12 + -3 \<= 22
- -12 + -3 \!= 0

### pair(-12, -2)

Clause 16, line 42:

?a = -12, ?b = -2

- value(-12)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= -2
- -12 + -2 \>= -22
- -12 + -2 \<= 22
- -12 + -2 \!= 0

### pair(-12, -1)

Clause 16, line 42:

?a = -12, ?b = -1

- value(-12)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= -1
- -12 + -1 \>= -22
- -12 + -1 \<= 22
- -12 + -1 \!= 0

### pair(-12, 0)

Clause 16, line 42:

?a = -12, ?b = 0

- value(-12)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 0
- -12 + 0 \>= -22
- -12 + 0 \<= 22
- -12 + 0 \!= 0

### pair(-12, 1)

Clause 16, line 42:

?a = -12, ?b = 1

- value(-12)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 1
- -12 + 1 \>= -22
- -12 + 1 \<= 22
- -12 + 1 \!= 0

### pair(-12, 2)

Clause 16, line 42:

?a = -12, ?b = 2

- value(-12)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 2
- -12 + 2 \>= -22
- -12 + 2 \<= 22
- -12 + 2 \!= 0

### pair(-12, 3)

Clause 16, line 42:

?a = -12, ?b = 3

- value(-12)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 3
- -12 + 3 \>= -22
- -12 + 3 \<= 22
- -12 + 3 \!= 0

### pair(-12, 4)

Clause 16, line 42:

?a = -12, ?b = 4

- value(-12)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 4
- -12 + 4 \>= -22
- -12 + 4 \<= 22
- -12 + 4 \!= 0

### pair(-12, 5)

Clause 16, line 42:

?a = -12, ?b = 5

- value(-12)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 5
- -12 + 5 \>= -22
- -12 + 5 \<= 22
- -12 + 5 \!= 0

### pair(-12, 6)

Clause 16, line 42:

?a = -12, ?b = 6

- value(-12)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 6
- -12 + 6 \>= -22
- -12 + 6 \<= 22
- -12 + 6 \!= 0

### pair(-12, 7)

Clause 16, line 42:

?a = -12, ?b = 7

- value(-12)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 7
- -12 + 7 \>= -22
- -12 + 7 \<= 22
- -12 + 7 \!= 0

### pair(-12, 8)

Clause 16, line 42:

?a = -12, ?b = 8

- value(-12)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 8
- -12 + 8 \>= -22
- -12 + 8 \<= 22
- -12 + 8 \!= 0

### pair(-12, 9)

Clause 16, line 42:

?a = -12, ?b = 9

- value(-12)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 9
- -12 + 9 \>= -22
- -12 + 9 \<= 22
- -12 + 9 \!= 0

### pair(-12, 10)

Clause 16, line 42:

?a = -12, ?b = 10

- value(-12)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 10
- -12 + 10 \>= -22
- -12 + 10 \<= 22
- -12 + 10 \!= 0

### pair(-12, 11)

Clause 16, line 42:

?a = -12, ?b = 11

- value(-12)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 11
- -12 + 11 \>= -22
- -12 + 11 \<= 22
- -12 + 11 \!= 0

### pair(-12, 13)

Clause 16, line 42:

?a = -12, ?b = 13

- value(-12)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 13
- -12 + 13 \>= -22
- -12 + 13 \<= 22
- -12 + 13 \!= 0

### pair(-12, 14)

Clause 16, line 42:

?a = -12, ?b = 14

- value(-12)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 14
- -12 + 14 \>= -22
- -12 + 14 \<= 22
- -12 + 14 \!= 0

### pair(-12, 15)

Clause 16, line 42:

?a = -12, ?b = 15

- value(-12)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 15
- -12 + 15 \>= -22
- -12 + 15 \<= 22
- -12 + 15 \!= 0

### pair(-12, 16)

Clause 16, line 42:

?a = -12, ?b = 16

- value(-12)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 16
- -12 + 16 \>= -22
- -12 + 16 \<= 22
- -12 + 16 \!= 0

### pair(-12, 17)

Clause 16, line 42:

?a = -12, ?b = 17

- value(-12)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 17
- -12 + 17 \>= -22
- -12 + 17 \<= 22
- -12 + 17 \!= 0

### pair(-12, 18)

Clause 16, line 42:

?a = -12, ?b = 18

- value(-12)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 18
- -12 + 18 \>= -22
- -12 + 18 \<= 22
- -12 + 18 \!= 0

### pair(-12, 19)

Clause 16, line 42:

?a = -12, ?b = 19

- value(-12)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 19
- -12 + 19 \>= -22
- -12 + 19 \<= 22
- -12 + 19 \!= 0

### pair(-12, 20)

Clause 16, line 42:

?a = -12, ?b = 20

- value(-12)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 20
- -12 + 20 \>= -22
- -12 + 20 \<= 22
- -12 + 20 \!= 0

### pair(-12, 21)

Clause 16, line 42:

?a = -12, ?b = 21

- value(-12)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 21
- -12 + 21 \>= -22
- -12 + 21 \<= 22
- -12 + 21 \!= 0

### pair(-12, 22)

Clause 16, line 42:

?a = -12, ?b = 22

- value(-12)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -12 \<= 22
- -12 + 22 \>= -22
- -12 + 22 \<= 22
- -12 + 22 \!= 0

### pair(-11, -11)

Clause 16, line 42:

?a = -11, ?b = -11

- value(-11)
- value(-11)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -11
- -11 + -11 \>= -22
- -11 + -11 \<= 22
- -11 + -11 \!= 0

### pair(-11, -10)

Clause 16, line 42:

?a = -11, ?b = -10

- value(-11)
- value(-10)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -10
- -11 + -10 \>= -22
- -11 + -10 \<= 22
- -11 + -10 \!= 0

### pair(-11, -8)

Clause 16, line 42:

?a = -11, ?b = -8

- value(-11)
- value(-8)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -8
- -11 + -8 \>= -22
- -11 + -8 \<= 22
- -11 + -8 \!= 0

### pair(-11, -7)

Clause 16, line 42:

?a = -11, ?b = -7

- value(-11)
- value(-7)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -7
- -11 + -7 \>= -22
- -11 + -7 \<= 22
- -11 + -7 \!= 0

### pair(-11, -6)

Clause 16, line 42:

?a = -11, ?b = -6

- value(-11)
- value(-6)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -6
- -11 + -6 \>= -22
- -11 + -6 \<= 22
- -11 + -6 \!= 0

### pair(-11, -5)

Clause 16, line 42:

?a = -11, ?b = -5

- value(-11)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -5
- -11 + -5 \>= -22
- -11 + -5 \<= 22
- -11 + -5 \!= 0

### pair(-11, -3)

Clause 16, line 42:

?a = -11, ?b = -3

- value(-11)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -3
- -11 + -3 \>= -22
- -11 + -3 \<= 22
- -11 + -3 \!= 0

### pair(-11, -2)

Clause 16, line 42:

?a = -11, ?b = -2

- value(-11)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -2
- -11 + -2 \>= -22
- -11 + -2 \<= 22
- -11 + -2 \!= 0

### pair(-11, -1)

Clause 16, line 42:

?a = -11, ?b = -1

- value(-11)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -1
- -11 + -1 \>= -22
- -11 + -1 \<= 22
- -11 + -1 \!= 0

### pair(-11, 0)

Clause 16, line 42:

?a = -11, ?b = 0

- value(-11)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 0
- -11 + 0 \>= -22
- -11 + 0 \<= 22
- -11 + 0 \!= 0

### pair(-11, 2)

Clause 16, line 42:

?a = -11, ?b = 2

- value(-11)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 2
- -11 + 2 \>= -22
- -11 + 2 \<= 22
- -11 + 2 \!= 0

### pair(-11, 3)

Clause 16, line 42:

?a = -11, ?b = 3

- value(-11)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 3
- -11 + 3 \>= -22
- -11 + 3 \<= 22
- -11 + 3 \!= 0

### pair(-11, 4)

Clause 16, line 42:

?a = -11, ?b = 4

- value(-11)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 4
- -11 + 4 \>= -22
- -11 + 4 \<= 22
- -11 + 4 \!= 0

### pair(-11, 6)

Clause 16, line 42:

?a = -11, ?b = 6

- value(-11)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 6
- -11 + 6 \>= -22
- -11 + 6 \<= 22
- -11 + 6 \!= 0

### pair(-11, 7)

Clause 16, line 42:

?a = -11, ?b = 7

- value(-11)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 7
- -11 + 7 \>= -22
- -11 + 7 \<= 22
- -11 + 7 \!= 0

### pair(-11, 8)

Clause 16, line 42:

?a = -11, ?b = 8

- value(-11)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 8
- -11 + 8 \>= -22
- -11 + 8 \<= 22
- -11 + 8 \!= 0

### pair(-11, 9)

Clause 16, line 42:

?a = -11, ?b = 9

- value(-11)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 9
- -11 + 9 \>= -22
- -11 + 9 \<= 22
- -11 + 9 \!= 0

### pair(-11, 10)

Clause 16, line 42:

?a = -11, ?b = 10

- value(-11)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 10
- -11 + 10 \>= -22
- -11 + 10 \<= 22
- -11 + 10 \!= 0

### pair(-11, 12)

Clause 16, line 42:

?a = -11, ?b = 12

- value(-11)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 12
- -11 + 12 \>= -22
- -11 + 12 \<= 22
- -11 + 12 \!= 0

### pair(-11, 13)

Clause 16, line 42:

?a = -11, ?b = 13

- value(-11)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 13
- -11 + 13 \>= -22
- -11 + 13 \<= 22
- -11 + 13 \!= 0

### pair(-11, 14)

Clause 16, line 42:

?a = -11, ?b = 14

- value(-11)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 14
- -11 + 14 \>= -22
- -11 + 14 \<= 22
- -11 + 14 \!= 0

### pair(-11, 15)

Clause 16, line 42:

?a = -11, ?b = 15

- value(-11)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 15
- -11 + 15 \>= -22
- -11 + 15 \<= 22
- -11 + 15 \!= 0

### pair(-11, 16)

Clause 16, line 42:

?a = -11, ?b = 16

- value(-11)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 16
- -11 + 16 \>= -22
- -11 + 16 \<= 22
- -11 + 16 \!= 0

### pair(-11, 17)

Clause 16, line 42:

?a = -11, ?b = 17

- value(-11)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 17
- -11 + 17 \>= -22
- -11 + 17 \<= 22
- -11 + 17 \!= 0

### pair(-11, 18)

Clause 16, line 42:

?a = -11, ?b = 18

- value(-11)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 18
- -11 + 18 \>= -22
- -11 + 18 \<= 22
- -11 + 18 \!= 0

### pair(-11, 19)

Clause 16, line 42:

?a = -11, ?b = 19

- value(-11)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 19
- -11 + 19 \>= -22
- -11 + 19 \<= 22
- -11 + 19 \!= 0

### pair(-11, 20)

Clause 16, line 42:

?a = -11, ?b = 20

- value(-11)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 20
- -11 + 20 \>= -22
- -11 + 20 \<= 22
- -11 + 20 \!= 0

### pair(-11, 21)

Clause 16, line 42:

?a = -11, ?b = 21

- value(-11)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 21
- -11 + 21 \>= -22
- -11 + 21 \<= 22
- -11 + 21 \!= 0

### pair(-11, 22)

Clause 16, line 42:

?a = -11, ?b = 22

- value(-11)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= 22
- -11 + 22 \>= -22
- -11 + 22 \<= 22
- -11 + 22 \!= 0

### pair(-10, -10)

Clause 16, line 42:

?a = -10, ?b = -10

- value(-10)
- value(-10)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= -10
- -10 + -10 \>= -22
- -10 + -10 \<= 22
- -10 + -10 \!= 0

### pair(-10, -9)

Clause 16, line 42:

?a = -10, ?b = -9

- value(-10)
- value(-9)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= -9
- -10 + -9 \>= -22
- -10 + -9 \<= 22
- -10 + -9 \!= 0

### pair(-10, -8)

Clause 16, line 42:

?a = -10, ?b = -8

- value(-10)
- value(-8)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= -8
- -10 + -8 \>= -22
- -10 + -8 \<= 22
- -10 + -8 \!= 0

### pair(-10, -7)

Clause 16, line 42:

?a = -10, ?b = -7

- value(-10)
- value(-7)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= -7
- -10 + -7 \>= -22
- -10 + -7 \<= 22
- -10 + -7 \!= 0

### pair(-10, -6)

Clause 16, line 42:

?a = -10, ?b = -6

- value(-10)
- value(-6)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= -6
- -10 + -6 \>= -22
- -10 + -6 \<= 22
- -10 + -6 \!= 0

### pair(-10, -5)

Clause 16, line 42:

?a = -10, ?b = -5

- value(-10)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= -5
- -10 + -5 \>= -22
- -10 + -5 \<= 22
- -10 + -5 \!= 0

### pair(-10, -4)

Clause 16, line 42:

?a = -10, ?b = -4

- value(-10)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= -4
- -10 + -4 \>= -22
- -10 + -4 \<= 22
- -10 + -4 \!= 0

### pair(-10, -3)

Clause 16, line 42:

?a = -10, ?b = -3

- value(-10)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= -3
- -10 + -3 \>= -22
- -10 + -3 \<= 22
- -10 + -3 \!= 0

### pair(-10, -2)

Clause 16, line 42:

?a = -10, ?b = -2

- value(-10)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= -2
- -10 + -2 \>= -22
- -10 + -2 \<= 22
- -10 + -2 \!= 0

### pair(-10, -1)

Clause 16, line 42:

?a = -10, ?b = -1

- value(-10)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= -1
- -10 + -1 \>= -22
- -10 + -1 \<= 22
- -10 + -1 \!= 0

### pair(-10, 0)

Clause 16, line 42:

?a = -10, ?b = 0

- value(-10)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 0
- -10 + 0 \>= -22
- -10 + 0 \<= 22
- -10 + 0 \!= 0

### pair(-10, 1)

Clause 16, line 42:

?a = -10, ?b = 1

- value(-10)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 1
- -10 + 1 \>= -22
- -10 + 1 \<= 22
- -10 + 1 \!= 0

### pair(-10, 2)

Clause 16, line 42:

?a = -10, ?b = 2

- value(-10)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 2
- -10 + 2 \>= -22
- -10 + 2 \<= 22
- -10 + 2 \!= 0

### pair(-10, 3)

Clause 16, line 42:

?a = -10, ?b = 3

- value(-10)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 3
- -10 + 3 \>= -22
- -10 + 3 \<= 22
- -10 + 3 \!= 0

### pair(-10, 4)

Clause 16, line 42:

?a = -10, ?b = 4

- value(-10)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 4
- -10 + 4 \>= -22
- -10 + 4 \<= 22
- -10 + 4 \!= 0

### pair(-10, 5)

Clause 16, line 42:

?a = -10, ?b = 5

- value(-10)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 5
- -10 + 5 \>= -22
- -10 + 5 \<= 22
- -10 + 5 \!= 0

### pair(-10, 6)

Clause 16, line 42:

?a = -10, ?b = 6

- value(-10)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 6
- -10 + 6 \>= -22
- -10 + 6 \<= 22
- -10 + 6 \!= 0

### pair(-10, 7)

Clause 16, line 42:

?a = -10, ?b = 7

- value(-10)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 7
- -10 + 7 \>= -22
- -10 + 7 \<= 22
- -10 + 7 \!= 0

### pair(-10, 8)

Clause 16, line 42:

?a = -10, ?b = 8

- value(-10)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 8
- -10 + 8 \>= -22
- -10 + 8 \<= 22
- -10 + 8 \!= 0

### pair(-10, 9)

Clause 16, line 42:

?a = -10, ?b = 9

- value(-10)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 9
- -10 + 9 \>= -22
- -10 + 9 \<= 22
- -10 + 9 \!= 0

### pair(-10, 11)

Clause 16, line 42:

?a = -10, ?b = 11

- value(-10)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 11
- -10 + 11 \>= -22
- -10 + 11 \<= 22
- -10 + 11 \!= 0

### pair(-10, 12)

Clause 16, line 42:

?a = -10, ?b = 12

- value(-10)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 12
- -10 + 12 \>= -22
- -10 + 12 \<= 22
- -10 + 12 \!= 0

### pair(-10, 13)

Clause 16, line 42:

?a = -10, ?b = 13

- value(-10)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 13
- -10 + 13 \>= -22
- -10 + 13 \<= 22
- -10 + 13 \!= 0

### pair(-10, 14)

Clause 16, line 42:

?a = -10, ?b = 14

- value(-10)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 14
- -10 + 14 \>= -22
- -10 + 14 \<= 22
- -10 + 14 \!= 0

### pair(-10, 15)

Clause 16, line 42:

?a = -10, ?b = 15

- value(-10)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 15
- -10 + 15 \>= -22
- -10 + 15 \<= 22
- -10 + 15 \!= 0

### pair(-10, 16)

Clause 16, line 42:

?a = -10, ?b = 16

- value(-10)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 16
- -10 + 16 \>= -22
- -10 + 16 \<= 22
- -10 + 16 \!= 0

### pair(-10, 17)

Clause 16, line 42:

?a = -10, ?b = 17

- value(-10)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 17
- -10 + 17 \>= -22
- -10 + 17 \<= 22
- -10 + 17 \!= 0

### pair(-10, 18)

Clause 16, line 42:

?a = -10, ?b = 18

- value(-10)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 18
- -10 + 18 \>= -22
- -10 + 18 \<= 22
- -10 + 18 \!= 0

### pair(-10, 19)

Clause 16, line 42:

?a = -10, ?b = 19

- value(-10)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 19
- -10 + 19 \>= -22
- -10 + 19 \<= 22
- -10 + 19 \!= 0

### pair(-10, 20)

Clause 16, line 42:

?a = -10, ?b = 20

- value(-10)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 20
- -10 + 20 \>= -22
- -10 + 20 \<= 22
- -10 + 20 \!= 0

### pair(-10, 21)

Clause 16, line 42:

?a = -10, ?b = 21

- value(-10)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 21
- -10 + 21 \>= -22
- -10 + 21 \<= 22
- -10 + 21 \!= 0

### pair(-10, 22)

Clause 16, line 42:

?a = -10, ?b = 22

- value(-10)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -10 \<= 22
- -10 + 22 \>= -22
- -10 + 22 \<= 22
- -10 + 22 \!= 0

### pair(-9, -9)

Clause 16, line 42:

?a = -9, ?b = -9

- value(-9)
- value(-9)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= -9
- -9 + -9 \>= -22
- -9 + -9 \<= 22
- -9 + -9 \!= 0

### pair(-9, -8)

Clause 16, line 42:

?a = -9, ?b = -8

- value(-9)
- value(-8)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= -8
- -9 + -8 \>= -22
- -9 + -8 \<= 22
- -9 + -8 \!= 0

### pair(-9, -7)

Clause 16, line 42:

?a = -9, ?b = -7

- value(-9)
- value(-7)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= -7
- -9 + -7 \>= -22
- -9 + -7 \<= 22
- -9 + -7 \!= 0

### pair(-9, -6)

Clause 16, line 42:

?a = -9, ?b = -6

- value(-9)
- value(-6)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= -6
- -9 + -6 \>= -22
- -9 + -6 \<= 22
- -9 + -6 \!= 0

### pair(-9, -5)

Clause 16, line 42:

?a = -9, ?b = -5

- value(-9)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= -5
- -9 + -5 \>= -22
- -9 + -5 \<= 22
- -9 + -5 \!= 0

### pair(-9, -4)

Clause 16, line 42:

?a = -9, ?b = -4

- value(-9)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= -4
- -9 + -4 \>= -22
- -9 + -4 \<= 22
- -9 + -4 \!= 0

### pair(-9, -3)

Clause 16, line 42:

?a = -9, ?b = -3

- value(-9)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= -3
- -9 + -3 \>= -22
- -9 + -3 \<= 22
- -9 + -3 \!= 0

### pair(-9, -2)

Clause 16, line 42:

?a = -9, ?b = -2

- value(-9)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= -2
- -9 + -2 \>= -22
- -9 + -2 \<= 22
- -9 + -2 \!= 0

### pair(-9, -1)

Clause 16, line 42:

?a = -9, ?b = -1

- value(-9)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= -1
- -9 + -1 \>= -22
- -9 + -1 \<= 22
- -9 + -1 \!= 0

### pair(-9, 0)

Clause 16, line 42:

?a = -9, ?b = 0

- value(-9)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 0
- -9 + 0 \>= -22
- -9 + 0 \<= 22
- -9 + 0 \!= 0

### pair(-9, 1)

Clause 16, line 42:

?a = -9, ?b = 1

- value(-9)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 1
- -9 + 1 \>= -22
- -9 + 1 \<= 22
- -9 + 1 \!= 0

### pair(-9, 2)

Clause 16, line 42:

?a = -9, ?b = 2

- value(-9)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 2
- -9 + 2 \>= -22
- -9 + 2 \<= 22
- -9 + 2 \!= 0

### pair(-9, 3)

Clause 16, line 42:

?a = -9, ?b = 3

- value(-9)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 3
- -9 + 3 \>= -22
- -9 + 3 \<= 22
- -9 + 3 \!= 0

### pair(-9, 4)

Clause 16, line 42:

?a = -9, ?b = 4

- value(-9)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 4
- -9 + 4 \>= -22
- -9 + 4 \<= 22
- -9 + 4 \!= 0

### pair(-9, 6)

Clause 16, line 42:

?a = -9, ?b = 6

- value(-9)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 6
- -9 + 6 \>= -22
- -9 + 6 \<= 22
- -9 + 6 \!= 0

### pair(-9, 7)

Clause 16, line 42:

?a = -9, ?b = 7

- value(-9)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 7
- -9 + 7 \>= -22
- -9 + 7 \<= 22
- -9 + 7 \!= 0

### pair(-9, 8)

Clause 16, line 42:

?a = -9, ?b = 8

- value(-9)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 8
- -9 + 8 \>= -22
- -9 + 8 \<= 22
- -9 + 8 \!= 0

### pair(-9, 10)

Clause 16, line 42:

?a = -9, ?b = 10

- value(-9)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 10
- -9 + 10 \>= -22
- -9 + 10 \<= 22
- -9 + 10 \!= 0

### pair(-9, 11)

Clause 16, line 42:

?a = -9, ?b = 11

- value(-9)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 11
- -9 + 11 \>= -22
- -9 + 11 \<= 22
- -9 + 11 \!= 0

### pair(-9, 12)

Clause 16, line 42:

?a = -9, ?b = 12

- value(-9)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 12
- -9 + 12 \>= -22
- -9 + 12 \<= 22
- -9 + 12 \!= 0

### pair(-9, 13)

Clause 16, line 42:

?a = -9, ?b = 13

- value(-9)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 13
- -9 + 13 \>= -22
- -9 + 13 \<= 22
- -9 + 13 \!= 0

### pair(-9, 14)

Clause 16, line 42:

?a = -9, ?b = 14

- value(-9)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 14
- -9 + 14 \>= -22
- -9 + 14 \<= 22
- -9 + 14 \!= 0

### pair(-9, 15)

Clause 16, line 42:

?a = -9, ?b = 15

- value(-9)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 15
- -9 + 15 \>= -22
- -9 + 15 \<= 22
- -9 + 15 \!= 0

### pair(-9, 16)

Clause 16, line 42:

?a = -9, ?b = 16

- value(-9)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 16
- -9 + 16 \>= -22
- -9 + 16 \<= 22
- -9 + 16 \!= 0

### pair(-9, 17)

Clause 16, line 42:

?a = -9, ?b = 17

- value(-9)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 17
- -9 + 17 \>= -22
- -9 + 17 \<= 22
- -9 + 17 \!= 0

### pair(-9, 18)

Clause 16, line 42:

?a = -9, ?b = 18

- value(-9)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 18
- -9 + 18 \>= -22
- -9 + 18 \<= 22
- -9 + 18 \!= 0

### pair(-9, 19)

Clause 16, line 42:

?a = -9, ?b = 19

- value(-9)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 19
- -9 + 19 \>= -22
- -9 + 19 \<= 22
- -9 + 19 \!= 0

### pair(-9, 20)

Clause 16, line 42:

?a = -9, ?b = 20

- value(-9)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 20
- -9 + 20 \>= -22
- -9 + 20 \<= 22
- -9 + 20 \!= 0

### pair(-9, 21)

Clause 16, line 42:

?a = -9, ?b = 21

- value(-9)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 21
- -9 + 21 \>= -22
- -9 + 21 \<= 22
- -9 + 21 \!= 0

### pair(-9, 22)

Clause 16, line 42:

?a = -9, ?b = 22

- value(-9)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -9 \<= 22
- -9 + 22 \>= -22
- -9 + 22 \<= 22
- -9 + 22 \!= 0

### pair(-8, -8)

Clause 16, line 42:

?a = -8, ?b = -8

- value(-8)
- value(-8)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= -8
- -8 + -8 \>= -22
- -8 + -8 \<= 22
- -8 + -8 \!= 0

### pair(-8, -7)

Clause 16, line 42:

?a = -8, ?b = -7

- value(-8)
- value(-7)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= -7
- -8 + -7 \>= -22
- -8 + -7 \<= 22
- -8 + -7 \!= 0

### pair(-8, -6)

Clause 16, line 42:

?a = -8, ?b = -6

- value(-8)
- value(-6)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= -6
- -8 + -6 \>= -22
- -8 + -6 \<= 22
- -8 + -6 \!= 0

### pair(-8, -5)

Clause 16, line 42:

?a = -8, ?b = -5

- value(-8)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= -5
- -8 + -5 \>= -22
- -8 + -5 \<= 22
- -8 + -5 \!= 0

### pair(-8, -4)

Clause 16, line 42:

?a = -8, ?b = -4

- value(-8)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= -4
- -8 + -4 \>= -22
- -8 + -4 \<= 22
- -8 + -4 \!= 0

### pair(-8, -3)

Clause 16, line 42:

?a = -8, ?b = -3

- value(-8)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= -3
- -8 + -3 \>= -22
- -8 + -3 \<= 22
- -8 + -3 \!= 0

### pair(-8, -2)

Clause 16, line 42:

?a = -8, ?b = -2

- value(-8)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= -2
- -8 + -2 \>= -22
- -8 + -2 \<= 22
- -8 + -2 \!= 0

### pair(-8, -1)

Clause 16, line 42:

?a = -8, ?b = -1

- value(-8)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= -1
- -8 + -1 \>= -22
- -8 + -1 \<= 22
- -8 + -1 \!= 0

### pair(-8, 0)

Clause 16, line 42:

?a = -8, ?b = 0

- value(-8)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 0
- -8 + 0 \>= -22
- -8 + 0 \<= 22
- -8 + 0 \!= 0

### pair(-8, 1)

Clause 16, line 42:

?a = -8, ?b = 1

- value(-8)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 1
- -8 + 1 \>= -22
- -8 + 1 \<= 22
- -8 + 1 \!= 0

### pair(-8, 2)

Clause 16, line 42:

?a = -8, ?b = 2

- value(-8)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 2
- -8 + 2 \>= -22
- -8 + 2 \<= 22
- -8 + 2 \!= 0

### pair(-8, 3)

Clause 16, line 42:

?a = -8, ?b = 3

- value(-8)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 3
- -8 + 3 \>= -22
- -8 + 3 \<= 22
- -8 + 3 \!= 0

### pair(-8, 4)

Clause 16, line 42:

?a = -8, ?b = 4

- value(-8)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 4
- -8 + 4 \>= -22
- -8 + 4 \<= 22
- -8 + 4 \!= 0

### pair(-8, 5)

Clause 16, line 42:

?a = -8, ?b = 5

- value(-8)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 5
- -8 + 5 \>= -22
- -8 + 5 \<= 22
- -8 + 5 \!= 0

### pair(-8, 6)

Clause 16, line 42:

?a = -8, ?b = 6

- value(-8)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 6
- -8 + 6 \>= -22
- -8 + 6 \<= 22
- -8 + 6 \!= 0

### pair(-8, 7)

Clause 16, line 42:

?a = -8, ?b = 7

- value(-8)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 7
- -8 + 7 \>= -22
- -8 + 7 \<= 22
- -8 + 7 \!= 0

### pair(-8, 9)

Clause 16, line 42:

?a = -8, ?b = 9

- value(-8)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 9
- -8 + 9 \>= -22
- -8 + 9 \<= 22
- -8 + 9 \!= 0

### pair(-8, 10)

Clause 16, line 42:

?a = -8, ?b = 10

- value(-8)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 10
- -8 + 10 \>= -22
- -8 + 10 \<= 22
- -8 + 10 \!= 0

### pair(-8, 11)

Clause 16, line 42:

?a = -8, ?b = 11

- value(-8)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 11
- -8 + 11 \>= -22
- -8 + 11 \<= 22
- -8 + 11 \!= 0

### pair(-8, 12)

Clause 16, line 42:

?a = -8, ?b = 12

- value(-8)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 12
- -8 + 12 \>= -22
- -8 + 12 \<= 22
- -8 + 12 \!= 0

### pair(-8, 13)

Clause 16, line 42:

?a = -8, ?b = 13

- value(-8)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 13
- -8 + 13 \>= -22
- -8 + 13 \<= 22
- -8 + 13 \!= 0

### pair(-8, 14)

Clause 16, line 42:

?a = -8, ?b = 14

- value(-8)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 14
- -8 + 14 \>= -22
- -8 + 14 \<= 22
- -8 + 14 \!= 0

### pair(-8, 15)

Clause 16, line 42:

?a = -8, ?b = 15

- value(-8)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 15
- -8 + 15 \>= -22
- -8 + 15 \<= 22
- -8 + 15 \!= 0

### pair(-8, 16)

Clause 16, line 42:

?a = -8, ?b = 16

- value(-8)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 16
- -8 + 16 \>= -22
- -8 + 16 \<= 22
- -8 + 16 \!= 0

### pair(-8, 17)

Clause 16, line 42:

?a = -8, ?b = 17

- value(-8)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 17
- -8 + 17 \>= -22
- -8 + 17 \<= 22
- -8 + 17 \!= 0

### pair(-8, 18)

Clause 16, line 42:

?a = -8, ?b = 18

- value(-8)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 18
- -8 + 18 \>= -22
- -8 + 18 \<= 22
- -8 + 18 \!= 0

### pair(-8, 19)

Clause 16, line 42:

?a = -8, ?b = 19

- value(-8)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 19
- -8 + 19 \>= -22
- -8 + 19 \<= 22
- -8 + 19 \!= 0

### pair(-8, 20)

Clause 16, line 42:

?a = -8, ?b = 20

- value(-8)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 20
- -8 + 20 \>= -22
- -8 + 20 \<= 22
- -8 + 20 \!= 0

### pair(-8, 21)

Clause 16, line 42:

?a = -8, ?b = 21

- value(-8)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 21
- -8 + 21 \>= -22
- -8 + 21 \<= 22
- -8 + 21 \!= 0

### pair(-8, 22)

Clause 16, line 42:

?a = -8, ?b = 22

- value(-8)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -8 \<= 22
- -8 + 22 \>= -22
- -8 + 22 \<= 22
- -8 + 22 \!= 0

### pair(-7, -7)

Clause 16, line 42:

?a = -7, ?b = -7

- value(-7)
- value(-7)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= -7
- -7 + -7 \>= -22
- -7 + -7 \<= 22
- -7 + -7 \!= 0

### pair(-7, -6)

Clause 16, line 42:

?a = -7, ?b = -6

- value(-7)
- value(-6)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= -6
- -7 + -6 \>= -22
- -7 + -6 \<= 22
- -7 + -6 \!= 0

### pair(-7, -5)

Clause 16, line 42:

?a = -7, ?b = -5

- value(-7)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= -5
- -7 + -5 \>= -22
- -7 + -5 \<= 22
- -7 + -5 \!= 0

### pair(-7, -4)

Clause 16, line 42:

?a = -7, ?b = -4

- value(-7)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= -4
- -7 + -4 \>= -22
- -7 + -4 \<= 22
- -7 + -4 \!= 0

### pair(-7, -3)

Clause 16, line 42:

?a = -7, ?b = -3

- value(-7)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= -3
- -7 + -3 \>= -22
- -7 + -3 \<= 22
- -7 + -3 \!= 0

### pair(-7, -2)

Clause 16, line 42:

?a = -7, ?b = -2

- value(-7)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= -2
- -7 + -2 \>= -22
- -7 + -2 \<= 22
- -7 + -2 \!= 0

### pair(-7, -1)

Clause 16, line 42:

?a = -7, ?b = -1

- value(-7)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= -1
- -7 + -1 \>= -22
- -7 + -1 \<= 22
- -7 + -1 \!= 0

### pair(-7, 0)

Clause 16, line 42:

?a = -7, ?b = 0

- value(-7)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 0
- -7 + 0 \>= -22
- -7 + 0 \<= 22
- -7 + 0 \!= 0

### pair(-7, 1)

Clause 16, line 42:

?a = -7, ?b = 1

- value(-7)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 1
- -7 + 1 \>= -22
- -7 + 1 \<= 22
- -7 + 1 \!= 0

### pair(-7, 2)

Clause 16, line 42:

?a = -7, ?b = 2

- value(-7)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 2
- -7 + 2 \>= -22
- -7 + 2 \<= 22
- -7 + 2 \!= 0

### pair(-7, 3)

Clause 16, line 42:

?a = -7, ?b = 3

- value(-7)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 3
- -7 + 3 \>= -22
- -7 + 3 \<= 22
- -7 + 3 \!= 0

### pair(-7, 4)

Clause 16, line 42:

?a = -7, ?b = 4

- value(-7)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 4
- -7 + 4 \>= -22
- -7 + 4 \<= 22
- -7 + 4 \!= 0

### pair(-7, 5)

Clause 16, line 42:

?a = -7, ?b = 5

- value(-7)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 5
- -7 + 5 \>= -22
- -7 + 5 \<= 22
- -7 + 5 \!= 0

### pair(-7, 6)

Clause 16, line 42:

?a = -7, ?b = 6

- value(-7)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 6
- -7 + 6 \>= -22
- -7 + 6 \<= 22
- -7 + 6 \!= 0

### pair(-7, 8)

Clause 16, line 42:

?a = -7, ?b = 8

- value(-7)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 8
- -7 + 8 \>= -22
- -7 + 8 \<= 22
- -7 + 8 \!= 0

### pair(-7, 9)

Clause 16, line 42:

?a = -7, ?b = 9

- value(-7)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 9
- -7 + 9 \>= -22
- -7 + 9 \<= 22
- -7 + 9 \!= 0

### pair(-7, 10)

Clause 16, line 42:

?a = -7, ?b = 10

- value(-7)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 10
- -7 + 10 \>= -22
- -7 + 10 \<= 22
- -7 + 10 \!= 0

### pair(-7, 11)

Clause 16, line 42:

?a = -7, ?b = 11

- value(-7)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 11
- -7 + 11 \>= -22
- -7 + 11 \<= 22
- -7 + 11 \!= 0

### pair(-7, 12)

Clause 16, line 42:

?a = -7, ?b = 12

- value(-7)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 12
- -7 + 12 \>= -22
- -7 + 12 \<= 22
- -7 + 12 \!= 0

### pair(-7, 13)

Clause 16, line 42:

?a = -7, ?b = 13

- value(-7)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 13
- -7 + 13 \>= -22
- -7 + 13 \<= 22
- -7 + 13 \!= 0

### pair(-7, 14)

Clause 16, line 42:

?a = -7, ?b = 14

- value(-7)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 14
- -7 + 14 \>= -22
- -7 + 14 \<= 22
- -7 + 14 \!= 0

### pair(-7, 15)

Clause 16, line 42:

?a = -7, ?b = 15

- value(-7)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 15
- -7 + 15 \>= -22
- -7 + 15 \<= 22
- -7 + 15 \!= 0

### pair(-7, 16)

Clause 16, line 42:

?a = -7, ?b = 16

- value(-7)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 16
- -7 + 16 \>= -22
- -7 + 16 \<= 22
- -7 + 16 \!= 0

### pair(-7, 17)

Clause 16, line 42:

?a = -7, ?b = 17

- value(-7)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 17
- -7 + 17 \>= -22
- -7 + 17 \<= 22
- -7 + 17 \!= 0

### pair(-7, 18)

Clause 16, line 42:

?a = -7, ?b = 18

- value(-7)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 18
- -7 + 18 \>= -22
- -7 + 18 \<= 22
- -7 + 18 \!= 0

### pair(-7, 19)

Clause 16, line 42:

?a = -7, ?b = 19

- value(-7)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 19
- -7 + 19 \>= -22
- -7 + 19 \<= 22
- -7 + 19 \!= 0

### pair(-7, 20)

Clause 16, line 42:

?a = -7, ?b = 20

- value(-7)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 20
- -7 + 20 \>= -22
- -7 + 20 \<= 22
- -7 + 20 \!= 0

### pair(-7, 21)

Clause 16, line 42:

?a = -7, ?b = 21

- value(-7)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 21
- -7 + 21 \>= -22
- -7 + 21 \<= 22
- -7 + 21 \!= 0

### pair(-7, 22)

Clause 16, line 42:

?a = -7, ?b = 22

- value(-7)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -7 \<= 22
- -7 + 22 \>= -22
- -7 + 22 \<= 22
- -7 + 22 \!= 0

### pair(-6, -6)

Clause 16, line 42:

?a = -6, ?b = -6

- value(-6)
- value(-6)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= -6
- -6 + -6 \>= -22
- -6 + -6 \<= 22
- -6 + -6 \!= 0

### pair(-6, -5)

Clause 16, line 42:

?a = -6, ?b = -5

- value(-6)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= -5
- -6 + -5 \>= -22
- -6 + -5 \<= 22
- -6 + -5 \!= 0

### pair(-6, -4)

Clause 16, line 42:

?a = -6, ?b = -4

- value(-6)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= -4
- -6 + -4 \>= -22
- -6 + -4 \<= 22
- -6 + -4 \!= 0

### pair(-6, -3)

Clause 16, line 42:

?a = -6, ?b = -3

- value(-6)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= -3
- -6 + -3 \>= -22
- -6 + -3 \<= 22
- -6 + -3 \!= 0

### pair(-6, -2)

Clause 16, line 42:

?a = -6, ?b = -2

- value(-6)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= -2
- -6 + -2 \>= -22
- -6 + -2 \<= 22
- -6 + -2 \!= 0

### pair(-6, -1)

Clause 16, line 42:

?a = -6, ?b = -1

- value(-6)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= -1
- -6 + -1 \>= -22
- -6 + -1 \<= 22
- -6 + -1 \!= 0

### pair(-6, 0)

Clause 16, line 42:

?a = -6, ?b = 0

- value(-6)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 0
- -6 + 0 \>= -22
- -6 + 0 \<= 22
- -6 + 0 \!= 0

### pair(-6, 1)

Clause 16, line 42:

?a = -6, ?b = 1

- value(-6)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 1
- -6 + 1 \>= -22
- -6 + 1 \<= 22
- -6 + 1 \!= 0

### pair(-6, 2)

Clause 16, line 42:

?a = -6, ?b = 2

- value(-6)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 2
- -6 + 2 \>= -22
- -6 + 2 \<= 22
- -6 + 2 \!= 0

### pair(-6, 3)

Clause 16, line 42:

?a = -6, ?b = 3

- value(-6)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 3
- -6 + 3 \>= -22
- -6 + 3 \<= 22
- -6 + 3 \!= 0

### pair(-6, 4)

Clause 16, line 42:

?a = -6, ?b = 4

- value(-6)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 4
- -6 + 4 \>= -22
- -6 + 4 \<= 22
- -6 + 4 \!= 0

### pair(-6, 5)

Clause 16, line 42:

?a = -6, ?b = 5

- value(-6)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 5
- -6 + 5 \>= -22
- -6 + 5 \<= 22
- -6 + 5 \!= 0

### pair(-6, 7)

Clause 16, line 42:

?a = -6, ?b = 7

- value(-6)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 7
- -6 + 7 \>= -22
- -6 + 7 \<= 22
- -6 + 7 \!= 0

### pair(-6, 8)

Clause 16, line 42:

?a = -6, ?b = 8

- value(-6)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 8
- -6 + 8 \>= -22
- -6 + 8 \<= 22
- -6 + 8 \!= 0

### pair(-6, 9)

Clause 16, line 42:

?a = -6, ?b = 9

- value(-6)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 9
- -6 + 9 \>= -22
- -6 + 9 \<= 22
- -6 + 9 \!= 0

### pair(-6, 10)

Clause 16, line 42:

?a = -6, ?b = 10

- value(-6)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 10
- -6 + 10 \>= -22
- -6 + 10 \<= 22
- -6 + 10 \!= 0

### pair(-6, 11)

Clause 16, line 42:

?a = -6, ?b = 11

- value(-6)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 11
- -6 + 11 \>= -22
- -6 + 11 \<= 22
- -6 + 11 \!= 0

### pair(-6, 12)

Clause 16, line 42:

?a = -6, ?b = 12

- value(-6)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 12
- -6 + 12 \>= -22
- -6 + 12 \<= 22
- -6 + 12 \!= 0

### pair(-6, 13)

Clause 16, line 42:

?a = -6, ?b = 13

- value(-6)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 13
- -6 + 13 \>= -22
- -6 + 13 \<= 22
- -6 + 13 \!= 0

### pair(-6, 14)

Clause 16, line 42:

?a = -6, ?b = 14

- value(-6)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 14
- -6 + 14 \>= -22
- -6 + 14 \<= 22
- -6 + 14 \!= 0

### pair(-6, 15)

Clause 16, line 42:

?a = -6, ?b = 15

- value(-6)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 15
- -6 + 15 \>= -22
- -6 + 15 \<= 22
- -6 + 15 \!= 0

### pair(-6, 16)

Clause 16, line 42:

?a = -6, ?b = 16

- value(-6)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 16
- -6 + 16 \>= -22
- -6 + 16 \<= 22
- -6 + 16 \!= 0

### pair(-6, 17)

Clause 16, line 42:

?a = -6, ?b = 17

- value(-6)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 17
- -6 + 17 \>= -22
- -6 + 17 \<= 22
- -6 + 17 \!= 0

### pair(-6, 18)

Clause 16, line 42:

?a = -6, ?b = 18

- value(-6)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 18
- -6 + 18 \>= -22
- -6 + 18 \<= 22
- -6 + 18 \!= 0

### pair(-6, 19)

Clause 16, line 42:

?a = -6, ?b = 19

- value(-6)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 19
- -6 + 19 \>= -22
- -6 + 19 \<= 22
- -6 + 19 \!= 0

### pair(-6, 20)

Clause 16, line 42:

?a = -6, ?b = 20

- value(-6)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 20
- -6 + 20 \>= -22
- -6 + 20 \<= 22
- -6 + 20 \!= 0

### pair(-6, 21)

Clause 16, line 42:

?a = -6, ?b = 21

- value(-6)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 21
- -6 + 21 \>= -22
- -6 + 21 \<= 22
- -6 + 21 \!= 0

### pair(-6, 22)

Clause 16, line 42:

?a = -6, ?b = 22

- value(-6)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -6 \<= 22
- -6 + 22 \>= -22
- -6 + 22 \<= 22
- -6 + 22 \!= 0

### pair(-5, -5)

Clause 16, line 42:

?a = -5, ?b = -5

- value(-5)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= -5
- -5 + -5 \>= -22
- -5 + -5 \<= 22
- -5 + -5 \!= 0

### pair(-5, -4)

Clause 16, line 42:

?a = -5, ?b = -4

- value(-5)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= -4
- -5 + -4 \>= -22
- -5 + -4 \<= 22
- -5 + -4 \!= 0

### pair(-5, -3)

Clause 16, line 42:

?a = -5, ?b = -3

- value(-5)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= -3
- -5 + -3 \>= -22
- -5 + -3 \<= 22
- -5 + -3 \!= 0

### pair(-5, -2)

Clause 16, line 42:

?a = -5, ?b = -2

- value(-5)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= -2
- -5 + -2 \>= -22
- -5 + -2 \<= 22
- -5 + -2 \!= 0

### pair(-5, -1)

Clause 16, line 42:

?a = -5, ?b = -1

- value(-5)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= -1
- -5 + -1 \>= -22
- -5 + -1 \<= 22
- -5 + -1 \!= 0

### pair(-5, 0)

Clause 16, line 42:

?a = -5, ?b = 0

- value(-5)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 0
- -5 + 0 \>= -22
- -5 + 0 \<= 22
- -5 + 0 \!= 0

### pair(-5, 1)

Clause 16, line 42:

?a = -5, ?b = 1

- value(-5)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 1
- -5 + 1 \>= -22
- -5 + 1 \<= 22
- -5 + 1 \!= 0

### pair(-5, 2)

Clause 16, line 42:

?a = -5, ?b = 2

- value(-5)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 2
- -5 + 2 \>= -22
- -5 + 2 \<= 22
- -5 + 2 \!= 0

### pair(-5, 3)

Clause 16, line 42:

?a = -5, ?b = 3

- value(-5)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 3
- -5 + 3 \>= -22
- -5 + 3 \<= 22
- -5 + 3 \!= 0

### pair(-5, 4)

Clause 16, line 42:

?a = -5, ?b = 4

- value(-5)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 4
- -5 + 4 \>= -22
- -5 + 4 \<= 22
- -5 + 4 \!= 0

### pair(-5, 6)

Clause 16, line 42:

?a = -5, ?b = 6

- value(-5)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 6
- -5 + 6 \>= -22
- -5 + 6 \<= 22
- -5 + 6 \!= 0

### pair(-5, 7)

Clause 16, line 42:

?a = -5, ?b = 7

- value(-5)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 7
- -5 + 7 \>= -22
- -5 + 7 \<= 22
- -5 + 7 \!= 0

### pair(-5, 8)

Clause 16, line 42:

?a = -5, ?b = 8

- value(-5)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 8
- -5 + 8 \>= -22
- -5 + 8 \<= 22
- -5 + 8 \!= 0

### pair(-5, 10)

Clause 16, line 42:

?a = -5, ?b = 10

- value(-5)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 10
- -5 + 10 \>= -22
- -5 + 10 \<= 22
- -5 + 10 \!= 0

### pair(-5, 12)

Clause 16, line 42:

?a = -5, ?b = 12

- value(-5)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 12
- -5 + 12 \>= -22
- -5 + 12 \<= 22
- -5 + 12 \!= 0

### pair(-5, 13)

Clause 16, line 42:

?a = -5, ?b = 13

- value(-5)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 13
- -5 + 13 \>= -22
- -5 + 13 \<= 22
- -5 + 13 \!= 0

### pair(-5, 14)

Clause 16, line 42:

?a = -5, ?b = 14

- value(-5)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 14
- -5 + 14 \>= -22
- -5 + 14 \<= 22
- -5 + 14 \!= 0

### pair(-5, 15)

Clause 16, line 42:

?a = -5, ?b = 15

- value(-5)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 15
- -5 + 15 \>= -22
- -5 + 15 \<= 22
- -5 + 15 \!= 0

### pair(-5, 16)

Clause 16, line 42:

?a = -5, ?b = 16

- value(-5)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 16
- -5 + 16 \>= -22
- -5 + 16 \<= 22
- -5 + 16 \!= 0

### pair(-5, 17)

Clause 16, line 42:

?a = -5, ?b = 17

- value(-5)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 17
- -5 + 17 \>= -22
- -5 + 17 \<= 22
- -5 + 17 \!= 0

### pair(-5, 18)

Clause 16, line 42:

?a = -5, ?b = 18

- value(-5)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 18
- -5 + 18 \>= -22
- -5 + 18 \<= 22
- -5 + 18 \!= 0

### pair(-5, 19)

Clause 16, line 42:

?a = -5, ?b = 19

- value(-5)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 19
- -5 + 19 \>= -22
- -5 + 19 \<= 22
- -5 + 19 \!= 0

### pair(-5, 20)

Clause 16, line 42:

?a = -5, ?b = 20

- value(-5)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 20
- -5 + 20 \>= -22
- -5 + 20 \<= 22
- -5 + 20 \!= 0

### pair(-5, 21)

Clause 16, line 42:

?a = -5, ?b = 21

- value(-5)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 21
- -5 + 21 \>= -22
- -5 + 21 \<= 22
- -5 + 21 \!= 0

### pair(-5, 22)

Clause 16, line 42:

?a = -5, ?b = 22

- value(-5)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 22
- -5 + 22 \>= -22
- -5 + 22 \<= 22
- -5 + 22 \!= 0

### pair(-4, -4)

Clause 16, line 42:

?a = -4, ?b = -4

- value(-4)
- value(-4)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= -4
- -4 + -4 \>= -22
- -4 + -4 \<= 22
- -4 + -4 \!= 0

### pair(-4, -3)

Clause 16, line 42:

?a = -4, ?b = -3

- value(-4)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= -3
- -4 + -3 \>= -22
- -4 + -3 \<= 22
- -4 + -3 \!= 0

### pair(-4, -2)

Clause 16, line 42:

?a = -4, ?b = -2

- value(-4)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= -2
- -4 + -2 \>= -22
- -4 + -2 \<= 22
- -4 + -2 \!= 0

### pair(-4, -1)

Clause 16, line 42:

?a = -4, ?b = -1

- value(-4)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= -1
- -4 + -1 \>= -22
- -4 + -1 \<= 22
- -4 + -1 \!= 0

### pair(-4, 0)

Clause 16, line 42:

?a = -4, ?b = 0

- value(-4)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 0
- -4 + 0 \>= -22
- -4 + 0 \<= 22
- -4 + 0 \!= 0

### pair(-4, 2)

Clause 16, line 42:

?a = -4, ?b = 2

- value(-4)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 2
- -4 + 2 \>= -22
- -4 + 2 \<= 22
- -4 + 2 \!= 0

### pair(-4, 3)

Clause 16, line 42:

?a = -4, ?b = 3

- value(-4)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 3
- -4 + 3 \>= -22
- -4 + 3 \<= 22
- -4 + 3 \!= 0

### pair(-4, 5)

Clause 16, line 42:

?a = -4, ?b = 5

- value(-4)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 5
- -4 + 5 \>= -22
- -4 + 5 \<= 22
- -4 + 5 \!= 0

### pair(-4, 6)

Clause 16, line 42:

?a = -4, ?b = 6

- value(-4)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 6
- -4 + 6 \>= -22
- -4 + 6 \<= 22
- -4 + 6 \!= 0

### pair(-4, 7)

Clause 16, line 42:

?a = -4, ?b = 7

- value(-4)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 7
- -4 + 7 \>= -22
- -4 + 7 \<= 22
- -4 + 7 \!= 0

### pair(-4, 8)

Clause 16, line 42:

?a = -4, ?b = 8

- value(-4)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 8
- -4 + 8 \>= -22
- -4 + 8 \<= 22
- -4 + 8 \!= 0

### pair(-4, 9)

Clause 16, line 42:

?a = -4, ?b = 9

- value(-4)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 9
- -4 + 9 \>= -22
- -4 + 9 \<= 22
- -4 + 9 \!= 0

### pair(-4, 10)

Clause 16, line 42:

?a = -4, ?b = 10

- value(-4)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 10
- -4 + 10 \>= -22
- -4 + 10 \<= 22
- -4 + 10 \!= 0

### pair(-4, 11)

Clause 16, line 42:

?a = -4, ?b = 11

- value(-4)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 11
- -4 + 11 \>= -22
- -4 + 11 \<= 22
- -4 + 11 \!= 0

### pair(-4, 12)

Clause 16, line 42:

?a = -4, ?b = 12

- value(-4)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 12
- -4 + 12 \>= -22
- -4 + 12 \<= 22
- -4 + 12 \!= 0

### pair(-4, 13)

Clause 16, line 42:

?a = -4, ?b = 13

- value(-4)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 13
- -4 + 13 \>= -22
- -4 + 13 \<= 22
- -4 + 13 \!= 0

### pair(-4, 14)

Clause 16, line 42:

?a = -4, ?b = 14

- value(-4)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 14
- -4 + 14 \>= -22
- -4 + 14 \<= 22
- -4 + 14 \!= 0

### pair(-4, 15)

Clause 16, line 42:

?a = -4, ?b = 15

- value(-4)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 15
- -4 + 15 \>= -22
- -4 + 15 \<= 22
- -4 + 15 \!= 0

### pair(-4, 16)

Clause 16, line 42:

?a = -4, ?b = 16

- value(-4)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 16
- -4 + 16 \>= -22
- -4 + 16 \<= 22
- -4 + 16 \!= 0

### pair(-4, 17)

Clause 16, line 42:

?a = -4, ?b = 17

- value(-4)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 17
- -4 + 17 \>= -22
- -4 + 17 \<= 22
- -4 + 17 \!= 0

### pair(-4, 18)

Clause 16, line 42:

?a = -4, ?b = 18

- value(-4)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 18
- -4 + 18 \>= -22
- -4 + 18 \<= 22
- -4 + 18 \!= 0

### pair(-4, 19)

Clause 16, line 42:

?a = -4, ?b = 19

- value(-4)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 19
- -4 + 19 \>= -22
- -4 + 19 \<= 22
- -4 + 19 \!= 0

### pair(-4, 20)

Clause 16, line 42:

?a = -4, ?b = 20

- value(-4)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 20
- -4 + 20 \>= -22
- -4 + 20 \<= 22
- -4 + 20 \!= 0

### pair(-4, 21)

Clause 16, line 42:

?a = -4, ?b = 21

- value(-4)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 21
- -4 + 21 \>= -22
- -4 + 21 \<= 22
- -4 + 21 \!= 0

### pair(-4, 22)

Clause 16, line 42:

?a = -4, ?b = 22

- value(-4)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -4 \<= 22
- -4 + 22 \>= -22
- -4 + 22 \<= 22
- -4 + 22 \!= 0

### pair(-3, -3)

Clause 16, line 42:

?a = -3, ?b = -3

- value(-3)
- value(-3)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= -3
- -3 + -3 \>= -22
- -3 + -3 \<= 22
- -3 + -3 \!= 0

### pair(-3, -2)

Clause 16, line 42:

?a = -3, ?b = -2

- value(-3)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= -2
- -3 + -2 \>= -22
- -3 + -2 \<= 22
- -3 + -2 \!= 0

### pair(-3, -1)

Clause 16, line 42:

?a = -3, ?b = -1

- value(-3)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= -1
- -3 + -1 \>= -22
- -3 + -1 \<= 22
- -3 + -1 \!= 0

### pair(-3, 0)

Clause 16, line 42:

?a = -3, ?b = 0

- value(-3)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 0
- -3 + 0 \>= -22
- -3 + 0 \<= 22
- -3 + 0 \!= 0

### pair(-3, 1)

Clause 16, line 42:

?a = -3, ?b = 1

- value(-3)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 1
- -3 + 1 \>= -22
- -3 + 1 \<= 22
- -3 + 1 \!= 0

### pair(-3, 2)

Clause 16, line 42:

?a = -3, ?b = 2

- value(-3)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 2
- -3 + 2 \>= -22
- -3 + 2 \<= 22
- -3 + 2 \!= 0

### pair(-3, 4)

Clause 16, line 42:

?a = -3, ?b = 4

- value(-3)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 4
- -3 + 4 \>= -22
- -3 + 4 \<= 22
- -3 + 4 \!= 0

### pair(-3, 5)

Clause 16, line 42:

?a = -3, ?b = 5

- value(-3)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 5
- -3 + 5 \>= -22
- -3 + 5 \<= 22
- -3 + 5 \!= 0

### pair(-3, 6)

Clause 16, line 42:

?a = -3, ?b = 6

- value(-3)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 6
- -3 + 6 \>= -22
- -3 + 6 \<= 22
- -3 + 6 \!= 0

### pair(-3, 7)

Clause 16, line 42:

?a = -3, ?b = 7

- value(-3)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 7
- -3 + 7 \>= -22
- -3 + 7 \<= 22
- -3 + 7 \!= 0

### pair(-3, 8)

Clause 16, line 42:

?a = -3, ?b = 8

- value(-3)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 8
- -3 + 8 \>= -22
- -3 + 8 \<= 22
- -3 + 8 \!= 0

### pair(-3, 9)

Clause 16, line 42:

?a = -3, ?b = 9

- value(-3)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 9
- -3 + 9 \>= -22
- -3 + 9 \<= 22
- -3 + 9 \!= 0

### pair(-3, 10)

Clause 16, line 42:

?a = -3, ?b = 10

- value(-3)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 10
- -3 + 10 \>= -22
- -3 + 10 \<= 22
- -3 + 10 \!= 0

### pair(-3, 11)

Clause 16, line 42:

?a = -3, ?b = 11

- value(-3)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 11
- -3 + 11 \>= -22
- -3 + 11 \<= 22
- -3 + 11 \!= 0

### pair(-3, 12)

Clause 16, line 42:

?a = -3, ?b = 12

- value(-3)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 12
- -3 + 12 \>= -22
- -3 + 12 \<= 22
- -3 + 12 \!= 0

### pair(-3, 13)

Clause 16, line 42:

?a = -3, ?b = 13

- value(-3)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 13
- -3 + 13 \>= -22
- -3 + 13 \<= 22
- -3 + 13 \!= 0

### pair(-3, 14)

Clause 16, line 42:

?a = -3, ?b = 14

- value(-3)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 14
- -3 + 14 \>= -22
- -3 + 14 \<= 22
- -3 + 14 \!= 0

### pair(-3, 15)

Clause 16, line 42:

?a = -3, ?b = 15

- value(-3)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 15
- -3 + 15 \>= -22
- -3 + 15 \<= 22
- -3 + 15 \!= 0

### pair(-3, 16)

Clause 16, line 42:

?a = -3, ?b = 16

- value(-3)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 16
- -3 + 16 \>= -22
- -3 + 16 \<= 22
- -3 + 16 \!= 0

### pair(-3, 17)

Clause 16, line 42:

?a = -3, ?b = 17

- value(-3)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 17
- -3 + 17 \>= -22
- -3 + 17 \<= 22
- -3 + 17 \!= 0

### pair(-3, 18)

Clause 16, line 42:

?a = -3, ?b = 18

- value(-3)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 18
- -3 + 18 \>= -22
- -3 + 18 \<= 22
- -3 + 18 \!= 0

### pair(-3, 19)

Clause 16, line 42:

?a = -3, ?b = 19

- value(-3)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 19
- -3 + 19 \>= -22
- -3 + 19 \<= 22
- -3 + 19 \!= 0

### pair(-3, 20)

Clause 16, line 42:

?a = -3, ?b = 20

- value(-3)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 20
- -3 + 20 \>= -22
- -3 + 20 \<= 22
- -3 + 20 \!= 0

### pair(-3, 21)

Clause 16, line 42:

?a = -3, ?b = 21

- value(-3)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 21
- -3 + 21 \>= -22
- -3 + 21 \<= 22
- -3 + 21 \!= 0

### pair(-3, 22)

Clause 16, line 42:

?a = -3, ?b = 22

- value(-3)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -3 \<= 22
- -3 + 22 \>= -22
- -3 + 22 \<= 22
- -3 + 22 \!= 0

### pair(-2, -2)

Clause 16, line 42:

?a = -2, ?b = -2

- value(-2)
- value(-2)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= -2
- -2 + -2 \>= -22
- -2 + -2 \<= 22
- -2 + -2 \!= 0

### pair(-2, -1)

Clause 16, line 42:

?a = -2, ?b = -1

- value(-2)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= -1
- -2 + -1 \>= -22
- -2 + -1 \<= 22
- -2 + -1 \!= 0

### pair(-2, 0)

Clause 16, line 42:

?a = -2, ?b = 0

- value(-2)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 0
- -2 + 0 \>= -22
- -2 + 0 \<= 22
- -2 + 0 \!= 0

### pair(-2, 1)

Clause 16, line 42:

?a = -2, ?b = 1

- value(-2)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 1
- -2 + 1 \>= -22
- -2 + 1 \<= 22
- -2 + 1 \!= 0

### pair(-2, 3)

Clause 16, line 42:

?a = -2, ?b = 3

- value(-2)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 3
- -2 + 3 \>= -22
- -2 + 3 \<= 22
- -2 + 3 \!= 0

### pair(-2, 4)

Clause 16, line 42:

?a = -2, ?b = 4

- value(-2)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 4
- -2 + 4 \>= -22
- -2 + 4 \<= 22
- -2 + 4 \!= 0

### pair(-2, 5)

Clause 16, line 42:

?a = -2, ?b = 5

- value(-2)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 5
- -2 + 5 \>= -22
- -2 + 5 \<= 22
- -2 + 5 \!= 0

### pair(-2, 6)

Clause 16, line 42:

?a = -2, ?b = 6

- value(-2)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 6
- -2 + 6 \>= -22
- -2 + 6 \<= 22
- -2 + 6 \!= 0

### pair(-2, 7)

Clause 16, line 42:

?a = -2, ?b = 7

- value(-2)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 7
- -2 + 7 \>= -22
- -2 + 7 \<= 22
- -2 + 7 \!= 0

### pair(-2, 8)

Clause 16, line 42:

?a = -2, ?b = 8

- value(-2)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 8
- -2 + 8 \>= -22
- -2 + 8 \<= 22
- -2 + 8 \!= 0

### pair(-2, 9)

Clause 16, line 42:

?a = -2, ?b = 9

- value(-2)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 9
- -2 + 9 \>= -22
- -2 + 9 \<= 22
- -2 + 9 \!= 0

### pair(-2, 10)

Clause 16, line 42:

?a = -2, ?b = 10

- value(-2)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 10
- -2 + 10 \>= -22
- -2 + 10 \<= 22
- -2 + 10 \!= 0

### pair(-2, 11)

Clause 16, line 42:

?a = -2, ?b = 11

- value(-2)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 11
- -2 + 11 \>= -22
- -2 + 11 \<= 22
- -2 + 11 \!= 0

### pair(-2, 12)

Clause 16, line 42:

?a = -2, ?b = 12

- value(-2)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 12
- -2 + 12 \>= -22
- -2 + 12 \<= 22
- -2 + 12 \!= 0

### pair(-2, 13)

Clause 16, line 42:

?a = -2, ?b = 13

- value(-2)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 13
- -2 + 13 \>= -22
- -2 + 13 \<= 22
- -2 + 13 \!= 0

### pair(-2, 14)

Clause 16, line 42:

?a = -2, ?b = 14

- value(-2)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 14
- -2 + 14 \>= -22
- -2 + 14 \<= 22
- -2 + 14 \!= 0

### pair(-2, 15)

Clause 16, line 42:

?a = -2, ?b = 15

- value(-2)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 15
- -2 + 15 \>= -22
- -2 + 15 \<= 22
- -2 + 15 \!= 0

### pair(-2, 16)

Clause 16, line 42:

?a = -2, ?b = 16

- value(-2)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 16
- -2 + 16 \>= -22
- -2 + 16 \<= 22
- -2 + 16 \!= 0

### pair(-2, 17)

Clause 16, line 42:

?a = -2, ?b = 17

- value(-2)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 17
- -2 + 17 \>= -22
- -2 + 17 \<= 22
- -2 + 17 \!= 0

### pair(-2, 18)

Clause 16, line 42:

?a = -2, ?b = 18

- value(-2)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 18
- -2 + 18 \>= -22
- -2 + 18 \<= 22
- -2 + 18 \!= 0

### pair(-2, 19)

Clause 16, line 42:

?a = -2, ?b = 19

- value(-2)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 19
- -2 + 19 \>= -22
- -2 + 19 \<= 22
- -2 + 19 \!= 0

### pair(-2, 20)

Clause 16, line 42:

?a = -2, ?b = 20

- value(-2)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 20
- -2 + 20 \>= -22
- -2 + 20 \<= 22
- -2 + 20 \!= 0

### pair(-2, 21)

Clause 16, line 42:

?a = -2, ?b = 21

- value(-2)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 21
- -2 + 21 \>= -22
- -2 + 21 \<= 22
- -2 + 21 \!= 0

### pair(-2, 22)

Clause 16, line 42:

?a = -2, ?b = 22

- value(-2)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -2 \<= 22
- -2 + 22 \>= -22
- -2 + 22 \<= 22
- -2 + 22 \!= 0

### pair(-1, -1)

Clause 16, line 42:

?a = -1, ?b = -1

- value(-1)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= -1
- -1 + -1 \>= -22
- -1 + -1 \<= 22
- -1 + -1 \!= 0

### pair(-1, 0)

Clause 16, line 42:

?a = -1, ?b = 0

- value(-1)
- value(0)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 0
- -1 + 0 \>= -22
- -1 + 0 \<= 22
- -1 + 0 \!= 0

### pair(-1, 2)

Clause 16, line 42:

?a = -1, ?b = 2

- value(-1)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 2
- -1 + 2 \>= -22
- -1 + 2 \<= 22
- -1 + 2 \!= 0

### pair(-1, 3)

Clause 16, line 42:

?a = -1, ?b = 3

- value(-1)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 3
- -1 + 3 \>= -22
- -1 + 3 \<= 22
- -1 + 3 \!= 0

### pair(-1, 5)

Clause 16, line 42:

?a = -1, ?b = 5

- value(-1)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 5
- -1 + 5 \>= -22
- -1 + 5 \<= 22
- -1 + 5 \!= 0

### pair(-1, 6)

Clause 16, line 42:

?a = -1, ?b = 6

- value(-1)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 6
- -1 + 6 \>= -22
- -1 + 6 \<= 22
- -1 + 6 \!= 0

### pair(-1, 7)

Clause 16, line 42:

?a = -1, ?b = 7

- value(-1)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 7
- -1 + 7 \>= -22
- -1 + 7 \<= 22
- -1 + 7 \!= 0

### pair(-1, 8)

Clause 16, line 42:

?a = -1, ?b = 8

- value(-1)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 8
- -1 + 8 \>= -22
- -1 + 8 \<= 22
- -1 + 8 \!= 0

### pair(-1, 9)

Clause 16, line 42:

?a = -1, ?b = 9

- value(-1)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 9
- -1 + 9 \>= -22
- -1 + 9 \<= 22
- -1 + 9 \!= 0

### pair(-1, 10)

Clause 16, line 42:

?a = -1, ?b = 10

- value(-1)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 10
- -1 + 10 \>= -22
- -1 + 10 \<= 22
- -1 + 10 \!= 0

### pair(-1, 12)

Clause 16, line 42:

?a = -1, ?b = 12

- value(-1)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 12
- -1 + 12 \>= -22
- -1 + 12 \<= 22
- -1 + 12 \!= 0

### pair(-1, 13)

Clause 16, line 42:

?a = -1, ?b = 13

- value(-1)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 13
- -1 + 13 \>= -22
- -1 + 13 \<= 22
- -1 + 13 \!= 0

### pair(-1, 14)

Clause 16, line 42:

?a = -1, ?b = 14

- value(-1)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 14
- -1 + 14 \>= -22
- -1 + 14 \<= 22
- -1 + 14 \!= 0

### pair(-1, 15)

Clause 16, line 42:

?a = -1, ?b = 15

- value(-1)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 15
- -1 + 15 \>= -22
- -1 + 15 \<= 22
- -1 + 15 \!= 0

### pair(-1, 16)

Clause 16, line 42:

?a = -1, ?b = 16

- value(-1)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 16
- -1 + 16 \>= -22
- -1 + 16 \<= 22
- -1 + 16 \!= 0

### pair(-1, 17)

Clause 16, line 42:

?a = -1, ?b = 17

- value(-1)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 17
- -1 + 17 \>= -22
- -1 + 17 \<= 22
- -1 + 17 \!= 0

### pair(-1, 18)

Clause 16, line 42:

?a = -1, ?b = 18

- value(-1)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 18
- -1 + 18 \>= -22
- -1 + 18 \<= 22
- -1 + 18 \!= 0

### pair(-1, 19)

Clause 16, line 42:

?a = -1, ?b = 19

- value(-1)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 19
- -1 + 19 \>= -22
- -1 + 19 \<= 22
- -1 + 19 \!= 0

### pair(-1, 20)

Clause 16, line 42:

?a = -1, ?b = 20

- value(-1)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 20
- -1 + 20 \>= -22
- -1 + 20 \<= 22
- -1 + 20 \!= 0

### pair(-1, 21)

Clause 16, line 42:

?a = -1, ?b = 21

- value(-1)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 21
- -1 + 21 \>= -22
- -1 + 21 \<= 22
- -1 + 21 \!= 0

### pair(-1, 22)

Clause 16, line 42:

?a = -1, ?b = 22

- value(-1)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 22
- -1 + 22 \>= -22
- -1 + 22 \<= 22
- -1 + 22 \!= 0

### pair(0, 1)

Clause 16, line 42:

?a = 0, ?b = 1

- value(0)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 1
- 0 + 1 \>= -22
- 0 + 1 \<= 22
- 0 + 1 \!= 0

### pair(0, 2)

Clause 16, line 42:

?a = 0, ?b = 2

- value(0)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 2
- 0 + 2 \>= -22
- 0 + 2 \<= 22
- 0 + 2 \!= 0

### pair(0, 3)

Clause 16, line 42:

?a = 0, ?b = 3

- value(0)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 3
- 0 + 3 \>= -22
- 0 + 3 \<= 22
- 0 + 3 \!= 0

### pair(0, 4)

Clause 16, line 42:

?a = 0, ?b = 4

- value(0)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 4
- 0 + 4 \>= -22
- 0 + 4 \<= 22
- 0 + 4 \!= 0

### pair(0, 5)

Clause 16, line 42:

?a = 0, ?b = 5

- value(0)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 5
- 0 + 5 \>= -22
- 0 + 5 \<= 22
- 0 + 5 \!= 0

### pair(0, 6)

Clause 16, line 42:

?a = 0, ?b = 6

- value(0)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 6
- 0 + 6 \>= -22
- 0 + 6 \<= 22
- 0 + 6 \!= 0

### pair(0, 7)

Clause 16, line 42:

?a = 0, ?b = 7

- value(0)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 7
- 0 + 7 \>= -22
- 0 + 7 \<= 22
- 0 + 7 \!= 0

### pair(0, 8)

Clause 16, line 42:

?a = 0, ?b = 8

- value(0)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 8
- 0 + 8 \>= -22
- 0 + 8 \<= 22
- 0 + 8 \!= 0

### pair(0, 9)

Clause 16, line 42:

?a = 0, ?b = 9

- value(0)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 9
- 0 + 9 \>= -22
- 0 + 9 \<= 22
- 0 + 9 \!= 0

### pair(0, 10)

Clause 16, line 42:

?a = 0, ?b = 10

- value(0)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 10
- 0 + 10 \>= -22
- 0 + 10 \<= 22
- 0 + 10 \!= 0

### pair(0, 11)

Clause 16, line 42:

?a = 0, ?b = 11

- value(0)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 11
- 0 + 11 \>= -22
- 0 + 11 \<= 22
- 0 + 11 \!= 0

### pair(0, 12)

Clause 16, line 42:

?a = 0, ?b = 12

- value(0)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 12
- 0 + 12 \>= -22
- 0 + 12 \<= 22
- 0 + 12 \!= 0

### pair(0, 13)

Clause 16, line 42:

?a = 0, ?b = 13

- value(0)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 13
- 0 + 13 \>= -22
- 0 + 13 \<= 22
- 0 + 13 \!= 0

### pair(0, 14)

Clause 16, line 42:

?a = 0, ?b = 14

- value(0)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 14
- 0 + 14 \>= -22
- 0 + 14 \<= 22
- 0 + 14 \!= 0

### pair(0, 15)

Clause 16, line 42:

?a = 0, ?b = 15

- value(0)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 15
- 0 + 15 \>= -22
- 0 + 15 \<= 22
- 0 + 15 \!= 0

### pair(0, 16)

Clause 16, line 42:

?a = 0, ?b = 16

- value(0)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 16
- 0 + 16 \>= -22
- 0 + 16 \<= 22
- 0 + 16 \!= 0

### pair(0, 17)

Clause 16, line 42:

?a = 0, ?b = 17

- value(0)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 17
- 0 + 17 \>= -22
- 0 + 17 \<= 22
- 0 + 17 \!= 0

### pair(0, 18)

Clause 16, line 42:

?a = 0, ?b = 18

- value(0)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 18
- 0 + 18 \>= -22
- 0 + 18 \<= 22
- 0 + 18 \!= 0

### pair(0, 19)

Clause 16, line 42:

?a = 0, ?b = 19

- value(0)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 19
- 0 + 19 \>= -22
- 0 + 19 \<= 22
- 0 + 19 \!= 0

### pair(0, 20)

Clause 16, line 42:

?a = 0, ?b = 20

- value(0)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 20
- 0 + 20 \>= -22
- 0 + 20 \<= 22
- 0 + 20 \!= 0

### pair(0, 21)

Clause 16, line 42:

?a = 0, ?b = 21

- value(0)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 21
- 0 + 21 \>= -22
- 0 + 21 \<= 22
- 0 + 21 \!= 0

### pair(0, 22)

Clause 16, line 42:

?a = 0, ?b = 22

- value(0)
- value(22)
- ?a must be a number or a date
- ?b must be a number or a date
- 0 \<= 22
- 0 + 22 \>= -22
- 0 + 22 \<= 22
- 0 + 22 \!= 0

### pair(1, 1)

Clause 16, line 42:

?a = 1, ?b = 1

- value(1)
- value(1)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 1
- 1 + 1 \>= -22
- 1 + 1 \<= 22
- 1 + 1 \!= 0

### pair(1, 2)

Clause 16, line 42:

?a = 1, ?b = 2

- value(1)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 2
- 1 + 2 \>= -22
- 1 + 2 \<= 22
- 1 + 2 \!= 0

### pair(1, 3)

Clause 16, line 42:

?a = 1, ?b = 3

- value(1)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 3
- 1 + 3 \>= -22
- 1 + 3 \<= 22
- 1 + 3 \!= 0

### pair(1, 4)

Clause 16, line 42:

?a = 1, ?b = 4

- value(1)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 4
- 1 + 4 \>= -22
- 1 + 4 \<= 22
- 1 + 4 \!= 0

### pair(1, 5)

Clause 16, line 42:

?a = 1, ?b = 5

- value(1)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 5
- 1 + 5 \>= -22
- 1 + 5 \<= 22
- 1 + 5 \!= 0

### pair(1, 6)

Clause 16, line 42:

?a = 1, ?b = 6

- value(1)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 6
- 1 + 6 \>= -22
- 1 + 6 \<= 22
- 1 + 6 \!= 0

### pair(1, 7)

Clause 16, line 42:

?a = 1, ?b = 7

- value(1)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 7
- 1 + 7 \>= -22
- 1 + 7 \<= 22
- 1 + 7 \!= 0

### pair(1, 8)

Clause 16, line 42:

?a = 1, ?b = 8

- value(1)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 8
- 1 + 8 \>= -22
- 1 + 8 \<= 22
- 1 + 8 \!= 0

### pair(1, 9)

Clause 16, line 42:

?a = 1, ?b = 9

- value(1)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 9
- 1 + 9 \>= -22
- 1 + 9 \<= 22
- 1 + 9 \!= 0

### pair(1, 10)

Clause 16, line 42:

?a = 1, ?b = 10

- value(1)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 10
- 1 + 10 \>= -22
- 1 + 10 \<= 22
- 1 + 10 \!= 0

### pair(1, 11)

Clause 16, line 42:

?a = 1, ?b = 11

- value(1)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 11
- 1 + 11 \>= -22
- 1 + 11 \<= 22
- 1 + 11 \!= 0

### pair(1, 12)

Clause 16, line 42:

?a = 1, ?b = 12

- value(1)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 12
- 1 + 12 \>= -22
- 1 + 12 \<= 22
- 1 + 12 \!= 0

### pair(1, 13)

Clause 16, line 42:

?a = 1, ?b = 13

- value(1)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 13
- 1 + 13 \>= -22
- 1 + 13 \<= 22
- 1 + 13 \!= 0

### pair(1, 14)

Clause 16, line 42:

?a = 1, ?b = 14

- value(1)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 14
- 1 + 14 \>= -22
- 1 + 14 \<= 22
- 1 + 14 \!= 0

### pair(1, 15)

Clause 16, line 42:

?a = 1, ?b = 15

- value(1)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 15
- 1 + 15 \>= -22
- 1 + 15 \<= 22
- 1 + 15 \!= 0

### pair(1, 16)

Clause 16, line 42:

?a = 1, ?b = 16

- value(1)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 16
- 1 + 16 \>= -22
- 1 + 16 \<= 22
- 1 + 16 \!= 0

### pair(1, 17)

Clause 16, line 42:

?a = 1, ?b = 17

- value(1)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 17
- 1 + 17 \>= -22
- 1 + 17 \<= 22
- 1 + 17 \!= 0

### pair(1, 18)

Clause 16, line 42:

?a = 1, ?b = 18

- value(1)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 18
- 1 + 18 \>= -22
- 1 + 18 \<= 22
- 1 + 18 \!= 0

### pair(1, 19)

Clause 16, line 42:

?a = 1, ?b = 19

- value(1)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 19
- 1 + 19 \>= -22
- 1 + 19 \<= 22
- 1 + 19 \!= 0

### pair(1, 20)

Clause 16, line 42:

?a = 1, ?b = 20

- value(1)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 20
- 1 + 20 \>= -22
- 1 + 20 \<= 22
- 1 + 20 \!= 0

### pair(1, 21)

Clause 16, line 42:

?a = 1, ?b = 21

- value(1)
- value(21)
- ?a must be a number or a date
- ?b must be a number or a date
- 1 \<= 21
- 1 + 21 \>= -22
- 1 + 21 \<= 22
- 1 + 21 \!= 0

### pair(2, 2)

Clause 16, line 42:

?a = 2, ?b = 2

- value(2)
- value(2)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 2
- 2 + 2 \>= -22
- 2 + 2 \<= 22
- 2 + 2 \!= 0

### pair(2, 3)

Clause 16, line 42:

?a = 2, ?b = 3

- value(2)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 3
- 2 + 3 \>= -22
- 2 + 3 \<= 22
- 2 + 3 \!= 0

### pair(2, 4)

Clause 16, line 42:

?a = 2, ?b = 4

- value(2)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 4
- 2 + 4 \>= -22
- 2 + 4 \<= 22
- 2 + 4 \!= 0

### pair(2, 5)

Clause 16, line 42:

?a = 2, ?b = 5

- value(2)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 5
- 2 + 5 \>= -22
- 2 + 5 \<= 22
- 2 + 5 \!= 0

### pair(2, 6)

Clause 16, line 42:

?a = 2, ?b = 6

- value(2)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 6
- 2 + 6 \>= -22
- 2 + 6 \<= 22
- 2 + 6 \!= 0

### pair(2, 7)

Clause 16, line 42:

?a = 2, ?b = 7

- value(2)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 7
- 2 + 7 \>= -22
- 2 + 7 \<= 22
- 2 + 7 \!= 0

### pair(2, 8)

Clause 16, line 42:

?a = 2, ?b = 8

- value(2)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 8
- 2 + 8 \>= -22
- 2 + 8 \<= 22
- 2 + 8 \!= 0

### pair(2, 9)

Clause 16, line 42:

?a = 2, ?b = 9

- value(2)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 9
- 2 + 9 \>= -22
- 2 + 9 \<= 22
- 2 + 9 \!= 0

### pair(2, 10)

Clause 16, line 42:

?a = 2, ?b = 10

- value(2)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 10
- 2 + 10 \>= -22
- 2 + 10 \<= 22
- 2 + 10 \!= 0

### pair(2, 11)

Clause 16, line 42:

?a = 2, ?b = 11

- value(2)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 11
- 2 + 11 \>= -22
- 2 + 11 \<= 22
- 2 + 11 \!= 0

### pair(2, 12)

Clause 16, line 42:

?a = 2, ?b = 12

- value(2)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 12
- 2 + 12 \>= -22
- 2 + 12 \<= 22
- 2 + 12 \!= 0

### pair(2, 13)

Clause 16, line 42:

?a = 2, ?b = 13

- value(2)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 13
- 2 + 13 \>= -22
- 2 + 13 \<= 22
- 2 + 13 \!= 0

### pair(2, 14)

Clause 16, line 42:

?a = 2, ?b = 14

- value(2)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 14
- 2 + 14 \>= -22
- 2 + 14 \<= 22
- 2 + 14 \!= 0

### pair(2, 15)

Clause 16, line 42:

?a = 2, ?b = 15

- value(2)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 15
- 2 + 15 \>= -22
- 2 + 15 \<= 22
- 2 + 15 \!= 0

### pair(2, 16)

Clause 16, line 42:

?a = 2, ?b = 16

- value(2)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 16
- 2 + 16 \>= -22
- 2 + 16 \<= 22
- 2 + 16 \!= 0

### pair(2, 17)

Clause 16, line 42:

?a = 2, ?b = 17

- value(2)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 17
- 2 + 17 \>= -22
- 2 + 17 \<= 22
- 2 + 17 \!= 0

### pair(2, 18)

Clause 16, line 42:

?a = 2, ?b = 18

- value(2)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 18
- 2 + 18 \>= -22
- 2 + 18 \<= 22
- 2 + 18 \!= 0

### pair(2, 19)

Clause 16, line 42:

?a = 2, ?b = 19

- value(2)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 19
- 2 + 19 \>= -22
- 2 + 19 \<= 22
- 2 + 19 \!= 0

### pair(2, 20)

Clause 16, line 42:

?a = 2, ?b = 20

- value(2)
- value(20)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 20
- 2 + 20 \>= -22
- 2 + 20 \<= 22
- 2 + 20 \!= 0

### pair(3, 3)

Clause 16, line 42:

?a = 3, ?b = 3

- value(3)
- value(3)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 3
- 3 + 3 \>= -22
- 3 + 3 \<= 22
- 3 + 3 \!= 0

### pair(3, 4)

Clause 16, line 42:

?a = 3, ?b = 4

- value(3)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 4
- 3 + 4 \>= -22
- 3 + 4 \<= 22
- 3 + 4 \!= 0

### pair(3, 5)

Clause 16, line 42:

?a = 3, ?b = 5

- value(3)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 5
- 3 + 5 \>= -22
- 3 + 5 \<= 22
- 3 + 5 \!= 0

### pair(3, 6)

Clause 16, line 42:

?a = 3, ?b = 6

- value(3)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 6
- 3 + 6 \>= -22
- 3 + 6 \<= 22
- 3 + 6 \!= 0

### pair(3, 7)

Clause 16, line 42:

?a = 3, ?b = 7

- value(3)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 7
- 3 + 7 \>= -22
- 3 + 7 \<= 22
- 3 + 7 \!= 0

### pair(3, 8)

Clause 16, line 42:

?a = 3, ?b = 8

- value(3)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 8
- 3 + 8 \>= -22
- 3 + 8 \<= 22
- 3 + 8 \!= 0

### pair(3, 9)

Clause 16, line 42:

?a = 3, ?b = 9

- value(3)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 9
- 3 + 9 \>= -22
- 3 + 9 \<= 22
- 3 + 9 \!= 0

### pair(3, 10)

Clause 16, line 42:

?a = 3, ?b = 10

- value(3)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 10
- 3 + 10 \>= -22
- 3 + 10 \<= 22
- 3 + 10 \!= 0

### pair(3, 11)

Clause 16, line 42:

?a = 3, ?b = 11

- value(3)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 11
- 3 + 11 \>= -22
- 3 + 11 \<= 22
- 3 + 11 \!= 0

### pair(3, 12)

Clause 16, line 42:

?a = 3, ?b = 12

- value(3)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 12
- 3 + 12 \>= -22
- 3 + 12 \<= 22
- 3 + 12 \!= 0

### pair(3, 13)

Clause 16, line 42:

?a = 3, ?b = 13

- value(3)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 13
- 3 + 13 \>= -22
- 3 + 13 \<= 22
- 3 + 13 \!= 0

### pair(3, 14)

Clause 16, line 42:

?a = 3, ?b = 14

- value(3)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 14
- 3 + 14 \>= -22
- 3 + 14 \<= 22
- 3 + 14 \!= 0

### pair(3, 15)

Clause 16, line 42:

?a = 3, ?b = 15

- value(3)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 15
- 3 + 15 \>= -22
- 3 + 15 \<= 22
- 3 + 15 \!= 0

### pair(3, 16)

Clause 16, line 42:

?a = 3, ?b = 16

- value(3)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 16
- 3 + 16 \>= -22
- 3 + 16 \<= 22
- 3 + 16 \!= 0

### pair(3, 17)

Clause 16, line 42:

?a = 3, ?b = 17

- value(3)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 17
- 3 + 17 \>= -22
- 3 + 17 \<= 22
- 3 + 17 \!= 0

### pair(3, 18)

Clause 16, line 42:

?a = 3, ?b = 18

- value(3)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 18
- 3 + 18 \>= -22
- 3 + 18 \<= 22
- 3 + 18 \!= 0

### pair(3, 19)

Clause 16, line 42:

?a = 3, ?b = 19

- value(3)
- value(19)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 19
- 3 + 19 \>= -22
- 3 + 19 \<= 22
- 3 + 19 \!= 0

### pair(4, 4)

Clause 16, line 42:

?a = 4, ?b = 4

- value(4)
- value(4)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 4
- 4 + 4 \>= -22
- 4 + 4 \<= 22
- 4 + 4 \!= 0

### pair(4, 5)

Clause 16, line 42:

?a = 4, ?b = 5

- value(4)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 5
- 4 + 5 \>= -22
- 4 + 5 \<= 22
- 4 + 5 \!= 0

### pair(4, 6)

Clause 16, line 42:

?a = 4, ?b = 6

- value(4)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 6
- 4 + 6 \>= -22
- 4 + 6 \<= 22
- 4 + 6 \!= 0

### pair(4, 7)

Clause 16, line 42:

?a = 4, ?b = 7

- value(4)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 7
- 4 + 7 \>= -22
- 4 + 7 \<= 22
- 4 + 7 \!= 0

### pair(4, 8)

Clause 16, line 42:

?a = 4, ?b = 8

- value(4)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 8
- 4 + 8 \>= -22
- 4 + 8 \<= 22
- 4 + 8 \!= 0

### pair(4, 9)

Clause 16, line 42:

?a = 4, ?b = 9

- value(4)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 9
- 4 + 9 \>= -22
- 4 + 9 \<= 22
- 4 + 9 \!= 0

### pair(4, 10)

Clause 16, line 42:

?a = 4, ?b = 10

- value(4)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 10
- 4 + 10 \>= -22
- 4 + 10 \<= 22
- 4 + 10 \!= 0

### pair(4, 12)

Clause 16, line 42:

?a = 4, ?b = 12

- value(4)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 12
- 4 + 12 \>= -22
- 4 + 12 \<= 22
- 4 + 12 \!= 0

### pair(4, 13)

Clause 16, line 42:

?a = 4, ?b = 13

- value(4)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 13
- 4 + 13 \>= -22
- 4 + 13 \<= 22
- 4 + 13 \!= 0

### pair(4, 14)

Clause 16, line 42:

?a = 4, ?b = 14

- value(4)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 14
- 4 + 14 \>= -22
- 4 + 14 \<= 22
- 4 + 14 \!= 0

### pair(4, 15)

Clause 16, line 42:

?a = 4, ?b = 15

- value(4)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 15
- 4 + 15 \>= -22
- 4 + 15 \<= 22
- 4 + 15 \!= 0

### pair(4, 16)

Clause 16, line 42:

?a = 4, ?b = 16

- value(4)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 16
- 4 + 16 \>= -22
- 4 + 16 \<= 22
- 4 + 16 \!= 0

### pair(4, 17)

Clause 16, line 42:

?a = 4, ?b = 17

- value(4)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 17
- 4 + 17 \>= -22
- 4 + 17 \<= 22
- 4 + 17 \!= 0

### pair(4, 18)

Clause 16, line 42:

?a = 4, ?b = 18

- value(4)
- value(18)
- ?a must be a number or a date
- ?b must be a number or a date
- 4 \<= 18
- 4 + 18 \>= -22
- 4 + 18 \<= 22
- 4 + 18 \!= 0

### pair(5, 5)

Clause 16, line 42:

?a = 5, ?b = 5

- value(5)
- value(5)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 5
- 5 + 5 \>= -22
- 5 + 5 \<= 22
- 5 + 5 \!= 0

### pair(5, 6)

Clause 16, line 42:

?a = 5, ?b = 6

- value(5)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 6
- 5 + 6 \>= -22
- 5 + 6 \<= 22
- 5 + 6 \!= 0

### pair(5, 7)

Clause 16, line 42:

?a = 5, ?b = 7

- value(5)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 7
- 5 + 7 \>= -22
- 5 + 7 \<= 22
- 5 + 7 \!= 0

### pair(5, 8)

Clause 16, line 42:

?a = 5, ?b = 8

- value(5)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 8
- 5 + 8 \>= -22
- 5 + 8 \<= 22
- 5 + 8 \!= 0

### pair(5, 9)

Clause 16, line 42:

?a = 5, ?b = 9

- value(5)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 9
- 5 + 9 \>= -22
- 5 + 9 \<= 22
- 5 + 9 \!= 0

### pair(5, 10)

Clause 16, line 42:

?a = 5, ?b = 10

- value(5)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 10
- 5 + 10 \>= -22
- 5 + 10 \<= 22
- 5 + 10 \!= 0

### pair(5, 11)

Clause 16, line 42:

?a = 5, ?b = 11

- value(5)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 11
- 5 + 11 \>= -22
- 5 + 11 \<= 22
- 5 + 11 \!= 0

### pair(5, 12)

Clause 16, line 42:

?a = 5, ?b = 12

- value(5)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 12
- 5 + 12 \>= -22
- 5 + 12 \<= 22
- 5 + 12 \!= 0

### pair(5, 13)

Clause 16, line 42:

?a = 5, ?b = 13

- value(5)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 13
- 5 + 13 \>= -22
- 5 + 13 \<= 22
- 5 + 13 \!= 0

### pair(5, 14)

Clause 16, line 42:

?a = 5, ?b = 14

- value(5)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 14
- 5 + 14 \>= -22
- 5 + 14 \<= 22
- 5 + 14 \!= 0

### pair(5, 15)

Clause 16, line 42:

?a = 5, ?b = 15

- value(5)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 15
- 5 + 15 \>= -22
- 5 + 15 \<= 22
- 5 + 15 \!= 0

### pair(5, 16)

Clause 16, line 42:

?a = 5, ?b = 16

- value(5)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 16
- 5 + 16 \>= -22
- 5 + 16 \<= 22
- 5 + 16 \!= 0

### pair(5, 17)

Clause 16, line 42:

?a = 5, ?b = 17

- value(5)
- value(17)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 17
- 5 + 17 \>= -22
- 5 + 17 \<= 22
- 5 + 17 \!= 0

### pair(6, 6)

Clause 16, line 42:

?a = 6, ?b = 6

- value(6)
- value(6)
- ?a must be a number or a date
- ?b must be a number or a date
- 6 \<= 6
- 6 + 6 \>= -22
- 6 + 6 \<= 22
- 6 + 6 \!= 0

### pair(6, 7)

Clause 16, line 42:

?a = 6, ?b = 7

- value(6)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 6 \<= 7
- 6 + 7 \>= -22
- 6 + 7 \<= 22
- 6 + 7 \!= 0

### pair(6, 8)

Clause 16, line 42:

?a = 6, ?b = 8

- value(6)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- 6 \<= 8
- 6 + 8 \>= -22
- 6 + 8 \<= 22
- 6 + 8 \!= 0

### pair(6, 9)

Clause 16, line 42:

?a = 6, ?b = 9

- value(6)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 6 \<= 9
- 6 + 9 \>= -22
- 6 + 9 \<= 22
- 6 + 9 \!= 0

### pair(6, 10)

Clause 16, line 42:

?a = 6, ?b = 10

- value(6)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 6 \<= 10
- 6 + 10 \>= -22
- 6 + 10 \<= 22
- 6 + 10 \!= 0

### pair(6, 11)

Clause 16, line 42:

?a = 6, ?b = 11

- value(6)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 6 \<= 11
- 6 + 11 \>= -22
- 6 + 11 \<= 22
- 6 + 11 \!= 0

### pair(6, 12)

Clause 16, line 42:

?a = 6, ?b = 12

- value(6)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 6 \<= 12
- 6 + 12 \>= -22
- 6 + 12 \<= 22
- 6 + 12 \!= 0

### pair(6, 13)

Clause 16, line 42:

?a = 6, ?b = 13

- value(6)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 6 \<= 13
- 6 + 13 \>= -22
- 6 + 13 \<= 22
- 6 + 13 \!= 0

### pair(6, 14)

Clause 16, line 42:

?a = 6, ?b = 14

- value(6)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- 6 \<= 14
- 6 + 14 \>= -22
- 6 + 14 \<= 22
- 6 + 14 \!= 0

### pair(6, 15)

Clause 16, line 42:

?a = 6, ?b = 15

- value(6)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- 6 \<= 15
- 6 + 15 \>= -22
- 6 + 15 \<= 22
- 6 + 15 \!= 0

### pair(6, 16)

Clause 16, line 42:

?a = 6, ?b = 16

- value(6)
- value(16)
- ?a must be a number or a date
- ?b must be a number or a date
- 6 \<= 16
- 6 + 16 \>= -22
- 6 + 16 \<= 22
- 6 + 16 \!= 0

### pair(7, 7)

Clause 16, line 42:

?a = 7, ?b = 7

- value(7)
- value(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 7
- 7 + 7 \>= -22
- 7 + 7 \<= 22
- 7 + 7 \!= 0

### pair(7, 8)

Clause 16, line 42:

?a = 7, ?b = 8

- value(7)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 8
- 7 + 8 \>= -22
- 7 + 8 \<= 22
- 7 + 8 \!= 0

### pair(7, 9)

Clause 16, line 42:

?a = 7, ?b = 9

- value(7)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 9
- 7 + 9 \>= -22
- 7 + 9 \<= 22
- 7 + 9 \!= 0

### pair(7, 10)

Clause 16, line 42:

?a = 7, ?b = 10

- value(7)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 10
- 7 + 10 \>= -22
- 7 + 10 \<= 22
- 7 + 10 \!= 0

### pair(7, 11)

Clause 16, line 42:

?a = 7, ?b = 11

- value(7)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 11
- 7 + 11 \>= -22
- 7 + 11 \<= 22
- 7 + 11 \!= 0

### pair(7, 12)

Clause 16, line 42:

?a = 7, ?b = 12

- value(7)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 12
- 7 + 12 \>= -22
- 7 + 12 \<= 22
- 7 + 12 \!= 0

### pair(7, 13)

Clause 16, line 42:

?a = 7, ?b = 13

- value(7)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 13
- 7 + 13 \>= -22
- 7 + 13 \<= 22
- 7 + 13 \!= 0

### pair(7, 14)

Clause 16, line 42:

?a = 7, ?b = 14

- value(7)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 14
- 7 + 14 \>= -22
- 7 + 14 \<= 22
- 7 + 14 \!= 0

### pair(7, 15)

Clause 16, line 42:

?a = 7, ?b = 15

- value(7)
- value(15)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 15
- 7 + 15 \>= -22
- 7 + 15 \<= 22
- 7 + 15 \!= 0

### pair(8, 8)

Clause 16, line 42:

?a = 8, ?b = 8

- value(8)
- value(8)
- ?a must be a number or a date
- ?b must be a number or a date
- 8 \<= 8
- 8 + 8 \>= -22
- 8 + 8 \<= 22
- 8 + 8 \!= 0

### pair(8, 9)

Clause 16, line 42:

?a = 8, ?b = 9

- value(8)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 8 \<= 9
- 8 + 9 \>= -22
- 8 + 9 \<= 22
- 8 + 9 \!= 0

### pair(8, 10)

Clause 16, line 42:

?a = 8, ?b = 10

- value(8)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 8 \<= 10
- 8 + 10 \>= -22
- 8 + 10 \<= 22
- 8 + 10 \!= 0

### pair(8, 11)

Clause 16, line 42:

?a = 8, ?b = 11

- value(8)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 8 \<= 11
- 8 + 11 \>= -22
- 8 + 11 \<= 22
- 8 + 11 \!= 0

### pair(8, 12)

Clause 16, line 42:

?a = 8, ?b = 12

- value(8)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 8 \<= 12
- 8 + 12 \>= -22
- 8 + 12 \<= 22
- 8 + 12 \!= 0

### pair(8, 13)

Clause 16, line 42:

?a = 8, ?b = 13

- value(8)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 8 \<= 13
- 8 + 13 \>= -22
- 8 + 13 \<= 22
- 8 + 13 \!= 0

### pair(8, 14)

Clause 16, line 42:

?a = 8, ?b = 14

- value(8)
- value(14)
- ?a must be a number or a date
- ?b must be a number or a date
- 8 \<= 14
- 8 + 14 \>= -22
- 8 + 14 \<= 22
- 8 + 14 \!= 0

### pair(9, 9)

Clause 16, line 42:

?a = 9, ?b = 9

- value(9)
- value(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 9 \<= 9
- 9 + 9 \>= -22
- 9 + 9 \<= 22
- 9 + 9 \!= 0

### pair(9, 10)

Clause 16, line 42:

?a = 9, ?b = 10

- value(9)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 9 \<= 10
- 9 + 10 \>= -22
- 9 + 10 \<= 22
- 9 + 10 \!= 0

### pair(9, 12)

Clause 16, line 42:

?a = 9, ?b = 12

- value(9)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 9 \<= 12
- 9 + 12 \>= -22
- 9 + 12 \<= 22
- 9 + 12 \!= 0

### pair(9, 13)

Clause 16, line 42:

?a = 9, ?b = 13

- value(9)
- value(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 9 \<= 13
- 9 + 13 \>= -22
- 9 + 13 \<= 22
- 9 + 13 \!= 0

### pair(10, 10)

Clause 16, line 42:

?a = 10, ?b = 10

- value(10)
- value(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 10 \<= 10
- 10 + 10 \>= -22
- 10 + 10 \<= 22
- 10 + 10 \!= 0

### pair(10, 11)

Clause 16, line 42:

?a = 10, ?b = 11

- value(10)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 10 \<= 11
- 10 + 11 \>= -22
- 10 + 11 \<= 22
- 10 + 11 \!= 0

### pair(10, 12)

Clause 16, line 42:

?a = 10, ?b = 12

- value(10)
- value(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 10 \<= 12
- 10 + 12 \>= -22
- 10 + 12 \<= 22
- 10 + 12 \!= 0

### pair(11, 11)

Clause 16, line 42:

?a = 11, ?b = 11

- value(11)
- value(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 11 \<= 11
- 11 + 11 \>= -22
- 11 + 11 \<= 22
- 11 + 11 \!= 0

### check 1 holds(-11, -9, 5)

Clause 20, line 69:

?a = -11, ?b = -9, ?c = 5

- fruit(-11, -9, 5)
- value(-11)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -9
- ?c must be a number or a date
- -9 \<= 5
- -11 + -9 \>= -22
- -9 + 5 \<= 22
- (-9 + 5) \* (-11 + 5) \* (-11 + -9) \!= 0
- (-11 + -9 + 5) \* ((-9 + 5) \* (-11 + 5) + (-9 + 5) \* (-11 + -9) + (-11 + 5) \* (-11 + -9)) = 7 \* (-9 + 5) \* (-11 + 5) \* (-11 + -9)

### check 1 holds(-11, -4, 1)

Clause 20, line 69:

?a = -11, ?b = -4, ?c = 1

- fruit(-11, -4, 1)
- value(-11)
- ?a must be a number or a date
- ?b must be a number or a date
- -11 \<= -4
- ?c must be a number or a date
- -4 \<= 1
- -11 + -4 \>= -22
- -4 + 1 \<= 22
- (-4 + 1) \* (-11 + 1) \* (-11 + -4) \!= 0
- (-11 + -4 + 1) \* ((-4 + 1) \* (-11 + 1) + (-4 + 1) \* (-11 + -4) + (-11 + 1) \* (-11 + -4)) = 7 \* (-4 + 1) \* (-11 + 1) \* (-11 + -4)

### check 1 holds(-5, 9, 11)

Clause 20, line 69:

?a = -5, ?b = 9, ?c = 11

- fruit(-5, 9, 11)
- value(-5)
- ?a must be a number or a date
- ?b must be a number or a date
- -5 \<= 9
- ?c must be a number or a date
- 9 \<= 11
- -5 + 9 \>= -22
- 9 + 11 \<= 22
- (9 + 11) \* (-5 + 11) \* (-5 + 9) \!= 0
- (-5 + 9 + 11) \* ((9 + 11) \* (-5 + 11) + (9 + 11) \* (-5 + 9) + (-5 + 11) \* (-5 + 9)) = 7 \* (9 + 11) \* (-5 + 11) \* (-5 + 9)

### check 1 holds(-1, 4, 11)

Clause 20, line 69:

?a = -1, ?b = 4, ?c = 11

- fruit(-1, 4, 11)
- value(-1)
- ?a must be a number or a date
- ?b must be a number or a date
- -1 \<= 4
- ?c must be a number or a date
- 4 \<= 11
- -1 + 4 \>= -22
- 4 + 11 \<= 22
- (4 + 11) \* (-1 + 11) \* (-1 + 4) \!= 0
- (-1 + 4 + 11) \* ((4 + 11) \* (-1 + 11) + (4 + 11) \* (-1 + 4) + (-1 + 11) \* (-1 + 4)) = 7 \* (4 + 11) \* (-1 + 11) \* (-1 + 4)

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(-11, -9, 5)
- question 1(-11, -4, 1)
- question 1(-5, 9, 11)
- question 1(-1, 4, 11)

### fruit(?A, ?B, ?C)

- fruit(-11, -9, 5)
- fruit(-11, -4, 1)
- fruit(-5, 9, 11)
- fruit(-1, 4, 11)

### pair(?A, ?B)

- pair(-22, 0)
- pair(-22, 1)
- pair(-22, 2)
- pair(-22, 3)
- pair(-22, 4)
- pair(-22, 5)
- pair(-22, 6)
- pair(-22, 7)
- pair(-22, 8)
- pair(-22, 9)
- pair(-22, 10)
- pair(-22, 11)
- pair(-22, 12)
- pair(-22, 13)
- pair(-22, 14)
- pair(-22, 15)
- pair(-22, 16)
- pair(-22, 17)
- pair(-22, 18)
- pair(-22, 19)
- pair(-22, 20)
- pair(-22, 21)
- pair(-21, -1)
- pair(-21, 0)
- pair(-21, 1)
- pair(-21, 2)
- pair(-21, 3)
- pair(-21, 4)
- pair(-21, 5)
- pair(-21, 6)
- pair(-21, 7)
- pair(-21, 8)
- pair(-21, 9)
- pair(-21, 10)
- pair(-21, 11)
- pair(-21, 12)
- pair(-21, 13)
- pair(-21, 14)
- pair(-21, 15)
- pair(-21, 16)
- pair(-21, 17)
- pair(-21, 18)
- pair(-21, 19)
- pair(-21, 20)
- pair(-21, 22)
- pair(-20, -2)
- pair(-20, -1)
- pair(-20, 0)
- pair(-20, 1)
- pair(-20, 2)
- pair(-20, 3)
- pair(-20, 4)
- pair(-20, 5)
- pair(-20, 6)
- pair(-20, 7)
- pair(-20, 8)
- pair(-20, 9)
- pair(-20, 10)
- pair(-20, 11)
- pair(-20, 12)
- pair(-20, 13)
- pair(-20, 14)
- pair(-20, 15)
- pair(-20, 16)
- pair(-20, 17)
- pair(-20, 18)
- pair(-20, 19)
- pair(-20, 21)
- pair(-20, 22)
- pair(-19, -3)
- pair(-19, -2)
- pair(-19, -1)
- pair(-19, 0)
- pair(-19, 1)
- pair(-19, 2)
- pair(-19, 3)
- pair(-19, 4)
- pair(-19, 5)
- pair(-19, 6)
- pair(-19, 7)
- pair(-19, 8)
- pair(-19, 9)
- pair(-19, 10)
- pair(-19, 11)
- pair(-19, 12)
- pair(-19, 13)
- pair(-19, 14)
- pair(-19, 15)
- pair(-19, 16)
- pair(-19, 17)
- pair(-19, 18)
- pair(-19, 20)
- pair(-19, 21)
- pair(-19, 22)
- pair(-18, -4)
- pair(-18, -3)
- pair(-18, -2)
- pair(-18, -1)
- pair(-18, 0)
- pair(-18, 1)
- pair(-18, 2)
- pair(-18, 3)
- pair(-18, 4)
- pair(-18, 5)
- pair(-18, 6)
- pair(-18, 7)
- pair(-18, 8)
- pair(-18, 9)
- pair(-18, 10)
- pair(-18, 11)
- pair(-18, 12)
- pair(-18, 13)
- pair(-18, 14)
- pair(-18, 15)
- pair(-18, 16)
- pair(-18, 17)
- pair(-18, 19)
- pair(-18, 20)
- pair(-18, 21)
- pair(-18, 22)
- pair(-17, -5)
- pair(-17, -4)
- pair(-17, -3)
- pair(-17, -2)
- pair(-17, -1)
- pair(-17, 0)
- pair(-17, 1)
- pair(-17, 2)
- pair(-17, 3)
- pair(-17, 4)
- pair(-17, 5)
- pair(-17, 6)
- pair(-17, 7)
- pair(-17, 8)
- pair(-17, 9)
- pair(-17, 10)
- pair(-17, 11)
- pair(-17, 12)
- pair(-17, 13)
- pair(-17, 14)
- pair(-17, 15)
- pair(-17, 16)
- pair(-17, 18)
- pair(-17, 19)
- pair(-17, 20)
- pair(-17, 21)
- pair(-17, 22)
- pair(-16, -6)
- pair(-16, -5)
- pair(-16, -4)
- pair(-16, -3)
- pair(-16, -2)
- pair(-16, -1)
- pair(-16, 0)
- pair(-16, 1)
- pair(-16, 2)
- pair(-16, 3)
- pair(-16, 4)
- pair(-16, 5)
- pair(-16, 6)
- pair(-16, 7)
- pair(-16, 8)
- pair(-16, 9)
- pair(-16, 10)
- pair(-16, 11)
- pair(-16, 12)
- pair(-16, 13)
- pair(-16, 14)
- pair(-16, 15)
- pair(-16, 17)
- pair(-16, 18)
- pair(-16, 19)
- pair(-16, 20)
- pair(-16, 21)
- pair(-16, 22)
- pair(-15, -7)
- pair(-15, -6)
- pair(-15, -5)
- pair(-15, -4)
- pair(-15, -3)
- pair(-15, -2)
- pair(-15, -1)
- pair(-15, 0)
- pair(-15, 1)
- pair(-15, 2)
- pair(-15, 3)
- pair(-15, 4)
- pair(-15, 5)
- pair(-15, 6)
- pair(-15, 7)
- pair(-15, 8)
- pair(-15, 9)
- pair(-15, 10)
- pair(-15, 11)
- pair(-15, 12)
- pair(-15, 13)
- pair(-15, 14)
- pair(-15, 16)
- pair(-15, 17)
- pair(-15, 18)
- pair(-15, 19)
- pair(-15, 20)
- pair(-15, 21)
- pair(-15, 22)
- pair(-14, -8)
- pair(-14, -7)
- pair(-14, -6)
- pair(-14, -5)
- pair(-14, -4)
- pair(-14, -3)
- pair(-14, -2)
- pair(-14, -1)
- pair(-14, 0)
- pair(-14, 1)
- pair(-14, 2)
- pair(-14, 3)
- pair(-14, 4)
- pair(-14, 5)
- pair(-14, 6)
- pair(-14, 7)
- pair(-14, 8)
- pair(-14, 9)
- pair(-14, 10)
- pair(-14, 11)
- pair(-14, 12)
- pair(-14, 13)
- pair(-14, 15)
- pair(-14, 16)
- pair(-14, 17)
- pair(-14, 18)
- pair(-14, 19)
- pair(-14, 20)
- pair(-14, 21)
- pair(-14, 22)
- pair(-13, -9)
- pair(-13, -8)
- pair(-13, -7)
- pair(-13, -6)
- pair(-13, -5)
- pair(-13, -4)
- pair(-13, -3)
- pair(-13, -2)
- pair(-13, -1)
- pair(-13, 0)
- pair(-13, 1)
- pair(-13, 2)
- pair(-13, 3)
- pair(-13, 4)
- pair(-13, 5)
- pair(-13, 6)
- pair(-13, 7)
- pair(-13, 8)
- pair(-13, 9)
- pair(-13, 10)
- pair(-13, 11)
- pair(-13, 12)
- pair(-13, 14)
- pair(-13, 15)
- pair(-13, 16)
- pair(-13, 17)
- pair(-13, 18)
- pair(-13, 19)
- pair(-13, 20)
- pair(-13, 21)
- pair(-13, 22)
- pair(-12, -10)
- pair(-12, -9)
- pair(-12, -8)
- pair(-12, -7)
- pair(-12, -6)
- pair(-12, -5)
- pair(-12, -4)
- pair(-12, -3)
- pair(-12, -2)
- pair(-12, -1)
- pair(-12, 0)
- pair(-12, 1)
- pair(-12, 2)
- pair(-12, 3)
- pair(-12, 4)
- pair(-12, 5)
- pair(-12, 6)
- pair(-12, 7)
- pair(-12, 8)
- pair(-12, 9)
- pair(-12, 10)
- pair(-12, 11)
- pair(-12, 13)
- pair(-12, 14)
- pair(-12, 15)
- pair(-12, 16)
- pair(-12, 17)
- pair(-12, 18)
- pair(-12, 19)
- pair(-12, 20)
- pair(-12, 21)
- pair(-12, 22)
- pair(-11, -11)
- pair(-11, -10)
- pair(-11, -9)
- pair(-11, -8)
- pair(-11, -7)
- pair(-11, -6)
- pair(-11, -5)
- pair(-11, -4)
- pair(-11, -3)
- pair(-11, -2)
- pair(-11, -1)
- pair(-11, 0)
- pair(-11, 1)
- pair(-11, 2)
- pair(-11, 3)
- pair(-11, 4)
- pair(-11, 5)
- pair(-11, 6)
- pair(-11, 7)
- pair(-11, 8)
- pair(-11, 9)
- pair(-11, 10)
- pair(-11, 12)
- pair(-11, 13)
- pair(-11, 14)
- pair(-11, 15)
- pair(-11, 16)
- pair(-11, 17)
- pair(-11, 18)
- pair(-11, 19)
- pair(-11, 20)
- pair(-11, 21)
- pair(-11, 22)
- pair(-10, -10)
- pair(-10, -9)
- pair(-10, -8)
- pair(-10, -7)
- pair(-10, -6)
- pair(-10, -5)
- pair(-10, -4)
- pair(-10, -3)
- pair(-10, -2)
- pair(-10, -1)
- pair(-10, 0)
- pair(-10, 1)
- pair(-10, 2)
- pair(-10, 3)
- pair(-10, 4)
- pair(-10, 5)
- pair(-10, 6)
- pair(-10, 7)
- pair(-10, 8)
- pair(-10, 9)
- pair(-10, 11)
- pair(-10, 12)
- pair(-10, 13)
- pair(-10, 14)
- pair(-10, 15)
- pair(-10, 16)
- pair(-10, 17)
- pair(-10, 18)
- pair(-10, 19)
- pair(-10, 20)
- pair(-10, 21)
- pair(-10, 22)
- pair(-9, -9)
- pair(-9, -8)
- pair(-9, -7)
- pair(-9, -6)
- pair(-9, -5)
- pair(-9, -4)
- pair(-9, -3)
- pair(-9, -2)
- pair(-9, -1)
- pair(-9, 0)
- pair(-9, 1)
- pair(-9, 2)
- pair(-9, 3)
- pair(-9, 4)
- pair(-9, 5)
- pair(-9, 6)
- pair(-9, 7)
- pair(-9, 8)
- pair(-9, 10)
- pair(-9, 11)
- pair(-9, 12)
- pair(-9, 13)
- pair(-9, 14)
- pair(-9, 15)
- pair(-9, 16)
- pair(-9, 17)
- pair(-9, 18)
- pair(-9, 19)
- pair(-9, 20)
- pair(-9, 21)
- pair(-9, 22)
- pair(-8, -8)
- pair(-8, -7)
- pair(-8, -6)
- pair(-8, -5)
- pair(-8, -4)
- pair(-8, -3)
- pair(-8, -2)
- pair(-8, -1)
- pair(-8, 0)
- pair(-8, 1)
- pair(-8, 2)
- pair(-8, 3)
- pair(-8, 4)
- pair(-8, 5)
- pair(-8, 6)
- pair(-8, 7)
- pair(-8, 9)
- pair(-8, 10)
- pair(-8, 11)
- pair(-8, 12)
- pair(-8, 13)
- pair(-8, 14)
- pair(-8, 15)
- pair(-8, 16)
- pair(-8, 17)
- pair(-8, 18)
- pair(-8, 19)
- pair(-8, 20)
- pair(-8, 21)
- pair(-8, 22)
- pair(-7, -7)
- pair(-7, -6)
- pair(-7, -5)
- pair(-7, -4)
- pair(-7, -3)
- pair(-7, -2)
- pair(-7, -1)
- pair(-7, 0)
- pair(-7, 1)
- pair(-7, 2)
- pair(-7, 3)
- pair(-7, 4)
- pair(-7, 5)
- pair(-7, 6)
- pair(-7, 8)
- pair(-7, 9)
- pair(-7, 10)
- pair(-7, 11)
- pair(-7, 12)
- pair(-7, 13)
- pair(-7, 14)
- pair(-7, 15)
- pair(-7, 16)
- pair(-7, 17)
- pair(-7, 18)
- pair(-7, 19)
- pair(-7, 20)
- pair(-7, 21)
- pair(-7, 22)
- pair(-6, -6)
- pair(-6, -5)
- pair(-6, -4)
- pair(-6, -3)
- pair(-6, -2)
- pair(-6, -1)
- pair(-6, 0)
- pair(-6, 1)
- pair(-6, 2)
- pair(-6, 3)
- pair(-6, 4)
- pair(-6, 5)
- pair(-6, 7)
- pair(-6, 8)
- pair(-6, 9)
- pair(-6, 10)
- pair(-6, 11)
- pair(-6, 12)
- pair(-6, 13)
- pair(-6, 14)
- pair(-6, 15)
- pair(-6, 16)
- pair(-6, 17)
- pair(-6, 18)
- pair(-6, 19)
- pair(-6, 20)
- pair(-6, 21)
- pair(-6, 22)
- pair(-5, -5)
- pair(-5, -4)
- pair(-5, -3)
- pair(-5, -2)
- pair(-5, -1)
- pair(-5, 0)
- pair(-5, 1)
- pair(-5, 2)
- pair(-5, 3)
- pair(-5, 4)
- pair(-5, 6)
- pair(-5, 7)
- pair(-5, 8)
- pair(-5, 9)
- pair(-5, 10)
- pair(-5, 11)
- pair(-5, 12)
- pair(-5, 13)
- pair(-5, 14)
- pair(-5, 15)
- pair(-5, 16)
- pair(-5, 17)
- pair(-5, 18)
- pair(-5, 19)
- pair(-5, 20)
- pair(-5, 21)
- pair(-5, 22)
- pair(-4, -4)
- pair(-4, -3)
- pair(-4, -2)
- pair(-4, -1)
- pair(-4, 0)
- pair(-4, 1)
- pair(-4, 2)
- pair(-4, 3)
- pair(-4, 5)
- pair(-4, 6)
- pair(-4, 7)
- pair(-4, 8)
- pair(-4, 9)
- pair(-4, 10)
- pair(-4, 11)
- pair(-4, 12)
- pair(-4, 13)
- pair(-4, 14)
- pair(-4, 15)
- pair(-4, 16)
- pair(-4, 17)
- pair(-4, 18)
- pair(-4, 19)
- pair(-4, 20)
- pair(-4, 21)
- pair(-4, 22)
- pair(-3, -3)
- pair(-3, -2)
- pair(-3, -1)
- pair(-3, 0)
- pair(-3, 1)
- pair(-3, 2)
- pair(-3, 4)
- pair(-3, 5)
- pair(-3, 6)
- pair(-3, 7)
- pair(-3, 8)
- pair(-3, 9)
- pair(-3, 10)
- pair(-3, 11)
- pair(-3, 12)
- pair(-3, 13)
- pair(-3, 14)
- pair(-3, 15)
- pair(-3, 16)
- pair(-3, 17)
- pair(-3, 18)
- pair(-3, 19)
- pair(-3, 20)
- pair(-3, 21)
- pair(-3, 22)
- pair(-2, -2)
- pair(-2, -1)
- pair(-2, 0)
- pair(-2, 1)
- pair(-2, 3)
- pair(-2, 4)
- pair(-2, 5)
- pair(-2, 6)
- pair(-2, 7)
- pair(-2, 8)
- pair(-2, 9)
- pair(-2, 10)
- pair(-2, 11)
- pair(-2, 12)
- pair(-2, 13)
- pair(-2, 14)
- pair(-2, 15)
- pair(-2, 16)
- pair(-2, 17)
- pair(-2, 18)
- pair(-2, 19)
- pair(-2, 20)
- pair(-2, 21)
- pair(-2, 22)
- pair(-1, -1)
- pair(-1, 0)
- pair(-1, 2)
- pair(-1, 3)
- pair(-1, 4)
- pair(-1, 5)
- pair(-1, 6)
- pair(-1, 7)
- pair(-1, 8)
- pair(-1, 9)
- pair(-1, 10)
- pair(-1, 11)
- pair(-1, 12)
- pair(-1, 13)
- pair(-1, 14)
- pair(-1, 15)
- pair(-1, 16)
- pair(-1, 17)
- pair(-1, 18)
- pair(-1, 19)
- pair(-1, 20)
- pair(-1, 21)
- pair(-1, 22)
- pair(0, 1)
- pair(0, 2)
- pair(0, 3)
- pair(0, 4)
- pair(0, 5)
- pair(0, 6)
- pair(0, 7)
- pair(0, 8)
- pair(0, 9)
- pair(0, 10)
- pair(0, 11)
- pair(0, 12)
- pair(0, 13)
- pair(0, 14)
- pair(0, 15)
- pair(0, 16)
- pair(0, 17)
- pair(0, 18)
- pair(0, 19)
- pair(0, 20)
- pair(0, 21)
- pair(0, 22)
- pair(1, 1)
- pair(1, 2)
- pair(1, 3)
- pair(1, 4)
- pair(1, 5)
- pair(1, 6)
- pair(1, 7)
- pair(1, 8)
- pair(1, 9)
- pair(1, 10)
- pair(1, 11)
- pair(1, 12)
- pair(1, 13)
- pair(1, 14)
- pair(1, 15)
- pair(1, 16)
- pair(1, 17)
- pair(1, 18)
- pair(1, 19)
- pair(1, 20)
- pair(1, 21)
- pair(2, 2)
- pair(2, 3)
- pair(2, 4)
- pair(2, 5)
- pair(2, 6)
- pair(2, 7)
- pair(2, 8)
- pair(2, 9)
- pair(2, 10)
- pair(2, 11)
- pair(2, 12)
- pair(2, 13)
- pair(2, 14)
- pair(2, 15)
- pair(2, 16)
- pair(2, 17)
- pair(2, 18)
- pair(2, 19)
- pair(2, 20)
- pair(3, 3)
- pair(3, 4)
- pair(3, 5)
- pair(3, 6)
- pair(3, 7)
- pair(3, 8)
- pair(3, 9)
- pair(3, 10)
- pair(3, 11)
- pair(3, 12)
- pair(3, 13)
- pair(3, 14)
- pair(3, 15)
- pair(3, 16)
- pair(3, 17)
- pair(3, 18)
- pair(3, 19)
- pair(4, 4)
- pair(4, 5)
- pair(4, 6)
- pair(4, 7)
- pair(4, 8)
- pair(4, 9)
- pair(4, 10)
- pair(4, 11)
- pair(4, 12)
- pair(4, 13)
- pair(4, 14)
- pair(4, 15)
- pair(4, 16)
- pair(4, 17)
- pair(4, 18)
- pair(5, 5)
- pair(5, 6)
- pair(5, 7)
- pair(5, 8)
- pair(5, 9)
- pair(5, 10)
- pair(5, 11)
- pair(5, 12)
- pair(5, 13)
- pair(5, 14)
- pair(5, 15)
- pair(5, 16)
- pair(5, 17)
- pair(6, 6)
- pair(6, 7)
- pair(6, 8)
- pair(6, 9)
- pair(6, 10)
- pair(6, 11)
- pair(6, 12)
- pair(6, 13)
- pair(6, 14)
- pair(6, 15)
- pair(6, 16)
- pair(7, 7)
- pair(7, 8)
- pair(7, 9)
- pair(7, 10)
- pair(7, 11)
- pair(7, 12)
- pair(7, 13)
- pair(7, 14)
- pair(7, 15)
- pair(8, 8)
- pair(8, 9)
- pair(8, 10)
- pair(8, 11)
- pair(8, 12)
- pair(8, 13)
- pair(8, 14)
- pair(9, 9)
- pair(9, 10)
- pair(9, 11)
- pair(9, 12)
- pair(9, 13)
- pair(10, 10)
- pair(10, 11)
- pair(10, 12)
- pair(11, 11)

### value(?A)

- value(-22)
- value(-21)
- value(-20)
- value(-19)
- value(-18)
- value(-17)
- value(-16)
- value(-15)
- value(-14)
- value(-13)
- value(-12)
- value(-11)
- value(-10)
- value(-9)
- value(-8)
- value(-7)
- value(-6)
- value(-5)
- value(-4)
- value(-3)
- value(-2)
- value(-1)
- value(0)
- value(1)
- value(2)
- value(3)
- value(4)
- value(5)
- value(6)
- value(7)
- value(8)
- value(9)
- value(10)
- value(11)
- value(12)
- value(13)
- value(14)
- value(15)
- value(16)
- value(17)
- value(18)
- value(19)
- value(20)
- value(21)
- value(22)

### check 1 holds(?A, ?B, ?C)

- check 1 holds(-11, -9, 5)
- check 1 holds(-11, -4, 1)
- check 1 holds(-5, 9, 11)
- check 1 holds(-1, 4, 11)

### check 1 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(-11, -9, 5)
- question 1(-11, -4, 1)
- question 1(-5, 9, 11)
- question 1(-1, 4, 11)

### fruit(?D, ?E, ?F)

- fruit(-11, -9, 5)
- fruit(-11, -4, 1)
- fruit(-5, 9, 11)
- fruit(-1, 4, 11)

### pair(?G, ?H)

- pair(-22, 0)
- pair(-22, 1)
- pair(-22, 2)
- pair(-22, 3)
- pair(-22, 4)
- pair(-22, 5)
- pair(-22, 6)
- pair(-22, 7)
- pair(-22, 8)
- pair(-22, 9)
- pair(-22, 10)
- pair(-22, 11)
- pair(-22, 12)
- pair(-22, 13)
- pair(-22, 14)
- pair(-22, 15)
- pair(-22, 16)
- pair(-22, 17)
- pair(-22, 18)
- pair(-22, 19)
- pair(-22, 20)
- pair(-22, 21)
- pair(-21, -1)
- pair(-21, 0)
- pair(-21, 1)
- pair(-21, 2)
- pair(-21, 3)
- pair(-21, 4)
- pair(-21, 5)
- pair(-21, 6)
- pair(-21, 7)
- pair(-21, 8)
- pair(-21, 9)
- pair(-21, 10)
- pair(-21, 11)
- pair(-21, 12)
- pair(-21, 13)
- pair(-21, 14)
- pair(-21, 15)
- pair(-21, 16)
- pair(-21, 17)
- pair(-21, 18)
- pair(-21, 19)
- pair(-21, 20)
- pair(-21, 22)
- pair(-20, -2)
- pair(-20, -1)
- pair(-20, 0)
- pair(-20, 1)
- pair(-20, 2)
- pair(-20, 3)
- pair(-20, 4)
- pair(-20, 5)
- pair(-20, 6)
- pair(-20, 7)
- pair(-20, 8)
- pair(-20, 9)
- pair(-20, 10)
- pair(-20, 11)
- pair(-20, 12)
- pair(-20, 13)
- pair(-20, 14)
- pair(-20, 15)
- pair(-20, 16)
- pair(-20, 17)
- pair(-20, 18)
- pair(-20, 19)
- pair(-20, 21)
- pair(-20, 22)
- pair(-19, -3)
- pair(-19, -2)
- pair(-19, -1)
- pair(-19, 0)
- pair(-19, 1)
- pair(-19, 2)
- pair(-19, 3)
- pair(-19, 4)
- pair(-19, 5)
- pair(-19, 6)
- pair(-19, 7)
- pair(-19, 8)
- pair(-19, 9)
- pair(-19, 10)
- pair(-19, 11)
- pair(-19, 12)
- pair(-19, 13)
- pair(-19, 14)
- pair(-19, 15)
- pair(-19, 16)
- pair(-19, 17)
- pair(-19, 18)
- pair(-19, 20)
- pair(-19, 21)
- pair(-19, 22)
- pair(-18, -4)
- pair(-18, -3)
- pair(-18, -2)
- pair(-18, -1)
- pair(-18, 0)
- pair(-18, 1)
- pair(-18, 2)
- pair(-18, 3)
- pair(-18, 4)
- pair(-18, 5)
- pair(-18, 6)
- pair(-18, 7)
- pair(-18, 8)
- pair(-18, 9)
- pair(-18, 10)
- pair(-18, 11)
- pair(-18, 12)
- pair(-18, 13)
- pair(-18, 14)
- pair(-18, 15)
- pair(-18, 16)
- pair(-18, 17)
- pair(-18, 19)
- pair(-18, 20)
- pair(-18, 21)
- pair(-18, 22)
- pair(-17, -5)
- pair(-17, -4)
- pair(-17, -3)
- pair(-17, -2)
- pair(-17, -1)
- pair(-17, 0)
- pair(-17, 1)
- pair(-17, 2)
- pair(-17, 3)
- pair(-17, 4)
- pair(-17, 5)
- pair(-17, 6)
- pair(-17, 7)
- pair(-17, 8)
- pair(-17, 9)
- pair(-17, 10)
- pair(-17, 11)
- pair(-17, 12)
- pair(-17, 13)
- pair(-17, 14)
- pair(-17, 15)
- pair(-17, 16)
- pair(-17, 18)
- pair(-17, 19)
- pair(-17, 20)
- pair(-17, 21)
- pair(-17, 22)
- pair(-16, -6)
- pair(-16, -5)
- pair(-16, -4)
- pair(-16, -3)
- pair(-16, -2)
- pair(-16, -1)
- pair(-16, 0)
- pair(-16, 1)
- pair(-16, 2)
- pair(-16, 3)
- pair(-16, 4)
- pair(-16, 5)
- pair(-16, 6)
- pair(-16, 7)
- pair(-16, 8)
- pair(-16, 9)
- pair(-16, 10)
- pair(-16, 11)
- pair(-16, 12)
- pair(-16, 13)
- pair(-16, 14)
- pair(-16, 15)
- pair(-16, 17)
- pair(-16, 18)
- pair(-16, 19)
- pair(-16, 20)
- pair(-16, 21)
- pair(-16, 22)
- pair(-15, -7)
- pair(-15, -6)
- pair(-15, -5)
- pair(-15, -4)
- pair(-15, -3)
- pair(-15, -2)
- pair(-15, -1)
- pair(-15, 0)
- pair(-15, 1)
- pair(-15, 2)
- pair(-15, 3)
- pair(-15, 4)
- pair(-15, 5)
- pair(-15, 6)
- pair(-15, 7)
- pair(-15, 8)
- pair(-15, 9)
- pair(-15, 10)
- pair(-15, 11)
- pair(-15, 12)
- pair(-15, 13)
- pair(-15, 14)
- pair(-15, 16)
- pair(-15, 17)
- pair(-15, 18)
- pair(-15, 19)
- pair(-15, 20)
- pair(-15, 21)
- pair(-15, 22)
- pair(-14, -8)
- pair(-14, -7)
- pair(-14, -6)
- pair(-14, -5)
- pair(-14, -4)
- pair(-14, -3)
- pair(-14, -2)
- pair(-14, -1)
- pair(-14, 0)
- pair(-14, 1)
- pair(-14, 2)
- pair(-14, 3)
- pair(-14, 4)
- pair(-14, 5)
- pair(-14, 6)
- pair(-14, 7)
- pair(-14, 8)
- pair(-14, 9)
- pair(-14, 10)
- pair(-14, 11)
- pair(-14, 12)
- pair(-14, 13)
- pair(-14, 15)
- pair(-14, 16)
- pair(-14, 17)
- pair(-14, 18)
- pair(-14, 19)
- pair(-14, 20)
- pair(-14, 21)
- pair(-14, 22)
- pair(-13, -9)
- pair(-13, -8)
- pair(-13, -7)
- pair(-13, -6)
- pair(-13, -5)
- pair(-13, -4)
- pair(-13, -3)
- pair(-13, -2)
- pair(-13, -1)
- pair(-13, 0)
- pair(-13, 1)
- pair(-13, 2)
- pair(-13, 3)
- pair(-13, 4)
- pair(-13, 5)
- pair(-13, 6)
- pair(-13, 7)
- pair(-13, 8)
- pair(-13, 9)
- pair(-13, 10)
- pair(-13, 11)
- pair(-13, 12)
- pair(-13, 14)
- pair(-13, 15)
- pair(-13, 16)
- pair(-13, 17)
- pair(-13, 18)
- pair(-13, 19)
- pair(-13, 20)
- pair(-13, 21)
- pair(-13, 22)
- pair(-12, -10)
- pair(-12, -9)
- pair(-12, -8)
- pair(-12, -7)
- pair(-12, -6)
- pair(-12, -5)
- pair(-12, -4)
- pair(-12, -3)
- pair(-12, -2)
- pair(-12, -1)
- pair(-12, 0)
- pair(-12, 1)
- pair(-12, 2)
- pair(-12, 3)
- pair(-12, 4)
- pair(-12, 5)
- pair(-12, 6)
- pair(-12, 7)
- pair(-12, 8)
- pair(-12, 9)
- pair(-12, 10)
- pair(-12, 11)
- pair(-12, 13)
- pair(-12, 14)
- pair(-12, 15)
- pair(-12, 16)
- pair(-12, 17)
- pair(-12, 18)
- pair(-12, 19)
- pair(-12, 20)
- pair(-12, 21)
- pair(-12, 22)
- pair(-11, -11)
- pair(-11, -10)
- pair(-11, -9)
- pair(-11, -8)
- pair(-11, -7)
- pair(-11, -6)
- pair(-11, -5)
- pair(-11, -4)
- pair(-11, -3)
- pair(-11, -2)
- pair(-11, -1)
- pair(-11, 0)
- pair(-11, 1)
- pair(-11, 2)
- pair(-11, 3)
- pair(-11, 4)
- pair(-11, 5)
- pair(-11, 6)
- pair(-11, 7)
- pair(-11, 8)
- pair(-11, 9)
- pair(-11, 10)
- pair(-11, 12)
- pair(-11, 13)
- pair(-11, 14)
- pair(-11, 15)
- pair(-11, 16)
- pair(-11, 17)
- pair(-11, 18)
- pair(-11, 19)
- pair(-11, 20)
- pair(-11, 21)
- pair(-11, 22)
- pair(-10, -10)
- pair(-10, -9)
- pair(-10, -8)
- pair(-10, -7)
- pair(-10, -6)
- pair(-10, -5)
- pair(-10, -4)
- pair(-10, -3)
- pair(-10, -2)
- pair(-10, -1)
- pair(-10, 0)
- pair(-10, 1)
- pair(-10, 2)
- pair(-10, 3)
- pair(-10, 4)
- pair(-10, 5)
- pair(-10, 6)
- pair(-10, 7)
- pair(-10, 8)
- pair(-10, 9)
- pair(-10, 11)
- pair(-10, 12)
- pair(-10, 13)
- pair(-10, 14)
- pair(-10, 15)
- pair(-10, 16)
- pair(-10, 17)
- pair(-10, 18)
- pair(-10, 19)
- pair(-10, 20)
- pair(-10, 21)
- pair(-10, 22)
- pair(-9, -9)
- pair(-9, -8)
- pair(-9, -7)
- pair(-9, -6)
- pair(-9, -5)
- pair(-9, -4)
- pair(-9, -3)
- pair(-9, -2)
- pair(-9, -1)
- pair(-9, 0)
- pair(-9, 1)
- pair(-9, 2)
- pair(-9, 3)
- pair(-9, 4)
- pair(-9, 5)
- pair(-9, 6)
- pair(-9, 7)
- pair(-9, 8)
- pair(-9, 10)
- pair(-9, 11)
- pair(-9, 12)
- pair(-9, 13)
- pair(-9, 14)
- pair(-9, 15)
- pair(-9, 16)
- pair(-9, 17)
- pair(-9, 18)
- pair(-9, 19)
- pair(-9, 20)
- pair(-9, 21)
- pair(-9, 22)
- pair(-8, -8)
- pair(-8, -7)
- pair(-8, -6)
- pair(-8, -5)
- pair(-8, -4)
- pair(-8, -3)
- pair(-8, -2)
- pair(-8, -1)
- pair(-8, 0)
- pair(-8, 1)
- pair(-8, 2)
- pair(-8, 3)
- pair(-8, 4)
- pair(-8, 5)
- pair(-8, 6)
- pair(-8, 7)
- pair(-8, 9)
- pair(-8, 10)
- pair(-8, 11)
- pair(-8, 12)
- pair(-8, 13)
- pair(-8, 14)
- pair(-8, 15)
- pair(-8, 16)
- pair(-8, 17)
- pair(-8, 18)
- pair(-8, 19)
- pair(-8, 20)
- pair(-8, 21)
- pair(-8, 22)
- pair(-7, -7)
- pair(-7, -6)
- pair(-7, -5)
- pair(-7, -4)
- pair(-7, -3)
- pair(-7, -2)
- pair(-7, -1)
- pair(-7, 0)
- pair(-7, 1)
- pair(-7, 2)
- pair(-7, 3)
- pair(-7, 4)
- pair(-7, 5)
- pair(-7, 6)
- pair(-7, 8)
- pair(-7, 9)
- pair(-7, 10)
- pair(-7, 11)
- pair(-7, 12)
- pair(-7, 13)
- pair(-7, 14)
- pair(-7, 15)
- pair(-7, 16)
- pair(-7, 17)
- pair(-7, 18)
- pair(-7, 19)
- pair(-7, 20)
- pair(-7, 21)
- pair(-7, 22)
- pair(-6, -6)
- pair(-6, -5)
- pair(-6, -4)
- pair(-6, -3)
- pair(-6, -2)
- pair(-6, -1)
- pair(-6, 0)
- pair(-6, 1)
- pair(-6, 2)
- pair(-6, 3)
- pair(-6, 4)
- pair(-6, 5)
- pair(-6, 7)
- pair(-6, 8)
- pair(-6, 9)
- pair(-6, 10)
- pair(-6, 11)
- pair(-6, 12)
- pair(-6, 13)
- pair(-6, 14)
- pair(-6, 15)
- pair(-6, 16)
- pair(-6, 17)
- pair(-6, 18)
- pair(-6, 19)
- pair(-6, 20)
- pair(-6, 21)
- pair(-6, 22)
- pair(-5, -5)
- pair(-5, -4)
- pair(-5, -3)
- pair(-5, -2)
- pair(-5, -1)
- pair(-5, 0)
- pair(-5, 1)
- pair(-5, 2)
- pair(-5, 3)
- pair(-5, 4)
- pair(-5, 6)
- pair(-5, 7)
- pair(-5, 8)
- pair(-5, 9)
- pair(-5, 10)
- pair(-5, 11)
- pair(-5, 12)
- pair(-5, 13)
- pair(-5, 14)
- pair(-5, 15)
- pair(-5, 16)
- pair(-5, 17)
- pair(-5, 18)
- pair(-5, 19)
- pair(-5, 20)
- pair(-5, 21)
- pair(-5, 22)
- pair(-4, -4)
- pair(-4, -3)
- pair(-4, -2)
- pair(-4, -1)
- pair(-4, 0)
- pair(-4, 1)
- pair(-4, 2)
- pair(-4, 3)
- pair(-4, 5)
- pair(-4, 6)
- pair(-4, 7)
- pair(-4, 8)
- pair(-4, 9)
- pair(-4, 10)
- pair(-4, 11)
- pair(-4, 12)
- pair(-4, 13)
- pair(-4, 14)
- pair(-4, 15)
- pair(-4, 16)
- pair(-4, 17)
- pair(-4, 18)
- pair(-4, 19)
- pair(-4, 20)
- pair(-4, 21)
- pair(-4, 22)
- pair(-3, -3)
- pair(-3, -2)
- pair(-3, -1)
- pair(-3, 0)
- pair(-3, 1)
- pair(-3, 2)
- pair(-3, 4)
- pair(-3, 5)
- pair(-3, 6)
- pair(-3, 7)
- pair(-3, 8)
- pair(-3, 9)
- pair(-3, 10)
- pair(-3, 11)
- pair(-3, 12)
- pair(-3, 13)
- pair(-3, 14)
- pair(-3, 15)
- pair(-3, 16)
- pair(-3, 17)
- pair(-3, 18)
- pair(-3, 19)
- pair(-3, 20)
- pair(-3, 21)
- pair(-3, 22)
- pair(-2, -2)
- pair(-2, -1)
- pair(-2, 0)
- pair(-2, 1)
- pair(-2, 3)
- pair(-2, 4)
- pair(-2, 5)
- pair(-2, 6)
- pair(-2, 7)
- pair(-2, 8)
- pair(-2, 9)
- pair(-2, 10)
- pair(-2, 11)
- pair(-2, 12)
- pair(-2, 13)
- pair(-2, 14)
- pair(-2, 15)
- pair(-2, 16)
- pair(-2, 17)
- pair(-2, 18)
- pair(-2, 19)
- pair(-2, 20)
- pair(-2, 21)
- pair(-2, 22)
- pair(-1, -1)
- pair(-1, 0)
- pair(-1, 2)
- pair(-1, 3)
- pair(-1, 4)
- pair(-1, 5)
- pair(-1, 6)
- pair(-1, 7)
- pair(-1, 8)
- pair(-1, 9)
- pair(-1, 10)
- pair(-1, 11)
- pair(-1, 12)
- pair(-1, 13)
- pair(-1, 14)
- pair(-1, 15)
- pair(-1, 16)
- pair(-1, 17)
- pair(-1, 18)
- pair(-1, 19)
- pair(-1, 20)
- pair(-1, 21)
- pair(-1, 22)
- pair(0, 1)
- pair(0, 2)
- pair(0, 3)
- pair(0, 4)
- pair(0, 5)
- pair(0, 6)
- pair(0, 7)
- pair(0, 8)
- pair(0, 9)
- pair(0, 10)
- pair(0, 11)
- pair(0, 12)
- pair(0, 13)
- pair(0, 14)
- pair(0, 15)
- pair(0, 16)
- pair(0, 17)
- pair(0, 18)
- pair(0, 19)
- pair(0, 20)
- pair(0, 21)
- pair(0, 22)
- pair(1, 1)
- pair(1, 2)
- pair(1, 3)
- pair(1, 4)
- pair(1, 5)
- pair(1, 6)
- pair(1, 7)
- pair(1, 8)
- pair(1, 9)
- pair(1, 10)
- pair(1, 11)
- pair(1, 12)
- pair(1, 13)
- pair(1, 14)
- pair(1, 15)
- pair(1, 16)
- pair(1, 17)
- pair(1, 18)
- pair(1, 19)
- pair(1, 20)
- pair(1, 21)
- pair(2, 2)
- pair(2, 3)
- pair(2, 4)
- pair(2, 5)
- pair(2, 6)
- pair(2, 7)
- pair(2, 8)
- pair(2, 9)
- pair(2, 10)
- pair(2, 11)
- pair(2, 12)
- pair(2, 13)
- pair(2, 14)
- pair(2, 15)
- pair(2, 16)
- pair(2, 17)
- pair(2, 18)
- pair(2, 19)
- pair(2, 20)
- pair(3, 3)
- pair(3, 4)
- pair(3, 5)
- pair(3, 6)
- pair(3, 7)
- pair(3, 8)
- pair(3, 9)
- pair(3, 10)
- pair(3, 11)
- pair(3, 12)
- pair(3, 13)
- pair(3, 14)
- pair(3, 15)
- pair(3, 16)
- pair(3, 17)
- pair(3, 18)
- pair(3, 19)
- pair(4, 4)
- pair(4, 5)
- pair(4, 6)
- pair(4, 7)
- pair(4, 8)
- pair(4, 9)
- pair(4, 10)
- pair(4, 11)
- pair(4, 12)
- pair(4, 13)
- pair(4, 14)
- pair(4, 15)
- pair(4, 16)
- pair(4, 17)
- pair(4, 18)
- pair(5, 5)
- pair(5, 6)
- pair(5, 7)
- pair(5, 8)
- pair(5, 9)
- pair(5, 10)
- pair(5, 11)
- pair(5, 12)
- pair(5, 13)
- pair(5, 14)
- pair(5, 15)
- pair(5, 16)
- pair(5, 17)
- pair(6, 6)
- pair(6, 7)
- pair(6, 8)
- pair(6, 9)
- pair(6, 10)
- pair(6, 11)
- pair(6, 12)
- pair(6, 13)
- pair(6, 14)
- pair(6, 15)
- pair(6, 16)
- pair(7, 7)
- pair(7, 8)
- pair(7, 9)
- pair(7, 10)
- pair(7, 11)
- pair(7, 12)
- pair(7, 13)
- pair(7, 14)
- pair(7, 15)
- pair(8, 8)
- pair(8, 9)
- pair(8, 10)
- pair(8, 11)
- pair(8, 12)
- pair(8, 13)
- pair(8, 14)
- pair(9, 9)
- pair(9, 10)
- pair(9, 11)
- pair(9, 12)
- pair(9, 13)
- pair(10, 10)
- pair(10, 11)
- pair(10, 12)
- pair(11, 11)

### pair(0, ?I)

- pair(0, 1)
- pair(0, 2)
- pair(0, 3)
- pair(0, 4)
- pair(0, 5)
- pair(0, 6)
- pair(0, 7)
- pair(0, 8)
- pair(0, 9)
- pair(0, 10)
- pair(0, 11)
- pair(0, 12)
- pair(0, 13)
- pair(0, 14)
- pair(0, 15)
- pair(0, 16)
- pair(0, 17)
- pair(0, 18)
- pair(0, 19)
- pair(0, 20)
- pair(0, 21)
- pair(0, 22)

### pair(-22, 1)

Yes.

### pair(-22, 2)

Yes.

### pair(-22, 3)

Yes.

### pair(-22, 4)

Yes.

### pair(-22, 5)

Yes.

### pair(-22, 6)

Yes.

### pair(-22, 7)

Yes.

### pair(-22, 8)

Yes.

### pair(-22, 9)

Yes.

### pair(-22, 10)

Yes.

### pair(-22, 11)

Yes.

### pair(-22, 12)

Yes.

### pair(-22, 13)

Yes.

### pair(-22, 14)

Yes.

### pair(-22, 15)

Yes.

### pair(-22, 16)

Yes.

### pair(-22, 17)

Yes.

### pair(-22, 18)

Yes.

### pair(-22, 19)

Yes.

### pair(-22, 20)

Yes.

### pair(-22, 21)

Yes.

### pair(-22, 22)

No.

### pair(1, ?I)

- pair(1, 1)
- pair(1, 2)
- pair(1, 3)
- pair(1, 4)
- pair(1, 5)
- pair(1, 6)
- pair(1, 7)
- pair(1, 8)
- pair(1, 9)
- pair(1, 10)
- pair(1, 11)
- pair(1, 12)
- pair(1, 13)
- pair(1, 14)
- pair(1, 15)
- pair(1, 16)
- pair(1, 17)
- pair(1, 18)
- pair(1, 19)
- pair(1, 20)
- pair(1, 21)

### pair(2, ?I)

- pair(2, 2)
- pair(2, 3)
- pair(2, 4)
- pair(2, 5)
- pair(2, 6)
- pair(2, 7)
- pair(2, 8)
- pair(2, 9)
- pair(2, 10)
- pair(2, 11)
- pair(2, 12)
- pair(2, 13)
- pair(2, 14)
- pair(2, 15)
- pair(2, 16)
- pair(2, 17)
- pair(2, 18)
- pair(2, 19)
- pair(2, 20)

### pair(3, ?I)

- pair(3, 3)
- pair(3, 4)
- pair(3, 5)
- pair(3, 6)
- pair(3, 7)
- pair(3, 8)
- pair(3, 9)
- pair(3, 10)
- pair(3, 11)
- pair(3, 12)
- pair(3, 13)
- pair(3, 14)
- pair(3, 15)
- pair(3, 16)
- pair(3, 17)
- pair(3, 18)
- pair(3, 19)

### pair(4, ?I)

- pair(4, 4)
- pair(4, 5)
- pair(4, 6)
- pair(4, 7)
- pair(4, 8)
- pair(4, 9)
- pair(4, 10)
- pair(4, 11)
- pair(4, 12)
- pair(4, 13)
- pair(4, 14)
- pair(4, 15)
- pair(4, 16)
- pair(4, 17)
- pair(4, 18)

### pair(5, ?I)

- pair(5, 5)
- pair(5, 6)
- pair(5, 7)
- pair(5, 8)
- pair(5, 9)
- pair(5, 10)
- pair(5, 11)
- pair(5, 12)
- pair(5, 13)
- pair(5, 14)
- pair(5, 15)
- pair(5, 16)
- pair(5, 17)

### pair(6, ?I)

- pair(6, 6)
- pair(6, 7)
- pair(6, 8)
- pair(6, 9)
- pair(6, 10)
- pair(6, 11)
- pair(6, 12)
- pair(6, 13)
- pair(6, 14)
- pair(6, 15)
- pair(6, 16)

### pair(7, ?I)

- pair(7, 7)
- pair(7, 8)
- pair(7, 9)
- pair(7, 10)
- pair(7, 11)
- pair(7, 12)
- pair(7, 13)
- pair(7, 14)
- pair(7, 15)

### pair(8, ?I)

- pair(8, 8)
- pair(8, 9)
- pair(8, 10)
- pair(8, 11)
- pair(8, 12)
- pair(8, 13)
- pair(8, 14)

### pair(9, ?I)

- pair(9, 9)
- pair(9, 10)
- pair(9, 11)
- pair(9, 12)
- pair(9, 13)

### pair(10, ?I)

- pair(10, 10)
- pair(10, 11)
- pair(10, 12)

### pair(11, ?I)

- pair(11, 11)

### pair(12, ?I)

No answers.

### pair(13, ?I)

No answers.

### pair(14, ?I)

No answers.

### pair(15, ?I)

No answers.

### pair(16, ?I)

No answers.

### pair(17, ?I)

No answers.

### pair(18, ?I)

No answers.

### pair(19, ?I)

No answers.

### pair(20, ?I)

No answers.

### pair(21, ?I)

No answers.

### pair(-1, ?I)

- pair(-1, -1)
- pair(-1, 0)
- pair(-1, 2)
- pair(-1, 3)
- pair(-1, 4)
- pair(-1, 5)
- pair(-1, 6)
- pair(-1, 7)
- pair(-1, 8)
- pair(-1, 9)
- pair(-1, 10)
- pair(-1, 11)
- pair(-1, 12)
- pair(-1, 13)
- pair(-1, 14)
- pair(-1, 15)
- pair(-1, 16)
- pair(-1, 17)
- pair(-1, 18)
- pair(-1, 19)
- pair(-1, 20)
- pair(-1, 21)
- pair(-1, 22)

### pair(-21, -1)

Yes.

### pair(-21, 0)

Yes.

### pair(-21, 2)

Yes.

### pair(-21, 3)

Yes.

### pair(-21, 4)

Yes.

### pair(-21, 5)

Yes.

### pair(-21, 6)

Yes.

### pair(-21, 7)

Yes.

### pair(-21, 8)

Yes.

### pair(-21, 9)

Yes.

### pair(-21, 10)

Yes.

### pair(-21, 11)

Yes.

### pair(-21, 12)

Yes.

### pair(-21, 13)

Yes.

### pair(-21, 14)

Yes.

### pair(-21, 15)

Yes.

### pair(-21, 16)

Yes.

### pair(-21, 17)

Yes.

### pair(-21, 18)

Yes.

### pair(-21, 19)

Yes.

### pair(-21, 20)

Yes.

### pair(-21, 21)

No.

### pair(-21, 22)

Yes.

### pair(-21, 1)

Yes.

### pair(22, ?I)

No answers.

### pair(-2, ?I)

- pair(-2, -2)
- pair(-2, -1)
- pair(-2, 0)
- pair(-2, 1)
- pair(-2, 3)
- pair(-2, 4)
- pair(-2, 5)
- pair(-2, 6)
- pair(-2, 7)
- pair(-2, 8)
- pair(-2, 9)
- pair(-2, 10)
- pair(-2, 11)
- pair(-2, 12)
- pair(-2, 13)
- pair(-2, 14)
- pair(-2, 15)
- pair(-2, 16)
- pair(-2, 17)
- pair(-2, 18)
- pair(-2, 19)
- pair(-2, 20)
- pair(-2, 21)
- pair(-2, 22)

### pair(-20, -2)

Yes.

### pair(-20, -1)

Yes.

### pair(-20, 0)

Yes.

### pair(-20, 1)

Yes.

### pair(-20, 3)

Yes.

### pair(-20, 4)

Yes.

### pair(-20, 5)

Yes.

### pair(-20, 6)

Yes.

### pair(-20, 7)

Yes.

### pair(-20, 8)

Yes.

### pair(-20, 9)

Yes.

### pair(-20, 10)

Yes.

### pair(-20, 11)

Yes.

### pair(-20, 12)

Yes.

### pair(-20, 13)

Yes.

### pair(-20, 14)

Yes.

### pair(-20, 15)

Yes.

### pair(-20, 16)

Yes.

### pair(-20, 17)

Yes.

### pair(-20, 18)

Yes.

### pair(-20, 19)

Yes.

### pair(-20, 20)

No.

### pair(-20, 21)

Yes.

### pair(-20, 22)

Yes.

### pair(-20, 2)

Yes.

### pair(-3, ?I)

- pair(-3, -3)
- pair(-3, -2)
- pair(-3, -1)
- pair(-3, 0)
- pair(-3, 1)
- pair(-3, 2)
- pair(-3, 4)
- pair(-3, 5)
- pair(-3, 6)
- pair(-3, 7)
- pair(-3, 8)
- pair(-3, 9)
- pair(-3, 10)
- pair(-3, 11)
- pair(-3, 12)
- pair(-3, 13)
- pair(-3, 14)
- pair(-3, 15)
- pair(-3, 16)
- pair(-3, 17)
- pair(-3, 18)
- pair(-3, 19)
- pair(-3, 20)
- pair(-3, 21)
- pair(-3, 22)

### pair(-19, -3)

Yes.

### pair(-19, -2)

Yes.

### pair(-19, -1)

Yes.

### pair(-19, 0)

Yes.

### pair(-19, 1)

Yes.

### pair(-19, 2)

Yes.

### pair(-19, 4)

Yes.

### pair(-19, 5)

Yes.

### pair(-19, 6)

Yes.

### pair(-19, 7)

Yes.

### pair(-19, 8)

Yes.

### pair(-19, 9)

Yes.

### pair(-19, 10)

Yes.

### pair(-19, 11)

Yes.

### pair(-19, 12)

Yes.

### pair(-19, 13)

Yes.

### pair(-19, 14)

Yes.

### pair(-19, 15)

Yes.

### pair(-19, 16)

Yes.

### pair(-19, 17)

Yes.

### pair(-19, 18)

Yes.

### pair(-19, 19)

No.

### pair(-19, 20)

Yes.

### pair(-19, 21)

Yes.

### pair(-19, 22)

Yes.

### pair(-19, 3)

Yes.

### pair(-4, ?I)

- pair(-4, -4)
- pair(-4, -3)
- pair(-4, -2)
- pair(-4, -1)
- pair(-4, 0)
- pair(-4, 1)
- pair(-4, 2)
- pair(-4, 3)
- pair(-4, 5)
- pair(-4, 6)
- pair(-4, 7)
- pair(-4, 8)
- pair(-4, 9)
- pair(-4, 10)
- pair(-4, 11)
- pair(-4, 12)
- pair(-4, 13)
- pair(-4, 14)
- pair(-4, 15)
- pair(-4, 16)
- pair(-4, 17)
- pair(-4, 18)
- pair(-4, 19)
- pair(-4, 20)
- pair(-4, 21)
- pair(-4, 22)

### pair(-18, -4)

Yes.

### pair(-18, -3)

Yes.

### pair(-18, -2)

Yes.

### pair(-18, -1)

Yes.

### pair(-18, 0)

Yes.

### pair(-18, 1)

Yes.

### pair(-18, 2)

Yes.

### pair(-18, 3)

Yes.

### pair(-18, 5)

Yes.

### pair(-18, 6)

Yes.

### pair(-18, 7)

Yes.

### pair(-18, 8)

Yes.

### pair(-18, 9)

Yes.

### pair(-18, 10)

Yes.

### pair(-18, 11)

Yes.

### pair(-18, 12)

Yes.

### pair(-18, 13)

Yes.

### pair(-18, 14)

Yes.

### pair(-18, 15)

Yes.

### pair(-18, 16)

Yes.

### pair(-18, 17)

Yes.

### pair(-18, 18)

No.

### pair(-18, 19)

Yes.

### pair(-18, 20)

Yes.

### pair(-18, 21)

Yes.

### pair(-18, 22)

Yes.

### pair(-18, 4)

Yes.

### pair(-5, ?I)

- pair(-5, -5)
- pair(-5, -4)
- pair(-5, -3)
- pair(-5, -2)
- pair(-5, -1)
- pair(-5, 0)
- pair(-5, 1)
- pair(-5, 2)
- pair(-5, 3)
- pair(-5, 4)
- pair(-5, 6)
- pair(-5, 7)
- pair(-5, 8)
- pair(-5, 9)
- pair(-5, 10)
- pair(-5, 11)
- pair(-5, 12)
- pair(-5, 13)
- pair(-5, 14)
- pair(-5, 15)
- pair(-5, 16)
- pair(-5, 17)
- pair(-5, 18)
- pair(-5, 19)
- pair(-5, 20)
- pair(-5, 21)
- pair(-5, 22)

### pair(-17, -5)

Yes.

### pair(-17, -4)

Yes.

### pair(-17, -3)

Yes.

### pair(-17, -2)

Yes.

### pair(-17, -1)

Yes.

### pair(-17, 0)

Yes.

### pair(-17, 1)

Yes.

### pair(-17, 2)

Yes.

### pair(-17, 3)

Yes.

### pair(-17, 4)

Yes.

### pair(-17, 6)

Yes.

### pair(-17, 7)

Yes.

### pair(-17, 8)

Yes.

### pair(-17, 9)

Yes.

### pair(-17, 10)

Yes.

### pair(-17, 11)

Yes.

### pair(-17, 12)

Yes.

### pair(-17, 13)

Yes.

### pair(-17, 14)

Yes.

### pair(-17, 15)

Yes.

### pair(-17, 16)

Yes.

### pair(-17, 17)

No.

### pair(-17, 18)

Yes.

### pair(-17, 19)

Yes.

### pair(-17, 20)

Yes.

### pair(-17, 21)

Yes.

### pair(-17, 22)

Yes.

### pair(-17, 5)

Yes.

### pair(-6, ?I)

- pair(-6, -6)
- pair(-6, -5)
- pair(-6, -4)
- pair(-6, -3)
- pair(-6, -2)
- pair(-6, -1)
- pair(-6, 0)
- pair(-6, 1)
- pair(-6, 2)
- pair(-6, 3)
- pair(-6, 4)
- pair(-6, 5)
- pair(-6, 7)
- pair(-6, 8)
- pair(-6, 9)
- pair(-6, 10)
- pair(-6, 11)
- pair(-6, 12)
- pair(-6, 13)
- pair(-6, 14)
- pair(-6, 15)
- pair(-6, 16)
- pair(-6, 17)
- pair(-6, 18)
- pair(-6, 19)
- pair(-6, 20)
- pair(-6, 21)
- pair(-6, 22)

### pair(-16, -6)

Yes.

### pair(-16, -5)

Yes.

### pair(-16, -4)

Yes.

### pair(-16, -3)

Yes.

### pair(-16, -2)

Yes.

### pair(-16, -1)

Yes.

### pair(-16, 0)

Yes.

### pair(-16, 1)

Yes.

### pair(-16, 2)

Yes.

### pair(-16, 3)

Yes.

### pair(-16, 4)

Yes.

### pair(-16, 5)

Yes.

### pair(-16, 7)

Yes.

### pair(-16, 8)

Yes.

### pair(-16, 9)

Yes.

### pair(-16, 10)

Yes.

### pair(-16, 11)

Yes.

### pair(-16, 12)

Yes.

### pair(-16, 13)

Yes.

### pair(-16, 14)

Yes.

### pair(-16, 15)

Yes.

### pair(-16, 16)

No.

### pair(-16, 17)

Yes.

### pair(-16, 18)

Yes.

### pair(-16, 19)

Yes.

### pair(-16, 20)

Yes.

### pair(-16, 21)

Yes.

### pair(-16, 22)

Yes.

### pair(-16, 6)

Yes.

### pair(-7, ?I)

- pair(-7, -7)
- pair(-7, -6)
- pair(-7, -5)
- pair(-7, -4)
- pair(-7, -3)
- pair(-7, -2)
- pair(-7, -1)
- pair(-7, 0)
- pair(-7, 1)
- pair(-7, 2)
- pair(-7, 3)
- pair(-7, 4)
- pair(-7, 5)
- pair(-7, 6)
- pair(-7, 8)
- pair(-7, 9)
- pair(-7, 10)
- pair(-7, 11)
- pair(-7, 12)
- pair(-7, 13)
- pair(-7, 14)
- pair(-7, 15)
- pair(-7, 16)
- pair(-7, 17)
- pair(-7, 18)
- pair(-7, 19)
- pair(-7, 20)
- pair(-7, 21)
- pair(-7, 22)

### pair(-15, -7)

Yes.

### pair(-15, -6)

Yes.

### pair(-15, -5)

Yes.

### pair(-15, -4)

Yes.

### pair(-15, -3)

Yes.

### pair(-15, -2)

Yes.

### pair(-15, -1)

Yes.

### pair(-15, 0)

Yes.

### pair(-15, 1)

Yes.

### pair(-15, 2)

Yes.

### pair(-15, 3)

Yes.

### pair(-15, 4)

Yes.

### pair(-15, 5)

Yes.

### pair(-15, 6)

Yes.

### pair(-15, 8)

Yes.

### pair(-15, 9)

Yes.

### pair(-15, 10)

Yes.

### pair(-15, 11)

Yes.

### pair(-15, 12)

Yes.

### pair(-15, 13)

Yes.

### pair(-15, 14)

Yes.

### pair(-15, 15)

No.

### pair(-15, 16)

Yes.

### pair(-15, 17)

Yes.

### pair(-15, 18)

Yes.

### pair(-15, 19)

Yes.

### pair(-15, 20)

Yes.

### pair(-15, 21)

Yes.

### pair(-15, 22)

Yes.

### pair(-15, 7)

Yes.

### pair(-8, ?I)

- pair(-8, -8)
- pair(-8, -7)
- pair(-8, -6)
- pair(-8, -5)
- pair(-8, -4)
- pair(-8, -3)
- pair(-8, -2)
- pair(-8, -1)
- pair(-8, 0)
- pair(-8, 1)
- pair(-8, 2)
- pair(-8, 3)
- pair(-8, 4)
- pair(-8, 5)
- pair(-8, 6)
- pair(-8, 7)
- pair(-8, 9)
- pair(-8, 10)
- pair(-8, 11)
- pair(-8, 12)
- pair(-8, 13)
- pair(-8, 14)
- pair(-8, 15)
- pair(-8, 16)
- pair(-8, 17)
- pair(-8, 18)
- pair(-8, 19)
- pair(-8, 20)
- pair(-8, 21)
- pair(-8, 22)

### pair(-14, -8)

Yes.

### pair(-14, -7)

Yes.

### pair(-14, -6)

Yes.

### pair(-14, -5)

Yes.

### pair(-14, -4)

Yes.

### pair(-14, -3)

Yes.

### pair(-14, -2)

Yes.

### pair(-14, -1)

Yes.

### pair(-14, 0)

Yes.

### pair(-14, 1)

Yes.

### pair(-14, 2)

Yes.

### pair(-14, 3)

Yes.

### pair(-14, 4)

Yes.

### pair(-14, 5)

Yes.

### pair(-14, 6)

Yes.

### pair(-14, 7)

Yes.

### pair(-14, 9)

Yes.

### pair(-14, 10)

Yes.

### pair(-14, 11)

Yes.

### pair(-14, 12)

Yes.

### pair(-14, 13)

Yes.

### pair(-14, 14)

No.

### pair(-14, 15)

Yes.

### pair(-14, 16)

Yes.

### pair(-14, 17)

Yes.

### pair(-14, 18)

Yes.

### pair(-14, 19)

Yes.

### pair(-14, 20)

Yes.

### pair(-14, 21)

Yes.

### pair(-14, 22)

Yes.

### pair(-14, 8)

Yes.

### pair(-9, ?I)

- pair(-9, -9)
- pair(-9, -8)
- pair(-9, -7)
- pair(-9, -6)
- pair(-9, -5)
- pair(-9, -4)
- pair(-9, -3)
- pair(-9, -2)
- pair(-9, -1)
- pair(-9, 0)
- pair(-9, 1)
- pair(-9, 2)
- pair(-9, 3)
- pair(-9, 4)
- pair(-9, 5)
- pair(-9, 6)
- pair(-9, 7)
- pair(-9, 8)
- pair(-9, 10)
- pair(-9, 11)
- pair(-9, 12)
- pair(-9, 13)
- pair(-9, 14)
- pair(-9, 15)
- pair(-9, 16)
- pair(-9, 17)
- pair(-9, 18)
- pair(-9, 19)
- pair(-9, 20)
- pair(-9, 21)
- pair(-9, 22)

### pair(-13, -9)

Yes.

### pair(-13, -8)

Yes.

### pair(-13, -7)

Yes.

### pair(-13, -6)

Yes.

### pair(-13, -5)

Yes.

### pair(-13, -4)

Yes.

### pair(-13, -3)

Yes.

### pair(-13, -2)

Yes.

### pair(-13, -1)

Yes.

### pair(-13, 0)

Yes.

### pair(-13, 1)

Yes.

### pair(-13, 2)

Yes.

### pair(-13, 3)

Yes.

### pair(-13, 4)

Yes.

### pair(-13, 5)

Yes.

### pair(-13, 6)

Yes.

### pair(-13, 7)

Yes.

### pair(-13, 8)

Yes.

### pair(-13, 10)

Yes.

### pair(-13, 11)

Yes.

### pair(-13, 12)

Yes.

### pair(-13, 13)

No.

### pair(-13, 14)

Yes.

### pair(-13, 15)

Yes.

### pair(-13, 16)

Yes.

### pair(-13, 17)

Yes.

### pair(-13, 18)

Yes.

### pair(-13, 19)

Yes.

### pair(-13, 20)

Yes.

### pair(-13, 21)

Yes.

### pair(-13, 22)

Yes.

### pair(-13, 9)

Yes.

### pair(-10, ?I)

- pair(-10, -10)
- pair(-10, -9)
- pair(-10, -8)
- pair(-10, -7)
- pair(-10, -6)
- pair(-10, -5)
- pair(-10, -4)
- pair(-10, -3)
- pair(-10, -2)
- pair(-10, -1)
- pair(-10, 0)
- pair(-10, 1)
- pair(-10, 2)
- pair(-10, 3)
- pair(-10, 4)
- pair(-10, 5)
- pair(-10, 6)
- pair(-10, 7)
- pair(-10, 8)
- pair(-10, 9)
- pair(-10, 11)
- pair(-10, 12)
- pair(-10, 13)
- pair(-10, 14)
- pair(-10, 15)
- pair(-10, 16)
- pair(-10, 17)
- pair(-10, 18)
- pair(-10, 19)
- pair(-10, 20)
- pair(-10, 21)
- pair(-10, 22)

### pair(-12, -10)

Yes.

### pair(-12, -9)

Yes.

### pair(-12, -8)

Yes.

### pair(-12, -7)

Yes.

### pair(-12, -6)

Yes.

### pair(-12, -5)

Yes.

### pair(-12, -4)

Yes.

### pair(-12, -3)

Yes.

### pair(-12, -2)

Yes.

### pair(-12, -1)

Yes.

### pair(-12, 0)

Yes.

### pair(-12, 1)

Yes.

### pair(-12, 2)

Yes.

### pair(-12, 3)

Yes.

### pair(-12, 4)

Yes.

### pair(-12, 5)

Yes.

### pair(-12, 6)

Yes.

### pair(-12, 7)

Yes.

### pair(-12, 8)

Yes.

### pair(-12, 9)

Yes.

### pair(-12, 11)

Yes.

### pair(-12, 12)

No.

### pair(-12, 13)

Yes.

### pair(-12, 14)

Yes.

### pair(-12, 15)

Yes.

### pair(-12, 16)

Yes.

### pair(-12, 17)

Yes.

### pair(-12, 18)

Yes.

### pair(-12, 19)

Yes.

### pair(-12, 20)

Yes.

### pair(-12, 21)

Yes.

### pair(-12, 22)

Yes.

### pair(-12, 10)

Yes.

### pair(-11, ?I)

- pair(-11, -11)
- pair(-11, -10)
- pair(-11, -9)
- pair(-11, -8)
- pair(-11, -7)
- pair(-11, -6)
- pair(-11, -5)
- pair(-11, -4)
- pair(-11, -3)
- pair(-11, -2)
- pair(-11, -1)
- pair(-11, 0)
- pair(-11, 1)
- pair(-11, 2)
- pair(-11, 3)
- pair(-11, 4)
- pair(-11, 5)
- pair(-11, 6)
- pair(-11, 7)
- pair(-11, 8)
- pair(-11, 9)
- pair(-11, 10)
- pair(-11, 12)
- pair(-11, 13)
- pair(-11, 14)
- pair(-11, 15)
- pair(-11, 16)
- pair(-11, 17)
- pair(-11, 18)
- pair(-11, 19)
- pair(-11, 20)
- pair(-11, 21)
- pair(-11, 22)

### pair(-11, -11)

Yes.

### pair(-11, -10)

Yes.

### pair(-11, -9)

Yes.

### pair(-11, -8)

Yes.

### pair(-11, -7)

Yes.

### pair(-11, -6)

Yes.

### pair(-11, -5)

Yes.

### pair(-11, -4)

Yes.

### pair(-11, -3)

Yes.

### pair(-11, -2)

Yes.

### pair(-11, -1)

Yes.

### pair(-11, 0)

Yes.

### pair(-11, 1)

Yes.

### pair(-11, 2)

Yes.

### pair(-11, 3)

Yes.

### pair(-11, 4)

Yes.

### pair(-11, 5)

Yes.

### pair(-11, 6)

Yes.

### pair(-11, 7)

Yes.

### pair(-11, 8)

Yes.

### pair(-11, 9)

Yes.

### pair(-11, 10)

Yes.

### pair(-11, 12)

Yes.

### pair(-11, 13)

Yes.

### pair(-11, 14)

Yes.

### pair(-11, 15)

Yes.

### pair(-11, 16)

Yes.

### pair(-11, 17)

Yes.

### pair(-11, 18)

Yes.

### pair(-11, 19)

Yes.

### pair(-11, 20)

Yes.

### pair(-11, 21)

Yes.

### pair(-11, 22)

Yes.

### pair(-11, 11)

No.

### pair(-10, -10)

Yes.

### pair(-10, -9)

Yes.

### pair(-10, -8)

Yes.

### pair(-10, -7)

Yes.

### pair(-10, -6)

Yes.

### pair(-10, -5)

Yes.

### pair(-10, -4)

Yes.

### pair(-10, -3)

Yes.

### pair(-10, -2)

Yes.

### pair(-10, -1)

Yes.

### pair(-10, 0)

Yes.

### pair(-10, 1)

Yes.

### pair(-10, 2)

Yes.

### pair(-10, 3)

Yes.

### pair(-10, 4)

Yes.

### pair(-10, 5)

Yes.

### pair(-10, 6)

Yes.

### pair(-10, 7)

Yes.

### pair(-10, 8)

Yes.

### pair(-10, 9)

Yes.

### pair(-10, 11)

Yes.

### pair(-10, 12)

Yes.

### pair(-10, 13)

Yes.

### pair(-10, 14)

Yes.

### pair(-10, 15)

Yes.

### pair(-10, 16)

Yes.

### pair(-10, 17)

Yes.

### pair(-10, 18)

Yes.

### pair(-10, 19)

Yes.

### pair(-10, 20)

Yes.

### pair(-10, 21)

Yes.

### pair(-10, 22)

Yes.

### pair(-10, 10)

No.

### pair(-9, -9)

Yes.

### pair(-9, -8)

Yes.

### pair(-9, -7)

Yes.

### pair(-9, -6)

Yes.

### pair(-9, -5)

Yes.

### pair(-9, -4)

Yes.

### pair(-9, -3)

Yes.

### pair(-9, -2)

Yes.

### pair(-9, -1)

Yes.

### pair(-9, 0)

Yes.

### pair(-9, 1)

Yes.

### pair(-9, 2)

Yes.

### pair(-9, 3)

Yes.

### pair(-9, 4)

Yes.

### pair(-9, 5)

Yes.

### pair(-9, 6)

Yes.

### pair(-9, 7)

Yes.

### pair(-9, 8)

Yes.

### pair(-9, 10)

Yes.

### pair(-9, 11)

Yes.

### pair(-9, 12)

Yes.

### pair(-9, 13)

Yes.

### pair(-9, 14)

Yes.

### pair(-9, 15)

Yes.

### pair(-9, 16)

Yes.

### pair(-9, 17)

Yes.

### pair(-9, 18)

Yes.

### pair(-9, 19)

Yes.

### pair(-9, 20)

Yes.

### pair(-9, 21)

Yes.

### pair(-9, 22)

Yes.

### pair(-9, 9)

No.

### pair(-8, -8)

Yes.

### pair(-8, -7)

Yes.

### pair(-8, -6)

Yes.

### pair(-8, -5)

Yes.

### pair(-8, -4)

Yes.

### pair(-8, -3)

Yes.

### pair(-8, -2)

Yes.

### pair(-8, -1)

Yes.

### pair(-8, 0)

Yes.

### pair(-8, 1)

Yes.

### pair(-8, 2)

Yes.

### pair(-8, 3)

Yes.

### pair(-8, 4)

Yes.

### pair(-8, 5)

Yes.

### pair(-8, 6)

Yes.

### pair(-8, 7)

Yes.

### pair(-8, 9)

Yes.

### pair(-8, 10)

Yes.

### pair(-8, 11)

Yes.

### pair(-8, 12)

Yes.

### pair(-8, 13)

Yes.

### pair(-8, 14)

Yes.

### pair(-8, 15)

Yes.

### pair(-8, 16)

Yes.

### pair(-8, 17)

Yes.

### pair(-8, 18)

Yes.

### pair(-8, 19)

Yes.

### pair(-8, 20)

Yes.

### pair(-8, 21)

Yes.

### pair(-8, 22)

Yes.

### pair(-8, 8)

No.

### pair(-7, -7)

Yes.

### pair(-7, -6)

Yes.

### pair(-7, -5)

Yes.

### pair(-7, -4)

Yes.

### pair(-7, -3)

Yes.

### pair(-7, -2)

Yes.

### pair(-7, -1)

Yes.

### pair(-7, 0)

Yes.

### pair(-7, 1)

Yes.

### pair(-7, 2)

Yes.

### pair(-7, 3)

Yes.

### pair(-7, 4)

Yes.

### pair(-7, 5)

Yes.

### pair(-7, 6)

Yes.

### pair(-7, 8)

Yes.

### pair(-7, 9)

Yes.

### pair(-7, 10)

Yes.

### pair(-7, 11)

Yes.

### pair(-7, 12)

Yes.

### pair(-7, 13)

Yes.

### pair(-7, 14)

Yes.

### pair(-7, 15)

Yes.

### pair(-7, 16)

Yes.

### pair(-7, 17)

Yes.

### pair(-7, 18)

Yes.

### pair(-7, 19)

Yes.

### pair(-7, 20)

Yes.

### pair(-7, 21)

Yes.

### pair(-7, 22)

Yes.

### pair(-7, 7)

No.

### pair(-6, -6)

Yes.

### pair(-6, -5)

Yes.

### pair(-6, -4)

Yes.

### pair(-6, -3)

Yes.

### pair(-6, -2)

Yes.

### pair(-6, -1)

Yes.

### pair(-6, 0)

Yes.

### pair(-6, 1)

Yes.

### pair(-6, 2)

Yes.

### pair(-6, 3)

Yes.

### pair(-6, 4)

Yes.

### pair(-6, 5)

Yes.

### pair(-6, 7)

Yes.

### pair(-6, 8)

Yes.

### pair(-6, 9)

Yes.

### pair(-6, 10)

Yes.

### pair(-6, 11)

Yes.

### pair(-6, 12)

Yes.

### pair(-6, 13)

Yes.

### pair(-6, 14)

Yes.

### pair(-6, 15)

Yes.

### pair(-6, 16)

Yes.

### pair(-6, 17)

Yes.

### pair(-6, 18)

Yes.

### pair(-6, 19)

Yes.

### pair(-6, 20)

Yes.

### pair(-6, 21)

Yes.

### pair(-6, 22)

Yes.

### pair(-6, 6)

No.

### pair(-5, -5)

Yes.

### pair(-5, -4)

Yes.

### pair(-5, -3)

Yes.

### pair(-5, -2)

Yes.

### pair(-5, -1)

Yes.

### pair(-5, 0)

Yes.

### pair(-5, 1)

Yes.

### pair(-5, 2)

Yes.

### pair(-5, 3)

Yes.

### pair(-5, 4)

Yes.

### pair(-5, 6)

Yes.

### pair(-5, 7)

Yes.

### pair(-5, 8)

Yes.

### pair(-5, 9)

Yes.

### pair(-5, 10)

Yes.

### pair(-5, 11)

Yes.

### pair(-5, 12)

Yes.

### pair(-5, 13)

Yes.

### pair(-5, 14)

Yes.

### pair(-5, 15)

Yes.

### pair(-5, 16)

Yes.

### pair(-5, 17)

Yes.

### pair(-5, 18)

Yes.

### pair(-5, 19)

Yes.

### pair(-5, 20)

Yes.

### pair(-5, 21)

Yes.

### pair(-5, 22)

Yes.

### pair(-5, 5)

No.

### pair(-4, -4)

Yes.

### pair(-4, -3)

Yes.

### pair(-4, -2)

Yes.

### pair(-4, -1)

Yes.

### pair(-4, 0)

Yes.

### pair(-4, 1)

Yes.

### pair(-4, 2)

Yes.

### pair(-4, 3)

Yes.

### pair(-4, 5)

Yes.

### pair(-4, 6)

Yes.

### pair(-4, 7)

Yes.

### pair(-4, 8)

Yes.

### pair(-4, 9)

Yes.

### pair(-4, 10)

Yes.

### pair(-4, 11)

Yes.

### pair(-4, 12)

Yes.

### pair(-4, 13)

Yes.

### pair(-4, 14)

Yes.

### pair(-4, 15)

Yes.

### pair(-4, 16)

Yes.

### pair(-4, 17)

Yes.

### pair(-4, 18)

Yes.

### pair(-4, 19)

Yes.

### pair(-4, 20)

Yes.

### pair(-4, 21)

Yes.

### pair(-4, 22)

Yes.

### pair(-4, 4)

No.

### pair(-3, -3)

Yes.

### pair(-3, -2)

Yes.

### pair(-3, -1)

Yes.

### pair(-3, 0)

Yes.

### pair(-3, 1)

Yes.

### pair(-3, 2)

Yes.

### pair(-3, 4)

Yes.

### pair(-3, 5)

Yes.

### pair(-3, 6)

Yes.

### pair(-3, 7)

Yes.

### pair(-3, 8)

Yes.

### pair(-3, 9)

Yes.

### pair(-3, 10)

Yes.

### pair(-3, 11)

Yes.

### pair(-3, 12)

Yes.

### pair(-3, 13)

Yes.

### pair(-3, 14)

Yes.

### pair(-3, 15)

Yes.

### pair(-3, 16)

Yes.

### pair(-3, 17)

Yes.

### pair(-3, 18)

Yes.

### pair(-3, 19)

Yes.

### pair(-3, 20)

Yes.

### pair(-3, 21)

Yes.

### pair(-3, 22)

Yes.

### pair(-3, 3)

No.

### pair(-2, -2)

Yes.

### pair(-2, -1)

Yes.

### pair(-2, 0)

Yes.

### pair(-2, 1)

Yes.

### pair(-2, 3)

Yes.

### pair(-2, 4)

Yes.

### pair(-2, 5)

Yes.

### pair(-2, 6)

Yes.

### pair(-2, 7)

Yes.

### pair(-2, 8)

Yes.

### pair(-2, 9)

Yes.

### pair(-2, 10)

Yes.

### pair(-2, 11)

Yes.

### pair(-2, 12)

Yes.

### pair(-2, 13)

Yes.

### pair(-2, 14)

Yes.

### pair(-2, 15)

Yes.

### pair(-2, 16)

Yes.

### pair(-2, 17)

Yes.

### pair(-2, 18)

Yes.

### pair(-2, 19)

Yes.

### pair(-2, 20)

Yes.

### pair(-2, 21)

Yes.

### pair(-2, 22)

Yes.

### pair(-2, 2)

No.

### pair(-1, -1)

Yes.

### pair(-1, 0)

Yes.

### pair(-1, 2)

Yes.

### pair(-1, 3)

Yes.

### pair(-1, 4)

Yes.

### pair(-1, 5)

Yes.

### pair(-1, 6)

Yes.

### pair(-1, 7)

Yes.

### pair(-1, 8)

Yes.

### pair(-1, 9)

Yes.

### pair(-1, 10)

Yes.

### pair(-1, 11)

Yes.

### pair(-1, 12)

Yes.

### pair(-1, 13)

Yes.

### pair(-1, 14)

Yes.

### pair(-1, 15)

Yes.

### pair(-1, 16)

Yes.

### pair(-1, 17)

Yes.

### pair(-1, 18)

Yes.

### pair(-1, 19)

Yes.

### pair(-1, 20)

Yes.

### pair(-1, 21)

Yes.

### pair(-1, 22)

Yes.

### pair(-1, 1)

No.

### pair(0, 1)

Yes.

### pair(0, 2)

Yes.

### pair(0, 3)

Yes.

### pair(0, 4)

Yes.

### pair(0, 5)

Yes.

### pair(0, 6)

Yes.

### pair(0, 7)

Yes.

### pair(0, 8)

Yes.

### pair(0, 9)

Yes.

### pair(0, 10)

Yes.

### pair(0, 11)

Yes.

### pair(0, 12)

Yes.

### pair(0, 13)

Yes.

### pair(0, 14)

Yes.

### pair(0, 15)

Yes.

### pair(0, 16)

Yes.

### pair(0, 17)

Yes.

### pair(0, 18)

Yes.

### pair(0, 19)

Yes.

### pair(0, 20)

Yes.

### pair(0, 21)

Yes.

### pair(1, 1)

Yes.

### pair(1, 2)

Yes.

### pair(1, 3)

Yes.

### pair(1, 4)

Yes.

### pair(1, 5)

Yes.

### pair(1, 6)

Yes.

### pair(1, 7)

Yes.

### pair(1, 8)

Yes.

### pair(1, 9)

Yes.

### pair(1, 10)

Yes.

### pair(1, 11)

Yes.

### pair(1, 12)

Yes.

### pair(1, 13)

Yes.

### pair(1, 14)

Yes.

### pair(1, 15)

Yes.

### pair(1, 16)

Yes.

### pair(1, 17)

Yes.

### pair(1, 18)

Yes.

### pair(1, 19)

Yes.

### pair(1, 20)

Yes.

### pair(1, 21)

Yes.

### pair(2, 2)

Yes.

### pair(2, 3)

Yes.

### pair(2, 4)

Yes.

### pair(2, 5)

Yes.

### pair(2, 6)

Yes.

### pair(2, 7)

Yes.

### pair(2, 8)

Yes.

### pair(2, 9)

Yes.

### pair(2, 10)

Yes.

### pair(2, 11)

Yes.

### pair(2, 12)

Yes.

### pair(2, 13)

Yes.

### pair(2, 14)

Yes.

### pair(2, 15)

Yes.

### pair(2, 16)

Yes.

### pair(2, 17)

Yes.

### pair(2, 18)

Yes.

### pair(2, 19)

Yes.

### pair(2, 20)

Yes.

### pair(3, 3)

Yes.

### pair(3, 4)

Yes.

### pair(3, 5)

Yes.

### pair(3, 6)

Yes.

### pair(3, 7)

Yes.

### pair(3, 8)

Yes.

### pair(3, 9)

Yes.

### pair(3, 10)

Yes.

### pair(3, 11)

Yes.

### pair(3, 12)

Yes.

### pair(3, 13)

Yes.

### pair(3, 14)

Yes.

### pair(3, 15)

Yes.

### pair(3, 16)

Yes.

### pair(3, 17)

Yes.

### pair(3, 18)

Yes.

### pair(3, 19)

Yes.

### pair(4, 4)

Yes.

### pair(4, 5)

Yes.

### pair(4, 6)

Yes.

### pair(4, 7)

Yes.

### pair(4, 8)

Yes.

### pair(4, 9)

Yes.

### pair(4, 10)

Yes.

### pair(4, 11)

Yes.

### pair(4, 12)

Yes.

### pair(4, 13)

Yes.

### pair(4, 14)

Yes.

### pair(4, 15)

Yes.

### pair(4, 16)

Yes.

### pair(4, 17)

Yes.

### pair(4, 18)

Yes.

### pair(5, 5)

Yes.

### pair(5, 6)

Yes.

### pair(5, 7)

Yes.

### pair(5, 8)

Yes.

### pair(5, 9)

Yes.

### pair(5, 10)

Yes.

### pair(5, 11)

Yes.

### pair(5, 12)

Yes.

### pair(5, 13)

Yes.

### pair(5, 14)

Yes.

### pair(5, 15)

Yes.

### pair(5, 16)

Yes.

### pair(5, 17)

Yes.

### pair(6, 6)

Yes.

### pair(6, 7)

Yes.

### pair(6, 8)

Yes.

### pair(6, 9)

Yes.

### pair(6, 10)

Yes.

### pair(6, 11)

Yes.

### pair(6, 12)

Yes.

### pair(6, 13)

Yes.

### pair(6, 14)

Yes.

### pair(6, 15)

Yes.

### pair(6, 16)

Yes.

### pair(7, 7)

Yes.

### pair(7, 8)

Yes.

### pair(7, 9)

Yes.

### pair(7, 10)

Yes.

### pair(7, 11)

Yes.

### pair(7, 12)

Yes.

### pair(7, 13)

Yes.

### pair(7, 14)

Yes.

### pair(7, 15)

Yes.

### pair(8, 8)

Yes.

### pair(8, 9)

Yes.

### pair(8, 10)

Yes.

### pair(8, 11)

Yes.

### pair(8, 12)

Yes.

### pair(8, 13)

Yes.

### pair(8, 14)

Yes.

### pair(9, 9)

Yes.

### pair(9, 10)

Yes.

### pair(9, 11)

Yes.

### pair(9, 12)

Yes.

### pair(9, 13)

Yes.

### pair(10, 10)

Yes.

### pair(10, 11)

Yes.

### pair(10, 12)

Yes.

### pair(11, 11)

Yes.

### value(?J)

- value(-22)
- value(-21)
- value(-20)
- value(-19)
- value(-18)
- value(-17)
- value(-16)
- value(-15)
- value(-14)
- value(-13)
- value(-12)
- value(-11)
- value(-10)
- value(-9)
- value(-8)
- value(-7)
- value(-6)
- value(-5)
- value(-4)
- value(-3)
- value(-2)
- value(-1)
- value(0)
- value(1)
- value(2)
- value(3)
- value(4)
- value(5)
- value(6)
- value(7)
- value(8)
- value(9)
- value(10)
- value(11)
- value(12)
- value(13)
- value(14)
- value(15)
- value(16)
- value(17)
- value(18)
- value(19)
- value(20)
- value(21)
- value(22)

### check 1 holds(?K, ?L, ?M)

- check 1 holds(-11, -9, 5)
- check 1 holds(-11, -4, 1)
- check 1 holds(-5, 9, 11)
- check 1 holds(-1, 4, 11)

### value(-11)

Yes.

### value(-5)

Yes.

### value(-1)

Yes.

### check 1 fails(?N, ?O, ?P)

No answers.

### check 1 holds(-11, -9, 5)

Yes.

### check 1 holds(-11, -4, 1)

Yes.

### check 1 holds(-5, 9, 11)

Yes.

### check 1 holds(-1, 4, 11)

Yes.

### fruit(-1, 4, 11)

Yes.

### fruit(1, 4, 11)

No.
