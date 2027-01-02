# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### knows(?x, ?y)

- knows(Bob, Carol)

### open(?who, ?claim)

- open(Eve, (Bob, knows, Dan))

## Check results

- [x] knows(?x, ?y): holds for 1 answer, shares only claims
- [x] open(?who, ?claim): holds for 1 answer, shares the rules of open

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
