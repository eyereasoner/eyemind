# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### halvings(?sample, ?times)

- halvings(demo, 2)

### left(?sample, ?activity)

- left(demo, 20)

### lost(?sample, ?activity)

- lost(demo, 60)

## Check results

- [x] left(?sample, ?activity): holds for 1 answer, shares only sample
- [x] lost(?sample, ?activity): holds for 1 answer, shares only sample

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
