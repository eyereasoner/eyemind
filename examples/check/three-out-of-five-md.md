# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### score(?who, ?score)

- score(complete, 5)
- score(empty, 0)
- score(near miss, 2)
- score(sample, 3)

### qualified(?who)

- qualified(complete)
- qualified(sample)

## Check results

- [x] score(?who, ?score): holds for 4 answers, shares only submission, checklist and meets
- [x] qualified(?who): holds for 2 answers, shares only submission, checklist and meets

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
