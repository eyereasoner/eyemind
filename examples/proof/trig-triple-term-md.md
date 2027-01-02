# Proof in Logic Markdown

## Answers

### holds(?s, ?p, ?o, ?notebook)

- holds(Bob, knows, Carol, the red notebook)
- holds(Bob, avoids, Carol, the blue notebook)
- holds(Bob, knows, Dan, the blue notebook)

### agreed(?s, ?p, ?o)

No answers.

## Check results

### holds(?s, ?p, ?o, ?notebook)

- [x] holds(Bob, knows, Carol, the red notebook)
- [x] holds(Bob, avoids, Carol, the blue notebook)
- [x] holds(Bob, knows, Dan, the blue notebook)

## Steps

### question 1(Bob, knows, Carol, the red notebook)

Clause 8, line 37:

?s = Bob, ?p = knows, ?o = Carol, ?notebook = the red notebook

- holds(Bob, knows, Carol, the red notebook)

### holds(Bob, knows, Carol, the red notebook)

Clause 6, line 23:

?who = Alice, ?s = Bob, ?p = knows, ?o = Carol, ?notebook = the red notebook

- claims(Alice, \[Bob, knows, Carol\], the red notebook)
- accepts(the red notebook, Alice)

### question 1(Bob, avoids, Carol, the blue notebook)

Clause 8, line 37:

?s = Bob, ?p = avoids, ?o = Carol, ?notebook = the blue notebook

- holds(Bob, avoids, Carol, the blue notebook)

### holds(Bob, avoids, Carol, the blue notebook)

Clause 6, line 23:

?who = Eve, ?s = Bob, ?p = avoids, ?o = Carol, ?notebook = the blue notebook

- claims(Eve, \[Bob, avoids, Carol\], the blue notebook)
- accepts(the blue notebook, Eve)

### question 1(Bob, knows, Dan, the blue notebook)

Clause 8, line 37:

?s = Bob, ?p = knows, ?o = Dan, ?notebook = the blue notebook

- holds(Bob, knows, Dan, the blue notebook)

### holds(Bob, knows, Dan, the blue notebook)

Clause 6, line 23:

?who = Eve, ?s = Bob, ?p = knows, ?o = Dan, ?notebook = the blue notebook

- claims(Eve, \[Bob, knows, Dan\], the blue notebook)
- accepts(the blue notebook, Eve)

### check 1 holds(Bob, knows, Carol, the red notebook)

Clause 12, line 42:

?s = Bob, ?p = knows, ?o = Carol, ?notebook = the red notebook, ?who = ?A, `List0` = \[Alice\], `Total0` = 1, ?who_1 = ?B, `List1` = \[Alice\], `Total1` = 1

- holds(Bob, knows, Carol, the red notebook)
- every ?A for claims(?A, \[Bob, knows, Carol\], the red notebook): \[Alice\]
- 1 = count(\[Alice\])
- 1 \> 0
- every ?B for accepts(the red notebook, ?B): \[Alice\]
- 1 = count(\[Alice\])
- 1 = 1

### check 1 holds(Bob, avoids, Carol, the blue notebook)

Clause 12, line 42:

?s = Bob, ?p = avoids, ?o = Carol, ?notebook = the blue notebook, ?who = ?A, `List0` = \[Eve\], `Total0` = 1, ?who_1 = ?B, `List1` = \[Eve\], `Total1` = 1

- holds(Bob, avoids, Carol, the blue notebook)
- every ?A for claims(?A, \[Bob, avoids, Carol\], the blue notebook): \[Eve\]
- 1 = count(\[Eve\])
- 1 \> 0
- every ?B for accepts(the blue notebook, ?B): \[Eve\]
- 1 = count(\[Eve\])
- 1 = 1

### check 1 holds(Bob, knows, Dan, the blue notebook)

Clause 12, line 42:

?s = Bob, ?p = knows, ?o = Dan, ?notebook = the blue notebook, ?who = ?A, `List0` = \[Eve\], `Total0` = 1, ?who_1 = ?B, `List1` = \[Eve\], `Total1` = 1

- holds(Bob, knows, Dan, the blue notebook)
- every ?A for claims(?A, \[Bob, knows, Dan\], the blue notebook): \[Eve\]
- 1 = count(\[Eve\])
- 1 \> 0
- every ?B for accepts(the blue notebook, ?B): \[Eve\]
- 1 = count(\[Eve\])
- 1 = 1

## Derived facts

### question 1(?C, ?D, ?E, ?F)

- question 1(Bob, knows, Carol, the red notebook)
- question 1(Bob, avoids, Carol, the blue notebook)
- question 1(Bob, knows, Dan, the blue notebook)

### holds(?C, ?D, ?E, ?F)

- holds(Bob, knows, Carol, the red notebook)
- holds(Bob, avoids, Carol, the blue notebook)
- holds(Bob, knows, Dan, the blue notebook)

### question 2(?C, ?D, ?E)

No answers.

### agreed(?C, ?D, ?E)

No answers.

### check 1 holds(?C, ?D, ?E, ?F)

- check 1 holds(Bob, knows, Carol, the red notebook)
- check 1 holds(Bob, avoids, Carol, the blue notebook)
- check 1 holds(Bob, knows, Dan, the blue notebook)

### check 1 fails(?C, ?D, ?E, ?F)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(Bob, knows, Carol, the red notebook)
- question 1(Bob, avoids, Carol, the blue notebook)
- question 1(Bob, knows, Dan, the blue notebook)

### holds(?E, ?F, ?G, ?H)

- holds(Bob, knows, Carol, the red notebook)
- holds(Bob, avoids, Carol, the blue notebook)
- holds(Bob, knows, Dan, the blue notebook)

### question 2(?I, ?J, ?K)

No answers.

### agreed(?L, ?M, ?N)

No answers.

### holds(?O, ?P, ?Q, the red notebook)

- holds(Bob, knows, Carol, the red notebook)

### holds(Bob, knows, Carol, the blue notebook)

No.

### check 1 holds(?R, ?S, ?T, ?U)

- check 1 holds(Bob, knows, Carol, the red notebook)
- check 1 holds(Bob, avoids, Carol, the blue notebook)
- check 1 holds(Bob, knows, Dan, the blue notebook)

### md:count(\[Alice\], ?V)

- md:count(\[Alice\], 1)

### md:count(\[Eve\], ?V)

- md:count(\[Eve\], 1)

### check 1 fails(?W, ?X, ?Y, ?Z)

No answers.

### check 1 holds(Bob, knows, Carol, the red notebook)

Yes.

### check 1 holds(Bob, avoids, Carol, the blue notebook)

Yes.

### check 1 holds(Bob, knows, Dan, the blue notebook)

Yes.

### holds(Bob, knows, Carol, the red notebook)

Yes.

### holds(Bob, knows, Dan, the blue notebook)

Yes.

### agreed(Bob, knows, Carol)

No.

### agreed(Bob, knows, Dan)

No.

### agreed(Bob, avoids, Carol)

No.
