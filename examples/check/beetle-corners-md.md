# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### certain inspect(?car)

- certain inspect(beetle)

### certain new(?car)

- certain new(beetle)

### certain never old(?car)

- certain never old(beetle)

### open paint\_test(?car)

- open paint\_test(beetle): glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)

## Check results

- [x] car(?car): holds for 1 answer, shares only car
- [x] certain new(?car): holds for 1 answer, shares the rules of old, rusty and new

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
