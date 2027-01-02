# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### hold(?order, ?reason)

- hold(order 2, address check)

### ship(?order)

- ship(order 1)

## Check results

- [x] ship(?order): holds for 1 answer, shares only address and status
- [x] hold(?order, ?reason): holds for 1 answer, shares the rules of hold

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
