# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### zero(?name, ?low, ?high)

- zero(first, 14, 14.25)
- zero(second, 20.9, 21.1)

### sign(?t, ?sign)

- sign(14, below)
- sign(14.25, above)
- sign(20.9, above)
- sign(21.1, below)

### height(?t, ?value)

- height(14, -0.1056)
- height(14.25, 0.0923)
- height(20.9, 0.1395)
- height(21.1, -0.0882)

## Check results

- [x] sign(?t, ?sign): holds for 4 answers, shares the rules of zeta, angle, path, point, arrow, weight and weights

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
