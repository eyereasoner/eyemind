# Proof in Logic Markdown

## Answers

### mayBorrow(?member, ?more)

- mayBorrow(Noor, 2)
- mayBorrow(Ben, 3)

### atLimit(?member)

- atLimit(Sam)

### toolsOut(?number)

- toolsOut(4)

## Check results

### mayBorrow(?member, ?more)

- [x] mayBorrow(Noor, 2)
- [x] mayBorrow(Ben, 3)

### atLimit(?member)

- [x] atLimit(Sam)

### toolsOut(?number)

- [x] toolsOut(4)

## Steps

### question 1(Noor, 2)

Clause 13, line 55:

?member = Noor, ?more = 2

- mayBorrow(Noor, 2)

### mayBorrow(Noor, 2)

Clause 10, line 35:

?member = Noor, ?number = 1, ?limit = 3, ?more = 2

- loans(Noor, 1)
- limit(3)
- ?limit must be a number
- ?number must be a number
- 2 = 3 - 1
- 2 \> 0

### loans(Noor, 1)

Clause 9, line 30:

?member = Noor, ?tool = ?A, `List0` = \[sander\], ?number = 1

- member(Noor)
- every ?A for loan(Noor, ?A): \[sander\]
- 1 = count(\[sander\])

### question 1(Ben, 3)

Clause 13, line 55:

?member = Ben, ?more = 3

- mayBorrow(Ben, 3)

### mayBorrow(Ben, 3)

Clause 10, line 35:

?member = Ben, ?number = 0, ?limit = 3, ?more = 3

- loans(Ben, 0)
- limit(3)
- ?limit must be a number
- ?number must be a number
- 3 = 3 - 0
- 3 \> 0

### loans(Ben, 0)

Clause 9, line 30:

?member = Ben, ?tool = ?A, `List0` = "\[\]", ?number = 0

- member(Ben)
- every ?A for loan(Ben, ?A): \[\]
- 0 = count(\[\])

### loans(Sam, 3)

Clause 9, line 30:

?member = Sam, ?tool = ?A, `List0` = \[drill, ladder, saw\], ?number = 3

- member(Sam)
- every ?A for loan(Sam, ?A): \[drill, ladder, saw\]
- 3 = count(\[drill, ladder, saw\])

### question 2(Sam)

Clause 15, line 56:

?member = Sam

- atLimit(Sam)

### atLimit(Sam)

Clause 11, line 42:

?member = Sam, ?number = 3

- loans(Sam, 3)
- limit(3)

### question 3(4)

Clause 17, line 57:

?number = 4

- toolsOut(4)

### toolsOut(4)

Clause 12, line 49:

?member = ?B, ?tool = ?C, `List0` = \[\[Noor, sander\], \[Sam, drill\], \[Sam, ladder\], \[Sam, saw\]\], ?number = 4

- every \[?B, ?C\] for loan(?B, ?C): \[\[Noor, sander\], \[Sam, drill\], \[Sam, ladder\], \[Sam, saw\]\]
- 4 = count(\[\[Noor, sander\], \[Sam, drill\], \[Sam, ladder\], \[Sam, saw\]\])

### check 1 holds(Noor, 2)

Clause 19, line 63:

?member = Noor, ?more = 2, ?limit = 3, ?tool = ?D, `List0` = \[sander\], `Total0` = 1

- mayBorrow(Noor, 2)
- limit(3)
- every ?D for loan(Noor, ?D): \[sander\]
- 1 = count(\[sander\])
- ?more must be a number
- ?limit must be a number
- 2 + 1 = 3
- 2 \>= 1

### check 1 holds(Ben, 3)

Clause 19, line 63:

?member = Ben, ?more = 3, ?limit = 3, ?tool = ?D, `List0` = "\[\]", `Total0` = 0

- mayBorrow(Ben, 3)
- limit(3)
- every ?D for loan(Ben, ?D): \[\]
- 0 = count(\[\])
- ?more must be a number
- ?limit must be a number
- 3 + 0 = 3
- 3 \>= 1

### check 2 holds(Sam)

Clause 23, line 71:

?member = Sam, ?limit = 3, ?tool = ?E, `List0` = \[drill, ladder, saw\], `Total0` = 3

- atLimit(Sam)
- limit(3)
- every ?E for loan(Sam, ?E): \[drill, ladder, saw\]
- 3 = count(\[drill, ladder, saw\])
- ?limit must be a number
- 3 = 3

### check 3 holds(4)

Clause 27, line 79:

?number = 4, ?own = ?F, ?member = ?G, `List0` = \[0, 1, 3\], `Total0` = 4

- toolsOut(4)
- every ?F for loans(?G, ?F), ?own must be a number: \[0, 1, 3\]
- 4 = sum(\[0, 1, 3\])
- ?number must be a number
- 4 = 4

### 4 = sum(\[0, 1, 3\])

Clause 209:

`L` = \[0, 1, 3\], `N` = 4

- md:added(\[0, 1, 3\], 0, none, 4)

## Derived facts

### question 1(?H, ?I)

- question 1(Noor, 2)
- question 1(Ben, 3)

### mayBorrow(?H, ?I)

- mayBorrow(Noor, 2)
- mayBorrow(Ben, 3)

### loans(?H, ?I)

- loans(Sam, 3)
- loans(Noor, 1)
- loans(Ben, 0)

### question 2(?H)

- question 2(Sam)

### atLimit(?H)

- atLimit(Sam)

### question 3(?H)

- question 3(4)

### toolsOut(?H)

- toolsOut(4)

### check 1 holds(?H, ?I)

- check 1 holds(Noor, 2)
- check 1 holds(Ben, 3)

### check 1 fails(?H, ?I)

No answers.

### check 2 holds(?H)

- check 2 holds(Sam)

### check 2 fails(?H)

No answers.

### check 3 holds(?H)

- check 3 holds(4)

### check 3 fails(?H)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Noor, 2)
- question 1(Ben, 3)

### mayBorrow(?C, ?D)

- mayBorrow(Noor, 2)
- mayBorrow(Ben, 3)

### loans(?E, ?F)

- loans(Sam, 3)
- loans(Noor, 1)
- loans(Ben, 0)

### md:number(3)

Yes.

### md:is(?G, md:native(`sub(3, 3)`, \[3, 3\]))

- md:is(0, md:native(`sub(3, 3)`, \[3, 3\]))

### md:eval(md:native(`sub(3, 3)`, \[3, 3\]), ?H)

- md:eval(md:native(`sub(3, 3)`, \[3, 3\]), 0)

### md:all\_native(\[3, 3\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:compare(gt, 0, 0)

No.

### md:order(0, 0, ?I)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?J)

- md:srl\_compare(0, 0, "=")

### md:number(1)

Yes.

### md:is(?G, md:native(`sub(3, 1)`, \[3, 1\]))

- md:is(2, md:native(`sub(3, 1)`, \[3, 1\]))

### md:eval(md:native(`sub(3, 1)`, \[3, 1\]), ?K)

- md:eval(md:native(`sub(3, 1)`, \[3, 1\]), 2)

### md:all\_native(\[3, 1\])

Yes.

### md:compare(gt, 2, 0)

Yes.

### md:order(2, 0, ?L)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?M)

- md:srl\_compare(2, 0, "\>")

### md:number(0)

Yes.

### md:is(?G, md:native(`sub(3, 0)`, \[3, 0\]))

- md:is(3, md:native(`sub(3, 0)`, \[3, 0\]))

### md:eval(md:native(`sub(3, 0)`, \[3, 0\]), ?N)

- md:eval(md:native(`sub(3, 0)`, \[3, 0\]), 3)

### md:all\_native(\[3, 0\])

Yes.

### md:compare(gt, 3, 0)

Yes.

### md:order(3, 0, ?O)

- md:order(3, 0, "\>")

### md:srl\_compare(3, 0, ?P)

- md:srl\_compare(3, 0, "\>")

### md:count(\[drill, ladder, saw\], ?Q)

- md:count(\[drill, ladder, saw\], 3)

### md:count(\[sander\], ?Q)

- md:count(\[sander\], 1)

### md:count("\[\]", ?Q)

- md:count("\[\]", 0)

### question 2(?R)

- question 2(Sam)

### atLimit(?S)

- atLimit(Sam)

### question 3(?T)

- question 3(4)

### toolsOut(?U)

- toolsOut(4)

### md:count(\[\[Noor, sander\], \[Sam, drill\], \[Sam, ladder\], \[Sam, saw\]\], ?V)

- md:count(\[\[Noor, sander\], \[Sam, drill\], \[Sam, ladder\], \[Sam, saw\]\], 4)

### check 1 holds(?W, ?X)

- check 1 holds(Noor, 2)
- check 1 holds(Ben, 3)

### md:number(2)

Yes.

### md:compare(eq, md:native(`add(2, 1)`, \[2, 1\]), 3)

Yes.

### md:eval(md:native(`add(2, 1)`, \[2, 1\]), ?Y)

- md:eval(md:native(`add(2, 1)`, \[2, 1\]), 3)

### md:all\_native(\[2, 1\])

Yes.

### md:order(3, 3, ?Z)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?A1)

- md:srl\_compare(3, 3, "=")

### md:compare(ge, 2, 1)

Yes.

### md:order(2, 1, ?B1)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?C1)

- md:srl\_compare(2, 1, "\>")

### md:compare(eq, md:native(`add(3, 0)`, \[3, 0\]), 3)

Yes.

### md:eval(md:native(`add(3, 0)`, \[3, 0\]), ?D1)

- md:eval(md:native(`add(3, 0)`, \[3, 0\]), 3)

### md:compare(ge, 3, 1)

Yes.

### md:order(3, 1, ?E1)

- md:order(3, 1, "\>")

### md:srl\_compare(3, 1, ?F1)

- md:srl\_compare(3, 1, "\>")

### check 1 fails(?G1, ?H1)

No answers.

### check 1 holds(Noor, 2)

Yes.

### check 1 holds(Ben, 3)

Yes.

### check 2 holds(?I1)

- check 2 holds(Sam)

### md:compare(eq, 3, 3)

Yes.

### check 2 fails(?J1)

No answers.

### check 2 holds(Sam)

Yes.

### check 3 holds(?K1)

- check 3 holds(4)

### md:sum(\[0, 1, 3\], ?L1)

- md:sum(\[0, 1, 3\], 4)

### md:number(4)

Yes.

### md:compare(eq, 4, 4)

Yes.

### md:order(4, 4, ?M1)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?N1)

- md:srl\_compare(4, 4, "=")

### md:added(\[0, 1, 3\], 0, none, ?O1)

- md:added(\[0, 1, 3\], 0, none, 4)

### md:run(sum, \[0, 1, 3\], ?P1, ?Q1)

No answers.

### md:exactly(0, 0, ?R1)

- md:exactly(0, 0, 0)

### md:added(\[1, 3\], 0, none, ?S1)

- md:added(\[1, 3\], 0, none, 4)

### md:run(sum, \[1, 3\], ?T1, ?U1)

No answers.

### md:exactly(0, 1, ?V1)

- md:exactly(0, 1, 1)

### md:added(\[3\], 1, none, ?W1)

- md:added(\[3\], 1, none, 4)

### md:run(sum, \[3\], ?X1, ?Y1)

No answers.

### md:exactly(1, 3, ?Z1)

- md:exactly(1, 3, 4)

### md:added("\[\]", 4, none, ?A2)

- md:added("\[\]", 4, none, 4)

### check 3 fails(?B2)

No answers.

### check 3 holds(4)

Yes.

### mayBorrow(Ben, 3)

Yes.

### mayBorrow(Noor, 2)

Yes.

### atLimit(Sam)

Yes.

### toolsOut(4)

Yes.

### md:added(\[0, 1, 3\], 0, none, 4)

Yes.

### md:added(\[1, 3\], 0, none, 4)

Yes.

### md:added(\[3\], 1, none, 4)

Yes.

### md:added("\[\]", 4, none, 4)

Yes.
