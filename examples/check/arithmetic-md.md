# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### size(?n, ?size)

- size(-9007199254740993, 9007199254740993)

### quotient(?a, ?b, ?way, ?q, ?rest)

- quotient(-7, 3, down, -3, 2)
- quotient(-7, 3, toward zero, -2, -1)
- quotient(7, 3, down, 2, 1)
- quotient(7, 3, toward zero, 2, 1)

### rounded(?n, ?down, ?up, ?nearest)

- rounded(-2.5, -3, -2, -2)

### gcd(?a, ?b, ?divisor)

- gcd(-42, 30, 6)

### combined(?a, ?b, ?both, ?any, ?one)

- combined(13, 6, 4, 15, 11)

### shifted(?a, ?left, ?right)

- shifted(13, 104, 1)

### circle(?radius, ?around)

- circle(3, 18.849555922)

## Check results

- [x] quotient(?a, ?b, ?way, ?q, ?rest): holds for 4 answers, shares only divide
- [x] gcd(?a, ?b, ?divisor): holds for 1 answer, shares only pair
- [x] combined(?a, ?b, ?both, ?any, ?one): holds for 1 answer, shares only bits
- [x] circle(?radius, ?around): holds for 1 answer, shares only radius

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
