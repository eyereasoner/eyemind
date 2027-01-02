# Proof in Logic Markdown

## Answers

### knows(?x, ?y)

- knows(Bob, Carol)

### source(?who, ?reviewer)

- source(Alice, auditor)

### doubtful(?sentence, ?reviewer)

- doubtful(\[Bob, knows, Dan\], auditor)

## Check results

### knows(?x, ?y)

- [x] knows(Bob, Carol)

### source(?who, ?reviewer)

- [x] source(Alice, auditor)

## Steps

### question 1(Bob, Carol)

Clause 6, line 29:

?x = Bob, ?y = Carol

- knows(Bob, Carol)

### knows(Bob, Carol)

Clause 3, line 15:

?reviewer = auditor, ?who = Alice, ?x = Bob, ?y = Carol

- approves(auditor, \[Alice, claims, \[Bob, knows, Carol\]\])

### question 2(Alice, auditor)

Clause 8, line 30:

?who = Alice, ?reviewer = auditor

- source(Alice, auditor)

### source(Alice, auditor)

Clause 4, line 19:

?reviewer = auditor, ?who = Alice, ?sentence = \[Bob, knows, Carol\]

- approves(auditor, \[Alice, claims, \[Bob, knows, Carol\]\])

### question 3(\[Bob, knows, Dan\], auditor)

Clause 10, line 31:

?sentence = \[Bob, knows, Dan\], ?reviewer = auditor

- doubtful(\[Bob, knows, Dan\], auditor)

### doubtful(\[Bob, knows, Dan\], auditor)

Clause 5, line 23:

?reviewer = auditor, ?who = Eve, ?sentence = \[Bob, knows, Dan\]

- rejects(auditor, \[Eve, claims, \[Bob, knows, Dan\]\])

### check 1 holds(Bob, Carol)

Clause 12, line 37:

?x = Bob, ?y = Carol, ?reviewer = ?A, `List0` = "\[\]", `Total0` = 0, ?reviewer_1 = ?B, `List1` = "\[\]", `Total1` = 0

- knows(Bob, Carol)
- every ?A for source(Bob, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for doubtful(\[Bob, knows, Carol\], ?B): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(Alice, auditor)

Clause 16, line 42:

?who = Alice, ?reviewer = auditor, ?sentence = ?C, `List0` = "\[\]", `Total0` = 0

- source(Alice, auditor)
- every ?C for rejects(auditor, \[Alice, claims, ?C\]): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?D, ?E)

- question 1(Bob, Carol)

### knows(?D, ?E)

- knows(Bob, Carol)

### question 2(?D, ?E)

- question 2(Alice, auditor)

### source(?D, ?E)

- source(Alice, auditor)

### question 3(?D, ?E)

- question 3(\[Bob, knows, Dan\], auditor)

### doubtful(?D, ?E)

- doubtful(\[Bob, knows, Dan\], auditor)

### check 1 holds(?D, ?E)

- check 1 holds(Bob, Carol)

### check 1 fails(?D, ?E)

No answers.

### check 2 holds(?D, ?E)

- check 2 holds(Alice, auditor)

### check 2 fails(?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Bob, Carol)

### knows(?C, ?D)

- knows(Bob, Carol)

### question 2(?E, ?F)

- question 2(Alice, auditor)

### source(?G, ?H)

- source(Alice, auditor)

### question 3(?I, ?J)

- question 3(\[Bob, knows, Dan\], auditor)

### doubtful(?K, ?L)

- doubtful(\[Bob, knows, Dan\], auditor)

### check 1 holds(?M, ?N)

- check 1 holds(Bob, Carol)

### source(Bob, ?O)

No answers.

### md:count("\[\]", ?P)

- md:count("\[\]", 0)

### doubtful(\[Bob, knows, Carol\], ?Q)

No answers.

### check 1 fails(?R, ?S)

No answers.

### check 1 holds(Bob, Carol)

Yes.

### check 2 holds(?T, ?U)

- check 2 holds(Alice, auditor)

### check 2 fails(?V, ?W)

No answers.

### check 2 holds(Alice, auditor)

Yes.

### knows(Bob, Carol)

Yes.

### knows(Bob, Dan)

No.

### source(Alice, auditor)

Yes.

### doubtful(\[Bob, knows, Dan\], auditor)

Yes.
