# Proof in Logic Markdown

## Answers

### shows(?who, ?condition, ?how)

- shows(Bo, age, note)
- shows(Bo, income, note)
- shows(Ada, age, birth date)
- shows(Ada, income, income data)
- shows(Cleo, income, income data)

### pass(?who)

- pass(Bo)
- pass(Ada)

## Check results

### pass(?who)

- [x] pass(Bo)
- [x] pass(Ada)

### shows(?who, ?condition, note)

- [x] shows(Bo, age, note)
- [x] shows(Bo, income, note)

## Steps

### question 1(Bo, age, note)

Clause 18, line 69:

?who = Bo, ?condition = age, ?how = note

- shows(Bo, age, note)

### shows(Bo, age, note)

Clause 14, line 43:

?who = Bo, ?application = application 2, ?day = 2026-07-01

- applies(Bo, application 2)
- day(2026-07-01)
- note(Bo, application 2, older than 65, 2026-07-01)

### question 1(Bo, income, note)

Clause 18, line 69:

?who = Bo, ?condition = income, ?how = note

- shows(Bo, income, note)

### shows(Bo, income, note)

Clause 16, line 56:

?who = Bo, ?application = application 2, ?year = 2025, ?limit = 20000

- applies(Bo, application 2)
- limit(2025, 20000)
- note(Bo, application 2, less than 20000, 2025)

### question 1(Ada, age, birth date)

Clause 18, line 69:

?who = Ada, ?condition = age, ?how = birth date

- shows(Ada, age, birth date)

### shows(Ada, age, birth date)

Clause 13, line 36:

?who = Ada, ?application = application 1, ?birthday = 1959-04-04, ?last = 1960-07-01

- applies(Ada, application 1)
- born(application 1, 1959-04-04)
- before(1960-07-01)
- ?birthday must be a number or a date
- ?last must be a number or a date
- 1959-04-04 \<= 1960-07-01

### question 1(Ada, income, income data)

Clause 18, line 69:

?who = Ada, ?condition = income, ?how = income data

- shows(Ada, income, income data)

### shows(Ada, income, income data)

Clause 15, line 49:

?who = Ada, ?application = application 1, ?year = 2025, ?euros = 18000, ?limit = 20000

- applies(Ada, application 1)
- earned(application 1, 2025, 18000)
- limit(2025, 20000)
- ?euros must be a number or a date
- ?limit must be a number or a date
- 18000 \< 20000

### question 1(Cleo, income, income data)

Clause 18, line 69:

?who = Cleo, ?condition = income, ?how = income data

- shows(Cleo, income, income data)

### shows(Cleo, income, income data)

Clause 15, line 49:

?who = Cleo, ?application = application 3, ?year = 2025, ?euros = 15000, ?limit = 20000

- applies(Cleo, application 3)
- earned(application 3, 2025, 15000)
- limit(2025, 20000)
- ?euros must be a number or a date
- ?limit must be a number or a date
- 15000 \< 20000

### question 2(Bo)

Clause 20, line 70:

?who = Bo

- pass(Bo)

### pass(Bo)

Clause 17, line 62:

?who = Bo, ?how = note, ?way = note

- shows(Bo, age, note)
- shows(Bo, income, note)

### question 2(Ada)

Clause 20, line 70:

?who = Ada

- pass(Ada)

### pass(Ada)

Clause 17, line 62:

?who = Ada, ?how = birth date, ?way = income data

- shows(Ada, age, birth date)
- shows(Ada, income, income data)

### check 1 holds(Bo)

Clause 22, line 74:

?who = Bo, ?application = application 2, ?condition = ?A, ?how = ?B, `List0` = \[\[age, note\], \[income, note\]\], `Total0` = 2

- pass(Bo)
- applies(Bo, application 2)
- every \[?A, ?B\] for shows(Bo, ?A, ?B): \[\[age, note\], \[income, note\]\]
- 2 = count(\[\[age, note\], \[income, note\]\])
- 2 = 2

### check 1 holds(Ada)

Clause 22, line 74:

?who = Ada, ?application = application 1, ?condition = ?A, ?how = ?B, `List0` = \[\[age, birth date\], \[income, income data\]\], `Total0` = 2

- pass(Ada)
- applies(Ada, application 1)
- every \[?A, ?B\] for shows(Ada, ?A, ?B): \[\[age, birth date\], \[income, income data\]\]
- 2 = count(\[\[age, birth date\], \[income, income data\]\])
- 2 = 2

### check 2 holds(Bo, age)

Clause 26, line 81:

?who = Bo, ?condition = age, ?application = application 2, ?what = older than 65, ?when = 2026-07-01

- shows(Bo, age, note)
- note(Bo, application 2, older than 65, 2026-07-01)
- applies(Bo, application 2)

### check 2 holds(Bo, income)

Clause 26, line 81:

?who = Bo, ?condition = income, ?application = application 2, ?what = older than 65, ?when = 2026-07-01

- shows(Bo, income, note)
- note(Bo, application 2, older than 65, 2026-07-01)
- applies(Bo, application 2)

## Derived facts

### question 1(?C, ?D, ?E)

- question 1(Bo, age, note)
- question 1(Bo, income, note)
- question 1(Ada, age, birth date)
- question 1(Ada, income, income data)
- question 1(Cleo, income, income data)

### shows(?C, ?D, ?E)

- shows(Bo, age, note)
- shows(Bo, income, note)
- shows(Ada, age, birth date)
- shows(Ada, income, income data)
- shows(Cleo, income, income data)

### question 2(?C)

- question 2(Bo)
- question 2(Ada)

### pass(?C)

- pass(Bo)
- pass(Ada)

### check 1 holds(?C)

- check 1 holds(Bo)
- check 1 holds(Ada)

### check 1 fails(?C)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(Bo, age)
- check 2 holds(Bo, income)

### check 2 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(Bo, age, note)
- question 1(Bo, income, note)
- question 1(Ada, age, birth date)
- question 1(Ada, income, income data)
- question 1(Cleo, income, income data)

### shows(?D, ?E, ?F)

- shows(Bo, age, note)
- shows(Bo, income, note)
- shows(Ada, age, birth date)
- shows(Ada, income, income data)
- shows(Cleo, income, income data)

### md:ordered(1959-04-04)

Yes.

### md:number(1959-04-04)

No.

### md:ordered(1960-07-01)

Yes.

### md:number(1960-07-01)

No.

### md:compare(le, 1959-04-04, 1960-07-01)

Yes.

### md:order(1959-04-04, 1960-07-01, ?G)

- md:order(1959-04-04, 1960-07-01, "\<")

### md:srl\_compare(19590404, 19600701, ?H)

- md:srl\_compare(19590404, 19600701, "\<")

### md:ordered(18000)

Yes.

### md:number(18000)

Yes.

### md:ordered(20000)

Yes.

### md:number(20000)

Yes.

### md:compare(lt, 18000, 20000)

Yes.

### md:order(18000, 20000, ?I)

- md:order(18000, 20000, "\<")

### md:srl\_compare(18000, 20000, ?J)

- md:srl\_compare(18000, 20000, "\<")

### md:ordered(15000)

Yes.

### md:number(15000)

Yes.

### md:compare(lt, 15000, 20000)

Yes.

### md:order(15000, 20000, ?K)

- md:order(15000, 20000, "\<")

### md:srl\_compare(15000, 20000, ?L)

- md:srl\_compare(15000, 20000, "\<")

### question 2(?M)

- question 2(Bo)
- question 2(Ada)

### pass(?N)

- pass(Bo)
- pass(Ada)

### shows(?O, age, ?P)

- shows(Bo, age, note)
- shows(Ada, age, birth date)

### shows(Bo, income, ?Q)

- shows(Bo, income, note)

### shows(Ada, income, ?Q)

- shows(Ada, income, income data)

### check 1 holds(?R)

- check 1 holds(Bo)
- check 1 holds(Ada)

### shows(Bo, ?S, ?T)

- shows(Bo, age, note)
- shows(Bo, income, note)

### md:count(\[\[age, note\], \[income, note\]\], ?U)

- md:count(\[\[age, note\], \[income, note\]\], 2)

### md:compare(eq, 2, 2)

Yes.

### md:order(2, 2, ?V)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?W)

- md:srl\_compare(2, 2, "=")

### shows(Ada, ?S, ?T)

- shows(Ada, age, birth date)
- shows(Ada, income, income data)

### md:count(\[\[age, birth date\], \[income, income data\]\], ?U)

- md:count(\[\[age, birth date\], \[income, income data\]\], 2)

### check 1 fails(?X)

No answers.

### check 1 holds(Bo)

Yes.

### check 1 holds(Ada)

Yes.

### check 2 holds(?Y, ?Z)

- check 2 holds(Bo, age)
- check 2 holds(Bo, income)

### shows(?A1, ?B1, note)

- shows(Bo, age, note)
- shows(Bo, income, note)

### check 2 fails(?C1, ?D1)

No answers.

### check 2 holds(Bo, age)

Yes.

### check 2 holds(Bo, income)

Yes.

### pass(Ada)

Yes.

### pass(Bo)

Yes.

### pass(Cleo)

No.

### shows(Ada, age, birth date)

Yes.

### shows(Bo, age, note)

Yes.

### shows(Cleo, income, income data)

Yes.
