# Proof in Logic Markdown

## Answers

### after(?account, ?n, ?amount)

- after(account, 0, 100)
- after(account, 1, 125)
- after(account, 2, 85)
- after(account, 3, 65)

### final(?account, ?amount)

- final(account, 65)

## Check results

### final(?account, ?amount)

- [x] final(account, 65)

## Steps

### question 1(account, 0, 100)

Clause 10, line 58:

?account = account, ?n = 0, ?amount = 100

- after(account, 0, 100)

### after(account, 0, 100)

Clause 7, line 41:

?account = account, ?n = 0, ?amount = 100, ?rest = \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\]

- balance(account, 0, 100, \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])

### balance(account, 0, 100, \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])

Clause 4, line 18:

?account = account, ?amount = 100, ?log = \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\]

- opening(account, 100)
- log(account, \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])

### question 1(account, 1, 125)

Clause 10, line 58:

?account = account, ?n = 1, ?amount = 125

- after(account, 1, 125)

### after(account, 1, 125)

Clause 7, line 41:

?account = account, ?n = 1, ?amount = 125, ?rest = \[\[withdrawal, 40\], \[withdrawal, 20\]\]

- balance(account, 1, 125, \[\[withdrawal, 40\], \[withdrawal, 20\]\])

### balance(account, 1, 125, \[\[withdrawal, 40\], \[withdrawal, 20\]\])

Clause 5, line 25:

?account = account, ?n = 0, ?old = 100, ?amount = 25, ?rest = \[\[withdrawal, 40\], \[withdrawal, 20\]\], ?most = 100, ?next = 1, ?new = 125

- balance(account, 0, 100, \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 100
- ?old must be a number
- ?amount must be a number
- 125 = 100 + 25

### question 1(account, 2, 85)

Clause 10, line 58:

?account = account, ?n = 2, ?amount = 85

- after(account, 2, 85)

### after(account, 2, 85)

Clause 7, line 41:

?account = account, ?n = 2, ?amount = 85, ?rest = \[\[withdrawal, 20\]\]

- balance(account, 2, 85, \[\[withdrawal, 20\]\])

### balance(account, 2, 85, \[\[withdrawal, 20\]\])

Clause 6, line 33:

?account = account, ?n = 1, ?old = 125, ?amount = 40, ?rest = \[\[withdrawal, 20\]\], ?most = 100, ?next = 2, ?new = 85

- balance(account, 1, 125, \[\[withdrawal, 40\], \[withdrawal, 20\]\])
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 100
- ?old must be a number
- ?amount must be a number
- 85 = 125 - 40

### question 1(account, 3, 65)

Clause 10, line 58:

?account = account, ?n = 3, ?amount = 65

- after(account, 3, 65)

### after(account, 3, 65)

Clause 7, line 41:

?account = account, ?n = 3, ?amount = 65, ?rest = "\[\]"

- balance(account, 3, 65, "\[\]")

### balance(account, 3, 65, "\[\]")

Clause 6, line 33:

?account = account, ?n = 2, ?old = 85, ?amount = 20, ?rest = "\[\]", ?most = 100, ?next = 3, ?new = 65

- balance(account, 2, 85, \[\[withdrawal, 20\]\])
- most(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 100
- ?old must be a number
- ?amount must be a number
- 65 = 85 - 20

### question 2(account, 65)

Clause 12, line 59:

?account = account, ?amount = 65

- final(account, 65)

### final(account, 65)

Clause 8, line 45:

?account = account, ?n = 3, ?amount = 65

- balance(account, 3, 65, "\[\]")

### check 1 holds(account, 65)

Clause 14, line 65:

?account = account, ?amount = 65, ?opening = 100, ?in = ?A, `List0` = \[25\], `Total0` = 25, ?out = ?B, `List1` = \[20, 40\], `Total1` = 60

- final(account, 65)
- opening(account, 100)
- every ?A for event(account, deposit, ?A), ?in must be a number: \[25\]
- 25 = sum(\[25\])
- every ?B for event(account, withdrawal, ?B), ?out must be a number: \[20, 40\]
- 60 = sum(\[20, 40\])
- ?opening must be a number
- ?amount must be a number
- 100 + 25 - 60 = 65

### 25 = sum(\[25\])

Clause 195:

`L` = \[25\], `N` = 25

- md:added(\[25\], 0, none, 25)

### 60 = sum(\[20, 40\])

Clause 195:

`L` = \[20, 40\], `N` = 60

- md:added(\[20, 40\], 0, none, 60)

### event(account, deposit, 25)

Clause 9, line 51:

?account = account, ?events = \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\], ?kind = deposit, ?amount = 25

- log(account, \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])
- \[deposit, 25\] in \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\]

### event(account, withdrawal, 40)

Clause 9, line 51:

?account = account, ?events = \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\], ?kind = withdrawal, ?amount = 40

- log(account, \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])
- \[withdrawal, 40\] in \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\]

### event(account, withdrawal, 20)

Clause 9, line 51:

?account = account, ?events = \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\], ?kind = withdrawal, ?amount = 20

- log(account, \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])
- \[withdrawal, 20\] in \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\]

## Derived facts

### question 1(?C, ?D, ?E)

- question 1(account, 0, 100)
- question 1(account, 1, 125)
- question 1(account, 2, 85)
- question 1(account, 3, 65)

### after(?C, ?D, ?E)

- after(account, 0, 100)
- after(account, 1, 125)
- after(account, 2, 85)
- after(account, 3, 65)

### balance(?C, ?D, ?E, ?F)

- balance(account, 0, 100, \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])
- balance(account, 1, 125, \[\[withdrawal, 40\], \[withdrawal, 20\]\])
- balance(account, 2, 85, \[\[withdrawal, 20\]\])
- balance(account, 3, 65, "\[\]")

### question 2(?C, ?D)

- question 2(account, 65)

### final(?C, ?D)

- final(account, 65)

### check 1 holds(?C, ?D)

- check 1 holds(account, 65)

### event(?C, ?D, ?E)

- event(account, deposit, 25)
- event(account, withdrawal, 40)
- event(account, withdrawal, 20)

### check 1 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(account, 0, 100)
- question 1(account, 1, 125)
- question 1(account, 2, 85)
- question 1(account, 3, 65)

### after(?D, ?E, ?F)

- after(account, 0, 100)
- after(account, 1, 125)
- after(account, 2, 85)
- after(account, 3, 65)

### balance(?G, ?H, ?I, ?J)

- balance(account, 0, 100, \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])
- balance(account, 1, 125, \[\[withdrawal, 40\], \[withdrawal, 20\]\])
- balance(account, 2, 85, \[\[withdrawal, 20\]\])
- balance(account, 3, 65, "\[\]")

### balance(?K, ?L, ?M, `[['deposit', N], ...O]`)

- balance(account, 0, 100, \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])

### md:number(0)

Yes.

### md:is(?P, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?Q)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(100)

Yes.

### md:number(100)

Yes.

### md:compare(le, 1, 100)

Yes.

### md:order(1, 100, ?R)

- md:order(1, 100, "\<")

### md:srl\_compare(1, 100, ?S)

- md:srl\_compare(1, 100, "\<")

### md:number(25)

Yes.

### md:is(?T, md:native(`add(100, 25)`, \[100, 25\]))

- md:is(125, md:native(`add(100, 25)`, \[100, 25\]))

### md:eval(md:native(`add(100, 25)`, \[100, 25\]), ?U)

- md:eval(md:native(`add(100, 25)`, \[100, 25\]), 125)

### md:all\_native(\[100, 25\])

Yes.

### md:all\_native("\[\]")

Yes.

### balance(?V, ?W, ?X, `[['withdrawal', Y], ...Z]`)

- balance(account, 1, 125, \[\[withdrawal, 40\], \[withdrawal, 20\]\])
- balance(account, 2, 85, \[\[withdrawal, 20\]\])

### md:number(1)

Yes.

### md:is(?A1, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?B1)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 100)

Yes.

### md:order(2, 100, ?C1)

- md:order(2, 100, "\<")

### md:srl\_compare(2, 100, ?D1)

- md:srl\_compare(2, 100, "\<")

### md:number(125)

Yes.

### md:number(40)

Yes.

### md:is(?E1, md:native(`sub(125, 40)`, \[125, 40\]))

- md:is(85, md:native(`sub(125, 40)`, \[125, 40\]))

### md:eval(md:native(`sub(125, 40)`, \[125, 40\]), ?F1)

- md:eval(md:native(`sub(125, 40)`, \[125, 40\]), 85)

### md:all\_native(\[125, 40\])

Yes.

### md:number(2)

Yes.

### md:is(?A1, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?G1)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 100)

Yes.

### md:order(3, 100, ?H1)

- md:order(3, 100, "\<")

### md:srl\_compare(3, 100, ?I1)

- md:srl\_compare(3, 100, "\<")

### md:number(85)

Yes.

### md:number(20)

Yes.

### md:is(?E1, md:native(`sub(85, 20)`, \[85, 20\]))

- md:is(65, md:native(`sub(85, 20)`, \[85, 20\]))

### md:eval(md:native(`sub(85, 20)`, \[85, 20\]), ?J1)

- md:eval(md:native(`sub(85, 20)`, \[85, 20\]), 65)

### md:all\_native(\[85, 20\])

Yes.

### question 2(?K1, ?L1)

- question 2(account, 65)

### final(?M1, ?N1)

- final(account, 65)

### balance(?O1, ?P1, ?Q1, "\[\]")

- balance(account, 3, 65, "\[\]")

### check 1 holds(?R1, ?S1)

- check 1 holds(account, 65)

### event(account, deposit, ?T1)

- event(account, deposit, 25)

### md:sum(\[25\], ?U1)

- md:sum(\[25\], 25)

### event(account, withdrawal, ?V1)

- event(account, withdrawal, 40)
- event(account, withdrawal, 20)

### md:sum(\[20, 40\], ?W1)

- md:sum(\[20, 40\], 60)

### md:number(65)

Yes.

### md:compare(eq, md:native(`sub(add(100, 25), 60)`, \[100, 25, 60\]), 65)

Yes.

### md:eval(md:native(`sub(add(100, 25), 60)`, \[100, 25, 60\]), ?X1)

- md:eval(md:native(`sub(add(100, 25), 60)`, \[100, 25, 60\]), 65)

### md:all\_native(\[100, 25, 60\])

Yes.

### md:all\_native(\[60\])

Yes.

### md:order(65, 65, ?Y1)

- md:order(65, 65, "=")

### md:srl\_compare(65, 65, ?Z1)

- md:srl\_compare(65, 65, "=")

### md:added(\[20, 40\], 0, none, ?A2)

- md:added(\[20, 40\], 0, none, 60)

### md:run(sum, \[20, 40\], ?B2, ?C2)

No answers.

### md:exactly(0, 20, ?D2)

- md:exactly(0, 20, 20)

### md:added(\[40\], 20, none, ?E2)

- md:added(\[40\], 20, none, 60)

### md:run(sum, \[40\], ?F2, ?G2)

No answers.

### md:exactly(20, 40, ?H2)

- md:exactly(20, 40, 60)

### md:added("\[\]", 60, none, ?I2)

- md:added("\[\]", 60, none, 60)

### md:added(\[25\], 0, none, ?J2)

- md:added(\[25\], 0, none, 25)

### md:run(sum, \[25\], ?K2, ?L2)

No answers.

### md:exactly(0, 25, ?M2)

- md:exactly(0, 25, 25)

### md:added("\[\]", 25, none, ?N2)

- md:added("\[\]", 25, none, 25)

### md:in(\[?O2, ?P2\], \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])

- md:in(\[deposit, 25\], \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])
- md:in(\[withdrawal, 40\], \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])
- md:in(\[withdrawal, 20\], \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])

### md:list(\[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])

Yes.

### md:member(\[?Q2, ?R2\], \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])

- md:member(\[deposit, 25\], \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])
- md:member(\[withdrawal, 40\], \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])
- md:member(\[withdrawal, 20\], \[\[deposit, 25\], \[withdrawal, 40\], \[withdrawal, 20\]\])

### md:member(\[?S2, ?T2\], \[\[withdrawal, 40\], \[withdrawal, 20\]\])

- md:member(\[withdrawal, 40\], \[\[withdrawal, 40\], \[withdrawal, 20\]\])
- md:member(\[withdrawal, 20\], \[\[withdrawal, 40\], \[withdrawal, 20\]\])

### md:member(\[?U2, ?V2\], \[\[withdrawal, 20\]\])

- md:member(\[withdrawal, 20\], \[\[withdrawal, 20\]\])

### md:member(\[?W2, ?X2\], "\[\]")

No answers.

### check 1 fails(?Y2, ?Z2)

No answers.

### check 1 holds(account, 65)

Yes.

### after(account, 1, 125)

Yes.

### after(account, 2, 85)

Yes.

### final(account, 65)

Yes.

### final(account, 100)

No.

### md:added(\[20, 40\], 0, none, 60)

Yes.

### md:added(\[40\], 20, none, 60)

Yes.

### md:added("\[\]", 60, none, 60)

Yes.

### md:added(\[25\], 0, none, 25)

Yes.

### md:added("\[\]", 25, none, 25)

Yes.
