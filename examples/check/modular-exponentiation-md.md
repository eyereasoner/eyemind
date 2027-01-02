# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### remainder(?base, ?power, ?by, ?result)

- remainder(2, 1000, 1009, 942)
- remainder(7, 560, 561, 1)
- remainder(12345678901234567890, 12345, 1000000007, 418431219)

### passes(?by)

- passes(561)

## Check results

- [x] remainder(?base, ?power, ?by, ?result): holds for 3 answers, shares the rules of remainder and step
- [x] passes(?by): holds for 1 answer, shares only task

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
