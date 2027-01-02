# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### success(?moves)

- success(((walk, 1), (walk, 3), (push, 1), climb on, grab))
- success(((walk, 3), (push, 1), climb on, grab))
- success(((walk, 3), (push, 1), climb on, grab, climb off))
- success(((walk, 3), (push, 2), (push, 1), climb on, grab))

## Check results

- [x] success(?moves): holds for 4 answers, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
