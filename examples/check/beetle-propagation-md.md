# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### certain varnished(?car)

- certain varnished(beetle)

### open matte(?car)

- open matte(beetle): blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)

### open glossy(?car)

- open glossy(beetle): green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)

## Check results

- [x] car(?car): holds for 1 answer, shares only car

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
