# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### low(?item, ?units)

- low(pencils, 2)
- low(pens, 3)

### reorder(?item)

- reorder(pencils)

## Check results

- [x] reorder(?item): holds for 1 answer, shares only minimum, stock and pending

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
