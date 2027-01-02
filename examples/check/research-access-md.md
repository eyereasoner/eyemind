# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### decision(?study, ?decision)

- decision(mixed, prohibited)
- decision(pending, wait for the attribution)
- decision(study, allowed)

### conflict(?study)

- conflict(mixed)

## Check results

- [x] decision(?study, ?decision): holds for 3 answers, shares the rules of decision, forbidden, covered, purpose and consented
- [x] conflict(?study): holds for 1 answer, shares the rules of forbidden, covered, purpose and consented

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
