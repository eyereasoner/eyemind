# Proof in Logic Markdown

## Answers

### gcd(?a, ?b, ?divisor)

- gcd(1071, 462, 21)
- gcd(84, 126, 42)
- gcd(35, 64, 1)

### coprime(?a, ?b)

- coprime(35, 64)

### multiple(?a, ?b, ?least)

- multiple(1071, 462, 23562)
- multiple(84, 126, 252)
- multiple(35, 64, 2240)

### simplest(?a, ?b, ?top, ?bottom)

- simplest(1071, 462, 51, 22)
- simplest(84, 126, 2, 3)
- simplest(35, 64, 35, 64)

## Check results

### gcd(?a, ?b, ?divisor)

- [x] gcd(1071, 462, 21)
- [x] gcd(84, 126, 42)
- [x] gcd(35, 64, 1)

### multiple(?a, ?b, ?least)

- [x] multiple(1071, 462, 23562)
- [x] multiple(84, 126, 252)
- [x] multiple(35, 64, 2240)

### simplest(?a, ?b, ?top, ?bottom)

- [x] simplest(1071, 462, 51, 22)
- [x] simplest(84, 126, 2, 3)
- [x] simplest(35, 64, 35, 64)

## Steps

### question 1(1071, 462, 21)

Clause 11, line 57:

?a = 1071, ?b = 462, ?divisor = 21

- gcd(1071, 462, 21)

### gcd(1071, 462, 21)

Clause 7, line 34:

?a = 1071, ?b = 462, ?round = 3, ?divisor = 21

- divide(1071, 462, 3, 21, 0)

### divide(1071, 462, 3, 21, 0)

Clause 6, line 25:

?a = 1071, ?b = 462, ?round = 2, ?x = 147, ?y = 21, ?most = 100, ?next = 3, ?rest = 0

- divide(1071, 462, 2, 147, 21)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 21 \> 0
- ?round must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?x must be a number
- ?y must be a number
- 0 = mod(147, 21)

### divide(1071, 462, 2, 147, 21)

Clause 6, line 25:

?a = 1071, ?b = 462, ?round = 1, ?x = 462, ?y = 147, ?most = 100, ?next = 2, ?rest = 21

- divide(1071, 462, 1, 462, 147)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 147 \> 0
- ?round must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?x must be a number
- ?y must be a number
- 21 = mod(462, 147)

### divide(1071, 462, 1, 462, 147)

Clause 6, line 25:

?a = 1071, ?b = 462, ?round = 0, ?x = 1071, ?y = 462, ?most = 100, ?next = 1, ?rest = 147

- divide(1071, 462, 0, 1071, 462)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 462 \> 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?x must be a number
- ?y must be a number
- 147 = mod(1071, 462)

### divide(1071, 462, 0, 1071, 462)

Clause 5, line 19:

?a = 1071, ?b = 462

- pair(1071, 462)

### question 1(84, 126, 42)

Clause 11, line 57:

?a = 84, ?b = 126, ?divisor = 42

- gcd(84, 126, 42)

### gcd(84, 126, 42)

Clause 7, line 34:

?a = 84, ?b = 126, ?round = 3, ?divisor = 42

- divide(84, 126, 3, 42, 0)

### divide(84, 126, 3, 42, 0)

Clause 6, line 25:

?a = 84, ?b = 126, ?round = 2, ?x = 84, ?y = 42, ?most = 100, ?next = 3, ?rest = 0

- divide(84, 126, 2, 84, 42)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 42 \> 0
- ?round must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?x must be a number
- ?y must be a number
- 0 = mod(84, 42)

### divide(84, 126, 2, 84, 42)

Clause 6, line 25:

?a = 84, ?b = 126, ?round = 1, ?x = 126, ?y = 84, ?most = 100, ?next = 2, ?rest = 42

- divide(84, 126, 1, 126, 84)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 84 \> 0
- ?round must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?x must be a number
- ?y must be a number
- 42 = mod(126, 84)

### divide(84, 126, 1, 126, 84)

Clause 6, line 25:

?a = 84, ?b = 126, ?round = 0, ?x = 84, ?y = 126, ?most = 100, ?next = 1, ?rest = 84

- divide(84, 126, 0, 84, 126)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 126 \> 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?x must be a number
- ?y must be a number
- 84 = mod(84, 126)

### divide(84, 126, 0, 84, 126)

Clause 5, line 19:

?a = 84, ?b = 126

- pair(84, 126)

### question 1(35, 64, 1)

Clause 11, line 57:

?a = 35, ?b = 64, ?divisor = 1

- gcd(35, 64, 1)

### gcd(35, 64, 1)

Clause 7, line 34:

?a = 35, ?b = 64, ?round = 6, ?divisor = 1

- divide(35, 64, 6, 1, 0)

### divide(35, 64, 6, 1, 0)

Clause 6, line 25:

?a = 35, ?b = 64, ?round = 5, ?x = 5, ?y = 1, ?most = 100, ?next = 6, ?rest = 0

- divide(35, 64, 5, 5, 1)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 1 \> 0
- ?round must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 100
- ?x must be a number
- ?y must be a number
- 0 = mod(5, 1)

### divide(35, 64, 5, 5, 1)

Clause 6, line 25:

?a = 35, ?b = 64, ?round = 4, ?x = 6, ?y = 5, ?most = 100, ?next = 5, ?rest = 1

- divide(35, 64, 4, 6, 5)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 5 \> 0
- ?round must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 100
- ?x must be a number
- ?y must be a number
- 1 = mod(6, 5)

### divide(35, 64, 4, 6, 5)

Clause 6, line 25:

?a = 35, ?b = 64, ?round = 3, ?x = 29, ?y = 6, ?most = 100, ?next = 4, ?rest = 5

- divide(35, 64, 3, 29, 6)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 6 \> 0
- ?round must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 100
- ?x must be a number
- ?y must be a number
- 5 = mod(29, 6)

### divide(35, 64, 3, 29, 6)

Clause 6, line 25:

?a = 35, ?b = 64, ?round = 2, ?x = 35, ?y = 29, ?most = 100, ?next = 3, ?rest = 6

- divide(35, 64, 2, 35, 29)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 29 \> 0
- ?round must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?x must be a number
- ?y must be a number
- 6 = mod(35, 29)

### divide(35, 64, 2, 35, 29)

Clause 6, line 25:

?a = 35, ?b = 64, ?round = 1, ?x = 64, ?y = 35, ?most = 100, ?next = 2, ?rest = 29

- divide(35, 64, 1, 64, 35)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 35 \> 0
- ?round must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?x must be a number
- ?y must be a number
- 29 = mod(64, 35)

### divide(35, 64, 1, 64, 35)

Clause 6, line 25:

?a = 35, ?b = 64, ?round = 0, ?x = 35, ?y = 64, ?most = 100, ?next = 1, ?rest = 35

- divide(35, 64, 0, 35, 64)
- rounds(100)
- ?round must be a whole number, because it counts
- ?y must be a number or a date
- 64 \> 0
- ?round must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?x must be a number
- ?y must be a number
- 35 = mod(35, 64)

### divide(35, 64, 0, 35, 64)

Clause 5, line 19:

?a = 35, ?b = 64

- pair(35, 64)

### question 2(35, 64)

Clause 13, line 58:

?a = 35, ?b = 64

- coprime(35, 64)

### coprime(35, 64)

Clause 8, line 38:

?a = 35, ?b = 64

- gcd(35, 64, 1)

### question 3(1071, 462, 23562)

Clause 15, line 59:

?a = 1071, ?b = 462, ?least = 23562

- multiple(1071, 462, 23562)

### multiple(1071, 462, 23562)

Clause 9, line 44:

?a = 1071, ?b = 462, ?divisor = 21, ?least = 23562

- gcd(1071, 462, 21)
- ?a must be a number
- ?b must be a number
- ?divisor must be a number
- 23562 = 1071 \* 462 / 21

### question 3(84, 126, 252)

Clause 15, line 59:

?a = 84, ?b = 126, ?least = 252

- multiple(84, 126, 252)

### multiple(84, 126, 252)

Clause 9, line 44:

?a = 84, ?b = 126, ?divisor = 42, ?least = 252

- gcd(84, 126, 42)
- ?a must be a number
- ?b must be a number
- ?divisor must be a number
- 252 = 84 \* 126 / 42

### question 3(35, 64, 2240)

Clause 15, line 59:

?a = 35, ?b = 64, ?least = 2240

- multiple(35, 64, 2240)

### multiple(35, 64, 2240)

Clause 9, line 44:

?a = 35, ?b = 64, ?divisor = 1, ?least = 2240

- gcd(35, 64, 1)
- ?a must be a number
- ?b must be a number
- ?divisor must be a number
- 2240 = 35 \* 64 / 1

### question 4(1071, 462, 51, 22)

Clause 17, line 60:

?a = 1071, ?b = 462, ?top = 51, ?bottom = 22

- simplest(1071, 462, 51, 22)

### simplest(1071, 462, 51, 22)

Clause 10, line 49:

?a = 1071, ?b = 462, ?divisor = 21, ?top = 51, ?bottom = 22

- gcd(1071, 462, 21)
- ?a must be a number
- ?divisor must be a number
- 51 = 1071 / 21
- ?b must be a number
- 22 = 462 / 21

### question 4(84, 126, 2, 3)

Clause 17, line 60:

?a = 84, ?b = 126, ?top = 2, ?bottom = 3

- simplest(84, 126, 2, 3)

### simplest(84, 126, 2, 3)

Clause 10, line 49:

?a = 84, ?b = 126, ?divisor = 42, ?top = 2, ?bottom = 3

- gcd(84, 126, 42)
- ?a must be a number
- ?divisor must be a number
- 2 = 84 / 42
- ?b must be a number
- 3 = 126 / 42

### question 4(35, 64, 35, 64)

Clause 17, line 60:

?a = 35, ?b = 64, ?top = 35, ?bottom = 64

- simplest(35, 64, 35, 64)

### simplest(35, 64, 35, 64)

Clause 10, line 49:

?a = 35, ?b = 64, ?divisor = 1, ?top = 35, ?bottom = 64

- gcd(35, 64, 1)
- ?a must be a number
- ?divisor must be a number
- 35 = 35 / 1
- ?b must be a number
- 64 = 64 / 1

### check 1 holds(1071, 462, 21)

Clause 19, line 66:

?a = 1071, ?b = 462, ?divisor = 21

- gcd(1071, 462, 21)
- pair(1071, 462)
- ?a must be a number
- ?divisor must be a number
- mod(1071, 21) = 0
- ?b must be a number
- mod(462, 21) = 0

### check 1 holds(84, 126, 42)

Clause 19, line 66:

?a = 84, ?b = 126, ?divisor = 42

- gcd(84, 126, 42)
- pair(84, 126)
- ?a must be a number
- ?divisor must be a number
- mod(84, 42) = 0
- ?b must be a number
- mod(126, 42) = 0

### check 1 holds(35, 64, 1)

Clause 19, line 66:

?a = 35, ?b = 64, ?divisor = 1

- gcd(35, 64, 1)
- pair(35, 64)
- ?a must be a number
- ?divisor must be a number
- mod(35, 1) = 0
- ?b must be a number
- mod(64, 1) = 0

### check 2 holds(1071, 462, 23562)

Clause 23, line 74:

?a = 1071, ?b = 462, ?least = 23562

- multiple(1071, 462, 23562)
- pair(1071, 462)
- ?least must be a number
- ?a must be a number
- mod(23562, 1071) = 0
- ?b must be a number
- mod(23562, 462) = 0

### check 2 holds(84, 126, 252)

Clause 23, line 74:

?a = 84, ?b = 126, ?least = 252

- multiple(84, 126, 252)
- pair(84, 126)
- ?least must be a number
- ?a must be a number
- mod(252, 84) = 0
- ?b must be a number
- mod(252, 126) = 0

### check 2 holds(35, 64, 2240)

Clause 23, line 74:

?a = 35, ?b = 64, ?least = 2240

- multiple(35, 64, 2240)
- pair(35, 64)
- ?least must be a number
- ?a must be a number
- mod(2240, 35) = 0
- ?b must be a number
- mod(2240, 64) = 0

### check 3 holds(1071, 462, 51, 22)

Clause 27, line 82:

?a = 1071, ?b = 462, ?top = 51, ?bottom = 22

- simplest(1071, 462, 51, 22)
- pair(1071, 462)
- ?a must be a number
- ?bottom must be a number
- ?b must be a number
- ?top must be a number
- 1071 \* 22 = 462 \* 51
- mod(51, 1) = 0

### check 3 holds(84, 126, 2, 3)

Clause 27, line 82:

?a = 84, ?b = 126, ?top = 2, ?bottom = 3

- simplest(84, 126, 2, 3)
- pair(84, 126)
- ?a must be a number
- ?bottom must be a number
- ?b must be a number
- ?top must be a number
- 84 \* 3 = 126 \* 2
- mod(2, 1) = 0

### check 3 holds(35, 64, 35, 64)

Clause 27, line 82:

?a = 35, ?b = 64, ?top = 35, ?bottom = 64

- simplest(35, 64, 35, 64)
- pair(35, 64)
- ?a must be a number
- ?bottom must be a number
- ?b must be a number
- ?top must be a number
- 35 \* 64 = 64 \* 35
- mod(35, 1) = 0

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(1071, 462, 21)
- question 1(84, 126, 42)
- question 1(35, 64, 1)

### gcd(?A, ?B, ?C)

- gcd(1071, 462, 21)
- gcd(84, 126, 42)
- gcd(35, 64, 1)

### divide(?A, ?B, ?C, ?D, ?E)

- divide(1071, 462, 0, 1071, 462)
- divide(35, 64, 0, 35, 64)
- divide(84, 126, 0, 84, 126)
- divide(1071, 462, 1, 462, 147)
- divide(35, 64, 1, 64, 35)
- divide(84, 126, 1, 126, 84)
- divide(1071, 462, 2, 147, 21)
- divide(35, 64, 2, 35, 29)
- divide(84, 126, 2, 84, 42)
- divide(1071, 462, 3, 21, 0)
- divide(35, 64, 3, 29, 6)
- divide(84, 126, 3, 42, 0)
- divide(35, 64, 4, 6, 5)
- divide(35, 64, 5, 5, 1)
- divide(35, 64, 6, 1, 0)

### question 2(?A, ?B)

- question 2(35, 64)

### coprime(?A, ?B)

- coprime(35, 64)

### question 3(?A, ?B, ?C)

- question 3(1071, 462, 23562)
- question 3(84, 126, 252)
- question 3(35, 64, 2240)

### multiple(?A, ?B, ?C)

- multiple(1071, 462, 23562)
- multiple(84, 126, 252)
- multiple(35, 64, 2240)

### question 4(?A, ?B, ?C, ?D)

- question 4(1071, 462, 51, 22)
- question 4(84, 126, 2, 3)
- question 4(35, 64, 35, 64)

### simplest(?A, ?B, ?C, ?D)

- simplest(1071, 462, 51, 22)
- simplest(84, 126, 2, 3)
- simplest(35, 64, 35, 64)

### check 1 holds(?A, ?B, ?C)

- check 1 holds(1071, 462, 21)
- check 1 holds(84, 126, 42)
- check 1 holds(35, 64, 1)

### check 1 fails(?A, ?B, ?C)

No answers.

### check 2 holds(?A, ?B, ?C)

- check 2 holds(1071, 462, 23562)
- check 2 holds(84, 126, 252)
- check 2 holds(35, 64, 2240)

### check 2 fails(?A, ?B, ?C)

No answers.

### check 3 holds(?A, ?B, ?C, ?D)

- check 3 holds(1071, 462, 51, 22)
- check 3 holds(84, 126, 2, 3)
- check 3 holds(35, 64, 35, 64)

### check 3 fails(?A, ?B, ?C, ?D)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(1071, 462, 21)
- question 1(84, 126, 42)
- question 1(35, 64, 1)

### gcd(?D, ?E, ?F)

- gcd(1071, 462, 21)
- gcd(84, 126, 42)
- gcd(35, 64, 1)

### divide(?G, ?H, ?I, ?J, 0)

- divide(1071, 462, 3, 21, 0)
- divide(84, 126, 3, 42, 0)
- divide(35, 64, 6, 1, 0)

### divide(?K, ?L, ?M, ?N, ?O)

- divide(1071, 462, 0, 1071, 462)
- divide(35, 64, 0, 35, 64)
- divide(84, 126, 0, 84, 126)
- divide(1071, 462, 1, 462, 147)
- divide(35, 64, 1, 64, 35)
- divide(84, 126, 1, 126, 84)
- divide(1071, 462, 2, 147, 21)
- divide(35, 64, 2, 35, 29)
- divide(84, 126, 2, 84, 42)
- divide(1071, 462, 3, 21, 0)
- divide(35, 64, 3, 29, 6)
- divide(84, 126, 3, 42, 0)
- divide(35, 64, 4, 6, 5)
- divide(35, 64, 5, 5, 1)
- divide(35, 64, 6, 1, 0)

### md:ordered(462)

Yes.

### md:number(462)

Yes.

### md:compare(gt, 462, 0)

Yes.

### md:order(462, 0, ?P)

- md:order(462, 0, "\>")

### md:srl\_compare(462, 0, ?Q)

- md:srl\_compare(462, 0, "\>")

### md:number(0)

Yes.

### md:is(?R, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?S)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(100)

Yes.

### md:number(100)

Yes.

### md:compare(le, 1, 100)

Yes.

### md:order(1, 100, ?T)

- md:order(1, 100, "\<")

### md:srl\_compare(1, 100, ?U)

- md:srl\_compare(1, 100, "\<")

### md:number(1071)

Yes.

### md:is(?V, md:native(`mod(1071, 462)`, \[1071, 462\]))

- md:is(147, md:native(`mod(1071, 462)`, \[1071, 462\]))

### md:eval(md:native(`mod(1071, 462)`, \[1071, 462\]), ?W)

- md:eval(md:native(`mod(1071, 462)`, \[1071, 462\]), 147)

### md:all\_native(\[1071, 462\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:ordered(64)

Yes.

### md:number(64)

Yes.

### md:compare(gt, 64, 0)

Yes.

### md:order(64, 0, ?X)

- md:order(64, 0, "\>")

### md:srl\_compare(64, 0, ?Y)

- md:srl\_compare(64, 0, "\>")

### md:number(35)

Yes.

### md:is(?V, md:native(`mod(35, 64)`, \[35, 64\]))

- md:is(35, md:native(`mod(35, 64)`, \[35, 64\]))

### md:eval(md:native(`mod(35, 64)`, \[35, 64\]), ?Z)

- md:eval(md:native(`mod(35, 64)`, \[35, 64\]), 35)

### md:all\_native(\[35, 64\])

Yes.

### md:ordered(126)

Yes.

### md:number(126)

Yes.

### md:compare(gt, 126, 0)

Yes.

### md:order(126, 0, ?A1)

- md:order(126, 0, "\>")

### md:srl\_compare(126, 0, ?B1)

- md:srl\_compare(126, 0, "\>")

### md:number(84)

Yes.

### md:is(?V, md:native(`mod(84, 126)`, \[84, 126\]))

- md:is(84, md:native(`mod(84, 126)`, \[84, 126\]))

### md:eval(md:native(`mod(84, 126)`, \[84, 126\]), ?C1)

- md:eval(md:native(`mod(84, 126)`, \[84, 126\]), 84)

### md:all\_native(\[84, 126\])

Yes.

### md:ordered(147)

Yes.

### md:number(147)

Yes.

### md:compare(gt, 147, 0)

Yes.

### md:order(147, 0, ?D1)

- md:order(147, 0, "\>")

### md:srl\_compare(147, 0, ?E1)

- md:srl\_compare(147, 0, "\>")

### md:number(1)

Yes.

### md:is(?R, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?F1)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 100)

Yes.

### md:order(2, 100, ?G1)

- md:order(2, 100, "\<")

### md:srl\_compare(2, 100, ?H1)

- md:srl\_compare(2, 100, "\<")

### md:is(?V, md:native(`mod(462, 147)`, \[462, 147\]))

- md:is(21, md:native(`mod(462, 147)`, \[462, 147\]))

### md:eval(md:native(`mod(462, 147)`, \[462, 147\]), ?I1)

- md:eval(md:native(`mod(462, 147)`, \[462, 147\]), 21)

### md:all\_native(\[462, 147\])

Yes.

### md:ordered(35)

Yes.

### md:compare(gt, 35, 0)

Yes.

### md:order(35, 0, ?J1)

- md:order(35, 0, "\>")

### md:srl\_compare(35, 0, ?K1)

- md:srl\_compare(35, 0, "\>")

### md:is(?V, md:native(`mod(64, 35)`, \[64, 35\]))

- md:is(29, md:native(`mod(64, 35)`, \[64, 35\]))

### md:eval(md:native(`mod(64, 35)`, \[64, 35\]), ?L1)

- md:eval(md:native(`mod(64, 35)`, \[64, 35\]), 29)

### md:all\_native(\[64, 35\])

Yes.

### md:ordered(84)

Yes.

### md:compare(gt, 84, 0)

Yes.

### md:order(84, 0, ?M1)

- md:order(84, 0, "\>")

### md:srl\_compare(84, 0, ?N1)

- md:srl\_compare(84, 0, "\>")

### md:is(?V, md:native(`mod(126, 84)`, \[126, 84\]))

- md:is(42, md:native(`mod(126, 84)`, \[126, 84\]))

### md:eval(md:native(`mod(126, 84)`, \[126, 84\]), ?O1)

- md:eval(md:native(`mod(126, 84)`, \[126, 84\]), 42)

### md:all\_native(\[126, 84\])

Yes.

### md:ordered(21)

Yes.

### md:number(21)

Yes.

### md:compare(gt, 21, 0)

Yes.

### md:order(21, 0, ?P1)

- md:order(21, 0, "\>")

### md:srl\_compare(21, 0, ?Q1)

- md:srl\_compare(21, 0, "\>")

### md:number(2)

Yes.

### md:is(?R, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?R1)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 100)

Yes.

### md:order(3, 100, ?S1)

- md:order(3, 100, "\<")

### md:srl\_compare(3, 100, ?T1)

- md:srl\_compare(3, 100, "\<")

### md:is(?V, md:native(`mod(147, 21)`, \[147, 21\]))

- md:is(0, md:native(`mod(147, 21)`, \[147, 21\]))

### md:eval(md:native(`mod(147, 21)`, \[147, 21\]), ?U1)

- md:eval(md:native(`mod(147, 21)`, \[147, 21\]), 0)

### md:all\_native(\[147, 21\])

Yes.

### md:ordered(29)

Yes.

### md:number(29)

Yes.

### md:compare(gt, 29, 0)

Yes.

### md:order(29, 0, ?V1)

- md:order(29, 0, "\>")

### md:srl\_compare(29, 0, ?W1)

- md:srl\_compare(29, 0, "\>")

### md:is(?V, md:native(`mod(35, 29)`, \[35, 29\]))

- md:is(6, md:native(`mod(35, 29)`, \[35, 29\]))

### md:eval(md:native(`mod(35, 29)`, \[35, 29\]), ?X1)

- md:eval(md:native(`mod(35, 29)`, \[35, 29\]), 6)

### md:all\_native(\[35, 29\])

Yes.

### md:ordered(42)

Yes.

### md:number(42)

Yes.

### md:compare(gt, 42, 0)

Yes.

### md:order(42, 0, ?Y1)

- md:order(42, 0, "\>")

### md:srl\_compare(42, 0, ?Z1)

- md:srl\_compare(42, 0, "\>")

### md:is(?V, md:native(`mod(84, 42)`, \[84, 42\]))

- md:is(0, md:native(`mod(84, 42)`, \[84, 42\]))

### md:eval(md:native(`mod(84, 42)`, \[84, 42\]), ?A2)

- md:eval(md:native(`mod(84, 42)`, \[84, 42\]), 0)

### md:all\_native(\[84, 42\])

Yes.

### md:ordered(0)

Yes.

### md:compare(gt, 0, 0)

No.

### md:order(0, 0, ?B2)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?C2)

- md:srl\_compare(0, 0, "=")

### md:ordered(6)

Yes.

### md:number(6)

Yes.

### md:compare(gt, 6, 0)

Yes.

### md:order(6, 0, ?D2)

- md:order(6, 0, "\>")

### md:srl\_compare(6, 0, ?E2)

- md:srl\_compare(6, 0, "\>")

### md:number(3)

Yes.

### md:is(?R, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?F2)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 100)

Yes.

### md:order(4, 100, ?G2)

- md:order(4, 100, "\<")

### md:srl\_compare(4, 100, ?H2)

- md:srl\_compare(4, 100, "\<")

### md:is(?V, md:native(`mod(29, 6)`, \[29, 6\]))

- md:is(5, md:native(`mod(29, 6)`, \[29, 6\]))

### md:eval(md:native(`mod(29, 6)`, \[29, 6\]), ?I2)

- md:eval(md:native(`mod(29, 6)`, \[29, 6\]), 5)

### md:all\_native(\[29, 6\])

Yes.

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:compare(gt, 5, 0)

Yes.

### md:order(5, 0, ?J2)

- md:order(5, 0, "\>")

### md:srl\_compare(5, 0, ?K2)

- md:srl\_compare(5, 0, "\>")

### md:number(4)

Yes.

### md:is(?R, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?L2)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 100)

Yes.

### md:order(5, 100, ?M2)

- md:order(5, 100, "\<")

### md:srl\_compare(5, 100, ?N2)

- md:srl\_compare(5, 100, "\<")

### md:is(?V, md:native(`mod(6, 5)`, \[6, 5\]))

- md:is(1, md:native(`mod(6, 5)`, \[6, 5\]))

### md:eval(md:native(`mod(6, 5)`, \[6, 5\]), ?O2)

- md:eval(md:native(`mod(6, 5)`, \[6, 5\]), 1)

### md:all\_native(\[6, 5\])

Yes.

### md:ordered(1)

Yes.

### md:compare(gt, 1, 0)

Yes.

### md:order(1, 0, ?P2)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?Q2)

- md:srl\_compare(1, 0, "\>")

### md:is(?R, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?R2)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 100)

Yes.

### md:order(6, 100, ?S2)

- md:order(6, 100, "\<")

### md:srl\_compare(6, 100, ?T2)

- md:srl\_compare(6, 100, "\<")

### md:is(?V, md:native(`mod(5, 1)`, \[5, 1\]))

- md:is(0, md:native(`mod(5, 1)`, \[5, 1\]))

### md:eval(md:native(`mod(5, 1)`, \[5, 1\]), ?U2)

- md:eval(md:native(`mod(5, 1)`, \[5, 1\]), 0)

### md:all\_native(\[5, 1\])

Yes.

### question 2(?V2, ?W2)

- question 2(35, 64)

### coprime(?X2, ?Y2)

- coprime(35, 64)

### gcd(?Z2, ?A3, 1)

- gcd(35, 64, 1)

### question 3(?B3, ?C3, ?D3)

- question 3(1071, 462, 23562)
- question 3(84, 126, 252)
- question 3(35, 64, 2240)

### multiple(?E3, ?F3, ?G3)

- multiple(1071, 462, 23562)
- multiple(84, 126, 252)
- multiple(35, 64, 2240)

### md:is(?H3, `div(struct('md:native', mul(1071, 462), [1071, 462]), 21)`)

- md:is(23562, `div(struct('md:native', mul(1071, 462), [1071, 462]), 21)`)

### md:eval(`div(struct('md:native', mul(1071, 462), [1071, 462]), 21)`, ?I3)

- md:eval(`div(struct('md:native', mul(1071, 462), [1071, 462]), 21)`, 23562)

### md:eval\_args(\[md:native(`mul(1071, 462)`, \[1071, 462\]), 21\], ?J3)

- md:eval\_args(\[md:native(`mul(1071, 462)`, \[1071, 462\]), 21\], \[494802, 21\])

### md:eval(md:native(`mul(1071, 462)`, \[1071, 462\]), ?K3)

- md:eval(md:native(`mul(1071, 462)`, \[1071, 462\]), 494802)

### md:apply(div, \[494802, 21\], ?L3)

- md:apply(div, \[494802, 21\], 23562)

### md:calculate(div, \[494802, 21\], ?M3)

- md:calculate(div, \[494802, 21\], 23562)

### md:srl\_calculate(div, `decimal(494802, 0)`, `decimal(21, 0)`, `decimal(N3, O3)`)

- md:srl\_calculate(div, `decimal(494802, 0)`, `decimal(21, 0)`, `decimal(23562, 0)`)

### md:srl\_decimal\_places(1, 23562, ?P3)

- md:srl\_decimal\_places(1, 23562, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?Q3, ?R3)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?S3, ?T3)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?U3, ?V3)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?W3, ?X3)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 23562, 1, 0, 0, ?Y3)

- md:srl\_decimal\_precision(1, 23562, 1, 0, 0, 0)

### md:srl\_decimal\_round(23562, 0, 1, ?Z3)

- md:srl\_decimal\_round(23562, 0, 1, 23562)

### md:srl\_decimal\_round\_(-1, 23562, ?A4)

- md:srl\_decimal\_round\_(-1, 23562, 23562)

### md:srl\_decimal\_quotient\_sign(494802, 21, 23562, ?B4)

- md:srl\_decimal\_quotient\_sign(494802, 21, 23562, 23562)

### md:srl\_float\_operand(`decimal(494802, 0)`)

No.

### md:shortest(23562, 0, ?C4)

- md:shortest(23562, 0, 23562)

### md:is(?H3, `div(struct('md:native', mul(84, 126), [84, 126]), 42)`)

- md:is(252, `div(struct('md:native', mul(84, 126), [84, 126]), 42)`)

### md:eval(`div(struct('md:native', mul(84, 126), [84, 126]), 42)`, ?D4)

- md:eval(`div(struct('md:native', mul(84, 126), [84, 126]), 42)`, 252)

### md:eval\_args(\[md:native(`mul(84, 126)`, \[84, 126\]), 42\], ?E4)

- md:eval\_args(\[md:native(`mul(84, 126)`, \[84, 126\]), 42\], \[10584, 42\])

### md:eval(md:native(`mul(84, 126)`, \[84, 126\]), ?F4)

- md:eval(md:native(`mul(84, 126)`, \[84, 126\]), 10584)

### md:apply(div, \[10584, 42\], ?G4)

- md:apply(div, \[10584, 42\], 252)

### md:calculate(div, \[10584, 42\], ?H4)

- md:calculate(div, \[10584, 42\], 252)

### md:srl\_calculate(div, `decimal(10584, 0)`, `decimal(42, 0)`, `decimal(I4, J4)`)

- md:srl\_calculate(div, `decimal(10584, 0)`, `decimal(42, 0)`, `decimal(252, 0)`)

### md:srl\_decimal\_places(1, 252, ?K4)

- md:srl\_decimal\_places(1, 252, 0)

### md:srl\_decimal\_precision(1, 252, 1, 0, 0, ?L4)

- md:srl\_decimal\_precision(1, 252, 1, 0, 0, 0)

### md:srl\_decimal\_round(252, 0, 1, ?M4)

- md:srl\_decimal\_round(252, 0, 1, 252)

### md:srl\_decimal\_round\_(-1, 252, ?N4)

- md:srl\_decimal\_round\_(-1, 252, 252)

### md:srl\_decimal\_quotient\_sign(10584, 42, 252, ?O4)

- md:srl\_decimal\_quotient\_sign(10584, 42, 252, 252)

### md:srl\_float\_operand(`decimal(10584, 0)`)

No.

### md:shortest(252, 0, ?P4)

- md:shortest(252, 0, 252)

### md:is(?H3, `div(struct('md:native', mul(35, 64), [35, 64]), 1)`)

- md:is(2240, `div(struct('md:native', mul(35, 64), [35, 64]), 1)`)

### md:eval(`div(struct('md:native', mul(35, 64), [35, 64]), 1)`, ?Q4)

- md:eval(`div(struct('md:native', mul(35, 64), [35, 64]), 1)`, 2240)

### md:eval\_args(\[md:native(`mul(35, 64)`, \[35, 64\]), 1\], ?R4)

- md:eval\_args(\[md:native(`mul(35, 64)`, \[35, 64\]), 1\], \[2240, 1\])

### md:eval(md:native(`mul(35, 64)`, \[35, 64\]), ?S4)

- md:eval(md:native(`mul(35, 64)`, \[35, 64\]), 2240)

### md:apply(div, \[2240, 1\], ?T4)

- md:apply(div, \[2240, 1\], 2240)

### md:calculate(div, \[2240, 1\], ?U4)

- md:calculate(div, \[2240, 1\], 2240)

### md:srl\_calculate(div, `decimal(2240, 0)`, `decimal(1, 0)`, `decimal(V4, W4)`)

- md:srl\_calculate(div, `decimal(2240, 0)`, `decimal(1, 0)`, `decimal(2240, 0)`)

### md:srl\_decimal\_places(1, 2240, ?X4)

- md:srl\_decimal\_places(1, 2240, 0)

### md:srl\_decimal\_precision(1, 2240, 1, 0, 0, ?Y4)

- md:srl\_decimal\_precision(1, 2240, 1, 0, 0, 0)

### md:srl\_decimal\_round(2240, 0, 1, ?Z4)

- md:srl\_decimal\_round(2240, 0, 1, 2240)

### md:srl\_decimal\_round\_(-1, 2240, ?A5)

- md:srl\_decimal\_round\_(-1, 2240, 2240)

### md:srl\_decimal\_quotient\_sign(2240, 1, 2240, ?B5)

- md:srl\_decimal\_quotient\_sign(2240, 1, 2240, 2240)

### md:srl\_float\_operand(`decimal(2240, 0)`)

No.

### md:shortest(2240, 0, ?C5)

- md:shortest(2240, 0, 2240)

### question 4(?D5, ?E5, ?F5, ?G5)

- question 4(1071, 462, 51, 22)
- question 4(84, 126, 2, 3)
- question 4(35, 64, 35, 64)

### simplest(?H5, ?I5, ?J5, ?K5)

- simplest(1071, 462, 51, 22)
- simplest(84, 126, 2, 3)
- simplest(35, 64, 35, 64)

### md:is(?L5, `div(1071, 21)`)

- md:is(51, `div(1071, 21)`)

### md:eval(`div(1071, 21)`, ?M5)

- md:eval(`div(1071, 21)`, 51)

### md:eval\_args(\[1071, 21\], ?N5)

- md:eval\_args(\[1071, 21\], \[1071, 21\])

### md:apply(div, \[1071, 21\], ?O5)

- md:apply(div, \[1071, 21\], 51)

### md:calculate(div, \[1071, 21\], ?P5)

- md:calculate(div, \[1071, 21\], 51)

### md:srl\_calculate(div, `decimal(1071, 0)`, `decimal(21, 0)`, `decimal(Q5, R5)`)

- md:srl\_calculate(div, `decimal(1071, 0)`, `decimal(21, 0)`, `decimal(51, 0)`)

### md:srl\_decimal\_places(1, 51, ?S5)

- md:srl\_decimal\_places(1, 51, 0)

### md:srl\_decimal\_precision(1, 51, 1, 0, 0, ?T5)

- md:srl\_decimal\_precision(1, 51, 1, 0, 0, 0)

### md:srl\_decimal\_round(51, 0, 1, ?U5)

- md:srl\_decimal\_round(51, 0, 1, 51)

### md:srl\_decimal\_round\_(-1, 51, ?V5)

- md:srl\_decimal\_round\_(-1, 51, 51)

### md:srl\_decimal\_quotient\_sign(1071, 21, 51, ?W5)

- md:srl\_decimal\_quotient\_sign(1071, 21, 51, 51)

### md:srl\_float\_operand(`decimal(1071, 0)`)

No.

### md:shortest(51, 0, ?X5)

- md:shortest(51, 0, 51)

### md:is(?Y5, `div(462, 21)`)

- md:is(22, `div(462, 21)`)

### md:eval(`div(462, 21)`, ?Z5)

- md:eval(`div(462, 21)`, 22)

### md:eval\_args(\[462, 21\], ?A6)

- md:eval\_args(\[462, 21\], \[462, 21\])

### md:apply(div, \[462, 21\], ?B6)

- md:apply(div, \[462, 21\], 22)

### md:calculate(div, \[462, 21\], ?C6)

- md:calculate(div, \[462, 21\], 22)

### md:srl\_calculate(div, `decimal(462, 0)`, `decimal(21, 0)`, `decimal(D6, E6)`)

- md:srl\_calculate(div, `decimal(462, 0)`, `decimal(21, 0)`, `decimal(22, 0)`)

### md:srl\_decimal\_places(1, 22, ?F6)

- md:srl\_decimal\_places(1, 22, 0)

### md:srl\_decimal\_precision(1, 22, 1, 0, 0, ?G6)

- md:srl\_decimal\_precision(1, 22, 1, 0, 0, 0)

### md:srl\_decimal\_round(22, 0, 1, ?H6)

- md:srl\_decimal\_round(22, 0, 1, 22)

### md:srl\_decimal\_round\_(-1, 22, ?I6)

- md:srl\_decimal\_round\_(-1, 22, 22)

### md:srl\_decimal\_quotient\_sign(462, 21, 22, ?J6)

- md:srl\_decimal\_quotient\_sign(462, 21, 22, 22)

### md:srl\_float\_operand(`decimal(462, 0)`)

No.

### md:shortest(22, 0, ?K6)

- md:shortest(22, 0, 22)

### md:is(?L5, `div(84, 42)`)

- md:is(2, `div(84, 42)`)

### md:eval(`div(84, 42)`, ?L6)

- md:eval(`div(84, 42)`, 2)

### md:eval\_args(\[84, 42\], ?M6)

- md:eval\_args(\[84, 42\], \[84, 42\])

### md:apply(div, \[84, 42\], ?N6)

- md:apply(div, \[84, 42\], 2)

### md:calculate(div, \[84, 42\], ?O6)

- md:calculate(div, \[84, 42\], 2)

### md:srl\_calculate(div, `decimal(84, 0)`, `decimal(42, 0)`, `decimal(P6, Q6)`)

- md:srl\_calculate(div, `decimal(84, 0)`, `decimal(42, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?R6)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?S6)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?T6)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?U6)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(84, 42, 2, ?V6)

- md:srl\_decimal\_quotient\_sign(84, 42, 2, 2)

### md:srl\_float\_operand(`decimal(84, 0)`)

No.

### md:shortest(2, 0, ?W6)

- md:shortest(2, 0, 2)

### md:is(?Y5, `div(126, 42)`)

- md:is(3, `div(126, 42)`)

### md:eval(`div(126, 42)`, ?X6)

- md:eval(`div(126, 42)`, 3)

### md:eval\_args(\[126, 42\], ?Y6)

- md:eval\_args(\[126, 42\], \[126, 42\])

### md:apply(div, \[126, 42\], ?Z6)

- md:apply(div, \[126, 42\], 3)

### md:calculate(div, \[126, 42\], ?A7)

- md:calculate(div, \[126, 42\], 3)

### md:srl\_calculate(div, `decimal(126, 0)`, `decimal(42, 0)`, `decimal(B7, C7)`)

- md:srl\_calculate(div, `decimal(126, 0)`, `decimal(42, 0)`, `decimal(3, 0)`)

### md:srl\_decimal\_places(1, 3, ?D7)

- md:srl\_decimal\_places(1, 3, 0)

### md:srl\_decimal\_precision(1, 3, 1, 0, 0, ?E7)

- md:srl\_decimal\_precision(1, 3, 1, 0, 0, 0)

### md:srl\_decimal\_round(3, 0, 1, ?F7)

- md:srl\_decimal\_round(3, 0, 1, 3)

### md:srl\_decimal\_round\_(-1, 3, ?G7)

- md:srl\_decimal\_round\_(-1, 3, 3)

### md:srl\_decimal\_quotient\_sign(126, 42, 3, ?H7)

- md:srl\_decimal\_quotient\_sign(126, 42, 3, 3)

### md:srl\_float\_operand(`decimal(126, 0)`)

No.

### md:shortest(3, 0, ?I7)

- md:shortest(3, 0, 3)

### md:is(?L5, `div(35, 1)`)

- md:is(35, `div(35, 1)`)

### md:eval(`div(35, 1)`, ?J7)

- md:eval(`div(35, 1)`, 35)

### md:eval\_args(\[35, 1\], ?K7)

- md:eval\_args(\[35, 1\], \[35, 1\])

### md:apply(div, \[35, 1\], ?L7)

- md:apply(div, \[35, 1\], 35)

### md:calculate(div, \[35, 1\], ?M7)

- md:calculate(div, \[35, 1\], 35)

### md:srl\_calculate(div, `decimal(35, 0)`, `decimal(1, 0)`, `decimal(N7, O7)`)

- md:srl\_calculate(div, `decimal(35, 0)`, `decimal(1, 0)`, `decimal(35, 0)`)

### md:srl\_decimal\_places(1, 35, ?P7)

- md:srl\_decimal\_places(1, 35, 0)

### md:srl\_decimal\_precision(1, 35, 1, 0, 0, ?Q7)

- md:srl\_decimal\_precision(1, 35, 1, 0, 0, 0)

### md:srl\_decimal\_round(35, 0, 1, ?R7)

- md:srl\_decimal\_round(35, 0, 1, 35)

### md:srl\_decimal\_round\_(-1, 35, ?S7)

- md:srl\_decimal\_round\_(-1, 35, 35)

### md:srl\_decimal\_quotient\_sign(35, 1, 35, ?T7)

- md:srl\_decimal\_quotient\_sign(35, 1, 35, 35)

### md:srl\_float\_operand(`decimal(35, 0)`)

No.

### md:shortest(35, 0, ?U7)

- md:shortest(35, 0, 35)

### md:is(?Y5, `div(64, 1)`)

- md:is(64, `div(64, 1)`)

### md:eval(`div(64, 1)`, ?V7)

- md:eval(`div(64, 1)`, 64)

### md:eval\_args(\[64, 1\], ?W7)

- md:eval\_args(\[64, 1\], \[64, 1\])

### md:apply(div, \[64, 1\], ?X7)

- md:apply(div, \[64, 1\], 64)

### md:calculate(div, \[64, 1\], ?Y7)

- md:calculate(div, \[64, 1\], 64)

### md:srl\_calculate(div, `decimal(64, 0)`, `decimal(1, 0)`, `decimal(Z7, A8)`)

- md:srl\_calculate(div, `decimal(64, 0)`, `decimal(1, 0)`, `decimal(64, 0)`)

### md:srl\_decimal\_places(1, 64, ?B8)

- md:srl\_decimal\_places(1, 64, 0)

### md:srl\_decimal\_precision(1, 64, 1, 0, 0, ?C8)

- md:srl\_decimal\_precision(1, 64, 1, 0, 0, 0)

### md:srl\_decimal\_round(64, 0, 1, ?D8)

- md:srl\_decimal\_round(64, 0, 1, 64)

### md:srl\_decimal\_round\_(-1, 64, ?E8)

- md:srl\_decimal\_round\_(-1, 64, 64)

### md:srl\_decimal\_quotient\_sign(64, 1, 64, ?F8)

- md:srl\_decimal\_quotient\_sign(64, 1, 64, 64)

### md:srl\_float\_operand(`decimal(64, 0)`)

No.

### md:shortest(64, 0, ?G8)

- md:shortest(64, 0, 64)

### check 1 holds(?H8, ?I8, ?J8)

- check 1 holds(1071, 462, 21)
- check 1 holds(84, 126, 42)
- check 1 holds(35, 64, 1)

### md:compare(eq, md:native(`mod(1071, 21)`, \[1071, 21\]), 0)

Yes.

### md:eval(md:native(`mod(1071, 21)`, \[1071, 21\]), ?K8)

- md:eval(md:native(`mod(1071, 21)`, \[1071, 21\]), 0)

### md:all\_native(\[1071, 21\])

Yes.

### md:compare(eq, md:native(`mod(462, 21)`, \[462, 21\]), 0)

Yes.

### md:eval(md:native(`mod(462, 21)`, \[462, 21\]), ?L8)

- md:eval(md:native(`mod(462, 21)`, \[462, 21\]), 0)

### md:all\_native(\[462, 21\])

Yes.

### md:compare(eq, md:native(`mod(84, 42)`, \[84, 42\]), 0)

Yes.

### md:compare(eq, md:native(`mod(126, 42)`, \[126, 42\]), 0)

Yes.

### md:eval(md:native(`mod(126, 42)`, \[126, 42\]), ?M8)

- md:eval(md:native(`mod(126, 42)`, \[126, 42\]), 0)

### md:all\_native(\[126, 42\])

Yes.

### md:compare(eq, md:native(`mod(35, 1)`, \[35, 1\]), 0)

Yes.

### md:eval(md:native(`mod(35, 1)`, \[35, 1\]), ?N8)

- md:eval(md:native(`mod(35, 1)`, \[35, 1\]), 0)

### md:all\_native(\[35, 1\])

Yes.

### md:compare(eq, md:native(`mod(64, 1)`, \[64, 1\]), 0)

Yes.

### md:eval(md:native(`mod(64, 1)`, \[64, 1\]), ?O8)

- md:eval(md:native(`mod(64, 1)`, \[64, 1\]), 0)

### md:all\_native(\[64, 1\])

Yes.

### check 1 fails(?P8, ?Q8, ?R8)

No answers.

### check 1 holds(1071, 462, 21)

Yes.

### check 1 holds(84, 126, 42)

Yes.

### check 1 holds(35, 64, 1)

Yes.

### check 2 holds(?S8, ?T8, ?U8)

- check 2 holds(1071, 462, 23562)
- check 2 holds(84, 126, 252)
- check 2 holds(35, 64, 2240)

### md:number(23562)

Yes.

### md:compare(eq, md:native(`mod(23562, 1071)`, \[23562, 1071\]), 0)

Yes.

### md:eval(md:native(`mod(23562, 1071)`, \[23562, 1071\]), ?V8)

- md:eval(md:native(`mod(23562, 1071)`, \[23562, 1071\]), 0)

### md:all\_native(\[23562, 1071\])

Yes.

### md:compare(eq, md:native(`mod(23562, 462)`, \[23562, 462\]), 0)

Yes.

### md:eval(md:native(`mod(23562, 462)`, \[23562, 462\]), ?W8)

- md:eval(md:native(`mod(23562, 462)`, \[23562, 462\]), 0)

### md:all\_native(\[23562, 462\])

Yes.

### md:number(252)

Yes.

### md:compare(eq, md:native(`mod(252, 84)`, \[252, 84\]), 0)

Yes.

### md:eval(md:native(`mod(252, 84)`, \[252, 84\]), ?X8)

- md:eval(md:native(`mod(252, 84)`, \[252, 84\]), 0)

### md:all\_native(\[252, 84\])

Yes.

### md:compare(eq, md:native(`mod(252, 126)`, \[252, 126\]), 0)

Yes.

### md:eval(md:native(`mod(252, 126)`, \[252, 126\]), ?Y8)

- md:eval(md:native(`mod(252, 126)`, \[252, 126\]), 0)

### md:all\_native(\[252, 126\])

Yes.

### md:number(2240)

Yes.

### md:compare(eq, md:native(`mod(2240, 35)`, \[2240, 35\]), 0)

Yes.

### md:eval(md:native(`mod(2240, 35)`, \[2240, 35\]), ?Z8)

- md:eval(md:native(`mod(2240, 35)`, \[2240, 35\]), 0)

### md:all\_native(\[2240, 35\])

Yes.

### md:compare(eq, md:native(`mod(2240, 64)`, \[2240, 64\]), 0)

Yes.

### md:eval(md:native(`mod(2240, 64)`, \[2240, 64\]), ?A9)

- md:eval(md:native(`mod(2240, 64)`, \[2240, 64\]), 0)

### md:all\_native(\[2240, 64\])

Yes.

### check 2 fails(?B9, ?C9, ?D9)

No answers.

### check 2 holds(1071, 462, 23562)

Yes.

### check 2 holds(84, 126, 252)

Yes.

### check 2 holds(35, 64, 2240)

Yes.

### check 3 holds(?E9, ?F9, ?G9, ?H9)

- check 3 holds(1071, 462, 51, 22)
- check 3 holds(84, 126, 2, 3)
- check 3 holds(35, 64, 35, 64)

### md:number(22)

Yes.

### md:number(51)

Yes.

### md:compare(eq, md:native(`mul(1071, 22)`, \[1071, 22\]), md:native(`mul(462, 51)`, \[462, 51\]))

Yes.

### md:eval(md:native(`mul(1071, 22)`, \[1071, 22\]), ?I9)

- md:eval(md:native(`mul(1071, 22)`, \[1071, 22\]), 23562)

### md:all\_native(\[1071, 22\])

Yes.

### md:eval(md:native(`mul(462, 51)`, \[462, 51\]), ?J9)

- md:eval(md:native(`mul(462, 51)`, \[462, 51\]), 23562)

### md:all\_native(\[462, 51\])

Yes.

### md:order(23562, 23562, ?K9)

- md:order(23562, 23562, "=")

### md:srl\_compare(23562, 23562, ?L9)

- md:srl\_compare(23562, 23562, "=")

### md:compare(eq, md:native(`mod(51, 1)`, \[51\]), 0)

Yes.

### md:eval(md:native(`mod(51, 1)`, \[51\]), ?M9)

- md:eval(md:native(`mod(51, 1)`, \[51\]), 0)

### md:all\_native(\[51\])

Yes.

### md:compare(eq, md:native(`mul(84, 3)`, \[84, 3\]), md:native(`mul(126, 2)`, \[126, 2\]))

Yes.

### md:eval(md:native(`mul(84, 3)`, \[84, 3\]), ?N9)

- md:eval(md:native(`mul(84, 3)`, \[84, 3\]), 252)

### md:all\_native(\[84, 3\])

Yes.

### md:eval(md:native(`mul(126, 2)`, \[126, 2\]), ?O9)

- md:eval(md:native(`mul(126, 2)`, \[126, 2\]), 252)

### md:all\_native(\[126, 2\])

Yes.

### md:order(252, 252, ?P9)

- md:order(252, 252, "=")

### md:srl\_compare(252, 252, ?Q9)

- md:srl\_compare(252, 252, "=")

### md:compare(eq, md:native(`mod(2, 1)`, \[2\]), 0)

Yes.

### md:eval(md:native(`mod(2, 1)`, \[2\]), ?R9)

- md:eval(md:native(`mod(2, 1)`, \[2\]), 0)

### md:compare(eq, md:native(`mul(35, 64)`, \[35, 64\]), md:native(`mul(64, 35)`, \[64, 35\]))

Yes.

### md:eval(md:native(`mul(64, 35)`, \[64, 35\]), ?S9)

- md:eval(md:native(`mul(64, 35)`, \[64, 35\]), 2240)

### md:order(2240, 2240, ?T9)

- md:order(2240, 2240, "=")

### md:srl\_compare(2240, 2240, ?U9)

- md:srl\_compare(2240, 2240, "=")

### md:compare(eq, md:native(`mod(35, 1)`, \[35\]), 0)

Yes.

### md:eval(md:native(`mod(35, 1)`, \[35\]), ?V9)

- md:eval(md:native(`mod(35, 1)`, \[35\]), 0)

### md:all\_native(\[35\])

Yes.

### check 3 fails(?W9, ?X9, ?Y9, ?Z9)

No answers.

### check 3 holds(1071, 462, 51, 22)

Yes.

### check 3 holds(84, 126, 2, 3)

Yes.

### check 3 holds(35, 64, 35, 64)

Yes.

### gcd(1071, 462, 21)

Yes.

### coprime(35, 64)

Yes.

### coprime(84, 126)

No.

### multiple(1071, 462, 23562)

Yes.

### simplest(84, 126, 2, 3)

Yes.
