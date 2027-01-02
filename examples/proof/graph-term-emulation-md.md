# Proof in Logic Markdown

## Answers

### social(?bundle)

- social(g1)

### mentions(?bundle, ?who)

- mentions(g1, Alice)
- mentions(g2, Alice)
- mentions(g1, Bob)
- mentions(g2, tea)
- mentions(g1, Carol)

### topic(?note, ?who)

- topic(note 1, Alice)
- topic(note 1, Bob)
- topic(note 1, Carol)

## Check results

### mentions(?bundle, ?who)

- [x] mentions(g1, Alice)
- [x] mentions(g2, Alice)
- [x] mentions(g1, Bob)
- [x] mentions(g2, tea)
- [x] mentions(g1, Carol)

### social(?bundle)

- [x] social(g1)

## Steps

### question 1(g1)

Clause 11, line 54:

?bundle = g1

- social(g1)

### social(g1)

Clause 7, line 33:

?bundle = g1, ?s = Alice, ?o = Bob

- sentence(g1, Alice, knows, Bob)

### sentence(g1, Alice, knows, Bob)

Clause 6, line 29:

?bundle = g1, ?s = Alice, ?p = knows, ?o = Bob, ?more = \[\[Bob, knows, Carol\]\]

- rest(g1, \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])

### rest(g1, \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])

Clause 4, line 19:

?bundle = g1, ?sentences = \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\]

- bundle(g1, \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])

### sentence(g2, Alice, likes, tea)

Clause 6, line 29:

?bundle = g2, ?s = Alice, ?p = likes, ?o = tea, ?more = "\[\]"

- rest(g2, \[\[Alice, likes, tea\]\])

### rest(g2, \[\[Alice, likes, tea\]\])

Clause 4, line 19:

?bundle = g2, ?sentences = \[\[Alice, likes, tea\]\]

- bundle(g2, \[\[Alice, likes, tea\]\])

### sentence(g1, Bob, knows, Carol)

Clause 6, line 29:

?bundle = g1, ?s = Bob, ?p = knows, ?o = Carol, ?more = "\[\]"

- rest(g1, \[\[Bob, knows, Carol\]\])

### rest(g1, \[\[Bob, knows, Carol\]\])

Clause 5, line 23:

?bundle = g1, ?sentence = \[Alice, knows, Bob\], ?more = \[\[Bob, knows, Carol\]\]

- rest(g1, \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])

### rest(g2, "\[\]")

Clause 5, line 23:

?bundle = g2, ?sentence = \[Alice, likes, tea\], ?more = "\[\]"

- rest(g2, \[\[Alice, likes, tea\]\])

### rest(g1, "\[\]")

Clause 5, line 23:

?bundle = g1, ?sentence = \[Bob, knows, Carol\], ?more = "\[\]"

- rest(g1, \[\[Bob, knows, Carol\]\])

### question 2(g1, Alice)

Clause 13, line 55:

?bundle = g1, ?who = Alice

- mentions(g1, Alice)

### mentions(g1, Alice)

Clause 8, line 37:

?bundle = g1, ?who = Alice, ?p = knows, ?o = Bob

- sentence(g1, Alice, knows, Bob)

### question 2(g2, Alice)

Clause 13, line 55:

?bundle = g2, ?who = Alice

- mentions(g2, Alice)

### mentions(g2, Alice)

Clause 8, line 37:

?bundle = g2, ?who = Alice, ?p = likes, ?o = tea

- sentence(g2, Alice, likes, tea)

### question 2(g1, Bob)

Clause 13, line 55:

?bundle = g1, ?who = Bob

- mentions(g1, Bob)

### mentions(g1, Bob)

Clause 8, line 37:

?bundle = g1, ?who = Bob, ?p = knows, ?o = Carol

- sentence(g1, Bob, knows, Carol)

### question 2(g2, tea)

Clause 13, line 55:

?bundle = g2, ?who = tea

- mentions(g2, tea)

### mentions(g2, tea)

Clause 9, line 41:

?bundle = g2, ?s = Alice, ?p = likes, ?what = tea

- sentence(g2, Alice, likes, tea)

### question 2(g1, Carol)

Clause 13, line 55:

?bundle = g1, ?who = Carol

- mentions(g1, Carol)

### mentions(g1, Carol)

Clause 9, line 41:

?bundle = g1, ?s = Bob, ?p = knows, ?what = Carol

- sentence(g1, Bob, knows, Carol)

### question 3(note 1, Alice)

Clause 15, line 56:

?note = note 1, ?who = Alice

- topic(note 1, Alice)

### topic(note 1, Alice)

Clause 10, line 47:

?note = note 1, ?bundle = g1, ?who = Alice

- note(note 1, g1)
- mentions(g1, Alice)

### question 3(note 1, Bob)

Clause 15, line 56:

?note = note 1, ?who = Bob

- topic(note 1, Bob)

### topic(note 1, Bob)

Clause 10, line 47:

?note = note 1, ?bundle = g1, ?who = Bob

- note(note 1, g1)
- mentions(g1, Bob)

### question 3(note 1, Carol)

Clause 15, line 56:

?note = note 1, ?who = Carol

- topic(note 1, Carol)

### topic(note 1, Carol)

Clause 10, line 47:

?note = note 1, ?bundle = g1, ?who = Carol

- note(note 1, g1)
- mentions(g1, Carol)

### check 1 holds(g1, Alice)

Clause 17, line 62:

?bundle = g1, ?who = Alice, ?sentences = \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\], ?s = ?A, ?p = ?B, ?o = ?C, `List0` = \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\], `Total0` = 2

- mentions(g1, Alice)
- bundle(g1, \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])
- Alice not in \[knows, likes\]
- every \[?A, ?B, ?C\] for sentence(g1, ?A, ?B, ?C): \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\]
- 2 = count(\[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])
- 2 = length(\[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])

### check 1 holds(g2, Alice)

Clause 17, line 62:

?bundle = g2, ?who = Alice, ?sentences = \[\[Alice, likes, tea\]\], ?s = ?A, ?p = ?B, ?o = ?C, `List0` = \[\[Alice, likes, tea\]\], `Total0` = 1

- mentions(g2, Alice)
- bundle(g2, \[\[Alice, likes, tea\]\])
- Alice not in \[knows, likes\]
- every \[?A, ?B, ?C\] for sentence(g2, ?A, ?B, ?C): \[\[Alice, likes, tea\]\]
- 1 = count(\[\[Alice, likes, tea\]\])
- 1 = length(\[\[Alice, likes, tea\]\])

### check 1 holds(g1, Bob)

Clause 17, line 62:

?bundle = g1, ?who = Bob, ?sentences = \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\], ?s = ?A, ?p = ?B, ?o = ?C, `List0` = \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\], `Total0` = 2

- mentions(g1, Bob)
- bundle(g1, \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])
- Bob not in \[knows, likes\]
- every \[?A, ?B, ?C\] for sentence(g1, ?A, ?B, ?C): \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\]
- 2 = count(\[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])
- 2 = length(\[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])

### check 1 holds(g2, tea)

Clause 17, line 62:

?bundle = g2, ?who = tea, ?sentences = \[\[Alice, likes, tea\]\], ?s = ?A, ?p = ?B, ?o = ?C, `List0` = \[\[Alice, likes, tea\]\], `Total0` = 1

- mentions(g2, tea)
- bundle(g2, \[\[Alice, likes, tea\]\])
- tea not in \[knows, likes\]
- every \[?A, ?B, ?C\] for sentence(g2, ?A, ?B, ?C): \[\[Alice, likes, tea\]\]
- 1 = count(\[\[Alice, likes, tea\]\])
- 1 = length(\[\[Alice, likes, tea\]\])

### check 1 holds(g1, Carol)

Clause 17, line 62:

?bundle = g1, ?who = Carol, ?sentences = \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\], ?s = ?A, ?p = ?B, ?o = ?C, `List0` = \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\], `Total0` = 2

- mentions(g1, Carol)
- bundle(g1, \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])
- Carol not in \[knows, likes\]
- every \[?A, ?B, ?C\] for sentence(g1, ?A, ?B, ?C): \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\]
- 2 = count(\[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])
- 2 = length(\[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])

### check 2 holds(g1)

Clause 21, line 68:

?bundle = g1, ?who = ?D, `List0` = \[Alice, Bob, Carol\], `Total0` = 3

- social(g1)
- every ?D for mentions(g1, ?D): \[Alice, Bob, Carol\]
- 3 = count(\[Alice, Bob, Carol\])
- 3 \> 1

## Derived facts

### question 1(?E)

- question 1(g1)

### social(?E)

- social(g1)

### sentence(?E, ?F, ?G, ?H)

- sentence(g1, Alice, knows, Bob)
- sentence(g2, Alice, likes, tea)
- sentence(g1, Bob, knows, Carol)

### rest(?E, ?F)

- rest(g1, \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])
- rest(g2, \[\[Alice, likes, tea\]\])
- rest(g1, \[\[Bob, knows, Carol\]\])
- rest(g2, "\[\]")
- rest(g1, "\[\]")

### question 2(?E, ?F)

- question 2(g1, Alice)
- question 2(g2, Alice)
- question 2(g1, Bob)
- question 2(g2, tea)
- question 2(g1, Carol)

### mentions(?E, ?F)

- mentions(g1, Alice)
- mentions(g2, Alice)
- mentions(g1, Bob)
- mentions(g2, tea)
- mentions(g1, Carol)

### question 3(?E, ?F)

- question 3(note 1, Alice)
- question 3(note 1, Bob)
- question 3(note 1, Carol)

### topic(?E, ?F)

- topic(note 1, Alice)
- topic(note 1, Bob)
- topic(note 1, Carol)

### check 1 holds(?E, ?F)

- check 1 holds(g1, Alice)
- check 1 holds(g2, Alice)
- check 1 holds(g1, Bob)
- check 1 holds(g2, tea)
- check 1 holds(g1, Carol)

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E)

- check 2 holds(g1)

### check 2 fails(?E)

No answers.

## Calls

### question 1(?A)

- question 1(g1)

### social(?B)

- social(g1)

### sentence(?C, ?D, knows, ?E)

- sentence(g1, Alice, knows, Bob)
- sentence(g1, Bob, knows, Carol)

### rest(?F, `[[G, H, I], ...J]`)

- rest(g1, \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])
- rest(g2, \[\[Alice, likes, tea\]\])
- rest(g1, \[\[Bob, knows, Carol\]\])

### rest(?K, `[L, ...M]`)

- rest(g1, \[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])
- rest(g2, \[\[Alice, likes, tea\]\])
- rest(g1, \[\[Bob, knows, Carol\]\])

### question 2(?N, ?O)

- question 2(g1, Alice)
- question 2(g2, Alice)
- question 2(g1, Bob)
- question 2(g2, tea)
- question 2(g1, Carol)

### mentions(?P, ?Q)

- mentions(g1, Alice)
- mentions(g2, Alice)
- mentions(g1, Bob)
- mentions(g2, tea)
- mentions(g1, Carol)

### sentence(?R, ?S, ?T, ?U)

- sentence(g1, Alice, knows, Bob)
- sentence(g2, Alice, likes, tea)
- sentence(g1, Bob, knows, Carol)

### question 3(?V, ?W)

- question 3(note 1, Alice)
- question 3(note 1, Bob)
- question 3(note 1, Carol)

### topic(?X, ?Y)

- topic(note 1, Alice)
- topic(note 1, Bob)
- topic(note 1, Carol)

### mentions(g1, ?Z)

- mentions(g1, Alice)
- mentions(g1, Bob)
- mentions(g1, Carol)

### check 1 holds(?A1, ?B1)

- check 1 holds(g1, Alice)
- check 1 holds(g2, Alice)
- check 1 holds(g1, Bob)
- check 1 holds(g2, tea)
- check 1 holds(g1, Carol)

### md:in(Alice, \[knows, likes\])

No.

### md:list(\[knows, likes\])

Yes.

### md:member(Alice, \[knows, likes\])

No.

### md:member(Alice, \[likes\])

No.

### md:member(Alice, "\[\]")

No.

### sentence(g1, ?C1, ?D1, ?E1)

- sentence(g1, Alice, knows, Bob)
- sentence(g1, Bob, knows, Carol)

### md:count(\[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\], ?F1)

- md:count(\[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\], 2)

### md:length(\[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\], 2)

Yes.

### md:list(\[\[Alice, knows, Bob\], \[Bob, knows, Carol\]\])

Yes.

### sentence(g2, ?C1, ?D1, ?E1)

- sentence(g2, Alice, likes, tea)

### md:count(\[\[Alice, likes, tea\]\], ?F1)

- md:count(\[\[Alice, likes, tea\]\], 1)

### md:length(\[\[Alice, likes, tea\]\], 1)

Yes.

### md:list(\[\[Alice, likes, tea\]\])

Yes.

### md:in(Bob, \[knows, likes\])

No.

### md:member(Bob, \[knows, likes\])

No.

### md:member(Bob, \[likes\])

No.

### md:member(Bob, "\[\]")

No.

### md:in(tea, \[knows, likes\])

No.

### md:member(tea, \[knows, likes\])

No.

### md:member(tea, \[likes\])

No.

### md:member(tea, "\[\]")

No.

### md:in(Carol, \[knows, likes\])

No.

### md:member(Carol, \[knows, likes\])

No.

### md:member(Carol, \[likes\])

No.

### md:member(Carol, "\[\]")

No.

### check 1 fails(?G1, ?H1)

No answers.

### check 1 holds(g1, Alice)

Yes.

### check 1 holds(g2, Alice)

Yes.

### check 1 holds(g1, Bob)

Yes.

### check 1 holds(g2, tea)

Yes.

### check 1 holds(g1, Carol)

Yes.

### check 2 holds(?I1)

- check 2 holds(g1)

### md:count(\[Alice, Bob, Carol\], ?J1)

- md:count(\[Alice, Bob, Carol\], 3)

### check 2 fails(?K1)

No answers.

### check 2 holds(g1)

Yes.

### social(g1)

Yes.

### social(g2)

No.

### mentions(g1, Alice)

Yes.

### mentions(g1, Bob)

Yes.

### mentions(g1, Carol)

Yes.

### mentions(g2, Alice)

Yes.

### mentions(g2, tea)

Yes.

### topic(note 1, Carol)

Yes.

### topic(note 1, tea)

No.
