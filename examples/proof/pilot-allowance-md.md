# Proof in Logic Markdown

## Answers

### verdict(?who, ?verdict)

- verdict(first application, granted)
- verdict(at the line, refused)

### supplement(?who, ?cents)

- supplement(first application, 12345.68)
- supplement(at the line, 0)

## Check results

### supplement(?who, ?cents)

- [x] supplement(first application, 12345.68)
- [x] supplement(at the line, 0)

### verdict(?who, granted)

- [x] verdict(first application, granted)

## Steps

### question 1(first application, granted)

Clause 7, line 38:

?who = first application, ?verdict = granted

- verdict(first application, granted)

### verdict(first application, granted)

Clause 4, line 18:

?who = first application, ?income = 187654.32, ?limit = 200000

- income(first application, 187654.32)
- limit(200000)
- ?income must be a number or a date
- ?limit must be a number or a date
- 187654.32 \< 200000

### question 1(at the line, refused)

Clause 7, line 38:

?who = at the line, ?verdict = refused

- verdict(at the line, refused)

### verdict(at the line, refused)

Clause 5, line 24:

?who = at the line, ?income = 200000, ?limit = 200000

- income(at the line, 200000)
- limit(200000)
- ?income must be a number or a date
- ?limit must be a number or a date
- 200000 \>= 200000

### question 2(first application, 12345.68)

Clause 9, line 39:

?who = first application, ?cents = 12345.68

- supplement(first application, 12345.68)

### supplement(first application, 12345.68)

Clause 6, line 30:

?who = first application, ?income = 187654.32, ?limit = 200000, ?cents = 12345.68

- income(first application, 187654.32)
- limit(200000)
- ?limit must be a number
- ?income must be a number
- 12345.68 = max(0, 200000 - 187654.32)

### question 2(at the line, 0)

Clause 9, line 39:

?who = at the line, ?cents = 0

- supplement(at the line, 0)

### supplement(at the line, 0)

Clause 6, line 30:

?who = at the line, ?income = 200000, ?limit = 200000, ?cents = 0

- income(at the line, 200000)
- limit(200000)
- ?limit must be a number
- ?income must be a number
- 0 = max(0, 200000 - 200000)

### check 1 holds(first application, 12345.68)

Clause 11, line 45:

?who = first application, ?cents = 12345.68, ?income = 187654.32, ?any = ?A, `List0` = \[granted\], `Total0` = 1

- supplement(first application, 12345.68)
- income(first application, 187654.32)
- ?cents must be a number
- ?income must be a number
- 12345.68 + 187654.32 \>= 200000
- every ?A for verdict(first application, ?A): \[granted\]
- 1 = count(\[granted\])
- 1 = 1

### check 1 holds(at the line, 0)

Clause 11, line 45:

?who = at the line, ?cents = 0, ?income = 200000, ?any = ?A, `List0` = \[refused\], `Total0` = 1

- supplement(at the line, 0)
- income(at the line, 200000)
- ?cents must be a number
- ?income must be a number
- 0 + 200000 \>= 200000
- every ?A for verdict(at the line, ?A): \[refused\]
- 1 = count(\[refused\])
- 1 = 1

### check 2 holds(first application)

Clause 15, line 51:

?who = first application, ?cents = 12345.68

- verdict(first application, granted)
- supplement(first application, 12345.68)
- ?cents must be a number or a date
- 12345.68 \> 0

## Derived facts

### question 1(?B, ?C)

- question 1(first application, granted)
- question 1(at the line, refused)

### verdict(?B, ?C)

- verdict(first application, granted)
- verdict(at the line, refused)

### question 2(?B, ?C)

- question 2(first application, 12345.68)
- question 2(at the line, 0)

### supplement(?B, ?C)

- supplement(first application, 12345.68)
- supplement(at the line, 0)

### check 1 holds(?B, ?C)

- check 1 holds(first application, 12345.68)
- check 1 holds(at the line, 0)

### check 1 fails(?B, ?C)

No answers.

### check 2 holds(?B)

- check 2 holds(first application)

### check 2 fails(?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(first application, granted)
- question 1(at the line, refused)

### verdict(?C, ?D)

- verdict(first application, granted)
- verdict(at the line, refused)

### md:ordered(187654.32)

Yes.

### md:number(187654.32)

Yes.

### md:ordered(200000)

Yes.

### md:number(200000)

Yes.

### md:compare(lt, 187654.32, 200000)

Yes.

### md:order(187654.32, 200000, ?E)

- md:order(187654.32, 200000, "\<")

### md:srl\_compare(18765432, 20000000, ?F)

- md:srl\_compare(18765432, 20000000, "\<")

### md:compare(lt, 200000, 200000)

No.

### md:order(200000, 200000, ?G)

- md:order(200000, 200000, "=")

### md:srl\_compare(200000, 200000, ?H)

- md:srl\_compare(200000, 200000, "=")

### md:compare(ge, 187654.32, 200000)

No.

### md:compare(ge, 200000, 200000)

Yes.

### question 2(?I, ?J)

- question 2(first application, 12345.68)
- question 2(at the line, 0)

### supplement(?K, ?L)

- supplement(first application, 12345.68)
- supplement(at the line, 0)

### md:is(?M, `max(0, struct('md:native', sub(200000, decimal(18765432, 2)), [200000, decimal(18765432, 2)]))`)

- md:is(12345.68, `max(0, struct('md:native', sub(200000, decimal(18765432, 2)), [200000, decimal(18765432, 2)]))`)

### md:eval(`max(0, struct('md:native', sub(200000, decimal(18765432, 2)), [200000, decimal(18765432, 2)]))`, ?N)

- md:eval(`max(0, struct('md:native', sub(200000, decimal(18765432, 2)), [200000, decimal(18765432, 2)]))`, 12345.68)

### md:eval\_args(\[0, md:native(`sub(200000, decimal(18765432, 2))`, \[200000, 187654.32\])\], ?O)

- md:eval\_args(\[0, md:native(`sub(200000, decimal(18765432, 2))`, \[200000, 187654.32\])\], \[0, 12345.68\])

### md:eval(md:native(`sub(200000, decimal(18765432, 2))`, \[200000, 187654.32\]), ?P)

- md:eval(md:native(`sub(200000, decimal(18765432, 2))`, \[200000, 187654.32\]), 12345.68)

### md:all\_native(\[200000, 187654.32\])

No.

### md:eval(`sub(200000, decimal(18765432, 2))`, ?Q)

- md:eval(`sub(200000, decimal(18765432, 2))`, 12345.68)

### md:eval\_args(\[200000, 187654.32\], ?R)

- md:eval\_args(\[200000, 187654.32\], \[200000, 187654.32\])

### md:apply(sub, \[200000, 187654.32\], ?S)

- md:apply(sub, \[200000, 187654.32\], 12345.68)

### md:calculate(sub, \[200000, 187654.32\], ?T)

- md:calculate(sub, \[200000, 187654.32\], 12345.68)

### md:shortest(1234568, 2, ?U)

- md:shortest(1234568, 2, 12345.68)

### md:apply(max, \[0, 12345.68\], ?V)

- md:apply(max, \[0, 12345.68\], 12345.68)

### md:calculate(max, \[0, 12345.68\], ?W)

- md:calculate(max, \[0, 12345.68\], 12345.68)

### md:order(0, 12345.68, ?X)

- md:order(0, 12345.68, "\<")

### md:srl\_compare(0, 1234568, ?Y)

- md:srl\_compare(0, 1234568, "\<")

### md:is(?M, `max(0, struct('md:native', sub(200000, 200000), [200000, 200000]))`)

- md:is(0, `max(0, struct('md:native', sub(200000, 200000), [200000, 200000]))`)

### md:eval(`max(0, struct('md:native', sub(200000, 200000), [200000, 200000]))`, ?Z)

- md:eval(`max(0, struct('md:native', sub(200000, 200000), [200000, 200000]))`, 0)

### md:eval\_args(\[0, md:native(`sub(200000, 200000)`, \[200000, 200000\])\], ?A1)

- md:eval\_args(\[0, md:native(`sub(200000, 200000)`, \[200000, 200000\])\], \[0, 0\])

### md:eval(md:native(`sub(200000, 200000)`, \[200000, 200000\]), ?B1)

- md:eval(md:native(`sub(200000, 200000)`, \[200000, 200000\]), 0)

### md:all\_native(\[200000, 200000\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:apply(max, \[0, 0\], ?C1)

- md:apply(max, \[0, 0\], 0)

### md:calculate(max, \[0, 0\], ?D1)

- md:calculate(max, \[0, 0\], 0)

### md:order(0, 0, ?E1)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?F1)

- md:srl\_compare(0, 0, "=")

### check 1 holds(?G1, ?H1)

- check 1 holds(first application, 12345.68)
- check 1 holds(at the line, 0)

### md:number(12345.68)

Yes.

### md:compare(ge, md:native(`add(decimal(1234568, 2), decimal(18765432, 2))`, \[12345.68, 187654.32\]), 200000)

Yes.

### md:eval(md:native(`add(decimal(1234568, 2), decimal(18765432, 2))`, \[12345.68, 187654.32\]), ?I1)

- md:eval(md:native(`add(decimal(1234568, 2), decimal(18765432, 2))`, \[12345.68, 187654.32\]), 200000)

### md:all\_native(\[12345.68, 187654.32\])

No.

### md:eval(`add(decimal(1234568, 2), decimal(18765432, 2))`, ?J1)

- md:eval(`add(decimal(1234568, 2), decimal(18765432, 2))`, 200000)

### md:eval\_args(\[12345.68, 187654.32\], ?K1)

- md:eval\_args(\[12345.68, 187654.32\], \[12345.68, 187654.32\])

### md:apply(add, \[12345.68, 187654.32\], ?L1)

- md:apply(add, \[12345.68, 187654.32\], 200000)

### md:calculate(add, \[12345.68, 187654.32\], ?M1)

- md:calculate(add, \[12345.68, 187654.32\], 200000)

### md:shortest(20000000, 2, ?N1)

- md:shortest(20000000, 2, 200000)

### md:shortest(2000000, 1, ?O1)

- md:shortest(2000000, 1, 200000)

### md:shortest(200000, 0, ?P1)

- md:shortest(200000, 0, 200000)

### verdict(first application, ?Q1)

- verdict(first application, granted)

### md:count(\[granted\], ?R1)

- md:count(\[granted\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?S1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?T1)

- md:srl\_compare(1, 1, "=")

### md:number(0)

Yes.

### md:compare(ge, md:native(`add(0, 200000)`, \[0, 200000\]), 200000)

Yes.

### md:eval(md:native(`add(0, 200000)`, \[0, 200000\]), ?U1)

- md:eval(md:native(`add(0, 200000)`, \[0, 200000\]), 200000)

### md:all\_native(\[0, 200000\])

Yes.

### verdict(at the line, ?Q1)

- verdict(at the line, refused)

### md:count(\[refused\], ?R1)

- md:count(\[refused\], 1)

### check 1 fails(?V1, ?W1)

No answers.

### check 1 holds(first application, 12345.68)

Yes.

### check 1 holds(at the line, 0)

Yes.

### check 2 holds(?X1)

- check 2 holds(first application)

### verdict(?Y1, granted)

- verdict(first application, granted)

### supplement(first application, ?Z1)

- supplement(first application, 12345.68)

### md:ordered(12345.68)

Yes.

### md:compare(gt, 12345.68, 0)

Yes.

### md:order(12345.68, 0, ?A2)

- md:order(12345.68, 0, "\>")

### md:srl\_compare(1234568, 0, ?B2)

- md:srl\_compare(1234568, 0, "\>")

### check 2 fails(?C2)

No answers.

### check 2 holds(first application)

Yes.

### verdict(first application, granted)

Yes.

### supplement(first application, 12345.68)

Yes.

### verdict(at the line, refused)

Yes.

### supplement(at the line, 0)

Yes.
