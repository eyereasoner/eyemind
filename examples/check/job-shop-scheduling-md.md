# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### best(?ready)

- best(9)

### optimal(?ready, ?one, ?two, ?three)

- optimal(9, (0, 3), (0, 5), (3, 5))
- optimal(9, (0, 3), (0, 5), (3, 6))
- optimal(9, (0, 3), (1, 5), (3, 5))
- optimal(9, (0, 3), (1, 5), (3, 6))
- optimal(9, (0, 4), (0, 5), (3, 6))
- optimal(9, (0, 4), (1, 5), (3, 6))
- optimal(9, (0, 4), (2, 5), (3, 6))
- optimal(9, (2, 5), (0, 5), (0, 2))
- optimal(9, (2, 6), (0, 5), (0, 2))
- optimal(9, (2, 6), (0, 5), (0, 3))
- optimal(9, (2, 6), (1, 5), (0, 3))

### plans(?number)

- plans(35)

## Check results

- [x] best(?ready): holds for 1 answer, shares only job
- [x] optimal(?ready, (?a, ?b), (?c, ?d), (?e, ?f)): holds for 11 answers, shares only hour

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
