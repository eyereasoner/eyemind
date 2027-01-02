# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### across(?plan)

- across((goat, nothing, cabbage, goat, wolf, nothing, goat))
- across((goat, nothing, wolf, goat, cabbage, nothing, goat))

## Check results

- [x] across(?plan): holds for 2 answers, shares nothing
- [x] plan(?n, (?farmer, ?wolf, ?goat, ?cabbage), ?plan): holds for 158 answers, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
