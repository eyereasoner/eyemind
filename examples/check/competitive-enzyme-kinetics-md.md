# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### raised(?assay, ?value)

- raised(assay1, 90)

### rate(?assay, ?inhibitor, ?rate)

- rate(assay1, with, 42.85714285714285714285714285714286)
- rate(assay1, without, 75)

### slower(?assay, ?percent)

- slower(assay1, 42.9)

### significant(?assay)

- significant(assay1)

## Check results

- [x] rate(?assay, without, ?rate): holds for 1 answer, shares only fastest, substrate and km
- [x] rate(?assay, with, ?rate): holds for 1 answer, shares the rules of raised

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
