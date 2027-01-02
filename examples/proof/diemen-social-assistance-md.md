# Proof in Logic Markdown

## Answers

### reduction(?case, ?percent, ?months)

- reduction(first case, 30, 1)
- reduction(lighter case, 5, 1)

### off(?case, ?euros)

- off(first case, 327.513)
- off(lighter case, 54.5855)

### benefit(?case, ?euros)

- benefit(first case, 764.197)
- benefit(lighter case, 1037.1245)

### decision(?case, ?what, ?article)

- decision(first case, give reasons, Awb 3:46)
- decision(lighter case, give reasons, Awb 3:46)
- decision(first case, object within 6 weeks, Awb 6:7)
- decision(lighter case, object within 6 weeks, Awb 6:7)

## Check results

### benefit(?case, ?left)

- [x] benefit(first case, 764.197)
- [x] benefit(lighter case, 1037.1245)

### reduction(?case, ?percent, ?months)

- [x] reduction(first case, 30, 1)
- [x] reduction(lighter case, 5, 1)

### decision(?case, ?what, ?article)

- [x] decision(first case, give reasons, Awb 3:46)
- [x] decision(lighter case, give reasons, Awb 3:46)
- [x] decision(first case, object within 6 weeks, Awb 6:7)
- [x] decision(lighter case, object within 6 weeks, Awb 6:7)

## Steps

### question 1(first case, 30, 1)

Clause 15, line 70:

?case = first case, ?percent = 30, ?months = 1

- reduction(first case, 30, 1)

### reduction(first case, 30, 1)

Clause 10, line 38:

?case = first case, ?town = Diemen, ?day = 2024-06-01, ?start = 2015-01-01, ?age = 35, ?category = 2, ?percent = 30, ?months = 1

- case(first case, Diemen, 2024-06-01)
- regulation(Diemen, 2015-01-01)
- person(first case, 35, 2)
- measure(Diemen, 2, 30, 1)
- ?start must be a number or a date
- ?day must be a number or a date
- 2015-01-01 \<= 2024-06-01

### question 1(lighter case, 5, 1)

Clause 15, line 70:

?case = lighter case, ?percent = 5, ?months = 1

- reduction(lighter case, 5, 1)

### reduction(lighter case, 5, 1)

Clause 10, line 38:

?case = lighter case, ?town = Diemen, ?day = 2024-06-01, ?start = 2015-01-01, ?age = 35, ?category = 1, ?percent = 5, ?months = 1

- case(lighter case, Diemen, 2024-06-01)
- regulation(Diemen, 2015-01-01)
- person(lighter case, 35, 1)
- measure(Diemen, 1, 5, 1)
- ?start must be a number or a date
- ?day must be a number or a date
- 2015-01-01 \<= 2024-06-01

### question 2(first case, 327.513)

Clause 17, line 71:

?case = first case, ?euros = 327.513

- off(first case, 327.513)

### off(first case, 327.513)

Clause 11, line 46:

?case = first case, ?norm = 1091.71, ?percent = 30, ?months = 1, ?amount = 327.513

- entitled(first case, 1091.71)
- reduction(first case, 30, 1)
- ?norm must be a number
- ?percent must be a number
- 327.513 = 1091.71 \* 30 / 100

### entitled(first case, 1091.71)

Clause 9, line 32:

?case = first case, ?age = 35, ?category = 2, ?from = 21, ?norm = 1091.71

- person(first case, 35, 2)
- norm(21, 1091.71)
- ?age must be a number or a date
- ?from must be a number or a date
- 35 \>= 21

### question 2(lighter case, 54.5855)

Clause 17, line 71:

?case = lighter case, ?euros = 54.5855

- off(lighter case, 54.5855)

### off(lighter case, 54.5855)

Clause 11, line 46:

?case = lighter case, ?norm = 1091.71, ?percent = 5, ?months = 1, ?amount = 54.5855

- entitled(lighter case, 1091.71)
- reduction(lighter case, 5, 1)
- ?norm must be a number
- ?percent must be a number
- 54.5855 = 1091.71 \* 5 / 100

### entitled(lighter case, 1091.71)

Clause 9, line 32:

?case = lighter case, ?age = 35, ?category = 1, ?from = 21, ?norm = 1091.71

- person(lighter case, 35, 1)
- norm(21, 1091.71)
- ?age must be a number or a date
- ?from must be a number or a date
- 35 \>= 21

### question 3(first case, 764.197)

Clause 19, line 72:

?case = first case, ?euros = 764.197

- benefit(first case, 764.197)

### benefit(first case, 764.197)

Clause 12, line 52:

?case = first case, ?norm = 1091.71, ?amount = 327.513, ?left = 764.197

- entitled(first case, 1091.71)
- off(first case, 327.513)
- ?norm must be a number or a date
- ?amount must be a number or a date
- 764.197 = 1091.71 - 327.513

### question 3(lighter case, 1037.1245)

Clause 19, line 72:

?case = lighter case, ?euros = 1037.1245

- benefit(lighter case, 1037.1245)

### benefit(lighter case, 1037.1245)

Clause 12, line 52:

?case = lighter case, ?norm = 1091.71, ?amount = 54.5855, ?left = 1037.1245

- entitled(lighter case, 1091.71)
- off(lighter case, 54.5855)
- ?norm must be a number or a date
- ?amount must be a number or a date
- 1037.1245 = 1091.71 - 54.5855

### question 4(first case, give reasons, Awb 3:46)

Clause 21, line 73:

?case = first case, ?what = give reasons, ?article = Awb 3:46

- decision(first case, give reasons, Awb 3:46)

### decision(first case, give reasons, Awb 3:46)

Clause 13, line 60:

?case = first case, ?left = 764.197

- benefit(first case, 764.197)

### question 4(lighter case, give reasons, Awb 3:46)

Clause 21, line 73:

?case = lighter case, ?what = give reasons, ?article = Awb 3:46

- decision(lighter case, give reasons, Awb 3:46)

### decision(lighter case, give reasons, Awb 3:46)

Clause 13, line 60:

?case = lighter case, ?left = 1037.1245

- benefit(lighter case, 1037.1245)

### question 4(first case, object within 6 weeks, Awb 6:7)

Clause 21, line 73:

?case = first case, ?what = object within 6 weeks, ?article = Awb 6:7

- decision(first case, object within 6 weeks, Awb 6:7)

### decision(first case, object within 6 weeks, Awb 6:7)

Clause 14, line 64:

?case = first case, ?left = 764.197

- benefit(first case, 764.197)

### question 4(lighter case, object within 6 weeks, Awb 6:7)

Clause 21, line 73:

?case = lighter case, ?what = object within 6 weeks, ?article = Awb 6:7

- decision(lighter case, object within 6 weeks, Awb 6:7)

### decision(lighter case, object within 6 weeks, Awb 6:7)

Clause 14, line 64:

?case = lighter case, ?left = 1037.1245

- benefit(lighter case, 1037.1245)

### check 1 holds(first case, 764.197)

Clause 23, line 77:

?case = first case, ?left = 764.197, ?amount = 327.513

- benefit(first case, 764.197)
- off(first case, 327.513)
- ?left must be a number or a date
- ?amount must be a number or a date
- 764.197 + 327.513 = 1091.71
- 764.197 \> 327.513

### check 1 holds(lighter case, 1037.1245)

Clause 23, line 77:

?case = lighter case, ?left = 1037.1245, ?amount = 54.5855

- benefit(lighter case, 1037.1245)
- off(lighter case, 54.5855)
- ?left must be a number or a date
- ?amount must be a number or a date
- 1037.1245 + 54.5855 = 1091.71
- 1037.1245 \> 54.5855

### check 2 holds(first case, 30, 1)

Clause 27, line 85:

?case = first case, ?percent = 30, ?months = 1, ?age = 35, ?category = 2, ?any = ?A, ?time = ?B, `List0` = \[\[30, 1\]\], `Total0` = 1

- reduction(first case, 30, 1)
- person(first case, 35, 2)
- measure(Diemen, 2, 30, 1)
- every \[?A, ?B\] for reduction(first case, ?A, ?B): \[\[30, 1\]\]
- 1 = count(\[\[30, 1\]\])
- 1 = 1

### check 2 holds(lighter case, 5, 1)

Clause 27, line 85:

?case = lighter case, ?percent = 5, ?months = 1, ?age = 35, ?category = 1, ?any = ?A, ?time = ?B, `List0` = \[\[5, 1\]\], `Total0` = 1

- reduction(lighter case, 5, 1)
- person(lighter case, 35, 1)
- measure(Diemen, 1, 5, 1)
- every \[?A, ?B\] for reduction(lighter case, ?A, ?B): \[\[5, 1\]\]
- 1 = count(\[\[5, 1\]\])
- 1 = 1

### check 3 holds(first case, give reasons, Awb 3:46)

Clause 31, line 91:

?case = first case, ?what = give reasons, ?article = Awb 3:46, ?any = ?C, ?some = ?D, `List0` = \[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\], `Total0` = 2

- decision(first case, give reasons, Awb 3:46)
- every \[?C, ?D\] for decision(first case, ?C, ?D): \[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\]
- 2 = count(\[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\])
- 2 = 2

### check 3 holds(lighter case, give reasons, Awb 3:46)

Clause 31, line 91:

?case = lighter case, ?what = give reasons, ?article = Awb 3:46, ?any = ?C, ?some = ?D, `List0` = \[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\], `Total0` = 2

- decision(lighter case, give reasons, Awb 3:46)
- every \[?C, ?D\] for decision(lighter case, ?C, ?D): \[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\]
- 2 = count(\[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\])
- 2 = 2

### check 3 holds(first case, object within 6 weeks, Awb 6:7)

Clause 31, line 91:

?case = first case, ?what = object within 6 weeks, ?article = Awb 6:7, ?any = ?C, ?some = ?D, `List0` = \[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\], `Total0` = 2

- decision(first case, object within 6 weeks, Awb 6:7)
- every \[?C, ?D\] for decision(first case, ?C, ?D): \[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\]
- 2 = count(\[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\])
- 2 = 2

### check 3 holds(lighter case, object within 6 weeks, Awb 6:7)

Clause 31, line 91:

?case = lighter case, ?what = object within 6 weeks, ?article = Awb 6:7, ?any = ?C, ?some = ?D, `List0` = \[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\], `Total0` = 2

- decision(lighter case, object within 6 weeks, Awb 6:7)
- every \[?C, ?D\] for decision(lighter case, ?C, ?D): \[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\]
- 2 = count(\[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\])
- 2 = 2

## Derived facts

### question 1(?E, ?F, ?G)

- question 1(first case, 30, 1)
- question 1(lighter case, 5, 1)

### reduction(?E, ?F, ?G)

- reduction(first case, 30, 1)
- reduction(lighter case, 5, 1)

### question 2(?E, ?F)

- question 2(first case, 327.513)
- question 2(lighter case, 54.5855)

### off(?E, ?F)

- off(first case, 327.513)
- off(lighter case, 54.5855)

### entitled(?E, ?F)

- entitled(first case, 1091.71)
- entitled(lighter case, 1091.71)

### question 3(?E, ?F)

- question 3(first case, 764.197)
- question 3(lighter case, 1037.1245)

### benefit(?E, ?F)

- benefit(first case, 764.197)
- benefit(lighter case, 1037.1245)

### question 4(?E, ?F, ?G)

- question 4(first case, give reasons, Awb 3:46)
- question 4(lighter case, give reasons, Awb 3:46)
- question 4(first case, object within 6 weeks, Awb 6:7)
- question 4(lighter case, object within 6 weeks, Awb 6:7)

### decision(?E, ?F, ?G)

- decision(first case, give reasons, Awb 3:46)
- decision(lighter case, give reasons, Awb 3:46)
- decision(first case, object within 6 weeks, Awb 6:7)
- decision(lighter case, object within 6 weeks, Awb 6:7)

### check 1 holds(?E, ?F)

- check 1 holds(first case, 764.197)
- check 1 holds(lighter case, 1037.1245)

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E, ?F, ?G)

- check 2 holds(first case, 30, 1)
- check 2 holds(lighter case, 5, 1)

### check 2 fails(?E, ?F, ?G)

No answers.

### check 3 holds(?E, ?F, ?G)

- check 3 holds(first case, give reasons, Awb 3:46)
- check 3 holds(lighter case, give reasons, Awb 3:46)
- check 3 holds(first case, object within 6 weeks, Awb 6:7)
- check 3 holds(lighter case, object within 6 weeks, Awb 6:7)

### check 3 fails(?E, ?F, ?G)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(first case, 30, 1)
- question 1(lighter case, 5, 1)

### reduction(?D, ?E, ?F)

- reduction(first case, 30, 1)
- reduction(lighter case, 5, 1)

### md:ordered(2015-01-01)

Yes.

### md:number(2015-01-01)

No.

### md:ordered(2024-06-01)

Yes.

### md:number(2024-06-01)

No.

### md:compare(le, 2015-01-01, 2024-06-01)

Yes.

### md:order(2015-01-01, 2024-06-01, ?G)

- md:order(2015-01-01, 2024-06-01, "\<")

### md:srl\_compare(20150101, 20240601, ?H)

- md:srl\_compare(20150101, 20240601, "\<")

### question 2(?I, ?J)

- question 2(first case, 327.513)
- question 2(lighter case, 54.5855)

### off(?K, ?L)

- off(first case, 327.513)
- off(lighter case, 54.5855)

### entitled(?M, ?N)

- entitled(first case, 1091.71)
- entitled(lighter case, 1091.71)

### reduction(first case, ?O, ?P)

- reduction(first case, 30, 1)

### md:number(1091.71)

Yes.

### md:number(30)

Yes.

### md:is(?Q, `div(struct('md:native', mul(decimal(109171, 2), 30), [decimal(109171, 2), 30]), 100)`)

- md:is(327.513, `div(struct('md:native', mul(decimal(109171, 2), 30), [decimal(109171, 2), 30]), 100)`)

### md:eval(`div(struct('md:native', mul(decimal(109171, 2), 30), [decimal(109171, 2), 30]), 100)`, ?R)

- md:eval(`div(struct('md:native', mul(decimal(109171, 2), 30), [decimal(109171, 2), 30]), 100)`, 327.513)

### md:eval\_args(\[md:native(`mul(decimal(109171, 2), 30)`, \[1091.71, 30\]), 100\], ?S)

- md:eval\_args(\[md:native(`mul(decimal(109171, 2), 30)`, \[1091.71, 30\]), 100\], \[32751.3, 100\])

### md:eval(md:native(`mul(decimal(109171, 2), 30)`, \[1091.71, 30\]), ?T)

- md:eval(md:native(`mul(decimal(109171, 2), 30)`, \[1091.71, 30\]), 32751.3)

### md:all\_native(\[1091.71, 30\])

No.

### md:eval(`mul(decimal(109171, 2), 30)`, ?U)

- md:eval(`mul(decimal(109171, 2), 30)`, 32751.3)

### md:eval\_args(\[1091.71, 30\], ?V)

- md:eval\_args(\[1091.71, 30\], \[1091.71, 30\])

### md:apply(mul, \[1091.71, 30\], ?W)

- md:apply(mul, \[1091.71, 30\], 32751.3)

### md:calculate(mul, \[1091.71, 30\], ?X)

- md:calculate(mul, \[1091.71, 30\], 32751.3)

### md:shortest(3275130, 2, ?Y)

- md:shortest(3275130, 2, 32751.3)

### md:shortest(327513, 1, ?Z)

- md:shortest(327513, 1, 32751.3)

### md:apply(div, \[32751.3, 100\], ?A1)

- md:apply(div, \[32751.3, 100\], 327.513)

### md:calculate(div, \[32751.3, 100\], ?B1)

- md:calculate(div, \[32751.3, 100\], 327.513)

### md:srl\_calculate(div, 32751.3, `decimal(100, 0)`, `decimal(C1, D1)`)

- md:srl\_calculate(div, 32751.3, `decimal(100, 0)`, 327.513)

### md:srl\_decimal\_places(1000, 327513, ?E1)

- md:srl\_decimal\_places(1000, 327513, 3)

### md:srl\_decimal\_factors(1000, 2, 0, ?F1, ?G1)

- md:srl\_decimal\_factors(1000, 2, 0, 125, 3)

### md:srl\_decimal\_factors\_(1000, 2, 0, ?H1, ?I1)

- md:srl\_decimal\_factors\_(1000, 2, 0, 125, 3)

### md:srl\_decimal\_factors\_(500, 2, 1, ?J1, ?K1)

- md:srl\_decimal\_factors\_(500, 2, 1, 125, 3)

### md:srl\_decimal\_factors\_(250, 2, 2, ?L1, ?M1)

- md:srl\_decimal\_factors\_(250, 2, 2, 125, 3)

### md:srl\_decimal\_factors\_(125, 2, 3, ?N1, ?O1)

- md:srl\_decimal\_factors\_(125, 2, 3, 125, 3)

### md:srl\_decimal\_factors(125, 5, 0, ?P1, ?Q1)

- md:srl\_decimal\_factors(125, 5, 0, 1, 3)

### md:srl\_decimal\_factors\_(125, 5, 0, ?R1, ?S1)

- md:srl\_decimal\_factors\_(125, 5, 0, 1, 3)

### md:srl\_decimal\_factors\_(25, 5, 1, ?T1, ?U1)

- md:srl\_decimal\_factors\_(25, 5, 1, 1, 3)

### md:srl\_decimal\_factors\_(5, 5, 2, ?V1, ?W1)

- md:srl\_decimal\_factors\_(5, 5, 2, 1, 3)

### md:srl\_decimal\_factors\_(1, 5, 3, ?X1, ?Y1)

- md:srl\_decimal\_factors\_(1, 5, 3, 1, 3)

### md:srl\_decimal\_precision(1, 327513, 1000, 3, 3, ?Z1)

- md:srl\_decimal\_precision(1, 327513, 1000, 3, 3, 3)

### md:srl\_decimal\_round(327513, 0, 1000, ?A2)

- md:srl\_decimal\_round(327513, 0, 1000, 327513)

### md:srl\_decimal\_round\_(-1000, 327513, ?B2)

- md:srl\_decimal\_round\_(-1000, 327513, 327513)

### md:srl\_decimal\_quotient\_sign(327513, 1000, 327513, ?C2)

- md:srl\_decimal\_quotient\_sign(327513, 1000, 327513, 327513)

### md:srl\_float\_operand(32751.3)

No.

### md:shortest(327513, 3, ?D2)

- md:shortest(327513, 3, 327.513)

### reduction(lighter case, ?O, ?P)

- reduction(lighter case, 5, 1)

### md:number(5)

Yes.

### md:is(?Q, `div(struct('md:native', mul(decimal(109171, 2), 5), [decimal(109171, 2), 5]), 100)`)

- md:is(54.5855, `div(struct('md:native', mul(decimal(109171, 2), 5), [decimal(109171, 2), 5]), 100)`)

### md:eval(`div(struct('md:native', mul(decimal(109171, 2), 5), [decimal(109171, 2), 5]), 100)`, ?E2)

- md:eval(`div(struct('md:native', mul(decimal(109171, 2), 5), [decimal(109171, 2), 5]), 100)`, 54.5855)

### md:eval\_args(\[md:native(`mul(decimal(109171, 2), 5)`, \[1091.71, 5\]), 100\], ?F2)

- md:eval\_args(\[md:native(`mul(decimal(109171, 2), 5)`, \[1091.71, 5\]), 100\], \[5458.55, 100\])

### md:eval(md:native(`mul(decimal(109171, 2), 5)`, \[1091.71, 5\]), ?G2)

- md:eval(md:native(`mul(decimal(109171, 2), 5)`, \[1091.71, 5\]), 5458.55)

### md:all\_native(\[1091.71, 5\])

No.

### md:eval(`mul(decimal(109171, 2), 5)`, ?H2)

- md:eval(`mul(decimal(109171, 2), 5)`, 5458.55)

### md:eval\_args(\[1091.71, 5\], ?I2)

- md:eval\_args(\[1091.71, 5\], \[1091.71, 5\])

### md:apply(mul, \[1091.71, 5\], ?J2)

- md:apply(mul, \[1091.71, 5\], 5458.55)

### md:calculate(mul, \[1091.71, 5\], ?K2)

- md:calculate(mul, \[1091.71, 5\], 5458.55)

### md:shortest(545855, 2, ?L2)

- md:shortest(545855, 2, 5458.55)

### md:apply(div, \[5458.55, 100\], ?M2)

- md:apply(div, \[5458.55, 100\], 54.5855)

### md:calculate(div, \[5458.55, 100\], ?N2)

- md:calculate(div, \[5458.55, 100\], 54.5855)

### md:srl\_calculate(div, 5458.55, `decimal(100, 0)`, `decimal(O2, P2)`)

- md:srl\_calculate(div, 5458.55, `decimal(100, 0)`, 54.5855)

### md:srl\_decimal\_places(2000, 109171, ?Q2)

- md:srl\_decimal\_places(2000, 109171, 4)

### md:srl\_decimal\_factors(2000, 2, 0, ?R2, ?S2)

- md:srl\_decimal\_factors(2000, 2, 0, 125, 4)

### md:srl\_decimal\_factors\_(2000, 2, 0, ?T2, ?U2)

- md:srl\_decimal\_factors\_(2000, 2, 0, 125, 4)

### md:srl\_decimal\_factors\_(1000, 2, 1, ?V2, ?W2)

- md:srl\_decimal\_factors\_(1000, 2, 1, 125, 4)

### md:srl\_decimal\_factors\_(500, 2, 2, ?X2, ?Y2)

- md:srl\_decimal\_factors\_(500, 2, 2, 125, 4)

### md:srl\_decimal\_factors\_(250, 2, 3, ?Z2, ?A3)

- md:srl\_decimal\_factors\_(250, 2, 3, 125, 4)

### md:srl\_decimal\_factors\_(125, 2, 4, ?B3, ?C3)

- md:srl\_decimal\_factors\_(125, 2, 4, 125, 4)

### md:srl\_decimal\_precision(1, 109171, 2000, 4, 3, ?D3)

- md:srl\_decimal\_precision(1, 109171, 2000, 4, 3, 4)

### md:srl\_decimal\_round(545855, 0, 2000, ?E3)

- md:srl\_decimal\_round(545855, 0, 2000, 545855)

### md:srl\_decimal\_round\_(-2000, 545855, ?F3)

- md:srl\_decimal\_round\_(-2000, 545855, 545855)

### md:srl\_decimal\_quotient\_sign(545855, 10000, 545855, ?G3)

- md:srl\_decimal\_quotient\_sign(545855, 10000, 545855, 545855)

### md:srl\_float\_operand(5458.55)

No.

### md:shortest(545855, 4, ?H3)

- md:shortest(545855, 4, 54.5855)

### md:ordered(35)

Yes.

### md:number(35)

Yes.

### md:ordered(21)

Yes.

### md:number(21)

Yes.

### md:compare(ge, 35, 21)

Yes.

### md:order(35, 21, ?I3)

- md:order(35, 21, "\>")

### md:srl\_compare(35, 21, ?J3)

- md:srl\_compare(35, 21, "\>")

### question 3(?K3, ?L3)

- question 3(first case, 764.197)
- question 3(lighter case, 1037.1245)

### benefit(?M3, ?N3)

- benefit(first case, 764.197)
- benefit(lighter case, 1037.1245)

### off(first case, ?O3)

- off(first case, 327.513)

### md:ordered(1091.71)

Yes.

### md:ordered(327.513)

Yes.

### md:number(327.513)

Yes.

### md:is(?P3, md:native(`sub(decimal(109171, 2), decimal(327513, 3))`, \[1091.71, 327.513\]))

- md:is(764.197, md:native(`sub(decimal(109171, 2), decimal(327513, 3))`, \[1091.71, 327.513\]))

### md:eval(md:native(`sub(decimal(109171, 2), decimal(327513, 3))`, \[1091.71, 327.513\]), ?Q3)

- md:eval(md:native(`sub(decimal(109171, 2), decimal(327513, 3))`, \[1091.71, 327.513\]), 764.197)

### md:all\_native(\[1091.71, 327.513\])

No.

### md:eval(`sub(decimal(109171, 2), decimal(327513, 3))`, ?R3)

- md:eval(`sub(decimal(109171, 2), decimal(327513, 3))`, 764.197)

### md:eval\_args(\[1091.71, 327.513\], ?S3)

- md:eval\_args(\[1091.71, 327.513\], \[1091.71, 327.513\])

### md:apply(sub, \[1091.71, 327.513\], ?T3)

- md:apply(sub, \[1091.71, 327.513\], 764.197)

### md:calculate(sub, \[1091.71, 327.513\], ?U3)

- md:calculate(sub, \[1091.71, 327.513\], 764.197)

### md:shortest(764197, 3, ?V3)

- md:shortest(764197, 3, 764.197)

### off(lighter case, ?O3)

- off(lighter case, 54.5855)

### md:ordered(54.5855)

Yes.

### md:number(54.5855)

Yes.

### md:is(?P3, md:native(`sub(decimal(109171, 2), decimal(545855, 4))`, \[1091.71, 54.5855\]))

- md:is(1037.1245, md:native(`sub(decimal(109171, 2), decimal(545855, 4))`, \[1091.71, 54.5855\]))

### md:eval(md:native(`sub(decimal(109171, 2), decimal(545855, 4))`, \[1091.71, 54.5855\]), ?W3)

- md:eval(md:native(`sub(decimal(109171, 2), decimal(545855, 4))`, \[1091.71, 54.5855\]), 1037.1245)

### md:all\_native(\[1091.71, 54.5855\])

No.

### md:eval(`sub(decimal(109171, 2), decimal(545855, 4))`, ?X3)

- md:eval(`sub(decimal(109171, 2), decimal(545855, 4))`, 1037.1245)

### md:eval\_args(\[1091.71, 54.5855\], ?Y3)

- md:eval\_args(\[1091.71, 54.5855\], \[1091.71, 54.5855\])

### md:apply(sub, \[1091.71, 54.5855\], ?Z3)

- md:apply(sub, \[1091.71, 54.5855\], 1037.1245)

### md:calculate(sub, \[1091.71, 54.5855\], ?A4)

- md:calculate(sub, \[1091.71, 54.5855\], 1037.1245)

### md:shortest(10371245, 4, ?B4)

- md:shortest(10371245, 4, 1037.1245)

### question 4(?C4, ?D4, ?E4)

- question 4(first case, give reasons, Awb 3:46)
- question 4(lighter case, give reasons, Awb 3:46)
- question 4(first case, object within 6 weeks, Awb 6:7)
- question 4(lighter case, object within 6 weeks, Awb 6:7)

### decision(?F4, ?G4, ?H4)

- decision(first case, give reasons, Awb 3:46)
- decision(lighter case, give reasons, Awb 3:46)
- decision(first case, object within 6 weeks, Awb 6:7)
- decision(lighter case, object within 6 weeks, Awb 6:7)

### check 1 holds(?I4, ?J4)

- check 1 holds(first case, 764.197)
- check 1 holds(lighter case, 1037.1245)

### md:ordered(764.197)

Yes.

### md:number(764.197)

Yes.

### md:compare(eq, md:native(`add(decimal(764197, 3), decimal(327513, 3))`, \[764.197, 327.513\]), 1091.71)

Yes.

### md:eval(md:native(`add(decimal(764197, 3), decimal(327513, 3))`, \[764.197, 327.513\]), ?K4)

- md:eval(md:native(`add(decimal(764197, 3), decimal(327513, 3))`, \[764.197, 327.513\]), 1091.71)

### md:all\_native(\[764.197, 327.513\])

No.

### md:eval(`add(decimal(764197, 3), decimal(327513, 3))`, ?L4)

- md:eval(`add(decimal(764197, 3), decimal(327513, 3))`, 1091.71)

### md:eval\_args(\[764.197, 327.513\], ?M4)

- md:eval\_args(\[764.197, 327.513\], \[764.197, 327.513\])

### md:apply(add, \[764.197, 327.513\], ?N4)

- md:apply(add, \[764.197, 327.513\], 1091.71)

### md:calculate(add, \[764.197, 327.513\], ?O4)

- md:calculate(add, \[764.197, 327.513\], 1091.71)

### md:shortest(1091710, 3, ?P4)

- md:shortest(1091710, 3, 1091.71)

### md:shortest(109171, 2, ?Q4)

- md:shortest(109171, 2, 1091.71)

### md:order(1091.71, 1091.71, ?R4)

- md:order(1091.71, 1091.71, "=")

### md:srl\_compare(109171, 109171, ?S4)

- md:srl\_compare(109171, 109171, "=")

### md:compare(gt, 764.197, 327.513)

Yes.

### md:order(764.197, 327.513, ?T4)

- md:order(764.197, 327.513, "\>")

### md:srl\_compare(764197, 327513, ?U4)

- md:srl\_compare(764197, 327513, "\>")

### md:ordered(1037.1245)

Yes.

### md:number(1037.1245)

Yes.

### md:compare(eq, md:native(`add(decimal(10371245, 4), decimal(545855, 4))`, \[1037.1245, 54.5855\]), 1091.71)

Yes.

### md:eval(md:native(`add(decimal(10371245, 4), decimal(545855, 4))`, \[1037.1245, 54.5855\]), ?V4)

- md:eval(md:native(`add(decimal(10371245, 4), decimal(545855, 4))`, \[1037.1245, 54.5855\]), 1091.71)

### md:all\_native(\[1037.1245, 54.5855\])

No.

### md:eval(`add(decimal(10371245, 4), decimal(545855, 4))`, ?W4)

- md:eval(`add(decimal(10371245, 4), decimal(545855, 4))`, 1091.71)

### md:eval\_args(\[1037.1245, 54.5855\], ?X4)

- md:eval\_args(\[1037.1245, 54.5855\], \[1037.1245, 54.5855\])

### md:apply(add, \[1037.1245, 54.5855\], ?Y4)

- md:apply(add, \[1037.1245, 54.5855\], 1091.71)

### md:calculate(add, \[1037.1245, 54.5855\], ?Z4)

- md:calculate(add, \[1037.1245, 54.5855\], 1091.71)

### md:shortest(10917100, 4, ?A5)

- md:shortest(10917100, 4, 1091.71)

### md:compare(gt, 1037.1245, 54.5855)

Yes.

### md:order(1037.1245, 54.5855, ?B5)

- md:order(1037.1245, 54.5855, "\>")

### md:srl\_compare(10371245, 545855, ?C5)

- md:srl\_compare(10371245, 545855, "\>")

### check 1 fails(?D5, ?E5)

No answers.

### check 1 holds(first case, 764.197)

Yes.

### check 1 holds(lighter case, 1037.1245)

Yes.

### check 2 holds(?F5, ?G5, ?H5)

- check 2 holds(first case, 30, 1)
- check 2 holds(lighter case, 5, 1)

### md:count(\[\[30, 1\]\], ?I5)

- md:count(\[\[30, 1\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?J5)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?K5)

- md:srl\_compare(1, 1, "=")

### md:count(\[\[5, 1\]\], ?I5)

- md:count(\[\[5, 1\]\], 1)

### check 2 fails(?L5, ?M5, ?N5)

No answers.

### check 2 holds(first case, 30, 1)

Yes.

### check 2 holds(lighter case, 5, 1)

Yes.

### check 3 holds(?O5, ?P5, ?Q5)

- check 3 holds(first case, give reasons, Awb 3:46)
- check 3 holds(lighter case, give reasons, Awb 3:46)
- check 3 holds(first case, object within 6 weeks, Awb 6:7)
- check 3 holds(lighter case, object within 6 weeks, Awb 6:7)

### decision(first case, ?R5, ?S5)

- decision(first case, give reasons, Awb 3:46)
- decision(first case, object within 6 weeks, Awb 6:7)

### md:count(\[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\], ?T5)

- md:count(\[\[give reasons, Awb 3:46\], \[object within 6 weeks, Awb 6:7\]\], 2)

### md:compare(eq, 2, 2)

Yes.

### md:order(2, 2, ?U5)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?V5)

- md:srl\_compare(2, 2, "=")

### decision(lighter case, ?R5, ?S5)

- decision(lighter case, give reasons, Awb 3:46)
- decision(lighter case, object within 6 weeks, Awb 6:7)

### check 3 fails(?W5, ?X5, ?Y5)

No answers.

### check 3 holds(first case, give reasons, Awb 3:46)

Yes.

### check 3 holds(lighter case, give reasons, Awb 3:46)

Yes.

### check 3 holds(first case, object within 6 weeks, Awb 6:7)

Yes.

### check 3 holds(lighter case, object within 6 weeks, Awb 6:7)

Yes.

### off(first case, 327.513)

Yes.

### benefit(first case, 764.197)

Yes.

### off(lighter case, 54.5855)

Yes.

### benefit(lighter case, 1037.1245)

Yes.

### decision(first case, object within 6 weeks, Awb 6:7)

Yes.
