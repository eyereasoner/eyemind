# Proof in Logic Markdown

## Answers

### citizen(?who)

- citizen(Anna)
- citizen(Eve)
- citizen(Gwen)
- citizen(Ben)

### qualifies(?parent, ?child)

- qualifies(Gwen, Hugo)
- qualifies(Farid, Anna)
- qualifies(Anna, Ben)
- qualifies(Anna, Jo)

## Check results

### qualifies(?parent, ?child)

- [x] qualifies(Gwen, Hugo)
- [x] qualifies(Farid, Anna)
- [x] qualifies(Anna, Ben)
- [x] qualifies(Anna, Jo)

### citizen(?who)

- [x] citizen(Anna)
- [x] citizen(Eve)
- [x] citizen(Gwen)
- [x] citizen(Ben)

## Steps

### question 1(Anna)

Clause 22, line 68:

?who = Anna

- citizen(Anna)

### citizen(Anna)

Clause 20, line 52:

?child = Anna, ?birthday = 1990-05-12, ?start = 1983-01-01, ?parent = Farid

- born(Anna, UK, 1990-05-12)
- start(1983-01-01)
- qualifies(Farid, Anna)
- ?birthday must be a number or a date
- ?start must be a number or a date
- 1990-05-12 \>= 1983-01-01

### qualifies(Farid, Anna)

Clause 19, line 45:

?parent = Farid, ?child = Anna, ?place = UK, ?birthday = 1990-05-12, ?since = 1975-03-01

- parent(Farid, Anna)
- born(Anna, UK, 1990-05-12)
- settled(Farid, 1975-03-01)
- ?since must be a number or a date
- ?birthday must be a number or a date
- 1975-03-01 \<= 1990-05-12

### question 1(Eve)

Clause 22, line 68:

?who = Eve

- citizen(Eve)

### citizen(Eve)

Clause 21, line 59:

?child = Eve, ?day = 2020-06-01, ?start = 1983-01-01

- found(Eve, UK, 2020-06-01)
- start(1983-01-01)
- ?day must be a number or a date
- ?start must be a number or a date
- 2020-06-01 \>= 1983-01-01
- not contrary(Eve)

### question 1(Gwen)

Clause 22, line 68:

?who = Gwen

- citizen(Gwen)

### citizen(Gwen)

Clause 14, line 30.

### question 1(Ben)

Clause 22, line 68:

?who = Ben

- citizen(Ben)

### citizen(Ben)

Clause 20, line 52:

?child = Ben, ?birthday = 2015-08-20, ?start = 1983-01-01, ?parent = Anna

- born(Ben, UK, 2015-08-20)
- start(1983-01-01)
- qualifies(Anna, Ben)
- ?birthday must be a number or a date
- ?start must be a number or a date
- 2015-08-20 \>= 1983-01-01

### qualifies(Anna, Ben)

Clause 18, line 40:

?parent = Anna, ?child = Ben

- parent(Anna, Ben)
- citizen(Anna)

### qualifies(Gwen, Hugo)

Clause 18, line 40:

?parent = Gwen, ?child = Hugo

- parent(Gwen, Hugo)
- citizen(Gwen)

### qualifies(Anna, Jo)

Clause 18, line 40:

?parent = Anna, ?child = Jo

- parent(Anna, Jo)
- citizen(Anna)

### question 2(Gwen, Hugo)

Clause 24, line 69:

?parent = Gwen, ?child = Hugo

- qualifies(Gwen, Hugo)

### question 2(Farid, Anna)

Clause 24, line 69:

?parent = Farid, ?child = Anna

- qualifies(Farid, Anna)

### question 2(Anna, Ben)

Clause 24, line 69:

?parent = Anna, ?child = Ben

- qualifies(Anna, Ben)

### question 2(Anna, Jo)

Clause 24, line 69:

?parent = Anna, ?child = Jo

- qualifies(Anna, Jo)

### check 1 holds(Gwen, Hugo)

Clause 26, line 73:

?parent = Gwen, ?child = Hugo

- qualifies(Gwen, Hugo)
- parent(Gwen, Hugo)

### check 1 holds(Farid, Anna)

Clause 26, line 73:

?parent = Farid, ?child = Anna

- qualifies(Farid, Anna)
- parent(Farid, Anna)

### check 1 holds(Anna, Ben)

Clause 26, line 73:

?parent = Anna, ?child = Ben

- qualifies(Anna, Ben)
- parent(Anna, Ben)

### check 1 holds(Anna, Jo)

Clause 26, line 73:

?parent = Anna, ?child = Jo

- qualifies(Anna, Jo)
- parent(Anna, Jo)

### check 2 holds(Anna)

Clause 30, line 79:

?who = Anna, ?day = ?A, `List0` = "\[\]", `Total0` = 0, `List1` = "\[\]", `Total1` = 0

- citizen(Anna)
- every ?A for born(Anna, France, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for contrary(Anna): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(Eve)

Clause 30, line 79:

?who = Eve, ?day = ?A, `List0` = "\[\]", `Total0` = 0, `List1` = "\[\]", `Total1` = 0

- citizen(Eve)
- every ?A for born(Eve, France, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for contrary(Eve): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(Gwen)

Clause 30, line 79:

?who = Gwen, ?day = ?A, `List0` = "\[\]", `Total0` = 0, `List1` = "\[\]", `Total1` = 0

- citizen(Gwen)
- every ?A for born(Gwen, France, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for contrary(Gwen): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(Ben)

Clause 30, line 79:

?who = Ben, ?day = ?B, `List0` = "\[\]", `Total0` = 0, `List1` = "\[\]", `Total1` = 0

- citizen(Ben)
- every ?B for born(Ben, France, ?B): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for contrary(Ben): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?C)

- question 1(Anna)
- question 1(Eve)
- question 1(Gwen)
- question 1(Ben)

### citizen(?C)

- citizen(Anna)
- citizen(Eve)
- citizen(Ben)

### qualifies(?C, ?D)

- qualifies(Gwen, Hugo)
- qualifies(Farid, Anna)
- qualifies(Anna, Ben)
- qualifies(Anna, Jo)

### question 2(?C, ?D)

- question 2(Gwen, Hugo)
- question 2(Farid, Anna)
- question 2(Anna, Ben)
- question 2(Anna, Jo)

### check 1 holds(?C, ?D)

- check 1 holds(Gwen, Hugo)
- check 1 holds(Farid, Anna)
- check 1 holds(Anna, Ben)
- check 1 holds(Anna, Jo)

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C)

- check 2 holds(Anna)
- check 2 holds(Eve)
- check 2 holds(Gwen)
- check 2 holds(Ben)

### check 2 fails(?C)

No answers.

## Calls

### question 1(?A)

- question 1(Anna)
- question 1(Eve)
- question 1(Gwen)
- question 1(Ben)

### citizen(?B)

- citizen(Anna)
- citizen(Eve)
- citizen(Ben)
- citizen(Gwen)

### qualifies(?C, Anna)

- qualifies(Farid, Anna)

### md:ordered(1990-05-12)

Yes.

### md:number(1990-05-12)

No.

### md:ordered(1983-01-01)

Yes.

### md:number(1983-01-01)

No.

### md:compare(ge, 1990-05-12, 1983-01-01)

Yes.

### md:order(1990-05-12, 1983-01-01, ?D)

- md:order(1990-05-12, 1983-01-01, "\>")

### md:srl\_compare(19900512, 19830101, ?E)

- md:srl\_compare(19900512, 19830101, "\>")

### qualifies(?C, Ben)

- qualifies(Anna, Ben)

### md:ordered(2015-08-20)

Yes.

### md:number(2015-08-20)

No.

### md:compare(ge, 2015-08-20, 1983-01-01)

Yes.

### md:order(2015-08-20, 1983-01-01, ?F)

- md:order(2015-08-20, 1983-01-01, "\>")

### md:srl\_compare(20150820, 19830101, ?G)

- md:srl\_compare(20150820, 19830101, "\>")

### qualifies(?C, Hugo)

- qualifies(Gwen, Hugo)

### md:ordered(1980-01-01)

Yes.

### md:number(1980-01-01)

No.

### md:compare(ge, 1980-01-01, 1983-01-01)

No.

### md:order(1980-01-01, 1983-01-01, ?H)

- md:order(1980-01-01, 1983-01-01, "\<")

### md:srl\_compare(19800101, 19830101, ?I)

- md:srl\_compare(19800101, 19830101, "\<")

### qualifies(?C, Dara)

No answers.

### md:ordered(2020-06-01)

Yes.

### md:number(2020-06-01)

No.

### md:compare(ge, 2020-06-01, 1983-01-01)

Yes.

### md:order(2020-06-01, 1983-01-01, ?J)

- md:order(2020-06-01, 1983-01-01, "\>")

### md:srl\_compare(20200601, 19830101, ?K)

- md:srl\_compare(20200601, 19830101, "\>")

### md:ordered(2018-01-01)

Yes.

### md:number(2018-01-01)

No.

### md:compare(ge, 2018-01-01, 1983-01-01)

Yes.

### md:order(2018-01-01, 1983-01-01, ?L)

- md:order(2018-01-01, 1983-01-01, "\>")

### md:srl\_compare(20180101, 19830101, ?M)

- md:srl\_compare(20180101, 19830101, "\>")

### citizen(Farid)

No.

### citizen(Anna)

Yes.

### citizen(Gwen)

Yes.

### citizen(Ivan)

No.

### md:ordered(1975-03-01)

Yes.

### md:number(1975-03-01)

No.

### md:compare(le, 1975-03-01, 1990-05-12)

Yes.

### md:order(1975-03-01, 1990-05-12, ?N)

- md:order(1975-03-01, 1990-05-12, "\<")

### md:srl\_compare(19750301, 19900512, ?O)

- md:srl\_compare(19750301, 19900512, "\<")

### md:ordered(2005-01-01)

Yes.

### md:number(2005-01-01)

No.

### md:ordered(2001-03-04)

Yes.

### md:number(2001-03-04)

No.

### md:compare(le, 2005-01-01, 2001-03-04)

No.

### md:order(2005-01-01, 2001-03-04, ?P)

- md:order(2005-01-01, 2001-03-04, "\>")

### md:srl\_compare(20050101, 20010304, ?Q)

- md:srl\_compare(20050101, 20010304, "\>")

### question 2(?R, ?S)

- question 2(Gwen, Hugo)
- question 2(Farid, Anna)
- question 2(Anna, Ben)
- question 2(Anna, Jo)

### qualifies(?T, ?U)

- qualifies(Gwen, Hugo)
- qualifies(Farid, Anna)
- qualifies(Anna, Ben)
- qualifies(Anna, Jo)

### check 1 holds(?V, ?W)

- check 1 holds(Gwen, Hugo)
- check 1 holds(Farid, Anna)
- check 1 holds(Anna, Ben)
- check 1 holds(Anna, Jo)

### check 1 fails(?X, ?Y)

No answers.

### check 1 holds(Gwen, Hugo)

Yes.

### check 1 holds(Farid, Anna)

Yes.

### check 1 holds(Anna, Ben)

Yes.

### check 1 holds(Anna, Jo)

Yes.

### check 2 holds(?Z)

- check 2 holds(Anna)
- check 2 holds(Eve)
- check 2 holds(Gwen)
- check 2 holds(Ben)

### md:count("\[\]", ?A1)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?B1)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?C1)

- md:srl\_compare(0, 0, "=")

### check 2 fails(?D1)

No answers.

### check 2 holds(Anna)

Yes.

### check 2 holds(Eve)

Yes.

### check 2 holds(Ben)

Yes.

### check 2 holds(Gwen)

Yes.

### citizen(Ben)

Yes.

### citizen(Eve)

Yes.

### citizen(Hugo)

No.

### citizen(Dara)

No.

### citizen(Jo)

No.

### citizen(Finn)

No.

### qualifies(Farid, Anna)

Yes.

### qualifies(Anna, Jo)

Yes.

### qualifies(Ivan, Dara)

No.
