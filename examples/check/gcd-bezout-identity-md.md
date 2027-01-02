# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### identity(?name, ?divisor, ?s, ?t)

- identity(common factor, 6, -1, 3)
- identity(coprime, 1, 215, -47)
- identity(large, 6, -649, 10155)
- identity(larger, 6, 5, -7)
- identity(negative, 9, 1, 1)
- identity(zero left, 5, 0, 1)
- identity(zero right, 5, 1, 0)

## Check results

- [x] identity(?name, ?divisor, ?s, ?t): holds for 7 answers, shares only pair

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
