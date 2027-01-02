# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### best(?items, ?weight, ?value)

- best((atlas, battery, camera, medkit, sensor), 15, 40)

### feasible\_packs(?number)

- feasible\_packs(113)

## Check results

- [x] best(?items, ?weight, ?value): holds for 1 answer, shares the rules of beaten, best, feasible and pack

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
