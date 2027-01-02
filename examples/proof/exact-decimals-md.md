# Proof in Logic Markdown

## Answers

### total(?invoice, ?total)

- total([the invoice], 0.3)
- total([the large invoice], 9007199254740993.3)

### measured(?sensor, ?sum)

- measured(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

### ratio(?ratio, ?value)

- ratio([an eighth], 0.125)
- ratio(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

## Check results

### total(?invoice, ?total)

- [x] total([the invoice], 0.3)
- [x] total([the large invoice], 9007199254740993.3)

### measured(?sensor, ?sum)

- [x] measured(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

### ratio(?ratio, ?value)

- [x] ratio([an eighth], 0.125)
- [x] ratio(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

## Steps

### question 1([the invoice], 0.3)

Clause 16, line 43:

?invoice = [the invoice], ?total = 0.3

- total([the invoice], 0.3)

### total([the invoice], 0.3)

Clause 12, line 21:

?invoice = [the invoice], ?price = ?A, `List0` = \[0.1, 0.2\], ?total = 0.3

- invoice([the invoice])
- every ?A for price([the invoice], ?A), ?price must be a number: \[0.1, 0.2\]
- 0.3 = sum(\[0.1, 0.2\])

### invoice([the invoice])

Clause 11, line 17:

?invoice = [the invoice], ?price = 0.1

- price([the invoice], 0.1)

### 0.3 = sum(\[0.1, 0.2\])

Clause 210:

`L` = \[0.1, 0.2\], `N` = 0.3

- md:added(\[0.1, 0.2\], 0, none, 0.3)

### question 1([the large invoice], 9007199254740993.3)

Clause 16, line 43:

?invoice = [the large invoice], ?total = 9007199254740993.3

- total([the large invoice], 9007199254740993.3)

### total([the large invoice], 9007199254740993.3)

Clause 12, line 21:

?invoice = [the large invoice], ?price = ?A, `List0` = \[0.2, 9007199254740993.1\], ?total = 9007199254740993.3

- invoice([the large invoice])
- every ?A for price([the large invoice], ?A), ?price must be a number: \[0.2, 9007199254740993.1\]
- 9007199254740993.3 = sum(\[0.2, 9007199254740993.1\])

### invoice([the large invoice])

Clause 11, line 17:

?invoice = [the large invoice], ?price = 9007199254740993.1

- price([the large invoice], 9007199254740993.1)

### 9007199254740993.3 = sum(\[0.2, 9007199254740993.1\])

Clause 210:

`L` = \[0.2, 9007199254740993.1\], `N` = 9007199254740993.3

- md:added(\[0.2, 9007199254740993.1\], 0, none, 9007199254740993.3)

### question 2(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

Clause 18, line 44:

?sensor = <https://example.org/numbers/measurement>, ?sum = 0.30000000000000004e0

- measured(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

### measured(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

Clause 14, line 30:

?sensor = <https://example.org/numbers/measurement>, ?value = ?B, `List0` = \[0.1e0, 0.2e0\], ?sum = 0.30000000000000004e0

- sensor(<https://example.org/numbers/measurement>)
- every ?B for reading(<https://example.org/numbers/measurement>, ?B), ?value must be a number: \[0.1e0, 0.2e0\]
- 0.30000000000000004e0 = sum(\[0.1e0, 0.2e0\])

### sensor(<https://example.org/numbers/measurement>)

Clause 13, line 26:

?sensor = <https://example.org/numbers/measurement>, ?value = 0.1e0

- reading(<https://example.org/numbers/measurement>, 0.1e0)

### 0.30000000000000004e0 = sum(\[0.1e0, 0.2e0\])

Clause 210:

`L` = \[0.1e0, 0.2e0\], `N` = 0.30000000000000004e0

- md:added(\[0.1e0, 0.2e0\], 0, none, 0.30000000000000004e0)

### question 3([an eighth], 0.125)

Clause 20, line 45:

?ratio = [an eighth], ?value = 0.125

- ratio([an eighth], 0.125)

### ratio([an eighth], 0.125)

Clause 15, line 35:

?ratio = [an eighth], ?n = 1, ?d = 8, ?value = 0.125

- top([an eighth], 1)
- bottom([an eighth], 8)
- ?n must be a number
- ?d must be a number
- 0.125 = 1 / 8

### question 3(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

Clause 20, line 45:

?ratio = <https://example.org/numbers/third>, ?value = 0.3333333333333333333333333333333333

- ratio(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

### ratio(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

Clause 15, line 35:

?ratio = <https://example.org/numbers/third>, ?n = 1, ?d = 3, ?value = 0.3333333333333333333333333333333333

- top(<https://example.org/numbers/third>, 1)
- bottom(<https://example.org/numbers/third>, 3)
- ?n must be a number
- ?d must be a number
- 0.3333333333333333333333333333333333 = 1 / 3

### check 1 holds([the invoice], 0.3)

Clause 22, line 51:

?invoice = [the invoice], ?total = 0.3, ?price = 0.1, ?other = 0.2

- total([the invoice], 0.3)
- price([the invoice], 0.1)
- price([the invoice], 0.2)
- ?price must be a number or a date
- ?other must be a number or a date
- 0.1 \< 0.2
- ?total must be a number
- ?other must be a number
- ?price must be a number
- 0.3 - 0.2 = 0.1

### check 1 holds([the large invoice], 9007199254740993.3)

Clause 22, line 51:

?invoice = [the large invoice], ?total = 9007199254740993.3, ?price = 0.2, ?other = 9007199254740993.1

- total([the large invoice], 9007199254740993.3)
- price([the large invoice], 0.2)
- price([the large invoice], 9007199254740993.1)
- ?price must be a number or a date
- ?other must be a number or a date
- 0.2 \< 9007199254740993.1
- ?total must be a number
- ?other must be a number
- ?price must be a number
- 9007199254740993.3 - 9007199254740993.1 = 0.2

### check 2 holds(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

Clause 26, line 60:

?sensor = <https://example.org/numbers/measurement>, ?sum = 0.30000000000000004e0

- measured(<https://example.org/numbers/measurement>, 0.30000000000000004e0)
- ?sum must be a number or a date
- 0.30000000000000004e0 \> 0.3
- ?sum must be a number or a date
- 0.30000000000000004e0 \< 0.3000001

### check 3 holds([an eighth], 0.125)

Clause 30, line 65:

?ratio = [an eighth], ?value = 0.125, ?n = 1, ?d = 8

- ratio([an eighth], 0.125)
- top([an eighth], 1)
- bottom([an eighth], 8)
- ?value must be a number
- ?d must be a number
- ?n must be a number
- abs(0.125 \* 8 - 1) \< 0.000000000000000000000000000001

### check 3 holds(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

Clause 30, line 65:

?ratio = <https://example.org/numbers/third>, ?value = 0.3333333333333333333333333333333333, ?n = 1, ?d = 3

- ratio(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)
- top(<https://example.org/numbers/third>, 1)
- bottom(<https://example.org/numbers/third>, 3)
- ?value must be a number
- ?d must be a number
- ?n must be a number
- abs(0.3333333333333333333333333333333333 \* 3 - 1) \< 0.000000000000000000000000000001

## Derived facts

### question 1(?C, ?D)

- question 1([the invoice], 0.3)
- question 1([the large invoice], 9007199254740993.3)

### total(?C, ?D)

- total([the invoice], 0.3)
- total([the large invoice], 9007199254740993.3)

### invoice(?C)

- invoice([the invoice])
- invoice([the large invoice])

### question 2(?C, ?D)

- question 2(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

### measured(?C, ?D)

- measured(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

### sensor(?C)

- sensor(<https://example.org/numbers/measurement>)

### question 3(?C, ?D)

- question 3([an eighth], 0.125)
- question 3(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

### ratio(?C, ?D)

- ratio([an eighth], 0.125)
- ratio(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

### check 1 holds(?C, ?D)

- check 1 holds([the invoice], 0.3)
- check 1 holds([the large invoice], 9007199254740993.3)

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

### check 2 fails(?C, ?D)

No answers.

### check 3 holds(?C, ?D)

- check 3 holds([an eighth], 0.125)
- check 3 holds(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

### check 3 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([the invoice], 0.3)
- question 1([the large invoice], 9007199254740993.3)

### total(?C, ?D)

- total([the invoice], 0.3)
- total([the large invoice], 9007199254740993.3)

### invoice(?E)

- invoice([the invoice])
- invoice([the large invoice])

### md:number(0.1)

Yes.

### md:number(0.2)

Yes.

### md:sum(\[0.1, 0.2\], ?F)

- md:sum(\[0.1, 0.2\], 0.3)

### md:number(9007199254740993.1)

Yes.

### md:sum(\[0.2, 9007199254740993.1\], ?F)

- md:sum(\[0.2, 9007199254740993.1\], 9007199254740993.3)

### md:added(\[0.2, 9007199254740993.1\], 0, none, ?G)

- md:added(\[0.2, 9007199254740993.1\], 0, none, 9007199254740993.3)

### md:run(sum, \[0.2, 9007199254740993.1\], ?H, ?I)

No answers.

### md:exactly(0, 0.2, ?J)

- md:exactly(0, 0.2, 0.2)

### md:calculate(add, \[0, 0.2\], ?K)

- md:calculate(add, \[0, 0.2\], 0.2)

### md:shortest(2, 1, ?L)

- md:shortest(2, 1, 0.2)

### md:added(\[9007199254740993.1\], 0.2, none, ?M)

- md:added(\[9007199254740993.1\], 0.2, none, 9007199254740993.3)

### md:run(sum, \[9007199254740993.1\], ?N, ?O)

No answers.

### md:exactly(0.2, 9007199254740993.1, ?P)

- md:exactly(0.2, 9007199254740993.1, 9007199254740993.3)

### md:calculate(add, \[0.2, 9007199254740993.1\], ?Q)

- md:calculate(add, \[0.2, 9007199254740993.1\], 9007199254740993.3)

### md:shortest(90071992547409933, 1, ?R)

- md:shortest(90071992547409933, 1, 9007199254740993.3)

### md:added("\[\]", 9007199254740993.3, none, ?S)

- md:added("\[\]", 9007199254740993.3, none, 9007199254740993.3)

### md:added(\[0.1, 0.2\], 0, none, ?T)

- md:added(\[0.1, 0.2\], 0, none, 0.3)

### md:run(sum, \[0.1, 0.2\], ?U, ?V)

No answers.

### md:exactly(0, 0.1, ?W)

- md:exactly(0, 0.1, 0.1)

### md:calculate(add, \[0, 0.1\], ?X)

- md:calculate(add, \[0, 0.1\], 0.1)

### md:shortest(1, 1, ?Y)

- md:shortest(1, 1, 0.1)

### md:added(\[0.2\], 0.1, none, ?Z)

- md:added(\[0.2\], 0.1, none, 0.3)

### md:run(sum, \[0.2\], ?A1, ?B1)

No answers.

### md:exactly(0.1, 0.2, ?C1)

- md:exactly(0.1, 0.2, 0.3)

### md:calculate(add, \[0.1, 0.2\], ?D1)

- md:calculate(add, \[0.1, 0.2\], 0.3)

### md:shortest(3, 1, ?E1)

- md:shortest(3, 1, 0.3)

### md:added("\[\]", 0.3, none, ?F1)

- md:added("\[\]", 0.3, none, 0.3)

### question 2(?G1, ?H1)

- question 2(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

### measured(?I1, ?J1)

- measured(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

### sensor(?K1)

- sensor(<https://example.org/numbers/measurement>)

### md:number(0.1e0)

Yes.

### md:number(0.2e0)

Yes.

### md:sum(\[0.1e0, 0.2e0\], ?L1)

- md:sum(\[0.1e0, 0.2e0\], 0.30000000000000004e0)

### md:added(\[0.1e0, 0.2e0\], 0, none, ?M1)

- md:added(\[0.1e0, 0.2e0\], 0, none, 0.30000000000000004e0)

### md:run(sum, \[0.1e0, 0.2e0\], ?N1, ?O1)

No answers.

### md:added(\[0.2e0\], 0, 0.1e0, ?P1)

- md:added(\[0.2e0\], 0, 0.1e0, 0.30000000000000004e0)

### md:run(sum, \[0.2e0\], ?Q1, ?R1)

No answers.

### md:added("\[\]", 0, 0.30000000000000004e0, ?S1)

- md:added("\[\]", 0, 0.30000000000000004e0, 0.30000000000000004e0)

### md:float(0, ?T1)

- md:float(0, 0.0e0)

### question 3(?U1, ?V1)

- question 3([an eighth], 0.125)
- question 3(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

### ratio(?W1, ?X1)

- ratio([an eighth], 0.125)
- ratio(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

### md:number(1)

Yes.

### md:number(8)

Yes.

### md:is(?Y1, `div(1, 8)`)

- md:is(0.125, `div(1, 8)`)

### md:eval(`div(1, 8)`, ?Z1)

- md:eval(`div(1, 8)`, 0.125)

### md:eval\_args(\[1, 8\], ?A2)

- md:eval\_args(\[1, 8\], \[1, 8\])

### md:apply(div, \[1, 8\], ?B2)

- md:apply(div, \[1, 8\], 0.125)

### md:calculate(div, \[1, 8\], ?C2)

- md:calculate(div, \[1, 8\], 0.125)

### md:srl\_calculate(div, `decimal(1, 0)`, `decimal(8, 0)`, `decimal(D2, E2)`)

- md:srl\_calculate(div, `decimal(1, 0)`, `decimal(8, 0)`, 0.125)

### md:srl\_decimal\_places(8, 1, ?F2)

- md:srl\_decimal\_places(8, 1, 3)

### md:srl\_decimal\_factors(8, 2, 0, ?G2, ?H2)

- md:srl\_decimal\_factors(8, 2, 0, 1, 3)

### md:srl\_decimal\_factors\_(8, 2, 0, ?I2, ?J2)

- md:srl\_decimal\_factors\_(8, 2, 0, 1, 3)

### md:srl\_decimal\_factors\_(4, 2, 1, ?K2, ?L2)

- md:srl\_decimal\_factors\_(4, 2, 1, 1, 3)

### md:srl\_decimal\_factors\_(2, 2, 2, ?M2, ?N2)

- md:srl\_decimal\_factors\_(2, 2, 2, 1, 3)

### md:srl\_decimal\_factors\_(1, 2, 3, ?O2, ?P2)

- md:srl\_decimal\_factors\_(1, 2, 3, 1, 3)

### md:srl\_decimal\_factors(1, 5, 0, ?Q2, ?R2)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?S2, ?T2)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 1, 8, 3, 0, ?U2)

- md:srl\_decimal\_precision(1, 1, 8, 3, 0, 3)

### md:srl\_decimal\_round(125, 0, 8, ?V2)

- md:srl\_decimal\_round(125, 0, 8, 125)

### md:srl\_decimal\_round\_(-8, 125, ?W2)

- md:srl\_decimal\_round\_(-8, 125, 125)

### md:srl\_decimal\_quotient\_sign(1, 8, 125, ?X2)

- md:srl\_decimal\_quotient\_sign(1, 8, 125, 125)

### md:srl\_float\_operand(`decimal(1, 0)`)

No.

### md:shortest(125, 3, ?Y2)

- md:shortest(125, 3, 0.125)

### md:number(3)

Yes.

### md:is(?Y1, `div(1, 3)`)

- md:is(0.3333333333333333333333333333333333, `div(1, 3)`)

### md:eval(`div(1, 3)`, ?Z2)

- md:eval(`div(1, 3)`, 0.3333333333333333333333333333333333)

### md:eval\_args(\[1, 3\], ?A3)

- md:eval\_args(\[1, 3\], \[1, 3\])

### md:apply(div, \[1, 3\], ?B3)

- md:apply(div, \[1, 3\], 0.3333333333333333333333333333333333)

### md:calculate(div, \[1, 3\], ?C3)

- md:calculate(div, \[1, 3\], 0.3333333333333333333333333333333333)

### md:srl\_calculate(div, `decimal(1, 0)`, `decimal(3, 0)`, `decimal(D3, E3)`)

- md:srl\_calculate(div, `decimal(1, 0)`, `decimal(3, 0)`, 0.3333333333333333333333333333333333)

### md:srl\_decimal\_places(3, 1, ?F3)

- md:srl\_decimal\_places(3, 1, 34)

### md:srl\_decimal\_factors(3, 2, 0, ?G3, ?H3)

- md:srl\_decimal\_factors(3, 2, 0, 3, 0)

### md:srl\_decimal\_factors\_(3, 2, 0, ?I3, ?J3)

- md:srl\_decimal\_factors\_(3, 2, 0, 3, 0)

### md:srl\_decimal\_factors(3, 5, 0, ?K3, ?L3)

- md:srl\_decimal\_factors(3, 5, 0, 3, 0)

### md:srl\_decimal\_factors\_(3, 5, 0, ?M3, ?N3)

- md:srl\_decimal\_factors\_(3, 5, 0, 3, 0)

### md:srl\_decimal\_precision(3, 1, 3, 0, 0, ?O3)

- md:srl\_decimal\_precision(3, 1, 3, 0, 0, 34)

### md:srl\_length(\["1"\], ?P3)

- md:srl\_length(\["1"\], 1)

### md:srl\_length\_(\["1"\], 0, ?Q3)

- md:srl\_length\_(\["1"\], 0, 1)

### md:srl\_length\_("\[\]", 1, ?R3)

- md:srl\_length\_("\[\]", 1, 1)

### md:srl\_length(\["3"\], ?S3)

- md:srl\_length(\["3"\], 1)

### md:srl\_length\_(\["3"\], 0, ?T3)

- md:srl\_length\_(\["3"\], 0, 1)

### md:srl\_decimal\_round(3333333333333333333333333333333333, 1, 3, ?U3)

- md:srl\_decimal\_round(3333333333333333333333333333333333, 1, 3, 3333333333333333333333333333333333)

### md:srl\_decimal\_round\_(-1, 3333333333333333333333333333333333, ?V3)

- md:srl\_decimal\_round\_(-1, 3333333333333333333333333333333333, 3333333333333333333333333333333333)

### md:srl\_decimal\_quotient\_sign(1, 3, 3333333333333333333333333333333333, ?W3)

- md:srl\_decimal\_quotient\_sign(1, 3, 3333333333333333333333333333333333, 3333333333333333333333333333333333)

### md:shortest(3333333333333333333333333333333333, 34, ?X3)

- md:shortest(3333333333333333333333333333333333, 34, 0.3333333333333333333333333333333333)

### check 1 holds(?Y3, ?Z3)

- check 1 holds([the invoice], 0.3)
- check 1 holds([the large invoice], 9007199254740993.3)

### md:ordered(0.1)

Yes.

### md:compare(lt, 0.1, 0.1)

No.

### md:order(0.1, 0.1, ?A4)

- md:order(0.1, 0.1, "=")

### md:srl\_compare(1, 1, ?B4)

- md:srl\_compare(1, 1, "=")

### md:ordered(0.2)

Yes.

### md:compare(lt, 0.1, 0.2)

Yes.

### md:order(0.1, 0.2, ?C4)

- md:order(0.1, 0.2, "\<")

### md:srl\_compare(1, 2, ?D4)

- md:srl\_compare(1, 2, "\<")

### md:number(0.3)

Yes.

### md:compare(eq, md:native(`sub(decimal(3, 1), decimal(2, 1))`, \[0.3, 0.2\]), 0.1)

Yes.

### md:eval(md:native(`sub(decimal(3, 1), decimal(2, 1))`, \[0.3, 0.2\]), ?E4)

- md:eval(md:native(`sub(decimal(3, 1), decimal(2, 1))`, \[0.3, 0.2\]), 0.1)

### md:all\_native(\[0.3, 0.2\])

No.

### md:eval(`sub(decimal(3, 1), decimal(2, 1))`, ?F4)

- md:eval(`sub(decimal(3, 1), decimal(2, 1))`, 0.1)

### md:eval\_args(\[0.3, 0.2\], ?G4)

- md:eval\_args(\[0.3, 0.2\], \[0.3, 0.2\])

### md:apply(sub, \[0.3, 0.2\], ?H4)

- md:apply(sub, \[0.3, 0.2\], 0.1)

### md:calculate(sub, \[0.3, 0.2\], ?I4)

- md:calculate(sub, \[0.3, 0.2\], 0.1)

### md:compare(lt, 0.2, 0.1)

No.

### md:order(0.2, 0.1, ?J4)

- md:order(0.2, 0.1, "\>")

### md:srl\_compare(2, 1, ?K4)

- md:srl\_compare(2, 1, "\>")

### md:compare(lt, 0.2, 0.2)

No.

### md:order(0.2, 0.2, ?L4)

- md:order(0.2, 0.2, "=")

### md:srl\_compare(2, 2, ?M4)

- md:srl\_compare(2, 2, "=")

### md:ordered(9007199254740993.1)

Yes.

### md:compare(lt, 9007199254740993.1, 9007199254740993.1)

No.

### md:order(9007199254740993.1, 9007199254740993.1, ?N4)

- md:order(9007199254740993.1, 9007199254740993.1, "=")

### md:srl\_compare(90071992547409931, 90071992547409931, ?O4)

- md:srl\_compare(90071992547409931, 90071992547409931, "=")

### md:compare(lt, 9007199254740993.1, 0.2)

No.

### md:order(9007199254740993.1, 0.2, ?P4)

- md:order(9007199254740993.1, 0.2, "\>")

### md:srl\_compare(90071992547409931, 2, ?Q4)

- md:srl\_compare(90071992547409931, 2, "\>")

### md:compare(lt, 0.2, 9007199254740993.1)

Yes.

### md:order(0.2, 9007199254740993.1, ?R4)

- md:order(0.2, 9007199254740993.1, "\<")

### md:srl\_compare(2, 90071992547409931, ?S4)

- md:srl\_compare(2, 90071992547409931, "\<")

### md:number(9007199254740993.3)

Yes.

### md:compare(eq, md:native(`sub(decimal(90071992547409933, 1), decimal(90071992547409931, 1))`, \[9007199254740993.3, 9007199254740993.1\]), 0.2)

Yes.

### md:eval(md:native(`sub(decimal(90071992547409933, 1), decimal(90071992547409931, 1))`, \[9007199254740993.3, 9007199254740993.1\]), ?T4)

- md:eval(md:native(`sub(decimal(90071992547409933, 1), decimal(90071992547409931, 1))`, \[9007199254740993.3, 9007199254740993.1\]), 0.2)

### md:all\_native(\[9007199254740993.3, 9007199254740993.1\])

No.

### md:eval(`sub(decimal(90071992547409933, 1), decimal(90071992547409931, 1))`, ?U4)

- md:eval(`sub(decimal(90071992547409933, 1), decimal(90071992547409931, 1))`, 0.2)

### md:eval\_args(\[9007199254740993.3, 9007199254740993.1\], ?V4)

- md:eval\_args(\[9007199254740993.3, 9007199254740993.1\], \[9007199254740993.3, 9007199254740993.1\])

### md:apply(sub, \[9007199254740993.3, 9007199254740993.1\], ?W4)

- md:apply(sub, \[9007199254740993.3, 9007199254740993.1\], 0.2)

### md:calculate(sub, \[9007199254740993.3, 9007199254740993.1\], ?X4)

- md:calculate(sub, \[9007199254740993.3, 9007199254740993.1\], 0.2)

### check 1 fails(?Y4, ?Z4)

No answers.

### check 1 holds([the invoice], 0.3)

Yes.

### check 1 holds([the large invoice], 9007199254740993.3)

Yes.

### check 2 holds(?A5, ?B5)

- check 2 holds(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

### md:ordered(0.30000000000000004e0)

Yes.

### md:number(0.30000000000000004e0)

Yes.

### md:compare(gt, 0.30000000000000004e0, 0.3)

Yes.

### md:order(0.30000000000000004e0, 0.3, ?C5)

- md:order(0.30000000000000004e0, 0.3, "\>")

### md:floats(\[0.30000000000000004e0, 0.3\], \[?D5, ?E5\])

- md:floats(\[0.30000000000000004e0, 0.3\], \[0.30000000000000004e0, 0.3e0\])

### md:floats(\[0.3\], \[?F5\])

- md:floats(\[0.3\], \[0.3e0\])

### md:float(0.3, ?G5)

- md:float(0.3, 0.3e0)

### md:srl\_float\_value(0.3, ?H5)

- md:srl\_float\_value(0.3, 0.3e0)

### md:srl\_float\_operand(0.3)

No.

### md:srl\_decimal\_lexical(0.3, ?I5)

- md:srl\_decimal\_lexical(0.3, "0.3")

### md:srl\_decimal\_normal(0.3, `decimal(J5, K5)`)

- md:srl\_decimal\_normal(0.3, 0.3)

### md:srl\_decimal\_normal\_(3, 1, ?L5, ?M5)

- md:srl\_decimal\_normal\_(3, 1, 3, 1)

### md:srl\_point("3", 1, 0, ?N5)

- md:srl\_point("3", 1, 0, "0.3")

### md:srl\_zeros(0, ?O5)

- md:srl\_zeros(0, "")

### md:srl\_decimal\_prefix(3, ?P5)

- md:srl\_decimal\_prefix(3, "")

### md:floats("\[\]", "\[\]")

Yes.

### md:srl\_compare(0.30000000000000004e0, 0.3e0, ?Q5)

- md:srl\_compare(0.30000000000000004e0, 0.3e0, "\>")

### md:compare(lt, 0.30000000000000004e0, 0.3000001)

Yes.

### md:order(0.30000000000000004e0, 0.3000001, ?R5)

- md:order(0.30000000000000004e0, 0.3000001, "\<")

### md:floats(\[0.30000000000000004e0, 0.3000001\], \[?S5, ?T5\])

- md:floats(\[0.30000000000000004e0, 0.3000001\], \[0.30000000000000004e0, 0.3000001e0\])

### md:floats(\[0.3000001\], \[?U5\])

- md:floats(\[0.3000001\], \[0.3000001e0\])

### md:float(0.3000001, ?V5)

- md:float(0.3000001, 0.3000001e0)

### md:srl\_float\_value(0.3000001, ?W5)

- md:srl\_float\_value(0.3000001, 0.3000001e0)

### md:srl\_float\_operand(0.3000001)

No.

### md:srl\_decimal\_lexical(0.3000001, ?X5)

- md:srl\_decimal\_lexical(0.3000001, "0.3000001")

### md:srl\_decimal\_normal(0.3000001, `decimal(Y5, Z5)`)

- md:srl\_decimal\_normal(0.3000001, 0.3000001)

### md:srl\_decimal\_normal\_(3000001, 7, ?A6, ?B6)

- md:srl\_decimal\_normal\_(3000001, 7, 3000001, 7)

### md:srl\_point("3000001", 7, 0, ?C6)

- md:srl\_point("3000001", 7, 0, "0.3000001")

### md:srl\_decimal\_prefix(3000001, ?D6)

- md:srl\_decimal\_prefix(3000001, "")

### md:srl\_compare(0.30000000000000004e0, 0.3000001e0, ?E6)

- md:srl\_compare(0.30000000000000004e0, 0.3000001e0, "\<")

### check 2 fails(?F6, ?G6)

No answers.

### check 2 holds(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

Yes.

### check 3 holds(?H6, ?I6)

- check 3 holds([an eighth], 0.125)
- check 3 holds(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

### md:number(0.125)

Yes.

### md:compare(lt, md:native(`abs(sub(mul(decimal(125, 3), 8), 1))`, \[0.125, 8, 1\]), 0.000000000000000000000000000001)

Yes.

### md:eval(md:native(`abs(sub(mul(decimal(125, 3), 8), 1))`, \[0.125, 8, 1\]), ?J6)

- md:eval(md:native(`abs(sub(mul(decimal(125, 3), 8), 1))`, \[0.125, 8, 1\]), 0)

### md:all\_native(\[0.125, 8, 1\])

No.

### md:eval(`abs(sub(mul(decimal(125, 3), 8), 1))`, ?K6)

- md:eval(`abs(sub(mul(decimal(125, 3), 8), 1))`, 0)

### md:eval\_args(\[`sub(mul(decimal(125, 3), 8), 1)`\], ?L6)

- md:eval\_args(\[`sub(mul(decimal(125, 3), 8), 1)`\], \[0\])

### md:eval(`sub(mul(decimal(125, 3), 8), 1)`, ?M6)

- md:eval(`sub(mul(decimal(125, 3), 8), 1)`, 0)

### md:eval\_args(\[`mul(decimal(125, 3), 8)`, 1\], ?N6)

- md:eval\_args(\[`mul(decimal(125, 3), 8)`, 1\], \[1, 1\])

### md:eval(`mul(decimal(125, 3), 8)`, ?O6)

- md:eval(`mul(decimal(125, 3), 8)`, 1)

### md:eval\_args(\[0.125, 8\], ?P6)

- md:eval\_args(\[0.125, 8\], \[0.125, 8\])

### md:apply(mul, \[0.125, 8\], ?Q6)

- md:apply(mul, \[0.125, 8\], 1)

### md:calculate(mul, \[0.125, 8\], ?R6)

- md:calculate(mul, \[0.125, 8\], 1)

### md:shortest(1000, 3, ?S6)

- md:shortest(1000, 3, 1)

### md:shortest(100, 2, ?T6)

- md:shortest(100, 2, 1)

### md:shortest(10, 1, ?U6)

- md:shortest(10, 1, 1)

### md:shortest(1, 0, ?V6)

- md:shortest(1, 0, 1)

### md:apply(sub, \[1, 1\], ?W6)

- md:apply(sub, \[1, 1\], 0)

### md:calculate(sub, \[1, 1\], ?X6)

- md:calculate(sub, \[1, 1\], 0)

### md:shortest(0, 0, ?Y6)

- md:shortest(0, 0, 0)

### md:apply(abs, \[0\], ?Z6)

- md:apply(abs, \[0\], 0)

### md:calculate(abs, \[0\], ?A7)

- md:calculate(abs, \[0\], 0)

### md:srl\_unary(abs, 0, ?B7)

- md:srl\_unary(abs, 0, 0)

### md:srl\_float\_operand(0)

Yes.

### md:order(0, 0.000000000000000000000000000001, ?C7)

- md:order(0, 0.000000000000000000000000000001, "\<")

### md:srl\_compare(0, 1, ?D7)

- md:srl\_compare(0, 1, "\<")

### md:number(0.3333333333333333333333333333333333)

Yes.

### md:compare(lt, md:native(`abs(sub(mul(decimal(3333333333333333333333333333333333, 34), 3), 1))`, \[0.3333333333333333333333333333333333, 3, 1\]), 0.000000000000000000000000000001)

Yes.

### md:eval(md:native(`abs(sub(mul(decimal(3333333333333333333333333333333333, 34), 3), 1))`, \[0.3333333333333333333333333333333333, 3, 1\]), ?E7)

- md:eval(md:native(`abs(sub(mul(decimal(3333333333333333333333333333333333, 34), 3), 1))`, \[0.3333333333333333333333333333333333, 3, 1\]), 0.0000000000000000000000000000000001)

### md:all\_native(\[0.3333333333333333333333333333333333, 3, 1\])

No.

### md:eval(`abs(sub(mul(decimal(3333333333333333333333333333333333, 34), 3), 1))`, ?F7)

- md:eval(`abs(sub(mul(decimal(3333333333333333333333333333333333, 34), 3), 1))`, 0.0000000000000000000000000000000001)

### md:eval\_args(\[`sub(mul(decimal(3333333333333333333333333333333333, 34), 3), 1)`\], ?G7)

- md:eval\_args(\[`sub(mul(decimal(3333333333333333333333333333333333, 34), 3), 1)`\], \[-0.0000000000000000000000000000000001\])

### md:eval(`sub(mul(decimal(3333333333333333333333333333333333, 34), 3), 1)`, ?H7)

- md:eval(`sub(mul(decimal(3333333333333333333333333333333333, 34), 3), 1)`, -0.0000000000000000000000000000000001)

### md:eval\_args(\[`mul(decimal(3333333333333333333333333333333333, 34), 3)`, 1\], ?I7)

- md:eval\_args(\[`mul(decimal(3333333333333333333333333333333333, 34), 3)`, 1\], \[0.9999999999999999999999999999999999, 1\])

### md:eval(`mul(decimal(3333333333333333333333333333333333, 34), 3)`, ?J7)

- md:eval(`mul(decimal(3333333333333333333333333333333333, 34), 3)`, 0.9999999999999999999999999999999999)

### md:eval\_args(\[0.3333333333333333333333333333333333, 3\], ?K7)

- md:eval\_args(\[0.3333333333333333333333333333333333, 3\], \[0.3333333333333333333333333333333333, 3\])

### md:apply(mul, \[0.3333333333333333333333333333333333, 3\], ?L7)

- md:apply(mul, \[0.3333333333333333333333333333333333, 3\], 0.9999999999999999999999999999999999)

### md:calculate(mul, \[0.3333333333333333333333333333333333, 3\], ?M7)

- md:calculate(mul, \[0.3333333333333333333333333333333333, 3\], 0.9999999999999999999999999999999999)

### md:shortest(9999999999999999999999999999999999, 34, ?N7)

- md:shortest(9999999999999999999999999999999999, 34, 0.9999999999999999999999999999999999)

### md:apply(sub, \[0.9999999999999999999999999999999999, 1\], ?O7)

- md:apply(sub, \[0.9999999999999999999999999999999999, 1\], -0.0000000000000000000000000000000001)

### md:calculate(sub, \[0.9999999999999999999999999999999999, 1\], ?P7)

- md:calculate(sub, \[0.9999999999999999999999999999999999, 1\], -0.0000000000000000000000000000000001)

### md:shortest(-1, 34, ?Q7)

- md:shortest(-1, 34, -0.0000000000000000000000000000000001)

### md:apply(abs, \[-0.0000000000000000000000000000000001\], ?R7)

- md:apply(abs, \[-0.0000000000000000000000000000000001\], 0.0000000000000000000000000000000001)

### md:calculate(abs, \[-0.0000000000000000000000000000000001\], ?S7)

- md:calculate(abs, \[-0.0000000000000000000000000000000001\], 0.0000000000000000000000000000000001)

### md:srl\_unary(abs, -0.0000000000000000000000000000000001, ?T7)

- md:srl\_unary(abs, -0.0000000000000000000000000000000001, 0.0000000000000000000000000000000001)

### md:srl\_float\_operand(-0.0000000000000000000000000000000001)

No.

### md:order(0.0000000000000000000000000000000001, 0.000000000000000000000000000001, ?U7)

- md:order(0.0000000000000000000000000000000001, 0.000000000000000000000000000001, "\<")

### md:srl\_compare(1, 10000, ?V7)

- md:srl\_compare(1, 10000, "\<")

### check 3 fails(?W7, ?X7)

No answers.

### check 3 holds([an eighth], 0.125)

Yes.

### check 3 holds(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

Yes.

### total([the invoice], 0.3)

Yes.

### total([the large invoice], 9007199254740993.3)

Yes.

### ratio([an eighth], 0.125)

Yes.

### md:added(\[0.2, 9007199254740993.1\], 0, none, 9007199254740993.3)

Yes.

### md:added(\[9007199254740993.1\], 0.2, none, 9007199254740993.3)

Yes.

### md:added("\[\]", 9007199254740993.3, none, 9007199254740993.3)

Yes.

### md:added(\[0.1, 0.2\], 0, none, 0.3)

Yes.

### md:added(\[0.2\], 0.1, none, 0.3)

Yes.

### md:added("\[\]", 0.3, none, 0.3)

Yes.

### md:added(\[0.1e0, 0.2e0\], 0, none, 0.30000000000000004e0)

Yes.

### md:added(\[0.2e0\], 0, 0.1e0, 0.30000000000000004e0)

Yes.

### md:added("\[\]", 0, 0.30000000000000004e0, 0.30000000000000004e0)

Yes.

[the invoice]: https://example.org/numbers/invoice
[the large invoice]: https://example.org/numbers/largeInvoice
[an eighth]: https://example.org/numbers/eighth
