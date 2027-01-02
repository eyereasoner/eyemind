# Proof in Logic Markdown

## Answers

### route(Paris, ?to, ?minutes)

- route(Paris, Brussels, 82)
- route(Paris, Lille, 180)

### possible(Paris)

Yes.

### suggestion(Paris, ?to)

- suggestion(Paris, Brussels)

## Check results

### suggestion(?from, ?to)

- [x] suggestion(Paris, Brussels)

## Steps

### question 1(Brussels, 82)

Clause 7, line 38:

?to = Brussels, ?minutes = 82

- route(Paris, Brussels, 82)

### route(Paris, Brussels, 82)

Clause 3, line 17:

?from = Paris, ?to = Brussels, ?minutes = 82

- train(Paris, Brussels, 82)

### question 1(Lille, 180)

Clause 7, line 38:

?to = Lille, ?minutes = 180

- route(Paris, Lille, 180)

### route(Paris, Lille, 180)

Clause 4, line 21:

?from = Paris, ?to = Lille, ?minutes = 180

- bus(Paris, Lille, 180)

### "$answer:1"

Clause 9, line 39:

- possible(Paris)

### possible(Paris)

Clause 5, line 25:

?from = Paris, ?to = Brussels, ?minutes = 82

- route(Paris, Brussels, 82)

### question 3(Brussels)

Clause 11, line 40:

?to = Brussels

- suggestion(Paris, Brussels)

### suggestion(Paris, Brussels)

Clause 6, line 31:

?from = Paris, ?to = Brussels, ?minutes = 82, ?time = ?A, ?any = ?B, `List0` = \[82, 180\], `Total0` = 82

- route(Paris, Brussels, 82)
- every ?A for route(Paris, ?B, ?A), ?time must be a number or a date: \[82, 180\]
- 82 = min(\[82, 180\])
- ?minutes must be a number
- 82 = 82

### 82 = min(\[82, 180\])

Clause 201:

`A` = 82, `As` = \[180\], `V` = 82

- md:furthest(min, \[180\], 82, 82)

### check 1 holds(Paris, Brussels)

Clause 13, line 46:

?from = Paris, ?to = Brussels, ?minutes = 82, `List0` = \["\[\]"\], `Total0` = 1, ?any = ?C, `List1` = \[Brussels\], `Total1` = 1

- suggestion(Paris, Brussels)
- route(Paris, Brussels, 82)
- every "\[\]" for route(Paris, Brussels, 82): \["\[\]"\]
- 1 = count(\["\[\]"\])
- 1 = 1
- every ?C for suggestion(Paris, ?C): \[Brussels\]
- 1 = count(\[Brussels\])
- 1 = 1

## Derived facts

### question 1(?D, ?E)

- question 1(Brussels, 82)
- question 1(Lille, 180)

### route(?D, ?E, ?F)

- route(Paris, Brussels, 82)
- route(Paris, Lille, 180)

### "$answer:1"

Yes.

### possible(?D)

- possible(Paris)

### question 3(?D)

- question 3(Brussels)

### suggestion(?D, ?E)

- suggestion(Paris, Brussels)

### check 1 holds(?D, ?E)

- check 1 holds(Paris, Brussels)

### check 1 fails(?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Brussels, 82)
- question 1(Lille, 180)

### route(Paris, ?C, ?D)

- route(Paris, Brussels, 82)
- route(Paris, Lille, 180)

### "$answer:1"

Yes.

### possible(Paris)

Yes.

### route(?E, ?F, ?G)

- route(Paris, Brussels, 82)
- route(Paris, Lille, 180)

### question 3(?H)

- question 3(Brussels)

### suggestion(Paris, ?I)

- suggestion(Paris, Brussels)

### md:ordered(82)

Yes.

### md:number(82)

Yes.

### md:ordered(180)

Yes.

### md:number(180)

Yes.

### md:min(\[82, 180\], ?J)

- md:min(\[82, 180\], 82)

### md:compare(eq, 82, 82)

Yes.

### md:order(82, 82, ?K)

- md:order(82, 82, "=")

### md:srl\_compare(82, 82, ?L)

- md:srl\_compare(82, 82, "=")

### md:compare(eq, 180, 82)

No.

### md:order(180, 82, ?M)

- md:order(180, 82, "\>")

### md:srl\_compare(180, 82, ?N)

- md:srl\_compare(180, 82, "\>")

### md:furthest(min, \[180\], 82, ?O)

- md:furthest(min, \[180\], 82, 82)

### md:run(min, \[180\], ?P, ?Q)

No answers.

### md:further(min, 180, 82, ?R)

- md:further(min, 180, 82, 82)

### md:apply(min, \[180, 82\], ?S)

- md:apply(min, \[180, 82\], 82)

### md:calculate(min, \[180, 82\], ?T)

- md:calculate(min, \[180, 82\], 82)

### md:furthest(min, "\[\]", 82, ?U)

- md:furthest(min, "\[\]", 82, 82)

### check 1 holds(?V, ?W)

- check 1 holds(Paris, Brussels)

### suggestion(?X, ?Y)

- suggestion(Paris, Brussels)

### route(Paris, Brussels, ?Z)

- route(Paris, Brussels, 82)

### route(Paris, Brussels, 82)

Yes.

### md:count(\["\[\]"\], ?A1)

- md:count(\["\[\]"\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?B1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?C1)

- md:srl\_compare(1, 1, "=")

### md:count(\[Brussels\], ?D1)

- md:count(\[Brussels\], 1)

### check 1 fails(?E1, ?F1)

No answers.

### check 1 holds(Paris, Brussels)

Yes.

### route(Paris, Lille, 180)

Yes.

### suggestion(Paris, Brussels)

Yes.

### md:furthest(min, \[180\], 82, 82)

Yes.

### md:furthest(min, "\[\]", 82, 82)

Yes.
