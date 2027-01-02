# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### maintain(?turbine, ?reason)

- maintain(t101, it produces too little)
- maintain(t456, a year has passed)
- maintain(t456, it has a problem)
- maintain(t456, it is old and half a year has passed)
- maintain(t456, it produces too little)
- maintain(t789, it has a problem)

### fine(?turbine)

- fine(t123)

## Check results

- [x] fine(?turbine): holds for 1 answer, shares only turbine and problem

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
