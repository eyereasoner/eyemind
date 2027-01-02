# Proof in Logic Markdown

## Answers

### says(?list, ?x)

- says(\[3\], 3)
- says(\[5, 3\], 3)
- says(\[1, 5, 3\], 1)

### largest(?list, ?x)

- largest(\[1, 5, 3\], 5)
- largest(\[5, 3\], 5)
- largest(\[3\], 3)

### blame(?list, ?said, ?expected)

- blame(\[5, 3\], 3, 5)

## Check results

### blame(?list, ?said, ?expected)

- [x] blame(\[5, 3\], 3, 5)

### largest(?list, ?x)

- [x] largest(\[1, 5, 3\], 5)
- [x] largest(\[5, 3\], 5)
- [x] largest(\[3\], 3)

## Steps

### question 1(\[3\], 3)

Clause 11, line 75:

?list = \[3\], ?x = 3

- says(\[3\], 3)

### says(\[3\], 3)

Clause 4, line 26:

?x = 3

- part(\[3\])

### part(\[3\])

Clause 3, line 21:

?first = 5, ?rest = \[3\], `Length0` = 1

- part(\[5, 3\])
- 1 = length(\[3\])
- 1 \>= 1

### part(\[5, 3\])

Clause 3, line 21:

?first = 1, ?rest = \[5, 3\], `Length0` = 2

- part(\[1, 5, 3\])
- 2 = length(\[5, 3\])
- 2 \>= 1

### part(\[1, 5, 3\])

Clause 2, line 17:

?list = \[1, 5, 3\]

- asked(\[1, 5, 3\])

### question 1(\[5, 3\], 3)

Clause 11, line 75:

?list = \[5, 3\], ?x = 3

- says(\[5, 3\], 3)

### says(\[5, 3\], 3)

Clause 5, line 32:

?x = 5, ?rest = \[3\], ?before = 3

- part(\[5, 3\])
- says(\[3\], 3)
- ?x must be a number or a date
- ?before must be a number or a date
- 5 \> 3

### question 1(\[1, 5, 3\], 1)

Clause 11, line 75:

?list = \[1, 5, 3\], ?x = 1

- says(\[1, 5, 3\], 1)

### says(\[1, 5, 3\], 1)

Clause 6, line 38:

?x = 1, ?rest = \[5, 3\], ?before = 3

- part(\[1, 5, 3\])
- says(\[5, 3\], 3)
- ?x must be a number or a date
- ?before must be a number or a date
- 1 \<= 3

### question 2(\[1, 5, 3\], 5)

Clause 13, line 76:

?list = \[1, 5, 3\], ?x = 5

- largest(\[1, 5, 3\], 5)

### largest(\[1, 5, 3\], 5)

Clause 8, line 53:

?list = \[1, 5, 3\], ?x = 5

- part(\[1, 5, 3\])
- 5 in \[1, 5, 3\]
- not exceeded(\[1, 5, 3\], 5)

### question 2(\[5, 3\], 5)

Clause 13, line 76:

?list = \[5, 3\], ?x = 5

- largest(\[5, 3\], 5)

### largest(\[5, 3\], 5)

Clause 8, line 53:

?list = \[5, 3\], ?x = 5

- part(\[5, 3\])
- 5 in \[5, 3\]
- not exceeded(\[5, 3\], 5)

### question 2(\[3\], 3)

Clause 13, line 76:

?list = \[3\], ?x = 3

- largest(\[3\], 3)

### largest(\[3\], 3)

Clause 8, line 53:

?list = \[3\], ?x = 3

- part(\[3\])
- 3 in \[3\]
- not exceeded(\[3\], 3)

### exceeded(\[1, 5, 3\], 1)

Clause 7, line 46:

?list = \[1, 5, 3\], ?x = 1, ?y = 5

- part(\[1, 5, 3\])
- 1 in \[1, 5, 3\]
- 5 in \[1, 5, 3\]
- ?y must be a number or a date
- ?x must be a number or a date
- 5 \> 1

### exceeded(\[1, 5, 3\], 3)

Clause 7, line 46:

?list = \[1, 5, 3\], ?x = 3, ?y = 5

- part(\[1, 5, 3\])
- 3 in \[1, 5, 3\]
- 5 in \[1, 5, 3\]
- ?y must be a number or a date
- ?x must be a number or a date
- 5 \> 3

### exceeded(\[5, 3\], 3)

Clause 7, line 46:

?list = \[5, 3\], ?x = 3, ?y = 5

- part(\[5, 3\])
- 3 in \[5, 3\]
- 5 in \[5, 3\]
- ?y must be a number or a date
- ?x must be a number or a date
- 5 \> 3

### question 3(\[5, 3\], 3, 5)

Clause 15, line 77:

?list = \[5, 3\], ?said = 3, ?expected = 5

- blame(\[5, 3\], 3, 5)

### blame(\[5, 3\], 3, 5)

Clause 10, line 66:

?x = 5, ?rest = \[3\], ?said = 3, ?expected = 5

- says(\[5, 3\], 3)
- largest(\[5, 3\], 5)
- right(\[3\])
- 3 \!= 5

### right(\[3\])

Clause 9, line 59:

?list = \[3\], ?x = 3

- says(\[3\], 3)
- largest(\[3\], 3)

### check 1 holds(\[5, 3\], 3, 5)

Clause 17, line 83:

?list = \[5, 3\], ?said = 3, ?expected = 5

- blame(\[5, 3\], 3, 5)
- part(\[5, 3\])
- 5 in \[5, 3\]
- ?said must be a number or a date
- ?expected must be a number or a date
- 3 \< 5

### check 2 holds(\[1, 5, 3\], 5)

Clause 21, line 89:

?list = \[1, 5, 3\], ?x = 5, `List0` = "\[\]", `Total0` = 0

- largest(\[1, 5, 3\], 5)
- part(\[1, 5, 3\])
- 5 in \[1, 5, 3\]
- every "\[\]" for exceeded(\[1, 5, 3\], 5): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(\[5, 3\], 5)

Clause 21, line 89:

?list = \[5, 3\], ?x = 5, `List0` = "\[\]", `Total0` = 0

- largest(\[5, 3\], 5)
- part(\[5, 3\])
- 5 in \[5, 3\]
- every "\[\]" for exceeded(\[5, 3\], 5): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(\[3\], 3)

Clause 21, line 89:

?list = \[3\], ?x = 3, `List0` = "\[\]", `Total0` = 0

- largest(\[3\], 3)
- part(\[3\])
- 3 in \[3\]
- every "\[\]" for exceeded(\[3\], 3): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A, ?B)

- question 1(\[3\], 3)
- question 1(\[5, 3\], 3)
- question 1(\[1, 5, 3\], 1)

### says(?A, ?B)

- says(\[3\], 3)
- says(\[5, 3\], 3)
- says(\[1, 5, 3\], 1)

### part(?A)

- part(\[1, 5, 3\])
- part(\[5, 3\])
- part(\[3\])

### question 2(?A, ?B)

- question 2(\[1, 5, 3\], 5)
- question 2(\[5, 3\], 5)
- question 2(\[3\], 3)

### largest(?A, ?B)

- largest(\[1, 5, 3\], 5)
- largest(\[5, 3\], 5)
- largest(\[3\], 3)

### exceeded(?A, ?B)

- exceeded(\[1, 5, 3\], 1)
- exceeded(\[1, 5, 3\], 3)
- exceeded(\[5, 3\], 3)

### question 3(?A, ?B, ?C)

- question 3(\[5, 3\], 3, 5)

### blame(?A, ?B, ?C)

- blame(\[5, 3\], 3, 5)

### right(?A)

- right(\[3\])

### check 1 holds(?A, ?B, ?C)

- check 1 holds(\[5, 3\], 3, 5)

### check 1 fails(?A, ?B, ?C)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(\[1, 5, 3\], 5)
- check 2 holds(\[5, 3\], 5)
- check 2 holds(\[3\], 3)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(\[3\], 3)
- question 1(\[5, 3\], 3)
- question 1(\[1, 5, 3\], 1)

### says(?C, ?D)

- says(\[3\], 3)
- says(\[5, 3\], 3)
- says(\[1, 5, 3\], 1)

### part(\[?E\])

- part(\[3\])

### part(`[F, ...G]`)

- part(\[1, 5, 3\])
- part(\[5, 3\])
- part(\[3\])

### says(\[5, 3\], ?H)

- says(\[5, 3\], 3)

### says(\[3\], ?H)

- says(\[3\], 3)

### says("\[\]", ?H)

No answers.

### md:length(\[5, 3\], ?I)

- md:length(\[5, 3\], 2)

### md:list(\[5, 3\])

Yes.

### md:length(\[3\], ?I)

- md:length(\[3\], 1)

### md:list(\[3\])

Yes.

### md:length("\[\]", ?I)

- md:length("\[\]", 0)

### md:list("\[\]")

Yes.

### question 2(?J, ?K)

- question 2(\[1, 5, 3\], 5)
- question 2(\[5, 3\], 5)
- question 2(\[3\], 3)

### largest(?L, ?M)

- largest(\[1, 5, 3\], 5)
- largest(\[5, 3\], 5)
- largest(\[3\], 3)

### part(?N)

- part(\[1, 5, 3\])
- part(\[5, 3\])
- part(\[3\])

### md:in(?O, \[1, 5, 3\])

- md:in(1, \[1, 5, 3\])
- md:in(5, \[1, 5, 3\])
- md:in(3, \[1, 5, 3\])

### md:list(\[1, 5, 3\])

Yes.

### md:member(?P, \[1, 5, 3\])

- md:member(1, \[1, 5, 3\])
- md:member(5, \[1, 5, 3\])
- md:member(3, \[1, 5, 3\])

### md:member(?Q, \[5, 3\])

- md:member(5, \[5, 3\])
- md:member(3, \[5, 3\])

### md:member(?R, \[3\])

- md:member(3, \[3\])

### md:member(?S, "\[\]")

No answers.

### exceeded(\[1, 5, 3\], 1)

Yes.

### exceeded(\[1, 5, 3\], 5)

No.

### exceeded(\[1, 5, 3\], 3)

Yes.

### md:in(?O, \[5, 3\])

- md:in(5, \[5, 3\])
- md:in(3, \[5, 3\])

### exceeded(\[5, 3\], 5)

No.

### exceeded(\[5, 3\], 3)

Yes.

### md:in(?O, \[3\])

- md:in(3, \[3\])

### exceeded(\[3\], 3)

No.

### question 3(?T, ?U, ?V)

- question 3(\[5, 3\], 3, 5)

### blame(?W, ?X, ?Y)

- blame(\[5, 3\], 3, 5)

### says(`[Z, ...A1]`, ?B1)

- says(\[3\], 3)
- says(\[5, 3\], 3)
- says(\[1, 5, 3\], 1)

### largest(\[3\], ?C1)

- largest(\[3\], 3)

### right("\[\]")

No.

### largest(\[5, 3\], ?C1)

- largest(\[5, 3\], 5)

### right(\[3\])

Yes.

### largest(\[1, 5, 3\], ?C1)

- largest(\[1, 5, 3\], 5)

### right(\[5, 3\])

No.

### largest(\[3\], 3)

Yes.

### largest(\[5, 3\], 3)

No.

### largest(\[1, 5, 3\], 1)

No.

### check 1 holds(?D1, ?E1, ?F1)

- check 1 holds(\[5, 3\], 3, 5)

### part(\[5, 3\])

Yes.

### md:in(5, \[5, 3\])

Yes.

### md:member(5, \[5, 3\])

Yes.

### md:member(5, \[3\])

No.

### md:member(5, "\[\]")

No.

### check 1 fails(?G1, ?H1, ?I1)

No answers.

### check 1 holds(\[5, 3\], 3, 5)

Yes.

### check 2 holds(?J1, ?K1)

- check 2 holds(\[1, 5, 3\], 5)
- check 2 holds(\[5, 3\], 5)
- check 2 holds(\[3\], 3)

### part(\[1, 5, 3\])

Yes.

### md:in(5, \[1, 5, 3\])

Yes.

### md:member(5, \[1, 5, 3\])

Yes.

### md:count("\[\]", ?L1)

- md:count("\[\]", 0)

### part(\[3\])

Yes.

### md:in(3, \[3\])

Yes.

### md:member(3, \[3\])

Yes.

### md:member(3, "\[\]")

No.

### check 2 fails(?M1, ?N1)

No answers.

### check 2 holds(\[1, 5, 3\], 5)

Yes.

### check 2 holds(\[5, 3\], 5)

Yes.

### check 2 holds(\[3\], 3)

Yes.

### says(\[1, 5, 3\], 1)

Yes.

### says(\[1, 5, 3\], 3)

No.

### largest(\[1, 5, 3\], 5)

Yes.

### blame(\[5, 3\], 3, 5)

Yes.

### blame(\[1, 5, 3\], 1, 5)

No.
