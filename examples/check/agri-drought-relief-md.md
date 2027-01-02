# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### status(?application, ?status)

- status(dr01, approved)
- status(dr01, submitted)

### payment(?application, ?payment)

- payment(dr01, *payment 1*)

## Check results

- [x] payment(?application, ?payment): holds for 1 answer, shares the rules of status, qualifies and loss

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
