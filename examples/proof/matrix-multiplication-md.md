# Proof in Logic Markdown

## Answers

### product(A, B, ?product)

- product(A, B, \[\[7, 2\], \[3, 1\]\])

### product(B, A, ?product)

- product(B, A, \[\[1, 2\], \[3, 7\]\])

### difference(A, B, ?difference)

- difference(A, B, \[\[6, 0\], \[0, -6\]\])

## Check results

### product(?x, ?y, ((?i, ?j), (?k, ?l)))

- [x] product(A, A, \[\[1, 4\], \[0, 1\]\])
- [x] product(A, B, \[\[7, 2\], \[3, 1\]\])
- [x] product(B, A, \[\[1, 2\], \[3, 7\]\])
- [x] product(B, B, \[\[1, 0\], \[6, 1\]\])

### difference(?x, ?y, ((?i, ?j), (?k, ?l)))

- [x] difference(A, A, \[\[0, 0\], \[0, 0\]\])
- [x] difference(A, B, \[\[6, 0\], \[0, -6\]\])
- [x] difference(B, A, \[\[-6, 0\], \[0, 6\]\])
- [x] difference(B, B, \[\[0, 0\], \[0, 0\]\])

## Steps

### question 1(\[\[7, 2\], \[3, 1\]\])

Clause 5, line 41:

?product = \[\[7, 2\], \[3, 1\]\]

- product(A, B, \[\[7, 2\], \[3, 1\]\])

### product(A, B, \[\[7, 2\], \[3, 1\]\])

Clause 3, line 19:

?x = A, ?a = 1, ?b = 2, ?c = 0, ?d = 1, ?y = B, ?e = 1, ?f = 0, ?g = 3, ?h = 1, ?i = 7, ?j = 2, ?k = 3, ?l = 1

- matrix(A, \[\[1, 2\], \[0, 1\]\])
- matrix(B, \[\[1, 0\], \[3, 1\]\])
- ?a must be a number
- ?e must be a number
- ?b must be a number
- ?g must be a number
- 7 = 1 \* 1 + 2 \* 3
- ?f must be a number
- ?h must be a number
- 2 = 1 \* 0 + 2 \* 1
- ?c must be a number
- ?d must be a number
- 3 = 0 \* 1 + 1 \* 3
- 1 = 0 \* 0 + 1 \* 1

### product(A, A, \[\[1, 4\], \[0, 1\]\])

Clause 3, line 19:

?x = A, ?a = 1, ?b = 2, ?c = 0, ?d = 1, ?y = A, ?e = 1, ?f = 2, ?g = 0, ?h = 1, ?i = 1, ?j = 4, ?k = 0, ?l = 1

- matrix(A, \[\[1, 2\], \[0, 1\]\])
- matrix(A, \[\[1, 2\], \[0, 1\]\])
- ?a must be a number
- ?e must be a number
- ?b must be a number
- ?g must be a number
- 1 = 1 \* 1 + 2 \* 0
- ?f must be a number
- ?h must be a number
- 4 = 1 \* 2 + 2 \* 1
- ?c must be a number
- ?d must be a number
- 0 = 0 \* 1 + 1 \* 0
- 1 = 0 \* 2 + 1 \* 1

### product(B, A, \[\[1, 2\], \[3, 7\]\])

Clause 3, line 19:

?x = B, ?a = 1, ?b = 0, ?c = 3, ?d = 1, ?y = A, ?e = 1, ?f = 2, ?g = 0, ?h = 1, ?i = 1, ?j = 2, ?k = 3, ?l = 7

- matrix(B, \[\[1, 0\], \[3, 1\]\])
- matrix(A, \[\[1, 2\], \[0, 1\]\])
- ?a must be a number
- ?e must be a number
- ?b must be a number
- ?g must be a number
- 1 = 1 \* 1 + 0 \* 0
- ?f must be a number
- ?h must be a number
- 2 = 1 \* 2 + 0 \* 1
- ?c must be a number
- ?d must be a number
- 3 = 3 \* 1 + 1 \* 0
- 7 = 3 \* 2 + 1 \* 1

### product(B, B, \[\[1, 0\], \[6, 1\]\])

Clause 3, line 19:

?x = B, ?a = 1, ?b = 0, ?c = 3, ?d = 1, ?y = B, ?e = 1, ?f = 0, ?g = 3, ?h = 1, ?i = 1, ?j = 0, ?k = 6, ?l = 1

- matrix(B, \[\[1, 0\], \[3, 1\]\])
- matrix(B, \[\[1, 0\], \[3, 1\]\])
- ?a must be a number
- ?e must be a number
- ?b must be a number
- ?g must be a number
- 1 = 1 \* 1 + 0 \* 3
- ?f must be a number
- ?h must be a number
- 0 = 1 \* 0 + 0 \* 1
- ?c must be a number
- ?d must be a number
- 6 = 3 \* 1 + 1 \* 3
- 1 = 3 \* 0 + 1 \* 1

### question 2(\[\[1, 2\], \[3, 7\]\])

Clause 7, line 42:

?product = \[\[1, 2\], \[3, 7\]\]

- product(B, A, \[\[1, 2\], \[3, 7\]\])

### question 3(\[\[6, 0\], \[0, -6\]\])

Clause 9, line 43:

?difference = \[\[6, 0\], \[0, -6\]\]

- difference(A, B, \[\[6, 0\], \[0, -6\]\])

### difference(A, B, \[\[6, 0\], \[0, -6\]\])

Clause 4, line 30:

?x = A, ?y = B, ?a = 7, ?b = 2, ?c = 3, ?d = 1, ?e = 1, ?f = 2, ?g = 3, ?h = 7, ?i = 6, ?j = 0, ?k = 0, ?l = -6

- product(A, B, \[\[7, 2\], \[3, 1\]\])
- product(B, A, \[\[1, 2\], \[3, 7\]\])
- ?a must be a number
- ?e must be a number
- 6 = 7 - 1
- ?b must be a number
- ?f must be a number
- 0 = 2 - 2
- ?c must be a number
- ?g must be a number
- 0 = 3 - 3
- ?d must be a number
- ?h must be a number
- -6 = 1 - 7

### difference(A, A, \[\[0, 0\], \[0, 0\]\])

Clause 4, line 30:

?x = A, ?y = A, ?a = 1, ?b = 4, ?c = 0, ?d = 1, ?e = 1, ?f = 4, ?g = 0, ?h = 1, ?i = 0, ?j = 0, ?k = 0, ?l = 0

- product(A, A, \[\[1, 4\], \[0, 1\]\])
- product(A, A, \[\[1, 4\], \[0, 1\]\])
- ?a must be a number
- ?e must be a number
- 0 = 1 - 1
- ?b must be a number
- ?f must be a number
- 0 = 4 - 4
- ?c must be a number
- ?g must be a number
- 0 = 0 - 0
- ?d must be a number
- ?h must be a number
- 0 = 1 - 1

### difference(B, A, \[\[-6, 0\], \[0, 6\]\])

Clause 4, line 30:

?x = B, ?y = A, ?a = 1, ?b = 2, ?c = 3, ?d = 7, ?e = 7, ?f = 2, ?g = 3, ?h = 1, ?i = -6, ?j = 0, ?k = 0, ?l = 6

- product(B, A, \[\[1, 2\], \[3, 7\]\])
- product(A, B, \[\[7, 2\], \[3, 1\]\])
- ?a must be a number
- ?e must be a number
- -6 = 1 - 7
- ?b must be a number
- ?f must be a number
- 0 = 2 - 2
- ?c must be a number
- ?g must be a number
- 0 = 3 - 3
- ?d must be a number
- ?h must be a number
- 6 = 7 - 1

### difference(B, B, \[\[0, 0\], \[0, 0\]\])

Clause 4, line 30:

?x = B, ?y = B, ?a = 1, ?b = 0, ?c = 6, ?d = 1, ?e = 1, ?f = 0, ?g = 6, ?h = 1, ?i = 0, ?j = 0, ?k = 0, ?l = 0

- product(B, B, \[\[1, 0\], \[6, 1\]\])
- product(B, B, \[\[1, 0\], \[6, 1\]\])
- ?a must be a number
- ?e must be a number
- 0 = 1 - 1
- ?b must be a number
- ?f must be a number
- 0 = 0 - 0
- ?c must be a number
- ?g must be a number
- 0 = 6 - 6
- ?d must be a number
- ?h must be a number
- 0 = 1 - 1

### check 1 holds(A, A, 1, 4, 0, 1)

Clause 11, line 49:

?x = A, ?y = A, ?i = 1, ?j = 4, ?k = 0, ?l = 1, ?a = 1, ?b = 2, ?c = 0, ?d = 1, ?e = 1, ?f = 2, ?g = 0, ?h = 1

- product(A, A, \[\[1, 4\], \[0, 1\]\])
- matrix(A, \[\[1, 2\], \[0, 1\]\])
- matrix(A, \[\[1, 2\], \[0, 1\]\])
- ?i must be a number
- ?l must be a number
- ?j must be a number
- ?k must be a number
- ?a must be a number
- ?d must be a number
- ?b must be a number
- ?c must be a number
- ?e must be a number
- ?h must be a number
- ?f must be a number
- ?g must be a number
- 1 \* 1 - 4 \* 0 = (1 \* 1 - 2 \* 0) \* (1 \* 1 - 2 \* 0)

### check 1 holds(A, B, 7, 2, 3, 1)

Clause 11, line 49:

?x = A, ?y = B, ?i = 7, ?j = 2, ?k = 3, ?l = 1, ?a = 1, ?b = 2, ?c = 0, ?d = 1, ?e = 1, ?f = 0, ?g = 3, ?h = 1

- product(A, B, \[\[7, 2\], \[3, 1\]\])
- matrix(A, \[\[1, 2\], \[0, 1\]\])
- matrix(B, \[\[1, 0\], \[3, 1\]\])
- ?i must be a number
- ?l must be a number
- ?j must be a number
- ?k must be a number
- ?a must be a number
- ?d must be a number
- ?b must be a number
- ?c must be a number
- ?e must be a number
- ?h must be a number
- ?f must be a number
- ?g must be a number
- 7 \* 1 - 2 \* 3 = (1 \* 1 - 2 \* 0) \* (1 \* 1 - 0 \* 3)

### check 1 holds(B, A, 1, 2, 3, 7)

Clause 11, line 49:

?x = B, ?y = A, ?i = 1, ?j = 2, ?k = 3, ?l = 7, ?a = 1, ?b = 0, ?c = 3, ?d = 1, ?e = 1, ?f = 2, ?g = 0, ?h = 1

- product(B, A, \[\[1, 2\], \[3, 7\]\])
- matrix(B, \[\[1, 0\], \[3, 1\]\])
- matrix(A, \[\[1, 2\], \[0, 1\]\])
- ?i must be a number
- ?l must be a number
- ?j must be a number
- ?k must be a number
- ?a must be a number
- ?d must be a number
- ?b must be a number
- ?c must be a number
- ?e must be a number
- ?h must be a number
- ?f must be a number
- ?g must be a number
- 1 \* 7 - 2 \* 3 = (1 \* 1 - 0 \* 3) \* (1 \* 1 - 2 \* 0)

### check 1 holds(B, B, 1, 0, 6, 1)

Clause 11, line 49:

?x = B, ?y = B, ?i = 1, ?j = 0, ?k = 6, ?l = 1, ?a = 1, ?b = 0, ?c = 3, ?d = 1, ?e = 1, ?f = 0, ?g = 3, ?h = 1

- product(B, B, \[\[1, 0\], \[6, 1\]\])
- matrix(B, \[\[1, 0\], \[3, 1\]\])
- matrix(B, \[\[1, 0\], \[3, 1\]\])
- ?i must be a number
- ?l must be a number
- ?j must be a number
- ?k must be a number
- ?a must be a number
- ?d must be a number
- ?b must be a number
- ?c must be a number
- ?e must be a number
- ?h must be a number
- ?f must be a number
- ?g must be a number
- 1 \* 1 - 0 \* 6 = (1 \* 1 - 0 \* 3) \* (1 \* 1 - 0 \* 3)

### check 2 holds(A, A, 0, 0, 0, 0)

Clause 15, line 57:

?x = A, ?y = A, ?i = 0, ?j = 0, ?k = 0, ?l = 0, ?rows = \[\[1, 2\], \[0, 1\]\]

- difference(A, A, \[\[0, 0\], \[0, 0\]\])
- matrix(A, \[\[1, 2\], \[0, 1\]\])
- ?i must be a number
- ?l must be a number
- 0 + 0 = 0

### check 2 holds(A, B, 6, 0, 0, -6)

Clause 15, line 57:

?x = A, ?y = B, ?i = 6, ?j = 0, ?k = 0, ?l = -6, ?rows = \[\[1, 2\], \[0, 1\]\]

- difference(A, B, \[\[6, 0\], \[0, -6\]\])
- matrix(A, \[\[1, 2\], \[0, 1\]\])
- ?i must be a number
- ?l must be a number
- 6 + -6 = 0

### check 2 holds(B, A, -6, 0, 0, 6)

Clause 15, line 57:

?x = B, ?y = A, ?i = -6, ?j = 0, ?k = 0, ?l = 6, ?rows = \[\[1, 0\], \[3, 1\]\]

- difference(B, A, \[\[-6, 0\], \[0, 6\]\])
- matrix(B, \[\[1, 0\], \[3, 1\]\])
- ?i must be a number
- ?l must be a number
- -6 + 6 = 0

### check 2 holds(B, B, 0, 0, 0, 0)

Clause 15, line 57:

?x = B, ?y = B, ?i = 0, ?j = 0, ?k = 0, ?l = 0, ?rows = \[\[1, 0\], \[3, 1\]\]

- difference(B, B, \[\[0, 0\], \[0, 0\]\])
- matrix(B, \[\[1, 0\], \[3, 1\]\])
- ?i must be a number
- ?l must be a number
- 0 + 0 = 0

## Derived facts

### question 1(?A)

- question 1(\[\[7, 2\], \[3, 1\]\])

### product(?A, ?B, ?C)

- product(A, A, \[\[1, 4\], \[0, 1\]\])
- product(A, B, \[\[7, 2\], \[3, 1\]\])
- product(B, A, \[\[1, 2\], \[3, 7\]\])
- product(B, B, \[\[1, 0\], \[6, 1\]\])

### question 2(?A)

- question 2(\[\[1, 2\], \[3, 7\]\])

### question 3(?A)

- question 3(\[\[6, 0\], \[0, -6\]\])

### difference(?A, ?B, ?C)

- difference(A, A, \[\[0, 0\], \[0, 0\]\])
- difference(A, B, \[\[6, 0\], \[0, -6\]\])
- difference(B, A, \[\[-6, 0\], \[0, 6\]\])
- difference(B, B, \[\[0, 0\], \[0, 0\]\])

### check 1 holds(?A, ?B, ?C, ?D, ?E, ?F)

- check 1 holds(A, A, 1, 4, 0, 1)
- check 1 holds(A, B, 7, 2, 3, 1)
- check 1 holds(B, A, 1, 2, 3, 7)
- check 1 holds(B, B, 1, 0, 6, 1)

### check 1 fails(?A, ?B, ?C, ?D, ?E, ?F)

No answers.

### check 2 holds(?A, ?B, ?C, ?D, ?E, ?F)

- check 2 holds(A, A, 0, 0, 0, 0)
- check 2 holds(A, B, 6, 0, 0, -6)
- check 2 holds(B, A, -6, 0, 0, 6)
- check 2 holds(B, B, 0, 0, 0, 0)

### check 2 fails(?A, ?B, ?C, ?D, ?E, ?F)

No answers.

## Calls

### question 1(?A)

- question 1(\[\[7, 2\], \[3, 1\]\])

### product(A, B, ?B)

- product(A, B, \[\[7, 2\], \[3, 1\]\])

### question 2(?C)

- question 2(\[\[1, 2\], \[3, 7\]\])

### product(B, A, ?D)

- product(B, A, \[\[1, 2\], \[3, 7\]\])

### question 3(?E)

- question 3(\[\[6, 0\], \[0, -6\]\])

### difference(A, B, ?F)

- difference(A, B, \[\[6, 0\], \[0, -6\]\])

### product(?G, ?H, \[\[?I, ?J\], \[?K, ?L\]\])

- product(A, A, \[\[1, 4\], \[0, 1\]\])
- product(A, B, \[\[7, 2\], \[3, 1\]\])
- product(B, A, \[\[1, 2\], \[3, 7\]\])
- product(B, B, \[\[1, 0\], \[6, 1\]\])

### product(A, A, \[\[?M, ?N\], \[?O, ?P\]\])

- product(A, A, \[\[1, 4\], \[0, 1\]\])

### product(B, A, \[\[?M, ?N\], \[?O, ?P\]\])

- product(B, A, \[\[1, 2\], \[3, 7\]\])

### product(A, B, \[\[?M, ?N\], \[?O, ?P\]\])

- product(A, B, \[\[7, 2\], \[3, 1\]\])

### product(B, B, \[\[?M, ?N\], \[?O, ?P\]\])

- product(B, B, \[\[1, 0\], \[6, 1\]\])

### check 1 holds(?Q, ?R, ?S, ?T, ?U, ?V)

- check 1 holds(A, A, 1, 4, 0, 1)
- check 1 holds(A, B, 7, 2, 3, 1)
- check 1 holds(B, A, 1, 2, 3, 7)
- check 1 holds(B, B, 1, 0, 6, 1)

### check 1 fails(?W, ?X, ?Y, ?Z, ?A1, ?B1)

No answers.

### check 1 holds(A, A, 1, 4, 0, 1)

Yes.

### check 1 holds(A, B, 7, 2, 3, 1)

Yes.

### check 1 holds(B, A, 1, 2, 3, 7)

Yes.

### check 1 holds(B, B, 1, 0, 6, 1)

Yes.

### check 2 holds(?C1, ?D1, ?E1, ?F1, ?G1, ?H1)

- check 2 holds(A, A, 0, 0, 0, 0)
- check 2 holds(A, B, 6, 0, 0, -6)
- check 2 holds(B, A, -6, 0, 0, 6)
- check 2 holds(B, B, 0, 0, 0, 0)

### difference(?I1, ?J1, \[\[?K1, ?L1\], \[?M1, ?N1\]\])

- difference(A, A, \[\[0, 0\], \[0, 0\]\])
- difference(A, B, \[\[6, 0\], \[0, -6\]\])
- difference(B, A, \[\[-6, 0\], \[0, 6\]\])
- difference(B, B, \[\[0, 0\], \[0, 0\]\])

### check 2 fails(?O1, ?P1, ?Q1, ?R1, ?S1, ?T1)

No answers.

### check 2 holds(A, A, 0, 0, 0, 0)

Yes.

### check 2 holds(A, B, 6, 0, 0, -6)

Yes.

### check 2 holds(B, A, -6, 0, 0, 6)

Yes.

### check 2 holds(B, B, 0, 0, 0, 0)

Yes.

### product(A, B, \[\[7, 2\], \[3, 1\]\])

Yes.

### product(B, A, \[\[1, 2\], \[3, 7\]\])

Yes.

### difference(A, B, \[\[6, 0\], \[0, -6\]\])

Yes.
