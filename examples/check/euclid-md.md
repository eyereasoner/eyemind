# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### gcd(?a, ?b, ?divisor)

- gcd(35, 64, 1)
- gcd(84, 126, 42)
- gcd(1071, 462, 21)

### coprime(?a, ?b)

- coprime(35, 64)

### multiple(?a, ?b, ?least)

- multiple(35, 64, 2240)
- multiple(84, 126, 252)
- multiple(1071, 462, 23562)

### simplest(?a, ?b, ?top, ?bottom)

- simplest(35, 64, 35, 64)
- simplest(84, 126, 2, 3)
- simplest(1071, 462, 51, 22)

## Check results

- [x] gcd(?a, ?b, ?divisor): holds for 3 answers, shares only pair
- [x] multiple(?a, ?b, ?least): holds for 3 answers, shares only pair
- [x] simplest(?a, ?b, ?top, ?bottom): holds for 3 answers, shares only pair

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
