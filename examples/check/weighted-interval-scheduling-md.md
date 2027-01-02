# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### best(?taken, ?value)

- best((1, 4, 8), 13)

### chosen(?n, ?start, ?end, ?worth)

- chosen(1, 1, 4, 5)
- chosen(4, 4, 7, 4)
- chosen(8, 8, 11, 4)

## Check results

- [x] best(?taken, ?value): holds for 1 answer, shares the rules of best and plan

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
