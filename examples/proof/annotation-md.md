# Proof in Logic Markdown

## Answers

### documented(?s, ?p, ?o, ?who, ?date)

- documented(Alice, name, Alice Martin, Carol, 2025-01-15)

### undated(?note, ?who)

- undated(claim2, Dave)

## Check results

### documented(?s, ?p, ?o, ?who, ?date)

- [x] documented(Alice, name, Alice Martin, Carol, 2025-01-15)

### undated(?note, ?who)

- [x] undated(claim2, Dave)

## Steps

### question 1(Alice, name, Alice Martin, Carol, 2025-01-15)

Clause 14, line 48:

?s = Alice, ?p = name, ?o = Alice Martin, ?who = Carol, ?date = 2025-01-15

- documented(Alice, name, Alice Martin, Carol, 2025-01-15)

### documented(Alice, name, Alice Martin, Carol, 2025-01-15)

Clause 11, line 30:

?s = Alice, ?p = name, ?o = Alice Martin, ?note = claim1, ?who = Carol, ?date = 2025-01-15

- stands(Alice, name, Alice Martin)
- note(claim1, \[Alice, name, Alice Martin\])
- by(claim1, Carol)
- recorded(claim1, 2025-01-15)

### question 2(claim2, Dave)

Clause 16, line 49:

?note = claim2, ?who = Dave

- undated(claim2, Dave)

### undated(claim2, Dave)

Clause 13, line 41:

?note = claim2, ?who = Dave

- by(claim2, Dave)
- not dated(claim2)

### dated(claim1)

Clause 12, line 37:

?note = claim1, ?date = 2025-01-15

- recorded(claim1, 2025-01-15)

### dated(claim3)

Clause 12, line 37:

?note = claim3, ?date = 2025-02-01

- recorded(claim3, 2025-02-01)

### check 1 holds(Alice, name, Alice Martin, Carol, 2025-01-15)

Clause 18, line 53:

?s = Alice, ?p = name, ?o = Alice Martin, ?who = Carol, ?date = 2025-01-15, `List0` = \["\[\]"\], `Total0` = 1

- documented(Alice, name, Alice Martin, Carol, 2025-01-15)
- every "\[\]" for stands(Alice, name, Alice Martin): \["\[\]"\]
- 1 = count(\["\[\]"\])
- 1 = 1

### check 2 holds(claim2, Dave)

Clause 22, line 57:

?note = claim2, ?who = Dave, ?date = ?A, `List0` = "\[\]", `Total0` = 0

- undated(claim2, Dave)
- every ?A for recorded(claim2, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?B, ?C, ?D, ?E, ?F)

- question 1(Alice, name, Alice Martin, Carol, 2025-01-15)

### documented(?B, ?C, ?D, ?E, ?F)

- documented(Alice, name, Alice Martin, Carol, 2025-01-15)

### question 2(?B, ?C)

- question 2(claim2, Dave)

### undated(?B, ?C)

- undated(claim2, Dave)

### dated(?B)

- dated(claim1)
- dated(claim3)

### check 1 holds(?B, ?C, ?D, ?E, ?F)

- check 1 holds(Alice, name, Alice Martin, Carol, 2025-01-15)

### check 1 fails(?B, ?C, ?D, ?E, ?F)

No answers.

### check 2 holds(?B, ?C)

- check 2 holds(claim2, Dave)

### check 2 fails(?B, ?C)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D, ?E)

- question 1(Alice, name, Alice Martin, Carol, 2025-01-15)

### documented(?F, ?G, ?H, ?I, ?J)

- documented(Alice, name, Alice Martin, Carol, 2025-01-15)

### question 2(?K, ?L)

- question 2(claim2, Dave)

### undated(?M, ?N)

- undated(claim2, Dave)

### dated(claim1)

Yes.

### dated(claim2)

No.

### dated(claim3)

Yes.

### check 1 holds(?O, ?P, ?Q, ?R, ?S)

- check 1 holds(Alice, name, Alice Martin, Carol, 2025-01-15)

### md:count(\["\[\]"\], ?T)

- md:count(\["\[\]"\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?U)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?V)

- md:srl\_compare(1, 1, "=")

### check 1 fails(?W, ?X, ?Y, ?Z, ?A1)

No answers.

### check 1 holds(Alice, name, Alice Martin, Carol, 2025-01-15)

Yes.

### check 2 holds(?B1, ?C1)

- check 2 holds(claim2, Dave)

### md:count("\[\]", ?D1)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?E1)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?F1)

- md:srl\_compare(0, 0, "=")

### check 2 fails(?G1, ?H1)

No answers.

### check 2 holds(claim2, Dave)

Yes.

### documented(Alice, city, Ghent, Carol, 2025-01-15)

No.

### documented(Alice, name, Alice Martin, Carol, 2025-01-15)

Yes.

### documented(Alice, city, Bruges, Carol, 2025-02-01)

No.

### undated(claim2, Dave)

Yes.
