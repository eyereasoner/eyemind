# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### joined(?list)

- joined((a, b, c, d))

### squared(?list)

- squared((1, 4, 9, 16))

### added(?sum)

- added(10)

## Check results

- [x] squared(?list): holds for 1 answer, shares only numbers
- [x] added(?sum): holds for 1 answer, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
