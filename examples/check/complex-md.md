# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### squareRoot(?root, minus 1)

| root |
| --- |
| i |
| minus i |

### squareRoot(?root, 3 + 4i)

| root |
| --- |
| 2 + i |
| minus 2 - i |

### times(i, ?x, ?turned)

| x | turned |
| --- | --- |
| 1 | i |
| 3 + 4i | minus 4 + 3i |
| i | minus 1 |
| minus 1 | minus i |
| minus i | 1 |

### power(minus 1, half, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| 6.123233995736766e-17 | 1.0e0 |

### power(e, pi times i, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| -1.0e0 | 1.2246467991473532e-16 |

### power(i, i, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| 0.20787957635076193e0 | 0.0e0 |

### power(e, minus half pi, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| 0.20787957635076193e0 | 0.0e0 |

### arcsine(2, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| 1.5707963267948966e0 | 1.3169578969248166e0 |

### arccosine(2, ?real, ?imaginary)

| real | imaginary |
| --- | --- |
| 0.0e0 | -1.3169578969248166e0 |

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
