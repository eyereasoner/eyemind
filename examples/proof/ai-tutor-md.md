# Proof in Logic Markdown

## Answers

### sources(?review, ?papers, ?classes)

- sources(the review, 3, 1)

### total("class 2026", ?method, ?passed, ?students)

- total(class 2026, tutor, 74, 100)
- total(class 2026, workbook, 36, 100)

### leads(?class, ?method, ?group)

- leads(class 2026, workbook, ahead)
- leads(class 2026, workbook, behind)
- leads(equal mix, workbook, ahead)
- leads(equal mix, workbook, behind)
- leads(class 2026, tutor, everybody)
- leads(equal mix, workbook, everybody)

### overlooks(?review, ?class)

- overlooks(the review, class 2026)

## Check results

### leads(?class, ?method, ?group)

- [x] leads(class 2026, workbook, ahead)
- [x] leads(class 2026, workbook, behind)
- [x] leads(equal mix, workbook, ahead)
- [x] leads(equal mix, workbook, behind)
- [x] leads(class 2026, tutor, everybody)
- [x] leads(equal mix, workbook, everybody)

### total(?class, ?method, ?passed, ?students)

- [x] total(class 2026, tutor, 74, 100)
- [x] total(class 2026, workbook, 36, 100)
- [x] total(equal mix, tutor, 50, 100)
- [x] total(equal mix, workbook, 60, 100)

### overlooks(?review, ?class)

- [x] overlooks(the review, class 2026)

## Steps

### question 1(the review, 3, 1)

Clause 23, line 83:

?review = the review, ?papers = 3, ?classes = 1

- sources(the review, 3, 1)

### sources(the review, 3, 1)

Clause 21, line 68:

?review = the review, ?method = tutor, ?paper = ?A, `List0` = \[first paper, second paper, third paper\], ?papers = 3, ?class = ?B, `List1` = \[class 2026\], ?classes = 1

- claims(the review, tutor)
- every ?A for cites(the review, ?A): \[first paper, second paper, third paper\]
- 3 = count(\[first paper, second paper, third paper\])
- every ?B for draws(the review, ?B): \[class 2026\]
- 1 = count(\[class 2026\])

### draws(the review, class 2026)

Clause 20, line 63:

?review = the review, ?paper = first paper, ?class = class 2026

- cites(the review, first paper)
- about(first paper, class 2026)

### question 2(tutor, 74, 100)

Clause 25, line 84:

?method = tutor, ?passed = 74, ?students = 100

- total(class 2026, tutor, 74, 100)

### total(class 2026, tutor, 74, 100)

Clause 16, line 36:

?class = class 2026, ?method = tutor, ?group = ahead, ?some = 72, ?size = 90, ?any = ?C, ?start = ?D, ?all = ?E, `List0` = \[2, 72\], ?passed = 74, ?all_1 = ?F, ?start_1 = ?G, ?any_1 = ?H, `List1` = \[10, 90\], ?students = 100

- result(class 2026, tutor, ahead, 72, 90)
- every ?C for result(class 2026, tutor, ?D, ?C, ?E), ?any must be a number: \[2, 72\]
- 74 = sum(\[2, 72\])
- every ?F for result(class 2026, tutor, ?G, ?H, ?F), ?all must be a number: \[10, 90\]
- 100 = sum(\[10, 90\])

### 74 = sum(\[2, 72\])

Clause 226:

`L` = \[2, 72\], `N` = 74

- md:added(\[2, 72\], 0, none, 74)

### 100 = sum(\[10, 90\])

Clause 226:

`L` = \[10, 90\], `N` = 100

- md:added(\[10, 90\], 0, none, 100)

### question 2(workbook, 36, 100)

Clause 25, line 84:

?method = workbook, ?passed = 36, ?students = 100

- total(class 2026, workbook, 36, 100)

### total(class 2026, workbook, 36, 100)

Clause 16, line 36:

?class = class 2026, ?method = workbook, ?group = ahead, ?some = 9, ?size = 10, ?any = ?C, ?start = ?D, ?all = ?E, `List0` = \[9, 27\], ?passed = 36, ?all_1 = ?F, ?start_1 = ?G, ?any_1 = ?H, `List1` = \[10, 90\], ?students = 100

- result(class 2026, workbook, ahead, 9, 10)
- every ?C for result(class 2026, workbook, ?D, ?C, ?E), ?any must be a number: \[9, 27\]
- 36 = sum(\[9, 27\])
- every ?F for result(class 2026, workbook, ?G, ?H, ?F), ?all must be a number: \[10, 90\]
- 100 = sum(\[10, 90\])

### 36 = sum(\[9, 27\])

Clause 226:

`L` = \[9, 27\], `N` = 36

- md:added(\[9, 27\], 0, none, 36)

### total(equal mix, tutor, 50, 100)

Clause 16, line 36:

?class = equal mix, ?method = tutor, ?group = ahead, ?some = 40, ?size = 50, ?any = ?C, ?start = ?D, ?all = ?E, `List0` = \[10, 40\], ?passed = 50, ?all_1 = ?F, ?start_1 = ?G, ?any_1 = ?H, `List1` = \[50, 50\], ?students = 100

- result(equal mix, tutor, ahead, 40, 50)
- every ?C for result(equal mix, tutor, ?D, ?C, ?E), ?any must be a number: \[10, 40\]
- 50 = sum(\[10, 40\])
- every ?F for result(equal mix, tutor, ?G, ?H, ?F), ?all must be a number: \[50, 50\]
- 100 = sum(\[50, 50\])

### 50 = sum(\[10, 40\])

Clause 226:

`L` = \[10, 40\], `N` = 50

- md:added(\[10, 40\], 0, none, 50)

### 100 = sum(\[50, 50\])

Clause 226:

`L` = \[50, 50\], `N` = 100

- md:added(\[50, 50\], 0, none, 100)

### total(equal mix, workbook, 60, 100)

Clause 16, line 36:

?class = equal mix, ?method = workbook, ?group = ahead, ?some = 45, ?size = 50, ?any = ?C, ?start = ?D, ?all = ?E, `List0` = \[15, 45\], ?passed = 60, ?all_1 = ?F, ?start_1 = ?G, ?any_1 = ?H, `List1` = \[50, 50\], ?students = 100

- result(equal mix, workbook, ahead, 45, 50)
- every ?C for result(equal mix, workbook, ?D, ?C, ?E), ?any must be a number: \[15, 45\]
- 60 = sum(\[15, 45\])
- every ?F for result(equal mix, workbook, ?G, ?H, ?F), ?all must be a number: \[50, 50\]
- 100 = sum(\[50, 50\])

### 60 = sum(\[15, 45\])

Clause 226:

`L` = \[15, 45\], `N` = 60

- md:added(\[15, 45\], 0, none, 60)

### question 3(class 2026, workbook, ahead)

Clause 27, line 85:

?class = class 2026, ?method = workbook, ?group = ahead

- leads(class 2026, workbook, ahead)

### leads(class 2026, workbook, ahead)

Clause 17, line 44:

?class = class 2026, ?method = workbook, ?group = ahead, ?passed = 9, ?students = 10, ?other = tutor, ?fewer = 72, ?size = 90

- result(class 2026, workbook, ahead, 9, 10)
- result(class 2026, tutor, ahead, 72, 90)
- ?passed must be a number
- ?size must be a number
- ?fewer must be a number
- ?students must be a number
- 9 \* 90 \> 72 \* 10

### question 3(class 2026, workbook, behind)

Clause 27, line 85:

?class = class 2026, ?method = workbook, ?group = behind

- leads(class 2026, workbook, behind)

### leads(class 2026, workbook, behind)

Clause 17, line 44:

?class = class 2026, ?method = workbook, ?group = behind, ?passed = 27, ?students = 90, ?other = tutor, ?fewer = 2, ?size = 10

- result(class 2026, workbook, behind, 27, 90)
- result(class 2026, tutor, behind, 2, 10)
- ?passed must be a number
- ?size must be a number
- ?fewer must be a number
- ?students must be a number
- 27 \* 10 \> 2 \* 90

### question 3(equal mix, workbook, ahead)

Clause 27, line 85:

?class = equal mix, ?method = workbook, ?group = ahead

- leads(equal mix, workbook, ahead)

### leads(equal mix, workbook, ahead)

Clause 17, line 44:

?class = equal mix, ?method = workbook, ?group = ahead, ?passed = 45, ?students = 50, ?other = tutor, ?fewer = 40, ?size = 50

- result(equal mix, workbook, ahead, 45, 50)
- result(equal mix, tutor, ahead, 40, 50)
- ?passed must be a number
- ?size must be a number
- ?fewer must be a number
- ?students must be a number
- 45 \* 50 \> 40 \* 50

### question 3(equal mix, workbook, behind)

Clause 27, line 85:

?class = equal mix, ?method = workbook, ?group = behind

- leads(equal mix, workbook, behind)

### leads(equal mix, workbook, behind)

Clause 17, line 44:

?class = equal mix, ?method = workbook, ?group = behind, ?passed = 15, ?students = 50, ?other = tutor, ?fewer = 10, ?size = 50

- result(equal mix, workbook, behind, 15, 50)
- result(equal mix, tutor, behind, 10, 50)
- ?passed must be a number
- ?size must be a number
- ?fewer must be a number
- ?students must be a number
- 15 \* 50 \> 10 \* 50

### question 3(class 2026, tutor, everybody)

Clause 27, line 85:

?class = class 2026, ?method = tutor, ?group = everybody

- leads(class 2026, tutor, everybody)

### leads(class 2026, tutor, everybody)

Clause 18, line 50:

?class = class 2026, ?method = tutor, ?passed = 74, ?students = 100, ?other = workbook, ?fewer = 36, ?size = 100

- total(class 2026, tutor, 74, 100)
- total(class 2026, workbook, 36, 100)
- ?passed must be a number
- ?size must be a number
- ?fewer must be a number
- ?students must be a number
- 74 \* 100 \> 36 \* 100

### question 3(equal mix, workbook, everybody)

Clause 27, line 85:

?class = equal mix, ?method = workbook, ?group = everybody

- leads(equal mix, workbook, everybody)

### leads(equal mix, workbook, everybody)

Clause 18, line 50:

?class = equal mix, ?method = workbook, ?passed = 60, ?students = 100, ?other = tutor, ?fewer = 50, ?size = 100

- total(equal mix, workbook, 60, 100)
- total(equal mix, tutor, 50, 100)
- ?passed must be a number
- ?size must be a number
- ?fewer must be a number
- ?students must be a number
- 60 \* 100 \> 50 \* 100

### question 4(the review, class 2026)

Clause 29, line 86:

?review = the review, ?class = class 2026

- overlooks(the review, class 2026)

### overlooks(the review, class 2026)

Clause 22, line 74:

?review = the review, ?method = tutor, ?paper = first paper, ?class = class 2026, ?other = workbook

- claims(the review, tutor)
- cites(the review, first paper)
- about(first paper, class 2026)
- reversal(class 2026, tutor, workbook)

### reversal(class 2026, tutor, workbook)

Clause 19, line 56:

?class = class 2026, ?method = tutor, ?other = workbook

- leads(class 2026, tutor, everybody)
- leads(class 2026, workbook, ahead)
- leads(class 2026, workbook, behind)
- tutor \!= workbook

### check 1 holds(class 2026, workbook, ahead)

Clause 31, line 90:

?class = class 2026, ?method = workbook, ?group = ahead, ?any = ?I, `List0` = \[workbook\], `Total0` = 1

- leads(class 2026, workbook, ahead)
- every ?I for leads(class 2026, ?I, ahead): \[workbook\]
- 1 = count(\[workbook\])
- 1 = 1

### check 1 holds(class 2026, workbook, behind)

Clause 31, line 90:

?class = class 2026, ?method = workbook, ?group = behind, ?any = ?I, `List0` = \[workbook\], `Total0` = 1

- leads(class 2026, workbook, behind)
- every ?I for leads(class 2026, ?I, behind): \[workbook\]
- 1 = count(\[workbook\])
- 1 = 1

### check 1 holds(equal mix, workbook, ahead)

Clause 31, line 90:

?class = equal mix, ?method = workbook, ?group = ahead, ?any = ?I, `List0` = \[workbook\], `Total0` = 1

- leads(equal mix, workbook, ahead)
- every ?I for leads(equal mix, ?I, ahead): \[workbook\]
- 1 = count(\[workbook\])
- 1 = 1

### check 1 holds(equal mix, workbook, behind)

Clause 31, line 90:

?class = equal mix, ?method = workbook, ?group = behind, ?any = ?I, `List0` = \[workbook\], `Total0` = 1

- leads(equal mix, workbook, behind)
- every ?I for leads(equal mix, ?I, behind): \[workbook\]
- 1 = count(\[workbook\])
- 1 = 1

### check 1 holds(class 2026, tutor, everybody)

Clause 31, line 90:

?class = class 2026, ?method = tutor, ?group = everybody, ?any = ?I, `List0` = \[tutor\], `Total0` = 1

- leads(class 2026, tutor, everybody)
- every ?I for leads(class 2026, ?I, everybody): \[tutor\]
- 1 = count(\[tutor\])
- 1 = 1

### check 1 holds(equal mix, workbook, everybody)

Clause 31, line 90:

?class = equal mix, ?method = workbook, ?group = everybody, ?any = ?I, `List0` = \[workbook\], `Total0` = 1

- leads(equal mix, workbook, everybody)
- every ?I for leads(equal mix, ?I, everybody): \[workbook\]
- 1 = count(\[workbook\])
- 1 = 1

### check 2 holds(class 2026, tutor, 74, 100)

Clause 35, line 94:

?class = class 2026, ?method = tutor, ?passed = 74, ?students = 100

- total(class 2026, tutor, 74, 100)
- 100 = 100
- ?passed must be a number or a date
- ?students must be a number or a date
- 74 \< 100

### check 2 holds(class 2026, workbook, 36, 100)

Clause 35, line 94:

?class = class 2026, ?method = workbook, ?passed = 36, ?students = 100

- total(class 2026, workbook, 36, 100)
- 100 = 100
- ?passed must be a number or a date
- ?students must be a number or a date
- 36 \< 100

### check 2 holds(equal mix, tutor, 50, 100)

Clause 35, line 94:

?class = equal mix, ?method = tutor, ?passed = 50, ?students = 100

- total(equal mix, tutor, 50, 100)
- 100 = 100
- ?passed must be a number or a date
- ?students must be a number or a date
- 50 \< 100

### check 2 holds(equal mix, workbook, 60, 100)

Clause 35, line 94:

?class = equal mix, ?method = workbook, ?passed = 60, ?students = 100

- total(equal mix, workbook, 60, 100)
- 100 = 100
- ?passed must be a number or a date
- ?students must be a number or a date
- 60 \< 100

### check 3 holds(the review, class 2026)

Clause 39, line 99:

?review = the review, ?class = class 2026, ?group = ?J, `List0` = \[ahead, behind\], `Total0` = 2

- overlooks(the review, class 2026)
- leads(class 2026, tutor, everybody)
- every ?J for leads(class 2026, workbook, ?J): \[ahead, behind\]
- 2 = count(\[ahead, behind\])
- 2 = 2

## Derived facts

### question 1(?K, ?L, ?M)

- question 1(the review, 3, 1)

### sources(?K, ?L, ?M)

- sources(the review, 3, 1)

### draws(?K, ?L)

- draws(the review, class 2026)

### question 2(?K, ?L, ?M)

- question 2(tutor, 74, 100)
- question 2(workbook, 36, 100)

### total(?K, ?L, ?M, ?N)

- total(class 2026, tutor, 74, 100)
- total(class 2026, workbook, 36, 100)
- total(equal mix, tutor, 50, 100)
- total(equal mix, workbook, 60, 100)

### question 3(?K, ?L, ?M)

- question 3(class 2026, workbook, ahead)
- question 3(class 2026, workbook, behind)
- question 3(equal mix, workbook, ahead)
- question 3(equal mix, workbook, behind)
- question 3(class 2026, tutor, everybody)
- question 3(equal mix, workbook, everybody)

### leads(?K, ?L, ?M)

- leads(class 2026, workbook, ahead)
- leads(class 2026, workbook, behind)
- leads(equal mix, workbook, ahead)
- leads(equal mix, workbook, behind)
- leads(class 2026, tutor, everybody)
- leads(equal mix, workbook, everybody)

### question 4(?K, ?L)

- question 4(the review, class 2026)

### overlooks(?K, ?L)

- overlooks(the review, class 2026)

### reversal(?K, ?L, ?M)

- reversal(class 2026, tutor, workbook)

### check 1 holds(?K, ?L, ?M)

- check 1 holds(class 2026, workbook, ahead)
- check 1 holds(class 2026, workbook, behind)
- check 1 holds(equal mix, workbook, ahead)
- check 1 holds(equal mix, workbook, behind)
- check 1 holds(class 2026, tutor, everybody)
- check 1 holds(equal mix, workbook, everybody)

### check 1 fails(?K, ?L, ?M)

No answers.

### check 2 holds(?K, ?L, ?M, ?N)

- check 2 holds(class 2026, tutor, 74, 100)
- check 2 holds(class 2026, workbook, 36, 100)
- check 2 holds(equal mix, tutor, 50, 100)
- check 2 holds(equal mix, workbook, 60, 100)

### check 2 fails(?K, ?L, ?M, ?N)

No answers.

### check 3 holds(?K, ?L)

- check 3 holds(the review, class 2026)

### check 3 fails(?K, ?L)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(the review, 3, 1)

### sources(?D, ?E, ?F)

- sources(the review, 3, 1)

### md:count(\[first paper, second paper, third paper\], ?G)

- md:count(\[first paper, second paper, third paper\], 3)

### draws(the review, ?H)

- draws(the review, class 2026)

### md:count(\[class 2026\], ?I)

- md:count(\[class 2026\], 1)

### question 2(?J, ?K, ?L)

- question 2(tutor, 74, 100)
- question 2(workbook, 36, 100)

### total(class 2026, ?M, ?N, ?O)

- total(class 2026, tutor, 74, 100)
- total(class 2026, workbook, 36, 100)

### md:number(72)

Yes.

### md:number(2)

Yes.

### md:sum(\[2, 72\], ?P)

- md:sum(\[2, 72\], 74)

### md:number(90)

Yes.

### md:number(10)

Yes.

### md:sum(\[10, 90\], ?Q)

- md:sum(\[10, 90\], 100)

### md:number(9)

Yes.

### md:number(27)

Yes.

### md:sum(\[9, 27\], ?P)

- md:sum(\[9, 27\], 36)

### md:number(40)

Yes.

### md:sum(\[10, 40\], ?P)

- md:sum(\[10, 40\], 50)

### md:number(50)

Yes.

### md:sum(\[50, 50\], ?Q)

- md:sum(\[50, 50\], 100)

### md:number(45)

Yes.

### md:number(15)

Yes.

### md:sum(\[15, 45\], ?P)

- md:sum(\[15, 45\], 60)

### md:added(\[15, 45\], 0, none, ?R)

- md:added(\[15, 45\], 0, none, 60)

### md:run(sum, \[15, 45\], ?S, ?T)

No answers.

### md:exactly(0, 15, ?U)

- md:exactly(0, 15, 15)

### md:added(\[45\], 15, none, ?V)

- md:added(\[45\], 15, none, 60)

### md:run(sum, \[45\], ?W, ?X)

No answers.

### md:exactly(15, 45, ?Y)

- md:exactly(15, 45, 60)

### md:added("\[\]", 60, none, ?Z)

- md:added("\[\]", 60, none, 60)

### md:added(\[50, 50\], 0, none, ?A1)

- md:added(\[50, 50\], 0, none, 100)

### md:run(sum, \[50, 50\], ?B1, ?C1)

No answers.

### md:exactly(0, 50, ?D1)

- md:exactly(0, 50, 50)

### md:added(\[50\], 50, none, ?E1)

- md:added(\[50\], 50, none, 100)

### md:run(sum, \[50\], ?F1, ?G1)

No answers.

### md:exactly(50, 50, ?H1)

- md:exactly(50, 50, 100)

### md:added("\[\]", 100, none, ?I1)

- md:added("\[\]", 100, none, 100)

### md:added(\[10, 40\], 0, none, ?J1)

- md:added(\[10, 40\], 0, none, 50)

### md:run(sum, \[10, 40\], ?K1, ?L1)

No answers.

### md:exactly(0, 10, ?M1)

- md:exactly(0, 10, 10)

### md:added(\[40\], 10, none, ?N1)

- md:added(\[40\], 10, none, 50)

### md:run(sum, \[40\], ?O1, ?P1)

No answers.

### md:exactly(10, 40, ?Q1)

- md:exactly(10, 40, 50)

### md:added("\[\]", 50, none, ?R1)

- md:added("\[\]", 50, none, 50)

### md:added(\[9, 27\], 0, none, ?S1)

- md:added(\[9, 27\], 0, none, 36)

### md:run(sum, \[9, 27\], ?T1, ?U1)

No answers.

### md:exactly(0, 9, ?V1)

- md:exactly(0, 9, 9)

### md:added(\[27\], 9, none, ?W1)

- md:added(\[27\], 9, none, 36)

### md:run(sum, \[27\], ?X1, ?Y1)

No answers.

### md:exactly(9, 27, ?Z1)

- md:exactly(9, 27, 36)

### md:added("\[\]", 36, none, ?A2)

- md:added("\[\]", 36, none, 36)

### md:added(\[10, 90\], 0, none, ?B2)

- md:added(\[10, 90\], 0, none, 100)

### md:run(sum, \[10, 90\], ?C2, ?D2)

No answers.

### md:added(\[90\], 10, none, ?E2)

- md:added(\[90\], 10, none, 100)

### md:run(sum, \[90\], ?F2, ?G2)

No answers.

### md:exactly(10, 90, ?H2)

- md:exactly(10, 90, 100)

### md:added(\[2, 72\], 0, none, ?I2)

- md:added(\[2, 72\], 0, none, 74)

### md:run(sum, \[2, 72\], ?J2, ?K2)

No answers.

### md:exactly(0, 2, ?L2)

- md:exactly(0, 2, 2)

### md:added(\[72\], 2, none, ?M2)

- md:added(\[72\], 2, none, 74)

### md:run(sum, \[72\], ?N2, ?O2)

No answers.

### md:exactly(2, 72, ?P2)

- md:exactly(2, 72, 74)

### md:added("\[\]", 74, none, ?Q2)

- md:added("\[\]", 74, none, 74)

### question 3(?R2, ?S2, ?T2)

- question 3(class 2026, workbook, ahead)
- question 3(class 2026, workbook, behind)
- question 3(equal mix, workbook, ahead)
- question 3(equal mix, workbook, behind)
- question 3(class 2026, tutor, everybody)
- question 3(equal mix, workbook, everybody)

### leads(?U2, ?V2, ?W2)

- leads(class 2026, workbook, ahead)
- leads(class 2026, workbook, behind)
- leads(equal mix, workbook, ahead)
- leads(equal mix, workbook, behind)
- leads(class 2026, tutor, everybody)
- leads(equal mix, workbook, everybody)

### md:compare(gt, md:native(`mul(72, 90)`, \[72, 90\]), md:native(`mul(72, 90)`, \[72, 90\]))

No.

### md:eval(md:native(`mul(72, 90)`, \[72, 90\]), ?X2)

- md:eval(md:native(`mul(72, 90)`, \[72, 90\]), 6480)

### md:all\_native(\[72, 90\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(6480, 6480, ?Y2)

- md:order(6480, 6480, "=")

### md:srl\_compare(6480, 6480, ?Z2)

- md:srl\_compare(6480, 6480, "=")

### md:compare(gt, md:native(`mul(72, 10)`, \[72, 10\]), md:native(`mul(9, 90)`, \[9, 90\]))

No.

### md:eval(md:native(`mul(72, 10)`, \[72, 10\]), ?A3)

- md:eval(md:native(`mul(72, 10)`, \[72, 10\]), 720)

### md:all\_native(\[72, 10\])

Yes.

### md:eval(md:native(`mul(9, 90)`, \[9, 90\]), ?B3)

- md:eval(md:native(`mul(9, 90)`, \[9, 90\]), 810)

### md:all\_native(\[9, 90\])

Yes.

### md:order(720, 810, ?C3)

- md:order(720, 810, "\<")

### md:srl\_compare(720, 810, ?D3)

- md:srl\_compare(720, 810, "\<")

### md:compare(gt, md:native(`mul(9, 90)`, \[9, 90\]), md:native(`mul(72, 10)`, \[72, 10\]))

Yes.

### md:order(810, 720, ?E3)

- md:order(810, 720, "\>")

### md:srl\_compare(810, 720, ?F3)

- md:srl\_compare(810, 720, "\>")

### md:compare(gt, md:native(`mul(9, 10)`, \[9, 10\]), md:native(`mul(9, 10)`, \[9, 10\]))

No.

### md:eval(md:native(`mul(9, 10)`, \[9, 10\]), ?G3)

- md:eval(md:native(`mul(9, 10)`, \[9, 10\]), 90)

### md:all\_native(\[9, 10\])

Yes.

### md:order(90, 90, ?H3)

- md:order(90, 90, "=")

### md:srl\_compare(90, 90, ?I3)

- md:srl\_compare(90, 90, "=")

### md:compare(gt, md:native(`mul(2, 10)`, \[2, 10\]), md:native(`mul(2, 10)`, \[2, 10\]))

No.

### md:eval(md:native(`mul(2, 10)`, \[2, 10\]), ?J3)

- md:eval(md:native(`mul(2, 10)`, \[2, 10\]), 20)

### md:all\_native(\[2, 10\])

Yes.

### md:order(20, 20, ?K3)

- md:order(20, 20, "=")

### md:srl\_compare(20, 20, ?L3)

- md:srl\_compare(20, 20, "=")

### md:compare(gt, md:native(`mul(2, 90)`, \[2, 90\]), md:native(`mul(27, 10)`, \[27, 10\]))

No.

### md:eval(md:native(`mul(2, 90)`, \[2, 90\]), ?M3)

- md:eval(md:native(`mul(2, 90)`, \[2, 90\]), 180)

### md:all\_native(\[2, 90\])

Yes.

### md:eval(md:native(`mul(27, 10)`, \[27, 10\]), ?N3)

- md:eval(md:native(`mul(27, 10)`, \[27, 10\]), 270)

### md:all\_native(\[27, 10\])

Yes.

### md:order(180, 270, ?O3)

- md:order(180, 270, "\<")

### md:srl\_compare(180, 270, ?P3)

- md:srl\_compare(180, 270, "\<")

### md:compare(gt, md:native(`mul(27, 10)`, \[27, 10\]), md:native(`mul(2, 90)`, \[2, 90\]))

Yes.

### md:order(270, 180, ?Q3)

- md:order(270, 180, "\>")

### md:srl\_compare(270, 180, ?R3)

- md:srl\_compare(270, 180, "\>")

### md:compare(gt, md:native(`mul(27, 90)`, \[27, 90\]), md:native(`mul(27, 90)`, \[27, 90\]))

No.

### md:eval(md:native(`mul(27, 90)`, \[27, 90\]), ?S3)

- md:eval(md:native(`mul(27, 90)`, \[27, 90\]), 2430)

### md:all\_native(\[27, 90\])

Yes.

### md:order(2430, 2430, ?T3)

- md:order(2430, 2430, "=")

### md:srl\_compare(2430, 2430, ?U3)

- md:srl\_compare(2430, 2430, "=")

### md:compare(gt, md:native(`mul(40, 50)`, \[40, 50\]), md:native(`mul(40, 50)`, \[40, 50\]))

No.

### md:eval(md:native(`mul(40, 50)`, \[40, 50\]), ?V3)

- md:eval(md:native(`mul(40, 50)`, \[40, 50\]), 2000)

### md:all\_native(\[40, 50\])

Yes.

### md:order(2000, 2000, ?W3)

- md:order(2000, 2000, "=")

### md:srl\_compare(2000, 2000, ?X3)

- md:srl\_compare(2000, 2000, "=")

### md:compare(gt, md:native(`mul(40, 50)`, \[40, 50\]), md:native(`mul(45, 50)`, \[45, 50\]))

No.

### md:eval(md:native(`mul(45, 50)`, \[45, 50\]), ?Y3)

- md:eval(md:native(`mul(45, 50)`, \[45, 50\]), 2250)

### md:all\_native(\[45, 50\])

Yes.

### md:order(2000, 2250, ?Z3)

- md:order(2000, 2250, "\<")

### md:srl\_compare(2000, 2250, ?A4)

- md:srl\_compare(2000, 2250, "\<")

### md:compare(gt, md:native(`mul(45, 50)`, \[45, 50\]), md:native(`mul(40, 50)`, \[40, 50\]))

Yes.

### md:order(2250, 2000, ?B4)

- md:order(2250, 2000, "\>")

### md:srl\_compare(2250, 2000, ?C4)

- md:srl\_compare(2250, 2000, "\>")

### md:compare(gt, md:native(`mul(45, 50)`, \[45, 50\]), md:native(`mul(45, 50)`, \[45, 50\]))

No.

### md:order(2250, 2250, ?D4)

- md:order(2250, 2250, "=")

### md:srl\_compare(2250, 2250, ?E4)

- md:srl\_compare(2250, 2250, "=")

### md:compare(gt, md:native(`mul(10, 50)`, \[10, 50\]), md:native(`mul(10, 50)`, \[10, 50\]))

No.

### md:eval(md:native(`mul(10, 50)`, \[10, 50\]), ?F4)

- md:eval(md:native(`mul(10, 50)`, \[10, 50\]), 500)

### md:all\_native(\[10, 50\])

Yes.

### md:order(500, 500, ?G4)

- md:order(500, 500, "=")

### md:srl\_compare(500, 500, ?H4)

- md:srl\_compare(500, 500, "=")

### md:compare(gt, md:native(`mul(10, 50)`, \[10, 50\]), md:native(`mul(15, 50)`, \[15, 50\]))

No.

### md:eval(md:native(`mul(15, 50)`, \[15, 50\]), ?I4)

- md:eval(md:native(`mul(15, 50)`, \[15, 50\]), 750)

### md:all\_native(\[15, 50\])

Yes.

### md:order(500, 750, ?J4)

- md:order(500, 750, "\<")

### md:srl\_compare(500, 750, ?K4)

- md:srl\_compare(500, 750, "\<")

### md:compare(gt, md:native(`mul(15, 50)`, \[15, 50\]), md:native(`mul(10, 50)`, \[10, 50\]))

Yes.

### md:order(750, 500, ?L4)

- md:order(750, 500, "\>")

### md:srl\_compare(750, 500, ?M4)

- md:srl\_compare(750, 500, "\>")

### md:compare(gt, md:native(`mul(15, 50)`, \[15, 50\]), md:native(`mul(15, 50)`, \[15, 50\]))

No.

### md:order(750, 750, ?N4)

- md:order(750, 750, "=")

### md:srl\_compare(750, 750, ?O4)

- md:srl\_compare(750, 750, "=")

### total(?P4, ?Q4, ?R4, ?S4)

- total(class 2026, tutor, 74, 100)
- total(class 2026, workbook, 36, 100)
- total(equal mix, tutor, 50, 100)
- total(equal mix, workbook, 60, 100)

### md:number(74)

Yes.

### md:number(100)

Yes.

### md:compare(gt, md:native(`mul(74, 100)`, \[74, 100\]), md:native(`mul(74, 100)`, \[74, 100\]))

No.

### md:eval(md:native(`mul(74, 100)`, \[74, 100\]), ?T4)

- md:eval(md:native(`mul(74, 100)`, \[74, 100\]), 7400)

### md:all\_native(\[74, 100\])

Yes.

### md:order(7400, 7400, ?U4)

- md:order(7400, 7400, "=")

### md:srl\_compare(7400, 7400, ?V4)

- md:srl\_compare(7400, 7400, "=")

### md:number(36)

Yes.

### md:compare(gt, md:native(`mul(74, 100)`, \[74, 100\]), md:native(`mul(36, 100)`, \[36, 100\]))

Yes.

### md:eval(md:native(`mul(36, 100)`, \[36, 100\]), ?W4)

- md:eval(md:native(`mul(36, 100)`, \[36, 100\]), 3600)

### md:all\_native(\[36, 100\])

Yes.

### md:order(7400, 3600, ?X4)

- md:order(7400, 3600, "\>")

### md:srl\_compare(7400, 3600, ?Y4)

- md:srl\_compare(7400, 3600, "\>")

### md:compare(gt, md:native(`mul(36, 100)`, \[36, 100\]), md:native(`mul(74, 100)`, \[74, 100\]))

No.

### md:order(3600, 7400, ?Z4)

- md:order(3600, 7400, "\<")

### md:srl\_compare(3600, 7400, ?A5)

- md:srl\_compare(3600, 7400, "\<")

### md:compare(gt, md:native(`mul(36, 100)`, \[36, 100\]), md:native(`mul(36, 100)`, \[36, 100\]))

No.

### md:order(3600, 3600, ?B5)

- md:order(3600, 3600, "=")

### md:srl\_compare(3600, 3600, ?C5)

- md:srl\_compare(3600, 3600, "=")

### total(equal mix, ?D5, ?E5, ?F5)

- total(equal mix, tutor, 50, 100)
- total(equal mix, workbook, 60, 100)

### md:compare(gt, md:native(`mul(50, 100)`, \[50, 100\]), md:native(`mul(50, 100)`, \[50, 100\]))

No.

### md:eval(md:native(`mul(50, 100)`, \[50, 100\]), ?G5)

- md:eval(md:native(`mul(50, 100)`, \[50, 100\]), 5000)

### md:all\_native(\[50, 100\])

Yes.

### md:order(5000, 5000, ?H5)

- md:order(5000, 5000, "=")

### md:srl\_compare(5000, 5000, ?I5)

- md:srl\_compare(5000, 5000, "=")

### md:number(60)

Yes.

### md:compare(gt, md:native(`mul(50, 100)`, \[50, 100\]), md:native(`mul(60, 100)`, \[60, 100\]))

No.

### md:eval(md:native(`mul(60, 100)`, \[60, 100\]), ?J5)

- md:eval(md:native(`mul(60, 100)`, \[60, 100\]), 6000)

### md:all\_native(\[60, 100\])

Yes.

### md:order(5000, 6000, ?K5)

- md:order(5000, 6000, "\<")

### md:srl\_compare(5000, 6000, ?L5)

- md:srl\_compare(5000, 6000, "\<")

### md:compare(gt, md:native(`mul(60, 100)`, \[60, 100\]), md:native(`mul(50, 100)`, \[50, 100\]))

Yes.

### md:order(6000, 5000, ?M5)

- md:order(6000, 5000, "\>")

### md:srl\_compare(6000, 5000, ?N5)

- md:srl\_compare(6000, 5000, "\>")

### md:compare(gt, md:native(`mul(60, 100)`, \[60, 100\]), md:native(`mul(60, 100)`, \[60, 100\]))

No.

### md:order(6000, 6000, ?O5)

- md:order(6000, 6000, "=")

### md:srl\_compare(6000, 6000, ?P5)

- md:srl\_compare(6000, 6000, "=")

### question 4(?Q5, ?R5)

- question 4(the review, class 2026)

### overlooks(?S5, ?T5)

- overlooks(the review, class 2026)

### reversal(class 2026, tutor, ?U5)

- reversal(class 2026, tutor, workbook)

### leads(?V5, ?W5, everybody)

- leads(class 2026, tutor, everybody)
- leads(equal mix, workbook, everybody)

### leads(class 2026, ?X5, ahead)

- leads(class 2026, workbook, ahead)

### leads(class 2026, workbook, behind)

Yes.

### leads(equal mix, ?X5, ahead)

- leads(equal mix, workbook, ahead)

### leads(equal mix, workbook, behind)

Yes.

### check 1 holds(?Y5, ?Z5, ?A6)

- check 1 holds(class 2026, workbook, ahead)
- check 1 holds(class 2026, workbook, behind)
- check 1 holds(equal mix, workbook, ahead)
- check 1 holds(equal mix, workbook, behind)
- check 1 holds(class 2026, tutor, everybody)
- check 1 holds(equal mix, workbook, everybody)

### md:count(\[workbook\], ?B6)

- md:count(\[workbook\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?C6)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?D6)

- md:srl\_compare(1, 1, "=")

### leads(class 2026, ?E6, behind)

- leads(class 2026, workbook, behind)

### leads(equal mix, ?E6, behind)

- leads(equal mix, workbook, behind)

### leads(class 2026, ?E6, everybody)

- leads(class 2026, tutor, everybody)

### md:count(\[tutor\], ?B6)

- md:count(\[tutor\], 1)

### leads(equal mix, ?E6, everybody)

- leads(equal mix, workbook, everybody)

### check 1 fails(?F6, ?G6, ?H6)

No answers.

### check 1 holds(class 2026, workbook, ahead)

Yes.

### check 1 holds(class 2026, workbook, behind)

Yes.

### check 1 holds(equal mix, workbook, ahead)

Yes.

### check 1 holds(equal mix, workbook, behind)

Yes.

### check 1 holds(class 2026, tutor, everybody)

Yes.

### check 1 holds(equal mix, workbook, everybody)

Yes.

### check 2 holds(?I6, ?J6, ?K6, ?L6)

- check 2 holds(class 2026, tutor, 74, 100)
- check 2 holds(class 2026, workbook, 36, 100)
- check 2 holds(equal mix, tutor, 50, 100)
- check 2 holds(equal mix, workbook, 60, 100)

### md:ordered(74)

Yes.

### md:ordered(100)

Yes.

### md:compare(lt, 74, 100)

Yes.

### md:order(74, 100, ?M6)

- md:order(74, 100, "\<")

### md:srl\_compare(74, 100, ?N6)

- md:srl\_compare(74, 100, "\<")

### md:ordered(36)

Yes.

### md:compare(lt, 36, 100)

Yes.

### md:order(36, 100, ?O6)

- md:order(36, 100, "\<")

### md:srl\_compare(36, 100, ?P6)

- md:srl\_compare(36, 100, "\<")

### md:ordered(50)

Yes.

### md:compare(lt, 50, 100)

Yes.

### md:order(50, 100, ?Q6)

- md:order(50, 100, "\<")

### md:srl\_compare(50, 100, ?R6)

- md:srl\_compare(50, 100, "\<")

### md:ordered(60)

Yes.

### md:compare(lt, 60, 100)

Yes.

### md:order(60, 100, ?S6)

- md:order(60, 100, "\<")

### md:srl\_compare(60, 100, ?T6)

- md:srl\_compare(60, 100, "\<")

### check 2 fails(?U6, ?V6, ?W6, ?X6)

No answers.

### check 2 holds(class 2026, tutor, 74, 100)

Yes.

### check 2 holds(class 2026, workbook, 36, 100)

Yes.

### check 2 holds(equal mix, tutor, 50, 100)

Yes.

### check 2 holds(equal mix, workbook, 60, 100)

Yes.

### check 3 holds(?Y6, ?Z6)

- check 3 holds(the review, class 2026)

### leads(class 2026, tutor, everybody)

Yes.

### leads(class 2026, workbook, ?A7)

- leads(class 2026, workbook, ahead)
- leads(class 2026, workbook, behind)

### md:count(\[ahead, behind\], ?B7)

- md:count(\[ahead, behind\], 2)

### md:compare(eq, 2, 2)

Yes.

### md:order(2, 2, ?C7)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?D7)

- md:srl\_compare(2, 2, "=")

### check 3 fails(?E7, ?F7)

No answers.

### check 3 holds(the review, class 2026)

Yes.

### total(class 2026, tutor, 74, 100)

Yes.

### total(class 2026, workbook, 36, 100)

Yes.

### leads(class 2026, workbook, ahead)

Yes.

### leads(equal mix, workbook, everybody)

Yes.

### sources(the review, 3, 1)

Yes.

### overlooks(the review, class 2026)

Yes.

### reversal(equal mix, workbook, workbook)

No.

### md:added(\[15, 45\], 0, none, 60)

Yes.

### md:added(\[45\], 15, none, 60)

Yes.

### md:added("\[\]", 60, none, 60)

Yes.

### md:added(\[50, 50\], 0, none, 100)

Yes.

### md:added(\[50\], 50, none, 100)

Yes.

### md:added("\[\]", 100, none, 100)

Yes.

### md:added(\[10, 40\], 0, none, 50)

Yes.

### md:added(\[40\], 10, none, 50)

Yes.

### md:added("\[\]", 50, none, 50)

Yes.

### md:added(\[9, 27\], 0, none, 36)

Yes.

### md:added(\[27\], 9, none, 36)

Yes.

### md:added("\[\]", 36, none, 36)

Yes.

### md:added(\[10, 90\], 0, none, 100)

Yes.

### md:added(\[90\], 10, none, 100)

Yes.

### md:added(\[2, 72\], 0, none, 74)

Yes.

### md:added(\[72\], 2, none, 74)

Yes.

### md:added("\[\]", 74, none, 74)

Yes.
