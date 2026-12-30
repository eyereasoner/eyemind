# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### certain beautiful(?car)

- certain beautiful(beetle)

### certain visible(?car)

- certain visible(beetle)

### open nice(?car)

- open nice(beetle): beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)

## Check results

- [x] car(?car): holds for 1 answer, shares only car

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
