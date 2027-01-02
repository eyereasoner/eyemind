# Proof in Logic Markdown

## Answers

### report(?rank, ?clause, ?score, ?level, ?problem, ?repair)

- report(1, c1, 100, high, no notice at all, give notice)
- report(3, c2, 85, high, the notice is too short, give 14 days)
- report(2, c3, 97, high, nobody asks for consent, ask for consent)
- report(4, c4, 70, moderate, you cannot take your data along, allow export)

## Check results

### report(?rank, ?clause, ?score, ?level, ?problem, ?repair)

- [x] report(1, c1, 100, high, no notice at all, give notice)
- [x] report(3, c2, 85, high, the notice is too short, give 14 days)
- [x] report(2, c3, 97, high, nobody asks for consent, ask for consent)
- [x] report(4, c4, 70, moderate, you cannot take your data along, allow export)

## Steps

### question 1(1, c1, 100, high, no notice at all, give notice)

Clause 25, line 98:

?rank = 1, ?clause = c1, ?score = 100, ?level = high, ?problem = no notice at all, ?repair = give notice

- report(1, c1, 100, high, no notice at all, give notice)

### report(1, c1, 100, high, no notice at all, give notice)

Clause 24, line 89:

?clause = c1, ?score = 100, ?level = high, ?points = 110, ?problem = no notice at all, ?repair = give notice, ?other = ?A, `List0` = "\[\]", `Total0` = 0, ?rank = 1

- score(c1, 100)
- level(c1, high)
- points(c1, 110, no notice at all, give notice)
- every ?A for higher(c1, ?A): \[\]
- 0 = count(\[\])
- 1 = 1 + 0

### score(c1, 100)

Clause 20, line 67:

?clause = c1, ?points = 110, ?problem = no notice at all, ?repair = give notice, ?score = 100

- points(c1, 110, no notice at all, give notice)
- ?points must be a number
- 100 = min(110, 100)

### points(c1, 110, no notice at all, give notice)

Clause 16, line 36:

?clause = c1, ?weight = 20, ?points = 110

- allows(c1, remove your account)
- weight(account, 20)
- ?weight must be a number
- 110 = 90 + 20
- not announced(c1)

### level(c1, high)

Clause 22, line 78:

?clause = c1, ?score = 100

- score(c1, 100)
- ?score must be a number or a date
- 100 \>= 80

### question 1(3, c2, 85, high, the notice is too short, give 14 days)

Clause 25, line 98:

?rank = 3, ?clause = c2, ?score = 85, ?level = high, ?problem = the notice is too short, ?repair = give 14 days

- report(3, c2, 85, high, the notice is too short, give 14 days)

### report(3, c2, 85, high, the notice is too short, give 14 days)

Clause 24, line 89:

?clause = c2, ?score = 85, ?level = high, ?points = 85, ?problem = the notice is too short, ?repair = give 14 days, ?other = ?A, `List0` = \[c1, c3\], `Total0` = 2, ?rank = 3

- score(c2, 85)
- level(c2, high)
- points(c2, 85, the notice is too short, give 14 days)
- every ?A for higher(c2, ?A): \[c1, c3\]
- 2 = count(\[c1, c3\])
- 3 = 1 + 2

### score(c2, 85)

Clause 20, line 67:

?clause = c2, ?points = 85, ?problem = the notice is too short, ?repair = give 14 days, ?score = 85

- points(c2, 85, the notice is too short, give 14 days)
- ?points must be a number
- 85 = min(85, 100)

### points(c2, 85, the notice is too short, give 14 days)

Clause 17, line 43:

?clause = c2, ?days = 3, ?wanted = 14, ?weight = 15, ?points = 85

- allows(c2, change the terms)
- notice(c2, 3)
- wanted(14)
- weight(notice, 15)
- ?days must be a number or a date
- ?wanted must be a number or a date
- 3 \< 14
- ?weight must be a number
- 85 = 70 + 15

### level(c2, high)

Clause 22, line 78:

?clause = c2, ?score = 85

- score(c2, 85)
- ?score must be a number or a date
- 85 \>= 80

### question 1(2, c3, 97, high, nobody asks for consent, ask for consent)

Clause 25, line 98:

?rank = 2, ?clause = c3, ?score = 97, ?level = high, ?problem = nobody asks for consent, ?repair = ask for consent

- report(2, c3, 97, high, nobody asks for consent, ask for consent)

### report(2, c3, 97, high, nobody asks for consent, ask for consent)

Clause 24, line 89:

?clause = c3, ?score = 97, ?level = high, ?points = 97, ?problem = nobody asks for consent, ?repair = ask for consent, ?other = ?A, `List0` = \[c1\], `Total0` = 1, ?rank = 2

- score(c3, 97)
- level(c3, high)
- points(c3, 97, nobody asks for consent, ask for consent)
- every ?A for higher(c3, ?A): \[c1\]
- 1 = count(\[c1\])
- 2 = 1 + 1

### score(c3, 97)

Clause 20, line 67:

?clause = c3, ?points = 97, ?problem = nobody asks for consent, ?repair = ask for consent, ?score = 97

- points(c3, 97, nobody asks for consent, ask for consent)
- ?points must be a number
- 97 = min(97, 100)

### points(c3, 97, nobody asks for consent, ask for consent)

Clause 18, line 52:

?clause = c3, ?weight = 12, ?points = 97

- allows(c3, share your data)
- weight(consent, 12)
- ?weight must be a number
- 97 = 85 + 12
- not safeguard(c3, consent)

### level(c3, high)

Clause 22, line 78:

?clause = c3, ?score = 97

- score(c3, 97)
- ?score must be a number or a date
- 97 \>= 80

### question 1(4, c4, 70, moderate, you cannot take your data along, allow export)

Clause 25, line 98:

?rank = 4, ?clause = c4, ?score = 70, ?level = moderate, ?problem = you cannot take your data along, ?repair = allow export

- report(4, c4, 70, moderate, you cannot take your data along, allow export)

### report(4, c4, 70, moderate, you cannot take your data along, allow export)

Clause 24, line 89:

?clause = c4, ?score = 70, ?level = moderate, ?points = 70, ?problem = you cannot take your data along, ?repair = allow export, ?other = ?A, `List0` = \[c1, c2, c3\], `Total0` = 3, ?rank = 4

- score(c4, 70)
- level(c4, moderate)
- points(c4, 70, you cannot take your data along, allow export)
- every ?A for higher(c4, ?A): \[c1, c2, c3\]
- 3 = count(\[c1, c2, c3\])
- 4 = 1 + 3

### score(c4, 70)

Clause 20, line 67:

?clause = c4, ?points = 70, ?problem = you cannot take your data along, ?repair = allow export, ?score = 70

- points(c4, 70, you cannot take your data along, allow export)
- ?points must be a number
- 70 = min(70, 100)

### points(c4, 70, you cannot take your data along, allow export)

Clause 19, line 59:

?clause = c4, ?weight = 10, ?points = 70

- forbids(c4, export your data)
- weight(export, 10)
- ?weight must be a number
- 70 = 60 + 10

### level(c4, moderate)

Clause 23, line 83:

?clause = c4, ?score = 70

- score(c4, 70)
- ?score must be a number or a date
- 70 \>= 50
- ?score must be a number or a date
- 70 \< 80

### higher(c2, c1)

Clause 21, line 72:

?clause = c2, ?score = 85, ?other = c1, ?more = 100

- score(c2, 85)
- score(c1, 100)
- ?more must be a number or a date
- ?score must be a number or a date
- 100 \> 85

### higher(c2, c3)

Clause 21, line 72:

?clause = c2, ?score = 85, ?other = c3, ?more = 97

- score(c2, 85)
- score(c3, 97)
- ?more must be a number or a date
- ?score must be a number or a date
- 97 \> 85

### higher(c3, c1)

Clause 21, line 72:

?clause = c3, ?score = 97, ?other = c1, ?more = 100

- score(c3, 97)
- score(c1, 100)
- ?more must be a number or a date
- ?score must be a number or a date
- 100 \> 97

### higher(c4, c1)

Clause 21, line 72:

?clause = c4, ?score = 70, ?other = c1, ?more = 100

- score(c4, 70)
- score(c1, 100)
- ?more must be a number or a date
- ?score must be a number or a date
- 100 \> 70

### higher(c4, c2)

Clause 21, line 72:

?clause = c4, ?score = 70, ?other = c2, ?more = 85

- score(c4, 70)
- score(c2, 85)
- ?more must be a number or a date
- ?score must be a number or a date
- 85 \> 70

### higher(c4, c3)

Clause 21, line 72:

?clause = c4, ?score = 70, ?other = c3, ?more = 97

- score(c4, 70)
- score(c3, 97)
- ?more must be a number or a date
- ?score must be a number or a date
- 97 \> 70

### announced(c2)

Clause 15, line 32:

?clause = c2, ?days = 3

- notice(c2, 3)

### announced(c6)

Clause 15, line 32:

?clause = c6, ?days = 14

- notice(c6, 14)

### check 1 holds(1, c1, 100, high, no notice at all, give notice)

Clause 27, line 104:

?rank = 1, ?clause = c1, ?score = 100, ?level = high, ?problem = no notice at all, ?repair = give notice, ?any = ?B, ?points = ?C, `List0` = \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\], `Total0` = 4, ?other = ?D, `List1` = \[c2, c3, c4\], `Total1` = 3, ?any_2 = ?E, ?points_2 = ?F, `List2` = \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\], `Total2` = 4, ?any_3 = ?G, ?s = ?H, ?l = ?I, ?p = ?J, ?r = ?K, `List3` = \[\[c1, 100, high, no notice at all, give notice\]\], `Total3` = 1

- report(1, c1, 100, high, no notice at all, give notice)
- ?score must be a number or a date
- 100 \<= 100
- every \[?B, ?C\] for score(?B, ?C): \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\]
- 4 = count(\[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\])
- ?rank must be a number
- 1 \<= 4
- every ?D for higher(?D, c1): \[c2, c3, c4\]
- 3 = count(\[c2, c3, c4\])
- every \[?E, ?F\] for score(?E, ?F): \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\]
- 4 = count(\[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\])
- 3 = 4 - 1
- every \[?G, ?H, ?I, ?J, ?K\] for report(1, ?G, ?H, ?I, ?J, ?K): \[\[c1, 100, high, no notice at all, give notice\]\]
- 1 = count(\[\[c1, 100, high, no notice at all, give notice\]\])
- 1 = 1

### check 1 holds(3, c2, 85, high, the notice is too short, give 14 days)

Clause 27, line 104:

?rank = 3, ?clause = c2, ?score = 85, ?level = high, ?problem = the notice is too short, ?repair = give 14 days, ?any = ?B, ?points = ?C, `List0` = \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\], `Total0` = 4, ?other = ?D, `List1` = \[c4\], `Total1` = 1, ?any_2 = ?E, ?points_2 = ?F, `List2` = \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\], `Total2` = 4, ?any_3 = ?G, ?s = ?H, ?l = ?I, ?p = ?J, ?r = ?K, `List3` = \[\[c2, 85, high, the notice is too short, give 14 days\]\], `Total3` = 1

- report(3, c2, 85, high, the notice is too short, give 14 days)
- ?score must be a number or a date
- 85 \<= 100
- every \[?B, ?C\] for score(?B, ?C): \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\]
- 4 = count(\[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\])
- ?rank must be a number
- 3 \<= 4
- every ?D for higher(?D, c2): \[c4\]
- 1 = count(\[c4\])
- every \[?E, ?F\] for score(?E, ?F): \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\]
- 4 = count(\[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\])
- 1 = 4 - 3
- every \[?G, ?H, ?I, ?J, ?K\] for report(3, ?G, ?H, ?I, ?J, ?K): \[\[c2, 85, high, the notice is too short, give 14 days\]\]
- 1 = count(\[\[c2, 85, high, the notice is too short, give 14 days\]\])
- 1 = 1

### check 1 holds(2, c3, 97, high, nobody asks for consent, ask for consent)

Clause 27, line 104:

?rank = 2, ?clause = c3, ?score = 97, ?level = high, ?problem = nobody asks for consent, ?repair = ask for consent, ?any = ?B, ?points = ?C, `List0` = \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\], `Total0` = 4, ?other = ?D, `List1` = \[c2, c4\], `Total1` = 2, ?any_2 = ?E, ?points_2 = ?F, `List2` = \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\], `Total2` = 4, ?any_3 = ?G, ?s = ?H, ?l = ?I, ?p = ?J, ?r = ?K, `List3` = \[\[c3, 97, high, nobody asks for consent, ask for consent\]\], `Total3` = 1

- report(2, c3, 97, high, nobody asks for consent, ask for consent)
- ?score must be a number or a date
- 97 \<= 100
- every \[?B, ?C\] for score(?B, ?C): \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\]
- 4 = count(\[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\])
- ?rank must be a number
- 2 \<= 4
- every ?D for higher(?D, c3): \[c2, c4\]
- 2 = count(\[c2, c4\])
- every \[?E, ?F\] for score(?E, ?F): \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\]
- 4 = count(\[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\])
- 2 = 4 - 2
- every \[?G, ?H, ?I, ?J, ?K\] for report(2, ?G, ?H, ?I, ?J, ?K): \[\[c3, 97, high, nobody asks for consent, ask for consent\]\]
- 1 = count(\[\[c3, 97, high, nobody asks for consent, ask for consent\]\])
- 1 = 1

### check 1 holds(4, c4, 70, moderate, you cannot take your data along, allow export)

Clause 27, line 104:

?rank = 4, ?clause = c4, ?score = 70, ?level = moderate, ?problem = you cannot take your data along, ?repair = allow export, ?any = ?B, ?points = ?C, `List0` = \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\], `Total0` = 4, ?other = ?D, `List1` = "\[\]", `Total1` = 0, ?any_2 = ?E, ?points_2 = ?F, `List2` = \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\], `Total2` = 4, ?any_3 = ?G, ?s = ?H, ?l = ?I, ?p = ?J, ?r = ?K, `List3` = \[\[c4, 70, moderate, you cannot take your data along, allow export\]\], `Total3` = 1

- report(4, c4, 70, moderate, you cannot take your data along, allow export)
- ?score must be a number or a date
- 70 \<= 100
- every \[?B, ?C\] for score(?B, ?C): \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\]
- 4 = count(\[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\])
- ?rank must be a number
- 4 \<= 4
- every ?D for higher(?D, c4): \[\]
- 0 = count(\[\])
- every \[?E, ?F\] for score(?E, ?F): \[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\]
- 4 = count(\[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\])
- 0 = 4 - 4
- every \[?G, ?H, ?I, ?J, ?K\] for report(4, ?G, ?H, ?I, ?J, ?K): \[\[c4, 70, moderate, you cannot take your data along, allow export\]\]
- 1 = count(\[\[c4, 70, moderate, you cannot take your data along, allow export\]\])
- 1 = 1

## Derived facts

### question 1(?L, ?M, ?N, ?O, ?P, ?Q)

- question 1(1, c1, 100, high, no notice at all, give notice)
- question 1(3, c2, 85, high, the notice is too short, give 14 days)
- question 1(2, c3, 97, high, nobody asks for consent, ask for consent)
- question 1(4, c4, 70, moderate, you cannot take your data along, allow export)

### report(?L, ?M, ?N, ?O, ?P, ?Q)

- report(1, c1, 100, high, no notice at all, give notice)
- report(3, c2, 85, high, the notice is too short, give 14 days)
- report(2, c3, 97, high, nobody asks for consent, ask for consent)
- report(4, c4, 70, moderate, you cannot take your data along, allow export)

### score(?L, ?M)

- score(c1, 100)
- score(c2, 85)
- score(c3, 97)
- score(c4, 70)

### level(?L, ?M)

- level(c1, high)
- level(c2, high)
- level(c3, high)
- level(c4, moderate)

### points(?L, ?M, ?N, ?O)

- points(c1, 110, no notice at all, give notice)
- points(c2, 85, the notice is too short, give 14 days)
- points(c3, 97, nobody asks for consent, ask for consent)
- points(c4, 70, you cannot take your data along, allow export)

### higher(?L, ?M)

- higher(c2, c1)
- higher(c2, c3)
- higher(c3, c1)
- higher(c4, c1)
- higher(c4, c2)
- higher(c4, c3)

### announced(?L)

- announced(c2)
- announced(c6)

### check 1 holds(?L, ?M, ?N, ?O, ?P, ?Q)

- check 1 holds(1, c1, 100, high, no notice at all, give notice)
- check 1 holds(3, c2, 85, high, the notice is too short, give 14 days)
- check 1 holds(2, c3, 97, high, nobody asks for consent, ask for consent)
- check 1 holds(4, c4, 70, moderate, you cannot take your data along, allow export)

### check 1 fails(?L, ?M, ?N, ?O, ?P, ?Q)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D, ?E, ?F)

- question 1(1, c1, 100, high, no notice at all, give notice)
- question 1(3, c2, 85, high, the notice is too short, give 14 days)
- question 1(2, c3, 97, high, nobody asks for consent, ask for consent)
- question 1(4, c4, 70, moderate, you cannot take your data along, allow export)

### report(?G, ?H, ?I, ?J, ?K, ?L)

- report(1, c1, 100, high, no notice at all, give notice)
- report(3, c2, 85, high, the notice is too short, give 14 days)
- report(2, c3, 97, high, nobody asks for consent, ask for consent)
- report(4, c4, 70, moderate, you cannot take your data along, allow export)

### score(?M, ?N)

- score(c1, 100)
- score(c2, 85)
- score(c3, 97)
- score(c4, 70)

### level(c1, ?O)

- level(c1, high)

### points(c1, ?P, ?Q, ?R)

- points(c1, 110, no notice at all, give notice)

### higher(c1, ?S)

No answers.

### md:count("\[\]", ?T)

- md:count("\[\]", 0)

### md:is(?U, md:native(`add(1, 0)`, \[0\]))

- md:is(1, md:native(`add(1, 0)`, \[0\]))

### md:eval(md:native(`add(1, 0)`, \[0\]), ?V)

- md:eval(md:native(`add(1, 0)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### level(c2, ?O)

- level(c2, high)

### points(c2, ?P, ?Q, ?R)

- points(c2, 85, the notice is too short, give 14 days)

### higher(c2, ?S)

- higher(c2, c1)
- higher(c2, c3)

### md:count(\[c1, c3\], ?T)

- md:count(\[c1, c3\], 2)

### md:is(?U, md:native(`add(1, 2)`, \[2\]))

- md:is(3, md:native(`add(1, 2)`, \[2\]))

### md:eval(md:native(`add(1, 2)`, \[2\]), ?W)

- md:eval(md:native(`add(1, 2)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### level(c3, ?O)

- level(c3, high)

### points(c3, ?P, ?Q, ?R)

- points(c3, 97, nobody asks for consent, ask for consent)

### higher(c3, ?S)

- higher(c3, c1)

### md:count(\[c1\], ?T)

- md:count(\[c1\], 1)

### md:is(?U, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?X)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### level(c4, ?O)

- level(c4, moderate)

### points(c4, ?P, ?Q, ?R)

- points(c4, 70, you cannot take your data along, allow export)

### higher(c4, ?S)

- higher(c4, c1)
- higher(c4, c2)
- higher(c4, c3)

### md:count(\[c1, c2, c3\], ?T)

- md:count(\[c1, c2, c3\], 3)

### md:is(?U, md:native(`add(1, 3)`, \[3\]))

- md:is(4, md:native(`add(1, 3)`, \[3\]))

### md:eval(md:native(`add(1, 3)`, \[3\]), ?Y)

- md:eval(md:native(`add(1, 3)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### points(?Z, ?A1, ?B1, ?C1)

- points(c1, 110, no notice at all, give notice)
- points(c2, 85, the notice is too short, give 14 days)
- points(c3, 97, nobody asks for consent, ask for consent)
- points(c4, 70, you cannot take your data along, allow export)

### md:number(110)

Yes.

### md:is(?D1, `min(110, 100)`)

- md:is(100, `min(110, 100)`)

### md:eval(`min(110, 100)`, ?E1)

- md:eval(`min(110, 100)`, 100)

### md:eval\_args(\[110, 100\], ?F1)

- md:eval\_args(\[110, 100\], \[110, 100\])

### md:apply(min, \[110, 100\], ?G1)

- md:apply(min, \[110, 100\], 100)

### md:calculate(min, \[110, 100\], ?H1)

- md:calculate(min, \[110, 100\], 100)

### md:order(110, 100, ?I1)

- md:order(110, 100, "\>")

### md:srl\_compare(110, 100, ?J1)

- md:srl\_compare(110, 100, "\>")

### md:number(85)

Yes.

### md:is(?D1, `min(85, 100)`)

- md:is(85, `min(85, 100)`)

### md:eval(`min(85, 100)`, ?K1)

- md:eval(`min(85, 100)`, 85)

### md:eval\_args(\[85, 100\], ?L1)

- md:eval\_args(\[85, 100\], \[85, 100\])

### md:apply(min, \[85, 100\], ?M1)

- md:apply(min, \[85, 100\], 85)

### md:calculate(min, \[85, 100\], ?N1)

- md:calculate(min, \[85, 100\], 85)

### md:order(85, 100, ?O1)

- md:order(85, 100, "\<")

### md:srl\_compare(85, 100, ?P1)

- md:srl\_compare(85, 100, "\<")

### md:number(97)

Yes.

### md:is(?D1, `min(97, 100)`)

- md:is(97, `min(97, 100)`)

### md:eval(`min(97, 100)`, ?Q1)

- md:eval(`min(97, 100)`, 97)

### md:eval\_args(\[97, 100\], ?R1)

- md:eval\_args(\[97, 100\], \[97, 100\])

### md:apply(min, \[97, 100\], ?S1)

- md:apply(min, \[97, 100\], 97)

### md:calculate(min, \[97, 100\], ?T1)

- md:calculate(min, \[97, 100\], 97)

### md:order(97, 100, ?U1)

- md:order(97, 100, "\<")

### md:srl\_compare(97, 100, ?V1)

- md:srl\_compare(97, 100, "\<")

### md:number(70)

Yes.

### md:is(?D1, `min(70, 100)`)

- md:is(70, `min(70, 100)`)

### md:eval(`min(70, 100)`, ?W1)

- md:eval(`min(70, 100)`, 70)

### md:eval\_args(\[70, 100\], ?X1)

- md:eval\_args(\[70, 100\], \[70, 100\])

### md:apply(min, \[70, 100\], ?Y1)

- md:apply(min, \[70, 100\], 70)

### md:calculate(min, \[70, 100\], ?Z1)

- md:calculate(min, \[70, 100\], 70)

### md:order(70, 100, ?A2)

- md:order(70, 100, "\<")

### md:srl\_compare(70, 100, ?B2)

- md:srl\_compare(70, 100, "\<")

### md:number(20)

Yes.

### md:is(?C2, md:native(`add(90, 20)`, \[20\]))

- md:is(110, md:native(`add(90, 20)`, \[20\]))

### md:eval(md:native(`add(90, 20)`, \[20\]), ?D2)

- md:eval(md:native(`add(90, 20)`, \[20\]), 110)

### md:all\_native(\[20\])

Yes.

### announced(c1)

No.

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:ordered(14)

Yes.

### md:number(14)

Yes.

### md:compare(lt, 3, 14)

Yes.

### md:order(3, 14, ?E2)

- md:order(3, 14, "\<")

### md:srl\_compare(3, 14, ?F2)

- md:srl\_compare(3, 14, "\<")

### md:number(15)

Yes.

### md:is(?G2, md:native(`add(70, 15)`, \[15\]))

- md:is(85, md:native(`add(70, 15)`, \[15\]))

### md:eval(md:native(`add(70, 15)`, \[15\]), ?H2)

- md:eval(md:native(`add(70, 15)`, \[15\]), 85)

### md:all\_native(\[15\])

Yes.

### md:compare(lt, 14, 14)

No.

### md:order(14, 14, ?I2)

- md:order(14, 14, "=")

### md:srl\_compare(14, 14, ?J2)

- md:srl\_compare(14, 14, "=")

### md:number(12)

Yes.

### md:is(?K2, md:native(`add(85, 12)`, \[12\]))

- md:is(97, md:native(`add(85, 12)`, \[12\]))

### md:eval(md:native(`add(85, 12)`, \[12\]), ?L2)

- md:eval(md:native(`add(85, 12)`, \[12\]), 97)

### md:all\_native(\[12\])

Yes.

### md:number(10)

Yes.

### md:is(?M2, md:native(`add(60, 10)`, \[10\]))

- md:is(70, md:native(`add(60, 10)`, \[10\]))

### md:eval(md:native(`add(60, 10)`, \[10\]), ?N2)

- md:eval(md:native(`add(60, 10)`, \[10\]), 70)

### md:all\_native(\[10\])

Yes.

### md:ordered(100)

Yes.

### md:number(100)

Yes.

### md:compare(ge, 100, 80)

Yes.

### md:order(100, 80, ?O2)

- md:order(100, 80, "\>")

### md:srl\_compare(100, 80, ?P2)

- md:srl\_compare(100, 80, "\>")

### md:ordered(85)

Yes.

### md:compare(ge, 85, 80)

Yes.

### md:order(85, 80, ?Q2)

- md:order(85, 80, "\>")

### md:srl\_compare(85, 80, ?R2)

- md:srl\_compare(85, 80, "\>")

### md:ordered(97)

Yes.

### md:compare(ge, 97, 80)

Yes.

### md:order(97, 80, ?S2)

- md:order(97, 80, "\>")

### md:srl\_compare(97, 80, ?T2)

- md:srl\_compare(97, 80, "\>")

### md:ordered(70)

Yes.

### md:compare(ge, 70, 80)

No.

### md:order(70, 80, ?U2)

- md:order(70, 80, "\<")

### md:srl\_compare(70, 80, ?V2)

- md:srl\_compare(70, 80, "\<")

### md:compare(ge, 100, 50)

Yes.

### md:order(100, 50, ?W2)

- md:order(100, 50, "\>")

### md:srl\_compare(100, 50, ?X2)

- md:srl\_compare(100, 50, "\>")

### md:compare(lt, 100, 80)

No.

### md:compare(ge, 85, 50)

Yes.

### md:order(85, 50, ?Y2)

- md:order(85, 50, "\>")

### md:srl\_compare(85, 50, ?Z2)

- md:srl\_compare(85, 50, "\>")

### md:compare(lt, 85, 80)

No.

### md:compare(ge, 97, 50)

Yes.

### md:order(97, 50, ?A3)

- md:order(97, 50, "\>")

### md:srl\_compare(97, 50, ?B3)

- md:srl\_compare(97, 50, "\>")

### md:compare(lt, 97, 80)

No.

### md:compare(ge, 70, 50)

Yes.

### md:order(70, 50, ?C3)

- md:order(70, 50, "\>")

### md:srl\_compare(70, 50, ?D3)

- md:srl\_compare(70, 50, "\>")

### md:compare(lt, 70, 80)

Yes.

### md:compare(gt, 100, 100)

No.

### md:order(100, 100, ?E3)

- md:order(100, 100, "=")

### md:srl\_compare(100, 100, ?F3)

- md:srl\_compare(100, 100, "=")

### md:compare(gt, 85, 100)

No.

### md:compare(gt, 97, 100)

No.

### md:compare(gt, 70, 100)

No.

### md:compare(gt, 100, 85)

Yes.

### md:order(100, 85, ?G3)

- md:order(100, 85, "\>")

### md:srl\_compare(100, 85, ?H3)

- md:srl\_compare(100, 85, "\>")

### md:compare(gt, 85, 85)

No.

### md:order(85, 85, ?I3)

- md:order(85, 85, "=")

### md:srl\_compare(85, 85, ?J3)

- md:srl\_compare(85, 85, "=")

### md:compare(gt, 97, 85)

Yes.

### md:order(97, 85, ?K3)

- md:order(97, 85, "\>")

### md:srl\_compare(97, 85, ?L3)

- md:srl\_compare(97, 85, "\>")

### md:compare(gt, 70, 85)

No.

### md:order(70, 85, ?M3)

- md:order(70, 85, "\<")

### md:srl\_compare(70, 85, ?N3)

- md:srl\_compare(70, 85, "\<")

### md:compare(gt, 100, 97)

Yes.

### md:order(100, 97, ?O3)

- md:order(100, 97, "\>")

### md:srl\_compare(100, 97, ?P3)

- md:srl\_compare(100, 97, "\>")

### md:compare(gt, 85, 97)

No.

### md:order(85, 97, ?Q3)

- md:order(85, 97, "\<")

### md:srl\_compare(85, 97, ?R3)

- md:srl\_compare(85, 97, "\<")

### md:compare(gt, 97, 97)

No.

### md:order(97, 97, ?S3)

- md:order(97, 97, "=")

### md:srl\_compare(97, 97, ?T3)

- md:srl\_compare(97, 97, "=")

### md:compare(gt, 70, 97)

No.

### md:order(70, 97, ?U3)

- md:order(70, 97, "\<")

### md:srl\_compare(70, 97, ?V3)

- md:srl\_compare(70, 97, "\<")

### md:compare(gt, 100, 70)

Yes.

### md:order(100, 70, ?W3)

- md:order(100, 70, "\>")

### md:srl\_compare(100, 70, ?X3)

- md:srl\_compare(100, 70, "\>")

### md:compare(gt, 85, 70)

Yes.

### md:order(85, 70, ?Y3)

- md:order(85, 70, "\>")

### md:srl\_compare(85, 70, ?Z3)

- md:srl\_compare(85, 70, "\>")

### md:compare(gt, 97, 70)

Yes.

### md:order(97, 70, ?A4)

- md:order(97, 70, "\>")

### md:srl\_compare(97, 70, ?B4)

- md:srl\_compare(97, 70, "\>")

### md:compare(gt, 70, 70)

No.

### md:order(70, 70, ?C4)

- md:order(70, 70, "=")

### md:srl\_compare(70, 70, ?D4)

- md:srl\_compare(70, 70, "=")

### check 1 holds(?E4, ?F4, ?G4, ?H4, ?I4, ?J4)

- check 1 holds(1, c1, 100, high, no notice at all, give notice)
- check 1 holds(3, c2, 85, high, the notice is too short, give 14 days)
- check 1 holds(2, c3, 97, high, nobody asks for consent, ask for consent)
- check 1 holds(4, c4, 70, moderate, you cannot take your data along, allow export)

### md:compare(le, 100, 100)

Yes.

### md:count(\[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\], ?K4)

- md:count(\[\[c1, 100\], \[c2, 85\], \[c3, 97\], \[c4, 70\]\], 4)

### md:number(1)

Yes.

### md:compare(le, 1, 4)

Yes.

### md:order(1, 4, ?L4)

- md:order(1, 4, "\<")

### md:srl\_compare(1, 4, ?M4)

- md:srl\_compare(1, 4, "\<")

### higher(?N4, c1)

- higher(c2, c1)
- higher(c3, c1)
- higher(c4, c1)

### md:count(\[c2, c3, c4\], ?O4)

- md:count(\[c2, c3, c4\], 3)

### md:is(3, md:native(`sub(4, 1)`, \[4, 1\]))

Yes.

### md:eval(md:native(`sub(4, 1)`, \[4, 1\]), 3)

Yes.

### md:all\_native(\[4, 1\])

Yes.

### md:all\_native("\[\]")

Yes.

### report(1, ?P4, ?Q4, ?R4, ?S4, ?T4)

- report(1, c1, 100, high, no notice at all, give notice)

### md:count(\[\[c1, 100, high, no notice at all, give notice\]\], ?U4)

- md:count(\[\[c1, 100, high, no notice at all, give notice\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?V4)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?W4)

- md:srl\_compare(1, 1, "=")

### md:compare(le, 85, 100)

Yes.

### md:compare(le, 3, 4)

Yes.

### md:order(3, 4, ?X4)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?Y4)

- md:srl\_compare(3, 4, "\<")

### higher(?N4, c2)

- higher(c4, c2)

### md:count(\[c4\], ?O4)

- md:count(\[c4\], 1)

### md:is(1, md:native(`sub(4, 3)`, \[4, 3\]))

Yes.

### md:eval(md:native(`sub(4, 3)`, \[4, 3\]), 1)

Yes.

### md:all\_native(\[4, 3\])

Yes.

### report(3, ?P4, ?Q4, ?R4, ?S4, ?T4)

- report(3, c2, 85, high, the notice is too short, give 14 days)

### md:count(\[\[c2, 85, high, the notice is too short, give 14 days\]\], ?U4)

- md:count(\[\[c2, 85, high, the notice is too short, give 14 days\]\], 1)

### md:compare(le, 97, 100)

Yes.

### md:number(2)

Yes.

### md:compare(le, 2, 4)

Yes.

### md:order(2, 4, ?Z4)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?A5)

- md:srl\_compare(2, 4, "\<")

### higher(?N4, c3)

- higher(c2, c3)
- higher(c4, c3)

### md:count(\[c2, c4\], ?O4)

- md:count(\[c2, c4\], 2)

### md:is(2, md:native(`sub(4, 2)`, \[4, 2\]))

Yes.

### md:eval(md:native(`sub(4, 2)`, \[4, 2\]), 2)

Yes.

### md:all\_native(\[4, 2\])

Yes.

### report(2, ?P4, ?Q4, ?R4, ?S4, ?T4)

- report(2, c3, 97, high, nobody asks for consent, ask for consent)

### md:count(\[\[c3, 97, high, nobody asks for consent, ask for consent\]\], ?U4)

- md:count(\[\[c3, 97, high, nobody asks for consent, ask for consent\]\], 1)

### md:compare(le, 70, 100)

Yes.

### md:number(4)

Yes.

### md:compare(le, 4, 4)

Yes.

### md:order(4, 4, ?B5)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?C5)

- md:srl\_compare(4, 4, "=")

### higher(?N4, c4)

No answers.

### md:is(0, md:native(`sub(4, 4)`, \[4, 4\]))

Yes.

### md:eval(md:native(`sub(4, 4)`, \[4, 4\]), 0)

Yes.

### md:all\_native(\[4, 4\])

Yes.

### report(4, ?P4, ?Q4, ?R4, ?S4, ?T4)

- report(4, c4, 70, moderate, you cannot take your data along, allow export)

### md:count(\[\[c4, 70, moderate, you cannot take your data along, allow export\]\], ?U4)

- md:count(\[\[c4, 70, moderate, you cannot take your data along, allow export\]\], 1)

### check 1 fails(?D5, ?E5, ?F5, ?G5, ?H5, ?I5)

No answers.

### check 1 holds(1, c1, 100, high, no notice at all, give notice)

Yes.

### check 1 holds(3, c2, 85, high, the notice is too short, give 14 days)

Yes.

### check 1 holds(2, c3, 97, high, nobody asks for consent, ask for consent)

Yes.

### check 1 holds(4, c4, 70, moderate, you cannot take your data along, allow export)

Yes.

### report(1, c1, 100, high, no notice at all, give notice)

Yes.

### report(2, c3, 97, high, nobody asks for consent, ask for consent)

Yes.

### report(3, c2, 85, high, the notice is too short, give 14 days)

Yes.

### report(4, c4, 70, moderate, you cannot take your data along, allow export)

Yes.

### report(5, c5, 97, high, nobody asks for consent, ask for consent)

No.
