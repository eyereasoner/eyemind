# Proof in Logic Markdown

## Answers

### voucher(?who, ?voucher, ?total)

- voucher(Ada, some voucher(Ada, 15), 15)

## Check results

### voucher(?who, ?voucher, ?total)

- [x] voucher(Ada, some voucher(Ada, 15), 15)

### earns(?who, ?total)

- [x] earns(Ada, 15)

## Steps

### question 1(Ada, some voucher(Ada, 15), 15)

Clause 10, line 45:

?who = Ada, ?voucher = some voucher(Ada, 15), ?total = 15

- voucher(Ada, some voucher(Ada, 15), 15)

### voucher(Ada, some voucher(Ada, 15), 15)

Clause 9, line 38:

?who = Ada, ?total = 15, ?voucher = some voucher(Ada, 15)

- earns(Ada, 15)

### earns(Ada, 15)

Clause 8, line 31:

?who = Ada, ?total = 15, ?least = 10

- spent(Ada, 15)
- least(10)
- ?total must be a number or a date
- ?least must be a number or a date
- 15 \>= 10
- not blocked(Ada)

### spent(Ada, 15)

Clause 7, line 26:

?who = Ada, ?price = ?A, ?what = ?B, `List0` = \[3, 12\], ?total = 15

- customer(Ada)
- every ?A for bought(Ada, ?B, ?A), ?price must be a number: \[3, 12\]
- 15 = sum(\[3, 12\])

### customer(Ada)

Clause 6, line 22:

?who = Ada, ?what = book, ?price = 12

- bought(Ada, book, 12)

### 15 = sum(\[3, 12\])

Clause 196:

`L` = \[3, 12\], `N` = 15

- md:added(\[3, 12\], 0, none, 15)

### spent(Bea, 7)

Clause 7, line 26:

?who = Bea, ?price = ?A, ?what = ?B, `List0` = \[7\], ?total = 7

- customer(Bea)
- every ?A for bought(Bea, ?B, ?A), ?price must be a number: \[7\]
- 7 = sum(\[7\])

### customer(Bea)

Clause 6, line 22:

?who = Bea, ?what = map, ?price = 7

- bought(Bea, map, 7)

### 7 = sum(\[7\])

Clause 196:

`L` = \[7\], `N` = 7

- md:added(\[7\], 0, none, 7)

### check 1 holds(Ada, some voucher(Ada, 15), 15)

Clause 12, line 51:

?who = Ada, ?voucher = some voucher(Ada, 15), ?total = 15, ?any = ?C, ?amount = ?D, `List0` = \[\[some voucher(Ada, 15), 15\]\], `Total0` = 1, ?price = ?E, ?what = ?F, `List1` = \[3, 12\], `Total1` = 15

- voucher(Ada, some voucher(Ada, 15), 15)
- every \[?C, ?D\] for voucher(Ada, ?C, ?D): \[\[some voucher(Ada, 15), 15\]\]
- 1 = count(\[\[some voucher(Ada, 15), 15\]\])
- 1 = 1
- every ?E for bought(Ada, ?F, ?E), ?price must be a number: \[3, 12\]
- 15 = sum(\[3, 12\])
- ?total must be a number
- 15 = 15
- 15 \>= 10

### check 2 holds(Ada, 15)

Clause 16, line 57:

?who = Ada, ?total = 15, `List0` = "\[\]", `Total0` = 0

- earns(Ada, 15)
- every "\[\]" for blocked(Ada): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?G, ?H, ?I)

- question 1(Ada, some voucher(Ada, 15), 15)

### voucher(?G, ?H, ?I)

- voucher(Ada, some voucher(Ada, 15), 15)

### earns(?G, ?H)

- earns(Ada, 15)

### spent(?G, ?H)

- spent(Ada, 15)
- spent(Bea, 7)

### customer(?G)

- customer(Ada)
- customer(Bea)

### check 1 holds(?G, ?H, ?I)

- check 1 holds(Ada, some voucher(Ada, 15), 15)

### check 1 fails(?G, ?H, ?I)

No answers.

### check 2 holds(?G, ?H)

- check 2 holds(Ada, 15)

### check 2 fails(?G, ?H)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(Ada, some voucher(Ada, 15), 15)

### voucher(?D, ?E, ?F)

- voucher(Ada, some voucher(Ada, 15), 15)

### earns(?G, ?H)

- earns(Ada, 15)

### spent(?I, ?J)

- spent(Ada, 15)
- spent(Bea, 7)

### md:ordered(15)

Yes.

### md:number(15)

Yes.

### md:ordered(10)

Yes.

### md:number(10)

Yes.

### md:compare(ge, 15, 10)

Yes.

### md:order(15, 10, ?K)

- md:order(15, 10, "\>")

### md:srl\_compare(15, 10, ?L)

- md:srl\_compare(15, 10, "\>")

### md:ordered(7)

Yes.

### md:number(7)

Yes.

### md:compare(ge, 7, 10)

No.

### md:order(7, 10, ?M)

- md:order(7, 10, "\<")

### md:srl\_compare(7, 10, ?N)

- md:srl\_compare(7, 10, "\<")

### customer(?O)

- customer(Ada)
- customer(Bea)

### md:number(12)

Yes.

### md:number(3)

Yes.

### md:sum(\[3, 12\], ?P)

- md:sum(\[3, 12\], 15)

### md:sum(\[7\], ?P)

- md:sum(\[7\], 7)

### md:added(\[7\], 0, none, ?Q)

- md:added(\[7\], 0, none, 7)

### md:run(sum, \[7\], ?R, ?S)

No answers.

### md:exactly(0, 7, ?T)

- md:exactly(0, 7, 7)

### md:added("\[\]", 7, none, ?U)

- md:added("\[\]", 7, none, 7)

### md:added(\[3, 12\], 0, none, ?V)

- md:added(\[3, 12\], 0, none, 15)

### md:run(sum, \[3, 12\], ?W, ?X)

No answers.

### md:exactly(0, 3, ?Y)

- md:exactly(0, 3, 3)

### md:added(\[12\], 3, none, ?Z)

- md:added(\[12\], 3, none, 15)

### md:run(sum, \[12\], ?A1, ?B1)

No answers.

### md:exactly(3, 12, ?C1)

- md:exactly(3, 12, 15)

### md:added("\[\]", 15, none, ?D1)

- md:added("\[\]", 15, none, 15)

### check 1 holds(?E1, ?F1, ?G1)

- check 1 holds(Ada, some voucher(Ada, 15), 15)

### voucher(Ada, ?H1, ?I1)

- voucher(Ada, some voucher(Ada, 15), 15)

### md:count(\[\[some voucher(Ada, 15), 15\]\], ?J1)

- md:count(\[\[some voucher(Ada, 15), 15\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?K1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?L1)

- md:srl\_compare(1, 1, "=")

### md:compare(eq, 15, 15)

Yes.

### md:order(15, 15, ?M1)

- md:order(15, 15, "=")

### md:srl\_compare(15, 15, ?N1)

- md:srl\_compare(15, 15, "=")

### check 1 fails(?O1, ?P1, ?Q1)

No answers.

### check 1 holds(Ada, some voucher(Ada, 15), 15)

Yes.

### check 2 holds(?R1, ?S1)

- check 2 holds(Ada, 15)

### md:count("\[\]", ?T1)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?U1)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?V1)

- md:srl\_compare(0, 0, "=")

### check 2 fails(?W1, ?X1)

No answers.

### check 2 holds(Ada, 15)

Yes.

### earns(Ada, 15)

Yes.

### earns(Bea, 7)

No.

### md:added(\[7\], 0, none, 7)

Yes.

### md:added("\[\]", 7, none, 7)

Yes.

### md:added(\[3, 12\], 0, none, 15)

Yes.

### md:added(\[12\], 3, none, 15)

Yes.

### md:added("\[\]", 15, none, 15)

Yes.
