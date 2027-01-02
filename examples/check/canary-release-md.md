# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### rate(?release, ?rate)

- rate(canary42, 0.015)

### fast(?release)

- fast(canary42)

### rollback(?release, ?reason)

- rollback(canary42, too many errors)

## Check results

- [x] rollback(?release, ?reason): holds for 1 answer, shares only requests and errors
- [x] rate(?release, ?rate): holds for 1 answer, shares only requests and errors

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
