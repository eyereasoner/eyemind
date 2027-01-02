# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### arrives(?route, ?cost)

- arrives((a, b, d), 7)
- arrives((a, c, b, d), 6)
- arrives((a, c, d), 10)

### cheapest(?route, ?cost)

- cheapest((a, c, b, d), 6)

## Check results

- [x] cheapest(?route, ?cost): holds for 1 answer, shares the rules of beaten, arrives and route

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
