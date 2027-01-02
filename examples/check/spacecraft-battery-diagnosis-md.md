# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### over(?pack, ?what, ?much)

- over(pack1, imbalance, 0.11)
- over(pack1, rise, 2.7)
- over(pack1, temperature, 18)

### heating(?pack, ?watts)

- heating(pack1, 16)

### danger(?pack)

- danger(pack1)

### isolate(?pack)

- isolate(pack1)

## Check results

- [x] isolate(?pack): holds for 1 answer, shares the rules of heating
- [x] danger(?pack): holds for 1 answer, shares the rules of over

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
