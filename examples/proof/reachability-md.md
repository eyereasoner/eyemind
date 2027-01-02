# Proof in Logic Markdown

## Answers

### reach(?from, ?to)

- reach(a, b)
- reach(b, c)
- reach(c, a)
- reach(c, d)
- reach(a, c)
- reach(b, a)
- reach(b, d)
- reach(c, b)
- reach(a, a)
- reach(a, d)
- reach(b, b)
- reach(c, c)

### pairs(?number)

- pairs(12)

## Check results

### reach(?from, ?to)

- [x] reach(a, b)
- [x] reach(b, c)
- [x] reach(c, a)
- [x] reach(c, d)
- [x] reach(a, c)
- [x] reach(b, a)
- [x] reach(b, d)
- [x] reach(c, b)
- [x] reach(a, a)
- [x] reach(a, d)
- [x] reach(b, b)
- [x] reach(c, c)

## Steps

### question 1(a, b)

Clause 8, line 32:

?from = a, ?to = b

- reach(a, b)

### reach(a, b)

Clause 5, line 17:

?from = a, ?to = b

- road(a, b)

### question 1(b, c)

Clause 8, line 32:

?from = b, ?to = c

- reach(b, c)

### reach(b, c)

Clause 5, line 17:

?from = b, ?to = c

- road(b, c)

### question 1(c, a)

Clause 8, line 32:

?from = c, ?to = a

- reach(c, a)

### reach(c, a)

Clause 5, line 17:

?from = c, ?to = a

- road(c, a)

### question 1(c, d)

Clause 8, line 32:

?from = c, ?to = d

- reach(c, d)

### reach(c, d)

Clause 5, line 17:

?from = c, ?to = d

- road(c, d)

### question 1(a, c)

Clause 8, line 32:

?from = a, ?to = c

- reach(a, c)

### reach(a, c)

Clause 6, line 21:

?from = a, ?middle = b, ?to = c

- reach(a, b)
- road(b, c)

### question 1(b, a)

Clause 8, line 32:

?from = b, ?to = a

- reach(b, a)

### reach(b, a)

Clause 6, line 21:

?from = b, ?middle = c, ?to = a

- reach(b, c)
- road(c, a)

### question 1(b, d)

Clause 8, line 32:

?from = b, ?to = d

- reach(b, d)

### reach(b, d)

Clause 6, line 21:

?from = b, ?middle = c, ?to = d

- reach(b, c)
- road(c, d)

### question 1(c, b)

Clause 8, line 32:

?from = c, ?to = b

- reach(c, b)

### reach(c, b)

Clause 6, line 21:

?from = c, ?middle = a, ?to = b

- reach(c, a)
- road(a, b)

### question 1(a, a)

Clause 8, line 32:

?from = a, ?to = a

- reach(a, a)

### reach(a, a)

Clause 6, line 21:

?from = a, ?middle = c, ?to = a

- reach(a, c)
- road(c, a)

### question 1(a, d)

Clause 8, line 32:

?from = a, ?to = d

- reach(a, d)

### reach(a, d)

Clause 6, line 21:

?from = a, ?middle = c, ?to = d

- reach(a, c)
- road(c, d)

### question 1(b, b)

Clause 8, line 32:

?from = b, ?to = b

- reach(b, b)

### reach(b, b)

Clause 6, line 21:

?from = b, ?middle = a, ?to = b

- reach(b, a)
- road(a, b)

### question 1(c, c)

Clause 8, line 32:

?from = c, ?to = c

- reach(c, c)

### reach(c, c)

Clause 6, line 21:

?from = c, ?middle = b, ?to = c

- reach(c, b)
- road(b, c)

### question 2(12)

Clause 10, line 33:

?number = 12

- pairs(12)

### pairs(12)

Clause 7, line 26:

?from = ?A, ?to = ?B, `List0` = \[\[a, a\], \[a, b\], \[a, c\], \[a, d\], \[b, a\], \[b, b\], \[b, c\], \[b, d\], \[c, a\], \[c, b\], \[c, c\], \[c, d\]\], ?number = 12

- every \[?A, ?B\] for reach(?A, ?B): \[\[a, a\], \[a, b\], \[a, c\], \[a, d\], \[b, a\], \[b, b\], \[b, c\], \[b, d\], \[c, a\], \[c, b\], \[c, c\], \[c, d\]\]
- 12 = count(\[\[a, a\], \[a, b\], \[a, c\], \[a, d\], \[b, a\], \[b, b\], \[b, c\], \[b, d\], \[c, a\], \[c, b\], \[c, c\], \[c, d\]\])

### check 1 holds(a, b)

Clause 12, line 39:

?from = a, ?to = b, ?next = b, ?last = a

- reach(a, b)
- road(a, b)
- road(a, b)

### check 1 holds(b, c)

Clause 12, line 39:

?from = b, ?to = c, ?next = c, ?last = b

- reach(b, c)
- road(b, c)
- road(b, c)

### check 1 holds(c, a)

Clause 12, line 39:

?from = c, ?to = a, ?next = a, ?last = c

- reach(c, a)
- road(c, a)
- road(c, a)

### check 1 holds(c, d)

Clause 12, line 39:

?from = c, ?to = d, ?next = a, ?last = c

- reach(c, d)
- road(c, a)
- road(c, d)

### check 1 holds(a, c)

Clause 12, line 39:

?from = a, ?to = c, ?next = b, ?last = b

- reach(a, c)
- road(a, b)
- road(b, c)

### check 1 holds(b, a)

Clause 12, line 39:

?from = b, ?to = a, ?next = c, ?last = c

- reach(b, a)
- road(b, c)
- road(c, a)

### check 1 holds(b, d)

Clause 12, line 39:

?from = b, ?to = d, ?next = c, ?last = c

- reach(b, d)
- road(b, c)
- road(c, d)

### check 1 holds(c, b)

Clause 12, line 39:

?from = c, ?to = b, ?next = a, ?last = a

- reach(c, b)
- road(c, a)
- road(a, b)

### check 1 holds(a, a)

Clause 12, line 39:

?from = a, ?to = a, ?next = b, ?last = c

- reach(a, a)
- road(a, b)
- road(c, a)

### check 1 holds(a, d)

Clause 12, line 39:

?from = a, ?to = d, ?next = b, ?last = c

- reach(a, d)
- road(a, b)
- road(c, d)

### check 1 holds(b, b)

Clause 12, line 39:

?from = b, ?to = b, ?next = c, ?last = a

- reach(b, b)
- road(b, c)
- road(a, b)

### check 1 holds(c, c)

Clause 12, line 39:

?from = c, ?to = c, ?next = a, ?last = b

- reach(c, c)
- road(c, a)
- road(b, c)

## Derived facts

### question 1(?C, ?D)

- question 1(a, b)
- question 1(b, c)
- question 1(c, a)
- question 1(c, d)
- question 1(a, c)
- question 1(b, a)
- question 1(b, d)
- question 1(c, b)
- question 1(a, a)
- question 1(a, d)
- question 1(b, b)
- question 1(c, c)

### reach(?C, ?D)

- reach(a, b)
- reach(b, c)
- reach(c, a)
- reach(c, d)
- reach(a, c)
- reach(b, a)
- reach(b, d)
- reach(c, b)
- reach(a, a)
- reach(a, d)
- reach(b, b)
- reach(c, c)

### question 2(?C)

- question 2(12)

### pairs(?C)

- pairs(12)

### check 1 holds(?C, ?D)

- check 1 holds(a, b)
- check 1 holds(b, c)
- check 1 holds(c, a)
- check 1 holds(c, d)
- check 1 holds(a, c)
- check 1 holds(b, a)
- check 1 holds(b, d)
- check 1 holds(c, b)
- check 1 holds(a, a)
- check 1 holds(a, d)
- check 1 holds(b, b)
- check 1 holds(c, c)

### check 1 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(a, b)
- question 1(b, c)
- question 1(c, a)
- question 1(c, d)
- question 1(a, c)
- question 1(b, a)
- question 1(b, d)
- question 1(c, b)
- question 1(a, a)
- question 1(a, d)
- question 1(b, b)
- question 1(c, c)

### reach(?C, ?D)

- reach(a, b)
- reach(b, c)
- reach(c, a)
- reach(c, d)
- reach(a, c)
- reach(b, a)
- reach(b, d)
- reach(c, b)
- reach(a, a)
- reach(a, d)
- reach(b, b)
- reach(c, c)

### question 2(?E)

- question 2(12)

### pairs(?F)

- pairs(12)

### md:count(\[\[a, a\], \[a, b\], \[a, c\], \[a, d\], \[b, a\], \[b, b\], \[b, c\], \[b, d\], \[c, a\], \[c, b\], \[c, c\], \[c, d\]\], ?G)

- md:count(\[\[a, a\], \[a, b\], \[a, c\], \[a, d\], \[b, a\], \[b, b\], \[b, c\], \[b, d\], \[c, a\], \[c, b\], \[c, c\], \[c, d\]\], 12)

### check 1 holds(?H, ?I)

- check 1 holds(a, b)
- check 1 holds(b, c)
- check 1 holds(c, a)
- check 1 holds(c, d)
- check 1 holds(a, c)
- check 1 holds(b, a)
- check 1 holds(b, d)
- check 1 holds(c, b)
- check 1 holds(a, a)
- check 1 holds(a, d)
- check 1 holds(b, b)
- check 1 holds(c, c)

### check 1 fails(?J, ?K)

No answers.

### check 1 holds(a, b)

Yes.

### check 1 holds(b, c)

Yes.

### check 1 holds(c, a)

Yes.

### check 1 holds(c, d)

Yes.

### check 1 holds(a, c)

Yes.

### check 1 holds(b, a)

Yes.

### check 1 holds(b, d)

Yes.

### check 1 holds(c, b)

Yes.

### check 1 holds(a, a)

Yes.

### check 1 holds(a, d)

Yes.

### check 1 holds(b, b)

Yes.

### check 1 holds(c, c)

Yes.

### pairs(12)

Yes.

### reach(a, a)

Yes.

### reach(d, a)

No.
