# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### credible(?source, ?who)

- credible(report, [someone](#watcher))

### greeted(?source, ?who)

No answers.

### unknown(?source)

- unknown(rumor)

## Check results

- [x] unknown(?source): holds for 1 answer, shares the rules of unknown
- [x] credible(?source, ?who): holds for 1 answer, shares only says

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
