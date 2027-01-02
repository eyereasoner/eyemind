# Proof in Logic Markdown

## Answers

### advice(?charger, ?price)

- advice(fleet22, 6000)

### problem(?charger, ?why, ?its, ?ours)

- problem(legacy22, has another connector, type2, ccs2)
- problem(rapid50, needs more power than the site has, 80, 60)
- problem(budget11, is too slow, 11, 22)

### upgrade(?charger, ?extra)

- upgrade(rapid50, 20)

## Check results

### advice(?charger, ?price)

- [x] advice(fleet22, 6000)

### problem(?charger, ?why, ?its, ?ours)

- [x] problem(legacy22, has another connector, type2, ccs2)
- [x] problem(rapid50, needs more power than the site has, 80, 60)
- [x] problem(budget11, is too slow, 11, 22)

## Steps

### question 1(fleet22, 6000)

Clause 14, line 72:

?charger = fleet22, ?price = 6000

- advice(fleet22, 6000)

### advice(fleet22, 6000)

Clause 12, line 57:

?charger = fleet22, ?price = 6000, ?any = ?A, ?other = ?B, `List0` = \[6000\], `Total0` = 6000

- fits(fleet22, 6000)
- every ?A for fits(?B, ?A), ?any must be a number or a date: \[6000\]
- 6000 = min(\[6000\])
- ?price must be a number
- 6000 = 6000

### fits(fleet22, 6000)

Clause 11, line 52:

?charger = fleet22, ?kw = 22, ?needs = 45, ?plug = ccs2, ?phases = three phases, ?price = 6000

- charger(fleet22, 22, 45, ccs2, three phases, 6000)
- not refused(fleet22)

### 6000 = min(\[6000\])

Clause 212:

`A` = 6000, `As` = "\[\]", `V` = 6000

- md:furthest(min, "\[\]", 6000, 6000)

### refused(legacy22)

Clause 10, line 48:

?charger = legacy22, ?why = has another connector, ?its = type2, ?ours = ccs2

- problem(legacy22, has another connector, type2, ccs2)

### problem(legacy22, has another connector, type2, ccs2)

Clause 8, line 36:

?site = depot, ?has = 60, ?speed = 22, ?connector = ccs2, ?supply = three phases, ?charger = legacy22, ?kw = 22, ?needs = 45, ?plug = type2, ?phases = three phases, ?price = 3500

- site(depot, 60, 22, ccs2, three phases)
- charger(legacy22, 22, 45, type2, three phases, 3500)
- type2 \!= ccs2

### refused(rapid50)

Clause 10, line 48:

?charger = rapid50, ?why = needs more power than the site has, ?its = 80, ?ours = 60

- problem(rapid50, needs more power than the site has, 80, 60)

### problem(rapid50, needs more power than the site has, 80, 60)

Clause 6, line 24:

?site = depot, ?has = 60, ?speed = 22, ?connector = ccs2, ?supply = three phases, ?charger = rapid50, ?kw = 50, ?needs = 80, ?plug = ccs2, ?phases = three phases, ?price = 9000

- site(depot, 60, 22, ccs2, three phases)
- charger(rapid50, 50, 80, ccs2, three phases, 9000)
- ?needs must be a number or a date
- ?has must be a number or a date
- 80 \> 60

### refused(budget11)

Clause 10, line 48:

?charger = budget11, ?why = is too slow, ?its = 11, ?ours = 22

- problem(budget11, is too slow, 11, 22)

### problem(budget11, is too slow, 11, 22)

Clause 7, line 30:

?site = depot, ?has = 60, ?speed = 22, ?connector = ccs2, ?supply = three phases, ?charger = budget11, ?kw = 11, ?needs = 25, ?plug = ccs2, ?phases = three phases, ?price = 2200

- site(depot, 60, 22, ccs2, three phases)
- charger(budget11, 11, 25, ccs2, three phases, 2200)
- ?kw must be a number or a date
- ?speed must be a number or a date
- 11 \< 22

### question 2(legacy22, has another connector, type2, ccs2)

Clause 16, line 73:

?charger = legacy22, ?why = has another connector, ?its = type2, ?ours = ccs2

- problem(legacy22, has another connector, type2, ccs2)

### question 2(rapid50, needs more power than the site has, 80, 60)

Clause 16, line 73:

?charger = rapid50, ?why = needs more power than the site has, ?its = 80, ?ours = 60

- problem(rapid50, needs more power than the site has, 80, 60)

### question 2(budget11, is too slow, 11, 22)

Clause 16, line 73:

?charger = budget11, ?why = is too slow, ?its = 11, ?ours = 22

- problem(budget11, is too slow, 11, 22)

### question 3(rapid50, 20)

Clause 18, line 74:

?charger = rapid50, ?extra = 20

- upgrade(rapid50, 20)

### upgrade(rapid50, 20)

Clause 13, line 64:

?charger = rapid50, ?needs = 80, ?has = 60, ?why = ?C, ?its = ?D, ?ours = ?E, `List0` = \[\[needs more power than the site has, 80, 60\]\], `Total0` = 1, ?extra = 20

- problem(rapid50, needs more power than the site has, 80, 60)
- every \[?C, ?D, ?E\] for problem(rapid50, ?C, ?D, ?E): \[\[needs more power than the site has, 80, 60\]\]
- 1 = count(\[\[needs more power than the site has, 80, 60\]\])
- 1 = 1
- ?needs must be a number
- ?has must be a number
- 20 = 80 - 60

### check 1 holds(fleet22, 6000)

Clause 20, line 80:

?charger = fleet22, ?price = 6000, ?kw = 22, ?needs = 45, ?plug = ccs2, ?phases = three phases, ?site = depot, ?has = 60, ?speed = 22

- advice(fleet22, 6000)
- charger(fleet22, 22, 45, ccs2, three phases, 6000)
- site(depot, 60, 22, ccs2, three phases)
- ?kw must be a number or a date
- ?speed must be a number or a date
- 22 \>= 22
- ?needs must be a number or a date
- ?has must be a number or a date
- 45 \<= 60

### check 2 holds(legacy22, has another connector, type2, ccs2)

Clause 24, line 87:

?charger = legacy22, ?why = has another connector, ?its = type2, ?ours = ccs2, ?kw = 22, ?needs = 45, ?plug = type2, ?phases = three phases, ?price = 3500, ?any = ?F, ?x = ?G, ?y = ?H, `List0` = \[\[has another connector, type2, ccs2\]\], `Total0` = 1

- problem(legacy22, has another connector, type2, ccs2)
- charger(legacy22, 22, 45, type2, three phases, 3500)
- type2 \!= ccs2
- every \[?F, ?G, ?H\] for problem(legacy22, ?F, ?G, ?H): \[\[has another connector, type2, ccs2\]\]
- 1 = count(\[\[has another connector, type2, ccs2\]\])
- 1 = 1

### check 2 holds(rapid50, needs more power than the site has, 80, 60)

Clause 24, line 87:

?charger = rapid50, ?why = needs more power than the site has, ?its = 80, ?ours = 60, ?kw = 50, ?needs = 80, ?plug = ccs2, ?phases = three phases, ?price = 9000, ?any = ?F, ?x = ?G, ?y = ?H, `List0` = \[\[needs more power than the site has, 80, 60\]\], `Total0` = 1

- problem(rapid50, needs more power than the site has, 80, 60)
- charger(rapid50, 50, 80, ccs2, three phases, 9000)
- 80 \!= 60
- every \[?F, ?G, ?H\] for problem(rapid50, ?F, ?G, ?H): \[\[needs more power than the site has, 80, 60\]\]
- 1 = count(\[\[needs more power than the site has, 80, 60\]\])
- 1 = 1

### check 2 holds(budget11, is too slow, 11, 22)

Clause 24, line 87:

?charger = budget11, ?why = is too slow, ?its = 11, ?ours = 22, ?kw = 11, ?needs = 25, ?plug = ccs2, ?phases = three phases, ?price = 2200, ?any = ?F, ?x = ?G, ?y = ?H, `List0` = \[\[is too slow, 11, 22\]\], `Total0` = 1

- problem(budget11, is too slow, 11, 22)
- charger(budget11, 11, 25, ccs2, three phases, 2200)
- 11 \!= 22
- every \[?F, ?G, ?H\] for problem(budget11, ?F, ?G, ?H): \[\[is too slow, 11, 22\]\]
- 1 = count(\[\[is too slow, 11, 22\]\])
- 1 = 1

## Derived facts

### question 1(?I, ?J)

- question 1(fleet22, 6000)

### advice(?I, ?J)

- advice(fleet22, 6000)

### fits(?I, ?J)

- fits(fleet22, 6000)

### refused(?I)

- refused(legacy22)
- refused(rapid50)
- refused(budget11)

### problem(?I, ?J, ?K, ?L)

- problem(legacy22, has another connector, type2, ccs2)
- problem(rapid50, needs more power than the site has, 80, 60)
- problem(budget11, is too slow, 11, 22)

### question 2(?I, ?J, ?K, ?L)

- question 2(legacy22, has another connector, type2, ccs2)
- question 2(rapid50, needs more power than the site has, 80, 60)
- question 2(budget11, is too slow, 11, 22)

### question 3(?I, ?J)

- question 3(rapid50, 20)

### upgrade(?I, ?J)

- upgrade(rapid50, 20)

### check 1 holds(?I, ?J)

- check 1 holds(fleet22, 6000)

### check 1 fails(?I, ?J)

No answers.

### check 2 holds(?I, ?J, ?K, ?L)

- check 2 holds(legacy22, has another connector, type2, ccs2)
- check 2 holds(rapid50, needs more power than the site has, 80, 60)
- check 2 holds(budget11, is too slow, 11, 22)

### check 2 fails(?I, ?J, ?K, ?L)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(fleet22, 6000)

### advice(?C, ?D)

- advice(fleet22, 6000)

### fits(?E, ?F)

- fits(fleet22, 6000)

### md:ordered(6000)

Yes.

### md:number(6000)

Yes.

### md:min(\[6000\], ?G)

- md:min(\[6000\], 6000)

### md:compare(eq, 6000, 6000)

Yes.

### md:order(6000, 6000, ?H)

- md:order(6000, 6000, "=")

### md:srl\_compare(6000, 6000, ?I)

- md:srl\_compare(6000, 6000, "=")

### md:furthest(min, "\[\]", 6000, ?J)

- md:furthest(min, "\[\]", 6000, 6000)

### refused(fleet22)

No.

### refused(rapid50)

Yes.

### refused(budget11)

Yes.

### refused(legacy22)

Yes.

### problem(?K, ?L, ?M, ?N)

- problem(legacy22, has another connector, type2, ccs2)
- problem(rapid50, needs more power than the site has, 80, 60)
- problem(budget11, is too slow, 11, 22)

### md:ordered(45)

Yes.

### md:number(45)

Yes.

### md:ordered(60)

Yes.

### md:number(60)

Yes.

### md:compare(gt, 45, 60)

No.

### md:order(45, 60, ?O)

- md:order(45, 60, "\<")

### md:srl\_compare(45, 60, ?P)

- md:srl\_compare(45, 60, "\<")

### md:ordered(80)

Yes.

### md:number(80)

Yes.

### md:compare(gt, 80, 60)

Yes.

### md:order(80, 60, ?Q)

- md:order(80, 60, "\>")

### md:srl\_compare(80, 60, ?R)

- md:srl\_compare(80, 60, "\>")

### md:ordered(25)

Yes.

### md:number(25)

Yes.

### md:compare(gt, 25, 60)

No.

### md:order(25, 60, ?S)

- md:order(25, 60, "\<")

### md:srl\_compare(25, 60, ?T)

- md:srl\_compare(25, 60, "\<")

### md:ordered(22)

Yes.

### md:number(22)

Yes.

### md:compare(lt, 22, 22)

No.

### md:order(22, 22, ?U)

- md:order(22, 22, "=")

### md:srl\_compare(22, 22, ?V)

- md:srl\_compare(22, 22, "=")

### md:ordered(50)

Yes.

### md:number(50)

Yes.

### md:compare(lt, 50, 22)

No.

### md:order(50, 22, ?W)

- md:order(50, 22, "\>")

### md:srl\_compare(50, 22, ?X)

- md:srl\_compare(50, 22, "\>")

### md:ordered(11)

Yes.

### md:number(11)

Yes.

### md:compare(lt, 11, 22)

Yes.

### md:order(11, 22, ?Y)

- md:order(11, 22, "\<")

### md:srl\_compare(11, 22, ?Z)

- md:srl\_compare(11, 22, "\<")

### question 2(?A1, ?B1, ?C1, ?D1)

- question 2(legacy22, has another connector, type2, ccs2)
- question 2(rapid50, needs more power than the site has, 80, 60)
- question 2(budget11, is too slow, 11, 22)

### question 3(?E1, ?F1)

- question 3(rapid50, 20)

### upgrade(?G1, ?H1)

- upgrade(rapid50, 20)

### problem(?I1, needs more power than the site has, ?J1, ?K1)

- problem(rapid50, needs more power than the site has, 80, 60)

### problem(rapid50, ?L1, ?M1, ?N1)

- problem(rapid50, needs more power than the site has, 80, 60)

### md:count(\[\[needs more power than the site has, 80, 60\]\], ?O1)

- md:count(\[\[needs more power than the site has, 80, 60\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?P1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?Q1)

- md:srl\_compare(1, 1, "=")

### md:is(?R1, md:native(`sub(80, 60)`, \[80, 60\]))

- md:is(20, md:native(`sub(80, 60)`, \[80, 60\]))

### md:eval(md:native(`sub(80, 60)`, \[80, 60\]), ?S1)

- md:eval(md:native(`sub(80, 60)`, \[80, 60\]), 20)

### md:all\_native(\[80, 60\])

Yes.

### md:all\_native("\[\]")

Yes.

### check 1 holds(?T1, ?U1)

- check 1 holds(fleet22, 6000)

### md:compare(ge, 22, 22)

Yes.

### md:compare(le, 45, 60)

Yes.

### check 1 fails(?V1, ?W1)

No answers.

### check 1 holds(fleet22, 6000)

Yes.

### check 2 holds(?X1, ?Y1, ?Z1, ?A2)

- check 2 holds(legacy22, has another connector, type2, ccs2)
- check 2 holds(rapid50, needs more power than the site has, 80, 60)
- check 2 holds(budget11, is too slow, 11, 22)

### problem(legacy22, ?B2, ?C2, ?D2)

- problem(legacy22, has another connector, type2, ccs2)

### md:count(\[\[has another connector, type2, ccs2\]\], ?E2)

- md:count(\[\[has another connector, type2, ccs2\]\], 1)

### problem(budget11, ?B2, ?C2, ?D2)

- problem(budget11, is too slow, 11, 22)

### md:count(\[\[is too slow, 11, 22\]\], ?E2)

- md:count(\[\[is too slow, 11, 22\]\], 1)

### check 2 fails(?F2, ?G2, ?H2, ?I2)

No answers.

### check 2 holds(legacy22, has another connector, type2, ccs2)

Yes.

### check 2 holds(rapid50, needs more power than the site has, 80, 60)

Yes.

### check 2 holds(budget11, is too slow, 11, 22)

Yes.

### advice(fleet22, 6000)

Yes.

### upgrade(rapid50, 20)

Yes.

### problem(budget11, is too slow, 11, 22)

Yes.

### problem(legacy22, has another connector, type2, ccs2)

Yes.

### md:furthest(min, "\[\]", 6000, 6000)

Yes.
