# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### reaches(?who, Ada)

- reaches(Ada, Ada)
- reaches(Ben, Ada)
- reaches(Cara, Ada)

### reaches(Ben, Ada)

Yes.

## Check results

- [x] reaches(?who, ?goal): holds for 3 answers, shares only follows and goal

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
