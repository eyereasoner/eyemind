# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### consented(?record, ?person)

- consented(approved, Alice)
- consented(archive, Bob)

### review(?record, ?person)

- review(incomplete, Bob)

## Check results

- [x] review(?record, ?person): holds for 1 answer, shares only says

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
