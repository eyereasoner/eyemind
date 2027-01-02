# Proof in Logic Markdown

## Answers

### answers(?number)

- answers(100)

### relation(d, ?name, ?j)

- relation(d, equals, d)
- relation(d, before, i)
- relation(d, before, j)
- relation(d, meets, b)
- relation(d, overlaps, c)
- relation(d, during, h)
- relation(d, met by, f)
- relation(d, overlapped by, a)
- relation(d, overlapped by, e)
- relation(d, started by, g)

### relation(i, ?name, ?j)

- relation(i, equals, i)
- relation(i, after, a)
- relation(i, after, b)
- relation(i, after, c)
- relation(i, after, d)
- relation(i, after, e)
- relation(i, after, f)
- relation(i, after, g)
- relation(i, met by, j)
- relation(i, met by, h)

## Check results

### relation(?i, ?name, ?j)

- [x] relation(i, equals, i)
- [x] relation(j, equals, j)
- [x] relation(a, equals, a)
- [x] relation(a, equals, e)
- [x] relation(b, equals, b)
- [x] relation(c, equals, c)
- [x] relation(d, equals, d)
- [x] relation(e, equals, a)
- [x] relation(e, equals, e)
- [x] relation(f, equals, f)
- [x] relation(g, equals, g)
- [x] relation(h, equals, h)
- [x] relation(a, before, i)
- [x] relation(a, before, j)
- [x] relation(a, before, b)
- [x] relation(b, before, i)
- [x] relation(c, before, i)
- [x] relation(c, before, j)
- [x] relation(d, before, i)
- [x] relation(d, before, j)
- [x] relation(e, before, i)
- [x] relation(e, before, j)
- [x] relation(e, before, b)
- [x] relation(f, before, i)
- [x] relation(f, before, j)
- [x] relation(f, before, b)
- [x] relation(f, before, c)
- [x] relation(g, before, i)
- [x] relation(g, before, j)
- [x] relation(g, before, b)
- [x] relation(j, meets, i)
- [x] relation(a, meets, c)
- [x] relation(b, meets, j)
- [x] relation(d, meets, b)
- [x] relation(e, meets, c)
- [x] relation(f, meets, d)
- [x] relation(f, meets, g)
- [x] relation(g, meets, c)
- [x] relation(h, meets, i)
- [x] relation(a, overlaps, d)
- [x] relation(c, overlaps, b)
- [x] relation(d, overlaps, c)
- [x] relation(e, overlaps, d)
- [x] relation(f, starts, a)
- [x] relation(f, starts, e)
- [x] relation(g, starts, d)
- [x] relation(a, during, h)
- [x] relation(b, during, h)
- [x] relation(c, during, h)
- [x] relation(d, during, h)
- [x] relation(e, during, h)
- [x] relation(f, during, h)
- [x] relation(g, during, h)
- [x] relation(j, finishes, h)
- [x] relation(g, finishes, a)
- [x] relation(g, finishes, e)
- [x] relation(i, after, a)
- [x] relation(j, after, a)
- [x] relation(b, after, a)
- [x] relation(i, after, b)
- [x] relation(i, after, c)
- [x] relation(j, after, c)
- [x] relation(i, after, d)
- [x] relation(j, after, d)
- [x] relation(i, after, e)
- [x] relation(j, after, e)
- [x] relation(b, after, e)
- [x] relation(i, after, f)
- [x] relation(j, after, f)
- [x] relation(b, after, f)
- [x] relation(c, after, f)
- [x] relation(i, after, g)
- [x] relation(j, after, g)
- [x] relation(b, after, g)
- [x] relation(i, met by, j)
- [x] relation(c, met by, a)
- [x] relation(j, met by, b)
- [x] relation(b, met by, d)
- [x] relation(c, met by, e)
- [x] relation(d, met by, f)
- [x] relation(g, met by, f)
- [x] relation(c, met by, g)
- [x] relation(i, met by, h)
- [x] relation(d, overlapped by, a)
- [x] relation(b, overlapped by, c)
- [x] relation(c, overlapped by, d)
- [x] relation(d, overlapped by, e)
- [x] relation(a, started by, f)
- [x] relation(e, started by, f)
- [x] relation(d, started by, g)
- [x] relation(h, contains, a)
- [x] relation(h, contains, b)
- [x] relation(h, contains, c)
- [x] relation(h, contains, d)
- [x] relation(h, contains, e)
- [x] relation(h, contains, f)
- [x] relation(h, contains, g)
- [x] relation(h, finished by, j)
- [x] relation(a, finished by, g)
- [x] relation(e, finished by, g)

### answers(?number)

- [x] answers(100)

## Steps

### question 1(100)

Clause 29, line 108:

?number = 100

- answers(100)

### answers(100)

Clause 28, line 102:

?i = ?A, ?name = ?B, ?j = ?C, `List0` = \[\[a, before, b\], \[a, before, i\], \[a, before, j\], \[a, during, h\], \[a, equals, a\], \[a, equals, e\], \[a, finished by, g\], \[a, meets, c\], \[a, overlaps, d\], \[a, started by, f\], \[b, after, a\], \[b, after, e\], \[b, after, f\], \[b, after, g\], \[b, before, i\], \[b, during, h\], \[b, equals, b\], \[b, meets, j\], \[b, met by, d\], \[b, overlapped by, c\], \[c, after, f\], \[c, before, i\], \[c, before, j\], \[c, during, h\], \[c, equals, c\], \[c, met by, a\], \[c, met by, e\], \[c, met by, g\], \[c, overlapped by, d\], \[c, overlaps, b\], \[d, before, i\], \[d, before, j\], \[d, during, h\], \[d, equals, d\], \[d, meets, b\], \[d, met by, f\], \[d, overlapped by, a\], \[d, overlapped by, e\], \[d, overlaps, c\], \[d, started by, g\], \[e, before, b\], \[e, before, i\], \[e, before, j\], \[e, during, h\], \[e, equals, a\], \[e, equals, e\], \[e, finished by, g\], \[e, meets, c\], \[e, overlaps, d\], \[e, started by, f\], \[f, before, b\], \[f, before, c\], \[f, before, i\], \[f, before, j\], \[f, during, h\], \[f, equals, f\], \[f, meets, d\], \[f, meets, g\], \[f, starts, a\], \[f, starts, e\], \[g, before, b\], \[g, before, i\], \[g, before, j\], \[g, during, h\], \[g, equals, g\], \[g, finishes, a\], \[g, finishes, e\], \[g, meets, c\], \[g, met by, f\], \[g, starts, d\], \[h, contains, a\], \[h, contains, b\], \[h, contains, c\], \[h, contains, d\], \[h, contains, e\], \[h, contains, f\], \[h, contains, g\], \[h, equals, h\], \[h, finished by, j\], \[h, meets, i\], \[i, after, a\], \[i, after, b\], \[i, after, c\], \[i, after, d\], \[i, after, e\], \[i, after, f\], \[i, after, g\], \[i, equals, i\], \[i, met by, h\], \[i, met by, j\], \[j, after, a\], \[j, after, c\], \[j, after, d\], \[j, after, e\], \[j, after, f\], \[j, after, g\], \[j, equals, j\], \[j, finishes, h\], \[j, meets, i\], \[j, met by, b\]\], ?number = 100

- every \[?A, ?B, ?C\] for relation(?A, ?B, ?C): \[\[a, before, b\], \[a, before, i\], \[a, before, j\], \[a, during, h\], \[a, equals, a\], \[a, equals, e\], \[a, finished by, g\], \[a, meets, c\], \[a, overlaps, d\], \[a, started by, f\], \[b, after, a\], \[b, after, e\], \[b, after, f\], \[b, after, g\], \[b, before, i\], \[b, during, h\], \[b, equals, b\], \[b, meets, j\], \[b, met by, d\], \[b, overlapped by, c\], \[c, after, f\], \[c, before, i\], \[c, before, j\], \[c, during, h\], \[c, equals, c\], \[c, met by, a\], \[c, met by, e\], \[c, met by, g\], \[c, overlapped by, d\], \[c, overlaps, b\], \[d, before, i\], \[d, before, j\], \[d, during, h\], \[d, equals, d\], \[d, meets, b\], \[d, met by, f\], \[d, overlapped by, a\], \[d, overlapped by, e\], \[d, overlaps, c\], \[d, started by, g\], \[e, before, b\], \[e, before, i\], \[e, before, j\], \[e, during, h\], \[e, equals, a\], \[e, equals, e\], \[e, finished by, g\], \[e, meets, c\], \[e, overlaps, d\], \[e, started by, f\], \[f, before, b\], \[f, before, c\], \[f, before, i\], \[f, before, j\], \[f, during, h\], \[f, equals, f\], \[f, meets, d\], \[f, meets, g\], \[f, starts, a\], \[f, starts, e\], \[g, before, b\], \[g, before, i\], \[g, before, j\], \[g, during, h\], \[g, equals, g\], \[g, finishes, a\], \[g, finishes, e\], \[g, meets, c\], \[g, met by, f\], \[g, starts, d\], \[h, contains, a\], \[h, contains, b\], \[h, contains, c\], \[h, contains, d\], \[h, contains, e\], \[h, contains, f\], \[h, contains, g\], \[h, equals, h\], \[h, finished by, j\], \[h, meets, i\], \[i, after, a\], \[i, after, b\], \[i, after, c\], \[i, after, d\], \[i, after, e\], \[i, after, f\], \[i, after, g\], \[i, equals, i\], \[i, met by, h\], \[i, met by, j\], \[j, after, a\], \[j, after, c\], \[j, after, d\], \[j, after, e\], \[j, after, f\], \[j, after, g\], \[j, equals, j\], \[j, finishes, h\], \[j, meets, i\], \[j, met by, b\]\]
- 100 = count(\[\[a, before, b\], \[a, before, i\], \[a, before, j\], \[a, during, h\], \[a, equals, a\], \[a, equals, e\], \[a, finished by, g\], \[a, meets, c\], \[a, overlaps, d\], \[a, started by, f\], \[b, after, a\], \[b, after, e\], \[b, after, f\], \[b, after, g\], \[b, before, i\], \[b, during, h\], \[b, equals, b\], \[b, meets, j\], \[b, met by, d\], \[b, overlapped by, c\], \[c, after, f\], \[c, before, i\], \[c, before, j\], \[c, during, h\], \[c, equals, c\], \[c, met by, a\], \[c, met by, e\], \[c, met by, g\], \[c, overlapped by, d\], \[c, overlaps, b\], \[d, before, i\], \[d, before, j\], \[d, during, h\], \[d, equals, d\], \[d, meets, b\], \[d, met by, f\], \[d, overlapped by, a\], \[d, overlapped by, e\], \[d, overlaps, c\], \[d, started by, g\], \[e, before, b\], \[e, before, i\], \[e, before, j\], \[e, during, h\], \[e, equals, a\], \[e, equals, e\], \[e, finished by, g\], \[e, meets, c\], \[e, overlaps, d\], \[e, started by, f\], \[f, before, b\], \[f, before, c\], \[f, before, i\], \[f, before, j\], \[f, during, h\], \[f, equals, f\], \[f, meets, d\], \[f, meets, g\], \[f, starts, a\], \[f, starts, e\], \[g, before, b\], \[g, before, i\], \[g, before, j\], \[g, during, h\], \[g, equals, g\], \[g, finishes, a\], \[g, finishes, e\], \[g, meets, c\], \[g, met by, f\], \[g, starts, d\], \[h, contains, a\], \[h, contains, b\], \[h, contains, c\], \[h, contains, d\], \[h, contains, e\], \[h, contains, f\], \[h, contains, g\], \[h, equals, h\], \[h, finished by, j\], \[h, meets, i\], \[i, after, a\], \[i, after, b\], \[i, after, c\], \[i, after, d\], \[i, after, e\], \[i, after, f\], \[i, after, g\], \[i, equals, i\], \[i, met by, h\], \[i, met by, j\], \[j, after, a\], \[j, after, c\], \[j, after, d\], \[j, after, e\], \[j, after, f\], \[j, after, g\], \[j, equals, j\], \[j, finishes, h\], \[j, meets, i\], \[j, met by, b\]\])

### relation(i, equals, i)

Clause 25, line 86:

?i = i, ?start = 960, ?end = 1080, ?j = i

- slot(i, 960, 1080)
- slot(i, 960, 1080)

### slot(i, 960, 1080)

Clause 17, line 36:

?name = i, ?start = 960, ?minutes = 120, ?end = 1080

- starts\_at(i, 960, 120)
- ?start must be a number
- ?minutes must be a number
- 1080 = 960 + 120

### relation(j, equals, j)

Clause 25, line 86:

?i = j, ?start = 900, ?end = 960, ?j = j

- slot(j, 900, 960)
- slot(j, 900, 960)

### slot(j, 900, 960)

Clause 18, line 41:

?name = j, ?end = 960, ?minutes = 60, ?start = 900

- ends\_at(j, 960, 60)
- ?end must be a number
- ?minutes must be a number
- 900 = 960 - 60

### relation(a, equals, a)

Clause 25, line 86:

?i = a, ?start = 600, ?end = 720, ?j = a

- slot(a, 600, 720)
- slot(a, 600, 720)

### slot(a, 600, 720)

Clause 1, line 11.

### relation(a, equals, e)

Clause 25, line 86:

?i = a, ?start = 600, ?end = 720, ?j = e

- slot(a, 600, 720)
- slot(e, 600, 720)

### slot(e, 600, 720)

Clause 5, line 15.

### relation(b, equals, b)

Clause 25, line 86:

?i = b, ?start = 780, ?end = 900, ?j = b

- slot(b, 780, 900)
- slot(b, 780, 900)

### slot(b, 780, 900)

Clause 2, line 12.

### relation(c, equals, c)

Clause 25, line 86:

?i = c, ?start = 720, ?end = 840, ?j = c

- slot(c, 720, 840)
- slot(c, 720, 840)

### slot(c, 720, 840)

Clause 3, line 13.

### relation(d, equals, d)

Clause 25, line 86:

?i = d, ?start = 660, ?end = 780, ?j = d

- slot(d, 660, 780)
- slot(d, 660, 780)

### slot(d, 660, 780)

Clause 4, line 14.

### relation(e, equals, a)

Clause 25, line 86:

?i = e, ?start = 600, ?end = 720, ?j = a

- slot(e, 600, 720)
- slot(a, 600, 720)

### relation(e, equals, e)

Clause 25, line 86:

?i = e, ?start = 600, ?end = 720, ?j = e

- slot(e, 600, 720)
- slot(e, 600, 720)

### relation(f, equals, f)

Clause 25, line 86:

?i = f, ?start = 600, ?end = 660, ?j = f

- slot(f, 600, 660)
- slot(f, 600, 660)

### slot(f, 600, 660)

Clause 6, line 16.

### relation(g, equals, g)

Clause 25, line 86:

?i = g, ?start = 660, ?end = 720, ?j = g

- slot(g, 660, 720)
- slot(g, 660, 720)

### slot(g, 660, 720)

Clause 7, line 17.

### relation(h, equals, h)

Clause 25, line 86:

?i = h, ?start = 540, ?end = 960, ?j = h

- slot(h, 540, 960)
- slot(h, 540, 960)

### slot(h, 540, 960)

Clause 8, line 18.

### relation(a, before, i)

Clause 26, line 91:

?i = a, ?name = before, ?j = i

- first(a, before, i)

### first(a, before, i)

Clause 19, line 48:

?i = a, ?start = 600, ?end = 720, ?j = i, ?start2 = 960, ?end2 = 1080

- slot(a, 600, 720)
- slot(i, 960, 1080)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 720 \< 960

### relation(a, before, j)

Clause 26, line 91:

?i = a, ?name = before, ?j = j

- first(a, before, j)

### first(a, before, j)

Clause 19, line 48:

?i = a, ?start = 600, ?end = 720, ?j = j, ?start2 = 900, ?end2 = 960

- slot(a, 600, 720)
- slot(j, 900, 960)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 720 \< 900

### relation(a, before, b)

Clause 26, line 91:

?i = a, ?name = before, ?j = b

- first(a, before, b)

### first(a, before, b)

Clause 19, line 48:

?i = a, ?start = 600, ?end = 720, ?j = b, ?start2 = 780, ?end2 = 900

- slot(a, 600, 720)
- slot(b, 780, 900)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 720 \< 780

### relation(b, before, i)

Clause 26, line 91:

?i = b, ?name = before, ?j = i

- first(b, before, i)

### first(b, before, i)

Clause 19, line 48:

?i = b, ?start = 780, ?end = 900, ?j = i, ?start2 = 960, ?end2 = 1080

- slot(b, 780, 900)
- slot(i, 960, 1080)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 900 \< 960

### relation(c, before, i)

Clause 26, line 91:

?i = c, ?name = before, ?j = i

- first(c, before, i)

### first(c, before, i)

Clause 19, line 48:

?i = c, ?start = 720, ?end = 840, ?j = i, ?start2 = 960, ?end2 = 1080

- slot(c, 720, 840)
- slot(i, 960, 1080)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 840 \< 960

### relation(c, before, j)

Clause 26, line 91:

?i = c, ?name = before, ?j = j

- first(c, before, j)

### first(c, before, j)

Clause 19, line 48:

?i = c, ?start = 720, ?end = 840, ?j = j, ?start2 = 900, ?end2 = 960

- slot(c, 720, 840)
- slot(j, 900, 960)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 840 \< 900

### relation(d, before, i)

Clause 26, line 91:

?i = d, ?name = before, ?j = i

- first(d, before, i)

### first(d, before, i)

Clause 19, line 48:

?i = d, ?start = 660, ?end = 780, ?j = i, ?start2 = 960, ?end2 = 1080

- slot(d, 660, 780)
- slot(i, 960, 1080)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 780 \< 960

### relation(d, before, j)

Clause 26, line 91:

?i = d, ?name = before, ?j = j

- first(d, before, j)

### first(d, before, j)

Clause 19, line 48:

?i = d, ?start = 660, ?end = 780, ?j = j, ?start2 = 900, ?end2 = 960

- slot(d, 660, 780)
- slot(j, 900, 960)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 780 \< 900

### relation(e, before, i)

Clause 26, line 91:

?i = e, ?name = before, ?j = i

- first(e, before, i)

### first(e, before, i)

Clause 19, line 48:

?i = e, ?start = 600, ?end = 720, ?j = i, ?start2 = 960, ?end2 = 1080

- slot(e, 600, 720)
- slot(i, 960, 1080)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 720 \< 960

### relation(e, before, j)

Clause 26, line 91:

?i = e, ?name = before, ?j = j

- first(e, before, j)

### first(e, before, j)

Clause 19, line 48:

?i = e, ?start = 600, ?end = 720, ?j = j, ?start2 = 900, ?end2 = 960

- slot(e, 600, 720)
- slot(j, 900, 960)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 720 \< 900

### relation(e, before, b)

Clause 26, line 91:

?i = e, ?name = before, ?j = b

- first(e, before, b)

### first(e, before, b)

Clause 19, line 48:

?i = e, ?start = 600, ?end = 720, ?j = b, ?start2 = 780, ?end2 = 900

- slot(e, 600, 720)
- slot(b, 780, 900)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 720 \< 780

### relation(f, before, i)

Clause 26, line 91:

?i = f, ?name = before, ?j = i

- first(f, before, i)

### first(f, before, i)

Clause 19, line 48:

?i = f, ?start = 600, ?end = 660, ?j = i, ?start2 = 960, ?end2 = 1080

- slot(f, 600, 660)
- slot(i, 960, 1080)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 660 \< 960

### relation(f, before, j)

Clause 26, line 91:

?i = f, ?name = before, ?j = j

- first(f, before, j)

### first(f, before, j)

Clause 19, line 48:

?i = f, ?start = 600, ?end = 660, ?j = j, ?start2 = 900, ?end2 = 960

- slot(f, 600, 660)
- slot(j, 900, 960)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 660 \< 900

### relation(f, before, b)

Clause 26, line 91:

?i = f, ?name = before, ?j = b

- first(f, before, b)

### first(f, before, b)

Clause 19, line 48:

?i = f, ?start = 600, ?end = 660, ?j = b, ?start2 = 780, ?end2 = 900

- slot(f, 600, 660)
- slot(b, 780, 900)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 660 \< 780

### relation(f, before, c)

Clause 26, line 91:

?i = f, ?name = before, ?j = c

- first(f, before, c)

### first(f, before, c)

Clause 19, line 48:

?i = f, ?start = 600, ?end = 660, ?j = c, ?start2 = 720, ?end2 = 840

- slot(f, 600, 660)
- slot(c, 720, 840)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 660 \< 720

### relation(g, before, i)

Clause 26, line 91:

?i = g, ?name = before, ?j = i

- first(g, before, i)

### first(g, before, i)

Clause 19, line 48:

?i = g, ?start = 660, ?end = 720, ?j = i, ?start2 = 960, ?end2 = 1080

- slot(g, 660, 720)
- slot(i, 960, 1080)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 720 \< 960

### relation(g, before, j)

Clause 26, line 91:

?i = g, ?name = before, ?j = j

- first(g, before, j)

### first(g, before, j)

Clause 19, line 48:

?i = g, ?start = 660, ?end = 720, ?j = j, ?start2 = 900, ?end2 = 960

- slot(g, 660, 720)
- slot(j, 900, 960)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 720 \< 900

### relation(g, before, b)

Clause 26, line 91:

?i = g, ?name = before, ?j = b

- first(g, before, b)

### first(g, before, b)

Clause 19, line 48:

?i = g, ?start = 660, ?end = 720, ?j = b, ?start2 = 780, ?end2 = 900

- slot(g, 660, 720)
- slot(b, 780, 900)
- ?end must be a number or a date
- ?start2 must be a number or a date
- 720 \< 780

### relation(j, meets, i)

Clause 26, line 91:

?i = j, ?name = meets, ?j = i

- first(j, meets, i)

### first(j, meets, i)

Clause 20, line 54:

?i = j, ?start = 900, ?end = 960, ?j = i, ?end2 = 1080

- slot(j, 900, 960)
- slot(i, 960, 1080)

### relation(a, meets, c)

Clause 26, line 91:

?i = a, ?name = meets, ?j = c

- first(a, meets, c)

### first(a, meets, c)

Clause 20, line 54:

?i = a, ?start = 600, ?end = 720, ?j = c, ?end2 = 840

- slot(a, 600, 720)
- slot(c, 720, 840)

### relation(b, meets, j)

Clause 26, line 91:

?i = b, ?name = meets, ?j = j

- first(b, meets, j)

### first(b, meets, j)

Clause 20, line 54:

?i = b, ?start = 780, ?end = 900, ?j = j, ?end2 = 960

- slot(b, 780, 900)
- slot(j, 900, 960)

### relation(d, meets, b)

Clause 26, line 91:

?i = d, ?name = meets, ?j = b

- first(d, meets, b)

### first(d, meets, b)

Clause 20, line 54:

?i = d, ?start = 660, ?end = 780, ?j = b, ?end2 = 900

- slot(d, 660, 780)
- slot(b, 780, 900)

### relation(e, meets, c)

Clause 26, line 91:

?i = e, ?name = meets, ?j = c

- first(e, meets, c)

### first(e, meets, c)

Clause 20, line 54:

?i = e, ?start = 600, ?end = 720, ?j = c, ?end2 = 840

- slot(e, 600, 720)
- slot(c, 720, 840)

### relation(f, meets, d)

Clause 26, line 91:

?i = f, ?name = meets, ?j = d

- first(f, meets, d)

### first(f, meets, d)

Clause 20, line 54:

?i = f, ?start = 600, ?end = 660, ?j = d, ?end2 = 780

- slot(f, 600, 660)
- slot(d, 660, 780)

### relation(f, meets, g)

Clause 26, line 91:

?i = f, ?name = meets, ?j = g

- first(f, meets, g)

### first(f, meets, g)

Clause 20, line 54:

?i = f, ?start = 600, ?end = 660, ?j = g, ?end2 = 720

- slot(f, 600, 660)
- slot(g, 660, 720)

### relation(g, meets, c)

Clause 26, line 91:

?i = g, ?name = meets, ?j = c

- first(g, meets, c)

### first(g, meets, c)

Clause 20, line 54:

?i = g, ?start = 660, ?end = 720, ?j = c, ?end2 = 840

- slot(g, 660, 720)
- slot(c, 720, 840)

### relation(h, meets, i)

Clause 26, line 91:

?i = h, ?name = meets, ?j = i

- first(h, meets, i)

### first(h, meets, i)

Clause 20, line 54:

?i = h, ?start = 540, ?end = 960, ?j = i, ?end2 = 1080

- slot(h, 540, 960)
- slot(i, 960, 1080)

### relation(a, overlaps, d)

Clause 26, line 91:

?i = a, ?name = overlaps, ?j = d

- first(a, overlaps, d)

### first(a, overlaps, d)

Clause 21, line 59:

?i = a, ?start = 600, ?end = 720, ?j = d, ?start2 = 660, ?end2 = 780

- slot(a, 600, 720)
- slot(d, 660, 780)
- ?start must be a number or a date
- ?start2 must be a number or a date
- 600 \< 660
- ?end must be a number or a date
- 660 \< 720
- ?end2 must be a number or a date
- 720 \< 780

### relation(c, overlaps, b)

Clause 26, line 91:

?i = c, ?name = overlaps, ?j = b

- first(c, overlaps, b)

### first(c, overlaps, b)

Clause 21, line 59:

?i = c, ?start = 720, ?end = 840, ?j = b, ?start2 = 780, ?end2 = 900

- slot(c, 720, 840)
- slot(b, 780, 900)
- ?start must be a number or a date
- ?start2 must be a number or a date
- 720 \< 780
- ?end must be a number or a date
- 780 \< 840
- ?end2 must be a number or a date
- 840 \< 900

### relation(d, overlaps, c)

Clause 26, line 91:

?i = d, ?name = overlaps, ?j = c

- first(d, overlaps, c)

### first(d, overlaps, c)

Clause 21, line 59:

?i = d, ?start = 660, ?end = 780, ?j = c, ?start2 = 720, ?end2 = 840

- slot(d, 660, 780)
- slot(c, 720, 840)
- ?start must be a number or a date
- ?start2 must be a number or a date
- 660 \< 720
- ?end must be a number or a date
- 720 \< 780
- ?end2 must be a number or a date
- 780 \< 840

### relation(e, overlaps, d)

Clause 26, line 91:

?i = e, ?name = overlaps, ?j = d

- first(e, overlaps, d)

### first(e, overlaps, d)

Clause 21, line 59:

?i = e, ?start = 600, ?end = 720, ?j = d, ?start2 = 660, ?end2 = 780

- slot(e, 600, 720)
- slot(d, 660, 780)
- ?start must be a number or a date
- ?start2 must be a number or a date
- 600 \< 660
- ?end must be a number or a date
- 660 \< 720
- ?end2 must be a number or a date
- 720 \< 780

### relation(f, starts, a)

Clause 26, line 91:

?i = f, ?name = starts, ?j = a

- first(f, starts, a)

### first(f, starts, a)

Clause 22, line 67:

?i = f, ?start = 600, ?end = 660, ?j = a, ?end2 = 720

- slot(f, 600, 660)
- slot(a, 600, 720)
- ?end must be a number or a date
- ?end2 must be a number or a date
- 660 \< 720

### relation(f, starts, e)

Clause 26, line 91:

?i = f, ?name = starts, ?j = e

- first(f, starts, e)

### first(f, starts, e)

Clause 22, line 67:

?i = f, ?start = 600, ?end = 660, ?j = e, ?end2 = 720

- slot(f, 600, 660)
- slot(e, 600, 720)
- ?end must be a number or a date
- ?end2 must be a number or a date
- 660 \< 720

### relation(g, starts, d)

Clause 26, line 91:

?i = g, ?name = starts, ?j = d

- first(g, starts, d)

### first(g, starts, d)

Clause 22, line 67:

?i = g, ?start = 660, ?end = 720, ?j = d, ?end2 = 780

- slot(g, 660, 720)
- slot(d, 660, 780)
- ?end must be a number or a date
- ?end2 must be a number or a date
- 720 \< 780

### relation(a, during, h)

Clause 26, line 91:

?i = a, ?name = during, ?j = h

- first(a, during, h)

### first(a, during, h)

Clause 23, line 73:

?i = a, ?start = 600, ?end = 720, ?j = h, ?start2 = 540, ?end2 = 960

- slot(a, 600, 720)
- slot(h, 540, 960)
- ?start2 must be a number or a date
- ?start must be a number or a date
- 540 \< 600
- ?end must be a number or a date
- ?end2 must be a number or a date
- 720 \< 960

### relation(b, during, h)

Clause 26, line 91:

?i = b, ?name = during, ?j = h

- first(b, during, h)

### first(b, during, h)

Clause 23, line 73:

?i = b, ?start = 780, ?end = 900, ?j = h, ?start2 = 540, ?end2 = 960

- slot(b, 780, 900)
- slot(h, 540, 960)
- ?start2 must be a number or a date
- ?start must be a number or a date
- 540 \< 780
- ?end must be a number or a date
- ?end2 must be a number or a date
- 900 \< 960

### relation(c, during, h)

Clause 26, line 91:

?i = c, ?name = during, ?j = h

- first(c, during, h)

### first(c, during, h)

Clause 23, line 73:

?i = c, ?start = 720, ?end = 840, ?j = h, ?start2 = 540, ?end2 = 960

- slot(c, 720, 840)
- slot(h, 540, 960)
- ?start2 must be a number or a date
- ?start must be a number or a date
- 540 \< 720
- ?end must be a number or a date
- ?end2 must be a number or a date
- 840 \< 960

### relation(d, during, h)

Clause 26, line 91:

?i = d, ?name = during, ?j = h

- first(d, during, h)

### first(d, during, h)

Clause 23, line 73:

?i = d, ?start = 660, ?end = 780, ?j = h, ?start2 = 540, ?end2 = 960

- slot(d, 660, 780)
- slot(h, 540, 960)
- ?start2 must be a number or a date
- ?start must be a number or a date
- 540 \< 660
- ?end must be a number or a date
- ?end2 must be a number or a date
- 780 \< 960

### relation(e, during, h)

Clause 26, line 91:

?i = e, ?name = during, ?j = h

- first(e, during, h)

### first(e, during, h)

Clause 23, line 73:

?i = e, ?start = 600, ?end = 720, ?j = h, ?start2 = 540, ?end2 = 960

- slot(e, 600, 720)
- slot(h, 540, 960)
- ?start2 must be a number or a date
- ?start must be a number or a date
- 540 \< 600
- ?end must be a number or a date
- ?end2 must be a number or a date
- 720 \< 960

### relation(f, during, h)

Clause 26, line 91:

?i = f, ?name = during, ?j = h

- first(f, during, h)

### first(f, during, h)

Clause 23, line 73:

?i = f, ?start = 600, ?end = 660, ?j = h, ?start2 = 540, ?end2 = 960

- slot(f, 600, 660)
- slot(h, 540, 960)
- ?start2 must be a number or a date
- ?start must be a number or a date
- 540 \< 600
- ?end must be a number or a date
- ?end2 must be a number or a date
- 660 \< 960

### relation(g, during, h)

Clause 26, line 91:

?i = g, ?name = during, ?j = h

- first(g, during, h)

### first(g, during, h)

Clause 23, line 73:

?i = g, ?start = 660, ?end = 720, ?j = h, ?start2 = 540, ?end2 = 960

- slot(g, 660, 720)
- slot(h, 540, 960)
- ?start2 must be a number or a date
- ?start must be a number or a date
- 540 \< 660
- ?end must be a number or a date
- ?end2 must be a number or a date
- 720 \< 960

### relation(j, finishes, h)

Clause 26, line 91:

?i = j, ?name = finishes, ?j = h

- first(j, finishes, h)

### first(j, finishes, h)

Clause 24, line 80:

?i = j, ?start = 900, ?end = 960, ?j = h, ?start2 = 540

- slot(j, 900, 960)
- slot(h, 540, 960)
- ?start2 must be a number or a date
- ?start must be a number or a date
- 540 \< 900

### relation(g, finishes, a)

Clause 26, line 91:

?i = g, ?name = finishes, ?j = a

- first(g, finishes, a)

### first(g, finishes, a)

Clause 24, line 80:

?i = g, ?start = 660, ?end = 720, ?j = a, ?start2 = 600

- slot(g, 660, 720)
- slot(a, 600, 720)
- ?start2 must be a number or a date
- ?start must be a number or a date
- 600 \< 660

### relation(g, finishes, e)

Clause 26, line 91:

?i = g, ?name = finishes, ?j = e

- first(g, finishes, e)

### first(g, finishes, e)

Clause 24, line 80:

?i = g, ?start = 660, ?end = 720, ?j = e, ?start2 = 600

- slot(g, 660, 720)
- slot(e, 600, 720)
- ?start2 must be a number or a date
- ?start must be a number or a date
- 600 \< 660

### relation(i, after, a)

Clause 27, line 97:

?i = a, ?name = before, ?j = i, ?other = after

- first(a, before, i)
- converse(before, after)

### relation(j, after, a)

Clause 27, line 97:

?i = a, ?name = before, ?j = j, ?other = after

- first(a, before, j)
- converse(before, after)

### relation(b, after, a)

Clause 27, line 97:

?i = a, ?name = before, ?j = b, ?other = after

- first(a, before, b)
- converse(before, after)

### relation(i, after, b)

Clause 27, line 97:

?i = b, ?name = before, ?j = i, ?other = after

- first(b, before, i)
- converse(before, after)

### relation(i, after, c)

Clause 27, line 97:

?i = c, ?name = before, ?j = i, ?other = after

- first(c, before, i)
- converse(before, after)

### relation(j, after, c)

Clause 27, line 97:

?i = c, ?name = before, ?j = j, ?other = after

- first(c, before, j)
- converse(before, after)

### relation(i, after, d)

Clause 27, line 97:

?i = d, ?name = before, ?j = i, ?other = after

- first(d, before, i)
- converse(before, after)

### relation(j, after, d)

Clause 27, line 97:

?i = d, ?name = before, ?j = j, ?other = after

- first(d, before, j)
- converse(before, after)

### relation(i, after, e)

Clause 27, line 97:

?i = e, ?name = before, ?j = i, ?other = after

- first(e, before, i)
- converse(before, after)

### relation(j, after, e)

Clause 27, line 97:

?i = e, ?name = before, ?j = j, ?other = after

- first(e, before, j)
- converse(before, after)

### relation(b, after, e)

Clause 27, line 97:

?i = e, ?name = before, ?j = b, ?other = after

- first(e, before, b)
- converse(before, after)

### relation(i, after, f)

Clause 27, line 97:

?i = f, ?name = before, ?j = i, ?other = after

- first(f, before, i)
- converse(before, after)

### relation(j, after, f)

Clause 27, line 97:

?i = f, ?name = before, ?j = j, ?other = after

- first(f, before, j)
- converse(before, after)

### relation(b, after, f)

Clause 27, line 97:

?i = f, ?name = before, ?j = b, ?other = after

- first(f, before, b)
- converse(before, after)

### relation(c, after, f)

Clause 27, line 97:

?i = f, ?name = before, ?j = c, ?other = after

- first(f, before, c)
- converse(before, after)

### relation(i, after, g)

Clause 27, line 97:

?i = g, ?name = before, ?j = i, ?other = after

- first(g, before, i)
- converse(before, after)

### relation(j, after, g)

Clause 27, line 97:

?i = g, ?name = before, ?j = j, ?other = after

- first(g, before, j)
- converse(before, after)

### relation(b, after, g)

Clause 27, line 97:

?i = g, ?name = before, ?j = b, ?other = after

- first(g, before, b)
- converse(before, after)

### relation(i, met by, j)

Clause 27, line 97:

?i = j, ?name = meets, ?j = i, ?other = met by

- first(j, meets, i)
- converse(meets, met by)

### relation(c, met by, a)

Clause 27, line 97:

?i = a, ?name = meets, ?j = c, ?other = met by

- first(a, meets, c)
- converse(meets, met by)

### relation(j, met by, b)

Clause 27, line 97:

?i = b, ?name = meets, ?j = j, ?other = met by

- first(b, meets, j)
- converse(meets, met by)

### relation(b, met by, d)

Clause 27, line 97:

?i = d, ?name = meets, ?j = b, ?other = met by

- first(d, meets, b)
- converse(meets, met by)

### relation(c, met by, e)

Clause 27, line 97:

?i = e, ?name = meets, ?j = c, ?other = met by

- first(e, meets, c)
- converse(meets, met by)

### relation(d, met by, f)

Clause 27, line 97:

?i = f, ?name = meets, ?j = d, ?other = met by

- first(f, meets, d)
- converse(meets, met by)

### relation(g, met by, f)

Clause 27, line 97:

?i = f, ?name = meets, ?j = g, ?other = met by

- first(f, meets, g)
- converse(meets, met by)

### relation(c, met by, g)

Clause 27, line 97:

?i = g, ?name = meets, ?j = c, ?other = met by

- first(g, meets, c)
- converse(meets, met by)

### relation(i, met by, h)

Clause 27, line 97:

?i = h, ?name = meets, ?j = i, ?other = met by

- first(h, meets, i)
- converse(meets, met by)

### relation(d, overlapped by, a)

Clause 27, line 97:

?i = a, ?name = overlaps, ?j = d, ?other = overlapped by

- first(a, overlaps, d)
- converse(overlaps, overlapped by)

### relation(b, overlapped by, c)

Clause 27, line 97:

?i = c, ?name = overlaps, ?j = b, ?other = overlapped by

- first(c, overlaps, b)
- converse(overlaps, overlapped by)

### relation(c, overlapped by, d)

Clause 27, line 97:

?i = d, ?name = overlaps, ?j = c, ?other = overlapped by

- first(d, overlaps, c)
- converse(overlaps, overlapped by)

### relation(d, overlapped by, e)

Clause 27, line 97:

?i = e, ?name = overlaps, ?j = d, ?other = overlapped by

- first(e, overlaps, d)
- converse(overlaps, overlapped by)

### relation(a, started by, f)

Clause 27, line 97:

?i = f, ?name = starts, ?j = a, ?other = started by

- first(f, starts, a)
- converse(starts, started by)

### relation(e, started by, f)

Clause 27, line 97:

?i = f, ?name = starts, ?j = e, ?other = started by

- first(f, starts, e)
- converse(starts, started by)

### relation(d, started by, g)

Clause 27, line 97:

?i = g, ?name = starts, ?j = d, ?other = started by

- first(g, starts, d)
- converse(starts, started by)

### relation(h, contains, a)

Clause 27, line 97:

?i = a, ?name = during, ?j = h, ?other = contains

- first(a, during, h)
- converse(during, contains)

### relation(h, contains, b)

Clause 27, line 97:

?i = b, ?name = during, ?j = h, ?other = contains

- first(b, during, h)
- converse(during, contains)

### relation(h, contains, c)

Clause 27, line 97:

?i = c, ?name = during, ?j = h, ?other = contains

- first(c, during, h)
- converse(during, contains)

### relation(h, contains, d)

Clause 27, line 97:

?i = d, ?name = during, ?j = h, ?other = contains

- first(d, during, h)
- converse(during, contains)

### relation(h, contains, e)

Clause 27, line 97:

?i = e, ?name = during, ?j = h, ?other = contains

- first(e, during, h)
- converse(during, contains)

### relation(h, contains, f)

Clause 27, line 97:

?i = f, ?name = during, ?j = h, ?other = contains

- first(f, during, h)
- converse(during, contains)

### relation(h, contains, g)

Clause 27, line 97:

?i = g, ?name = during, ?j = h, ?other = contains

- first(g, during, h)
- converse(during, contains)

### relation(h, finished by, j)

Clause 27, line 97:

?i = j, ?name = finishes, ?j = h, ?other = finished by

- first(j, finishes, h)
- converse(finishes, finished by)

### relation(a, finished by, g)

Clause 27, line 97:

?i = g, ?name = finishes, ?j = a, ?other = finished by

- first(g, finishes, a)
- converse(finishes, finished by)

### relation(e, finished by, g)

Clause 27, line 97:

?i = g, ?name = finishes, ?j = e, ?other = finished by

- first(g, finishes, e)
- converse(finishes, finished by)

### question 2(equals, d)

Clause 31, line 109:

?name = equals, ?j = d

- relation(d, equals, d)

### question 2(before, i)

Clause 31, line 109:

?name = before, ?j = i

- relation(d, before, i)

### question 2(before, j)

Clause 31, line 109:

?name = before, ?j = j

- relation(d, before, j)

### question 2(meets, b)

Clause 31, line 109:

?name = meets, ?j = b

- relation(d, meets, b)

### question 2(overlaps, c)

Clause 31, line 109:

?name = overlaps, ?j = c

- relation(d, overlaps, c)

### question 2(during, h)

Clause 31, line 109:

?name = during, ?j = h

- relation(d, during, h)

### question 2(met by, f)

Clause 31, line 109:

?name = met by, ?j = f

- relation(d, met by, f)

### question 2(overlapped by, a)

Clause 31, line 109:

?name = overlapped by, ?j = a

- relation(d, overlapped by, a)

### question 2(overlapped by, e)

Clause 31, line 109:

?name = overlapped by, ?j = e

- relation(d, overlapped by, e)

### question 2(started by, g)

Clause 31, line 109:

?name = started by, ?j = g

- relation(d, started by, g)

### question 3(equals, i)

Clause 33, line 110:

?name = equals, ?j = i

- relation(i, equals, i)

### question 3(after, a)

Clause 33, line 110:

?name = after, ?j = a

- relation(i, after, a)

### question 3(after, b)

Clause 33, line 110:

?name = after, ?j = b

- relation(i, after, b)

### question 3(after, c)

Clause 33, line 110:

?name = after, ?j = c

- relation(i, after, c)

### question 3(after, d)

Clause 33, line 110:

?name = after, ?j = d

- relation(i, after, d)

### question 3(after, e)

Clause 33, line 110:

?name = after, ?j = e

- relation(i, after, e)

### question 3(after, f)

Clause 33, line 110:

?name = after, ?j = f

- relation(i, after, f)

### question 3(after, g)

Clause 33, line 110:

?name = after, ?j = g

- relation(i, after, g)

### question 3(met by, j)

Clause 33, line 110:

?name = met by, ?j = j

- relation(i, met by, j)

### question 3(met by, h)

Clause 33, line 110:

?name = met by, ?j = h

- relation(i, met by, h)

### check 1 holds(i, equals, i)

Clause 35, line 116:

?i = i, ?name = equals, ?j = i, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(i, equals, i)
- every ?D for relation(i, ?D, i): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(j, equals, j)

Clause 35, line 116:

?i = j, ?name = equals, ?j = j, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(j, equals, j)
- every ?D for relation(j, ?D, j): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(a, equals, a)

Clause 35, line 116:

?i = a, ?name = equals, ?j = a, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(a, equals, a)
- every ?D for relation(a, ?D, a): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(a, equals, e)

Clause 35, line 116:

?i = a, ?name = equals, ?j = e, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(a, equals, e)
- every ?D for relation(a, ?D, e): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(b, equals, b)

Clause 35, line 116:

?i = b, ?name = equals, ?j = b, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(b, equals, b)
- every ?D for relation(b, ?D, b): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(c, equals, c)

Clause 35, line 116:

?i = c, ?name = equals, ?j = c, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(c, equals, c)
- every ?D for relation(c, ?D, c): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(d, equals, d)

Clause 35, line 116:

?i = d, ?name = equals, ?j = d, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(d, equals, d)
- every ?D for relation(d, ?D, d): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(e, equals, a)

Clause 35, line 116:

?i = e, ?name = equals, ?j = a, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(e, equals, a)
- every ?D for relation(e, ?D, a): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(e, equals, e)

Clause 35, line 116:

?i = e, ?name = equals, ?j = e, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(e, equals, e)
- every ?D for relation(e, ?D, e): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(f, equals, f)

Clause 35, line 116:

?i = f, ?name = equals, ?j = f, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(f, equals, f)
- every ?D for relation(f, ?D, f): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(g, equals, g)

Clause 35, line 116:

?i = g, ?name = equals, ?j = g, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(g, equals, g)
- every ?D for relation(g, ?D, g): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(h, equals, h)

Clause 35, line 116:

?i = h, ?name = equals, ?j = h, ?any = ?D, `List0` = \[equals\], `Total0` = 1

- relation(h, equals, h)
- every ?D for relation(h, ?D, h): \[equals\]
- 1 = count(\[equals\])
- 1 = 1

### check 1 holds(a, before, i)

Clause 35, line 116:

?i = a, ?name = before, ?j = i, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(a, before, i)
- every ?D for relation(a, ?D, i): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(a, before, j)

Clause 35, line 116:

?i = a, ?name = before, ?j = j, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(a, before, j)
- every ?D for relation(a, ?D, j): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(a, before, b)

Clause 35, line 116:

?i = a, ?name = before, ?j = b, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(a, before, b)
- every ?D for relation(a, ?D, b): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(b, before, i)

Clause 35, line 116:

?i = b, ?name = before, ?j = i, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(b, before, i)
- every ?D for relation(b, ?D, i): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(c, before, i)

Clause 35, line 116:

?i = c, ?name = before, ?j = i, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(c, before, i)
- every ?D for relation(c, ?D, i): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(c, before, j)

Clause 35, line 116:

?i = c, ?name = before, ?j = j, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(c, before, j)
- every ?D for relation(c, ?D, j): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(d, before, i)

Clause 35, line 116:

?i = d, ?name = before, ?j = i, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(d, before, i)
- every ?D for relation(d, ?D, i): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(d, before, j)

Clause 35, line 116:

?i = d, ?name = before, ?j = j, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(d, before, j)
- every ?D for relation(d, ?D, j): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(e, before, i)

Clause 35, line 116:

?i = e, ?name = before, ?j = i, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(e, before, i)
- every ?D for relation(e, ?D, i): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(e, before, j)

Clause 35, line 116:

?i = e, ?name = before, ?j = j, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(e, before, j)
- every ?D for relation(e, ?D, j): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(e, before, b)

Clause 35, line 116:

?i = e, ?name = before, ?j = b, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(e, before, b)
- every ?D for relation(e, ?D, b): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(f, before, i)

Clause 35, line 116:

?i = f, ?name = before, ?j = i, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(f, before, i)
- every ?D for relation(f, ?D, i): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(f, before, j)

Clause 35, line 116:

?i = f, ?name = before, ?j = j, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(f, before, j)
- every ?D for relation(f, ?D, j): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(f, before, b)

Clause 35, line 116:

?i = f, ?name = before, ?j = b, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(f, before, b)
- every ?D for relation(f, ?D, b): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(f, before, c)

Clause 35, line 116:

?i = f, ?name = before, ?j = c, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(f, before, c)
- every ?D for relation(f, ?D, c): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(g, before, i)

Clause 35, line 116:

?i = g, ?name = before, ?j = i, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(g, before, i)
- every ?D for relation(g, ?D, i): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(g, before, j)

Clause 35, line 116:

?i = g, ?name = before, ?j = j, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(g, before, j)
- every ?D for relation(g, ?D, j): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(g, before, b)

Clause 35, line 116:

?i = g, ?name = before, ?j = b, ?any = ?D, `List0` = \[before\], `Total0` = 1

- relation(g, before, b)
- every ?D for relation(g, ?D, b): \[before\]
- 1 = count(\[before\])
- 1 = 1

### check 1 holds(j, meets, i)

Clause 35, line 116:

?i = j, ?name = meets, ?j = i, ?any = ?D, `List0` = \[meets\], `Total0` = 1

- relation(j, meets, i)
- every ?D for relation(j, ?D, i): \[meets\]
- 1 = count(\[meets\])
- 1 = 1

### check 1 holds(a, meets, c)

Clause 35, line 116:

?i = a, ?name = meets, ?j = c, ?any = ?D, `List0` = \[meets\], `Total0` = 1

- relation(a, meets, c)
- every ?D for relation(a, ?D, c): \[meets\]
- 1 = count(\[meets\])
- 1 = 1

### check 1 holds(b, meets, j)

Clause 35, line 116:

?i = b, ?name = meets, ?j = j, ?any = ?D, `List0` = \[meets\], `Total0` = 1

- relation(b, meets, j)
- every ?D for relation(b, ?D, j): \[meets\]
- 1 = count(\[meets\])
- 1 = 1

### check 1 holds(d, meets, b)

Clause 35, line 116:

?i = d, ?name = meets, ?j = b, ?any = ?D, `List0` = \[meets\], `Total0` = 1

- relation(d, meets, b)
- every ?D for relation(d, ?D, b): \[meets\]
- 1 = count(\[meets\])
- 1 = 1

### check 1 holds(e, meets, c)

Clause 35, line 116:

?i = e, ?name = meets, ?j = c, ?any = ?D, `List0` = \[meets\], `Total0` = 1

- relation(e, meets, c)
- every ?D for relation(e, ?D, c): \[meets\]
- 1 = count(\[meets\])
- 1 = 1

### check 1 holds(f, meets, d)

Clause 35, line 116:

?i = f, ?name = meets, ?j = d, ?any = ?D, `List0` = \[meets\], `Total0` = 1

- relation(f, meets, d)
- every ?D for relation(f, ?D, d): \[meets\]
- 1 = count(\[meets\])
- 1 = 1

### check 1 holds(f, meets, g)

Clause 35, line 116:

?i = f, ?name = meets, ?j = g, ?any = ?D, `List0` = \[meets\], `Total0` = 1

- relation(f, meets, g)
- every ?D for relation(f, ?D, g): \[meets\]
- 1 = count(\[meets\])
- 1 = 1

### check 1 holds(g, meets, c)

Clause 35, line 116:

?i = g, ?name = meets, ?j = c, ?any = ?D, `List0` = \[meets\], `Total0` = 1

- relation(g, meets, c)
- every ?D for relation(g, ?D, c): \[meets\]
- 1 = count(\[meets\])
- 1 = 1

### check 1 holds(h, meets, i)

Clause 35, line 116:

?i = h, ?name = meets, ?j = i, ?any = ?D, `List0` = \[meets\], `Total0` = 1

- relation(h, meets, i)
- every ?D for relation(h, ?D, i): \[meets\]
- 1 = count(\[meets\])
- 1 = 1

### check 1 holds(a, overlaps, d)

Clause 35, line 116:

?i = a, ?name = overlaps, ?j = d, ?any = ?D, `List0` = \[overlaps\], `Total0` = 1

- relation(a, overlaps, d)
- every ?D for relation(a, ?D, d): \[overlaps\]
- 1 = count(\[overlaps\])
- 1 = 1

### check 1 holds(c, overlaps, b)

Clause 35, line 116:

?i = c, ?name = overlaps, ?j = b, ?any = ?D, `List0` = \[overlaps\], `Total0` = 1

- relation(c, overlaps, b)
- every ?D for relation(c, ?D, b): \[overlaps\]
- 1 = count(\[overlaps\])
- 1 = 1

### check 1 holds(d, overlaps, c)

Clause 35, line 116:

?i = d, ?name = overlaps, ?j = c, ?any = ?D, `List0` = \[overlaps\], `Total0` = 1

- relation(d, overlaps, c)
- every ?D for relation(d, ?D, c): \[overlaps\]
- 1 = count(\[overlaps\])
- 1 = 1

### check 1 holds(e, overlaps, d)

Clause 35, line 116:

?i = e, ?name = overlaps, ?j = d, ?any = ?D, `List0` = \[overlaps\], `Total0` = 1

- relation(e, overlaps, d)
- every ?D for relation(e, ?D, d): \[overlaps\]
- 1 = count(\[overlaps\])
- 1 = 1

### check 1 holds(f, starts, a)

Clause 35, line 116:

?i = f, ?name = starts, ?j = a, ?any = ?D, `List0` = \[starts\], `Total0` = 1

- relation(f, starts, a)
- every ?D for relation(f, ?D, a): \[starts\]
- 1 = count(\[starts\])
- 1 = 1

### check 1 holds(f, starts, e)

Clause 35, line 116:

?i = f, ?name = starts, ?j = e, ?any = ?D, `List0` = \[starts\], `Total0` = 1

- relation(f, starts, e)
- every ?D for relation(f, ?D, e): \[starts\]
- 1 = count(\[starts\])
- 1 = 1

### check 1 holds(g, starts, d)

Clause 35, line 116:

?i = g, ?name = starts, ?j = d, ?any = ?D, `List0` = \[starts\], `Total0` = 1

- relation(g, starts, d)
- every ?D for relation(g, ?D, d): \[starts\]
- 1 = count(\[starts\])
- 1 = 1

### check 1 holds(a, during, h)

Clause 35, line 116:

?i = a, ?name = during, ?j = h, ?any = ?D, `List0` = \[during\], `Total0` = 1

- relation(a, during, h)
- every ?D for relation(a, ?D, h): \[during\]
- 1 = count(\[during\])
- 1 = 1

### check 1 holds(b, during, h)

Clause 35, line 116:

?i = b, ?name = during, ?j = h, ?any = ?D, `List0` = \[during\], `Total0` = 1

- relation(b, during, h)
- every ?D for relation(b, ?D, h): \[during\]
- 1 = count(\[during\])
- 1 = 1

### check 1 holds(c, during, h)

Clause 35, line 116:

?i = c, ?name = during, ?j = h, ?any = ?D, `List0` = \[during\], `Total0` = 1

- relation(c, during, h)
- every ?D for relation(c, ?D, h): \[during\]
- 1 = count(\[during\])
- 1 = 1

### check 1 holds(d, during, h)

Clause 35, line 116:

?i = d, ?name = during, ?j = h, ?any = ?D, `List0` = \[during\], `Total0` = 1

- relation(d, during, h)
- every ?D for relation(d, ?D, h): \[during\]
- 1 = count(\[during\])
- 1 = 1

### check 1 holds(e, during, h)

Clause 35, line 116:

?i = e, ?name = during, ?j = h, ?any = ?D, `List0` = \[during\], `Total0` = 1

- relation(e, during, h)
- every ?D for relation(e, ?D, h): \[during\]
- 1 = count(\[during\])
- 1 = 1

### check 1 holds(f, during, h)

Clause 35, line 116:

?i = f, ?name = during, ?j = h, ?any = ?D, `List0` = \[during\], `Total0` = 1

- relation(f, during, h)
- every ?D for relation(f, ?D, h): \[during\]
- 1 = count(\[during\])
- 1 = 1

### check 1 holds(g, during, h)

Clause 35, line 116:

?i = g, ?name = during, ?j = h, ?any = ?D, `List0` = \[during\], `Total0` = 1

- relation(g, during, h)
- every ?D for relation(g, ?D, h): \[during\]
- 1 = count(\[during\])
- 1 = 1

### check 1 holds(j, finishes, h)

Clause 35, line 116:

?i = j, ?name = finishes, ?j = h, ?any = ?D, `List0` = \[finishes\], `Total0` = 1

- relation(j, finishes, h)
- every ?D for relation(j, ?D, h): \[finishes\]
- 1 = count(\[finishes\])
- 1 = 1

### check 1 holds(g, finishes, a)

Clause 35, line 116:

?i = g, ?name = finishes, ?j = a, ?any = ?D, `List0` = \[finishes\], `Total0` = 1

- relation(g, finishes, a)
- every ?D for relation(g, ?D, a): \[finishes\]
- 1 = count(\[finishes\])
- 1 = 1

### check 1 holds(g, finishes, e)

Clause 35, line 116:

?i = g, ?name = finishes, ?j = e, ?any = ?D, `List0` = \[finishes\], `Total0` = 1

- relation(g, finishes, e)
- every ?D for relation(g, ?D, e): \[finishes\]
- 1 = count(\[finishes\])
- 1 = 1

### check 1 holds(i, after, a)

Clause 35, line 116:

?i = i, ?name = after, ?j = a, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(i, after, a)
- every ?D for relation(i, ?D, a): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(j, after, a)

Clause 35, line 116:

?i = j, ?name = after, ?j = a, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(j, after, a)
- every ?D for relation(j, ?D, a): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(b, after, a)

Clause 35, line 116:

?i = b, ?name = after, ?j = a, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(b, after, a)
- every ?D for relation(b, ?D, a): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(i, after, b)

Clause 35, line 116:

?i = i, ?name = after, ?j = b, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(i, after, b)
- every ?D for relation(i, ?D, b): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(i, after, c)

Clause 35, line 116:

?i = i, ?name = after, ?j = c, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(i, after, c)
- every ?D for relation(i, ?D, c): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(j, after, c)

Clause 35, line 116:

?i = j, ?name = after, ?j = c, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(j, after, c)
- every ?D for relation(j, ?D, c): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(i, after, d)

Clause 35, line 116:

?i = i, ?name = after, ?j = d, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(i, after, d)
- every ?D for relation(i, ?D, d): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(j, after, d)

Clause 35, line 116:

?i = j, ?name = after, ?j = d, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(j, after, d)
- every ?D for relation(j, ?D, d): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(i, after, e)

Clause 35, line 116:

?i = i, ?name = after, ?j = e, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(i, after, e)
- every ?D for relation(i, ?D, e): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(j, after, e)

Clause 35, line 116:

?i = j, ?name = after, ?j = e, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(j, after, e)
- every ?D for relation(j, ?D, e): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(b, after, e)

Clause 35, line 116:

?i = b, ?name = after, ?j = e, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(b, after, e)
- every ?D for relation(b, ?D, e): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(i, after, f)

Clause 35, line 116:

?i = i, ?name = after, ?j = f, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(i, after, f)
- every ?D for relation(i, ?D, f): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(j, after, f)

Clause 35, line 116:

?i = j, ?name = after, ?j = f, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(j, after, f)
- every ?D for relation(j, ?D, f): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(b, after, f)

Clause 35, line 116:

?i = b, ?name = after, ?j = f, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(b, after, f)
- every ?D for relation(b, ?D, f): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(c, after, f)

Clause 35, line 116:

?i = c, ?name = after, ?j = f, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(c, after, f)
- every ?D for relation(c, ?D, f): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(i, after, g)

Clause 35, line 116:

?i = i, ?name = after, ?j = g, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(i, after, g)
- every ?D for relation(i, ?D, g): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(j, after, g)

Clause 35, line 116:

?i = j, ?name = after, ?j = g, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(j, after, g)
- every ?D for relation(j, ?D, g): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(b, after, g)

Clause 35, line 116:

?i = b, ?name = after, ?j = g, ?any = ?D, `List0` = \[after\], `Total0` = 1

- relation(b, after, g)
- every ?D for relation(b, ?D, g): \[after\]
- 1 = count(\[after\])
- 1 = 1

### check 1 holds(i, met by, j)

Clause 35, line 116:

?i = i, ?name = met by, ?j = j, ?any = ?D, `List0` = \[met by\], `Total0` = 1

- relation(i, met by, j)
- every ?D for relation(i, ?D, j): \[met by\]
- 1 = count(\[met by\])
- 1 = 1

### check 1 holds(c, met by, a)

Clause 35, line 116:

?i = c, ?name = met by, ?j = a, ?any = ?D, `List0` = \[met by\], `Total0` = 1

- relation(c, met by, a)
- every ?D for relation(c, ?D, a): \[met by\]
- 1 = count(\[met by\])
- 1 = 1

### check 1 holds(j, met by, b)

Clause 35, line 116:

?i = j, ?name = met by, ?j = b, ?any = ?D, `List0` = \[met by\], `Total0` = 1

- relation(j, met by, b)
- every ?D for relation(j, ?D, b): \[met by\]
- 1 = count(\[met by\])
- 1 = 1

### check 1 holds(b, met by, d)

Clause 35, line 116:

?i = b, ?name = met by, ?j = d, ?any = ?D, `List0` = \[met by\], `Total0` = 1

- relation(b, met by, d)
- every ?D for relation(b, ?D, d): \[met by\]
- 1 = count(\[met by\])
- 1 = 1

### check 1 holds(c, met by, e)

Clause 35, line 116:

?i = c, ?name = met by, ?j = e, ?any = ?D, `List0` = \[met by\], `Total0` = 1

- relation(c, met by, e)
- every ?D for relation(c, ?D, e): \[met by\]
- 1 = count(\[met by\])
- 1 = 1

### check 1 holds(d, met by, f)

Clause 35, line 116:

?i = d, ?name = met by, ?j = f, ?any = ?D, `List0` = \[met by\], `Total0` = 1

- relation(d, met by, f)
- every ?D for relation(d, ?D, f): \[met by\]
- 1 = count(\[met by\])
- 1 = 1

### check 1 holds(g, met by, f)

Clause 35, line 116:

?i = g, ?name = met by, ?j = f, ?any = ?D, `List0` = \[met by\], `Total0` = 1

- relation(g, met by, f)
- every ?D for relation(g, ?D, f): \[met by\]
- 1 = count(\[met by\])
- 1 = 1

### check 1 holds(c, met by, g)

Clause 35, line 116:

?i = c, ?name = met by, ?j = g, ?any = ?D, `List0` = \[met by\], `Total0` = 1

- relation(c, met by, g)
- every ?D for relation(c, ?D, g): \[met by\]
- 1 = count(\[met by\])
- 1 = 1

### check 1 holds(i, met by, h)

Clause 35, line 116:

?i = i, ?name = met by, ?j = h, ?any = ?D, `List0` = \[met by\], `Total0` = 1

- relation(i, met by, h)
- every ?D for relation(i, ?D, h): \[met by\]
- 1 = count(\[met by\])
- 1 = 1

### check 1 holds(d, overlapped by, a)

Clause 35, line 116:

?i = d, ?name = overlapped by, ?j = a, ?any = ?D, `List0` = \[overlapped by\], `Total0` = 1

- relation(d, overlapped by, a)
- every ?D for relation(d, ?D, a): \[overlapped by\]
- 1 = count(\[overlapped by\])
- 1 = 1

### check 1 holds(b, overlapped by, c)

Clause 35, line 116:

?i = b, ?name = overlapped by, ?j = c, ?any = ?D, `List0` = \[overlapped by\], `Total0` = 1

- relation(b, overlapped by, c)
- every ?D for relation(b, ?D, c): \[overlapped by\]
- 1 = count(\[overlapped by\])
- 1 = 1

### check 1 holds(c, overlapped by, d)

Clause 35, line 116:

?i = c, ?name = overlapped by, ?j = d, ?any = ?D, `List0` = \[overlapped by\], `Total0` = 1

- relation(c, overlapped by, d)
- every ?D for relation(c, ?D, d): \[overlapped by\]
- 1 = count(\[overlapped by\])
- 1 = 1

### check 1 holds(d, overlapped by, e)

Clause 35, line 116:

?i = d, ?name = overlapped by, ?j = e, ?any = ?D, `List0` = \[overlapped by\], `Total0` = 1

- relation(d, overlapped by, e)
- every ?D for relation(d, ?D, e): \[overlapped by\]
- 1 = count(\[overlapped by\])
- 1 = 1

### check 1 holds(a, started by, f)

Clause 35, line 116:

?i = a, ?name = started by, ?j = f, ?any = ?D, `List0` = \[started by\], `Total0` = 1

- relation(a, started by, f)
- every ?D for relation(a, ?D, f): \[started by\]
- 1 = count(\[started by\])
- 1 = 1

### check 1 holds(e, started by, f)

Clause 35, line 116:

?i = e, ?name = started by, ?j = f, ?any = ?D, `List0` = \[started by\], `Total0` = 1

- relation(e, started by, f)
- every ?D for relation(e, ?D, f): \[started by\]
- 1 = count(\[started by\])
- 1 = 1

### check 1 holds(d, started by, g)

Clause 35, line 116:

?i = d, ?name = started by, ?j = g, ?any = ?D, `List0` = \[started by\], `Total0` = 1

- relation(d, started by, g)
- every ?D for relation(d, ?D, g): \[started by\]
- 1 = count(\[started by\])
- 1 = 1

### check 1 holds(h, contains, a)

Clause 35, line 116:

?i = h, ?name = contains, ?j = a, ?any = ?D, `List0` = \[contains\], `Total0` = 1

- relation(h, contains, a)
- every ?D for relation(h, ?D, a): \[contains\]
- 1 = count(\[contains\])
- 1 = 1

### check 1 holds(h, contains, b)

Clause 35, line 116:

?i = h, ?name = contains, ?j = b, ?any = ?D, `List0` = \[contains\], `Total0` = 1

- relation(h, contains, b)
- every ?D for relation(h, ?D, b): \[contains\]
- 1 = count(\[contains\])
- 1 = 1

### check 1 holds(h, contains, c)

Clause 35, line 116:

?i = h, ?name = contains, ?j = c, ?any = ?D, `List0` = \[contains\], `Total0` = 1

- relation(h, contains, c)
- every ?D for relation(h, ?D, c): \[contains\]
- 1 = count(\[contains\])
- 1 = 1

### check 1 holds(h, contains, d)

Clause 35, line 116:

?i = h, ?name = contains, ?j = d, ?any = ?D, `List0` = \[contains\], `Total0` = 1

- relation(h, contains, d)
- every ?D for relation(h, ?D, d): \[contains\]
- 1 = count(\[contains\])
- 1 = 1

### check 1 holds(h, contains, e)

Clause 35, line 116:

?i = h, ?name = contains, ?j = e, ?any = ?D, `List0` = \[contains\], `Total0` = 1

- relation(h, contains, e)
- every ?D for relation(h, ?D, e): \[contains\]
- 1 = count(\[contains\])
- 1 = 1

### check 1 holds(h, contains, f)

Clause 35, line 116:

?i = h, ?name = contains, ?j = f, ?any = ?D, `List0` = \[contains\], `Total0` = 1

- relation(h, contains, f)
- every ?D for relation(h, ?D, f): \[contains\]
- 1 = count(\[contains\])
- 1 = 1

### check 1 holds(h, contains, g)

Clause 35, line 116:

?i = h, ?name = contains, ?j = g, ?any = ?D, `List0` = \[contains\], `Total0` = 1

- relation(h, contains, g)
- every ?D for relation(h, ?D, g): \[contains\]
- 1 = count(\[contains\])
- 1 = 1

### check 1 holds(h, finished by, j)

Clause 35, line 116:

?i = h, ?name = finished by, ?j = j, ?any = ?D, `List0` = \[finished by\], `Total0` = 1

- relation(h, finished by, j)
- every ?D for relation(h, ?D, j): \[finished by\]
- 1 = count(\[finished by\])
- 1 = 1

### check 1 holds(a, finished by, g)

Clause 35, line 116:

?i = a, ?name = finished by, ?j = g, ?any = ?D, `List0` = \[finished by\], `Total0` = 1

- relation(a, finished by, g)
- every ?D for relation(a, ?D, g): \[finished by\]
- 1 = count(\[finished by\])
- 1 = 1

### check 1 holds(e, finished by, g)

Clause 35, line 116:

?i = e, ?name = finished by, ?j = g, ?any = ?D, `List0` = \[finished by\], `Total0` = 1

- relation(e, finished by, g)
- every ?D for relation(e, ?D, g): \[finished by\]
- 1 = count(\[finished by\])
- 1 = 1

### check 2 holds(100)

Clause 39, line 120:

?number = 100, ?i = ?E, ?a = ?F, ?b = ?G, `List0` = \[\[a, 600, 720\], \[b, 780, 900\], \[c, 720, 840\], \[d, 660, 780\], \[e, 600, 720\], \[f, 600, 660\], \[g, 660, 720\], \[h, 540, 960\], \[i, 960, 1080\], \[j, 900, 960\]\], `Total0` = 10, ?j = ?H, ?c = ?I, ?d = ?J, `List1` = \[\[a, 600, 720\], \[b, 780, 900\], \[c, 720, 840\], \[d, 660, 780\], \[e, 600, 720\], \[f, 600, 660\], \[g, 660, 720\], \[h, 540, 960\], \[i, 960, 1080\], \[j, 900, 960\]\], `Total1` = 10

- answers(100)
- every \[?E, ?F, ?G\] for slot(?E, ?F, ?G): \[\[a, 600, 720\], \[b, 780, 900\], \[c, 720, 840\], \[d, 660, 780\], \[e, 600, 720\], \[f, 600, 660\], \[g, 660, 720\], \[h, 540, 960\], \[i, 960, 1080\], \[j, 900, 960\]\]
- 10 = count(\[\[a, 600, 720\], \[b, 780, 900\], \[c, 720, 840\], \[d, 660, 780\], \[e, 600, 720\], \[f, 600, 660\], \[g, 660, 720\], \[h, 540, 960\], \[i, 960, 1080\], \[j, 900, 960\]\])
- every \[?H, ?I, ?J\] for slot(?H, ?I, ?J): \[\[a, 600, 720\], \[b, 780, 900\], \[c, 720, 840\], \[d, 660, 780\], \[e, 600, 720\], \[f, 600, 660\], \[g, 660, 720\], \[h, 540, 960\], \[i, 960, 1080\], \[j, 900, 960\]\]
- 10 = count(\[\[a, 600, 720\], \[b, 780, 900\], \[c, 720, 840\], \[d, 660, 780\], \[e, 600, 720\], \[f, 600, 660\], \[g, 660, 720\], \[h, 540, 960\], \[i, 960, 1080\], \[j, 900, 960\]\])
- ?number must be a number
- 100 = 10 \* 10

## Derived facts

### question 1(?K)

- question 1(100)

### answers(?K)

- answers(100)

### relation(?K, ?L, ?M)

- relation(i, equals, i)
- relation(j, equals, j)
- relation(a, equals, a)
- relation(a, equals, e)
- relation(b, equals, b)
- relation(c, equals, c)
- relation(d, equals, d)
- relation(e, equals, a)
- relation(e, equals, e)
- relation(f, equals, f)
- relation(g, equals, g)
- relation(h, equals, h)
- relation(a, before, i)
- relation(a, before, j)
- relation(a, before, b)
- relation(b, before, i)
- relation(c, before, i)
- relation(c, before, j)
- relation(d, before, i)
- relation(d, before, j)
- relation(e, before, i)
- relation(e, before, j)
- relation(e, before, b)
- relation(f, before, i)
- relation(f, before, j)
- relation(f, before, b)
- relation(f, before, c)
- relation(g, before, i)
- relation(g, before, j)
- relation(g, before, b)
- relation(j, meets, i)
- relation(a, meets, c)
- relation(b, meets, j)
- relation(d, meets, b)
- relation(e, meets, c)
- relation(f, meets, d)
- relation(f, meets, g)
- relation(g, meets, c)
- relation(h, meets, i)
- relation(a, overlaps, d)
- relation(c, overlaps, b)
- relation(d, overlaps, c)
- relation(e, overlaps, d)
- relation(f, starts, a)
- relation(f, starts, e)
- relation(g, starts, d)
- relation(a, during, h)
- relation(b, during, h)
- relation(c, during, h)
- relation(d, during, h)
- relation(e, during, h)
- relation(f, during, h)
- relation(g, during, h)
- relation(j, finishes, h)
- relation(g, finishes, a)
- relation(g, finishes, e)
- relation(i, after, a)
- relation(j, after, a)
- relation(b, after, a)
- relation(i, after, b)
- relation(i, after, c)
- relation(j, after, c)
- relation(i, after, d)
- relation(j, after, d)
- relation(i, after, e)
- relation(j, after, e)
- relation(b, after, e)
- relation(i, after, f)
- relation(j, after, f)
- relation(b, after, f)
- relation(c, after, f)
- relation(i, after, g)
- relation(j, after, g)
- relation(b, after, g)
- relation(i, met by, j)
- relation(c, met by, a)
- relation(j, met by, b)
- relation(b, met by, d)
- relation(c, met by, e)
- relation(d, met by, f)
- relation(g, met by, f)
- relation(c, met by, g)
- relation(i, met by, h)
- relation(d, overlapped by, a)
- relation(b, overlapped by, c)
- relation(c, overlapped by, d)
- relation(d, overlapped by, e)
- relation(a, started by, f)
- relation(e, started by, f)
- relation(d, started by, g)
- relation(h, contains, a)
- relation(h, contains, b)
- relation(h, contains, c)
- relation(h, contains, d)
- relation(h, contains, e)
- relation(h, contains, f)
- relation(h, contains, g)
- relation(h, finished by, j)
- relation(a, finished by, g)
- relation(e, finished by, g)

### slot(?K, ?L, ?M)

- slot(i, 960, 1080)
- slot(j, 900, 960)

### first(?K, ?L, ?M)

- first(a, before, i)
- first(a, before, j)
- first(a, before, b)
- first(b, before, i)
- first(c, before, i)
- first(c, before, j)
- first(d, before, i)
- first(d, before, j)
- first(e, before, i)
- first(e, before, j)
- first(e, before, b)
- first(f, before, i)
- first(f, before, j)
- first(f, before, b)
- first(f, before, c)
- first(g, before, i)
- first(g, before, j)
- first(g, before, b)
- first(j, meets, i)
- first(a, meets, c)
- first(b, meets, j)
- first(d, meets, b)
- first(e, meets, c)
- first(f, meets, d)
- first(f, meets, g)
- first(g, meets, c)
- first(h, meets, i)
- first(a, overlaps, d)
- first(c, overlaps, b)
- first(d, overlaps, c)
- first(e, overlaps, d)
- first(f, starts, a)
- first(f, starts, e)
- first(g, starts, d)
- first(a, during, h)
- first(b, during, h)
- first(c, during, h)
- first(d, during, h)
- first(e, during, h)
- first(f, during, h)
- first(g, during, h)
- first(j, finishes, h)
- first(g, finishes, a)
- first(g, finishes, e)

### question 2(?K, ?L)

- question 2(equals, d)
- question 2(before, i)
- question 2(before, j)
- question 2(meets, b)
- question 2(overlaps, c)
- question 2(during, h)
- question 2(met by, f)
- question 2(overlapped by, a)
- question 2(overlapped by, e)
- question 2(started by, g)

### question 3(?K, ?L)

- question 3(equals, i)
- question 3(after, a)
- question 3(after, b)
- question 3(after, c)
- question 3(after, d)
- question 3(after, e)
- question 3(after, f)
- question 3(after, g)
- question 3(met by, j)
- question 3(met by, h)

### check 1 holds(?K, ?L, ?M)

- check 1 holds(i, equals, i)
- check 1 holds(j, equals, j)
- check 1 holds(a, equals, a)
- check 1 holds(a, equals, e)
- check 1 holds(b, equals, b)
- check 1 holds(c, equals, c)
- check 1 holds(d, equals, d)
- check 1 holds(e, equals, a)
- check 1 holds(e, equals, e)
- check 1 holds(f, equals, f)
- check 1 holds(g, equals, g)
- check 1 holds(h, equals, h)
- check 1 holds(a, before, i)
- check 1 holds(a, before, j)
- check 1 holds(a, before, b)
- check 1 holds(b, before, i)
- check 1 holds(c, before, i)
- check 1 holds(c, before, j)
- check 1 holds(d, before, i)
- check 1 holds(d, before, j)
- check 1 holds(e, before, i)
- check 1 holds(e, before, j)
- check 1 holds(e, before, b)
- check 1 holds(f, before, i)
- check 1 holds(f, before, j)
- check 1 holds(f, before, b)
- check 1 holds(f, before, c)
- check 1 holds(g, before, i)
- check 1 holds(g, before, j)
- check 1 holds(g, before, b)
- check 1 holds(j, meets, i)
- check 1 holds(a, meets, c)
- check 1 holds(b, meets, j)
- check 1 holds(d, meets, b)
- check 1 holds(e, meets, c)
- check 1 holds(f, meets, d)
- check 1 holds(f, meets, g)
- check 1 holds(g, meets, c)
- check 1 holds(h, meets, i)
- check 1 holds(a, overlaps, d)
- check 1 holds(c, overlaps, b)
- check 1 holds(d, overlaps, c)
- check 1 holds(e, overlaps, d)
- check 1 holds(f, starts, a)
- check 1 holds(f, starts, e)
- check 1 holds(g, starts, d)
- check 1 holds(a, during, h)
- check 1 holds(b, during, h)
- check 1 holds(c, during, h)
- check 1 holds(d, during, h)
- check 1 holds(e, during, h)
- check 1 holds(f, during, h)
- check 1 holds(g, during, h)
- check 1 holds(j, finishes, h)
- check 1 holds(g, finishes, a)
- check 1 holds(g, finishes, e)
- check 1 holds(i, after, a)
- check 1 holds(j, after, a)
- check 1 holds(b, after, a)
- check 1 holds(i, after, b)
- check 1 holds(i, after, c)
- check 1 holds(j, after, c)
- check 1 holds(i, after, d)
- check 1 holds(j, after, d)
- check 1 holds(i, after, e)
- check 1 holds(j, after, e)
- check 1 holds(b, after, e)
- check 1 holds(i, after, f)
- check 1 holds(j, after, f)
- check 1 holds(b, after, f)
- check 1 holds(c, after, f)
- check 1 holds(i, after, g)
- check 1 holds(j, after, g)
- check 1 holds(b, after, g)
- check 1 holds(i, met by, j)
- check 1 holds(c, met by, a)
- check 1 holds(j, met by, b)
- check 1 holds(b, met by, d)
- check 1 holds(c, met by, e)
- check 1 holds(d, met by, f)
- check 1 holds(g, met by, f)
- check 1 holds(c, met by, g)
- check 1 holds(i, met by, h)
- check 1 holds(d, overlapped by, a)
- check 1 holds(b, overlapped by, c)
- check 1 holds(c, overlapped by, d)
- check 1 holds(d, overlapped by, e)
- check 1 holds(a, started by, f)
- check 1 holds(e, started by, f)
- check 1 holds(d, started by, g)
- check 1 holds(h, contains, a)
- check 1 holds(h, contains, b)
- check 1 holds(h, contains, c)
- check 1 holds(h, contains, d)
- check 1 holds(h, contains, e)
- check 1 holds(h, contains, f)
- check 1 holds(h, contains, g)
- check 1 holds(h, finished by, j)
- check 1 holds(a, finished by, g)
- check 1 holds(e, finished by, g)

### check 1 fails(?K, ?L, ?M)

No answers.

### check 2 holds(?K)

- check 2 holds(100)

### check 2 fails(?K)

No answers.

## Calls

### question 1(?A)

- question 1(100)

### answers(?B)

- answers(100)

### relation(?C, ?D, ?E)

- relation(i, equals, i)
- relation(j, equals, j)
- relation(a, equals, a)
- relation(a, equals, e)
- relation(b, equals, b)
- relation(c, equals, c)
- relation(d, equals, d)
- relation(e, equals, a)
- relation(e, equals, e)
- relation(f, equals, f)
- relation(g, equals, g)
- relation(h, equals, h)
- relation(a, before, i)
- relation(a, before, j)
- relation(a, before, b)
- relation(b, before, i)
- relation(c, before, i)
- relation(c, before, j)
- relation(d, before, i)
- relation(d, before, j)
- relation(e, before, i)
- relation(e, before, j)
- relation(e, before, b)
- relation(f, before, i)
- relation(f, before, j)
- relation(f, before, b)
- relation(f, before, c)
- relation(g, before, i)
- relation(g, before, j)
- relation(g, before, b)
- relation(j, meets, i)
- relation(a, meets, c)
- relation(b, meets, j)
- relation(d, meets, b)
- relation(e, meets, c)
- relation(f, meets, d)
- relation(f, meets, g)
- relation(g, meets, c)
- relation(h, meets, i)
- relation(a, overlaps, d)
- relation(c, overlaps, b)
- relation(d, overlaps, c)
- relation(e, overlaps, d)
- relation(f, starts, a)
- relation(f, starts, e)
- relation(g, starts, d)
- relation(a, during, h)
- relation(b, during, h)
- relation(c, during, h)
- relation(d, during, h)
- relation(e, during, h)
- relation(f, during, h)
- relation(g, during, h)
- relation(j, finishes, h)
- relation(g, finishes, a)
- relation(g, finishes, e)
- relation(i, after, a)
- relation(j, after, a)
- relation(b, after, a)
- relation(i, after, b)
- relation(i, after, c)
- relation(j, after, c)
- relation(i, after, d)
- relation(j, after, d)
- relation(i, after, e)
- relation(j, after, e)
- relation(b, after, e)
- relation(i, after, f)
- relation(j, after, f)
- relation(b, after, f)
- relation(c, after, f)
- relation(i, after, g)
- relation(j, after, g)
- relation(b, after, g)
- relation(i, met by, j)
- relation(c, met by, a)
- relation(j, met by, b)
- relation(b, met by, d)
- relation(c, met by, e)
- relation(d, met by, f)
- relation(g, met by, f)
- relation(c, met by, g)
- relation(i, met by, h)
- relation(d, overlapped by, a)
- relation(b, overlapped by, c)
- relation(c, overlapped by, d)
- relation(d, overlapped by, e)
- relation(a, started by, f)
- relation(e, started by, f)
- relation(d, started by, g)
- relation(h, contains, a)
- relation(h, contains, b)
- relation(h, contains, c)
- relation(h, contains, d)
- relation(h, contains, e)
- relation(h, contains, f)
- relation(h, contains, g)
- relation(h, finished by, j)
- relation(a, finished by, g)
- relation(e, finished by, g)

### md:count(\[\[a, before, b\], \[a, before, i\], \[a, before, j\], \[a, during, h\], \[a, equals, a\], \[a, equals, e\], \[a, finished by, g\], \[a, meets, c\], \[a, overlaps, d\], \[a, started by, f\], \[b, after, a\], \[b, after, e\], \[b, after, f\], \[b, after, g\], \[b, before, i\], \[b, during, h\], \[b, equals, b\], \[b, meets, j\], \[b, met by, d\], \[b, overlapped by, c\], \[c, after, f\], \[c, before, i\], \[c, before, j\], \[c, during, h\], \[c, equals, c\], \[c, met by, a\], \[c, met by, e\], \[c, met by, g\], \[c, overlapped by, d\], \[c, overlaps, b\], \[d, before, i\], \[d, before, j\], \[d, during, h\], \[d, equals, d\], \[d, meets, b\], \[d, met by, f\], \[d, overlapped by, a\], \[d, overlapped by, e\], \[d, overlaps, c\], \[d, started by, g\], \[e, before, b\], \[e, before, i\], \[e, before, j\], \[e, during, h\], \[e, equals, a\], \[e, equals, e\], \[e, finished by, g\], \[e, meets, c\], \[e, overlaps, d\], \[e, started by, f\], \[f, before, b\], \[f, before, c\], \[f, before, i\], \[f, before, j\], \[f, during, h\], \[f, equals, f\], \[f, meets, d\], \[f, meets, g\], \[f, starts, a\], \[f, starts, e\], \[g, before, b\], \[g, before, i\], \[g, before, j\], \[g, during, h\], \[g, equals, g\], \[g, finishes, a\], \[g, finishes, e\], \[g, meets, c\], \[g, met by, f\], \[g, starts, d\], \[h, contains, a\], \[h, contains, b\], \[h, contains, c\], \[h, contains, d\], \[h, contains, e\], \[h, contains, f\], \[h, contains, g\], \[h, equals, h\], \[h, finished by, j\], \[h, meets, i\], \[i, after, a\], \[i, after, b\], \[i, after, c\], \[i, after, d\], \[i, after, e\], \[i, after, f\], \[i, after, g\], \[i, equals, i\], \[i, met by, h\], \[i, met by, j\], \[j, after, a\], \[j, after, c\], \[j, after, d\], \[j, after, e\], \[j, after, f\], \[j, after, g\], \[j, equals, j\], \[j, finishes, h\], \[j, meets, i\], \[j, met by, b\]\], ?F)

- md:count(\[\[a, before, b\], \[a, before, i\], \[a, before, j\], \[a, during, h\], \[a, equals, a\], \[a, equals, e\], \[a, finished by, g\], \[a, meets, c\], \[a, overlaps, d\], \[a, started by, f\], \[b, after, a\], \[b, after, e\], \[b, after, f\], \[b, after, g\], \[b, before, i\], \[b, during, h\], \[b, equals, b\], \[b, meets, j\], \[b, met by, d\], \[b, overlapped by, c\], \[c, after, f\], \[c, before, i\], \[c, before, j\], \[c, during, h\], \[c, equals, c\], \[c, met by, a\], \[c, met by, e\], \[c, met by, g\], \[c, overlapped by, d\], \[c, overlaps, b\], \[d, before, i\], \[d, before, j\], \[d, during, h\], \[d, equals, d\], \[d, meets, b\], \[d, met by, f\], \[d, overlapped by, a\], \[d, overlapped by, e\], \[d, overlaps, c\], \[d, started by, g\], \[e, before, b\], \[e, before, i\], \[e, before, j\], \[e, during, h\], \[e, equals, a\], \[e, equals, e\], \[e, finished by, g\], \[e, meets, c\], \[e, overlaps, d\], \[e, started by, f\], \[f, before, b\], \[f, before, c\], \[f, before, i\], \[f, before, j\], \[f, during, h\], \[f, equals, f\], \[f, meets, d\], \[f, meets, g\], \[f, starts, a\], \[f, starts, e\], \[g, before, b\], \[g, before, i\], \[g, before, j\], \[g, during, h\], \[g, equals, g\], \[g, finishes, a\], \[g, finishes, e\], \[g, meets, c\], \[g, met by, f\], \[g, starts, d\], \[h, contains, a\], \[h, contains, b\], \[h, contains, c\], \[h, contains, d\], \[h, contains, e\], \[h, contains, f\], \[h, contains, g\], \[h, equals, h\], \[h, finished by, j\], \[h, meets, i\], \[i, after, a\], \[i, after, b\], \[i, after, c\], \[i, after, d\], \[i, after, e\], \[i, after, f\], \[i, after, g\], \[i, equals, i\], \[i, met by, h\], \[i, met by, j\], \[j, after, a\], \[j, after, c\], \[j, after, d\], \[j, after, e\], \[j, after, f\], \[j, after, g\], \[j, equals, j\], \[j, finishes, h\], \[j, meets, i\], \[j, met by, b\]\], 100)

### slot(?G, ?H, ?I)

- slot(i, 960, 1080)
- slot(j, 900, 960)
- slot(a, 600, 720)
- slot(b, 780, 900)
- slot(c, 720, 840)
- slot(d, 660, 780)
- slot(e, 600, 720)
- slot(f, 600, 660)
- slot(g, 660, 720)
- slot(h, 540, 960)

### slot(?J, 960, 1080)

- slot(i, 960, 1080)

### slot(?J, 900, 960)

- slot(j, 900, 960)

### slot(?J, 600, 720)

- slot(a, 600, 720)
- slot(e, 600, 720)

### slot(?J, 780, 900)

- slot(b, 780, 900)

### slot(?J, 720, 840)

- slot(c, 720, 840)

### slot(?J, 660, 780)

- slot(d, 660, 780)

### slot(?J, 600, 660)

- slot(f, 600, 660)

### slot(?J, 660, 720)

- slot(g, 660, 720)

### slot(?J, 540, 960)

- slot(h, 540, 960)

### first(?K, ?L, ?M)

- first(a, before, i)
- first(a, before, j)
- first(a, before, b)
- first(b, before, i)
- first(c, before, i)
- first(c, before, j)
- first(d, before, i)
- first(d, before, j)
- first(e, before, i)
- first(e, before, j)
- first(e, before, b)
- first(f, before, i)
- first(f, before, j)
- first(f, before, b)
- first(f, before, c)
- first(g, before, i)
- first(g, before, j)
- first(g, before, b)
- first(j, meets, i)
- first(a, meets, c)
- first(b, meets, j)
- first(d, meets, b)
- first(e, meets, c)
- first(f, meets, d)
- first(f, meets, g)
- first(g, meets, c)
- first(h, meets, i)
- first(a, overlaps, d)
- first(c, overlaps, b)
- first(d, overlaps, c)
- first(e, overlaps, d)
- first(f, starts, a)
- first(f, starts, e)
- first(g, starts, d)
- first(a, during, h)
- first(b, during, h)
- first(c, during, h)
- first(d, during, h)
- first(e, during, h)
- first(f, during, h)
- first(g, during, h)
- first(j, finishes, h)
- first(g, finishes, a)
- first(g, finishes, e)

### slot(?N, 1080, ?O)

No answers.

### slot(?N, 960, ?O)

- slot(i, 960, 1080)

### slot(?N, 720, ?O)

- slot(c, 720, 840)

### slot(?N, 900, ?O)

- slot(j, 900, 960)

### slot(?N, 840, ?O)

No answers.

### slot(?N, 780, ?O)

- slot(b, 780, 900)

### slot(?N, 660, ?O)

- slot(d, 660, 780)
- slot(g, 660, 720)

### slot(?P, 600, ?Q)

- slot(a, 600, 720)
- slot(e, 600, 720)
- slot(f, 600, 660)

### slot(?P, 540, ?Q)

- slot(h, 540, 960)

### slot(?R, ?S, 1080)

- slot(i, 960, 1080)

### slot(?R, ?S, 960)

- slot(j, 900, 960)
- slot(h, 540, 960)

### slot(?R, ?S, 720)

- slot(a, 600, 720)
- slot(e, 600, 720)
- slot(g, 660, 720)

### slot(?R, ?S, 900)

- slot(b, 780, 900)

### slot(?R, ?S, 840)

- slot(c, 720, 840)

### slot(?R, ?S, 780)

- slot(d, 660, 780)

### slot(?R, ?S, 660)

- slot(f, 600, 660)

### question 2(?T, ?U)

- question 2(equals, d)
- question 2(before, i)
- question 2(before, j)
- question 2(meets, b)
- question 2(overlaps, c)
- question 2(during, h)
- question 2(met by, f)
- question 2(overlapped by, a)
- question 2(overlapped by, e)
- question 2(started by, g)

### relation(d, ?V, ?W)

- relation(d, equals, d)
- relation(d, before, i)
- relation(d, before, j)
- relation(d, meets, b)
- relation(d, overlaps, c)
- relation(d, during, h)
- relation(d, met by, f)
- relation(d, overlapped by, a)
- relation(d, overlapped by, e)
- relation(d, started by, g)

### question 3(?X, ?Y)

- question 3(equals, i)
- question 3(after, a)
- question 3(after, b)
- question 3(after, c)
- question 3(after, d)
- question 3(after, e)
- question 3(after, f)
- question 3(after, g)
- question 3(met by, j)
- question 3(met by, h)

### relation(i, ?Z, ?A1)

- relation(i, equals, i)
- relation(i, after, a)
- relation(i, after, b)
- relation(i, after, c)
- relation(i, after, d)
- relation(i, after, e)
- relation(i, after, f)
- relation(i, after, g)
- relation(i, met by, j)
- relation(i, met by, h)

### check 1 holds(?B1, ?C1, ?D1)

- check 1 holds(i, equals, i)
- check 1 holds(j, equals, j)
- check 1 holds(a, equals, a)
- check 1 holds(a, equals, e)
- check 1 holds(b, equals, b)
- check 1 holds(c, equals, c)
- check 1 holds(d, equals, d)
- check 1 holds(e, equals, a)
- check 1 holds(e, equals, e)
- check 1 holds(f, equals, f)
- check 1 holds(g, equals, g)
- check 1 holds(h, equals, h)
- check 1 holds(a, before, i)
- check 1 holds(a, before, j)
- check 1 holds(a, before, b)
- check 1 holds(b, before, i)
- check 1 holds(c, before, i)
- check 1 holds(c, before, j)
- check 1 holds(d, before, i)
- check 1 holds(d, before, j)
- check 1 holds(e, before, i)
- check 1 holds(e, before, j)
- check 1 holds(e, before, b)
- check 1 holds(f, before, i)
- check 1 holds(f, before, j)
- check 1 holds(f, before, b)
- check 1 holds(f, before, c)
- check 1 holds(g, before, i)
- check 1 holds(g, before, j)
- check 1 holds(g, before, b)
- check 1 holds(j, meets, i)
- check 1 holds(a, meets, c)
- check 1 holds(b, meets, j)
- check 1 holds(d, meets, b)
- check 1 holds(e, meets, c)
- check 1 holds(f, meets, d)
- check 1 holds(f, meets, g)
- check 1 holds(g, meets, c)
- check 1 holds(h, meets, i)
- check 1 holds(a, overlaps, d)
- check 1 holds(c, overlaps, b)
- check 1 holds(d, overlaps, c)
- check 1 holds(e, overlaps, d)
- check 1 holds(f, starts, a)
- check 1 holds(f, starts, e)
- check 1 holds(g, starts, d)
- check 1 holds(a, during, h)
- check 1 holds(b, during, h)
- check 1 holds(c, during, h)
- check 1 holds(d, during, h)
- check 1 holds(e, during, h)
- check 1 holds(f, during, h)
- check 1 holds(g, during, h)
- check 1 holds(j, finishes, h)
- check 1 holds(g, finishes, a)
- check 1 holds(g, finishes, e)
- check 1 holds(i, after, a)
- check 1 holds(j, after, a)
- check 1 holds(b, after, a)
- check 1 holds(i, after, b)
- check 1 holds(i, after, c)
- check 1 holds(j, after, c)
- check 1 holds(i, after, d)
- check 1 holds(j, after, d)
- check 1 holds(i, after, e)
- check 1 holds(j, after, e)
- check 1 holds(b, after, e)
- check 1 holds(i, after, f)
- check 1 holds(j, after, f)
- check 1 holds(b, after, f)
- check 1 holds(c, after, f)
- check 1 holds(i, after, g)
- check 1 holds(j, after, g)
- check 1 holds(b, after, g)
- check 1 holds(i, met by, j)
- check 1 holds(c, met by, a)
- check 1 holds(j, met by, b)
- check 1 holds(b, met by, d)
- check 1 holds(c, met by, e)
- check 1 holds(d, met by, f)
- check 1 holds(g, met by, f)
- check 1 holds(c, met by, g)
- check 1 holds(i, met by, h)
- check 1 holds(d, overlapped by, a)
- check 1 holds(b, overlapped by, c)
- check 1 holds(c, overlapped by, d)
- check 1 holds(d, overlapped by, e)
- check 1 holds(a, started by, f)
- check 1 holds(e, started by, f)
- check 1 holds(d, started by, g)
- check 1 holds(h, contains, a)
- check 1 holds(h, contains, b)
- check 1 holds(h, contains, c)
- check 1 holds(h, contains, d)
- check 1 holds(h, contains, e)
- check 1 holds(h, contains, f)
- check 1 holds(h, contains, g)
- check 1 holds(h, finished by, j)
- check 1 holds(a, finished by, g)
- check 1 holds(e, finished by, g)

### relation(i, ?E1, i)

- relation(i, equals, i)

### md:count(\[equals\], ?F1)

- md:count(\[equals\], 1)

### relation(j, ?E1, j)

- relation(j, equals, j)

### relation(a, ?E1, a)

- relation(a, equals, a)

### relation(a, ?E1, e)

- relation(a, equals, e)

### relation(b, ?E1, b)

- relation(b, equals, b)

### relation(c, ?E1, c)

- relation(c, equals, c)

### relation(d, ?E1, d)

- relation(d, equals, d)

### relation(e, ?E1, a)

- relation(e, equals, a)

### relation(e, ?E1, e)

- relation(e, equals, e)

### relation(f, ?E1, f)

- relation(f, equals, f)

### relation(g, ?E1, g)

- relation(g, equals, g)

### relation(h, ?E1, h)

- relation(h, equals, h)

### relation(a, ?E1, i)

- relation(a, before, i)

### md:count(\[before\], ?F1)

- md:count(\[before\], 1)

### relation(a, ?E1, j)

- relation(a, before, j)

### relation(a, ?E1, b)

- relation(a, before, b)

### relation(b, ?E1, i)

- relation(b, before, i)

### relation(c, ?E1, i)

- relation(c, before, i)

### relation(c, ?E1, j)

- relation(c, before, j)

### relation(d, ?E1, i)

- relation(d, before, i)

### relation(d, ?E1, j)

- relation(d, before, j)

### relation(e, ?E1, i)

- relation(e, before, i)

### relation(e, ?E1, j)

- relation(e, before, j)

### relation(e, ?E1, b)

- relation(e, before, b)

### relation(f, ?E1, i)

- relation(f, before, i)

### relation(f, ?E1, j)

- relation(f, before, j)

### relation(f, ?E1, b)

- relation(f, before, b)

### relation(f, ?E1, c)

- relation(f, before, c)

### relation(g, ?E1, i)

- relation(g, before, i)

### relation(g, ?E1, j)

- relation(g, before, j)

### relation(g, ?E1, b)

- relation(g, before, b)

### relation(j, ?E1, i)

- relation(j, meets, i)

### md:count(\[meets\], ?F1)

- md:count(\[meets\], 1)

### relation(a, ?E1, c)

- relation(a, meets, c)

### relation(b, ?E1, j)

- relation(b, meets, j)

### relation(d, ?E1, b)

- relation(d, meets, b)

### relation(e, ?E1, c)

- relation(e, meets, c)

### relation(f, ?E1, d)

- relation(f, meets, d)

### relation(f, ?E1, g)

- relation(f, meets, g)

### relation(g, ?E1, c)

- relation(g, meets, c)

### relation(h, ?E1, i)

- relation(h, meets, i)

### relation(a, ?E1, d)

- relation(a, overlaps, d)

### md:count(\[overlaps\], ?F1)

- md:count(\[overlaps\], 1)

### relation(c, ?E1, b)

- relation(c, overlaps, b)

### relation(d, ?E1, c)

- relation(d, overlaps, c)

### relation(e, ?E1, d)

- relation(e, overlaps, d)

### relation(f, ?E1, a)

- relation(f, starts, a)

### md:count(\[starts\], ?F1)

- md:count(\[starts\], 1)

### relation(f, ?E1, e)

- relation(f, starts, e)

### relation(g, ?E1, d)

- relation(g, starts, d)

### relation(a, ?E1, h)

- relation(a, during, h)

### md:count(\[during\], ?F1)

- md:count(\[during\], 1)

### relation(b, ?E1, h)

- relation(b, during, h)

### relation(c, ?E1, h)

- relation(c, during, h)

### relation(d, ?E1, h)

- relation(d, during, h)

### relation(e, ?E1, h)

- relation(e, during, h)

### relation(f, ?E1, h)

- relation(f, during, h)

### relation(g, ?E1, h)

- relation(g, during, h)

### relation(j, ?E1, h)

- relation(j, finishes, h)

### md:count(\[finishes\], ?F1)

- md:count(\[finishes\], 1)

### relation(g, ?E1, a)

- relation(g, finishes, a)

### relation(g, ?E1, e)

- relation(g, finishes, e)

### relation(i, ?E1, a)

- relation(i, after, a)

### md:count(\[after\], ?F1)

- md:count(\[after\], 1)

### relation(j, ?E1, a)

- relation(j, after, a)

### relation(b, ?E1, a)

- relation(b, after, a)

### relation(i, ?E1, b)

- relation(i, after, b)

### relation(i, ?E1, c)

- relation(i, after, c)

### relation(j, ?E1, c)

- relation(j, after, c)

### relation(i, ?E1, d)

- relation(i, after, d)

### relation(j, ?E1, d)

- relation(j, after, d)

### relation(i, ?E1, e)

- relation(i, after, e)

### relation(j, ?E1, e)

- relation(j, after, e)

### relation(b, ?E1, e)

- relation(b, after, e)

### relation(i, ?E1, f)

- relation(i, after, f)

### relation(j, ?E1, f)

- relation(j, after, f)

### relation(b, ?E1, f)

- relation(b, after, f)

### relation(c, ?E1, f)

- relation(c, after, f)

### relation(i, ?E1, g)

- relation(i, after, g)

### relation(j, ?E1, g)

- relation(j, after, g)

### relation(b, ?E1, g)

- relation(b, after, g)

### relation(i, ?E1, j)

- relation(i, met by, j)

### md:count(\[met by\], ?F1)

- md:count(\[met by\], 1)

### relation(c, ?E1, a)

- relation(c, met by, a)

### relation(j, ?E1, b)

- relation(j, met by, b)

### relation(b, ?E1, d)

- relation(b, met by, d)

### relation(c, ?E1, e)

- relation(c, met by, e)

### relation(d, ?E1, f)

- relation(d, met by, f)

### relation(g, ?E1, f)

- relation(g, met by, f)

### relation(c, ?E1, g)

- relation(c, met by, g)

### relation(i, ?E1, h)

- relation(i, met by, h)

### relation(d, ?E1, a)

- relation(d, overlapped by, a)

### md:count(\[overlapped by\], ?F1)

- md:count(\[overlapped by\], 1)

### relation(b, ?E1, c)

- relation(b, overlapped by, c)

### relation(c, ?E1, d)

- relation(c, overlapped by, d)

### relation(d, ?E1, e)

- relation(d, overlapped by, e)

### relation(a, ?E1, f)

- relation(a, started by, f)

### md:count(\[started by\], ?F1)

- md:count(\[started by\], 1)

### relation(e, ?E1, f)

- relation(e, started by, f)

### relation(d, ?E1, g)

- relation(d, started by, g)

### relation(h, ?E1, a)

- relation(h, contains, a)

### md:count(\[contains\], ?F1)

- md:count(\[contains\], 1)

### relation(h, ?E1, b)

- relation(h, contains, b)

### relation(h, ?E1, c)

- relation(h, contains, c)

### relation(h, ?E1, d)

- relation(h, contains, d)

### relation(h, ?E1, e)

- relation(h, contains, e)

### relation(h, ?E1, f)

- relation(h, contains, f)

### relation(h, ?E1, g)

- relation(h, contains, g)

### relation(h, ?E1, j)

- relation(h, finished by, j)

### md:count(\[finished by\], ?F1)

- md:count(\[finished by\], 1)

### relation(a, ?E1, g)

- relation(a, finished by, g)

### relation(e, ?E1, g)

- relation(e, finished by, g)

### check 1 fails(?G1, ?H1, ?I1)

No answers.

### check 1 holds(i, equals, i)

Yes.

### check 1 holds(j, equals, j)

Yes.

### check 1 holds(a, equals, a)

Yes.

### check 1 holds(a, equals, e)

Yes.

### check 1 holds(b, equals, b)

Yes.

### check 1 holds(c, equals, c)

Yes.

### check 1 holds(d, equals, d)

Yes.

### check 1 holds(e, equals, a)

Yes.

### check 1 holds(e, equals, e)

Yes.

### check 1 holds(f, equals, f)

Yes.

### check 1 holds(g, equals, g)

Yes.

### check 1 holds(h, equals, h)

Yes.

### check 1 holds(a, before, i)

Yes.

### check 1 holds(a, before, j)

Yes.

### check 1 holds(a, before, b)

Yes.

### check 1 holds(b, before, i)

Yes.

### check 1 holds(c, before, i)

Yes.

### check 1 holds(c, before, j)

Yes.

### check 1 holds(d, before, i)

Yes.

### check 1 holds(d, before, j)

Yes.

### check 1 holds(e, before, i)

Yes.

### check 1 holds(e, before, j)

Yes.

### check 1 holds(e, before, b)

Yes.

### check 1 holds(f, before, i)

Yes.

### check 1 holds(f, before, j)

Yes.

### check 1 holds(f, before, b)

Yes.

### check 1 holds(f, before, c)

Yes.

### check 1 holds(g, before, i)

Yes.

### check 1 holds(g, before, j)

Yes.

### check 1 holds(g, before, b)

Yes.

### check 1 holds(j, meets, i)

Yes.

### check 1 holds(a, meets, c)

Yes.

### check 1 holds(b, meets, j)

Yes.

### check 1 holds(d, meets, b)

Yes.

### check 1 holds(e, meets, c)

Yes.

### check 1 holds(f, meets, d)

Yes.

### check 1 holds(f, meets, g)

Yes.

### check 1 holds(g, meets, c)

Yes.

### check 1 holds(h, meets, i)

Yes.

### check 1 holds(a, overlaps, d)

Yes.

### check 1 holds(c, overlaps, b)

Yes.

### check 1 holds(d, overlaps, c)

Yes.

### check 1 holds(e, overlaps, d)

Yes.

### check 1 holds(f, starts, a)

Yes.

### check 1 holds(f, starts, e)

Yes.

### check 1 holds(g, starts, d)

Yes.

### check 1 holds(a, during, h)

Yes.

### check 1 holds(b, during, h)

Yes.

### check 1 holds(c, during, h)

Yes.

### check 1 holds(d, during, h)

Yes.

### check 1 holds(e, during, h)

Yes.

### check 1 holds(f, during, h)

Yes.

### check 1 holds(g, during, h)

Yes.

### check 1 holds(j, finishes, h)

Yes.

### check 1 holds(g, finishes, a)

Yes.

### check 1 holds(g, finishes, e)

Yes.

### check 1 holds(i, after, a)

Yes.

### check 1 holds(j, after, a)

Yes.

### check 1 holds(b, after, a)

Yes.

### check 1 holds(i, after, b)

Yes.

### check 1 holds(i, after, c)

Yes.

### check 1 holds(j, after, c)

Yes.

### check 1 holds(i, after, d)

Yes.

### check 1 holds(j, after, d)

Yes.

### check 1 holds(i, after, e)

Yes.

### check 1 holds(j, after, e)

Yes.

### check 1 holds(b, after, e)

Yes.

### check 1 holds(i, after, f)

Yes.

### check 1 holds(j, after, f)

Yes.

### check 1 holds(b, after, f)

Yes.

### check 1 holds(c, after, f)

Yes.

### check 1 holds(i, after, g)

Yes.

### check 1 holds(j, after, g)

Yes.

### check 1 holds(b, after, g)

Yes.

### check 1 holds(i, met by, j)

Yes.

### check 1 holds(c, met by, a)

Yes.

### check 1 holds(j, met by, b)

Yes.

### check 1 holds(b, met by, d)

Yes.

### check 1 holds(c, met by, e)

Yes.

### check 1 holds(d, met by, f)

Yes.

### check 1 holds(g, met by, f)

Yes.

### check 1 holds(c, met by, g)

Yes.

### check 1 holds(i, met by, h)

Yes.

### check 1 holds(d, overlapped by, a)

Yes.

### check 1 holds(b, overlapped by, c)

Yes.

### check 1 holds(c, overlapped by, d)

Yes.

### check 1 holds(d, overlapped by, e)

Yes.

### check 1 holds(a, started by, f)

Yes.

### check 1 holds(e, started by, f)

Yes.

### check 1 holds(d, started by, g)

Yes.

### check 1 holds(h, contains, a)

Yes.

### check 1 holds(h, contains, b)

Yes.

### check 1 holds(h, contains, c)

Yes.

### check 1 holds(h, contains, d)

Yes.

### check 1 holds(h, contains, e)

Yes.

### check 1 holds(h, contains, f)

Yes.

### check 1 holds(h, contains, g)

Yes.

### check 1 holds(h, finished by, j)

Yes.

### check 1 holds(a, finished by, g)

Yes.

### check 1 holds(e, finished by, g)

Yes.

### check 2 holds(?J1)

- check 2 holds(100)

### md:count(\[\[a, 600, 720\], \[b, 780, 900\], \[c, 720, 840\], \[d, 660, 780\], \[e, 600, 720\], \[f, 600, 660\], \[g, 660, 720\], \[h, 540, 960\], \[i, 960, 1080\], \[j, 900, 960\]\], ?K1)

- md:count(\[\[a, 600, 720\], \[b, 780, 900\], \[c, 720, 840\], \[d, 660, 780\], \[e, 600, 720\], \[f, 600, 660\], \[g, 660, 720\], \[h, 540, 960\], \[i, 960, 1080\], \[j, 900, 960\]\], 10)

### check 2 fails(?L1)

No answers.

### check 2 holds(100)

Yes.

### answers(100)

Yes.

### relation(a, meets, c)

Yes.

### relation(a, equals, e)

Yes.

### relation(f, starts, a)

Yes.

### relation(g, finishes, a)

Yes.

### relation(h, contains, b)

Yes.

### relation(d, overlaps, c)

Yes.

### relation(a, before, i)

Yes.
