# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### discriminant(?name, ?d)

- discriminant(first, 1)
- discriminant(second, 64)

### solution(?name, ?x)

- solution(first, 2)
- solution(first, 3)
- solution(second, -1)
- solution(second, 3)

## Check results

- [x] solution(?name, ?x): holds for 4 answers, shares only equation

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
