# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### allowed(?person, ?action)

- allowed(Alice, read)
- allowed(Alice, write)
- allowed(Bob, read)

## Check results

- [x] allowed(?person, write): holds for 1 answer, shares only role
- [x] allowed(?person, ?action): holds for 3 answers, shares only role, permits and suspended

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
