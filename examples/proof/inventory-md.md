# Proof in Logic Markdown

## Answers

### stock(?product, ?places, ?total, ?smallest, ?largest)

- stock([bolt], 2, 200, 80, 120)
- stock([nut], 1, 500, 500, 500)

### missing(?product)

- missing([gear])

## Check results

### stock(?product, ?places, ?total, ?smallest, ?largest)

- [x] stock([bolt], 2, 200, 80, 120)
- [x] stock([nut], 1, 500, 500, 500)

## Steps

### question 1([bolt], 2, 200, 80, 120)

Clause 17, line 44:

?product = [bolt], ?places = 2, ?total = 200, ?smallest = 80, ?largest = 120

- stock([bolt], 2, 200, 80, 120)

### stock([bolt], 2, 200, 80, 120)

Clause 15, line 28:

?product = [bolt], ?place = ?A, `List0` = \[<http://example.org/inventory#ghent>, <http://example.org/inventory#lyon>\], ?places = 2, ?n = ?B, ?record = ?C, `List1` = \[80, 120\], ?total = 200, ?n_2 = ?D, ?record_2 = ?E, `List2` = \[80, 120\], ?smallest = 80, ?n_3 = ?F, ?record_3 = ?G, `List3` = \[80, 120\], ?largest = 120

- recorded([bolt])
- product([bolt])
- every ?A for stored([bolt], ?A): \[<http://example.org/inventory#ghent>, <http://example.org/inventory#lyon>\]
- 2 = count(\[<http://example.org/inventory#ghent>, <http://example.org/inventory#lyon>\])
- every ?B for of(?C, [bolt]), quantity(?C, ?B), ?n must be a number: \[80, 120\]
- 200 = sum(\[80, 120\])
- every ?D for of(?E, [bolt]), quantity(?E, ?D), ?n must be a number or a date: \[80, 120\]
- 80 = min(\[80, 120\])
- every ?F for of(?G, [bolt]), quantity(?G, ?F), ?n must be a number or a date: \[80, 120\]
- 120 = max(\[80, 120\])

### recorded([bolt])

Clause 14, line 22:

?record = <http://example.org/inventory#s1>, ?product = [bolt]

- of(<http://example.org/inventory#s1>, [bolt])

### 200 = sum(\[80, 120\])

Clause 203:

`L` = \[80, 120\], `N` = 200

- md:added(\[80, 120\], 0, none, 200)

### 80 = min(\[80, 120\])

Clause 209:

`A` = 80, `As` = \[120\], `V` = 80

- md:furthest(min, \[120\], 80, 80)

### 120 = max(\[80, 120\])

Clause 210:

`A` = 80, `As` = \[120\], `V` = 120

- md:furthest(max, \[120\], 80, 120)

### question 1([nut], 1, 500, 500, 500)

Clause 17, line 44:

?product = [nut], ?places = 1, ?total = 500, ?smallest = 500, ?largest = 500

- stock([nut], 1, 500, 500, 500)

### stock([nut], 1, 500, 500, 500)

Clause 15, line 28:

?product = [nut], ?place = ?A, `List0` = \[<http://example.org/inventory#ghent>\], ?places = 1, ?n = ?B, ?record = ?C, `List1` = \[500\], ?total = 500, ?n_2 = ?D, ?record_2 = ?E, `List2` = \[500\], ?smallest = 500, ?n_3 = ?F, ?record_3 = ?G, `List3` = \[500\], ?largest = 500

- recorded([nut])
- product([nut])
- every ?A for stored([nut], ?A): \[<http://example.org/inventory#ghent>\]
- 1 = count(\[<http://example.org/inventory#ghent>\])
- every ?B for of(?C, [nut]), quantity(?C, ?B), ?n must be a number: \[500\]
- 500 = sum(\[500\])
- every ?D for of(?E, [nut]), quantity(?E, ?D), ?n must be a number or a date: \[500\]
- 500 = min(\[500\])
- every ?F for of(?G, [nut]), quantity(?G, ?F), ?n must be a number or a date: \[500\]
- 500 = max(\[500\])

### recorded([nut])

Clause 14, line 22:

?record = <http://example.org/inventory#s3>, ?product = [nut]

- of(<http://example.org/inventory#s3>, [nut])

### 500 = sum(\[500\])

Clause 203:

`L` = \[500\], `N` = 500

- md:added(\[500\], 0, none, 500)

### 500 = min(\[500\])

Clause 209:

`A` = 500, `As` = "\[\]", `V` = 500

- md:furthest(min, "\[\]", 500, 500)

### 500 = max(\[500\])

Clause 210:

`A` = 500, `As` = "\[\]", `V` = 500

- md:furthest(max, "\[\]", 500, 500)

### stored([bolt], <http://example.org/inventory#ghent>)

Clause 13, line 17:

?record = <http://example.org/inventory#s1>, ?product = [bolt], ?place = <http://example.org/inventory#ghent>

- of(<http://example.org/inventory#s1>, [bolt])
- place(<http://example.org/inventory#s1>, <http://example.org/inventory#ghent>)

### stored([bolt], <http://example.org/inventory#lyon>)

Clause 13, line 17:

?record = <http://example.org/inventory#s2>, ?product = [bolt], ?place = <http://example.org/inventory#lyon>

- of(<http://example.org/inventory#s2>, [bolt])
- place(<http://example.org/inventory#s2>, <http://example.org/inventory#lyon>)

### stored([nut], <http://example.org/inventory#ghent>)

Clause 13, line 17:

?record = <http://example.org/inventory#s3>, ?product = [nut], ?place = <http://example.org/inventory#ghent>

- of(<http://example.org/inventory#s3>, [nut])
- place(<http://example.org/inventory#s3>, <http://example.org/inventory#ghent>)

### question 2([gear])

Clause 19, line 45:

?product = [gear]

- missing([gear])

### missing([gear])

Clause 16, line 37:

?product = [gear]

- product([gear])
- not recorded([gear])

### check 1 holds([bolt], 2, 200, 80, 120)

Clause 21, line 51:

?product = [bolt], ?places = 2, ?total = 200, ?smallest = 80, ?largest = 120, ?record = ?H, `List0` = \[<http://example.org/inventory#s1>, <http://example.org/inventory#s2>\], `Total0` = 2, ?record_1 = ?I, `List1` = \[<http://example.org/inventory#s1>, <http://example.org/inventory#s2>\], `Total1` = 2, ?record_2 = ?J, `List2` = \[<http://example.org/inventory#s1>, <http://example.org/inventory#s2>\], `Total2` = 2

- stock([bolt], 2, 200, 80, 120)
- every ?H for of(?H, [bolt]): \[<http://example.org/inventory#s1>, <http://example.org/inventory#s2>\]
- 2 = count(\[<http://example.org/inventory#s1>, <http://example.org/inventory#s2>\])
- ?total must be a number
- ?smallest must be a number
- 200 \>= 2 \* 80
- every ?I for of(?I, [bolt]): \[<http://example.org/inventory#s1>, <http://example.org/inventory#s2>\]
- 2 = count(\[<http://example.org/inventory#s1>, <http://example.org/inventory#s2>\])
- ?largest must be a number
- 200 \<= 2 \* 120
- every ?J for of(?J, [bolt]): \[<http://example.org/inventory#s1>, <http://example.org/inventory#s2>\]
- 2 = count(\[<http://example.org/inventory#s1>, <http://example.org/inventory#s2>\])
- ?places must be a number
- 2 \<= 2

### check 1 holds([nut], 1, 500, 500, 500)

Clause 21, line 51:

?product = [nut], ?places = 1, ?total = 500, ?smallest = 500, ?largest = 500, ?record = ?H, `List0` = \[<http://example.org/inventory#s3>\], `Total0` = 1, ?record_1 = ?I, `List1` = \[<http://example.org/inventory#s3>\], `Total1` = 1, ?record_2 = ?J, `List2` = \[<http://example.org/inventory#s3>\], `Total2` = 1

- stock([nut], 1, 500, 500, 500)
- every ?H for of(?H, [nut]): \[<http://example.org/inventory#s3>\]
- 1 = count(\[<http://example.org/inventory#s3>\])
- ?total must be a number
- ?smallest must be a number
- 500 \>= 1 \* 500
- every ?I for of(?I, [nut]): \[<http://example.org/inventory#s3>\]
- 1 = count(\[<http://example.org/inventory#s3>\])
- ?largest must be a number
- 500 \<= 1 \* 500
- every ?J for of(?J, [nut]): \[<http://example.org/inventory#s3>\]
- 1 = count(\[<http://example.org/inventory#s3>\])
- ?places must be a number
- 1 \<= 1

## Derived facts

### question 1(?K, ?L, ?M, ?N, ?O)

- question 1([bolt], 2, 200, 80, 120)
- question 1([nut], 1, 500, 500, 500)

### stock(?K, ?L, ?M, ?N, ?O)

- stock([bolt], 2, 200, 80, 120)
- stock([nut], 1, 500, 500, 500)

### recorded(?K)

- recorded([bolt])
- recorded([nut])

### stored(?K, ?L)

- stored([bolt], <http://example.org/inventory#ghent>)
- stored([bolt], <http://example.org/inventory#lyon>)
- stored([nut], <http://example.org/inventory#ghent>)

### question 2(?K)

- question 2([gear])

### missing(?K)

- missing([gear])

### check 1 holds(?K, ?L, ?M, ?N, ?O)

- check 1 holds([bolt], 2, 200, 80, 120)
- check 1 holds([nut], 1, 500, 500, 500)

### check 1 fails(?K, ?L, ?M, ?N, ?O)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D, ?E)

- question 1([bolt], 2, 200, 80, 120)
- question 1([nut], 1, 500, 500, 500)

### stock(?F, ?G, ?H, ?I, ?J)

- stock([bolt], 2, 200, 80, 120)
- stock([nut], 1, 500, 500, 500)

### recorded(?K)

- recorded([bolt])
- recorded([nut])

### stored([bolt], ?L)

- stored([bolt], <http://example.org/inventory#ghent>)
- stored([bolt], <http://example.org/inventory#lyon>)

### md:count(\[<http://example.org/inventory#ghent>, <http://example.org/inventory#lyon>\], ?M)

- md:count(\[<http://example.org/inventory#ghent>, <http://example.org/inventory#lyon>\], 2)

### md:number(120)

Yes.

### md:number(80)

Yes.

### md:sum(\[80, 120\], ?N)

- md:sum(\[80, 120\], 200)

### md:ordered(120)

Yes.

### md:ordered(80)

Yes.

### md:min(\[80, 120\], ?O)

- md:min(\[80, 120\], 80)

### md:max(\[80, 120\], ?P)

- md:max(\[80, 120\], 120)

### stored([nut], ?L)

- stored([nut], <http://example.org/inventory#ghent>)

### md:count(\[<http://example.org/inventory#ghent>\], ?M)

- md:count(\[<http://example.org/inventory#ghent>\], 1)

### md:number(500)

Yes.

### md:sum(\[500\], ?N)

- md:sum(\[500\], 500)

### md:ordered(500)

Yes.

### md:min(\[500\], ?O)

- md:min(\[500\], 500)

### md:max(\[500\], ?P)

- md:max(\[500\], 500)

### md:furthest(max, "\[\]", 500, ?Q)

- md:furthest(max, "\[\]", 500, 500)

### md:furthest(min, "\[\]", 500, ?R)

- md:furthest(min, "\[\]", 500, 500)

### md:added(\[500\], 0, none, ?S)

- md:added(\[500\], 0, none, 500)

### md:run(sum, \[500\], ?T, ?U)

No answers.

### md:exactly(0, 500, ?V)

- md:exactly(0, 500, 500)

### md:added("\[\]", 500, none, ?W)

- md:added("\[\]", 500, none, 500)

### md:furthest(max, \[120\], 80, ?X)

- md:furthest(max, \[120\], 80, 120)

### md:run(max, \[120\], ?Y, ?Z)

No answers.

### md:further(max, 120, 80, ?A1)

- md:further(max, 120, 80, 120)

### md:apply(max, \[120, 80\], ?B1)

- md:apply(max, \[120, 80\], 120)

### md:calculate(max, \[120, 80\], ?C1)

- md:calculate(max, \[120, 80\], 120)

### md:order(120, 80, ?D1)

- md:order(120, 80, "\>")

### md:srl\_compare(120, 80, ?E1)

- md:srl\_compare(120, 80, "\>")

### md:furthest(max, "\[\]", 120, ?F1)

- md:furthest(max, "\[\]", 120, 120)

### md:furthest(min, \[120\], 80, ?G1)

- md:furthest(min, \[120\], 80, 80)

### md:run(min, \[120\], ?H1, ?I1)

No answers.

### md:further(min, 120, 80, ?J1)

- md:further(min, 120, 80, 80)

### md:apply(min, \[120, 80\], ?K1)

- md:apply(min, \[120, 80\], 80)

### md:calculate(min, \[120, 80\], ?L1)

- md:calculate(min, \[120, 80\], 80)

### md:furthest(min, "\[\]", 80, ?M1)

- md:furthest(min, "\[\]", 80, 80)

### md:added(\[80, 120\], 0, none, ?N1)

- md:added(\[80, 120\], 0, none, 200)

### md:run(sum, \[80, 120\], ?O1, ?P1)

No answers.

### md:exactly(0, 80, ?Q1)

- md:exactly(0, 80, 80)

### md:added(\[120\], 80, none, ?R1)

- md:added(\[120\], 80, none, 200)

### md:run(sum, \[120\], ?S1, ?T1)

No answers.

### md:exactly(80, 120, ?U1)

- md:exactly(80, 120, 200)

### md:added("\[\]", 200, none, ?V1)

- md:added("\[\]", 200, none, 200)

### question 2(?W1)

- question 2([gear])

### missing(?X1)

- missing([gear])

### recorded([bolt])

Yes.

### recorded([nut])

Yes.

### recorded([gear])

No.

### check 1 holds(?Y1, ?Z1, ?A2, ?B2, ?C2)

- check 1 holds([bolt], 2, 200, 80, 120)
- check 1 holds([nut], 1, 500, 500, 500)

### md:count(\[<http://example.org/inventory#s1>, <http://example.org/inventory#s2>\], ?D2)

- md:count(\[<http://example.org/inventory#s1>, <http://example.org/inventory#s2>\], 2)

### md:number(200)

Yes.

### md:compare(ge, 200, md:native(`mul(2, 80)`, \[2, 80\]))

Yes.

### md:eval(md:native(`mul(2, 80)`, \[2, 80\]), ?E2)

- md:eval(md:native(`mul(2, 80)`, \[2, 80\]), 160)

### md:all\_native(\[2, 80\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(200, 160, ?F2)

- md:order(200, 160, "\>")

### md:srl\_compare(200, 160, ?G2)

- md:srl\_compare(200, 160, "\>")

### md:compare(le, 200, md:native(`mul(2, 120)`, \[2, 120\]))

Yes.

### md:eval(md:native(`mul(2, 120)`, \[2, 120\]), ?H2)

- md:eval(md:native(`mul(2, 120)`, \[2, 120\]), 240)

### md:all\_native(\[2, 120\])

Yes.

### md:order(200, 240, ?I2)

- md:order(200, 240, "\<")

### md:srl\_compare(200, 240, ?J2)

- md:srl\_compare(200, 240, "\<")

### md:number(2)

Yes.

### md:compare(le, 2, 2)

Yes.

### md:order(2, 2, ?K2)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?L2)

- md:srl\_compare(2, 2, "=")

### md:count(\[<http://example.org/inventory#s3>\], ?D2)

- md:count(\[<http://example.org/inventory#s3>\], 1)

### md:compare(ge, 500, md:native(`mul(1, 500)`, \[1, 500\]))

Yes.

### md:eval(md:native(`mul(1, 500)`, \[1, 500\]), ?M2)

- md:eval(md:native(`mul(1, 500)`, \[1, 500\]), 500)

### md:all\_native(\[1, 500\])

Yes.

### md:order(500, 500, ?N2)

- md:order(500, 500, "=")

### md:srl\_compare(500, 500, ?O2)

- md:srl\_compare(500, 500, "=")

### md:compare(le, 500, md:native(`mul(1, 500)`, \[1, 500\]))

Yes.

### md:number(1)

Yes.

### md:compare(le, 1, 1)

Yes.

### md:order(1, 1, ?P2)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?Q2)

- md:srl\_compare(1, 1, "=")

### check 1 fails(?R2, ?S2, ?T2, ?U2, ?V2)

No answers.

### check 1 holds([bolt], 2, 200, 80, 120)

Yes.

### check 1 holds([nut], 1, 500, 500, 500)

Yes.

### stock([bolt], 2, 200, 80, 120)

Yes.

### stock([nut], 1, 500, 500, 500)

Yes.

### missing([gear])

Yes.

### missing([nut])

No.

### md:furthest(max, "\[\]", 500, 500)

Yes.

### md:furthest(min, "\[\]", 500, 500)

Yes.

### md:added(\[500\], 0, none, 500)

Yes.

### md:added("\[\]", 500, none, 500)

Yes.

### md:furthest(max, \[120\], 80, 120)

Yes.

### md:furthest(max, "\[\]", 120, 120)

Yes.

### md:furthest(min, \[120\], 80, 80)

Yes.

### md:furthest(min, "\[\]", 80, 80)

Yes.

### md:added(\[80, 120\], 0, none, 200)

Yes.

### md:added(\[120\], 80, none, 200)

Yes.

### md:added("\[\]", 200, none, 200)

Yes.

[bolt]: http://example.org/inventory#bolt
[nut]: http://example.org/inventory#nut
[gear]: http://example.org/inventory#gear
