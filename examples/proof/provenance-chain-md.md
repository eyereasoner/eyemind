# Proof in Logic Markdown

## Answers

### problem(?data, ?source, ?steps, ?way)

- problem(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- problem(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### answers(?team, ?person, ?data)

- answers(open data team, Ben, asthma risk map)
- answers(press office, Cleo, risk dashboard)

### clear(?data)

- clear(monthly air report)

## Check results

### problem(?data, ?source, ?steps, ?way)

- [x] problem(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- [x] problem(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### clear(?data)

- [x] clear(monthly air report)

## Steps

### question 1(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])

Clause 25, line 74:

?data = asthma risk map, ?source = hospital admissions, ?steps = 2, ?way = \[asthma risk map, admissions by district, hospital admissions\]

- problem(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])

### problem(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])

Clause 21, line 51:

?data = asthma risk map, ?source = hospital admissions, ?steps = 2, ?way = \[asthma risk map, admissions by district, hospital admissions\]

- published(asthma risk map)
- rests(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- restricted(hospital admissions)

### rests(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])

Clause 20, line 43:

?data = asthma risk map, ?from = admissions by district, ?source = hospital admissions, ?n = 1, ?way = \[admissions by district, hospital admissions\], ?most = 10, ?next = 2

- made(asthma risk map, admissions by district)
- rests(admissions by district, hospital admissions, 1, \[admissions by district, hospital admissions\])
- steps(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 10

### rests(admissions by district, hospital admissions, 1, \[admissions by district, hospital admissions\])

Clause 19, line 39:

?data = admissions by district, ?source = hospital admissions

- made(admissions by district, hospital admissions)

### question 1(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

Clause 25, line 74:

?data = risk dashboard, ?source = hospital admissions, ?steps = 3, ?way = \[risk dashboard, asthma risk map, admissions by district, hospital admissions\]

- problem(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### problem(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

Clause 21, line 51:

?data = risk dashboard, ?source = hospital admissions, ?steps = 3, ?way = \[risk dashboard, asthma risk map, admissions by district, hospital admissions\]

- published(risk dashboard)
- rests(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])
- restricted(hospital admissions)

### rests(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

Clause 20, line 43:

?data = risk dashboard, ?from = asthma risk map, ?source = hospital admissions, ?n = 2, ?way = \[asthma risk map, admissions by district, hospital admissions\], ?most = 10, ?next = 3

- made(risk dashboard, asthma risk map)
- rests(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- steps(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 10

### rests(asthma risk map, admissions by district, 1, \[asthma risk map, admissions by district\])

Clause 19, line 39:

?data = asthma risk map, ?source = admissions by district

- made(asthma risk map, admissions by district)

### rests(asthma risk map, air quality readings, 1, \[asthma risk map, air quality readings\])

Clause 19, line 39:

?data = asthma risk map, ?source = air quality readings

- made(asthma risk map, air quality readings)

### rests(risk dashboard, asthma risk map, 1, \[risk dashboard, asthma risk map\])

Clause 19, line 39:

?data = risk dashboard, ?source = asthma risk map

- made(risk dashboard, asthma risk map)

### rests(monthly air report, air quality readings, 1, \[monthly air report, air quality readings\])

Clause 19, line 39:

?data = monthly air report, ?source = air quality readings

- made(monthly air report, air quality readings)

### rests(risk dashboard, admissions by district, 2, \[risk dashboard, asthma risk map, admissions by district\])

Clause 20, line 43:

?data = risk dashboard, ?from = asthma risk map, ?source = admissions by district, ?n = 1, ?way = \[asthma risk map, admissions by district\], ?most = 10, ?next = 2

- made(risk dashboard, asthma risk map)
- rests(asthma risk map, admissions by district, 1, \[asthma risk map, admissions by district\])
- steps(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 10

### rests(risk dashboard, air quality readings, 2, \[risk dashboard, asthma risk map, air quality readings\])

Clause 20, line 43:

?data = risk dashboard, ?from = asthma risk map, ?source = air quality readings, ?n = 1, ?way = \[asthma risk map, air quality readings\], ?most = 10, ?next = 2

- made(risk dashboard, asthma risk map)
- rests(asthma risk map, air quality readings, 1, \[asthma risk map, air quality readings\])
- steps(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 10

### question 2(open data team, Ben, asthma risk map)

Clause 27, line 75:

?team = open data team, ?person = Ben, ?data = asthma risk map

- answers(open data team, Ben, asthma risk map)

### answers(open data team, Ben, asthma risk map)

Clause 23, line 61:

?data = asthma risk map, ?team = open data team, ?person = Ben

- tainted(asthma risk map)
- team(asthma risk map, open data team)
- person(asthma risk map, Ben)

### tainted(asthma risk map)

Clause 22, line 57:

?data = asthma risk map, ?source = hospital admissions, ?steps = 2, ?way = \[asthma risk map, admissions by district, hospital admissions\]

- problem(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])

### question 2(press office, Cleo, risk dashboard)

Clause 27, line 75:

?team = press office, ?person = Cleo, ?data = risk dashboard

- answers(press office, Cleo, risk dashboard)

### answers(press office, Cleo, risk dashboard)

Clause 23, line 61:

?data = risk dashboard, ?team = press office, ?person = Cleo

- tainted(risk dashboard)
- team(risk dashboard, press office)
- person(risk dashboard, Cleo)

### tainted(risk dashboard)

Clause 22, line 57:

?data = risk dashboard, ?source = hospital admissions, ?steps = 3, ?way = \[risk dashboard, asthma risk map, admissions by district, hospital admissions\]

- problem(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### question 3(monthly air report)

Clause 29, line 76:

?data = monthly air report

- clear(monthly air report)

### clear(monthly air report)

Clause 24, line 67:

?data = monthly air report

- published(monthly air report)
- not tainted(monthly air report)

### check 1 holds(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])

Clause 31, line 82:

?data = asthma risk map, ?source = hospital admissions, ?steps = 2, ?way = \[asthma risk map, admissions by district, hospital admissions\], `Length0` = 3

- problem(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- restricted(hospital admissions)
- published(asthma risk map)
- asthma risk map in \[asthma risk map, admissions by district, hospital admissions\]
- hospital admissions in \[asthma risk map, admissions by district, hospital admissions\]
- 3 = length(\[asthma risk map, admissions by district, hospital admissions\])
- ?steps must be a number
- 3 = 2 + 1

### check 1 holds(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

Clause 31, line 82:

?data = risk dashboard, ?source = hospital admissions, ?steps = 3, ?way = \[risk dashboard, asthma risk map, admissions by district, hospital admissions\], `Length0` = 4

- problem(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])
- restricted(hospital admissions)
- published(risk dashboard)
- risk dashboard in \[risk dashboard, asthma risk map, admissions by district, hospital admissions\]
- hospital admissions in \[risk dashboard, asthma risk map, admissions by district, hospital admissions\]
- 4 = length(\[risk dashboard, asthma risk map, admissions by district, hospital admissions\])
- ?steps must be a number
- 4 = 3 + 1

### check 2 holds(monthly air report)

Clause 35, line 90:

?data = monthly air report, ?team = open data team, ?any = ?A, ?person = ?B, `List0` = "\[\]", `Total0` = 0

- clear(monthly air report)
- team(monthly air report, open data team)
- every \[?A, ?B\] for answers(?A, ?B, monthly air report): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?C, ?D, ?E, ?F)

- question 1(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- question 1(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### problem(?C, ?D, ?E, ?F)

- problem(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- problem(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### rests(?C, ?D, ?E, ?F)

- rests(admissions by district, hospital admissions, 1, \[admissions by district, hospital admissions\])
- rests(asthma risk map, admissions by district, 1, \[asthma risk map, admissions by district\])
- rests(asthma risk map, air quality readings, 1, \[asthma risk map, air quality readings\])
- rests(risk dashboard, asthma risk map, 1, \[risk dashboard, asthma risk map\])
- rests(monthly air report, air quality readings, 1, \[monthly air report, air quality readings\])
- rests(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- rests(risk dashboard, admissions by district, 2, \[risk dashboard, asthma risk map, admissions by district\])
- rests(risk dashboard, air quality readings, 2, \[risk dashboard, asthma risk map, air quality readings\])
- rests(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### question 2(?C, ?D, ?E)

- question 2(open data team, Ben, asthma risk map)
- question 2(press office, Cleo, risk dashboard)

### answers(?C, ?D, ?E)

- answers(open data team, Ben, asthma risk map)
- answers(press office, Cleo, risk dashboard)

### tainted(?C)

- tainted(asthma risk map)
- tainted(risk dashboard)

### question 3(?C)

- question 3(monthly air report)

### clear(?C)

- clear(monthly air report)

### check 1 holds(?C, ?D, ?E, ?F)

- check 1 holds(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- check 1 holds(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### check 1 fails(?C, ?D, ?E, ?F)

No answers.

### check 2 holds(?C)

- check 2 holds(monthly air report)

### check 2 fails(?C)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- question 1(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### problem(?E, ?F, ?G, ?H)

- problem(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- problem(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### rests(asthma risk map, ?I, ?J, ?K)

- rests(asthma risk map, admissions by district, 1, \[asthma risk map, admissions by district\])
- rests(asthma risk map, air quality readings, 1, \[asthma risk map, air quality readings\])
- rests(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])

### rests(risk dashboard, ?I, ?J, ?K)

- rests(risk dashboard, asthma risk map, 1, \[risk dashboard, asthma risk map\])
- rests(risk dashboard, admissions by district, 2, \[risk dashboard, asthma risk map, admissions by district\])
- rests(risk dashboard, air quality readings, 2, \[risk dashboard, asthma risk map, air quality readings\])
- rests(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### rests(monthly air report, ?I, ?J, ?K)

- rests(monthly air report, air quality readings, 1, \[monthly air report, air quality readings\])

### rests(hospital admissions, ?L, ?M, ?N)

No answers.

### rests(admissions by district, ?L, ?M, ?N)

- rests(admissions by district, hospital admissions, 1, \[admissions by district, hospital admissions\])

### rests(air quality readings, ?L, ?M, ?N)

No answers.

### question 2(?O, ?P, ?Q)

- question 2(open data team, Ben, asthma risk map)
- question 2(press office, Cleo, risk dashboard)

### answers(?R, ?S, ?T)

- answers(open data team, Ben, asthma risk map)
- answers(press office, Cleo, risk dashboard)

### tainted(?U)

- tainted(asthma risk map)
- tainted(risk dashboard)

### question 3(?V)

- question 3(monthly air report)

### clear(?W)

- clear(monthly air report)

### tainted(asthma risk map)

Yes.

### tainted(risk dashboard)

Yes.

### tainted(monthly air report)

No.

### check 1 holds(?X, ?Y, ?Z, ?A1)

- check 1 holds(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])
- check 1 holds(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

### md:in(asthma risk map, \[asthma risk map, admissions by district, hospital admissions\])

Yes.

### md:list(\[asthma risk map, admissions by district, hospital admissions\])

Yes.

### md:member(asthma risk map, \[asthma risk map, admissions by district, hospital admissions\])

Yes.

### md:member(asthma risk map, \[admissions by district, hospital admissions\])

No.

### md:member(asthma risk map, \[hospital admissions\])

No.

### md:member(asthma risk map, "\[\]")

No.

### md:in(hospital admissions, \[asthma risk map, admissions by district, hospital admissions\])

Yes.

### md:member(hospital admissions, \[asthma risk map, admissions by district, hospital admissions\])

Yes.

### md:member(hospital admissions, \[admissions by district, hospital admissions\])

Yes.

### md:member(hospital admissions, \[hospital admissions\])

Yes.

### md:member(hospital admissions, "\[\]")

No.

### md:length(\[asthma risk map, admissions by district, hospital admissions\], ?B1)

- md:length(\[asthma risk map, admissions by district, hospital admissions\], 3)

### md:in(risk dashboard, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

Yes.

### md:list(\[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

Yes.

### md:member(risk dashboard, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

Yes.

### md:member(risk dashboard, \[asthma risk map, admissions by district, hospital admissions\])

No.

### md:member(risk dashboard, \[admissions by district, hospital admissions\])

No.

### md:member(risk dashboard, \[hospital admissions\])

No.

### md:member(risk dashboard, "\[\]")

No.

### md:in(hospital admissions, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

Yes.

### md:member(hospital admissions, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

Yes.

### md:length(\[risk dashboard, asthma risk map, admissions by district, hospital admissions\], ?B1)

- md:length(\[risk dashboard, asthma risk map, admissions by district, hospital admissions\], 4)

### check 1 fails(?C1, ?D1, ?E1, ?F1)

No answers.

### check 1 holds(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])

Yes.

### check 1 holds(risk dashboard, hospital admissions, 3, \[risk dashboard, asthma risk map, admissions by district, hospital admissions\])

Yes.

### check 2 holds(?G1)

- check 2 holds(monthly air report)

### answers(?H1, ?I1, monthly air report)

No answers.

### md:count("\[\]", ?J1)

- md:count("\[\]", 0)

### check 2 fails(?K1)

No answers.

### check 2 holds(monthly air report)

Yes.

### problem(asthma risk map, hospital admissions, 2, \[asthma risk map, admissions by district, hospital admissions\])

Yes.

### answers(press office, Cleo, risk dashboard)

Yes.

### clear(monthly air report)

Yes.

### clear(asthma risk map)

No.
