# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### cpk(?run, ?index)

- cpk(line7, 0.667)
- cpk(line8, 1.667)

### capable(?run)

- capable(line8)

### adjust(?run)

- adjust(line7)

## Check results

- [x] capable(?run): holds for 1 answer, shares only run and limits
- [x] adjust(?run): holds for 1 answer, shares the rules of cpk and room

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
