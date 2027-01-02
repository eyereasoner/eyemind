# Proof in Logic Markdown

## Answers

### knows(?x, ?y)

- knows(Bob, Carol)

### open(?who, ?claim)

- open(Eve, \[Bob, knows, Dan\])

## Check results

### knows(?x, ?y)

- [x] knows(Bob, Carol)

### open(?who, ?claim)

- [x] open(Eve, \[Bob, knows, Dan\])

## Steps

### question 1(Bob, Carol)

Clause 6, line 33:

?x = Bob, ?y = Carol

- knows(Bob, Carol)

### knows(Bob, Carol)

Clause 4, line 21:

?who = Alice, ?x = Bob, ?y = Carol

- claims(Alice, \[Bob, knows, Carol\])
- accepted(Alice)

### question 2(Eve, \[Bob, knows, Dan\])

Clause 8, line 34:

?who = Eve, ?claim = \[Bob, knows, Dan\]

- open(Eve, \[Bob, knows, Dan\])

### open(Eve, \[Bob, knows, Dan\])

Clause 5, line 26:

?who = Eve, ?claim = \[Bob, knows, Dan\]

- claims(Eve, \[Bob, knows, Dan\])
- not accepted(Eve)

### check 1 holds(Bob, Carol)

Clause 10, line 38:

?x = Bob, ?y = Carol, ?claim = \[Bob, knows, Carol\]

- knows(Bob, Carol)
- claims(Alice, \[Bob, knows, Carol\])
- Bob in \[Bob, knows, Carol\]
- Carol in \[Bob, knows, Carol\]
- Bob \!= Carol

### check 2 holds(Eve, \[Bob, knows, Dan\])

Clause 14, line 47:

?who = Eve, ?claim = \[Bob, knows, Dan\], ?a = ?A, ?b = ?B, `List0` = \[\[Eve, \[Bob, knows, Dan\]\]\], `Total0` = 1, ?x = ?C, ?y = ?D, `List1` = \[\[Bob, Carol\]\], `Total1` = 1, ?c = ?E, ?d = ?F, `List2` = \[\[Alice, \[Bob, knows, Carol\]\], \[Eve, \[Bob, knows, Dan\]\]\], `Total2` = 2

- open(Eve, \[Bob, knows, Dan\])
- every \[?A, ?B\] for open(?A, ?B): \[\[Eve, \[Bob, knows, Dan\]\]\]
- 1 = count(\[\[Eve, \[Bob, knows, Dan\]\]\])
- every \[?C, ?D\] for knows(?C, ?D): \[\[Bob, Carol\]\]
- 1 = count(\[\[Bob, Carol\]\])
- every \[?E, ?F\] for claims(?E, ?F): \[\[Alice, \[Bob, knows, Carol\]\], \[Eve, \[Bob, knows, Dan\]\]\]
- 2 = count(\[\[Alice, \[Bob, knows, Carol\]\], \[Eve, \[Bob, knows, Dan\]\]\])
- 1 + 1 = 2

## Derived facts

### question 1(?G, ?H)

- question 1(Bob, Carol)

### knows(?G, ?H)

- knows(Bob, Carol)

### question 2(?G, ?H)

- question 2(Eve, \[Bob, knows, Dan\])

### open(?G, ?H)

- open(Eve, \[Bob, knows, Dan\])

### check 1 holds(?G, ?H)

- check 1 holds(Bob, Carol)

### check 1 fails(?G, ?H)

No answers.

### check 2 holds(?G, ?H)

- check 2 holds(Eve, \[Bob, knows, Dan\])

### check 2 fails(?G, ?H)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Bob, Carol)

### knows(?C, ?D)

- knows(Bob, Carol)

### question 2(?E, ?F)

- question 2(Eve, \[Bob, knows, Dan\])

### open(?G, ?H)

- open(Eve, \[Bob, knows, Dan\])

### check 1 holds(?I, ?J)

- check 1 holds(Bob, Carol)

### md:in(Bob, \[Bob, knows, Carol\])

Yes.

### md:list(\[Bob, knows, Carol\])

Yes.

### md:member(Bob, \[Bob, knows, Carol\])

Yes.

### md:member(Bob, \[knows, Carol\])

No.

### md:member(Bob, \[Carol\])

No.

### md:member(Bob, "\[\]")

No.

### md:in(Carol, \[Bob, knows, Carol\])

Yes.

### md:member(Carol, \[Bob, knows, Carol\])

Yes.

### md:member(Carol, \[knows, Carol\])

Yes.

### md:member(Carol, \[Carol\])

Yes.

### md:member(Carol, "\[\]")

No.

### check 1 fails(?K, ?L)

No answers.

### check 1 holds(Bob, Carol)

Yes.

### check 2 holds(?M, ?N)

- check 2 holds(Eve, \[Bob, knows, Dan\])

### md:count(\[\[Eve, \[Bob, knows, Dan\]\]\], ?O)

- md:count(\[\[Eve, \[Bob, knows, Dan\]\]\], 1)

### md:count(\[\[Bob, Carol\]\], ?P)

- md:count(\[\[Bob, Carol\]\], 1)

### md:count(\[\[Alice, \[Bob, knows, Carol\]\], \[Eve, \[Bob, knows, Dan\]\]\], ?Q)

- md:count(\[\[Alice, \[Bob, knows, Carol\]\], \[Eve, \[Bob, knows, Dan\]\]\], 2)

### check 2 fails(?R, ?S)

No answers.

### check 2 holds(Eve, \[Bob, knows, Dan\])

Yes.

### knows(Bob, Carol)

Yes.

### knows(Bob, Dan)

No.

### knows(Carol, Bob)

No.

### open(Eve, \[Bob, knows, Dan\])

Yes.
