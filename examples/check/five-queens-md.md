# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### queens(?a, ?b, ?c, ?d, ?e)

- queens(1, 3, 5, 2, 4)
- queens(1, 4, 2, 5, 3)
- queens(2, 4, 1, 3, 5)
- queens(2, 5, 3, 1, 4)
- queens(3, 1, 4, 2, 5)
- queens(3, 5, 2, 4, 1)
- queens(4, 1, 3, 5, 2)
- queens(4, 2, 5, 3, 1)
- queens(5, 2, 4, 1, 3)
- queens(5, 3, 1, 4, 2)

### placements(?number)

- placements(10)

## Check results

- [x] queens(?a, ?b, ?c, ?d, ?e): holds for 10 answers, shares the rules of queens and peace

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
