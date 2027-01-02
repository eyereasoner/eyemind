# Proof in Logic Markdown

## Answers

### cat(?cat)

- cat(some cat)

### shorthair(?cat)

- shorthair(`skolem(3, 'V0', [])`)

### apart(yes)

Yes.

### same(yes)

No.

## Check results

### apart(?yes)

- [x] apart(yes)

## Steps

### question 1(some cat)

Clause 6, line 37:

?cat = some cat

- cat(some cat)

### cat(some cat)

Clause 2, line 14:

?cat = some cat

- animal(Koko)

### question 2(`skolem(3, 'V0', [])`)

Clause 8, line 38:

?cat = `skolem(3, 'V0', [])`

- shorthair(`skolem(3, 'V0', [])`)

### shorthair(`skolem(3, 'V0', [])`)

Clause 3, line 19:

?cat = `skolem(3, 'V0', [])`

- animal(Koko)

### "$answer:2"

Clause 10, line 39:

- apart(yes)

### apart(yes)

Clause 4, line 24:

?x = some cat, ?y = `skolem(3, 'V0', [])`

- cat(some cat)
- shorthair(`skolem(3, 'V0', [])`)
- some cat \!= `skolem(3, 'V0', [])`

### check 1 holds(yes)

Clause 14, line 44:

?yes = yes, ?x = ?A, `List0` = \[some cat\], `Total0` = 1, ?y = ?B, `List1` = \[`skolem(3, 'V0', [])`\], `Total1` = 1, ?any = ?C, `List2` = "\[\]", `Total2` = 0

- apart(yes)
- every ?A for cat(?A): \[some cat\]
- 1 = count(\[some cat\])
- 1 = 1
- every ?B for shorthair(?B): \[`skolem(3, 'V0', [])`\]
- 1 = count(\[`skolem(3, 'V0', [])`\])
- 1 = 1
- every ?C for same(?C): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?D)

- question 1(some cat)

### cat(?D)

- cat(some cat)

### question 2(?D)

- question 2(`skolem(3, 'V0', [])`)

### shorthair(?D)

- shorthair(`skolem(3, 'V0', [])`)

### "$answer:2"

Yes.

### apart(?D)

- apart(yes)

### "$answer:3"

No.

### same(?D)

No answers.

### check 1 holds(?D)

- check 1 holds(yes)

### check 1 fails(?D)

No answers.

## Calls

### question 1(?A)

- question 1(some cat)

### cat(?B)

- cat(some cat)

### question 2(?C)

- question 2(`skolem(3, 'V0', [])`)

### shorthair(?D)

- shorthair(`skolem(3, 'V0', [])`)

### "$answer:2"

Yes.

### apart(yes)

Yes.

### "$answer:3"

No.

### same(yes)

No.

### shorthair(some cat)

No.

### check 1 holds(?E)

- check 1 holds(yes)

### apart(?F)

- apart(yes)

### md:count(\[some cat\], ?G)

- md:count(\[some cat\], 1)

### md:count(\[`skolem(3, 'V0', [])`\], ?H)

- md:count(\[`skolem(3, 'V0', [])`\], 1)

### same(?I)

No answers.

### md:count("\[\]", ?J)

- md:count("\[\]", 0)

### check 1 fails(?K)

No answers.

### check 1 holds(yes)

Yes.
