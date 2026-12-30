# Proof in Logic Markdown

## Answers

### increase(?garden, ?bird, ?before, ?after)

- increase(Orchard, Blue tit, 2, 5)
- increase(Courtyard, Robin, 1, 4)

### increase(Orchard, Robin, ?before, ?after)

No answers.

## Check results

### increase(?garden, ?bird, ?before, ?after)

- [x] increase(Orchard, Blue tit, 2, 5)
- [x] increase(Courtyard, Robin, 1, 4)

## Steps

### question 1(Orchard, Blue tit, 2, 5)

Clause 9, line 31:

?garden = Orchard, ?bird = Blue tit, ?before = 2, ?after = 5

- increase(Orchard, Blue tit, 2, 5)

### increase(Orchard, Blue tit, 2, 5)

Clause 8, line 23:

?garden = Orchard, ?bird = Blue tit, ?before = 2, ?after = 5

- sighting(Orchard, Blue tit, Saturday, 2)
- sighting(Orchard, Blue tit, Sunday, 5)
- ?after must be a number or a date
- ?before must be a number or a date
- 5 \> 2

### question 1(Courtyard, Robin, 1, 4)

Clause 9, line 31:

?garden = Courtyard, ?bird = Robin, ?before = 1, ?after = 4

- increase(Courtyard, Robin, 1, 4)

### increase(Courtyard, Robin, 1, 4)

Clause 8, line 23:

?garden = Courtyard, ?bird = Robin, ?before = 1, ?after = 4

- sighting(Courtyard, Robin, Saturday, 1)
- sighting(Courtyard, Robin, Sunday, 4)
- ?after must be a number or a date
- ?before must be a number or a date
- 4 \> 1

### check 1 holds(Orchard, Blue tit, 2, 5)

Clause 13, line 39:

?garden = Orchard, ?bird = Blue tit, ?before = 2, ?after = 5, ?count = ?A, ?day = ?B, `List0` = \[2, 5\], `Total0` = 2, ?count_1 = ?C, ?day_1 = ?D, `List1` = \[2, 5\], `Total1` = 5

- increase(Orchard, Blue tit, 2, 5)
- every ?A for sighting(Orchard, Blue tit, ?B, ?A), ?count must be a number or a date: \[2, 5\]
- 2 = min(\[2, 5\])
- ?before must be a number
- 2 = 2
- every ?C for sighting(Orchard, Blue tit, ?D, ?C), ?count must be a number or a date: \[2, 5\]
- 5 = max(\[2, 5\])
- ?after must be a number
- 5 = 5
- 2 \!= 5

### 2 = min(\[2, 5\])

Clause 199:

`A` = 2, `As` = \[5\], `V` = 2

- md:furthest(min, \[5\], 2, 2)

### 5 = max(\[2, 5\])

Clause 200:

`A` = 2, `As` = \[5\], `V` = 5

- md:furthest(max, \[5\], 2, 5)

### check 1 holds(Courtyard, Robin, 1, 4)

Clause 13, line 39:

?garden = Courtyard, ?bird = Robin, ?before = 1, ?after = 4, ?count = ?A, ?day = ?B, `List0` = \[1, 4\], `Total0` = 1, ?count_1 = ?C, ?day_1 = ?D, `List1` = \[1, 4\], `Total1` = 4

- increase(Courtyard, Robin, 1, 4)
- every ?A for sighting(Courtyard, Robin, ?B, ?A), ?count must be a number or a date: \[1, 4\]
- 1 = min(\[1, 4\])
- ?before must be a number
- 1 = 1
- every ?C for sighting(Courtyard, Robin, ?D, ?C), ?count must be a number or a date: \[1, 4\]
- 4 = max(\[1, 4\])
- ?after must be a number
- 4 = 4
- 1 \!= 4

### 1 = min(\[1, 4\])

Clause 199:

`A` = 1, `As` = \[4\], `V` = 1

- md:furthest(min, \[4\], 1, 1)

### 4 = max(\[1, 4\])

Clause 200:

`A` = 1, `As` = \[4\], `V` = 4

- md:furthest(max, \[4\], 1, 4)

## Derived facts

### question 1(?E, ?F, ?G, ?H)

- question 1(Orchard, Blue tit, 2, 5)
- question 1(Courtyard, Robin, 1, 4)

### increase(?E, ?F, ?G, ?H)

- increase(Orchard, Blue tit, 2, 5)
- increase(Courtyard, Robin, 1, 4)

### question 2(?E, ?F)

No answers.

### check 1 holds(?E, ?F, ?G, ?H)

- check 1 holds(Orchard, Blue tit, 2, 5)
- check 1 holds(Courtyard, Robin, 1, 4)

### check 1 fails(?E, ?F, ?G, ?H)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(Orchard, Blue tit, 2, 5)
- question 1(Courtyard, Robin, 1, 4)

### increase(?E, ?F, ?G, ?H)

- increase(Orchard, Blue tit, 2, 5)
- increase(Courtyard, Robin, 1, 4)

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:compare(gt, 5, 2)

Yes.

### md:order(5, 2, ?I)

- md:order(5, 2, "\>")

### md:srl\_compare(5, 2, ?J)

- md:srl\_compare(5, 2, "\>")

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:compare(gt, 1, 3)

No.

### md:order(1, 3, ?K)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?L)

- md:srl\_compare(1, 3, "\<")

### md:ordered(4)

Yes.

### md:number(4)

Yes.

### md:compare(gt, 4, 1)

Yes.

### md:order(4, 1, ?M)

- md:order(4, 1, "\>")

### md:srl\_compare(4, 1, ?N)

- md:srl\_compare(4, 1, "\>")

### question 2(?O, ?P)

No answers.

### increase(Orchard, Robin, ?Q, ?R)

No answers.

### check 1 holds(?S, ?T, ?U, ?V)

- check 1 holds(Orchard, Blue tit, 2, 5)
- check 1 holds(Courtyard, Robin, 1, 4)

### md:min(\[2, 5\], ?W)

- md:min(\[2, 5\], 2)

### md:compare(eq, 2, 2)

Yes.

### md:order(2, 2, ?X)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?Y)

- md:srl\_compare(2, 2, "=")

### md:max(\[2, 5\], ?Z)

- md:max(\[2, 5\], 5)

### md:compare(eq, 5, 5)

Yes.

### md:order(5, 5, ?A1)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?B1)

- md:srl\_compare(5, 5, "=")

### md:min(\[1, 4\], ?W)

- md:min(\[1, 4\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?C1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?D1)

- md:srl\_compare(1, 1, "=")

### md:max(\[1, 4\], ?Z)

- md:max(\[1, 4\], 4)

### md:compare(eq, 4, 4)

Yes.

### md:order(4, 4, ?E1)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?F1)

- md:srl\_compare(4, 4, "=")

### md:furthest(max, \[4\], 1, ?G1)

- md:furthest(max, \[4\], 1, 4)

### md:run(max, \[4\], ?H1, ?I1)

No answers.

### md:further(max, 4, 1, ?J1)

- md:further(max, 4, 1, 4)

### md:apply(max, \[4, 1\], ?K1)

- md:apply(max, \[4, 1\], 4)

### md:calculate(max, \[4, 1\], ?L1)

- md:calculate(max, \[4, 1\], 4)

### md:furthest(max, "\[\]", 4, ?M1)

- md:furthest(max, "\[\]", 4, 4)

### md:furthest(min, \[4\], 1, ?N1)

- md:furthest(min, \[4\], 1, 1)

### md:run(min, \[4\], ?O1, ?P1)

No answers.

### md:further(min, 4, 1, ?Q1)

- md:further(min, 4, 1, 1)

### md:apply(min, \[4, 1\], ?R1)

- md:apply(min, \[4, 1\], 1)

### md:calculate(min, \[4, 1\], ?S1)

- md:calculate(min, \[4, 1\], 1)

### md:furthest(min, "\[\]", 1, ?T1)

- md:furthest(min, "\[\]", 1, 1)

### md:furthest(max, \[5\], 2, ?U1)

- md:furthest(max, \[5\], 2, 5)

### md:run(max, \[5\], ?V1, ?W1)

No answers.

### md:further(max, 5, 2, ?X1)

- md:further(max, 5, 2, 5)

### md:apply(max, \[5, 2\], ?Y1)

- md:apply(max, \[5, 2\], 5)

### md:calculate(max, \[5, 2\], ?Z1)

- md:calculate(max, \[5, 2\], 5)

### md:furthest(max, "\[\]", 5, ?A2)

- md:furthest(max, "\[\]", 5, 5)

### md:furthest(min, \[5\], 2, ?B2)

- md:furthest(min, \[5\], 2, 2)

### md:run(min, \[5\], ?C2, ?D2)

No answers.

### md:further(min, 5, 2, ?E2)

- md:further(min, 5, 2, 2)

### md:apply(min, \[5, 2\], ?F2)

- md:apply(min, \[5, 2\], 2)

### md:calculate(min, \[5, 2\], ?G2)

- md:calculate(min, \[5, 2\], 2)

### md:furthest(min, "\[\]", 2, ?H2)

- md:furthest(min, "\[\]", 2, 2)

### check 1 fails(?I2, ?J2, ?K2, ?L2)

No answers.

### check 1 holds(Orchard, Blue tit, 2, 5)

Yes.

### check 1 holds(Courtyard, Robin, 1, 4)

Yes.

### increase(Orchard, Blue tit, 2, 5)

Yes.

### increase(Courtyard, Robin, 1, 4)

Yes.

### increase(Orchard, Robin, 3, 1)

No.

### md:furthest(max, \[4\], 1, 4)

Yes.

### md:furthest(max, "\[\]", 4, 4)

Yes.

### md:furthest(min, \[4\], 1, 1)

Yes.

### md:furthest(min, "\[\]", 1, 1)

Yes.

### md:furthest(max, \[5\], 2, 5)

Yes.

### md:furthest(max, "\[\]", 5, 5)

Yes.

### md:furthest(min, \[5\], 2, 2)

Yes.

### md:furthest(min, "\[\]", 2, 2)

Yes.
