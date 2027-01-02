# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### cat(?cat)

- cat(*cat 1*)

### shorthair(?cat)

- shorthair(*cat 2*)

### apart(yes)

Yes.

### same(yes)

No.

## Check results

- [x] apart(?yes): holds for 1 answer, shares the rules of cat and shorthair

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
