# Proof in Logic Markdown

## Answers

### sentence(?n, ?text)

- sentence(1, \[if it is, glass, then it is, fragile\])
- sentence(2, \[if it is, fragile, then it is, packed in paper\])
- sentence(3, \[if it is, heavy, then it is, on the floor\])

### is(vase, ?what)

- is(vase, fragile)
- is(vase, glass)
- is(vase, packed in paper)

### chain(?n, ?m)

- chain(1, 2)

### idle(?n)

- idle(3)

## Check results

### sentence(?n, ?text)

- [x] sentence(1, \[if it is, glass, then it is, fragile\])
- [x] sentence(2, \[if it is, fragile, then it is, packed in paper\])
- [x] sentence(3, \[if it is, heavy, then it is, on the floor\])

### idle(?n)

- [x] idle(3)

### is(?thing, ?what)

- [x] is(vase, fragile)
- [x] is(vase, glass)
- [x] is(vase, packed in paper)

## Steps

### question 1(1, \[if it is, glass, then it is, fragile\])

Clause 10, line 50:

?n = 1, ?text = \[if it is, glass, then it is, fragile\]

- sentence(1, \[if it is, glass, then it is, fragile\])

### sentence(1, \[if it is, glass, then it is, fragile\])

Clause 6, line 29:

?n = 1, ?if = glass, ?then = fragile

- rule(1, glass, fragile)

### question 1(2, \[if it is, fragile, then it is, packed in paper\])

Clause 10, line 50:

?n = 2, ?text = \[if it is, fragile, then it is, packed in paper\]

- sentence(2, \[if it is, fragile, then it is, packed in paper\])

### sentence(2, \[if it is, fragile, then it is, packed in paper\])

Clause 6, line 29:

?n = 2, ?if = fragile, ?then = packed in paper

- rule(2, fragile, packed in paper)

### question 1(3, \[if it is, heavy, then it is, on the floor\])

Clause 10, line 50:

?n = 3, ?text = \[if it is, heavy, then it is, on the floor\]

- sentence(3, \[if it is, heavy, then it is, on the floor\])

### sentence(3, \[if it is, heavy, then it is, on the floor\])

Clause 6, line 29:

?n = 3, ?if = heavy, ?then = on the floor

- rule(3, heavy, on the floor)

### question 2(fragile)

Clause 12, line 51:

?what = fragile

- is(vase, fragile)

### is(vase, fragile)

Clause 5, line 22:

?n = 1, ?if = glass, ?then = fragile, ?thing = vase

- rule(1, glass, fragile)
- is(vase, glass)

### is(vase, glass)

Clause 4, line 16.

### question 2(glass)

Clause 12, line 51:

?what = glass

- is(vase, glass)

### question 2(packed in paper)

Clause 12, line 51:

?what = packed in paper

- is(vase, packed in paper)

### is(vase, packed in paper)

Clause 5, line 22:

?n = 2, ?if = fragile, ?then = packed in paper, ?thing = vase

- rule(2, fragile, packed in paper)
- is(vase, fragile)

### question 3(1, 2)

Clause 14, line 52:

?n = 1, ?m = 2

- chain(1, 2)

### chain(1, 2)

Clause 7, line 33:

?n = 1, ?if = glass, ?middle = fragile, ?m = 2, ?then = packed in paper

- rule(1, glass, fragile)
- rule(2, fragile, packed in paper)

### question 4(3)

Clause 16, line 53:

?n = 3

- idle(3)

### idle(3)

Clause 9, line 43:

?n = 3, ?if = heavy, ?then = on the floor

- rule(3, heavy, on the floor)
- not used(3)

### used(1)

Clause 8, line 38:

?n = 1, ?if = glass, ?then = fragile, ?thing = vase

- rule(1, glass, fragile)
- is(vase, glass)

### used(2)

Clause 8, line 38:

?n = 2, ?if = fragile, ?then = packed in paper, ?thing = vase

- rule(2, fragile, packed in paper)
- is(vase, fragile)

### check 1 holds(1, \[if it is, glass, then it is, fragile\])

Clause 18, line 57:

?n = 1, ?text = \[if it is, glass, then it is, fragile\], ?if = glass, ?then = fragile, `Length0` = 4

- sentence(1, \[if it is, glass, then it is, fragile\])
- rule(1, glass, fragile)
- 4 = length(\[if it is, glass, then it is, fragile\])
- 4 = 4
- glass in \[if it is, glass, then it is, fragile\]
- fragile in \[if it is, glass, then it is, fragile\]

### check 1 holds(2, \[if it is, fragile, then it is, packed in paper\])

Clause 18, line 57:

?n = 2, ?text = \[if it is, fragile, then it is, packed in paper\], ?if = fragile, ?then = packed in paper, `Length0` = 4

- sentence(2, \[if it is, fragile, then it is, packed in paper\])
- rule(2, fragile, packed in paper)
- 4 = length(\[if it is, fragile, then it is, packed in paper\])
- 4 = 4
- fragile in \[if it is, fragile, then it is, packed in paper\]
- packed in paper in \[if it is, fragile, then it is, packed in paper\]

### check 1 holds(3, \[if it is, heavy, then it is, on the floor\])

Clause 18, line 57:

?n = 3, ?text = \[if it is, heavy, then it is, on the floor\], ?if = heavy, ?then = on the floor, `Length0` = 4

- sentence(3, \[if it is, heavy, then it is, on the floor\])
- rule(3, heavy, on the floor)
- 4 = length(\[if it is, heavy, then it is, on the floor\])
- 4 = 4
- heavy in \[if it is, heavy, then it is, on the floor\]
- on the floor in \[if it is, heavy, then it is, on the floor\]

### check 2 holds(3)

Clause 22, line 64:

?n = 3, ?if = heavy, ?then = on the floor, ?thing = ?A, `List0` = "\[\]", `Total0` = 0

- idle(3)
- rule(3, heavy, on the floor)
- every ?A for is(?A, heavy): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(vase, fragile)

Clause 26, line 69:

?thing = vase, ?what = fragile

- is(vase, fragile)
- is(vase, glass)

### check 3 holds(vase, glass)

Clause 26, line 69:

?thing = vase, ?what = glass

- is(vase, glass)
- is(vase, glass)

### check 3 holds(vase, packed in paper)

Clause 26, line 69:

?thing = vase, ?what = packed in paper

- is(vase, packed in paper)
- is(vase, glass)

## Derived facts

### question 1(?B, ?C)

- question 1(1, \[if it is, glass, then it is, fragile\])
- question 1(2, \[if it is, fragile, then it is, packed in paper\])
- question 1(3, \[if it is, heavy, then it is, on the floor\])

### sentence(?B, ?C)

- sentence(1, \[if it is, glass, then it is, fragile\])
- sentence(2, \[if it is, fragile, then it is, packed in paper\])
- sentence(3, \[if it is, heavy, then it is, on the floor\])

### question 2(?B)

- question 2(fragile)
- question 2(glass)
- question 2(packed in paper)

### is(?B, ?C)

- is(vase, fragile)
- is(vase, packed in paper)

### question 3(?B, ?C)

- question 3(1, 2)

### chain(?B, ?C)

- chain(1, 2)

### question 4(?B)

- question 4(3)

### idle(?B)

- idle(3)

### used(?B)

- used(1)
- used(2)

### check 1 holds(?B, ?C)

- check 1 holds(1, \[if it is, glass, then it is, fragile\])
- check 1 holds(2, \[if it is, fragile, then it is, packed in paper\])
- check 1 holds(3, \[if it is, heavy, then it is, on the floor\])

### check 1 fails(?B, ?C)

No answers.

### check 2 holds(?B)

- check 2 holds(3)

### check 2 fails(?B)

No answers.

### check 3 holds(?B, ?C)

- check 3 holds(vase, fragile)
- check 3 holds(vase, glass)
- check 3 holds(vase, packed in paper)

### check 3 fails(?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(1, \[if it is, glass, then it is, fragile\])
- question 1(2, \[if it is, fragile, then it is, packed in paper\])
- question 1(3, \[if it is, heavy, then it is, on the floor\])

### sentence(?C, ?D)

- sentence(1, \[if it is, glass, then it is, fragile\])
- sentence(2, \[if it is, fragile, then it is, packed in paper\])
- sentence(3, \[if it is, heavy, then it is, on the floor\])

### question 2(?E)

- question 2(fragile)
- question 2(glass)
- question 2(packed in paper)

### is(vase, ?F)

- is(vase, fragile)
- is(vase, packed in paper)
- is(vase, glass)

### is(?G, glass)

- is(vase, glass)

### is(?G, fragile)

- is(vase, fragile)

### is(?G, heavy)

No answers.

### question 3(?H, ?I)

- question 3(1, 2)

### chain(?J, ?K)

- chain(1, 2)

### question 4(?L)

- question 4(3)

### idle(?M)

- idle(3)

### used(1)

Yes.

### used(2)

Yes.

### used(3)

No.

### check 1 holds(?N, ?O)

- check 1 holds(1, \[if it is, glass, then it is, fragile\])
- check 1 holds(2, \[if it is, fragile, then it is, packed in paper\])
- check 1 holds(3, \[if it is, heavy, then it is, on the floor\])

### md:length(\[if it is, glass, then it is, fragile\], ?P)

- md:length(\[if it is, glass, then it is, fragile\], 4)

### md:list(\[if it is, glass, then it is, fragile\])

Yes.

### md:in(glass, \[if it is, glass, then it is, fragile\])

Yes.

### md:member(glass, \[if it is, glass, then it is, fragile\])

Yes.

### md:member(glass, \[glass, then it is, fragile\])

Yes.

### md:member(glass, \[then it is, fragile\])

No.

### md:member(glass, \[fragile\])

No.

### md:member(glass, "\[\]")

No.

### md:in(fragile, \[if it is, glass, then it is, fragile\])

Yes.

### md:member(fragile, \[if it is, glass, then it is, fragile\])

Yes.

### md:member(fragile, \[glass, then it is, fragile\])

Yes.

### md:member(fragile, \[then it is, fragile\])

Yes.

### md:member(fragile, \[fragile\])

Yes.

### md:member(fragile, "\[\]")

No.

### md:length(\[if it is, fragile, then it is, packed in paper\], ?P)

- md:length(\[if it is, fragile, then it is, packed in paper\], 4)

### md:list(\[if it is, fragile, then it is, packed in paper\])

Yes.

### md:in(fragile, \[if it is, fragile, then it is, packed in paper\])

Yes.

### md:member(fragile, \[if it is, fragile, then it is, packed in paper\])

Yes.

### md:member(fragile, \[fragile, then it is, packed in paper\])

Yes.

### md:member(fragile, \[then it is, packed in paper\])

No.

### md:member(fragile, \[packed in paper\])

No.

### md:in(packed in paper, \[if it is, fragile, then it is, packed in paper\])

Yes.

### md:member(packed in paper, \[if it is, fragile, then it is, packed in paper\])

Yes.

### md:member(packed in paper, \[fragile, then it is, packed in paper\])

Yes.

### md:member(packed in paper, \[then it is, packed in paper\])

Yes.

### md:member(packed in paper, \[packed in paper\])

Yes.

### md:member(packed in paper, "\[\]")

No.

### md:length(\[if it is, heavy, then it is, on the floor\], ?P)

- md:length(\[if it is, heavy, then it is, on the floor\], 4)

### md:list(\[if it is, heavy, then it is, on the floor\])

Yes.

### md:in(heavy, \[if it is, heavy, then it is, on the floor\])

Yes.

### md:member(heavy, \[if it is, heavy, then it is, on the floor\])

Yes.

### md:member(heavy, \[heavy, then it is, on the floor\])

Yes.

### md:member(heavy, \[then it is, on the floor\])

No.

### md:member(heavy, \[on the floor\])

No.

### md:member(heavy, "\[\]")

No.

### md:in(on the floor, \[if it is, heavy, then it is, on the floor\])

Yes.

### md:member(on the floor, \[if it is, heavy, then it is, on the floor\])

Yes.

### md:member(on the floor, \[heavy, then it is, on the floor\])

Yes.

### md:member(on the floor, \[then it is, on the floor\])

Yes.

### md:member(on the floor, \[on the floor\])

Yes.

### md:member(on the floor, "\[\]")

No.

### check 1 fails(?Q, ?R)

No answers.

### check 1 holds(1, \[if it is, glass, then it is, fragile\])

Yes.

### check 1 holds(2, \[if it is, fragile, then it is, packed in paper\])

Yes.

### check 1 holds(3, \[if it is, heavy, then it is, on the floor\])

Yes.

### check 2 holds(?S)

- check 2 holds(3)

### md:count("\[\]", ?T)

- md:count("\[\]", 0)

### check 2 fails(?U)

No answers.

### check 2 holds(3)

Yes.

### check 3 holds(?V, ?W)

- check 3 holds(vase, fragile)
- check 3 holds(vase, glass)
- check 3 holds(vase, packed in paper)

### is(?X, ?Y)

- is(vase, fragile)
- is(vase, packed in paper)
- is(vase, glass)

### is(vase, glass)

Yes.

### check 3 fails(?Z, ?A1)

No answers.

### check 3 holds(vase, fragile)

Yes.

### check 3 holds(vase, packed in paper)

Yes.

### check 3 holds(vase, glass)

Yes.

### sentence(1, \[if it is, glass, then it is, fragile\])

Yes.

### is(vase, packed in paper)

Yes.

### chain(1, 2)

Yes.

### idle(3)

Yes.

### is(vase, on the floor)

No.
