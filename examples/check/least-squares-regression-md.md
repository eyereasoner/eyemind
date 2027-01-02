# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### fit(?name, ?slope, ?start, ?r2)

- fit(declining, -2, 3, 1)
- fit(demo, 0.8, 1.5, 0.64)

### rejected(?name, ?reason)

- rejected(constant, all at the same height)
- rejected(single, too few points)
- rejected(vertical, all above each other)

## Check results

- [x] fit(?name, ?slope, ?start, ?r2): holds for 2 answers, shares the rules of fit, away, spread, middle and set
- [x] rejected(?name, ?reason): holds for 3 answers, shares the rules of spread, middle, set and away

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
