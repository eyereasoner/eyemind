# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### takings(?day, ?total)

- takings(Saturday, 19.55)
- takings(Sunday, 27.5)

### difference(?day, ?missing)

- difference(Sunday, 0.5)

### average(?amount)

- average(9.41)

## Check results

- [x] average(?amount): holds for 1 answer, shares only sale and price
- [x] difference(?day, ?missing): holds for 1 answer, shares the rules of takings

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
