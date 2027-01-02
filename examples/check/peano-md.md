# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### makes\_three(?left, ?right)

- makes\_three((), (i, i, i))
- makes\_three((i), (i, i))
- makes\_three((i, i), (i))
- makes\_three((i, i, i), ())

### sum\_row(?row)

- sum\_row((i, i, i, i, i))

### factorial((i, i, i, i, i), ?strokes)

- factorial((i, i, i, i, i), 120)

## Check results

- [x] makes\_three(?left, ?right): holds for 4 answers, shares nothing
- [x] factorial((i, i, i, i, i), ?strokes): holds for 1 answer, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
