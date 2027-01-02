# Proof in Logic Markdown

## Answers

### friend(?person)

- friend(Milo)

### friend(Luna)

No.

### likes(?person, Luna)

- likes(Milo, Luna)

### likes(Milo, ?pet)

- likes(Milo, Luna)

## Check results

### friend(?person)

- [x] friend(Milo)

## Steps

### question 1(Milo)

Clause 4, line 22:

?person = Milo

- friend(Milo)

### friend(Milo)

Clause 3, line 15:

?person = Milo, ?pet = Luna

- likes(Milo, Luna)
- cat(Luna)

### question 3(Milo)

Clause 8, line 24:

?person = Milo

- likes(Milo, Luna)

### question 4(Luna)

Clause 10, line 25:

?pet = Luna

- likes(Milo, Luna)

### check 1 holds(Milo)

Clause 12, line 31:

?person = Milo, ?pet = Luna

- friend(Milo)
- likes(Milo, Luna)
- not cat(Milo)

## Derived facts

### question 1(?A)

- question 1(Milo)

### friend(?A)

- friend(Milo)

### "$answer:1"

No.

### question 3(?A)

- question 3(Milo)

### question 4(?A)

- question 4(Luna)

### check 1 holds(?A)

- check 1 holds(Milo)

### check 1 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(Milo)

### friend(?B)

- friend(Milo)

### "$answer:1"

No.

### friend(Luna)

No.

### question 3(?C)

- question 3(Milo)

### question 4(?D)

- question 4(Luna)

### check 1 holds(?E)

- check 1 holds(Milo)

### check 1 fails(?F)

No answers.

### check 1 holds(Milo)

Yes.

### friend(Milo)

Yes.
