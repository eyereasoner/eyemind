# Proof in Logic Markdown

## Answers

### ends(?order, ?last)

- ends(headphones, 2026-03-18)
- ends(jacket, 2026-03-18)
- ends(language course, 2026-03-16)
- ends(coffee machine, 2026-04-24)

### excluded(?order, ?article)

- excluded(engraved ring, article 16(c))
- excluded(face cream, article 16(e))
- excluded(boiler repair, article 16(a))

### late(?order, ?days)

- late(jacket, 2)

### refund(?order, ?euros, ?before)

- refund(headphones, 125, 2026-03-29)
- refund(coffee machine, 210, 2026-05-04)
- refund(language course, 300, 2026-03-24)

### wait(?order)

- wait(coffee machine)

## Check results

### withdrawn(?order, ?day)

- [x] withdrawn(headphones, 2026-03-15)
- [x] withdrawn(jacket, 2026-03-20)
- [x] withdrawn(engraved ring, 2026-03-06)
- [x] withdrawn(face cream, 2026-03-09)
- [x] withdrawn(coffee machine, 2026-04-20)
- [x] withdrawn(language course, 2026-03-10)
- [x] withdrawn(boiler repair, 2026-03-05)

### refund(?order, ?euros, ?before)

- [x] refund(headphones, 125, 2026-03-29)
- [x] refund(coffee machine, 210, 2026-05-04)
- [x] refund(language course, 300, 2026-03-24)

## Steps

### question 1(headphones, 2026-03-18)

Clause 47, line 129:

?order = headphones, ?last = 2026-03-18

- ends(headphones, 2026-03-18)

### ends(headphones, 2026-03-18)

Clause 40, line 79:

?order = headphones, ?first = 2026-03-04, ?kind = goods, ?ordered = 2026-03-01, ?told = 2026-03-01, ?last = 2026-03-18

- starts(headphones, 2026-03-04)
- order(headphones, goods, 2026-03-01, 2026-03-01)
- ?told must be a number or a date
- ?first must be a number or a date
- 2026-03-01 \<= 2026-03-04
- ?first must be a number or a date
- 2026-03-18 = 2026-03-04 + 14
- not final(headphones)

### starts(headphones, 2026-03-04)

Clause 38, line 70:

?order = headphones, ?ordered = 2026-03-01, ?told = 2026-03-01, ?day = 2026-03-04

- order(headphones, goods, 2026-03-01, 2026-03-01)
- arrived(headphones, 2026-03-04)

### question 1(jacket, 2026-03-18)

Clause 47, line 129:

?order = jacket, ?last = 2026-03-18

- ends(jacket, 2026-03-18)

### ends(jacket, 2026-03-18)

Clause 40, line 79:

?order = jacket, ?first = 2026-03-04, ?kind = goods, ?ordered = 2026-03-01, ?told = 2026-03-01, ?last = 2026-03-18

- starts(jacket, 2026-03-04)
- order(jacket, goods, 2026-03-01, 2026-03-01)
- ?told must be a number or a date
- ?first must be a number or a date
- 2026-03-01 \<= 2026-03-04
- ?first must be a number or a date
- 2026-03-18 = 2026-03-04 + 14
- not final(jacket)

### starts(jacket, 2026-03-04)

Clause 38, line 70:

?order = jacket, ?ordered = 2026-03-01, ?told = 2026-03-01, ?day = 2026-03-04

- order(jacket, goods, 2026-03-01, 2026-03-01)
- arrived(jacket, 2026-03-04)

### question 1(language course, 2026-03-16)

Clause 47, line 129:

?order = language course, ?last = 2026-03-16

- ends(language course, 2026-03-16)

### ends(language course, 2026-03-16)

Clause 40, line 79:

?order = language course, ?first = 2026-03-02, ?kind = service, ?ordered = 2026-03-02, ?told = 2026-03-02, ?last = 2026-03-16

- starts(language course, 2026-03-02)
- order(language course, service, 2026-03-02, 2026-03-02)
- ?told must be a number or a date
- ?first must be a number or a date
- 2026-03-02 \<= 2026-03-02
- ?first must be a number or a date
- 2026-03-16 = 2026-03-02 + 14
- not final(language course)

### starts(language course, 2026-03-02)

Clause 39, line 75:

?order = language course, ?ordered = 2026-03-02, ?told = 2026-03-02

- order(language course, service, 2026-03-02, 2026-03-02)

### question 1(coffee machine, 2026-04-24)

Clause 47, line 129:

?order = coffee machine, ?last = 2026-04-24

- ends(coffee machine, 2026-04-24)

### ends(coffee machine, 2026-04-24)

Clause 41, line 89:

?order = coffee machine, ?first = 2026-03-04, ?kind = goods, ?ordered = 2026-03-01, ?told = 2026-04-10, ?last = 2026-04-24

- starts(coffee machine, 2026-03-04)
- order(coffee machine, goods, 2026-03-01, 2026-04-10)
- ?told must be a number or a date
- ?first must be a number or a date
- 2026-04-10 \> 2026-03-04
- ?told must be a number or a date
- 2026-04-24 = 2026-04-10 + 14
- not final(coffee machine)

### starts(coffee machine, 2026-03-04)

Clause 38, line 70:

?order = coffee machine, ?ordered = 2026-03-01, ?told = 2026-04-10, ?day = 2026-03-04

- order(coffee machine, goods, 2026-03-01, 2026-04-10)
- arrived(coffee machine, 2026-03-04)

### starts(engraved ring, 2026-03-05)

Clause 38, line 70:

?order = engraved ring, ?ordered = 2026-03-02, ?told = 2026-03-02, ?day = 2026-03-05

- order(engraved ring, goods, 2026-03-02, 2026-03-02)
- arrived(engraved ring, 2026-03-05)

### starts(face cream, 2026-03-05)

Clause 38, line 70:

?order = face cream, ?ordered = 2026-03-02, ?told = 2026-03-02, ?day = 2026-03-05

- order(face cream, goods, 2026-03-02, 2026-03-02)
- arrived(face cream, 2026-03-05)

### starts(boiler repair, 2026-03-02)

Clause 39, line 75:

?order = boiler repair, ?ordered = 2026-03-02, ?told = 2026-03-02

- order(boiler repair, service, 2026-03-02, 2026-03-02)

### final(engraved ring)

Clause 37, line 66:

?order = engraved ring, ?article = article 16(c)

- excluded(engraved ring, article 16(c))

### excluded(engraved ring, article 16(c))

Clause 36, line 61:

?order = engraved ring, ?what = made for you, ?article = article 16(c)

- is(engraved ring, made for you)
- exception(made for you, article 16(c))

### final(face cream)

Clause 37, line 66:

?order = face cream, ?article = article 16(e)

- excluded(face cream, article 16(e))

### excluded(face cream, article 16(e))

Clause 36, line 61:

?order = face cream, ?what = opened, ?article = article 16(e)

- is(face cream, opened)
- exception(opened, article 16(e))

### final(boiler repair)

Clause 37, line 66:

?order = boiler repair, ?article = article 16(a)

- excluded(boiler repair, article 16(a))

### excluded(boiler repair, article 16(a))

Clause 36, line 61:

?order = boiler repair, ?what = finished, ?article = article 16(a)

- is(boiler repair, finished)
- exception(finished, article 16(a))

### question 2(engraved ring, article 16(c))

Clause 49, line 130:

?order = engraved ring, ?article = article 16(c)

- excluded(engraved ring, article 16(c))

### question 2(face cream, article 16(e))

Clause 49, line 130:

?order = face cream, ?article = article 16(e)

- excluded(face cream, article 16(e))

### question 2(boiler repair, article 16(a))

Clause 49, line 130:

?order = boiler repair, ?article = article 16(a)

- excluded(boiler repair, article 16(a))

### question 3(jacket, 2)

Clause 51, line 131:

?order = jacket, ?days = 2

- late(jacket, 2)

### late(jacket, 2)

Clause 43, line 103:

?order = jacket, ?day = 2026-03-20, ?last = 2026-03-18, ?days = 2

- withdrawn(jacket, 2026-03-20)
- ends(jacket, 2026-03-18)
- ?day must be a number or a date
- ?last must be a number or a date
- 2026-03-20 \> 2026-03-18
- ?day must be a number or a date
- ?last must be a number or a date
- 2 = 2026-03-20 - 2026-03-18

### question 4(headphones, 125, 2026-03-29)

Clause 53, line 132:

?order = headphones, ?euros = 125, ?before = 2026-03-29

- refund(headphones, 125, 2026-03-29)

### refund(headphones, 125, 2026-03-29)

Clause 44, line 110:

?order = headphones, ?day = 2026-03-15, ?before = 2026-03-29, ?some = ?A, ?what = ?B, `List0` = \[5, 120\], ?euros = 125

- valid(headphones)
- withdrawn(headphones, 2026-03-15)
- ?day must be a number or a date
- 2026-03-29 = 2026-03-15 + 14
- every ?A for paid(headphones, ?B, ?A), ?some must be a number: \[5, 120\]
- 125 = sum(\[5, 120\])

### valid(headphones)

Clause 42, line 97:

?order = headphones, ?day = 2026-03-15, ?last = 2026-03-18

- withdrawn(headphones, 2026-03-15)
- ends(headphones, 2026-03-18)
- ?day must be a number or a date
- ?last must be a number or a date
- 2026-03-15 \<= 2026-03-18

### 125 = sum(\[5, 120\])

Clause 267:

`L` = \[5, 120\], `N` = 125

- md:added(\[5, 120\], 0, none, 125)

### question 4(coffee machine, 210, 2026-05-04)

Clause 53, line 132:

?order = coffee machine, ?euros = 210, ?before = 2026-05-04

- refund(coffee machine, 210, 2026-05-04)

### refund(coffee machine, 210, 2026-05-04)

Clause 44, line 110:

?order = coffee machine, ?day = 2026-04-20, ?before = 2026-05-04, ?some = ?A, ?what = ?B, `List0` = \[10, 200\], ?euros = 210

- valid(coffee machine)
- withdrawn(coffee machine, 2026-04-20)
- ?day must be a number or a date
- 2026-05-04 = 2026-04-20 + 14
- every ?A for paid(coffee machine, ?B, ?A), ?some must be a number: \[10, 200\]
- 210 = sum(\[10, 200\])

### valid(coffee machine)

Clause 42, line 97:

?order = coffee machine, ?day = 2026-04-20, ?last = 2026-04-24

- withdrawn(coffee machine, 2026-04-20)
- ends(coffee machine, 2026-04-24)
- ?day must be a number or a date
- ?last must be a number or a date
- 2026-04-20 \<= 2026-04-24

### 210 = sum(\[10, 200\])

Clause 267:

`L` = \[10, 200\], `N` = 210

- md:added(\[10, 200\], 0, none, 210)

### question 4(language course, 300, 2026-03-24)

Clause 53, line 132:

?order = language course, ?euros = 300, ?before = 2026-03-24

- refund(language course, 300, 2026-03-24)

### refund(language course, 300, 2026-03-24)

Clause 44, line 110:

?order = language course, ?day = 2026-03-10, ?before = 2026-03-24, ?some = ?A, ?what = ?B, `List0` = \[300\], ?euros = 300

- valid(language course)
- withdrawn(language course, 2026-03-10)
- ?day must be a number or a date
- 2026-03-24 = 2026-03-10 + 14
- every ?A for paid(language course, ?B, ?A), ?some must be a number: \[300\]
- 300 = sum(\[300\])

### valid(language course)

Clause 42, line 97:

?order = language course, ?day = 2026-03-10, ?last = 2026-03-16

- withdrawn(language course, 2026-03-10)
- ends(language course, 2026-03-16)
- ?day must be a number or a date
- ?last must be a number or a date
- 2026-03-10 \<= 2026-03-16

### 300 = sum(\[300\])

Clause 267:

`L` = \[300\], `N` = 300

- md:added(\[300\], 0, none, 300)

### question 5(coffee machine)

Clause 55, line 133:

?order = coffee machine

- wait(coffee machine)

### wait(coffee machine)

Clause 46, line 121:

?order = coffee machine, ?ordered = 2026-03-01, ?told = 2026-04-10

- valid(coffee machine)
- order(coffee machine, goods, 2026-03-01, 2026-04-10)
- not back(coffee machine)

### back(headphones)

Clause 45, line 117:

?order = headphones, ?day = 2026-03-16

- returned(headphones, 2026-03-16)

### check 1 holds(headphones, 2026-03-15)

Clause 57, line 139:

?order = headphones, ?day = 2026-03-15, `List0` = \["\[\]"\], `Total0` = 1, ?days = ?C, `List1` = "\[\]", `Total1` = 0, ?article = ?D, `List2` = "\[\]", `Total2` = 0

- withdrawn(headphones, 2026-03-15)
- every "\[\]" for valid(headphones): \["\[\]"\]
- 1 = count(\["\[\]"\])
- every ?C for late(headphones, ?C): \[\]
- 0 = count(\[\])
- every ?D for excluded(headphones, ?D): \[\]
- 0 = count(\[\])
- 1 + 0 + 0 = 1

### check 1 holds(jacket, 2026-03-20)

Clause 57, line 139:

?order = jacket, ?day = 2026-03-20, `List0` = "\[\]", `Total0` = 0, ?days = ?C, `List1` = \[2\], `Total1` = 1, ?article = ?D, `List2` = "\[\]", `Total2` = 0

- withdrawn(jacket, 2026-03-20)
- every "\[\]" for valid(jacket): \[\]
- 0 = count(\[\])
- every ?C for late(jacket, ?C): \[2\]
- 1 = count(\[2\])
- every ?D for excluded(jacket, ?D): \[\]
- 0 = count(\[\])
- 0 + 1 + 0 = 1

### check 1 holds(engraved ring, 2026-03-06)

Clause 57, line 139:

?order = engraved ring, ?day = 2026-03-06, `List0` = "\[\]", `Total0` = 0, ?days = ?C, `List1` = "\[\]", `Total1` = 0, ?article = ?D, `List2` = \[article 16(c)\], `Total2` = 1

- withdrawn(engraved ring, 2026-03-06)
- every "\[\]" for valid(engraved ring): \[\]
- 0 = count(\[\])
- every ?C for late(engraved ring, ?C): \[\]
- 0 = count(\[\])
- every ?D for excluded(engraved ring, ?D): \[article 16(c)\]
- 1 = count(\[article 16(c)\])
- 0 + 0 + 1 = 1

### check 1 holds(face cream, 2026-03-09)

Clause 57, line 139:

?order = face cream, ?day = 2026-03-09, `List0` = "\[\]", `Total0` = 0, ?days = ?C, `List1` = "\[\]", `Total1` = 0, ?article = ?D, `List2` = \[article 16(e)\], `Total2` = 1

- withdrawn(face cream, 2026-03-09)
- every "\[\]" for valid(face cream): \[\]
- 0 = count(\[\])
- every ?C for late(face cream, ?C): \[\]
- 0 = count(\[\])
- every ?D for excluded(face cream, ?D): \[article 16(e)\]
- 1 = count(\[article 16(e)\])
- 0 + 0 + 1 = 1

### check 1 holds(coffee machine, 2026-04-20)

Clause 57, line 139:

?order = coffee machine, ?day = 2026-04-20, `List0` = \["\[\]"\], `Total0` = 1, ?days = ?C, `List1` = "\[\]", `Total1` = 0, ?article = ?D, `List2` = "\[\]", `Total2` = 0

- withdrawn(coffee machine, 2026-04-20)
- every "\[\]" for valid(coffee machine): \["\[\]"\]
- 1 = count(\["\[\]"\])
- every ?C for late(coffee machine, ?C): \[\]
- 0 = count(\[\])
- every ?D for excluded(coffee machine, ?D): \[\]
- 0 = count(\[\])
- 1 + 0 + 0 = 1

### check 1 holds(language course, 2026-03-10)

Clause 57, line 139:

?order = language course, ?day = 2026-03-10, `List0` = \["\[\]"\], `Total0` = 1, ?days = ?C, `List1` = "\[\]", `Total1` = 0, ?article = ?D, `List2` = "\[\]", `Total2` = 0

- withdrawn(language course, 2026-03-10)
- every "\[\]" for valid(language course): \["\[\]"\]
- 1 = count(\["\[\]"\])
- every ?C for late(language course, ?C): \[\]
- 0 = count(\[\])
- every ?D for excluded(language course, ?D): \[\]
- 0 = count(\[\])
- 1 + 0 + 0 = 1

### check 1 holds(boiler repair, 2026-03-05)

Clause 57, line 139:

?order = boiler repair, ?day = 2026-03-05, `List0` = "\[\]", `Total0` = 0, ?days = ?C, `List1` = "\[\]", `Total1` = 0, ?article = ?D, `List2` = \[article 16(a)\], `Total2` = 1

- withdrawn(boiler repair, 2026-03-05)
- every "\[\]" for valid(boiler repair): \[\]
- 0 = count(\[\])
- every ?C for late(boiler repair, ?C): \[\]
- 0 = count(\[\])
- every ?D for excluded(boiler repair, ?D): \[article 16(a)\]
- 1 = count(\[article 16(a)\])
- 0 + 0 + 1 = 1

### check 2 holds(headphones, 125, 2026-03-29)

Clause 61, line 143:

?order = headphones, ?euros = 125, ?before = 2026-03-29, ?last = 2026-03-18

- refund(headphones, 125, 2026-03-29)
- ends(headphones, 2026-03-18)
- ?before must be a number or a date
- ?last must be a number or a date
- 2026-03-29 - 2026-03-18 \<= 14

### check 2 holds(coffee machine, 210, 2026-05-04)

Clause 61, line 143:

?order = coffee machine, ?euros = 210, ?before = 2026-05-04, ?last = 2026-04-24

- refund(coffee machine, 210, 2026-05-04)
- ends(coffee machine, 2026-04-24)
- ?before must be a number or a date
- ?last must be a number or a date
- 2026-05-04 - 2026-04-24 \<= 14

### check 2 holds(language course, 300, 2026-03-24)

Clause 61, line 143:

?order = language course, ?euros = 300, ?before = 2026-03-24, ?last = 2026-03-16

- refund(language course, 300, 2026-03-24)
- ends(language course, 2026-03-16)
- ?before must be a number or a date
- ?last must be a number or a date
- 2026-03-24 - 2026-03-16 \<= 14

## Derived facts

### question 1(?E, ?F)

- question 1(headphones, 2026-03-18)
- question 1(jacket, 2026-03-18)
- question 1(language course, 2026-03-16)
- question 1(coffee machine, 2026-04-24)

### ends(?E, ?F)

- ends(headphones, 2026-03-18)
- ends(jacket, 2026-03-18)
- ends(language course, 2026-03-16)
- ends(coffee machine, 2026-04-24)

### starts(?E, ?F)

- starts(headphones, 2026-03-04)
- starts(jacket, 2026-03-04)
- starts(engraved ring, 2026-03-05)
- starts(face cream, 2026-03-05)
- starts(coffee machine, 2026-03-04)
- starts(language course, 2026-03-02)
- starts(boiler repair, 2026-03-02)

### final(?E)

- final(engraved ring)
- final(face cream)
- final(boiler repair)

### excluded(?E, ?F)

- excluded(engraved ring, article 16(c))
- excluded(face cream, article 16(e))
- excluded(boiler repair, article 16(a))

### question 2(?E, ?F)

- question 2(engraved ring, article 16(c))
- question 2(face cream, article 16(e))
- question 2(boiler repair, article 16(a))

### question 3(?E, ?F)

- question 3(jacket, 2)

### late(?E, ?F)

- late(jacket, 2)

### question 4(?E, ?F, ?G)

- question 4(headphones, 125, 2026-03-29)
- question 4(coffee machine, 210, 2026-05-04)
- question 4(language course, 300, 2026-03-24)

### refund(?E, ?F, ?G)

- refund(headphones, 125, 2026-03-29)
- refund(coffee machine, 210, 2026-05-04)
- refund(language course, 300, 2026-03-24)

### valid(?E)

- valid(headphones)
- valid(coffee machine)
- valid(language course)

### question 5(?E)

- question 5(coffee machine)

### wait(?E)

- wait(coffee machine)

### back(?E)

- back(headphones)

### check 1 holds(?E, ?F)

- check 1 holds(headphones, 2026-03-15)
- check 1 holds(jacket, 2026-03-20)
- check 1 holds(engraved ring, 2026-03-06)
- check 1 holds(face cream, 2026-03-09)
- check 1 holds(coffee machine, 2026-04-20)
- check 1 holds(language course, 2026-03-10)
- check 1 holds(boiler repair, 2026-03-05)

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E, ?F, ?G)

- check 2 holds(headphones, 125, 2026-03-29)
- check 2 holds(coffee machine, 210, 2026-05-04)
- check 2 holds(language course, 300, 2026-03-24)

### check 2 fails(?E, ?F, ?G)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(headphones, 2026-03-18)
- question 1(jacket, 2026-03-18)
- question 1(language course, 2026-03-16)
- question 1(coffee machine, 2026-04-24)

### ends(?C, ?D)

- ends(headphones, 2026-03-18)
- ends(jacket, 2026-03-18)
- ends(language course, 2026-03-16)
- ends(coffee machine, 2026-04-24)

### starts(?E, ?F)

- starts(headphones, 2026-03-04)
- starts(jacket, 2026-03-04)
- starts(engraved ring, 2026-03-05)
- starts(face cream, 2026-03-05)
- starts(coffee machine, 2026-03-04)
- starts(language course, 2026-03-02)
- starts(boiler repair, 2026-03-02)

### md:ordered(2026-03-01)

Yes.

### md:number(2026-03-01)

No.

### md:ordered(2026-03-04)

Yes.

### md:number(2026-03-04)

No.

### md:compare(le, 2026-03-01, 2026-03-04)

Yes.

### md:order(2026-03-01, 2026-03-04, ?G)

- md:order(2026-03-01, 2026-03-04, "\<")

### md:srl\_compare(20260301, 20260304, ?H)

- md:srl\_compare(20260301, 20260304, "\<")

### md:is(?I, md:native(`add(struct('$date', 2026, 3, 4), 14)`, \[2026-03-04\]))

- md:is(2026-03-18, md:native(`add(struct('$date', 2026, 3, 4), 14)`, \[2026-03-04\]))

### md:eval(md:native(`add(struct('$date', 2026, 3, 4), 14)`, \[2026-03-04\]), ?J)

- md:eval(md:native(`add(struct('$date', 2026, 3, 4), 14)`, \[2026-03-04\]), 2026-03-18)

### md:all\_native(\[2026-03-04\])

No.

### md:eval(`add(struct('$date', 2026, 3, 4), 14)`, ?K)

- md:eval(`add(struct('$date', 2026, 3, 4), 14)`, 2026-03-18)

### md:eval\_args(\[2026-03-04, 14\], ?L)

- md:eval\_args(\[2026-03-04, 14\], \[2026-03-04, 14\])

### md:apply(add, \[2026-03-04, 14\], ?M)

- md:apply(add, \[2026-03-04, 14\], 2026-03-18)

### md:calculate(add, \[2026-03-04, 14\], ?N)

No answers.

### md:dated(add, 2026-03-04, 14, ?O)

- md:dated(add, 2026-03-04, 14, 2026-03-18)

### md:day\_number(2026-03-04, ?P)

- md:day\_number(2026-03-04, 20516)

### md:day\_of(20530, ?Q)

- md:day\_of(20530, 2026-03-18)

### md:date\_of(20530, ?R)

- md:date\_of(20530, 2026-03-18)

### md:day\_step(add, 2026-03-04, 14)

Yes.

### final(headphones)

No.

### final(jacket)

No.

### md:ordered(2026-03-02)

Yes.

### md:number(2026-03-02)

No.

### md:ordered(2026-03-05)

Yes.

### md:number(2026-03-05)

No.

### md:compare(le, 2026-03-02, 2026-03-05)

Yes.

### md:order(2026-03-02, 2026-03-05, ?S)

- md:order(2026-03-02, 2026-03-05, "\<")

### md:srl\_compare(20260302, 20260305, ?T)

- md:srl\_compare(20260302, 20260305, "\<")

### md:is(?I, md:native(`add(struct('$date', 2026, 3, 5), 14)`, \[2026-03-05\]))

- md:is(2026-03-19, md:native(`add(struct('$date', 2026, 3, 5), 14)`, \[2026-03-05\]))

### md:eval(md:native(`add(struct('$date', 2026, 3, 5), 14)`, \[2026-03-05\]), ?U)

- md:eval(md:native(`add(struct('$date', 2026, 3, 5), 14)`, \[2026-03-05\]), 2026-03-19)

### md:all\_native(\[2026-03-05\])

No.

### md:eval(`add(struct('$date', 2026, 3, 5), 14)`, ?V)

- md:eval(`add(struct('$date', 2026, 3, 5), 14)`, 2026-03-19)

### md:eval\_args(\[2026-03-05, 14\], ?W)

- md:eval\_args(\[2026-03-05, 14\], \[2026-03-05, 14\])

### md:apply(add, \[2026-03-05, 14\], ?X)

- md:apply(add, \[2026-03-05, 14\], 2026-03-19)

### md:calculate(add, \[2026-03-05, 14\], ?Y)

No answers.

### md:dated(add, 2026-03-05, 14, ?Z)

- md:dated(add, 2026-03-05, 14, 2026-03-19)

### md:day\_number(2026-03-05, ?A1)

- md:day\_number(2026-03-05, 20517)

### md:day\_of(20531, ?B1)

- md:day\_of(20531, 2026-03-19)

### md:date\_of(20531, ?C1)

- md:date\_of(20531, 2026-03-19)

### md:day\_step(add, 2026-03-05, 14)

Yes.

### final(engraved ring)

Yes.

### final(face cream)

Yes.

### md:ordered(2026-04-10)

Yes.

### md:number(2026-04-10)

No.

### md:compare(le, 2026-04-10, 2026-03-04)

No.

### md:order(2026-04-10, 2026-03-04, ?D1)

- md:order(2026-04-10, 2026-03-04, "\>")

### md:srl\_compare(20260410, 20260304, ?E1)

- md:srl\_compare(20260410, 20260304, "\>")

### md:compare(le, 2026-03-02, 2026-03-02)

Yes.

### md:order(2026-03-02, 2026-03-02, ?F1)

- md:order(2026-03-02, 2026-03-02, "=")

### md:srl\_compare(20260302, 20260302, ?G1)

- md:srl\_compare(20260302, 20260302, "=")

### md:is(?I, md:native(`add(struct('$date', 2026, 3, 2), 14)`, \[2026-03-02\]))

- md:is(2026-03-16, md:native(`add(struct('$date', 2026, 3, 2), 14)`, \[2026-03-02\]))

### md:eval(md:native(`add(struct('$date', 2026, 3, 2), 14)`, \[2026-03-02\]), ?H1)

- md:eval(md:native(`add(struct('$date', 2026, 3, 2), 14)`, \[2026-03-02\]), 2026-03-16)

### md:all\_native(\[2026-03-02\])

No.

### md:eval(`add(struct('$date', 2026, 3, 2), 14)`, ?I1)

- md:eval(`add(struct('$date', 2026, 3, 2), 14)`, 2026-03-16)

### md:eval\_args(\[2026-03-02, 14\], ?J1)

- md:eval\_args(\[2026-03-02, 14\], \[2026-03-02, 14\])

### md:apply(add, \[2026-03-02, 14\], ?K1)

- md:apply(add, \[2026-03-02, 14\], 2026-03-16)

### md:calculate(add, \[2026-03-02, 14\], ?L1)

No answers.

### md:dated(add, 2026-03-02, 14, ?M1)

- md:dated(add, 2026-03-02, 14, 2026-03-16)

### md:day\_number(2026-03-02, ?N1)

- md:day\_number(2026-03-02, 20514)

### md:day\_of(20528, ?O1)

- md:day\_of(20528, 2026-03-16)

### md:date\_of(20528, ?P1)

- md:date\_of(20528, 2026-03-16)

### md:day\_step(add, 2026-03-02, 14)

Yes.

### final(language course)

No.

### final(boiler repair)

Yes.

### md:compare(gt, 2026-03-01, 2026-03-04)

No.

### md:compare(gt, 2026-03-02, 2026-03-05)

No.

### md:compare(gt, 2026-04-10, 2026-03-04)

Yes.

### md:is(?Q1, md:native(`add(struct('$date', 2026, 4, 10), 14)`, \[2026-04-10\]))

- md:is(2026-04-24, md:native(`add(struct('$date', 2026, 4, 10), 14)`, \[2026-04-10\]))

### md:eval(md:native(`add(struct('$date', 2026, 4, 10), 14)`, \[2026-04-10\]), ?R1)

- md:eval(md:native(`add(struct('$date', 2026, 4, 10), 14)`, \[2026-04-10\]), 2026-04-24)

### md:all\_native(\[2026-04-10\])

No.

### md:eval(`add(struct('$date', 2026, 4, 10), 14)`, ?S1)

- md:eval(`add(struct('$date', 2026, 4, 10), 14)`, 2026-04-24)

### md:eval\_args(\[2026-04-10, 14\], ?T1)

- md:eval\_args(\[2026-04-10, 14\], \[2026-04-10, 14\])

### md:apply(add, \[2026-04-10, 14\], ?U1)

- md:apply(add, \[2026-04-10, 14\], 2026-04-24)

### md:calculate(add, \[2026-04-10, 14\], ?V1)

No answers.

### md:dated(add, 2026-04-10, 14, ?W1)

- md:dated(add, 2026-04-10, 14, 2026-04-24)

### md:day\_number(2026-04-10, ?X1)

- md:day\_number(2026-04-10, 20553)

### md:day\_of(20567, ?Y1)

- md:day\_of(20567, 2026-04-24)

### md:date\_of(20567, ?Z1)

- md:date\_of(20567, 2026-04-24)

### md:day\_step(add, 2026-04-10, 14)

Yes.

### final(coffee machine)

No.

### md:compare(gt, 2026-03-02, 2026-03-02)

No.

### excluded(?A2, ?B2)

- excluded(engraved ring, article 16(c))
- excluded(face cream, article 16(e))
- excluded(boiler repair, article 16(a))

### question 2(?C2, ?D2)

- question 2(engraved ring, article 16(c))
- question 2(face cream, article 16(e))
- question 2(boiler repair, article 16(a))

### question 3(?E2, ?F2)

- question 3(jacket, 2)

### late(?G2, ?H2)

- late(jacket, 2)

### ends(headphones, ?I2)

- ends(headphones, 2026-03-18)

### md:ordered(2026-03-15)

Yes.

### md:number(2026-03-15)

No.

### md:ordered(2026-03-18)

Yes.

### md:number(2026-03-18)

No.

### md:compare(gt, 2026-03-15, 2026-03-18)

No.

### md:order(2026-03-15, 2026-03-18, ?J2)

- md:order(2026-03-15, 2026-03-18, "\<")

### md:srl\_compare(20260315, 20260318, ?K2)

- md:srl\_compare(20260315, 20260318, "\<")

### ends(jacket, ?I2)

- ends(jacket, 2026-03-18)

### md:ordered(2026-03-20)

Yes.

### md:number(2026-03-20)

No.

### md:compare(gt, 2026-03-20, 2026-03-18)

Yes.

### md:order(2026-03-20, 2026-03-18, ?L2)

- md:order(2026-03-20, 2026-03-18, "\>")

### md:srl\_compare(20260320, 20260318, ?M2)

- md:srl\_compare(20260320, 20260318, "\>")

### md:is(?N2, md:native(`sub(struct('$date', 2026, 3, 20), struct('$date', 2026, 3, 18))`, \[2026-03-20, 2026-03-18\]))

- md:is(2, md:native(`sub(struct('$date', 2026, 3, 20), struct('$date', 2026, 3, 18))`, \[2026-03-20, 2026-03-18\]))

### md:eval(md:native(`sub(struct('$date', 2026, 3, 20), struct('$date', 2026, 3, 18))`, \[2026-03-20, 2026-03-18\]), ?O2)

- md:eval(md:native(`sub(struct('$date', 2026, 3, 20), struct('$date', 2026, 3, 18))`, \[2026-03-20, 2026-03-18\]), 2)

### md:all\_native(\[2026-03-20, 2026-03-18\])

No.

### md:eval(`sub(struct('$date', 2026, 3, 20), struct('$date', 2026, 3, 18))`, ?P2)

- md:eval(`sub(struct('$date', 2026, 3, 20), struct('$date', 2026, 3, 18))`, 2)

### md:eval\_args(\[2026-03-20, 2026-03-18\], ?Q2)

- md:eval\_args(\[2026-03-20, 2026-03-18\], \[2026-03-20, 2026-03-18\])

### md:apply(sub, \[2026-03-20, 2026-03-18\], ?R2)

- md:apply(sub, \[2026-03-20, 2026-03-18\], 2)

### md:calculate(sub, \[2026-03-20, 2026-03-18\], ?S2)

No answers.

### md:dated(sub, 2026-03-20, 2026-03-18, ?T2)

- md:dated(sub, 2026-03-20, 2026-03-18, 2)

### md:day\_number(2026-03-20, ?U2)

- md:day\_number(2026-03-20, 20532)

### md:day\_number(2026-03-18, ?V2)

- md:day\_number(2026-03-18, 20530)

### md:day\_step(sub, 2026-03-20, 2026-03-18)

Yes.

### ends(engraved ring, ?I2)

No answers.

### ends(face cream, ?I2)

No answers.

### ends(coffee machine, ?I2)

- ends(coffee machine, 2026-04-24)

### md:ordered(2026-04-20)

Yes.

### md:number(2026-04-20)

No.

### md:ordered(2026-04-24)

Yes.

### md:number(2026-04-24)

No.

### md:compare(gt, 2026-04-20, 2026-04-24)

No.

### md:order(2026-04-20, 2026-04-24, ?W2)

- md:order(2026-04-20, 2026-04-24, "\<")

### md:srl\_compare(20260420, 20260424, ?X2)

- md:srl\_compare(20260420, 20260424, "\<")

### ends(language course, ?I2)

- ends(language course, 2026-03-16)

### md:ordered(2026-03-10)

Yes.

### md:number(2026-03-10)

No.

### md:ordered(2026-03-16)

Yes.

### md:number(2026-03-16)

No.

### md:compare(gt, 2026-03-10, 2026-03-16)

No.

### md:order(2026-03-10, 2026-03-16, ?Y2)

- md:order(2026-03-10, 2026-03-16, "\<")

### md:srl\_compare(20260310, 20260316, ?Z2)

- md:srl\_compare(20260310, 20260316, "\<")

### ends(boiler repair, ?I2)

No answers.

### question 4(?A3, ?B3, ?C3)

- question 4(headphones, 125, 2026-03-29)
- question 4(coffee machine, 210, 2026-05-04)
- question 4(language course, 300, 2026-03-24)

### refund(?D3, ?E3, ?F3)

- refund(headphones, 125, 2026-03-29)
- refund(coffee machine, 210, 2026-05-04)
- refund(language course, 300, 2026-03-24)

### valid(?G3)

- valid(headphones)
- valid(coffee machine)
- valid(language course)

### md:is(?H3, md:native(`add(struct('$date', 2026, 3, 15), 14)`, \[2026-03-15\]))

- md:is(2026-03-29, md:native(`add(struct('$date', 2026, 3, 15), 14)`, \[2026-03-15\]))

### md:eval(md:native(`add(struct('$date', 2026, 3, 15), 14)`, \[2026-03-15\]), ?I3)

- md:eval(md:native(`add(struct('$date', 2026, 3, 15), 14)`, \[2026-03-15\]), 2026-03-29)

### md:all\_native(\[2026-03-15\])

No.

### md:eval(`add(struct('$date', 2026, 3, 15), 14)`, ?J3)

- md:eval(`add(struct('$date', 2026, 3, 15), 14)`, 2026-03-29)

### md:eval\_args(\[2026-03-15, 14\], ?K3)

- md:eval\_args(\[2026-03-15, 14\], \[2026-03-15, 14\])

### md:apply(add, \[2026-03-15, 14\], ?L3)

- md:apply(add, \[2026-03-15, 14\], 2026-03-29)

### md:calculate(add, \[2026-03-15, 14\], ?M3)

No answers.

### md:dated(add, 2026-03-15, 14, ?N3)

- md:dated(add, 2026-03-15, 14, 2026-03-29)

### md:day\_number(2026-03-15, ?O3)

- md:day\_number(2026-03-15, 20527)

### md:day\_of(20541, ?P3)

- md:day\_of(20541, 2026-03-29)

### md:date\_of(20541, ?Q3)

- md:date\_of(20541, 2026-03-29)

### md:day\_step(add, 2026-03-15, 14)

Yes.

### md:number(120)

Yes.

### md:number(5)

Yes.

### md:sum(\[5, 120\], ?R3)

- md:sum(\[5, 120\], 125)

### md:is(?H3, md:native(`add(struct('$date', 2026, 4, 20), 14)`, \[2026-04-20\]))

- md:is(2026-05-04, md:native(`add(struct('$date', 2026, 4, 20), 14)`, \[2026-04-20\]))

### md:eval(md:native(`add(struct('$date', 2026, 4, 20), 14)`, \[2026-04-20\]), ?S3)

- md:eval(md:native(`add(struct('$date', 2026, 4, 20), 14)`, \[2026-04-20\]), 2026-05-04)

### md:all\_native(\[2026-04-20\])

No.

### md:eval(`add(struct('$date', 2026, 4, 20), 14)`, ?T3)

- md:eval(`add(struct('$date', 2026, 4, 20), 14)`, 2026-05-04)

### md:eval\_args(\[2026-04-20, 14\], ?U3)

- md:eval\_args(\[2026-04-20, 14\], \[2026-04-20, 14\])

### md:apply(add, \[2026-04-20, 14\], ?V3)

- md:apply(add, \[2026-04-20, 14\], 2026-05-04)

### md:calculate(add, \[2026-04-20, 14\], ?W3)

No answers.

### md:dated(add, 2026-04-20, 14, ?X3)

- md:dated(add, 2026-04-20, 14, 2026-05-04)

### md:day\_number(2026-04-20, ?Y3)

- md:day\_number(2026-04-20, 20563)

### md:day\_of(20577, ?Z3)

- md:day\_of(20577, 2026-05-04)

### md:date\_of(20577, ?A4)

- md:date\_of(20577, 2026-05-04)

### md:day\_step(add, 2026-04-20, 14)

Yes.

### md:number(200)

Yes.

### md:number(10)

Yes.

### md:sum(\[10, 200\], ?R3)

- md:sum(\[10, 200\], 210)

### md:is(?H3, md:native(`add(struct('$date', 2026, 3, 10), 14)`, \[2026-03-10\]))

- md:is(2026-03-24, md:native(`add(struct('$date', 2026, 3, 10), 14)`, \[2026-03-10\]))

### md:eval(md:native(`add(struct('$date', 2026, 3, 10), 14)`, \[2026-03-10\]), ?B4)

- md:eval(md:native(`add(struct('$date', 2026, 3, 10), 14)`, \[2026-03-10\]), 2026-03-24)

### md:all\_native(\[2026-03-10\])

No.

### md:eval(`add(struct('$date', 2026, 3, 10), 14)`, ?C4)

- md:eval(`add(struct('$date', 2026, 3, 10), 14)`, 2026-03-24)

### md:eval\_args(\[2026-03-10, 14\], ?D4)

- md:eval\_args(\[2026-03-10, 14\], \[2026-03-10, 14\])

### md:apply(add, \[2026-03-10, 14\], ?E4)

- md:apply(add, \[2026-03-10, 14\], 2026-03-24)

### md:calculate(add, \[2026-03-10, 14\], ?F4)

No answers.

### md:dated(add, 2026-03-10, 14, ?G4)

- md:dated(add, 2026-03-10, 14, 2026-03-24)

### md:day\_number(2026-03-10, ?H4)

- md:day\_number(2026-03-10, 20522)

### md:day\_of(20536, ?I4)

- md:day\_of(20536, 2026-03-24)

### md:date\_of(20536, ?J4)

- md:date\_of(20536, 2026-03-24)

### md:day\_step(add, 2026-03-10, 14)

Yes.

### md:number(300)

Yes.

### md:sum(\[300\], ?R3)

- md:sum(\[300\], 300)

### md:added(\[300\], 0, none, ?K4)

- md:added(\[300\], 0, none, 300)

### md:run(sum, \[300\], ?L4, ?M4)

No answers.

### md:exactly(0, 300, ?N4)

- md:exactly(0, 300, 300)

### md:added("\[\]", 300, none, ?O4)

- md:added("\[\]", 300, none, 300)

### md:added(\[10, 200\], 0, none, ?P4)

- md:added(\[10, 200\], 0, none, 210)

### md:run(sum, \[10, 200\], ?Q4, ?R4)

No answers.

### md:exactly(0, 10, ?S4)

- md:exactly(0, 10, 10)

### md:added(\[200\], 10, none, ?T4)

- md:added(\[200\], 10, none, 210)

### md:run(sum, \[200\], ?U4, ?V4)

No answers.

### md:exactly(10, 200, ?W4)

- md:exactly(10, 200, 210)

### md:added("\[\]", 210, none, ?X4)

- md:added("\[\]", 210, none, 210)

### md:added(\[5, 120\], 0, none, ?Y4)

- md:added(\[5, 120\], 0, none, 125)

### md:run(sum, \[5, 120\], ?Z4, ?A5)

No answers.

### md:exactly(0, 5, ?B5)

- md:exactly(0, 5, 5)

### md:added(\[120\], 5, none, ?C5)

- md:added(\[120\], 5, none, 125)

### md:run(sum, \[120\], ?D5, ?E5)

No answers.

### md:exactly(5, 120, ?F5)

- md:exactly(5, 120, 125)

### md:added("\[\]", 125, none, ?G5)

- md:added("\[\]", 125, none, 125)

### md:compare(le, 2026-03-15, 2026-03-18)

Yes.

### md:compare(le, 2026-03-20, 2026-03-18)

No.

### md:compare(le, 2026-04-20, 2026-04-24)

Yes.

### md:compare(le, 2026-03-10, 2026-03-16)

Yes.

### question 5(?H5)

- question 5(coffee machine)

### wait(?I5)

- wait(coffee machine)

### back(headphones)

Yes.

### back(coffee machine)

No.

### check 1 holds(?J5, ?K5)

- check 1 holds(headphones, 2026-03-15)
- check 1 holds(jacket, 2026-03-20)
- check 1 holds(engraved ring, 2026-03-06)
- check 1 holds(face cream, 2026-03-09)
- check 1 holds(coffee machine, 2026-04-20)
- check 1 holds(language course, 2026-03-10)
- check 1 holds(boiler repair, 2026-03-05)

### valid(headphones)

Yes.

### md:count(\["\[\]"\], ?L5)

- md:count(\["\[\]"\], 1)

### late(headphones, ?M5)

No answers.

### md:count("\[\]", ?N5)

- md:count("\[\]", 0)

### excluded(headphones, ?O5)

No answers.

### md:compare(eq, md:native(`add(add(1, 0), 0)`, \[1, 0, 0\]), 1)

Yes.

### md:eval(md:native(`add(add(1, 0), 0)`, \[1, 0, 0\]), ?P5)

- md:eval(md:native(`add(add(1, 0), 0)`, \[1, 0, 0\]), 1)

### md:all\_native(\[1, 0, 0\])

Yes.

### md:all\_native(\[0\])

Yes.

### md:order(1, 1, ?Q5)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?R5)

- md:srl\_compare(1, 1, "=")

### valid(jacket)

No.

### late(jacket, ?M5)

- late(jacket, 2)

### md:count(\[2\], ?N5)

- md:count(\[2\], 1)

### excluded(jacket, ?O5)

No answers.

### md:compare(eq, md:native(`add(add(0, 1), 0)`, \[0, 1, 0\]), 1)

Yes.

### md:eval(md:native(`add(add(0, 1), 0)`, \[0, 1, 0\]), ?S5)

- md:eval(md:native(`add(add(0, 1), 0)`, \[0, 1, 0\]), 1)

### md:all\_native(\[0, 1, 0\])

Yes.

### valid(engraved ring)

No.

### late(engraved ring, ?M5)

No answers.

### excluded(engraved ring, ?O5)

- excluded(engraved ring, article 16(c))

### md:count(\[article 16(c)\], ?T5)

- md:count(\[article 16(c)\], 1)

### md:compare(eq, md:native(`add(add(0, 0), 1)`, \[0, 0, 1\]), 1)

Yes.

### md:eval(md:native(`add(add(0, 0), 1)`, \[0, 0, 1\]), ?U5)

- md:eval(md:native(`add(add(0, 0), 1)`, \[0, 0, 1\]), 1)

### md:all\_native(\[0, 0, 1\])

Yes.

### md:all\_native(\[1\])

Yes.

### valid(face cream)

No.

### late(face cream, ?M5)

No answers.

### excluded(face cream, ?O5)

- excluded(face cream, article 16(e))

### md:count(\[article 16(e)\], ?T5)

- md:count(\[article 16(e)\], 1)

### valid(coffee machine)

Yes.

### late(coffee machine, ?M5)

No answers.

### excluded(coffee machine, ?O5)

No answers.

### valid(language course)

Yes.

### late(language course, ?M5)

No answers.

### excluded(language course, ?O5)

No answers.

### valid(boiler repair)

No.

### late(boiler repair, ?M5)

No answers.

### excluded(boiler repair, ?O5)

- excluded(boiler repair, article 16(a))

### md:count(\[article 16(a)\], ?T5)

- md:count(\[article 16(a)\], 1)

### check 1 fails(?V5, ?W5)

No answers.

### check 1 holds(headphones, 2026-03-15)

Yes.

### check 1 holds(jacket, 2026-03-20)

Yes.

### check 1 holds(engraved ring, 2026-03-06)

Yes.

### check 1 holds(face cream, 2026-03-09)

Yes.

### check 1 holds(coffee machine, 2026-04-20)

Yes.

### check 1 holds(language course, 2026-03-10)

Yes.

### check 1 holds(boiler repair, 2026-03-05)

Yes.

### check 2 holds(?X5, ?Y5, ?Z5)

- check 2 holds(headphones, 125, 2026-03-29)
- check 2 holds(coffee machine, 210, 2026-05-04)
- check 2 holds(language course, 300, 2026-03-24)

### md:ordered(2026-03-29)

Yes.

### md:number(2026-03-29)

No.

### md:compare(le, md:native(`sub(struct('$date', 2026, 3, 29), struct('$date', 2026, 3, 18))`, \[2026-03-29, 2026-03-18\]), 14)

Yes.

### md:eval(md:native(`sub(struct('$date', 2026, 3, 29), struct('$date', 2026, 3, 18))`, \[2026-03-29, 2026-03-18\]), ?A6)

- md:eval(md:native(`sub(struct('$date', 2026, 3, 29), struct('$date', 2026, 3, 18))`, \[2026-03-29, 2026-03-18\]), 11)

### md:all\_native(\[2026-03-29, 2026-03-18\])

No.

### md:eval(`sub(struct('$date', 2026, 3, 29), struct('$date', 2026, 3, 18))`, ?B6)

- md:eval(`sub(struct('$date', 2026, 3, 29), struct('$date', 2026, 3, 18))`, 11)

### md:eval\_args(\[2026-03-29, 2026-03-18\], ?C6)

- md:eval\_args(\[2026-03-29, 2026-03-18\], \[2026-03-29, 2026-03-18\])

### md:apply(sub, \[2026-03-29, 2026-03-18\], ?D6)

- md:apply(sub, \[2026-03-29, 2026-03-18\], 11)

### md:calculate(sub, \[2026-03-29, 2026-03-18\], ?E6)

No answers.

### md:dated(sub, 2026-03-29, 2026-03-18, ?F6)

- md:dated(sub, 2026-03-29, 2026-03-18, 11)

### md:day\_number(2026-03-29, ?G6)

- md:day\_number(2026-03-29, 20541)

### md:day\_step(sub, 2026-03-29, 2026-03-18)

Yes.

### md:order(11, 14, ?H6)

- md:order(11, 14, "\<")

### md:srl\_compare(11, 14, ?I6)

- md:srl\_compare(11, 14, "\<")

### md:ordered(2026-05-04)

Yes.

### md:number(2026-05-04)

No.

### md:compare(le, md:native(`sub(struct('$date', 2026, 5, 4), struct('$date', 2026, 4, 24))`, \[2026-05-04, 2026-04-24\]), 14)

Yes.

### md:eval(md:native(`sub(struct('$date', 2026, 5, 4), struct('$date', 2026, 4, 24))`, \[2026-05-04, 2026-04-24\]), ?J6)

- md:eval(md:native(`sub(struct('$date', 2026, 5, 4), struct('$date', 2026, 4, 24))`, \[2026-05-04, 2026-04-24\]), 10)

### md:all\_native(\[2026-05-04, 2026-04-24\])

No.

### md:eval(`sub(struct('$date', 2026, 5, 4), struct('$date', 2026, 4, 24))`, ?K6)

- md:eval(`sub(struct('$date', 2026, 5, 4), struct('$date', 2026, 4, 24))`, 10)

### md:eval\_args(\[2026-05-04, 2026-04-24\], ?L6)

- md:eval\_args(\[2026-05-04, 2026-04-24\], \[2026-05-04, 2026-04-24\])

### md:apply(sub, \[2026-05-04, 2026-04-24\], ?M6)

- md:apply(sub, \[2026-05-04, 2026-04-24\], 10)

### md:calculate(sub, \[2026-05-04, 2026-04-24\], ?N6)

No answers.

### md:dated(sub, 2026-05-04, 2026-04-24, ?O6)

- md:dated(sub, 2026-05-04, 2026-04-24, 10)

### md:day\_number(2026-05-04, ?P6)

- md:day\_number(2026-05-04, 20577)

### md:day\_number(2026-04-24, ?Q6)

- md:day\_number(2026-04-24, 20567)

### md:day\_step(sub, 2026-05-04, 2026-04-24)

Yes.

### md:order(10, 14, ?R6)

- md:order(10, 14, "\<")

### md:srl\_compare(10, 14, ?S6)

- md:srl\_compare(10, 14, "\<")

### md:ordered(2026-03-24)

Yes.

### md:number(2026-03-24)

No.

### md:compare(le, md:native(`sub(struct('$date', 2026, 3, 24), struct('$date', 2026, 3, 16))`, \[2026-03-24, 2026-03-16\]), 14)

Yes.

### md:eval(md:native(`sub(struct('$date', 2026, 3, 24), struct('$date', 2026, 3, 16))`, \[2026-03-24, 2026-03-16\]), ?T6)

- md:eval(md:native(`sub(struct('$date', 2026, 3, 24), struct('$date', 2026, 3, 16))`, \[2026-03-24, 2026-03-16\]), 8)

### md:all\_native(\[2026-03-24, 2026-03-16\])

No.

### md:eval(`sub(struct('$date', 2026, 3, 24), struct('$date', 2026, 3, 16))`, ?U6)

- md:eval(`sub(struct('$date', 2026, 3, 24), struct('$date', 2026, 3, 16))`, 8)

### md:eval\_args(\[2026-03-24, 2026-03-16\], ?V6)

- md:eval\_args(\[2026-03-24, 2026-03-16\], \[2026-03-24, 2026-03-16\])

### md:apply(sub, \[2026-03-24, 2026-03-16\], ?W6)

- md:apply(sub, \[2026-03-24, 2026-03-16\], 8)

### md:calculate(sub, \[2026-03-24, 2026-03-16\], ?X6)

No answers.

### md:dated(sub, 2026-03-24, 2026-03-16, ?Y6)

- md:dated(sub, 2026-03-24, 2026-03-16, 8)

### md:day\_number(2026-03-24, ?Z6)

- md:day\_number(2026-03-24, 20536)

### md:day\_number(2026-03-16, ?A7)

- md:day\_number(2026-03-16, 20528)

### md:day\_step(sub, 2026-03-24, 2026-03-16)

Yes.

### md:order(8, 14, ?B7)

- md:order(8, 14, "\<")

### md:srl\_compare(8, 14, ?C7)

- md:srl\_compare(8, 14, "\<")

### check 2 fails(?D7, ?E7, ?F7)

No answers.

### check 2 holds(headphones, 125, 2026-03-29)

Yes.

### check 2 holds(coffee machine, 210, 2026-05-04)

Yes.

### check 2 holds(language course, 300, 2026-03-24)

Yes.

### ends(headphones, 2026-03-18)

Yes.

### ends(coffee machine, 2026-04-24)

Yes.

### ends(language course, 2026-03-16)

Yes.

### late(jacket, 2)

Yes.

### refund(headphones, 125, 2026-03-29)

Yes.

### refund(coffee machine, 210, 2026-05-04)

Yes.

### refund(language course, 300, 2026-03-24)

Yes.

### wait(coffee machine)

Yes.

### wait(headphones)

No.

### wait(engraved ring)

No.

### wait(language course)

No.

### excluded(boiler repair, article 16(a))

Yes.

### excluded(boiler repair, article 16(c))

No.

### md:added(\[300\], 0, none, 300)

Yes.

### md:added("\[\]", 300, none, 300)

Yes.

### md:added(\[10, 200\], 0, none, 210)

Yes.

### md:added(\[200\], 10, none, 210)

Yes.

### md:added("\[\]", 210, none, 210)

Yes.

### md:added(\[5, 120\], 0, none, 125)

Yes.

### md:added(\[120\], 5, none, 125)

Yes.

### md:added("\[\]", 125, none, 125)

Yes.
