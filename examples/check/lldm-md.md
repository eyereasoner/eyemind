# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### alarm(?m, ?reason)

- alarm(meas47, left leg shorter)

### length\_of(?m, ?leg, ?cm)

- length\_of(meas47, left, 21.5489)
- length\_of(meas47, right, 23.457134)

### difference(?m, ?cm)

- difference(meas47, -1.908234)

## Check results

- [x] length\_of(?m, ?leg, ?cm): holds for 2 answers, shares the rules of line

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
