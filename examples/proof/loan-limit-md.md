# Proof in Logic Markdown

## Answers

### mayBorrow(?member, ?more)

- mayBorrow(Noor, 2)
- mayBorrow(Ben, 3)

### atLimit(?member)

- atLimit(Sam)

### toolsOut(?number)

- toolsOut(4)

## Steps

### question 1(Noor, 2)

Clause 13, line 55:

?member = Noor, ?more = 2

- mayBorrow(Noor, 2)

### mayBorrow(Noor, 2)

Clause 10, line 35:

?member = Noor, ?number = 1, ?limit = 3, ?more = 2

- loans(Noor, 1)
- limit(3)
- ?limit must be a number
- ?number must be a number
- 2 = 3 - 1
- 2 \> 0

### loans(Noor, 1)

Clause 9, line 30:

?member = Noor, ?tool = ?A, `List0` = \[sander\], ?number = 1

- member(Noor)
- every ?A for loan(Noor, ?A): \[sander\]
- 1 = count(\[sander\])

### question 1(Ben, 3)

Clause 13, line 55:

?member = Ben, ?more = 3

- mayBorrow(Ben, 3)

### mayBorrow(Ben, 3)

Clause 10, line 35:

?member = Ben, ?number = 0, ?limit = 3, ?more = 3

- loans(Ben, 0)
- limit(3)
- ?limit must be a number
- ?number must be a number
- 3 = 3 - 0
- 3 \> 0

### loans(Ben, 0)

Clause 9, line 30:

?member = Ben, ?tool = ?A, `List0` = "\[\]", ?number = 0

- member(Ben)
- every ?A for loan(Ben, ?A): \[\]
- 0 = count(\[\])

### loans(Sam, 3)

Clause 9, line 30:

?member = Sam, ?tool = ?A, `List0` = \[drill, ladder, saw\], ?number = 3

- member(Sam)
- every ?A for loan(Sam, ?A): \[drill, ladder, saw\]
- 3 = count(\[drill, ladder, saw\])

### question 2(Sam)

Clause 15, line 56:

?member = Sam

- atLimit(Sam)

### atLimit(Sam)

Clause 11, line 42:

?member = Sam, ?number = 3

- loans(Sam, 3)
- limit(3)

### question 3(4)

Clause 17, line 57:

?number = 4

- toolsOut(4)

### toolsOut(4)

Clause 12, line 49:

?member = ?B, ?tool = ?C, `List0` = \[\[Noor, sander\], \[Sam, drill\], \[Sam, ladder\], \[Sam, saw\]\], ?number = 4

- every \[?B, ?C\] for loan(?B, ?C): \[\[Noor, sander\], \[Sam, drill\], \[Sam, ladder\], \[Sam, saw\]\]
- 4 = count(\[\[Noor, sander\], \[Sam, drill\], \[Sam, ladder\], \[Sam, saw\]\])

## Derived facts

### question 1(?D, ?E)

- question 1(Noor, 2)
- question 1(Ben, 3)

### mayBorrow(?D, ?E)

- mayBorrow(Noor, 2)
- mayBorrow(Ben, 3)

### loans(?D, ?E)

- loans(Sam, 3)
- loans(Noor, 1)
- loans(Ben, 0)

### question 2(?D)

- question 2(Sam)

### atLimit(?D)

- atLimit(Sam)

### question 3(?D)

- question 3(4)

### toolsOut(?D)

- toolsOut(4)

## Calls

### question 1(?A, ?B)

- question 1(Noor, 2)
- question 1(Ben, 3)

### mayBorrow(?C, ?D)

- mayBorrow(Noor, 2)
- mayBorrow(Ben, 3)

### loans(?E, ?F)

- loans(Sam, 3)
- loans(Noor, 1)
- loans(Ben, 0)

### md:count(\[drill, ladder, saw\], ?G)

- md:count(\[drill, ladder, saw\], 3)

### md:count(\[sander\], ?G)

- md:count(\[sander\], 1)

### md:count("\[\]", ?G)

- md:count("\[\]", 0)

### question 2(?H)

- question 2(Sam)

### atLimit(?I)

- atLimit(Sam)

### question 3(?J)

- question 3(4)

### toolsOut(?K)

- toolsOut(4)

### md:count(\[\[Noor, sander\], \[Sam, drill\], \[Sam, ladder\], \[Sam, saw\]\], ?L)

- md:count(\[\[Noor, sander\], \[Sam, drill\], \[Sam, ladder\], \[Sam, saw\]\], 4)

### mayBorrow(Ben, 3)

Yes.

### mayBorrow(Noor, 2)

Yes.

### atLimit(Sam)

Yes.

### toolsOut(4)

Yes.
