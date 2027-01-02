# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### value(?name, ?x, ?y)

- value(first zero, 0, 0)
- value(not a zero, 1.54489522, -0.115336465)
- value(s = -1, -0.083333333, 0)
- value(s = -2, 0, 0)
- value(s = 2, 1.644934067, 0)

### zero(?name)

- zero(first zero)
- zero(s = -2)

### whole(?name, ?number)

- whole(s = 2, 6)

## Check results

- [x] value(?name, ?x, ?y): holds for 5 answers, shares only point
- [x] zero(?name): holds for 2 answers, shares only point

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
