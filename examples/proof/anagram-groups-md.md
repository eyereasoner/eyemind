# Proof in Logic Markdown

## Answers

### group(?key, ?words)

- group(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- group(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- group(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- group(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

## Check results

### group(?key, ?words)

- [x] group(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- [x] group(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- [x] group(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- [x] group(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

### key(?word, ?key)

- [x] key(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])
- [x] key(\[s, i, l, e, n, t\], \[e, i, l, n, s, t\])
- [x] key(\[e, n, l, i, s, t\], \[e, i, l, n, s, t\])
- [x] key(\[s, t, o, n, e\], \[e, n, o, s, t\])
- [x] key(\[t, o, n, e, s\], \[e, n, o, s, t\])
- [x] key(\[n, o, t, e, s\], \[e, n, o, s, t\])
- [x] key(\[o, n, s, e, t\], \[e, n, o, s, t\])
- [x] key(\[a, p, p, l, e\], \[a, e, l, p, p\])
- [x] key(\[b, e, l, o, w\], \[b, e, l, o, w\])
- [x] key(\[e, l, b, o, w\], \[b, e, l, o, w\])
- [x] key(\[b, o, w, e, l\], \[b, e, l, o, w\])
- [x] key(\[n, i, g, h, t\], \[g, h, i, n, t\])
- [x] key(\[t, h, i, n, g\], \[g, h, i, n, t\])
- [x] key(\[t, a, b, l, e\], \[a, b, e, l, t\])

## Steps

### question 1(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Clause 20, line 55:

?key = \[e, i, l, n, s, t\], ?words = \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\]

- group(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

### group(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Clause 19, line 47:

?any = \[l, i, s, t, e, n\], ?key = \[e, i, l, n, s, t\], ?word = ?A, `List0` = \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\], ?words = \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\], `Length0` = 3

- key(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])
- every ?A for key(?A, \[e, i, l, n, s, t\]): \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\]
- \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\] = list(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- 3 = length(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- 3 \> 1

### key(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])

Clause 18, line 42:

?word = \[l, i, s, t, e, n\], ?letter = ?B, ?after = ?C, `List0` = \[e, i, l, n, s, t\], ?key = \[e, i, l, n, s, t\]

- word(\[l, i, s, t, e, n\])
- every ?B for letter(\[l, i, s, t, e, n\], ?C, ?B): \[e, i, l, n, s, t\]
- \[e, i, l, n, s, t\] = list(\[e, i, l, n, s, t\])

### question 1(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Clause 20, line 55:

?key = \[e, n, o, s, t\], ?words = \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\]

- group(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

### group(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Clause 19, line 47:

?any = \[s, t, o, n, e\], ?key = \[e, n, o, s, t\], ?word = ?A, `List0` = \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\], ?words = \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\], `Length0` = 4

- key(\[s, t, o, n, e\], \[e, n, o, s, t\])
- every ?A for key(?A, \[e, n, o, s, t\]): \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\]
- \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\] = list(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- 4 = length(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- 4 \> 1

### key(\[s, t, o, n, e\], \[e, n, o, s, t\])

Clause 18, line 42:

?word = \[s, t, o, n, e\], ?letter = ?B, ?after = ?C, `List0` = \[e, n, o, s, t\], ?key = \[e, n, o, s, t\]

- word(\[s, t, o, n, e\])
- every ?B for letter(\[s, t, o, n, e\], ?C, ?B): \[e, n, o, s, t\]
- \[e, n, o, s, t\] = list(\[e, n, o, s, t\])

### question 1(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

Clause 20, line 55:

?key = \[b, e, l, o, w\], ?words = \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\]

- group(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

### group(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

Clause 19, line 47:

?any = \[b, e, l, o, w\], ?key = \[b, e, l, o, w\], ?word = ?A, `List0` = \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\], ?words = \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\], `Length0` = 3

- key(\[b, e, l, o, w\], \[b, e, l, o, w\])
- every ?A for key(?A, \[b, e, l, o, w\]): \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\]
- \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\] = list(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- 3 = length(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- 3 \> 1

### key(\[b, e, l, o, w\], \[b, e, l, o, w\])

Clause 18, line 42:

?word = \[b, e, l, o, w\], ?letter = ?B, ?after = ?C, `List0` = \[b, e, l, o, w\], ?key = \[b, e, l, o, w\]

- word(\[b, e, l, o, w\])
- every ?B for letter(\[b, e, l, o, w\], ?C, ?B): \[b, e, l, o, w\]
- \[b, e, l, o, w\] = list(\[b, e, l, o, w\])

### question 1(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

Clause 20, line 55:

?key = \[g, h, i, n, t\], ?words = \[\[n, i, g, h, t\], \[t, h, i, n, g\]\]

- group(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

### group(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

Clause 19, line 47:

?any = \[n, i, g, h, t\], ?key = \[g, h, i, n, t\], ?word = ?A, `List0` = \[\[n, i, g, h, t\], \[t, h, i, n, g\]\], ?words = \[\[n, i, g, h, t\], \[t, h, i, n, g\]\], `Length0` = 2

- key(\[n, i, g, h, t\], \[g, h, i, n, t\])
- every ?A for key(?A, \[g, h, i, n, t\]): \[\[n, i, g, h, t\], \[t, h, i, n, g\]\]
- \[\[n, i, g, h, t\], \[t, h, i, n, g\]\] = list(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\])
- 2 = length(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\])
- 2 \> 1

### key(\[n, i, g, h, t\], \[g, h, i, n, t\])

Clause 18, line 42:

?word = \[n, i, g, h, t\], ?letter = ?B, ?after = ?C, `List0` = \[g, h, i, n, t\], ?key = \[g, h, i, n, t\]

- word(\[n, i, g, h, t\])
- every ?B for letter(\[n, i, g, h, t\], ?C, ?B): \[g, h, i, n, t\]
- \[g, h, i, n, t\] = list(\[g, h, i, n, t\])

### key(\[s, i, l, e, n, t\], \[e, i, l, n, s, t\])

Clause 18, line 42:

?word = \[s, i, l, e, n, t\], ?letter = ?B, ?after = ?C, `List0` = \[e, i, l, n, s, t\], ?key = \[e, i, l, n, s, t\]

- word(\[s, i, l, e, n, t\])
- every ?B for letter(\[s, i, l, e, n, t\], ?C, ?B): \[e, i, l, n, s, t\]
- \[e, i, l, n, s, t\] = list(\[e, i, l, n, s, t\])

### key(\[e, n, l, i, s, t\], \[e, i, l, n, s, t\])

Clause 18, line 42:

?word = \[e, n, l, i, s, t\], ?letter = ?B, ?after = ?C, `List0` = \[e, i, l, n, s, t\], ?key = \[e, i, l, n, s, t\]

- word(\[e, n, l, i, s, t\])
- every ?B for letter(\[e, n, l, i, s, t\], ?C, ?B): \[e, i, l, n, s, t\]
- \[e, i, l, n, s, t\] = list(\[e, i, l, n, s, t\])

### key(\[t, o, n, e, s\], \[e, n, o, s, t\])

Clause 18, line 42:

?word = \[t, o, n, e, s\], ?letter = ?B, ?after = ?C, `List0` = \[e, n, o, s, t\], ?key = \[e, n, o, s, t\]

- word(\[t, o, n, e, s\])
- every ?B for letter(\[t, o, n, e, s\], ?C, ?B): \[e, n, o, s, t\]
- \[e, n, o, s, t\] = list(\[e, n, o, s, t\])

### key(\[n, o, t, e, s\], \[e, n, o, s, t\])

Clause 18, line 42:

?word = \[n, o, t, e, s\], ?letter = ?B, ?after = ?C, `List0` = \[e, n, o, s, t\], ?key = \[e, n, o, s, t\]

- word(\[n, o, t, e, s\])
- every ?B for letter(\[n, o, t, e, s\], ?C, ?B): \[e, n, o, s, t\]
- \[e, n, o, s, t\] = list(\[e, n, o, s, t\])

### key(\[o, n, s, e, t\], \[e, n, o, s, t\])

Clause 18, line 42:

?word = \[o, n, s, e, t\], ?letter = ?B, ?after = ?C, `List0` = \[e, n, o, s, t\], ?key = \[e, n, o, s, t\]

- word(\[o, n, s, e, t\])
- every ?B for letter(\[o, n, s, e, t\], ?C, ?B): \[e, n, o, s, t\]
- \[e, n, o, s, t\] = list(\[e, n, o, s, t\])

### key(\[a, p, p, l, e\], \[a, e, l, p, p\])

Clause 18, line 42:

?word = \[a, p, p, l, e\], ?letter = ?B, ?after = ?C, `List0` = \[a, e, l, p, p\], ?key = \[a, e, l, p, p\]

- word(\[a, p, p, l, e\])
- every ?B for letter(\[a, p, p, l, e\], ?C, ?B): \[a, e, l, p, p\]
- \[a, e, l, p, p\] = list(\[a, e, l, p, p\])

### key(\[e, l, b, o, w\], \[b, e, l, o, w\])

Clause 18, line 42:

?word = \[e, l, b, o, w\], ?letter = ?B, ?after = ?C, `List0` = \[b, e, l, o, w\], ?key = \[b, e, l, o, w\]

- word(\[e, l, b, o, w\])
- every ?B for letter(\[e, l, b, o, w\], ?C, ?B): \[b, e, l, o, w\]
- \[b, e, l, o, w\] = list(\[b, e, l, o, w\])

### key(\[b, o, w, e, l\], \[b, e, l, o, w\])

Clause 18, line 42:

?word = \[b, o, w, e, l\], ?letter = ?B, ?after = ?C, `List0` = \[b, e, l, o, w\], ?key = \[b, e, l, o, w\]

- word(\[b, o, w, e, l\])
- every ?B for letter(\[b, o, w, e, l\], ?C, ?B): \[b, e, l, o, w\]
- \[b, e, l, o, w\] = list(\[b, e, l, o, w\])

### key(\[t, h, i, n, g\], \[g, h, i, n, t\])

Clause 18, line 42:

?word = \[t, h, i, n, g\], ?letter = ?B, ?after = ?C, `List0` = \[g, h, i, n, t\], ?key = \[g, h, i, n, t\]

- word(\[t, h, i, n, g\])
- every ?B for letter(\[t, h, i, n, g\], ?C, ?B): \[g, h, i, n, t\]
- \[g, h, i, n, t\] = list(\[g, h, i, n, t\])

### key(\[t, a, b, l, e\], \[a, b, e, l, t\])

Clause 18, line 42:

?word = \[t, a, b, l, e\], ?letter = ?B, ?after = ?C, `List0` = \[a, b, e, l, t\], ?key = \[a, b, e, l, t\]

- word(\[t, a, b, l, e\])
- every ?B for letter(\[t, a, b, l, e\], ?C, ?B): \[a, b, e, l, t\]
- \[a, b, e, l, t\] = list(\[a, b, e, l, t\])

### letter(\[l, i, s, t, e, n\], 5, l)

Clause 17, line 37:

?word = \[l, i, s, t, e, n\], ?letter = l, ?letters = \[i, s, t, e, n\], ?after = 5

- rest(\[l, i, s, t, e, n\], \[l, i, s, t, e, n\])
- 5 = length(\[i, s, t, e, n\])

### rest(\[l, i, s, t, e, n\], \[l, i, s, t, e, n\])

Clause 15, line 27:

?word = \[l, i, s, t, e, n\]

- word(\[l, i, s, t, e, n\])

### letter(\[s, i, l, e, n, t\], 5, s)

Clause 17, line 37:

?word = \[s, i, l, e, n, t\], ?letter = s, ?letters = \[i, l, e, n, t\], ?after = 5

- rest(\[s, i, l, e, n, t\], \[s, i, l, e, n, t\])
- 5 = length(\[i, l, e, n, t\])

### rest(\[s, i, l, e, n, t\], \[s, i, l, e, n, t\])

Clause 15, line 27:

?word = \[s, i, l, e, n, t\]

- word(\[s, i, l, e, n, t\])

### letter(\[e, n, l, i, s, t\], 5, e)

Clause 17, line 37:

?word = \[e, n, l, i, s, t\], ?letter = e, ?letters = \[n, l, i, s, t\], ?after = 5

- rest(\[e, n, l, i, s, t\], \[e, n, l, i, s, t\])
- 5 = length(\[n, l, i, s, t\])

### rest(\[e, n, l, i, s, t\], \[e, n, l, i, s, t\])

Clause 15, line 27:

?word = \[e, n, l, i, s, t\]

- word(\[e, n, l, i, s, t\])

### letter(\[s, t, o, n, e\], 4, s)

Clause 17, line 37:

?word = \[s, t, o, n, e\], ?letter = s, ?letters = \[t, o, n, e\], ?after = 4

- rest(\[s, t, o, n, e\], \[s, t, o, n, e\])
- 4 = length(\[t, o, n, e\])

### rest(\[s, t, o, n, e\], \[s, t, o, n, e\])

Clause 15, line 27:

?word = \[s, t, o, n, e\]

- word(\[s, t, o, n, e\])

### letter(\[t, o, n, e, s\], 4, t)

Clause 17, line 37:

?word = \[t, o, n, e, s\], ?letter = t, ?letters = \[o, n, e, s\], ?after = 4

- rest(\[t, o, n, e, s\], \[t, o, n, e, s\])
- 4 = length(\[o, n, e, s\])

### rest(\[t, o, n, e, s\], \[t, o, n, e, s\])

Clause 15, line 27:

?word = \[t, o, n, e, s\]

- word(\[t, o, n, e, s\])

### letter(\[n, o, t, e, s\], 4, n)

Clause 17, line 37:

?word = \[n, o, t, e, s\], ?letter = n, ?letters = \[o, t, e, s\], ?after = 4

- rest(\[n, o, t, e, s\], \[n, o, t, e, s\])
- 4 = length(\[o, t, e, s\])

### rest(\[n, o, t, e, s\], \[n, o, t, e, s\])

Clause 15, line 27:

?word = \[n, o, t, e, s\]

- word(\[n, o, t, e, s\])

### letter(\[o, n, s, e, t\], 4, o)

Clause 17, line 37:

?word = \[o, n, s, e, t\], ?letter = o, ?letters = \[n, s, e, t\], ?after = 4

- rest(\[o, n, s, e, t\], \[o, n, s, e, t\])
- 4 = length(\[n, s, e, t\])

### rest(\[o, n, s, e, t\], \[o, n, s, e, t\])

Clause 15, line 27:

?word = \[o, n, s, e, t\]

- word(\[o, n, s, e, t\])

### letter(\[a, p, p, l, e\], 4, a)

Clause 17, line 37:

?word = \[a, p, p, l, e\], ?letter = a, ?letters = \[p, p, l, e\], ?after = 4

- rest(\[a, p, p, l, e\], \[a, p, p, l, e\])
- 4 = length(\[p, p, l, e\])

### rest(\[a, p, p, l, e\], \[a, p, p, l, e\])

Clause 15, line 27:

?word = \[a, p, p, l, e\]

- word(\[a, p, p, l, e\])

### letter(\[b, e, l, o, w\], 4, b)

Clause 17, line 37:

?word = \[b, e, l, o, w\], ?letter = b, ?letters = \[e, l, o, w\], ?after = 4

- rest(\[b, e, l, o, w\], \[b, e, l, o, w\])
- 4 = length(\[e, l, o, w\])

### rest(\[b, e, l, o, w\], \[b, e, l, o, w\])

Clause 15, line 27:

?word = \[b, e, l, o, w\]

- word(\[b, e, l, o, w\])

### letter(\[e, l, b, o, w\], 4, e)

Clause 17, line 37:

?word = \[e, l, b, o, w\], ?letter = e, ?letters = \[l, b, o, w\], ?after = 4

- rest(\[e, l, b, o, w\], \[e, l, b, o, w\])
- 4 = length(\[l, b, o, w\])

### rest(\[e, l, b, o, w\], \[e, l, b, o, w\])

Clause 15, line 27:

?word = \[e, l, b, o, w\]

- word(\[e, l, b, o, w\])

### letter(\[b, o, w, e, l\], 4, b)

Clause 17, line 37:

?word = \[b, o, w, e, l\], ?letter = b, ?letters = \[o, w, e, l\], ?after = 4

- rest(\[b, o, w, e, l\], \[b, o, w, e, l\])
- 4 = length(\[o, w, e, l\])

### rest(\[b, o, w, e, l\], \[b, o, w, e, l\])

Clause 15, line 27:

?word = \[b, o, w, e, l\]

- word(\[b, o, w, e, l\])

### letter(\[n, i, g, h, t\], 4, n)

Clause 17, line 37:

?word = \[n, i, g, h, t\], ?letter = n, ?letters = \[i, g, h, t\], ?after = 4

- rest(\[n, i, g, h, t\], \[n, i, g, h, t\])
- 4 = length(\[i, g, h, t\])

### rest(\[n, i, g, h, t\], \[n, i, g, h, t\])

Clause 15, line 27:

?word = \[n, i, g, h, t\]

- word(\[n, i, g, h, t\])

### letter(\[t, h, i, n, g\], 4, t)

Clause 17, line 37:

?word = \[t, h, i, n, g\], ?letter = t, ?letters = \[h, i, n, g\], ?after = 4

- rest(\[t, h, i, n, g\], \[t, h, i, n, g\])
- 4 = length(\[h, i, n, g\])

### rest(\[t, h, i, n, g\], \[t, h, i, n, g\])

Clause 15, line 27:

?word = \[t, h, i, n, g\]

- word(\[t, h, i, n, g\])

### letter(\[t, a, b, l, e\], 4, t)

Clause 17, line 37:

?word = \[t, a, b, l, e\], ?letter = t, ?letters = \[a, b, l, e\], ?after = 4

- rest(\[t, a, b, l, e\], \[t, a, b, l, e\])
- 4 = length(\[a, b, l, e\])

### rest(\[t, a, b, l, e\], \[t, a, b, l, e\])

Clause 15, line 27:

?word = \[t, a, b, l, e\]

- word(\[t, a, b, l, e\])

### letter(\[l, i, s, t, e, n\], 4, i)

Clause 17, line 37:

?word = \[l, i, s, t, e, n\], ?letter = i, ?letters = \[s, t, e, n\], ?after = 4

- rest(\[l, i, s, t, e, n\], \[i, s, t, e, n\])
- 4 = length(\[s, t, e, n\])

### rest(\[l, i, s, t, e, n\], \[i, s, t, e, n\])

Clause 16, line 31:

?word = \[l, i, s, t, e, n\], ?first = l, ?letters = \[i, s, t, e, n\]

- rest(\[l, i, s, t, e, n\], \[l, i, s, t, e, n\])

### letter(\[s, i, l, e, n, t\], 4, i)

Clause 17, line 37:

?word = \[s, i, l, e, n, t\], ?letter = i, ?letters = \[l, e, n, t\], ?after = 4

- rest(\[s, i, l, e, n, t\], \[i, l, e, n, t\])
- 4 = length(\[l, e, n, t\])

### rest(\[s, i, l, e, n, t\], \[i, l, e, n, t\])

Clause 16, line 31:

?word = \[s, i, l, e, n, t\], ?first = s, ?letters = \[i, l, e, n, t\]

- rest(\[s, i, l, e, n, t\], \[s, i, l, e, n, t\])

### letter(\[e, n, l, i, s, t\], 4, n)

Clause 17, line 37:

?word = \[e, n, l, i, s, t\], ?letter = n, ?letters = \[l, i, s, t\], ?after = 4

- rest(\[e, n, l, i, s, t\], \[n, l, i, s, t\])
- 4 = length(\[l, i, s, t\])

### rest(\[e, n, l, i, s, t\], \[n, l, i, s, t\])

Clause 16, line 31:

?word = \[e, n, l, i, s, t\], ?first = e, ?letters = \[n, l, i, s, t\]

- rest(\[e, n, l, i, s, t\], \[e, n, l, i, s, t\])

### letter(\[s, t, o, n, e\], 3, t)

Clause 17, line 37:

?word = \[s, t, o, n, e\], ?letter = t, ?letters = \[o, n, e\], ?after = 3

- rest(\[s, t, o, n, e\], \[t, o, n, e\])
- 3 = length(\[o, n, e\])

### rest(\[s, t, o, n, e\], \[t, o, n, e\])

Clause 16, line 31:

?word = \[s, t, o, n, e\], ?first = s, ?letters = \[t, o, n, e\]

- rest(\[s, t, o, n, e\], \[s, t, o, n, e\])

### letter(\[t, o, n, e, s\], 3, o)

Clause 17, line 37:

?word = \[t, o, n, e, s\], ?letter = o, ?letters = \[n, e, s\], ?after = 3

- rest(\[t, o, n, e, s\], \[o, n, e, s\])
- 3 = length(\[n, e, s\])

### rest(\[t, o, n, e, s\], \[o, n, e, s\])

Clause 16, line 31:

?word = \[t, o, n, e, s\], ?first = t, ?letters = \[o, n, e, s\]

- rest(\[t, o, n, e, s\], \[t, o, n, e, s\])

### letter(\[n, o, t, e, s\], 3, o)

Clause 17, line 37:

?word = \[n, o, t, e, s\], ?letter = o, ?letters = \[t, e, s\], ?after = 3

- rest(\[n, o, t, e, s\], \[o, t, e, s\])
- 3 = length(\[t, e, s\])

### rest(\[n, o, t, e, s\], \[o, t, e, s\])

Clause 16, line 31:

?word = \[n, o, t, e, s\], ?first = n, ?letters = \[o, t, e, s\]

- rest(\[n, o, t, e, s\], \[n, o, t, e, s\])

### letter(\[o, n, s, e, t\], 3, n)

Clause 17, line 37:

?word = \[o, n, s, e, t\], ?letter = n, ?letters = \[s, e, t\], ?after = 3

- rest(\[o, n, s, e, t\], \[n, s, e, t\])
- 3 = length(\[s, e, t\])

### rest(\[o, n, s, e, t\], \[n, s, e, t\])

Clause 16, line 31:

?word = \[o, n, s, e, t\], ?first = o, ?letters = \[n, s, e, t\]

- rest(\[o, n, s, e, t\], \[o, n, s, e, t\])

### letter(\[a, p, p, l, e\], 3, p)

Clause 17, line 37:

?word = \[a, p, p, l, e\], ?letter = p, ?letters = \[p, l, e\], ?after = 3

- rest(\[a, p, p, l, e\], \[p, p, l, e\])
- 3 = length(\[p, l, e\])

### rest(\[a, p, p, l, e\], \[p, p, l, e\])

Clause 16, line 31:

?word = \[a, p, p, l, e\], ?first = a, ?letters = \[p, p, l, e\]

- rest(\[a, p, p, l, e\], \[a, p, p, l, e\])

### letter(\[b, e, l, o, w\], 3, e)

Clause 17, line 37:

?word = \[b, e, l, o, w\], ?letter = e, ?letters = \[l, o, w\], ?after = 3

- rest(\[b, e, l, o, w\], \[e, l, o, w\])
- 3 = length(\[l, o, w\])

### rest(\[b, e, l, o, w\], \[e, l, o, w\])

Clause 16, line 31:

?word = \[b, e, l, o, w\], ?first = b, ?letters = \[e, l, o, w\]

- rest(\[b, e, l, o, w\], \[b, e, l, o, w\])

### letter(\[e, l, b, o, w\], 3, l)

Clause 17, line 37:

?word = \[e, l, b, o, w\], ?letter = l, ?letters = \[b, o, w\], ?after = 3

- rest(\[e, l, b, o, w\], \[l, b, o, w\])
- 3 = length(\[b, o, w\])

### rest(\[e, l, b, o, w\], \[l, b, o, w\])

Clause 16, line 31:

?word = \[e, l, b, o, w\], ?first = e, ?letters = \[l, b, o, w\]

- rest(\[e, l, b, o, w\], \[e, l, b, o, w\])

### letter(\[b, o, w, e, l\], 3, o)

Clause 17, line 37:

?word = \[b, o, w, e, l\], ?letter = o, ?letters = \[w, e, l\], ?after = 3

- rest(\[b, o, w, e, l\], \[o, w, e, l\])
- 3 = length(\[w, e, l\])

### rest(\[b, o, w, e, l\], \[o, w, e, l\])

Clause 16, line 31:

?word = \[b, o, w, e, l\], ?first = b, ?letters = \[o, w, e, l\]

- rest(\[b, o, w, e, l\], \[b, o, w, e, l\])

### letter(\[n, i, g, h, t\], 3, i)

Clause 17, line 37:

?word = \[n, i, g, h, t\], ?letter = i, ?letters = \[g, h, t\], ?after = 3

- rest(\[n, i, g, h, t\], \[i, g, h, t\])
- 3 = length(\[g, h, t\])

### rest(\[n, i, g, h, t\], \[i, g, h, t\])

Clause 16, line 31:

?word = \[n, i, g, h, t\], ?first = n, ?letters = \[i, g, h, t\]

- rest(\[n, i, g, h, t\], \[n, i, g, h, t\])

### letter(\[t, h, i, n, g\], 3, h)

Clause 17, line 37:

?word = \[t, h, i, n, g\], ?letter = h, ?letters = \[i, n, g\], ?after = 3

- rest(\[t, h, i, n, g\], \[h, i, n, g\])
- 3 = length(\[i, n, g\])

### rest(\[t, h, i, n, g\], \[h, i, n, g\])

Clause 16, line 31:

?word = \[t, h, i, n, g\], ?first = t, ?letters = \[h, i, n, g\]

- rest(\[t, h, i, n, g\], \[t, h, i, n, g\])

### letter(\[t, a, b, l, e\], 3, a)

Clause 17, line 37:

?word = \[t, a, b, l, e\], ?letter = a, ?letters = \[b, l, e\], ?after = 3

- rest(\[t, a, b, l, e\], \[a, b, l, e\])
- 3 = length(\[b, l, e\])

### rest(\[t, a, b, l, e\], \[a, b, l, e\])

Clause 16, line 31:

?word = \[t, a, b, l, e\], ?first = t, ?letters = \[a, b, l, e\]

- rest(\[t, a, b, l, e\], \[t, a, b, l, e\])

### letter(\[l, i, s, t, e, n\], 3, s)

Clause 17, line 37:

?word = \[l, i, s, t, e, n\], ?letter = s, ?letters = \[t, e, n\], ?after = 3

- rest(\[l, i, s, t, e, n\], \[s, t, e, n\])
- 3 = length(\[t, e, n\])

### rest(\[l, i, s, t, e, n\], \[s, t, e, n\])

Clause 16, line 31:

?word = \[l, i, s, t, e, n\], ?first = i, ?letters = \[s, t, e, n\]

- rest(\[l, i, s, t, e, n\], \[i, s, t, e, n\])

### letter(\[s, i, l, e, n, t\], 3, l)

Clause 17, line 37:

?word = \[s, i, l, e, n, t\], ?letter = l, ?letters = \[e, n, t\], ?after = 3

- rest(\[s, i, l, e, n, t\], \[l, e, n, t\])
- 3 = length(\[e, n, t\])

### rest(\[s, i, l, e, n, t\], \[l, e, n, t\])

Clause 16, line 31:

?word = \[s, i, l, e, n, t\], ?first = i, ?letters = \[l, e, n, t\]

- rest(\[s, i, l, e, n, t\], \[i, l, e, n, t\])

### letter(\[e, n, l, i, s, t\], 3, l)

Clause 17, line 37:

?word = \[e, n, l, i, s, t\], ?letter = l, ?letters = \[i, s, t\], ?after = 3

- rest(\[e, n, l, i, s, t\], \[l, i, s, t\])
- 3 = length(\[i, s, t\])

### rest(\[e, n, l, i, s, t\], \[l, i, s, t\])

Clause 16, line 31:

?word = \[e, n, l, i, s, t\], ?first = n, ?letters = \[l, i, s, t\]

- rest(\[e, n, l, i, s, t\], \[n, l, i, s, t\])

### letter(\[s, t, o, n, e\], 2, o)

Clause 17, line 37:

?word = \[s, t, o, n, e\], ?letter = o, ?letters = \[n, e\], ?after = 2

- rest(\[s, t, o, n, e\], \[o, n, e\])
- 2 = length(\[n, e\])

### rest(\[s, t, o, n, e\], \[o, n, e\])

Clause 16, line 31:

?word = \[s, t, o, n, e\], ?first = t, ?letters = \[o, n, e\]

- rest(\[s, t, o, n, e\], \[t, o, n, e\])

### letter(\[t, o, n, e, s\], 2, n)

Clause 17, line 37:

?word = \[t, o, n, e, s\], ?letter = n, ?letters = \[e, s\], ?after = 2

- rest(\[t, o, n, e, s\], \[n, e, s\])
- 2 = length(\[e, s\])

### rest(\[t, o, n, e, s\], \[n, e, s\])

Clause 16, line 31:

?word = \[t, o, n, e, s\], ?first = o, ?letters = \[n, e, s\]

- rest(\[t, o, n, e, s\], \[o, n, e, s\])

### letter(\[n, o, t, e, s\], 2, t)

Clause 17, line 37:

?word = \[n, o, t, e, s\], ?letter = t, ?letters = \[e, s\], ?after = 2

- rest(\[n, o, t, e, s\], \[t, e, s\])
- 2 = length(\[e, s\])

### rest(\[n, o, t, e, s\], \[t, e, s\])

Clause 16, line 31:

?word = \[n, o, t, e, s\], ?first = o, ?letters = \[t, e, s\]

- rest(\[n, o, t, e, s\], \[o, t, e, s\])

### letter(\[o, n, s, e, t\], 2, s)

Clause 17, line 37:

?word = \[o, n, s, e, t\], ?letter = s, ?letters = \[e, t\], ?after = 2

- rest(\[o, n, s, e, t\], \[s, e, t\])
- 2 = length(\[e, t\])

### rest(\[o, n, s, e, t\], \[s, e, t\])

Clause 16, line 31:

?word = \[o, n, s, e, t\], ?first = n, ?letters = \[s, e, t\]

- rest(\[o, n, s, e, t\], \[n, s, e, t\])

### letter(\[a, p, p, l, e\], 2, p)

Clause 17, line 37:

?word = \[a, p, p, l, e\], ?letter = p, ?letters = \[l, e\], ?after = 2

- rest(\[a, p, p, l, e\], \[p, l, e\])
- 2 = length(\[l, e\])

### rest(\[a, p, p, l, e\], \[p, l, e\])

Clause 16, line 31:

?word = \[a, p, p, l, e\], ?first = p, ?letters = \[p, l, e\]

- rest(\[a, p, p, l, e\], \[p, p, l, e\])

### letter(\[b, e, l, o, w\], 2, l)

Clause 17, line 37:

?word = \[b, e, l, o, w\], ?letter = l, ?letters = \[o, w\], ?after = 2

- rest(\[b, e, l, o, w\], \[l, o, w\])
- 2 = length(\[o, w\])

### rest(\[b, e, l, o, w\], \[l, o, w\])

Clause 16, line 31:

?word = \[b, e, l, o, w\], ?first = e, ?letters = \[l, o, w\]

- rest(\[b, e, l, o, w\], \[e, l, o, w\])

### letter(\[e, l, b, o, w\], 2, b)

Clause 17, line 37:

?word = \[e, l, b, o, w\], ?letter = b, ?letters = \[o, w\], ?after = 2

- rest(\[e, l, b, o, w\], \[b, o, w\])
- 2 = length(\[o, w\])

### rest(\[e, l, b, o, w\], \[b, o, w\])

Clause 16, line 31:

?word = \[e, l, b, o, w\], ?first = l, ?letters = \[b, o, w\]

- rest(\[e, l, b, o, w\], \[l, b, o, w\])

### letter(\[b, o, w, e, l\], 2, w)

Clause 17, line 37:

?word = \[b, o, w, e, l\], ?letter = w, ?letters = \[e, l\], ?after = 2

- rest(\[b, o, w, e, l\], \[w, e, l\])
- 2 = length(\[e, l\])

### rest(\[b, o, w, e, l\], \[w, e, l\])

Clause 16, line 31:

?word = \[b, o, w, e, l\], ?first = o, ?letters = \[w, e, l\]

- rest(\[b, o, w, e, l\], \[o, w, e, l\])

### letter(\[n, i, g, h, t\], 2, g)

Clause 17, line 37:

?word = \[n, i, g, h, t\], ?letter = g, ?letters = \[h, t\], ?after = 2

- rest(\[n, i, g, h, t\], \[g, h, t\])
- 2 = length(\[h, t\])

### rest(\[n, i, g, h, t\], \[g, h, t\])

Clause 16, line 31:

?word = \[n, i, g, h, t\], ?first = i, ?letters = \[g, h, t\]

- rest(\[n, i, g, h, t\], \[i, g, h, t\])

### letter(\[t, h, i, n, g\], 2, i)

Clause 17, line 37:

?word = \[t, h, i, n, g\], ?letter = i, ?letters = \[n, g\], ?after = 2

- rest(\[t, h, i, n, g\], \[i, n, g\])
- 2 = length(\[n, g\])

### rest(\[t, h, i, n, g\], \[i, n, g\])

Clause 16, line 31:

?word = \[t, h, i, n, g\], ?first = h, ?letters = \[i, n, g\]

- rest(\[t, h, i, n, g\], \[h, i, n, g\])

### letter(\[t, a, b, l, e\], 2, b)

Clause 17, line 37:

?word = \[t, a, b, l, e\], ?letter = b, ?letters = \[l, e\], ?after = 2

- rest(\[t, a, b, l, e\], \[b, l, e\])
- 2 = length(\[l, e\])

### rest(\[t, a, b, l, e\], \[b, l, e\])

Clause 16, line 31:

?word = \[t, a, b, l, e\], ?first = a, ?letters = \[b, l, e\]

- rest(\[t, a, b, l, e\], \[a, b, l, e\])

### letter(\[l, i, s, t, e, n\], 2, t)

Clause 17, line 37:

?word = \[l, i, s, t, e, n\], ?letter = t, ?letters = \[e, n\], ?after = 2

- rest(\[l, i, s, t, e, n\], \[t, e, n\])
- 2 = length(\[e, n\])

### rest(\[l, i, s, t, e, n\], \[t, e, n\])

Clause 16, line 31:

?word = \[l, i, s, t, e, n\], ?first = s, ?letters = \[t, e, n\]

- rest(\[l, i, s, t, e, n\], \[s, t, e, n\])

### letter(\[s, i, l, e, n, t\], 2, e)

Clause 17, line 37:

?word = \[s, i, l, e, n, t\], ?letter = e, ?letters = \[n, t\], ?after = 2

- rest(\[s, i, l, e, n, t\], \[e, n, t\])
- 2 = length(\[n, t\])

### rest(\[s, i, l, e, n, t\], \[e, n, t\])

Clause 16, line 31:

?word = \[s, i, l, e, n, t\], ?first = l, ?letters = \[e, n, t\]

- rest(\[s, i, l, e, n, t\], \[l, e, n, t\])

### letter(\[e, n, l, i, s, t\], 2, i)

Clause 17, line 37:

?word = \[e, n, l, i, s, t\], ?letter = i, ?letters = \[s, t\], ?after = 2

- rest(\[e, n, l, i, s, t\], \[i, s, t\])
- 2 = length(\[s, t\])

### rest(\[e, n, l, i, s, t\], \[i, s, t\])

Clause 16, line 31:

?word = \[e, n, l, i, s, t\], ?first = l, ?letters = \[i, s, t\]

- rest(\[e, n, l, i, s, t\], \[l, i, s, t\])

### letter(\[s, t, o, n, e\], 1, n)

Clause 17, line 37:

?word = \[s, t, o, n, e\], ?letter = n, ?letters = \[e\], ?after = 1

- rest(\[s, t, o, n, e\], \[n, e\])
- 1 = length(\[e\])

### rest(\[s, t, o, n, e\], \[n, e\])

Clause 16, line 31:

?word = \[s, t, o, n, e\], ?first = o, ?letters = \[n, e\]

- rest(\[s, t, o, n, e\], \[o, n, e\])

### letter(\[t, o, n, e, s\], 1, e)

Clause 17, line 37:

?word = \[t, o, n, e, s\], ?letter = e, ?letters = \[s\], ?after = 1

- rest(\[t, o, n, e, s\], \[e, s\])
- 1 = length(\[s\])

### rest(\[t, o, n, e, s\], \[e, s\])

Clause 16, line 31:

?word = \[t, o, n, e, s\], ?first = n, ?letters = \[e, s\]

- rest(\[t, o, n, e, s\], \[n, e, s\])

### letter(\[n, o, t, e, s\], 1, e)

Clause 17, line 37:

?word = \[n, o, t, e, s\], ?letter = e, ?letters = \[s\], ?after = 1

- rest(\[n, o, t, e, s\], \[e, s\])
- 1 = length(\[s\])

### rest(\[n, o, t, e, s\], \[e, s\])

Clause 16, line 31:

?word = \[n, o, t, e, s\], ?first = t, ?letters = \[e, s\]

- rest(\[n, o, t, e, s\], \[t, e, s\])

### letter(\[o, n, s, e, t\], 1, e)

Clause 17, line 37:

?word = \[o, n, s, e, t\], ?letter = e, ?letters = \[t\], ?after = 1

- rest(\[o, n, s, e, t\], \[e, t\])
- 1 = length(\[t\])

### rest(\[o, n, s, e, t\], \[e, t\])

Clause 16, line 31:

?word = \[o, n, s, e, t\], ?first = s, ?letters = \[e, t\]

- rest(\[o, n, s, e, t\], \[s, e, t\])

### letter(\[a, p, p, l, e\], 1, l)

Clause 17, line 37:

?word = \[a, p, p, l, e\], ?letter = l, ?letters = \[e\], ?after = 1

- rest(\[a, p, p, l, e\], \[l, e\])
- 1 = length(\[e\])

### rest(\[a, p, p, l, e\], \[l, e\])

Clause 16, line 31:

?word = \[a, p, p, l, e\], ?first = p, ?letters = \[l, e\]

- rest(\[a, p, p, l, e\], \[p, l, e\])

### letter(\[b, e, l, o, w\], 1, o)

Clause 17, line 37:

?word = \[b, e, l, o, w\], ?letter = o, ?letters = \[w\], ?after = 1

- rest(\[b, e, l, o, w\], \[o, w\])
- 1 = length(\[w\])

### rest(\[b, e, l, o, w\], \[o, w\])

Clause 16, line 31:

?word = \[b, e, l, o, w\], ?first = l, ?letters = \[o, w\]

- rest(\[b, e, l, o, w\], \[l, o, w\])

### letter(\[e, l, b, o, w\], 1, o)

Clause 17, line 37:

?word = \[e, l, b, o, w\], ?letter = o, ?letters = \[w\], ?after = 1

- rest(\[e, l, b, o, w\], \[o, w\])
- 1 = length(\[w\])

### rest(\[e, l, b, o, w\], \[o, w\])

Clause 16, line 31:

?word = \[e, l, b, o, w\], ?first = b, ?letters = \[o, w\]

- rest(\[e, l, b, o, w\], \[b, o, w\])

### letter(\[b, o, w, e, l\], 1, e)

Clause 17, line 37:

?word = \[b, o, w, e, l\], ?letter = e, ?letters = \[l\], ?after = 1

- rest(\[b, o, w, e, l\], \[e, l\])
- 1 = length(\[l\])

### rest(\[b, o, w, e, l\], \[e, l\])

Clause 16, line 31:

?word = \[b, o, w, e, l\], ?first = w, ?letters = \[e, l\]

- rest(\[b, o, w, e, l\], \[w, e, l\])

### letter(\[n, i, g, h, t\], 1, h)

Clause 17, line 37:

?word = \[n, i, g, h, t\], ?letter = h, ?letters = \[t\], ?after = 1

- rest(\[n, i, g, h, t\], \[h, t\])
- 1 = length(\[t\])

### rest(\[n, i, g, h, t\], \[h, t\])

Clause 16, line 31:

?word = \[n, i, g, h, t\], ?first = g, ?letters = \[h, t\]

- rest(\[n, i, g, h, t\], \[g, h, t\])

### letter(\[t, h, i, n, g\], 1, n)

Clause 17, line 37:

?word = \[t, h, i, n, g\], ?letter = n, ?letters = \[g\], ?after = 1

- rest(\[t, h, i, n, g\], \[n, g\])
- 1 = length(\[g\])

### rest(\[t, h, i, n, g\], \[n, g\])

Clause 16, line 31:

?word = \[t, h, i, n, g\], ?first = i, ?letters = \[n, g\]

- rest(\[t, h, i, n, g\], \[i, n, g\])

### letter(\[t, a, b, l, e\], 1, l)

Clause 17, line 37:

?word = \[t, a, b, l, e\], ?letter = l, ?letters = \[e\], ?after = 1

- rest(\[t, a, b, l, e\], \[l, e\])
- 1 = length(\[e\])

### rest(\[t, a, b, l, e\], \[l, e\])

Clause 16, line 31:

?word = \[t, a, b, l, e\], ?first = b, ?letters = \[l, e\]

- rest(\[t, a, b, l, e\], \[b, l, e\])

### letter(\[l, i, s, t, e, n\], 1, e)

Clause 17, line 37:

?word = \[l, i, s, t, e, n\], ?letter = e, ?letters = \[n\], ?after = 1

- rest(\[l, i, s, t, e, n\], \[e, n\])
- 1 = length(\[n\])

### rest(\[l, i, s, t, e, n\], \[e, n\])

Clause 16, line 31:

?word = \[l, i, s, t, e, n\], ?first = t, ?letters = \[e, n\]

- rest(\[l, i, s, t, e, n\], \[t, e, n\])

### letter(\[s, i, l, e, n, t\], 1, n)

Clause 17, line 37:

?word = \[s, i, l, e, n, t\], ?letter = n, ?letters = \[t\], ?after = 1

- rest(\[s, i, l, e, n, t\], \[n, t\])
- 1 = length(\[t\])

### rest(\[s, i, l, e, n, t\], \[n, t\])

Clause 16, line 31:

?word = \[s, i, l, e, n, t\], ?first = e, ?letters = \[n, t\]

- rest(\[s, i, l, e, n, t\], \[e, n, t\])

### letter(\[e, n, l, i, s, t\], 1, s)

Clause 17, line 37:

?word = \[e, n, l, i, s, t\], ?letter = s, ?letters = \[t\], ?after = 1

- rest(\[e, n, l, i, s, t\], \[s, t\])
- 1 = length(\[t\])

### rest(\[e, n, l, i, s, t\], \[s, t\])

Clause 16, line 31:

?word = \[e, n, l, i, s, t\], ?first = i, ?letters = \[s, t\]

- rest(\[e, n, l, i, s, t\], \[i, s, t\])

### letter(\[s, t, o, n, e\], 0, e)

Clause 17, line 37:

?word = \[s, t, o, n, e\], ?letter = e, ?letters = "\[\]", ?after = 0

- rest(\[s, t, o, n, e\], \[e\])
- 0 = length("\[\]")

### rest(\[s, t, o, n, e\], \[e\])

Clause 16, line 31:

?word = \[s, t, o, n, e\], ?first = n, ?letters = \[e\]

- rest(\[s, t, o, n, e\], \[n, e\])

### letter(\[t, o, n, e, s\], 0, s)

Clause 17, line 37:

?word = \[t, o, n, e, s\], ?letter = s, ?letters = "\[\]", ?after = 0

- rest(\[t, o, n, e, s\], \[s\])
- 0 = length("\[\]")

### rest(\[t, o, n, e, s\], \[s\])

Clause 16, line 31:

?word = \[t, o, n, e, s\], ?first = e, ?letters = \[s\]

- rest(\[t, o, n, e, s\], \[e, s\])

### letter(\[n, o, t, e, s\], 0, s)

Clause 17, line 37:

?word = \[n, o, t, e, s\], ?letter = s, ?letters = "\[\]", ?after = 0

- rest(\[n, o, t, e, s\], \[s\])
- 0 = length("\[\]")

### rest(\[n, o, t, e, s\], \[s\])

Clause 16, line 31:

?word = \[n, o, t, e, s\], ?first = e, ?letters = \[s\]

- rest(\[n, o, t, e, s\], \[e, s\])

### letter(\[o, n, s, e, t\], 0, t)

Clause 17, line 37:

?word = \[o, n, s, e, t\], ?letter = t, ?letters = "\[\]", ?after = 0

- rest(\[o, n, s, e, t\], \[t\])
- 0 = length("\[\]")

### rest(\[o, n, s, e, t\], \[t\])

Clause 16, line 31:

?word = \[o, n, s, e, t\], ?first = e, ?letters = \[t\]

- rest(\[o, n, s, e, t\], \[e, t\])

### letter(\[a, p, p, l, e\], 0, e)

Clause 17, line 37:

?word = \[a, p, p, l, e\], ?letter = e, ?letters = "\[\]", ?after = 0

- rest(\[a, p, p, l, e\], \[e\])
- 0 = length("\[\]")

### rest(\[a, p, p, l, e\], \[e\])

Clause 16, line 31:

?word = \[a, p, p, l, e\], ?first = l, ?letters = \[e\]

- rest(\[a, p, p, l, e\], \[l, e\])

### letter(\[b, e, l, o, w\], 0, w)

Clause 17, line 37:

?word = \[b, e, l, o, w\], ?letter = w, ?letters = "\[\]", ?after = 0

- rest(\[b, e, l, o, w\], \[w\])
- 0 = length("\[\]")

### rest(\[b, e, l, o, w\], \[w\])

Clause 16, line 31:

?word = \[b, e, l, o, w\], ?first = o, ?letters = \[w\]

- rest(\[b, e, l, o, w\], \[o, w\])

### letter(\[e, l, b, o, w\], 0, w)

Clause 17, line 37:

?word = \[e, l, b, o, w\], ?letter = w, ?letters = "\[\]", ?after = 0

- rest(\[e, l, b, o, w\], \[w\])
- 0 = length("\[\]")

### rest(\[e, l, b, o, w\], \[w\])

Clause 16, line 31:

?word = \[e, l, b, o, w\], ?first = o, ?letters = \[w\]

- rest(\[e, l, b, o, w\], \[o, w\])

### letter(\[b, o, w, e, l\], 0, l)

Clause 17, line 37:

?word = \[b, o, w, e, l\], ?letter = l, ?letters = "\[\]", ?after = 0

- rest(\[b, o, w, e, l\], \[l\])
- 0 = length("\[\]")

### rest(\[b, o, w, e, l\], \[l\])

Clause 16, line 31:

?word = \[b, o, w, e, l\], ?first = e, ?letters = \[l\]

- rest(\[b, o, w, e, l\], \[e, l\])

### letter(\[n, i, g, h, t\], 0, t)

Clause 17, line 37:

?word = \[n, i, g, h, t\], ?letter = t, ?letters = "\[\]", ?after = 0

- rest(\[n, i, g, h, t\], \[t\])
- 0 = length("\[\]")

### rest(\[n, i, g, h, t\], \[t\])

Clause 16, line 31:

?word = \[n, i, g, h, t\], ?first = h, ?letters = \[t\]

- rest(\[n, i, g, h, t\], \[h, t\])

### letter(\[t, h, i, n, g\], 0, g)

Clause 17, line 37:

?word = \[t, h, i, n, g\], ?letter = g, ?letters = "\[\]", ?after = 0

- rest(\[t, h, i, n, g\], \[g\])
- 0 = length("\[\]")

### rest(\[t, h, i, n, g\], \[g\])

Clause 16, line 31:

?word = \[t, h, i, n, g\], ?first = n, ?letters = \[g\]

- rest(\[t, h, i, n, g\], \[n, g\])

### letter(\[t, a, b, l, e\], 0, e)

Clause 17, line 37:

?word = \[t, a, b, l, e\], ?letter = e, ?letters = "\[\]", ?after = 0

- rest(\[t, a, b, l, e\], \[e\])
- 0 = length("\[\]")

### rest(\[t, a, b, l, e\], \[e\])

Clause 16, line 31:

?word = \[t, a, b, l, e\], ?first = l, ?letters = \[e\]

- rest(\[t, a, b, l, e\], \[l, e\])

### letter(\[l, i, s, t, e, n\], 0, n)

Clause 17, line 37:

?word = \[l, i, s, t, e, n\], ?letter = n, ?letters = "\[\]", ?after = 0

- rest(\[l, i, s, t, e, n\], \[n\])
- 0 = length("\[\]")

### rest(\[l, i, s, t, e, n\], \[n\])

Clause 16, line 31:

?word = \[l, i, s, t, e, n\], ?first = e, ?letters = \[n\]

- rest(\[l, i, s, t, e, n\], \[e, n\])

### letter(\[s, i, l, e, n, t\], 0, t)

Clause 17, line 37:

?word = \[s, i, l, e, n, t\], ?letter = t, ?letters = "\[\]", ?after = 0

- rest(\[s, i, l, e, n, t\], \[t\])
- 0 = length("\[\]")

### rest(\[s, i, l, e, n, t\], \[t\])

Clause 16, line 31:

?word = \[s, i, l, e, n, t\], ?first = n, ?letters = \[t\]

- rest(\[s, i, l, e, n, t\], \[n, t\])

### letter(\[e, n, l, i, s, t\], 0, t)

Clause 17, line 37:

?word = \[e, n, l, i, s, t\], ?letter = t, ?letters = "\[\]", ?after = 0

- rest(\[e, n, l, i, s, t\], \[t\])
- 0 = length("\[\]")

### rest(\[e, n, l, i, s, t\], \[t\])

Clause 16, line 31:

?word = \[e, n, l, i, s, t\], ?first = s, ?letters = \[t\]

- rest(\[e, n, l, i, s, t\], \[s, t\])

### rest(\[s, t, o, n, e\], "\[\]")

Clause 16, line 31:

?word = \[s, t, o, n, e\], ?first = e, ?letters = "\[\]"

- rest(\[s, t, o, n, e\], \[e\])

### rest(\[t, o, n, e, s\], "\[\]")

Clause 16, line 31:

?word = \[t, o, n, e, s\], ?first = s, ?letters = "\[\]"

- rest(\[t, o, n, e, s\], \[s\])

### rest(\[n, o, t, e, s\], "\[\]")

Clause 16, line 31:

?word = \[n, o, t, e, s\], ?first = s, ?letters = "\[\]"

- rest(\[n, o, t, e, s\], \[s\])

### rest(\[o, n, s, e, t\], "\[\]")

Clause 16, line 31:

?word = \[o, n, s, e, t\], ?first = t, ?letters = "\[\]"

- rest(\[o, n, s, e, t\], \[t\])

### rest(\[a, p, p, l, e\], "\[\]")

Clause 16, line 31:

?word = \[a, p, p, l, e\], ?first = e, ?letters = "\[\]"

- rest(\[a, p, p, l, e\], \[e\])

### rest(\[b, e, l, o, w\], "\[\]")

Clause 16, line 31:

?word = \[b, e, l, o, w\], ?first = w, ?letters = "\[\]"

- rest(\[b, e, l, o, w\], \[w\])

### rest(\[e, l, b, o, w\], "\[\]")

Clause 16, line 31:

?word = \[e, l, b, o, w\], ?first = w, ?letters = "\[\]"

- rest(\[e, l, b, o, w\], \[w\])

### rest(\[b, o, w, e, l\], "\[\]")

Clause 16, line 31:

?word = \[b, o, w, e, l\], ?first = l, ?letters = "\[\]"

- rest(\[b, o, w, e, l\], \[l\])

### rest(\[n, i, g, h, t\], "\[\]")

Clause 16, line 31:

?word = \[n, i, g, h, t\], ?first = t, ?letters = "\[\]"

- rest(\[n, i, g, h, t\], \[t\])

### rest(\[t, h, i, n, g\], "\[\]")

Clause 16, line 31:

?word = \[t, h, i, n, g\], ?first = g, ?letters = "\[\]"

- rest(\[t, h, i, n, g\], \[g\])

### rest(\[t, a, b, l, e\], "\[\]")

Clause 16, line 31:

?word = \[t, a, b, l, e\], ?first = e, ?letters = "\[\]"

- rest(\[t, a, b, l, e\], \[e\])

### rest(\[l, i, s, t, e, n\], "\[\]")

Clause 16, line 31:

?word = \[l, i, s, t, e, n\], ?first = n, ?letters = "\[\]"

- rest(\[l, i, s, t, e, n\], \[n\])

### rest(\[s, i, l, e, n, t\], "\[\]")

Clause 16, line 31:

?word = \[s, i, l, e, n, t\], ?first = t, ?letters = "\[\]"

- rest(\[s, i, l, e, n, t\], \[t\])

### rest(\[e, n, l, i, s, t\], "\[\]")

Clause 16, line 31:

?word = \[e, n, l, i, s, t\], ?first = t, ?letters = "\[\]"

- rest(\[e, n, l, i, s, t\], \[t\])

### check 1 holds(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Clause 22, line 61:

?key = \[e, i, l, n, s, t\], ?words = \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\], ?word = \[l, i, s, t, e, n\], `Length0` = 6, ?other = ?D, `List0` = \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\], `Length2` = 3

- group(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- key(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])
- \[l, i, s, t, e, n\] in \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\]
- 6 = length(\[l, i, s, t, e, n\])
- 6 = length(\[e, i, l, n, s, t\])
- every ?D for key(?D, \[e, i, l, n, s, t\]): \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\]
- 3 = count(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- 3 = length(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

### check 1 holds(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Clause 22, line 61:

?key = \[e, n, o, s, t\], ?words = \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\], ?word = \[s, t, o, n, e\], `Length0` = 5, ?other = ?D, `List0` = \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\], `Length2` = 4

- group(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- key(\[s, t, o, n, e\], \[e, n, o, s, t\])
- \[s, t, o, n, e\] in \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\]
- 5 = length(\[s, t, o, n, e\])
- 5 = length(\[e, n, o, s, t\])
- every ?D for key(?D, \[e, n, o, s, t\]): \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\]
- 4 = count(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- 4 = length(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

### check 1 holds(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

Clause 22, line 61:

?key = \[b, e, l, o, w\], ?words = \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\], ?word = \[b, e, l, o, w\], `Length0` = 5, ?other = ?D, `List0` = \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\], `Length2` = 3

- group(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- key(\[b, e, l, o, w\], \[b, e, l, o, w\])
- \[b, e, l, o, w\] in \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\]
- 5 = length(\[b, e, l, o, w\])
- 5 = length(\[b, e, l, o, w\])
- every ?D for key(?D, \[b, e, l, o, w\]): \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\]
- 3 = count(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- 3 = length(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

### check 1 holds(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

Clause 22, line 61:

?key = \[g, h, i, n, t\], ?words = \[\[n, i, g, h, t\], \[t, h, i, n, g\]\], ?word = \[n, i, g, h, t\], `Length0` = 5, ?other = ?D, `List0` = \[\[n, i, g, h, t\], \[t, h, i, n, g\]\], `Length2` = 2

- group(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])
- key(\[n, i, g, h, t\], \[g, h, i, n, t\])
- \[n, i, g, h, t\] in \[\[n, i, g, h, t\], \[t, h, i, n, g\]\]
- 5 = length(\[n, i, g, h, t\])
- 5 = length(\[g, h, i, n, t\])
- every ?D for key(?D, \[g, h, i, n, t\]): \[\[n, i, g, h, t\], \[t, h, i, n, g\]\]
- 2 = count(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\])
- 2 = length(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

### check 2 holds(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])

Clause 26, line 68:

?word = \[l, i, s, t, e, n\], ?key = \[e, i, l, n, s, t\], `Length0` = 6

- key(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])
- word(\[l, i, s, t, e, n\])
- 6 = length(\[e, i, l, n, s, t\])
- 6 = length(\[l, i, s, t, e, n\])

### check 2 holds(\[s, i, l, e, n, t\], \[e, i, l, n, s, t\])

Clause 26, line 68:

?word = \[s, i, l, e, n, t\], ?key = \[e, i, l, n, s, t\], `Length0` = 6

- key(\[s, i, l, e, n, t\], \[e, i, l, n, s, t\])
- word(\[s, i, l, e, n, t\])
- 6 = length(\[e, i, l, n, s, t\])
- 6 = length(\[s, i, l, e, n, t\])

### check 2 holds(\[e, n, l, i, s, t\], \[e, i, l, n, s, t\])

Clause 26, line 68:

?word = \[e, n, l, i, s, t\], ?key = \[e, i, l, n, s, t\], `Length0` = 6

- key(\[e, n, l, i, s, t\], \[e, i, l, n, s, t\])
- word(\[e, n, l, i, s, t\])
- 6 = length(\[e, i, l, n, s, t\])
- 6 = length(\[e, n, l, i, s, t\])

### check 2 holds(\[s, t, o, n, e\], \[e, n, o, s, t\])

Clause 26, line 68:

?word = \[s, t, o, n, e\], ?key = \[e, n, o, s, t\], `Length0` = 5

- key(\[s, t, o, n, e\], \[e, n, o, s, t\])
- word(\[s, t, o, n, e\])
- 5 = length(\[e, n, o, s, t\])
- 5 = length(\[s, t, o, n, e\])

### check 2 holds(\[t, o, n, e, s\], \[e, n, o, s, t\])

Clause 26, line 68:

?word = \[t, o, n, e, s\], ?key = \[e, n, o, s, t\], `Length0` = 5

- key(\[t, o, n, e, s\], \[e, n, o, s, t\])
- word(\[t, o, n, e, s\])
- 5 = length(\[e, n, o, s, t\])
- 5 = length(\[t, o, n, e, s\])

### check 2 holds(\[n, o, t, e, s\], \[e, n, o, s, t\])

Clause 26, line 68:

?word = \[n, o, t, e, s\], ?key = \[e, n, o, s, t\], `Length0` = 5

- key(\[n, o, t, e, s\], \[e, n, o, s, t\])
- word(\[n, o, t, e, s\])
- 5 = length(\[e, n, o, s, t\])
- 5 = length(\[n, o, t, e, s\])

### check 2 holds(\[o, n, s, e, t\], \[e, n, o, s, t\])

Clause 26, line 68:

?word = \[o, n, s, e, t\], ?key = \[e, n, o, s, t\], `Length0` = 5

- key(\[o, n, s, e, t\], \[e, n, o, s, t\])
- word(\[o, n, s, e, t\])
- 5 = length(\[e, n, o, s, t\])
- 5 = length(\[o, n, s, e, t\])

### check 2 holds(\[a, p, p, l, e\], \[a, e, l, p, p\])

Clause 26, line 68:

?word = \[a, p, p, l, e\], ?key = \[a, e, l, p, p\], `Length0` = 5

- key(\[a, p, p, l, e\], \[a, e, l, p, p\])
- word(\[a, p, p, l, e\])
- 5 = length(\[a, e, l, p, p\])
- 5 = length(\[a, p, p, l, e\])

### check 2 holds(\[b, e, l, o, w\], \[b, e, l, o, w\])

Clause 26, line 68:

?word = \[b, e, l, o, w\], ?key = \[b, e, l, o, w\], `Length0` = 5

- key(\[b, e, l, o, w\], \[b, e, l, o, w\])
- word(\[b, e, l, o, w\])
- 5 = length(\[b, e, l, o, w\])
- 5 = length(\[b, e, l, o, w\])

### check 2 holds(\[e, l, b, o, w\], \[b, e, l, o, w\])

Clause 26, line 68:

?word = \[e, l, b, o, w\], ?key = \[b, e, l, o, w\], `Length0` = 5

- key(\[e, l, b, o, w\], \[b, e, l, o, w\])
- word(\[e, l, b, o, w\])
- 5 = length(\[b, e, l, o, w\])
- 5 = length(\[e, l, b, o, w\])

### check 2 holds(\[b, o, w, e, l\], \[b, e, l, o, w\])

Clause 26, line 68:

?word = \[b, o, w, e, l\], ?key = \[b, e, l, o, w\], `Length0` = 5

- key(\[b, o, w, e, l\], \[b, e, l, o, w\])
- word(\[b, o, w, e, l\])
- 5 = length(\[b, e, l, o, w\])
- 5 = length(\[b, o, w, e, l\])

### check 2 holds(\[n, i, g, h, t\], \[g, h, i, n, t\])

Clause 26, line 68:

?word = \[n, i, g, h, t\], ?key = \[g, h, i, n, t\], `Length0` = 5

- key(\[n, i, g, h, t\], \[g, h, i, n, t\])
- word(\[n, i, g, h, t\])
- 5 = length(\[g, h, i, n, t\])
- 5 = length(\[n, i, g, h, t\])

### check 2 holds(\[t, h, i, n, g\], \[g, h, i, n, t\])

Clause 26, line 68:

?word = \[t, h, i, n, g\], ?key = \[g, h, i, n, t\], `Length0` = 5

- key(\[t, h, i, n, g\], \[g, h, i, n, t\])
- word(\[t, h, i, n, g\])
- 5 = length(\[g, h, i, n, t\])
- 5 = length(\[t, h, i, n, g\])

### check 2 holds(\[t, a, b, l, e\], \[a, b, e, l, t\])

Clause 26, line 68:

?word = \[t, a, b, l, e\], ?key = \[a, b, e, l, t\], `Length0` = 5

- key(\[t, a, b, l, e\], \[a, b, e, l, t\])
- word(\[t, a, b, l, e\])
- 5 = length(\[a, b, e, l, t\])
- 5 = length(\[t, a, b, l, e\])

## Derived facts

### question 1(?E, ?F)

- question 1(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- question 1(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- question 1(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- question 1(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

### group(?E, ?F)

- group(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- group(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- group(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- group(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

### key(?E, ?F)

- key(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])
- key(\[s, i, l, e, n, t\], \[e, i, l, n, s, t\])
- key(\[e, n, l, i, s, t\], \[e, i, l, n, s, t\])
- key(\[s, t, o, n, e\], \[e, n, o, s, t\])
- key(\[t, o, n, e, s\], \[e, n, o, s, t\])
- key(\[n, o, t, e, s\], \[e, n, o, s, t\])
- key(\[o, n, s, e, t\], \[e, n, o, s, t\])
- key(\[a, p, p, l, e\], \[a, e, l, p, p\])
- key(\[b, e, l, o, w\], \[b, e, l, o, w\])
- key(\[e, l, b, o, w\], \[b, e, l, o, w\])
- key(\[b, o, w, e, l\], \[b, e, l, o, w\])
- key(\[n, i, g, h, t\], \[g, h, i, n, t\])
- key(\[t, h, i, n, g\], \[g, h, i, n, t\])
- key(\[t, a, b, l, e\], \[a, b, e, l, t\])

### letter(?E, ?F, ?G)

- letter(\[l, i, s, t, e, n\], 5, l)
- letter(\[s, i, l, e, n, t\], 5, s)
- letter(\[e, n, l, i, s, t\], 5, e)
- letter(\[s, t, o, n, e\], 4, s)
- letter(\[t, o, n, e, s\], 4, t)
- letter(\[n, o, t, e, s\], 4, n)
- letter(\[o, n, s, e, t\], 4, o)
- letter(\[a, p, p, l, e\], 4, a)
- letter(\[b, e, l, o, w\], 4, b)
- letter(\[e, l, b, o, w\], 4, e)
- letter(\[b, o, w, e, l\], 4, b)
- letter(\[n, i, g, h, t\], 4, n)
- letter(\[t, h, i, n, g\], 4, t)
- letter(\[t, a, b, l, e\], 4, t)
- letter(\[l, i, s, t, e, n\], 4, i)
- letter(\[s, i, l, e, n, t\], 4, i)
- letter(\[e, n, l, i, s, t\], 4, n)
- letter(\[s, t, o, n, e\], 3, t)
- letter(\[t, o, n, e, s\], 3, o)
- letter(\[n, o, t, e, s\], 3, o)
- letter(\[o, n, s, e, t\], 3, n)
- letter(\[a, p, p, l, e\], 3, p)
- letter(\[b, e, l, o, w\], 3, e)
- letter(\[e, l, b, o, w\], 3, l)
- letter(\[b, o, w, e, l\], 3, o)
- letter(\[n, i, g, h, t\], 3, i)
- letter(\[t, h, i, n, g\], 3, h)
- letter(\[t, a, b, l, e\], 3, a)
- letter(\[l, i, s, t, e, n\], 3, s)
- letter(\[s, i, l, e, n, t\], 3, l)
- letter(\[e, n, l, i, s, t\], 3, l)
- letter(\[s, t, o, n, e\], 2, o)
- letter(\[t, o, n, e, s\], 2, n)
- letter(\[n, o, t, e, s\], 2, t)
- letter(\[o, n, s, e, t\], 2, s)
- letter(\[a, p, p, l, e\], 2, p)
- letter(\[b, e, l, o, w\], 2, l)
- letter(\[e, l, b, o, w\], 2, b)
- letter(\[b, o, w, e, l\], 2, w)
- letter(\[n, i, g, h, t\], 2, g)
- letter(\[t, h, i, n, g\], 2, i)
- letter(\[t, a, b, l, e\], 2, b)
- letter(\[l, i, s, t, e, n\], 2, t)
- letter(\[s, i, l, e, n, t\], 2, e)
- letter(\[e, n, l, i, s, t\], 2, i)
- letter(\[s, t, o, n, e\], 1, n)
- letter(\[t, o, n, e, s\], 1, e)
- letter(\[n, o, t, e, s\], 1, e)
- letter(\[o, n, s, e, t\], 1, e)
- letter(\[a, p, p, l, e\], 1, l)
- letter(\[b, e, l, o, w\], 1, o)
- letter(\[e, l, b, o, w\], 1, o)
- letter(\[b, o, w, e, l\], 1, e)
- letter(\[n, i, g, h, t\], 1, h)
- letter(\[t, h, i, n, g\], 1, n)
- letter(\[t, a, b, l, e\], 1, l)
- letter(\[l, i, s, t, e, n\], 1, e)
- letter(\[s, i, l, e, n, t\], 1, n)
- letter(\[e, n, l, i, s, t\], 1, s)
- letter(\[s, t, o, n, e\], 0, e)
- letter(\[t, o, n, e, s\], 0, s)
- letter(\[n, o, t, e, s\], 0, s)
- letter(\[o, n, s, e, t\], 0, t)
- letter(\[a, p, p, l, e\], 0, e)
- letter(\[b, e, l, o, w\], 0, w)
- letter(\[e, l, b, o, w\], 0, w)
- letter(\[b, o, w, e, l\], 0, l)
- letter(\[n, i, g, h, t\], 0, t)
- letter(\[t, h, i, n, g\], 0, g)
- letter(\[t, a, b, l, e\], 0, e)
- letter(\[l, i, s, t, e, n\], 0, n)
- letter(\[s, i, l, e, n, t\], 0, t)
- letter(\[e, n, l, i, s, t\], 0, t)

### rest(?E, ?F)

- rest(\[l, i, s, t, e, n\], \[l, i, s, t, e, n\])
- rest(\[s, i, l, e, n, t\], \[s, i, l, e, n, t\])
- rest(\[e, n, l, i, s, t\], \[e, n, l, i, s, t\])
- rest(\[s, t, o, n, e\], \[s, t, o, n, e\])
- rest(\[t, o, n, e, s\], \[t, o, n, e, s\])
- rest(\[n, o, t, e, s\], \[n, o, t, e, s\])
- rest(\[o, n, s, e, t\], \[o, n, s, e, t\])
- rest(\[a, p, p, l, e\], \[a, p, p, l, e\])
- rest(\[b, e, l, o, w\], \[b, e, l, o, w\])
- rest(\[e, l, b, o, w\], \[e, l, b, o, w\])
- rest(\[b, o, w, e, l\], \[b, o, w, e, l\])
- rest(\[n, i, g, h, t\], \[n, i, g, h, t\])
- rest(\[t, h, i, n, g\], \[t, h, i, n, g\])
- rest(\[t, a, b, l, e\], \[t, a, b, l, e\])
- rest(\[l, i, s, t, e, n\], \[i, s, t, e, n\])
- rest(\[s, i, l, e, n, t\], \[i, l, e, n, t\])
- rest(\[e, n, l, i, s, t\], \[n, l, i, s, t\])
- rest(\[s, t, o, n, e\], \[t, o, n, e\])
- rest(\[t, o, n, e, s\], \[o, n, e, s\])
- rest(\[n, o, t, e, s\], \[o, t, e, s\])
- rest(\[o, n, s, e, t\], \[n, s, e, t\])
- rest(\[a, p, p, l, e\], \[p, p, l, e\])
- rest(\[b, e, l, o, w\], \[e, l, o, w\])
- rest(\[e, l, b, o, w\], \[l, b, o, w\])
- rest(\[b, o, w, e, l\], \[o, w, e, l\])
- rest(\[n, i, g, h, t\], \[i, g, h, t\])
- rest(\[t, h, i, n, g\], \[h, i, n, g\])
- rest(\[t, a, b, l, e\], \[a, b, l, e\])
- rest(\[l, i, s, t, e, n\], \[s, t, e, n\])
- rest(\[s, i, l, e, n, t\], \[l, e, n, t\])
- rest(\[e, n, l, i, s, t\], \[l, i, s, t\])
- rest(\[s, t, o, n, e\], \[o, n, e\])
- rest(\[t, o, n, e, s\], \[n, e, s\])
- rest(\[n, o, t, e, s\], \[t, e, s\])
- rest(\[o, n, s, e, t\], \[s, e, t\])
- rest(\[a, p, p, l, e\], \[p, l, e\])
- rest(\[b, e, l, o, w\], \[l, o, w\])
- rest(\[e, l, b, o, w\], \[b, o, w\])
- rest(\[b, o, w, e, l\], \[w, e, l\])
- rest(\[n, i, g, h, t\], \[g, h, t\])
- rest(\[t, h, i, n, g\], \[i, n, g\])
- rest(\[t, a, b, l, e\], \[b, l, e\])
- rest(\[l, i, s, t, e, n\], \[t, e, n\])
- rest(\[s, i, l, e, n, t\], \[e, n, t\])
- rest(\[e, n, l, i, s, t\], \[i, s, t\])
- rest(\[s, t, o, n, e\], \[n, e\])
- rest(\[t, o, n, e, s\], \[e, s\])
- rest(\[n, o, t, e, s\], \[e, s\])
- rest(\[o, n, s, e, t\], \[e, t\])
- rest(\[a, p, p, l, e\], \[l, e\])
- rest(\[b, e, l, o, w\], \[o, w\])
- rest(\[e, l, b, o, w\], \[o, w\])
- rest(\[b, o, w, e, l\], \[e, l\])
- rest(\[n, i, g, h, t\], \[h, t\])
- rest(\[t, h, i, n, g\], \[n, g\])
- rest(\[t, a, b, l, e\], \[l, e\])
- rest(\[l, i, s, t, e, n\], \[e, n\])
- rest(\[s, i, l, e, n, t\], \[n, t\])
- rest(\[e, n, l, i, s, t\], \[s, t\])
- rest(\[s, t, o, n, e\], \[e\])
- rest(\[t, o, n, e, s\], \[s\])
- rest(\[n, o, t, e, s\], \[s\])
- rest(\[o, n, s, e, t\], \[t\])
- rest(\[a, p, p, l, e\], \[e\])
- rest(\[b, e, l, o, w\], \[w\])
- rest(\[e, l, b, o, w\], \[w\])
- rest(\[b, o, w, e, l\], \[l\])
- rest(\[n, i, g, h, t\], \[t\])
- rest(\[t, h, i, n, g\], \[g\])
- rest(\[t, a, b, l, e\], \[e\])
- rest(\[l, i, s, t, e, n\], \[n\])
- rest(\[s, i, l, e, n, t\], \[t\])
- rest(\[e, n, l, i, s, t\], \[t\])
- rest(\[s, t, o, n, e\], "\[\]")
- rest(\[t, o, n, e, s\], "\[\]")
- rest(\[n, o, t, e, s\], "\[\]")
- rest(\[o, n, s, e, t\], "\[\]")
- rest(\[a, p, p, l, e\], "\[\]")
- rest(\[b, e, l, o, w\], "\[\]")
- rest(\[e, l, b, o, w\], "\[\]")
- rest(\[b, o, w, e, l\], "\[\]")
- rest(\[n, i, g, h, t\], "\[\]")
- rest(\[t, h, i, n, g\], "\[\]")
- rest(\[t, a, b, l, e\], "\[\]")
- rest(\[l, i, s, t, e, n\], "\[\]")
- rest(\[s, i, l, e, n, t\], "\[\]")
- rest(\[e, n, l, i, s, t\], "\[\]")

### check 1 holds(?E, ?F)

- check 1 holds(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- check 1 holds(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- check 1 holds(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- check 1 holds(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E, ?F)

- check 2 holds(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])
- check 2 holds(\[s, i, l, e, n, t\], \[e, i, l, n, s, t\])
- check 2 holds(\[e, n, l, i, s, t\], \[e, i, l, n, s, t\])
- check 2 holds(\[s, t, o, n, e\], \[e, n, o, s, t\])
- check 2 holds(\[t, o, n, e, s\], \[e, n, o, s, t\])
- check 2 holds(\[n, o, t, e, s\], \[e, n, o, s, t\])
- check 2 holds(\[o, n, s, e, t\], \[e, n, o, s, t\])
- check 2 holds(\[a, p, p, l, e\], \[a, e, l, p, p\])
- check 2 holds(\[b, e, l, o, w\], \[b, e, l, o, w\])
- check 2 holds(\[e, l, b, o, w\], \[b, e, l, o, w\])
- check 2 holds(\[b, o, w, e, l\], \[b, e, l, o, w\])
- check 2 holds(\[n, i, g, h, t\], \[g, h, i, n, t\])
- check 2 holds(\[t, h, i, n, g\], \[g, h, i, n, t\])
- check 2 holds(\[t, a, b, l, e\], \[a, b, e, l, t\])

### check 2 fails(?E, ?F)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- question 1(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- question 1(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- question 1(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

### group(?C, ?D)

- group(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- group(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- group(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- group(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

### key(?E, ?F)

- key(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])
- key(\[s, i, l, e, n, t\], \[e, i, l, n, s, t\])
- key(\[e, n, l, i, s, t\], \[e, i, l, n, s, t\])
- key(\[s, t, o, n, e\], \[e, n, o, s, t\])
- key(\[t, o, n, e, s\], \[e, n, o, s, t\])
- key(\[n, o, t, e, s\], \[e, n, o, s, t\])
- key(\[o, n, s, e, t\], \[e, n, o, s, t\])
- key(\[a, p, p, l, e\], \[a, e, l, p, p\])
- key(\[b, e, l, o, w\], \[b, e, l, o, w\])
- key(\[e, l, b, o, w\], \[b, e, l, o, w\])
- key(\[b, o, w, e, l\], \[b, e, l, o, w\])
- key(\[n, i, g, h, t\], \[g, h, i, n, t\])
- key(\[t, h, i, n, g\], \[g, h, i, n, t\])
- key(\[t, a, b, l, e\], \[a, b, e, l, t\])

### key(?G, \[e, i, l, n, s, t\])

- key(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])
- key(\[s, i, l, e, n, t\], \[e, i, l, n, s, t\])
- key(\[e, n, l, i, s, t\], \[e, i, l, n, s, t\])

### md:list(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\], ?H)

- md:list(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

### md:length(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\], ?I)

- md:length(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\], 3)

### md:list(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Yes.

### key(?G, \[e, n, o, s, t\])

- key(\[s, t, o, n, e\], \[e, n, o, s, t\])
- key(\[t, o, n, e, s\], \[e, n, o, s, t\])
- key(\[n, o, t, e, s\], \[e, n, o, s, t\])
- key(\[o, n, s, e, t\], \[e, n, o, s, t\])

### md:list(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\], ?H)

- md:list(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

### md:length(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\], ?I)

- md:length(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\], 4)

### md:list(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### key(?G, \[a, e, l, p, p\])

- key(\[a, p, p, l, e\], \[a, e, l, p, p\])

### md:list(\[\[a, p, p, l, e\]\], ?H)

- md:list(\[\[a, p, p, l, e\]\], \[\[a, p, p, l, e\]\])

### md:length(\[\[a, p, p, l, e\]\], ?I)

- md:length(\[\[a, p, p, l, e\]\], 1)

### md:list(\[\[a, p, p, l, e\]\])

Yes.

### key(?G, \[b, e, l, o, w\])

- key(\[b, e, l, o, w\], \[b, e, l, o, w\])
- key(\[e, l, b, o, w\], \[b, e, l, o, w\])
- key(\[b, o, w, e, l\], \[b, e, l, o, w\])

### md:list(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\], ?H)

- md:list(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

### md:length(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\], ?I)

- md:length(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\], 3)

### md:list(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

Yes.

### key(?G, \[g, h, i, n, t\])

- key(\[n, i, g, h, t\], \[g, h, i, n, t\])
- key(\[t, h, i, n, g\], \[g, h, i, n, t\])

### md:list(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\], ?H)

- md:list(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

### md:length(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\], ?I)

- md:length(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\], 2)

### md:list(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

Yes.

### key(?G, \[a, b, e, l, t\])

- key(\[t, a, b, l, e\], \[a, b, e, l, t\])

### md:list(\[\[t, a, b, l, e\]\], ?H)

- md:list(\[\[t, a, b, l, e\]\], \[\[t, a, b, l, e\]\])

### md:length(\[\[t, a, b, l, e\]\], ?I)

- md:length(\[\[t, a, b, l, e\]\], 1)

### md:list(\[\[t, a, b, l, e\]\])

Yes.

### letter(\[l, i, s, t, e, n\], ?J, ?K)

- letter(\[l, i, s, t, e, n\], 5, l)
- letter(\[l, i, s, t, e, n\], 4, i)
- letter(\[l, i, s, t, e, n\], 3, s)
- letter(\[l, i, s, t, e, n\], 2, t)
- letter(\[l, i, s, t, e, n\], 1, e)
- letter(\[l, i, s, t, e, n\], 0, n)

### md:list(\[e, i, l, n, s, t\], ?L)

- md:list(\[e, i, l, n, s, t\], \[e, i, l, n, s, t\])

### letter(\[s, i, l, e, n, t\], ?J, ?K)

- letter(\[s, i, l, e, n, t\], 5, s)
- letter(\[s, i, l, e, n, t\], 4, i)
- letter(\[s, i, l, e, n, t\], 3, l)
- letter(\[s, i, l, e, n, t\], 2, e)
- letter(\[s, i, l, e, n, t\], 1, n)
- letter(\[s, i, l, e, n, t\], 0, t)

### letter(\[e, n, l, i, s, t\], ?J, ?K)

- letter(\[e, n, l, i, s, t\], 5, e)
- letter(\[e, n, l, i, s, t\], 4, n)
- letter(\[e, n, l, i, s, t\], 3, l)
- letter(\[e, n, l, i, s, t\], 2, i)
- letter(\[e, n, l, i, s, t\], 1, s)
- letter(\[e, n, l, i, s, t\], 0, t)

### letter(\[s, t, o, n, e\], ?J, ?K)

- letter(\[s, t, o, n, e\], 4, s)
- letter(\[s, t, o, n, e\], 3, t)
- letter(\[s, t, o, n, e\], 2, o)
- letter(\[s, t, o, n, e\], 1, n)
- letter(\[s, t, o, n, e\], 0, e)

### md:list(\[e, n, o, s, t\], ?L)

- md:list(\[e, n, o, s, t\], \[e, n, o, s, t\])

### letter(\[t, o, n, e, s\], ?J, ?K)

- letter(\[t, o, n, e, s\], 4, t)
- letter(\[t, o, n, e, s\], 3, o)
- letter(\[t, o, n, e, s\], 2, n)
- letter(\[t, o, n, e, s\], 1, e)
- letter(\[t, o, n, e, s\], 0, s)

### letter(\[n, o, t, e, s\], ?J, ?K)

- letter(\[n, o, t, e, s\], 4, n)
- letter(\[n, o, t, e, s\], 3, o)
- letter(\[n, o, t, e, s\], 2, t)
- letter(\[n, o, t, e, s\], 1, e)
- letter(\[n, o, t, e, s\], 0, s)

### letter(\[o, n, s, e, t\], ?J, ?K)

- letter(\[o, n, s, e, t\], 4, o)
- letter(\[o, n, s, e, t\], 3, n)
- letter(\[o, n, s, e, t\], 2, s)
- letter(\[o, n, s, e, t\], 1, e)
- letter(\[o, n, s, e, t\], 0, t)

### letter(\[a, p, p, l, e\], ?J, ?K)

- letter(\[a, p, p, l, e\], 4, a)
- letter(\[a, p, p, l, e\], 3, p)
- letter(\[a, p, p, l, e\], 2, p)
- letter(\[a, p, p, l, e\], 1, l)
- letter(\[a, p, p, l, e\], 0, e)

### md:list(\[a, e, l, p, p\], ?L)

- md:list(\[a, e, l, p, p\], \[a, e, l, p, p\])

### letter(\[b, e, l, o, w\], ?J, ?K)

- letter(\[b, e, l, o, w\], 4, b)
- letter(\[b, e, l, o, w\], 3, e)
- letter(\[b, e, l, o, w\], 2, l)
- letter(\[b, e, l, o, w\], 1, o)
- letter(\[b, e, l, o, w\], 0, w)

### md:list(\[b, e, l, o, w\], ?L)

- md:list(\[b, e, l, o, w\], \[b, e, l, o, w\])

### letter(\[e, l, b, o, w\], ?J, ?K)

- letter(\[e, l, b, o, w\], 4, e)
- letter(\[e, l, b, o, w\], 3, l)
- letter(\[e, l, b, o, w\], 2, b)
- letter(\[e, l, b, o, w\], 1, o)
- letter(\[e, l, b, o, w\], 0, w)

### letter(\[b, o, w, e, l\], ?J, ?K)

- letter(\[b, o, w, e, l\], 4, b)
- letter(\[b, o, w, e, l\], 3, o)
- letter(\[b, o, w, e, l\], 2, w)
- letter(\[b, o, w, e, l\], 1, e)
- letter(\[b, o, w, e, l\], 0, l)

### letter(\[n, i, g, h, t\], ?J, ?K)

- letter(\[n, i, g, h, t\], 4, n)
- letter(\[n, i, g, h, t\], 3, i)
- letter(\[n, i, g, h, t\], 2, g)
- letter(\[n, i, g, h, t\], 1, h)
- letter(\[n, i, g, h, t\], 0, t)

### md:list(\[g, h, i, n, t\], ?L)

- md:list(\[g, h, i, n, t\], \[g, h, i, n, t\])

### letter(\[t, h, i, n, g\], ?J, ?K)

- letter(\[t, h, i, n, g\], 4, t)
- letter(\[t, h, i, n, g\], 3, h)
- letter(\[t, h, i, n, g\], 2, i)
- letter(\[t, h, i, n, g\], 1, n)
- letter(\[t, h, i, n, g\], 0, g)

### letter(\[t, a, b, l, e\], ?J, ?K)

- letter(\[t, a, b, l, e\], 4, t)
- letter(\[t, a, b, l, e\], 3, a)
- letter(\[t, a, b, l, e\], 2, b)
- letter(\[t, a, b, l, e\], 1, l)
- letter(\[t, a, b, l, e\], 0, e)

### md:list(\[a, b, e, l, t\], ?L)

- md:list(\[a, b, e, l, t\], \[a, b, e, l, t\])

### rest(?M, `[N, ...O]`)

- rest(\[l, i, s, t, e, n\], \[l, i, s, t, e, n\])
- rest(\[s, i, l, e, n, t\], \[s, i, l, e, n, t\])
- rest(\[e, n, l, i, s, t\], \[e, n, l, i, s, t\])
- rest(\[s, t, o, n, e\], \[s, t, o, n, e\])
- rest(\[t, o, n, e, s\], \[t, o, n, e, s\])
- rest(\[n, o, t, e, s\], \[n, o, t, e, s\])
- rest(\[o, n, s, e, t\], \[o, n, s, e, t\])
- rest(\[a, p, p, l, e\], \[a, p, p, l, e\])
- rest(\[b, e, l, o, w\], \[b, e, l, o, w\])
- rest(\[e, l, b, o, w\], \[e, l, b, o, w\])
- rest(\[b, o, w, e, l\], \[b, o, w, e, l\])
- rest(\[n, i, g, h, t\], \[n, i, g, h, t\])
- rest(\[t, h, i, n, g\], \[t, h, i, n, g\])
- rest(\[t, a, b, l, e\], \[t, a, b, l, e\])
- rest(\[l, i, s, t, e, n\], \[i, s, t, e, n\])
- rest(\[s, i, l, e, n, t\], \[i, l, e, n, t\])
- rest(\[e, n, l, i, s, t\], \[n, l, i, s, t\])
- rest(\[s, t, o, n, e\], \[t, o, n, e\])
- rest(\[t, o, n, e, s\], \[o, n, e, s\])
- rest(\[n, o, t, e, s\], \[o, t, e, s\])
- rest(\[o, n, s, e, t\], \[n, s, e, t\])
- rest(\[a, p, p, l, e\], \[p, p, l, e\])
- rest(\[b, e, l, o, w\], \[e, l, o, w\])
- rest(\[e, l, b, o, w\], \[l, b, o, w\])
- rest(\[b, o, w, e, l\], \[o, w, e, l\])
- rest(\[n, i, g, h, t\], \[i, g, h, t\])
- rest(\[t, h, i, n, g\], \[h, i, n, g\])
- rest(\[t, a, b, l, e\], \[a, b, l, e\])
- rest(\[l, i, s, t, e, n\], \[s, t, e, n\])
- rest(\[s, i, l, e, n, t\], \[l, e, n, t\])
- rest(\[e, n, l, i, s, t\], \[l, i, s, t\])
- rest(\[s, t, o, n, e\], \[o, n, e\])
- rest(\[t, o, n, e, s\], \[n, e, s\])
- rest(\[n, o, t, e, s\], \[t, e, s\])
- rest(\[o, n, s, e, t\], \[s, e, t\])
- rest(\[a, p, p, l, e\], \[p, l, e\])
- rest(\[b, e, l, o, w\], \[l, o, w\])
- rest(\[e, l, b, o, w\], \[b, o, w\])
- rest(\[b, o, w, e, l\], \[w, e, l\])
- rest(\[n, i, g, h, t\], \[g, h, t\])
- rest(\[t, h, i, n, g\], \[i, n, g\])
- rest(\[t, a, b, l, e\], \[b, l, e\])
- rest(\[l, i, s, t, e, n\], \[t, e, n\])
- rest(\[s, i, l, e, n, t\], \[e, n, t\])
- rest(\[e, n, l, i, s, t\], \[i, s, t\])
- rest(\[s, t, o, n, e\], \[n, e\])
- rest(\[t, o, n, e, s\], \[e, s\])
- rest(\[n, o, t, e, s\], \[e, s\])
- rest(\[o, n, s, e, t\], \[e, t\])
- rest(\[a, p, p, l, e\], \[l, e\])
- rest(\[b, e, l, o, w\], \[o, w\])
- rest(\[e, l, b, o, w\], \[o, w\])
- rest(\[b, o, w, e, l\], \[e, l\])
- rest(\[n, i, g, h, t\], \[h, t\])
- rest(\[t, h, i, n, g\], \[n, g\])
- rest(\[t, a, b, l, e\], \[l, e\])
- rest(\[l, i, s, t, e, n\], \[e, n\])
- rest(\[s, i, l, e, n, t\], \[n, t\])
- rest(\[e, n, l, i, s, t\], \[s, t\])
- rest(\[s, t, o, n, e\], \[e\])
- rest(\[t, o, n, e, s\], \[s\])
- rest(\[n, o, t, e, s\], \[s\])
- rest(\[o, n, s, e, t\], \[t\])
- rest(\[a, p, p, l, e\], \[e\])
- rest(\[b, e, l, o, w\], \[w\])
- rest(\[e, l, b, o, w\], \[w\])
- rest(\[b, o, w, e, l\], \[l\])
- rest(\[n, i, g, h, t\], \[t\])
- rest(\[t, h, i, n, g\], \[g\])
- rest(\[t, a, b, l, e\], \[e\])
- rest(\[l, i, s, t, e, n\], \[n\])
- rest(\[s, i, l, e, n, t\], \[t\])
- rest(\[e, n, l, i, s, t\], \[t\])

### md:length(\[i, s, t, e, n\], ?P)

- md:length(\[i, s, t, e, n\], 5)

### md:list(\[i, s, t, e, n\])

Yes.

### md:length(\[i, l, e, n, t\], ?P)

- md:length(\[i, l, e, n, t\], 5)

### md:list(\[i, l, e, n, t\])

Yes.

### md:length(\[n, l, i, s, t\], ?P)

- md:length(\[n, l, i, s, t\], 5)

### md:list(\[n, l, i, s, t\])

Yes.

### md:length(\[t, o, n, e\], ?P)

- md:length(\[t, o, n, e\], 4)

### md:list(\[t, o, n, e\])

Yes.

### md:length(\[o, n, e, s\], ?P)

- md:length(\[o, n, e, s\], 4)

### md:list(\[o, n, e, s\])

Yes.

### md:length(\[o, t, e, s\], ?P)

- md:length(\[o, t, e, s\], 4)

### md:list(\[o, t, e, s\])

Yes.

### md:length(\[n, s, e, t\], ?P)

- md:length(\[n, s, e, t\], 4)

### md:list(\[n, s, e, t\])

Yes.

### md:length(\[p, p, l, e\], ?P)

- md:length(\[p, p, l, e\], 4)

### md:list(\[p, p, l, e\])

Yes.

### md:length(\[e, l, o, w\], ?P)

- md:length(\[e, l, o, w\], 4)

### md:list(\[e, l, o, w\])

Yes.

### md:length(\[l, b, o, w\], ?P)

- md:length(\[l, b, o, w\], 4)

### md:list(\[l, b, o, w\])

Yes.

### md:length(\[o, w, e, l\], ?P)

- md:length(\[o, w, e, l\], 4)

### md:list(\[o, w, e, l\])

Yes.

### md:length(\[i, g, h, t\], ?P)

- md:length(\[i, g, h, t\], 4)

### md:list(\[i, g, h, t\])

Yes.

### md:length(\[h, i, n, g\], ?P)

- md:length(\[h, i, n, g\], 4)

### md:list(\[h, i, n, g\])

Yes.

### md:length(\[a, b, l, e\], ?P)

- md:length(\[a, b, l, e\], 4)

### md:list(\[a, b, l, e\])

Yes.

### md:length(\[s, t, e, n\], ?P)

- md:length(\[s, t, e, n\], 4)

### md:list(\[s, t, e, n\])

Yes.

### md:length(\[l, e, n, t\], ?P)

- md:length(\[l, e, n, t\], 4)

### md:list(\[l, e, n, t\])

Yes.

### md:length(\[l, i, s, t\], ?P)

- md:length(\[l, i, s, t\], 4)

### md:list(\[l, i, s, t\])

Yes.

### md:length(\[o, n, e\], ?P)

- md:length(\[o, n, e\], 3)

### md:list(\[o, n, e\])

Yes.

### md:length(\[n, e, s\], ?P)

- md:length(\[n, e, s\], 3)

### md:list(\[n, e, s\])

Yes.

### md:length(\[t, e, s\], ?P)

- md:length(\[t, e, s\], 3)

### md:list(\[t, e, s\])

Yes.

### md:length(\[s, e, t\], ?P)

- md:length(\[s, e, t\], 3)

### md:list(\[s, e, t\])

Yes.

### md:length(\[p, l, e\], ?P)

- md:length(\[p, l, e\], 3)

### md:list(\[p, l, e\])

Yes.

### md:length(\[l, o, w\], ?P)

- md:length(\[l, o, w\], 3)

### md:list(\[l, o, w\])

Yes.

### md:length(\[b, o, w\], ?P)

- md:length(\[b, o, w\], 3)

### md:list(\[b, o, w\])

Yes.

### md:length(\[w, e, l\], ?P)

- md:length(\[w, e, l\], 3)

### md:list(\[w, e, l\])

Yes.

### md:length(\[g, h, t\], ?P)

- md:length(\[g, h, t\], 3)

### md:list(\[g, h, t\])

Yes.

### md:length(\[i, n, g\], ?P)

- md:length(\[i, n, g\], 3)

### md:list(\[i, n, g\])

Yes.

### md:length(\[b, l, e\], ?P)

- md:length(\[b, l, e\], 3)

### md:list(\[b, l, e\])

Yes.

### md:length(\[t, e, n\], ?P)

- md:length(\[t, e, n\], 3)

### md:list(\[t, e, n\])

Yes.

### md:length(\[e, n, t\], ?P)

- md:length(\[e, n, t\], 3)

### md:list(\[e, n, t\])

Yes.

### md:length(\[i, s, t\], ?P)

- md:length(\[i, s, t\], 3)

### md:list(\[i, s, t\])

Yes.

### md:length(\[n, e\], ?P)

- md:length(\[n, e\], 2)

### md:list(\[n, e\])

Yes.

### md:length(\[e, s\], ?P)

- md:length(\[e, s\], 2)

### md:list(\[e, s\])

Yes.

### md:length(\[e, t\], ?P)

- md:length(\[e, t\], 2)

### md:list(\[e, t\])

Yes.

### md:length(\[l, e\], ?P)

- md:length(\[l, e\], 2)

### md:list(\[l, e\])

Yes.

### md:length(\[o, w\], ?P)

- md:length(\[o, w\], 2)

### md:list(\[o, w\])

Yes.

### md:length(\[e, l\], ?P)

- md:length(\[e, l\], 2)

### md:list(\[e, l\])

Yes.

### md:length(\[h, t\], ?P)

- md:length(\[h, t\], 2)

### md:list(\[h, t\])

Yes.

### md:length(\[n, g\], ?P)

- md:length(\[n, g\], 2)

### md:list(\[n, g\])

Yes.

### md:length(\[e, n\], ?P)

- md:length(\[e, n\], 2)

### md:list(\[e, n\])

Yes.

### md:length(\[n, t\], ?P)

- md:length(\[n, t\], 2)

### md:list(\[n, t\])

Yes.

### md:length(\[s, t\], ?P)

- md:length(\[s, t\], 2)

### md:list(\[s, t\])

Yes.

### md:length(\[e\], ?P)

- md:length(\[e\], 1)

### md:list(\[e\])

Yes.

### md:length(\[s\], ?P)

- md:length(\[s\], 1)

### md:list(\[s\])

Yes.

### md:length(\[t\], ?P)

- md:length(\[t\], 1)

### md:list(\[t\])

Yes.

### md:length(\[w\], ?P)

- md:length(\[w\], 1)

### md:list(\[w\])

Yes.

### md:length(\[l\], ?P)

- md:length(\[l\], 1)

### md:list(\[l\])

Yes.

### md:length(\[g\], ?P)

- md:length(\[g\], 1)

### md:list(\[g\])

Yes.

### md:length(\[n\], ?P)

- md:length(\[n\], 1)

### md:list(\[n\])

Yes.

### md:length("\[\]", ?P)

- md:length("\[\]", 0)

### md:list("\[\]")

Yes.

### check 1 holds(?Q, ?R)

- check 1 holds(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])
- check 1 holds(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])
- check 1 holds(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])
- check 1 holds(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

### md:in(\[l, i, s, t, e, n\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Yes.

### md:member(\[l, i, s, t, e, n\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Yes.

### md:member(\[l, i, s, t, e, n\], \[\[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Yes.

### md:member(\[l, i, s, t, e, n\], \[\[s, i, l, e, n, t\]\])

No.

### md:member(\[l, i, s, t, e, n\], "\[\]")

No.

### md:length(\[l, i, s, t, e, n\], ?S)

- md:length(\[l, i, s, t, e, n\], 6)

### md:list(\[l, i, s, t, e, n\])

Yes.

### md:length(\[e, i, l, n, s, t\], 6)

Yes.

### md:list(\[e, i, l, n, s, t\])

Yes.

### md:count(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\], ?T)

- md:count(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\], 3)

### md:length(\[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\], 3)

Yes.

### md:in(\[s, i, l, e, n, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Yes.

### md:member(\[s, i, l, e, n, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Yes.

### md:member(\[s, i, l, e, n, t\], \[\[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Yes.

### md:member(\[s, i, l, e, n, t\], \[\[s, i, l, e, n, t\]\])

Yes.

### md:member(\[s, i, l, e, n, t\], "\[\]")

No.

### md:length(\[s, i, l, e, n, t\], ?S)

- md:length(\[s, i, l, e, n, t\], 6)

### md:list(\[s, i, l, e, n, t\])

Yes.

### md:in(\[e, n, l, i, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Yes.

### md:member(\[e, n, l, i, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Yes.

### md:member(\[e, n, l, i, s, t\], \[\[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

No.

### md:member(\[e, n, l, i, s, t\], \[\[s, i, l, e, n, t\]\])

No.

### md:member(\[e, n, l, i, s, t\], "\[\]")

No.

### md:length(\[e, n, l, i, s, t\], ?S)

- md:length(\[e, n, l, i, s, t\], 6)

### md:list(\[e, n, l, i, s, t\])

Yes.

### md:in(\[s, t, o, n, e\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[s, t, o, n, e\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[s, t, o, n, e\], \[\[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[s, t, o, n, e\], \[\[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[s, t, o, n, e\], \[\[t, o, n, e, s\]\])

No.

### md:member(\[s, t, o, n, e\], "\[\]")

No.

### md:length(\[s, t, o, n, e\], ?S)

- md:length(\[s, t, o, n, e\], 5)

### md:list(\[s, t, o, n, e\])

Yes.

### md:length(\[e, n, o, s, t\], 5)

Yes.

### md:list(\[e, n, o, s, t\])

Yes.

### md:count(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\], ?T)

- md:count(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\], 4)

### md:length(\[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\], 4)

Yes.

### md:in(\[t, o, n, e, s\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[t, o, n, e, s\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[t, o, n, e, s\], \[\[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[t, o, n, e, s\], \[\[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[t, o, n, e, s\], \[\[t, o, n, e, s\]\])

Yes.

### md:member(\[t, o, n, e, s\], "\[\]")

No.

### md:length(\[t, o, n, e, s\], ?S)

- md:length(\[t, o, n, e, s\], 5)

### md:list(\[t, o, n, e, s\])

Yes.

### md:in(\[n, o, t, e, s\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[n, o, t, e, s\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[n, o, t, e, s\], \[\[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

No.

### md:member(\[n, o, t, e, s\], \[\[s, t, o, n, e\], \[t, o, n, e, s\]\])

No.

### md:member(\[n, o, t, e, s\], \[\[t, o, n, e, s\]\])

No.

### md:member(\[n, o, t, e, s\], "\[\]")

No.

### md:length(\[n, o, t, e, s\], ?S)

- md:length(\[n, o, t, e, s\], 5)

### md:list(\[n, o, t, e, s\])

Yes.

### md:in(\[o, n, s, e, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[o, n, s, e, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[o, n, s, e, t\], \[\[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### md:member(\[o, n, s, e, t\], \[\[s, t, o, n, e\], \[t, o, n, e, s\]\])

No.

### md:member(\[o, n, s, e, t\], \[\[t, o, n, e, s\]\])

No.

### md:member(\[o, n, s, e, t\], "\[\]")

No.

### md:length(\[o, n, s, e, t\], ?S)

- md:length(\[o, n, s, e, t\], 5)

### md:list(\[o, n, s, e, t\])

Yes.

### md:in(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

Yes.

### md:member(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

Yes.

### md:member(\[b, e, l, o, w\], \[\[b, o, w, e, l\], \[e, l, b, o, w\]\])

No.

### md:member(\[b, e, l, o, w\], \[\[e, l, b, o, w\]\])

No.

### md:member(\[b, e, l, o, w\], "\[\]")

No.

### md:length(\[b, e, l, o, w\], ?S)

- md:length(\[b, e, l, o, w\], 5)

### md:list(\[b, e, l, o, w\])

Yes.

### md:length(\[b, e, l, o, w\], 5)

Yes.

### md:count(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\], ?T)

- md:count(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\], 3)

### md:length(\[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\], 3)

Yes.

### md:in(\[e, l, b, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

Yes.

### md:member(\[e, l, b, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

Yes.

### md:member(\[e, l, b, o, w\], \[\[b, o, w, e, l\], \[e, l, b, o, w\]\])

Yes.

### md:member(\[e, l, b, o, w\], \[\[e, l, b, o, w\]\])

Yes.

### md:member(\[e, l, b, o, w\], "\[\]")

No.

### md:length(\[e, l, b, o, w\], ?S)

- md:length(\[e, l, b, o, w\], 5)

### md:list(\[e, l, b, o, w\])

Yes.

### md:in(\[b, o, w, e, l\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

Yes.

### md:member(\[b, o, w, e, l\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

Yes.

### md:member(\[b, o, w, e, l\], \[\[b, o, w, e, l\], \[e, l, b, o, w\]\])

Yes.

### md:member(\[b, o, w, e, l\], \[\[e, l, b, o, w\]\])

No.

### md:member(\[b, o, w, e, l\], "\[\]")

No.

### md:length(\[b, o, w, e, l\], ?S)

- md:length(\[b, o, w, e, l\], 5)

### md:list(\[b, o, w, e, l\])

Yes.

### md:in(\[n, i, g, h, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

Yes.

### md:member(\[n, i, g, h, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

Yes.

### md:member(\[n, i, g, h, t\], \[\[t, h, i, n, g\]\])

No.

### md:member(\[n, i, g, h, t\], "\[\]")

No.

### md:length(\[n, i, g, h, t\], ?S)

- md:length(\[n, i, g, h, t\], 5)

### md:list(\[n, i, g, h, t\])

Yes.

### md:length(\[g, h, i, n, t\], 5)

Yes.

### md:list(\[g, h, i, n, t\])

Yes.

### md:count(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\], ?T)

- md:count(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\], 2)

### md:length(\[\[n, i, g, h, t\], \[t, h, i, n, g\]\], 2)

Yes.

### md:in(\[t, h, i, n, g\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

Yes.

### md:member(\[t, h, i, n, g\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

Yes.

### md:member(\[t, h, i, n, g\], \[\[t, h, i, n, g\]\])

Yes.

### md:member(\[t, h, i, n, g\], "\[\]")

No.

### md:length(\[t, h, i, n, g\], ?S)

- md:length(\[t, h, i, n, g\], 5)

### md:list(\[t, h, i, n, g\])

Yes.

### check 1 fails(?U, ?V)

No answers.

### check 1 holds(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Yes.

### check 1 holds(\[e, n, o, s, t\], \[\[n, o, t, e, s\], \[o, n, s, e, t\], \[s, t, o, n, e\], \[t, o, n, e, s\]\])

Yes.

### check 1 holds(\[b, e, l, o, w\], \[\[b, e, l, o, w\], \[b, o, w, e, l\], \[e, l, b, o, w\]\])

Yes.

### check 1 holds(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

Yes.

### check 2 holds(?W, ?X)

- check 2 holds(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])
- check 2 holds(\[s, i, l, e, n, t\], \[e, i, l, n, s, t\])
- check 2 holds(\[e, n, l, i, s, t\], \[e, i, l, n, s, t\])
- check 2 holds(\[s, t, o, n, e\], \[e, n, o, s, t\])
- check 2 holds(\[t, o, n, e, s\], \[e, n, o, s, t\])
- check 2 holds(\[n, o, t, e, s\], \[e, n, o, s, t\])
- check 2 holds(\[o, n, s, e, t\], \[e, n, o, s, t\])
- check 2 holds(\[a, p, p, l, e\], \[a, e, l, p, p\])
- check 2 holds(\[b, e, l, o, w\], \[b, e, l, o, w\])
- check 2 holds(\[e, l, b, o, w\], \[b, e, l, o, w\])
- check 2 holds(\[b, o, w, e, l\], \[b, e, l, o, w\])
- check 2 holds(\[n, i, g, h, t\], \[g, h, i, n, t\])
- check 2 holds(\[t, h, i, n, g\], \[g, h, i, n, t\])
- check 2 holds(\[t, a, b, l, e\], \[a, b, e, l, t\])

### md:length(\[e, i, l, n, s, t\], ?Y)

- md:length(\[e, i, l, n, s, t\], 6)

### md:length(\[l, i, s, t, e, n\], 6)

Yes.

### md:length(\[s, i, l, e, n, t\], 6)

Yes.

### md:length(\[e, n, l, i, s, t\], 6)

Yes.

### md:length(\[e, n, o, s, t\], ?Y)

- md:length(\[e, n, o, s, t\], 5)

### md:length(\[s, t, o, n, e\], 5)

Yes.

### md:length(\[t, o, n, e, s\], 5)

Yes.

### md:length(\[n, o, t, e, s\], 5)

Yes.

### md:length(\[o, n, s, e, t\], 5)

Yes.

### md:length(\[a, e, l, p, p\], ?Y)

- md:length(\[a, e, l, p, p\], 5)

### md:list(\[a, e, l, p, p\])

Yes.

### md:length(\[a, p, p, l, e\], 5)

Yes.

### md:list(\[a, p, p, l, e\])

Yes.

### md:length(\[e, l, b, o, w\], 5)

Yes.

### md:length(\[b, o, w, e, l\], 5)

Yes.

### md:length(\[g, h, i, n, t\], ?Y)

- md:length(\[g, h, i, n, t\], 5)

### md:length(\[n, i, g, h, t\], 5)

Yes.

### md:length(\[t, h, i, n, g\], 5)

Yes.

### md:length(\[a, b, e, l, t\], ?Y)

- md:length(\[a, b, e, l, t\], 5)

### md:list(\[a, b, e, l, t\])

Yes.

### md:length(\[t, a, b, l, e\], 5)

Yes.

### md:list(\[t, a, b, l, e\])

Yes.

### check 2 fails(?Z, ?A1)

No answers.

### check 2 holds(\[l, i, s, t, e, n\], \[e, i, l, n, s, t\])

Yes.

### check 2 holds(\[s, i, l, e, n, t\], \[e, i, l, n, s, t\])

Yes.

### check 2 holds(\[e, n, l, i, s, t\], \[e, i, l, n, s, t\])

Yes.

### check 2 holds(\[s, t, o, n, e\], \[e, n, o, s, t\])

Yes.

### check 2 holds(\[t, o, n, e, s\], \[e, n, o, s, t\])

Yes.

### check 2 holds(\[n, o, t, e, s\], \[e, n, o, s, t\])

Yes.

### check 2 holds(\[o, n, s, e, t\], \[e, n, o, s, t\])

Yes.

### check 2 holds(\[a, p, p, l, e\], \[a, e, l, p, p\])

Yes.

### check 2 holds(\[b, e, l, o, w\], \[b, e, l, o, w\])

Yes.

### check 2 holds(\[e, l, b, o, w\], \[b, e, l, o, w\])

Yes.

### check 2 holds(\[b, o, w, e, l\], \[b, e, l, o, w\])

Yes.

### check 2 holds(\[n, i, g, h, t\], \[g, h, i, n, t\])

Yes.

### check 2 holds(\[t, h, i, n, g\], \[g, h, i, n, t\])

Yes.

### check 2 holds(\[t, a, b, l, e\], \[a, b, e, l, t\])

Yes.

### key(\[a, p, p, l, e\], \[a, e, l, p, p\])

Yes.

### group(\[e, i, l, n, s, t\], \[\[e, n, l, i, s, t\], \[l, i, s, t, e, n\], \[s, i, l, e, n, t\]\])

Yes.

### group(\[g, h, i, n, t\], \[\[n, i, g, h, t\], \[t, h, i, n, g\]\])

Yes.

### group(\[a, b, e, l, t\], \[\[t, a, b, l, e\]\])

No.
