# Proof in Logic Markdown

## Answers

### path(b, ?to)

- path(b, d)
- path(b, a)
- path(b, b)
- path(b, c)

## Check results

### path(?from, ?to)

- [x] path(a, b)
- [x] path(a, c)
- [x] path(b, d)
- [x] path(c, d)
- [x] path(b, a)
- [x] path(c, a)
- [x] path(d, b)
- [x] path(d, c)
- [x] path(a, d)
- [x] path(a, a)
- [x] path(b, b)
- [x] path(b, c)
- [x] path(c, b)
- [x] path(c, c)
- [x] path(d, d)
- [x] path(d, a)

## Steps

### question 1(d)

Clause 8, line 34:

?to = d

- path(b, d)

### path(b, d)

Clause 5, line 17:

?from = b, ?to = d

- road(b, d)

### question 1(a)

Clause 8, line 34:

?to = a

- path(b, a)

### path(b, a)

Clause 6, line 21:

?to = a, ?from = b

- road(a, b)

### question 1(b)

Clause 8, line 34:

?to = b

- path(b, b)

### path(b, b)

Clause 7, line 27:

?from = b, ?via = d, ?to = b

- path(b, d)
- path(d, b)

### path(d, b)

Clause 6, line 21:

?to = b, ?from = d

- road(b, d)

### question 1(c)

Clause 8, line 34:

?to = c

- path(b, c)

### path(b, c)

Clause 7, line 27:

?from = b, ?via = d, ?to = c

- path(b, d)
- path(d, c)

### path(d, c)

Clause 6, line 21:

?to = c, ?from = d

- road(c, d)

### path(a, b)

Clause 5, line 17:

?from = a, ?to = b

- road(a, b)

### path(a, c)

Clause 5, line 17:

?from = a, ?to = c

- road(a, c)

### path(c, d)

Clause 5, line 17:

?from = c, ?to = d

- road(c, d)

### path(c, a)

Clause 6, line 21:

?to = a, ?from = c

- road(a, c)

### path(a, d)

Clause 7, line 27:

?from = a, ?via = b, ?to = d

- path(a, b)
- path(b, d)

### path(a, a)

Clause 7, line 27:

?from = a, ?via = b, ?to = a

- path(a, b)
- path(b, a)

### path(c, b)

Clause 7, line 27:

?from = c, ?via = d, ?to = b

- path(c, d)
- path(d, b)

### path(c, c)

Clause 7, line 27:

?from = c, ?via = d, ?to = c

- path(c, d)
- path(d, c)

### path(d, d)

Clause 7, line 27:

?from = d, ?via = b, ?to = d

- path(d, b)
- path(b, d)

### path(d, a)

Clause 7, line 27:

?from = d, ?via = b, ?to = a

- path(d, b)
- path(b, a)

### check 1 holds(a, b)

Clause 10, line 40:

?from = a, ?to = b, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(a, b)
- path(b, a)
- every ?A for path(a, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(a, c)

Clause 10, line 40:

?from = a, ?to = c, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(a, c)
- path(c, a)
- every ?A for path(a, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(b, d)

Clause 10, line 40:

?from = b, ?to = d, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(b, d)
- path(d, b)
- every ?A for path(b, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(c, d)

Clause 10, line 40:

?from = c, ?to = d, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(c, d)
- path(d, c)
- every ?A for path(c, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(b, a)

Clause 10, line 40:

?from = b, ?to = a, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(b, a)
- path(a, b)
- every ?A for path(b, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(c, a)

Clause 10, line 40:

?from = c, ?to = a, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(c, a)
- path(a, c)
- every ?A for path(c, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(d, b)

Clause 10, line 40:

?from = d, ?to = b, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(d, b)
- path(b, d)
- every ?A for path(d, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(d, c)

Clause 10, line 40:

?from = d, ?to = c, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(d, c)
- path(c, d)
- every ?A for path(d, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(a, d)

Clause 10, line 40:

?from = a, ?to = d, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(a, d)
- path(d, a)
- every ?A for path(a, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(a, a)

Clause 10, line 40:

?from = a, ?to = a, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(a, a)
- path(a, a)
- every ?A for path(a, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(b, b)

Clause 10, line 40:

?from = b, ?to = b, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(b, b)
- path(b, b)
- every ?A for path(b, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(b, c)

Clause 10, line 40:

?from = b, ?to = c, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(b, c)
- path(c, b)
- every ?A for path(b, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(c, b)

Clause 10, line 40:

?from = c, ?to = b, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(c, b)
- path(b, c)
- every ?A for path(c, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(c, c)

Clause 10, line 40:

?from = c, ?to = c, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(c, c)
- path(c, c)
- every ?A for path(c, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(d, d)

Clause 10, line 40:

?from = d, ?to = d, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(d, d)
- path(d, d)
- every ?A for path(d, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

### check 1 holds(d, a)

Clause 10, line 40:

?from = d, ?to = a, ?any = ?A, `List0` = \[a, b, c, d\], `Total0` = 4

- path(d, a)
- path(a, d)
- every ?A for path(d, ?A): \[a, b, c, d\]
- 4 = count(\[a, b, c, d\])
- 4 = 4

## Derived facts

### question 1(?B)

- question 1(d)
- question 1(a)
- question 1(b)
- question 1(c)

### path(?B, ?C)

- path(a, b)
- path(a, c)
- path(b, d)
- path(c, d)
- path(b, a)
- path(c, a)
- path(d, b)
- path(d, c)
- path(a, d)
- path(a, a)
- path(b, b)
- path(b, c)
- path(c, b)
- path(c, c)
- path(d, d)
- path(d, a)

### check 1 holds(?B, ?C)

- check 1 holds(a, b)
- check 1 holds(a, c)
- check 1 holds(b, d)
- check 1 holds(c, d)
- check 1 holds(b, a)
- check 1 holds(c, a)
- check 1 holds(d, b)
- check 1 holds(d, c)
- check 1 holds(a, d)
- check 1 holds(a, a)
- check 1 holds(b, b)
- check 1 holds(b, c)
- check 1 holds(c, b)
- check 1 holds(c, c)
- check 1 holds(d, d)
- check 1 holds(d, a)

### check 1 fails(?B, ?C)

No answers.

## Calls

### question 1(?A)

- question 1(d)
- question 1(a)
- question 1(b)
- question 1(c)

### path(b, ?B)

- path(b, d)
- path(b, a)
- path(b, b)
- path(b, c)

### path(?C, ?D)

- path(a, b)
- path(a, c)
- path(b, d)
- path(c, d)
- path(b, a)
- path(c, a)
- path(d, b)
- path(d, c)
- path(a, d)
- path(a, a)
- path(b, b)
- path(b, c)
- path(c, b)
- path(c, c)
- path(d, d)
- path(d, a)

### path(c, ?E)

- path(c, d)
- path(c, a)
- path(c, b)
- path(c, c)

### path(d, ?E)

- path(d, b)
- path(d, c)
- path(d, d)
- path(d, a)

### path(a, ?E)

- path(a, b)
- path(a, c)
- path(a, d)
- path(a, a)

### check 1 holds(?F, ?G)

- check 1 holds(a, b)
- check 1 holds(a, c)
- check 1 holds(b, d)
- check 1 holds(c, d)
- check 1 holds(b, a)
- check 1 holds(c, a)
- check 1 holds(d, b)
- check 1 holds(d, c)
- check 1 holds(a, d)
- check 1 holds(a, a)
- check 1 holds(b, b)
- check 1 holds(b, c)
- check 1 holds(c, b)
- check 1 holds(c, c)
- check 1 holds(d, d)
- check 1 holds(d, a)

### path(b, a)

Yes.

### md:count(\[a, b, c, d\], ?H)

- md:count(\[a, b, c, d\], 4)

### path(c, a)

Yes.

### path(d, b)

Yes.

### path(d, c)

Yes.

### path(a, b)

Yes.

### path(a, c)

Yes.

### path(b, d)

Yes.

### path(c, d)

Yes.

### path(d, a)

Yes.

### path(a, a)

Yes.

### path(b, b)

Yes.

### path(c, b)

Yes.

### path(b, c)

Yes.

### path(c, c)

Yes.

### path(d, d)

Yes.

### path(a, d)

Yes.

### check 1 fails(?I, ?J)

No answers.

### check 1 holds(a, b)

Yes.

### check 1 holds(a, c)

Yes.

### check 1 holds(b, d)

Yes.

### check 1 holds(c, d)

Yes.

### check 1 holds(b, a)

Yes.

### check 1 holds(c, a)

Yes.

### check 1 holds(d, b)

Yes.

### check 1 holds(d, c)

Yes.

### check 1 holds(a, d)

Yes.

### check 1 holds(a, a)

Yes.

### check 1 holds(b, b)

Yes.

### check 1 holds(b, c)

Yes.

### check 1 holds(c, b)

Yes.

### check 1 holds(c, c)

Yes.

### check 1 holds(d, d)

Yes.

### check 1 holds(d, a)

Yes.
