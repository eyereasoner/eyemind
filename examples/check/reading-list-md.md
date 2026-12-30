# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### onList(?title)

- onList(Counting Stars)
- onList(Moby Whale)

### waiting(?title, ?reason)

- waiting(Rivers of Ice, Name an author.)

## Check results

- [x] onList(?title): holds for 2 answers, shares the rules of suitable
- [x] report(?problem, ?book): holds for 1 answer, shares only report

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
