# Proof in Logic Markdown

## Answers

### joined(?list)

- joined(\[a, b, c, d\])

### squared(?list)

- squared(\[1, 4, 9, 16\])

### added(?sum)

- added(10)

## Check results

### squared(?list)

- [x] squared(\[1, 4, 9, 16\])

### added(?sum)

- [x] added(10)

## Steps

### question 1(\[a, b, c, d\])

Clause 8, line 47:

?list = \[a, b, c, d\]

- joined(\[a, b, c, d\])

### joined(\[a, b, c, d\])

Clause 3, line 17:

?first = \[a, b\], ?second = \[c, d\], `Joined0` = \[a, b, c, d\]

- letters(\[a, b\], \[c, d\])
- \[a, b, c, d\] = (...\[a, b\], ...\[c, d\])

### question 2(\[1, 4, 9, 16\])

Clause 10, line 48:

?list = \[1, 4, 9, 16\]

- squared(\[1, 4, 9, 16\])

### squared(\[1, 4, 9, 16\])

Clause 6, line 37:

?n = 4, ?squares = \[1, 4, 9, 16\], ?sum = 10

- work(4, "\[\]", \[1, 4, 9, 16\], 10)

### work(4, "\[\]", \[1, 4, 9, 16\], 10)

Clause 5, line 27:

?n = 3, ?first = 4, ?rest = "\[\]", ?squares = \[1, 4, 9\], ?sum = 6, ?next = 4, ?square = 16, ?total = 10, `Joined0` = \[1, 4, 9, 16\]

- work(3, \[4\], \[1, 4, 9\], 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 100
- ?first must be a number
- 16 = 4 \* 4
- ?sum must be a number
- 10 = 6 + 4
- \[1, 4, 9, 16\] = (...\[1, 4, 9\], 16)

### work(3, \[4\], \[1, 4, 9\], 6)

Clause 5, line 27:

?n = 2, ?first = 3, ?rest = \[4\], ?squares = \[1, 4\], ?sum = 3, ?next = 3, ?square = 9, ?total = 6, `Joined0` = \[1, 4, 9\]

- work(2, \[3, 4\], \[1, 4\], 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 100
- ?first must be a number
- 9 = 3 \* 3
- ?sum must be a number
- 6 = 3 + 3
- \[1, 4, 9\] = (...\[1, 4\], 9)

### work(2, \[3, 4\], \[1, 4\], 3)

Clause 5, line 27:

?n = 1, ?first = 2, ?rest = \[3, 4\], ?squares = \[1\], ?sum = 1, ?next = 2, ?square = 4, ?total = 3, `Joined0` = \[1, 4\]

- work(1, \[2, 3, 4\], \[1\], 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 100
- ?first must be a number
- 4 = 2 \* 2
- ?sum must be a number
- 3 = 1 + 2
- \[1, 4\] = (...\[1\], 4)

### work(1, \[2, 3, 4\], \[1\], 1)

Clause 5, line 27:

?n = 0, ?first = 1, ?rest = \[2, 3, 4\], ?squares = "\[\]", ?sum = 0, ?next = 1, ?square = 1, ?total = 1, `Joined0` = \[1\]

- work(0, \[1, 2, 3, 4\], "\[\]", 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 100
- ?first must be a number
- 1 = 1 \* 1
- ?sum must be a number
- 1 = 0 + 1
- \[1\] = (..."\[\]", 1)

### work(0, \[1, 2, 3, 4\], "\[\]", 0)

Clause 4, line 23:

?numbers = \[1, 2, 3, 4\]

- numbers(\[1, 2, 3, 4\])

### question 3(10)

Clause 12, line 49:

?sum = 10

- added(10)

### added(10)

Clause 7, line 41:

?n = 4, ?squares = \[1, 4, 9, 16\], ?sum = 10

- work(4, "\[\]", \[1, 4, 9, 16\], 10)

### check 1 holds(\[1, 4, 9, 16\])

Clause 14, line 55:

?list = \[1, 4, 9, 16\], ?numbers = \[1, 2, 3, 4\], `Length0` = 4

- squared(\[1, 4, 9, 16\])
- numbers(\[1, 2, 3, 4\])
- 4 = length(\[1, 4, 9, 16\])
- 4 = length(\[1, 2, 3, 4\])

### check 2 holds(10)

Clause 18, line 62:

?sum = 10

- added(10)
- ?sum must be a number
- 2 \* 10 = 4 \* 5

## Derived facts

### question 1(?A)

- question 1(\[a, b, c, d\])

### joined(?A)

- joined(\[a, b, c, d\])

### question 2(?A)

- question 2(\[1, 4, 9, 16\])

### squared(?A)

- squared(\[1, 4, 9, 16\])

### work(?A, ?B, ?C, ?D)

- work(0, \[1, 2, 3, 4\], "\[\]", 0)
- work(1, \[2, 3, 4\], \[1\], 1)
- work(2, \[3, 4\], \[1, 4\], 3)
- work(3, \[4\], \[1, 4, 9\], 6)
- work(4, "\[\]", \[1, 4, 9, 16\], 10)

### question 3(?A)

- question 3(10)

### added(?A)

- added(10)

### check 1 holds(?A)

- check 1 holds(\[1, 4, 9, 16\])

### check 1 fails(?A)

No answers.

### check 2 holds(?A)

- check 2 holds(10)

### check 2 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(\[a, b, c, d\])

### joined(?B)

- joined(\[a, b, c, d\])

### md:join(\[`all(['a', 'b'])`, `all(['c', 'd'])`\], ?C)

- md:join(\[`all(['a', 'b'])`, `all(['c', 'd'])`\], \[a, b, c, d\])

### md:list(\[a, b\])

Yes.

### md:join(\[`all(['c', 'd'])`\], ?D)

- md:join(\[`all(['c', 'd'])`\], \[c, d\])

### md:list(\[c, d\])

Yes.

### md:join("\[\]", ?E)

- md:join("\[\]", "\[\]")

### md:append(\[c, d\], "\[\]", ?F)

- md:append(\[c, d\], "\[\]", \[c, d\])

### md:append(\[d\], "\[\]", ?G)

- md:append(\[d\], "\[\]", \[d\])

### md:append("\[\]", "\[\]", ?H)

- md:append("\[\]", "\[\]", "\[\]")

### md:append(\[a, b\], \[c, d\], ?I)

- md:append(\[a, b\], \[c, d\], \[a, b, c, d\])

### md:append(\[b\], \[c, d\], ?J)

- md:append(\[b\], \[c, d\], \[b, c, d\])

### md:append("\[\]", \[c, d\], ?K)

- md:append("\[\]", \[c, d\], \[c, d\])

### question 2(?L)

- question 2(\[1, 4, 9, 16\])

### squared(?M)

- squared(\[1, 4, 9, 16\])

### work(?N, "\[\]", ?O, ?P)

- work(4, "\[\]", \[1, 4, 9, 16\], 10)

### work(?Q, `[R, ...S]`, ?T, ?U)

- work(0, \[1, 2, 3, 4\], "\[\]", 0)
- work(1, \[2, 3, 4\], \[1\], 1)
- work(2, \[3, 4\], \[1, 4\], 3)
- work(3, \[4\], \[1, 4, 9\], 6)

### md:join(\[`all([])`, `one(1)`\], ?V)

- md:join(\[`all([])`, `one(1)`\], \[1\])

### md:list("\[\]")

Yes.

### md:join(\[`one(1)`\], ?W)

- md:join(\[`one(1)`\], \[1\])

### md:append("\[\]", \[1\], ?X)

- md:append("\[\]", \[1\], \[1\])

### md:join(\[`all([1])`, `one(4)`\], ?V)

- md:join(\[`all([1])`, `one(4)`\], \[1, 4\])

### md:list(\[1\])

Yes.

### md:join(\[`one(4)`\], ?Y)

- md:join(\[`one(4)`\], \[4\])

### md:append(\[1\], \[4\], ?Z)

- md:append(\[1\], \[4\], \[1, 4\])

### md:append("\[\]", \[4\], ?A1)

- md:append("\[\]", \[4\], \[4\])

### md:join(\[`all([1, 4])`, `one(9)`\], ?V)

- md:join(\[`all([1, 4])`, `one(9)`\], \[1, 4, 9\])

### md:list(\[1, 4\])

Yes.

### md:join(\[`one(9)`\], ?B1)

- md:join(\[`one(9)`\], \[9\])

### md:append(\[1, 4\], \[9\], ?C1)

- md:append(\[1, 4\], \[9\], \[1, 4, 9\])

### md:append(\[4\], \[9\], ?D1)

- md:append(\[4\], \[9\], \[4, 9\])

### md:append("\[\]", \[9\], ?E1)

- md:append("\[\]", \[9\], \[9\])

### md:join(\[`all([1, 4, 9])`, `one(16)`\], ?V)

- md:join(\[`all([1, 4, 9])`, `one(16)`\], \[1, 4, 9, 16\])

### md:list(\[1, 4, 9\])

Yes.

### md:join(\[`one(16)`\], ?F1)

- md:join(\[`one(16)`\], \[16\])

### md:append(\[1, 4, 9\], \[16\], ?G1)

- md:append(\[1, 4, 9\], \[16\], \[1, 4, 9, 16\])

### md:append(\[4, 9\], \[16\], ?H1)

- md:append(\[4, 9\], \[16\], \[4, 9, 16\])

### md:append(\[9\], \[16\], ?I1)

- md:append(\[9\], \[16\], \[9, 16\])

### md:append("\[\]", \[16\], ?J1)

- md:append("\[\]", \[16\], \[16\])

### question 3(?K1)

- question 3(10)

### added(?L1)

- added(10)

### check 1 holds(?M1)

- check 1 holds(\[1, 4, 9, 16\])

### md:length(\[1, 4, 9, 16\], ?N1)

- md:length(\[1, 4, 9, 16\], 4)

### md:list(\[1, 4, 9, 16\])

Yes.

### md:length(\[1, 2, 3, 4\], 4)

Yes.

### md:list(\[1, 2, 3, 4\])

Yes.

### check 1 fails(?O1)

No answers.

### check 1 holds(\[1, 4, 9, 16\])

Yes.

### check 2 holds(?P1)

- check 2 holds(10)

### check 2 fails(?Q1)

No answers.

### check 2 holds(10)

Yes.

### joined(\[a, b, c, d\])

Yes.

### squared(\[1, 4, 9, 16\])

Yes.

### added(10)

Yes.
