# Proof in Logic Markdown

## Answers

### arrives(?cities, ?time, ?money, ?belief, ?comfort)

- arrives(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- arrives(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

## Check results

### arrives((?first, ...?cities), ?time, ?money, ?belief, ?comfort)

- [x] arrives(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- [x] arrives(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

## Steps

### question 1(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)

Clause 11, line 53:

?cities = \[Gent, Brugge, Oostende\], ?time = 2400, ?money = 0.01, ?belief = 0.9408, ?comfort = 0.99

- arrives(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)

### arrives(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)

Clause 10, line 46:

?n = 2, ?city = Oostende, ?cities = \[Gent, Brugge, Oostende\], ?time = 2400, ?money = 0.01, ?belief = 0.9408, ?comfort = 0.99

- route(2, Oostende, \[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- goal(Oostende)

### route(2, Oostende, \[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)

Clause 9, line 30:

?n = 1, ?from = Brugge, ?cities = \[Gent, Brugge\], ?seconds = 1500, ?cost = 0.006, ?sure = 0.96, ?nice = 0.99, ?to = Oostende, ?s = 900, ?c = 0.004, ?b = 0.98, ?f = 1, ?longest = 5000, ?dearest = 5, ?least = 0.2, ?rough = 0.4, ?next = 2, ?time = 2400, ?money = 0.01, ?belief = 0.9408, ?comfort = 0.99, `Joined0` = \[Gent, Brugge, Oostende\]

- route(1, Brugge, \[Gent, Brugge\], 1500, 0.006, 0.96, 0.99)
- drive(Brugge, Oostende, 900, 0.004, 0.98, 1)
- limits(5000, 5, 0.2, 0.4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 10
- ?seconds must be a number
- ?s must be a number
- 2400 = 1500 + 900
- ?longest must be a number or a date
- 2400 \<= 5000
- ?cost must be a number
- ?c must be a number
- 0.01 = 0.006 + 0.004
- ?dearest must be a number or a date
- 0.01 \<= 5
- ?sure must be a number
- ?b must be a number
- 0.9408 = 0.96 \* 0.98
- ?least must be a number or a date
- 0.9408 \>= 0.2
- ?nice must be a number
- ?f must be a number
- 0.99 = 0.99 \* 1
- ?rough must be a number or a date
- 0.99 \>= 0.4
- \[Gent, Brugge, Oostende\] = (...\[Gent, Brugge\], Oostende)

### route(1, Brugge, \[Gent, Brugge\], 1500, 0.006, 0.96, 0.99)

Clause 9, line 30:

?n = 0, ?from = Gent, ?cities = \[Gent\], ?seconds = 0, ?cost = 0, ?sure = 1, ?nice = 1, ?to = Brugge, ?s = 1500, ?c = 0.006, ?b = 0.96, ?f = 0.99, ?longest = 5000, ?dearest = 5, ?least = 0.2, ?rough = 0.4, ?next = 1, ?time = 1500, ?money = 0.006, ?belief = 0.96, ?comfort = 0.99, `Joined0` = \[Gent, Brugge\]

- route(0, Gent, \[Gent\], 0, 0, 1, 1)
- drive(Gent, Brugge, 1500, 0.006, 0.96, 0.99)
- limits(5000, 5, 0.2, 0.4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 10
- ?seconds must be a number
- ?s must be a number
- 1500 = 0 + 1500
- ?longest must be a number or a date
- 1500 \<= 5000
- ?cost must be a number
- ?c must be a number
- 0.006 = 0 + 0.006
- ?dearest must be a number or a date
- 0.006 \<= 5
- ?sure must be a number
- ?b must be a number
- 0.96 = 1 \* 0.96
- ?least must be a number or a date
- 0.96 \>= 0.2
- ?nice must be a number
- ?f must be a number
- 0.99 = 1 \* 0.99
- ?rough must be a number or a date
- 0.99 \>= 0.4
- \[Gent, Brugge\] = (...\[Gent\], Brugge)

### route(0, Gent, \[Gent\], 0, 0, 1, 1)

Clause 8, line 26:

?city = Gent

- start(Gent)

### question 1(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

Clause 11, line 53:

?cities = \[Gent, Kortrijk, Brugge, Oostende\], ?time = 4100, ?money = 0.018, ?belief = 0.903168, ?comfort = 0.9801

- arrives(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

### arrives(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

Clause 10, line 46:

?n = 3, ?city = Oostende, ?cities = \[Gent, Kortrijk, Brugge, Oostende\], ?time = 4100, ?money = 0.018, ?belief = 0.903168, ?comfort = 0.9801

- route(3, Oostende, \[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)
- goal(Oostende)

### route(3, Oostende, \[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

Clause 9, line 30:

?n = 2, ?from = Brugge, ?cities = \[Gent, Kortrijk, Brugge\], ?seconds = 3200, ?cost = 0.014, ?sure = 0.9216, ?nice = 0.9801, ?to = Oostende, ?s = 900, ?c = 0.004, ?b = 0.98, ?f = 1, ?longest = 5000, ?dearest = 5, ?least = 0.2, ?rough = 0.4, ?next = 3, ?time = 4100, ?money = 0.018, ?belief = 0.903168, ?comfort = 0.9801, `Joined0` = \[Gent, Kortrijk, Brugge, Oostende\]

- route(2, Brugge, \[Gent, Kortrijk, Brugge\], 3200, 0.014, 0.9216, 0.9801)
- drive(Brugge, Oostende, 900, 0.004, 0.98, 1)
- limits(5000, 5, 0.2, 0.4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 10
- ?seconds must be a number
- ?s must be a number
- 4100 = 3200 + 900
- ?longest must be a number or a date
- 4100 \<= 5000
- ?cost must be a number
- ?c must be a number
- 0.018 = 0.014 + 0.004
- ?dearest must be a number or a date
- 0.018 \<= 5
- ?sure must be a number
- ?b must be a number
- 0.903168 = 0.9216 \* 0.98
- ?least must be a number or a date
- 0.903168 \>= 0.2
- ?nice must be a number
- ?f must be a number
- 0.9801 = 0.9801 \* 1
- ?rough must be a number or a date
- 0.9801 \>= 0.4
- \[Gent, Kortrijk, Brugge, Oostende\] = (...\[Gent, Kortrijk, Brugge\], Oostende)

### route(2, Brugge, \[Gent, Kortrijk, Brugge\], 3200, 0.014, 0.9216, 0.9801)

Clause 9, line 30:

?n = 1, ?from = Kortrijk, ?cities = \[Gent, Kortrijk\], ?seconds = 1600, ?cost = 0.007, ?sure = 0.96, ?nice = 0.99, ?to = Brugge, ?s = 1600, ?c = 0.007, ?b = 0.96, ?f = 0.99, ?longest = 5000, ?dearest = 5, ?least = 0.2, ?rough = 0.4, ?next = 2, ?time = 3200, ?money = 0.014, ?belief = 0.9216, ?comfort = 0.9801, `Joined0` = \[Gent, Kortrijk, Brugge\]

- route(1, Kortrijk, \[Gent, Kortrijk\], 1600, 0.007, 0.96, 0.99)
- drive(Kortrijk, Brugge, 1600, 0.007, 0.96, 0.99)
- limits(5000, 5, 0.2, 0.4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 10
- ?seconds must be a number
- ?s must be a number
- 3200 = 1600 + 1600
- ?longest must be a number or a date
- 3200 \<= 5000
- ?cost must be a number
- ?c must be a number
- 0.014 = 0.007 + 0.007
- ?dearest must be a number or a date
- 0.014 \<= 5
- ?sure must be a number
- ?b must be a number
- 0.9216 = 0.96 \* 0.96
- ?least must be a number or a date
- 0.9216 \>= 0.2
- ?nice must be a number
- ?f must be a number
- 0.9801 = 0.99 \* 0.99
- ?rough must be a number or a date
- 0.9801 \>= 0.4
- \[Gent, Kortrijk, Brugge\] = (...\[Gent, Kortrijk\], Brugge)

### route(1, Kortrijk, \[Gent, Kortrijk\], 1600, 0.007, 0.96, 0.99)

Clause 9, line 30:

?n = 0, ?from = Gent, ?cities = \[Gent\], ?seconds = 0, ?cost = 0, ?sure = 1, ?nice = 1, ?to = Kortrijk, ?s = 1600, ?c = 0.007, ?b = 0.96, ?f = 0.99, ?longest = 5000, ?dearest = 5, ?least = 0.2, ?rough = 0.4, ?next = 1, ?time = 1600, ?money = 0.007, ?belief = 0.96, ?comfort = 0.99, `Joined0` = \[Gent, Kortrijk\]

- route(0, Gent, \[Gent\], 0, 0, 1, 1)
- drive(Gent, Kortrijk, 1600, 0.007, 0.96, 0.99)
- limits(5000, 5, 0.2, 0.4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 10
- ?seconds must be a number
- ?s must be a number
- 1600 = 0 + 1600
- ?longest must be a number or a date
- 1600 \<= 5000
- ?cost must be a number
- ?c must be a number
- 0.007 = 0 + 0.007
- ?dearest must be a number or a date
- 0.007 \<= 5
- ?sure must be a number
- ?b must be a number
- 0.96 = 1 \* 0.96
- ?least must be a number or a date
- 0.96 \>= 0.2
- ?nice must be a number
- ?f must be a number
- 0.99 = 1 \* 0.99
- ?rough must be a number or a date
- 0.99 \>= 0.4
- \[Gent, Kortrijk\] = (...\[Gent\], Kortrijk)

### check 1 holds(Gent, \[Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)

Clause 13, line 59:

?first = Gent, ?cities = \[Brugge, Oostende\], ?time = 2400, ?money = 0.01, ?belief = 0.9408, ?comfort = 0.99

- arrives(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- start(Gent)
- Oostende in \[Brugge, Oostende\]
- ?belief must be a number or a date
- 0.9408 \< 1
- ?comfort must be a number or a date
- 0.99 \< 1
- ?time must be a number or a date
- 2400 \<= 5000

### check 1 holds(Gent, \[Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

Clause 13, line 59:

?first = Gent, ?cities = \[Kortrijk, Brugge, Oostende\], ?time = 4100, ?money = 0.018, ?belief = 0.903168, ?comfort = 0.9801

- arrives(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)
- start(Gent)
- Oostende in \[Kortrijk, Brugge, Oostende\]
- ?belief must be a number or a date
- 0.903168 \< 1
- ?comfort must be a number or a date
- 0.9801 \< 1
- ?time must be a number or a date
- 4100 \<= 5000

## Derived facts

### question 1(?A, ?B, ?C, ?D, ?E)

- question 1(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- question 1(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

### arrives(?A, ?B, ?C, ?D, ?E)

- arrives(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- arrives(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

### route(?A, ?B, ?C, ?D, ?E, ?F, ?G)

- route(0, Gent, \[Gent\], 0, 0, 1, 1)
- route(1, Brugge, \[Gent, Brugge\], 1500, 0.006, 0.96, 0.99)
- route(1, Kortrijk, \[Gent, Kortrijk\], 1600, 0.007, 0.96, 0.99)
- route(2, Oostende, \[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- route(2, Brugge, \[Gent, Kortrijk, Brugge\], 3200, 0.014, 0.9216, 0.9801)
- route(3, Oostende, \[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

### check 1 holds(?A, ?B, ?C, ?D, ?E, ?F)

- check 1 holds(Gent, \[Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- check 1 holds(Gent, \[Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

### check 1 fails(?A, ?B, ?C, ?D, ?E, ?F)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D, ?E)

- question 1(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- question 1(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

### arrives(?F, ?G, ?H, ?I, ?J)

- arrives(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- arrives(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

### route(?K, ?L, ?M, ?N, ?O, ?P, ?Q)

- route(0, Gent, \[Gent\], 0, 0, 1, 1)
- route(1, Brugge, \[Gent, Brugge\], 1500, 0.006, 0.96, 0.99)
- route(1, Kortrijk, \[Gent, Kortrijk\], 1600, 0.007, 0.96, 0.99)
- route(2, Oostende, \[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- route(2, Brugge, \[Gent, Kortrijk, Brugge\], 3200, 0.014, 0.9216, 0.9801)
- route(3, Oostende, \[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

### md:number(0)

Yes.

### md:is(?R, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?S)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 10)

Yes.

### md:order(1, 10, ?T)

- md:order(1, 10, "\<")

### md:srl\_compare(1, 10, ?U)

- md:srl\_compare(1, 10, "\<")

### md:number(1500)

Yes.

### md:is(?V, md:native(`add(0, 1500)`, \[0, 1500\]))

- md:is(1500, md:native(`add(0, 1500)`, \[0, 1500\]))

### md:eval(md:native(`add(0, 1500)`, \[0, 1500\]), ?W)

- md:eval(md:native(`add(0, 1500)`, \[0, 1500\]), 1500)

### md:all\_native(\[0, 1500\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:ordered(5000)

Yes.

### md:number(5000)

Yes.

### md:compare(le, 1500, 5000)

Yes.

### md:order(1500, 5000, ?X)

- md:order(1500, 5000, "\<")

### md:srl\_compare(1500, 5000, ?Y)

- md:srl\_compare(1500, 5000, "\<")

### md:number(0.006)

Yes.

### md:is(?Z, md:native(`add(0, decimal(6, 3))`, \[0, 0.006\]))

- md:is(0.006, md:native(`add(0, decimal(6, 3))`, \[0, 0.006\]))

### md:eval(md:native(`add(0, decimal(6, 3))`, \[0, 0.006\]), ?A1)

- md:eval(md:native(`add(0, decimal(6, 3))`, \[0, 0.006\]), 0.006)

### md:all\_native(\[0, 0.006\])

No.

### md:eval(`add(0, decimal(6, 3))`, ?B1)

- md:eval(`add(0, decimal(6, 3))`, 0.006)

### md:eval\_args(\[0, 0.006\], ?C1)

- md:eval\_args(\[0, 0.006\], \[0, 0.006\])

### md:apply(add, \[0, 0.006\], ?D1)

- md:apply(add, \[0, 0.006\], 0.006)

### md:calculate(add, \[0, 0.006\], ?E1)

- md:calculate(add, \[0, 0.006\], 0.006)

### md:shortest(6, 3, ?F1)

- md:shortest(6, 3, 0.006)

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:compare(le, 0.006, 5)

Yes.

### md:order(0.006, 5, ?G1)

- md:order(0.006, 5, "\<")

### md:srl\_compare(6, 5000, ?H1)

- md:srl\_compare(6, 5000, "\<")

### md:number(1)

Yes.

### md:number(0.96)

Yes.

### md:is(?I1, md:native(`mul(1, decimal(96, 2))`, \[1, 0.96\]))

- md:is(0.96, md:native(`mul(1, decimal(96, 2))`, \[1, 0.96\]))

### md:eval(md:native(`mul(1, decimal(96, 2))`, \[1, 0.96\]), ?J1)

- md:eval(md:native(`mul(1, decimal(96, 2))`, \[1, 0.96\]), 0.96)

### md:all\_native(\[1, 0.96\])

No.

### md:eval(`mul(1, decimal(96, 2))`, ?K1)

- md:eval(`mul(1, decimal(96, 2))`, 0.96)

### md:eval\_args(\[1, 0.96\], ?L1)

- md:eval\_args(\[1, 0.96\], \[1, 0.96\])

### md:apply(mul, \[1, 0.96\], ?M1)

- md:apply(mul, \[1, 0.96\], 0.96)

### md:calculate(mul, \[1, 0.96\], ?N1)

- md:calculate(mul, \[1, 0.96\], 0.96)

### md:shortest(96, 2, ?O1)

- md:shortest(96, 2, 0.96)

### md:ordered(0.2)

Yes.

### md:number(0.2)

Yes.

### md:compare(ge, 0.96, 0.2)

Yes.

### md:order(0.96, 0.2, ?P1)

- md:order(0.96, 0.2, "\>")

### md:srl\_compare(96, 20, ?Q1)

- md:srl\_compare(96, 20, "\>")

### md:number(0.99)

Yes.

### md:is(?R1, md:native(`mul(1, decimal(99, 2))`, \[1, 0.99\]))

- md:is(0.99, md:native(`mul(1, decimal(99, 2))`, \[1, 0.99\]))

### md:eval(md:native(`mul(1, decimal(99, 2))`, \[1, 0.99\]), ?S1)

- md:eval(md:native(`mul(1, decimal(99, 2))`, \[1, 0.99\]), 0.99)

### md:all\_native(\[1, 0.99\])

No.

### md:eval(`mul(1, decimal(99, 2))`, ?T1)

- md:eval(`mul(1, decimal(99, 2))`, 0.99)

### md:eval\_args(\[1, 0.99\], ?U1)

- md:eval\_args(\[1, 0.99\], \[1, 0.99\])

### md:apply(mul, \[1, 0.99\], ?V1)

- md:apply(mul, \[1, 0.99\], 0.99)

### md:calculate(mul, \[1, 0.99\], ?W1)

- md:calculate(mul, \[1, 0.99\], 0.99)

### md:shortest(99, 2, ?X1)

- md:shortest(99, 2, 0.99)

### md:ordered(0.4)

Yes.

### md:number(0.4)

Yes.

### md:compare(ge, 0.99, 0.4)

Yes.

### md:order(0.99, 0.4, ?Y1)

- md:order(0.99, 0.4, "\>")

### md:srl\_compare(99, 40, ?Z1)

- md:srl\_compare(99, 40, "\>")

### md:join(\[`all(['Gent'])`, `one('Brugge')`\], ?A2)

- md:join(\[`all(['Gent'])`, `one('Brugge')`\], \[Gent, Brugge\])

### md:list(\[Gent\])

Yes.

### md:join(\[`one('Brugge')`\], ?B2)

- md:join(\[`one('Brugge')`\], \[Brugge\])

### md:join("\[\]", ?C2)

- md:join("\[\]", "\[\]")

### md:append(\[Gent\], \[Brugge\], ?D2)

- md:append(\[Gent\], \[Brugge\], \[Gent, Brugge\])

### md:append("\[\]", \[Brugge\], ?E2)

- md:append("\[\]", \[Brugge\], \[Brugge\])

### md:number(1600)

Yes.

### md:is(?V, md:native(`add(0, 1600)`, \[0, 1600\]))

- md:is(1600, md:native(`add(0, 1600)`, \[0, 1600\]))

### md:eval(md:native(`add(0, 1600)`, \[0, 1600\]), ?F2)

- md:eval(md:native(`add(0, 1600)`, \[0, 1600\]), 1600)

### md:all\_native(\[0, 1600\])

Yes.

### md:compare(le, 1600, 5000)

Yes.

### md:order(1600, 5000, ?G2)

- md:order(1600, 5000, "\<")

### md:srl\_compare(1600, 5000, ?H2)

- md:srl\_compare(1600, 5000, "\<")

### md:number(0.007)

Yes.

### md:is(?Z, md:native(`add(0, decimal(7, 3))`, \[0, 0.007\]))

- md:is(0.007, md:native(`add(0, decimal(7, 3))`, \[0, 0.007\]))

### md:eval(md:native(`add(0, decimal(7, 3))`, \[0, 0.007\]), ?I2)

- md:eval(md:native(`add(0, decimal(7, 3))`, \[0, 0.007\]), 0.007)

### md:all\_native(\[0, 0.007\])

No.

### md:eval(`add(0, decimal(7, 3))`, ?J2)

- md:eval(`add(0, decimal(7, 3))`, 0.007)

### md:eval\_args(\[0, 0.007\], ?K2)

- md:eval\_args(\[0, 0.007\], \[0, 0.007\])

### md:apply(add, \[0, 0.007\], ?L2)

- md:apply(add, \[0, 0.007\], 0.007)

### md:calculate(add, \[0, 0.007\], ?M2)

- md:calculate(add, \[0, 0.007\], 0.007)

### md:shortest(7, 3, ?N2)

- md:shortest(7, 3, 0.007)

### md:compare(le, 0.007, 5)

Yes.

### md:order(0.007, 5, ?O2)

- md:order(0.007, 5, "\<")

### md:srl\_compare(7, 5000, ?P2)

- md:srl\_compare(7, 5000, "\<")

### md:join(\[`all(['Gent'])`, `one('Kortrijk')`\], ?A2)

- md:join(\[`all(['Gent'])`, `one('Kortrijk')`\], \[Gent, Kortrijk\])

### md:join(\[`one('Kortrijk')`\], ?Q2)

- md:join(\[`one('Kortrijk')`\], \[Kortrijk\])

### md:append(\[Gent\], \[Kortrijk\], ?R2)

- md:append(\[Gent\], \[Kortrijk\], \[Gent, Kortrijk\])

### md:append("\[\]", \[Kortrijk\], ?S2)

- md:append("\[\]", \[Kortrijk\], \[Kortrijk\])

### md:is(?R, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?T2)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 10)

Yes.

### md:order(2, 10, ?U2)

- md:order(2, 10, "\<")

### md:srl\_compare(2, 10, ?V2)

- md:srl\_compare(2, 10, "\<")

### md:number(900)

Yes.

### md:is(?V, md:native(`add(1500, 900)`, \[1500, 900\]))

- md:is(2400, md:native(`add(1500, 900)`, \[1500, 900\]))

### md:eval(md:native(`add(1500, 900)`, \[1500, 900\]), ?W2)

- md:eval(md:native(`add(1500, 900)`, \[1500, 900\]), 2400)

### md:all\_native(\[1500, 900\])

Yes.

### md:compare(le, 2400, 5000)

Yes.

### md:order(2400, 5000, ?X2)

- md:order(2400, 5000, "\<")

### md:srl\_compare(2400, 5000, ?Y2)

- md:srl\_compare(2400, 5000, "\<")

### md:number(0.004)

Yes.

### md:is(?Z, md:native(`add(decimal(6, 3), decimal(4, 3))`, \[0.006, 0.004\]))

- md:is(0.01, md:native(`add(decimal(6, 3), decimal(4, 3))`, \[0.006, 0.004\]))

### md:eval(md:native(`add(decimal(6, 3), decimal(4, 3))`, \[0.006, 0.004\]), ?Z2)

- md:eval(md:native(`add(decimal(6, 3), decimal(4, 3))`, \[0.006, 0.004\]), 0.01)

### md:all\_native(\[0.006, 0.004\])

No.

### md:eval(`add(decimal(6, 3), decimal(4, 3))`, ?A3)

- md:eval(`add(decimal(6, 3), decimal(4, 3))`, 0.01)

### md:eval\_args(\[0.006, 0.004\], ?B3)

- md:eval\_args(\[0.006, 0.004\], \[0.006, 0.004\])

### md:apply(add, \[0.006, 0.004\], ?C3)

- md:apply(add, \[0.006, 0.004\], 0.01)

### md:calculate(add, \[0.006, 0.004\], ?D3)

- md:calculate(add, \[0.006, 0.004\], 0.01)

### md:shortest(10, 3, ?E3)

- md:shortest(10, 3, 0.01)

### md:shortest(1, 2, ?F3)

- md:shortest(1, 2, 0.01)

### md:compare(le, 0.01, 5)

Yes.

### md:order(0.01, 5, ?G3)

- md:order(0.01, 5, "\<")

### md:srl\_compare(1, 500, ?H3)

- md:srl\_compare(1, 500, "\<")

### md:number(0.98)

Yes.

### md:is(?I1, md:native(`mul(decimal(96, 2), decimal(98, 2))`, \[0.96, 0.98\]))

- md:is(0.9408, md:native(`mul(decimal(96, 2), decimal(98, 2))`, \[0.96, 0.98\]))

### md:eval(md:native(`mul(decimal(96, 2), decimal(98, 2))`, \[0.96, 0.98\]), ?I3)

- md:eval(md:native(`mul(decimal(96, 2), decimal(98, 2))`, \[0.96, 0.98\]), 0.9408)

### md:all\_native(\[0.96, 0.98\])

No.

### md:eval(`mul(decimal(96, 2), decimal(98, 2))`, ?J3)

- md:eval(`mul(decimal(96, 2), decimal(98, 2))`, 0.9408)

### md:eval\_args(\[0.96, 0.98\], ?K3)

- md:eval\_args(\[0.96, 0.98\], \[0.96, 0.98\])

### md:apply(mul, \[0.96, 0.98\], ?L3)

- md:apply(mul, \[0.96, 0.98\], 0.9408)

### md:calculate(mul, \[0.96, 0.98\], ?M3)

- md:calculate(mul, \[0.96, 0.98\], 0.9408)

### md:shortest(9408, 4, ?N3)

- md:shortest(9408, 4, 0.9408)

### md:compare(ge, 0.9408, 0.2)

Yes.

### md:order(0.9408, 0.2, ?O3)

- md:order(0.9408, 0.2, "\>")

### md:srl\_compare(9408, 2000, ?P3)

- md:srl\_compare(9408, 2000, "\>")

### md:is(?R1, md:native(`mul(decimal(99, 2), 1)`, \[0.99, 1\]))

- md:is(0.99, md:native(`mul(decimal(99, 2), 1)`, \[0.99, 1\]))

### md:eval(md:native(`mul(decimal(99, 2), 1)`, \[0.99, 1\]), ?Q3)

- md:eval(md:native(`mul(decimal(99, 2), 1)`, \[0.99, 1\]), 0.99)

### md:all\_native(\[0.99, 1\])

No.

### md:eval(`mul(decimal(99, 2), 1)`, ?R3)

- md:eval(`mul(decimal(99, 2), 1)`, 0.99)

### md:eval\_args(\[0.99, 1\], ?S3)

- md:eval\_args(\[0.99, 1\], \[0.99, 1\])

### md:apply(mul, \[0.99, 1\], ?T3)

- md:apply(mul, \[0.99, 1\], 0.99)

### md:calculate(mul, \[0.99, 1\], ?U3)

- md:calculate(mul, \[0.99, 1\], 0.99)

### md:join(\[`all(['Gent', 'Brugge'])`, `one('Oostende')`\], ?A2)

- md:join(\[`all(['Gent', 'Brugge'])`, `one('Oostende')`\], \[Gent, Brugge, Oostende\])

### md:list(\[Gent, Brugge\])

Yes.

### md:join(\[`one('Oostende')`\], ?V3)

- md:join(\[`one('Oostende')`\], \[Oostende\])

### md:append(\[Gent, Brugge\], \[Oostende\], ?W3)

- md:append(\[Gent, Brugge\], \[Oostende\], \[Gent, Brugge, Oostende\])

### md:append(\[Brugge\], \[Oostende\], ?X3)

- md:append(\[Brugge\], \[Oostende\], \[Brugge, Oostende\])

### md:append("\[\]", \[Oostende\], ?Y3)

- md:append("\[\]", \[Oostende\], \[Oostende\])

### md:is(?V, md:native(`add(1600, 1600)`, \[1600, 1600\]))

- md:is(3200, md:native(`add(1600, 1600)`, \[1600, 1600\]))

### md:eval(md:native(`add(1600, 1600)`, \[1600, 1600\]), ?Z3)

- md:eval(md:native(`add(1600, 1600)`, \[1600, 1600\]), 3200)

### md:all\_native(\[1600, 1600\])

Yes.

### md:compare(le, 3200, 5000)

Yes.

### md:order(3200, 5000, ?A4)

- md:order(3200, 5000, "\<")

### md:srl\_compare(3200, 5000, ?B4)

- md:srl\_compare(3200, 5000, "\<")

### md:is(?Z, md:native(`add(decimal(7, 3), decimal(7, 3))`, \[0.007, 0.007\]))

- md:is(0.014, md:native(`add(decimal(7, 3), decimal(7, 3))`, \[0.007, 0.007\]))

### md:eval(md:native(`add(decimal(7, 3), decimal(7, 3))`, \[0.007, 0.007\]), ?C4)

- md:eval(md:native(`add(decimal(7, 3), decimal(7, 3))`, \[0.007, 0.007\]), 0.014)

### md:all\_native(\[0.007, 0.007\])

No.

### md:eval(`add(decimal(7, 3), decimal(7, 3))`, ?D4)

- md:eval(`add(decimal(7, 3), decimal(7, 3))`, 0.014)

### md:eval\_args(\[0.007, 0.007\], ?E4)

- md:eval\_args(\[0.007, 0.007\], \[0.007, 0.007\])

### md:apply(add, \[0.007, 0.007\], ?F4)

- md:apply(add, \[0.007, 0.007\], 0.014)

### md:calculate(add, \[0.007, 0.007\], ?G4)

- md:calculate(add, \[0.007, 0.007\], 0.014)

### md:shortest(14, 3, ?H4)

- md:shortest(14, 3, 0.014)

### md:compare(le, 0.014, 5)

Yes.

### md:order(0.014, 5, ?I4)

- md:order(0.014, 5, "\<")

### md:srl\_compare(14, 5000, ?J4)

- md:srl\_compare(14, 5000, "\<")

### md:is(?I1, md:native(`mul(decimal(96, 2), decimal(96, 2))`, \[0.96, 0.96\]))

- md:is(0.9216, md:native(`mul(decimal(96, 2), decimal(96, 2))`, \[0.96, 0.96\]))

### md:eval(md:native(`mul(decimal(96, 2), decimal(96, 2))`, \[0.96, 0.96\]), ?K4)

- md:eval(md:native(`mul(decimal(96, 2), decimal(96, 2))`, \[0.96, 0.96\]), 0.9216)

### md:all\_native(\[0.96, 0.96\])

No.

### md:eval(`mul(decimal(96, 2), decimal(96, 2))`, ?L4)

- md:eval(`mul(decimal(96, 2), decimal(96, 2))`, 0.9216)

### md:eval\_args(\[0.96, 0.96\], ?M4)

- md:eval\_args(\[0.96, 0.96\], \[0.96, 0.96\])

### md:apply(mul, \[0.96, 0.96\], ?N4)

- md:apply(mul, \[0.96, 0.96\], 0.9216)

### md:calculate(mul, \[0.96, 0.96\], ?O4)

- md:calculate(mul, \[0.96, 0.96\], 0.9216)

### md:shortest(9216, 4, ?P4)

- md:shortest(9216, 4, 0.9216)

### md:compare(ge, 0.9216, 0.2)

Yes.

### md:order(0.9216, 0.2, ?Q4)

- md:order(0.9216, 0.2, "\>")

### md:srl\_compare(9216, 2000, ?R4)

- md:srl\_compare(9216, 2000, "\>")

### md:is(?R1, md:native(`mul(decimal(99, 2), decimal(99, 2))`, \[0.99, 0.99\]))

- md:is(0.9801, md:native(`mul(decimal(99, 2), decimal(99, 2))`, \[0.99, 0.99\]))

### md:eval(md:native(`mul(decimal(99, 2), decimal(99, 2))`, \[0.99, 0.99\]), ?S4)

- md:eval(md:native(`mul(decimal(99, 2), decimal(99, 2))`, \[0.99, 0.99\]), 0.9801)

### md:all\_native(\[0.99, 0.99\])

No.

### md:eval(`mul(decimal(99, 2), decimal(99, 2))`, ?T4)

- md:eval(`mul(decimal(99, 2), decimal(99, 2))`, 0.9801)

### md:eval\_args(\[0.99, 0.99\], ?U4)

- md:eval\_args(\[0.99, 0.99\], \[0.99, 0.99\])

### md:apply(mul, \[0.99, 0.99\], ?V4)

- md:apply(mul, \[0.99, 0.99\], 0.9801)

### md:calculate(mul, \[0.99, 0.99\], ?W4)

- md:calculate(mul, \[0.99, 0.99\], 0.9801)

### md:shortest(9801, 4, ?X4)

- md:shortest(9801, 4, 0.9801)

### md:compare(ge, 0.9801, 0.4)

Yes.

### md:order(0.9801, 0.4, ?Y4)

- md:order(0.9801, 0.4, "\>")

### md:srl\_compare(9801, 4000, ?Z4)

- md:srl\_compare(9801, 4000, "\>")

### md:join(\[`all(['Gent', 'Kortrijk'])`, `one('Brugge')`\], ?A2)

- md:join(\[`all(['Gent', 'Kortrijk'])`, `one('Brugge')`\], \[Gent, Kortrijk, Brugge\])

### md:list(\[Gent, Kortrijk\])

Yes.

### md:append(\[Gent, Kortrijk\], \[Brugge\], ?A5)

- md:append(\[Gent, Kortrijk\], \[Brugge\], \[Gent, Kortrijk, Brugge\])

### md:append(\[Kortrijk\], \[Brugge\], ?B5)

- md:append(\[Kortrijk\], \[Brugge\], \[Kortrijk, Brugge\])

### md:number(2)

Yes.

### md:is(?R, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?C5)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 10)

Yes.

### md:order(3, 10, ?D5)

- md:order(3, 10, "\<")

### md:srl\_compare(3, 10, ?E5)

- md:srl\_compare(3, 10, "\<")

### md:number(3200)

Yes.

### md:is(?V, md:native(`add(3200, 900)`, \[3200, 900\]))

- md:is(4100, md:native(`add(3200, 900)`, \[3200, 900\]))

### md:eval(md:native(`add(3200, 900)`, \[3200, 900\]), ?F5)

- md:eval(md:native(`add(3200, 900)`, \[3200, 900\]), 4100)

### md:all\_native(\[3200, 900\])

Yes.

### md:compare(le, 4100, 5000)

Yes.

### md:order(4100, 5000, ?G5)

- md:order(4100, 5000, "\<")

### md:srl\_compare(4100, 5000, ?H5)

- md:srl\_compare(4100, 5000, "\<")

### md:number(0.014)

Yes.

### md:is(?Z, md:native(`add(decimal(14, 3), decimal(4, 3))`, \[0.014, 0.004\]))

- md:is(0.018, md:native(`add(decimal(14, 3), decimal(4, 3))`, \[0.014, 0.004\]))

### md:eval(md:native(`add(decimal(14, 3), decimal(4, 3))`, \[0.014, 0.004\]), ?I5)

- md:eval(md:native(`add(decimal(14, 3), decimal(4, 3))`, \[0.014, 0.004\]), 0.018)

### md:all\_native(\[0.014, 0.004\])

No.

### md:eval(`add(decimal(14, 3), decimal(4, 3))`, ?J5)

- md:eval(`add(decimal(14, 3), decimal(4, 3))`, 0.018)

### md:eval\_args(\[0.014, 0.004\], ?K5)

- md:eval\_args(\[0.014, 0.004\], \[0.014, 0.004\])

### md:apply(add, \[0.014, 0.004\], ?L5)

- md:apply(add, \[0.014, 0.004\], 0.018)

### md:calculate(add, \[0.014, 0.004\], ?M5)

- md:calculate(add, \[0.014, 0.004\], 0.018)

### md:shortest(18, 3, ?N5)

- md:shortest(18, 3, 0.018)

### md:compare(le, 0.018, 5)

Yes.

### md:order(0.018, 5, ?O5)

- md:order(0.018, 5, "\<")

### md:srl\_compare(18, 5000, ?P5)

- md:srl\_compare(18, 5000, "\<")

### md:number(0.9216)

Yes.

### md:is(?I1, md:native(`mul(decimal(9216, 4), decimal(98, 2))`, \[0.9216, 0.98\]))

- md:is(0.903168, md:native(`mul(decimal(9216, 4), decimal(98, 2))`, \[0.9216, 0.98\]))

### md:eval(md:native(`mul(decimal(9216, 4), decimal(98, 2))`, \[0.9216, 0.98\]), ?Q5)

- md:eval(md:native(`mul(decimal(9216, 4), decimal(98, 2))`, \[0.9216, 0.98\]), 0.903168)

### md:all\_native(\[0.9216, 0.98\])

No.

### md:eval(`mul(decimal(9216, 4), decimal(98, 2))`, ?R5)

- md:eval(`mul(decimal(9216, 4), decimal(98, 2))`, 0.903168)

### md:eval\_args(\[0.9216, 0.98\], ?S5)

- md:eval\_args(\[0.9216, 0.98\], \[0.9216, 0.98\])

### md:apply(mul, \[0.9216, 0.98\], ?T5)

- md:apply(mul, \[0.9216, 0.98\], 0.903168)

### md:calculate(mul, \[0.9216, 0.98\], ?U5)

- md:calculate(mul, \[0.9216, 0.98\], 0.903168)

### md:shortest(903168, 6, ?V5)

- md:shortest(903168, 6, 0.903168)

### md:compare(ge, 0.903168, 0.2)

Yes.

### md:order(0.903168, 0.2, ?W5)

- md:order(0.903168, 0.2, "\>")

### md:srl\_compare(903168, 200000, ?X5)

- md:srl\_compare(903168, 200000, "\>")

### md:number(0.9801)

Yes.

### md:is(?R1, md:native(`mul(decimal(9801, 4), 1)`, \[0.9801, 1\]))

- md:is(0.9801, md:native(`mul(decimal(9801, 4), 1)`, \[0.9801, 1\]))

### md:eval(md:native(`mul(decimal(9801, 4), 1)`, \[0.9801, 1\]), ?Y5)

- md:eval(md:native(`mul(decimal(9801, 4), 1)`, \[0.9801, 1\]), 0.9801)

### md:all\_native(\[0.9801, 1\])

No.

### md:eval(`mul(decimal(9801, 4), 1)`, ?Z5)

- md:eval(`mul(decimal(9801, 4), 1)`, 0.9801)

### md:eval\_args(\[0.9801, 1\], ?A6)

- md:eval\_args(\[0.9801, 1\], \[0.9801, 1\])

### md:apply(mul, \[0.9801, 1\], ?B6)

- md:apply(mul, \[0.9801, 1\], 0.9801)

### md:calculate(mul, \[0.9801, 1\], ?C6)

- md:calculate(mul, \[0.9801, 1\], 0.9801)

### md:join(\[`all(['Gent', 'Kortrijk', 'Brugge'])`, `one('Oostende')`\], ?A2)

- md:join(\[`all(['Gent', 'Kortrijk', 'Brugge'])`, `one('Oostende')`\], \[Gent, Kortrijk, Brugge, Oostende\])

### md:list(\[Gent, Kortrijk, Brugge\])

Yes.

### md:append(\[Gent, Kortrijk, Brugge\], \[Oostende\], ?D6)

- md:append(\[Gent, Kortrijk, Brugge\], \[Oostende\], \[Gent, Kortrijk, Brugge, Oostende\])

### md:append(\[Kortrijk, Brugge\], \[Oostende\], ?E6)

- md:append(\[Kortrijk, Brugge\], \[Oostende\], \[Kortrijk, Brugge, Oostende\])

### check 1 holds(?F6, ?G6, ?H6, ?I6, ?J6, ?K6)

- check 1 holds(Gent, \[Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- check 1 holds(Gent, \[Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

### arrives(`[L6, ...M6]`, ?N6, ?O6, ?P6, ?Q6)

- arrives(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)
- arrives(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

### md:in(Oostende, \[Brugge, Oostende\])

Yes.

### md:list(\[Brugge, Oostende\])

Yes.

### md:member(Oostende, \[Brugge, Oostende\])

Yes.

### md:member(Oostende, \[Oostende\])

Yes.

### md:member(Oostende, "\[\]")

No.

### md:ordered(0.9408)

Yes.

### md:number(0.9408)

Yes.

### md:compare(lt, 0.9408, 1)

Yes.

### md:order(0.9408, 1, ?R6)

- md:order(0.9408, 1, "\<")

### md:srl\_compare(9408, 10000, ?S6)

- md:srl\_compare(9408, 10000, "\<")

### md:ordered(0.99)

Yes.

### md:compare(lt, 0.99, 1)

Yes.

### md:order(0.99, 1, ?T6)

- md:order(0.99, 1, "\<")

### md:srl\_compare(99, 100, ?U6)

- md:srl\_compare(99, 100, "\<")

### md:ordered(2400)

Yes.

### md:number(2400)

Yes.

### md:in(Oostende, \[Kortrijk, Brugge, Oostende\])

Yes.

### md:list(\[Kortrijk, Brugge, Oostende\])

Yes.

### md:member(Oostende, \[Kortrijk, Brugge, Oostende\])

Yes.

### md:ordered(0.903168)

Yes.

### md:number(0.903168)

Yes.

### md:compare(lt, 0.903168, 1)

Yes.

### md:order(0.903168, 1, ?V6)

- md:order(0.903168, 1, "\<")

### md:srl\_compare(903168, 1000000, ?W6)

- md:srl\_compare(903168, 1000000, "\<")

### md:ordered(0.9801)

Yes.

### md:compare(lt, 0.9801, 1)

Yes.

### md:order(0.9801, 1, ?X6)

- md:order(0.9801, 1, "\<")

### md:srl\_compare(9801, 10000, ?Y6)

- md:srl\_compare(9801, 10000, "\<")

### md:ordered(4100)

Yes.

### md:number(4100)

Yes.

### check 1 fails(?Z6, ?A7, ?B7, ?C7, ?D7, ?E7)

No answers.

### check 1 holds(Gent, \[Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)

Yes.

### check 1 holds(Gent, \[Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

Yes.

### arrives(\[Gent, Brugge, Oostende\], 2400, 0.01, 0.9408, 0.99)

Yes.

### arrives(\[Gent, Kortrijk, Brugge, Oostende\], 4100, 0.018, 0.903168, 0.9801)

Yes.
