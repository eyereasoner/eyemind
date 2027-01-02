# Proof in Logic Markdown

## Answers

### primes(?list)

- primes(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

### many(?count)

- many(25)

## Check results

### prime(?n)

- [x] prime(2)
- [x] prime(3)
- [x] prime(5)
- [x] prime(7)
- [x] prime(11)
- [x] prime(13)
- [x] prime(17)
- [x] prime(19)
- [x] prime(23)
- [x] prime(29)
- [x] prime(31)
- [x] prime(37)
- [x] prime(41)
- [x] prime(43)
- [x] prime(47)
- [x] prime(53)
- [x] prime(59)
- [x] prime(61)
- [x] prime(67)
- [x] prime(71)
- [x] prime(73)
- [x] prime(79)
- [x] prime(83)
- [x] prime(89)
- [x] prime(97)

## Steps

### question 1(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

Clause 27, line 80:

?list = \[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\]

- primes(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

### primes(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

Clause 25, line 69:

?n = ?A, `List0` = \[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\], ?list = \[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\]

- every ?A for prime(?A): \[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\]
- \[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\] = list(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

### prime(2)

Clause 23, line 54:

?n = 2

- number(2)
- not struck(2)

### number(2)

Clause 21, line 37:

?a = 0, ?b = 2, ?n = 2

- tens(0)
- ones(2)
- ?a must be a number
- ?b must be a number
- 2 = 10 \* 0 + 2
- 2 \> 1

### prime(3)

Clause 23, line 54:

?n = 3

- number(3)
- not struck(3)

### number(3)

Clause 21, line 37:

?a = 0, ?b = 3, ?n = 3

- tens(0)
- ones(3)
- ?a must be a number
- ?b must be a number
- 3 = 10 \* 0 + 3
- 3 \> 1

### prime(5)

Clause 23, line 54:

?n = 5

- number(5)
- not struck(5)

### number(5)

Clause 21, line 37:

?a = 0, ?b = 5, ?n = 5

- tens(0)
- ones(5)
- ?a must be a number
- ?b must be a number
- 5 = 10 \* 0 + 5
- 5 \> 1

### prime(7)

Clause 23, line 54:

?n = 7

- number(7)
- not struck(7)

### number(7)

Clause 21, line 37:

?a = 0, ?b = 7, ?n = 7

- tens(0)
- ones(7)
- ?a must be a number
- ?b must be a number
- 7 = 10 \* 0 + 7
- 7 \> 1

### prime(11)

Clause 23, line 54:

?n = 11

- number(11)
- not struck(11)

### number(11)

Clause 21, line 37:

?a = 1, ?b = 1, ?n = 11

- tens(1)
- ones(1)
- ?a must be a number
- ?b must be a number
- 11 = 10 \* 1 + 1
- 11 \> 1

### prime(13)

Clause 23, line 54:

?n = 13

- number(13)
- not struck(13)

### number(13)

Clause 21, line 37:

?a = 1, ?b = 3, ?n = 13

- tens(1)
- ones(3)
- ?a must be a number
- ?b must be a number
- 13 = 10 \* 1 + 3
- 13 \> 1

### prime(17)

Clause 23, line 54:

?n = 17

- number(17)
- not struck(17)

### number(17)

Clause 21, line 37:

?a = 1, ?b = 7, ?n = 17

- tens(1)
- ones(7)
- ?a must be a number
- ?b must be a number
- 17 = 10 \* 1 + 7
- 17 \> 1

### prime(19)

Clause 23, line 54:

?n = 19

- number(19)
- not struck(19)

### number(19)

Clause 21, line 37:

?a = 1, ?b = 9, ?n = 19

- tens(1)
- ones(9)
- ?a must be a number
- ?b must be a number
- 19 = 10 \* 1 + 9
- 19 \> 1

### prime(23)

Clause 23, line 54:

?n = 23

- number(23)
- not struck(23)

### number(23)

Clause 21, line 37:

?a = 2, ?b = 3, ?n = 23

- tens(2)
- ones(3)
- ?a must be a number
- ?b must be a number
- 23 = 10 \* 2 + 3
- 23 \> 1

### prime(29)

Clause 23, line 54:

?n = 29

- number(29)
- not struck(29)

### number(29)

Clause 21, line 37:

?a = 2, ?b = 9, ?n = 29

- tens(2)
- ones(9)
- ?a must be a number
- ?b must be a number
- 29 = 10 \* 2 + 9
- 29 \> 1

### prime(31)

Clause 23, line 54:

?n = 31

- number(31)
- not struck(31)

### number(31)

Clause 21, line 37:

?a = 3, ?b = 1, ?n = 31

- tens(3)
- ones(1)
- ?a must be a number
- ?b must be a number
- 31 = 10 \* 3 + 1
- 31 \> 1

### prime(37)

Clause 23, line 54:

?n = 37

- number(37)
- not struck(37)

### number(37)

Clause 21, line 37:

?a = 3, ?b = 7, ?n = 37

- tens(3)
- ones(7)
- ?a must be a number
- ?b must be a number
- 37 = 10 \* 3 + 7
- 37 \> 1

### prime(41)

Clause 23, line 54:

?n = 41

- number(41)
- not struck(41)

### number(41)

Clause 21, line 37:

?a = 4, ?b = 1, ?n = 41

- tens(4)
- ones(1)
- ?a must be a number
- ?b must be a number
- 41 = 10 \* 4 + 1
- 41 \> 1

### prime(43)

Clause 23, line 54:

?n = 43

- number(43)
- not struck(43)

### number(43)

Clause 21, line 37:

?a = 4, ?b = 3, ?n = 43

- tens(4)
- ones(3)
- ?a must be a number
- ?b must be a number
- 43 = 10 \* 4 + 3
- 43 \> 1

### prime(47)

Clause 23, line 54:

?n = 47

- number(47)
- not struck(47)

### number(47)

Clause 21, line 37:

?a = 4, ?b = 7, ?n = 47

- tens(4)
- ones(7)
- ?a must be a number
- ?b must be a number
- 47 = 10 \* 4 + 7
- 47 \> 1

### prime(53)

Clause 23, line 54:

?n = 53

- number(53)
- not struck(53)

### number(53)

Clause 21, line 37:

?a = 5, ?b = 3, ?n = 53

- tens(5)
- ones(3)
- ?a must be a number
- ?b must be a number
- 53 = 10 \* 5 + 3
- 53 \> 1

### prime(59)

Clause 23, line 54:

?n = 59

- number(59)
- not struck(59)

### number(59)

Clause 21, line 37:

?a = 5, ?b = 9, ?n = 59

- tens(5)
- ones(9)
- ?a must be a number
- ?b must be a number
- 59 = 10 \* 5 + 9
- 59 \> 1

### prime(61)

Clause 23, line 54:

?n = 61

- number(61)
- not struck(61)

### number(61)

Clause 21, line 37:

?a = 6, ?b = 1, ?n = 61

- tens(6)
- ones(1)
- ?a must be a number
- ?b must be a number
- 61 = 10 \* 6 + 1
- 61 \> 1

### prime(67)

Clause 23, line 54:

?n = 67

- number(67)
- not struck(67)

### number(67)

Clause 21, line 37:

?a = 6, ?b = 7, ?n = 67

- tens(6)
- ones(7)
- ?a must be a number
- ?b must be a number
- 67 = 10 \* 6 + 7
- 67 \> 1

### prime(71)

Clause 23, line 54:

?n = 71

- number(71)
- not struck(71)

### number(71)

Clause 21, line 37:

?a = 7, ?b = 1, ?n = 71

- tens(7)
- ones(1)
- ?a must be a number
- ?b must be a number
- 71 = 10 \* 7 + 1
- 71 \> 1

### prime(73)

Clause 23, line 54:

?n = 73

- number(73)
- not struck(73)

### number(73)

Clause 21, line 37:

?a = 7, ?b = 3, ?n = 73

- tens(7)
- ones(3)
- ?a must be a number
- ?b must be a number
- 73 = 10 \* 7 + 3
- 73 \> 1

### prime(79)

Clause 23, line 54:

?n = 79

- number(79)
- not struck(79)

### number(79)

Clause 21, line 37:

?a = 7, ?b = 9, ?n = 79

- tens(7)
- ones(9)
- ?a must be a number
- ?b must be a number
- 79 = 10 \* 7 + 9
- 79 \> 1

### prime(83)

Clause 23, line 54:

?n = 83

- number(83)
- not struck(83)

### number(83)

Clause 21, line 37:

?a = 8, ?b = 3, ?n = 83

- tens(8)
- ones(3)
- ?a must be a number
- ?b must be a number
- 83 = 10 \* 8 + 3
- 83 \> 1

### prime(89)

Clause 23, line 54:

?n = 89

- number(89)
- not struck(89)

### number(89)

Clause 21, line 37:

?a = 8, ?b = 9, ?n = 89

- tens(8)
- ones(9)
- ?a must be a number
- ?b must be a number
- 89 = 10 \* 8 + 9
- 89 \> 1

### prime(97)

Clause 23, line 54:

?n = 97

- number(97)
- not struck(97)

### number(97)

Clause 21, line 37:

?a = 9, ?b = 7, ?n = 97

- tens(9)
- ones(7)
- ?a must be a number
- ?b must be a number
- 97 = 10 \* 9 + 7
- 97 \> 1

### number(4)

Clause 21, line 37:

?a = 0, ?b = 4, ?n = 4

- tens(0)
- ones(4)
- ?a must be a number
- ?b must be a number
- 4 = 10 \* 0 + 4
- 4 \> 1

### number(6)

Clause 21, line 37:

?a = 0, ?b = 6, ?n = 6

- tens(0)
- ones(6)
- ?a must be a number
- ?b must be a number
- 6 = 10 \* 0 + 6
- 6 \> 1

### number(8)

Clause 21, line 37:

?a = 0, ?b = 8, ?n = 8

- tens(0)
- ones(8)
- ?a must be a number
- ?b must be a number
- 8 = 10 \* 0 + 8
- 8 \> 1

### number(9)

Clause 21, line 37:

?a = 0, ?b = 9, ?n = 9

- tens(0)
- ones(9)
- ?a must be a number
- ?b must be a number
- 9 = 10 \* 0 + 9
- 9 \> 1

### number(10)

Clause 21, line 37:

?a = 0, ?b = 10, ?n = 10

- tens(0)
- ones(10)
- ?a must be a number
- ?b must be a number
- 10 = 10 \* 0 + 10
- 10 \> 1

### number(12)

Clause 21, line 37:

?a = 1, ?b = 2, ?n = 12

- tens(1)
- ones(2)
- ?a must be a number
- ?b must be a number
- 12 = 10 \* 1 + 2
- 12 \> 1

### number(14)

Clause 21, line 37:

?a = 1, ?b = 4, ?n = 14

- tens(1)
- ones(4)
- ?a must be a number
- ?b must be a number
- 14 = 10 \* 1 + 4
- 14 \> 1

### number(15)

Clause 21, line 37:

?a = 1, ?b = 5, ?n = 15

- tens(1)
- ones(5)
- ?a must be a number
- ?b must be a number
- 15 = 10 \* 1 + 5
- 15 \> 1

### number(16)

Clause 21, line 37:

?a = 1, ?b = 6, ?n = 16

- tens(1)
- ones(6)
- ?a must be a number
- ?b must be a number
- 16 = 10 \* 1 + 6
- 16 \> 1

### number(18)

Clause 21, line 37:

?a = 1, ?b = 8, ?n = 18

- tens(1)
- ones(8)
- ?a must be a number
- ?b must be a number
- 18 = 10 \* 1 + 8
- 18 \> 1

### number(20)

Clause 21, line 37:

?a = 1, ?b = 10, ?n = 20

- tens(1)
- ones(10)
- ?a must be a number
- ?b must be a number
- 20 = 10 \* 1 + 10
- 20 \> 1

### number(21)

Clause 21, line 37:

?a = 2, ?b = 1, ?n = 21

- tens(2)
- ones(1)
- ?a must be a number
- ?b must be a number
- 21 = 10 \* 2 + 1
- 21 \> 1

### number(22)

Clause 21, line 37:

?a = 2, ?b = 2, ?n = 22

- tens(2)
- ones(2)
- ?a must be a number
- ?b must be a number
- 22 = 10 \* 2 + 2
- 22 \> 1

### number(24)

Clause 21, line 37:

?a = 2, ?b = 4, ?n = 24

- tens(2)
- ones(4)
- ?a must be a number
- ?b must be a number
- 24 = 10 \* 2 + 4
- 24 \> 1

### number(25)

Clause 21, line 37:

?a = 2, ?b = 5, ?n = 25

- tens(2)
- ones(5)
- ?a must be a number
- ?b must be a number
- 25 = 10 \* 2 + 5
- 25 \> 1

### number(26)

Clause 21, line 37:

?a = 2, ?b = 6, ?n = 26

- tens(2)
- ones(6)
- ?a must be a number
- ?b must be a number
- 26 = 10 \* 2 + 6
- 26 \> 1

### number(27)

Clause 21, line 37:

?a = 2, ?b = 7, ?n = 27

- tens(2)
- ones(7)
- ?a must be a number
- ?b must be a number
- 27 = 10 \* 2 + 7
- 27 \> 1

### number(28)

Clause 21, line 37:

?a = 2, ?b = 8, ?n = 28

- tens(2)
- ones(8)
- ?a must be a number
- ?b must be a number
- 28 = 10 \* 2 + 8
- 28 \> 1

### number(30)

Clause 21, line 37:

?a = 2, ?b = 10, ?n = 30

- tens(2)
- ones(10)
- ?a must be a number
- ?b must be a number
- 30 = 10 \* 2 + 10
- 30 \> 1

### number(32)

Clause 21, line 37:

?a = 3, ?b = 2, ?n = 32

- tens(3)
- ones(2)
- ?a must be a number
- ?b must be a number
- 32 = 10 \* 3 + 2
- 32 \> 1

### number(33)

Clause 21, line 37:

?a = 3, ?b = 3, ?n = 33

- tens(3)
- ones(3)
- ?a must be a number
- ?b must be a number
- 33 = 10 \* 3 + 3
- 33 \> 1

### number(34)

Clause 21, line 37:

?a = 3, ?b = 4, ?n = 34

- tens(3)
- ones(4)
- ?a must be a number
- ?b must be a number
- 34 = 10 \* 3 + 4
- 34 \> 1

### number(35)

Clause 21, line 37:

?a = 3, ?b = 5, ?n = 35

- tens(3)
- ones(5)
- ?a must be a number
- ?b must be a number
- 35 = 10 \* 3 + 5
- 35 \> 1

### number(36)

Clause 21, line 37:

?a = 3, ?b = 6, ?n = 36

- tens(3)
- ones(6)
- ?a must be a number
- ?b must be a number
- 36 = 10 \* 3 + 6
- 36 \> 1

### number(38)

Clause 21, line 37:

?a = 3, ?b = 8, ?n = 38

- tens(3)
- ones(8)
- ?a must be a number
- ?b must be a number
- 38 = 10 \* 3 + 8
- 38 \> 1

### number(39)

Clause 21, line 37:

?a = 3, ?b = 9, ?n = 39

- tens(3)
- ones(9)
- ?a must be a number
- ?b must be a number
- 39 = 10 \* 3 + 9
- 39 \> 1

### number(40)

Clause 21, line 37:

?a = 3, ?b = 10, ?n = 40

- tens(3)
- ones(10)
- ?a must be a number
- ?b must be a number
- 40 = 10 \* 3 + 10
- 40 \> 1

### number(42)

Clause 21, line 37:

?a = 4, ?b = 2, ?n = 42

- tens(4)
- ones(2)
- ?a must be a number
- ?b must be a number
- 42 = 10 \* 4 + 2
- 42 \> 1

### number(44)

Clause 21, line 37:

?a = 4, ?b = 4, ?n = 44

- tens(4)
- ones(4)
- ?a must be a number
- ?b must be a number
- 44 = 10 \* 4 + 4
- 44 \> 1

### number(45)

Clause 21, line 37:

?a = 4, ?b = 5, ?n = 45

- tens(4)
- ones(5)
- ?a must be a number
- ?b must be a number
- 45 = 10 \* 4 + 5
- 45 \> 1

### number(46)

Clause 21, line 37:

?a = 4, ?b = 6, ?n = 46

- tens(4)
- ones(6)
- ?a must be a number
- ?b must be a number
- 46 = 10 \* 4 + 6
- 46 \> 1

### number(48)

Clause 21, line 37:

?a = 4, ?b = 8, ?n = 48

- tens(4)
- ones(8)
- ?a must be a number
- ?b must be a number
- 48 = 10 \* 4 + 8
- 48 \> 1

### number(49)

Clause 21, line 37:

?a = 4, ?b = 9, ?n = 49

- tens(4)
- ones(9)
- ?a must be a number
- ?b must be a number
- 49 = 10 \* 4 + 9
- 49 \> 1

### number(50)

Clause 21, line 37:

?a = 4, ?b = 10, ?n = 50

- tens(4)
- ones(10)
- ?a must be a number
- ?b must be a number
- 50 = 10 \* 4 + 10
- 50 \> 1

### number(51)

Clause 21, line 37:

?a = 5, ?b = 1, ?n = 51

- tens(5)
- ones(1)
- ?a must be a number
- ?b must be a number
- 51 = 10 \* 5 + 1
- 51 \> 1

### number(52)

Clause 21, line 37:

?a = 5, ?b = 2, ?n = 52

- tens(5)
- ones(2)
- ?a must be a number
- ?b must be a number
- 52 = 10 \* 5 + 2
- 52 \> 1

### number(54)

Clause 21, line 37:

?a = 5, ?b = 4, ?n = 54

- tens(5)
- ones(4)
- ?a must be a number
- ?b must be a number
- 54 = 10 \* 5 + 4
- 54 \> 1

### number(55)

Clause 21, line 37:

?a = 5, ?b = 5, ?n = 55

- tens(5)
- ones(5)
- ?a must be a number
- ?b must be a number
- 55 = 10 \* 5 + 5
- 55 \> 1

### number(56)

Clause 21, line 37:

?a = 5, ?b = 6, ?n = 56

- tens(5)
- ones(6)
- ?a must be a number
- ?b must be a number
- 56 = 10 \* 5 + 6
- 56 \> 1

### number(57)

Clause 21, line 37:

?a = 5, ?b = 7, ?n = 57

- tens(5)
- ones(7)
- ?a must be a number
- ?b must be a number
- 57 = 10 \* 5 + 7
- 57 \> 1

### number(58)

Clause 21, line 37:

?a = 5, ?b = 8, ?n = 58

- tens(5)
- ones(8)
- ?a must be a number
- ?b must be a number
- 58 = 10 \* 5 + 8
- 58 \> 1

### number(60)

Clause 21, line 37:

?a = 5, ?b = 10, ?n = 60

- tens(5)
- ones(10)
- ?a must be a number
- ?b must be a number
- 60 = 10 \* 5 + 10
- 60 \> 1

### number(62)

Clause 21, line 37:

?a = 6, ?b = 2, ?n = 62

- tens(6)
- ones(2)
- ?a must be a number
- ?b must be a number
- 62 = 10 \* 6 + 2
- 62 \> 1

### number(63)

Clause 21, line 37:

?a = 6, ?b = 3, ?n = 63

- tens(6)
- ones(3)
- ?a must be a number
- ?b must be a number
- 63 = 10 \* 6 + 3
- 63 \> 1

### number(64)

Clause 21, line 37:

?a = 6, ?b = 4, ?n = 64

- tens(6)
- ones(4)
- ?a must be a number
- ?b must be a number
- 64 = 10 \* 6 + 4
- 64 \> 1

### number(65)

Clause 21, line 37:

?a = 6, ?b = 5, ?n = 65

- tens(6)
- ones(5)
- ?a must be a number
- ?b must be a number
- 65 = 10 \* 6 + 5
- 65 \> 1

### number(66)

Clause 21, line 37:

?a = 6, ?b = 6, ?n = 66

- tens(6)
- ones(6)
- ?a must be a number
- ?b must be a number
- 66 = 10 \* 6 + 6
- 66 \> 1

### number(68)

Clause 21, line 37:

?a = 6, ?b = 8, ?n = 68

- tens(6)
- ones(8)
- ?a must be a number
- ?b must be a number
- 68 = 10 \* 6 + 8
- 68 \> 1

### number(69)

Clause 21, line 37:

?a = 6, ?b = 9, ?n = 69

- tens(6)
- ones(9)
- ?a must be a number
- ?b must be a number
- 69 = 10 \* 6 + 9
- 69 \> 1

### number(70)

Clause 21, line 37:

?a = 6, ?b = 10, ?n = 70

- tens(6)
- ones(10)
- ?a must be a number
- ?b must be a number
- 70 = 10 \* 6 + 10
- 70 \> 1

### number(72)

Clause 21, line 37:

?a = 7, ?b = 2, ?n = 72

- tens(7)
- ones(2)
- ?a must be a number
- ?b must be a number
- 72 = 10 \* 7 + 2
- 72 \> 1

### number(74)

Clause 21, line 37:

?a = 7, ?b = 4, ?n = 74

- tens(7)
- ones(4)
- ?a must be a number
- ?b must be a number
- 74 = 10 \* 7 + 4
- 74 \> 1

### number(75)

Clause 21, line 37:

?a = 7, ?b = 5, ?n = 75

- tens(7)
- ones(5)
- ?a must be a number
- ?b must be a number
- 75 = 10 \* 7 + 5
- 75 \> 1

### number(76)

Clause 21, line 37:

?a = 7, ?b = 6, ?n = 76

- tens(7)
- ones(6)
- ?a must be a number
- ?b must be a number
- 76 = 10 \* 7 + 6
- 76 \> 1

### number(77)

Clause 21, line 37:

?a = 7, ?b = 7, ?n = 77

- tens(7)
- ones(7)
- ?a must be a number
- ?b must be a number
- 77 = 10 \* 7 + 7
- 77 \> 1

### number(78)

Clause 21, line 37:

?a = 7, ?b = 8, ?n = 78

- tens(7)
- ones(8)
- ?a must be a number
- ?b must be a number
- 78 = 10 \* 7 + 8
- 78 \> 1

### number(80)

Clause 21, line 37:

?a = 7, ?b = 10, ?n = 80

- tens(7)
- ones(10)
- ?a must be a number
- ?b must be a number
- 80 = 10 \* 7 + 10
- 80 \> 1

### number(81)

Clause 21, line 37:

?a = 8, ?b = 1, ?n = 81

- tens(8)
- ones(1)
- ?a must be a number
- ?b must be a number
- 81 = 10 \* 8 + 1
- 81 \> 1

### number(82)

Clause 21, line 37:

?a = 8, ?b = 2, ?n = 82

- tens(8)
- ones(2)
- ?a must be a number
- ?b must be a number
- 82 = 10 \* 8 + 2
- 82 \> 1

### number(84)

Clause 21, line 37:

?a = 8, ?b = 4, ?n = 84

- tens(8)
- ones(4)
- ?a must be a number
- ?b must be a number
- 84 = 10 \* 8 + 4
- 84 \> 1

### number(85)

Clause 21, line 37:

?a = 8, ?b = 5, ?n = 85

- tens(8)
- ones(5)
- ?a must be a number
- ?b must be a number
- 85 = 10 \* 8 + 5
- 85 \> 1

### number(86)

Clause 21, line 37:

?a = 8, ?b = 6, ?n = 86

- tens(8)
- ones(6)
- ?a must be a number
- ?b must be a number
- 86 = 10 \* 8 + 6
- 86 \> 1

### number(87)

Clause 21, line 37:

?a = 8, ?b = 7, ?n = 87

- tens(8)
- ones(7)
- ?a must be a number
- ?b must be a number
- 87 = 10 \* 8 + 7
- 87 \> 1

### number(88)

Clause 21, line 37:

?a = 8, ?b = 8, ?n = 88

- tens(8)
- ones(8)
- ?a must be a number
- ?b must be a number
- 88 = 10 \* 8 + 8
- 88 \> 1

### number(90)

Clause 21, line 37:

?a = 8, ?b = 10, ?n = 90

- tens(8)
- ones(10)
- ?a must be a number
- ?b must be a number
- 90 = 10 \* 8 + 10
- 90 \> 1

### number(91)

Clause 21, line 37:

?a = 9, ?b = 1, ?n = 91

- tens(9)
- ones(1)
- ?a must be a number
- ?b must be a number
- 91 = 10 \* 9 + 1
- 91 \> 1

### number(92)

Clause 21, line 37:

?a = 9, ?b = 2, ?n = 92

- tens(9)
- ones(2)
- ?a must be a number
- ?b must be a number
- 92 = 10 \* 9 + 2
- 92 \> 1

### number(93)

Clause 21, line 37:

?a = 9, ?b = 3, ?n = 93

- tens(9)
- ones(3)
- ?a must be a number
- ?b must be a number
- 93 = 10 \* 9 + 3
- 93 \> 1

### number(94)

Clause 21, line 37:

?a = 9, ?b = 4, ?n = 94

- tens(9)
- ones(4)
- ?a must be a number
- ?b must be a number
- 94 = 10 \* 9 + 4
- 94 \> 1

### number(95)

Clause 21, line 37:

?a = 9, ?b = 5, ?n = 95

- tens(9)
- ones(5)
- ?a must be a number
- ?b must be a number
- 95 = 10 \* 9 + 5
- 95 \> 1

### number(96)

Clause 21, line 37:

?a = 9, ?b = 6, ?n = 96

- tens(9)
- ones(6)
- ?a must be a number
- ?b must be a number
- 96 = 10 \* 9 + 6
- 96 \> 1

### number(98)

Clause 21, line 37:

?a = 9, ?b = 8, ?n = 98

- tens(9)
- ones(8)
- ?a must be a number
- ?b must be a number
- 98 = 10 \* 9 + 8
- 98 \> 1

### number(99)

Clause 21, line 37:

?a = 9, ?b = 9, ?n = 99

- tens(9)
- ones(9)
- ?a must be a number
- ?b must be a number
- 99 = 10 \* 9 + 9
- 99 \> 1

### number(100)

Clause 21, line 37:

?a = 9, ?b = 10, ?n = 100

- tens(9)
- ones(10)
- ?a must be a number
- ?b must be a number
- 100 = 10 \* 9 + 10
- 100 \> 1

### struck(4)

Clause 22, line 46:

?n = 4, ?d = 2

- number(4)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 4
- mod(4, 2) = 0

### struck(6)

Clause 22, line 46:

?n = 6, ?d = 2

- number(6)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 6
- mod(6, 2) = 0

### struck(8)

Clause 22, line 46:

?n = 8, ?d = 2

- number(8)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 8
- mod(8, 2) = 0

### struck(9)

Clause 22, line 46:

?n = 9, ?d = 3

- number(9)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 9
- mod(9, 3) = 0

### struck(10)

Clause 22, line 46:

?n = 10, ?d = 2

- number(10)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 10
- mod(10, 2) = 0

### struck(12)

Clause 22, line 46:

?n = 12, ?d = 2

- number(12)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 12
- mod(12, 2) = 0

### struck(14)

Clause 22, line 46:

?n = 14, ?d = 2

- number(14)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 14
- mod(14, 2) = 0

### struck(15)

Clause 22, line 46:

?n = 15, ?d = 3

- number(15)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 15
- mod(15, 3) = 0

### struck(16)

Clause 22, line 46:

?n = 16, ?d = 2

- number(16)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 16
- mod(16, 2) = 0

### struck(18)

Clause 22, line 46:

?n = 18, ?d = 2

- number(18)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 18
- mod(18, 2) = 0

### struck(20)

Clause 22, line 46:

?n = 20, ?d = 2

- number(20)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 20
- mod(20, 2) = 0

### struck(21)

Clause 22, line 46:

?n = 21, ?d = 3

- number(21)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 21
- mod(21, 3) = 0

### struck(22)

Clause 22, line 46:

?n = 22, ?d = 2

- number(22)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 22
- mod(22, 2) = 0

### struck(24)

Clause 22, line 46:

?n = 24, ?d = 2

- number(24)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 24
- mod(24, 2) = 0

### struck(25)

Clause 22, line 46:

?n = 25, ?d = 5

- number(25)
- ones(5)
- ?d must be a number or a date
- 5 \> 1
- ?n must be a number or a date
- 5 \< 25
- mod(25, 5) = 0

### struck(26)

Clause 22, line 46:

?n = 26, ?d = 2

- number(26)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 26
- mod(26, 2) = 0

### struck(27)

Clause 22, line 46:

?n = 27, ?d = 3

- number(27)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 27
- mod(27, 3) = 0

### struck(28)

Clause 22, line 46:

?n = 28, ?d = 2

- number(28)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 28
- mod(28, 2) = 0

### struck(30)

Clause 22, line 46:

?n = 30, ?d = 2

- number(30)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 30
- mod(30, 2) = 0

### struck(32)

Clause 22, line 46:

?n = 32, ?d = 2

- number(32)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 32
- mod(32, 2) = 0

### struck(33)

Clause 22, line 46:

?n = 33, ?d = 3

- number(33)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 33
- mod(33, 3) = 0

### struck(34)

Clause 22, line 46:

?n = 34, ?d = 2

- number(34)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 34
- mod(34, 2) = 0

### struck(35)

Clause 22, line 46:

?n = 35, ?d = 5

- number(35)
- ones(5)
- ?d must be a number or a date
- 5 \> 1
- ?n must be a number or a date
- 5 \< 35
- mod(35, 5) = 0

### struck(36)

Clause 22, line 46:

?n = 36, ?d = 2

- number(36)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 36
- mod(36, 2) = 0

### struck(38)

Clause 22, line 46:

?n = 38, ?d = 2

- number(38)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 38
- mod(38, 2) = 0

### struck(39)

Clause 22, line 46:

?n = 39, ?d = 3

- number(39)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 39
- mod(39, 3) = 0

### struck(40)

Clause 22, line 46:

?n = 40, ?d = 2

- number(40)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 40
- mod(40, 2) = 0

### struck(42)

Clause 22, line 46:

?n = 42, ?d = 2

- number(42)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 42
- mod(42, 2) = 0

### struck(44)

Clause 22, line 46:

?n = 44, ?d = 2

- number(44)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 44
- mod(44, 2) = 0

### struck(45)

Clause 22, line 46:

?n = 45, ?d = 3

- number(45)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 45
- mod(45, 3) = 0

### struck(46)

Clause 22, line 46:

?n = 46, ?d = 2

- number(46)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 46
- mod(46, 2) = 0

### struck(48)

Clause 22, line 46:

?n = 48, ?d = 2

- number(48)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 48
- mod(48, 2) = 0

### struck(49)

Clause 22, line 46:

?n = 49, ?d = 7

- number(49)
- ones(7)
- ?d must be a number or a date
- 7 \> 1
- ?n must be a number or a date
- 7 \< 49
- mod(49, 7) = 0

### struck(50)

Clause 22, line 46:

?n = 50, ?d = 2

- number(50)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 50
- mod(50, 2) = 0

### struck(51)

Clause 22, line 46:

?n = 51, ?d = 3

- number(51)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 51
- mod(51, 3) = 0

### struck(52)

Clause 22, line 46:

?n = 52, ?d = 2

- number(52)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 52
- mod(52, 2) = 0

### struck(54)

Clause 22, line 46:

?n = 54, ?d = 2

- number(54)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 54
- mod(54, 2) = 0

### struck(55)

Clause 22, line 46:

?n = 55, ?d = 5

- number(55)
- ones(5)
- ?d must be a number or a date
- 5 \> 1
- ?n must be a number or a date
- 5 \< 55
- mod(55, 5) = 0

### struck(56)

Clause 22, line 46:

?n = 56, ?d = 2

- number(56)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 56
- mod(56, 2) = 0

### struck(57)

Clause 22, line 46:

?n = 57, ?d = 3

- number(57)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 57
- mod(57, 3) = 0

### struck(58)

Clause 22, line 46:

?n = 58, ?d = 2

- number(58)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 58
- mod(58, 2) = 0

### struck(60)

Clause 22, line 46:

?n = 60, ?d = 2

- number(60)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 60
- mod(60, 2) = 0

### struck(62)

Clause 22, line 46:

?n = 62, ?d = 2

- number(62)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 62
- mod(62, 2) = 0

### struck(63)

Clause 22, line 46:

?n = 63, ?d = 3

- number(63)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 63
- mod(63, 3) = 0

### struck(64)

Clause 22, line 46:

?n = 64, ?d = 2

- number(64)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 64
- mod(64, 2) = 0

### struck(65)

Clause 22, line 46:

?n = 65, ?d = 5

- number(65)
- ones(5)
- ?d must be a number or a date
- 5 \> 1
- ?n must be a number or a date
- 5 \< 65
- mod(65, 5) = 0

### struck(66)

Clause 22, line 46:

?n = 66, ?d = 2

- number(66)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 66
- mod(66, 2) = 0

### struck(68)

Clause 22, line 46:

?n = 68, ?d = 2

- number(68)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 68
- mod(68, 2) = 0

### struck(69)

Clause 22, line 46:

?n = 69, ?d = 3

- number(69)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 69
- mod(69, 3) = 0

### struck(70)

Clause 22, line 46:

?n = 70, ?d = 2

- number(70)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 70
- mod(70, 2) = 0

### struck(72)

Clause 22, line 46:

?n = 72, ?d = 2

- number(72)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 72
- mod(72, 2) = 0

### struck(74)

Clause 22, line 46:

?n = 74, ?d = 2

- number(74)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 74
- mod(74, 2) = 0

### struck(75)

Clause 22, line 46:

?n = 75, ?d = 3

- number(75)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 75
- mod(75, 3) = 0

### struck(76)

Clause 22, line 46:

?n = 76, ?d = 2

- number(76)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 76
- mod(76, 2) = 0

### struck(77)

Clause 22, line 46:

?n = 77, ?d = 7

- number(77)
- ones(7)
- ?d must be a number or a date
- 7 \> 1
- ?n must be a number or a date
- 7 \< 77
- mod(77, 7) = 0

### struck(78)

Clause 22, line 46:

?n = 78, ?d = 2

- number(78)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 78
- mod(78, 2) = 0

### struck(80)

Clause 22, line 46:

?n = 80, ?d = 2

- number(80)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 80
- mod(80, 2) = 0

### struck(81)

Clause 22, line 46:

?n = 81, ?d = 3

- number(81)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 81
- mod(81, 3) = 0

### struck(82)

Clause 22, line 46:

?n = 82, ?d = 2

- number(82)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 82
- mod(82, 2) = 0

### struck(84)

Clause 22, line 46:

?n = 84, ?d = 2

- number(84)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 84
- mod(84, 2) = 0

### struck(85)

Clause 22, line 46:

?n = 85, ?d = 5

- number(85)
- ones(5)
- ?d must be a number or a date
- 5 \> 1
- ?n must be a number or a date
- 5 \< 85
- mod(85, 5) = 0

### struck(86)

Clause 22, line 46:

?n = 86, ?d = 2

- number(86)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 86
- mod(86, 2) = 0

### struck(87)

Clause 22, line 46:

?n = 87, ?d = 3

- number(87)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 87
- mod(87, 3) = 0

### struck(88)

Clause 22, line 46:

?n = 88, ?d = 2

- number(88)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 88
- mod(88, 2) = 0

### struck(90)

Clause 22, line 46:

?n = 90, ?d = 2

- number(90)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 90
- mod(90, 2) = 0

### struck(91)

Clause 22, line 46:

?n = 91, ?d = 7

- number(91)
- ones(7)
- ?d must be a number or a date
- 7 \> 1
- ?n must be a number or a date
- 7 \< 91
- mod(91, 7) = 0

### struck(92)

Clause 22, line 46:

?n = 92, ?d = 2

- number(92)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 92
- mod(92, 2) = 0

### struck(93)

Clause 22, line 46:

?n = 93, ?d = 3

- number(93)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 93
- mod(93, 3) = 0

### struck(94)

Clause 22, line 46:

?n = 94, ?d = 2

- number(94)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 94
- mod(94, 2) = 0

### struck(95)

Clause 22, line 46:

?n = 95, ?d = 5

- number(95)
- ones(5)
- ?d must be a number or a date
- 5 \> 1
- ?n must be a number or a date
- 5 \< 95
- mod(95, 5) = 0

### struck(96)

Clause 22, line 46:

?n = 96, ?d = 2

- number(96)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 96
- mod(96, 2) = 0

### struck(98)

Clause 22, line 46:

?n = 98, ?d = 2

- number(98)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 98
- mod(98, 2) = 0

### struck(99)

Clause 22, line 46:

?n = 99, ?d = 3

- number(99)
- ones(3)
- ?d must be a number or a date
- 3 \> 1
- ?n must be a number or a date
- 3 \< 99
- mod(99, 3) = 0

### struck(100)

Clause 22, line 46:

?n = 100, ?d = 2

- number(100)
- ones(2)
- ?d must be a number or a date
- 2 \> 1
- ?n must be a number or a date
- 2 \< 100
- mod(100, 2) = 0

### question 2(25)

Clause 29, line 81:

?count = 25

- many(25)

### many(25)

Clause 26, line 73:

?list = \[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\], ?count = 25

- primes(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])
- 25 = length(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

### check 1 holds(2)

Clause 31, line 87:

?n = 2

- prime(2)
- number(2)
- not product(2)

### check 1 holds(3)

Clause 31, line 87:

?n = 3

- prime(3)
- number(3)
- not product(3)

### check 1 holds(5)

Clause 31, line 87:

?n = 5

- prime(5)
- number(5)
- not product(5)

### check 1 holds(7)

Clause 31, line 87:

?n = 7

- prime(7)
- number(7)
- not product(7)

### check 1 holds(11)

Clause 31, line 87:

?n = 11

- prime(11)
- number(11)
- not product(11)

### check 1 holds(13)

Clause 31, line 87:

?n = 13

- prime(13)
- number(13)
- not product(13)

### check 1 holds(17)

Clause 31, line 87:

?n = 17

- prime(17)
- number(17)
- not product(17)

### check 1 holds(19)

Clause 31, line 87:

?n = 19

- prime(19)
- number(19)
- not product(19)

### check 1 holds(23)

Clause 31, line 87:

?n = 23

- prime(23)
- number(23)
- not product(23)

### check 1 holds(29)

Clause 31, line 87:

?n = 29

- prime(29)
- number(29)
- not product(29)

### check 1 holds(31)

Clause 31, line 87:

?n = 31

- prime(31)
- number(31)
- not product(31)

### check 1 holds(37)

Clause 31, line 87:

?n = 37

- prime(37)
- number(37)
- not product(37)

### check 1 holds(41)

Clause 31, line 87:

?n = 41

- prime(41)
- number(41)
- not product(41)

### check 1 holds(43)

Clause 31, line 87:

?n = 43

- prime(43)
- number(43)
- not product(43)

### check 1 holds(47)

Clause 31, line 87:

?n = 47

- prime(47)
- number(47)
- not product(47)

### check 1 holds(53)

Clause 31, line 87:

?n = 53

- prime(53)
- number(53)
- not product(53)

### check 1 holds(59)

Clause 31, line 87:

?n = 59

- prime(59)
- number(59)
- not product(59)

### check 1 holds(61)

Clause 31, line 87:

?n = 61

- prime(61)
- number(61)
- not product(61)

### check 1 holds(67)

Clause 31, line 87:

?n = 67

- prime(67)
- number(67)
- not product(67)

### check 1 holds(71)

Clause 31, line 87:

?n = 71

- prime(71)
- number(71)
- not product(71)

### check 1 holds(73)

Clause 31, line 87:

?n = 73

- prime(73)
- number(73)
- not product(73)

### check 1 holds(79)

Clause 31, line 87:

?n = 79

- prime(79)
- number(79)
- not product(79)

### check 1 holds(83)

Clause 31, line 87:

?n = 83

- prime(83)
- number(83)
- not product(83)

### check 1 holds(89)

Clause 31, line 87:

?n = 89

- prime(89)
- number(89)
- not product(89)

### check 1 holds(97)

Clause 31, line 87:

?n = 97

- prime(97)
- number(97)
- not product(97)

### product(4)

Clause 24, line 61:

?a = 2, ?b = 2, ?n = 4

- number(2)
- number(2)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 2
- 2 \* 2 \<= 100
- 4 = 2 \* 2

### product(6)

Clause 24, line 61:

?a = 2, ?b = 3, ?n = 6

- number(2)
- number(3)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 3
- 2 \* 3 \<= 100
- 6 = 2 \* 3

### product(8)

Clause 24, line 61:

?a = 2, ?b = 4, ?n = 8

- number(2)
- number(4)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 4
- 2 \* 4 \<= 100
- 8 = 2 \* 4

### product(10)

Clause 24, line 61:

?a = 2, ?b = 5, ?n = 10

- number(2)
- number(5)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 5
- 2 \* 5 \<= 100
- 10 = 2 \* 5

### product(12)

Clause 24, line 61:

?a = 2, ?b = 6, ?n = 12

- number(2)
- number(6)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 6
- 2 \* 6 \<= 100
- 12 = 2 \* 6

### product(14)

Clause 24, line 61:

?a = 2, ?b = 7, ?n = 14

- number(2)
- number(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 7
- 2 \* 7 \<= 100
- 14 = 2 \* 7

### product(16)

Clause 24, line 61:

?a = 2, ?b = 8, ?n = 16

- number(2)
- number(8)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 8
- 2 \* 8 \<= 100
- 16 = 2 \* 8

### product(18)

Clause 24, line 61:

?a = 2, ?b = 9, ?n = 18

- number(2)
- number(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 9
- 2 \* 9 \<= 100
- 18 = 2 \* 9

### product(20)

Clause 24, line 61:

?a = 2, ?b = 10, ?n = 20

- number(2)
- number(10)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 10
- 2 \* 10 \<= 100
- 20 = 2 \* 10

### product(22)

Clause 24, line 61:

?a = 2, ?b = 11, ?n = 22

- number(2)
- number(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 11
- 2 \* 11 \<= 100
- 22 = 2 \* 11

### product(24)

Clause 24, line 61:

?a = 2, ?b = 12, ?n = 24

- number(2)
- number(12)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 12
- 2 \* 12 \<= 100
- 24 = 2 \* 12

### product(26)

Clause 24, line 61:

?a = 2, ?b = 13, ?n = 26

- number(2)
- number(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 13
- 2 \* 13 \<= 100
- 26 = 2 \* 13

### product(28)

Clause 24, line 61:

?a = 2, ?b = 14, ?n = 28

- number(2)
- number(14)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 14
- 2 \* 14 \<= 100
- 28 = 2 \* 14

### product(30)

Clause 24, line 61:

?a = 2, ?b = 15, ?n = 30

- number(2)
- number(15)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 15
- 2 \* 15 \<= 100
- 30 = 2 \* 15

### product(32)

Clause 24, line 61:

?a = 2, ?b = 16, ?n = 32

- number(2)
- number(16)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 16
- 2 \* 16 \<= 100
- 32 = 2 \* 16

### product(34)

Clause 24, line 61:

?a = 2, ?b = 17, ?n = 34

- number(2)
- number(17)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 17
- 2 \* 17 \<= 100
- 34 = 2 \* 17

### product(36)

Clause 24, line 61:

?a = 2, ?b = 18, ?n = 36

- number(2)
- number(18)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 18
- 2 \* 18 \<= 100
- 36 = 2 \* 18

### product(38)

Clause 24, line 61:

?a = 2, ?b = 19, ?n = 38

- number(2)
- number(19)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 19
- 2 \* 19 \<= 100
- 38 = 2 \* 19

### product(40)

Clause 24, line 61:

?a = 2, ?b = 20, ?n = 40

- number(2)
- number(20)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 20
- 2 \* 20 \<= 100
- 40 = 2 \* 20

### product(42)

Clause 24, line 61:

?a = 2, ?b = 21, ?n = 42

- number(2)
- number(21)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 21
- 2 \* 21 \<= 100
- 42 = 2 \* 21

### product(44)

Clause 24, line 61:

?a = 2, ?b = 22, ?n = 44

- number(2)
- number(22)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 22
- 2 \* 22 \<= 100
- 44 = 2 \* 22

### product(46)

Clause 24, line 61:

?a = 2, ?b = 23, ?n = 46

- number(2)
- number(23)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 23
- 2 \* 23 \<= 100
- 46 = 2 \* 23

### product(48)

Clause 24, line 61:

?a = 2, ?b = 24, ?n = 48

- number(2)
- number(24)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 24
- 2 \* 24 \<= 100
- 48 = 2 \* 24

### product(50)

Clause 24, line 61:

?a = 2, ?b = 25, ?n = 50

- number(2)
- number(25)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 25
- 2 \* 25 \<= 100
- 50 = 2 \* 25

### product(52)

Clause 24, line 61:

?a = 2, ?b = 26, ?n = 52

- number(2)
- number(26)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 26
- 2 \* 26 \<= 100
- 52 = 2 \* 26

### product(54)

Clause 24, line 61:

?a = 2, ?b = 27, ?n = 54

- number(2)
- number(27)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 27
- 2 \* 27 \<= 100
- 54 = 2 \* 27

### product(56)

Clause 24, line 61:

?a = 2, ?b = 28, ?n = 56

- number(2)
- number(28)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 28
- 2 \* 28 \<= 100
- 56 = 2 \* 28

### product(58)

Clause 24, line 61:

?a = 2, ?b = 29, ?n = 58

- number(2)
- number(29)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 29
- 2 \* 29 \<= 100
- 58 = 2 \* 29

### product(60)

Clause 24, line 61:

?a = 2, ?b = 30, ?n = 60

- number(2)
- number(30)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 30
- 2 \* 30 \<= 100
- 60 = 2 \* 30

### product(62)

Clause 24, line 61:

?a = 2, ?b = 31, ?n = 62

- number(2)
- number(31)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 31
- 2 \* 31 \<= 100
- 62 = 2 \* 31

### product(64)

Clause 24, line 61:

?a = 2, ?b = 32, ?n = 64

- number(2)
- number(32)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 32
- 2 \* 32 \<= 100
- 64 = 2 \* 32

### product(66)

Clause 24, line 61:

?a = 2, ?b = 33, ?n = 66

- number(2)
- number(33)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 33
- 2 \* 33 \<= 100
- 66 = 2 \* 33

### product(68)

Clause 24, line 61:

?a = 2, ?b = 34, ?n = 68

- number(2)
- number(34)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 34
- 2 \* 34 \<= 100
- 68 = 2 \* 34

### product(70)

Clause 24, line 61:

?a = 2, ?b = 35, ?n = 70

- number(2)
- number(35)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 35
- 2 \* 35 \<= 100
- 70 = 2 \* 35

### product(72)

Clause 24, line 61:

?a = 2, ?b = 36, ?n = 72

- number(2)
- number(36)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 36
- 2 \* 36 \<= 100
- 72 = 2 \* 36

### product(74)

Clause 24, line 61:

?a = 2, ?b = 37, ?n = 74

- number(2)
- number(37)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 37
- 2 \* 37 \<= 100
- 74 = 2 \* 37

### product(76)

Clause 24, line 61:

?a = 2, ?b = 38, ?n = 76

- number(2)
- number(38)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 38
- 2 \* 38 \<= 100
- 76 = 2 \* 38

### product(78)

Clause 24, line 61:

?a = 2, ?b = 39, ?n = 78

- number(2)
- number(39)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 39
- 2 \* 39 \<= 100
- 78 = 2 \* 39

### product(80)

Clause 24, line 61:

?a = 2, ?b = 40, ?n = 80

- number(2)
- number(40)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 40
- 2 \* 40 \<= 100
- 80 = 2 \* 40

### product(82)

Clause 24, line 61:

?a = 2, ?b = 41, ?n = 82

- number(2)
- number(41)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 41
- 2 \* 41 \<= 100
- 82 = 2 \* 41

### product(84)

Clause 24, line 61:

?a = 2, ?b = 42, ?n = 84

- number(2)
- number(42)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 42
- 2 \* 42 \<= 100
- 84 = 2 \* 42

### product(86)

Clause 24, line 61:

?a = 2, ?b = 43, ?n = 86

- number(2)
- number(43)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 43
- 2 \* 43 \<= 100
- 86 = 2 \* 43

### product(88)

Clause 24, line 61:

?a = 2, ?b = 44, ?n = 88

- number(2)
- number(44)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 44
- 2 \* 44 \<= 100
- 88 = 2 \* 44

### product(90)

Clause 24, line 61:

?a = 2, ?b = 45, ?n = 90

- number(2)
- number(45)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 45
- 2 \* 45 \<= 100
- 90 = 2 \* 45

### product(92)

Clause 24, line 61:

?a = 2, ?b = 46, ?n = 92

- number(2)
- number(46)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 46
- 2 \* 46 \<= 100
- 92 = 2 \* 46

### product(94)

Clause 24, line 61:

?a = 2, ?b = 47, ?n = 94

- number(2)
- number(47)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 47
- 2 \* 47 \<= 100
- 94 = 2 \* 47

### product(96)

Clause 24, line 61:

?a = 2, ?b = 48, ?n = 96

- number(2)
- number(48)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 48
- 2 \* 48 \<= 100
- 96 = 2 \* 48

### product(98)

Clause 24, line 61:

?a = 2, ?b = 49, ?n = 98

- number(2)
- number(49)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 49
- 2 \* 49 \<= 100
- 98 = 2 \* 49

### product(100)

Clause 24, line 61:

?a = 2, ?b = 50, ?n = 100

- number(2)
- number(50)
- ?a must be a number or a date
- ?b must be a number or a date
- 2 \<= 50
- 2 \* 50 \<= 100
- 100 = 2 \* 50

### product(9)

Clause 24, line 61:

?a = 3, ?b = 3, ?n = 9

- number(3)
- number(3)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 3
- 3 \* 3 \<= 100
- 9 = 3 \* 3

### product(15)

Clause 24, line 61:

?a = 3, ?b = 5, ?n = 15

- number(3)
- number(5)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 5
- 3 \* 5 \<= 100
- 15 = 3 \* 5

### product(21)

Clause 24, line 61:

?a = 3, ?b = 7, ?n = 21

- number(3)
- number(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 7
- 3 \* 7 \<= 100
- 21 = 3 \* 7

### product(27)

Clause 24, line 61:

?a = 3, ?b = 9, ?n = 27

- number(3)
- number(9)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 9
- 3 \* 9 \<= 100
- 27 = 3 \* 9

### product(33)

Clause 24, line 61:

?a = 3, ?b = 11, ?n = 33

- number(3)
- number(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 11
- 3 \* 11 \<= 100
- 33 = 3 \* 11

### product(39)

Clause 24, line 61:

?a = 3, ?b = 13, ?n = 39

- number(3)
- number(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 13
- 3 \* 13 \<= 100
- 39 = 3 \* 13

### product(45)

Clause 24, line 61:

?a = 3, ?b = 15, ?n = 45

- number(3)
- number(15)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 15
- 3 \* 15 \<= 100
- 45 = 3 \* 15

### product(51)

Clause 24, line 61:

?a = 3, ?b = 17, ?n = 51

- number(3)
- number(17)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 17
- 3 \* 17 \<= 100
- 51 = 3 \* 17

### product(57)

Clause 24, line 61:

?a = 3, ?b = 19, ?n = 57

- number(3)
- number(19)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 19
- 3 \* 19 \<= 100
- 57 = 3 \* 19

### product(63)

Clause 24, line 61:

?a = 3, ?b = 21, ?n = 63

- number(3)
- number(21)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 21
- 3 \* 21 \<= 100
- 63 = 3 \* 21

### product(69)

Clause 24, line 61:

?a = 3, ?b = 23, ?n = 69

- number(3)
- number(23)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 23
- 3 \* 23 \<= 100
- 69 = 3 \* 23

### product(75)

Clause 24, line 61:

?a = 3, ?b = 25, ?n = 75

- number(3)
- number(25)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 25
- 3 \* 25 \<= 100
- 75 = 3 \* 25

### product(81)

Clause 24, line 61:

?a = 3, ?b = 27, ?n = 81

- number(3)
- number(27)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 27
- 3 \* 27 \<= 100
- 81 = 3 \* 27

### product(87)

Clause 24, line 61:

?a = 3, ?b = 29, ?n = 87

- number(3)
- number(29)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 29
- 3 \* 29 \<= 100
- 87 = 3 \* 29

### product(93)

Clause 24, line 61:

?a = 3, ?b = 31, ?n = 93

- number(3)
- number(31)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 31
- 3 \* 31 \<= 100
- 93 = 3 \* 31

### product(99)

Clause 24, line 61:

?a = 3, ?b = 33, ?n = 99

- number(3)
- number(33)
- ?a must be a number or a date
- ?b must be a number or a date
- 3 \<= 33
- 3 \* 33 \<= 100
- 99 = 3 \* 33

### product(25)

Clause 24, line 61:

?a = 5, ?b = 5, ?n = 25

- number(5)
- number(5)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 5
- 5 \* 5 \<= 100
- 25 = 5 \* 5

### product(35)

Clause 24, line 61:

?a = 5, ?b = 7, ?n = 35

- number(5)
- number(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 7
- 5 \* 7 \<= 100
- 35 = 5 \* 7

### product(55)

Clause 24, line 61:

?a = 5, ?b = 11, ?n = 55

- number(5)
- number(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 11
- 5 \* 11 \<= 100
- 55 = 5 \* 11

### product(65)

Clause 24, line 61:

?a = 5, ?b = 13, ?n = 65

- number(5)
- number(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 13
- 5 \* 13 \<= 100
- 65 = 5 \* 13

### product(85)

Clause 24, line 61:

?a = 5, ?b = 17, ?n = 85

- number(5)
- number(17)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 17
- 5 \* 17 \<= 100
- 85 = 5 \* 17

### product(95)

Clause 24, line 61:

?a = 5, ?b = 19, ?n = 95

- number(5)
- number(19)
- ?a must be a number or a date
- ?b must be a number or a date
- 5 \<= 19
- 5 \* 19 \<= 100
- 95 = 5 \* 19

### product(49)

Clause 24, line 61:

?a = 7, ?b = 7, ?n = 49

- number(7)
- number(7)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 7
- 7 \* 7 \<= 100
- 49 = 7 \* 7

### product(77)

Clause 24, line 61:

?a = 7, ?b = 11, ?n = 77

- number(7)
- number(11)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 11
- 7 \* 11 \<= 100
- 77 = 7 \* 11

### product(91)

Clause 24, line 61:

?a = 7, ?b = 13, ?n = 91

- number(7)
- number(13)
- ?a must be a number or a date
- ?b must be a number or a date
- 7 \<= 13
- 7 \* 13 \<= 100
- 91 = 7 \* 13

## Derived facts

### question 1(?B)

- question 1(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

### primes(?B)

- primes(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

### prime(?B)

- prime(2)
- prime(3)
- prime(5)
- prime(7)
- prime(11)
- prime(13)
- prime(17)
- prime(19)
- prime(23)
- prime(29)
- prime(31)
- prime(37)
- prime(41)
- prime(43)
- prime(47)
- prime(53)
- prime(59)
- prime(61)
- prime(67)
- prime(71)
- prime(73)
- prime(79)
- prime(83)
- prime(89)
- prime(97)

### number(?B)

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

### struck(?B)

- struck(4)
- struck(6)
- struck(8)
- struck(9)
- struck(10)
- struck(12)
- struck(14)
- struck(15)
- struck(16)
- struck(18)
- struck(20)
- struck(21)
- struck(22)
- struck(24)
- struck(25)
- struck(26)
- struck(27)
- struck(28)
- struck(30)
- struck(32)
- struck(33)
- struck(34)
- struck(35)
- struck(36)
- struck(38)
- struck(39)
- struck(40)
- struck(42)
- struck(44)
- struck(45)
- struck(46)
- struck(48)
- struck(49)
- struck(50)
- struck(51)
- struck(52)
- struck(54)
- struck(55)
- struck(56)
- struck(57)
- struck(58)
- struck(60)
- struck(62)
- struck(63)
- struck(64)
- struck(65)
- struck(66)
- struck(68)
- struck(69)
- struck(70)
- struck(72)
- struck(74)
- struck(75)
- struck(76)
- struck(77)
- struck(78)
- struck(80)
- struck(81)
- struck(82)
- struck(84)
- struck(85)
- struck(86)
- struck(87)
- struck(88)
- struck(90)
- struck(91)
- struck(92)
- struck(93)
- struck(94)
- struck(95)
- struck(96)
- struck(98)
- struck(99)
- struck(100)

### question 2(?B)

- question 2(25)

### many(?B)

- many(25)

### check 1 holds(?B)

- check 1 holds(2)
- check 1 holds(3)
- check 1 holds(5)
- check 1 holds(7)
- check 1 holds(11)
- check 1 holds(13)
- check 1 holds(17)
- check 1 holds(19)
- check 1 holds(23)
- check 1 holds(29)
- check 1 holds(31)
- check 1 holds(37)
- check 1 holds(41)
- check 1 holds(43)
- check 1 holds(47)
- check 1 holds(53)
- check 1 holds(59)
- check 1 holds(61)
- check 1 holds(67)
- check 1 holds(71)
- check 1 holds(73)
- check 1 holds(79)
- check 1 holds(83)
- check 1 holds(89)
- check 1 holds(97)

### product(?B)

- product(4)
- product(6)
- product(8)
- product(10)
- product(12)
- product(14)
- product(16)
- product(18)
- product(20)
- product(22)
- product(24)
- product(26)
- product(28)
- product(30)
- product(32)
- product(34)
- product(36)
- product(38)
- product(40)
- product(42)
- product(44)
- product(46)
- product(48)
- product(50)
- product(52)
- product(54)
- product(56)
- product(58)
- product(60)
- product(62)
- product(64)
- product(66)
- product(68)
- product(70)
- product(72)
- product(74)
- product(76)
- product(78)
- product(80)
- product(82)
- product(84)
- product(86)
- product(88)
- product(90)
- product(92)
- product(94)
- product(96)
- product(98)
- product(100)
- product(9)
- product(15)
- product(21)
- product(27)
- product(33)
- product(39)
- product(45)
- product(51)
- product(57)
- product(63)
- product(69)
- product(75)
- product(81)
- product(87)
- product(93)
- product(99)
- product(25)
- product(35)
- product(55)
- product(65)
- product(85)
- product(95)
- product(49)
- product(77)
- product(91)

### check 1 fails(?B)

No answers.

## Calls

### question 1(?A)

- question 1(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

### primes(?B)

- primes(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

### prime(?C)

- prime(2)
- prime(3)
- prime(5)
- prime(7)
- prime(11)
- prime(13)
- prime(17)
- prime(19)
- prime(23)
- prime(29)
- prime(31)
- prime(37)
- prime(41)
- prime(43)
- prime(47)
- prime(53)
- prime(59)
- prime(61)
- prime(67)
- prime(71)
- prime(73)
- prime(79)
- prime(83)
- prime(89)
- prime(97)

### md:list(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\], ?D)

- md:list(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\], \[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

### number(?E)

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

### struck(2)

No.

### struck(3)

No.

### struck(4)

Yes.

### struck(5)

No.

### struck(6)

Yes.

### struck(7)

No.

### struck(8)

Yes.

### struck(9)

Yes.

### struck(10)

Yes.

### struck(11)

No.

### struck(12)

Yes.

### struck(13)

No.

### struck(14)

Yes.

### struck(15)

Yes.

### struck(16)

Yes.

### struck(17)

No.

### struck(18)

Yes.

### struck(19)

No.

### struck(20)

Yes.

### struck(21)

Yes.

### struck(22)

Yes.

### struck(23)

No.

### struck(24)

Yes.

### struck(25)

Yes.

### struck(26)

Yes.

### struck(27)

Yes.

### struck(28)

Yes.

### struck(29)

No.

### struck(30)

Yes.

### struck(31)

No.

### struck(32)

Yes.

### struck(33)

Yes.

### struck(34)

Yes.

### struck(35)

Yes.

### struck(36)

Yes.

### struck(37)

No.

### struck(38)

Yes.

### struck(39)

Yes.

### struck(40)

Yes.

### struck(41)

No.

### struck(42)

Yes.

### struck(43)

No.

### struck(44)

Yes.

### struck(45)

Yes.

### struck(46)

Yes.

### struck(47)

No.

### struck(48)

Yes.

### struck(49)

Yes.

### struck(50)

Yes.

### struck(51)

Yes.

### struck(52)

Yes.

### struck(53)

No.

### struck(54)

Yes.

### struck(55)

Yes.

### struck(56)

Yes.

### struck(57)

Yes.

### struck(58)

Yes.

### struck(59)

No.

### struck(60)

Yes.

### struck(61)

No.

### struck(62)

Yes.

### struck(63)

Yes.

### struck(64)

Yes.

### struck(65)

Yes.

### struck(66)

Yes.

### struck(67)

No.

### struck(68)

Yes.

### struck(69)

Yes.

### struck(70)

Yes.

### struck(71)

No.

### struck(72)

Yes.

### struck(73)

No.

### struck(74)

Yes.

### struck(75)

Yes.

### struck(76)

Yes.

### struck(77)

Yes.

### struck(78)

Yes.

### struck(79)

No.

### struck(80)

Yes.

### struck(81)

Yes.

### struck(82)

Yes.

### struck(83)

No.

### struck(84)

Yes.

### struck(85)

Yes.

### struck(86)

Yes.

### struck(87)

Yes.

### struck(88)

Yes.

### struck(89)

No.

### struck(90)

Yes.

### struck(91)

Yes.

### struck(92)

Yes.

### struck(93)

Yes.

### struck(94)

Yes.

### struck(95)

Yes.

### struck(96)

Yes.

### struck(97)

No.

### struck(98)

Yes.

### struck(99)

Yes.

### struck(100)

Yes.

### question 2(?F)

- question 2(25)

### many(?G)

- many(25)

### md:length(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\], ?H)

- md:length(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\], 25)

### md:list(\[2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97\])

Yes.

### check 1 holds(?I)

- check 1 holds(2)
- check 1 holds(3)
- check 1 holds(5)
- check 1 holds(7)
- check 1 holds(11)
- check 1 holds(13)
- check 1 holds(17)
- check 1 holds(19)
- check 1 holds(23)
- check 1 holds(29)
- check 1 holds(31)
- check 1 holds(37)
- check 1 holds(41)
- check 1 holds(43)
- check 1 holds(47)
- check 1 holds(53)
- check 1 holds(59)
- check 1 holds(61)
- check 1 holds(67)
- check 1 holds(71)
- check 1 holds(73)
- check 1 holds(79)
- check 1 holds(83)
- check 1 holds(89)
- check 1 holds(97)

### number(2)

Yes.

### product(2)

No.

### number(3)

Yes.

### product(3)

No.

### number(5)

Yes.

### product(5)

No.

### number(7)

Yes.

### product(7)

No.

### number(11)

Yes.

### product(11)

No.

### number(13)

Yes.

### product(13)

No.

### number(17)

Yes.

### product(17)

No.

### number(19)

Yes.

### product(19)

No.

### number(23)

Yes.

### product(23)

No.

### number(29)

Yes.

### product(29)

No.

### number(31)

Yes.

### product(31)

No.

### number(37)

Yes.

### product(37)

No.

### number(41)

Yes.

### product(41)

No.

### number(43)

Yes.

### product(43)

No.

### number(47)

Yes.

### product(47)

No.

### number(53)

Yes.

### product(53)

No.

### number(59)

Yes.

### product(59)

No.

### number(61)

Yes.

### product(61)

No.

### number(67)

Yes.

### product(67)

No.

### number(71)

Yes.

### product(71)

No.

### number(73)

Yes.

### product(73)

No.

### number(79)

Yes.

### product(79)

No.

### number(83)

Yes.

### product(83)

No.

### number(89)

Yes.

### product(89)

No.

### number(97)

Yes.

### product(97)

No.

### check 1 fails(?J)

No answers.

### check 1 holds(2)

Yes.

### check 1 holds(3)

Yes.

### check 1 holds(5)

Yes.

### check 1 holds(7)

Yes.

### check 1 holds(11)

Yes.

### check 1 holds(13)

Yes.

### check 1 holds(17)

Yes.

### check 1 holds(19)

Yes.

### check 1 holds(23)

Yes.

### check 1 holds(29)

Yes.

### check 1 holds(31)

Yes.

### check 1 holds(37)

Yes.

### check 1 holds(41)

Yes.

### check 1 holds(43)

Yes.

### check 1 holds(47)

Yes.

### check 1 holds(53)

Yes.

### check 1 holds(59)

Yes.

### check 1 holds(61)

Yes.

### check 1 holds(67)

Yes.

### check 1 holds(71)

Yes.

### check 1 holds(73)

Yes.

### check 1 holds(79)

Yes.

### check 1 holds(83)

Yes.

### check 1 holds(89)

Yes.

### check 1 holds(97)

Yes.

### many(25)

Yes.

### prime(97)

Yes.

### prime(91)

No.
