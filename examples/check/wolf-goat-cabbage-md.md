# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### solution(?crossings, ?passengers)

- solution(7, (goat, nothing, cabbage, goat, wolf, nothing, goat))
- solution(7, (goat, nothing, wolf, goat, cabbage, nothing, goat))

## Check results

- [x] solution(?crossings, ?passengers): holds for 2 answers, shares only most

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
