# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### result(?value)

- result(12)

### value(1, ?name, ?value)

- value(1, a, 2)
- value(1, b, 3)
- value(1, c, 10)
- value(1, d, 4)
- value(1, difference, 6)
- value(1, product, 6)

## Check results

- [x] result(?value): holds for 1 answer, shares only leaf

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
