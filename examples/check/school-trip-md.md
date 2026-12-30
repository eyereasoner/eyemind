# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### affordable(?outing, ?total, ?left)

- affordable(City farm, 422, 78)
- affordable(Science museum, 492, 8)

### tooExpensive(?outing, ?missing)

- tooExpensive(Planetarium, 72)

## Check results

- [x] affordable(?outing, ?total, ?left): holds for 2 answers, shares only outing and group
- [x] tooExpensive(?outing, ?missing): holds for 1 answer, shares only outing and group

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
