# Proof in Logic Markdown

## Answers

### mother(?child, ?mother)

- mother(Ann, some mother(Ann))
- mother(Bob, some mother(Bob))

### woman(?mother)

- woman(some mother(Ann))
- woman(some mother(Bob))

### child(?mother, ?child)

- child(some mother(Ann), Ann)
- child(some mother(Bob), Bob)

### women(?number)

- women(2)

## Check results

### mother(?child, ?mother)

- [x] mother(Ann, some mother(Ann))
- [x] mother(Bob, some mother(Bob))

## Steps

### question 1(Ann, some mother(Ann))

Clause 7, line 36:

?child = Ann, ?mother = some mother(Ann)

- mother(Ann, some mother(Ann))

### mother(Ann, some mother(Ann))

Clause 3, line 15:

?child = Ann, ?mother = some mother(Ann)

- person(Ann)

### question 1(Bob, some mother(Bob))

Clause 7, line 36:

?child = Bob, ?mother = some mother(Bob)

- mother(Bob, some mother(Bob))

### mother(Bob, some mother(Bob))

Clause 3, line 15:

?child = Bob, ?mother = some mother(Bob)

- person(Bob)

### question 2(some mother(Ann))

Clause 9, line 37:

?mother = some mother(Ann)

- woman(some mother(Ann))

### woman(some mother(Ann))

Clause 4, line 22:

?child = Ann, ?mother = some mother(Ann)

- mother(Ann, some mother(Ann))

### question 2(some mother(Bob))

Clause 9, line 37:

?mother = some mother(Bob)

- woman(some mother(Bob))

### woman(some mother(Bob))

Clause 4, line 22:

?child = Bob, ?mother = some mother(Bob)

- mother(Bob, some mother(Bob))

### question 3(some mother(Ann), Ann)

Clause 11, line 38:

?mother = some mother(Ann), ?child = Ann

- child(some mother(Ann), Ann)

### child(some mother(Ann), Ann)

Clause 5, line 26:

?child = Ann, ?mother = some mother(Ann)

- mother(Ann, some mother(Ann))

### question 3(some mother(Bob), Bob)

Clause 11, line 38:

?mother = some mother(Bob), ?child = Bob

- child(some mother(Bob), Bob)

### child(some mother(Bob), Bob)

Clause 5, line 26:

?child = Bob, ?mother = some mother(Bob)

- mother(Bob, some mother(Bob))

### question 4(2)

Clause 13, line 39:

?number = 2

- women(2)

### women(2)

Clause 6, line 30:

?mother = ?A, `List0` = \[some mother(Ann), some mother(Bob)\], ?number = 2

- every ?A for woman(?A): \[some mother(Ann), some mother(Bob)\]
- 2 = count(\[some mother(Ann), some mother(Bob)\])

### check 1 holds(Ann, some mother(Ann))

Clause 15, line 45:

?child = Ann, ?mother = some mother(Ann), ?any = ?B, `List0` = \[Ann\], `Total0` = 1

- mother(Ann, some mother(Ann))
- child(some mother(Ann), Ann)
- woman(some mother(Ann))
- every ?B for child(some mother(Ann), ?B): \[Ann\]
- 1 = count(\[Ann\])
- 1 = 1

### check 1 holds(Bob, some mother(Bob))

Clause 15, line 45:

?child = Bob, ?mother = some mother(Bob), ?any = ?B, `List0` = \[Bob\], `Total0` = 1

- mother(Bob, some mother(Bob))
- child(some mother(Bob), Bob)
- woman(some mother(Bob))
- every ?B for child(some mother(Bob), ?B): \[Bob\]
- 1 = count(\[Bob\])
- 1 = 1

## Derived facts

### question 1(?C, ?D)

- question 1(Ann, some mother(Ann))
- question 1(Bob, some mother(Bob))

### mother(?C, ?D)

- mother(Ann, some mother(Ann))
- mother(Bob, some mother(Bob))

### question 2(?C)

- question 2(some mother(Ann))
- question 2(some mother(Bob))

### woman(?C)

- woman(some mother(Ann))
- woman(some mother(Bob))

### question 3(?C, ?D)

- question 3(some mother(Ann), Ann)
- question 3(some mother(Bob), Bob)

### child(?C, ?D)

- child(some mother(Ann), Ann)
- child(some mother(Bob), Bob)

### question 4(?C)

- question 4(2)

### women(?C)

- women(2)

### check 1 holds(?C, ?D)

- check 1 holds(Ann, some mother(Ann))
- check 1 holds(Bob, some mother(Bob))

### check 1 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Ann, some mother(Ann))
- question 1(Bob, some mother(Bob))

### mother(?C, ?D)

- mother(Ann, some mother(Ann))
- mother(Bob, some mother(Bob))

### question 2(?E)

- question 2(some mother(Ann))
- question 2(some mother(Bob))

### woman(?F)

- woman(some mother(Ann))
- woman(some mother(Bob))

### question 3(?G, ?H)

- question 3(some mother(Ann), Ann)
- question 3(some mother(Bob), Bob)

### child(?I, ?J)

- child(some mother(Ann), Ann)
- child(some mother(Bob), Bob)

### question 4(?K)

- question 4(2)

### women(?L)

- women(2)

### md:count(\[some mother(Ann), some mother(Bob)\], ?M)

- md:count(\[some mother(Ann), some mother(Bob)\], 2)

### check 1 holds(?N, ?O)

- check 1 holds(Ann, some mother(Ann))
- check 1 holds(Bob, some mother(Bob))

### child(some mother(Ann), Ann)

Yes.

### woman(some mother(Ann))

Yes.

### child(some mother(Ann), ?P)

- child(some mother(Ann), Ann)

### md:count(\[Ann\], ?Q)

- md:count(\[Ann\], 1)

### child(some mother(Bob), Bob)

Yes.

### woman(some mother(Bob))

Yes.

### child(some mother(Bob), ?P)

- child(some mother(Bob), Bob)

### md:count(\[Bob\], ?Q)

- md:count(\[Bob\], 1)

### check 1 fails(?R, ?S)

No answers.

### check 1 holds(Ann, some mother(Ann))

Yes.

### check 1 holds(Bob, some mother(Bob))

Yes.

### women(2)

Yes.
