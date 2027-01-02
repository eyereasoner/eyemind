# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### at\_top(?thing)

- at\_top(ind)

### side(?branch, ?level, ?thing)

- side(left, 1000, ind)
- side(right, 1000, ind)

## Check results

- [x] at\_top(?thing): holds for 1 answer, shares the rules of level

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
