# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### product(A, B, ?product)

- product(A, B, ((7, 2), (3, 1)))

### product(B, A, ?product)

- product(B, A, ((1, 2), (3, 7)))

### difference(A, B, ?difference)

- difference(A, B, ((6, 0), (0, -6)))

## Check results

- [x] product(?x, ?y, ((?i, ?j), (?k, ?l))): holds for 4 answers, shares only matrix
- [x] difference(?x, ?y, ((?i, ?j), (?k, ?l))): holds for 4 answers, shares only matrix

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
