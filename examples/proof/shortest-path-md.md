# Proof in Logic Markdown

## Answers

### arrives(?route, ?cost)

- arrives(\[a, b, d\], 7)
- arrives(\[a, c, d\], 10)
- arrives(\[a, c, b, d\], 6)

### cheapest(?route, ?cost)

- cheapest(\[a, c, b, d\], 6)

## Check results

### cheapest(?route, ?cost)

- [x] cheapest(\[a, c, b, d\], 6)

## Steps

### question 1(\[a, b, d\], 7)

Clause 12, line 51:

?route = \[a, b, d\], ?cost = 7

- arrives(\[a, b, d\], 7)

### arrives(\[a, b, d\], 7)

Clause 9, line 33:

?n = 2, ?route = \[a, b, d\], ?to = d, ?cost = 7, ?from = a

- route(2, \[a, b, d\], d, 7)
- trip(a, d)

### route(2, \[a, b, d\], d, 7)

Clause 8, line 24:

?n = 1, ?route = \[a, b\], ?here = b, ?cost = 4, ?place = d, ?price = 3, ?next = 2, ?total = 7, `Joined0` = \[a, b, d\]

- route(1, \[a, b\], b, 4)
- link(b, d, 3)
- ?n must be a whole number, because it counts
- d not in \[a, b\]
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?cost must be a number
- ?price must be a number
- 7 = 4 + 3
- \[a, b, d\] = (...\[a, b\], d)

### route(1, \[a, b\], b, 4)

Clause 8, line 24:

?n = 0, ?route = \[a\], ?here = a, ?cost = 0, ?place = b, ?price = 4, ?next = 1, ?total = 4, `Joined0` = \[a, b\]

- route(0, \[a\], a, 0)
- link(a, b, 4)
- ?n must be a whole number, because it counts
- b not in \[a\]
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?cost must be a number
- ?price must be a number
- 4 = 0 + 4
- \[a, b\] = (...\[a\], b)

### route(0, \[a\], a, 0)

Clause 7, line 20:

?from = a, ?to = d

- trip(a, d)

### question 1(\[a, c, d\], 10)

Clause 12, line 51:

?route = \[a, c, d\], ?cost = 10

- arrives(\[a, c, d\], 10)

### arrives(\[a, c, d\], 10)

Clause 9, line 33:

?n = 2, ?route = \[a, c, d\], ?to = d, ?cost = 10, ?from = a

- route(2, \[a, c, d\], d, 10)
- trip(a, d)

### route(2, \[a, c, d\], d, 10)

Clause 8, line 24:

?n = 1, ?route = \[a, c\], ?here = c, ?cost = 2, ?place = d, ?price = 8, ?next = 2, ?total = 10, `Joined0` = \[a, c, d\]

- route(1, \[a, c\], c, 2)
- link(c, d, 8)
- ?n must be a whole number, because it counts
- d not in \[a, c\]
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?cost must be a number
- ?price must be a number
- 10 = 2 + 8
- \[a, c, d\] = (...\[a, c\], d)

### route(1, \[a, c\], c, 2)

Clause 8, line 24:

?n = 0, ?route = \[a\], ?here = a, ?cost = 0, ?place = c, ?price = 2, ?next = 1, ?total = 2, `Joined0` = \[a, c\]

- route(0, \[a\], a, 0)
- link(a, c, 2)
- ?n must be a whole number, because it counts
- c not in \[a\]
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?cost must be a number
- ?price must be a number
- 2 = 0 + 2
- \[a, c\] = (...\[a\], c)

### question 1(\[a, c, b, d\], 6)

Clause 12, line 51:

?route = \[a, c, b, d\], ?cost = 6

- arrives(\[a, c, b, d\], 6)

### arrives(\[a, c, b, d\], 6)

Clause 9, line 33:

?n = 3, ?route = \[a, c, b, d\], ?to = d, ?cost = 6, ?from = a

- route(3, \[a, c, b, d\], d, 6)
- trip(a, d)

### route(3, \[a, c, b, d\], d, 6)

Clause 8, line 24:

?n = 2, ?route = \[a, c, b\], ?here = b, ?cost = 3, ?place = d, ?price = 3, ?next = 3, ?total = 6, `Joined0` = \[a, c, b, d\]

- route(2, \[a, c, b\], b, 3)
- link(b, d, 3)
- ?n must be a whole number, because it counts
- d not in \[a, c, b\]
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?cost must be a number
- ?price must be a number
- 6 = 3 + 3
- \[a, c, b, d\] = (...\[a, c, b\], d)

### route(2, \[a, c, b\], b, 3)

Clause 8, line 24:

?n = 1, ?route = \[a, c\], ?here = c, ?cost = 2, ?place = b, ?price = 1, ?next = 2, ?total = 3, `Joined0` = \[a, c, b\]

- route(1, \[a, c\], c, 2)
- link(c, b, 1)
- ?n must be a whole number, because it counts
- b not in \[a, c\]
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?cost must be a number
- ?price must be a number
- 3 = 2 + 1
- \[a, c, b\] = (...\[a, c\], b)

### question 2(\[a, c, b, d\], 6)

Clause 14, line 52:

?route = \[a, c, b, d\], ?cost = 6

- cheapest(\[a, c, b, d\], 6)

### cheapest(\[a, c, b, d\], 6)

Clause 11, line 44:

?route = \[a, c, b, d\], ?cost = 6

- arrives(\[a, c, b, d\], 6)
- not beaten(6)

### beaten(10)

Clause 10, line 38:

?route = \[a, c, d\], ?cost = 10, ?other = \[a, b, d\], ?less = 7

- arrives(\[a, c, d\], 10)
- arrives(\[a, b, d\], 7)
- ?less must be a number or a date
- ?cost must be a number or a date
- 7 \< 10

### beaten(7)

Clause 10, line 38:

?route = \[a, b, d\], ?cost = 7, ?other = \[a, c, b, d\], ?less = 6

- arrives(\[a, b, d\], 7)
- arrives(\[a, c, b, d\], 6)
- ?less must be a number or a date
- ?cost must be a number or a date
- 6 \< 7

### check 1 holds(\[a, c, b, d\], 6)

Clause 16, line 58:

?route = \[a, c, b, d\], ?cost = 6, `List0` = "\[\]", `Total0` = 0

- cheapest(\[a, c, b, d\], 6)
- every "\[\]" for beaten(6): \[\]
- 0 = count(\[\])
- 0 = 0
- a in \[a, c, b, d\]
- d in \[a, c, b, d\]

## Derived facts

### question 1(?A, ?B)

- question 1(\[a, b, d\], 7)
- question 1(\[a, c, d\], 10)
- question 1(\[a, c, b, d\], 6)

### arrives(?A, ?B)

- arrives(\[a, b, d\], 7)
- arrives(\[a, c, d\], 10)
- arrives(\[a, c, b, d\], 6)

### route(?A, ?B, ?C, ?D)

- route(0, \[a\], a, 0)
- route(1, \[a, b\], b, 4)
- route(1, \[a, c\], c, 2)
- route(2, \[a, b, d\], d, 7)
- route(2, \[a, c, b\], b, 3)
- route(2, \[a, c, d\], d, 10)
- route(3, \[a, c, b, d\], d, 6)

### question 2(?A, ?B)

- question 2(\[a, c, b, d\], 6)

### cheapest(?A, ?B)

- cheapest(\[a, c, b, d\], 6)

### beaten(?A)

- beaten(10)
- beaten(7)

### check 1 holds(?A, ?B)

- check 1 holds(\[a, c, b, d\], 6)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(\[a, b, d\], 7)
- question 1(\[a, c, d\], 10)
- question 1(\[a, c, b, d\], 6)

### arrives(?C, ?D)

- arrives(\[a, b, d\], 7)
- arrives(\[a, c, d\], 10)
- arrives(\[a, c, b, d\], 6)

### route(?E, ?F, ?G, ?H)

- route(0, \[a\], a, 0)
- route(1, \[a, b\], b, 4)
- route(1, \[a, c\], c, 2)
- route(2, \[a, b, d\], d, 7)
- route(2, \[a, c, b\], b, 3)
- route(2, \[a, c, d\], d, 10)
- route(3, \[a, c, b, d\], d, 6)

### md:in(b, \[a\])

No.

### md:list(\[a\])

Yes.

### md:member(b, \[a\])

No.

### md:member(b, "\[\]")

No.

### md:join(\[`all(['a'])`, `one('b')`\], ?I)

- md:join(\[`all(['a'])`, `one('b')`\], \[a, b\])

### md:join(\[`one('b')`\], ?J)

- md:join(\[`one('b')`\], \[b\])

### md:join("\[\]", ?K)

- md:join("\[\]", "\[\]")

### md:append(\[a\], \[b\], ?L)

- md:append(\[a\], \[b\], \[a, b\])

### md:append("\[\]", \[b\], ?M)

- md:append("\[\]", \[b\], \[b\])

### md:in(c, \[a\])

No.

### md:member(c, \[a\])

No.

### md:member(c, "\[\]")

No.

### md:join(\[`all(['a'])`, `one('c')`\], ?I)

- md:join(\[`all(['a'])`, `one('c')`\], \[a, c\])

### md:join(\[`one('c')`\], ?N)

- md:join(\[`one('c')`\], \[c\])

### md:append(\[a\], \[c\], ?O)

- md:append(\[a\], \[c\], \[a, c\])

### md:append("\[\]", \[c\], ?P)

- md:append("\[\]", \[c\], \[c\])

### md:in(d, \[a, b\])

No.

### md:list(\[a, b\])

Yes.

### md:member(d, \[a, b\])

No.

### md:member(d, \[b\])

No.

### md:member(d, "\[\]")

No.

### md:join(\[`all(['a', 'b'])`, `one('d')`\], ?I)

- md:join(\[`all(['a', 'b'])`, `one('d')`\], \[a, b, d\])

### md:join(\[`one('d')`\], ?Q)

- md:join(\[`one('d')`\], \[d\])

### md:append(\[a, b\], \[d\], ?R)

- md:append(\[a, b\], \[d\], \[a, b, d\])

### md:append(\[b\], \[d\], ?S)

- md:append(\[b\], \[d\], \[b, d\])

### md:append("\[\]", \[d\], ?T)

- md:append("\[\]", \[d\], \[d\])

### md:in(b, \[a, c\])

No.

### md:list(\[a, c\])

Yes.

### md:member(b, \[a, c\])

No.

### md:member(b, \[c\])

No.

### md:join(\[`all(['a', 'c'])`, `one('b')`\], ?I)

- md:join(\[`all(['a', 'c'])`, `one('b')`\], \[a, c, b\])

### md:append(\[a, c\], \[b\], ?U)

- md:append(\[a, c\], \[b\], \[a, c, b\])

### md:append(\[c\], \[b\], ?V)

- md:append(\[c\], \[b\], \[c, b\])

### md:in(d, \[a, c\])

No.

### md:member(d, \[a, c\])

No.

### md:member(d, \[c\])

No.

### md:join(\[`all(['a', 'c'])`, `one('d')`\], ?I)

- md:join(\[`all(['a', 'c'])`, `one('d')`\], \[a, c, d\])

### md:append(\[a, c\], \[d\], ?W)

- md:append(\[a, c\], \[d\], \[a, c, d\])

### md:append(\[c\], \[d\], ?X)

- md:append(\[c\], \[d\], \[c, d\])

### md:in(d, \[a, c, b\])

No.

### md:list(\[a, c, b\])

Yes.

### md:member(d, \[a, c, b\])

No.

### md:member(d, \[c, b\])

No.

### md:join(\[`all(['a', 'c', 'b'])`, `one('d')`\], ?I)

- md:join(\[`all(['a', 'c', 'b'])`, `one('d')`\], \[a, c, b, d\])

### md:append(\[a, c, b\], \[d\], ?Y)

- md:append(\[a, c, b\], \[d\], \[a, c, b, d\])

### md:append(\[c, b\], \[d\], ?Z)

- md:append(\[c, b\], \[d\], \[c, b, d\])

### question 2(?A1, ?B1)

- question 2(\[a, c, b, d\], 6)

### cheapest(?C1, ?D1)

- cheapest(\[a, c, b, d\], 6)

### beaten(7)

Yes.

### beaten(10)

Yes.

### beaten(6)

No.

### check 1 holds(?E1, ?F1)

- check 1 holds(\[a, c, b, d\], 6)

### md:count("\[\]", ?G1)

- md:count("\[\]", 0)

### md:in(a, \[a, c, b, d\])

Yes.

### md:list(\[a, c, b, d\])

Yes.

### md:member(a, \[a, c, b, d\])

Yes.

### md:member(a, \[c, b, d\])

No.

### md:member(a, \[b, d\])

No.

### md:member(a, \[d\])

No.

### md:member(a, "\[\]")

No.

### md:in(d, \[a, c, b, d\])

Yes.

### md:member(d, \[a, c, b, d\])

Yes.

### md:member(d, \[c, b, d\])

Yes.

### md:member(d, \[b, d\])

Yes.

### md:member(d, \[d\])

Yes.

### check 1 fails(?H1, ?I1)

No answers.

### check 1 holds(\[a, c, b, d\], 6)

Yes.

### cheapest(\[a, c, b, d\], 6)

Yes.

### arrives(\[a, b, d\], 7)

Yes.

### arrives(\[a, c, d\], 10)

Yes.
