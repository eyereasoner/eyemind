# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### at\_top(?thing)

- at\_top(ind)

### at\_level(?thing, ?level)

- at\_level(ind, 1234)
- at\_level(ind, 10000)

## Check results

- [x] at\_top(?thing): holds for 1 answer, shares the rules of floor\_at and rise

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
