# Proof in Logic Markdown

## Answers

### status(?name, ?status)

- status(right angle, triangle)
- status(all the same, triangle)
- status(two the same, triangle)
- status(all different, triangle)
- status(decimals, triangle)
- status(flat, line)
- status(too long, impossible)
- status(no side, impossible)

### area(?name, ?area)

- area(right angle, 6)
- area(all the same, 0.433013)
- area(two the same, 12)
- area(all different, 26.832816)
- area(flat, 0)
- area(decimals, 5.846052)

## Check results

### product(?name, ?product)

- [x] product(right angle, 576)
- [x] product(all the same, 3)
- [x] product(two the same, 2304)
- [x] product(all different, 11520)
- [x] product(flat, 0)
- [x] product(decimals, 546.8211)
- [x] product(too long, -105)

### area(?name, ?area)

- [x] area(right angle, 6)
- [x] area(all the same, 0.433013)
- [x] area(two the same, 12)
- [x] area(all different, 26.832816)
- [x] area(flat, 0)
- [x] area(decimals, 5.846052)

### sides(?name, ?a, ?b, ?c)

- [x] sides(right angle, 3, 4, 5)
- [x] sides(all the same, 1, 1, 1)
- [x] sides(two the same, 5, 5, 6)
- [x] sides(all different, 7, 8, 9)
- [x] sides(flat, 1, 2, 3)
- [x] sides(decimals, 2.5, 4.7, 5.1)
- [x] sides(too long, 1, 2, 4)
- [x] sides(no side, 0, 2, 2)

## Steps

### question 1(right angle, triangle)

Clause 15, line 59:

?name = right angle, ?status = triangle

- status(right angle, triangle)

### status(right angle, triangle)

Clause 10, line 31:

?name = right angle, ?product = 576

- product(right angle, 576)
- ?product must be a number or a date
- 576 \> 0

### product(right angle, 576)

Clause 9, line 23:

?name = right angle, ?a = 3, ?b = 4, ?c = 5, ?product = 576

- sides(right angle, 3, 4, 5)
- ?a must be a number or a date
- 3 \> 0
- ?b must be a number or a date
- 4 \> 0
- ?c must be a number or a date
- 5 \> 0
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 576 = (3 + 4 + 5) \* (4 + 5 - 3) \* (5 + 3 - 4) \* (3 + 4 - 5)

### question 1(all the same, triangle)

Clause 15, line 59:

?name = all the same, ?status = triangle

- status(all the same, triangle)

### status(all the same, triangle)

Clause 10, line 31:

?name = all the same, ?product = 3

- product(all the same, 3)
- ?product must be a number or a date
- 3 \> 0

### product(all the same, 3)

Clause 9, line 23:

?name = all the same, ?a = 1, ?b = 1, ?c = 1, ?product = 3

- sides(all the same, 1, 1, 1)
- ?a must be a number or a date
- 1 \> 0
- ?b must be a number or a date
- 1 \> 0
- ?c must be a number or a date
- 1 \> 0
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 3 = (1 + 1 + 1) \* (1 + 1 - 1) \* (1 + 1 - 1) \* (1 + 1 - 1)

### question 1(two the same, triangle)

Clause 15, line 59:

?name = two the same, ?status = triangle

- status(two the same, triangle)

### status(two the same, triangle)

Clause 10, line 31:

?name = two the same, ?product = 2304

- product(two the same, 2304)
- ?product must be a number or a date
- 2304 \> 0

### product(two the same, 2304)

Clause 9, line 23:

?name = two the same, ?a = 5, ?b = 5, ?c = 6, ?product = 2304

- sides(two the same, 5, 5, 6)
- ?a must be a number or a date
- 5 \> 0
- ?b must be a number or a date
- 5 \> 0
- ?c must be a number or a date
- 6 \> 0
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 2304 = (5 + 5 + 6) \* (5 + 6 - 5) \* (6 + 5 - 5) \* (5 + 5 - 6)

### question 1(all different, triangle)

Clause 15, line 59:

?name = all different, ?status = triangle

- status(all different, triangle)

### status(all different, triangle)

Clause 10, line 31:

?name = all different, ?product = 11520

- product(all different, 11520)
- ?product must be a number or a date
- 11520 \> 0

### product(all different, 11520)

Clause 9, line 23:

?name = all different, ?a = 7, ?b = 8, ?c = 9, ?product = 11520

- sides(all different, 7, 8, 9)
- ?a must be a number or a date
- 7 \> 0
- ?b must be a number or a date
- 8 \> 0
- ?c must be a number or a date
- 9 \> 0
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 11520 = (7 + 8 + 9) \* (8 + 9 - 7) \* (9 + 7 - 8) \* (7 + 8 - 9)

### question 1(decimals, triangle)

Clause 15, line 59:

?name = decimals, ?status = triangle

- status(decimals, triangle)

### status(decimals, triangle)

Clause 10, line 31:

?name = decimals, ?product = 546.8211

- product(decimals, 546.8211)
- ?product must be a number or a date
- 546.8211 \> 0

### product(decimals, 546.8211)

Clause 9, line 23:

?name = decimals, ?a = 2.5, ?b = 4.7, ?c = 5.1, ?product = 546.8211

- sides(decimals, 2.5, 4.7, 5.1)
- ?a must be a number or a date
- 2.5 \> 0
- ?b must be a number or a date
- 4.7 \> 0
- ?c must be a number or a date
- 5.1 \> 0
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 546.8211 = (2.5 + 4.7 + 5.1) \* (4.7 + 5.1 - 2.5) \* (5.1 + 2.5 - 4.7) \* (2.5 + 4.7 - 5.1)

### question 1(flat, line)

Clause 15, line 59:

?name = flat, ?status = line

- status(flat, line)

### status(flat, line)

Clause 11, line 36:

?name = flat, ?product = 0

- product(flat, 0)
- 0 = 0

### product(flat, 0)

Clause 9, line 23:

?name = flat, ?a = 1, ?b = 2, ?c = 3, ?product = 0

- sides(flat, 1, 2, 3)
- ?a must be a number or a date
- 1 \> 0
- ?b must be a number or a date
- 2 \> 0
- ?c must be a number or a date
- 3 \> 0
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 0 = (1 + 2 + 3) \* (2 + 3 - 1) \* (3 + 1 - 2) \* (1 + 2 - 3)

### question 1(too long, impossible)

Clause 15, line 59:

?name = too long, ?status = impossible

- status(too long, impossible)

### status(too long, impossible)

Clause 12, line 41:

?name = too long, ?product = -105

- product(too long, -105)
- ?product must be a number or a date
- -105 \< 0

### product(too long, -105)

Clause 9, line 23:

?name = too long, ?a = 1, ?b = 2, ?c = 4, ?product = -105

- sides(too long, 1, 2, 4)
- ?a must be a number or a date
- 1 \> 0
- ?b must be a number or a date
- 2 \> 0
- ?c must be a number or a date
- 4 \> 0
- ?a must be a number
- ?b must be a number
- ?c must be a number
- -105 = (1 + 2 + 4) \* (2 + 4 - 1) \* (4 + 1 - 2) \* (1 + 2 - 4)

### question 1(no side, impossible)

Clause 15, line 59:

?name = no side, ?status = impossible

- status(no side, impossible)

### status(no side, impossible)

Clause 13, line 46:

?name = no side, ?a = 0, ?b = 2, ?c = 2

- sides(no side, 0, 2, 2)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- min(0, min(2, 2)) \<= 0

### question 2(right angle, 6)

Clause 17, line 60:

?name = right angle, ?area = 6

- area(right angle, 6)

### area(right angle, 6)

Clause 14, line 51:

?name = right angle, ?product = 576, ?area = 6

- product(right angle, 576)
- ?product must be a number or a date
- 576 \>= 0
- ?product must be a number
- 6 = round(sqrt(576) / 4 \* 1000000) / 1000000

### question 2(all the same, 0.433013)

Clause 17, line 60:

?name = all the same, ?area = 0.433013

- area(all the same, 0.433013)

### area(all the same, 0.433013)

Clause 14, line 51:

?name = all the same, ?product = 3, ?area = 0.433013

- product(all the same, 3)
- ?product must be a number or a date
- 3 \>= 0
- ?product must be a number
- 0.433013 = round(sqrt(3) / 4 \* 1000000) / 1000000

### question 2(two the same, 12)

Clause 17, line 60:

?name = two the same, ?area = 12

- area(two the same, 12)

### area(two the same, 12)

Clause 14, line 51:

?name = two the same, ?product = 2304, ?area = 12

- product(two the same, 2304)
- ?product must be a number or a date
- 2304 \>= 0
- ?product must be a number
- 12 = round(sqrt(2304) / 4 \* 1000000) / 1000000

### question 2(all different, 26.832816)

Clause 17, line 60:

?name = all different, ?area = 26.832816

- area(all different, 26.832816)

### area(all different, 26.832816)

Clause 14, line 51:

?name = all different, ?product = 11520, ?area = 26.832816

- product(all different, 11520)
- ?product must be a number or a date
- 11520 \>= 0
- ?product must be a number
- 26.832816 = round(sqrt(11520) / 4 \* 1000000) / 1000000

### question 2(flat, 0)

Clause 17, line 60:

?name = flat, ?area = 0

- area(flat, 0)

### area(flat, 0)

Clause 14, line 51:

?name = flat, ?product = 0, ?area = 0

- product(flat, 0)
- ?product must be a number or a date
- 0 \>= 0
- ?product must be a number
- 0 = round(sqrt(0) / 4 \* 1000000) / 1000000

### question 2(decimals, 5.846052)

Clause 17, line 60:

?name = decimals, ?area = 5.846052

- area(decimals, 5.846052)

### area(decimals, 5.846052)

Clause 14, line 51:

?name = decimals, ?product = 546.8211, ?area = 5.846052

- product(decimals, 546.8211)
- ?product must be a number or a date
- 546.8211 \>= 0
- ?product must be a number
- 5.846052 = round(sqrt(546.8211) / 4 \* 1000000) / 1000000

### check 1 holds(right angle, 576)

Clause 19, line 66:

?name = right angle, ?product = 576, ?a = 3, ?b = 4, ?c = 5

- product(right angle, 576)
- sides(right angle, 3, 4, 5)
- ?product must be a number
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 576 = 4 \* 3 ^ 2 \* 4 ^ 2 - (3 ^ 2 + 4 ^ 2 - 5 ^ 2) ^ 2

### check 1 holds(all the same, 3)

Clause 19, line 66:

?name = all the same, ?product = 3, ?a = 1, ?b = 1, ?c = 1

- product(all the same, 3)
- sides(all the same, 1, 1, 1)
- ?product must be a number
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 3 = 4 \* 1 ^ 2 \* 1 ^ 2 - (1 ^ 2 + 1 ^ 2 - 1 ^ 2) ^ 2

### check 1 holds(two the same, 2304)

Clause 19, line 66:

?name = two the same, ?product = 2304, ?a = 5, ?b = 5, ?c = 6

- product(two the same, 2304)
- sides(two the same, 5, 5, 6)
- ?product must be a number
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 2304 = 4 \* 5 ^ 2 \* 5 ^ 2 - (5 ^ 2 + 5 ^ 2 - 6 ^ 2) ^ 2

### check 1 holds(all different, 11520)

Clause 19, line 66:

?name = all different, ?product = 11520, ?a = 7, ?b = 8, ?c = 9

- product(all different, 11520)
- sides(all different, 7, 8, 9)
- ?product must be a number
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 11520 = 4 \* 7 ^ 2 \* 8 ^ 2 - (7 ^ 2 + 8 ^ 2 - 9 ^ 2) ^ 2

### check 1 holds(flat, 0)

Clause 19, line 66:

?name = flat, ?product = 0, ?a = 1, ?b = 2, ?c = 3

- product(flat, 0)
- sides(flat, 1, 2, 3)
- ?product must be a number
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 0 = 4 \* 1 ^ 2 \* 2 ^ 2 - (1 ^ 2 + 2 ^ 2 - 3 ^ 2) ^ 2

### check 1 holds(decimals, 546.8211)

Clause 19, line 66:

?name = decimals, ?product = 546.8211, ?a = 2.5, ?b = 4.7, ?c = 5.1

- product(decimals, 546.8211)
- sides(decimals, 2.5, 4.7, 5.1)
- ?product must be a number
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 546.8211 = 4 \* 2.5 ^ 2 \* 4.7 ^ 2 - (2.5 ^ 2 + 4.7 ^ 2 - 5.1 ^ 2) ^ 2

### check 1 holds(too long, -105)

Clause 19, line 66:

?name = too long, ?product = -105, ?a = 1, ?b = 2, ?c = 4

- product(too long, -105)
- sides(too long, 1, 2, 4)
- ?product must be a number
- ?a must be a number
- ?b must be a number
- ?c must be a number
- -105 = 4 \* 1 ^ 2 \* 2 ^ 2 - (1 ^ 2 + 2 ^ 2 - 4 ^ 2) ^ 2

### check 2 holds(right angle, 6)

Clause 23, line 71:

?name = right angle, ?area = 6, ?product = 576

- area(right angle, 6)
- product(right angle, 576)
- ?area must be a number
- ?product must be a number
- abs(16 \* 6 ^ 2 - 576) \< 0.01

### check 2 holds(all the same, 0.433013)

Clause 23, line 71:

?name = all the same, ?area = 0.433013, ?product = 3

- area(all the same, 0.433013)
- product(all the same, 3)
- ?area must be a number
- ?product must be a number
- abs(16 \* 0.433013 ^ 2 - 3) \< 0.01

### check 2 holds(two the same, 12)

Clause 23, line 71:

?name = two the same, ?area = 12, ?product = 2304

- area(two the same, 12)
- product(two the same, 2304)
- ?area must be a number
- ?product must be a number
- abs(16 \* 12 ^ 2 - 2304) \< 0.01

### check 2 holds(all different, 26.832816)

Clause 23, line 71:

?name = all different, ?area = 26.832816, ?product = 11520

- area(all different, 26.832816)
- product(all different, 11520)
- ?area must be a number
- ?product must be a number
- abs(16 \* 26.832816 ^ 2 - 11520) \< 0.01

### check 2 holds(flat, 0)

Clause 23, line 71:

?name = flat, ?area = 0, ?product = 0

- area(flat, 0)
- product(flat, 0)
- ?area must be a number
- ?product must be a number
- abs(16 \* 0 ^ 2 - 0) \< 0.01

### check 2 holds(decimals, 5.846052)

Clause 23, line 71:

?name = decimals, ?area = 5.846052, ?product = 546.8211

- area(decimals, 5.846052)
- product(decimals, 546.8211)
- ?area must be a number
- ?product must be a number
- abs(16 \* 5.846052 ^ 2 - 546.8211) \< 0.01

### check 3 holds(right angle, 3, 4, 5)

Clause 27, line 78:

?name = right angle, ?a = 3, ?b = 4, ?c = 5, ?any = ?A, `List0` = \[triangle\], `Total0` = 1

- sides(right angle, 3, 4, 5)
- every ?A for status(right angle, ?A): \[triangle\]
- 1 = count(\[triangle\])
- 1 = 1

### check 3 holds(all the same, 1, 1, 1)

Clause 27, line 78:

?name = all the same, ?a = 1, ?b = 1, ?c = 1, ?any = ?A, `List0` = \[triangle\], `Total0` = 1

- sides(all the same, 1, 1, 1)
- every ?A for status(all the same, ?A): \[triangle\]
- 1 = count(\[triangle\])
- 1 = 1

### check 3 holds(two the same, 5, 5, 6)

Clause 27, line 78:

?name = two the same, ?a = 5, ?b = 5, ?c = 6, ?any = ?A, `List0` = \[triangle\], `Total0` = 1

- sides(two the same, 5, 5, 6)
- every ?A for status(two the same, ?A): \[triangle\]
- 1 = count(\[triangle\])
- 1 = 1

### check 3 holds(all different, 7, 8, 9)

Clause 27, line 78:

?name = all different, ?a = 7, ?b = 8, ?c = 9, ?any = ?A, `List0` = \[triangle\], `Total0` = 1

- sides(all different, 7, 8, 9)
- every ?A for status(all different, ?A): \[triangle\]
- 1 = count(\[triangle\])
- 1 = 1

### check 3 holds(flat, 1, 2, 3)

Clause 27, line 78:

?name = flat, ?a = 1, ?b = 2, ?c = 3, ?any = ?A, `List0` = \[line\], `Total0` = 1

- sides(flat, 1, 2, 3)
- every ?A for status(flat, ?A): \[line\]
- 1 = count(\[line\])
- 1 = 1

### check 3 holds(decimals, 2.5, 4.7, 5.1)

Clause 27, line 78:

?name = decimals, ?a = 2.5, ?b = 4.7, ?c = 5.1, ?any = ?A, `List0` = \[triangle\], `Total0` = 1

- sides(decimals, 2.5, 4.7, 5.1)
- every ?A for status(decimals, ?A): \[triangle\]
- 1 = count(\[triangle\])
- 1 = 1

### check 3 holds(too long, 1, 2, 4)

Clause 27, line 78:

?name = too long, ?a = 1, ?b = 2, ?c = 4, ?any = ?A, `List0` = \[impossible\], `Total0` = 1

- sides(too long, 1, 2, 4)
- every ?A for status(too long, ?A): \[impossible\]
- 1 = count(\[impossible\])
- 1 = 1

### check 3 holds(no side, 0, 2, 2)

Clause 27, line 78:

?name = no side, ?a = 0, ?b = 2, ?c = 2, ?any = ?A, `List0` = \[impossible\], `Total0` = 1

- sides(no side, 0, 2, 2)
- every ?A for status(no side, ?A): \[impossible\]
- 1 = count(\[impossible\])
- 1 = 1

## Derived facts

### question 1(?B, ?C)

- question 1(right angle, triangle)
- question 1(all the same, triangle)
- question 1(two the same, triangle)
- question 1(all different, triangle)
- question 1(decimals, triangle)
- question 1(flat, line)
- question 1(too long, impossible)
- question 1(no side, impossible)

### status(?B, ?C)

- status(right angle, triangle)
- status(all the same, triangle)
- status(two the same, triangle)
- status(all different, triangle)
- status(decimals, triangle)
- status(flat, line)
- status(too long, impossible)
- status(no side, impossible)

### product(?B, ?C)

- product(right angle, 576)
- product(all the same, 3)
- product(two the same, 2304)
- product(all different, 11520)
- product(flat, 0)
- product(decimals, 546.8211)
- product(too long, -105)

### question 2(?B, ?C)

- question 2(right angle, 6)
- question 2(all the same, 0.433013)
- question 2(two the same, 12)
- question 2(all different, 26.832816)
- question 2(flat, 0)
- question 2(decimals, 5.846052)

### area(?B, ?C)

- area(right angle, 6)
- area(all the same, 0.433013)
- area(two the same, 12)
- area(all different, 26.832816)
- area(flat, 0)
- area(decimals, 5.846052)

### check 1 holds(?B, ?C)

- check 1 holds(right angle, 576)
- check 1 holds(all the same, 3)
- check 1 holds(two the same, 2304)
- check 1 holds(all different, 11520)
- check 1 holds(flat, 0)
- check 1 holds(decimals, 546.8211)
- check 1 holds(too long, -105)

### check 1 fails(?B, ?C)

No answers.

### check 2 holds(?B, ?C)

- check 2 holds(right angle, 6)
- check 2 holds(all the same, 0.433013)
- check 2 holds(two the same, 12)
- check 2 holds(all different, 26.832816)
- check 2 holds(flat, 0)
- check 2 holds(decimals, 5.846052)

### check 2 fails(?B, ?C)

No answers.

### check 3 holds(?B, ?C, ?D, ?E)

- check 3 holds(right angle, 3, 4, 5)
- check 3 holds(all the same, 1, 1, 1)
- check 3 holds(two the same, 5, 5, 6)
- check 3 holds(all different, 7, 8, 9)
- check 3 holds(flat, 1, 2, 3)
- check 3 holds(decimals, 2.5, 4.7, 5.1)
- check 3 holds(too long, 1, 2, 4)
- check 3 holds(no side, 0, 2, 2)

### check 3 fails(?B, ?C, ?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(right angle, triangle)
- question 1(all the same, triangle)
- question 1(two the same, triangle)
- question 1(all different, triangle)
- question 1(decimals, triangle)
- question 1(flat, line)
- question 1(too long, impossible)
- question 1(no side, impossible)

### status(?C, ?D)

- status(right angle, triangle)
- status(all the same, triangle)
- status(two the same, triangle)
- status(all different, triangle)
- status(decimals, triangle)
- status(flat, line)
- status(too long, impossible)
- status(no side, impossible)

### product(?E, ?F)

- product(right angle, 576)
- product(all the same, 3)
- product(two the same, 2304)
- product(all different, 11520)
- product(flat, 0)
- product(decimals, 546.8211)
- product(too long, -105)

### md:ordered(576)

Yes.

### md:number(576)

Yes.

### md:compare(gt, 576, 0)

Yes.

### md:order(576, 0, ?G)

- md:order(576, 0, "\>")

### md:srl\_compare(576, 0, ?H)

- md:srl\_compare(576, 0, "\>")

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:compare(gt, 3, 0)

Yes.

### md:order(3, 0, ?I)

- md:order(3, 0, "\>")

### md:srl\_compare(3, 0, ?J)

- md:srl\_compare(3, 0, "\>")

### md:ordered(2304)

Yes.

### md:number(2304)

Yes.

### md:compare(gt, 2304, 0)

Yes.

### md:order(2304, 0, ?K)

- md:order(2304, 0, "\>")

### md:srl\_compare(2304, 0, ?L)

- md:srl\_compare(2304, 0, "\>")

### md:ordered(11520)

Yes.

### md:number(11520)

Yes.

### md:compare(gt, 11520, 0)

Yes.

### md:order(11520, 0, ?M)

- md:order(11520, 0, "\>")

### md:srl\_compare(11520, 0, ?N)

- md:srl\_compare(11520, 0, "\>")

### md:ordered(0)

Yes.

### md:number(0)

Yes.

### md:compare(gt, 0, 0)

No.

### md:order(0, 0, ?O)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?P)

- md:srl\_compare(0, 0, "=")

### md:ordered(546.8211)

Yes.

### md:number(546.8211)

Yes.

### md:compare(gt, 546.8211, 0)

Yes.

### md:order(546.8211, 0, ?Q)

- md:order(546.8211, 0, "\>")

### md:srl\_compare(5468211, 0, ?R)

- md:srl\_compare(5468211, 0, "\>")

### md:ordered(-105)

Yes.

### md:number(-105)

Yes.

### md:compare(gt, -105, 0)

No.

### md:order(-105, 0, ?S)

- md:order(-105, 0, "\<")

### md:srl\_compare(-105, 0, ?T)

- md:srl\_compare(-105, 0, "\<")

### md:compare(lt, 576, 0)

No.

### md:compare(lt, 3, 0)

No.

### md:compare(lt, 2304, 0)

No.

### md:compare(lt, 11520, 0)

No.

### md:compare(lt, 0, 0)

No.

### md:compare(lt, 546.8211, 0)

No.

### md:compare(lt, -105, 0)

Yes.

### md:number(4)

Yes.

### md:number(5)

Yes.

### md:compare(le, `min(3, min(4, 5))`, 0)

No.

### md:eval(`min(3, min(4, 5))`, ?U)

- md:eval(`min(3, min(4, 5))`, 3)

### md:eval\_args(\[3, `min(4, 5)`\], ?V)

- md:eval\_args(\[3, `min(4, 5)`\], \[3, 4\])

### md:eval(`min(4, 5)`, ?W)

- md:eval(`min(4, 5)`, 4)

### md:eval\_args(\[4, 5\], ?X)

- md:eval\_args(\[4, 5\], \[4, 5\])

### md:apply(min, \[4, 5\], ?Y)

- md:apply(min, \[4, 5\], 4)

### md:calculate(min, \[4, 5\], ?Z)

- md:calculate(min, \[4, 5\], 4)

### md:order(4, 5, ?A1)

- md:order(4, 5, "\<")

### md:srl\_compare(4, 5, ?B1)

- md:srl\_compare(4, 5, "\<")

### md:apply(min, \[3, 4\], ?C1)

- md:apply(min, \[3, 4\], 3)

### md:calculate(min, \[3, 4\], ?D1)

- md:calculate(min, \[3, 4\], 3)

### md:order(3, 4, ?E1)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?F1)

- md:srl\_compare(3, 4, "\<")

### md:number(1)

Yes.

### md:compare(le, `min(1, min(1, 1))`, 0)

No.

### md:eval(`min(1, min(1, 1))`, ?G1)

- md:eval(`min(1, min(1, 1))`, 1)

### md:eval\_args(\[1, `min(1, 1)`\], ?H1)

- md:eval\_args(\[1, `min(1, 1)`\], \[1, 1\])

### md:eval(`min(1, 1)`, ?I1)

- md:eval(`min(1, 1)`, 1)

### md:eval\_args(\[1, 1\], ?J1)

- md:eval\_args(\[1, 1\], \[1, 1\])

### md:apply(min, \[1, 1\], ?K1)

- md:apply(min, \[1, 1\], 1)

### md:calculate(min, \[1, 1\], ?L1)

- md:calculate(min, \[1, 1\], 1)

### md:order(1, 1, ?M1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?N1)

- md:srl\_compare(1, 1, "=")

### md:order(1, 0, ?O1)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?P1)

- md:srl\_compare(1, 0, "\>")

### md:number(6)

Yes.

### md:compare(le, `min(5, min(5, 6))`, 0)

No.

### md:eval(`min(5, min(5, 6))`, ?Q1)

- md:eval(`min(5, min(5, 6))`, 5)

### md:eval\_args(\[5, `min(5, 6)`\], ?R1)

- md:eval\_args(\[5, `min(5, 6)`\], \[5, 5\])

### md:eval(`min(5, 6)`, ?S1)

- md:eval(`min(5, 6)`, 5)

### md:eval\_args(\[5, 6\], ?T1)

- md:eval\_args(\[5, 6\], \[5, 6\])

### md:apply(min, \[5, 6\], ?U1)

- md:apply(min, \[5, 6\], 5)

### md:calculate(min, \[5, 6\], ?V1)

- md:calculate(min, \[5, 6\], 5)

### md:order(5, 6, ?W1)

- md:order(5, 6, "\<")

### md:srl\_compare(5, 6, ?X1)

- md:srl\_compare(5, 6, "\<")

### md:apply(min, \[5, 5\], ?Y1)

- md:apply(min, \[5, 5\], 5)

### md:calculate(min, \[5, 5\], ?Z1)

- md:calculate(min, \[5, 5\], 5)

### md:order(5, 5, ?A2)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?B2)

- md:srl\_compare(5, 5, "=")

### md:order(5, 0, ?C2)

- md:order(5, 0, "\>")

### md:srl\_compare(5, 0, ?D2)

- md:srl\_compare(5, 0, "\>")

### md:number(7)

Yes.

### md:number(8)

Yes.

### md:number(9)

Yes.

### md:compare(le, `min(7, min(8, 9))`, 0)

No.

### md:eval(`min(7, min(8, 9))`, ?E2)

- md:eval(`min(7, min(8, 9))`, 7)

### md:eval\_args(\[7, `min(8, 9)`\], ?F2)

- md:eval\_args(\[7, `min(8, 9)`\], \[7, 8\])

### md:eval(`min(8, 9)`, ?G2)

- md:eval(`min(8, 9)`, 8)

### md:eval\_args(\[8, 9\], ?H2)

- md:eval\_args(\[8, 9\], \[8, 9\])

### md:apply(min, \[8, 9\], ?I2)

- md:apply(min, \[8, 9\], 8)

### md:calculate(min, \[8, 9\], ?J2)

- md:calculate(min, \[8, 9\], 8)

### md:order(8, 9, ?K2)

- md:order(8, 9, "\<")

### md:srl\_compare(8, 9, ?L2)

- md:srl\_compare(8, 9, "\<")

### md:apply(min, \[7, 8\], ?M2)

- md:apply(min, \[7, 8\], 7)

### md:calculate(min, \[7, 8\], ?N2)

- md:calculate(min, \[7, 8\], 7)

### md:order(7, 8, ?O2)

- md:order(7, 8, "\<")

### md:srl\_compare(7, 8, ?P2)

- md:srl\_compare(7, 8, "\<")

### md:order(7, 0, ?Q2)

- md:order(7, 0, "\>")

### md:srl\_compare(7, 0, ?R2)

- md:srl\_compare(7, 0, "\>")

### md:number(2)

Yes.

### md:compare(le, `min(1, min(2, 3))`, 0)

No.

### md:eval(`min(1, min(2, 3))`, ?S2)

- md:eval(`min(1, min(2, 3))`, 1)

### md:eval\_args(\[1, `min(2, 3)`\], ?T2)

- md:eval\_args(\[1, `min(2, 3)`\], \[1, 2\])

### md:eval(`min(2, 3)`, ?U2)

- md:eval(`min(2, 3)`, 2)

### md:eval\_args(\[2, 3\], ?V2)

- md:eval\_args(\[2, 3\], \[2, 3\])

### md:apply(min, \[2, 3\], ?W2)

- md:apply(min, \[2, 3\], 2)

### md:calculate(min, \[2, 3\], ?X2)

- md:calculate(min, \[2, 3\], 2)

### md:order(2, 3, ?Y2)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?Z2)

- md:srl\_compare(2, 3, "\<")

### md:apply(min, \[1, 2\], ?A3)

- md:apply(min, \[1, 2\], 1)

### md:calculate(min, \[1, 2\], ?B3)

- md:calculate(min, \[1, 2\], 1)

### md:order(1, 2, ?C3)

- md:order(1, 2, "\<")

### md:srl\_compare(1, 2, ?D3)

- md:srl\_compare(1, 2, "\<")

### md:number(2.5)

Yes.

### md:number(4.7)

Yes.

### md:number(5.1)

Yes.

### md:compare(le, `min(decimal(25, 1), min(decimal(47, 1), decimal(51, 1)))`, 0)

No.

### md:eval(`min(decimal(25, 1), min(decimal(47, 1), decimal(51, 1)))`, ?E3)

- md:eval(`min(decimal(25, 1), min(decimal(47, 1), decimal(51, 1)))`, 2.5)

### md:eval\_args(\[2.5, `min(decimal(47, 1), decimal(51, 1))`\], ?F3)

- md:eval\_args(\[2.5, `min(decimal(47, 1), decimal(51, 1))`\], \[2.5, 4.7\])

### md:eval(`min(decimal(47, 1), decimal(51, 1))`, ?G3)

- md:eval(`min(decimal(47, 1), decimal(51, 1))`, 4.7)

### md:eval\_args(\[4.7, 5.1\], ?H3)

- md:eval\_args(\[4.7, 5.1\], \[4.7, 5.1\])

### md:apply(min, \[4.7, 5.1\], ?I3)

- md:apply(min, \[4.7, 5.1\], 4.7)

### md:calculate(min, \[4.7, 5.1\], ?J3)

- md:calculate(min, \[4.7, 5.1\], 4.7)

### md:order(4.7, 5.1, ?K3)

- md:order(4.7, 5.1, "\<")

### md:srl\_compare(47, 51, ?L3)

- md:srl\_compare(47, 51, "\<")

### md:apply(min, \[2.5, 4.7\], ?M3)

- md:apply(min, \[2.5, 4.7\], 2.5)

### md:calculate(min, \[2.5, 4.7\], ?N3)

- md:calculate(min, \[2.5, 4.7\], 2.5)

### md:order(2.5, 4.7, ?O3)

- md:order(2.5, 4.7, "\<")

### md:srl\_compare(25, 47, ?P3)

- md:srl\_compare(25, 47, "\<")

### md:order(2.5, 0, ?Q3)

- md:order(2.5, 0, "\>")

### md:srl\_compare(25, 0, ?R3)

- md:srl\_compare(25, 0, "\>")

### md:compare(le, `min(1, min(2, 4))`, 0)

No.

### md:eval(`min(1, min(2, 4))`, ?S3)

- md:eval(`min(1, min(2, 4))`, 1)

### md:eval\_args(\[1, `min(2, 4)`\], ?T3)

- md:eval\_args(\[1, `min(2, 4)`\], \[1, 2\])

### md:eval(`min(2, 4)`, ?U3)

- md:eval(`min(2, 4)`, 2)

### md:eval\_args(\[2, 4\], ?V3)

- md:eval\_args(\[2, 4\], \[2, 4\])

### md:apply(min, \[2, 4\], ?W3)

- md:apply(min, \[2, 4\], 2)

### md:calculate(min, \[2, 4\], ?X3)

- md:calculate(min, \[2, 4\], 2)

### md:order(2, 4, ?Y3)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?Z3)

- md:srl\_compare(2, 4, "\<")

### md:compare(le, `min(0, min(2, 2))`, 0)

Yes.

### md:eval(`min(0, min(2, 2))`, ?A4)

- md:eval(`min(0, min(2, 2))`, 0)

### md:eval\_args(\[0, `min(2, 2)`\], ?B4)

- md:eval\_args(\[0, `min(2, 2)`\], \[0, 2\])

### md:eval(`min(2, 2)`, ?C4)

- md:eval(`min(2, 2)`, 2)

### md:eval\_args(\[2, 2\], ?D4)

- md:eval\_args(\[2, 2\], \[2, 2\])

### md:apply(min, \[2, 2\], ?E4)

- md:apply(min, \[2, 2\], 2)

### md:calculate(min, \[2, 2\], ?F4)

- md:calculate(min, \[2, 2\], 2)

### md:order(2, 2, ?G4)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?H4)

- md:srl\_compare(2, 2, "=")

### md:apply(min, \[0, 2\], ?I4)

- md:apply(min, \[0, 2\], 0)

### md:calculate(min, \[0, 2\], ?J4)

- md:calculate(min, \[0, 2\], 0)

### md:order(0, 2, ?K4)

- md:order(0, 2, "\<")

### md:srl\_compare(0, 2, ?L4)

- md:srl\_compare(0, 2, "\<")

### md:ordered(4)

Yes.

### md:compare(gt, 4, 0)

Yes.

### md:order(4, 0, ?M4)

- md:order(4, 0, "\>")

### md:srl\_compare(4, 0, ?N4)

- md:srl\_compare(4, 0, "\>")

### md:ordered(5)

Yes.

### md:compare(gt, 5, 0)

Yes.

### md:is(?O4, md:native(`mul(mul(mul(add(add(3, 4), 5), sub(add(4, 5), 3)), sub(add(5, 3), 4)), sub(add(3, 4), 5))`, \[3, 4, 5\]))

- md:is(576, md:native(`mul(mul(mul(add(add(3, 4), 5), sub(add(4, 5), 3)), sub(add(5, 3), 4)), sub(add(3, 4), 5))`, \[3, 4, 5\]))

### md:eval(md:native(`mul(mul(mul(add(add(3, 4), 5), sub(add(4, 5), 3)), sub(add(5, 3), 4)), sub(add(3, 4), 5))`, \[3, 4, 5\]), ?P4)

- md:eval(md:native(`mul(mul(mul(add(add(3, 4), 5), sub(add(4, 5), 3)), sub(add(5, 3), 4)), sub(add(3, 4), 5))`, \[3, 4, 5\]), 576)

### md:all\_native(\[3, 4, 5\])

Yes.

### md:all\_native(\[5\])

Yes.

### md:ordered(1)

Yes.

### md:compare(gt, 1, 0)

Yes.

### md:is(?O4, md:native(`mul(mul(mul(add(add(1, 1), 1), sub(add(1, 1), 1)), sub(add(1, 1), 1)), sub(add(1, 1), 1))`, \[1, 1, 1\]))

- md:is(3, md:native(`mul(mul(mul(add(add(1, 1), 1), sub(add(1, 1), 1)), sub(add(1, 1), 1)), sub(add(1, 1), 1))`, \[1, 1, 1\]))

### md:eval(md:native(`mul(mul(mul(add(add(1, 1), 1), sub(add(1, 1), 1)), sub(add(1, 1), 1)), sub(add(1, 1), 1))`, \[1, 1, 1\]), ?Q4)

- md:eval(md:native(`mul(mul(mul(add(add(1, 1), 1), sub(add(1, 1), 1)), sub(add(1, 1), 1)), sub(add(1, 1), 1))`, \[1, 1, 1\]), 3)

### md:all\_native(\[1, 1, 1\])

Yes.

### md:all\_native(\[1\])

Yes.

### md:ordered(6)

Yes.

### md:compare(gt, 6, 0)

Yes.

### md:order(6, 0, ?R4)

- md:order(6, 0, "\>")

### md:srl\_compare(6, 0, ?S4)

- md:srl\_compare(6, 0, "\>")

### md:is(?O4, md:native(`mul(mul(mul(add(add(5, 5), 6), sub(add(5, 6), 5)), sub(add(6, 5), 5)), sub(add(5, 5), 6))`, \[5, 5, 6\]))

- md:is(2304, md:native(`mul(mul(mul(add(add(5, 5), 6), sub(add(5, 6), 5)), sub(add(6, 5), 5)), sub(add(5, 5), 6))`, \[5, 5, 6\]))

### md:eval(md:native(`mul(mul(mul(add(add(5, 5), 6), sub(add(5, 6), 5)), sub(add(6, 5), 5)), sub(add(5, 5), 6))`, \[5, 5, 6\]), ?T4)

- md:eval(md:native(`mul(mul(mul(add(add(5, 5), 6), sub(add(5, 6), 5)), sub(add(6, 5), 5)), sub(add(5, 5), 6))`, \[5, 5, 6\]), 2304)

### md:all\_native(\[5, 5, 6\])

Yes.

### md:all\_native(\[6\])

Yes.

### md:ordered(7)

Yes.

### md:compare(gt, 7, 0)

Yes.

### md:ordered(8)

Yes.

### md:compare(gt, 8, 0)

Yes.

### md:order(8, 0, ?U4)

- md:order(8, 0, "\>")

### md:srl\_compare(8, 0, ?V4)

- md:srl\_compare(8, 0, "\>")

### md:ordered(9)

Yes.

### md:compare(gt, 9, 0)

Yes.

### md:order(9, 0, ?W4)

- md:order(9, 0, "\>")

### md:srl\_compare(9, 0, ?X4)

- md:srl\_compare(9, 0, "\>")

### md:is(?O4, md:native(`mul(mul(mul(add(add(7, 8), 9), sub(add(8, 9), 7)), sub(add(9, 7), 8)), sub(add(7, 8), 9))`, \[7, 8, 9\]))

- md:is(11520, md:native(`mul(mul(mul(add(add(7, 8), 9), sub(add(8, 9), 7)), sub(add(9, 7), 8)), sub(add(7, 8), 9))`, \[7, 8, 9\]))

### md:eval(md:native(`mul(mul(mul(add(add(7, 8), 9), sub(add(8, 9), 7)), sub(add(9, 7), 8)), sub(add(7, 8), 9))`, \[7, 8, 9\]), ?Y4)

- md:eval(md:native(`mul(mul(mul(add(add(7, 8), 9), sub(add(8, 9), 7)), sub(add(9, 7), 8)), sub(add(7, 8), 9))`, \[7, 8, 9\]), 11520)

### md:all\_native(\[7, 8, 9\])

Yes.

### md:all\_native(\[9\])

Yes.

### md:ordered(2)

Yes.

### md:compare(gt, 2, 0)

Yes.

### md:order(2, 0, ?Z4)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?A5)

- md:srl\_compare(2, 0, "\>")

### md:is(?O4, md:native(`mul(mul(mul(add(add(1, 2), 3), sub(add(2, 3), 1)), sub(add(3, 1), 2)), sub(add(1, 2), 3))`, \[1, 2, 3\]))

- md:is(0, md:native(`mul(mul(mul(add(add(1, 2), 3), sub(add(2, 3), 1)), sub(add(3, 1), 2)), sub(add(1, 2), 3))`, \[1, 2, 3\]))

### md:eval(md:native(`mul(mul(mul(add(add(1, 2), 3), sub(add(2, 3), 1)), sub(add(3, 1), 2)), sub(add(1, 2), 3))`, \[1, 2, 3\]), ?B5)

- md:eval(md:native(`mul(mul(mul(add(add(1, 2), 3), sub(add(2, 3), 1)), sub(add(3, 1), 2)), sub(add(1, 2), 3))`, \[1, 2, 3\]), 0)

### md:all\_native(\[1, 2, 3\])

Yes.

### md:all\_native(\[3\])

Yes.

### md:ordered(2.5)

Yes.

### md:compare(gt, 2.5, 0)

Yes.

### md:ordered(4.7)

Yes.

### md:compare(gt, 4.7, 0)

Yes.

### md:order(4.7, 0, ?C5)

- md:order(4.7, 0, "\>")

### md:srl\_compare(47, 0, ?D5)

- md:srl\_compare(47, 0, "\>")

### md:ordered(5.1)

Yes.

### md:compare(gt, 5.1, 0)

Yes.

### md:order(5.1, 0, ?E5)

- md:order(5.1, 0, "\>")

### md:srl\_compare(51, 0, ?F5)

- md:srl\_compare(51, 0, "\>")

### md:is(?O4, md:native(`mul(mul(mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))), sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1))), sub(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)))`, \[2.5, 4.7, 5.1\]))

- md:is(546.8211, md:native(`mul(mul(mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))), sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1))), sub(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)))`, \[2.5, 4.7, 5.1\]))

### md:eval(md:native(`mul(mul(mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))), sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1))), sub(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)))`, \[2.5, 4.7, 5.1\]), ?G5)

- md:eval(md:native(`mul(mul(mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))), sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1))), sub(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)))`, \[2.5, 4.7, 5.1\]), 546.8211)

### md:all\_native(\[2.5, 4.7, 5.1\])

No.

### md:eval(`mul(mul(mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))), sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1))), sub(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)))`, ?H5)

- md:eval(`mul(mul(mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))), sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1))), sub(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)))`, 546.8211)

### md:eval\_args(\[`mul(mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))), sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1)))`, `sub(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1))`\], ?I5)

- md:eval\_args(\[`mul(mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))), sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1)))`, `sub(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1))`\], \[260.391, 2.1\])

### md:eval(`mul(mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))), sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1)))`, ?J5)

- md:eval(`mul(mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))), sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1)))`, 260.391)

### md:eval\_args(\[`mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1)))`, `sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1))`\], ?K5)

- md:eval\_args(\[`mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1)))`, `sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1))`\], \[89.79, 2.9\])

### md:eval(`mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1)))`, ?L5)

- md:eval(`mul(add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1)), sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1)))`, 89.79)

### md:eval\_args(\[`add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1))`, `sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))`\], ?M5)

- md:eval\_args(\[`add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1))`, `sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))`\], \[12.3, 7.3\])

### md:eval(`add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1))`, ?N5)

- md:eval(`add(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1))`, 12.3)

### md:eval\_args(\[`add(decimal(25, 1), decimal(47, 1))`, 5.1\], ?O5)

- md:eval\_args(\[`add(decimal(25, 1), decimal(47, 1))`, 5.1\], \[7.2, 5.1\])

### md:eval(`add(decimal(25, 1), decimal(47, 1))`, ?P5)

- md:eval(`add(decimal(25, 1), decimal(47, 1))`, 7.2)

### md:eval\_args(\[2.5, 4.7\], ?Q5)

- md:eval\_args(\[2.5, 4.7\], \[2.5, 4.7\])

### md:apply(add, \[2.5, 4.7\], ?R5)

- md:apply(add, \[2.5, 4.7\], 7.2)

### md:calculate(add, \[2.5, 4.7\], ?S5)

- md:calculate(add, \[2.5, 4.7\], 7.2)

### md:shortest(72, 1, ?T5)

- md:shortest(72, 1, 7.2)

### md:apply(add, \[7.2, 5.1\], ?U5)

- md:apply(add, \[7.2, 5.1\], 12.3)

### md:calculate(add, \[7.2, 5.1\], ?V5)

- md:calculate(add, \[7.2, 5.1\], 12.3)

### md:shortest(123, 1, ?W5)

- md:shortest(123, 1, 12.3)

### md:eval(`sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))`, ?X5)

- md:eval(`sub(add(decimal(47, 1), decimal(51, 1)), decimal(25, 1))`, 7.3)

### md:eval\_args(\[`add(decimal(47, 1), decimal(51, 1))`, 2.5\], ?Y5)

- md:eval\_args(\[`add(decimal(47, 1), decimal(51, 1))`, 2.5\], \[9.8, 2.5\])

### md:eval(`add(decimal(47, 1), decimal(51, 1))`, ?Z5)

- md:eval(`add(decimal(47, 1), decimal(51, 1))`, 9.8)

### md:apply(add, \[4.7, 5.1\], ?A6)

- md:apply(add, \[4.7, 5.1\], 9.8)

### md:calculate(add, \[4.7, 5.1\], ?B6)

- md:calculate(add, \[4.7, 5.1\], 9.8)

### md:shortest(98, 1, ?C6)

- md:shortest(98, 1, 9.8)

### md:apply(sub, \[9.8, 2.5\], ?D6)

- md:apply(sub, \[9.8, 2.5\], 7.3)

### md:calculate(sub, \[9.8, 2.5\], ?E6)

- md:calculate(sub, \[9.8, 2.5\], 7.3)

### md:shortest(73, 1, ?F6)

- md:shortest(73, 1, 7.3)

### md:apply(mul, \[12.3, 7.3\], ?G6)

- md:apply(mul, \[12.3, 7.3\], 89.79)

### md:calculate(mul, \[12.3, 7.3\], ?H6)

- md:calculate(mul, \[12.3, 7.3\], 89.79)

### md:shortest(8979, 2, ?I6)

- md:shortest(8979, 2, 89.79)

### md:eval(`sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1))`, ?J6)

- md:eval(`sub(add(decimal(51, 1), decimal(25, 1)), decimal(47, 1))`, 2.9)

### md:eval\_args(\[`add(decimal(51, 1), decimal(25, 1))`, 4.7\], ?K6)

- md:eval\_args(\[`add(decimal(51, 1), decimal(25, 1))`, 4.7\], \[7.6, 4.7\])

### md:eval(`add(decimal(51, 1), decimal(25, 1))`, ?L6)

- md:eval(`add(decimal(51, 1), decimal(25, 1))`, 7.6)

### md:eval\_args(\[5.1, 2.5\], ?M6)

- md:eval\_args(\[5.1, 2.5\], \[5.1, 2.5\])

### md:apply(add, \[5.1, 2.5\], ?N6)

- md:apply(add, \[5.1, 2.5\], 7.6)

### md:calculate(add, \[5.1, 2.5\], ?O6)

- md:calculate(add, \[5.1, 2.5\], 7.6)

### md:shortest(76, 1, ?P6)

- md:shortest(76, 1, 7.6)

### md:apply(sub, \[7.6, 4.7\], ?Q6)

- md:apply(sub, \[7.6, 4.7\], 2.9)

### md:calculate(sub, \[7.6, 4.7\], ?R6)

- md:calculate(sub, \[7.6, 4.7\], 2.9)

### md:shortest(29, 1, ?S6)

- md:shortest(29, 1, 2.9)

### md:apply(mul, \[89.79, 2.9\], ?T6)

- md:apply(mul, \[89.79, 2.9\], 260.391)

### md:calculate(mul, \[89.79, 2.9\], ?U6)

- md:calculate(mul, \[89.79, 2.9\], 260.391)

### md:shortest(260391, 3, ?V6)

- md:shortest(260391, 3, 260.391)

### md:eval(`sub(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1))`, ?W6)

- md:eval(`sub(add(decimal(25, 1), decimal(47, 1)), decimal(51, 1))`, 2.1)

### md:apply(sub, \[7.2, 5.1\], ?X6)

- md:apply(sub, \[7.2, 5.1\], 2.1)

### md:calculate(sub, \[7.2, 5.1\], ?Y6)

- md:calculate(sub, \[7.2, 5.1\], 2.1)

### md:shortest(21, 1, ?Z6)

- md:shortest(21, 1, 2.1)

### md:apply(mul, \[260.391, 2.1\], ?A7)

- md:apply(mul, \[260.391, 2.1\], 546.8211)

### md:calculate(mul, \[260.391, 2.1\], ?B7)

- md:calculate(mul, \[260.391, 2.1\], 546.8211)

### md:shortest(5468211, 4, ?C7)

- md:shortest(5468211, 4, 546.8211)

### md:is(?O4, md:native(`mul(mul(mul(add(add(1, 2), 4), sub(add(2, 4), 1)), sub(add(4, 1), 2)), sub(add(1, 2), 4))`, \[1, 2, 4\]))

- md:is(-105, md:native(`mul(mul(mul(add(add(1, 2), 4), sub(add(2, 4), 1)), sub(add(4, 1), 2)), sub(add(1, 2), 4))`, \[1, 2, 4\]))

### md:eval(md:native(`mul(mul(mul(add(add(1, 2), 4), sub(add(2, 4), 1)), sub(add(4, 1), 2)), sub(add(1, 2), 4))`, \[1, 2, 4\]), ?D7)

- md:eval(md:native(`mul(mul(mul(add(add(1, 2), 4), sub(add(2, 4), 1)), sub(add(4, 1), 2)), sub(add(1, 2), 4))`, \[1, 2, 4\]), -105)

### md:all\_native(\[1, 2, 4\])

Yes.

### md:all\_native(\[4\])

Yes.

### question 2(?E7, ?F7)

- question 2(right angle, 6)
- question 2(all the same, 0.433013)
- question 2(two the same, 12)
- question 2(all different, 26.832816)
- question 2(flat, 0)
- question 2(decimals, 5.846052)

### area(?G7, ?H7)

- area(right angle, 6)
- area(all the same, 0.433013)
- area(two the same, 12)
- area(all different, 26.832816)
- area(flat, 0)
- area(decimals, 5.846052)

### md:compare(ge, 576, 0)

Yes.

### md:is(?I7, `div(round(mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000)), 1000000)`)

- md:is(6, `div(round(mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000)), 1000000)`)

### md:eval(`div(round(mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000)), 1000000)`, ?J7)

- md:eval(`div(round(mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000)), 1000000)`, 6)

### md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000))`, 1000000\], ?K7)

- md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000))`, 1000000\], \[6000000, 1000000\])

### md:eval(`round(mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000))`, ?L7)

- md:eval(`round(mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000))`, 6000000)

### md:eval\_args(\[`mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000)`\], ?M7)

- md:eval\_args(\[`mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000)`\], \[6000000.0e0\])

### md:eval(`mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000)`, ?N7)

- md:eval(`mul(div(struct('md:native', sqrt(576), [576]), 4), 1000000)`, 6000000.0e0)

### md:eval\_args(\[`div(struct('md:native', sqrt(576), [576]), 4)`, 1000000\], ?O7)

- md:eval\_args(\[`div(struct('md:native', sqrt(576), [576]), 4)`, 1000000\], \[6.0e0, 1000000\])

### md:eval(`div(struct('md:native', sqrt(576), [576]), 4)`, ?P7)

- md:eval(`div(struct('md:native', sqrt(576), [576]), 4)`, 6.0e0)

### md:eval\_args(\[md:native(`sqrt(576)`, \[576\]), 4\], ?Q7)

- md:eval\_args(\[md:native(`sqrt(576)`, \[576\]), 4\], \[24.0e0, 4\])

### md:eval(md:native(`sqrt(576)`, \[576\]), ?R7)

- md:eval(md:native(`sqrt(576)`, \[576\]), 24.0e0)

### md:all\_native(\[576\])

Yes.

### md:apply(div, \[24.0e0, 4\], ?S7)

- md:apply(div, \[24.0e0, 4\], 6.0e0)

### md:floats(\[24.0e0, 4\], \[?T7, ?U7\])

- md:floats(\[24.0e0, 4\], \[24.0e0, 4.0e0\])

### md:floats(\[4\], \[?V7\])

- md:floats(\[4\], \[4.0e0\])

### md:float(4, ?W7)

- md:float(4, 4.0e0)

### md:floats("\[\]", "\[\]")

Yes.

### md:apply(mul, \[6.0e0, 1000000\], ?X7)

- md:apply(mul, \[6.0e0, 1000000\], 6000000.0e0)

### md:floats(\[6.0e0, 1000000\], \[?Y7, ?Z7\])

- md:floats(\[6.0e0, 1000000\], \[6.0e0, 1000000.0e0\])

### md:floats(\[1000000\], \[?A8\])

- md:floats(\[1000000\], \[1000000.0e0\])

### md:float(1000000, ?B8)

- md:float(1000000, 1000000.0e0)

### md:apply(round, \[6000000.0e0\], ?C8)

- md:apply(round, \[6000000.0e0\], 6000000)

### md:apply(div, \[6000000, 1000000\], ?D8)

- md:apply(div, \[6000000, 1000000\], 6)

### md:calculate(div, \[6000000, 1000000\], ?E8)

- md:calculate(div, \[6000000, 1000000\], 6)

### md:srl\_calculate(div, `decimal(6000000, 0)`, `decimal(1000000, 0)`, `decimal(F8, G8)`)

- md:srl\_calculate(div, `decimal(6000000, 0)`, `decimal(1000000, 0)`, `decimal(6, 0)`)

### md:srl\_decimal\_places(1, 6, ?H8)

- md:srl\_decimal\_places(1, 6, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?I8, ?J8)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?K8, ?L8)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?M8, ?N8)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?O8, ?P8)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 6, 1, 0, 0, ?Q8)

- md:srl\_decimal\_precision(1, 6, 1, 0, 0, 0)

### md:srl\_decimal\_round(6, 0, 1, ?R8)

- md:srl\_decimal\_round(6, 0, 1, 6)

### md:srl\_decimal\_round\_(-1, 6, ?S8)

- md:srl\_decimal\_round\_(-1, 6, 6)

### md:srl\_decimal\_quotient\_sign(6000000, 1000000, 6, ?T8)

- md:srl\_decimal\_quotient\_sign(6000000, 1000000, 6, 6)

### md:srl\_float\_operand(`decimal(6000000, 0)`)

No.

### md:shortest(6, 0, ?U8)

- md:shortest(6, 0, 6)

### md:compare(ge, 3, 0)

Yes.

### md:is(?I7, `div(round(mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000)), 1000000)`)

- md:is(0.433013, `div(round(mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000)), 1000000)`)

### md:eval(`div(round(mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000)), 1000000)`, ?V8)

- md:eval(`div(round(mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000)), 1000000)`, 0.433013)

### md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000))`, 1000000\], ?W8)

- md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000))`, 1000000\], \[433013, 1000000\])

### md:eval(`round(mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000))`, ?X8)

- md:eval(`round(mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000))`, 433013)

### md:eval\_args(\[`mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000)`\], ?Y8)

- md:eval\_args(\[`mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000)`\], \[433012.7018922193e0\])

### md:eval(`mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000)`, ?Z8)

- md:eval(`mul(div(struct('md:native', sqrt(3), [3]), 4), 1000000)`, 433012.7018922193e0)

### md:eval\_args(\[`div(struct('md:native', sqrt(3), [3]), 4)`, 1000000\], ?A9)

- md:eval\_args(\[`div(struct('md:native', sqrt(3), [3]), 4)`, 1000000\], \[0.4330127018922193e0, 1000000\])

### md:eval(`div(struct('md:native', sqrt(3), [3]), 4)`, ?B9)

- md:eval(`div(struct('md:native', sqrt(3), [3]), 4)`, 0.4330127018922193e0)

### md:eval\_args(\[md:native(`sqrt(3)`, \[3\]), 4\], ?C9)

- md:eval\_args(\[md:native(`sqrt(3)`, \[3\]), 4\], \[1.7320508075688772e0, 4\])

### md:eval(md:native(`sqrt(3)`, \[3\]), ?D9)

- md:eval(md:native(`sqrt(3)`, \[3\]), 1.7320508075688772e0)

### md:apply(div, \[1.7320508075688772e0, 4\], ?E9)

- md:apply(div, \[1.7320508075688772e0, 4\], 0.4330127018922193e0)

### md:floats(\[1.7320508075688772e0, 4\], \[?F9, ?G9\])

- md:floats(\[1.7320508075688772e0, 4\], \[1.7320508075688772e0, 4.0e0\])

### md:apply(mul, \[0.4330127018922193e0, 1000000\], ?H9)

- md:apply(mul, \[0.4330127018922193e0, 1000000\], 433012.7018922193e0)

### md:floats(\[0.4330127018922193e0, 1000000\], \[?I9, ?J9\])

- md:floats(\[0.4330127018922193e0, 1000000\], \[0.4330127018922193e0, 1000000.0e0\])

### md:apply(round, \[433012.7018922193e0\], ?K9)

- md:apply(round, \[433012.7018922193e0\], 433013)

### md:apply(div, \[433013, 1000000\], ?L9)

- md:apply(div, \[433013, 1000000\], 0.433013)

### md:calculate(div, \[433013, 1000000\], ?M9)

- md:calculate(div, \[433013, 1000000\], 0.433013)

### md:srl\_calculate(div, `decimal(433013, 0)`, `decimal(1000000, 0)`, `decimal(N9, O9)`)

- md:srl\_calculate(div, `decimal(433013, 0)`, `decimal(1000000, 0)`, 0.433013)

### md:srl\_decimal\_places(1000000, 433013, ?P9)

- md:srl\_decimal\_places(1000000, 433013, 6)

### md:srl\_decimal\_factors(1000000, 2, 0, ?Q9, ?R9)

- md:srl\_decimal\_factors(1000000, 2, 0, 15625, 6)

### md:srl\_decimal\_factors\_(1000000, 2, 0, ?S9, ?T9)

- md:srl\_decimal\_factors\_(1000000, 2, 0, 15625, 6)

### md:srl\_decimal\_factors\_(500000, 2, 1, ?U9, ?V9)

- md:srl\_decimal\_factors\_(500000, 2, 1, 15625, 6)

### md:srl\_decimal\_factors\_(250000, 2, 2, ?W9, ?X9)

- md:srl\_decimal\_factors\_(250000, 2, 2, 15625, 6)

### md:srl\_decimal\_factors\_(125000, 2, 3, ?Y9, ?Z9)

- md:srl\_decimal\_factors\_(125000, 2, 3, 15625, 6)

### md:srl\_decimal\_factors\_(62500, 2, 4, ?A10, ?B10)

- md:srl\_decimal\_factors\_(62500, 2, 4, 15625, 6)

### md:srl\_decimal\_factors\_(31250, 2, 5, ?C10, ?D10)

- md:srl\_decimal\_factors\_(31250, 2, 5, 15625, 6)

### md:srl\_decimal\_factors\_(15625, 2, 6, ?E10, ?F10)

- md:srl\_decimal\_factors\_(15625, 2, 6, 15625, 6)

### md:srl\_decimal\_factors(15625, 5, 0, ?G10, ?H10)

- md:srl\_decimal\_factors(15625, 5, 0, 1, 6)

### md:srl\_decimal\_factors\_(15625, 5, 0, ?I10, ?J10)

- md:srl\_decimal\_factors\_(15625, 5, 0, 1, 6)

### md:srl\_decimal\_factors\_(3125, 5, 1, ?K10, ?L10)

- md:srl\_decimal\_factors\_(3125, 5, 1, 1, 6)

### md:srl\_decimal\_factors\_(625, 5, 2, ?M10, ?N10)

- md:srl\_decimal\_factors\_(625, 5, 2, 1, 6)

### md:srl\_decimal\_factors\_(125, 5, 3, ?O10, ?P10)

- md:srl\_decimal\_factors\_(125, 5, 3, 1, 6)

### md:srl\_decimal\_factors\_(25, 5, 4, ?Q10, ?R10)

- md:srl\_decimal\_factors\_(25, 5, 4, 1, 6)

### md:srl\_decimal\_factors\_(5, 5, 5, ?S10, ?T10)

- md:srl\_decimal\_factors\_(5, 5, 5, 1, 6)

### md:srl\_decimal\_factors\_(1, 5, 6, ?U10, ?V10)

- md:srl\_decimal\_factors\_(1, 5, 6, 1, 6)

### md:srl\_decimal\_precision(1, 433013, 1000000, 6, 6, ?W10)

- md:srl\_decimal\_precision(1, 433013, 1000000, 6, 6, 6)

### md:srl\_decimal\_round(433013, 0, 1000000, ?X10)

- md:srl\_decimal\_round(433013, 0, 1000000, 433013)

### md:srl\_decimal\_round\_(-1000000, 433013, ?Y10)

- md:srl\_decimal\_round\_(-1000000, 433013, 433013)

### md:srl\_decimal\_quotient\_sign(433013, 1000000, 433013, ?Z10)

- md:srl\_decimal\_quotient\_sign(433013, 1000000, 433013, 433013)

### md:srl\_float\_operand(`decimal(433013, 0)`)

No.

### md:shortest(433013, 6, ?A11)

- md:shortest(433013, 6, 0.433013)

### md:compare(ge, 2304, 0)

Yes.

### md:is(?I7, `div(round(mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000)), 1000000)`)

- md:is(12, `div(round(mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000)), 1000000)`)

### md:eval(`div(round(mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000)), 1000000)`, ?B11)

- md:eval(`div(round(mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000)), 1000000)`, 12)

### md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000))`, 1000000\], ?C11)

- md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000))`, 1000000\], \[12000000, 1000000\])

### md:eval(`round(mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000))`, ?D11)

- md:eval(`round(mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000))`, 12000000)

### md:eval\_args(\[`mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000)`\], ?E11)

- md:eval\_args(\[`mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000)`\], \[12000000.0e0\])

### md:eval(`mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000)`, ?F11)

- md:eval(`mul(div(struct('md:native', sqrt(2304), [2304]), 4), 1000000)`, 12000000.0e0)

### md:eval\_args(\[`div(struct('md:native', sqrt(2304), [2304]), 4)`, 1000000\], ?G11)

- md:eval\_args(\[`div(struct('md:native', sqrt(2304), [2304]), 4)`, 1000000\], \[12.0e0, 1000000\])

### md:eval(`div(struct('md:native', sqrt(2304), [2304]), 4)`, ?H11)

- md:eval(`div(struct('md:native', sqrt(2304), [2304]), 4)`, 12.0e0)

### md:eval\_args(\[md:native(`sqrt(2304)`, \[2304\]), 4\], ?I11)

- md:eval\_args(\[md:native(`sqrt(2304)`, \[2304\]), 4\], \[48.0e0, 4\])

### md:eval(md:native(`sqrt(2304)`, \[2304\]), ?J11)

- md:eval(md:native(`sqrt(2304)`, \[2304\]), 48.0e0)

### md:all\_native(\[2304\])

Yes.

### md:apply(div, \[48.0e0, 4\], ?K11)

- md:apply(div, \[48.0e0, 4\], 12.0e0)

### md:floats(\[48.0e0, 4\], \[?L11, ?M11\])

- md:floats(\[48.0e0, 4\], \[48.0e0, 4.0e0\])

### md:apply(mul, \[12.0e0, 1000000\], ?N11)

- md:apply(mul, \[12.0e0, 1000000\], 12000000.0e0)

### md:floats(\[12.0e0, 1000000\], \[?O11, ?P11\])

- md:floats(\[12.0e0, 1000000\], \[12.0e0, 1000000.0e0\])

### md:apply(round, \[12000000.0e0\], ?Q11)

- md:apply(round, \[12000000.0e0\], 12000000)

### md:apply(div, \[12000000, 1000000\], ?R11)

- md:apply(div, \[12000000, 1000000\], 12)

### md:calculate(div, \[12000000, 1000000\], ?S11)

- md:calculate(div, \[12000000, 1000000\], 12)

### md:srl\_calculate(div, `decimal(12000000, 0)`, `decimal(1000000, 0)`, `decimal(T11, U11)`)

- md:srl\_calculate(div, `decimal(12000000, 0)`, `decimal(1000000, 0)`, `decimal(12, 0)`)

### md:srl\_decimal\_places(1, 12, ?V11)

- md:srl\_decimal\_places(1, 12, 0)

### md:srl\_decimal\_precision(1, 12, 1, 0, 0, ?W11)

- md:srl\_decimal\_precision(1, 12, 1, 0, 0, 0)

### md:srl\_decimal\_round(12, 0, 1, ?X11)

- md:srl\_decimal\_round(12, 0, 1, 12)

### md:srl\_decimal\_round\_(-1, 12, ?Y11)

- md:srl\_decimal\_round\_(-1, 12, 12)

### md:srl\_decimal\_quotient\_sign(12000000, 1000000, 12, ?Z11)

- md:srl\_decimal\_quotient\_sign(12000000, 1000000, 12, 12)

### md:srl\_float\_operand(`decimal(12000000, 0)`)

No.

### md:shortest(12, 0, ?A12)

- md:shortest(12, 0, 12)

### md:compare(ge, 11520, 0)

Yes.

### md:is(?I7, `div(round(mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000)), 1000000)`)

- md:is(26.832816, `div(round(mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000)), 1000000)`)

### md:eval(`div(round(mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000)), 1000000)`, ?B12)

- md:eval(`div(round(mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000)), 1000000)`, 26.832816)

### md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000))`, 1000000\], ?C12)

- md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000))`, 1000000\], \[26832816, 1000000\])

### md:eval(`round(mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000))`, ?D12)

- md:eval(`round(mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000))`, 26832816)

### md:eval\_args(\[`mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000)`\], ?E12)

- md:eval\_args(\[`mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000)`\], \[26832815.72999748e0\])

### md:eval(`mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000)`, ?F12)

- md:eval(`mul(div(struct('md:native', sqrt(11520), [11520]), 4), 1000000)`, 26832815.72999748e0)

### md:eval\_args(\[`div(struct('md:native', sqrt(11520), [11520]), 4)`, 1000000\], ?G12)

- md:eval\_args(\[`div(struct('md:native', sqrt(11520), [11520]), 4)`, 1000000\], \[26.832815729997478e0, 1000000\])

### md:eval(`div(struct('md:native', sqrt(11520), [11520]), 4)`, ?H12)

- md:eval(`div(struct('md:native', sqrt(11520), [11520]), 4)`, 26.832815729997478e0)

### md:eval\_args(\[md:native(`sqrt(11520)`, \[11520\]), 4\], ?I12)

- md:eval\_args(\[md:native(`sqrt(11520)`, \[11520\]), 4\], \[107.33126291998991e0, 4\])

### md:eval(md:native(`sqrt(11520)`, \[11520\]), ?J12)

- md:eval(md:native(`sqrt(11520)`, \[11520\]), 107.33126291998991e0)

### md:all\_native(\[11520\])

Yes.

### md:apply(div, \[107.33126291998991e0, 4\], ?K12)

- md:apply(div, \[107.33126291998991e0, 4\], 26.832815729997478e0)

### md:floats(\[107.33126291998991e0, 4\], \[?L12, ?M12\])

- md:floats(\[107.33126291998991e0, 4\], \[107.33126291998991e0, 4.0e0\])

### md:apply(mul, \[26.832815729997478e0, 1000000\], ?N12)

- md:apply(mul, \[26.832815729997478e0, 1000000\], 26832815.72999748e0)

### md:floats(\[26.832815729997478e0, 1000000\], \[?O12, ?P12\])

- md:floats(\[26.832815729997478e0, 1000000\], \[26.832815729997478e0, 1000000.0e0\])

### md:apply(round, \[26832815.72999748e0\], ?Q12)

- md:apply(round, \[26832815.72999748e0\], 26832816)

### md:apply(div, \[26832816, 1000000\], ?R12)

- md:apply(div, \[26832816, 1000000\], 26.832816)

### md:calculate(div, \[26832816, 1000000\], ?S12)

- md:calculate(div, \[26832816, 1000000\], 26.832816)

### md:srl\_calculate(div, `decimal(26832816, 0)`, `decimal(1000000, 0)`, `decimal(T12, U12)`)

- md:srl\_calculate(div, `decimal(26832816, 0)`, `decimal(1000000, 0)`, 26.832816)

### md:srl\_decimal\_places(62500, 1677051, ?V12)

- md:srl\_decimal\_places(62500, 1677051, 6)

### md:srl\_decimal\_factors(62500, 2, 0, ?W12, ?X12)

- md:srl\_decimal\_factors(62500, 2, 0, 15625, 2)

### md:srl\_decimal\_factors\_(62500, 2, 0, ?Y12, ?Z12)

- md:srl\_decimal\_factors\_(62500, 2, 0, 15625, 2)

### md:srl\_decimal\_factors\_(31250, 2, 1, ?A13, ?B13)

- md:srl\_decimal\_factors\_(31250, 2, 1, 15625, 2)

### md:srl\_decimal\_factors\_(15625, 2, 2, ?C13, ?D13)

- md:srl\_decimal\_factors\_(15625, 2, 2, 15625, 2)

### md:srl\_decimal\_precision(1, 1677051, 62500, 2, 6, ?E13)

- md:srl\_decimal\_precision(1, 1677051, 62500, 2, 6, 6)

### md:srl\_decimal\_round(26832816, 0, 62500, ?F13)

- md:srl\_decimal\_round(26832816, 0, 62500, 26832816)

### md:srl\_decimal\_round\_(-62500, 26832816, ?G13)

- md:srl\_decimal\_round\_(-62500, 26832816, 26832816)

### md:srl\_decimal\_quotient\_sign(26832816, 1000000, 26832816, ?H13)

- md:srl\_decimal\_quotient\_sign(26832816, 1000000, 26832816, 26832816)

### md:srl\_float\_operand(`decimal(26832816, 0)`)

No.

### md:shortest(26832816, 6, ?I13)

- md:shortest(26832816, 6, 26.832816)

### md:compare(ge, 0, 0)

Yes.

### md:is(?I7, `div(round(mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000)), 1000000)`)

- md:is(0, `div(round(mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000)), 1000000)`)

### md:eval(`div(round(mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000)), 1000000)`, ?J13)

- md:eval(`div(round(mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000)), 1000000)`, 0)

### md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000))`, 1000000\], ?K13)

- md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000))`, 1000000\], \[0, 1000000\])

### md:eval(`round(mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000))`, ?L13)

- md:eval(`round(mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000))`, 0)

### md:eval\_args(\[`mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000)`\], ?M13)

- md:eval\_args(\[`mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000)`\], \[0.0e0\])

### md:eval(`mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000)`, ?N13)

- md:eval(`mul(div(struct('md:native', sqrt(0), [0]), 4), 1000000)`, 0.0e0)

### md:eval\_args(\[`div(struct('md:native', sqrt(0), [0]), 4)`, 1000000\], ?O13)

- md:eval\_args(\[`div(struct('md:native', sqrt(0), [0]), 4)`, 1000000\], \[0.0e0, 1000000\])

### md:eval(`div(struct('md:native', sqrt(0), [0]), 4)`, ?P13)

- md:eval(`div(struct('md:native', sqrt(0), [0]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`sqrt(0)`, \[0\]), 4\], ?Q13)

- md:eval\_args(\[md:native(`sqrt(0)`, \[0\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`sqrt(0)`, \[0\]), ?R13)

- md:eval(md:native(`sqrt(0)`, \[0\]), 0.0e0)

### md:all\_native(\[0\])

Yes.

### md:apply(div, \[0.0e0, 4\], ?S13)

- md:apply(div, \[0.0e0, 4\], 0.0e0)

### md:floats(\[0.0e0, 4\], \[?T13, ?U13\])

- md:floats(\[0.0e0, 4\], \[0.0e0, 4.0e0\])

### md:apply(mul, \[0.0e0, 1000000\], ?V13)

- md:apply(mul, \[0.0e0, 1000000\], 0.0e0)

### md:floats(\[0.0e0, 1000000\], \[?W13, ?X13\])

- md:floats(\[0.0e0, 1000000\], \[0.0e0, 1000000.0e0\])

### md:apply(round, \[0.0e0\], ?Y13)

- md:apply(round, \[0.0e0\], 0)

### md:apply(div, \[0, 1000000\], ?Z13)

- md:apply(div, \[0, 1000000\], 0)

### md:calculate(div, \[0, 1000000\], ?A14)

- md:calculate(div, \[0, 1000000\], 0)

### md:srl\_calculate(div, `decimal(0, 0)`, `decimal(1000000, 0)`, `decimal(B14, C14)`)

- md:srl\_calculate(div, `decimal(0, 0)`, `decimal(1000000, 0)`, `decimal(0, 0)`)

### md:srl\_decimal\_places(1, 0, ?D14)

- md:srl\_decimal\_places(1, 0, 0)

### md:srl\_decimal\_precision(1, 0, 1, 0, 0, ?E14)

- md:srl\_decimal\_precision(1, 0, 1, 0, 0, 0)

### md:srl\_decimal\_round(0, 0, 1, ?F14)

- md:srl\_decimal\_round(0, 0, 1, 0)

### md:srl\_decimal\_round\_(-1, 0, ?G14)

- md:srl\_decimal\_round\_(-1, 0, 0)

### md:srl\_decimal\_quotient\_sign(0, 1000000, 0, ?H14)

- md:srl\_decimal\_quotient\_sign(0, 1000000, 0, 0)

### md:srl\_float\_operand(`decimal(0, 0)`)

No.

### md:shortest(0, 0, ?I14)

- md:shortest(0, 0, 0)

### md:compare(ge, 546.8211, 0)

Yes.

### md:is(?I7, `div(round(mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000)), 1000000)`)

- md:is(5.846052, `div(round(mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000)), 1000000)`)

### md:eval(`div(round(mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000)), 1000000)`, ?J14)

- md:eval(`div(round(mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000)), 1000000)`, 5.846052)

### md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000))`, 1000000\], ?K14)

- md:eval\_args(\[`round(mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000))`, 1000000\], \[5846052, 1000000\])

### md:eval(`round(mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000))`, ?L14)

- md:eval(`round(mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000))`, 5846052)

### md:eval\_args(\[`mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000)`\], ?M14)

- md:eval\_args(\[`mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000)`\], \[5846051.552116181e0\])

### md:eval(`mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000)`, ?N14)

- md:eval(`mul(div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4), 1000000)`, 5846051.552116181e0)

### md:eval\_args(\[`div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4)`, 1000000\], ?O14)

- md:eval\_args(\[`div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4)`, 1000000\], \[5.84605155211618e0, 1000000\])

### md:eval(`div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4)`, ?P14)

- md:eval(`div(struct('md:native', sqrt(decimal(5468211, 4)), [decimal(5468211, 4)]), 4)`, 5.84605155211618e0)

### md:eval\_args(\[md:native(`sqrt(decimal(5468211, 4))`, \[546.8211\]), 4\], ?Q14)

- md:eval\_args(\[md:native(`sqrt(decimal(5468211, 4))`, \[546.8211\]), 4\], \[23.38420620846472e0, 4\])

### md:eval(md:native(`sqrt(decimal(5468211, 4))`, \[546.8211\]), ?R14)

- md:eval(md:native(`sqrt(decimal(5468211, 4))`, \[546.8211\]), 23.38420620846472e0)

### md:all\_native(\[546.8211\])

No.

### md:eval(`sqrt(decimal(5468211, 4))`, ?S14)

- md:eval(`sqrt(decimal(5468211, 4))`, 23.38420620846472e0)

### md:eval\_args(\[546.8211\], ?T14)

- md:eval\_args(\[546.8211\], \[546.8211\])

### md:apply(sqrt, \[546.8211\], ?U14)

- md:apply(sqrt, \[546.8211\], 23.38420620846472e0)

### md:floats(\[546.8211\], \[?V14\])

- md:floats(\[546.8211\], \[546.8211e0\])

### md:float(546.8211, ?W14)

- md:float(546.8211, 546.8211e0)

### md:srl\_float\_value(546.8211, ?X14)

- md:srl\_float\_value(546.8211, 546.8211e0)

### md:srl\_float\_operand(546.8211)

No.

### md:srl\_decimal\_lexical(546.8211, ?Y14)

- md:srl\_decimal\_lexical(546.8211, "546.8211")

### md:srl\_decimal\_normal(546.8211, `decimal(Z14, A15)`)

- md:srl\_decimal\_normal(546.8211, 546.8211)

### md:srl\_decimal\_normal\_(5468211, 4, ?B15, ?C15)

- md:srl\_decimal\_normal\_(5468211, 4, 5468211, 4)

### md:srl\_point("5468211", 7, 3, ?D15)

- md:srl\_point("5468211", 7, 3, "546.8211")

### md:srl\_decimal\_prefix(5468211, ?E15)

- md:srl\_decimal\_prefix(5468211, "")

### md:apply(div, \[23.38420620846472e0, 4\], ?F15)

- md:apply(div, \[23.38420620846472e0, 4\], 5.84605155211618e0)

### md:floats(\[23.38420620846472e0, 4\], \[?G15, ?H15\])

- md:floats(\[23.38420620846472e0, 4\], \[23.38420620846472e0, 4.0e0\])

### md:apply(mul, \[5.84605155211618e0, 1000000\], ?I15)

- md:apply(mul, \[5.84605155211618e0, 1000000\], 5846051.552116181e0)

### md:floats(\[5.84605155211618e0, 1000000\], \[?J15, ?K15\])

- md:floats(\[5.84605155211618e0, 1000000\], \[5.84605155211618e0, 1000000.0e0\])

### md:apply(round, \[5846051.552116181e0\], ?L15)

- md:apply(round, \[5846051.552116181e0\], 5846052)

### md:apply(div, \[5846052, 1000000\], ?M15)

- md:apply(div, \[5846052, 1000000\], 5.846052)

### md:calculate(div, \[5846052, 1000000\], ?N15)

- md:calculate(div, \[5846052, 1000000\], 5.846052)

### md:srl\_calculate(div, `decimal(5846052, 0)`, `decimal(1000000, 0)`, `decimal(O15, P15)`)

- md:srl\_calculate(div, `decimal(5846052, 0)`, `decimal(1000000, 0)`, 5.846052)

### md:srl\_decimal\_places(250000, 1461513, ?Q15)

- md:srl\_decimal\_places(250000, 1461513, 6)

### md:srl\_decimal\_factors(250000, 2, 0, ?R15, ?S15)

- md:srl\_decimal\_factors(250000, 2, 0, 15625, 4)

### md:srl\_decimal\_factors\_(250000, 2, 0, ?T15, ?U15)

- md:srl\_decimal\_factors\_(250000, 2, 0, 15625, 4)

### md:srl\_decimal\_factors\_(125000, 2, 1, ?V15, ?W15)

- md:srl\_decimal\_factors\_(125000, 2, 1, 15625, 4)

### md:srl\_decimal\_factors\_(62500, 2, 2, ?X15, ?Y15)

- md:srl\_decimal\_factors\_(62500, 2, 2, 15625, 4)

### md:srl\_decimal\_factors\_(31250, 2, 3, ?Z15, ?A16)

- md:srl\_decimal\_factors\_(31250, 2, 3, 15625, 4)

### md:srl\_decimal\_factors\_(15625, 2, 4, ?B16, ?C16)

- md:srl\_decimal\_factors\_(15625, 2, 4, 15625, 4)

### md:srl\_decimal\_precision(1, 1461513, 250000, 4, 6, ?D16)

- md:srl\_decimal\_precision(1, 1461513, 250000, 4, 6, 6)

### md:srl\_decimal\_round(5846052, 0, 250000, ?E16)

- md:srl\_decimal\_round(5846052, 0, 250000, 5846052)

### md:srl\_decimal\_round\_(-250000, 5846052, ?F16)

- md:srl\_decimal\_round\_(-250000, 5846052, 5846052)

### md:srl\_decimal\_quotient\_sign(5846052, 1000000, 5846052, ?G16)

- md:srl\_decimal\_quotient\_sign(5846052, 1000000, 5846052, 5846052)

### md:srl\_float\_operand(`decimal(5846052, 0)`)

No.

### md:shortest(5846052, 6, ?H16)

- md:shortest(5846052, 6, 5.846052)

### md:compare(ge, -105, 0)

No.

### check 1 holds(?I16, ?J16)

- check 1 holds(right angle, 576)
- check 1 holds(all the same, 3)
- check 1 holds(two the same, 2304)
- check 1 holds(all different, 11520)
- check 1 holds(flat, 0)
- check 1 holds(decimals, 546.8211)
- check 1 holds(too long, -105)

### md:compare(eq, 576, md:native(`sub(mul(mul(4, pow(3, 2)), pow(4, 2)), pow(sub(add(pow(3, 2), pow(4, 2)), pow(5, 2)), 2))`, \[3, 4, 5\]))

Yes.

### md:eval(md:native(`sub(mul(mul(4, pow(3, 2)), pow(4, 2)), pow(sub(add(pow(3, 2), pow(4, 2)), pow(5, 2)), 2))`, \[3, 4, 5\]), ?K16)

- md:eval(md:native(`sub(mul(mul(4, pow(3, 2)), pow(4, 2)), pow(sub(add(pow(3, 2), pow(4, 2)), pow(5, 2)), 2))`, \[3, 4, 5\]), 576)

### md:order(576, 576, ?L16)

- md:order(576, 576, "=")

### md:srl\_compare(576, 576, ?M16)

- md:srl\_compare(576, 576, "=")

### md:compare(eq, 3, md:native(`sub(mul(mul(4, pow(1, 2)), pow(1, 2)), pow(sub(add(pow(1, 2), pow(1, 2)), pow(1, 2)), 2))`, \[1, 1, 1\]))

Yes.

### md:eval(md:native(`sub(mul(mul(4, pow(1, 2)), pow(1, 2)), pow(sub(add(pow(1, 2), pow(1, 2)), pow(1, 2)), 2))`, \[1, 1, 1\]), ?N16)

- md:eval(md:native(`sub(mul(mul(4, pow(1, 2)), pow(1, 2)), pow(sub(add(pow(1, 2), pow(1, 2)), pow(1, 2)), 2))`, \[1, 1, 1\]), 3)

### md:order(3, 3, ?O16)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?P16)

- md:srl\_compare(3, 3, "=")

### md:compare(eq, 2304, md:native(`sub(mul(mul(4, pow(5, 2)), pow(5, 2)), pow(sub(add(pow(5, 2), pow(5, 2)), pow(6, 2)), 2))`, \[5, 5, 6\]))

Yes.

### md:eval(md:native(`sub(mul(mul(4, pow(5, 2)), pow(5, 2)), pow(sub(add(pow(5, 2), pow(5, 2)), pow(6, 2)), 2))`, \[5, 5, 6\]), ?Q16)

- md:eval(md:native(`sub(mul(mul(4, pow(5, 2)), pow(5, 2)), pow(sub(add(pow(5, 2), pow(5, 2)), pow(6, 2)), 2))`, \[5, 5, 6\]), 2304)

### md:order(2304, 2304, ?R16)

- md:order(2304, 2304, "=")

### md:srl\_compare(2304, 2304, ?S16)

- md:srl\_compare(2304, 2304, "=")

### md:compare(eq, 11520, md:native(`sub(mul(mul(4, pow(7, 2)), pow(8, 2)), pow(sub(add(pow(7, 2), pow(8, 2)), pow(9, 2)), 2))`, \[7, 8, 9\]))

Yes.

### md:eval(md:native(`sub(mul(mul(4, pow(7, 2)), pow(8, 2)), pow(sub(add(pow(7, 2), pow(8, 2)), pow(9, 2)), 2))`, \[7, 8, 9\]), ?T16)

- md:eval(md:native(`sub(mul(mul(4, pow(7, 2)), pow(8, 2)), pow(sub(add(pow(7, 2), pow(8, 2)), pow(9, 2)), 2))`, \[7, 8, 9\]), 11520)

### md:order(11520, 11520, ?U16)

- md:order(11520, 11520, "=")

### md:srl\_compare(11520, 11520, ?V16)

- md:srl\_compare(11520, 11520, "=")

### md:compare(eq, 0, md:native(`sub(mul(mul(4, pow(1, 2)), pow(2, 2)), pow(sub(add(pow(1, 2), pow(2, 2)), pow(3, 2)), 2))`, \[1, 2, 3\]))

Yes.

### md:eval(md:native(`sub(mul(mul(4, pow(1, 2)), pow(2, 2)), pow(sub(add(pow(1, 2), pow(2, 2)), pow(3, 2)), 2))`, \[1, 2, 3\]), ?W16)

- md:eval(md:native(`sub(mul(mul(4, pow(1, 2)), pow(2, 2)), pow(sub(add(pow(1, 2), pow(2, 2)), pow(3, 2)), 2))`, \[1, 2, 3\]), 0)

### md:compare(eq, 546.8211, md:native(`sub(mul(mul(4, pow(decimal(25, 1), 2)), pow(decimal(47, 1), 2)), pow(sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2)), 2))`, \[2.5, 4.7, 5.1\]))

Yes.

### md:eval(md:native(`sub(mul(mul(4, pow(decimal(25, 1), 2)), pow(decimal(47, 1), 2)), pow(sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2)), 2))`, \[2.5, 4.7, 5.1\]), ?X16)

- md:eval(md:native(`sub(mul(mul(4, pow(decimal(25, 1), 2)), pow(decimal(47, 1), 2)), pow(sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2)), 2))`, \[2.5, 4.7, 5.1\]), 546.8211)

### md:eval(`sub(mul(mul(4, pow(decimal(25, 1), 2)), pow(decimal(47, 1), 2)), pow(sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2)), 2))`, ?Y16)

- md:eval(`sub(mul(mul(4, pow(decimal(25, 1), 2)), pow(decimal(47, 1), 2)), pow(sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2)), 2))`, 546.8211)

### md:eval\_args(\[`mul(mul(4, pow(decimal(25, 1), 2)), pow(decimal(47, 1), 2))`, `pow(sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2)), 2)`\], ?Z16)

- md:eval\_args(\[`mul(mul(4, pow(decimal(25, 1), 2)), pow(decimal(47, 1), 2))`, `pow(sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2)), 2)`\], \[552.25, 5.4289\])

### md:eval(`mul(mul(4, pow(decimal(25, 1), 2)), pow(decimal(47, 1), 2))`, ?A17)

- md:eval(`mul(mul(4, pow(decimal(25, 1), 2)), pow(decimal(47, 1), 2))`, 552.25)

### md:eval\_args(\[`mul(4, pow(decimal(25, 1), 2))`, `pow(decimal(47, 1), 2)`\], ?B17)

- md:eval\_args(\[`mul(4, pow(decimal(25, 1), 2))`, `pow(decimal(47, 1), 2)`\], \[25, 22.09\])

### md:eval(`mul(4, pow(decimal(25, 1), 2))`, ?C17)

- md:eval(`mul(4, pow(decimal(25, 1), 2))`, 25)

### md:eval\_args(\[4, `pow(decimal(25, 1), 2)`\], ?D17)

- md:eval\_args(\[4, `pow(decimal(25, 1), 2)`\], \[4, 6.25\])

### md:eval(`pow(decimal(25, 1), 2)`, ?E17)

- md:eval(`pow(decimal(25, 1), 2)`, 6.25)

### md:eval\_args(\[2.5, 2\], ?F17)

- md:eval\_args(\[2.5, 2\], \[2.5, 2\])

### md:apply(pow, \[2.5, 2\], ?G17)

- md:apply(pow, \[2.5, 2\], 6.25)

### md:calculate(pow, \[2.5, 2\], ?H17)

- md:calculate(pow, \[2.5, 2\], 6.25)

### md:shortest(625, 2, ?I17)

- md:shortest(625, 2, 6.25)

### md:apply(mul, \[4, 6.25\], ?J17)

- md:apply(mul, \[4, 6.25\], 25)

### md:calculate(mul, \[4, 6.25\], ?K17)

- md:calculate(mul, \[4, 6.25\], 25)

### md:shortest(2500, 2, ?L17)

- md:shortest(2500, 2, 25)

### md:shortest(250, 1, ?M17)

- md:shortest(250, 1, 25)

### md:shortest(25, 0, ?N17)

- md:shortest(25, 0, 25)

### md:eval(`pow(decimal(47, 1), 2)`, ?O17)

- md:eval(`pow(decimal(47, 1), 2)`, 22.09)

### md:eval\_args(\[4.7, 2\], ?P17)

- md:eval\_args(\[4.7, 2\], \[4.7, 2\])

### md:apply(pow, \[4.7, 2\], ?Q17)

- md:apply(pow, \[4.7, 2\], 22.09)

### md:calculate(pow, \[4.7, 2\], ?R17)

- md:calculate(pow, \[4.7, 2\], 22.09)

### md:shortest(2209, 2, ?S17)

- md:shortest(2209, 2, 22.09)

### md:apply(mul, \[25, 22.09\], ?T17)

- md:apply(mul, \[25, 22.09\], 552.25)

### md:calculate(mul, \[25, 22.09\], ?U17)

- md:calculate(mul, \[25, 22.09\], 552.25)

### md:shortest(55225, 2, ?V17)

- md:shortest(55225, 2, 552.25)

### md:eval(`pow(sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2)), 2)`, ?W17)

- md:eval(`pow(sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2)), 2)`, 5.4289)

### md:eval\_args(\[`sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2))`, 2\], ?X17)

- md:eval\_args(\[`sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2))`, 2\], \[2.33, 2\])

### md:eval(`sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2))`, ?Y17)

- md:eval(`sub(add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2)), pow(decimal(51, 1), 2))`, 2.33)

### md:eval\_args(\[`add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2))`, `pow(decimal(51, 1), 2)`\], ?Z17)

- md:eval\_args(\[`add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2))`, `pow(decimal(51, 1), 2)`\], \[28.34, 26.01\])

### md:eval(`add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2))`, ?A18)

- md:eval(`add(pow(decimal(25, 1), 2), pow(decimal(47, 1), 2))`, 28.34)

### md:eval\_args(\[`pow(decimal(25, 1), 2)`, `pow(decimal(47, 1), 2)`\], ?B18)

- md:eval\_args(\[`pow(decimal(25, 1), 2)`, `pow(decimal(47, 1), 2)`\], \[6.25, 22.09\])

### md:apply(add, \[6.25, 22.09\], ?C18)

- md:apply(add, \[6.25, 22.09\], 28.34)

### md:calculate(add, \[6.25, 22.09\], ?D18)

- md:calculate(add, \[6.25, 22.09\], 28.34)

### md:shortest(2834, 2, ?E18)

- md:shortest(2834, 2, 28.34)

### md:eval(`pow(decimal(51, 1), 2)`, ?F18)

- md:eval(`pow(decimal(51, 1), 2)`, 26.01)

### md:eval\_args(\[5.1, 2\], ?G18)

- md:eval\_args(\[5.1, 2\], \[5.1, 2\])

### md:apply(pow, \[5.1, 2\], ?H18)

- md:apply(pow, \[5.1, 2\], 26.01)

### md:calculate(pow, \[5.1, 2\], ?I18)

- md:calculate(pow, \[5.1, 2\], 26.01)

### md:shortest(2601, 2, ?J18)

- md:shortest(2601, 2, 26.01)

### md:apply(sub, \[28.34, 26.01\], ?K18)

- md:apply(sub, \[28.34, 26.01\], 2.33)

### md:calculate(sub, \[28.34, 26.01\], ?L18)

- md:calculate(sub, \[28.34, 26.01\], 2.33)

### md:shortest(233, 2, ?M18)

- md:shortest(233, 2, 2.33)

### md:apply(pow, \[2.33, 2\], ?N18)

- md:apply(pow, \[2.33, 2\], 5.4289)

### md:calculate(pow, \[2.33, 2\], ?O18)

- md:calculate(pow, \[2.33, 2\], 5.4289)

### md:shortest(54289, 4, ?P18)

- md:shortest(54289, 4, 5.4289)

### md:apply(sub, \[552.25, 5.4289\], ?Q18)

- md:apply(sub, \[552.25, 5.4289\], 546.8211)

### md:calculate(sub, \[552.25, 5.4289\], ?R18)

- md:calculate(sub, \[552.25, 5.4289\], 546.8211)

### md:order(546.8211, 546.8211, ?S18)

- md:order(546.8211, 546.8211, "=")

### md:srl\_compare(5468211, 5468211, ?T18)

- md:srl\_compare(5468211, 5468211, "=")

### md:compare(eq, -105, md:native(`sub(mul(mul(4, pow(1, 2)), pow(2, 2)), pow(sub(add(pow(1, 2), pow(2, 2)), pow(4, 2)), 2))`, \[1, 2, 4\]))

Yes.

### md:eval(md:native(`sub(mul(mul(4, pow(1, 2)), pow(2, 2)), pow(sub(add(pow(1, 2), pow(2, 2)), pow(4, 2)), 2))`, \[1, 2, 4\]), ?U18)

- md:eval(md:native(`sub(mul(mul(4, pow(1, 2)), pow(2, 2)), pow(sub(add(pow(1, 2), pow(2, 2)), pow(4, 2)), 2))`, \[1, 2, 4\]), -105)

### md:order(-105, -105, ?V18)

- md:order(-105, -105, "=")

### md:srl\_compare(-105, -105, ?W18)

- md:srl\_compare(-105, -105, "=")

### check 1 fails(?X18, ?Y18)

No answers.

### check 1 holds(right angle, 576)

Yes.

### check 1 holds(all the same, 3)

Yes.

### check 1 holds(two the same, 2304)

Yes.

### check 1 holds(all different, 11520)

Yes.

### check 1 holds(flat, 0)

Yes.

### check 1 holds(decimals, 546.8211)

Yes.

### check 1 holds(too long, -105)

Yes.

### check 2 holds(?Z18, ?A19)

- check 2 holds(right angle, 6)
- check 2 holds(all the same, 0.433013)
- check 2 holds(two the same, 12)
- check 2 holds(all different, 26.832816)
- check 2 holds(flat, 0)
- check 2 holds(decimals, 5.846052)

### product(right angle, ?B19)

- product(right angle, 576)

### md:compare(lt, md:native(`abs(sub(mul(16, pow(6, 2)), 576))`, \[6, 576\]), 0.01)

Yes.

### md:eval(md:native(`abs(sub(mul(16, pow(6, 2)), 576))`, \[6, 576\]), ?C19)

- md:eval(md:native(`abs(sub(mul(16, pow(6, 2)), 576))`, \[6, 576\]), 0)

### md:all\_native(\[6, 576\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(0, 0.01, ?D19)

- md:order(0, 0.01, "\<")

### md:srl\_compare(0, 1, ?E19)

- md:srl\_compare(0, 1, "\<")

### product(all the same, ?B19)

- product(all the same, 3)

### md:number(0.433013)

Yes.

### md:compare(lt, md:native(`abs(sub(mul(16, pow(decimal(433013, 6), 2)), 3))`, \[0.433013, 3\]), 0.01)

Yes.

### md:eval(md:native(`abs(sub(mul(16, pow(decimal(433013, 6), 2)), 3))`, \[0.433013, 3\]), ?F19)

- md:eval(md:native(`abs(sub(mul(16, pow(decimal(433013, 6), 2)), 3))`, \[0.433013, 3\]), 0.000004130704)

### md:all\_native(\[0.433013, 3\])

No.

### md:eval(`abs(sub(mul(16, pow(decimal(433013, 6), 2)), 3))`, ?G19)

- md:eval(`abs(sub(mul(16, pow(decimal(433013, 6), 2)), 3))`, 0.000004130704)

### md:eval\_args(\[`sub(mul(16, pow(decimal(433013, 6), 2)), 3)`\], ?H19)

- md:eval\_args(\[`sub(mul(16, pow(decimal(433013, 6), 2)), 3)`\], \[0.000004130704\])

### md:eval(`sub(mul(16, pow(decimal(433013, 6), 2)), 3)`, ?I19)

- md:eval(`sub(mul(16, pow(decimal(433013, 6), 2)), 3)`, 0.000004130704)

### md:eval\_args(\[`mul(16, pow(decimal(433013, 6), 2))`, 3\], ?J19)

- md:eval\_args(\[`mul(16, pow(decimal(433013, 6), 2))`, 3\], \[3.000004130704, 3\])

### md:eval(`mul(16, pow(decimal(433013, 6), 2))`, ?K19)

- md:eval(`mul(16, pow(decimal(433013, 6), 2))`, 3.000004130704)

### md:eval\_args(\[16, `pow(decimal(433013, 6), 2)`\], ?L19)

- md:eval\_args(\[16, `pow(decimal(433013, 6), 2)`\], \[16, 0.187500258169\])

### md:eval(`pow(decimal(433013, 6), 2)`, ?M19)

- md:eval(`pow(decimal(433013, 6), 2)`, 0.187500258169)

### md:eval\_args(\[0.433013, 2\], ?N19)

- md:eval\_args(\[0.433013, 2\], \[0.433013, 2\])

### md:apply(pow, \[0.433013, 2\], ?O19)

- md:apply(pow, \[0.433013, 2\], 0.187500258169)

### md:calculate(pow, \[0.433013, 2\], ?P19)

- md:calculate(pow, \[0.433013, 2\], 0.187500258169)

### md:shortest(187500258169, 12, ?Q19)

- md:shortest(187500258169, 12, 0.187500258169)

### md:apply(mul, \[16, 0.187500258169\], ?R19)

- md:apply(mul, \[16, 0.187500258169\], 3.000004130704)

### md:calculate(mul, \[16, 0.187500258169\], ?S19)

- md:calculate(mul, \[16, 0.187500258169\], 3.000004130704)

### md:shortest(3000004130704, 12, ?T19)

- md:shortest(3000004130704, 12, 3.000004130704)

### md:apply(sub, \[3.000004130704, 3\], ?U19)

- md:apply(sub, \[3.000004130704, 3\], 0.000004130704)

### md:calculate(sub, \[3.000004130704, 3\], ?V19)

- md:calculate(sub, \[3.000004130704, 3\], 0.000004130704)

### md:shortest(4130704, 12, ?W19)

- md:shortest(4130704, 12, 0.000004130704)

### md:apply(abs, \[0.000004130704\], ?X19)

- md:apply(abs, \[0.000004130704\], 0.000004130704)

### md:calculate(abs, \[0.000004130704\], ?Y19)

- md:calculate(abs, \[0.000004130704\], 0.000004130704)

### md:srl\_unary(abs, 0.000004130704, ?Z19)

- md:srl\_unary(abs, 0.000004130704, 0.000004130704)

### md:srl\_float\_operand(0.000004130704)

No.

### md:order(0.000004130704, 0.01, ?A20)

- md:order(0.000004130704, 0.01, "\<")

### md:srl\_compare(4130704, 10000000000, ?B20)

- md:srl\_compare(4130704, 10000000000, "\<")

### product(two the same, ?B19)

- product(two the same, 2304)

### md:number(12)

Yes.

### md:compare(lt, md:native(`abs(sub(mul(16, pow(12, 2)), 2304))`, \[12, 2304\]), 0.01)

Yes.

### md:eval(md:native(`abs(sub(mul(16, pow(12, 2)), 2304))`, \[12, 2304\]), ?C20)

- md:eval(md:native(`abs(sub(mul(16, pow(12, 2)), 2304))`, \[12, 2304\]), 0)

### md:all\_native(\[12, 2304\])

Yes.

### product(all different, ?B19)

- product(all different, 11520)

### md:number(26.832816)

Yes.

### md:compare(lt, md:native(`abs(sub(mul(16, pow(decimal(26832816, 6), 2)), 11520))`, \[26.832816, 11520\]), 0.01)

Yes.

### md:eval(md:native(`abs(sub(mul(16, pow(decimal(26832816, 6), 2)), 11520))`, \[26.832816, 11520\]), ?D20)

- md:eval(md:native(`abs(sub(mul(16, pow(decimal(26832816, 6), 2)), 11520))`, \[26.832816, 11520\]), 0.000231837696)

### md:all\_native(\[26.832816, 11520\])

No.

### md:eval(`abs(sub(mul(16, pow(decimal(26832816, 6), 2)), 11520))`, ?E20)

- md:eval(`abs(sub(mul(16, pow(decimal(26832816, 6), 2)), 11520))`, 0.000231837696)

### md:eval\_args(\[`sub(mul(16, pow(decimal(26832816, 6), 2)), 11520)`\], ?F20)

- md:eval\_args(\[`sub(mul(16, pow(decimal(26832816, 6), 2)), 11520)`\], \[0.000231837696\])

### md:eval(`sub(mul(16, pow(decimal(26832816, 6), 2)), 11520)`, ?G20)

- md:eval(`sub(mul(16, pow(decimal(26832816, 6), 2)), 11520)`, 0.000231837696)

### md:eval\_args(\[`mul(16, pow(decimal(26832816, 6), 2))`, 11520\], ?H20)

- md:eval\_args(\[`mul(16, pow(decimal(26832816, 6), 2))`, 11520\], \[11520.000231837696, 11520\])

### md:eval(`mul(16, pow(decimal(26832816, 6), 2))`, ?I20)

- md:eval(`mul(16, pow(decimal(26832816, 6), 2))`, 11520.000231837696)

### md:eval\_args(\[16, `pow(decimal(26832816, 6), 2)`\], ?J20)

- md:eval\_args(\[16, `pow(decimal(26832816, 6), 2)`\], \[16, 720.000014489856\])

### md:eval(`pow(decimal(26832816, 6), 2)`, ?K20)

- md:eval(`pow(decimal(26832816, 6), 2)`, 720.000014489856)

### md:eval\_args(\[26.832816, 2\], ?L20)

- md:eval\_args(\[26.832816, 2\], \[26.832816, 2\])

### md:apply(pow, \[26.832816, 2\], ?M20)

- md:apply(pow, \[26.832816, 2\], 720.000014489856)

### md:calculate(pow, \[26.832816, 2\], ?N20)

- md:calculate(pow, \[26.832816, 2\], 720.000014489856)

### md:shortest(720000014489856, 12, ?O20)

- md:shortest(720000014489856, 12, 720.000014489856)

### md:apply(mul, \[16, 720.000014489856\], ?P20)

- md:apply(mul, \[16, 720.000014489856\], 11520.000231837696)

### md:calculate(mul, \[16, 720.000014489856\], ?Q20)

- md:calculate(mul, \[16, 720.000014489856\], 11520.000231837696)

### md:shortest(11520000231837696, 12, ?R20)

- md:shortest(11520000231837696, 12, 11520.000231837696)

### md:apply(sub, \[11520.000231837696, 11520\], ?S20)

- md:apply(sub, \[11520.000231837696, 11520\], 0.000231837696)

### md:calculate(sub, \[11520.000231837696, 11520\], ?T20)

- md:calculate(sub, \[11520.000231837696, 11520\], 0.000231837696)

### md:shortest(231837696, 12, ?U20)

- md:shortest(231837696, 12, 0.000231837696)

### md:apply(abs, \[0.000231837696\], ?V20)

- md:apply(abs, \[0.000231837696\], 0.000231837696)

### md:calculate(abs, \[0.000231837696\], ?W20)

- md:calculate(abs, \[0.000231837696\], 0.000231837696)

### md:srl\_unary(abs, 0.000231837696, ?X20)

- md:srl\_unary(abs, 0.000231837696, 0.000231837696)

### md:srl\_float\_operand(0.000231837696)

No.

### md:order(0.000231837696, 0.01, ?Y20)

- md:order(0.000231837696, 0.01, "\<")

### md:srl\_compare(231837696, 10000000000, ?Z20)

- md:srl\_compare(231837696, 10000000000, "\<")

### product(flat, ?B19)

- product(flat, 0)

### md:compare(lt, md:native(`abs(sub(mul(16, pow(0, 2)), 0))`, \[0, 0\]), 0.01)

Yes.

### md:eval(md:native(`abs(sub(mul(16, pow(0, 2)), 0))`, \[0, 0\]), ?A21)

- md:eval(md:native(`abs(sub(mul(16, pow(0, 2)), 0))`, \[0, 0\]), 0)

### md:all\_native(\[0, 0\])

Yes.

### product(decimals, ?B19)

- product(decimals, 546.8211)

### md:number(5.846052)

Yes.

### md:compare(lt, md:native(`abs(sub(mul(16, pow(decimal(5846052, 6), 2)), decimal(5468211, 4)))`, \[5.846052, 546.8211\]), 0.01)

Yes.

### md:eval(md:native(`abs(sub(mul(16, pow(decimal(5846052, 6), 2)), decimal(5468211, 4)))`, \[5.846052, 546.8211\]), ?B21)

- md:eval(md:native(`abs(sub(mul(16, pow(decimal(5846052, 6), 2)), decimal(5468211, 4)))`, \[5.846052, 546.8211\]), 0.000083787264)

### md:all\_native(\[5.846052, 546.8211\])

No.

### md:eval(`abs(sub(mul(16, pow(decimal(5846052, 6), 2)), decimal(5468211, 4)))`, ?C21)

- md:eval(`abs(sub(mul(16, pow(decimal(5846052, 6), 2)), decimal(5468211, 4)))`, 0.000083787264)

### md:eval\_args(\[`sub(mul(16, pow(decimal(5846052, 6), 2)), decimal(5468211, 4))`\], ?D21)

- md:eval\_args(\[`sub(mul(16, pow(decimal(5846052, 6), 2)), decimal(5468211, 4))`\], \[0.000083787264\])

### md:eval(`sub(mul(16, pow(decimal(5846052, 6), 2)), decimal(5468211, 4))`, ?E21)

- md:eval(`sub(mul(16, pow(decimal(5846052, 6), 2)), decimal(5468211, 4))`, 0.000083787264)

### md:eval\_args(\[`mul(16, pow(decimal(5846052, 6), 2))`, 546.8211\], ?F21)

- md:eval\_args(\[`mul(16, pow(decimal(5846052, 6), 2))`, 546.8211\], \[546.821183787264, 546.8211\])

### md:eval(`mul(16, pow(decimal(5846052, 6), 2))`, ?G21)

- md:eval(`mul(16, pow(decimal(5846052, 6), 2))`, 546.821183787264)

### md:eval\_args(\[16, `pow(decimal(5846052, 6), 2)`\], ?H21)

- md:eval\_args(\[16, `pow(decimal(5846052, 6), 2)`\], \[16, 34.176323986704\])

### md:eval(`pow(decimal(5846052, 6), 2)`, ?I21)

- md:eval(`pow(decimal(5846052, 6), 2)`, 34.176323986704)

### md:eval\_args(\[5.846052, 2\], ?J21)

- md:eval\_args(\[5.846052, 2\], \[5.846052, 2\])

### md:apply(pow, \[5.846052, 2\], ?K21)

- md:apply(pow, \[5.846052, 2\], 34.176323986704)

### md:calculate(pow, \[5.846052, 2\], ?L21)

- md:calculate(pow, \[5.846052, 2\], 34.176323986704)

### md:shortest(34176323986704, 12, ?M21)

- md:shortest(34176323986704, 12, 34.176323986704)

### md:apply(mul, \[16, 34.176323986704\], ?N21)

- md:apply(mul, \[16, 34.176323986704\], 546.821183787264)

### md:calculate(mul, \[16, 34.176323986704\], ?O21)

- md:calculate(mul, \[16, 34.176323986704\], 546.821183787264)

### md:shortest(546821183787264, 12, ?P21)

- md:shortest(546821183787264, 12, 546.821183787264)

### md:apply(sub, \[546.821183787264, 546.8211\], ?Q21)

- md:apply(sub, \[546.821183787264, 546.8211\], 0.000083787264)

### md:calculate(sub, \[546.821183787264, 546.8211\], ?R21)

- md:calculate(sub, \[546.821183787264, 546.8211\], 0.000083787264)

### md:shortest(83787264, 12, ?S21)

- md:shortest(83787264, 12, 0.000083787264)

### md:apply(abs, \[0.000083787264\], ?T21)

- md:apply(abs, \[0.000083787264\], 0.000083787264)

### md:calculate(abs, \[0.000083787264\], ?U21)

- md:calculate(abs, \[0.000083787264\], 0.000083787264)

### md:srl\_unary(abs, 0.000083787264, ?V21)

- md:srl\_unary(abs, 0.000083787264, 0.000083787264)

### md:srl\_float\_operand(0.000083787264)

No.

### md:order(0.000083787264, 0.01, ?W21)

- md:order(0.000083787264, 0.01, "\<")

### md:srl\_compare(83787264, 10000000000, ?X21)

- md:srl\_compare(83787264, 10000000000, "\<")

### check 2 fails(?Y21, ?Z21)

No answers.

### check 2 holds(right angle, 6)

Yes.

### check 2 holds(all the same, 0.433013)

Yes.

### check 2 holds(two the same, 12)

Yes.

### check 2 holds(all different, 26.832816)

Yes.

### check 2 holds(flat, 0)

Yes.

### check 2 holds(decimals, 5.846052)

Yes.

### check 3 holds(?A22, ?B22, ?C22, ?D22)

- check 3 holds(right angle, 3, 4, 5)
- check 3 holds(all the same, 1, 1, 1)
- check 3 holds(two the same, 5, 5, 6)
- check 3 holds(all different, 7, 8, 9)
- check 3 holds(flat, 1, 2, 3)
- check 3 holds(decimals, 2.5, 4.7, 5.1)
- check 3 holds(too long, 1, 2, 4)
- check 3 holds(no side, 0, 2, 2)

### status(right angle, ?E22)

- status(right angle, triangle)

### md:count(\[triangle\], ?F22)

- md:count(\[triangle\], 1)

### md:compare(eq, 1, 1)

Yes.

### status(all the same, ?E22)

- status(all the same, triangle)

### status(two the same, ?E22)

- status(two the same, triangle)

### status(all different, ?E22)

- status(all different, triangle)

### status(flat, ?E22)

- status(flat, line)

### md:count(\[line\], ?F22)

- md:count(\[line\], 1)

### status(decimals, ?E22)

- status(decimals, triangle)

### status(too long, ?E22)

- status(too long, impossible)

### md:count(\[impossible\], ?F22)

- md:count(\[impossible\], 1)

### status(no side, ?E22)

- status(no side, impossible)

### check 3 fails(?G22, ?H22, ?I22, ?J22)

No answers.

### check 3 holds(right angle, 3, 4, 5)

Yes.

### check 3 holds(all the same, 1, 1, 1)

Yes.

### check 3 holds(two the same, 5, 5, 6)

Yes.

### check 3 holds(all different, 7, 8, 9)

Yes.

### check 3 holds(flat, 1, 2, 3)

Yes.

### check 3 holds(decimals, 2.5, 4.7, 5.1)

Yes.

### check 3 holds(too long, 1, 2, 4)

Yes.

### check 3 holds(no side, 0, 2, 2)

Yes.

### status(right angle, triangle)

Yes.

### status(flat, line)

Yes.

### status(too long, impossible)

Yes.

### status(no side, impossible)

Yes.

### area(right angle, 6)

Yes.

### area(flat, 0)

Yes.
