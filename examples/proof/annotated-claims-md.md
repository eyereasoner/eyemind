# Proof in Logic Markdown

## Answers

### decision(?action, ?source, ?score)

- decision(avoid the bridge, authority, 9310)

### rank(?source, ?status, ?score, ?rank)

- rank(authority, closed, 9310, 1)
- rank(anonymous post, open, 700, 2)

## Check results

### decision(?action, ?source, ?score)

- [x] decision(avoid the bridge, authority, 9310)

## Steps

### question 1(avoid the bridge, authority, 9310)

Clause 13, line 64:

?action = avoid the bridge, ?source = authority, ?score = 9310

- decision(avoid the bridge, authority, 9310)

### decision(avoid the bridge, authority, 9310)

Clause 11, line 47:

?source = authority, ?status = closed, ?score = 9310, ?limit = 8000, ?action = avoid the bridge

- rank(authority, closed, 9310, 1)
- threshold(8000)
- action(closed, avoid the bridge)
- ?score must be a number or a date
- ?limit must be a number or a date
- 9310 \>= 8000

### rank(authority, closed, 9310, 1)

Clause 10, line 42:

?source = authority, ?status = closed, ?score = 9310, ?other = ?A, `List0` = "\[\]", `Total0` = 0, ?rank = 1

- score(authority, closed, 9310)
- every ?A for higher(authority, ?A): \[\]
- 0 = count(\[\])
- 1 = 0 + 1

### score(authority, closed, 9310)

Clause 8, line 28:

?source = authority, ?status = closed, ?sure = 98, ?trust = 95, ?score = 9310

- report(authority, closed, 98)
- trust(authority, 95)
- ?sure must be a number
- ?trust must be a number
- 9310 = 98 \* 95

### rank(anonymous post, open, 700, 2)

Clause 10, line 42:

?source = anonymous post, ?status = open, ?score = 700, ?other = ?A, `List0` = \[authority\], `Total0` = 1, ?rank = 2

- score(anonymous post, open, 700)
- every ?A for higher(anonymous post, ?A): \[authority\]
- 1 = count(\[authority\])
- 2 = 1 + 1

### score(anonymous post, open, 700)

Clause 8, line 28:

?source = anonymous post, ?status = open, ?sure = 35, ?trust = 20, ?score = 700

- report(anonymous post, open, 35)
- trust(anonymous post, 20)
- ?sure must be a number
- ?trust must be a number
- 700 = 35 \* 20

### higher(anonymous post, authority)

Clause 9, line 36:

?source = anonymous post, ?status = open, ?score = 700, ?other = authority, ?claim = closed, ?more = 9310

- score(anonymous post, open, 700)
- score(authority, closed, 9310)
- ?more must be a number or a date
- ?score must be a number or a date
- 9310 \> 700

### question 2(authority, closed, 9310, 1)

Clause 15, line 65:

?source = authority, ?status = closed, ?score = 9310, ?rank = 1

- rank(authority, closed, 9310, 1)

### question 2(anonymous post, open, 700, 2)

Clause 15, line 65:

?source = anonymous post, ?status = open, ?score = 700, ?rank = 2

- rank(anonymous post, open, 700, 2)

### check 1 holds(avoid the bridge, authority, 9310)

Clause 17, line 71:

?action = avoid the bridge, ?source = authority, ?score = 9310, ?status = closed, ?sure = 98, ?s = ?B, ?who = ?C, `List0` = \[9310\], `Total0` = 9310, ?a = ?D, ?b = ?E, ?c = ?F, `List1` = \[\[avoid the bridge, authority, 9310\]\], `Total1` = 1

- decision(avoid the bridge, authority, 9310)
- report(authority, closed, 98)
- every ?B for score(?C, closed, ?B), ?s must be a number or a date: \[9310\]
- 9310 = max(\[9310\])
- ?score must be a number
- 9310 = 9310
- ?sure must be a number
- 9310 / 98 \<= 100
- 98 \<= 100
- every \[?D, ?E, ?F\] for decision(?D, ?E, ?F): \[\[avoid the bridge, authority, 9310\]\]
- 1 = count(\[\[avoid the bridge, authority, 9310\]\])
- 1 = 1

### 9310 = max(\[9310\])

Clause 205:

`A` = 9310, `As` = "\[\]", `V` = 9310

- md:furthest(max, "\[\]", 9310, 9310)

## Derived facts

### question 1(?G, ?H, ?I)

- question 1(avoid the bridge, authority, 9310)

### decision(?G, ?H, ?I)

- decision(avoid the bridge, authority, 9310)

### rank(?G, ?H, ?I, ?J)

- rank(authority, closed, 9310, 1)
- rank(anonymous post, open, 700, 2)

### score(?G, ?H, ?I)

- score(authority, closed, 9310)
- score(anonymous post, open, 700)

### higher(?G, ?H)

- higher(anonymous post, authority)

### question 2(?G, ?H, ?I, ?J)

- question 2(authority, closed, 9310, 1)
- question 2(anonymous post, open, 700, 2)

### check 1 holds(?G, ?H, ?I)

- check 1 holds(avoid the bridge, authority, 9310)

### check 1 fails(?G, ?H, ?I)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(avoid the bridge, authority, 9310)

### decision(?D, ?E, ?F)

- decision(avoid the bridge, authority, 9310)

### rank(?G, ?H, ?I, 1)

- rank(authority, closed, 9310, 1)

### md:ordered(9310)

Yes.

### md:number(9310)

Yes.

### md:ordered(8000)

Yes.

### md:number(8000)

Yes.

### md:compare(ge, 9310, 8000)

Yes.

### md:order(9310, 8000, ?J)

- md:order(9310, 8000, "\>")

### md:srl\_compare(9310, 8000, ?K)

- md:srl\_compare(9310, 8000, "\>")

### md:compare(lt, 9310, 8000)

No.

### score(?L, ?M, ?N)

- score(authority, closed, 9310)
- score(anonymous post, open, 700)

### higher(authority, ?O)

No answers.

### md:count("\[\]", ?P)

- md:count("\[\]", 0)

### md:is(?Q, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?R)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### higher(anonymous post, ?O)

- higher(anonymous post, authority)

### md:count(\[authority\], ?P)

- md:count(\[authority\], 1)

### md:is(?Q, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?S)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:number(98)

Yes.

### md:number(95)

Yes.

### md:is(?T, md:native(`mul(98, 95)`, \[98, 95\]))

- md:is(9310, md:native(`mul(98, 95)`, \[98, 95\]))

### md:eval(md:native(`mul(98, 95)`, \[98, 95\]), ?U)

- md:eval(md:native(`mul(98, 95)`, \[98, 95\]), 9310)

### md:all\_native(\[98, 95\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:number(35)

Yes.

### md:number(20)

Yes.

### md:is(?T, md:native(`mul(35, 20)`, \[35, 20\]))

- md:is(700, md:native(`mul(35, 20)`, \[35, 20\]))

### md:eval(md:native(`mul(35, 20)`, \[35, 20\]), ?V)

- md:eval(md:native(`mul(35, 20)`, \[35, 20\]), 700)

### md:all\_native(\[35, 20\])

Yes.

### md:compare(gt, 9310, 9310)

No.

### md:order(9310, 9310, ?W)

- md:order(9310, 9310, "=")

### md:srl\_compare(9310, 9310, ?X)

- md:srl\_compare(9310, 9310, "=")

### md:ordered(700)

Yes.

### md:number(700)

Yes.

### md:compare(gt, 700, 9310)

No.

### md:order(700, 9310, ?Y)

- md:order(700, 9310, "\<")

### md:srl\_compare(700, 9310, ?Z)

- md:srl\_compare(700, 9310, "\<")

### md:compare(gt, 9310, 700)

Yes.

### md:order(9310, 700, ?A1)

- md:order(9310, 700, "\>")

### md:srl\_compare(9310, 700, ?B1)

- md:srl\_compare(9310, 700, "\>")

### md:compare(gt, 700, 700)

No.

### md:order(700, 700, ?C1)

- md:order(700, 700, "=")

### md:srl\_compare(700, 700, ?D1)

- md:srl\_compare(700, 700, "=")

### question 2(?E1, ?F1, ?G1, ?H1)

- question 2(authority, closed, 9310, 1)
- question 2(anonymous post, open, 700, 2)

### rank(?I1, ?J1, ?K1, ?L1)

- rank(authority, closed, 9310, 1)
- rank(anonymous post, open, 700, 2)

### check 1 holds(?M1, ?N1, ?O1)

- check 1 holds(avoid the bridge, authority, 9310)

### score(?P1, closed, ?Q1)

- score(authority, closed, 9310)

### md:max(\[9310\], ?R1)

- md:max(\[9310\], 9310)

### md:compare(eq, 9310, 9310)

Yes.

### md:compare(le, `div(9310, 98)`, 100)

Yes.

### md:eval(`div(9310, 98)`, ?S1)

- md:eval(`div(9310, 98)`, 95)

### md:eval\_args(\[9310, 98\], ?T1)

- md:eval\_args(\[9310, 98\], \[9310, 98\])

### md:apply(div, \[9310, 98\], ?U1)

- md:apply(div, \[9310, 98\], 95)

### md:calculate(div, \[9310, 98\], ?V1)

- md:calculate(div, \[9310, 98\], 95)

### md:srl\_calculate(div, `decimal(9310, 0)`, `decimal(98, 0)`, `decimal(W1, X1)`)

- md:srl\_calculate(div, `decimal(9310, 0)`, `decimal(98, 0)`, `decimal(95, 0)`)

### md:srl\_decimal\_places(1, 95, ?Y1)

- md:srl\_decimal\_places(1, 95, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?Z1, ?A2)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?B2, ?C2)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?D2, ?E2)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?F2, ?G2)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 95, 1, 0, 0, ?H2)

- md:srl\_decimal\_precision(1, 95, 1, 0, 0, 0)

### md:srl\_decimal\_round(95, 0, 1, ?I2)

- md:srl\_decimal\_round(95, 0, 1, 95)

### md:srl\_decimal\_round\_(-1, 95, ?J2)

- md:srl\_decimal\_round\_(-1, 95, 95)

### md:srl\_decimal\_quotient\_sign(9310, 98, 95, ?K2)

- md:srl\_decimal\_quotient\_sign(9310, 98, 95, 95)

### md:srl\_float\_operand(`decimal(9310, 0)`)

No.

### md:shortest(95, 0, ?L2)

- md:shortest(95, 0, 95)

### md:order(95, 100, ?M2)

- md:order(95, 100, "\<")

### md:srl\_compare(95, 100, ?N2)

- md:srl\_compare(95, 100, "\<")

### md:compare(le, 98, 100)

Yes.

### md:order(98, 100, ?O2)

- md:order(98, 100, "\<")

### md:srl\_compare(98, 100, ?P2)

- md:srl\_compare(98, 100, "\<")

### md:count(\[\[avoid the bridge, authority, 9310\]\], ?Q2)

- md:count(\[\[avoid the bridge, authority, 9310\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?R2)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?S2)

- md:srl\_compare(1, 1, "=")

### md:furthest(max, "\[\]", 9310, ?T2)

- md:furthest(max, "\[\]", 9310, 9310)

### check 1 fails(?U2, ?V2, ?W2)

No answers.

### check 1 holds(avoid the bridge, authority, 9310)

Yes.

### decision(avoid the bridge, authority, 9310)

Yes.

### rank(anonymous post, open, 700, 2)

Yes.

### decision(look for yourself, nobody, 9310)

No.

### md:furthest(max, "\[\]", 9310, 9310)

Yes.
