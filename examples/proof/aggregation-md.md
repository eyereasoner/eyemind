# Proof in Logic Markdown

## Answers

### summary(?players, ?members, ?total, ?lowest, ?highest)

- summary(3, 3, 24, 7, 10)

## Check results

### summary(?players, ?members, ?total, ?lowest, ?highest)

- [x] summary(3, 3, 24, 7, 10)

## Steps

### question 1(3, 3, 24, 7, 10)

Clause 9, line 35:

?players = 3, ?members = 3, ?total = 24, ?lowest = 7, ?highest = 10

- summary(3, 3, 24, 7, 10)

### summary(3, 3, 24, 7, 10)

Clause 8, line 25:

?who = ?A, `List0` = \[Luna, Milo, Rex\], ?players = 3, ?who_1 = ?B, `List1` = \[Luna, Milo, Rex\], ?members = 3, ?points = ?C, ?who_2 = ?D, `List2` = \[7, 7, 10\], ?total = 24, ?points_3 = ?E, ?who_3 = ?F, `List3` = \[7, 7, 10\], ?lowest = 7, ?points_4 = ?G, ?who_4 = ?H, `List4` = \[7, 7, 10\], ?highest = 10

- every ?A for player(?A): \[Luna, Milo, Rex\]
- 3 = count(\[Luna, Milo, Rex\])
- every ?B for member(?B): \[Luna, Milo, Rex\]
- 3 = count(\[Luna, Milo, Rex\])
- every ?C for score(?D, ?C), ?points must be a number: \[7, 7, 10\]
- 24 = sum(\[7, 7, 10\])
- every ?E for score(?F, ?E), ?points must be a number or a date: \[7, 7, 10\]
- 7 = min(\[7, 7, 10\])
- every ?G for score(?H, ?G), ?points must be a number or a date: \[7, 7, 10\]
- 10 = max(\[7, 7, 10\])

### 24 = sum(\[7, 7, 10\])

Clause 190:

`L` = \[7, 7, 10\], `N` = 24

- md:added(\[7, 7, 10\], 0, none, 24)

### 7 = min(\[7, 7, 10\])

Clause 196:

`A` = 7, `As` = \[7, 10\], `V` = 7

- md:furthest(min, \[7, 10\], 7, 7)

### 10 = max(\[7, 7, 10\])

Clause 197:

`A` = 7, `As` = \[7, 10\], `V` = 10

- md:furthest(max, \[7, 10\], 7, 10)

### member(Milo)

Clause 7, line 21:

?who = Milo

- player(Milo)

### member(Luna)

Clause 7, line 21:

?who = Luna

- player(Luna)

### member(Rex)

Clause 7, line 21:

?who = Rex

- player(Rex)

### check 1 holds(3, 3, 24, 7, 10)

Clause 11, line 41:

?players = 3, ?members = 3, ?total = 24, ?lowest = 7, ?highest = 10, ?first = Milo, ?best = Rex

- summary(3, 3, 24, 7, 10)
- score(Milo, 7)
- score(Rex, 10)
- ?total must be a number
- ?players must be a number
- ?lowest must be a number
- 24 \>= 3 \* 7
- ?highest must be a number
- 24 \<= 3 \* 10
- 3 = 3

## Derived facts

### question 1(?I, ?J, ?K, ?L, ?M)

- question 1(3, 3, 24, 7, 10)

### summary(?I, ?J, ?K, ?L, ?M)

- summary(3, 3, 24, 7, 10)

### member(?I)

- member(Milo)
- member(Luna)
- member(Rex)

### check 1 holds(?I, ?J, ?K, ?L, ?M)

- check 1 holds(3, 3, 24, 7, 10)

### check 1 fails(?I, ?J, ?K, ?L, ?M)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D, ?E)

- question 1(3, 3, 24, 7, 10)

### summary(?F, ?G, ?H, ?I, ?J)

- summary(3, 3, 24, 7, 10)

### md:count(\[Luna, Milo, Rex\], ?K)

- md:count(\[Luna, Milo, Rex\], 3)

### member(?L)

- member(Milo)
- member(Luna)
- member(Rex)

### md:number(7)

Yes.

### md:number(10)

Yes.

### md:sum(\[7, 7, 10\], ?M)

- md:sum(\[7, 7, 10\], 24)

### md:ordered(7)

Yes.

### md:ordered(10)

Yes.

### md:min(\[7, 7, 10\], ?N)

- md:min(\[7, 7, 10\], 7)

### md:max(\[7, 7, 10\], ?O)

- md:max(\[7, 7, 10\], 10)

### md:furthest(max, \[7, 10\], 7, ?P)

- md:furthest(max, \[7, 10\], 7, 10)

### md:run(max, \[7, 10\], ?Q, ?R)

No answers.

### md:further(max, 7, 7, ?S)

- md:further(max, 7, 7, 7)

### md:apply(max, \[7, 7\], ?T)

- md:apply(max, \[7, 7\], 7)

### md:calculate(max, \[7, 7\], ?U)

- md:calculate(max, \[7, 7\], 7)

### md:order(7, 7, ?V)

- md:order(7, 7, "=")

### md:srl\_compare(7, 7, ?W)

- md:srl\_compare(7, 7, "=")

### md:furthest(max, \[10\], 7, ?X)

- md:furthest(max, \[10\], 7, 10)

### md:run(max, \[10\], ?Y, ?Z)

No answers.

### md:further(max, 10, 7, ?A1)

- md:further(max, 10, 7, 10)

### md:apply(max, \[10, 7\], ?B1)

- md:apply(max, \[10, 7\], 10)

### md:calculate(max, \[10, 7\], ?C1)

- md:calculate(max, \[10, 7\], 10)

### md:order(10, 7, ?D1)

- md:order(10, 7, "\>")

### md:srl\_compare(10, 7, ?E1)

- md:srl\_compare(10, 7, "\>")

### md:furthest(max, "\[\]", 10, ?F1)

- md:furthest(max, "\[\]", 10, 10)

### md:furthest(min, \[7, 10\], 7, ?G1)

- md:furthest(min, \[7, 10\], 7, 7)

### md:run(min, \[7, 10\], ?H1, ?I1)

No answers.

### md:further(min, 7, 7, ?J1)

- md:further(min, 7, 7, 7)

### md:apply(min, \[7, 7\], ?K1)

- md:apply(min, \[7, 7\], 7)

### md:calculate(min, \[7, 7\], ?L1)

- md:calculate(min, \[7, 7\], 7)

### md:furthest(min, \[10\], 7, ?M1)

- md:furthest(min, \[10\], 7, 7)

### md:run(min, \[10\], ?N1, ?O1)

No answers.

### md:further(min, 10, 7, ?P1)

- md:further(min, 10, 7, 7)

### md:apply(min, \[10, 7\], ?Q1)

- md:apply(min, \[10, 7\], 7)

### md:calculate(min, \[10, 7\], ?R1)

- md:calculate(min, \[10, 7\], 7)

### md:furthest(min, "\[\]", 7, ?S1)

- md:furthest(min, "\[\]", 7, 7)

### md:added(\[7, 7, 10\], 0, none, ?T1)

- md:added(\[7, 7, 10\], 0, none, 24)

### md:run(sum, \[7, 7, 10\], ?U1, ?V1)

No answers.

### md:exactly(0, 7, ?W1)

- md:exactly(0, 7, 7)

### md:added(\[7, 10\], 7, none, ?X1)

- md:added(\[7, 10\], 7, none, 24)

### md:run(sum, \[7, 10\], ?Y1, ?Z1)

No answers.

### md:exactly(7, 7, ?A2)

- md:exactly(7, 7, 14)

### md:added(\[10\], 14, none, ?B2)

- md:added(\[10\], 14, none, 24)

### md:run(sum, \[10\], ?C2, ?D2)

No answers.

### md:exactly(14, 10, ?E2)

- md:exactly(14, 10, 24)

### md:added("\[\]", 24, none, ?F2)

- md:added("\[\]", 24, none, 24)

### check 1 holds(?G2, ?H2, ?I2, ?J2, ?K2)

- check 1 holds(3, 3, 24, 7, 10)

### md:number(24)

Yes.

### md:number(3)

Yes.

### md:compare(ge, 24, md:native(`mul(3, 7)`, \[3, 7\]))

Yes.

### md:eval(md:native(`mul(3, 7)`, \[3, 7\]), ?L2)

- md:eval(md:native(`mul(3, 7)`, \[3, 7\]), 21)

### md:all\_native(\[3, 7\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(24, 21, ?M2)

- md:order(24, 21, "\>")

### md:srl\_compare(24, 21, ?N2)

- md:srl\_compare(24, 21, "\>")

### md:compare(le, 24, md:native(`mul(3, 10)`, \[3, 10\]))

Yes.

### md:eval(md:native(`mul(3, 10)`, \[3, 10\]), ?O2)

- md:eval(md:native(`mul(3, 10)`, \[3, 10\]), 30)

### md:all\_native(\[3, 10\])

Yes.

### md:order(24, 30, ?P2)

- md:order(24, 30, "\<")

### md:srl\_compare(24, 30, ?Q2)

- md:srl\_compare(24, 30, "\<")

### check 1 fails(?R2, ?S2, ?T2, ?U2, ?V2)

No answers.

### check 1 holds(3, 3, 24, 7, 10)

Yes.

### summary(3, 3, 24, 7, 10)

Yes.

### md:furthest(max, \[7, 10\], 7, 10)

Yes.

### md:furthest(max, \[10\], 7, 10)

Yes.

### md:furthest(max, "\[\]", 10, 10)

Yes.

### md:furthest(min, \[7, 10\], 7, 7)

Yes.

### md:furthest(min, \[10\], 7, 7)

Yes.

### md:furthest(min, "\[\]", 7, 7)

Yes.

### md:added(\[7, 7, 10\], 0, none, 24)

Yes.

### md:added(\[7, 10\], 7, none, 24)

Yes.

### md:added(\[10\], 14, none, 24)

Yes.

### md:added("\[\]", 24, none, 24)

Yes.
