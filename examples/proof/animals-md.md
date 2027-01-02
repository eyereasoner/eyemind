# Proof in Logic Markdown

## Answers

### isA(?pet, animal)

- isA(Milo, animal)
- isA(Luna, animal)

### isA(Milo, dog)

No.

### animals(?number)

- animals(2)

## Check results

### isA(?pet, animal)

- [x] isA(Milo, animal)
- [x] isA(Luna, animal)

## Steps

### question 1(Milo)

Clause 5, line 30:

?pet = Milo

- isA(Milo, animal)

### isA(Milo, animal)

Clause 3, line 18:

?pet = Milo

- isA(Milo, cat)

### isA(Milo, cat)

Clause 1, line 11.

### question 1(Luna)

Clause 5, line 30:

?pet = Luna

- isA(Luna, animal)

### isA(Luna, animal)

Clause 3, line 18:

?pet = Luna

- isA(Luna, cat)

### isA(Luna, cat)

Clause 2, line 12.

### question 3(2)

Clause 9, line 32:

?number = 2

- animals(2)

### animals(2)

Clause 4, line 24:

?pet = ?A, `List0` = \[Luna, Milo\], ?number = 2

- every ?A for isA(?A, animal): \[Luna, Milo\]
- 2 = count(\[Luna, Milo\])

### check 1 holds(Milo)

Clause 11, line 38:

?pet = Milo

- isA(Milo, animal)
- isA(Milo, cat)

### check 1 holds(Luna)

Clause 11, line 38:

?pet = Luna

- isA(Luna, animal)
- isA(Luna, cat)

## Derived facts

### question 1(?B)

- question 1(Milo)
- question 1(Luna)

### isA(?B, ?C)

- isA(Milo, animal)
- isA(Luna, animal)

### "$answer:1"

No.

### question 3(?B)

- question 3(2)

### animals(?B)

- animals(2)

### check 1 holds(?B)

- check 1 holds(Milo)
- check 1 holds(Luna)

### check 1 fails(?B)

No answers.

## Calls

### question 1(?A)

- question 1(Milo)
- question 1(Luna)

### isA(?B, animal)

- isA(Milo, animal)
- isA(Luna, animal)

### isA(?C, cat)

- isA(Milo, cat)
- isA(Luna, cat)

### "$answer:1"

No.

### isA(Milo, dog)

No.

### question 3(?D)

- question 3(2)

### animals(?E)

- animals(2)

### md:count(\[Luna, Milo\], ?F)

- md:count(\[Luna, Milo\], 2)

### check 1 holds(?G)

- check 1 holds(Milo)
- check 1 holds(Luna)

### isA(Milo, cat)

Yes.

### isA(Luna, cat)

Yes.

### check 1 fails(?H)

No answers.

### check 1 holds(Milo)

Yes.

### check 1 holds(Luna)

Yes.

### isA(Milo, animal)

Yes.

### isA(Luna, animal)

Yes.

### animals(2)

Yes.
