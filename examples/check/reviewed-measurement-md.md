# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### confirmed(north station, ?reading, ?review)

- confirmed(north station, 18, north review)

### baseless(?review, ?quote)

- baseless(extra review, (north station, temperature, 19))

## Check results

- [x] confirmed(?station, ?reading, ?review): holds for 2 answers, shares only review and temperature

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
