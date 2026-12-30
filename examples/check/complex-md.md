# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### squareRoot(?root, minus 1)

- squareRoot(i, minus 1)
- squareRoot(minus i, minus 1)

### squareRoot(?root, 3 + 4i)

- squareRoot(2 + i, 3 + 4i)
- squareRoot(minus 2 - i, 3 + 4i)

### times(i, ?x, ?turned)

- times(i, 1, i)
- times(i, 3 + 4i, minus 4 + 3i)
- times(i, i, minus 1)
- times(i, minus 1, minus i)
- times(i, minus i, 1)

### power(minus 1, half, ?real, ?imaginary)

- power(minus 1, half, 6.123233995736766e-17, 1.0e0)

### power(e, pi times i, ?real, ?imaginary)

- power(e, pi times i, -1.0e0, 1.2246467991473532e-16)

### power(i, i, ?real, ?imaginary)

- power(i, i, 0.20787957635076193e0, 0.0e0)

### power(e, minus half pi, ?real, ?imaginary)

- power(e, minus half pi, 0.20787957635076193e0, 0.0e0)

### arcsine(2, ?real, ?imaginary)

- arcsine(2, 1.5707963267948966e0, 1.3169578969248166e0)

### arccosine(2, ?real, ?imaginary)

- arccosine(2, 0.0e0, -1.3169578969248166e0)

## Check results

- [x] product(?x, ?y, ?real, ?imaginary): holds for 81 answers, shares only whole
- [x] arcsine(?x, ?real, ?imaginary): holds for 13 answers, shares the rules of distances and number
- [x] power(?x, ?y, ?real, ?imaginary): holds for 169 answers, shares the rules of number
- [x] arcsine(?x, ?real, ?imaginary): holds for 13 answers, shares the rules of number

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
