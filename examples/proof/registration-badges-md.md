# Proof in Logic Markdown

## Answers

### badge(?visitor, ?badge)

- badge(Alice, \[badge, Alice\])
- badge(Bob, \[badge, Bob\])

### badge(Alice, blue)

No.

### badge(?visitor, (badge, Bob))

- badge(Bob, \[badge, Bob\])

### ready(?day, ?badge)

- ready(Monday, \[badge, Alice\])
- ready(Tuesday, \[badge, Bob\])

### spare(?visitor, ?badge)

- spare(a walk-in, some badge(a walk-in))

## Check results

### badge(?visitor, ?badge)

- [x] badge(Alice, \[badge, Alice\])
- [x] badge(Bob, \[badge, Bob\])

### spare(?visitor, ?badge)

- [x] spare(a walk-in, some badge(a walk-in))

## Steps

### question 1(Alice, \[badge, Alice\])

Clause 9, line 40:

?visitor = Alice, ?badge = \[badge, Alice\]

- badge(Alice, \[badge, Alice\])

### badge(Alice, \[badge, Alice\])

Clause 6, line 20:

?visitor = Alice

- registered(Alice)

### question 1(Bob, \[badge, Bob\])

Clause 9, line 40:

?visitor = Bob, ?badge = \[badge, Bob\]

- badge(Bob, \[badge, Bob\])

### badge(Bob, \[badge, Bob\])

Clause 6, line 20:

?visitor = Bob

- registered(Bob)

### question 3(Bob)

Clause 13, line 42:

?visitor = Bob

- badge(Bob, \[badge, Bob\])

### question 4(Monday, \[badge, Alice\])

Clause 15, line 43:

?day = Monday, ?badge = \[badge, Alice\]

- ready(Monday, \[badge, Alice\])

### ready(Monday, \[badge, Alice\])

Clause 7, line 26:

?visitor = Alice, ?day = Monday, ?badge = \[badge, Alice\]

- comes(Alice, Monday)
- badge(Alice, \[badge, Alice\])

### question 4(Tuesday, \[badge, Bob\])

Clause 15, line 43:

?day = Tuesday, ?badge = \[badge, Bob\]

- ready(Tuesday, \[badge, Bob\])

### ready(Tuesday, \[badge, Bob\])

Clause 7, line 26:

?visitor = Bob, ?day = Tuesday, ?badge = \[badge, Bob\]

- comes(Bob, Tuesday)
- badge(Bob, \[badge, Bob\])

### question 5(a walk-in, some badge(a walk-in))

Clause 17, line 44:

?visitor = a walk-in, ?badge = some badge(a walk-in)

- spare(a walk-in, some badge(a walk-in))

### spare(a walk-in, some badge(a walk-in))

Clause 8, line 33:

?visitor = a walk-in, ?badge = some badge(a walk-in)

- seen(a walk-in)

### check 1 holds(Alice, \[badge, Alice\])

Clause 19, line 50:

?visitor = Alice, ?badge = \[badge, Alice\], ?other = ?A, `List0` = \[Alice\], `Total0` = 1, ?any = ?B, `List1` = \[\[badge, Alice\]\], `Total1` = 1

- badge(Alice, \[badge, Alice\])
- registered(Alice)
- Alice in \[badge, Alice\]
- every ?A for badge(?A, \[badge, Alice\]): \[Alice\]
- 1 = count(\[Alice\])
- 1 = 1
- every ?B for badge(Alice, ?B): \[\[badge, Alice\]\]
- 1 = count(\[\[badge, Alice\]\])
- 1 = 1

### check 1 holds(Bob, \[badge, Bob\])

Clause 19, line 50:

?visitor = Bob, ?badge = \[badge, Bob\], ?other = ?A, `List0` = \[Bob\], `Total0` = 1, ?any = ?B, `List1` = \[\[badge, Bob\]\], `Total1` = 1

- badge(Bob, \[badge, Bob\])
- registered(Bob)
- Bob in \[badge, Bob\]
- every ?A for badge(?A, \[badge, Bob\]): \[Bob\]
- 1 = count(\[Bob\])
- 1 = 1
- every ?B for badge(Bob, ?B): \[\[badge, Bob\]\]
- 1 = count(\[\[badge, Bob\]\])
- 1 = 1

### check 2 holds(a walk-in, some badge(a walk-in))

Clause 23, line 57:

?visitor = a walk-in, ?badge = some badge(a walk-in)

- spare(a walk-in, some badge(a walk-in))
- seen(a walk-in)

## Derived facts

### question 1(?C, ?D)

- question 1(Alice, \[badge, Alice\])
- question 1(Bob, \[badge, Bob\])

### badge(?C, ?D)

- badge(Alice, \[badge, Alice\])
- badge(Bob, \[badge, Bob\])

### "$answer:1"

No.

### question 3(?C)

- question 3(Bob)

### question 4(?C, ?D)

- question 4(Monday, \[badge, Alice\])
- question 4(Tuesday, \[badge, Bob\])

### ready(?C, ?D)

- ready(Monday, \[badge, Alice\])
- ready(Tuesday, \[badge, Bob\])

### question 5(?C, ?D)

- question 5(a walk-in, some badge(a walk-in))

### spare(?C, ?D)

- spare(a walk-in, some badge(a walk-in))

### check 1 holds(?C, ?D)

- check 1 holds(Alice, \[badge, Alice\])
- check 1 holds(Bob, \[badge, Bob\])

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(a walk-in, some badge(a walk-in))

### check 2 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Alice, \[badge, Alice\])
- question 1(Bob, \[badge, Bob\])

### badge(?C, ?D)

- badge(Alice, \[badge, Alice\])
- badge(Bob, \[badge, Bob\])

### "$answer:1"

No.

### badge(Alice, blue)

No.

### question 3(?E)

- question 3(Bob)

### badge(?F, \[badge, Bob\])

- badge(Bob, \[badge, Bob\])

### question 4(?G, ?H)

- question 4(Monday, \[badge, Alice\])
- question 4(Tuesday, \[badge, Bob\])

### ready(?I, ?J)

- ready(Monday, \[badge, Alice\])
- ready(Tuesday, \[badge, Bob\])

### badge(Alice, ?K)

- badge(Alice, \[badge, Alice\])

### badge(Bob, ?K)

- badge(Bob, \[badge, Bob\])

### question 5(?L, ?M)

- question 5(a walk-in, some badge(a walk-in))

### spare(?N, ?O)

- spare(a walk-in, some badge(a walk-in))

### check 1 holds(?P, ?Q)

- check 1 holds(Alice, \[badge, Alice\])
- check 1 holds(Bob, \[badge, Bob\])

### md:in(Alice, \[badge, Alice\])

Yes.

### md:list(\[badge, Alice\])

Yes.

### md:member(Alice, \[badge, Alice\])

Yes.

### md:member(Alice, \[Alice\])

Yes.

### md:member(Alice, "\[\]")

No.

### badge(?R, \[badge, Alice\])

- badge(Alice, \[badge, Alice\])

### md:count(\[Alice\], ?S)

- md:count(\[Alice\], 1)

### md:count(\[\[badge, Alice\]\], ?T)

- md:count(\[\[badge, Alice\]\], 1)

### md:in(Bob, \[badge, Bob\])

Yes.

### md:list(\[badge, Bob\])

Yes.

### md:member(Bob, \[badge, Bob\])

Yes.

### md:member(Bob, \[Bob\])

Yes.

### md:member(Bob, "\[\]")

No.

### md:count(\[Bob\], ?S)

- md:count(\[Bob\], 1)

### md:count(\[\[badge, Bob\]\], ?T)

- md:count(\[\[badge, Bob\]\], 1)

### check 1 fails(?U, ?V)

No answers.

### check 1 holds(Alice, \[badge, Alice\])

Yes.

### check 1 holds(Bob, \[badge, Bob\])

Yes.

### check 2 holds(?W, ?X)

- check 2 holds(a walk-in, some badge(a walk-in))

### check 2 fails(?Y, ?Z)

No answers.

### check 2 holds(a walk-in, some badge(a walk-in))

Yes.

### badge(Alice, \[badge, Alice\])

Yes.

### badge(Bob, \[badge, Bob\])

Yes.

### ready(Monday, \[badge, Alice\])

Yes.

### ready(Monday, \[badge, Bob\])

No.

### badge(Alice, \[badge, Bob\])

No.
