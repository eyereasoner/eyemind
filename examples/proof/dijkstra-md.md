# Proof in Logic Markdown

## Answers

### route(?start, ?goal, ?route, ?distance)

- route(a, a, \[a\], 0)
- route(a, f, \[a, c, b, d, e, f\], 13)
- route(f, a, \[f, e, d, b, c, a\], 13)

### distance(a, ?place, ?distance)

- distance(a, a, 0)
- distance(a, c, 2)
- distance(a, b, 3)
- distance(a, d, 8)
- distance(a, e, 10)
- distance(a, f, 13)

## Check results

### distance(?start, ?place, ?n)

- [x] distance(a, a, 0)
- [x] distance(f, f, 0)
- [x] distance(a, c, 2)
- [x] distance(a, b, 3)
- [x] distance(f, e, 3)
- [x] distance(f, d, 5)
- [x] distance(a, d, 8)
- [x] distance(f, b, 10)
- [x] distance(a, e, 10)
- [x] distance(f, c, 11)
- [x] distance(a, f, 13)
- [x] distance(f, a, 13)

### route(?start, ?goal, ?route, ?distance)

- [x] route(a, a, \[a\], 0)
- [x] route(a, f, \[a, c, b, d, e, f\], 13)
- [x] route(f, a, \[f, e, d, b, c, a\], 13)

## Steps

### question 1(a, a, \[a\], 0)

Clause 27, line 115:

?start = a, ?goal = a, ?route = \[a\], ?distance = 0

- route(a, a, \[a\], 0)

### route(a, a, \[a\], 0)

Clause 25, line 99:

?n = 0, ?start = a, ?goal = a, ?route = \[a\], ?distance = 0

- back(0, a, a, a, \[a\])
- distance(a, a, 0)

### back(0, a, a, a, \[a\])

Clause 23, line 88:

?start = a, ?goal = a

- asked(a, a)

### distance(a, a, 0)

Clause 21, line 74:

?n = 0, ?start = a, ?place = a

- wet(0, a, a)
- not later(0, a, a)

### wet(0, a, a)

Clause 16, line 40:

?start = a, ?goal = f

- asked(a, f)

### question 1(a, f, \[a, c, b, d, e, f\], 13)

Clause 27, line 115:

?start = a, ?goal = f, ?route = \[a, c, b, d, e, f\], ?distance = 13

- route(a, f, \[a, c, b, d, e, f\], 13)

### route(a, f, \[a, c, b, d, e, f\], 13)

Clause 25, line 99:

?n = 5, ?start = a, ?goal = f, ?route = \[a, c, b, d, e, f\], ?distance = 13

- back(5, a, f, a, \[a, c, b, d, e, f\])
- distance(a, f, 13)

### back(5, a, f, a, \[a, c, b, d, e, f\])

Clause 24, line 92:

?n = 4, ?start = a, ?goal = f, ?place = c, ?route = \[c, b, d, e, f\], ?before = a, ?next = 5

- back(4, a, f, c, \[c, b, d, e, f\])
- from(a, c, a)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 6

### back(4, a, f, c, \[c, b, d, e, f\])

Clause 24, line 92:

?n = 3, ?start = a, ?goal = f, ?place = b, ?route = \[b, d, e, f\], ?before = c, ?next = 4

- back(3, a, f, b, \[b, d, e, f\])
- from(a, b, c)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 6

### back(3, a, f, b, \[b, d, e, f\])

Clause 24, line 92:

?n = 2, ?start = a, ?goal = f, ?place = d, ?route = \[d, e, f\], ?before = b, ?next = 3

- back(2, a, f, d, \[d, e, f\])
- from(a, d, b)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 6

### back(2, a, f, d, \[d, e, f\])

Clause 24, line 92:

?n = 1, ?start = a, ?goal = f, ?place = e, ?route = \[e, f\], ?before = d, ?next = 2

- back(1, a, f, e, \[e, f\])
- from(a, e, d)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 6

### back(1, a, f, e, \[e, f\])

Clause 24, line 92:

?n = 0, ?start = a, ?goal = f, ?place = f, ?route = \[f\], ?before = e, ?next = 1

- back(0, a, f, f, \[f\])
- from(a, f, e)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 6

### back(0, a, f, f, \[f\])

Clause 23, line 88:

?start = a, ?goal = f

- asked(a, f)

### from(a, f, e)

Clause 22, line 81:

?start = a, ?before = e, ?m = 10, ?place = f, ?length = 3, ?n = 13

- distance(a, e, 10)
- way(e, f, 3)
- distance(a, f, 13)
- ?n must be a number
- ?m must be a number
- ?length must be a number
- 13 = 10 + 3

### distance(a, e, 10)

Clause 21, line 74:

?n = 10, ?start = a, ?place = e

- wet(10, a, e)
- not later(10, a, e)

### wet(10, a, e)

Clause 19, line 62:

?n = 10, ?start = a, ?to = e

- runs(10, a, e, 0)

### runs(10, a, e, 0)

Clause 18, line 53:

?n = 9, ?start = a, ?to = e, ?left = 1, ?end = 15, ?next = 10, ?less = 0

- runs(9, a, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 0 = 1 - 1

### runs(9, a, e, 1)

Clause 17, line 44:

?n = 8, ?start = a, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 9, ?left = 1

- wet(8, a, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(8, a, d)

Clause 19, line 62:

?n = 8, ?start = a, ?to = d

- runs(8, a, d, 0)

### runs(8, a, d, 0)

Clause 18, line 53:

?n = 7, ?start = a, ?to = d, ?left = 1, ?end = 15, ?next = 8, ?less = 0

- runs(7, a, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 0 = 1 - 1

### runs(7, a, d, 1)

Clause 18, line 53:

?n = 6, ?start = a, ?to = d, ?left = 2, ?end = 15, ?next = 7, ?less = 1

- runs(6, a, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 1 = 2 - 1

### runs(6, a, d, 2)

Clause 18, line 53:

?n = 5, ?start = a, ?to = d, ?left = 3, ?end = 15, ?next = 6, ?less = 2

- runs(5, a, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 2 = 3 - 1

### runs(5, a, d, 3)

Clause 18, line 53:

?n = 4, ?start = a, ?to = d, ?left = 4, ?end = 15, ?next = 5, ?less = 3

- runs(4, a, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- 3 = 4 - 1

### runs(4, a, d, 4)

Clause 17, line 44:

?n = 3, ?start = a, ?from = b, ?to = d, ?length = 5, ?end = 15, ?next = 4, ?left = 4

- wet(3, a, b)
- way(b, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?end must be a number or a date
- 4 \<= 15
- ?length must be a number
- 4 = 5 - 1

### wet(3, a, b)

Clause 19, line 62:

?n = 3, ?start = a, ?to = b

- runs(3, a, b, 0)

### runs(3, a, b, 0)

Clause 17, line 44:

?n = 2, ?start = a, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 3, ?left = 0

- wet(2, a, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?end must be a number or a date
- 3 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(2, a, c)

Clause 19, line 62:

?n = 2, ?start = a, ?to = c

- runs(2, a, c, 0)

### runs(2, a, c, 0)

Clause 18, line 53:

?n = 1, ?start = a, ?to = c, ?left = 1, ?end = 15, ?next = 2, ?less = 0

- runs(1, a, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 2 = 1 + 1
- ?end must be a number or a date
- 2 \<= 15
- 0 = 1 - 1

### runs(1, a, c, 1)

Clause 17, line 44:

?n = 0, ?start = a, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 1, ?left = 1

- wet(0, a, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?end must be a number or a date
- 1 \<= 15
- ?length must be a number
- 1 = 2 - 1

### way(a, c, 2)

Clause 14, line 30:

?from = a, ?to = c, ?length = 2

- road(a, c, 2)

### way(c, b, 1)

Clause 15, line 34:

?from = b, ?to = c, ?length = 1

- road(b, c, 1)

### way(b, d, 5)

Clause 14, line 30:

?from = b, ?to = d, ?length = 5

- road(b, d, 5)

### way(d, e, 2)

Clause 14, line 30:

?from = d, ?to = e, ?length = 2

- road(d, e, 2)

### way(e, f, 3)

Clause 14, line 30:

?from = e, ?to = f, ?length = 3

- road(e, f, 3)

### distance(a, f, 13)

Clause 21, line 74:

?n = 13, ?start = a, ?place = f

- wet(13, a, f)
- not later(13, a, f)

### wet(13, a, f)

Clause 19, line 62:

?n = 13, ?start = a, ?to = f

- runs(13, a, f, 0)

### runs(13, a, f, 0)

Clause 18, line 53:

?n = 12, ?start = a, ?to = f, ?left = 1, ?end = 15, ?next = 13, ?less = 0

- runs(12, a, f, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 0 = 1 - 1

### runs(12, a, f, 1)

Clause 18, line 53:

?n = 11, ?start = a, ?to = f, ?left = 2, ?end = 15, ?next = 12, ?less = 1

- runs(11, a, f, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 1 = 2 - 1

### runs(11, a, f, 2)

Clause 17, line 44:

?n = 10, ?start = a, ?from = e, ?to = f, ?length = 3, ?end = 15, ?next = 11, ?left = 2

- wet(10, a, e)
- way(e, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 2 = 3 - 1

### from(a, e, d)

Clause 22, line 81:

?start = a, ?before = d, ?m = 8, ?place = e, ?length = 2, ?n = 10

- distance(a, d, 8)
- way(d, e, 2)
- distance(a, e, 10)
- ?n must be a number
- ?m must be a number
- ?length must be a number
- 10 = 8 + 2

### distance(a, d, 8)

Clause 21, line 74:

?n = 8, ?start = a, ?place = d

- wet(8, a, d)
- not later(8, a, d)

### from(a, d, b)

Clause 22, line 81:

?start = a, ?before = b, ?m = 3, ?place = d, ?length = 5, ?n = 8

- distance(a, b, 3)
- way(b, d, 5)
- distance(a, d, 8)
- ?n must be a number
- ?m must be a number
- ?length must be a number
- 8 = 3 + 5

### distance(a, b, 3)

Clause 21, line 74:

?n = 3, ?start = a, ?place = b

- wet(3, a, b)
- not later(3, a, b)

### from(a, b, c)

Clause 22, line 81:

?start = a, ?before = c, ?m = 2, ?place = b, ?length = 1, ?n = 3

- distance(a, c, 2)
- way(c, b, 1)
- distance(a, b, 3)
- ?n must be a number
- ?m must be a number
- ?length must be a number
- 3 = 2 + 1

### distance(a, c, 2)

Clause 21, line 74:

?n = 2, ?start = a, ?place = c

- wet(2, a, c)
- not later(2, a, c)

### from(a, c, a)

Clause 22, line 81:

?start = a, ?before = a, ?m = 0, ?place = c, ?length = 2, ?n = 2

- distance(a, a, 0)
- way(a, c, 2)
- distance(a, c, 2)
- ?n must be a number
- ?m must be a number
- ?length must be a number
- 2 = 0 + 2

### question 1(f, a, \[f, e, d, b, c, a\], 13)

Clause 27, line 115:

?start = f, ?goal = a, ?route = \[f, e, d, b, c, a\], ?distance = 13

- route(f, a, \[f, e, d, b, c, a\], 13)

### route(f, a, \[f, e, d, b, c, a\], 13)

Clause 25, line 99:

?n = 5, ?start = f, ?goal = a, ?route = \[f, e, d, b, c, a\], ?distance = 13

- back(5, f, a, f, \[f, e, d, b, c, a\])
- distance(f, a, 13)

### back(5, f, a, f, \[f, e, d, b, c, a\])

Clause 24, line 92:

?n = 4, ?start = f, ?goal = a, ?place = e, ?route = \[e, d, b, c, a\], ?before = f, ?next = 5

- back(4, f, a, e, \[e, d, b, c, a\])
- from(f, e, f)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 6

### back(4, f, a, e, \[e, d, b, c, a\])

Clause 24, line 92:

?n = 3, ?start = f, ?goal = a, ?place = d, ?route = \[d, b, c, a\], ?before = e, ?next = 4

- back(3, f, a, d, \[d, b, c, a\])
- from(f, d, e)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 6

### back(3, f, a, d, \[d, b, c, a\])

Clause 24, line 92:

?n = 2, ?start = f, ?goal = a, ?place = b, ?route = \[b, c, a\], ?before = d, ?next = 3

- back(2, f, a, b, \[b, c, a\])
- from(f, b, d)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 6

### back(2, f, a, b, \[b, c, a\])

Clause 24, line 92:

?n = 1, ?start = f, ?goal = a, ?place = c, ?route = \[c, a\], ?before = b, ?next = 2

- back(1, f, a, c, \[c, a\])
- from(f, c, b)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 6

### back(1, f, a, c, \[c, a\])

Clause 24, line 92:

?n = 0, ?start = f, ?goal = a, ?place = a, ?route = \[a\], ?before = c, ?next = 1

- back(0, f, a, a, \[a\])
- from(f, a, c)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 6

### back(0, f, a, a, \[a\])

Clause 23, line 88:

?start = f, ?goal = a

- asked(f, a)

### from(f, a, c)

Clause 22, line 81:

?start = f, ?before = c, ?m = 11, ?place = a, ?length = 2, ?n = 13

- distance(f, c, 11)
- way(c, a, 2)
- distance(f, a, 13)
- ?n must be a number
- ?m must be a number
- ?length must be a number
- 13 = 11 + 2

### distance(f, c, 11)

Clause 21, line 74:

?n = 11, ?start = f, ?place = c

- wet(11, f, c)
- not later(11, f, c)

### wet(11, f, c)

Clause 19, line 62:

?n = 11, ?start = f, ?to = c

- runs(11, f, c, 0)

### runs(11, f, c, 0)

Clause 17, line 44:

?n = 10, ?start = f, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 11, ?left = 0

- wet(10, f, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(10, f, b)

Clause 19, line 62:

?n = 10, ?start = f, ?to = b

- runs(10, f, b, 0)

### runs(10, f, b, 0)

Clause 18, line 53:

?n = 9, ?start = f, ?to = b, ?left = 1, ?end = 15, ?next = 10, ?less = 0

- runs(9, f, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 0 = 1 - 1

### runs(9, f, b, 1)

Clause 18, line 53:

?n = 8, ?start = f, ?to = b, ?left = 2, ?end = 15, ?next = 9, ?less = 1

- runs(8, f, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 1 = 2 - 1

### runs(8, f, b, 2)

Clause 18, line 53:

?n = 7, ?start = f, ?to = b, ?left = 3, ?end = 15, ?next = 8, ?less = 2

- runs(7, f, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 2 = 3 - 1

### runs(7, f, b, 3)

Clause 18, line 53:

?n = 6, ?start = f, ?to = b, ?left = 4, ?end = 15, ?next = 7, ?less = 3

- runs(6, f, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 3 = 4 - 1

### runs(6, f, b, 4)

Clause 17, line 44:

?n = 5, ?start = f, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 6, ?left = 4

- wet(5, f, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- ?length must be a number
- 4 = 5 - 1

### wet(5, f, d)

Clause 19, line 62:

?n = 5, ?start = f, ?to = d

- runs(5, f, d, 0)

### runs(5, f, d, 0)

Clause 18, line 53:

?n = 4, ?start = f, ?to = d, ?left = 1, ?end = 15, ?next = 5, ?less = 0

- runs(4, f, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- 0 = 1 - 1

### runs(4, f, d, 1)

Clause 17, line 44:

?n = 3, ?start = f, ?from = e, ?to = d, ?length = 2, ?end = 15, ?next = 4, ?left = 1

- wet(3, f, e)
- way(e, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?end must be a number or a date
- 4 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(3, f, e)

Clause 19, line 62:

?n = 3, ?start = f, ?to = e

- runs(3, f, e, 0)

### runs(3, f, e, 0)

Clause 18, line 53:

?n = 2, ?start = f, ?to = e, ?left = 1, ?end = 15, ?next = 3, ?less = 0

- runs(2, f, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 3 = 2 + 1
- ?end must be a number or a date
- 3 \<= 15
- 0 = 1 - 1

### runs(2, f, e, 1)

Clause 18, line 53:

?n = 1, ?start = f, ?to = e, ?left = 2, ?end = 15, ?next = 2, ?less = 1

- runs(1, f, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 2 = 1 + 1
- ?end must be a number or a date
- 2 \<= 15
- 1 = 2 - 1

### runs(1, f, e, 2)

Clause 17, line 44:

?n = 0, ?start = f, ?from = f, ?to = e, ?length = 3, ?end = 15, ?next = 1, ?left = 2

- wet(0, f, f)
- way(f, e, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?end must be a number or a date
- 1 \<= 15
- ?length must be a number
- 2 = 3 - 1

### wet(0, f, f)

Clause 16, line 40:

?start = f, ?goal = a

- asked(f, a)

### way(f, e, 3)

Clause 15, line 34:

?from = e, ?to = f, ?length = 3

- road(e, f, 3)

### way(e, d, 2)

Clause 15, line 34:

?from = d, ?to = e, ?length = 2

- road(d, e, 2)

### way(d, b, 5)

Clause 15, line 34:

?from = b, ?to = d, ?length = 5

- road(b, d, 5)

### way(b, c, 1)

Clause 14, line 30:

?from = b, ?to = c, ?length = 1

- road(b, c, 1)

### way(c, a, 2)

Clause 15, line 34:

?from = a, ?to = c, ?length = 2

- road(a, c, 2)

### distance(f, a, 13)

Clause 21, line 74:

?n = 13, ?start = f, ?place = a

- wet(13, f, a)
- not later(13, f, a)

### wet(13, f, a)

Clause 19, line 62:

?n = 13, ?start = f, ?to = a

- runs(13, f, a, 0)

### runs(13, f, a, 0)

Clause 18, line 53:

?n = 12, ?start = f, ?to = a, ?left = 1, ?end = 15, ?next = 13, ?less = 0

- runs(12, f, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 0 = 1 - 1

### runs(12, f, a, 1)

Clause 17, line 44:

?n = 11, ?start = f, ?from = c, ?to = a, ?length = 2, ?end = 15, ?next = 12, ?left = 1

- wet(11, f, c)
- way(c, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 1 = 2 - 1

### from(f, c, b)

Clause 22, line 81:

?start = f, ?before = b, ?m = 10, ?place = c, ?length = 1, ?n = 11

- distance(f, b, 10)
- way(b, c, 1)
- distance(f, c, 11)
- ?n must be a number
- ?m must be a number
- ?length must be a number
- 11 = 10 + 1

### distance(f, b, 10)

Clause 21, line 74:

?n = 10, ?start = f, ?place = b

- wet(10, f, b)
- not later(10, f, b)

### from(f, b, d)

Clause 22, line 81:

?start = f, ?before = d, ?m = 5, ?place = b, ?length = 5, ?n = 10

- distance(f, d, 5)
- way(d, b, 5)
- distance(f, b, 10)
- ?n must be a number
- ?m must be a number
- ?length must be a number
- 10 = 5 + 5

### distance(f, d, 5)

Clause 21, line 74:

?n = 5, ?start = f, ?place = d

- wet(5, f, d)
- not later(5, f, d)

### from(f, d, e)

Clause 22, line 81:

?start = f, ?before = e, ?m = 3, ?place = d, ?length = 2, ?n = 5

- distance(f, e, 3)
- way(e, d, 2)
- distance(f, d, 5)
- ?n must be a number
- ?m must be a number
- ?length must be a number
- 5 = 3 + 2

### distance(f, e, 3)

Clause 21, line 74:

?n = 3, ?start = f, ?place = e

- wet(3, f, e)
- not later(3, f, e)

### from(f, e, f)

Clause 22, line 81:

?start = f, ?before = f, ?m = 0, ?place = e, ?length = 3, ?n = 3

- distance(f, f, 0)
- way(f, e, 3)
- distance(f, e, 3)
- ?n must be a number
- ?m must be a number
- ?length must be a number
- 3 = 0 + 3

### distance(f, f, 0)

Clause 21, line 74:

?n = 0, ?start = f, ?place = f

- wet(0, f, f)
- not later(0, f, f)

### way(a, b, 4)

Clause 14, line 30:

?from = a, ?to = b, ?length = 4

- road(a, b, 4)

### way(c, d, 8)

Clause 14, line 30:

?from = c, ?to = d, ?length = 8

- road(c, d, 8)

### way(c, e, 10)

Clause 14, line 30:

?from = c, ?to = e, ?length = 10

- road(c, e, 10)

### way(d, f, 6)

Clause 14, line 30:

?from = d, ?to = f, ?length = 6

- road(d, f, 6)

### way(b, a, 4)

Clause 15, line 34:

?from = a, ?to = b, ?length = 4

- road(a, b, 4)

### way(d, c, 8)

Clause 15, line 34:

?from = c, ?to = d, ?length = 8

- road(c, d, 8)

### way(e, c, 10)

Clause 15, line 34:

?from = c, ?to = e, ?length = 10

- road(c, e, 10)

### way(f, d, 6)

Clause 15, line 34:

?from = d, ?to = f, ?length = 6

- road(d, f, 6)

### wet(4, a, a)

Clause 19, line 62:

?n = 4, ?start = a, ?to = a

- runs(4, a, a, 0)

### runs(4, a, a, 0)

Clause 18, line 53:

?n = 3, ?start = a, ?to = a, ?left = 1, ?end = 15, ?next = 4, ?less = 0

- runs(3, a, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 4 = 3 + 1
- ?end must be a number or a date
- 4 \<= 15
- 0 = 1 - 1

### runs(3, a, a, 1)

Clause 17, line 44:

?n = 2, ?start = a, ?from = c, ?to = a, ?length = 2, ?end = 15, ?next = 3, ?left = 1

- wet(2, a, c)
- way(c, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?end must be a number or a date
- 3 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(4, a, c)

Clause 19, line 62:

?n = 4, ?start = a, ?to = c

- runs(4, a, c, 0)

### runs(4, a, c, 0)

Clause 17, line 44:

?n = 3, ?start = a, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 4, ?left = 0

- wet(3, a, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?end must be a number or a date
- 4 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(4, a, b)

Clause 19, line 62:

?n = 4, ?start = a, ?to = b

- runs(4, a, b, 0)

### runs(4, a, b, 0)

Clause 18, line 53:

?n = 3, ?start = a, ?to = b, ?left = 1, ?end = 15, ?next = 4, ?less = 0

- runs(3, a, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 4 = 3 + 1
- ?end must be a number or a date
- 4 \<= 15
- 0 = 1 - 1

### runs(3, a, b, 1)

Clause 18, line 53:

?n = 2, ?start = a, ?to = b, ?left = 2, ?end = 15, ?next = 3, ?less = 1

- runs(2, a, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 3 = 2 + 1
- ?end must be a number or a date
- 3 \<= 15
- 1 = 2 - 1

### runs(2, a, b, 2)

Clause 18, line 53:

?n = 1, ?start = a, ?to = b, ?left = 3, ?end = 15, ?next = 2, ?less = 2

- runs(1, a, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 2 = 1 + 1
- ?end must be a number or a date
- 2 \<= 15
- 2 = 3 - 1

### runs(1, a, b, 3)

Clause 17, line 44:

?n = 0, ?start = a, ?from = a, ?to = b, ?length = 4, ?end = 15, ?next = 1, ?left = 3

- wet(0, a, a)
- way(a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?end must be a number or a date
- 1 \<= 15
- ?length must be a number
- 3 = 4 - 1

### wet(6, a, c)

Clause 19, line 62:

?n = 6, ?start = a, ?to = c

- runs(6, a, c, 0)

### runs(6, a, c, 0)

Clause 18, line 53:

?n = 5, ?start = a, ?to = c, ?left = 1, ?end = 15, ?next = 6, ?less = 0

- runs(5, a, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 0 = 1 - 1

### runs(5, a, c, 1)

Clause 17, line 44:

?n = 4, ?start = a, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 5, ?left = 1

- wet(4, a, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(5, a, b)

Clause 19, line 62:

?n = 5, ?start = a, ?to = b

- runs(5, a, b, 0)

### runs(5, a, b, 0)

Clause 17, line 44:

?n = 4, ?start = a, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 5, ?left = 0

- wet(4, a, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(5, a, c)

Clause 19, line 62:

?n = 5, ?start = a, ?to = c

- runs(5, a, c, 0)

### runs(5, a, c, 0)

Clause 17, line 44:

?n = 4, ?start = a, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 5, ?left = 0

- wet(4, a, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(7, a, b)

Clause 19, line 62:

?n = 7, ?start = a, ?to = b

- runs(7, a, b, 0)

### runs(7, a, b, 0)

Clause 17, line 44:

?n = 6, ?start = a, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 7, ?left = 0

- wet(6, a, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(6, f, f)

Clause 19, line 62:

?n = 6, ?start = f, ?to = f

- runs(6, f, f, 0)

### runs(6, f, f, 0)

Clause 18, line 53:

?n = 5, ?start = f, ?to = f, ?left = 1, ?end = 15, ?next = 6, ?less = 0

- runs(5, f, f, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 0 = 1 - 1

### runs(5, f, f, 1)

Clause 18, line 53:

?n = 4, ?start = f, ?to = f, ?left = 2, ?end = 15, ?next = 5, ?less = 1

- runs(4, f, f, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- 1 = 2 - 1

### runs(4, f, f, 2)

Clause 17, line 44:

?n = 3, ?start = f, ?from = e, ?to = f, ?length = 3, ?end = 15, ?next = 4, ?left = 2

- wet(3, f, e)
- way(e, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?end must be a number or a date
- 4 \<= 15
- ?length must be a number
- 2 = 3 - 1

### wet(6, a, a)

Clause 19, line 62:

?n = 6, ?start = a, ?to = a

- runs(6, a, a, 0)

### runs(6, a, a, 0)

Clause 18, line 53:

?n = 5, ?start = a, ?to = a, ?left = 1, ?end = 15, ?next = 6, ?less = 0

- runs(5, a, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 0 = 1 - 1

### runs(5, a, a, 1)

Clause 17, line 44:

?n = 4, ?start = a, ?from = c, ?to = a, ?length = 2, ?end = 15, ?next = 5, ?left = 1

- wet(4, a, c)
- way(c, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(7, f, e)

Clause 19, line 62:

?n = 7, ?start = f, ?to = e

- runs(7, f, e, 0)

### runs(7, f, e, 0)

Clause 18, line 53:

?n = 6, ?start = f, ?to = e, ?left = 1, ?end = 15, ?next = 7, ?less = 0

- runs(6, f, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 0 = 1 - 1

### runs(6, f, e, 1)

Clause 17, line 44:

?n = 5, ?start = f, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 6, ?left = 1

- wet(5, f, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(8, a, a)

Clause 19, line 62:

?n = 8, ?start = a, ?to = a

- runs(8, a, a, 0)

### runs(8, a, a, 0)

Clause 18, line 53:

?n = 7, ?start = a, ?to = a, ?left = 1, ?end = 15, ?next = 8, ?less = 0

- runs(7, a, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 0 = 1 - 1

### runs(7, a, a, 1)

Clause 17, line 44:

?n = 6, ?start = a, ?from = c, ?to = a, ?length = 2, ?end = 15, ?next = 7, ?left = 1

- wet(6, a, c)
- way(c, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(6, a, b)

Clause 19, line 62:

?n = 6, ?start = a, ?to = b

- runs(6, a, b, 0)

### runs(6, a, b, 0)

Clause 17, line 44:

?n = 5, ?start = a, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 6, ?left = 0

- wet(5, a, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(8, a, c)

Clause 19, line 62:

?n = 8, ?start = a, ?to = c

- runs(8, a, c, 0)

### runs(8, a, c, 0)

Clause 17, line 44:

?n = 7, ?start = a, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 8, ?left = 0

- wet(7, a, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(6, f, d)

Clause 19, line 62:

?n = 6, ?start = f, ?to = d

- runs(6, f, d, 0)

### runs(6, f, d, 0)

Clause 18, line 53:

?n = 5, ?start = f, ?to = d, ?left = 1, ?end = 15, ?next = 6, ?less = 0

- runs(5, f, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 0 = 1 - 1

### runs(5, f, d, 1)

Clause 18, line 53:

?n = 4, ?start = f, ?to = d, ?left = 2, ?end = 15, ?next = 5, ?less = 1

- runs(4, f, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- 1 = 2 - 1

### runs(4, f, d, 2)

Clause 18, line 53:

?n = 3, ?start = f, ?to = d, ?left = 3, ?end = 15, ?next = 4, ?less = 2

- runs(3, f, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 4 = 3 + 1
- ?end must be a number or a date
- 4 \<= 15
- 2 = 3 - 1

### runs(3, f, d, 3)

Clause 18, line 53:

?n = 2, ?start = f, ?to = d, ?left = 4, ?end = 15, ?next = 3, ?less = 3

- runs(2, f, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 3 = 2 + 1
- ?end must be a number or a date
- 3 \<= 15
- 3 = 4 - 1

### runs(2, f, d, 4)

Clause 18, line 53:

?n = 1, ?start = f, ?to = d, ?left = 5, ?end = 15, ?next = 2, ?less = 4

- runs(1, f, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 2 = 1 + 1
- ?end must be a number or a date
- 2 \<= 15
- 4 = 5 - 1

### runs(1, f, d, 5)

Clause 17, line 44:

?n = 0, ?start = f, ?from = f, ?to = d, ?length = 6, ?end = 15, ?next = 1, ?left = 5

- wet(0, f, f)
- way(f, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?end must be a number or a date
- 1 \<= 15
- ?length must be a number
- 5 = 6 - 1

### wet(7, a, a)

Clause 19, line 62:

?n = 7, ?start = a, ?to = a

- runs(7, a, a, 0)

### runs(7, a, a, 0)

Clause 18, line 53:

?n = 6, ?start = a, ?to = a, ?left = 1, ?end = 15, ?next = 7, ?less = 0

- runs(6, a, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 0 = 1 - 1

### runs(6, a, a, 1)

Clause 18, line 53:

?n = 5, ?start = a, ?to = a, ?left = 2, ?end = 15, ?next = 6, ?less = 1

- runs(5, a, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 1 = 2 - 1

### runs(5, a, a, 2)

Clause 18, line 53:

?n = 4, ?start = a, ?to = a, ?left = 3, ?end = 15, ?next = 5, ?less = 2

- runs(4, a, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- 2 = 3 - 1

### runs(4, a, a, 3)

Clause 17, line 44:

?n = 3, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 4, ?left = 3

- wet(3, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?end must be a number or a date
- 4 \<= 15
- ?length must be a number
- 3 = 4 - 1

### wet(8, a, b)

Clause 19, line 62:

?n = 8, ?start = a, ?to = b

- runs(8, a, b, 0)

### runs(8, a, b, 0)

Clause 18, line 53:

?n = 7, ?start = a, ?to = b, ?left = 1, ?end = 15, ?next = 8, ?less = 0

- runs(7, a, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 0 = 1 - 1

### runs(7, a, b, 1)

Clause 18, line 53:

?n = 6, ?start = a, ?to = b, ?left = 2, ?end = 15, ?next = 7, ?less = 1

- runs(6, a, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 1 = 2 - 1

### runs(6, a, b, 2)

Clause 18, line 53:

?n = 5, ?start = a, ?to = b, ?left = 3, ?end = 15, ?next = 6, ?less = 2

- runs(5, a, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 2 = 3 - 1

### runs(5, a, b, 3)

Clause 17, line 44:

?n = 4, ?start = a, ?from = a, ?to = b, ?length = 4, ?end = 15, ?next = 5, ?left = 3

- wet(4, a, a)
- way(a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- ?length must be a number
- 3 = 4 - 1

### wet(9, f, d)

Clause 19, line 62:

?n = 9, ?start = f, ?to = d

- runs(9, f, d, 0)

### runs(9, f, d, 0)

Clause 18, line 53:

?n = 8, ?start = f, ?to = d, ?left = 1, ?end = 15, ?next = 9, ?less = 0

- runs(8, f, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 0 = 1 - 1

### runs(8, f, d, 1)

Clause 17, line 44:

?n = 7, ?start = f, ?from = e, ?to = d, ?length = 2, ?end = 15, ?next = 8, ?left = 1

- wet(7, f, e)
- way(e, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(10, a, c)

Clause 19, line 62:

?n = 10, ?start = a, ?to = c

- runs(10, a, c, 0)

### runs(10, a, c, 0)

Clause 18, line 53:

?n = 9, ?start = a, ?to = c, ?left = 1, ?end = 15, ?next = 10, ?less = 0

- runs(9, a, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 0 = 1 - 1

### runs(9, a, c, 1)

Clause 17, line 44:

?n = 8, ?start = a, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 9, ?left = 1

- wet(8, a, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(7, a, c)

Clause 19, line 62:

?n = 7, ?start = a, ?to = c

- runs(7, a, c, 0)

### runs(7, a, c, 0)

Clause 17, line 44:

?n = 6, ?start = a, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 7, ?left = 0

- wet(6, a, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(9, a, b)

Clause 19, line 62:

?n = 9, ?start = a, ?to = b

- runs(9, a, b, 0)

### runs(9, a, b, 0)

Clause 17, line 44:

?n = 8, ?start = a, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 9, ?left = 0

- wet(8, a, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(9, a, c)

Clause 19, line 62:

?n = 9, ?start = a, ?to = c

- runs(9, a, c, 0)

### runs(9, a, c, 0)

Clause 17, line 44:

?n = 8, ?start = a, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 9, ?left = 0

- wet(8, a, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(11, a, b)

Clause 19, line 62:

?n = 11, ?start = a, ?to = b

- runs(11, a, b, 0)

### runs(11, a, b, 0)

Clause 17, line 44:

?n = 10, ?start = a, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 11, ?left = 0

- wet(10, a, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(9, f, e)

Clause 19, line 62:

?n = 9, ?start = f, ?to = e

- runs(9, f, e, 0)

### runs(9, f, e, 0)

Clause 18, line 53:

?n = 8, ?start = f, ?to = e, ?left = 1, ?end = 15, ?next = 9, ?less = 0

- runs(8, f, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 0 = 1 - 1

### runs(8, f, e, 1)

Clause 18, line 53:

?n = 7, ?start = f, ?to = e, ?left = 2, ?end = 15, ?next = 8, ?less = 1

- runs(7, f, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 1 = 2 - 1

### runs(7, f, e, 2)

Clause 17, line 44:

?n = 6, ?start = f, ?from = f, ?to = e, ?length = 3, ?end = 15, ?next = 7, ?left = 2

- wet(6, f, f)
- way(f, e, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 2 = 3 - 1

### wet(10, f, f)

Clause 19, line 62:

?n = 10, ?start = f, ?to = f

- runs(10, f, f, 0)

### runs(10, f, f, 0)

Clause 18, line 53:

?n = 9, ?start = f, ?to = f, ?left = 1, ?end = 15, ?next = 10, ?less = 0

- runs(9, f, f, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 0 = 1 - 1

### runs(9, f, f, 1)

Clause 18, line 53:

?n = 8, ?start = f, ?to = f, ?left = 2, ?end = 15, ?next = 9, ?less = 1

- runs(8, f, f, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 1 = 2 - 1

### runs(8, f, f, 2)

Clause 17, line 44:

?n = 7, ?start = f, ?from = e, ?to = f, ?length = 3, ?end = 15, ?next = 8, ?left = 2

- wet(7, f, e)
- way(e, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- ?length must be a number
- 2 = 3 - 1

### wet(10, a, a)

Clause 19, line 62:

?n = 10, ?start = a, ?to = a

- runs(10, a, a, 0)

### runs(10, a, a, 0)

Clause 18, line 53:

?n = 9, ?start = a, ?to = a, ?left = 1, ?end = 15, ?next = 10, ?less = 0

- runs(9, a, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 0 = 1 - 1

### runs(9, a, a, 1)

Clause 17, line 44:

?n = 8, ?start = a, ?from = c, ?to = a, ?length = 2, ?end = 15, ?next = 9, ?left = 1

- wet(8, a, c)
- way(c, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(8, f, e)

Clause 19, line 62:

?n = 8, ?start = f, ?to = e

- runs(8, f, e, 0)

### runs(8, f, e, 0)

Clause 18, line 53:

?n = 7, ?start = f, ?to = e, ?left = 1, ?end = 15, ?next = 8, ?less = 0

- runs(7, f, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 0 = 1 - 1

### runs(7, f, e, 1)

Clause 17, line 44:

?n = 6, ?start = f, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 7, ?left = 1

- wet(6, f, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(11, f, e)

Clause 19, line 62:

?n = 11, ?start = f, ?to = e

- runs(11, f, e, 0)

### runs(11, f, e, 0)

Clause 18, line 53:

?n = 10, ?start = f, ?to = e, ?left = 1, ?end = 15, ?next = 11, ?less = 0

- runs(10, f, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 0 = 1 - 1

### runs(10, f, e, 1)

Clause 17, line 44:

?n = 9, ?start = f, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 10, ?left = 1

- wet(9, f, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(12, a, a)

Clause 19, line 62:

?n = 12, ?start = a, ?to = a

- runs(12, a, a, 0)

### runs(12, a, a, 0)

Clause 18, line 53:

?n = 11, ?start = a, ?to = a, ?left = 1, ?end = 15, ?next = 12, ?less = 0

- runs(11, a, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 0 = 1 - 1

### runs(11, a, a, 1)

Clause 17, line 44:

?n = 10, ?start = a, ?from = c, ?to = a, ?length = 2, ?end = 15, ?next = 11, ?left = 1

- wet(10, a, c)
- way(c, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(10, a, b)

Clause 19, line 62:

?n = 10, ?start = a, ?to = b

- runs(10, a, b, 0)

### runs(10, a, b, 0)

Clause 17, line 44:

?n = 9, ?start = a, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 10, ?left = 0

- wet(9, a, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(12, a, c)

Clause 19, line 62:

?n = 12, ?start = a, ?to = c

- runs(12, a, c, 0)

### runs(12, a, c, 0)

Clause 17, line 44:

?n = 11, ?start = a, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 12, ?left = 0

- wet(11, a, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(9, a, d)

Clause 19, line 62:

?n = 9, ?start = a, ?to = d

- runs(9, a, d, 0)

### runs(9, a, d, 0)

Clause 18, line 53:

?n = 8, ?start = a, ?to = d, ?left = 1, ?end = 15, ?next = 9, ?less = 0

- runs(8, a, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 0 = 1 - 1

### runs(8, a, d, 1)

Clause 18, line 53:

?n = 7, ?start = a, ?to = d, ?left = 2, ?end = 15, ?next = 8, ?less = 1

- runs(7, a, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 1 = 2 - 1

### runs(7, a, d, 2)

Clause 18, line 53:

?n = 6, ?start = a, ?to = d, ?left = 3, ?end = 15, ?next = 7, ?less = 2

- runs(6, a, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 2 = 3 - 1

### runs(6, a, d, 3)

Clause 18, line 53:

?n = 5, ?start = a, ?to = d, ?left = 4, ?end = 15, ?next = 6, ?less = 3

- runs(5, a, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 3 = 4 - 1

### runs(5, a, d, 4)

Clause 17, line 44:

?n = 4, ?start = a, ?from = b, ?to = d, ?length = 5, ?end = 15, ?next = 5, ?left = 4

- wet(4, a, b)
- way(b, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- ?length must be a number
- 4 = 5 - 1

### wet(9, a, a)

Clause 19, line 62:

?n = 9, ?start = a, ?to = a

- runs(9, a, a, 0)

### runs(9, a, a, 0)

Clause 18, line 53:

?n = 8, ?start = a, ?to = a, ?left = 1, ?end = 15, ?next = 9, ?less = 0

- runs(8, a, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 0 = 1 - 1

### runs(8, a, a, 1)

Clause 18, line 53:

?n = 7, ?start = a, ?to = a, ?left = 2, ?end = 15, ?next = 8, ?less = 1

- runs(7, a, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 1 = 2 - 1

### runs(7, a, a, 2)

Clause 18, line 53:

?n = 6, ?start = a, ?to = a, ?left = 3, ?end = 15, ?next = 7, ?less = 2

- runs(6, a, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 2 = 3 - 1

### runs(6, a, a, 3)

Clause 17, line 44:

?n = 5, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 6, ?left = 3

- wet(5, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- ?length must be a number
- 3 = 4 - 1

### wet(11, a, a)

Clause 19, line 62:

?n = 11, ?start = a, ?to = a

- runs(11, a, a, 0)

### runs(11, a, a, 0)

Clause 18, line 53:

?n = 10, ?start = a, ?to = a, ?left = 1, ?end = 15, ?next = 11, ?less = 0

- runs(10, a, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 0 = 1 - 1

### runs(10, a, a, 1)

Clause 18, line 53:

?n = 9, ?start = a, ?to = a, ?left = 2, ?end = 15, ?next = 10, ?less = 1

- runs(9, a, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 1 = 2 - 1

### runs(9, a, a, 2)

Clause 18, line 53:

?n = 8, ?start = a, ?to = a, ?left = 3, ?end = 15, ?next = 9, ?less = 2

- runs(8, a, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 2 = 3 - 1

### runs(8, a, a, 3)

Clause 17, line 44:

?n = 7, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 8, ?left = 3

- wet(7, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- ?length must be a number
- 3 = 4 - 1

### wet(12, a, b)

Clause 19, line 62:

?n = 12, ?start = a, ?to = b

- runs(12, a, b, 0)

### runs(12, a, b, 0)

Clause 18, line 53:

?n = 11, ?start = a, ?to = b, ?left = 1, ?end = 15, ?next = 12, ?less = 0

- runs(11, a, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 0 = 1 - 1

### runs(11, a, b, 1)

Clause 18, line 53:

?n = 10, ?start = a, ?to = b, ?left = 2, ?end = 15, ?next = 11, ?less = 1

- runs(10, a, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 1 = 2 - 1

### runs(10, a, b, 2)

Clause 18, line 53:

?n = 9, ?start = a, ?to = b, ?left = 3, ?end = 15, ?next = 10, ?less = 2

- runs(9, a, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 2 = 3 - 1

### runs(9, a, b, 3)

Clause 17, line 44:

?n = 8, ?start = a, ?from = a, ?to = b, ?length = 4, ?end = 15, ?next = 9, ?left = 3

- wet(8, a, a)
- way(a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 3 = 4 - 1

### wet(11, f, d)

Clause 19, line 62:

?n = 11, ?start = f, ?to = d

- runs(11, f, d, 0)

### runs(11, f, d, 0)

Clause 18, line 53:

?n = 10, ?start = f, ?to = d, ?left = 1, ?end = 15, ?next = 11, ?less = 0

- runs(10, f, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 0 = 1 - 1

### runs(10, f, d, 1)

Clause 17, line 44:

?n = 9, ?start = f, ?from = e, ?to = d, ?length = 2, ?end = 15, ?next = 10, ?left = 1

- wet(9, f, e)
- way(e, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(10, f, d)

Clause 19, line 62:

?n = 10, ?start = f, ?to = d

- runs(10, f, d, 0)

### runs(10, f, d, 0)

Clause 18, line 53:

?n = 9, ?start = f, ?to = d, ?left = 1, ?end = 15, ?next = 10, ?less = 0

- runs(9, f, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 0 = 1 - 1

### runs(9, f, d, 1)

Clause 17, line 44:

?n = 8, ?start = f, ?from = e, ?to = d, ?length = 2, ?end = 15, ?next = 9, ?left = 1

- wet(8, f, e)
- way(e, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(13, f, d)

Clause 19, line 62:

?n = 13, ?start = f, ?to = d

- runs(13, f, d, 0)

### runs(13, f, d, 0)

Clause 18, line 53:

?n = 12, ?start = f, ?to = d, ?left = 1, ?end = 15, ?next = 13, ?less = 0

- runs(12, f, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 0 = 1 - 1

### runs(12, f, d, 1)

Clause 17, line 44:

?n = 11, ?start = f, ?from = e, ?to = d, ?length = 2, ?end = 15, ?next = 12, ?left = 1

- wet(11, f, e)
- way(e, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(14, a, c)

Clause 19, line 62:

?n = 14, ?start = a, ?to = c

- runs(14, a, c, 0)

### runs(14, a, c, 0)

Clause 18, line 53:

?n = 13, ?start = a, ?to = c, ?left = 1, ?end = 15, ?next = 14, ?less = 0

- runs(13, a, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 0 = 1 - 1

### runs(13, a, c, 1)

Clause 17, line 44:

?n = 12, ?start = a, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 13, ?left = 1

- wet(12, a, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(11, a, c)

Clause 19, line 62:

?n = 11, ?start = a, ?to = c

- runs(11, a, c, 0)

### runs(11, a, c, 0)

Clause 17, line 44:

?n = 10, ?start = a, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 11, ?left = 0

- wet(10, a, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(13, a, b)

Clause 19, line 62:

?n = 13, ?start = a, ?to = b

- runs(13, a, b, 0)

### runs(13, a, b, 0)

Clause 17, line 44:

?n = 12, ?start = a, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 13, ?left = 0

- wet(12, a, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(13, a, c)

Clause 19, line 62:

?n = 13, ?start = a, ?to = c

- runs(13, a, c, 0)

### runs(13, a, c, 0)

Clause 17, line 44:

?n = 12, ?start = a, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 13, ?left = 0

- wet(12, a, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(15, a, b)

Clause 19, line 62:

?n = 15, ?start = a, ?to = b

- runs(15, a, b, 0)

### runs(15, a, b, 0)

Clause 17, line 44:

?n = 14, ?start = a, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 15, ?left = 0

- wet(14, a, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(10, a, d)

Clause 19, line 62:

?n = 10, ?start = a, ?to = d

- runs(10, a, d, 0)

### runs(10, a, d, 0)

Clause 18, line 53:

?n = 9, ?start = a, ?to = d, ?left = 1, ?end = 15, ?next = 10, ?less = 0

- runs(9, a, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 0 = 1 - 1

### runs(9, a, d, 1)

Clause 18, line 53:

?n = 8, ?start = a, ?to = d, ?left = 2, ?end = 15, ?next = 9, ?less = 1

- runs(8, a, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 1 = 2 - 1

### runs(8, a, d, 2)

Clause 18, line 53:

?n = 7, ?start = a, ?to = d, ?left = 3, ?end = 15, ?next = 8, ?less = 2

- runs(7, a, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 2 = 3 - 1

### runs(7, a, d, 3)

Clause 18, line 53:

?n = 6, ?start = a, ?to = d, ?left = 4, ?end = 15, ?next = 7, ?less = 3

- runs(6, a, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 3 = 4 - 1

### runs(6, a, d, 4)

Clause 18, line 53:

?n = 5, ?start = a, ?to = d, ?left = 5, ?end = 15, ?next = 6, ?less = 4

- runs(5, a, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 4 = 5 - 1

### runs(5, a, d, 5)

Clause 18, line 53:

?n = 4, ?start = a, ?to = d, ?left = 6, ?end = 15, ?next = 5, ?less = 5

- runs(4, a, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- 5 = 6 - 1

### runs(4, a, d, 6)

Clause 18, line 53:

?n = 3, ?start = a, ?to = d, ?left = 7, ?end = 15, ?next = 4, ?less = 6

- runs(3, a, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 4 = 3 + 1
- ?end must be a number or a date
- 4 \<= 15
- 6 = 7 - 1

### runs(3, a, d, 7)

Clause 17, line 44:

?n = 2, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 3, ?left = 7

- wet(2, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?end must be a number or a date
- 3 \<= 15
- ?length must be a number
- 7 = 8 - 1

### wet(11, f, f)

Clause 19, line 62:

?n = 11, ?start = f, ?to = f

- runs(11, f, f, 0)

### runs(11, f, f, 0)

Clause 18, line 53:

?n = 10, ?start = f, ?to = f, ?left = 1, ?end = 15, ?next = 11, ?less = 0

- runs(10, f, f, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 0 = 1 - 1

### runs(10, f, f, 1)

Clause 18, line 53:

?n = 9, ?start = f, ?to = f, ?left = 2, ?end = 15, ?next = 10, ?less = 1

- runs(9, f, f, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 1 = 2 - 1

### runs(9, f, f, 2)

Clause 18, line 53:

?n = 8, ?start = f, ?to = f, ?left = 3, ?end = 15, ?next = 9, ?less = 2

- runs(8, f, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 2 = 3 - 1

### runs(8, f, f, 3)

Clause 18, line 53:

?n = 7, ?start = f, ?to = f, ?left = 4, ?end = 15, ?next = 8, ?less = 3

- runs(7, f, f, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 3 = 4 - 1

### runs(7, f, f, 4)

Clause 18, line 53:

?n = 6, ?start = f, ?to = f, ?left = 5, ?end = 15, ?next = 7, ?less = 4

- runs(6, f, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 4 = 5 - 1

### runs(6, f, f, 5)

Clause 17, line 44:

?n = 5, ?start = f, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 6, ?left = 5

- wet(5, f, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- ?length must be a number
- 5 = 6 - 1

### wet(12, a, d)

Clause 19, line 62:

?n = 12, ?start = a, ?to = d

- runs(12, a, d, 0)

### runs(12, a, d, 0)

Clause 18, line 53:

?n = 11, ?start = a, ?to = d, ?left = 1, ?end = 15, ?next = 12, ?less = 0

- runs(11, a, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 0 = 1 - 1

### runs(11, a, d, 1)

Clause 18, line 53:

?n = 10, ?start = a, ?to = d, ?left = 2, ?end = 15, ?next = 11, ?less = 1

- runs(10, a, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 1 = 2 - 1

### runs(10, a, d, 2)

Clause 18, line 53:

?n = 9, ?start = a, ?to = d, ?left = 3, ?end = 15, ?next = 10, ?less = 2

- runs(9, a, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 2 = 3 - 1

### runs(9, a, d, 3)

Clause 18, line 53:

?n = 8, ?start = a, ?to = d, ?left = 4, ?end = 15, ?next = 9, ?less = 3

- runs(8, a, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 3 = 4 - 1

### runs(8, a, d, 4)

Clause 17, line 44:

?n = 7, ?start = a, ?from = b, ?to = d, ?length = 5, ?end = 15, ?next = 8, ?left = 4

- wet(7, a, b)
- way(b, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- ?length must be a number
- 4 = 5 - 1

### wet(12, f, f)

Clause 19, line 62:

?n = 12, ?start = f, ?to = f

- runs(12, f, f, 0)

### runs(12, f, f, 0)

Clause 18, line 53:

?n = 11, ?start = f, ?to = f, ?left = 1, ?end = 15, ?next = 12, ?less = 0

- runs(11, f, f, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 0 = 1 - 1

### runs(11, f, f, 1)

Clause 18, line 53:

?n = 10, ?start = f, ?to = f, ?left = 2, ?end = 15, ?next = 11, ?less = 1

- runs(10, f, f, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 1 = 2 - 1

### runs(10, f, f, 2)

Clause 17, line 44:

?n = 9, ?start = f, ?from = e, ?to = f, ?length = 3, ?end = 15, ?next = 10, ?left = 2

- wet(9, f, e)
- way(e, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 2 = 3 - 1

### wet(13, f, e)

Clause 19, line 62:

?n = 13, ?start = f, ?to = e

- runs(13, f, e, 0)

### runs(13, f, e, 0)

Clause 18, line 53:

?n = 12, ?start = f, ?to = e, ?left = 1, ?end = 15, ?next = 13, ?less = 0

- runs(12, f, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 0 = 1 - 1

### runs(12, f, e, 1)

Clause 18, line 53:

?n = 11, ?start = f, ?to = e, ?left = 2, ?end = 15, ?next = 12, ?less = 1

- runs(11, f, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 1 = 2 - 1

### runs(11, f, e, 2)

Clause 17, line 44:

?n = 10, ?start = f, ?from = f, ?to = e, ?length = 3, ?end = 15, ?next = 11, ?left = 2

- wet(10, f, f)
- way(f, e, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 2 = 3 - 1

### wet(14, f, f)

Clause 19, line 62:

?n = 14, ?start = f, ?to = f

- runs(14, f, f, 0)

### runs(14, f, f, 0)

Clause 18, line 53:

?n = 13, ?start = f, ?to = f, ?left = 1, ?end = 15, ?next = 14, ?less = 0

- runs(13, f, f, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 0 = 1 - 1

### runs(13, f, f, 1)

Clause 18, line 53:

?n = 12, ?start = f, ?to = f, ?left = 2, ?end = 15, ?next = 13, ?less = 1

- runs(12, f, f, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 1 = 2 - 1

### runs(12, f, f, 2)

Clause 17, line 44:

?n = 11, ?start = f, ?from = e, ?to = f, ?length = 3, ?end = 15, ?next = 12, ?left = 2

- wet(11, f, e)
- way(e, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 2 = 3 - 1

### wet(14, a, a)

Clause 19, line 62:

?n = 14, ?start = a, ?to = a

- runs(14, a, a, 0)

### runs(14, a, a, 0)

Clause 18, line 53:

?n = 13, ?start = a, ?to = a, ?left = 1, ?end = 15, ?next = 14, ?less = 0

- runs(13, a, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 0 = 1 - 1

### runs(13, a, a, 1)

Clause 17, line 44:

?n = 12, ?start = a, ?from = c, ?to = a, ?length = 2, ?end = 15, ?next = 13, ?left = 1

- wet(12, a, c)
- way(c, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(11, a, e)

Clause 19, line 62:

?n = 11, ?start = a, ?to = e

- runs(11, a, e, 0)

### runs(11, a, e, 0)

Clause 18, line 53:

?n = 10, ?start = a, ?to = e, ?left = 1, ?end = 15, ?next = 11, ?less = 0

- runs(10, a, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 0 = 1 - 1

### runs(10, a, e, 1)

Clause 17, line 44:

?n = 9, ?start = a, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 10, ?left = 1

- wet(9, a, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(12, f, e)

Clause 19, line 62:

?n = 12, ?start = f, ?to = e

- runs(12, f, e, 0)

### runs(12, f, e, 0)

Clause 18, line 53:

?n = 11, ?start = f, ?to = e, ?left = 1, ?end = 15, ?next = 12, ?less = 0

- runs(11, f, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 0 = 1 - 1

### runs(11, f, e, 1)

Clause 17, line 44:

?n = 10, ?start = f, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 11, ?left = 1

- wet(10, f, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(15, f, e)

Clause 19, line 62:

?n = 15, ?start = f, ?to = e

- runs(15, f, e, 0)

### runs(15, f, e, 0)

Clause 18, line 53:

?n = 14, ?start = f, ?to = e, ?left = 1, ?end = 15, ?next = 15, ?less = 0

- runs(14, f, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 0 = 1 - 1

### runs(14, f, e, 1)

Clause 17, line 44:

?n = 13, ?start = f, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 14, ?left = 1

- wet(13, f, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(12, f, b)

Clause 19, line 62:

?n = 12, ?start = f, ?to = b

- runs(12, f, b, 0)

### runs(12, f, b, 0)

Clause 17, line 44:

?n = 11, ?start = f, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 12, ?left = 0

- wet(11, f, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(14, a, b)

Clause 19, line 62:

?n = 14, ?start = a, ?to = b

- runs(14, a, b, 0)

### runs(14, a, b, 0)

Clause 17, line 44:

?n = 13, ?start = a, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 14, ?left = 0

- wet(13, a, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(12, f, d)

Clause 19, line 62:

?n = 12, ?start = f, ?to = d

- runs(12, f, d, 0)

### runs(12, f, d, 0)

Clause 18, line 53:

?n = 11, ?start = f, ?to = d, ?left = 1, ?end = 15, ?next = 12, ?less = 0

- runs(11, f, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 0 = 1 - 1

### runs(11, f, d, 1)

Clause 18, line 53:

?n = 10, ?start = f, ?to = d, ?left = 2, ?end = 15, ?next = 11, ?less = 1

- runs(10, f, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 1 = 2 - 1

### runs(10, f, d, 2)

Clause 18, line 53:

?n = 9, ?start = f, ?to = d, ?left = 3, ?end = 15, ?next = 10, ?less = 2

- runs(9, f, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 2 = 3 - 1

### runs(9, f, d, 3)

Clause 18, line 53:

?n = 8, ?start = f, ?to = d, ?left = 4, ?end = 15, ?next = 9, ?less = 3

- runs(8, f, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 3 = 4 - 1

### runs(8, f, d, 4)

Clause 18, line 53:

?n = 7, ?start = f, ?to = d, ?left = 5, ?end = 15, ?next = 8, ?less = 4

- runs(7, f, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 4 = 5 - 1

### runs(7, f, d, 5)

Clause 17, line 44:

?n = 6, ?start = f, ?from = f, ?to = d, ?length = 6, ?end = 15, ?next = 7, ?left = 5

- wet(6, f, f)
- way(f, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 5 = 6 - 1

### wet(11, a, d)

Clause 19, line 62:

?n = 11, ?start = a, ?to = d

- runs(11, a, d, 0)

### runs(11, a, d, 0)

Clause 18, line 53:

?n = 10, ?start = a, ?to = d, ?left = 1, ?end = 15, ?next = 11, ?less = 0

- runs(10, a, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 0 = 1 - 1

### runs(10, a, d, 1)

Clause 18, line 53:

?n = 9, ?start = a, ?to = d, ?left = 2, ?end = 15, ?next = 10, ?less = 1

- runs(9, a, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 1 = 2 - 1

### runs(9, a, d, 2)

Clause 18, line 53:

?n = 8, ?start = a, ?to = d, ?left = 3, ?end = 15, ?next = 9, ?less = 2

- runs(8, a, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 2 = 3 - 1

### runs(8, a, d, 3)

Clause 18, line 53:

?n = 7, ?start = a, ?to = d, ?left = 4, ?end = 15, ?next = 8, ?less = 3

- runs(7, a, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 3 = 4 - 1

### runs(7, a, d, 4)

Clause 17, line 44:

?n = 6, ?start = a, ?from = b, ?to = d, ?length = 5, ?end = 15, ?next = 7, ?left = 4

- wet(6, a, b)
- way(b, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 4 = 5 - 1

### wet(11, f, b)

Clause 19, line 62:

?n = 11, ?start = f, ?to = b

- runs(11, f, b, 0)

### runs(11, f, b, 0)

Clause 18, line 53:

?n = 10, ?start = f, ?to = b, ?left = 1, ?end = 15, ?next = 11, ?less = 0

- runs(10, f, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 0 = 1 - 1

### runs(10, f, b, 1)

Clause 18, line 53:

?n = 9, ?start = f, ?to = b, ?left = 2, ?end = 15, ?next = 10, ?less = 1

- runs(9, f, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 1 = 2 - 1

### runs(9, f, b, 2)

Clause 18, line 53:

?n = 8, ?start = f, ?to = b, ?left = 3, ?end = 15, ?next = 9, ?less = 2

- runs(8, f, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 2 = 3 - 1

### runs(8, f, b, 3)

Clause 18, line 53:

?n = 7, ?start = f, ?to = b, ?left = 4, ?end = 15, ?next = 8, ?less = 3

- runs(7, f, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 3 = 4 - 1

### runs(7, f, b, 4)

Clause 17, line 44:

?n = 6, ?start = f, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 7, ?left = 4

- wet(6, f, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 4 = 5 - 1

### wet(13, a, d)

Clause 19, line 62:

?n = 13, ?start = a, ?to = d

- runs(13, a, d, 0)

### runs(13, a, d, 0)

Clause 18, line 53:

?n = 12, ?start = a, ?to = d, ?left = 1, ?end = 15, ?next = 13, ?less = 0

- runs(12, a, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 0 = 1 - 1

### runs(12, a, d, 1)

Clause 18, line 53:

?n = 11, ?start = a, ?to = d, ?left = 2, ?end = 15, ?next = 12, ?less = 1

- runs(11, a, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 1 = 2 - 1

### runs(11, a, d, 2)

Clause 18, line 53:

?n = 10, ?start = a, ?to = d, ?left = 3, ?end = 15, ?next = 11, ?less = 2

- runs(10, a, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 2 = 3 - 1

### runs(10, a, d, 3)

Clause 18, line 53:

?n = 9, ?start = a, ?to = d, ?left = 4, ?end = 15, ?next = 10, ?less = 3

- runs(9, a, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 3 = 4 - 1

### runs(9, a, d, 4)

Clause 17, line 44:

?n = 8, ?start = a, ?from = b, ?to = d, ?length = 5, ?end = 15, ?next = 9, ?left = 4

- wet(8, a, b)
- way(b, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 4 = 5 - 1

### wet(14, f, b)

Clause 19, line 62:

?n = 14, ?start = f, ?to = b

- runs(14, f, b, 0)

### runs(14, f, b, 0)

Clause 18, line 53:

?n = 13, ?start = f, ?to = b, ?left = 1, ?end = 15, ?next = 14, ?less = 0

- runs(13, f, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 0 = 1 - 1

### runs(13, f, b, 1)

Clause 18, line 53:

?n = 12, ?start = f, ?to = b, ?left = 2, ?end = 15, ?next = 13, ?less = 1

- runs(12, f, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 1 = 2 - 1

### runs(12, f, b, 2)

Clause 18, line 53:

?n = 11, ?start = f, ?to = b, ?left = 3, ?end = 15, ?next = 12, ?less = 2

- runs(11, f, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 2 = 3 - 1

### runs(11, f, b, 3)

Clause 18, line 53:

?n = 10, ?start = f, ?to = b, ?left = 4, ?end = 15, ?next = 11, ?less = 3

- runs(10, f, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 3 = 4 - 1

### runs(10, f, b, 4)

Clause 17, line 44:

?n = 9, ?start = f, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 10, ?left = 4

- wet(9, f, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 4 = 5 - 1

### wet(13, a, a)

Clause 19, line 62:

?n = 13, ?start = a, ?to = a

- runs(13, a, a, 0)

### runs(13, a, a, 0)

Clause 18, line 53:

?n = 12, ?start = a, ?to = a, ?left = 1, ?end = 15, ?next = 13, ?less = 0

- runs(12, a, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 0 = 1 - 1

### runs(12, a, a, 1)

Clause 18, line 53:

?n = 11, ?start = a, ?to = a, ?left = 2, ?end = 15, ?next = 12, ?less = 1

- runs(11, a, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 1 = 2 - 1

### runs(11, a, a, 2)

Clause 18, line 53:

?n = 10, ?start = a, ?to = a, ?left = 3, ?end = 15, ?next = 11, ?less = 2

- runs(10, a, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 2 = 3 - 1

### runs(10, a, a, 3)

Clause 17, line 44:

?n = 9, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 10, ?left = 3

- wet(9, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 3 = 4 - 1

### wet(15, a, a)

Clause 19, line 62:

?n = 15, ?start = a, ?to = a

- runs(15, a, a, 0)

### runs(15, a, a, 0)

Clause 18, line 53:

?n = 14, ?start = a, ?to = a, ?left = 1, ?end = 15, ?next = 15, ?less = 0

- runs(14, a, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 0 = 1 - 1

### runs(14, a, a, 1)

Clause 18, line 53:

?n = 13, ?start = a, ?to = a, ?left = 2, ?end = 15, ?next = 14, ?less = 1

- runs(13, a, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 1 = 2 - 1

### runs(13, a, a, 2)

Clause 18, line 53:

?n = 12, ?start = a, ?to = a, ?left = 3, ?end = 15, ?next = 13, ?less = 2

- runs(12, a, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 2 = 3 - 1

### runs(12, a, a, 3)

Clause 17, line 44:

?n = 11, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 12, ?left = 3

- wet(11, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 3 = 4 - 1

### wet(12, a, e)

Clause 19, line 62:

?n = 12, ?start = a, ?to = e

- runs(12, a, e, 0)

### runs(12, a, e, 0)

Clause 18, line 53:

?n = 11, ?start = a, ?to = e, ?left = 1, ?end = 15, ?next = 12, ?less = 0

- runs(11, a, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 0 = 1 - 1

### runs(11, a, e, 1)

Clause 17, line 44:

?n = 10, ?start = a, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 11, ?left = 1

- wet(10, a, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(14, a, e)

Clause 19, line 62:

?n = 14, ?start = a, ?to = e

- runs(14, a, e, 0)

### runs(14, a, e, 0)

Clause 18, line 53:

?n = 13, ?start = a, ?to = e, ?left = 1, ?end = 15, ?next = 14, ?less = 0

- runs(13, a, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 0 = 1 - 1

### runs(13, a, e, 1)

Clause 17, line 44:

?n = 12, ?start = a, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 13, ?left = 1

- wet(12, a, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(15, f, d)

Clause 19, line 62:

?n = 15, ?start = f, ?to = d

- runs(15, f, d, 0)

### runs(15, f, d, 0)

Clause 18, line 53:

?n = 14, ?start = f, ?to = d, ?left = 1, ?end = 15, ?next = 15, ?less = 0

- runs(14, f, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 0 = 1 - 1

### runs(14, f, d, 1)

Clause 17, line 44:

?n = 13, ?start = f, ?from = e, ?to = d, ?length = 2, ?end = 15, ?next = 14, ?left = 1

- wet(13, f, e)
- way(e, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(14, f, d)

Clause 19, line 62:

?n = 14, ?start = f, ?to = d

- runs(14, f, d, 0)

### runs(14, f, d, 0)

Clause 18, line 53:

?n = 13, ?start = f, ?to = d, ?left = 1, ?end = 15, ?next = 14, ?less = 0

- runs(13, f, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 0 = 1 - 1

### runs(13, f, d, 1)

Clause 17, line 44:

?n = 12, ?start = f, ?from = e, ?to = d, ?length = 2, ?end = 15, ?next = 13, ?left = 1

- wet(12, f, e)
- way(e, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(13, f, c)

Clause 19, line 62:

?n = 13, ?start = f, ?to = c

- runs(13, f, c, 0)

### runs(13, f, c, 0)

Clause 17, line 44:

?n = 12, ?start = f, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 13, ?left = 0

- wet(12, f, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(15, a, c)

Clause 19, line 62:

?n = 15, ?start = a, ?to = c

- runs(15, a, c, 0)

### runs(15, a, c, 0)

Clause 17, line 44:

?n = 14, ?start = a, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 15, ?left = 0

- wet(14, a, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(12, f, c)

Clause 19, line 62:

?n = 12, ?start = f, ?to = c

- runs(12, f, c, 0)

### runs(12, f, c, 0)

Clause 17, line 44:

?n = 11, ?start = f, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 12, ?left = 0

- wet(11, f, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(15, f, c)

Clause 19, line 62:

?n = 15, ?start = f, ?to = c

- runs(15, f, c, 0)

### runs(15, f, c, 0)

Clause 17, line 44:

?n = 14, ?start = f, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 15, ?left = 0

- wet(14, f, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(14, a, d)

Clause 19, line 62:

?n = 14, ?start = a, ?to = d

- runs(14, a, d, 0)

### runs(14, a, d, 0)

Clause 18, line 53:

?n = 13, ?start = a, ?to = d, ?left = 1, ?end = 15, ?next = 14, ?less = 0

- runs(13, a, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 0 = 1 - 1

### runs(13, a, d, 1)

Clause 18, line 53:

?n = 12, ?start = a, ?to = d, ?left = 2, ?end = 15, ?next = 13, ?less = 1

- runs(12, a, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 1 = 2 - 1

### runs(12, a, d, 2)

Clause 18, line 53:

?n = 11, ?start = a, ?to = d, ?left = 3, ?end = 15, ?next = 12, ?less = 2

- runs(11, a, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 2 = 3 - 1

### runs(11, a, d, 3)

Clause 18, line 53:

?n = 10, ?start = a, ?to = d, ?left = 4, ?end = 15, ?next = 11, ?less = 3

- runs(10, a, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 3 = 4 - 1

### runs(10, a, d, 4)

Clause 18, line 53:

?n = 9, ?start = a, ?to = d, ?left = 5, ?end = 15, ?next = 10, ?less = 4

- runs(9, a, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 4 = 5 - 1

### runs(9, a, d, 5)

Clause 18, line 53:

?n = 8, ?start = a, ?to = d, ?left = 6, ?end = 15, ?next = 9, ?less = 5

- runs(8, a, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 5 = 6 - 1

### runs(8, a, d, 6)

Clause 18, line 53:

?n = 7, ?start = a, ?to = d, ?left = 7, ?end = 15, ?next = 8, ?less = 6

- runs(7, a, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 6 = 7 - 1

### runs(7, a, d, 7)

Clause 17, line 44:

?n = 6, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 7, ?left = 7

- wet(6, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 7 = 8 - 1

### wet(15, f, f)

Clause 19, line 62:

?n = 15, ?start = f, ?to = f

- runs(15, f, f, 0)

### runs(15, f, f, 0)

Clause 18, line 53:

?n = 14, ?start = f, ?to = f, ?left = 1, ?end = 15, ?next = 15, ?less = 0

- runs(14, f, f, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 0 = 1 - 1

### runs(14, f, f, 1)

Clause 18, line 53:

?n = 13, ?start = f, ?to = f, ?left = 2, ?end = 15, ?next = 14, ?less = 1

- runs(13, f, f, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 1 = 2 - 1

### runs(13, f, f, 2)

Clause 18, line 53:

?n = 12, ?start = f, ?to = f, ?left = 3, ?end = 15, ?next = 13, ?less = 2

- runs(12, f, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 2 = 3 - 1

### runs(12, f, f, 3)

Clause 18, line 53:

?n = 11, ?start = f, ?to = f, ?left = 4, ?end = 15, ?next = 12, ?less = 3

- runs(11, f, f, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 3 = 4 - 1

### runs(11, f, f, 4)

Clause 18, line 53:

?n = 10, ?start = f, ?to = f, ?left = 5, ?end = 15, ?next = 11, ?less = 4

- runs(10, f, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 4 = 5 - 1

### runs(10, f, f, 5)

Clause 17, line 44:

?n = 9, ?start = f, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 10, ?left = 5

- wet(9, f, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 5 = 6 - 1

### wet(14, f, a)

Clause 19, line 62:

?n = 14, ?start = f, ?to = a

- runs(14, f, a, 0)

### runs(14, f, a, 0)

Clause 18, line 53:

?n = 13, ?start = f, ?to = a, ?left = 1, ?end = 15, ?next = 14, ?less = 0

- runs(13, f, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 0 = 1 - 1

### runs(13, f, a, 1)

Clause 18, line 53:

?n = 12, ?start = f, ?to = a, ?left = 2, ?end = 15, ?next = 13, ?less = 1

- runs(12, f, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 1 = 2 - 1

### runs(12, f, a, 2)

Clause 18, line 53:

?n = 11, ?start = f, ?to = a, ?left = 3, ?end = 15, ?next = 12, ?less = 2

- runs(11, f, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 2 = 3 - 1

### runs(11, f, a, 3)

Clause 17, line 44:

?n = 10, ?start = f, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 11, ?left = 3

- wet(10, f, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 3 = 4 - 1

### wet(14, f, e)

Clause 19, line 62:

?n = 14, ?start = f, ?to = e

- runs(14, f, e, 0)

### runs(14, f, e, 0)

Clause 18, line 53:

?n = 13, ?start = f, ?to = e, ?left = 1, ?end = 15, ?next = 14, ?less = 0

- runs(13, f, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 0 = 1 - 1

### runs(13, f, e, 1)

Clause 18, line 53:

?n = 12, ?start = f, ?to = e, ?left = 2, ?end = 15, ?next = 13, ?less = 1

- runs(12, f, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 1 = 2 - 1

### runs(12, f, e, 2)

Clause 17, line 44:

?n = 11, ?start = f, ?from = f, ?to = e, ?length = 3, ?end = 15, ?next = 12, ?left = 2

- wet(11, f, f)
- way(f, e, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 2 = 3 - 1

### wet(14, a, f)

Clause 19, line 62:

?n = 14, ?start = a, ?to = f

- runs(14, a, f, 0)

### runs(14, a, f, 0)

Clause 18, line 53:

?n = 13, ?start = a, ?to = f, ?left = 1, ?end = 15, ?next = 14, ?less = 0

- runs(13, a, f, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 0 = 1 - 1

### runs(13, a, f, 1)

Clause 18, line 53:

?n = 12, ?start = a, ?to = f, ?left = 2, ?end = 15, ?next = 13, ?less = 1

- runs(12, a, f, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 1 = 2 - 1

### runs(12, a, f, 2)

Clause 17, line 44:

?n = 11, ?start = a, ?from = e, ?to = f, ?length = 3, ?end = 15, ?next = 12, ?left = 2

- wet(11, a, e)
- way(e, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 2 = 3 - 1

### wet(13, a, e)

Clause 19, line 62:

?n = 13, ?start = a, ?to = e

- runs(13, a, e, 0)

### runs(13, a, e, 0)

Clause 18, line 53:

?n = 12, ?start = a, ?to = e, ?left = 1, ?end = 15, ?next = 13, ?less = 0

- runs(12, a, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 0 = 1 - 1

### runs(12, a, e, 1)

Clause 17, line 44:

?n = 11, ?start = a, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 12, ?left = 1

- wet(11, a, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(15, a, e)

Clause 19, line 62:

?n = 15, ?start = a, ?to = e

- runs(15, a, e, 0)

### runs(15, a, e, 0)

Clause 18, line 53:

?n = 14, ?start = a, ?to = e, ?left = 1, ?end = 15, ?next = 15, ?less = 0

- runs(14, a, e, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 0 = 1 - 1

### runs(14, a, e, 1)

Clause 17, line 44:

?n = 13, ?start = a, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 14, ?left = 1

- wet(13, a, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(13, f, b)

Clause 19, line 62:

?n = 13, ?start = f, ?to = b

- runs(13, f, b, 0)

### runs(13, f, b, 0)

Clause 17, line 44:

?n = 12, ?start = f, ?from = c, ?to = b, ?length = 1, ?end = 15, ?next = 13, ?left = 0

- wet(12, f, c)
- way(c, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 0 = 1 - 1

### wet(15, a, d)

Clause 19, line 62:

?n = 15, ?start = a, ?to = d

- runs(15, a, d, 0)

### runs(15, a, d, 0)

Clause 18, line 53:

?n = 14, ?start = a, ?to = d, ?left = 1, ?end = 15, ?next = 15, ?less = 0

- runs(14, a, d, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 0 = 1 - 1

### runs(14, a, d, 1)

Clause 18, line 53:

?n = 13, ?start = a, ?to = d, ?left = 2, ?end = 15, ?next = 14, ?less = 1

- runs(13, a, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 1 = 2 - 1

### runs(13, a, d, 2)

Clause 18, line 53:

?n = 12, ?start = a, ?to = d, ?left = 3, ?end = 15, ?next = 13, ?less = 2

- runs(12, a, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 2 = 3 - 1

### runs(12, a, d, 3)

Clause 18, line 53:

?n = 11, ?start = a, ?to = d, ?left = 4, ?end = 15, ?next = 12, ?less = 3

- runs(11, a, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 3 = 4 - 1

### runs(11, a, d, 4)

Clause 17, line 44:

?n = 10, ?start = a, ?from = b, ?to = d, ?length = 5, ?end = 15, ?next = 11, ?left = 4

- wet(10, a, b)
- way(b, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 4 = 5 - 1

### wet(15, f, b)

Clause 19, line 62:

?n = 15, ?start = f, ?to = b

- runs(15, f, b, 0)

### runs(15, f, b, 0)

Clause 18, line 53:

?n = 14, ?start = f, ?to = b, ?left = 1, ?end = 15, ?next = 15, ?less = 0

- runs(14, f, b, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 0 = 1 - 1

### runs(14, f, b, 1)

Clause 18, line 53:

?n = 13, ?start = f, ?to = b, ?left = 2, ?end = 15, ?next = 14, ?less = 1

- runs(13, f, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 1 = 2 - 1

### runs(13, f, b, 2)

Clause 18, line 53:

?n = 12, ?start = f, ?to = b, ?left = 3, ?end = 15, ?next = 13, ?less = 2

- runs(12, f, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 2 = 3 - 1

### runs(12, f, b, 3)

Clause 18, line 53:

?n = 11, ?start = f, ?to = b, ?left = 4, ?end = 15, ?next = 12, ?less = 3

- runs(11, f, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 3 = 4 - 1

### runs(11, f, b, 4)

Clause 17, line 44:

?n = 10, ?start = f, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 11, ?left = 4

- wet(10, f, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 4 = 5 - 1

### wet(15, a, f)

Clause 19, line 62:

?n = 15, ?start = a, ?to = f

- runs(15, a, f, 0)

### runs(15, a, f, 0)

Clause 18, line 53:

?n = 14, ?start = a, ?to = f, ?left = 1, ?end = 15, ?next = 15, ?less = 0

- runs(14, a, f, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 0 = 1 - 1

### runs(14, a, f, 1)

Clause 18, line 53:

?n = 13, ?start = a, ?to = f, ?left = 2, ?end = 15, ?next = 14, ?less = 1

- runs(13, a, f, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 1 = 2 - 1

### runs(13, a, f, 2)

Clause 17, line 44:

?n = 12, ?start = a, ?from = e, ?to = f, ?length = 3, ?end = 15, ?next = 13, ?left = 2

- wet(12, a, e)
- way(e, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 2 = 3 - 1

### wet(15, f, a)

Clause 19, line 62:

?n = 15, ?start = f, ?to = a

- runs(15, f, a, 0)

### runs(15, f, a, 0)

Clause 18, line 53:

?n = 14, ?start = f, ?to = a, ?left = 1, ?end = 15, ?next = 15, ?less = 0

- runs(14, f, a, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 0 = 1 - 1

### runs(14, f, a, 1)

Clause 17, line 44:

?n = 13, ?start = f, ?from = c, ?to = a, ?length = 2, ?end = 15, ?next = 14, ?left = 1

- wet(13, f, c)
- way(c, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 1 = 2 - 1

### wet(14, f, c)

Clause 19, line 62:

?n = 14, ?start = f, ?to = c

- runs(14, f, c, 0)

### runs(14, f, c, 0)

Clause 17, line 44:

?n = 13, ?start = f, ?from = b, ?to = c, ?length = 1, ?end = 15, ?next = 14, ?left = 0

- wet(13, f, b)
- way(b, c, 1)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 0 = 1 - 1

### later(4, a, a)

Clause 20, line 68:

?n = 4, ?start = a, ?place = a, ?m = 0

- wet(4, a, a)
- wet(0, a, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 4

### later(4, a, c)

Clause 20, line 68:

?n = 4, ?start = a, ?place = c, ?m = 2

- wet(4, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 4

### later(4, a, b)

Clause 20, line 68:

?n = 4, ?start = a, ?place = b, ?m = 3

- wet(4, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 4

### later(6, a, c)

Clause 20, line 68:

?n = 6, ?start = a, ?place = c, ?m = 2

- wet(6, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 6

### later(5, a, b)

Clause 20, line 68:

?n = 5, ?start = a, ?place = b, ?m = 3

- wet(5, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 5

### later(5, a, c)

Clause 20, line 68:

?n = 5, ?start = a, ?place = c, ?m = 2

- wet(5, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 5

### later(7, a, b)

Clause 20, line 68:

?n = 7, ?start = a, ?place = b, ?m = 3

- wet(7, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 7

### later(6, f, f)

Clause 20, line 68:

?n = 6, ?start = f, ?place = f, ?m = 0

- wet(6, f, f)
- wet(0, f, f)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 6

### later(6, a, a)

Clause 20, line 68:

?n = 6, ?start = a, ?place = a, ?m = 0

- wet(6, a, a)
- wet(0, a, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 6

### later(7, f, e)

Clause 20, line 68:

?n = 7, ?start = f, ?place = e, ?m = 3

- wet(7, f, e)
- wet(3, f, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 7

### later(8, a, a)

Clause 20, line 68:

?n = 8, ?start = a, ?place = a, ?m = 0

- wet(8, a, a)
- wet(0, a, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 8

### later(6, a, b)

Clause 20, line 68:

?n = 6, ?start = a, ?place = b, ?m = 3

- wet(6, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 6

### later(8, a, c)

Clause 20, line 68:

?n = 8, ?start = a, ?place = c, ?m = 2

- wet(8, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 8

### later(6, f, d)

Clause 20, line 68:

?n = 6, ?start = f, ?place = d, ?m = 5

- wet(6, f, d)
- wet(5, f, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 5 \< 6

### later(7, a, a)

Clause 20, line 68:

?n = 7, ?start = a, ?place = a, ?m = 0

- wet(7, a, a)
- wet(0, a, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 7

### later(8, a, b)

Clause 20, line 68:

?n = 8, ?start = a, ?place = b, ?m = 3

- wet(8, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 8

### later(9, f, d)

Clause 20, line 68:

?n = 9, ?start = f, ?place = d, ?m = 5

- wet(9, f, d)
- wet(5, f, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 5 \< 9

### later(10, a, c)

Clause 20, line 68:

?n = 10, ?start = a, ?place = c, ?m = 2

- wet(10, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 10

### later(7, a, c)

Clause 20, line 68:

?n = 7, ?start = a, ?place = c, ?m = 2

- wet(7, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 7

### later(9, a, b)

Clause 20, line 68:

?n = 9, ?start = a, ?place = b, ?m = 3

- wet(9, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 9

### later(9, a, c)

Clause 20, line 68:

?n = 9, ?start = a, ?place = c, ?m = 2

- wet(9, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 9

### later(11, a, b)

Clause 20, line 68:

?n = 11, ?start = a, ?place = b, ?m = 3

- wet(11, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 11

### later(9, f, e)

Clause 20, line 68:

?n = 9, ?start = f, ?place = e, ?m = 3

- wet(9, f, e)
- wet(3, f, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 9

### later(10, f, f)

Clause 20, line 68:

?n = 10, ?start = f, ?place = f, ?m = 0

- wet(10, f, f)
- wet(0, f, f)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 10

### later(10, a, a)

Clause 20, line 68:

?n = 10, ?start = a, ?place = a, ?m = 0

- wet(10, a, a)
- wet(0, a, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 10

### later(8, f, e)

Clause 20, line 68:

?n = 8, ?start = f, ?place = e, ?m = 3

- wet(8, f, e)
- wet(3, f, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 8

### later(11, f, e)

Clause 20, line 68:

?n = 11, ?start = f, ?place = e, ?m = 3

- wet(11, f, e)
- wet(3, f, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 11

### later(12, a, a)

Clause 20, line 68:

?n = 12, ?start = a, ?place = a, ?m = 0

- wet(12, a, a)
- wet(0, a, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 12

### later(10, a, b)

Clause 20, line 68:

?n = 10, ?start = a, ?place = b, ?m = 3

- wet(10, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 10

### later(12, a, c)

Clause 20, line 68:

?n = 12, ?start = a, ?place = c, ?m = 2

- wet(12, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 12

### later(9, a, d)

Clause 20, line 68:

?n = 9, ?start = a, ?place = d, ?m = 8

- wet(9, a, d)
- wet(8, a, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 8 \< 9

### later(9, a, a)

Clause 20, line 68:

?n = 9, ?start = a, ?place = a, ?m = 0

- wet(9, a, a)
- wet(0, a, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 9

### later(11, a, a)

Clause 20, line 68:

?n = 11, ?start = a, ?place = a, ?m = 0

- wet(11, a, a)
- wet(0, a, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 11

### later(12, a, b)

Clause 20, line 68:

?n = 12, ?start = a, ?place = b, ?m = 3

- wet(12, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 12

### later(11, f, d)

Clause 20, line 68:

?n = 11, ?start = f, ?place = d, ?m = 5

- wet(11, f, d)
- wet(5, f, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 5 \< 11

### later(10, f, d)

Clause 20, line 68:

?n = 10, ?start = f, ?place = d, ?m = 5

- wet(10, f, d)
- wet(5, f, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 5 \< 10

### later(13, f, d)

Clause 20, line 68:

?n = 13, ?start = f, ?place = d, ?m = 5

- wet(13, f, d)
- wet(5, f, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 5 \< 13

### later(14, a, c)

Clause 20, line 68:

?n = 14, ?start = a, ?place = c, ?m = 2

- wet(14, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 14

### later(11, a, c)

Clause 20, line 68:

?n = 11, ?start = a, ?place = c, ?m = 2

- wet(11, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 11

### later(13, a, b)

Clause 20, line 68:

?n = 13, ?start = a, ?place = b, ?m = 3

- wet(13, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 13

### later(13, a, c)

Clause 20, line 68:

?n = 13, ?start = a, ?place = c, ?m = 2

- wet(13, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 13

### later(15, a, b)

Clause 20, line 68:

?n = 15, ?start = a, ?place = b, ?m = 3

- wet(15, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 15

### later(10, a, d)

Clause 20, line 68:

?n = 10, ?start = a, ?place = d, ?m = 8

- wet(10, a, d)
- wet(8, a, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 8 \< 10

### later(11, f, f)

Clause 20, line 68:

?n = 11, ?start = f, ?place = f, ?m = 0

- wet(11, f, f)
- wet(0, f, f)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 11

### later(12, a, d)

Clause 20, line 68:

?n = 12, ?start = a, ?place = d, ?m = 8

- wet(12, a, d)
- wet(8, a, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 8 \< 12

### later(12, f, f)

Clause 20, line 68:

?n = 12, ?start = f, ?place = f, ?m = 0

- wet(12, f, f)
- wet(0, f, f)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 12

### later(13, f, e)

Clause 20, line 68:

?n = 13, ?start = f, ?place = e, ?m = 3

- wet(13, f, e)
- wet(3, f, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 13

### later(14, f, f)

Clause 20, line 68:

?n = 14, ?start = f, ?place = f, ?m = 0

- wet(14, f, f)
- wet(0, f, f)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 14

### later(14, a, a)

Clause 20, line 68:

?n = 14, ?start = a, ?place = a, ?m = 0

- wet(14, a, a)
- wet(0, a, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 14

### later(11, a, e)

Clause 20, line 68:

?n = 11, ?start = a, ?place = e, ?m = 10

- wet(11, a, e)
- wet(10, a, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 10 \< 11

### later(12, f, e)

Clause 20, line 68:

?n = 12, ?start = f, ?place = e, ?m = 3

- wet(12, f, e)
- wet(3, f, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 12

### later(15, f, e)

Clause 20, line 68:

?n = 15, ?start = f, ?place = e, ?m = 3

- wet(15, f, e)
- wet(3, f, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 15

### later(12, f, b)

Clause 20, line 68:

?n = 12, ?start = f, ?place = b, ?m = 10

- wet(12, f, b)
- wet(10, f, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 10 \< 12

### later(14, a, b)

Clause 20, line 68:

?n = 14, ?start = a, ?place = b, ?m = 3

- wet(14, a, b)
- wet(3, a, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 14

### later(12, f, d)

Clause 20, line 68:

?n = 12, ?start = f, ?place = d, ?m = 5

- wet(12, f, d)
- wet(5, f, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 5 \< 12

### later(11, a, d)

Clause 20, line 68:

?n = 11, ?start = a, ?place = d, ?m = 8

- wet(11, a, d)
- wet(8, a, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 8 \< 11

### later(11, f, b)

Clause 20, line 68:

?n = 11, ?start = f, ?place = b, ?m = 10

- wet(11, f, b)
- wet(10, f, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 10 \< 11

### later(13, a, d)

Clause 20, line 68:

?n = 13, ?start = a, ?place = d, ?m = 8

- wet(13, a, d)
- wet(8, a, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 8 \< 13

### later(14, f, b)

Clause 20, line 68:

?n = 14, ?start = f, ?place = b, ?m = 10

- wet(14, f, b)
- wet(10, f, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 10 \< 14

### later(13, a, a)

Clause 20, line 68:

?n = 13, ?start = a, ?place = a, ?m = 0

- wet(13, a, a)
- wet(0, a, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 13

### later(15, a, a)

Clause 20, line 68:

?n = 15, ?start = a, ?place = a, ?m = 0

- wet(15, a, a)
- wet(0, a, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 15

### later(12, a, e)

Clause 20, line 68:

?n = 12, ?start = a, ?place = e, ?m = 10

- wet(12, a, e)
- wet(10, a, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 10 \< 12

### later(14, a, e)

Clause 20, line 68:

?n = 14, ?start = a, ?place = e, ?m = 10

- wet(14, a, e)
- wet(10, a, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 10 \< 14

### later(15, f, d)

Clause 20, line 68:

?n = 15, ?start = f, ?place = d, ?m = 5

- wet(15, f, d)
- wet(5, f, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 5 \< 15

### later(14, f, d)

Clause 20, line 68:

?n = 14, ?start = f, ?place = d, ?m = 5

- wet(14, f, d)
- wet(5, f, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 5 \< 14

### later(13, f, c)

Clause 20, line 68:

?n = 13, ?start = f, ?place = c, ?m = 11

- wet(13, f, c)
- wet(11, f, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 11 \< 13

### later(15, a, c)

Clause 20, line 68:

?n = 15, ?start = a, ?place = c, ?m = 2

- wet(15, a, c)
- wet(2, a, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 2 \< 15

### later(12, f, c)

Clause 20, line 68:

?n = 12, ?start = f, ?place = c, ?m = 11

- wet(12, f, c)
- wet(11, f, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 11 \< 12

### later(15, f, c)

Clause 20, line 68:

?n = 15, ?start = f, ?place = c, ?m = 11

- wet(15, f, c)
- wet(11, f, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 11 \< 15

### later(14, a, d)

Clause 20, line 68:

?n = 14, ?start = a, ?place = d, ?m = 8

- wet(14, a, d)
- wet(8, a, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 8 \< 14

### later(15, f, f)

Clause 20, line 68:

?n = 15, ?start = f, ?place = f, ?m = 0

- wet(15, f, f)
- wet(0, f, f)
- ?m must be a number or a date
- ?n must be a number or a date
- 0 \< 15

### later(14, f, a)

Clause 20, line 68:

?n = 14, ?start = f, ?place = a, ?m = 13

- wet(14, f, a)
- wet(13, f, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 13 \< 14

### later(14, f, e)

Clause 20, line 68:

?n = 14, ?start = f, ?place = e, ?m = 3

- wet(14, f, e)
- wet(3, f, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 3 \< 14

### later(14, a, f)

Clause 20, line 68:

?n = 14, ?start = a, ?place = f, ?m = 13

- wet(14, a, f)
- wet(13, a, f)
- ?m must be a number or a date
- ?n must be a number or a date
- 13 \< 14

### later(13, a, e)

Clause 20, line 68:

?n = 13, ?start = a, ?place = e, ?m = 10

- wet(13, a, e)
- wet(10, a, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 10 \< 13

### later(15, a, e)

Clause 20, line 68:

?n = 15, ?start = a, ?place = e, ?m = 10

- wet(15, a, e)
- wet(10, a, e)
- ?m must be a number or a date
- ?n must be a number or a date
- 10 \< 15

### later(13, f, b)

Clause 20, line 68:

?n = 13, ?start = f, ?place = b, ?m = 10

- wet(13, f, b)
- wet(10, f, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 10 \< 13

### later(15, a, d)

Clause 20, line 68:

?n = 15, ?start = a, ?place = d, ?m = 8

- wet(15, a, d)
- wet(8, a, d)
- ?m must be a number or a date
- ?n must be a number or a date
- 8 \< 15

### later(15, f, b)

Clause 20, line 68:

?n = 15, ?start = f, ?place = b, ?m = 10

- wet(15, f, b)
- wet(10, f, b)
- ?m must be a number or a date
- ?n must be a number or a date
- 10 \< 15

### later(15, a, f)

Clause 20, line 68:

?n = 15, ?start = a, ?place = f, ?m = 13

- wet(15, a, f)
- wet(13, a, f)
- ?m must be a number or a date
- ?n must be a number or a date
- 13 \< 15

### later(15, f, a)

Clause 20, line 68:

?n = 15, ?start = f, ?place = a, ?m = 13

- wet(15, f, a)
- wet(13, f, a)
- ?m must be a number or a date
- ?n must be a number or a date
- 13 \< 15

### later(14, f, c)

Clause 20, line 68:

?n = 14, ?start = f, ?place = c, ?m = 11

- wet(14, f, c)
- wet(11, f, c)
- ?m must be a number or a date
- ?n must be a number or a date
- 11 \< 14

### runs(3, a, e, 9)

Clause 17, line 44:

?n = 2, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 3, ?left = 9

- wet(2, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?end must be a number or a date
- 3 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(4, a, e, 8)

Clause 18, line 53:

?n = 3, ?start = a, ?to = e, ?left = 9, ?end = 15, ?next = 4, ?less = 8

- runs(3, a, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 4 = 3 + 1
- ?end must be a number or a date
- 4 \<= 15
- 8 = 9 - 1

### runs(4, f, c, 9)

Clause 17, line 44:

?n = 3, ?start = f, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 4, ?left = 9

- wet(3, f, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?end must be a number or a date
- 4 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(5, a, e, 7)

Clause 18, line 53:

?n = 4, ?start = a, ?to = e, ?left = 8, ?end = 15, ?next = 5, ?less = 7

- runs(4, a, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- 7 = 8 - 1

### runs(5, f, c, 8)

Clause 18, line 53:

?n = 4, ?start = f, ?to = c, ?left = 9, ?end = 15, ?next = 5, ?less = 8

- runs(4, f, c, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- 8 = 9 - 1

### runs(5, a, d, 7)

Clause 17, line 44:

?n = 4, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 5, ?left = 7

- wet(4, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(5, a, e, 9)

Clause 17, line 44:

?n = 4, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 5, ?left = 9

- wet(4, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(5, a, a, 3)

Clause 17, line 44:

?n = 4, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 5, ?left = 3

- wet(4, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?end must be a number or a date
- 5 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(6, f, c, 7)

Clause 17, line 44:

?n = 5, ?start = f, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 6, ?left = 7

- wet(5, f, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(7, a, e, 9)

Clause 17, line 44:

?n = 6, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 7, ?left = 9

- wet(6, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(6, a, e, 6)

Clause 18, line 53:

?n = 5, ?start = a, ?to = e, ?left = 7, ?end = 15, ?next = 6, ?less = 6

- runs(5, a, e, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 6 = 7 - 1

### runs(6, a, d, 6)

Clause 18, line 53:

?n = 5, ?start = a, ?to = d, ?left = 7, ?end = 15, ?next = 6, ?less = 6

- runs(5, a, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 6 = 7 - 1

### runs(6, a, e, 8)

Clause 18, line 53:

?n = 5, ?start = a, ?to = e, ?left = 9, ?end = 15, ?next = 6, ?less = 8

- runs(5, a, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 8 = 9 - 1

### runs(6, a, a, 2)

Clause 18, line 53:

?n = 5, ?start = a, ?to = a, ?left = 3, ?end = 15, ?next = 6, ?less = 2

- runs(5, a, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- 2 = 3 - 1

### runs(7, f, c, 6)

Clause 18, line 53:

?n = 6, ?start = f, ?to = c, ?left = 7, ?end = 15, ?next = 7, ?less = 6

- runs(6, f, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 6 = 7 - 1

### runs(8, a, e, 8)

Clause 18, line 53:

?n = 7, ?start = a, ?to = e, ?left = 9, ?end = 15, ?next = 8, ?less = 8

- runs(7, a, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 8 = 9 - 1

### runs(6, a, d, 7)

Clause 17, line 44:

?n = 5, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 6, ?left = 7

- wet(5, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(6, a, e, 9)

Clause 17, line 44:

?n = 5, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 6, ?left = 9

- wet(5, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?end must be a number or a date
- 6 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(7, a, b, 3)

Clause 17, line 44:

?n = 6, ?start = a, ?from = a, ?to = b, ?length = 4, ?end = 15, ?next = 7, ?left = 3

- wet(6, a, a)
- way(a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(7, a, c, 1)

Clause 17, line 44:

?n = 6, ?start = a, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 7, ?left = 1

- wet(6, a, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 1 = 2 - 1

### runs(8, f, c, 9)

Clause 17, line 44:

?n = 7, ?start = f, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 8, ?left = 9

- wet(7, f, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(7, a, e, 5)

Clause 18, line 53:

?n = 6, ?start = a, ?to = e, ?left = 6, ?end = 15, ?next = 7, ?less = 5

- runs(6, a, e, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 5 = 6 - 1

### runs(7, a, d, 5)

Clause 18, line 53:

?n = 6, ?start = a, ?to = d, ?left = 6, ?end = 15, ?next = 7, ?less = 5

- runs(6, a, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 5 = 6 - 1

### runs(7, a, e, 7)

Clause 18, line 53:

?n = 6, ?start = a, ?to = e, ?left = 8, ?end = 15, ?next = 7, ?less = 7

- runs(6, a, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 7 = 8 - 1

### runs(8, f, c, 5)

Clause 18, line 53:

?n = 7, ?start = f, ?to = c, ?left = 6, ?end = 15, ?next = 8, ?less = 5

- runs(7, f, c, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 5 = 6 - 1

### runs(9, a, e, 7)

Clause 18, line 53:

?n = 8, ?start = a, ?to = e, ?left = 8, ?end = 15, ?next = 9, ?less = 7

- runs(8, a, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 7 = 8 - 1

### runs(7, a, d, 6)

Clause 18, line 53:

?n = 6, ?start = a, ?to = d, ?left = 7, ?end = 15, ?next = 7, ?less = 6

- runs(6, a, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 6 = 7 - 1

### runs(7, a, e, 8)

Clause 18, line 53:

?n = 6, ?start = a, ?to = e, ?left = 9, ?end = 15, ?next = 7, ?less = 8

- runs(6, a, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- 8 = 9 - 1

### runs(8, a, b, 2)

Clause 18, line 53:

?n = 7, ?start = a, ?to = b, ?left = 3, ?end = 15, ?next = 8, ?less = 2

- runs(7, a, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 2 = 3 - 1

### runs(9, f, c, 8)

Clause 18, line 53:

?n = 8, ?start = f, ?to = c, ?left = 9, ?end = 15, ?next = 9, ?less = 8

- runs(8, f, c, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 8 = 9 - 1

### runs(7, a, a, 3)

Clause 17, line 44:

?n = 6, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 7, ?left = 3

- wet(6, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(9, a, d, 7)

Clause 17, line 44:

?n = 8, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 9, ?left = 7

- wet(8, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(9, a, e, 9)

Clause 17, line 44:

?n = 8, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 9, ?left = 9

- wet(8, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(7, f, f, 5)

Clause 17, line 44:

?n = 6, ?start = f, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 7, ?left = 5

- wet(6, f, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(7, f, c, 7)

Clause 17, line 44:

?n = 6, ?start = f, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 7, ?left = 7

- wet(6, f, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?end must be a number or a date
- 7 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(8, a, b, 3)

Clause 17, line 44:

?n = 7, ?start = a, ?from = a, ?to = b, ?length = 4, ?end = 15, ?next = 8, ?left = 3

- wet(7, a, a)
- way(a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(8, a, c, 1)

Clause 17, line 44:

?n = 7, ?start = a, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 8, ?left = 1

- wet(7, a, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- ?length must be a number
- 1 = 2 - 1

### runs(9, a, a, 3)

Clause 17, line 44:

?n = 8, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 9, ?left = 3

- wet(8, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(10, f, c, 7)

Clause 17, line 44:

?n = 9, ?start = f, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 10, ?left = 7

- wet(9, f, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(11, a, d, 7)

Clause 17, line 44:

?n = 10, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 11, ?left = 7

- wet(10, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(11, a, e, 9)

Clause 17, line 44:

?n = 10, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 11, ?left = 9

- wet(10, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(8, a, e, 4)

Clause 18, line 53:

?n = 7, ?start = a, ?to = e, ?left = 5, ?end = 15, ?next = 8, ?less = 4

- runs(7, a, e, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 4 = 5 - 1

### runs(8, a, e, 6)

Clause 18, line 53:

?n = 7, ?start = a, ?to = e, ?left = 7, ?end = 15, ?next = 8, ?less = 6

- runs(7, a, e, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 6 = 7 - 1

### runs(9, f, c, 4)

Clause 18, line 53:

?n = 8, ?start = f, ?to = c, ?left = 5, ?end = 15, ?next = 9, ?less = 4

- runs(8, f, c, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 4 = 5 - 1

### runs(10, a, e, 6)

Clause 18, line 53:

?n = 9, ?start = a, ?to = e, ?left = 7, ?end = 15, ?next = 10, ?less = 6

- runs(9, a, e, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 6 = 7 - 1

### runs(8, a, d, 5)

Clause 18, line 53:

?n = 7, ?start = a, ?to = d, ?left = 6, ?end = 15, ?next = 8, ?less = 5

- runs(7, a, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 5 = 6 - 1

### runs(8, a, e, 7)

Clause 18, line 53:

?n = 7, ?start = a, ?to = e, ?left = 8, ?end = 15, ?next = 8, ?less = 7

- runs(7, a, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 7 = 8 - 1

### runs(9, a, b, 1)

Clause 18, line 53:

?n = 8, ?start = a, ?to = b, ?left = 2, ?end = 15, ?next = 9, ?less = 1

- runs(8, a, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 1 = 2 - 1

### runs(8, a, a, 2)

Clause 18, line 53:

?n = 7, ?start = a, ?to = a, ?left = 3, ?end = 15, ?next = 8, ?less = 2

- runs(7, a, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 2 = 3 - 1

### runs(10, a, d, 6)

Clause 18, line 53:

?n = 9, ?start = a, ?to = d, ?left = 7, ?end = 15, ?next = 10, ?less = 6

- runs(9, a, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 6 = 7 - 1

### runs(10, a, e, 8)

Clause 18, line 53:

?n = 9, ?start = a, ?to = e, ?left = 9, ?end = 15, ?next = 10, ?less = 8

- runs(9, a, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 8 = 9 - 1

### runs(8, f, f, 4)

Clause 18, line 53:

?n = 7, ?start = f, ?to = f, ?left = 5, ?end = 15, ?next = 8, ?less = 4

- runs(7, f, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 4 = 5 - 1

### runs(8, f, c, 6)

Clause 18, line 53:

?n = 7, ?start = f, ?to = c, ?left = 7, ?end = 15, ?next = 8, ?less = 6

- runs(7, f, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- 6 = 7 - 1

### runs(9, a, b, 2)

Clause 18, line 53:

?n = 8, ?start = a, ?to = b, ?left = 3, ?end = 15, ?next = 9, ?less = 2

- runs(8, a, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 2 = 3 - 1

### runs(10, a, a, 2)

Clause 18, line 53:

?n = 9, ?start = a, ?to = a, ?left = 3, ?end = 15, ?next = 10, ?less = 2

- runs(9, a, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 2 = 3 - 1

### runs(11, f, c, 6)

Clause 18, line 53:

?n = 10, ?start = f, ?to = c, ?left = 7, ?end = 15, ?next = 11, ?less = 6

- runs(10, f, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 6 = 7 - 1

### runs(12, a, d, 6)

Clause 18, line 53:

?n = 11, ?start = a, ?to = d, ?left = 7, ?end = 15, ?next = 12, ?less = 6

- runs(11, a, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 6 = 7 - 1

### runs(12, a, e, 8)

Clause 18, line 53:

?n = 11, ?start = a, ?to = e, ?left = 9, ?end = 15, ?next = 12, ?less = 8

- runs(11, a, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 8 = 9 - 1

### runs(8, a, d, 7)

Clause 17, line 44:

?n = 7, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 8, ?left = 7

- wet(7, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(8, a, e, 9)

Clause 17, line 44:

?n = 7, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 8, ?left = 9

- wet(7, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?end must be a number or a date
- 8 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(10, a, d, 7)

Clause 17, line 44:

?n = 9, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 10, ?left = 7

- wet(9, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(10, a, e, 9)

Clause 17, line 44:

?n = 9, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 10, ?left = 9

- wet(9, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(12, a, d, 4)

Clause 17, line 44:

?n = 11, ?start = a, ?from = b, ?to = d, ?length = 5, ?end = 15, ?next = 12, ?left = 4

- wet(11, a, b)
- way(b, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(9, a, f, 5)

Clause 17, line 44:

?n = 8, ?start = a, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 9, ?left = 5

- wet(8, a, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(9, a, b, 4)

Clause 17, line 44:

?n = 8, ?start = a, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 9, ?left = 4

- wet(8, a, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(9, a, c, 7)

Clause 17, line 44:

?n = 8, ?start = a, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 9, ?left = 7

- wet(8, a, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(10, f, c, 9)

Clause 17, line 44:

?n = 9, ?start = f, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 10, ?left = 9

- wet(9, f, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(11, f, d, 5)

Clause 17, line 44:

?n = 10, ?start = f, ?from = f, ?to = d, ?length = 6, ?end = 15, ?next = 11, ?left = 5

- wet(10, f, f)
- way(f, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(11, a, b, 3)

Clause 17, line 44:

?n = 10, ?start = a, ?from = a, ?to = b, ?length = 4, ?end = 15, ?next = 11, ?left = 3

- wet(10, a, a)
- way(a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(11, a, c, 1)

Clause 17, line 44:

?n = 10, ?start = a, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 11, ?left = 1

- wet(10, a, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 1 = 2 - 1

### runs(9, f, c, 9)

Clause 17, line 44:

?n = 8, ?start = f, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 9, ?left = 9

- wet(8, f, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(12, f, c, 9)

Clause 17, line 44:

?n = 11, ?start = f, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 12, ?left = 9

- wet(11, f, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(13, a, b, 3)

Clause 17, line 44:

?n = 12, ?start = a, ?from = a, ?to = b, ?length = 4, ?end = 15, ?next = 13, ?left = 3

- wet(12, a, a)
- way(a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(9, a, e, 3)

Clause 18, line 53:

?n = 8, ?start = a, ?to = e, ?left = 4, ?end = 15, ?next = 9, ?less = 3

- runs(8, a, e, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 3 = 4 - 1

### runs(9, a, e, 5)

Clause 18, line 53:

?n = 8, ?start = a, ?to = e, ?left = 6, ?end = 15, ?next = 9, ?less = 5

- runs(8, a, e, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 5 = 6 - 1

### runs(10, f, c, 3)

Clause 18, line 53:

?n = 9, ?start = f, ?to = c, ?left = 4, ?end = 15, ?next = 10, ?less = 3

- runs(9, f, c, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 3 = 4 - 1

### runs(11, a, e, 5)

Clause 18, line 53:

?n = 10, ?start = a, ?to = e, ?left = 6, ?end = 15, ?next = 11, ?less = 5

- runs(10, a, e, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 5 = 6 - 1

### runs(9, a, e, 6)

Clause 18, line 53:

?n = 8, ?start = a, ?to = e, ?left = 7, ?end = 15, ?next = 9, ?less = 6

- runs(8, a, e, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 6 = 7 - 1

### runs(11, a, d, 5)

Clause 18, line 53:

?n = 10, ?start = a, ?to = d, ?left = 6, ?end = 15, ?next = 11, ?less = 5

- runs(10, a, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 5 = 6 - 1

### runs(11, a, e, 7)

Clause 18, line 53:

?n = 10, ?start = a, ?to = e, ?left = 8, ?end = 15, ?next = 11, ?less = 7

- runs(10, a, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 7 = 8 - 1

### runs(9, f, f, 3)

Clause 18, line 53:

?n = 8, ?start = f, ?to = f, ?left = 4, ?end = 15, ?next = 9, ?less = 3

- runs(8, f, f, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 3 = 4 - 1

### runs(9, f, c, 5)

Clause 18, line 53:

?n = 8, ?start = f, ?to = c, ?left = 6, ?end = 15, ?next = 9, ?less = 5

- runs(8, f, c, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 5 = 6 - 1

### runs(10, a, b, 1)

Clause 18, line 53:

?n = 9, ?start = a, ?to = b, ?left = 2, ?end = 15, ?next = 10, ?less = 1

- runs(9, a, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 1 = 2 - 1

### runs(12, f, c, 5)

Clause 18, line 53:

?n = 11, ?start = f, ?to = c, ?left = 6, ?end = 15, ?next = 12, ?less = 5

- runs(11, f, c, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 5 = 6 - 1

### runs(13, a, d, 5)

Clause 18, line 53:

?n = 12, ?start = a, ?to = d, ?left = 6, ?end = 15, ?next = 13, ?less = 5

- runs(12, a, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 5 = 6 - 1

### runs(13, a, e, 7)

Clause 18, line 53:

?n = 12, ?start = a, ?to = e, ?left = 8, ?end = 15, ?next = 13, ?less = 7

- runs(12, a, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 7 = 8 - 1

### runs(9, a, d, 6)

Clause 18, line 53:

?n = 8, ?start = a, ?to = d, ?left = 7, ?end = 15, ?next = 9, ?less = 6

- runs(8, a, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 6 = 7 - 1

### runs(9, a, e, 8)

Clause 18, line 53:

?n = 8, ?start = a, ?to = e, ?left = 9, ?end = 15, ?next = 9, ?less = 8

- runs(8, a, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 9 = 8 + 1
- ?end must be a number or a date
- 9 \<= 15
- 8 = 9 - 1

### runs(11, a, d, 6)

Clause 18, line 53:

?n = 10, ?start = a, ?to = d, ?left = 7, ?end = 15, ?next = 11, ?less = 6

- runs(10, a, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 6 = 7 - 1

### runs(11, a, e, 8)

Clause 18, line 53:

?n = 10, ?start = a, ?to = e, ?left = 9, ?end = 15, ?next = 11, ?less = 8

- runs(10, a, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 8 = 9 - 1

### runs(13, a, d, 3)

Clause 18, line 53:

?n = 12, ?start = a, ?to = d, ?left = 4, ?end = 15, ?next = 13, ?less = 3

- runs(12, a, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 3 = 4 - 1

### runs(10, a, f, 4)

Clause 18, line 53:

?n = 9, ?start = a, ?to = f, ?left = 5, ?end = 15, ?next = 10, ?less = 4

- runs(9, a, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 4 = 5 - 1

### runs(10, a, b, 3)

Clause 18, line 53:

?n = 9, ?start = a, ?to = b, ?left = 4, ?end = 15, ?next = 10, ?less = 3

- runs(9, a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 3 = 4 - 1

### runs(10, a, c, 6)

Clause 18, line 53:

?n = 9, ?start = a, ?to = c, ?left = 7, ?end = 15, ?next = 10, ?less = 6

- runs(9, a, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 6 = 7 - 1

### runs(11, f, c, 8)

Clause 18, line 53:

?n = 10, ?start = f, ?to = c, ?left = 9, ?end = 15, ?next = 11, ?less = 8

- runs(10, f, c, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 8 = 9 - 1

### runs(12, f, d, 4)

Clause 18, line 53:

?n = 11, ?start = f, ?to = d, ?left = 5, ?end = 15, ?next = 12, ?less = 4

- runs(11, f, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 4 = 5 - 1

### runs(12, a, b, 2)

Clause 18, line 53:

?n = 11, ?start = a, ?to = b, ?left = 3, ?end = 15, ?next = 12, ?less = 2

- runs(11, a, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 2 = 3 - 1

### runs(10, f, c, 8)

Clause 18, line 53:

?n = 9, ?start = f, ?to = c, ?left = 9, ?end = 15, ?next = 10, ?less = 8

- runs(9, f, c, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 8 = 9 - 1

### runs(13, f, c, 8)

Clause 18, line 53:

?n = 12, ?start = f, ?to = c, ?left = 9, ?end = 15, ?next = 13, ?less = 8

- runs(12, f, c, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 8 = 9 - 1

### runs(14, a, b, 2)

Clause 18, line 53:

?n = 13, ?start = a, ?to = b, ?left = 3, ?end = 15, ?next = 14, ?less = 2

- runs(13, a, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 2 = 3 - 1

### runs(11, a, a, 3)

Clause 17, line 44:

?n = 10, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 11, ?left = 3

- wet(10, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(13, a, d, 7)

Clause 17, line 44:

?n = 12, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 13, ?left = 7

- wet(12, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(13, a, e, 9)

Clause 17, line 44:

?n = 12, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 13, ?left = 9

- wet(12, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(10, a, f, 5)

Clause 17, line 44:

?n = 9, ?start = a, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 10, ?left = 5

- wet(9, a, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(10, a, b, 4)

Clause 17, line 44:

?n = 9, ?start = a, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 10, ?left = 4

- wet(9, a, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(10, a, c, 7)

Clause 17, line 44:

?n = 9, ?start = a, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 10, ?left = 7

- wet(9, a, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(11, f, d, 4)

Clause 17, line 44:

?n = 10, ?start = f, ?from = b, ?to = d, ?length = 5, ?end = 15, ?next = 11, ?left = 4

- wet(10, f, b)
- way(b, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(10, a, c, 1)

Clause 17, line 44:

?n = 9, ?start = a, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 10, ?left = 1

- wet(9, a, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- ?length must be a number
- 1 = 2 - 1

### runs(12, a, b, 3)

Clause 17, line 44:

?n = 11, ?start = a, ?from = a, ?to = b, ?length = 4, ?end = 15, ?next = 12, ?left = 3

- wet(11, a, a)
- way(a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(12, a, c, 1)

Clause 17, line 44:

?n = 11, ?start = a, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 12, ?left = 1

- wet(11, a, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 1 = 2 - 1

### runs(13, a, d, 4)

Clause 17, line 44:

?n = 12, ?start = a, ?from = b, ?to = d, ?length = 5, ?end = 15, ?next = 13, ?left = 4

- wet(12, a, b)
- way(b, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(13, a, a, 3)

Clause 17, line 44:

?n = 12, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 13, ?left = 3

- wet(12, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(11, a, c, 9)

Clause 17, line 44:

?n = 10, ?start = a, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 11, ?left = 9

- wet(10, a, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(12, f, f, 5)

Clause 17, line 44:

?n = 11, ?start = f, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 12, ?left = 5

- wet(11, f, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(12, f, b, 4)

Clause 17, line 44:

?n = 11, ?start = f, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 12, ?left = 4

- wet(11, f, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(12, f, c, 7)

Clause 17, line 44:

?n = 11, ?start = f, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 12, ?left = 7

- wet(11, f, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(11, f, f, 5)

Clause 17, line 44:

?n = 10, ?start = f, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 11, ?left = 5

- wet(10, f, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(11, f, c, 7)

Clause 17, line 44:

?n = 10, ?start = f, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 11, ?left = 7

- wet(10, f, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(14, f, f, 5)

Clause 17, line 44:

?n = 13, ?start = f, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 14, ?left = 5

- wet(13, f, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(14, f, b, 4)

Clause 17, line 44:

?n = 13, ?start = f, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 14, ?left = 4

- wet(13, f, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(14, f, c, 7)

Clause 17, line 44:

?n = 13, ?start = f, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 14, ?left = 7

- wet(13, f, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(15, a, d, 7)

Clause 17, line 44:

?n = 14, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 15, ?left = 7

- wet(14, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(15, a, e, 9)

Clause 17, line 44:

?n = 14, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 15, ?left = 9

- wet(14, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(15, a, a, 1)

Clause 17, line 44:

?n = 14, ?start = a, ?from = c, ?to = a, ?length = 2, ?end = 15, ?next = 15, ?left = 1

- wet(14, a, c)
- way(c, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 1 = 2 - 1

### runs(10, a, e, 2)

Clause 18, line 53:

?n = 9, ?start = a, ?to = e, ?left = 3, ?end = 15, ?next = 10, ?less = 2

- runs(9, a, e, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 2 = 3 - 1

### runs(10, a, e, 4)

Clause 18, line 53:

?n = 9, ?start = a, ?to = e, ?left = 5, ?end = 15, ?next = 10, ?less = 4

- runs(9, a, e, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 4 = 5 - 1

### runs(11, f, c, 2)

Clause 18, line 53:

?n = 10, ?start = f, ?to = c, ?left = 3, ?end = 15, ?next = 11, ?less = 2

- runs(10, f, c, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 2 = 3 - 1

### runs(12, a, e, 4)

Clause 18, line 53:

?n = 11, ?start = a, ?to = e, ?left = 5, ?end = 15, ?next = 12, ?less = 4

- runs(11, a, e, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 4 = 5 - 1

### runs(10, a, e, 5)

Clause 18, line 53:

?n = 9, ?start = a, ?to = e, ?left = 6, ?end = 15, ?next = 10, ?less = 5

- runs(9, a, e, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 5 = 6 - 1

### runs(12, a, e, 6)

Clause 18, line 53:

?n = 11, ?start = a, ?to = e, ?left = 7, ?end = 15, ?next = 12, ?less = 6

- runs(11, a, e, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 6 = 7 - 1

### runs(10, f, c, 4)

Clause 18, line 53:

?n = 9, ?start = f, ?to = c, ?left = 5, ?end = 15, ?next = 10, ?less = 4

- runs(9, f, c, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 4 = 5 - 1

### runs(13, f, c, 4)

Clause 18, line 53:

?n = 12, ?start = f, ?to = c, ?left = 5, ?end = 15, ?next = 13, ?less = 4

- runs(12, f, c, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 4 = 5 - 1

### runs(14, a, d, 4)

Clause 18, line 53:

?n = 13, ?start = a, ?to = d, ?left = 5, ?end = 15, ?next = 14, ?less = 4

- runs(13, a, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 4 = 5 - 1

### runs(14, a, e, 6)

Clause 18, line 53:

?n = 13, ?start = a, ?to = e, ?left = 7, ?end = 15, ?next = 14, ?less = 6

- runs(13, a, e, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 6 = 7 - 1

### runs(10, a, d, 5)

Clause 18, line 53:

?n = 9, ?start = a, ?to = d, ?left = 6, ?end = 15, ?next = 10, ?less = 5

- runs(9, a, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 5 = 6 - 1

### runs(10, a, e, 7)

Clause 18, line 53:

?n = 9, ?start = a, ?to = e, ?left = 8, ?end = 15, ?next = 10, ?less = 7

- runs(9, a, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 10 = 9 + 1
- ?end must be a number or a date
- 10 \<= 15
- 7 = 8 - 1

### runs(12, a, d, 5)

Clause 18, line 53:

?n = 11, ?start = a, ?to = d, ?left = 6, ?end = 15, ?next = 12, ?less = 5

- runs(11, a, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 5 = 6 - 1

### runs(12, a, e, 7)

Clause 18, line 53:

?n = 11, ?start = a, ?to = e, ?left = 8, ?end = 15, ?next = 12, ?less = 7

- runs(11, a, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 7 = 8 - 1

### runs(14, a, d, 2)

Clause 18, line 53:

?n = 13, ?start = a, ?to = d, ?left = 3, ?end = 15, ?next = 14, ?less = 2

- runs(13, a, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 2 = 3 - 1

### runs(11, a, f, 3)

Clause 18, line 53:

?n = 10, ?start = a, ?to = f, ?left = 4, ?end = 15, ?next = 11, ?less = 3

- runs(10, a, f, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 3 = 4 - 1

### runs(11, a, b, 2)

Clause 18, line 53:

?n = 10, ?start = a, ?to = b, ?left = 3, ?end = 15, ?next = 11, ?less = 2

- runs(10, a, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 2 = 3 - 1

### runs(11, a, c, 5)

Clause 18, line 53:

?n = 10, ?start = a, ?to = c, ?left = 6, ?end = 15, ?next = 11, ?less = 5

- runs(10, a, c, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 5 = 6 - 1

### runs(13, f, d, 3)

Clause 18, line 53:

?n = 12, ?start = f, ?to = d, ?left = 4, ?end = 15, ?next = 13, ?less = 3

- runs(12, f, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 3 = 4 - 1

### runs(13, a, b, 1)

Clause 18, line 53:

?n = 12, ?start = a, ?to = b, ?left = 2, ?end = 15, ?next = 13, ?less = 1

- runs(12, a, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 1 = 2 - 1

### runs(15, a, b, 1)

Clause 18, line 53:

?n = 14, ?start = a, ?to = b, ?left = 2, ?end = 15, ?next = 15, ?less = 1

- runs(14, a, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 1 = 2 - 1

### runs(12, a, a, 2)

Clause 18, line 53:

?n = 11, ?start = a, ?to = a, ?left = 3, ?end = 15, ?next = 12, ?less = 2

- runs(11, a, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 2 = 3 - 1

### runs(14, a, d, 6)

Clause 18, line 53:

?n = 13, ?start = a, ?to = d, ?left = 7, ?end = 15, ?next = 14, ?less = 6

- runs(13, a, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 6 = 7 - 1

### runs(14, a, e, 8)

Clause 18, line 53:

?n = 13, ?start = a, ?to = e, ?left = 9, ?end = 15, ?next = 14, ?less = 8

- runs(13, a, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 8 = 9 - 1

### runs(11, a, f, 4)

Clause 18, line 53:

?n = 10, ?start = a, ?to = f, ?left = 5, ?end = 15, ?next = 11, ?less = 4

- runs(10, a, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 4 = 5 - 1

### runs(11, a, c, 6)

Clause 18, line 53:

?n = 10, ?start = a, ?to = c, ?left = 7, ?end = 15, ?next = 11, ?less = 6

- runs(10, a, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 6 = 7 - 1

### runs(12, f, d, 3)

Clause 18, line 53:

?n = 11, ?start = f, ?to = d, ?left = 4, ?end = 15, ?next = 12, ?less = 3

- runs(11, f, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 3 = 4 - 1

### runs(13, a, b, 2)

Clause 18, line 53:

?n = 12, ?start = a, ?to = b, ?left = 3, ?end = 15, ?next = 13, ?less = 2

- runs(12, a, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 2 = 3 - 1

### runs(14, a, d, 3)

Clause 18, line 53:

?n = 13, ?start = a, ?to = d, ?left = 4, ?end = 15, ?next = 14, ?less = 3

- runs(13, a, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 3 = 4 - 1

### runs(14, a, a, 2)

Clause 18, line 53:

?n = 13, ?start = a, ?to = a, ?left = 3, ?end = 15, ?next = 14, ?less = 2

- runs(13, a, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 2 = 3 - 1

### runs(12, a, c, 8)

Clause 18, line 53:

?n = 11, ?start = a, ?to = c, ?left = 9, ?end = 15, ?next = 12, ?less = 8

- runs(11, a, c, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 8 = 9 - 1

### runs(13, f, f, 4)

Clause 18, line 53:

?n = 12, ?start = f, ?to = f, ?left = 5, ?end = 15, ?next = 13, ?less = 4

- runs(12, f, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 4 = 5 - 1

### runs(13, f, b, 3)

Clause 18, line 53:

?n = 12, ?start = f, ?to = b, ?left = 4, ?end = 15, ?next = 13, ?less = 3

- runs(12, f, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 3 = 4 - 1

### runs(13, f, c, 6)

Clause 18, line 53:

?n = 12, ?start = f, ?to = c, ?left = 7, ?end = 15, ?next = 13, ?less = 6

- runs(12, f, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 6 = 7 - 1

### runs(12, f, f, 4)

Clause 18, line 53:

?n = 11, ?start = f, ?to = f, ?left = 5, ?end = 15, ?next = 12, ?less = 4

- runs(11, f, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 4 = 5 - 1

### runs(12, f, c, 6)

Clause 18, line 53:

?n = 11, ?start = f, ?to = c, ?left = 7, ?end = 15, ?next = 12, ?less = 6

- runs(11, f, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 6 = 7 - 1

### runs(15, f, f, 4)

Clause 18, line 53:

?n = 14, ?start = f, ?to = f, ?left = 5, ?end = 15, ?next = 15, ?less = 4

- runs(14, f, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 4 = 5 - 1

### runs(15, f, b, 3)

Clause 18, line 53:

?n = 14, ?start = f, ?to = b, ?left = 4, ?end = 15, ?next = 15, ?less = 3

- runs(14, f, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 3 = 4 - 1

### runs(15, f, c, 6)

Clause 18, line 53:

?n = 14, ?start = f, ?to = c, ?left = 7, ?end = 15, ?next = 15, ?less = 6

- runs(14, f, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 6 = 7 - 1

### runs(12, a, d, 7)

Clause 17, line 44:

?n = 11, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 12, ?left = 7

- wet(11, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(12, a, e, 9)

Clause 17, line 44:

?n = 11, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 12, ?left = 9

- wet(11, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(14, a, a, 3)

Clause 17, line 44:

?n = 13, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 14, ?left = 3

- wet(13, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(12, f, d, 7)

Clause 17, line 44:

?n = 11, ?start = f, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 12, ?left = 7

- wet(11, f, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(12, f, e, 9)

Clause 17, line 44:

?n = 11, ?start = f, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 12, ?left = 9

- wet(11, f, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(14, a, d, 7)

Clause 17, line 44:

?n = 13, ?start = a, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 14, ?left = 7

- wet(13, a, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(14, a, e, 9)

Clause 17, line 44:

?n = 13, ?start = a, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 14, ?left = 9

- wet(13, a, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(11, a, f, 5)

Clause 17, line 44:

?n = 10, ?start = a, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 11, ?left = 5

- wet(10, a, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(11, a, b, 4)

Clause 17, line 44:

?n = 10, ?start = a, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 11, ?left = 4

- wet(10, a, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(11, a, c, 7)

Clause 17, line 44:

?n = 10, ?start = a, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 11, ?left = 7

- wet(10, a, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(12, f, d, 5)

Clause 17, line 44:

?n = 11, ?start = f, ?from = f, ?to = d, ?length = 6, ?end = 15, ?next = 12, ?left = 5

- wet(11, f, f)
- way(f, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(13, a, f, 5)

Clause 17, line 44:

?n = 12, ?start = a, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 13, ?left = 5

- wet(12, a, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(13, a, b, 4)

Clause 17, line 44:

?n = 12, ?start = a, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 13, ?left = 4

- wet(12, a, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(13, a, c, 7)

Clause 17, line 44:

?n = 12, ?start = a, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 13, ?left = 7

- wet(12, a, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(13, f, d, 5)

Clause 17, line 44:

?n = 12, ?start = f, ?from = f, ?to = d, ?length = 6, ?end = 15, ?next = 13, ?left = 5

- wet(12, f, f)
- way(f, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(13, f, e, 2)

Clause 17, line 44:

?n = 12, ?start = f, ?from = f, ?to = e, ?length = 3, ?end = 15, ?next = 13, ?left = 2

- wet(12, f, f)
- way(f, e, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 2 = 3 - 1

### runs(14, f, f, 2)

Clause 17, line 44:

?n = 13, ?start = f, ?from = e, ?to = f, ?length = 3, ?end = 15, ?next = 14, ?left = 2

- wet(13, f, e)
- way(e, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 2 = 3 - 1

### runs(14, f, c, 9)

Clause 17, line 44:

?n = 13, ?start = f, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 14, ?left = 9

- wet(13, f, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(15, f, d, 5)

Clause 17, line 44:

?n = 14, ?start = f, ?from = f, ?to = d, ?length = 6, ?end = 15, ?next = 15, ?left = 5

- wet(14, f, f)
- way(f, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(15, f, e, 2)

Clause 17, line 44:

?n = 14, ?start = f, ?from = f, ?to = e, ?length = 3, ?end = 15, ?next = 15, ?left = 2

- wet(14, f, f)
- way(f, e, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 2 = 3 - 1

### runs(15, a, b, 3)

Clause 17, line 44:

?n = 14, ?start = a, ?from = a, ?to = b, ?length = 4, ?end = 15, ?next = 15, ?left = 3

- wet(14, a, a)
- way(a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(15, a, c, 1)

Clause 17, line 44:

?n = 14, ?start = a, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 15, ?left = 1

- wet(14, a, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 1 = 2 - 1

### runs(12, a, c, 9)

Clause 17, line 44:

?n = 11, ?start = a, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 12, ?left = 9

- wet(11, a, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(13, f, c, 9)

Clause 17, line 44:

?n = 12, ?start = f, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 13, ?left = 9

- wet(12, f, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(11, a, e, 3)

Clause 18, line 53:

?n = 10, ?start = a, ?to = e, ?left = 4, ?end = 15, ?next = 11, ?less = 3

- runs(10, a, e, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 3 = 4 - 1

### runs(12, f, c, 1)

Clause 18, line 53:

?n = 11, ?start = f, ?to = c, ?left = 2, ?end = 15, ?next = 12, ?less = 1

- runs(11, f, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 1 = 2 - 1

### runs(13, a, e, 3)

Clause 18, line 53:

?n = 12, ?start = a, ?to = e, ?left = 4, ?end = 15, ?next = 13, ?less = 3

- runs(12, a, e, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 3 = 4 - 1

### runs(11, a, e, 4)

Clause 18, line 53:

?n = 10, ?start = a, ?to = e, ?left = 5, ?end = 15, ?next = 11, ?less = 4

- runs(10, a, e, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 4 = 5 - 1

### runs(13, a, e, 5)

Clause 18, line 53:

?n = 12, ?start = a, ?to = e, ?left = 6, ?end = 15, ?next = 13, ?less = 5

- runs(12, a, e, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 5 = 6 - 1

### runs(11, f, c, 3)

Clause 18, line 53:

?n = 10, ?start = f, ?to = c, ?left = 4, ?end = 15, ?next = 11, ?less = 3

- runs(10, f, c, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 3 = 4 - 1

### runs(14, f, c, 3)

Clause 18, line 53:

?n = 13, ?start = f, ?to = c, ?left = 4, ?end = 15, ?next = 14, ?less = 3

- runs(13, f, c, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 3 = 4 - 1

### runs(15, a, d, 3)

Clause 18, line 53:

?n = 14, ?start = a, ?to = d, ?left = 4, ?end = 15, ?next = 15, ?less = 3

- runs(14, a, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 3 = 4 - 1

### runs(15, a, e, 5)

Clause 18, line 53:

?n = 14, ?start = a, ?to = e, ?left = 6, ?end = 15, ?next = 15, ?less = 5

- runs(14, a, e, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 5 = 6 - 1

### runs(11, a, e, 6)

Clause 18, line 53:

?n = 10, ?start = a, ?to = e, ?left = 7, ?end = 15, ?next = 11, ?less = 6

- runs(10, a, e, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 11 = 10 + 1
- ?end must be a number or a date
- 11 \<= 15
- 6 = 7 - 1

### runs(13, a, e, 6)

Clause 18, line 53:

?n = 12, ?start = a, ?to = e, ?left = 7, ?end = 15, ?next = 13, ?less = 6

- runs(12, a, e, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 6 = 7 - 1

### runs(15, a, d, 1)

Clause 18, line 53:

?n = 14, ?start = a, ?to = d, ?left = 2, ?end = 15, ?next = 15, ?less = 1

- runs(14, a, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 1 = 2 - 1

### runs(12, a, b, 1)

Clause 18, line 53:

?n = 11, ?start = a, ?to = b, ?left = 2, ?end = 15, ?next = 12, ?less = 1

- runs(11, a, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 1 = 2 - 1

### runs(12, a, c, 4)

Clause 18, line 53:

?n = 11, ?start = a, ?to = c, ?left = 5, ?end = 15, ?next = 12, ?less = 4

- runs(11, a, c, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 4 = 5 - 1

### runs(14, f, d, 2)

Clause 18, line 53:

?n = 13, ?start = f, ?to = d, ?left = 3, ?end = 15, ?next = 14, ?less = 2

- runs(13, f, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 2 = 3 - 1

### runs(15, a, d, 5)

Clause 18, line 53:

?n = 14, ?start = a, ?to = d, ?left = 6, ?end = 15, ?next = 15, ?less = 5

- runs(14, a, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 5 = 6 - 1

### runs(15, a, e, 7)

Clause 18, line 53:

?n = 14, ?start = a, ?to = e, ?left = 8, ?end = 15, ?next = 15, ?less = 7

- runs(14, a, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 7 = 8 - 1

### runs(12, a, f, 3)

Clause 18, line 53:

?n = 11, ?start = a, ?to = f, ?left = 4, ?end = 15, ?next = 12, ?less = 3

- runs(11, a, f, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 3 = 4 - 1

### runs(12, a, c, 5)

Clause 18, line 53:

?n = 11, ?start = a, ?to = c, ?left = 6, ?end = 15, ?next = 12, ?less = 5

- runs(11, a, c, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 5 = 6 - 1

### runs(13, f, d, 2)

Clause 18, line 53:

?n = 12, ?start = f, ?to = d, ?left = 3, ?end = 15, ?next = 13, ?less = 2

- runs(12, f, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 2 = 3 - 1

### runs(14, a, b, 1)

Clause 18, line 53:

?n = 13, ?start = a, ?to = b, ?left = 2, ?end = 15, ?next = 14, ?less = 1

- runs(13, a, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 1 = 2 - 1

### runs(15, a, d, 2)

Clause 18, line 53:

?n = 14, ?start = a, ?to = d, ?left = 3, ?end = 15, ?next = 15, ?less = 2

- runs(14, a, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 2 = 3 - 1

### runs(14, f, f, 3)

Clause 18, line 53:

?n = 13, ?start = f, ?to = f, ?left = 4, ?end = 15, ?next = 14, ?less = 3

- runs(13, f, f, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 3 = 4 - 1

### runs(14, f, b, 2)

Clause 18, line 53:

?n = 13, ?start = f, ?to = b, ?left = 3, ?end = 15, ?next = 14, ?less = 2

- runs(13, f, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 2 = 3 - 1

### runs(14, f, c, 5)

Clause 18, line 53:

?n = 13, ?start = f, ?to = c, ?left = 6, ?end = 15, ?next = 14, ?less = 5

- runs(13, f, c, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 5 = 6 - 1

### runs(13, f, f, 3)

Clause 18, line 53:

?n = 12, ?start = f, ?to = f, ?left = 4, ?end = 15, ?next = 13, ?less = 3

- runs(12, f, f, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 3 = 4 - 1

### runs(13, f, c, 5)

Clause 18, line 53:

?n = 12, ?start = f, ?to = c, ?left = 6, ?end = 15, ?next = 13, ?less = 5

- runs(12, f, c, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 5 = 6 - 1

### runs(13, a, d, 6)

Clause 18, line 53:

?n = 12, ?start = a, ?to = d, ?left = 7, ?end = 15, ?next = 13, ?less = 6

- runs(12, a, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 6 = 7 - 1

### runs(13, a, e, 8)

Clause 18, line 53:

?n = 12, ?start = a, ?to = e, ?left = 9, ?end = 15, ?next = 13, ?less = 8

- runs(12, a, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 8 = 9 - 1

### runs(15, a, a, 2)

Clause 18, line 53:

?n = 14, ?start = a, ?to = a, ?left = 3, ?end = 15, ?next = 15, ?less = 2

- runs(14, a, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 2 = 3 - 1

### runs(13, f, d, 6)

Clause 18, line 53:

?n = 12, ?start = f, ?to = d, ?left = 7, ?end = 15, ?next = 13, ?less = 6

- runs(12, f, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 6 = 7 - 1

### runs(13, f, e, 8)

Clause 18, line 53:

?n = 12, ?start = f, ?to = e, ?left = 9, ?end = 15, ?next = 13, ?less = 8

- runs(12, f, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 8 = 9 - 1

### runs(15, a, d, 6)

Clause 18, line 53:

?n = 14, ?start = a, ?to = d, ?left = 7, ?end = 15, ?next = 15, ?less = 6

- runs(14, a, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 6 = 7 - 1

### runs(15, a, e, 8)

Clause 18, line 53:

?n = 14, ?start = a, ?to = e, ?left = 9, ?end = 15, ?next = 15, ?less = 8

- runs(14, a, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 8 = 9 - 1

### runs(12, a, f, 4)

Clause 18, line 53:

?n = 11, ?start = a, ?to = f, ?left = 5, ?end = 15, ?next = 12, ?less = 4

- runs(11, a, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 4 = 5 - 1

### runs(12, a, c, 6)

Clause 18, line 53:

?n = 11, ?start = a, ?to = c, ?left = 7, ?end = 15, ?next = 12, ?less = 6

- runs(11, a, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 6 = 7 - 1

### runs(13, f, d, 4)

Clause 18, line 53:

?n = 12, ?start = f, ?to = d, ?left = 5, ?end = 15, ?next = 13, ?less = 4

- runs(12, f, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 4 = 5 - 1

### runs(14, a, f, 4)

Clause 18, line 53:

?n = 13, ?start = a, ?to = f, ?left = 5, ?end = 15, ?next = 14, ?less = 4

- runs(13, a, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 4 = 5 - 1

### runs(14, a, b, 3)

Clause 18, line 53:

?n = 13, ?start = a, ?to = b, ?left = 4, ?end = 15, ?next = 14, ?less = 3

- runs(13, a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 3 = 4 - 1

### runs(14, a, c, 6)

Clause 18, line 53:

?n = 13, ?start = a, ?to = c, ?left = 7, ?end = 15, ?next = 14, ?less = 6

- runs(13, a, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 6 = 7 - 1

### runs(14, f, d, 4)

Clause 18, line 53:

?n = 13, ?start = f, ?to = d, ?left = 5, ?end = 15, ?next = 14, ?less = 4

- runs(13, f, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 4 = 5 - 1

### runs(15, f, f, 1)

Clause 18, line 53:

?n = 14, ?start = f, ?to = f, ?left = 2, ?end = 15, ?next = 15, ?less = 1

- runs(14, f, f, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 1 = 2 - 1

### runs(15, f, c, 8)

Clause 18, line 53:

?n = 14, ?start = f, ?to = c, ?left = 9, ?end = 15, ?next = 15, ?less = 8

- runs(14, f, c, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 8 = 9 - 1

### runs(13, a, c, 8)

Clause 18, line 53:

?n = 12, ?start = a, ?to = c, ?left = 9, ?end = 15, ?next = 13, ?less = 8

- runs(12, a, c, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 8 = 9 - 1

### runs(14, f, c, 8)

Clause 18, line 53:

?n = 13, ?start = f, ?to = c, ?left = 9, ?end = 15, ?next = 14, ?less = 8

- runs(13, f, c, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 8 = 9 - 1

### runs(13, f, a, 3)

Clause 17, line 44:

?n = 12, ?start = f, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 13, ?left = 3

- wet(12, f, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(15, a, d, 4)

Clause 17, line 44:

?n = 14, ?start = a, ?from = b, ?to = d, ?length = 5, ?end = 15, ?next = 15, ?left = 4

- wet(14, a, b)
- way(b, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(15, a, a, 3)

Clause 17, line 44:

?n = 14, ?start = a, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 15, ?left = 3

- wet(14, a, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(13, f, f, 5)

Clause 17, line 44:

?n = 12, ?start = f, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 13, ?left = 5

- wet(12, f, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(13, f, b, 4)

Clause 17, line 44:

?n = 12, ?start = f, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 13, ?left = 4

- wet(12, f, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(13, f, c, 7)

Clause 17, line 44:

?n = 12, ?start = f, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 13, ?left = 7

- wet(12, f, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(12, a, f, 5)

Clause 17, line 44:

?n = 11, ?start = a, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 12, ?left = 5

- wet(11, a, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(12, a, b, 4)

Clause 17, line 44:

?n = 11, ?start = a, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 12, ?left = 4

- wet(11, a, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(12, a, c, 7)

Clause 17, line 44:

?n = 11, ?start = a, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 12, ?left = 7

- wet(11, a, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(12, f, a, 3)

Clause 17, line 44:

?n = 11, ?start = f, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 12, ?left = 3

- wet(11, f, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(14, a, f, 5)

Clause 17, line 44:

?n = 13, ?start = a, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 14, ?left = 5

- wet(13, a, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(14, a, b, 4)

Clause 17, line 44:

?n = 13, ?start = a, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 14, ?left = 4

- wet(13, a, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(14, a, c, 7)

Clause 17, line 44:

?n = 13, ?start = a, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 14, ?left = 7

- wet(13, a, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(15, f, d, 4)

Clause 17, line 44:

?n = 14, ?start = f, ?from = b, ?to = d, ?length = 5, ?end = 15, ?next = 15, ?left = 4

- wet(14, f, b)
- way(b, d, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(15, f, a, 3)

Clause 17, line 44:

?n = 14, ?start = f, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 15, ?left = 3

- wet(14, f, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(14, a, c, 1)

Clause 17, line 44:

?n = 13, ?start = a, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 14, ?left = 1

- wet(13, a, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 1 = 2 - 1

### runs(14, a, d, 5)

Clause 17, line 44:

?n = 13, ?start = a, ?from = f, ?to = d, ?length = 6, ?end = 15, ?next = 14, ?left = 5

- wet(13, a, f)
- way(f, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(14, a, e, 2)

Clause 17, line 44:

?n = 13, ?start = a, ?from = f, ?to = e, ?length = 3, ?end = 15, ?next = 14, ?left = 2

- wet(13, a, f)
- way(f, e, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 2 = 3 - 1

### runs(14, f, b, 3)

Clause 17, line 44:

?n = 13, ?start = f, ?from = a, ?to = b, ?length = 4, ?end = 15, ?next = 14, ?left = 3

- wet(13, f, a)
- way(a, b, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(14, f, c, 1)

Clause 17, line 44:

?n = 13, ?start = f, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 14, ?left = 1

- wet(13, f, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 1 = 2 - 1

### runs(13, a, c, 9)

Clause 17, line 44:

?n = 12, ?start = a, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 13, ?left = 9

- wet(12, a, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(15, a, f, 2)

Clause 17, line 44:

?n = 14, ?start = a, ?from = e, ?to = f, ?length = 3, ?end = 15, ?next = 15, ?left = 2

- wet(14, a, e)
- way(e, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 2 = 3 - 1

### runs(15, a, c, 9)

Clause 17, line 44:

?n = 14, ?start = a, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 15, ?left = 9

- wet(14, a, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(15, f, e, 1)

Clause 17, line 44:

?n = 14, ?start = f, ?from = d, ?to = e, ?length = 2, ?end = 15, ?next = 15, ?left = 1

- wet(14, f, d)
- way(d, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 1 = 2 - 1

### runs(15, f, f, 5)

Clause 17, line 44:

?n = 14, ?start = f, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 15, ?left = 5

- wet(14, f, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(15, f, b, 4)

Clause 17, line 44:

?n = 14, ?start = f, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 15, ?left = 4

- wet(14, f, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(15, f, c, 7)

Clause 17, line 44:

?n = 14, ?start = f, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 15, ?left = 7

- wet(14, f, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(12, a, e, 2)

Clause 18, line 53:

?n = 11, ?start = a, ?to = e, ?left = 3, ?end = 15, ?next = 12, ?less = 2

- runs(11, a, e, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 2 = 3 - 1

### runs(12, a, e, 3)

Clause 18, line 53:

?n = 11, ?start = a, ?to = e, ?left = 4, ?end = 15, ?next = 12, ?less = 3

- runs(11, a, e, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 3 = 4 - 1

### runs(14, a, e, 4)

Clause 18, line 53:

?n = 13, ?start = a, ?to = e, ?left = 5, ?end = 15, ?next = 14, ?less = 4

- runs(13, a, e, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 4 = 5 - 1

### runs(12, f, c, 2)

Clause 18, line 53:

?n = 11, ?start = f, ?to = c, ?left = 3, ?end = 15, ?next = 12, ?less = 2

- runs(11, f, c, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 2 = 3 - 1

### runs(15, f, c, 2)

Clause 18, line 53:

?n = 14, ?start = f, ?to = c, ?left = 3, ?end = 15, ?next = 15, ?less = 2

- runs(14, f, c, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 2 = 3 - 1

### runs(12, a, e, 5)

Clause 18, line 53:

?n = 11, ?start = a, ?to = e, ?left = 6, ?end = 15, ?next = 12, ?less = 5

- runs(11, a, e, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 12 = 11 + 1
- ?end must be a number or a date
- 12 \<= 15
- 5 = 6 - 1

### runs(14, a, e, 5)

Clause 18, line 53:

?n = 13, ?start = a, ?to = e, ?left = 6, ?end = 15, ?next = 14, ?less = 5

- runs(13, a, e, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 5 = 6 - 1

### runs(13, a, c, 3)

Clause 18, line 53:

?n = 12, ?start = a, ?to = c, ?left = 4, ?end = 15, ?next = 13, ?less = 3

- runs(12, a, c, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 3 = 4 - 1

### runs(15, f, d, 1)

Clause 18, line 53:

?n = 14, ?start = f, ?to = d, ?left = 2, ?end = 15, ?next = 15, ?less = 1

- runs(14, f, d, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 1 = 2 - 1

### runs(13, a, c, 4)

Clause 18, line 53:

?n = 12, ?start = a, ?to = c, ?left = 5, ?end = 15, ?next = 13, ?less = 4

- runs(12, a, c, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 4 = 5 - 1

### runs(15, f, f, 2)

Clause 18, line 53:

?n = 14, ?start = f, ?to = f, ?left = 3, ?end = 15, ?next = 15, ?less = 2

- runs(14, f, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 2 = 3 - 1

### runs(15, f, b, 1)

Clause 18, line 53:

?n = 14, ?start = f, ?to = b, ?left = 2, ?end = 15, ?next = 15, ?less = 1

- runs(14, f, b, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 1 = 2 - 1

### runs(15, f, c, 4)

Clause 18, line 53:

?n = 14, ?start = f, ?to = c, ?left = 5, ?end = 15, ?next = 15, ?less = 4

- runs(14, f, c, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 4 = 5 - 1

### runs(14, f, c, 4)

Clause 18, line 53:

?n = 13, ?start = f, ?to = c, ?left = 5, ?end = 15, ?next = 14, ?less = 4

- runs(13, f, c, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 4 = 5 - 1

### runs(14, a, e, 7)

Clause 18, line 53:

?n = 13, ?start = a, ?to = e, ?left = 8, ?end = 15, ?next = 14, ?less = 7

- runs(13, a, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 7 = 8 - 1

### runs(14, f, d, 5)

Clause 18, line 53:

?n = 13, ?start = f, ?to = d, ?left = 6, ?end = 15, ?next = 14, ?less = 5

- runs(13, f, d, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 5 = 6 - 1

### runs(14, f, e, 7)

Clause 18, line 53:

?n = 13, ?start = f, ?to = e, ?left = 8, ?end = 15, ?next = 14, ?less = 7

- runs(13, f, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 7 = 8 - 1

### runs(13, a, f, 3)

Clause 18, line 53:

?n = 12, ?start = a, ?to = f, ?left = 4, ?end = 15, ?next = 13, ?less = 3

- runs(12, a, f, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 3 = 4 - 1

### runs(13, a, c, 5)

Clause 18, line 53:

?n = 12, ?start = a, ?to = c, ?left = 6, ?end = 15, ?next = 13, ?less = 5

- runs(12, a, c, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 5 = 6 - 1

### runs(14, f, d, 3)

Clause 18, line 53:

?n = 13, ?start = f, ?to = d, ?left = 4, ?end = 15, ?next = 14, ?less = 3

- runs(13, f, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 3 = 4 - 1

### runs(15, a, f, 3)

Clause 18, line 53:

?n = 14, ?start = a, ?to = f, ?left = 4, ?end = 15, ?next = 15, ?less = 3

- runs(14, a, f, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 3 = 4 - 1

### runs(15, a, b, 2)

Clause 18, line 53:

?n = 14, ?start = a, ?to = b, ?left = 3, ?end = 15, ?next = 15, ?less = 2

- runs(14, a, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 2 = 3 - 1

### runs(15, a, c, 5)

Clause 18, line 53:

?n = 14, ?start = a, ?to = c, ?left = 6, ?end = 15, ?next = 15, ?less = 5

- runs(14, a, c, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 5 = 6 - 1

### runs(15, f, d, 3)

Clause 18, line 53:

?n = 14, ?start = f, ?to = d, ?left = 4, ?end = 15, ?next = 15, ?less = 3

- runs(14, f, d, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 3 = 4 - 1

### runs(14, f, a, 2)

Clause 18, line 53:

?n = 13, ?start = f, ?to = a, ?left = 3, ?end = 15, ?next = 14, ?less = 2

- runs(13, f, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 2 = 3 - 1

### runs(14, f, f, 4)

Clause 18, line 53:

?n = 13, ?start = f, ?to = f, ?left = 5, ?end = 15, ?next = 14, ?less = 4

- runs(13, f, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 4 = 5 - 1

### runs(14, f, c, 6)

Clause 18, line 53:

?n = 13, ?start = f, ?to = c, ?left = 7, ?end = 15, ?next = 14, ?less = 6

- runs(13, f, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 6 = 7 - 1

### runs(13, a, f, 4)

Clause 18, line 53:

?n = 12, ?start = a, ?to = f, ?left = 5, ?end = 15, ?next = 13, ?less = 4

- runs(12, a, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 4 = 5 - 1

### runs(13, a, c, 6)

Clause 18, line 53:

?n = 12, ?start = a, ?to = c, ?left = 7, ?end = 15, ?next = 13, ?less = 6

- runs(12, a, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 6 = 7 - 1

### runs(13, f, a, 2)

Clause 18, line 53:

?n = 12, ?start = f, ?to = a, ?left = 3, ?end = 15, ?next = 13, ?less = 2

- runs(12, f, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 2 = 3 - 1

### runs(15, a, f, 4)

Clause 18, line 53:

?n = 14, ?start = a, ?to = f, ?left = 5, ?end = 15, ?next = 15, ?less = 4

- runs(14, a, f, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 4 = 5 - 1

### runs(15, a, c, 6)

Clause 18, line 53:

?n = 14, ?start = a, ?to = c, ?left = 7, ?end = 15, ?next = 15, ?less = 6

- runs(14, a, c, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 6 = 7 - 1

### runs(15, a, e, 1)

Clause 18, line 53:

?n = 14, ?start = a, ?to = e, ?left = 2, ?end = 15, ?next = 15, ?less = 1

- runs(14, a, e, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 1 = 2 - 1

### runs(15, f, b, 2)

Clause 18, line 53:

?n = 14, ?start = f, ?to = b, ?left = 3, ?end = 15, ?next = 15, ?less = 2

- runs(14, f, b, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 2 = 3 - 1

### runs(14, a, c, 8)

Clause 18, line 53:

?n = 13, ?start = a, ?to = c, ?left = 9, ?end = 15, ?next = 14, ?less = 8

- runs(13, a, c, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 8 = 9 - 1

### runs(14, f, d, 7)

Clause 17, line 44:

?n = 13, ?start = f, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 14, ?left = 7

- wet(13, f, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(14, f, e, 9)

Clause 17, line 44:

?n = 13, ?start = f, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 14, ?left = 9

- wet(13, f, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(13, f, d, 7)

Clause 17, line 44:

?n = 12, ?start = f, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 13, ?left = 7

- wet(12, f, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(13, f, e, 9)

Clause 17, line 44:

?n = 12, ?start = f, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 13, ?left = 9

- wet(12, f, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(15, a, f, 5)

Clause 17, line 44:

?n = 14, ?start = a, ?from = d, ?to = f, ?length = 6, ?end = 15, ?next = 15, ?left = 5

- wet(14, a, d)
- way(d, f, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 5 = 6 - 1

### runs(15, a, b, 4)

Clause 17, line 44:

?n = 14, ?start = a, ?from = d, ?to = b, ?length = 5, ?end = 15, ?next = 15, ?left = 4

- wet(14, a, d)
- way(d, b, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 4 = 5 - 1

### runs(15, a, c, 7)

Clause 17, line 44:

?n = 14, ?start = a, ?from = d, ?to = c, ?length = 8, ?end = 15, ?next = 15, ?left = 7

- wet(14, a, d)
- way(d, c, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(15, f, c, 1)

Clause 17, line 44:

?n = 14, ?start = f, ?from = a, ?to = c, ?length = 2, ?end = 15, ?next = 15, ?left = 1

- wet(14, f, a)
- way(a, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 1 = 2 - 1

### runs(15, f, c, 9)

Clause 17, line 44:

?n = 14, ?start = f, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 15, ?left = 9

- wet(14, f, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(15, a, e, 2)

Clause 17, line 44:

?n = 14, ?start = a, ?from = f, ?to = e, ?length = 3, ?end = 15, ?next = 15, ?left = 2

- wet(14, a, f)
- way(f, e, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 2 = 3 - 1

### runs(14, a, f, 2)

Clause 17, line 44:

?n = 13, ?start = a, ?from = e, ?to = f, ?length = 3, ?end = 15, ?next = 14, ?left = 2

- wet(13, a, e)
- way(e, f, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 2 = 3 - 1

### runs(14, a, c, 9)

Clause 17, line 44:

?n = 13, ?start = a, ?from = e, ?to = c, ?length = 10, ?end = 15, ?next = 14, ?left = 9

- wet(13, a, e)
- way(e, c, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 9 = 10 - 1

### runs(13, a, e, 2)

Clause 18, line 53:

?n = 12, ?start = a, ?to = e, ?left = 3, ?end = 15, ?next = 13, ?less = 2

- runs(12, a, e, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 2 = 3 - 1

### runs(15, a, e, 3)

Clause 18, line 53:

?n = 14, ?start = a, ?to = e, ?left = 4, ?end = 15, ?next = 15, ?less = 3

- runs(14, a, e, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 3 = 4 - 1

### runs(13, f, c, 1)

Clause 18, line 53:

?n = 12, ?start = f, ?to = c, ?left = 2, ?end = 15, ?next = 13, ?less = 1

- runs(12, f, c, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 1 = 2 - 1

### runs(13, a, e, 4)

Clause 18, line 53:

?n = 12, ?start = a, ?to = e, ?left = 5, ?end = 15, ?next = 13, ?less = 4

- runs(12, a, e, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 13 = 12 + 1
- ?end must be a number or a date
- 13 \<= 15
- 4 = 5 - 1

### runs(15, a, e, 4)

Clause 18, line 53:

?n = 14, ?start = a, ?to = e, ?left = 5, ?end = 15, ?next = 15, ?less = 4

- runs(14, a, e, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 4 = 5 - 1

### runs(14, a, c, 2)

Clause 18, line 53:

?n = 13, ?start = a, ?to = c, ?left = 3, ?end = 15, ?next = 14, ?less = 2

- runs(13, a, c, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 2 = 3 - 1

### runs(14, a, c, 3)

Clause 18, line 53:

?n = 13, ?start = a, ?to = c, ?left = 4, ?end = 15, ?next = 14, ?less = 3

- runs(13, a, c, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 3 = 4 - 1

### runs(15, f, c, 3)

Clause 18, line 53:

?n = 14, ?start = f, ?to = c, ?left = 4, ?end = 15, ?next = 15, ?less = 3

- runs(14, f, c, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 3 = 4 - 1

### runs(15, a, e, 6)

Clause 18, line 53:

?n = 14, ?start = a, ?to = e, ?left = 7, ?end = 15, ?next = 15, ?less = 6

- runs(14, a, e, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 6 = 7 - 1

### runs(15, f, e, 6)

Clause 18, line 53:

?n = 14, ?start = f, ?to = e, ?left = 7, ?end = 15, ?next = 15, ?less = 6

- runs(14, f, e, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 6 = 7 - 1

### runs(14, a, c, 4)

Clause 18, line 53:

?n = 13, ?start = a, ?to = c, ?left = 5, ?end = 15, ?next = 14, ?less = 4

- runs(13, a, c, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 4 = 5 - 1

### runs(15, f, d, 2)

Clause 18, line 53:

?n = 14, ?start = f, ?to = d, ?left = 3, ?end = 15, ?next = 15, ?less = 2

- runs(14, f, d, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 2 = 3 - 1

### runs(15, f, a, 1)

Clause 18, line 53:

?n = 14, ?start = f, ?to = a, ?left = 2, ?end = 15, ?next = 15, ?less = 1

- runs(14, f, a, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 1 = 2 - 1

### runs(15, f, f, 3)

Clause 18, line 53:

?n = 14, ?start = f, ?to = f, ?left = 4, ?end = 15, ?next = 15, ?less = 3

- runs(14, f, f, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 3 = 4 - 1

### runs(15, f, c, 5)

Clause 18, line 53:

?n = 14, ?start = f, ?to = c, ?left = 6, ?end = 15, ?next = 15, ?less = 5

- runs(14, f, c, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 5 = 6 - 1

### runs(14, a, f, 3)

Clause 18, line 53:

?n = 13, ?start = a, ?to = f, ?left = 4, ?end = 15, ?next = 14, ?less = 3

- runs(13, a, f, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 3 = 4 - 1

### runs(14, a, c, 5)

Clause 18, line 53:

?n = 13, ?start = a, ?to = c, ?left = 6, ?end = 15, ?next = 14, ?less = 5

- runs(13, a, c, 6)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 5 = 6 - 1

### runs(15, f, d, 6)

Clause 18, line 53:

?n = 14, ?start = f, ?to = d, ?left = 7, ?end = 15, ?next = 15, ?less = 6

- runs(14, f, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 6 = 7 - 1

### runs(15, f, e, 8)

Clause 18, line 53:

?n = 14, ?start = f, ?to = e, ?left = 9, ?end = 15, ?next = 15, ?less = 8

- runs(14, f, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 8 = 9 - 1

### runs(14, f, d, 6)

Clause 18, line 53:

?n = 13, ?start = f, ?to = d, ?left = 7, ?end = 15, ?next = 14, ?less = 6

- runs(13, f, d, 7)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 6 = 7 - 1

### runs(14, f, e, 8)

Clause 18, line 53:

?n = 13, ?start = f, ?to = e, ?left = 9, ?end = 15, ?next = 14, ?less = 8

- runs(13, f, e, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 8 = 9 - 1

### runs(15, a, f, 1)

Clause 18, line 53:

?n = 14, ?start = a, ?to = f, ?left = 2, ?end = 15, ?next = 15, ?less = 1

- runs(14, a, f, 2)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 1 = 2 - 1

### runs(15, a, c, 8)

Clause 18, line 53:

?n = 14, ?start = a, ?to = c, ?left = 9, ?end = 15, ?next = 15, ?less = 8

- runs(14, a, c, 9)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 9 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 8 = 9 - 1

### runs(14, f, a, 3)

Clause 17, line 44:

?n = 13, ?start = f, ?from = b, ?to = a, ?length = 4, ?end = 15, ?next = 14, ?left = 3

- wet(13, f, b)
- way(b, a, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- ?length must be a number
- 3 = 4 - 1

### runs(14, a, e, 3)

Clause 18, line 53:

?n = 13, ?start = a, ?to = e, ?left = 4, ?end = 15, ?next = 14, ?less = 3

- runs(13, a, e, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 14 = 13 + 1
- ?end must be a number or a date
- 14 \<= 15
- 3 = 4 - 1

### runs(15, a, c, 2)

Clause 18, line 53:

?n = 14, ?start = a, ?to = c, ?left = 3, ?end = 15, ?next = 15, ?less = 2

- runs(14, a, c, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 2 = 3 - 1

### runs(15, a, c, 3)

Clause 18, line 53:

?n = 14, ?start = a, ?to = c, ?left = 4, ?end = 15, ?next = 15, ?less = 3

- runs(14, a, c, 4)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 4 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 3 = 4 - 1

### runs(15, a, c, 4)

Clause 18, line 53:

?n = 14, ?start = a, ?to = c, ?left = 5, ?end = 15, ?next = 15, ?less = 4

- runs(14, a, c, 5)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 4 = 5 - 1

### runs(15, f, e, 7)

Clause 18, line 53:

?n = 14, ?start = f, ?to = e, ?left = 8, ?end = 15, ?next = 15, ?less = 7

- runs(14, f, e, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 8 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 7 = 8 - 1

### runs(15, f, a, 2)

Clause 18, line 53:

?n = 14, ?start = f, ?to = a, ?left = 3, ?end = 15, ?next = 15, ?less = 2

- runs(14, f, a, 3)
- clock(15)
- ?n must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- 2 = 3 - 1

### runs(15, f, d, 7)

Clause 17, line 44:

?n = 14, ?start = f, ?from = c, ?to = d, ?length = 8, ?end = 15, ?next = 15, ?left = 7

- wet(14, f, c)
- way(c, d, 8)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 7 = 8 - 1

### runs(15, f, e, 9)

Clause 17, line 44:

?n = 14, ?start = f, ?from = c, ?to = e, ?length = 10, ?end = 15, ?next = 15, ?left = 9

- wet(14, f, c)
- way(c, e, 10)
- clock(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?end must be a number or a date
- 15 \<= 15
- ?length must be a number
- 9 = 10 - 1

### question 2(a, 0)

Clause 29, line 116:

?place = a, ?distance = 0

- distance(a, a, 0)

### question 2(c, 2)

Clause 29, line 116:

?place = c, ?distance = 2

- distance(a, c, 2)

### question 2(b, 3)

Clause 29, line 116:

?place = b, ?distance = 3

- distance(a, b, 3)

### question 2(d, 8)

Clause 29, line 116:

?place = d, ?distance = 8

- distance(a, d, 8)

### question 2(e, 10)

Clause 29, line 116:

?place = e, ?distance = 10

- distance(a, e, 10)

### question 2(f, 13)

Clause 29, line 116:

?place = f, ?distance = 13

- distance(a, f, 13)

### check 1 holds(a, a, 0)

Clause 31, line 122:

?start = a, ?place = a, ?n = 0, `List0` = "\[\]", `Total0` = 0

- distance(a, a, 0)
- every "\[\]" for shortcut(a, a): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(f, f, 0)

Clause 31, line 122:

?start = f, ?place = f, ?n = 0, `List0` = "\[\]", `Total0` = 0

- distance(f, f, 0)
- every "\[\]" for shortcut(f, f): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(a, c, 2)

Clause 31, line 122:

?start = a, ?place = c, ?n = 2, `List0` = "\[\]", `Total0` = 0

- distance(a, c, 2)
- every "\[\]" for shortcut(a, c): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(a, b, 3)

Clause 31, line 122:

?start = a, ?place = b, ?n = 3, `List0` = "\[\]", `Total0` = 0

- distance(a, b, 3)
- every "\[\]" for shortcut(a, b): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(f, e, 3)

Clause 31, line 122:

?start = f, ?place = e, ?n = 3, `List0` = "\[\]", `Total0` = 0

- distance(f, e, 3)
- every "\[\]" for shortcut(f, e): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(f, d, 5)

Clause 31, line 122:

?start = f, ?place = d, ?n = 5, `List0` = "\[\]", `Total0` = 0

- distance(f, d, 5)
- every "\[\]" for shortcut(f, d): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(a, d, 8)

Clause 31, line 122:

?start = a, ?place = d, ?n = 8, `List0` = "\[\]", `Total0` = 0

- distance(a, d, 8)
- every "\[\]" for shortcut(a, d): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(f, b, 10)

Clause 31, line 122:

?start = f, ?place = b, ?n = 10, `List0` = "\[\]", `Total0` = 0

- distance(f, b, 10)
- every "\[\]" for shortcut(f, b): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(a, e, 10)

Clause 31, line 122:

?start = a, ?place = e, ?n = 10, `List0` = "\[\]", `Total0` = 0

- distance(a, e, 10)
- every "\[\]" for shortcut(a, e): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(f, c, 11)

Clause 31, line 122:

?start = f, ?place = c, ?n = 11, `List0` = "\[\]", `Total0` = 0

- distance(f, c, 11)
- every "\[\]" for shortcut(f, c): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(a, f, 13)

Clause 31, line 122:

?start = a, ?place = f, ?n = 13, `List0` = "\[\]", `Total0` = 0

- distance(a, f, 13)
- every "\[\]" for shortcut(a, f): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(f, a, 13)

Clause 31, line 122:

?start = f, ?place = a, ?n = 13, `List0` = "\[\]", `Total0` = 0

- distance(f, a, 13)
- every "\[\]" for shortcut(f, a): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(a, a, \[a\], 0)

Clause 35, line 128:

?start = a, ?goal = a, ?route = \[a\], ?distance = 0

- route(a, a, \[a\], 0)
- distance(a, a, 0)

### check 2 holds(a, f, \[a, c, b, d, e, f\], 13)

Clause 35, line 128:

?start = a, ?goal = f, ?route = \[a, c, b, d, e, f\], ?distance = 13

- route(a, f, \[a, c, b, d, e, f\], 13)
- distance(f, a, 13)

### check 2 holds(f, a, \[f, e, d, b, c, a\], 13)

Clause 35, line 128:

?start = f, ?goal = a, ?route = \[f, e, d, b, c, a\], ?distance = 13

- route(f, a, \[f, e, d, b, c, a\], 13)
- distance(a, f, 13)

## Derived facts

### question 1(?A, ?B, ?C, ?D)

- question 1(a, a, \[a\], 0)
- question 1(a, f, \[a, c, b, d, e, f\], 13)
- question 1(f, a, \[f, e, d, b, c, a\], 13)

### route(?A, ?B, ?C, ?D)

- route(a, a, \[a\], 0)
- route(a, f, \[a, c, b, d, e, f\], 13)
- route(f, a, \[f, e, d, b, c, a\], 13)

### back(?A, ?B, ?C, ?D, ?E)

- back(0, a, f, f, \[f\])
- back(0, f, a, a, \[a\])
- back(0, a, a, a, \[a\])
- back(1, a, f, e, \[e, f\])
- back(1, f, a, c, \[c, a\])
- back(2, a, f, d, \[d, e, f\])
- back(2, f, a, b, \[b, c, a\])
- back(3, a, f, b, \[b, d, e, f\])
- back(3, f, a, d, \[d, b, c, a\])
- back(4, a, f, c, \[c, b, d, e, f\])
- back(4, f, a, e, \[e, d, b, c, a\])
- back(5, a, f, a, \[a, c, b, d, e, f\])
- back(5, f, a, f, \[f, e, d, b, c, a\])

### distance(?A, ?B, ?C)

- distance(a, a, 0)
- distance(f, f, 0)
- distance(a, c, 2)
- distance(a, b, 3)
- distance(f, e, 3)
- distance(f, d, 5)
- distance(a, d, 8)
- distance(f, b, 10)
- distance(a, e, 10)
- distance(f, c, 11)
- distance(a, f, 13)
- distance(f, a, 13)

### from(?A, ?B, ?C)

- from(a, c, a)
- from(f, e, f)
- from(a, b, c)
- from(a, d, b)
- from(f, d, e)
- from(f, b, d)
- from(a, e, d)
- from(f, c, b)
- from(a, f, e)
- from(f, a, c)

### way(?A, ?B, ?C)

- way(a, b, 4)
- way(a, c, 2)
- way(b, c, 1)
- way(b, d, 5)
- way(c, d, 8)
- way(c, e, 10)
- way(d, e, 2)
- way(d, f, 6)
- way(e, f, 3)
- way(b, a, 4)
- way(c, a, 2)
- way(c, b, 1)
- way(d, b, 5)
- way(d, c, 8)
- way(e, c, 10)
- way(e, d, 2)
- way(f, d, 6)
- way(f, e, 3)

### wet(?A, ?B, ?C)

- wet(0, a, a)
- wet(0, f, f)
- wet(2, a, c)
- wet(3, a, b)
- wet(3, f, e)
- wet(4, a, a)
- wet(4, a, c)
- wet(4, a, b)
- wet(5, f, d)
- wet(6, a, c)
- wet(5, a, b)
- wet(5, a, c)
- wet(7, a, b)
- wet(6, f, f)
- wet(6, a, a)
- wet(7, f, e)
- wet(8, a, a)
- wet(6, a, b)
- wet(8, a, c)
- wet(6, f, d)
- wet(7, a, a)
- wet(8, a, b)
- wet(9, f, d)
- wet(10, a, c)
- wet(7, a, c)
- wet(9, a, b)
- wet(9, a, c)
- wet(11, a, b)
- wet(8, a, d)
- wet(9, f, e)
- wet(10, f, f)
- wet(10, a, a)
- wet(8, f, e)
- wet(11, f, e)
- wet(12, a, a)
- wet(10, a, b)
- wet(12, a, c)
- wet(9, a, d)
- wet(10, f, b)
- wet(9, a, a)
- wet(11, a, a)
- wet(12, a, b)
- wet(10, a, e)
- wet(11, f, d)
- wet(10, f, d)
- wet(13, f, d)
- wet(14, a, c)
- wet(11, a, c)
- wet(13, a, b)
- wet(11, f, c)
- wet(13, a, c)
- wet(15, a, b)
- wet(10, a, d)
- wet(11, f, f)
- wet(12, a, d)
- wet(12, f, f)
- wet(13, f, e)
- wet(14, f, f)
- wet(14, a, a)
- wet(11, a, e)
- wet(12, f, e)
- wet(15, f, e)
- wet(12, f, b)
- wet(14, a, b)
- wet(12, f, d)
- wet(11, a, d)
- wet(11, f, b)
- wet(13, a, d)
- wet(14, f, b)
- wet(13, a, a)
- wet(15, a, a)
- wet(13, a, f)
- wet(13, f, a)
- wet(12, a, e)
- wet(14, a, e)
- wet(15, f, d)
- wet(14, f, d)
- wet(13, f, c)
- wet(15, a, c)
- wet(12, f, c)
- wet(15, f, c)
- wet(14, a, d)
- wet(15, f, f)
- wet(14, f, a)
- wet(14, f, e)
- wet(14, a, f)
- wet(13, a, e)
- wet(15, a, e)
- wet(13, f, b)
- wet(15, a, d)
- wet(15, f, b)
- wet(15, a, f)
- wet(15, f, a)
- wet(14, f, c)

### later(?A, ?B, ?C)

- later(4, a, a)
- later(4, a, c)
- later(4, a, b)
- later(6, a, c)
- later(5, a, b)
- later(5, a, c)
- later(7, a, b)
- later(6, f, f)
- later(6, a, a)
- later(7, f, e)
- later(8, a, a)
- later(6, a, b)
- later(8, a, c)
- later(6, f, d)
- later(7, a, a)
- later(8, a, b)
- later(9, f, d)
- later(10, a, c)
- later(7, a, c)
- later(9, a, b)
- later(9, a, c)
- later(11, a, b)
- later(9, f, e)
- later(10, f, f)
- later(10, a, a)
- later(8, f, e)
- later(11, f, e)
- later(12, a, a)
- later(10, a, b)
- later(12, a, c)
- later(9, a, d)
- later(9, a, a)
- later(11, a, a)
- later(12, a, b)
- later(11, f, d)
- later(10, f, d)
- later(13, f, d)
- later(14, a, c)
- later(11, a, c)
- later(13, a, b)
- later(13, a, c)
- later(15, a, b)
- later(10, a, d)
- later(11, f, f)
- later(12, a, d)
- later(12, f, f)
- later(13, f, e)
- later(14, f, f)
- later(14, a, a)
- later(11, a, e)
- later(12, f, e)
- later(15, f, e)
- later(12, f, b)
- later(14, a, b)
- later(12, f, d)
- later(11, a, d)
- later(11, f, b)
- later(13, a, d)
- later(14, f, b)
- later(13, a, a)
- later(15, a, a)
- later(12, a, e)
- later(14, a, e)
- later(15, f, d)
- later(14, f, d)
- later(13, f, c)
- later(15, a, c)
- later(12, f, c)
- later(15, f, c)
- later(14, a, d)
- later(15, f, f)
- later(14, f, a)
- later(14, f, e)
- later(14, a, f)
- later(13, a, e)
- later(15, a, e)
- later(13, f, b)
- later(15, a, d)
- later(15, f, b)
- later(15, a, f)
- later(15, f, a)
- later(14, f, c)

### runs(?A, ?B, ?C, ?D)

- runs(1, a, b, 3)
- runs(1, a, c, 1)
- runs(1, f, d, 5)
- runs(1, f, e, 2)
- runs(2, a, b, 2)
- runs(2, a, c, 0)
- runs(2, f, d, 4)
- runs(2, f, e, 1)
- runs(3, a, d, 7)
- runs(3, a, e, 9)
- runs(3, a, a, 1)
- runs(3, a, b, 0)
- runs(3, a, b, 1)
- runs(3, f, d, 3)
- runs(3, f, e, 0)
- runs(4, a, d, 6)
- runs(4, a, e, 8)
- runs(4, a, a, 0)
- runs(4, a, c, 0)
- runs(4, a, d, 4)
- runs(4, a, a, 3)
- runs(4, f, f, 2)
- runs(4, f, c, 9)
- runs(4, f, d, 1)
- runs(5, a, b, 3)
- runs(5, a, c, 1)
- runs(4, a, b, 0)
- runs(4, f, d, 2)
- runs(5, a, d, 5)
- runs(5, a, e, 7)
- runs(5, a, d, 3)
- runs(5, a, a, 2)
- runs(5, f, f, 1)
- runs(5, f, c, 8)
- runs(5, f, d, 0)
- runs(6, a, b, 2)
- runs(6, a, c, 0)
- runs(5, a, d, 7)
- runs(5, a, e, 9)
- runs(5, a, a, 1)
- runs(5, a, b, 0)
- runs(5, a, c, 0)
- runs(5, a, d, 4)
- runs(5, a, a, 3)
- runs(6, f, e, 1)
- runs(6, f, f, 5)
- runs(6, f, b, 4)
- runs(6, f, c, 7)
- runs(7, a, d, 7)
- runs(7, a, e, 9)
- runs(7, a, a, 1)
- runs(7, a, b, 0)
- runs(5, f, d, 1)
- runs(6, a, d, 4)
- runs(6, a, e, 6)
- runs(6, a, d, 2)
- runs(6, a, a, 1)
- runs(6, f, f, 0)
- runs(7, a, b, 1)
- runs(6, a, d, 6)
- runs(6, a, e, 8)
- runs(6, a, a, 0)
- runs(6, a, d, 3)
- runs(6, a, a, 2)
- runs(7, f, e, 0)
- runs(7, f, f, 4)
- runs(7, f, b, 3)
- runs(7, f, c, 6)
- runs(8, a, d, 6)
- runs(8, a, e, 8)
- runs(8, a, a, 0)
- runs(6, a, a, 3)
- runs(6, a, d, 7)
- runs(6, a, e, 9)
- runs(6, a, b, 0)
- runs(8, a, c, 0)
- runs(8, a, d, 4)
- runs(8, a, a, 3)
- runs(7, f, d, 5)
- runs(7, f, e, 2)
- runs(7, a, b, 3)
- runs(7, a, c, 1)
- runs(8, f, f, 2)
- runs(8, f, c, 9)
- runs(8, f, d, 1)
- runs(9, a, b, 3)
- runs(9, a, c, 1)
- runs(6, f, d, 0)
- runs(7, a, d, 3)
- runs(7, a, e, 5)
- runs(7, a, d, 1)
- runs(7, a, a, 0)
- runs(8, a, b, 0)
- runs(7, a, d, 5)
- runs(7, a, e, 7)
- runs(7, a, d, 2)
- runs(8, f, f, 3)
- runs(8, f, b, 2)
- runs(8, f, c, 5)
- runs(9, a, d, 5)
- runs(9, a, e, 7)
- runs(7, a, a, 2)
- runs(7, a, d, 6)
- runs(7, a, e, 8)
- runs(9, a, d, 3)
- runs(9, a, a, 2)
- runs(8, f, d, 4)
- runs(8, f, e, 1)
- runs(8, a, b, 2)
- runs(9, f, f, 1)
- runs(9, f, c, 8)
- runs(9, f, d, 0)
- runs(10, a, b, 2)
- runs(10, a, c, 0)
- runs(7, a, c, 0)
- runs(7, a, d, 4)
- runs(7, a, a, 3)
- runs(9, a, d, 7)
- runs(9, a, e, 9)
- runs(9, a, a, 1)
- runs(9, a, b, 0)
- runs(7, f, e, 1)
- runs(7, f, f, 5)
- runs(7, f, b, 4)
- runs(7, f, c, 7)
- runs(8, a, b, 3)
- runs(8, a, c, 1)
- runs(9, a, c, 0)
- runs(9, a, d, 4)
- runs(9, a, a, 3)
- runs(10, f, e, 1)
- runs(10, f, f, 5)
- runs(10, f, b, 4)
- runs(10, f, c, 7)
- runs(11, a, d, 7)
- runs(11, a, e, 9)
- runs(11, a, a, 1)
- runs(11, a, b, 0)
- runs(8, a, d, 2)
- runs(8, a, e, 4)
- runs(8, a, d, 0)
- runs(8, a, e, 6)
- runs(8, a, d, 1)
- runs(9, f, f, 2)
- runs(9, f, b, 1)
- runs(9, f, c, 4)
- runs(10, a, d, 4)
- runs(10, a, e, 6)
- runs(8, a, a, 1)
- runs(8, a, d, 5)
- runs(8, a, e, 7)
- runs(10, a, d, 2)
- runs(10, a, a, 1)
- runs(9, f, d, 3)
- runs(9, f, e, 0)
- runs(9, a, b, 1)
- runs(10, f, f, 0)
- runs(11, a, b, 1)
- runs(8, a, d, 3)
- runs(8, a, a, 2)
- runs(10, a, d, 6)
- runs(10, a, e, 8)
- runs(10, a, a, 0)
- runs(8, f, e, 0)
- runs(8, f, f, 4)
- runs(8, f, b, 3)
- runs(8, f, c, 6)
- runs(9, a, b, 2)
- runs(10, a, d, 3)
- runs(10, a, a, 2)
- runs(11, f, e, 0)
- runs(11, f, f, 4)
- runs(11, f, b, 3)
- runs(11, f, c, 6)
- runs(12, a, d, 6)
- runs(12, a, e, 8)
- runs(12, a, a, 0)
- runs(8, a, d, 7)
- runs(8, a, e, 9)
- runs(10, a, a, 3)
- runs(10, a, d, 7)
- runs(10, a, e, 9)
- runs(10, a, b, 0)
- runs(12, a, c, 0)
- runs(12, a, d, 4)
- runs(12, a, a, 3)
- runs(9, a, e, 1)
- runs(9, a, f, 5)
- runs(9, a, b, 4)
- runs(9, a, c, 7)
- runs(10, f, f, 2)
- runs(10, f, c, 9)
- runs(10, f, d, 1)
- runs(11, f, d, 5)
- runs(11, f, e, 2)
- runs(11, a, b, 3)
- runs(11, a, c, 1)
- runs(9, f, c, 9)
- runs(9, f, d, 1)
- runs(12, f, f, 2)
- runs(12, f, c, 9)
- runs(12, f, d, 1)
- runs(13, a, b, 3)
- runs(13, a, c, 1)
- runs(9, a, d, 1)
- runs(9, a, e, 3)
- runs(9, a, e, 5)
- runs(9, a, d, 0)
- runs(10, f, f, 1)
- runs(10, f, b, 0)
- runs(10, f, c, 3)
- runs(11, a, d, 3)
- runs(11, a, e, 5)
- runs(9, a, a, 0)
- runs(9, a, e, 6)
- runs(11, a, d, 1)
- runs(11, a, a, 0)
- runs(10, f, d, 2)
- runs(12, a, b, 0)
- runs(9, a, d, 2)
- runs(11, a, d, 5)
- runs(11, a, e, 7)
- runs(9, f, f, 3)
- runs(9, f, b, 2)
- runs(9, f, c, 5)
- runs(10, a, b, 1)
- runs(11, a, d, 2)
- runs(12, f, f, 3)
- runs(12, f, b, 2)
- runs(12, f, c, 5)
- runs(13, a, d, 5)
- runs(13, a, e, 7)
- runs(9, a, d, 6)
- runs(9, a, e, 8)
- runs(11, a, a, 2)
- runs(11, a, d, 6)
- runs(11, a, e, 8)
- runs(13, a, d, 3)
- runs(13, a, a, 2)
- runs(10, a, e, 0)
- runs(10, a, f, 4)
- runs(10, a, b, 3)
- runs(10, a, c, 6)
- runs(11, f, f, 1)
- runs(11, f, c, 8)
- runs(11, f, d, 0)
- runs(12, f, d, 4)
- runs(12, f, e, 1)
- runs(12, a, b, 2)
- runs(10, f, c, 8)
- runs(10, f, d, 0)
- runs(13, f, f, 1)
- runs(13, f, c, 8)
- runs(13, f, d, 0)
- runs(14, a, b, 2)
- runs(14, a, c, 0)
- runs(11, a, c, 0)
- runs(11, a, d, 4)
- runs(11, a, a, 3)
- runs(13, a, d, 7)
- runs(13, a, e, 9)
- runs(13, a, a, 1)
- runs(13, a, b, 0)
- runs(10, a, e, 1)
- runs(10, a, f, 5)
- runs(10, a, b, 4)
- runs(10, a, c, 7)
- runs(11, f, c, 0)
- runs(11, f, d, 4)
- runs(11, f, a, 3)
- runs(10, a, c, 1)
- runs(12, a, b, 3)
- runs(12, a, c, 1)
- runs(13, a, c, 0)
- runs(13, a, d, 4)
- runs(13, a, a, 3)
- runs(11, a, f, 2)
- runs(11, a, c, 9)
- runs(12, f, f, 5)
- runs(12, f, b, 4)
- runs(12, f, c, 7)
- runs(11, f, e, 1)
- runs(11, f, f, 5)
- runs(11, f, b, 4)
- runs(11, f, c, 7)
- runs(14, f, e, 1)
- runs(14, f, f, 5)
- runs(14, f, b, 4)
- runs(14, f, c, 7)
- runs(15, a, d, 7)
- runs(15, a, e, 9)
- runs(15, a, a, 1)
- runs(15, a, b, 0)
- runs(10, a, d, 0)
- runs(10, a, e, 2)
- runs(10, a, e, 4)
- runs(11, f, f, 0)
- runs(11, f, c, 2)
- runs(12, a, d, 2)
- runs(12, a, e, 4)
- runs(10, a, e, 5)
- runs(12, a, d, 0)
- runs(11, f, d, 1)
- runs(10, a, d, 1)
- runs(12, a, e, 6)
- runs(10, f, b, 1)
- runs(10, f, c, 4)
- runs(12, a, d, 1)
- runs(13, f, f, 2)
- runs(13, f, b, 1)
- runs(13, f, c, 4)
- runs(14, a, d, 4)
- runs(14, a, e, 6)
- runs(10, a, d, 5)
- runs(10, a, e, 7)
- runs(12, a, a, 1)
- runs(12, a, d, 5)
- runs(12, a, e, 7)
- runs(14, a, d, 2)
- runs(14, a, a, 1)
- runs(11, a, f, 3)
- runs(11, a, b, 2)
- runs(11, a, c, 5)
- runs(12, f, f, 0)
- runs(13, f, d, 3)
- runs(13, f, e, 0)
- runs(13, a, b, 1)
- runs(14, f, f, 0)
- runs(15, a, b, 1)
- runs(12, a, d, 3)
- runs(12, a, a, 2)
- runs(14, a, d, 6)
- runs(14, a, e, 8)
- runs(14, a, a, 0)
- runs(11, a, e, 0)
- runs(11, a, f, 4)
- runs(11, a, c, 6)
- runs(12, f, d, 3)
- runs(12, f, a, 2)
- runs(13, a, b, 2)
- runs(14, a, d, 3)
- runs(14, a, a, 2)
- runs(12, a, f, 1)
- runs(12, a, c, 8)
- runs(13, f, f, 4)
- runs(13, f, b, 3)
- runs(13, f, c, 6)
- runs(12, f, e, 0)
- runs(12, f, f, 4)
- runs(12, f, b, 3)
- runs(12, f, c, 6)
- runs(15, f, e, 0)
- runs(15, f, f, 4)
- runs(15, f, b, 3)
- runs(15, f, c, 6)
- runs(12, a, d, 7)
- runs(12, a, e, 9)
- runs(14, a, a, 3)
- runs(12, f, d, 7)
- runs(12, f, e, 9)
- runs(12, f, a, 1)
- runs(12, f, b, 0)
- runs(14, a, d, 7)
- runs(14, a, e, 9)
- runs(14, a, b, 0)
- runs(11, a, e, 1)
- runs(11, a, f, 5)
- runs(11, a, b, 4)
- runs(11, a, c, 7)
- runs(12, f, d, 5)
- runs(12, f, e, 2)
- runs(13, a, e, 1)
- runs(13, a, f, 5)
- runs(13, a, b, 4)
- runs(13, a, c, 7)
- runs(13, f, d, 5)
- runs(13, f, e, 2)
- runs(14, f, f, 2)
- runs(14, f, c, 9)
- runs(14, f, d, 1)
- runs(15, f, d, 5)
- runs(15, f, e, 2)
- runs(15, a, b, 3)
- runs(15, a, c, 1)
- runs(12, a, f, 2)
- runs(12, a, c, 9)
- runs(13, f, c, 9)
- runs(13, f, d, 1)
- runs(11, a, e, 3)
- runs(12, f, c, 1)
- runs(13, a, d, 1)
- runs(13, a, e, 3)
- runs(11, a, e, 4)
- runs(12, f, d, 0)
- runs(11, a, d, 0)
- runs(13, a, e, 5)
- runs(11, f, b, 0)
- runs(11, f, c, 3)
- runs(13, a, d, 0)
- runs(14, f, f, 1)
- runs(14, f, b, 0)
- runs(14, f, c, 3)
- runs(15, a, d, 3)
- runs(15, a, e, 5)
- runs(11, a, e, 6)
- runs(13, a, a, 0)
- runs(13, a, e, 6)
- runs(15, a, d, 1)
- runs(15, a, a, 0)
- runs(12, a, b, 1)
- runs(12, a, c, 4)
- runs(14, f, d, 2)
- runs(13, a, d, 2)
- runs(15, a, d, 5)
- runs(15, a, e, 7)
- runs(12, a, f, 3)
- runs(12, a, c, 5)
- runs(13, f, d, 2)
- runs(13, f, a, 1)
- runs(14, a, b, 1)
- runs(15, a, d, 2)
- runs(13, a, f, 0)
- runs(14, f, f, 3)
- runs(14, f, b, 2)
- runs(14, f, c, 5)
- runs(13, f, f, 3)
- runs(13, f, b, 2)
- runs(13, f, c, 5)
- runs(13, a, d, 6)
- runs(13, a, e, 8)
- runs(15, a, a, 2)
- runs(13, f, d, 6)
- runs(13, f, e, 8)
- runs(13, f, a, 0)
- runs(15, a, d, 6)
- runs(15, a, e, 8)
- runs(12, a, e, 0)
- runs(12, a, f, 4)
- runs(12, a, c, 6)
- runs(13, f, d, 4)
- runs(13, f, e, 1)
- runs(14, a, e, 0)
- runs(14, a, f, 4)
- runs(14, a, b, 3)
- runs(14, a, c, 6)
- runs(14, f, d, 4)
- runs(15, f, f, 1)
- runs(15, f, c, 8)
- runs(15, f, d, 0)
- runs(13, a, f, 1)
- runs(13, a, c, 8)
- runs(14, f, c, 8)
- runs(14, f, d, 0)
- runs(13, f, c, 0)
- runs(13, f, a, 3)
- runs(15, a, c, 0)
- runs(15, a, d, 4)
- runs(15, a, a, 3)
- runs(13, f, f, 5)
- runs(13, f, b, 4)
- runs(13, f, c, 7)
- runs(12, a, e, 1)
- runs(12, a, f, 5)
- runs(12, a, b, 4)
- runs(12, a, c, 7)
- runs(12, f, c, 0)
- runs(12, f, a, 3)
- runs(14, a, e, 1)
- runs(14, a, f, 5)
- runs(14, a, b, 4)
- runs(14, a, c, 7)
- runs(15, f, c, 0)
- runs(15, f, d, 4)
- runs(15, f, a, 3)
- runs(14, a, c, 1)
- runs(14, a, d, 5)
- runs(14, a, e, 2)
- runs(14, f, b, 3)
- runs(14, f, c, 1)
- runs(13, a, f, 2)
- runs(13, a, c, 9)
- runs(15, a, f, 2)
- runs(15, a, c, 9)
- runs(15, f, e, 1)
- runs(15, f, f, 5)
- runs(15, f, b, 4)
- runs(15, f, c, 7)
- runs(12, a, e, 2)
- runs(14, a, d, 0)
- runs(12, a, e, 3)
- runs(14, a, e, 4)
- runs(12, f, c, 2)
- runs(15, f, f, 0)
- runs(15, f, c, 2)
- runs(12, a, e, 5)
- runs(14, a, e, 5)
- runs(13, a, c, 3)
- runs(15, f, d, 1)
- runs(14, a, d, 1)
- runs(13, a, c, 4)
- runs(14, f, a, 0)
- runs(15, f, f, 2)
- runs(15, f, b, 1)
- runs(15, f, c, 4)
- runs(14, f, b, 1)
- runs(14, f, c, 4)
- runs(14, a, e, 7)
- runs(14, f, d, 5)
- runs(14, f, e, 7)
- runs(13, a, f, 3)
- runs(13, a, c, 5)
- runs(14, f, d, 3)
- runs(14, f, e, 0)
- runs(15, a, f, 3)
- runs(15, a, b, 2)
- runs(15, a, c, 5)
- runs(15, f, d, 3)
- runs(14, a, f, 0)
- runs(14, f, a, 2)
- runs(14, f, f, 4)
- runs(14, f, c, 6)
- runs(13, a, e, 0)
- runs(13, a, f, 4)
- runs(13, a, c, 6)
- runs(13, f, a, 2)
- runs(15, a, e, 0)
- runs(15, a, f, 4)
- runs(15, a, c, 6)
- runs(15, a, e, 1)
- runs(15, f, b, 2)
- runs(14, a, f, 1)
- runs(14, a, c, 8)
- runs(14, f, d, 7)
- runs(14, f, e, 9)
- runs(14, f, a, 1)
- runs(13, f, d, 7)
- runs(13, f, e, 9)
- runs(13, f, b, 0)
- runs(15, a, f, 5)
- runs(15, a, b, 4)
- runs(15, a, c, 7)
- runs(15, f, c, 1)
- runs(15, f, c, 9)
- runs(15, a, e, 2)
- runs(14, a, f, 2)
- runs(14, a, c, 9)
- runs(13, a, e, 2)
- runs(15, a, e, 3)
- runs(13, f, c, 1)
- runs(13, a, e, 4)
- runs(15, a, e, 4)
- runs(14, a, c, 2)
- runs(15, a, d, 0)
- runs(14, a, c, 3)
- runs(15, f, b, 0)
- runs(15, f, c, 3)
- runs(15, a, e, 6)
- runs(15, f, e, 6)
- runs(14, a, c, 4)
- runs(15, f, d, 2)
- runs(15, f, a, 1)
- runs(15, f, f, 3)
- runs(15, f, c, 5)
- runs(14, a, f, 3)
- runs(14, a, c, 5)
- runs(15, a, f, 0)
- runs(15, f, d, 6)
- runs(15, f, e, 8)
- runs(15, f, a, 0)
- runs(14, f, d, 6)
- runs(14, f, e, 8)
- runs(15, a, f, 1)
- runs(15, a, c, 8)
- runs(14, f, c, 0)
- runs(14, f, a, 3)
- runs(14, a, e, 3)
- runs(15, a, c, 2)
- runs(15, a, c, 3)
- runs(15, a, c, 4)
- runs(15, f, e, 7)
- runs(15, f, a, 2)
- runs(15, f, d, 7)
- runs(15, f, e, 9)

### question 2(?A, ?B)

- question 2(a, 0)
- question 2(c, 2)
- question 2(b, 3)
- question 2(d, 8)
- question 2(e, 10)
- question 2(f, 13)

### check 1 holds(?A, ?B, ?C)

- check 1 holds(a, a, 0)
- check 1 holds(f, f, 0)
- check 1 holds(a, c, 2)
- check 1 holds(a, b, 3)
- check 1 holds(f, e, 3)
- check 1 holds(f, d, 5)
- check 1 holds(a, d, 8)
- check 1 holds(f, b, 10)
- check 1 holds(a, e, 10)
- check 1 holds(f, c, 11)
- check 1 holds(a, f, 13)
- check 1 holds(f, a, 13)

### shortcut(?A, ?B)

No answers.

### check 1 fails(?A, ?B, ?C)

No answers.

### check 2 holds(?A, ?B, ?C, ?D)

- check 2 holds(a, a, \[a\], 0)
- check 2 holds(a, f, \[a, c, b, d, e, f\], 13)
- check 2 holds(f, a, \[f, e, d, b, c, a\], 13)

### check 2 fails(?A, ?B, ?C, ?D)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(a, a, \[a\], 0)
- question 1(a, f, \[a, c, b, d, e, f\], 13)
- question 1(f, a, \[f, e, d, b, c, a\], 13)

### route(?E, ?F, ?G, ?H)

- route(a, a, \[a\], 0)
- route(a, f, \[a, c, b, d, e, f\], 13)
- route(f, a, \[f, e, d, b, c, a\], 13)

### back(?I, ?J, ?K, ?J, ?L)

- back(0, a, a, a, \[a\])
- back(5, a, f, a, \[a, c, b, d, e, f\])
- back(5, f, a, f, \[f, e, d, b, c, a\])

### distance(a, a, ?M)

- distance(a, a, 0)

### distance(a, f, ?M)

- distance(a, f, 13)

### distance(f, a, ?M)

- distance(f, a, 13)

### back(?N, ?O, ?P, ?Q, ?R)

- back(0, a, f, f, \[f\])
- back(0, f, a, a, \[a\])
- back(0, a, a, a, \[a\])
- back(1, a, f, e, \[e, f\])
- back(1, f, a, c, \[c, a\])
- back(2, a, f, d, \[d, e, f\])
- back(2, f, a, b, \[b, c, a\])
- back(3, a, f, b, \[b, d, e, f\])
- back(3, f, a, d, \[d, b, c, a\])
- back(4, a, f, c, \[c, b, d, e, f\])
- back(4, f, a, e, \[e, d, b, c, a\])
- back(5, a, f, a, \[a, c, b, d, e, f\])
- back(5, f, a, f, \[f, e, d, b, c, a\])

### from(a, f, ?S)

- from(a, f, e)

### from(f, a, ?S)

- from(f, a, c)

### from(a, a, ?S)

No answers.

### from(a, e, ?S)

- from(a, e, d)

### from(f, c, ?S)

- from(f, c, b)

### from(a, d, ?S)

- from(a, d, b)

### from(f, b, ?S)

- from(f, b, d)

### from(a, b, ?S)

- from(a, b, c)

### from(f, d, ?S)

- from(f, d, e)

### from(a, c, ?S)

- from(a, c, a)

### from(f, e, ?S)

- from(f, e, f)

### from(f, f, ?S)

No answers.

### distance(?T, ?U, ?V)

- distance(a, a, 0)
- distance(f, f, 0)
- distance(a, c, 2)
- distance(a, b, 3)
- distance(f, e, 3)
- distance(f, d, 5)
- distance(a, d, 8)
- distance(f, b, 10)
- distance(a, e, 10)
- distance(f, c, 11)
- distance(a, f, 13)
- distance(f, a, 13)

### way(a, ?W, ?X)

- way(a, b, 4)
- way(a, c, 2)

### distance(a, b, ?Y)

- distance(a, b, 3)

### distance(a, c, ?Y)

- distance(a, c, 2)

### way(f, ?W, ?X)

- way(f, d, 6)
- way(f, e, 3)

### distance(f, d, ?Y)

- distance(f, d, 5)

### distance(f, e, ?Y)

- distance(f, e, 3)

### way(c, ?W, ?X)

- way(c, d, 8)
- way(c, e, 10)
- way(c, a, 2)
- way(c, b, 1)

### distance(a, d, ?Y)

- distance(a, d, 8)

### distance(a, e, ?Y)

- distance(a, e, 10)

### way(b, ?W, ?X)

- way(b, c, 1)
- way(b, d, 5)
- way(b, a, 4)

### way(e, ?W, ?X)

- way(e, f, 3)
- way(e, c, 10)
- way(e, d, 2)

### distance(f, f, ?Y)

- distance(f, f, 0)

### distance(f, c, ?Y)

- distance(f, c, 11)

### way(d, ?W, ?X)

- way(d, e, 2)
- way(d, f, 6)
- way(d, b, 5)
- way(d, c, 8)

### distance(f, b, ?Y)

- distance(f, b, 10)

### wet(?Z, ?A1, ?B1)

- wet(0, a, a)
- wet(0, f, f)
- wet(2, a, c)
- wet(3, a, b)
- wet(3, f, e)
- wet(4, a, a)
- wet(4, a, c)
- wet(4, a, b)
- wet(5, f, d)
- wet(6, a, c)
- wet(5, a, b)
- wet(5, a, c)
- wet(7, a, b)
- wet(6, f, f)
- wet(6, a, a)
- wet(7, f, e)
- wet(8, a, a)
- wet(6, a, b)
- wet(8, a, c)
- wet(6, f, d)
- wet(7, a, a)
- wet(8, a, b)
- wet(9, f, d)
- wet(10, a, c)
- wet(7, a, c)
- wet(9, a, b)
- wet(9, a, c)
- wet(11, a, b)
- wet(8, a, d)
- wet(9, f, e)
- wet(10, f, f)
- wet(10, a, a)
- wet(8, f, e)
- wet(11, f, e)
- wet(12, a, a)
- wet(10, a, b)
- wet(12, a, c)
- wet(9, a, d)
- wet(10, f, b)
- wet(9, a, a)
- wet(11, a, a)
- wet(12, a, b)
- wet(10, a, e)
- wet(11, f, d)
- wet(10, f, d)
- wet(13, f, d)
- wet(14, a, c)
- wet(11, a, c)
- wet(13, a, b)
- wet(11, f, c)
- wet(13, a, c)
- wet(15, a, b)
- wet(10, a, d)
- wet(11, f, f)
- wet(12, a, d)
- wet(12, f, f)
- wet(13, f, e)
- wet(14, f, f)
- wet(14, a, a)
- wet(11, a, e)
- wet(12, f, e)
- wet(15, f, e)
- wet(12, f, b)
- wet(14, a, b)
- wet(12, f, d)
- wet(11, a, d)
- wet(11, f, b)
- wet(13, a, d)
- wet(14, f, b)
- wet(13, a, a)
- wet(15, a, a)
- wet(13, a, f)
- wet(13, f, a)
- wet(12, a, e)
- wet(14, a, e)
- wet(15, f, d)
- wet(14, f, d)
- wet(13, f, c)
- wet(15, a, c)
- wet(12, f, c)
- wet(15, f, c)
- wet(14, a, d)
- wet(15, f, f)
- wet(14, f, a)
- wet(14, f, e)
- wet(14, a, f)
- wet(13, a, e)
- wet(15, a, e)
- wet(13, f, b)
- wet(15, a, d)
- wet(15, f, b)
- wet(15, a, f)
- wet(15, f, a)
- wet(14, f, c)

### later(0, a, a)

No.

### later(0, f, f)

No.

### later(2, a, c)

No.

### later(3, a, b)

No.

### later(3, f, e)

No.

### later(4, a, a)

Yes.

### later(4, a, c)

Yes.

### later(4, a, b)

Yes.

### later(5, f, d)

No.

### later(6, a, c)

Yes.

### later(5, a, b)

Yes.

### later(5, a, c)

Yes.

### later(7, a, b)

Yes.

### later(6, f, f)

Yes.

### later(6, a, a)

Yes.

### later(7, f, e)

Yes.

### later(8, a, a)

Yes.

### later(6, a, b)

Yes.

### later(8, a, c)

Yes.

### later(6, f, d)

Yes.

### later(7, a, a)

Yes.

### later(8, a, b)

Yes.

### later(9, f, d)

Yes.

### later(10, a, c)

Yes.

### later(7, a, c)

Yes.

### later(9, a, b)

Yes.

### later(9, a, c)

Yes.

### later(11, a, b)

Yes.

### later(8, a, d)

No.

### later(9, f, e)

Yes.

### later(10, f, f)

Yes.

### later(10, a, a)

Yes.

### later(8, f, e)

Yes.

### later(11, f, e)

Yes.

### later(12, a, a)

Yes.

### later(10, a, b)

Yes.

### later(12, a, c)

Yes.

### later(9, a, d)

Yes.

### later(10, f, b)

No.

### later(9, a, a)

Yes.

### later(11, a, a)

Yes.

### later(12, a, b)

Yes.

### later(10, a, e)

No.

### later(11, f, d)

Yes.

### later(10, f, d)

Yes.

### later(13, f, d)

Yes.

### later(14, a, c)

Yes.

### later(11, a, c)

Yes.

### later(13, a, b)

Yes.

### later(11, f, c)

No.

### later(13, a, c)

Yes.

### later(15, a, b)

Yes.

### later(10, a, d)

Yes.

### later(11, f, f)

Yes.

### later(12, a, d)

Yes.

### later(12, f, f)

Yes.

### later(13, f, e)

Yes.

### later(14, f, f)

Yes.

### later(14, a, a)

Yes.

### later(11, a, e)

Yes.

### later(12, f, e)

Yes.

### later(15, f, e)

Yes.

### later(12, f, b)

Yes.

### later(14, a, b)

Yes.

### later(12, f, d)

Yes.

### later(11, a, d)

Yes.

### later(11, f, b)

Yes.

### later(13, a, d)

Yes.

### later(14, f, b)

Yes.

### later(13, a, a)

Yes.

### later(15, a, a)

Yes.

### later(13, a, f)

No.

### later(13, f, a)

No.

### later(12, a, e)

Yes.

### later(14, a, e)

Yes.

### later(15, f, d)

Yes.

### later(14, f, d)

Yes.

### later(13, f, c)

Yes.

### later(15, a, c)

Yes.

### later(12, f, c)

Yes.

### later(15, f, c)

Yes.

### later(14, a, d)

Yes.

### later(15, f, f)

Yes.

### later(14, f, a)

Yes.

### later(14, f, e)

Yes.

### later(14, a, f)

Yes.

### later(13, a, e)

Yes.

### later(15, a, e)

Yes.

### later(13, f, b)

Yes.

### later(15, a, d)

Yes.

### later(15, f, b)

Yes.

### later(15, a, f)

Yes.

### later(15, f, a)

Yes.

### later(14, f, c)

Yes.

### runs(?C1, ?D1, ?E1, 0)

- runs(2, a, c, 0)
- runs(3, a, b, 0)
- runs(3, f, e, 0)
- runs(4, a, a, 0)
- runs(4, a, c, 0)
- runs(4, a, b, 0)
- runs(5, f, d, 0)
- runs(6, a, c, 0)
- runs(5, a, b, 0)
- runs(5, a, c, 0)
- runs(7, a, b, 0)
- runs(6, f, f, 0)
- runs(6, a, a, 0)
- runs(7, f, e, 0)
- runs(8, a, a, 0)
- runs(6, a, b, 0)
- runs(8, a, c, 0)
- runs(6, f, d, 0)
- runs(7, a, a, 0)
- runs(8, a, b, 0)
- runs(9, f, d, 0)
- runs(10, a, c, 0)
- runs(7, a, c, 0)
- runs(9, a, b, 0)
- runs(9, a, c, 0)
- runs(11, a, b, 0)
- runs(8, a, d, 0)
- runs(9, f, e, 0)
- runs(10, f, f, 0)
- runs(10, a, a, 0)
- runs(8, f, e, 0)
- runs(11, f, e, 0)
- runs(12, a, a, 0)
- runs(10, a, b, 0)
- runs(12, a, c, 0)
- runs(9, a, d, 0)
- runs(10, f, b, 0)
- runs(9, a, a, 0)
- runs(11, a, a, 0)
- runs(12, a, b, 0)
- runs(10, a, e, 0)
- runs(11, f, d, 0)
- runs(10, f, d, 0)
- runs(13, f, d, 0)
- runs(14, a, c, 0)
- runs(11, a, c, 0)
- runs(13, a, b, 0)
- runs(11, f, c, 0)
- runs(13, a, c, 0)
- runs(15, a, b, 0)
- runs(10, a, d, 0)
- runs(11, f, f, 0)
- runs(12, a, d, 0)
- runs(12, f, f, 0)
- runs(13, f, e, 0)
- runs(14, f, f, 0)
- runs(14, a, a, 0)
- runs(11, a, e, 0)
- runs(12, f, e, 0)
- runs(15, f, e, 0)
- runs(12, f, b, 0)
- runs(14, a, b, 0)
- runs(12, f, d, 0)
- runs(11, a, d, 0)
- runs(11, f, b, 0)
- runs(13, a, d, 0)
- runs(14, f, b, 0)
- runs(13, a, a, 0)
- runs(15, a, a, 0)
- runs(13, a, f, 0)
- runs(13, f, a, 0)
- runs(12, a, e, 0)
- runs(14, a, e, 0)
- runs(15, f, d, 0)
- runs(14, f, d, 0)
- runs(13, f, c, 0)
- runs(15, a, c, 0)
- runs(12, f, c, 0)
- runs(15, f, c, 0)
- runs(14, a, d, 0)
- runs(15, f, f, 0)
- runs(14, f, a, 0)
- runs(14, f, e, 0)
- runs(14, a, f, 0)
- runs(13, a, e, 0)
- runs(15, a, e, 0)
- runs(13, f, b, 0)
- runs(15, a, d, 0)
- runs(15, f, b, 0)
- runs(15, a, f, 0)
- runs(15, f, a, 0)
- runs(14, f, c, 0)

### runs(?F1, ?G1, ?H1, ?I1)

- runs(1, a, b, 3)
- runs(1, a, c, 1)
- runs(1, f, d, 5)
- runs(1, f, e, 2)
- runs(2, a, b, 2)
- runs(2, a, c, 0)
- runs(2, f, d, 4)
- runs(2, f, e, 1)
- runs(3, a, d, 7)
- runs(3, a, e, 9)
- runs(3, a, a, 1)
- runs(3, a, b, 0)
- runs(3, a, b, 1)
- runs(3, f, d, 3)
- runs(3, f, e, 0)
- runs(4, a, d, 6)
- runs(4, a, e, 8)
- runs(4, a, a, 0)
- runs(4, a, c, 0)
- runs(4, a, d, 4)
- runs(4, a, a, 3)
- runs(4, f, f, 2)
- runs(4, f, c, 9)
- runs(4, f, d, 1)
- runs(5, a, b, 3)
- runs(5, a, c, 1)
- runs(4, a, b, 0)
- runs(4, f, d, 2)
- runs(5, a, d, 5)
- runs(5, a, e, 7)
- runs(5, a, d, 3)
- runs(5, a, a, 2)
- runs(5, f, f, 1)
- runs(5, f, c, 8)
- runs(5, f, d, 0)
- runs(6, a, b, 2)
- runs(6, a, c, 0)
- runs(5, a, d, 7)
- runs(5, a, e, 9)
- runs(5, a, a, 1)
- runs(5, a, b, 0)
- runs(5, a, c, 0)
- runs(5, a, d, 4)
- runs(5, a, a, 3)
- runs(6, f, e, 1)
- runs(6, f, f, 5)
- runs(6, f, b, 4)
- runs(6, f, c, 7)
- runs(7, a, d, 7)
- runs(7, a, e, 9)
- runs(7, a, a, 1)
- runs(7, a, b, 0)
- runs(5, f, d, 1)
- runs(6, a, d, 4)
- runs(6, a, e, 6)
- runs(6, a, d, 2)
- runs(6, a, a, 1)
- runs(6, f, f, 0)
- runs(7, a, b, 1)
- runs(6, a, d, 6)
- runs(6, a, e, 8)
- runs(6, a, a, 0)
- runs(6, a, d, 3)
- runs(6, a, a, 2)
- runs(7, f, e, 0)
- runs(7, f, f, 4)
- runs(7, f, b, 3)
- runs(7, f, c, 6)
- runs(8, a, d, 6)
- runs(8, a, e, 8)
- runs(8, a, a, 0)
- runs(6, a, a, 3)
- runs(6, a, d, 7)
- runs(6, a, e, 9)
- runs(6, a, b, 0)
- runs(8, a, c, 0)
- runs(8, a, d, 4)
- runs(8, a, a, 3)
- runs(7, f, d, 5)
- runs(7, f, e, 2)
- runs(7, a, b, 3)
- runs(7, a, c, 1)
- runs(8, f, f, 2)
- runs(8, f, c, 9)
- runs(8, f, d, 1)
- runs(9, a, b, 3)
- runs(9, a, c, 1)
- runs(6, f, d, 0)
- runs(7, a, d, 3)
- runs(7, a, e, 5)
- runs(7, a, d, 1)
- runs(7, a, a, 0)
- runs(8, a, b, 0)
- runs(7, a, d, 5)
- runs(7, a, e, 7)
- runs(7, a, d, 2)
- runs(8, f, f, 3)
- runs(8, f, b, 2)
- runs(8, f, c, 5)
- runs(9, a, d, 5)
- runs(9, a, e, 7)
- runs(7, a, a, 2)
- runs(7, a, d, 6)
- runs(7, a, e, 8)
- runs(9, a, d, 3)
- runs(9, a, a, 2)
- runs(8, f, d, 4)
- runs(8, f, e, 1)
- runs(8, a, b, 2)
- runs(9, f, f, 1)
- runs(9, f, c, 8)
- runs(9, f, d, 0)
- runs(10, a, b, 2)
- runs(10, a, c, 0)
- runs(7, a, c, 0)
- runs(7, a, d, 4)
- runs(7, a, a, 3)
- runs(9, a, d, 7)
- runs(9, a, e, 9)
- runs(9, a, a, 1)
- runs(9, a, b, 0)
- runs(7, f, e, 1)
- runs(7, f, f, 5)
- runs(7, f, b, 4)
- runs(7, f, c, 7)
- runs(8, a, b, 3)
- runs(8, a, c, 1)
- runs(9, a, c, 0)
- runs(9, a, d, 4)
- runs(9, a, a, 3)
- runs(10, f, e, 1)
- runs(10, f, f, 5)
- runs(10, f, b, 4)
- runs(10, f, c, 7)
- runs(11, a, d, 7)
- runs(11, a, e, 9)
- runs(11, a, a, 1)
- runs(11, a, b, 0)
- runs(8, a, d, 2)
- runs(8, a, e, 4)
- runs(8, a, d, 0)
- runs(8, a, e, 6)
- runs(8, a, d, 1)
- runs(9, f, f, 2)
- runs(9, f, b, 1)
- runs(9, f, c, 4)
- runs(10, a, d, 4)
- runs(10, a, e, 6)
- runs(8, a, a, 1)
- runs(8, a, d, 5)
- runs(8, a, e, 7)
- runs(10, a, d, 2)
- runs(10, a, a, 1)
- runs(9, f, d, 3)
- runs(9, f, e, 0)
- runs(9, a, b, 1)
- runs(10, f, f, 0)
- runs(11, a, b, 1)
- runs(8, a, d, 3)
- runs(8, a, a, 2)
- runs(10, a, d, 6)
- runs(10, a, e, 8)
- runs(10, a, a, 0)
- runs(8, f, e, 0)
- runs(8, f, f, 4)
- runs(8, f, b, 3)
- runs(8, f, c, 6)
- runs(9, a, b, 2)
- runs(10, a, d, 3)
- runs(10, a, a, 2)
- runs(11, f, e, 0)
- runs(11, f, f, 4)
- runs(11, f, b, 3)
- runs(11, f, c, 6)
- runs(12, a, d, 6)
- runs(12, a, e, 8)
- runs(12, a, a, 0)
- runs(8, a, d, 7)
- runs(8, a, e, 9)
- runs(10, a, a, 3)
- runs(10, a, d, 7)
- runs(10, a, e, 9)
- runs(10, a, b, 0)
- runs(12, a, c, 0)
- runs(12, a, d, 4)
- runs(12, a, a, 3)
- runs(9, a, e, 1)
- runs(9, a, f, 5)
- runs(9, a, b, 4)
- runs(9, a, c, 7)
- runs(10, f, f, 2)
- runs(10, f, c, 9)
- runs(10, f, d, 1)
- runs(11, f, d, 5)
- runs(11, f, e, 2)
- runs(11, a, b, 3)
- runs(11, a, c, 1)
- runs(9, f, c, 9)
- runs(9, f, d, 1)
- runs(12, f, f, 2)
- runs(12, f, c, 9)
- runs(12, f, d, 1)
- runs(13, a, b, 3)
- runs(13, a, c, 1)
- runs(9, a, d, 1)
- runs(9, a, e, 3)
- runs(9, a, e, 5)
- runs(9, a, d, 0)
- runs(10, f, f, 1)
- runs(10, f, b, 0)
- runs(10, f, c, 3)
- runs(11, a, d, 3)
- runs(11, a, e, 5)
- runs(9, a, a, 0)
- runs(9, a, e, 6)
- runs(11, a, d, 1)
- runs(11, a, a, 0)
- runs(10, f, d, 2)
- runs(12, a, b, 0)
- runs(9, a, d, 2)
- runs(11, a, d, 5)
- runs(11, a, e, 7)
- runs(9, f, f, 3)
- runs(9, f, b, 2)
- runs(9, f, c, 5)
- runs(10, a, b, 1)
- runs(11, a, d, 2)
- runs(12, f, f, 3)
- runs(12, f, b, 2)
- runs(12, f, c, 5)
- runs(13, a, d, 5)
- runs(13, a, e, 7)
- runs(9, a, d, 6)
- runs(9, a, e, 8)
- runs(11, a, a, 2)
- runs(11, a, d, 6)
- runs(11, a, e, 8)
- runs(13, a, d, 3)
- runs(13, a, a, 2)
- runs(10, a, e, 0)
- runs(10, a, f, 4)
- runs(10, a, b, 3)
- runs(10, a, c, 6)
- runs(11, f, f, 1)
- runs(11, f, c, 8)
- runs(11, f, d, 0)
- runs(12, f, d, 4)
- runs(12, f, e, 1)
- runs(12, a, b, 2)
- runs(10, f, c, 8)
- runs(10, f, d, 0)
- runs(13, f, f, 1)
- runs(13, f, c, 8)
- runs(13, f, d, 0)
- runs(14, a, b, 2)
- runs(14, a, c, 0)
- runs(11, a, c, 0)
- runs(11, a, d, 4)
- runs(11, a, a, 3)
- runs(13, a, d, 7)
- runs(13, a, e, 9)
- runs(13, a, a, 1)
- runs(13, a, b, 0)
- runs(10, a, e, 1)
- runs(10, a, f, 5)
- runs(10, a, b, 4)
- runs(10, a, c, 7)
- runs(11, f, c, 0)
- runs(11, f, d, 4)
- runs(11, f, a, 3)
- runs(10, a, c, 1)
- runs(12, a, b, 3)
- runs(12, a, c, 1)
- runs(13, a, c, 0)
- runs(13, a, d, 4)
- runs(13, a, a, 3)
- runs(11, a, f, 2)
- runs(11, a, c, 9)
- runs(12, f, f, 5)
- runs(12, f, b, 4)
- runs(12, f, c, 7)
- runs(11, f, e, 1)
- runs(11, f, f, 5)
- runs(11, f, b, 4)
- runs(11, f, c, 7)
- runs(14, f, e, 1)
- runs(14, f, f, 5)
- runs(14, f, b, 4)
- runs(14, f, c, 7)
- runs(15, a, d, 7)
- runs(15, a, e, 9)
- runs(15, a, a, 1)
- runs(15, a, b, 0)
- runs(10, a, d, 0)
- runs(10, a, e, 2)
- runs(10, a, e, 4)
- runs(11, f, f, 0)
- runs(11, f, c, 2)
- runs(12, a, d, 2)
- runs(12, a, e, 4)
- runs(10, a, e, 5)
- runs(12, a, d, 0)
- runs(11, f, d, 1)
- runs(10, a, d, 1)
- runs(12, a, e, 6)
- runs(10, f, b, 1)
- runs(10, f, c, 4)
- runs(12, a, d, 1)
- runs(13, f, f, 2)
- runs(13, f, b, 1)
- runs(13, f, c, 4)
- runs(14, a, d, 4)
- runs(14, a, e, 6)
- runs(10, a, d, 5)
- runs(10, a, e, 7)
- runs(12, a, a, 1)
- runs(12, a, d, 5)
- runs(12, a, e, 7)
- runs(14, a, d, 2)
- runs(14, a, a, 1)
- runs(11, a, f, 3)
- runs(11, a, b, 2)
- runs(11, a, c, 5)
- runs(12, f, f, 0)
- runs(13, f, d, 3)
- runs(13, f, e, 0)
- runs(13, a, b, 1)
- runs(14, f, f, 0)
- runs(15, a, b, 1)
- runs(12, a, d, 3)
- runs(12, a, a, 2)
- runs(14, a, d, 6)
- runs(14, a, e, 8)
- runs(14, a, a, 0)
- runs(11, a, e, 0)
- runs(11, a, f, 4)
- runs(11, a, c, 6)
- runs(12, f, d, 3)
- runs(12, f, a, 2)
- runs(13, a, b, 2)
- runs(14, a, d, 3)
- runs(14, a, a, 2)
- runs(12, a, f, 1)
- runs(12, a, c, 8)
- runs(13, f, f, 4)
- runs(13, f, b, 3)
- runs(13, f, c, 6)
- runs(12, f, e, 0)
- runs(12, f, f, 4)
- runs(12, f, b, 3)
- runs(12, f, c, 6)
- runs(15, f, e, 0)
- runs(15, f, f, 4)
- runs(15, f, b, 3)
- runs(15, f, c, 6)
- runs(12, a, d, 7)
- runs(12, a, e, 9)
- runs(14, a, a, 3)
- runs(12, f, d, 7)
- runs(12, f, e, 9)
- runs(12, f, a, 1)
- runs(12, f, b, 0)
- runs(14, a, d, 7)
- runs(14, a, e, 9)
- runs(14, a, b, 0)
- runs(11, a, e, 1)
- runs(11, a, f, 5)
- runs(11, a, b, 4)
- runs(11, a, c, 7)
- runs(12, f, d, 5)
- runs(12, f, e, 2)
- runs(13, a, e, 1)
- runs(13, a, f, 5)
- runs(13, a, b, 4)
- runs(13, a, c, 7)
- runs(13, f, d, 5)
- runs(13, f, e, 2)
- runs(14, f, f, 2)
- runs(14, f, c, 9)
- runs(14, f, d, 1)
- runs(15, f, d, 5)
- runs(15, f, e, 2)
- runs(15, a, b, 3)
- runs(15, a, c, 1)
- runs(12, a, f, 2)
- runs(12, a, c, 9)
- runs(13, f, c, 9)
- runs(13, f, d, 1)
- runs(11, a, e, 3)
- runs(12, f, c, 1)
- runs(13, a, d, 1)
- runs(13, a, e, 3)
- runs(11, a, e, 4)
- runs(12, f, d, 0)
- runs(11, a, d, 0)
- runs(13, a, e, 5)
- runs(11, f, b, 0)
- runs(11, f, c, 3)
- runs(13, a, d, 0)
- runs(14, f, f, 1)
- runs(14, f, b, 0)
- runs(14, f, c, 3)
- runs(15, a, d, 3)
- runs(15, a, e, 5)
- runs(11, a, e, 6)
- runs(13, a, a, 0)
- runs(13, a, e, 6)
- runs(15, a, d, 1)
- runs(15, a, a, 0)
- runs(12, a, b, 1)
- runs(12, a, c, 4)
- runs(14, f, d, 2)
- runs(13, a, d, 2)
- runs(15, a, d, 5)
- runs(15, a, e, 7)
- runs(12, a, f, 3)
- runs(12, a, c, 5)
- runs(13, f, d, 2)
- runs(13, f, a, 1)
- runs(14, a, b, 1)
- runs(15, a, d, 2)
- runs(13, a, f, 0)
- runs(14, f, f, 3)
- runs(14, f, b, 2)
- runs(14, f, c, 5)
- runs(13, f, f, 3)
- runs(13, f, b, 2)
- runs(13, f, c, 5)
- runs(13, a, d, 6)
- runs(13, a, e, 8)
- runs(15, a, a, 2)
- runs(13, f, d, 6)
- runs(13, f, e, 8)
- runs(13, f, a, 0)
- runs(15, a, d, 6)
- runs(15, a, e, 8)
- runs(12, a, e, 0)
- runs(12, a, f, 4)
- runs(12, a, c, 6)
- runs(13, f, d, 4)
- runs(13, f, e, 1)
- runs(14, a, e, 0)
- runs(14, a, f, 4)
- runs(14, a, b, 3)
- runs(14, a, c, 6)
- runs(14, f, d, 4)
- runs(15, f, f, 1)
- runs(15, f, c, 8)
- runs(15, f, d, 0)
- runs(13, a, f, 1)
- runs(13, a, c, 8)
- runs(14, f, c, 8)
- runs(14, f, d, 0)
- runs(13, f, c, 0)
- runs(13, f, a, 3)
- runs(15, a, c, 0)
- runs(15, a, d, 4)
- runs(15, a, a, 3)
- runs(13, f, f, 5)
- runs(13, f, b, 4)
- runs(13, f, c, 7)
- runs(12, a, e, 1)
- runs(12, a, f, 5)
- runs(12, a, b, 4)
- runs(12, a, c, 7)
- runs(12, f, c, 0)
- runs(12, f, a, 3)
- runs(14, a, e, 1)
- runs(14, a, f, 5)
- runs(14, a, b, 4)
- runs(14, a, c, 7)
- runs(15, f, c, 0)
- runs(15, f, d, 4)
- runs(15, f, a, 3)
- runs(14, a, c, 1)
- runs(14, a, d, 5)
- runs(14, a, e, 2)
- runs(14, f, b, 3)
- runs(14, f, c, 1)
- runs(13, a, f, 2)
- runs(13, a, c, 9)
- runs(15, a, f, 2)
- runs(15, a, c, 9)
- runs(15, f, e, 1)
- runs(15, f, f, 5)
- runs(15, f, b, 4)
- runs(15, f, c, 7)
- runs(12, a, e, 2)
- runs(14, a, d, 0)
- runs(12, a, e, 3)
- runs(14, a, e, 4)
- runs(12, f, c, 2)
- runs(15, f, f, 0)
- runs(15, f, c, 2)
- runs(12, a, e, 5)
- runs(14, a, e, 5)
- runs(13, a, c, 3)
- runs(15, f, d, 1)
- runs(14, a, d, 1)
- runs(13, a, c, 4)
- runs(14, f, a, 0)
- runs(15, f, f, 2)
- runs(15, f, b, 1)
- runs(15, f, c, 4)
- runs(14, f, b, 1)
- runs(14, f, c, 4)
- runs(14, a, e, 7)
- runs(14, f, d, 5)
- runs(14, f, e, 7)
- runs(13, a, f, 3)
- runs(13, a, c, 5)
- runs(14, f, d, 3)
- runs(14, f, e, 0)
- runs(15, a, f, 3)
- runs(15, a, b, 2)
- runs(15, a, c, 5)
- runs(15, f, d, 3)
- runs(14, a, f, 0)
- runs(14, f, a, 2)
- runs(14, f, f, 4)
- runs(14, f, c, 6)
- runs(13, a, e, 0)
- runs(13, a, f, 4)
- runs(13, a, c, 6)
- runs(13, f, a, 2)
- runs(15, a, e, 0)
- runs(15, a, f, 4)
- runs(15, a, c, 6)
- runs(15, a, e, 1)
- runs(15, f, b, 2)
- runs(14, a, f, 1)
- runs(14, a, c, 8)
- runs(14, f, d, 7)
- runs(14, f, e, 9)
- runs(14, f, a, 1)
- runs(13, f, d, 7)
- runs(13, f, e, 9)
- runs(13, f, b, 0)
- runs(15, a, f, 5)
- runs(15, a, b, 4)
- runs(15, a, c, 7)
- runs(15, f, c, 1)
- runs(15, f, c, 9)
- runs(15, a, e, 2)
- runs(14, a, f, 2)
- runs(14, a, c, 9)
- runs(13, a, e, 2)
- runs(15, a, e, 3)
- runs(13, f, c, 1)
- runs(13, a, e, 4)
- runs(15, a, e, 4)
- runs(14, a, c, 2)
- runs(15, a, d, 0)
- runs(14, a, c, 3)
- runs(15, f, b, 0)
- runs(15, f, c, 3)
- runs(15, a, e, 6)
- runs(15, f, e, 6)
- runs(14, a, c, 4)
- runs(15, f, d, 2)
- runs(15, f, a, 1)
- runs(15, f, f, 3)
- runs(15, f, c, 5)
- runs(14, a, f, 3)
- runs(14, a, c, 5)
- runs(15, a, f, 0)
- runs(15, f, d, 6)
- runs(15, f, e, 8)
- runs(15, f, a, 0)
- runs(14, f, d, 6)
- runs(14, f, e, 8)
- runs(15, a, f, 1)
- runs(15, a, c, 8)
- runs(14, f, c, 0)
- runs(14, f, a, 3)
- runs(14, a, e, 3)
- runs(15, a, c, 2)
- runs(15, a, c, 3)
- runs(15, a, c, 4)
- runs(15, f, e, 7)
- runs(15, f, a, 2)
- runs(15, f, d, 7)
- runs(15, f, e, 9)

### wet(?J1, a, a)

- wet(0, a, a)
- wet(4, a, a)
- wet(6, a, a)
- wet(8, a, a)
- wet(7, a, a)
- wet(10, a, a)
- wet(12, a, a)
- wet(9, a, a)
- wet(11, a, a)
- wet(14, a, a)
- wet(13, a, a)
- wet(15, a, a)

### wet(?J1, f, f)

- wet(0, f, f)
- wet(6, f, f)
- wet(10, f, f)
- wet(11, f, f)
- wet(12, f, f)
- wet(14, f, f)
- wet(15, f, f)

### wet(?J1, a, c)

- wet(2, a, c)
- wet(4, a, c)
- wet(6, a, c)
- wet(5, a, c)
- wet(8, a, c)
- wet(10, a, c)
- wet(7, a, c)
- wet(9, a, c)
- wet(12, a, c)
- wet(14, a, c)
- wet(11, a, c)
- wet(13, a, c)
- wet(15, a, c)

### wet(?J1, a, b)

- wet(3, a, b)
- wet(4, a, b)
- wet(5, a, b)
- wet(7, a, b)
- wet(6, a, b)
- wet(8, a, b)
- wet(9, a, b)
- wet(11, a, b)
- wet(10, a, b)
- wet(12, a, b)
- wet(13, a, b)
- wet(15, a, b)
- wet(14, a, b)

### wet(?J1, f, e)

- wet(3, f, e)
- wet(7, f, e)
- wet(9, f, e)
- wet(8, f, e)
- wet(11, f, e)
- wet(13, f, e)
- wet(12, f, e)
- wet(15, f, e)
- wet(14, f, e)

### wet(?J1, f, d)

- wet(5, f, d)
- wet(6, f, d)
- wet(9, f, d)
- wet(11, f, d)
- wet(10, f, d)
- wet(13, f, d)
- wet(12, f, d)
- wet(15, f, d)
- wet(14, f, d)

### wet(?J1, a, d)

- wet(8, a, d)
- wet(9, a, d)
- wet(10, a, d)
- wet(12, a, d)
- wet(11, a, d)
- wet(13, a, d)
- wet(14, a, d)
- wet(15, a, d)

### wet(?J1, f, b)

- wet(10, f, b)
- wet(12, f, b)
- wet(11, f, b)
- wet(14, f, b)
- wet(13, f, b)
- wet(15, f, b)

### wet(?J1, a, e)

- wet(10, a, e)
- wet(11, a, e)
- wet(12, a, e)
- wet(14, a, e)
- wet(13, a, e)
- wet(15, a, e)

### wet(?J1, f, c)

- wet(11, f, c)
- wet(13, f, c)
- wet(12, f, c)
- wet(15, f, c)
- wet(14, f, c)

### wet(?J1, a, f)

- wet(13, a, f)
- wet(14, a, f)
- wet(15, a, f)

### wet(?J1, f, a)

- wet(13, f, a)
- wet(14, f, a)
- wet(15, f, a)

### question 2(?K1, ?L1)

- question 2(a, 0)
- question 2(c, 2)
- question 2(b, 3)
- question 2(d, 8)
- question 2(e, 10)
- question 2(f, 13)

### distance(a, ?M1, ?N1)

- distance(a, a, 0)
- distance(a, c, 2)
- distance(a, b, 3)
- distance(a, d, 8)
- distance(a, e, 10)
- distance(a, f, 13)

### check 1 holds(?O1, ?P1, ?Q1)

- check 1 holds(a, a, 0)
- check 1 holds(f, f, 0)
- check 1 holds(a, c, 2)
- check 1 holds(a, b, 3)
- check 1 holds(f, e, 3)
- check 1 holds(f, d, 5)
- check 1 holds(a, d, 8)
- check 1 holds(f, b, 10)
- check 1 holds(a, e, 10)
- check 1 holds(f, c, 11)
- check 1 holds(a, f, 13)
- check 1 holds(f, a, 13)

### shortcut(a, a)

No.

### md:count("\[\]", ?R1)

- md:count("\[\]", 0)

### shortcut(f, f)

No.

### shortcut(a, c)

No.

### shortcut(a, b)

No.

### shortcut(f, e)

No.

### shortcut(f, d)

No.

### shortcut(a, d)

No.

### shortcut(f, b)

No.

### shortcut(a, e)

No.

### shortcut(f, c)

No.

### shortcut(a, f)

No.

### shortcut(f, a)

No.

### check 1 fails(?S1, ?T1, ?U1)

No answers.

### check 1 holds(a, a, 0)

Yes.

### check 1 holds(f, f, 0)

Yes.

### check 1 holds(a, c, 2)

Yes.

### check 1 holds(a, b, 3)

Yes.

### check 1 holds(f, e, 3)

Yes.

### check 1 holds(f, d, 5)

Yes.

### check 1 holds(a, d, 8)

Yes.

### check 1 holds(f, b, 10)

Yes.

### check 1 holds(a, e, 10)

Yes.

### check 1 holds(f, c, 11)

Yes.

### check 1 holds(a, f, 13)

Yes.

### check 1 holds(f, a, 13)

Yes.

### check 2 holds(?V1, ?W1, ?X1, ?Y1)

- check 2 holds(a, a, \[a\], 0)
- check 2 holds(a, f, \[a, c, b, d, e, f\], 13)
- check 2 holds(f, a, \[f, e, d, b, c, a\], 13)

### distance(a, a, 0)

Yes.

### distance(f, a, 13)

Yes.

### distance(a, f, 13)

Yes.

### check 2 fails(?Z1, ?A2, ?B2, ?C2)

No answers.

### check 2 holds(a, a, \[a\], 0)

Yes.

### check 2 holds(a, f, \[a, c, b, d, e, f\], 13)

Yes.

### check 2 holds(f, a, \[f, e, d, b, c, a\], 13)

Yes.

### route(a, f, \[a, c, b, d, e, f\], 13)

Yes.

### route(f, a, \[f, e, d, b, c, a\], 13)

Yes.

### route(a, a, \[a\], 0)

Yes.

### distance(a, b, 4)

No.

### route(a, a, \[a, b, a\], 0)

No.
