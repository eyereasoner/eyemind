# Proof in Logic Markdown

## Answers

### mother(?human, ?mother)

- mother(Tom, some mother(Tom))
- mother(Ann, some mother(Ann))

### again(?human)

- again(Tom)
- again(Ann)

### teacher(?human, ?teacher)

- teacher(Tom, some teacher(Tom))
- teacher(Ann, some teacher(Ann))

### known(?human, ?what)

No answers.

## Check results

### mother(?human, ?mother)

- [x] mother(Tom, some mother(Tom))
- [x] mother(Ann, some mother(Ann))

### teacher(?human, ?teacher)

- [x] teacher(Tom, some teacher(Tom))
- [x] teacher(Ann, some teacher(Ann))

## Steps

### question 1(Tom, some mother(Tom))

Clause 7, line 42:

?human = Tom, ?mother = some mother(Tom)

- mother(Tom, some mother(Tom))

### mother(Tom, some mother(Tom))

Clause 3, line 15:

?human = Tom, ?mother = some mother(Tom)

- human(Tom)

### question 1(Ann, some mother(Ann))

Clause 7, line 42:

?human = Ann, ?mother = some mother(Ann)

- mother(Ann, some mother(Ann))

### mother(Ann, some mother(Ann))

Clause 3, line 15:

?human = Ann, ?mother = some mother(Ann)

- human(Ann)

### question 2(Tom)

Clause 9, line 43:

?human = Tom

- again(Tom)

### again(Tom)

Clause 4, line 22:

?human = Tom, ?first = some mother(Tom), ?second = some mother(Tom)

- mother(Tom, some mother(Tom))
- mother(Tom, some mother(Tom))
- some mother(Tom) = some mother(Tom)

### question 2(Ann)

Clause 9, line 43:

?human = Ann

- again(Ann)

### again(Ann)

Clause 4, line 22:

?human = Ann, ?first = some mother(Ann), ?second = some mother(Ann)

- mother(Ann, some mother(Ann))
- mother(Ann, some mother(Ann))
- some mother(Ann) = some mother(Ann)

### question 3(Tom, some teacher(Tom))

Clause 11, line 44:

?human = Tom, ?teacher = some teacher(Tom)

- teacher(Tom, some teacher(Tom))

### teacher(Tom, some teacher(Tom))

Clause 5, line 30:

?human = Tom, ?teacher = some teacher(Tom)

- human(Tom)

### question 3(Ann, some teacher(Ann))

Clause 11, line 44:

?human = Ann, ?teacher = some teacher(Ann)

- teacher(Ann, some teacher(Ann))

### teacher(Ann, some teacher(Ann))

Clause 5, line 30:

?human = Ann, ?teacher = some teacher(Ann)

- human(Ann)

### check 1 holds(Tom, some mother(Tom))

Clause 15, line 49:

?human = Tom, ?mother = some mother(Tom), ?any = ?A, `List0` = \[some mother(Tom)\], `Total0` = 1, ?any_1 = ?B, `List1` = \[Tom\], `Total1` = 1

- mother(Tom, some mother(Tom))
- again(Tom)
- every ?A for mother(Tom, ?A): \[some mother(Tom)\]
- 1 = count(\[some mother(Tom)\])
- 1 = 1
- every ?B for mother(?B, some mother(Tom)): \[Tom\]
- 1 = count(\[Tom\])
- 1 = 1

### check 1 holds(Ann, some mother(Ann))

Clause 15, line 49:

?human = Ann, ?mother = some mother(Ann), ?any = ?A, `List0` = \[some mother(Ann)\], `Total0` = 1, ?any_1 = ?B, `List1` = \[Ann\], `Total1` = 1

- mother(Ann, some mother(Ann))
- again(Ann)
- every ?A for mother(Ann, ?A): \[some mother(Ann)\]
- 1 = count(\[some mother(Ann)\])
- 1 = 1
- every ?B for mother(?B, some mother(Ann)): \[Ann\]
- 1 = count(\[Ann\])
- 1 = 1

### check 2 holds(Tom, some teacher(Tom))

Clause 19, line 55:

?human = Tom, ?teacher = some teacher(Tom), ?any = ?C, `List0` = \[Tom\], `Total0` = 1, ?any_1 = ?D, `List1` = "\[\]", `Total1` = 0

- teacher(Tom, some teacher(Tom))
- every ?C for teacher(?C, some teacher(Tom)): \[Tom\]
- 1 = count(\[Tom\])
- 1 = 1
- every ?D for mother(?D, some teacher(Tom)): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(Ann, some teacher(Ann))

Clause 19, line 55:

?human = Ann, ?teacher = some teacher(Ann), ?any = ?C, `List0` = \[Ann\], `Total0` = 1, ?any_1 = ?D, `List1` = "\[\]", `Total1` = 0

- teacher(Ann, some teacher(Ann))
- every ?C for teacher(?C, some teacher(Ann)): \[Ann\]
- 1 = count(\[Ann\])
- 1 = 1
- every ?D for mother(?D, some teacher(Ann)): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?E, ?F)

- question 1(Tom, some mother(Tom))
- question 1(Ann, some mother(Ann))

### mother(?E, ?F)

- mother(Tom, some mother(Tom))
- mother(Ann, some mother(Ann))

### question 2(?E)

- question 2(Tom)
- question 2(Ann)

### again(?E)

- again(Tom)
- again(Ann)

### question 3(?E, ?F)

- question 3(Tom, some teacher(Tom))
- question 3(Ann, some teacher(Ann))

### teacher(?E, ?F)

- teacher(Tom, some teacher(Tom))
- teacher(Ann, some teacher(Ann))

### question 4(?E, ?F)

No answers.

### known(?E, ?F)

No answers.

### check 1 holds(?E, ?F)

- check 1 holds(Tom, some mother(Tom))
- check 1 holds(Ann, some mother(Ann))

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E, ?F)

- check 2 holds(Tom, some teacher(Tom))
- check 2 holds(Ann, some teacher(Ann))

### check 2 fails(?E, ?F)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Tom, some mother(Tom))
- question 1(Ann, some mother(Ann))

### mother(?C, ?D)

- mother(Tom, some mother(Tom))
- mother(Ann, some mother(Ann))

### question 2(?E)

- question 2(Tom)
- question 2(Ann)

### again(?F)

- again(Tom)
- again(Ann)

### mother(Tom, ?G)

- mother(Tom, some mother(Tom))

### mother(Ann, ?G)

- mother(Ann, some mother(Ann))

### question 3(?H, ?I)

- question 3(Tom, some teacher(Tom))
- question 3(Ann, some teacher(Ann))

### teacher(?J, ?K)

- teacher(Tom, some teacher(Tom))
- teacher(Ann, some teacher(Ann))

### question 4(?L, ?M)

No answers.

### known(?N, ?O)

No answers.

### teacher(Tom, some mother(Tom))

No.

### teacher(Ann, some mother(Ann))

No.

### check 1 holds(?P, ?Q)

- check 1 holds(Tom, some mother(Tom))
- check 1 holds(Ann, some mother(Ann))

### again(Tom)

Yes.

### md:count(\[some mother(Tom)\], ?R)

- md:count(\[some mother(Tom)\], 1)

### mother(?S, some mother(Tom))

- mother(Tom, some mother(Tom))

### md:count(\[Tom\], ?T)

- md:count(\[Tom\], 1)

### again(Ann)

Yes.

### md:count(\[some mother(Ann)\], ?R)

- md:count(\[some mother(Ann)\], 1)

### mother(?S, some mother(Ann))

- mother(Ann, some mother(Ann))

### md:count(\[Ann\], ?T)

- md:count(\[Ann\], 1)

### check 1 fails(?U, ?V)

No answers.

### check 1 holds(Tom, some mother(Tom))

Yes.

### check 1 holds(Ann, some mother(Ann))

Yes.

### check 2 holds(?W, ?X)

- check 2 holds(Tom, some teacher(Tom))
- check 2 holds(Ann, some teacher(Ann))

### teacher(?Y, some teacher(Tom))

- teacher(Tom, some teacher(Tom))

### mother(?Z, some teacher(Tom))

No answers.

### md:count("\[\]", ?A1)

- md:count("\[\]", 0)

### teacher(?Y, some teacher(Ann))

- teacher(Ann, some teacher(Ann))

### mother(?Z, some teacher(Ann))

No answers.

### check 2 fails(?B1, ?C1)

No answers.

### check 2 holds(Tom, some teacher(Tom))

Yes.

### check 2 holds(Ann, some teacher(Ann))

Yes.

### known(Tom, mother is teacher)

No.
