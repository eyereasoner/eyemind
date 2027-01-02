# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### state(full, ?n, ?a, ?b, ?c)

- state(full, 0, 0, 0, 0)
- state(full, 1, 0, 0, 1)
- state(full, 2, 0, 1, 1)
- state(full, 3, 0, 1, 0)
- state(full, 4, 1, 1, 0)
- state(full, 5, 1, 1, 1)
- state(full, 6, 1, 0, 1)
- state(full, 7, 1, 0, 0)
- state(full, 8, 0, 0, 0)
- state(full, 9, 0, 0, 1)

### state(stutter, ?n, ?a, ?b, ?c)

- state(stutter, 0, 0, 0, 0)
- state(stutter, 1, 0, 0, 1)
- state(stutter, 2, 0, 0, 1)
- state(stutter, 3, 0, 1, 1)
- state(stutter, 4, 0, 1, 1)
- state(stutter, 5, 0, 1, 0)

### smooth(?run)

- smooth(full)

## Check results

- [x] moved(?run, ?n, ?bits): holds for 14 answers, shares only clock
- [x] smooth(?run): holds for 1 answer, shares the rules of state

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
