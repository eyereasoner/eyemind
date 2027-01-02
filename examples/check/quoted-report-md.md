# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### claims(?report, Milan, "walking score", 4)

- claims(original, Milan, walking score, 4)

### measured(Milan, "walking score", ?score)

- measured(Milan, walking score, 6)

### wrong(?report, ?claimed, ?measured)

- wrong(original, 4, 6)

### right(?report)

- right(corrected)

## Check results

- [x] wrong(?report, ?value, ?real): holds for 1 answer, shares the rules of claims
- [x] claims(?report, ?who, ?what, ?value): holds for 2 answers, shares only quotes

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
