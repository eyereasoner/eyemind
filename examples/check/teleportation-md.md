# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### received(?state, ?outcome, ?values)

- received(both, 0, (0, 1))
- received(both, 1, (0, 1))
- received(both, 2, (0, 1))
- received(both, 3, (0, 1))
- received(one, 0, (1))
- received(one, 1, (1))
- received(one, 2, (1))
- received(one, 3, (1))
- received(zero, 0, (0))
- received(zero, 1, (0))
- received(zero, 2, (0))
- received(zero, 3, (0))

## Check results

- [x] received(?state, ?outcome, ?values): holds for 12 answers, shares only state

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
