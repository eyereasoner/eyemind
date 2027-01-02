# Proof in Logic Markdown

## Answers

### note(?note, ?s, ?p, ?o)

- note(t, a, name, Alice)

### author(?s, ?who)

- author(a, Bob)

### written(?s, ?day)

- written(a, 2021-07-07)

### about(?who, ?s)

- about(Bob, a)
- about(Eve, a)

## Check results

### author(?s, ?who)

- [x] author(a, Bob)

### written(?s, ?day)

- [x] written(a, 2021-07-07)

## Steps

### question 1(t, a, name, Alice)

Clause 12, line 48:

?note = t, ?s = a, ?p = name, ?o = Alice

- note(t, a, name, Alice)

### note(t, a, name, Alice)

Clause 8, line 24:

?s = a, ?p = name, ?o = Alice, ?note = t

- stands(a, name, Alice)
- quotes(t, \[a, name, Alice\])

### question 2(a, Bob)

Clause 14, line 49:

?s = a, ?who = Bob

- author(a, Bob)

### author(a, Bob)

Clause 9, line 29:

?note = t, ?s = a, ?p = name, ?o = Alice, ?who = Bob

- note(t, a, name, Alice)
- writer(t, Bob)

### question 3(a, 2021-07-07)

Clause 16, line 50:

?s = a, ?day = 2021-07-07

- written(a, 2021-07-07)

### written(a, 2021-07-07)

Clause 10, line 34:

?note = t, ?s = a, ?p = name, ?o = Alice, ?day = 2021-07-07

- note(t, a, name, Alice)
- date(t, 2021-07-07)

### question 4(Bob, a)

Clause 18, line 51:

?who = Bob, ?s = a

- about(Bob, a)

### about(Bob, a)

Clause 11, line 41:

?note = t, ?who = Bob, ?s = a, ?p = name, ?o = Alice

- writer(t, Bob)
- quotes(t, \[a, name, Alice\])

### question 4(Eve, a)

Clause 18, line 51:

?who = Eve, ?s = a

- about(Eve, a)

### about(Eve, a)

Clause 11, line 41:

?note = u, ?who = Eve, ?s = a, ?p = name, ?o = Alicia

- writer(u, Eve)
- quotes(u, \[a, name, Alicia\])

### check 1 holds(a, Bob)

Clause 20, line 57:

?s = a, ?who = Bob, ?p = ?A, ?o = ?B, `List0` = \[\[name, Alice\]\], `Total0` = 1

- author(a, Bob)
- about(Bob, a)
- every \[?A, ?B\] for stands(a, ?A, ?B): \[\[name, Alice\]\]
- 1 = count(\[\[name, Alice\]\])
- 1 \> 0

### check 2 holds(a, 2021-07-07)

Clause 24, line 62:

?s = a, ?day = 2021-07-07, ?note = ?C, `List0` = \[t\], `Total0` = 1, ?any = ?D, `List1` = \[2021-07-07\], `Total1` = 1, ?who = ?E, `List2` = \[Bob\]

- written(a, 2021-07-07)
- every ?C for date(?C, 2021-07-07): \[t\]
- 1 = count(\[t\])
- 1 = 1
- every ?D for written(a, ?D): \[2021-07-07\]
- 1 = count(\[2021-07-07\])
- every ?E for author(a, ?E): \[Bob\]
- 1 = count(\[Bob\])

## Derived facts

### question 1(?F, ?G, ?H, ?I)

- question 1(t, a, name, Alice)

### note(?F, ?G, ?H, ?I)

- note(t, a, name, Alice)

### question 2(?F, ?G)

- question 2(a, Bob)

### author(?F, ?G)

- author(a, Bob)

### question 3(?F, ?G)

- question 3(a, 2021-07-07)

### written(?F, ?G)

- written(a, 2021-07-07)

### question 4(?F, ?G)

- question 4(Bob, a)
- question 4(Eve, a)

### about(?F, ?G)

- about(Bob, a)
- about(Eve, a)

### check 1 holds(?F, ?G)

- check 1 holds(a, Bob)

### check 1 fails(?F, ?G)

No answers.

### check 2 holds(?F, ?G)

- check 2 holds(a, 2021-07-07)

### check 2 fails(?F, ?G)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(t, a, name, Alice)

### note(?E, ?F, ?G, ?H)

- note(t, a, name, Alice)

### question 2(?I, ?J)

- question 2(a, Bob)

### author(?K, ?L)

- author(a, Bob)

### question 3(?M, ?N)

- question 3(a, 2021-07-07)

### written(?O, ?P)

- written(a, 2021-07-07)

### question 4(?Q, ?R)

- question 4(Bob, a)
- question 4(Eve, a)

### about(?S, ?T)

- about(Bob, a)
- about(Eve, a)

### check 1 holds(?U, ?V)

- check 1 holds(a, Bob)

### about(Bob, a)

Yes.

### md:count(\[\[name, Alice\]\], ?W)

- md:count(\[\[name, Alice\]\], 1)

### md:compare(gt, 1, 0)

Yes.

### md:order(1, 0, ?X)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?Y)

- md:srl\_compare(1, 0, "\>")

### check 1 fails(?Z, ?A1)

No answers.

### check 1 holds(a, Bob)

Yes.

### check 2 holds(?B1, ?C1)

- check 2 holds(a, 2021-07-07)

### md:count(\[t\], ?D1)

- md:count(\[t\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?E1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?F1)

- md:srl\_compare(1, 1, "=")

### written(a, ?G1)

- written(a, 2021-07-07)

### md:count(\[2021-07-07\], ?H1)

- md:count(\[2021-07-07\], 1)

### author(a, ?I1)

- author(a, Bob)

### md:count(\[Bob\], 1)

Yes.

### check 2 fails(?J1, ?K1)

No answers.

### check 2 holds(a, 2021-07-07)

Yes.

### note(t, a, name, Alice)

Yes.

### note(u, a, name, Alicia)

No.

### author(a, Bob)

Yes.

### author(a, Eve)

No.

### written(a, 2021-07-07)

Yes.

### about(Eve, a)

Yes.
