# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### certain accounted\_for(?car)

- certain accounted\_for(beetle)

### open green(?car)

- open green(beetle): accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)

### open inspect(?car)

- open inspect(beetle): accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)

## Check results

- [x] car(?car): holds for 1 answer, shares only car

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
