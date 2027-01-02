# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### total(?invoice, ?total)

- total(1, 245)
- total(2, 25)
- total(3, 0)

### large(?invoice)

- large(1)

### all(?sum)

- all(270)

## Check results

- [x] all(?sum): holds for 1 answer, shares only line
- [x] large(?invoice): holds for 1 answer, shares the rules of total

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
