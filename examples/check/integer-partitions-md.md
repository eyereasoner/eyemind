# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### shown(?amount, ?coin, ?ways)

- shown(12, 12, 77)
- shown(15, 15, 176)
- shown(16, 5, 101)

### together(?sum)

- together(66)

## Check results

- [x] ways(?amount, 2, ?ways): holds for 17 answers, shares only largest
- [x] shown(?amount, ?coin, ?ways): holds for 3 answers, shares only asked

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
