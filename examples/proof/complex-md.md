# Proof in Logic Markdown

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
| i | minus 1 |
| minus 1 | minus i |
| minus i | 1 |
| 3 + 4i | minus 4 + 3i |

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

## Steps

### question 1(i)

Clause 27, line 137:

| ?root |
| --- |
| i |

- squareRoot(i, minus 1)

### squareRoot(i, minus 1)

Clause 20, line 75:

| ?root | ?of |
| --- | --- |
| i | minus 1 |

- times(i, i, minus 1)

### times(i, i, minus 1)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| i | i | -1 | 0 | minus 1 |

- product(i, i, -1, 0)
- whole(minus 1, -1, 0)

### product(i, i, -1, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| i | 0 | 1 | i | 0 | 1 | -1 | 0 |

- whole(i, 0, 1)
- whole(i, 0, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -1 = 0 \* 0 - 1 \* 1
- 0 = 0 \* 1 + 1 \* 0

### question 1(minus i)

Clause 27, line 137:

| ?root |
| --- |
| minus i |

- squareRoot(minus i, minus 1)

### squareRoot(minus i, minus 1)

Clause 20, line 75:

| ?root | ?of |
| --- | --- |
| minus i | minus 1 |

- times(minus i, minus i, minus 1)

### times(minus i, minus i, minus 1)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus i | minus i | -1 | 0 | minus 1 |

- product(minus i, minus i, -1, 0)
- whole(minus 1, -1, 0)

### product(minus i, minus i, -1, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 0 | -1 | minus i | 0 | -1 | -1 | 0 |

- whole(minus i, 0, -1)
- whole(minus i, 0, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -1 = 0 \* 0 - -1 \* -1
- 0 = 0 \* -1 + -1 \* 0

### squareRoot(1, 1)

Clause 20, line 75:

| ?root | ?of |
| --- | --- |
| 1 | 1 |

- times(1, 1, 1)

### times(1, 1, 1)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 0 | 1 |

- product(1, 1, 1, 0)
- whole(1, 1, 0)

### product(1, 1, 1, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |

- whole(1, 1, 0)
- whole(1, 1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 1 = 1 \* 1 - 0 \* 0
- 0 = 1 \* 0 + 0 \* 1

### squareRoot(minus 1, 1)

Clause 20, line 75:

| ?root | ?of |
| --- | --- |
| minus 1 | 1 |

- times(minus 1, minus 1, 1)

### times(minus 1, minus 1, 1)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus 1 | minus 1 | 1 | 0 | 1 |

- product(minus 1, minus 1, 1, 0)
- whole(1, 1, 0)

### product(minus 1, minus 1, 1, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | -1 | 0 | minus 1 | -1 | 0 | 1 | 0 |

- whole(minus 1, -1, 0)
- whole(minus 1, -1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 1 = -1 \* -1 - 0 \* 0
- 0 = -1 \* 0 + 0 \* -1

### squareRoot(2 + i, 3 + 4i)

Clause 20, line 75:

| ?root | ?of |
| --- | --- |
| 2 + i | 3 + 4i |

- times(2 + i, 2 + i, 3 + 4i)

### times(2 + i, 2 + i, 3 + 4i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 2 + i | 2 + i | 3 | 4 | 3 + 4i |

- product(2 + i, 2 + i, 3, 4)
- whole(3 + 4i, 3, 4)

### product(2 + i, 2 + i, 3, 4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2 | 1 | 2 + i | 2 | 1 | 3 | 4 |

- whole(2 + i, 2, 1)
- whole(2 + i, 2, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 3 = 2 \* 2 - 1 \* 1
- 4 = 2 \* 1 + 1 \* 2

### squareRoot(minus 2 - i, 3 + 4i)

Clause 20, line 75:

| ?root | ?of |
| --- | --- |
| minus 2 - i | 3 + 4i |

- times(minus 2 - i, minus 2 - i, 3 + 4i)

### times(minus 2 - i, minus 2 - i, 3 + 4i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus 2 - i | minus 2 - i | 3 | 4 | 3 + 4i |

- product(minus 2 - i, minus 2 - i, 3, 4)
- whole(3 + 4i, 3, 4)

### product(minus 2 - i, minus 2 - i, 3, 4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | -2 | -1 | minus 2 - i | -2 | -1 | 3 | 4 |

- whole(minus 2 - i, -2, -1)
- whole(minus 2 - i, -2, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 3 = -2 \* -2 - -1 \* -1
- 4 = -2 \* -1 + -1 \* -2

### times(1, 2, 2)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 1 | 2 | 2 | 0 | 2 |

- product(1, 2, 2, 0)
- whole(2, 2, 0)

### product(1, 2, 2, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 2 | 2 | 0 | 2 | 0 |

- whole(1, 1, 0)
- whole(2, 2, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 2 = 1 \* 2 - 0 \* 0
- 0 = 1 \* 0 + 0 \* 2

### times(1, i, i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 1 | i | 0 | 1 | i |

- product(1, i, 0, 1)
- whole(i, 0, 1)

### product(1, i, 0, 1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | i | 0 | 1 | 0 | 1 |

- whole(1, 1, 0)
- whole(i, 0, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = 1 \* 0 - 0 \* 1
- 1 = 1 \* 1 + 0 \* 0

### times(1, minus 1, minus 1)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 1 | minus 1 | -1 | 0 | minus 1 |

- product(1, minus 1, -1, 0)
- whole(minus 1, -1, 0)

### product(1, minus 1, -1, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | minus 1 | -1 | 0 | -1 | 0 |

- whole(1, 1, 0)
- whole(minus 1, -1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -1 = 1 \* -1 - 0 \* 0
- 0 = 1 \* 0 + 0 \* -1

### times(1, minus i, minus i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 1 | minus i | 0 | -1 | minus i |

- product(1, minus i, 0, -1)
- whole(minus i, 0, -1)

### product(1, minus i, 0, -1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | minus i | 0 | -1 | 0 | -1 |

- whole(1, 1, 0)
- whole(minus i, 0, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = 1 \* 0 - 0 \* -1
- -1 = 1 \* -1 + 0 \* 0

### times(1, 2 + i, 2 + i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 1 | 2 + i | 2 | 1 | 2 + i |

- product(1, 2 + i, 2, 1)
- whole(2 + i, 2, 1)

### product(1, 2 + i, 2, 1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 2 + i | 2 | 1 | 2 | 1 |

- whole(1, 1, 0)
- whole(2 + i, 2, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 2 = 1 \* 2 - 0 \* 1
- 1 = 1 \* 1 + 0 \* 2

### times(1, minus 2 - i, minus 2 - i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 1 | minus 2 - i | -2 | -1 | minus 2 - i |

- product(1, minus 2 - i, -2, -1)
- whole(minus 2 - i, -2, -1)

### product(1, minus 2 - i, -2, -1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | minus 2 - i | -2 | -1 | -2 | -1 |

- whole(1, 1, 0)
- whole(minus 2 - i, -2, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -2 = 1 \* -2 - 0 \* -1
- -1 = 1 \* -1 + 0 \* -2

### times(1, 3 + 4i, 3 + 4i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 1 | 3 + 4i | 3 | 4 | 3 + 4i |

- product(1, 3 + 4i, 3, 4)
- whole(3 + 4i, 3, 4)

### product(1, 3 + 4i, 3, 4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 3 + 4i | 3 | 4 | 3 | 4 |

- whole(1, 1, 0)
- whole(3 + 4i, 3, 4)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 3 = 1 \* 3 - 0 \* 4
- 4 = 1 \* 4 + 0 \* 3

### times(1, minus 4 + 3i, minus 4 + 3i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 1 | minus 4 + 3i | -4 | 3 | minus 4 + 3i |

- product(1, minus 4 + 3i, -4, 3)
- whole(minus 4 + 3i, -4, 3)

### product(1, minus 4 + 3i, -4, 3)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | minus 4 + 3i | -4 | 3 | -4 | 3 |

- whole(1, 1, 0)
- whole(minus 4 + 3i, -4, 3)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -4 = 1 \* -4 - 0 \* 3
- 3 = 1 \* 3 + 0 \* -4

### times(2, 1, 2)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 2 | 1 | 2 | 0 | 2 |

- product(2, 1, 2, 0)
- whole(2, 2, 0)

### product(2, 1, 2, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2 | 0 | 1 | 1 | 0 | 2 | 0 |

- whole(2, 2, 0)
- whole(1, 1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 2 = 2 \* 1 - 0 \* 0
- 0 = 2 \* 0 + 0 \* 1

### times(i, 1, i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| i | 1 | 0 | 1 | i |

- product(i, 1, 0, 1)
- whole(i, 0, 1)

### product(i, 1, 0, 1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| i | 0 | 1 | 1 | 1 | 0 | 0 | 1 |

- whole(i, 0, 1)
- whole(1, 1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = 0 \* 1 - 1 \* 0
- 1 = 0 \* 0 + 1 \* 1

### times(i, minus 1, minus i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| i | minus 1 | 0 | -1 | minus i |

- product(i, minus 1, 0, -1)
- whole(minus i, 0, -1)

### product(i, minus 1, 0, -1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| i | 0 | 1 | minus 1 | -1 | 0 | 0 | -1 |

- whole(i, 0, 1)
- whole(minus 1, -1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = 0 \* -1 - 1 \* 0
- -1 = 0 \* 0 + 1 \* -1

### times(i, minus i, 1)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| i | minus i | 1 | 0 | 1 |

- product(i, minus i, 1, 0)
- whole(1, 1, 0)

### product(i, minus i, 1, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| i | 0 | 1 | minus i | 0 | -1 | 1 | 0 |

- whole(i, 0, 1)
- whole(minus i, 0, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 1 = 0 \* 0 - 1 \* -1
- 0 = 0 \* -1 + 1 \* 0

### times(i, 3 + 4i, minus 4 + 3i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| i | 3 + 4i | -4 | 3 | minus 4 + 3i |

- product(i, 3 + 4i, -4, 3)
- whole(minus 4 + 3i, -4, 3)

### product(i, 3 + 4i, -4, 3)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| i | 0 | 1 | 3 + 4i | 3 | 4 | -4 | 3 |

- whole(i, 0, 1)
- whole(3 + 4i, 3, 4)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -4 = 0 \* 3 - 1 \* 4
- 3 = 0 \* 4 + 1 \* 3

### times(minus 1, 1, minus 1)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus 1 | 1 | -1 | 0 | minus 1 |

- product(minus 1, 1, -1, 0)
- whole(minus 1, -1, 0)

### product(minus 1, 1, -1, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | -1 | 0 | 1 | 1 | 0 | -1 | 0 |

- whole(minus 1, -1, 0)
- whole(1, 1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -1 = -1 \* 1 - 0 \* 0
- 0 = -1 \* 0 + 0 \* 1

### times(minus 1, i, minus i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus 1 | i | 0 | -1 | minus i |

- product(minus 1, i, 0, -1)
- whole(minus i, 0, -1)

### product(minus 1, i, 0, -1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | -1 | 0 | i | 0 | 1 | 0 | -1 |

- whole(minus 1, -1, 0)
- whole(i, 0, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = -1 \* 0 - 0 \* 1
- -1 = -1 \* 1 + 0 \* 0

### times(minus 1, minus i, i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus 1 | minus i | 0 | 1 | i |

- product(minus 1, minus i, 0, 1)
- whole(i, 0, 1)

### product(minus 1, minus i, 0, 1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | -1 | 0 | minus i | 0 | -1 | 0 | 1 |

- whole(minus 1, -1, 0)
- whole(minus i, 0, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = -1 \* 0 - 0 \* -1
- 1 = -1 \* -1 + 0 \* 0

### times(minus 1, 2 + i, minus 2 - i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus 1 | 2 + i | -2 | -1 | minus 2 - i |

- product(minus 1, 2 + i, -2, -1)
- whole(minus 2 - i, -2, -1)

### product(minus 1, 2 + i, -2, -1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | -1 | 0 | 2 + i | 2 | 1 | -2 | -1 |

- whole(minus 1, -1, 0)
- whole(2 + i, 2, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -2 = -1 \* 2 - 0 \* 1
- -1 = -1 \* 1 + 0 \* 2

### times(minus 1, minus 2 - i, 2 + i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus 1 | minus 2 - i | 2 | 1 | 2 + i |

- product(minus 1, minus 2 - i, 2, 1)
- whole(2 + i, 2, 1)

### product(minus 1, minus 2 - i, 2, 1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | -1 | 0 | minus 2 - i | -2 | -1 | 2 | 1 |

- whole(minus 1, -1, 0)
- whole(minus 2 - i, -2, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 2 = -1 \* -2 - 0 \* -1
- 1 = -1 \* -1 + 0 \* -2

### times(minus i, 1, minus i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus i | 1 | 0 | -1 | minus i |

- product(minus i, 1, 0, -1)
- whole(minus i, 0, -1)

### product(minus i, 1, 0, -1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 0 | -1 | 1 | 1 | 0 | 0 | -1 |

- whole(minus i, 0, -1)
- whole(1, 1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = 0 \* 1 - -1 \* 0
- -1 = 0 \* 0 + -1 \* 1

### times(minus i, i, 1)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus i | i | 1 | 0 | 1 |

- product(minus i, i, 1, 0)
- whole(1, 1, 0)

### product(minus i, i, 1, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 0 | -1 | i | 0 | 1 | 1 | 0 |

- whole(minus i, 0, -1)
- whole(i, 0, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 1 = 0 \* 0 - -1 \* 1
- 0 = 0 \* 1 + -1 \* 0

### times(minus i, minus 1, i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus i | minus 1 | 0 | 1 | i |

- product(minus i, minus 1, 0, 1)
- whole(i, 0, 1)

### product(minus i, minus 1, 0, 1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 0 | -1 | minus 1 | -1 | 0 | 0 | 1 |

- whole(minus i, 0, -1)
- whole(minus 1, -1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = 0 \* -1 - -1 \* 0
- 1 = 0 \* 0 + -1 \* -1

### times(minus i, minus 4 + 3i, 3 + 4i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus i | minus 4 + 3i | 3 | 4 | 3 + 4i |

- product(minus i, minus 4 + 3i, 3, 4)
- whole(3 + 4i, 3, 4)

### product(minus i, minus 4 + 3i, 3, 4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 0 | -1 | minus 4 + 3i | -4 | 3 | 3 | 4 |

- whole(minus i, 0, -1)
- whole(minus 4 + 3i, -4, 3)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 3 = 0 \* -4 - -1 \* 3
- 4 = 0 \* 3 + -1 \* -4

### times(2 + i, 1, 2 + i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 2 + i | 1 | 2 | 1 | 2 + i |

- product(2 + i, 1, 2, 1)
- whole(2 + i, 2, 1)

### product(2 + i, 1, 2, 1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2 | 1 | 1 | 1 | 0 | 2 | 1 |

- whole(2 + i, 2, 1)
- whole(1, 1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 2 = 2 \* 1 - 1 \* 0
- 1 = 2 \* 0 + 1 \* 1

### times(2 + i, minus 1, minus 2 - i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 2 + i | minus 1 | -2 | -1 | minus 2 - i |

- product(2 + i, minus 1, -2, -1)
- whole(minus 2 - i, -2, -1)

### product(2 + i, minus 1, -2, -1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2 | 1 | minus 1 | -1 | 0 | -2 | -1 |

- whole(2 + i, 2, 1)
- whole(minus 1, -1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -2 = 2 \* -1 - 1 \* 0
- -1 = 2 \* 0 + 1 \* -1

### times(minus 2 - i, 1, minus 2 - i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus 2 - i | 1 | -2 | -1 | minus 2 - i |

- product(minus 2 - i, 1, -2, -1)
- whole(minus 2 - i, -2, -1)

### product(minus 2 - i, 1, -2, -1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | -2 | -1 | 1 | 1 | 0 | -2 | -1 |

- whole(minus 2 - i, -2, -1)
- whole(1, 1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -2 = -2 \* 1 - -1 \* 0
- -1 = -2 \* 0 + -1 \* 1

### times(minus 2 - i, minus 1, 2 + i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus 2 - i | minus 1 | 2 | 1 | 2 + i |

- product(minus 2 - i, minus 1, 2, 1)
- whole(2 + i, 2, 1)

### product(minus 2 - i, minus 1, 2, 1)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | -2 | -1 | minus 1 | -1 | 0 | 2 | 1 |

- whole(minus 2 - i, -2, -1)
- whole(minus 1, -1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 2 = -2 \* -1 - -1 \* 0
- 1 = -2 \* 0 + -1 \* -1

### times(3 + 4i, 1, 3 + 4i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 3 + 4i | 1 | 3 | 4 | 3 + 4i |

- product(3 + 4i, 1, 3, 4)
- whole(3 + 4i, 3, 4)

### product(3 + 4i, 1, 3, 4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 3 | 4 | 1 | 1 | 0 | 3 | 4 |

- whole(3 + 4i, 3, 4)
- whole(1, 1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 3 = 3 \* 1 - 4 \* 0
- 4 = 3 \* 0 + 4 \* 1

### times(3 + 4i, i, minus 4 + 3i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| 3 + 4i | i | -4 | 3 | minus 4 + 3i |

- product(3 + 4i, i, -4, 3)
- whole(minus 4 + 3i, -4, 3)

### product(3 + 4i, i, -4, 3)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 3 | 4 | i | 0 | 1 | -4 | 3 |

- whole(3 + 4i, 3, 4)
- whole(i, 0, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -4 = 3 \* 0 - 4 \* 1
- 3 = 3 \* 1 + 4 \* 0

### times(minus 4 + 3i, 1, minus 4 + 3i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus 4 + 3i | 1 | -4 | 3 | minus 4 + 3i |

- product(minus 4 + 3i, 1, -4, 3)
- whole(minus 4 + 3i, -4, 3)

### product(minus 4 + 3i, 1, -4, 3)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | -4 | 3 | 1 | 1 | 0 | -4 | 3 |

- whole(minus 4 + 3i, -4, 3)
- whole(1, 1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -4 = -4 \* 1 - 3 \* 0
- 3 = -4 \* 0 + 3 \* 1

### times(minus 4 + 3i, minus i, 3 + 4i)

Clause 19, line 70:

| ?x | ?y | ?real | ?imaginary | ?result |
| --- | --- | --- | --- | --- |
| minus 4 + 3i | minus i | 3 | 4 | 3 + 4i |

- product(minus 4 + 3i, minus i, 3, 4)
- whole(3 + 4i, 3, 4)

### product(minus 4 + 3i, minus i, 3, 4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | -4 | 3 | minus i | 0 | -1 | 3 | 4 |

- whole(minus 4 + 3i, -4, 3)
- whole(minus i, 0, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 3 = -4 \* 0 - 3 \* -1
- 4 = -4 \* -1 + 3 \* 0

### product(2, 2, 4, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2 | 0 | 2 | 2 | 0 | 4 | 0 |

- whole(2, 2, 0)
- whole(2, 2, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 4 = 2 \* 2 - 0 \* 0
- 0 = 2 \* 0 + 0 \* 2

### product(2, i, 0, 2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2 | 0 | i | 0 | 1 | 0 | 2 |

- whole(2, 2, 0)
- whole(i, 0, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = 2 \* 0 - 0 \* 1
- 2 = 2 \* 1 + 0 \* 0

### product(2, minus 1, -2, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2 | 0 | minus 1 | -1 | 0 | -2 | 0 |

- whole(2, 2, 0)
- whole(minus 1, -1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -2 = 2 \* -1 - 0 \* 0
- 0 = 2 \* 0 + 0 \* -1

### product(2, minus i, 0, -2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2 | 0 | minus i | 0 | -1 | 0 | -2 |

- whole(2, 2, 0)
- whole(minus i, 0, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = 2 \* 0 - 0 \* -1
- -2 = 2 \* -1 + 0 \* 0

### product(2, 2 + i, 4, 2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2 | 0 | 2 + i | 2 | 1 | 4 | 2 |

- whole(2, 2, 0)
- whole(2 + i, 2, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 4 = 2 \* 2 - 0 \* 1
- 2 = 2 \* 1 + 0 \* 2

### product(2, minus 2 - i, -4, -2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2 | 0 | minus 2 - i | -2 | -1 | -4 | -2 |

- whole(2, 2, 0)
- whole(minus 2 - i, -2, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -4 = 2 \* -2 - 0 \* -1
- -2 = 2 \* -1 + 0 \* -2

### product(2, 3 + 4i, 6, 8)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2 | 0 | 3 + 4i | 3 | 4 | 6 | 8 |

- whole(2, 2, 0)
- whole(3 + 4i, 3, 4)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 6 = 2 \* 3 - 0 \* 4
- 8 = 2 \* 4 + 0 \* 3

### product(2, minus 4 + 3i, -8, 6)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2 | 0 | minus 4 + 3i | -4 | 3 | -8 | 6 |

- whole(2, 2, 0)
- whole(minus 4 + 3i, -4, 3)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -8 = 2 \* -4 - 0 \* 3
- 6 = 2 \* 3 + 0 \* -4

### product(i, 2, 0, 2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| i | 0 | 1 | 2 | 2 | 0 | 0 | 2 |

- whole(i, 0, 1)
- whole(2, 2, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = 0 \* 2 - 1 \* 0
- 2 = 0 \* 0 + 1 \* 2

### product(i, 2 + i, -1, 2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| i | 0 | 1 | 2 + i | 2 | 1 | -1 | 2 |

- whole(i, 0, 1)
- whole(2 + i, 2, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -1 = 0 \* 2 - 1 \* 1
- 2 = 0 \* 1 + 1 \* 2

### product(i, minus 2 - i, 1, -2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| i | 0 | 1 | minus 2 - i | -2 | -1 | 1 | -2 |

- whole(i, 0, 1)
- whole(minus 2 - i, -2, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 1 = 0 \* -2 - 1 \* -1
- -2 = 0 \* -1 + 1 \* -2

### product(i, minus 4 + 3i, -3, -4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| i | 0 | 1 | minus 4 + 3i | -4 | 3 | -3 | -4 |

- whole(i, 0, 1)
- whole(minus 4 + 3i, -4, 3)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -3 = 0 \* -4 - 1 \* 3
- -4 = 0 \* 3 + 1 \* -4

### product(minus 1, 2, -2, 0)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | -1 | 0 | 2 | 2 | 0 | -2 | 0 |

- whole(minus 1, -1, 0)
- whole(2, 2, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -2 = -1 \* 2 - 0 \* 0
- 0 = -1 \* 0 + 0 \* 2

### product(minus 1, 3 + 4i, -3, -4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | -1 | 0 | 3 + 4i | 3 | 4 | -3 | -4 |

- whole(minus 1, -1, 0)
- whole(3 + 4i, 3, 4)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -3 = -1 \* 3 - 0 \* 4
- -4 = -1 \* 4 + 0 \* 3

### product(minus 1, minus 4 + 3i, 4, -3)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | -1 | 0 | minus 4 + 3i | -4 | 3 | 4 | -3 |

- whole(minus 1, -1, 0)
- whole(minus 4 + 3i, -4, 3)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 4 = -1 \* -4 - 0 \* 3
- -3 = -1 \* 3 + 0 \* -4

### product(minus i, 2, 0, -2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 0 | -1 | 2 | 2 | 0 | 0 | -2 |

- whole(minus i, 0, -1)
- whole(2, 2, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 0 = 0 \* 2 - -1 \* 0
- -2 = 0 \* 0 + -1 \* 2

### product(minus i, 2 + i, 1, -2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 0 | -1 | 2 + i | 2 | 1 | 1 | -2 |

- whole(minus i, 0, -1)
- whole(2 + i, 2, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 1 = 0 \* 2 - -1 \* 1
- -2 = 0 \* 1 + -1 \* 2

### product(minus i, minus 2 - i, -1, 2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 0 | -1 | minus 2 - i | -2 | -1 | -1 | 2 |

- whole(minus i, 0, -1)
- whole(minus 2 - i, -2, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -1 = 0 \* -2 - -1 \* -1
- 2 = 0 \* -1 + -1 \* -2

### product(minus i, 3 + 4i, 4, -3)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 0 | -1 | 3 + 4i | 3 | 4 | 4 | -3 |

- whole(minus i, 0, -1)
- whole(3 + 4i, 3, 4)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 4 = 0 \* 3 - -1 \* 4
- -3 = 0 \* 4 + -1 \* 3

### product(2 + i, 2, 4, 2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2 | 1 | 2 | 2 | 0 | 4 | 2 |

- whole(2 + i, 2, 1)
- whole(2, 2, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 4 = 2 \* 2 - 1 \* 0
- 2 = 2 \* 0 + 1 \* 2

### product(2 + i, i, -1, 2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2 | 1 | i | 0 | 1 | -1 | 2 |

- whole(2 + i, 2, 1)
- whole(i, 0, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -1 = 2 \* 0 - 1 \* 1
- 2 = 2 \* 1 + 1 \* 0

### product(2 + i, minus i, 1, -2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2 | 1 | minus i | 0 | -1 | 1 | -2 |

- whole(2 + i, 2, 1)
- whole(minus i, 0, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 1 = 2 \* 0 - 1 \* -1
- -2 = 2 \* -1 + 1 \* 0

### product(2 + i, minus 2 - i, -3, -4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2 | 1 | minus 2 - i | -2 | -1 | -3 | -4 |

- whole(2 + i, 2, 1)
- whole(minus 2 - i, -2, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -3 = 2 \* -2 - 1 \* -1
- -4 = 2 \* -1 + 1 \* -2

### product(2 + i, 3 + 4i, 2, 11)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2 | 1 | 3 + 4i | 3 | 4 | 2 | 11 |

- whole(2 + i, 2, 1)
- whole(3 + 4i, 3, 4)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 2 = 2 \* 3 - 1 \* 4
- 11 = 2 \* 4 + 1 \* 3

### product(2 + i, minus 4 + 3i, -11, 2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2 | 1 | minus 4 + 3i | -4 | 3 | -11 | 2 |

- whole(2 + i, 2, 1)
- whole(minus 4 + 3i, -4, 3)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -11 = 2 \* -4 - 1 \* 3
- 2 = 2 \* 3 + 1 \* -4

### product(minus 2 - i, 2, -4, -2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | -2 | -1 | 2 | 2 | 0 | -4 | -2 |

- whole(minus 2 - i, -2, -1)
- whole(2, 2, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -4 = -2 \* 2 - -1 \* 0
- -2 = -2 \* 0 + -1 \* 2

### product(minus 2 - i, i, 1, -2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | -2 | -1 | i | 0 | 1 | 1 | -2 |

- whole(minus 2 - i, -2, -1)
- whole(i, 0, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 1 = -2 \* 0 - -1 \* 1
- -2 = -2 \* 1 + -1 \* 0

### product(minus 2 - i, minus i, -1, 2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | -2 | -1 | minus i | 0 | -1 | -1 | 2 |

- whole(minus 2 - i, -2, -1)
- whole(minus i, 0, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -1 = -2 \* 0 - -1 \* -1
- 2 = -2 \* -1 + -1 \* 0

### product(minus 2 - i, 2 + i, -3, -4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | -2 | -1 | 2 + i | 2 | 1 | -3 | -4 |

- whole(minus 2 - i, -2, -1)
- whole(2 + i, 2, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -3 = -2 \* 2 - -1 \* 1
- -4 = -2 \* 1 + -1 \* 2

### product(minus 2 - i, 3 + 4i, -2, -11)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | -2 | -1 | 3 + 4i | 3 | 4 | -2 | -11 |

- whole(minus 2 - i, -2, -1)
- whole(3 + 4i, 3, 4)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -2 = -2 \* 3 - -1 \* 4
- -11 = -2 \* 4 + -1 \* 3

### product(minus 2 - i, minus 4 + 3i, 11, -2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | -2 | -1 | minus 4 + 3i | -4 | 3 | 11 | -2 |

- whole(minus 2 - i, -2, -1)
- whole(minus 4 + 3i, -4, 3)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 11 = -2 \* -4 - -1 \* 3
- -2 = -2 \* 3 + -1 \* -4

### product(3 + 4i, 2, 6, 8)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 3 | 4 | 2 | 2 | 0 | 6 | 8 |

- whole(3 + 4i, 3, 4)
- whole(2, 2, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 6 = 3 \* 2 - 4 \* 0
- 8 = 3 \* 0 + 4 \* 2

### product(3 + 4i, minus 1, -3, -4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 3 | 4 | minus 1 | -1 | 0 | -3 | -4 |

- whole(3 + 4i, 3, 4)
- whole(minus 1, -1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -3 = 3 \* -1 - 4 \* 0
- -4 = 3 \* 0 + 4 \* -1

### product(3 + 4i, minus i, 4, -3)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 3 | 4 | minus i | 0 | -1 | 4 | -3 |

- whole(3 + 4i, 3, 4)
- whole(minus i, 0, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 4 = 3 \* 0 - 4 \* -1
- -3 = 3 \* -1 + 4 \* 0

### product(3 + 4i, 2 + i, 2, 11)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 3 | 4 | 2 + i | 2 | 1 | 2 | 11 |

- whole(3 + 4i, 3, 4)
- whole(2 + i, 2, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 2 = 3 \* 2 - 4 \* 1
- 11 = 3 \* 1 + 4 \* 2

### product(3 + 4i, minus 2 - i, -2, -11)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 3 | 4 | minus 2 - i | -2 | -1 | -2 | -11 |

- whole(3 + 4i, 3, 4)
- whole(minus 2 - i, -2, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -2 = 3 \* -2 - 4 \* -1
- -11 = 3 \* -1 + 4 \* -2

### product(3 + 4i, 3 + 4i, -7, 24)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 3 | 4 | 3 + 4i | 3 | 4 | -7 | 24 |

- whole(3 + 4i, 3, 4)
- whole(3 + 4i, 3, 4)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -7 = 3 \* 3 - 4 \* 4
- 24 = 3 \* 4 + 4 \* 3

### product(3 + 4i, minus 4 + 3i, -24, -7)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 3 | 4 | minus 4 + 3i | -4 | 3 | -24 | -7 |

- whole(3 + 4i, 3, 4)
- whole(minus 4 + 3i, -4, 3)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -24 = 3 \* -4 - 4 \* 3
- -7 = 3 \* 3 + 4 \* -4

### product(minus 4 + 3i, 2, -8, 6)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | -4 | 3 | 2 | 2 | 0 | -8 | 6 |

- whole(minus 4 + 3i, -4, 3)
- whole(2, 2, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -8 = -4 \* 2 - 3 \* 0
- 6 = -4 \* 0 + 3 \* 2

### product(minus 4 + 3i, i, -3, -4)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | -4 | 3 | i | 0 | 1 | -3 | -4 |

- whole(minus 4 + 3i, -4, 3)
- whole(i, 0, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -3 = -4 \* 0 - 3 \* 1
- -4 = -4 \* 1 + 3 \* 0

### product(minus 4 + 3i, minus 1, 4, -3)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | -4 | 3 | minus 1 | -1 | 0 | 4 | -3 |

- whole(minus 4 + 3i, -4, 3)
- whole(minus 1, -1, 0)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 4 = -4 \* -1 - 3 \* 0
- -3 = -4 \* 0 + 3 \* -1

### product(minus 4 + 3i, 2 + i, -11, 2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | -4 | 3 | 2 + i | 2 | 1 | -11 | 2 |

- whole(minus 4 + 3i, -4, 3)
- whole(2 + i, 2, 1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -11 = -4 \* 2 - 3 \* 1
- 2 = -4 \* 1 + 3 \* 2

### product(minus 4 + 3i, minus 2 - i, 11, -2)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | -4 | 3 | minus 2 - i | -2 | -1 | 11 | -2 |

- whole(minus 4 + 3i, -4, 3)
- whole(minus 2 - i, -2, -1)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 11 = -4 \* -2 - 3 \* -1
- -2 = -4 \* -1 + 3 \* -2

### product(minus 4 + 3i, 3 + 4i, -24, -7)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | -4 | 3 | 3 + 4i | 3 | 4 | -24 | -7 |

- whole(minus 4 + 3i, -4, 3)
- whole(3 + 4i, 3, 4)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- -24 = -4 \* 3 - 3 \* 4
- -7 = -4 \* 4 + 3 \* 3

### product(minus 4 + 3i, minus 4 + 3i, 7, -24)

Clause 18, line 63:

| ?x | ?a | ?b | ?y | ?c | ?d | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | -4 | 3 | minus 4 + 3i | -4 | 3 | 7 | -24 |

- whole(minus 4 + 3i, -4, 3)
- whole(minus 4 + 3i, -4, 3)
- ?a must be a number
- ?c must be a number
- ?b must be a number
- ?d must be a number
- 7 = -4 \* -4 - 3 \* 3
- -24 = -4 \* 3 + 3 \* -4

### question 2(2 + i)

Clause 29, line 138:

| ?root |
| --- |
| 2 + i |

- squareRoot(2 + i, 3 + 4i)

### question 2(minus 2 - i)

Clause 29, line 138:

| ?root |
| --- |
| minus 2 - i |

- squareRoot(minus 2 - i, 3 + 4i)

### question 3(1, i)

Clause 31, line 139:

| ?x | ?turned |
| --- | --- |
| 1 | i |

- times(i, 1, i)

### question 3(i, minus 1)

Clause 31, line 139:

| ?x | ?turned |
| --- | --- |
| i | minus 1 |

- times(i, i, minus 1)

### question 3(minus 1, minus i)

Clause 31, line 139:

| ?x | ?turned |
| --- | --- |
| minus 1 | minus i |

- times(i, minus 1, minus i)

### question 3(minus i, 1)

Clause 31, line 139:

| ?x | ?turned |
| --- | --- |
| minus i | 1 |

- times(i, minus i, 1)

### question 3(3 + 4i, minus 4 + 3i)

Clause 31, line 139:

| ?x | ?turned |
| --- | --- |
| 3 + 4i | minus 4 + 3i |

- times(i, 3 + 4i, minus 4 + 3i)

### question 4(6.123233995736766e-17, 1.0e0)

Clause 33, line 140:

| ?real | ?imaginary |
| --- | --- |
| 6.123233995736766e-17 | 1.0e0 |

- power(minus 1, half, 6.123233995736766e-17, 1.0e0)

### power(minus 1, half, 6.123233995736766e-17, 1.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | half | 0.5 | 0 | 1.0e0 | 1.5707963267948966e0 | 6.123233995736766e-17 | 1.0e0 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 0.5 \* exp(0 - 0 \* 3.141592653589793e0)
- 1.5707963267948966e0 = 0 \* ln(1.0e0) + 0.5 \* 3.141592653589793e0
- 6.123233995736766e-17 = 1.0e0 \* cos(1.5707963267948966e0)
- 1.0e0 = 1.0e0 \* sin(1.5707963267948966e0)

### polar(minus 1, 1.0e0, 3.141592653589793e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| minus 1 | -1 | 0 | 1.0e0 | 3.141592653589793e0 |

- number(minus 1, -1, 0)
- ?a must be a number
- ?b must be a number
- 1.0e0 = sqrt((-1) ^ 2 + 0 ^ 2)
- 1.0e0 \> 0
- 3.141592653589793e0 = atan2(0, -1)

### number(minus 1, -1, 0)

Clause 16, line 52:

| ?x | ?a | ?b |
| --- | --- | --- |
| minus 1 | -1 | 0 |

- whole(minus 1, -1, 0)

### number(half, 0.5, 0)

Clause 17, line 56:

| ?x | ?a | ?b |
| --- | --- | --- |
| half | 0.5 | 0 |

- decimal(half, 0.5, 0)

### power(1, 1, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | 1 | 1 | 0 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 1 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(1.0e0) + 1 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### polar(1, 1.0e0, 0.0e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 1.0e0 | 0.0e0 |

- number(1, 1, 0)
- ?a must be a number
- ?b must be a number
- 1.0e0 = sqrt(1 ^ 2 + 0 ^ 2)
- 1.0e0 \> 0
- 0.0e0 = atan2(0, 1)

### number(1, 1, 0)

Clause 16, line 52:

| ?x | ?a | ?b |
| --- | --- | --- |
| 1 | 1 | 0 |

- whole(1, 1, 0)

### power(1, 2, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | 2 | 2 | 0 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 2 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(1.0e0) + 2 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### number(2, 2, 0)

Clause 16, line 52:

| ?x | ?a | ?b |
| --- | --- | --- |
| 2 | 2 | 0 |

- whole(2, 2, 0)

### power(1, i, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | i | 0 | 1 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 0 \* exp(0 - 1 \* 0.0e0)
- 0.0e0 = 1 \* ln(1.0e0) + 0 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### number(i, 0, 1)

Clause 16, line 52:

| ?x | ?a | ?b |
| --- | --- | --- |
| i | 0 | 1 |

- whole(i, 0, 1)

### power(1, minus 1, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | minus 1 | -1 | 0 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ -1 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(1.0e0) + -1 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### power(1, minus i, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | minus i | 0 | -1 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 0 \* exp(0 - -1 \* 0.0e0)
- 0.0e0 = -1 \* ln(1.0e0) + 0 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### number(minus i, 0, -1)

Clause 16, line 52:

| ?x | ?a | ?b |
| --- | --- | --- |
| minus i | 0 | -1 |

- whole(minus i, 0, -1)

### power(1, 2 + i, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | 2 + i | 2 | 1 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 2 \* exp(0 - 1 \* 0.0e0)
- 0.0e0 = 1 \* ln(1.0e0) + 2 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### number(2 + i, 2, 1)

Clause 16, line 52:

| ?x | ?a | ?b |
| --- | --- | --- |
| 2 + i | 2 | 1 |

- whole(2 + i, 2, 1)

### power(1, minus 2 - i, 1.0e0, -0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | minus 2 - i | -2 | -1 | 1.0e0 | -0.0e0 | 1.0e0 | -0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ -2 \* exp(0 - -1 \* 0.0e0)
- -0.0e0 = -1 \* ln(1.0e0) + -2 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(-0.0e0)
- -0.0e0 = 1.0e0 \* sin(-0.0e0)

### number(minus 2 - i, -2, -1)

Clause 16, line 52:

| ?x | ?a | ?b |
| --- | --- | --- |
| minus 2 - i | -2 | -1 |

- whole(minus 2 - i, -2, -1)

### power(1, 3 + 4i, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | 3 + 4i | 3 | 4 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 3 \* exp(0 - 4 \* 0.0e0)
- 0.0e0 = 4 \* ln(1.0e0) + 3 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### number(3 + 4i, 3, 4)

Clause 16, line 52:

| ?x | ?a | ?b |
| --- | --- | --- |
| 3 + 4i | 3 | 4 |

- whole(3 + 4i, 3, 4)

### power(1, minus 4 + 3i, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | minus 4 + 3i | -4 | 3 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ -4 \* exp(0 - 3 \* 0.0e0)
- 0.0e0 = 3 \* ln(1.0e0) + -4 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### number(minus 4 + 3i, -4, 3)

Clause 16, line 52:

| ?x | ?a | ?b |
| --- | --- | --- |
| minus 4 + 3i | -4 | 3 |

- whole(minus 4 + 3i, -4, 3)

### power(1, half, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | half | 0.5 | 0 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 0.5 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(1.0e0) + 0.5 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### power(1, e, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | e | 2.718281828459045 | 0 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 2.718281828459045 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(1.0e0) + 2.718281828459045 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### number(e, 2.718281828459045, 0)

Clause 17, line 56:

| ?x | ?a | ?b |
| --- | --- | --- |
| e | 2.718281828459045 | 0 |

- decimal(e, 2.718281828459045, 0)

### power(1, pi times i, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | pi times i | 0 | 3.141592653589793 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 0 \* exp(0 - 3.141592653589793 \* 0.0e0)
- 0.0e0 = 3.141592653589793 \* ln(1.0e0) + 0 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### number(pi times i, 0, 3.141592653589793)

Clause 17, line 56:

| ?x | ?a | ?b |
| --- | --- | --- |
| pi times i | 0 | 3.141592653589793 |

- decimal(pi times i, 0, 3.141592653589793)

### power(1, minus half pi, 1.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 | minus half pi | -1.5707963267948966 | 0 | 1.0e0 | 0.0e0 | 1.0e0 | 0.0e0 |

- polar(1, 1.0e0, 0.0e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ -1.5707963267948966 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(1.0e0) + -1.5707963267948966 \* 0.0e0
- 1.0e0 = 1.0e0 \* cos(0.0e0)
- 0.0e0 = 1.0e0 \* sin(0.0e0)

### number(minus half pi, -1.5707963267948966, 0)

Clause 17, line 56:

| ?x | ?a | ?b |
| --- | --- | --- |
| minus half pi | -1.5707963267948966 | 0 |

- decimal(minus half pi, -1.5707963267948966, 0)

### power(2, 1, 2.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | 1 | 1 | 0 | 2.0e0 | 0.0e0 | 2.0e0 | 0.0e0 |

- polar(2, 2.0e0, 0.0e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.0e0 = 2.0e0 ^ 1 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.0e0) + 1 \* 0.0e0
- 2.0e0 = 2.0e0 \* cos(0.0e0)
- 0.0e0 = 2.0e0 \* sin(0.0e0)

### polar(2, 2.0e0, 0.0e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| 2 | 2 | 0 | 2.0e0 | 0.0e0 |

- number(2, 2, 0)
- ?a must be a number
- ?b must be a number
- 2.0e0 = sqrt(2 ^ 2 + 0 ^ 2)
- 2.0e0 \> 0
- 0.0e0 = atan2(0, 2)

### power(2, 2, 4.0e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | 2 | 2 | 0 | 4.0e0 | 0.0e0 | 4.0e0 | 0.0e0 |

- polar(2, 2.0e0, 0.0e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 4.0e0 = 2.0e0 ^ 2 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.0e0) + 2 \* 0.0e0
- 4.0e0 = 4.0e0 \* cos(0.0e0)
- 0.0e0 = 4.0e0 \* sin(0.0e0)

### power(2, i, 0.7692389013639721e0, 0.6389612763136348e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | i | 0 | 1 | 1.0e0 | 0.6931471805599453e0 | 0.7692389013639721e0 | 0.6389612763136348e0 |

- polar(2, 2.0e0, 0.0e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 2.0e0 ^ 0 \* exp(0 - 1 \* 0.0e0)
- 0.6931471805599453e0 = 1 \* ln(2.0e0) + 0 \* 0.0e0
- 0.7692389013639721e0 = 1.0e0 \* cos(0.6931471805599453e0)
- 0.6389612763136348e0 = 1.0e0 \* sin(0.6931471805599453e0)

### power(2, minus 1, 0.5e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | minus 1 | -1 | 0 | 0.5e0 | 0.0e0 | 0.5e0 | 0.0e0 |

- polar(2, 2.0e0, 0.0e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.5e0 = 2.0e0 ^ -1 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.0e0) + -1 \* 0.0e0
- 0.5e0 = 0.5e0 \* cos(0.0e0)
- 0.0e0 = 0.5e0 \* sin(0.0e0)

### power(2, minus i, 0.7692389013639721e0, -0.6389612763136348e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | minus i | 0 | -1 | 1.0e0 | -0.6931471805599453e0 | 0.7692389013639721e0 | -0.6389612763136348e0 |

- polar(2, 2.0e0, 0.0e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 2.0e0 ^ 0 \* exp(0 - -1 \* 0.0e0)
- -0.6931471805599453e0 = -1 \* ln(2.0e0) + 0 \* 0.0e0
- 0.7692389013639721e0 = 1.0e0 \* cos(-0.6931471805599453e0)
- -0.6389612763136348e0 = 1.0e0 \* sin(-0.6931471805599453e0)

### power(2, 2 + i, 3.0769556054558884e0, 2.555845105254539e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | 2 + i | 2 | 1 | 4.0e0 | 0.6931471805599453e0 | 3.0769556054558884e0 | 2.555845105254539e0 |

- polar(2, 2.0e0, 0.0e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 4.0e0 = 2.0e0 ^ 2 \* exp(0 - 1 \* 0.0e0)
- 0.6931471805599453e0 = 1 \* ln(2.0e0) + 2 \* 0.0e0
- 3.0769556054558884e0 = 4.0e0 \* cos(0.6931471805599453e0)
- 2.555845105254539e0 = 4.0e0 \* sin(0.6931471805599453e0)

### power(2, minus 2 - i, 0.19230972534099303e0, -0.1597403190784087e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | minus 2 - i | -2 | -1 | 0.25e0 | -0.6931471805599453e0 | 0.19230972534099303e0 | -0.1597403190784087e0 |

- polar(2, 2.0e0, 0.0e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.25e0 = 2.0e0 ^ -2 \* exp(0 - -1 \* 0.0e0)
- -0.6931471805599453e0 = -1 \* ln(2.0e0) + -2 \* 0.0e0
- 0.19230972534099303e0 = 0.25e0 \* cos(-0.6931471805599453e0)
- -0.1597403190784087e0 = 0.25e0 \* sin(-0.6931471805599453e0)

### power(2, 3 + 4i, -7.461496614688569e0, 2.885492725513448e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | 3 + 4i | 3 | 4 | 8.0e0 | 2.772588722239781e0 | -7.461496614688569e0 | 2.885492725513448e0 |

- polar(2, 2.0e0, 0.0e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 8.0e0 = 2.0e0 ^ 3 \* exp(0 - 4 \* 0.0e0)
- 2.772588722239781e0 = 4 \* ln(2.0e0) + 3 \* 0.0e0
- -7.461496614688569e0 = 8.0e0 \* cos(2.772588722239781e0)
- 2.885492725513448e0 = 8.0e0 \* sin(2.772588722239781e0)

### power(2, minus 4 + 3i, -0.030437151122861328e0, 0.05458781761092947e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | minus 4 + 3i | -4 | 3 | 0.0625e0 | 2.0794415416798357e0 | -0.030437151122861328e0 | 0.05458781761092947e0 |

- polar(2, 2.0e0, 0.0e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.0625e0 = 2.0e0 ^ -4 \* exp(0 - 3 \* 0.0e0)
- 2.0794415416798357e0 = 3 \* ln(2.0e0) + -4 \* 0.0e0
- -0.030437151122861328e0 = 0.0625e0 \* cos(2.0794415416798357e0)
- 0.05458781761092947e0 = 0.0625e0 \* sin(2.0794415416798357e0)

### power(2, half, 1.4142135623730951e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | half | 0.5 | 0 | 1.4142135623730951e0 | 0.0e0 | 1.4142135623730951e0 | 0.0e0 |

- polar(2, 2.0e0, 0.0e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.4142135623730951e0 = 2.0e0 ^ 0.5 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.0e0) + 0.5 \* 0.0e0
- 1.4142135623730951e0 = 1.4142135623730951e0 \* cos(0.0e0)
- 0.0e0 = 1.4142135623730951e0 \* sin(0.0e0)

### power(2, e, 6.5808859910179205e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | e | 2.718281828459045 | 0 | 6.5808859910179205e0 | 0.0e0 | 6.5808859910179205e0 | 0.0e0 |

- polar(2, 2.0e0, 0.0e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 6.5808859910179205e0 = 2.0e0 ^ 2.718281828459045 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.0e0) + 2.718281828459045 \* 0.0e0
- 6.5808859910179205e0 = 6.5808859910179205e0 \* cos(0.0e0)
- 0.0e0 = 6.5808859910179205e0 \* sin(0.0e0)

### power(2, pi times i, -0.5702332487688776e0, 0.8214828312256388e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | pi times i | 0 | 3.141592653589793 | 1.0e0 | 2.177586090303602e0 | -0.5702332487688776e0 | 0.8214828312256388e0 |

- polar(2, 2.0e0, 0.0e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 2.0e0 ^ 0 \* exp(0 - 3.141592653589793 \* 0.0e0)
- 2.177586090303602e0 = 3.141592653589793 \* ln(2.0e0) + 0 \* 0.0e0
- -0.5702332487688776e0 = 1.0e0 \* cos(2.177586090303602e0)
- 0.8214828312256388e0 = 1.0e0 \* sin(2.177586090303602e0)

### power(2, minus half pi, 0.33662253682241905e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 | 2.0e0 | 0.0e0 | minus half pi | -1.5707963267948966 | 0 | 0.33662253682241905e0 | 0.0e0 | 0.33662253682241905e0 | 0.0e0 |

- polar(2, 2.0e0, 0.0e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.33662253682241905e0 = 2.0e0 ^ -1.5707963267948966 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.0e0) + -1.5707963267948966 \* 0.0e0
- 0.33662253682241905e0 = 0.33662253682241905e0 \* cos(0.0e0)
- 0.0e0 = 0.33662253682241905e0 \* sin(0.0e0)

### power(i, 1, 6.123233995736766e-17, 1.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | 1 | 1 | 0 | 1.0e0 | 1.5707963267948966e0 | 6.123233995736766e-17 | 1.0e0 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 1 \* exp(0 - 0 \* 1.5707963267948966e0)
- 1.5707963267948966e0 = 0 \* ln(1.0e0) + 1 \* 1.5707963267948966e0
- 6.123233995736766e-17 = 1.0e0 \* cos(1.5707963267948966e0)
- 1.0e0 = 1.0e0 \* sin(1.5707963267948966e0)

### polar(i, 1.0e0, 1.5707963267948966e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| i | 0 | 1 | 1.0e0 | 1.5707963267948966e0 |

- number(i, 0, 1)
- ?a must be a number
- ?b must be a number
- 1.0e0 = sqrt(0 ^ 2 + 1 ^ 2)
- 1.0e0 \> 0
- 1.5707963267948966e0 = atan2(1, 0)

### power(i, 2, -1.0e0, 1.2246467991473532e-16)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | 2 | 2 | 0 | 1.0e0 | 3.141592653589793e0 | -1.0e0 | 1.2246467991473532e-16 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 2 \* exp(0 - 0 \* 1.5707963267948966e0)
- 3.141592653589793e0 = 0 \* ln(1.0e0) + 2 \* 1.5707963267948966e0
- -1.0e0 = 1.0e0 \* cos(3.141592653589793e0)
- 1.2246467991473532e-16 = 1.0e0 \* sin(3.141592653589793e0)

### power(i, i, 0.20787957635076193e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | i | 0 | 1 | 0.20787957635076193e0 | 0.0e0 | 0.20787957635076193e0 | 0.0e0 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.20787957635076193e0 = 1.0e0 ^ 0 \* exp(0 - 1 \* 1.5707963267948966e0)
- 0.0e0 = 1 \* ln(1.0e0) + 0 \* 1.5707963267948966e0
- 0.20787957635076193e0 = 0.20787957635076193e0 \* cos(0.0e0)
- 0.0e0 = 0.20787957635076193e0 \* sin(0.0e0)

### power(i, minus 1, 6.123233995736766e-17, -1.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | minus 1 | -1 | 0 | 1.0e0 | -1.5707963267948966e0 | 6.123233995736766e-17 | -1.0e0 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ -1 \* exp(0 - 0 \* 1.5707963267948966e0)
- -1.5707963267948966e0 = 0 \* ln(1.0e0) + -1 \* 1.5707963267948966e0
- 6.123233995736766e-17 = 1.0e0 \* cos(-1.5707963267948966e0)
- -1.0e0 = 1.0e0 \* sin(-1.5707963267948966e0)

### power(i, minus i, 4.810477380965351e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | minus i | 0 | -1 | 4.810477380965351e0 | 0.0e0 | 4.810477380965351e0 | 0.0e0 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 4.810477380965351e0 = 1.0e0 ^ 0 \* exp(0 - -1 \* 1.5707963267948966e0)
- 0.0e0 = -1 \* ln(1.0e0) + 0 \* 1.5707963267948966e0
- 4.810477380965351e0 = 4.810477380965351e0 \* cos(0.0e0)
- 0.0e0 = 4.810477380965351e0 \* sin(0.0e0)

### power(i, 2 + i, -0.20787957635076193e0, 2.545790577860684e-17)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | 2 + i | 2 | 1 | 0.20787957635076193e0 | 3.141592653589793e0 | -0.20787957635076193e0 | 2.545790577860684e-17 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.20787957635076193e0 = 1.0e0 ^ 2 \* exp(0 - 1 \* 1.5707963267948966e0)
- 3.141592653589793e0 = 1 \* ln(1.0e0) + 2 \* 1.5707963267948966e0
- -0.20787957635076193e0 = 0.20787957635076193e0 \* cos(3.141592653589793e0)
- 2.545790577860684e-17 = 0.20787957635076193e0 \* sin(3.141592653589793e0)

### power(i, minus 2 - i, -4.810477380965351e0, -5.89113572696996e-16)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | minus 2 - i | -2 | -1 | 4.810477380965351e0 | -3.141592653589793e0 | -4.810477380965351e0 | -5.89113572696996e-16 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 4.810477380965351e0 = 1.0e0 ^ -2 \* exp(0 - -1 \* 1.5707963267948966e0)
- -3.141592653589793e0 = -1 \* ln(1.0e0) + -2 \* 1.5707963267948966e0
- -4.810477380965351e0 = 4.810477380965351e0 \* cos(-3.141592653589793e0)
- -5.89113572696996e-16 = 4.810477380965351e0 \* sin(-3.141592653589793e0)

### power(i, 3 + 4i, -3.4304366459657674e-19, -0.0018674427317079893e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | 3 + 4i | 3 | 4 | 0.0018674427317079893e0 | 4.71238898038469e0 | -3.4304366459657674e-19 | -0.0018674427317079893e0 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.0018674427317079893e0 = 1.0e0 ^ 3 \* exp(0 - 4 \* 1.5707963267948966e0)
- 4.71238898038469e0 = 4 \* ln(1.0e0) + 3 \* 1.5707963267948966e0
- -3.4304366459657674e-19 = 0.0018674427317079893e0 \* cos(4.71238898038469e0)
- -0.0018674427317079893e0 = 0.0018674427317079893e0 \* sin(4.71238898038469e0)

### power(i, minus 4 + 3i, 0.008983291021129429e0, 2.2002717189670626e-18)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | minus 4 + 3i | -4 | 3 | 0.008983291021129429e0 | -6.283185307179586e0 | 0.008983291021129429e0 | 2.2002717189670626e-18 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.008983291021129429e0 = 1.0e0 ^ -4 \* exp(0 - 3 \* 1.5707963267948966e0)
- -6.283185307179586e0 = 3 \* ln(1.0e0) + -4 \* 1.5707963267948966e0
- 0.008983291021129429e0 = 0.008983291021129429e0 \* cos(-6.283185307179586e0)
- 2.2002717189670626e-18 = 0.008983291021129429e0 \* sin(-6.283185307179586e0)

### power(i, half, 0.7071067811865476e0, 0.7071067811865475e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | half | 0.5 | 0 | 1.0e0 | 0.7853981633974483e0 | 0.7071067811865476e0 | 0.7071067811865475e0 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 0.5 \* exp(0 - 0 \* 1.5707963267948966e0)
- 0.7853981633974483e0 = 0 \* ln(1.0e0) + 0.5 \* 1.5707963267948966e0
- 0.7071067811865476e0 = 1.0e0 \* cos(0.7853981633974483e0)
- 0.7071067811865475e0 = 1.0e0 \* sin(0.7853981633974483e0)

### power(i, e, -0.4282197734138283e0, -0.9036746237763953e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | e | 2.718281828459045 | 0 | 1.0e0 | 4.269867111336783e0 | -0.4282197734138283e0 | -0.9036746237763953e0 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 2.718281828459045 \* exp(0 - 0 \* 1.5707963267948966e0)
- 4.269867111336783e0 = 0 \* ln(1.0e0) + 2.718281828459045 \* 1.5707963267948966e0
- -0.4282197734138283e0 = 1.0e0 \* cos(4.269867111336783e0)
- -0.9036746237763953e0 = 1.0e0 \* sin(4.269867111336783e0)

### power(i, pi times i, 0.007191883355826368e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | pi times i | 0 | 3.141592653589793 | 0.007191883355826368e0 | 0.0e0 | 0.007191883355826368e0 | 0.0e0 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.007191883355826368e0 = 1.0e0 ^ 0 \* exp(0 - 3.141592653589793 \* 1.5707963267948966e0)
- 0.0e0 = 3.141592653589793 \* ln(1.0e0) + 0 \* 1.5707963267948966e0
- 0.007191883355826368e0 = 0.007191883355826368e0 \* cos(0.0e0)
- 0.0e0 = 0.007191883355826368e0 \* sin(0.0e0)

### power(i, minus half pi, -0.7812118921104881e0, -0.6242659526396992e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| i | 1.0e0 | 1.5707963267948966e0 | minus half pi | -1.5707963267948966 | 0 | 1.0e0 | -2.4674011002723395e0 | -0.7812118921104881e0 | -0.6242659526396992e0 |

- polar(i, 1.0e0, 1.5707963267948966e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ -1.5707963267948966 \* exp(0 - 0 \* 1.5707963267948966e0)
- -2.4674011002723395e0 = 0 \* ln(1.0e0) + -1.5707963267948966 \* 1.5707963267948966e0
- -0.7812118921104881e0 = 1.0e0 \* cos(-2.4674011002723395e0)
- -0.6242659526396992e0 = 1.0e0 \* sin(-2.4674011002723395e0)

### power(minus 1, 1, -1.0e0, 1.2246467991473532e-16)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | 1 | 1 | 0 | 1.0e0 | 3.141592653589793e0 | -1.0e0 | 1.2246467991473532e-16 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 1 \* exp(0 - 0 \* 3.141592653589793e0)
- 3.141592653589793e0 = 0 \* ln(1.0e0) + 1 \* 3.141592653589793e0
- -1.0e0 = 1.0e0 \* cos(3.141592653589793e0)
- 1.2246467991473532e-16 = 1.0e0 \* sin(3.141592653589793e0)

### power(minus 1, 2, 1.0e0, -2.4492935982947064e-16)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | 2 | 2 | 0 | 1.0e0 | 6.283185307179586e0 | 1.0e0 | -2.4492935982947064e-16 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 2 \* exp(0 - 0 \* 3.141592653589793e0)
- 6.283185307179586e0 = 0 \* ln(1.0e0) + 2 \* 3.141592653589793e0
- 1.0e0 = 1.0e0 \* cos(6.283185307179586e0)
- -2.4492935982947064e-16 = 1.0e0 \* sin(6.283185307179586e0)

### power(minus 1, i, 0.04321391826377226e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | i | 0 | 1 | 0.04321391826377226e0 | 0.0e0 | 0.04321391826377226e0 | 0.0e0 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.04321391826377226e0 = 1.0e0 ^ 0 \* exp(0 - 1 \* 3.141592653589793e0)
- 0.0e0 = 1 \* ln(1.0e0) + 0 \* 3.141592653589793e0
- 0.04321391826377226e0 = 0.04321391826377226e0 \* cos(0.0e0)
- 0.0e0 = 0.04321391826377226e0 \* sin(0.0e0)

### power(minus 1, minus 1, -1.0e0, -1.2246467991473532e-16)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | minus 1 | -1 | 0 | 1.0e0 | -3.141592653589793e0 | -1.0e0 | -1.2246467991473532e-16 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ -1 \* exp(0 - 0 \* 3.141592653589793e0)
- -3.141592653589793e0 = 0 \* ln(1.0e0) + -1 \* 3.141592653589793e0
- -1.0e0 = 1.0e0 \* cos(-3.141592653589793e0)
- -1.2246467991473532e-16 = 1.0e0 \* sin(-3.141592653589793e0)

### power(minus 1, minus i, 23.140692632779267e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | minus i | 0 | -1 | 23.140692632779267e0 | 0.0e0 | 23.140692632779267e0 | 0.0e0 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 23.140692632779267e0 = 1.0e0 ^ 0 \* exp(0 - -1 \* 3.141592653589793e0)
- 0.0e0 = -1 \* ln(1.0e0) + 0 \* 3.141592653589793e0
- 23.140692632779267e0 = 23.140692632779267e0 \* cos(0.0e0)
- 0.0e0 = 23.140692632779267e0 \* sin(0.0e0)

### power(minus 1, 2 + i, 0.04321391826377226e0, -1.0584357336068808e-17)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | 2 + i | 2 | 1 | 0.04321391826377226e0 | 6.283185307179586e0 | 0.04321391826377226e0 | -1.0584357336068808e-17 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.04321391826377226e0 = 1.0e0 ^ 2 \* exp(0 - 1 \* 3.141592653589793e0)
- 6.283185307179586e0 = 1 \* ln(1.0e0) + 2 \* 3.141592653589793e0
- 0.04321391826377226e0 = 0.04321391826377226e0 \* cos(6.283185307179586e0)
- -1.0584357336068808e-17 = 0.04321391826377226e0 \* sin(6.283185307179586e0)

### power(minus 1, minus 2 - i, 23.140692632779267e0, 5.6678350325571734e-15)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | minus 2 - i | -2 | -1 | 23.140692632779267e0 | -6.283185307179586e0 | 23.140692632779267e0 | 5.6678350325571734e-15 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 23.140692632779267e0 = 1.0e0 ^ -2 \* exp(0 - -1 \* 3.141592653589793e0)
- -6.283185307179586e0 = -1 \* ln(1.0e0) + -2 \* 3.141592653589793e0
- 23.140692632779267e0 = 23.140692632779267e0 \* cos(-6.283185307179586e0)
- 5.6678350325571734e-15 = 23.140692632779267e0 \* sin(-6.283185307179586e0)

### power(minus 1, 3 + 4i, -3.4873423562089973e-06, 1.2812287962187011e-21)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | 3 + 4i | 3 | 4 | 3.4873423562089973e-06 | 9.42477796076938e0 | -3.4873423562089973e-06 | 1.2812287962187011e-21 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 3.4873423562089973e-06 = 1.0e0 ^ 3 \* exp(0 - 4 \* 3.141592653589793e0)
- 9.42477796076938e0 = 4 \* ln(1.0e0) + 3 \* 3.141592653589793e0
- -3.4873423562089973e-06 = 3.4873423562089973e-06 \* cos(9.42477796076938e0)
- 1.2812287962187011e-21 = 3.4873423562089973e-06 \* sin(9.42477796076938e0)

### power(minus 1, minus 4 + 3i, 8.069951757030463e-05, 3.953136235408366e-20)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | minus 4 + 3i | -4 | 3 | 8.069951757030463e-05 | -12.566370614359172e0 | 8.069951757030463e-05 | 3.953136235408366e-20 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 8.069951757030463e-05 = 1.0e0 ^ -4 \* exp(0 - 3 \* 3.141592653589793e0)
- -12.566370614359172e0 = 3 \* ln(1.0e0) + -4 \* 3.141592653589793e0
- 8.069951757030463e-05 = 8.069951757030463e-05 \* cos(-12.566370614359172e0)
- 3.953136235408366e-20 = 8.069951757030463e-05 \* sin(-12.566370614359172e0)

### power(minus 1, e, -0.6332556513148192e0, 0.773942685266709e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | e | 2.718281828459045 | 0 | 1.0e0 | 8.539734222673566e0 | -0.6332556513148192e0 | 0.773942685266709e0 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 2.718281828459045 \* exp(0 - 0 \* 3.141592653589793e0)
- 8.539734222673566e0 = 0 \* ln(1.0e0) + 2.718281828459045 \* 3.141592653589793e0
- -0.6332556513148192e0 = 1.0e0 \* cos(8.539734222673566e0)
- 0.773942685266709e0 = 1.0e0 \* sin(8.539734222673566e0)

### power(minus 1, pi times i, 5.172318620381234e-05, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | pi times i | 0 | 3.141592653589793 | 5.172318620381234e-05 | 0.0e0 | 5.172318620381234e-05 | 0.0e0 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 5.172318620381234e-05 = 1.0e0 ^ 0 \* exp(0 - 3.141592653589793 \* 3.141592653589793e0)
- 0.0e0 = 3.141592653589793 \* ln(1.0e0) + 0 \* 3.141592653589793e0
- 5.172318620381234e-05 = 5.172318620381234e-05 \* cos(0.0e0)
- 0.0e0 = 5.172318620381234e-05 \* sin(0.0e0)

### power(minus 1, minus half pi, 0.22058404074969779e0, 0.9753679720836315e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 1 | 1.0e0 | 3.141592653589793e0 | minus half pi | -1.5707963267948966 | 0 | 1.0e0 | -4.934802200544679e0 | 0.22058404074969779e0 | 0.9753679720836315e0 |

- polar(minus 1, 1.0e0, 3.141592653589793e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ -1.5707963267948966 \* exp(0 - 0 \* 3.141592653589793e0)
- -4.934802200544679e0 = 0 \* ln(1.0e0) + -1.5707963267948966 \* 3.141592653589793e0
- 0.22058404074969779e0 = 1.0e0 \* cos(-4.934802200544679e0)
- 0.9753679720836315e0 = 1.0e0 \* sin(-4.934802200544679e0)

### power(minus i, 1, 6.123233995736766e-17, -1.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | 1 | 1 | 0 | 1.0e0 | -1.5707963267948966e0 | 6.123233995736766e-17 | -1.0e0 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 1 \* exp(0 - 0 \* -1.5707963267948966e0)
- -1.5707963267948966e0 = 0 \* ln(1.0e0) + 1 \* -1.5707963267948966e0
- 6.123233995736766e-17 = 1.0e0 \* cos(-1.5707963267948966e0)
- -1.0e0 = 1.0e0 \* sin(-1.5707963267948966e0)

### polar(minus i, 1.0e0, -1.5707963267948966e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| minus i | 0 | -1 | 1.0e0 | -1.5707963267948966e0 |

- number(minus i, 0, -1)
- ?a must be a number
- ?b must be a number
- 1.0e0 = sqrt(0 ^ 2 + (-1) ^ 2)
- 1.0e0 \> 0
- -1.5707963267948966e0 = atan2(-1, 0)

### power(minus i, 2, -1.0e0, -1.2246467991473532e-16)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | 2 | 2 | 0 | 1.0e0 | -3.141592653589793e0 | -1.0e0 | -1.2246467991473532e-16 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 2 \* exp(0 - 0 \* -1.5707963267948966e0)
- -3.141592653589793e0 = 0 \* ln(1.0e0) + 2 \* -1.5707963267948966e0
- -1.0e0 = 1.0e0 \* cos(-3.141592653589793e0)
- -1.2246467991473532e-16 = 1.0e0 \* sin(-3.141592653589793e0)

### power(minus i, i, 4.810477380965351e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | i | 0 | 1 | 4.810477380965351e0 | 0.0e0 | 4.810477380965351e0 | 0.0e0 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 4.810477380965351e0 = 1.0e0 ^ 0 \* exp(0 - 1 \* -1.5707963267948966e0)
- 0.0e0 = 1 \* ln(1.0e0) + 0 \* -1.5707963267948966e0
- 4.810477380965351e0 = 4.810477380965351e0 \* cos(0.0e0)
- 0.0e0 = 4.810477380965351e0 \* sin(0.0e0)

### power(minus i, minus 1, 6.123233995736766e-17, 1.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | minus 1 | -1 | 0 | 1.0e0 | 1.5707963267948966e0 | 6.123233995736766e-17 | 1.0e0 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ -1 \* exp(0 - 0 \* -1.5707963267948966e0)
- 1.5707963267948966e0 = 0 \* ln(1.0e0) + -1 \* -1.5707963267948966e0
- 6.123233995736766e-17 = 1.0e0 \* cos(1.5707963267948966e0)
- 1.0e0 = 1.0e0 \* sin(1.5707963267948966e0)

### power(minus i, minus i, 0.20787957635076193e0, -0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | minus i | 0 | -1 | 0.20787957635076193e0 | -0.0e0 | 0.20787957635076193e0 | -0.0e0 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.20787957635076193e0 = 1.0e0 ^ 0 \* exp(0 - -1 \* -1.5707963267948966e0)
- -0.0e0 = -1 \* ln(1.0e0) + 0 \* -1.5707963267948966e0
- 0.20787957635076193e0 = 0.20787957635076193e0 \* cos(-0.0e0)
- -0.0e0 = 0.20787957635076193e0 \* sin(-0.0e0)

### power(minus i, 2 + i, -4.810477380965351e0, -5.89113572696996e-16)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | 2 + i | 2 | 1 | 4.810477380965351e0 | -3.141592653589793e0 | -4.810477380965351e0 | -5.89113572696996e-16 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 4.810477380965351e0 = 1.0e0 ^ 2 \* exp(0 - 1 \* -1.5707963267948966e0)
- -3.141592653589793e0 = 1 \* ln(1.0e0) + 2 \* -1.5707963267948966e0
- -4.810477380965351e0 = 4.810477380965351e0 \* cos(-3.141592653589793e0)
- -5.89113572696996e-16 = 4.810477380965351e0 \* sin(-3.141592653589793e0)

### power(minus i, minus 2 - i, -0.20787957635076193e0, 2.545790577860684e-17)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | minus 2 - i | -2 | -1 | 0.20787957635076193e0 | 3.141592653589793e0 | -0.20787957635076193e0 | 2.545790577860684e-17 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.20787957635076193e0 = 1.0e0 ^ -2 \* exp(0 - -1 \* -1.5707963267948966e0)
- 3.141592653589793e0 = -1 \* ln(1.0e0) + -2 \* -1.5707963267948966e0
- -0.20787957635076193e0 = 0.20787957635076193e0 \* cos(3.141592653589793e0)
- 2.545790577860684e-17 = 0.20787957635076193e0 \* sin(3.141592653589793e0)

### power(minus i, 3 + 4i, -9.8368221286278e-14, 535.4916555247646e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | 3 + 4i | 3 | 4 | 535.4916555247646e0 | -4.71238898038469e0 | -9.8368221286278e-14 | 535.4916555247646e0 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 535.4916555247646e0 = 1.0e0 ^ 3 \* exp(0 - 4 \* -1.5707963267948966e0)
- -4.71238898038469e0 = 4 \* ln(1.0e0) + 3 \* -1.5707963267948966e0
- -9.8368221286278e-14 = 535.4916555247646e0 \* cos(-4.71238898038469e0)
- 535.4916555247646e0 = 535.4916555247646e0 \* sin(-4.71238898038469e0)

### power(minus i, minus 4 + 3i, 111.31777848985621e0, -2.72649922231593e-14)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | minus 4 + 3i | -4 | 3 | 111.31777848985621e0 | 6.283185307179586e0 | 111.31777848985621e0 | -2.72649922231593e-14 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 111.31777848985621e0 = 1.0e0 ^ -4 \* exp(0 - 3 \* -1.5707963267948966e0)
- 6.283185307179586e0 = 3 \* ln(1.0e0) + -4 \* -1.5707963267948966e0
- 111.31777848985621e0 = 111.31777848985621e0 \* cos(6.283185307179586e0)
- -2.72649922231593e-14 = 111.31777848985621e0 \* sin(6.283185307179586e0)

### power(minus i, half, 0.7071067811865476e0, -0.7071067811865475e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | half | 0.5 | 0 | 1.0e0 | -0.7853981633974483e0 | 0.7071067811865476e0 | -0.7071067811865475e0 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 0.5 \* exp(0 - 0 \* -1.5707963267948966e0)
- -0.7853981633974483e0 = 0 \* ln(1.0e0) + 0.5 \* -1.5707963267948966e0
- 0.7071067811865476e0 = 1.0e0 \* cos(-0.7853981633974483e0)
- -0.7071067811865475e0 = 1.0e0 \* sin(-0.7853981633974483e0)

### power(minus i, e, -0.4282197734138283e0, 0.9036746237763953e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | e | 2.718281828459045 | 0 | 1.0e0 | -4.269867111336783e0 | -0.4282197734138283e0 | 0.9036746237763953e0 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ 2.718281828459045 \* exp(0 - 0 \* -1.5707963267948966e0)
- -4.269867111336783e0 = 0 \* ln(1.0e0) + 2.718281828459045 \* -1.5707963267948966e0
- -0.4282197734138283e0 = 1.0e0 \* cos(-4.269867111336783e0)
- 0.9036746237763953e0 = 1.0e0 \* sin(-4.269867111336783e0)

### power(minus i, pi times i, 139.0456366606487e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | pi times i | 0 | 3.141592653589793 | 139.0456366606487e0 | 0.0e0 | 139.0456366606487e0 | 0.0e0 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 139.0456366606487e0 = 1.0e0 ^ 0 \* exp(0 - 3.141592653589793 \* -1.5707963267948966e0)
- 0.0e0 = 3.141592653589793 \* ln(1.0e0) + 0 \* -1.5707963267948966e0
- 139.0456366606487e0 = 139.0456366606487e0 \* cos(0.0e0)
- 0.0e0 = 139.0456366606487e0 \* sin(0.0e0)

### power(minus i, minus half pi, -0.7812118921104881e0, 0.6242659526396992e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus i | 1.0e0 | -1.5707963267948966e0 | minus half pi | -1.5707963267948966 | 0 | 1.0e0 | 2.4674011002723395e0 | -0.7812118921104881e0 | 0.6242659526396992e0 |

- polar(minus i, 1.0e0, -1.5707963267948966e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 1.0e0 ^ -1.5707963267948966 \* exp(0 - 0 \* -1.5707963267948966e0)
- 2.4674011002723395e0 = 0 \* ln(1.0e0) + -1.5707963267948966 \* -1.5707963267948966e0
- -0.7812118921104881e0 = 1.0e0 \* cos(2.4674011002723395e0)
- 0.6242659526396992e0 = 1.0e0 \* sin(2.4674011002723395e0)

### power(2 + i, 1, 2.0e0, 1.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | 1 | 1 | 0 | 2.23606797749979e0 | 0.4636476090008061e0 | 2.0e0 | 1.0e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.23606797749979e0 = 2.23606797749979e0 ^ 1 \* exp(0 - 0 \* 0.4636476090008061e0)
- 0.4636476090008061e0 = 0 \* ln(2.23606797749979e0) + 1 \* 0.4636476090008061e0
- 2.0e0 = 2.23606797749979e0 \* cos(0.4636476090008061e0)
- 1.0e0 = 2.23606797749979e0 \* sin(0.4636476090008061e0)

### polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| 2 + i | 2 | 1 | 2.23606797749979e0 | 0.4636476090008061e0 |

- number(2 + i, 2, 1)
- ?a must be a number
- ?b must be a number
- 2.23606797749979e0 = sqrt(2 ^ 2 + 1 ^ 2)
- 2.23606797749979e0 \> 0
- 0.4636476090008061e0 = atan2(1, 2)

### power(2 + i, 2, 3.000000000000001e0, 4.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | 2 | 2 | 0 | 5.000000000000001e0 | 0.9272952180016122e0 | 3.000000000000001e0 | 4.0e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 5.000000000000001e0 = 2.23606797749979e0 ^ 2 \* exp(0 - 0 \* 0.4636476090008061e0)
- 0.9272952180016122e0 = 0 \* ln(2.23606797749979e0) + 2 \* 0.4636476090008061e0
- 3.000000000000001e0 = 5.000000000000001e0 \* cos(0.9272952180016122e0)
- 4.0e0 = 5.000000000000001e0 \* sin(0.9272952180016122e0)

### power(2 + i, i, 0.4360840896418864e0, 0.45326923947599446e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | i | 0 | 1 | 0.6289851641286456e0 | 0.8047189562170503e0 | 0.4360840896418864e0 | 0.45326923947599446e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.6289851641286456e0 = 2.23606797749979e0 ^ 0 \* exp(0 - 1 \* 0.4636476090008061e0)
- 0.8047189562170503e0 = 1 \* ln(2.23606797749979e0) + 0 \* 0.4636476090008061e0
- 0.4360840896418864e0 = 0.6289851641286456e0 \* cos(0.8047189562170503e0)
- 0.45326923947599446e0 = 0.6289851641286456e0 \* sin(0.8047189562170503e0)

### power(2 + i, minus 1, 0.39999999999999997e0, -0.19999999999999998e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | minus 1 | -1 | 0 | 0.4472135954999579e0 | -0.4636476090008061e0 | 0.39999999999999997e0 | -0.19999999999999998e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.4472135954999579e0 = 2.23606797749979e0 ^ -1 \* exp(0 - 0 \* 0.4636476090008061e0)
- -0.4636476090008061e0 = 0 \* ln(2.23606797749979e0) + -1 \* 0.4636476090008061e0
- 0.39999999999999997e0 = 0.4472135954999579e0 \* cos(-0.4636476090008061e0)
- -0.19999999999999998e0 = 0.4472135954999579e0 \* sin(-0.4636476090008061e0)

### power(2 + i, minus i, 1.1022736817290708e0, -1.145711951614734e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | minus i | 0 | -1 | 1.5898626184376445e0 | -0.8047189562170503e0 | 1.1022736817290708e0 | -1.145711951614734e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.5898626184376445e0 = 2.23606797749979e0 ^ 0 \* exp(0 - -1 \* 0.4636476090008061e0)
- -0.8047189562170503e0 = -1 \* ln(2.23606797749979e0) + 0 \* 0.4636476090008061e0
- 1.1022736817290708e0 = 1.5898626184376445e0 \* cos(-0.8047189562170503e0)
- -1.145711951614734e0 = 1.5898626184376445e0 \* sin(-0.8047189562170503e0)

### power(2 + i, 2 + i, -0.5048246889783189e0, 3.1041440769955297e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | 2 + i | 2 | 1 | 3.1449258206432287e0 | 1.7320141742186625e0 | -0.5048246889783189e0 | 3.1041440769955297e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 3.1449258206432287e0 = 2.23606797749979e0 ^ 2 \* exp(0 - 1 \* 0.4636476090008061e0)
- 1.7320141742186625e0 = 1 \* ln(2.23606797749979e0) + 2 \* 0.4636476090008061e0
- -0.5048246889783189e0 = 3.1449258206432287e0 \* cos(1.7320141742186625e0)
- 3.1041440769955297e0 = 3.1449258206432287e0 \* sin(1.7320141742186625e0)

### power(2 + i, minus 2 - i, -0.05104107045086896e0, -0.31384922327041936e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | minus 2 - i | -2 | -1 | 0.3179725236875289e0 | -1.7320141742186625e0 | -0.05104107045086896e0 | -0.31384922327041936e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.3179725236875289e0 = 2.23606797749979e0 ^ -2 \* exp(0 - -1 \* 0.4636476090008061e0)
- -1.7320141742186625e0 = -1 \* ln(2.23606797749979e0) + -2 \* 0.4636476090008061e0
- -0.05104107045086896e0 = 0.3179725236875289e0 \* cos(-1.7320141742186625e0)
- -0.31384922327041936e0 = 0.3179725236875289e0 \* sin(-1.7320141742186625e0)

### power(2 + i, 3 + 4i, -0.17917465691658105e0, -1.7407165639766227e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | 3 + 4i | 3 | 4 | 1.7499136303782978e0 | 4.6098186518706195e0 | -0.17917465691658105e0 | -1.7407165639766227e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.7499136303782978e0 = 2.23606797749979e0 ^ 3 \* exp(0 - 4 \* 0.4636476090008061e0)
- 4.6098186518706195e0 = 4 \* ln(2.23606797749979e0) + 3 \* 0.4636476090008061e0
- -0.17917465691658105e0 = 1.7499136303782978e0 \* cos(4.6098186518706195e0)
- -1.7407165639766227e0 = 1.7499136303782978e0 \* sin(4.6098186518706195e0)

### power(2 + i, minus 4 + 3i, 0.00843554971853692e0, 0.005283570388949358e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | minus 4 + 3i | -4 | 3 | 0.009953623215135822e0 | 0.5595664326479264e0 | 0.00843554971853692e0 | 0.005283570388949358e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.009953623215135822e0 = 2.23606797749979e0 ^ -4 \* exp(0 - 3 \* 0.4636476090008061e0)
- 0.5595664326479264e0 = 3 \* ln(2.23606797749979e0) + -4 \* 0.4636476090008061e0
- 0.00843554971853692e0 = 0.009953623215135822e0 \* cos(0.5595664326479264e0)
- 0.005283570388949358e0 = 0.009953623215135822e0 \* sin(0.5595664326479264e0)

### power(2 + i, half, 1.455346690225355e0, 0.34356074972251244e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | half | 0.5 | 0 | 1.4953487812212205e0 | 0.23182380450040305e0 | 1.455346690225355e0 | 0.34356074972251244e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.4953487812212205e0 = 2.23606797749979e0 ^ 0.5 \* exp(0 - 0 \* 0.4636476090008061e0)
- 0.23182380450040305e0 = 0 \* ln(2.23606797749979e0) + 0.5 \* 0.4636476090008061e0
- 1.455346690225355e0 = 1.4953487812212205e0 \* cos(0.23182380450040305e0)
- 0.34356074972251244e0 = 1.4953487812212205e0 \* sin(0.23182380450040305e0)

### power(2 + i, e, 2.722831271253854e0, 8.486374316190359e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | e | 2.718281828459045 | 0 | 8.912483333292313e0 | 1.2603248703553755e0 | 2.722831271253854e0 | 8.486374316190359e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 8.912483333292313e0 = 2.23606797749979e0 ^ 2.718281828459045 \* exp(0 - 0 \* 0.4636476090008061e0)
- 1.2603248703553755e0 = 0 \* ln(2.23606797749979e0) + 2.718281828459045 \* 0.4636476090008061e0
- 2.722831271253854e0 = 8.912483333292313e0 \* cos(1.2603248703553755e0)
- 8.486374316190359e0 = 8.912483333292313e0 \* sin(1.2603248703553755e0)

### power(2 + i, pi times i, -0.19053431574910618e0, 0.13416123861821364e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | pi times i | 0 | 3.141592653589793 | 0.23302910424570006e0 | 2.5280991610559314e0 | -0.19053431574910618e0 | 0.13416123861821364e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.23302910424570006e0 = 2.23606797749979e0 ^ 0 \* exp(0 - 3.141592653589793 \* 0.4636476090008061e0)
- 2.5280991610559314e0 = 3.141592653589793 \* ln(2.23606797749979e0) + 0 \* 0.4636476090008061e0
- -0.19053431574910618e0 = 0.23302910424570006e0 \* cos(2.5280991610559314e0)
- 0.13416123861821364e0 = 0.23302910424570006e0 \* sin(2.5280991610559314e0)

### power(2 + i, minus half pi, 0.2108382116253913e0, -0.18803678303798363e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 | minus half pi | -1.5707963267948966 | 0 | 0.28250766937672156e0 | -0.7282959611457026e0 | 0.2108382116253913e0 | -0.18803678303798363e0 |

- polar(2 + i, 2.23606797749979e0, 0.4636476090008061e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.28250766937672156e0 = 2.23606797749979e0 ^ -1.5707963267948966 \* exp(0 - 0 \* 0.4636476090008061e0)
- -0.7282959611457026e0 = 0 \* ln(2.23606797749979e0) + -1.5707963267948966 \* 0.4636476090008061e0
- 0.2108382116253913e0 = 0.28250766937672156e0 \* cos(-0.7282959611457026e0)
- -0.18803678303798363e0 = 0.28250766937672156e0 \* sin(-0.7282959611457026e0)

### power(minus 2 - i, 1, -2.0e0, -1.0000000000000004e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | 1 | 1 | 0 | 2.23606797749979e0 | -2.677945044588987e0 | -2.0e0 | -1.0000000000000004e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.23606797749979e0 = 2.23606797749979e0 ^ 1 \* exp(0 - 0 \* -2.677945044588987e0)
- -2.677945044588987e0 = 0 \* ln(2.23606797749979e0) + 1 \* -2.677945044588987e0
- -2.0e0 = 2.23606797749979e0 \* cos(-2.677945044588987e0)
- -1.0000000000000004e0 = 2.23606797749979e0 \* sin(-2.677945044588987e0)

### polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| minus 2 - i | -2 | -1 | 2.23606797749979e0 | -2.677945044588987e0 |

- number(minus 2 - i, -2, -1)
- ?a must be a number
- ?b must be a number
- 2.23606797749979e0 = sqrt((-2) ^ 2 + (-1) ^ 2)
- 2.23606797749979e0 \> 0
- -2.677945044588987e0 = atan2(-1, -2)

### power(minus 2 - i, 2, 2.999999999999999e0, 4.000000000000002e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | 2 | 2 | 0 | 5.000000000000001e0 | -5.355890089177974e0 | 2.999999999999999e0 | 4.000000000000002e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 5.000000000000001e0 = 2.23606797749979e0 ^ 2 \* exp(0 - 0 \* -2.677945044588987e0)
- -5.355890089177974e0 = 0 \* ln(2.23606797749979e0) + 2 \* -2.677945044588987e0
- 2.999999999999999e0 = 5.000000000000001e0 \* cos(-5.355890089177974e0)
- 4.000000000000002e0 = 5.000000000000001e0 \* sin(-5.355890089177974e0)

### power(minus 2 - i, i, 10.091287880448252e0, 10.488964150607606e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | i | 0 | 1 | 14.555152353679205e0 | 0.8047189562170503e0 | 10.091287880448252e0 | 10.488964150607606e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 14.555152353679205e0 = 2.23606797749979e0 ^ 0 \* exp(0 - 1 \* -2.677945044588987e0)
- 0.8047189562170503e0 = 1 \* ln(2.23606797749979e0) + 0 \* -2.677945044588987e0
- 10.091287880448252e0 = 14.555152353679205e0 \* cos(0.8047189562170503e0)
- 10.488964150607606e0 = 14.555152353679205e0 \* sin(0.8047189562170503e0)

### power(minus 2 - i, minus 1, -0.39999999999999997e0, 0.20000000000000007e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | minus 1 | -1 | 0 | 0.4472135954999579e0 | 2.677945044588987e0 | -0.39999999999999997e0 | 0.20000000000000007e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.4472135954999579e0 = 2.23606797749979e0 ^ -1 \* exp(0 - 0 \* -2.677945044588987e0)
- 2.677945044588987e0 = 0 \* ln(2.23606797749979e0) + -1 \* -2.677945044588987e0
- -0.39999999999999997e0 = 0.4472135954999579e0 \* cos(2.677945044588987e0)
- 0.20000000000000007e0 = 0.4472135954999579e0 \* sin(2.677945044588987e0)

### power(minus 2 - i, minus i, 0.047633564786547386e0, -0.049510702630906116e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | minus i | 0 | -1 | 0.06870419324379132e0 | -0.8047189562170503e0 | 0.047633564786547386e0 | -0.049510702630906116e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.06870419324379132e0 = 2.23606797749979e0 ^ 0 \* exp(0 - -1 \* -2.677945044588987e0)
- -0.8047189562170503e0 = -1 \* ln(2.23606797749979e0) + 0 \* -2.677945044588987e0
- 0.047633564786547386e0 = 0.06870419324379132e0 \* cos(-0.8047189562170503e0)
- -0.049510702630906116e0 = 0.06870419324379132e0 \* sin(-0.8047189562170503e0)

### power(minus 2 - i, 2 + i, -11.681992961085653e0, 71.83204397361584e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | 2 + i | 2 | 1 | 72.77576176839604e0 | -4.551171132960924e0 | -11.681992961085653e0 | 71.83204397361584e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 72.77576176839604e0 = 2.23606797749979e0 ^ 2 \* exp(0 - 1 \* -2.677945044588987e0)
- -4.551171132960924e0 = 1 \* ln(2.23606797749979e0) + 2 \* -2.677945044588987e0
- -11.681992961085653e0 = 72.77576176839604e0 \* cos(-4.551171132960924e0)
- 71.83204397361584e0 = 72.77576176839604e0 \* sin(-4.551171132960924e0)

### power(minus 2 - i, minus 2 - i, -0.0022056846465592903e0, -0.013562654681556315e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | minus 2 - i | -2 | -1 | 0.013740838648758262e0 | 4.551171132960924e0 | -0.0022056846465592903e0 | -0.013562654681556315e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.013740838648758262e0 = 2.23606797749979e0 ^ -2 \* exp(0 - -1 \* -2.677945044588987e0)
- 4.551171132960924e0 = -1 \* ln(2.23606797749979e0) + -2 \* -2.677945044588987e0
- -0.0022056846465592903e0 = 0.013740838648758262e0 \* cos(4.551171132960924e0)
- -0.013562654681556315e0 = 0.013740838648758262e0 \* sin(4.551171132960924e0)

### power(minus 2 - i, 3 + 4i, 51378.56815163828e0, 499152.7605190193e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | 3 + 4i | 3 | 4 | 501790.03138670465e0 | -4.814959308898759e0 | 51378.56815163828e0 | 499152.7605190193e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 501790.03138670465e0 = 2.23606797749979e0 ^ 3 \* exp(0 - 4 \* -2.677945044588987e0)
- -4.814959308898759e0 = 4 \* ln(2.23606797749979e0) + 3 \* -2.677945044588987e0
- 51378.56815163828e0 = 501790.03138670465e0 \* cos(-4.814959308898759e0)
- 499152.7605190193e0 = 501790.03138670465e0 \* sin(-4.814959308898759e0)

### power(minus 2 - i, minus 4 + 3i, 104.5303611782802e0, 65.47214342819777e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | minus 4 + 3i | -4 | 3 | 123.34179329466639e0 | 13.125937047007099e0 | 104.5303611782802e0 | 65.47214342819777e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 123.34179329466639e0 = 2.23606797749979e0 ^ -4 \* exp(0 - 3 \* -2.677945044588987e0)
- 13.125937047007099e0 = 3 \* ln(2.23606797749979e0) + -4 \* -2.677945044588987e0
- 104.5303611782802e0 = 123.34179329466639e0 \* cos(13.125937047007099e0)
- 65.47214342819777e0 = 123.34179329466639e0 \* sin(13.125937047007099e0)

### power(minus 2 - i, half, 0.3435607497225126e0, -1.455346690225355e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | half | 0.5 | 0 | 1.4953487812212205e0 | -1.3389725222944935e0 | 0.3435607497225126e0 | -1.455346690225355e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.4953487812212205e0 = 2.23606797749979e0 ^ 0.5 \* exp(0 - 0 \* -2.677945044588987e0)
- -1.3389725222944935e0 = 0 \* ln(2.23606797749979e0) + 0.5 \* -2.677945044588987e0
- 0.3435607497225126e0 = 1.4953487812212205e0 \* cos(-1.3389725222944935e0)
- -1.455346690225355e0 = 1.4953487812212205e0 \* sin(-1.3389725222944935e0)

### power(minus 2 - i, e, 4.843719036352578e0, -7.481359840502855e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | e | 2.718281828459045 | 0 | 8.912483333292313e0 | -7.279409352318191e0 | 4.843719036352578e0 | -7.481359840502855e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 8.912483333292313e0 = 2.23606797749979e0 ^ 2.718281828459045 \* exp(0 - 0 \* -2.677945044588987e0)
- -7.279409352318191e0 = 0 \* ln(2.23606797749979e0) + 2.718281828459045 \* -2.677945044588987e0
- 4.843719036352578e0 = 8.912483333292313e0 \* cos(-7.279409352318191e0)
- -7.481359840502855e0 = 8.912483333292313e0 \* sin(-7.279409352318191e0)

### power(minus 2 - i, pi times i, -3683.7312186901304e0, 2593.83167327625e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | pi times i | 0 | 3.141592653589793 | 4505.312246764184e0 | 2.5280991610559314e0 | -3683.7312186901304e0 | 2593.83167327625e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 4505.312246764184e0 = 2.23606797749979e0 ^ 0 \* exp(0 - 3.141592653589793 \* -2.677945044588987e0)
- 2.5280991610559314e0 = 3.141592653589793 \* ln(2.23606797749979e0) + 0 \* -2.677945044588987e0
- -3683.7312186901304e0 = 4505.312246764184e0 \* cos(2.5280991610559314e0)
- 2593.83167327625e0 = 4505.312246764184e0 \* sin(2.5280991610559314e0)

### power(minus 2 - i, minus half pi, -0.1368975110841192e0, -0.2471227523228901e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 | minus half pi | -1.5707963267948966 | 0 | 0.28250766937672156e0 | 4.206506239398976e0 | -0.1368975110841192e0 | -0.2471227523228901e0 |

- polar(minus 2 - i, 2.23606797749979e0, -2.677945044588987e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.28250766937672156e0 = 2.23606797749979e0 ^ -1.5707963267948966 \* exp(0 - 0 \* -2.677945044588987e0)
- 4.206506239398976e0 = 0 \* ln(2.23606797749979e0) + -1.5707963267948966 \* -2.677945044588987e0
- -0.1368975110841192e0 = 0.28250766937672156e0 \* cos(4.206506239398976e0)
- -0.2471227523228901e0 = 0.28250766937672156e0 \* sin(4.206506239398976e0)

### power(3 + 4i, 1, 3.0000000000000004e0, 3.9999999999999996e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | 1 | 1 | 0 | 5.0e0 | 0.9272952180016122e0 | 3.0000000000000004e0 | 3.9999999999999996e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 5.0e0 = 5.0e0 ^ 1 \* exp(0 - 0 \* 0.9272952180016122e0)
- 0.9272952180016122e0 = 0 \* ln(5.0e0) + 1 \* 0.9272952180016122e0
- 3.0000000000000004e0 = 5.0e0 \* cos(0.9272952180016122e0)
- 3.9999999999999996e0 = 5.0e0 \* sin(0.9272952180016122e0)

### polar(3 + 4i, 5.0e0, 0.9272952180016122e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| 3 + 4i | 3 | 4 | 5.0e0 | 0.9272952180016122e0 |

- number(3 + 4i, 3, 4)
- ?a must be a number
- ?b must be a number
- 5.0e0 = sqrt(3 ^ 2 + 4 ^ 2)
- 5.0e0 \> 0
- 0.9272952180016122e0 = atan2(4, 3)

### power(3 + 4i, 2, -6.999999999999998e0, 24.000000000000004e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | 2 | 2 | 0 | 25.0e0 | 1.8545904360032244e0 | -6.999999999999998e0 | 24.000000000000004e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 25.0e0 = 5.0e0 ^ 2 \* exp(0 - 0 \* 0.9272952180016122e0)
- 1.8545904360032244e0 = 0 \* ln(5.0e0) + 2 \* 0.9272952180016122e0
- -6.999999999999998e0 = 25.0e0 \* cos(1.8545904360032244e0)
- 24.000000000000004e0 = 25.0e0 \* sin(1.8545904360032244e0)

### power(3 + 4i, i, -0.015283670216353499e0, 0.3953270073191184e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | i | 0 | 1 | 0.39562233669393915e0 | 1.6094379124341003e0 | -0.015283670216353499e0 | 0.3953270073191184e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.39562233669393915e0 = 5.0e0 ^ 0 \* exp(0 - 1 \* 0.9272952180016122e0)
- 1.6094379124341003e0 = 1 \* ln(5.0e0) + 0 \* 0.9272952180016122e0
- -0.015283670216353499e0 = 0.39562233669393915e0 \* cos(1.6094379124341003e0)
- 0.3953270073191184e0 = 0.39562233669393915e0 \* sin(1.6094379124341003e0)

### power(3 + 4i, minus 1, 0.12000000000000002e0, -0.16e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | minus 1 | -1 | 0 | 0.2e0 | -0.9272952180016122e0 | 0.12000000000000002e0 | -0.16e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.2e0 = 5.0e0 ^ -1 \* exp(0 - 0 \* 0.9272952180016122e0)
- -0.9272952180016122e0 = 0 \* ln(5.0e0) + -1 \* 0.9272952180016122e0
- 0.12000000000000002e0 = 0.2e0 \* cos(-0.9272952180016122e0)
- -0.16e0 = 0.2e0 \* sin(-0.9272952180016122e0)

### power(3 + 4i, minus i, -0.09764860664028115e0, -2.5257762622147437e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | minus i | 0 | -1 | 2.5276631455054033e0 | -1.6094379124341003e0 | -0.09764860664028115e0 | -2.5257762622147437e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.5276631455054033e0 = 5.0e0 ^ 0 \* exp(0 - -1 \* 0.9272952180016122e0)
- -1.6094379124341003e0 = -1 \* ln(5.0e0) + 0 \* 0.9272952180016122e0
- -0.09764860664028115e0 = 2.5276631455054033e0 \* cos(-1.6094379124341003e0)
- -2.5257762622147437e0 = 2.5276631455054033e0 \* sin(-1.6094379124341003e0)

### power(3 + 4i, 2 + i, -9.380862484144368e0, -3.1340971364263117e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | 2 + i | 2 | 1 | 9.890558417348478e0 | 3.4640283484373247e0 | -9.380862484144368e0 | -3.1340971364263117e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 9.890558417348478e0 = 5.0e0 ^ 2 \* exp(0 - 1 \* 0.9272952180016122e0)
- 3.4640283484373247e0 = 1 \* ln(5.0e0) + 2 \* 0.9272952180016122e0
- -9.380862484144368e0 = 9.890558417348478e0 \* cos(3.4640283484373247e0)
- -3.1340971364263117e0 = 9.890558417348478e0 \* sin(3.4640283484373247e0)

### power(3 + 4i, minus 2 - i, -0.095896144074675e0, 0.03203840063179192e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | minus 2 - i | -2 | -1 | 0.10110652582021613e0 | -3.4640283484373247e0 | -0.095896144074675e0 | 0.03203840063179192e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.10110652582021613e0 = 5.0e0 ^ -2 \* exp(0 - -1 \* 0.9272952180016122e0)
- -3.4640283484373247e0 = -1 \* ln(5.0e0) + -2 \* 0.9272952180016122e0
- -0.095896144074675e0 = 0.10110652582021613e0 \* cos(-3.4640283484373247e0)
- 0.03203840063179192e0 = 0.10110652582021613e0 \* sin(-3.4640283484373247e0)

### power(3 + 4i, 3 + 4i, -2.997990598421402e0, 0.6237845862790473e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | 3 + 4i | 3 | 4 | 3.0621977137837524e0 | 9.219637303741237e0 | -2.997990598421402e0 | 0.6237845862790473e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 3.0621977137837524e0 = 5.0e0 ^ 3 \* exp(0 - 4 \* 0.9272952180016122e0)
- 9.219637303741237e0 = 4 \* ln(5.0e0) + 3 \* 0.9272952180016122e0
- -2.997990598421402e0 = 3.0621977137837524e0 \* cos(9.219637303741237e0)
- 0.6237845862790473e0 = 3.0621977137837524e0 \* sin(9.219637303741237e0)

### power(3 + 4i, minus 4 + 3i, 4.3242382998925926e-05, 8.913964141474352e-05)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | minus 4 + 3i | -4 | 3 | 9.907461510889082e-05 | 1.1191328652958519e0 | 4.3242382998925926e-05 | 8.913964141474352e-05 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 9.907461510889082e-05 = 5.0e0 ^ -4 \* exp(0 - 3 \* 0.9272952180016122e0)
- 1.1191328652958519e0 = 3 \* ln(5.0e0) + -4 \* 0.9272952180016122e0
- 4.3242382998925926e-05 = 9.907461510889082e-05 \* cos(1.1191328652958519e0)
- 8.913964141474352e-05 = 9.907461510889082e-05 \* sin(1.1191328652958519e0)

### power(3 + 4i, half, 2.0e0, 1.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | half | 0.5 | 0 | 2.23606797749979e0 | 0.4636476090008061e0 | 2.0e0 | 1.0e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.23606797749979e0 = 5.0e0 ^ 0.5 \* exp(0 - 0 \* 0.9272952180016122e0)
- 0.4636476090008061e0 = 0 \* ln(5.0e0) + 0.5 \* 0.9272952180016122e0
- 2.0e0 = 2.23606797749979e0 \* cos(0.4636476090008061e0)
- 1.0e0 = 2.23606797749979e0 \* sin(0.4636476090008061e0)

### power(3 + 4i, e, -64.60473890277747e0, 46.21393073537727e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | e | 2.718281828459045 | 0 | 79.43235916621322e0 | 2.520649740710751e0 | -64.60473890277747e0 | 46.21393073537727e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 79.43235916621322e0 = 5.0e0 ^ 2.718281828459045 \* exp(0 - 0 \* 0.9272952180016122e0)
- 2.520649740710751e0 = 0 \* ln(5.0e0) + 2.718281828459045 \* 0.9272952180016122e0
- -64.60473890277747e0 = 79.43235916621322e0 \* cos(2.520649740710751e0)
- 46.21393073537727e0 = 79.43235916621322e0 \* sin(2.520649740710751e0)

### power(3 + 4i, pi times i, 0.01830408753040679e0, -0.051124639600347806e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | pi times i | 0 | 3.141592653589793 | 0.05430256342555335e0 | 5.056198322111862e0 | 0.01830408753040679e0 | -0.051124639600347806e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.05430256342555335e0 = 5.0e0 ^ 0 \* exp(0 - 3.141592653589793 \* 0.9272952180016122e0)
- 5.056198322111862e0 = 3.141592653589793 \* ln(5.0e0) + 0 \* 0.9272952180016122e0
- 0.01830408753040679e0 = 0.05430256342555335e0 \* cos(5.056198322111862e0)
- -0.051124639600347806e0 = 0.05430256342555335e0 \* sin(5.056198322111862e0)

### power(3 + 4i, minus half pi, 0.00909491970611956e0, -0.07929067811104036e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 | minus half pi | -1.5707963267948966 | 0 | 0.07981058325666701e0 | -1.4565919222914052e0 | 0.00909491970611956e0 | -0.07929067811104036e0 |

- polar(3 + 4i, 5.0e0, 0.9272952180016122e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.07981058325666701e0 = 5.0e0 ^ -1.5707963267948966 \* exp(0 - 0 \* 0.9272952180016122e0)
- -1.4565919222914052e0 = 0 \* ln(5.0e0) + -1.5707963267948966 \* 0.9272952180016122e0
- 0.00909491970611956e0 = 0.07981058325666701e0 \* cos(-1.4565919222914052e0)
- -0.07929067811104036e0 = 0.07981058325666701e0 \* sin(-1.4565919222914052e0)

### power(minus 4 + 3i, 1, -4.0e0, 3.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | 1 | 1 | 0 | 5.0e0 | 2.498091544796509e0 | -4.0e0 | 3.0e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 5.0e0 = 5.0e0 ^ 1 \* exp(0 - 0 \* 2.498091544796509e0)
- 2.498091544796509e0 = 0 \* ln(5.0e0) + 1 \* 2.498091544796509e0
- -4.0e0 = 5.0e0 \* cos(2.498091544796509e0)
- 3.0e0 = 5.0e0 \* sin(2.498091544796509e0)

### polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| minus 4 + 3i | -4 | 3 | 5.0e0 | 2.498091544796509e0 |

- number(minus 4 + 3i, -4, 3)
- ?a must be a number
- ?b must be a number
- 5.0e0 = sqrt((-4) ^ 2 + 3 ^ 2)
- 5.0e0 \> 0
- 2.498091544796509e0 = atan2(3, -4)

### power(minus 4 + 3i, 2, 7.000000000000001e0, -24.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | 2 | 2 | 0 | 25.0e0 | 4.996183089593018e0 | 7.000000000000001e0 | -24.0e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 25.0e0 = 5.0e0 ^ 2 \* exp(0 - 0 \* 2.498091544796509e0)
- 4.996183089593018e0 = 0 \* ln(5.0e0) + 2 \* 2.498091544796509e0
- 7.000000000000001e0 = 25.0e0 \* cos(4.996183089593018e0)
- -24.0e0 = 25.0e0 \* sin(4.996183089593018e0)

### power(minus 4 + 3i, i, -0.0031771628896603227e0, 0.08218041080151288e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | i | 0 | 1 | 0.08224180374683455e0 | 1.6094379124341003e0 | -0.0031771628896603227e0 | 0.08218041080151288e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.08224180374683455e0 = 5.0e0 ^ 0 \* exp(0 - 1 \* 2.498091544796509e0)
- 1.6094379124341003e0 = 1 \* ln(5.0e0) + 0 \* 2.498091544796509e0
- -0.0031771628896603227e0 = 0.08224180374683455e0 \* cos(1.6094379124341003e0)
- 0.08218041080151288e0 = 0.08224180374683455e0 \* sin(1.6094379124341003e0)

### power(minus 4 + 3i, minus 1, -0.16000000000000003e0, -0.12e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | minus 1 | -1 | 0 | 0.2e0 | -2.498091544796509e0 | -0.16000000000000003e0 | -0.12e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.2e0 = 5.0e0 ^ -1 \* exp(0 - 0 \* 2.498091544796509e0)
- -2.498091544796509e0 = 0 \* ln(5.0e0) + -1 \* 2.498091544796509e0
- -0.16000000000000003e0 = 0.2e0 \* cos(-2.498091544796509e0)
- -0.12e0 = 0.2e0 \* sin(-2.498091544796509e0)

### power(minus 4 + 3i, minus i, -0.4697364135258556e0, -12.150189578763236e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | minus i | 0 | -1 | 12.159266388153476e0 | -1.6094379124341003e0 | -0.4697364135258556e0 | -12.150189578763236e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 12.159266388153476e0 = 5.0e0 ^ 0 \* exp(0 - -1 \* 2.498091544796509e0)
- -1.6094379124341003e0 = -1 \* ln(5.0e0) + 0 \* 2.498091544796509e0
- -0.4697364135258556e0 = 12.159266388153476e0 \* cos(-1.6094379124341003e0)
- -12.150189578763236e0 = 12.159266388153476e0 \* sin(-1.6094379124341003e0)

### power(minus 4 + 3i, 2 + i, 1.950089719008687e0, 0.6515147849624384e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | 2 + i | 2 | 1 | 2.056045093670864e0 | 6.605621002027118e0 | 1.950089719008687e0 | 0.6515147849624384e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.056045093670864e0 = 5.0e0 ^ 2 \* exp(0 - 1 \* 2.498091544796509e0)
- 6.605621002027118e0 = 1 \* ln(5.0e0) + 2 \* 2.498091544796509e0
- 1.950089719008687e0 = 2.056045093670864e0 \* cos(6.605621002027118e0)
- 0.6515147849624384e0 = 2.056045093670864e0 \* sin(6.605621002027118e0)

### power(minus 4 + 3i, minus 2 - i, 0.4613062319930187e0, -0.1541200015615412e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | minus 2 - i | -2 | -1 | 0.48637065552613906e0 | -6.605621002027118e0 | 0.4613062319930187e0 | -0.1541200015615412e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.48637065552613906e0 = 5.0e0 ^ -2 \* exp(0 - -1 \* 2.498091544796509e0)
- -6.605621002027118e0 = -1 \* ln(5.0e0) + -2 \* 2.498091544796509e0
- 0.4613062319930187e0 = 0.48637065552613906e0 \* cos(-6.605621002027118e0)
- -0.1541200015615412e0 = 0.48637065552613906e0 \* sin(-6.605621002027118e0)

### power(minus 4 + 3i, 3 + 4i, 0.0011648819917982726e0, 0.005598575752750932e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | 3 + 4i | 3 | 4 | 0.005718478863658287e0 | 13.932026284125929e0 | 0.0011648819917982726e0 | 0.005598575752750932e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.005718478863658287e0 = 5.0e0 ^ 3 \* exp(0 - 4 \* 2.498091544796509e0)
- 13.932026284125929e0 = 4 \* ln(5.0e0) + 3 \* 2.498091544796509e0
- 0.0011648819917982726e0 = 0.005718478863658287e0 \* cos(13.932026284125929e0)
- 0.005598575752750932e0 = 0.005718478863658287e0 \* sin(13.932026284125929e0)

### power(minus 4 + 3i, minus 4 + 3i, 3.884589109264912e-07, 8.00767340347762e-07)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | minus 4 + 3i | -4 | 3 | 8.900161003295526e-07 | -5.164052441883735e0 | 3.884589109264912e-07 | 8.00767340347762e-07 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 8.900161003295526e-07 = 5.0e0 ^ -4 \* exp(0 - 3 \* 2.498091544796509e0)
- -5.164052441883735e0 = 3 \* ln(5.0e0) + -4 \* 2.498091544796509e0
- 3.884589109264912e-07 = 8.900161003295526e-07 \* cos(-5.164052441883735e0)
- 8.00767340347762e-07 = 8.900161003295526e-07 \* sin(-5.164052441883735e0)

### power(minus 4 + 3i, half, 0.7071067811865476e0, 2.1213203435596424e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | half | 0.5 | 0 | 2.23606797749979e0 | 1.2490457723982544e0 | 0.7071067811865476e0 | 2.1213203435596424e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.23606797749979e0 = 5.0e0 ^ 0.5 \* exp(0 - 0 \* 2.498091544796509e0)
- 1.2490457723982544e0 = 0 \* ln(5.0e0) + 0.5 \* 2.498091544796509e0
- 0.7071067811865476e0 = 2.23606797749979e0 \* cos(1.2490457723982544e0)
- 2.1213203435596424e0 = 2.23606797749979e0 \* sin(1.2490457723982544e0)

### power(minus 4 + 3i, e, 69.42738312492732e0, 38.591944174074136e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | e | 2.718281828459045 | 0 | 79.43235916621322e0 | 6.790516852047535e0 | 69.42738312492732e0 | 38.591944174074136e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 79.43235916621322e0 = 5.0e0 ^ 2.718281828459045 \* exp(0 - 0 \* 2.498091544796509e0)
- 6.790516852047535e0 = 0 \* ln(5.0e0) + 2.718281828459045 \* 2.498091544796509e0
- 69.42738312492732e0 = 79.43235916621322e0 \* cos(6.790516852047535e0)
- 38.591944174074136e0 = 79.43235916621322e0 \* sin(6.790516852047535e0)

### power(minus 4 + 3i, pi times i, 0.00013164086245352153e0, -0.00036768244461436283e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | pi times i | 0 | 3.141592653589793 | 0.00039053770207894266e0 | 5.056198322111862e0 | 0.00013164086245352153e0 | -0.00036768244461436283e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.00039053770207894266e0 = 5.0e0 ^ 0 \* exp(0 - 3.141592653589793 \* 2.498091544796509e0)
- 5.056198322111862e0 = 3.141592653589793 \* ln(5.0e0) + 0 \* 2.498091544796509e0
- 0.00013164086245352153e0 = 0.00039053770207894266e0 \* cos(5.056198322111862e0)
- -0.00036768244461436283e0 = 0.00039053770207894266e0 \* sin(5.056198322111862e0)

### power(minus 4 + 3i, minus half pi, -0.05660353013864696e0, 0.05626517195932722e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 | minus half pi | -1.5707963267948966 | 0 | 0.07981058325666701e0 | -3.923993022563745e0 | -0.05660353013864696e0 | 0.05626517195932722e0 |

- polar(minus 4 + 3i, 5.0e0, 2.498091544796509e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.07981058325666701e0 = 5.0e0 ^ -1.5707963267948966 \* exp(0 - 0 \* 2.498091544796509e0)
- -3.923993022563745e0 = 0 \* ln(5.0e0) + -1.5707963267948966 \* 2.498091544796509e0
- -0.05660353013864696e0 = 0.07981058325666701e0 \* cos(-3.923993022563745e0)
- 0.05626517195932722e0 = 0.07981058325666701e0 \* sin(-3.923993022563745e0)

### power(half, 1, 0.5e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | 1 | 1 | 0 | 0.5e0 | 0.0e0 | 0.5e0 | 0.0e0 |

- polar(half, 0.5e0, 0.0e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.5e0 = 0.5e0 ^ 1 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(0.5e0) + 1 \* 0.0e0
- 0.5e0 = 0.5e0 \* cos(0.0e0)
- 0.0e0 = 0.5e0 \* sin(0.0e0)

### polar(half, 0.5e0, 0.0e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| half | 0.5 | 0 | 0.5e0 | 0.0e0 |

- number(half, 0.5, 0)
- ?a must be a number
- ?b must be a number
- 0.5e0 = sqrt(0.5 ^ 2 + 0 ^ 2)
- 0.5e0 \> 0
- 0.0e0 = atan2(0, 0.5)

### power(half, 2, 0.25e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | 2 | 2 | 0 | 0.25e0 | 0.0e0 | 0.25e0 | 0.0e0 |

- polar(half, 0.5e0, 0.0e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.25e0 = 0.5e0 ^ 2 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(0.5e0) + 2 \* 0.0e0
- 0.25e0 = 0.25e0 \* cos(0.0e0)
- 0.0e0 = 0.25e0 \* sin(0.0e0)

### power(half, i, 0.7692389013639721e0, -0.6389612763136348e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | i | 0 | 1 | 1.0e0 | -0.6931471805599453e0 | 0.7692389013639721e0 | -0.6389612763136348e0 |

- polar(half, 0.5e0, 0.0e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 0.5e0 ^ 0 \* exp(0 - 1 \* 0.0e0)
- -0.6931471805599453e0 = 1 \* ln(0.5e0) + 0 \* 0.0e0
- 0.7692389013639721e0 = 1.0e0 \* cos(-0.6931471805599453e0)
- -0.6389612763136348e0 = 1.0e0 \* sin(-0.6931471805599453e0)

### power(half, minus 1, 2.0e0, -0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | minus 1 | -1 | 0 | 2.0e0 | -0.0e0 | 2.0e0 | -0.0e0 |

- polar(half, 0.5e0, 0.0e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.0e0 = 0.5e0 ^ -1 \* exp(0 - 0 \* 0.0e0)
- -0.0e0 = 0 \* ln(0.5e0) + -1 \* 0.0e0
- 2.0e0 = 2.0e0 \* cos(-0.0e0)
- -0.0e0 = 2.0e0 \* sin(-0.0e0)

### power(half, minus i, 0.7692389013639721e0, 0.6389612763136348e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | minus i | 0 | -1 | 1.0e0 | 0.6931471805599453e0 | 0.7692389013639721e0 | 0.6389612763136348e0 |

- polar(half, 0.5e0, 0.0e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 0.5e0 ^ 0 \* exp(0 - -1 \* 0.0e0)
- 0.6931471805599453e0 = -1 \* ln(0.5e0) + 0 \* 0.0e0
- 0.7692389013639721e0 = 1.0e0 \* cos(0.6931471805599453e0)
- 0.6389612763136348e0 = 1.0e0 \* sin(0.6931471805599453e0)

### power(half, 2 + i, 0.19230972534099303e0, -0.1597403190784087e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | 2 + i | 2 | 1 | 0.25e0 | -0.6931471805599453e0 | 0.19230972534099303e0 | -0.1597403190784087e0 |

- polar(half, 0.5e0, 0.0e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.25e0 = 0.5e0 ^ 2 \* exp(0 - 1 \* 0.0e0)
- -0.6931471805599453e0 = 1 \* ln(0.5e0) + 2 \* 0.0e0
- 0.19230972534099303e0 = 0.25e0 \* cos(-0.6931471805599453e0)
- -0.1597403190784087e0 = 0.25e0 \* sin(-0.6931471805599453e0)

### power(half, minus 2 - i, 3.0769556054558884e0, 2.555845105254539e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | minus 2 - i | -2 | -1 | 4.0e0 | 0.6931471805599453e0 | 3.0769556054558884e0 | 2.555845105254539e0 |

- polar(half, 0.5e0, 0.0e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 4.0e0 = 0.5e0 ^ -2 \* exp(0 - -1 \* 0.0e0)
- 0.6931471805599453e0 = -1 \* ln(0.5e0) + -2 \* 0.0e0
- 3.0769556054558884e0 = 4.0e0 \* cos(0.6931471805599453e0)
- 2.555845105254539e0 = 4.0e0 \* sin(0.6931471805599453e0)

### power(half, 3 + 4i, -0.11658588460450889e0, -0.04508582383614763e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | 3 + 4i | 3 | 4 | 0.125e0 | -2.772588722239781e0 | -0.11658588460450889e0 | -0.04508582383614763e0 |

- polar(half, 0.5e0, 0.0e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.125e0 = 0.5e0 ^ 3 \* exp(0 - 4 \* 0.0e0)
- -2.772588722239781e0 = 4 \* ln(0.5e0) + 3 \* 0.0e0
- -0.11658588460450889e0 = 0.125e0 \* cos(-2.772588722239781e0)
- -0.04508582383614763e0 = 0.125e0 \* sin(-2.772588722239781e0)

### power(half, minus 4 + 3i, -7.7919106874525e0, -13.974481308397944e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | minus 4 + 3i | -4 | 3 | 16.0e0 | -2.0794415416798357e0 | -7.7919106874525e0 | -13.974481308397944e0 |

- polar(half, 0.5e0, 0.0e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 16.0e0 = 0.5e0 ^ -4 \* exp(0 - 3 \* 0.0e0)
- -2.0794415416798357e0 = 3 \* ln(0.5e0) + -4 \* 0.0e0
- -7.7919106874525e0 = 16.0e0 \* cos(-2.0794415416798357e0)
- -13.974481308397944e0 = 16.0e0 \* sin(-2.0794415416798357e0)

### power(half, half, 0.7071067811865476e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | half | 0.5 | 0 | 0.7071067811865476e0 | 0.0e0 | 0.7071067811865476e0 | 0.0e0 |

- polar(half, 0.5e0, 0.0e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.7071067811865476e0 = 0.5e0 ^ 0.5 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(0.5e0) + 0.5 \* 0.0e0
- 0.7071067811865476e0 = 0.7071067811865476e0 \* cos(0.0e0)
- 0.0e0 = 0.7071067811865476e0 \* sin(0.0e0)

### power(half, e, 0.15195522325791297e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | e | 2.718281828459045 | 0 | 0.15195522325791297e0 | 0.0e0 | 0.15195522325791297e0 | 0.0e0 |

- polar(half, 0.5e0, 0.0e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.15195522325791297e0 = 0.5e0 ^ 2.718281828459045 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(0.5e0) + 2.718281828459045 \* 0.0e0
- 0.15195522325791297e0 = 0.15195522325791297e0 \* cos(0.0e0)
- 0.0e0 = 0.15195522325791297e0 \* sin(0.0e0)

### power(half, pi times i, -0.5702332487688776e0, -0.8214828312256388e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | pi times i | 0 | 3.141592653589793 | 1.0e0 | -2.177586090303602e0 | -0.5702332487688776e0 | -0.8214828312256388e0 |

- polar(half, 0.5e0, 0.0e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 0.5e0 ^ 0 \* exp(0 - 3.141592653589793 \* 0.0e0)
- -2.177586090303602e0 = 3.141592653589793 \* ln(0.5e0) + 0 \* 0.0e0
- -0.5702332487688776e0 = 1.0e0 \* cos(-2.177586090303602e0)
- -0.8214828312256388e0 = 1.0e0 \* sin(-2.177586090303602e0)

### power(half, minus half pi, 2.9706864235520194e0, -0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| half | 0.5e0 | 0.0e0 | minus half pi | -1.5707963267948966 | 0 | 2.9706864235520194e0 | -0.0e0 | 2.9706864235520194e0 | -0.0e0 |

- polar(half, 0.5e0, 0.0e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.9706864235520194e0 = 0.5e0 ^ -1.5707963267948966 \* exp(0 - 0 \* 0.0e0)
- -0.0e0 = 0 \* ln(0.5e0) + -1.5707963267948966 \* 0.0e0
- 2.9706864235520194e0 = 2.9706864235520194e0 \* cos(-0.0e0)
- -0.0e0 = 2.9706864235520194e0 \* sin(-0.0e0)

### power(e, 1, 2.718281828459045e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | 1 | 1 | 0 | 2.718281828459045e0 | 0.0e0 | 2.718281828459045e0 | 0.0e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.718281828459045e0 = 2.718281828459045e0 ^ 1 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.718281828459045e0) + 1 \* 0.0e0
- 2.718281828459045e0 = 2.718281828459045e0 \* cos(0.0e0)
- 0.0e0 = 2.718281828459045e0 \* sin(0.0e0)

### polar(e, 2.718281828459045e0, 0.0e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| e | 2.718281828459045 | 0 | 2.718281828459045e0 | 0.0e0 |

- number(e, 2.718281828459045, 0)
- ?a must be a number
- ?b must be a number
- 2.718281828459045e0 = sqrt(2.718281828459045 ^ 2 + 0 ^ 2)
- 2.718281828459045e0 \> 0
- 0.0e0 = atan2(0, 2.718281828459045)

### power(e, 2, 7.3890560989306495e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | 2 | 2 | 0 | 7.3890560989306495e0 | 0.0e0 | 7.3890560989306495e0 | 0.0e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 7.3890560989306495e0 = 2.718281828459045e0 ^ 2 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.718281828459045e0) + 2 \* 0.0e0
- 7.3890560989306495e0 = 7.3890560989306495e0 \* cos(0.0e0)
- 0.0e0 = 7.3890560989306495e0 \* sin(0.0e0)

### power(e, i, 0.5403023058681398e0, 0.8414709848078965e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | i | 0 | 1 | 1.0e0 | 1.0e0 | 0.5403023058681398e0 | 0.8414709848078965e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 2.718281828459045e0 ^ 0 \* exp(0 - 1 \* 0.0e0)
- 1.0e0 = 1 \* ln(2.718281828459045e0) + 0 \* 0.0e0
- 0.5403023058681398e0 = 1.0e0 \* cos(1.0e0)
- 0.8414709848078965e0 = 1.0e0 \* sin(1.0e0)

### power(e, minus 1, 0.36787944117144233e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | minus 1 | -1 | 0 | 0.36787944117144233e0 | 0.0e0 | 0.36787944117144233e0 | 0.0e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.36787944117144233e0 = 2.718281828459045e0 ^ -1 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.718281828459045e0) + -1 \* 0.0e0
- 0.36787944117144233e0 = 0.36787944117144233e0 \* cos(0.0e0)
- 0.0e0 = 0.36787944117144233e0 \* sin(0.0e0)

### power(e, minus i, 0.5403023058681398e0, -0.8414709848078965e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | minus i | 0 | -1 | 1.0e0 | -1.0e0 | 0.5403023058681398e0 | -0.8414709848078965e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 2.718281828459045e0 ^ 0 \* exp(0 - -1 \* 0.0e0)
- -1.0e0 = -1 \* ln(2.718281828459045e0) + 0 \* 0.0e0
- 0.5403023058681398e0 = 1.0e0 \* cos(-1.0e0)
- -0.8414709848078965e0 = 1.0e0 \* sin(-1.0e0)

### power(e, 2 + i, 3.9923240484412714e0, 6.217676312367968e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | 2 + i | 2 | 1 | 7.3890560989306495e0 | 1.0e0 | 3.9923240484412714e0 | 6.217676312367968e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 7.3890560989306495e0 = 2.718281828459045e0 ^ 2 \* exp(0 - 1 \* 0.0e0)
- 1.0e0 = 1 \* ln(2.718281828459045e0) + 2 \* 0.0e0
- 3.9923240484412714e0 = 7.3890560989306495e0 \* cos(1.0e0)
- 6.217676312367968e0 = 7.3890560989306495e0 \* sin(1.0e0)

### power(e, minus 2 - i, 0.07312196559805964e0, -0.1138807140643681e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | minus 2 - i | -2 | -1 | 0.1353352832366127e0 | -1.0e0 | 0.07312196559805964e0 | -0.1138807140643681e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.1353352832366127e0 = 2.718281828459045e0 ^ -2 \* exp(0 - -1 \* 0.0e0)
- -1.0e0 = -1 \* ln(2.718281828459045e0) + -2 \* 0.0e0
- 0.07312196559805964e0 = 0.1353352832366127e0 \* cos(-1.0e0)
- -0.1138807140643681e0 = 0.1353352832366127e0 \* sin(-1.0e0)

### power(e, 3 + 4i, -13.128783081462156e0, -15.20078446306795e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | 3 + 4i | 3 | 4 | 20.085536923187664e0 | 4.0e0 | -13.128783081462156e0 | -15.20078446306795e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 20.085536923187664e0 = 2.718281828459045e0 ^ 3 \* exp(0 - 4 \* 0.0e0)
- 4.0e0 = 4 \* ln(2.718281828459045e0) + 3 \* 0.0e0
- -13.128783081462156e0 = 20.085536923187664e0 \* cos(4.0e0)
- -15.20078446306795e0 = 20.085536923187664e0 \* sin(4.0e0)

### power(e, minus 4 + 3i, -0.018132345070290164e0, 0.0025847031075997857e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | minus 4 + 3i | -4 | 3 | 0.018315638888734186e0 | 3.0e0 | -0.018132345070290164e0 | 0.0025847031075997857e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.018315638888734186e0 = 2.718281828459045e0 ^ -4 \* exp(0 - 3 \* 0.0e0)
- 3.0e0 = 3 \* ln(2.718281828459045e0) + -4 \* 0.0e0
- -0.018132345070290164e0 = 0.018315638888734186e0 \* cos(3.0e0)
- 0.0025847031075997857e0 = 0.018315638888734186e0 \* sin(3.0e0)

### power(e, half, 1.6487212707001282e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | half | 0.5 | 0 | 1.6487212707001282e0 | 0.0e0 | 1.6487212707001282e0 | 0.0e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.6487212707001282e0 = 2.718281828459045e0 ^ 0.5 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.718281828459045e0) + 0.5 \* 0.0e0
- 1.6487212707001282e0 = 1.6487212707001282e0 \* cos(0.0e0)
- 0.0e0 = 1.6487212707001282e0 \* sin(0.0e0)

### power(e, e, 15.154262241479259e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | e | 2.718281828459045 | 0 | 15.154262241479259e0 | 0.0e0 | 15.154262241479259e0 | 0.0e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 15.154262241479259e0 = 2.718281828459045e0 ^ 2.718281828459045 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.718281828459045e0) + 2.718281828459045 \* 0.0e0
- 15.154262241479259e0 = 15.154262241479259e0 \* cos(0.0e0)
- 0.0e0 = 15.154262241479259e0 \* sin(0.0e0)

### power(e, pi times i, -1.0e0, 1.2246467991473532e-16)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | pi times i | 0 | 3.141592653589793 | 1.0e0 | 3.141592653589793e0 | -1.0e0 | 1.2246467991473532e-16 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.0e0 = 2.718281828459045e0 ^ 0 \* exp(0 - 3.141592653589793 \* 0.0e0)
- 3.141592653589793e0 = 3.141592653589793 \* ln(2.718281828459045e0) + 0 \* 0.0e0
- -1.0e0 = 1.0e0 \* cos(3.141592653589793e0)
- 1.2246467991473532e-16 = 1.0e0 \* sin(3.141592653589793e0)

### power(e, minus half pi, 0.20787957635076193e0, 0.0e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045e0 | 0.0e0 | minus half pi | -1.5707963267948966 | 0 | 0.20787957635076193e0 | 0.0e0 | 0.20787957635076193e0 | 0.0e0 |

- polar(e, 2.718281828459045e0, 0.0e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.20787957635076193e0 = 2.718281828459045e0 ^ -1.5707963267948966 \* exp(0 - 0 \* 0.0e0)
- 0.0e0 = 0 \* ln(2.718281828459045e0) + -1.5707963267948966 \* 0.0e0
- 0.20787957635076193e0 = 0.20787957635076193e0 \* cos(0.0e0)
- 0.0e0 = 0.20787957635076193e0 \* sin(0.0e0)

### power(pi times i, 1, 1.9236706937217898e-16, 3.141592653589793e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | 1 | 1 | 0 | 3.141592653589793e0 | 1.5707963267948966e0 | 1.9236706937217898e-16 | 3.141592653589793e0 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 3.141592653589793e0 = 3.141592653589793e0 ^ 1 \* exp(0 - 0 \* 1.5707963267948966e0)
- 1.5707963267948966e0 = 0 \* ln(3.141592653589793e0) + 1 \* 1.5707963267948966e0
- 1.9236706937217898e-16 = 3.141592653589793e0 \* cos(1.5707963267948966e0)
- 3.141592653589793e0 = 3.141592653589793e0 \* sin(1.5707963267948966e0)

### polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| pi times i | 0 | 3.141592653589793 | 3.141592653589793e0 | 1.5707963267948966e0 |

- number(pi times i, 0, 3.141592653589793)
- ?a must be a number
- ?b must be a number
- 3.141592653589793e0 = sqrt(0 ^ 2 + 3.141592653589793 ^ 2)
- 3.141592653589793e0 \> 0
- 1.5707963267948966e0 = atan2(3.141592653589793, 0)

### power(pi times i, 2, -9.869604401089358e0, 1.2086779438644711e-15)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | 2 | 2 | 0 | 9.869604401089358e0 | 3.141592653589793e0 | -9.869604401089358e0 | 1.2086779438644711e-15 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 9.869604401089358e0 = 3.141592653589793e0 ^ 2 \* exp(0 - 0 \* 1.5707963267948966e0)
- 3.141592653589793e0 = 0 \* ln(3.141592653589793e0) + 2 \* 1.5707963267948966e0
- -9.869604401089358e0 = 9.869604401089358e0 \* cos(3.141592653589793e0)
- 1.2086779438644711e-15 = 9.869604401089358e0 \* sin(3.141592653589793e0)

### power(pi times i, i, 0.08591499000430934e0, 0.18929483024195798e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | i | 0 | 1 | 0.20787957635076193e0 | 1.1447298858494002e0 | 0.08591499000430934e0 | 0.18929483024195798e0 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.20787957635076193e0 = 3.141592653589793e0 ^ 0 \* exp(0 - 1 \* 1.5707963267948966e0)
- 1.1447298858494002e0 = 1 \* ln(3.141592653589793e0) + 0 \* 1.5707963267948966e0
- 0.08591499000430934e0 = 0.20787957635076193e0 \* cos(1.1447298858494002e0)
- 0.18929483024195798e0 = 0.20787957635076193e0 \* sin(1.1447298858494002e0)

### power(pi times i, minus 1, 1.9490859162596877e-17, -0.3183098861837907e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | minus 1 | -1 | 0 | 0.3183098861837907e0 | -1.5707963267948966e0 | 1.9490859162596877e-17 | -0.3183098861837907e0 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.3183098861837907e0 = 3.141592653589793e0 ^ -1 \* exp(0 - 0 \* 1.5707963267948966e0)
- -1.5707963267948966e0 = 0 \* ln(3.141592653589793e0) + -1 \* 1.5707963267948966e0
- 1.9490859162596877e-17 = 0.3183098861837907e0 \* cos(-1.5707963267948966e0)
- -0.3183098861837907e0 = 0.3183098861837907e0 \* sin(-1.5707963267948966e0)

### power(pi times i, minus i, 1.9881323762380254e0, -4.380413483603278e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | minus i | 0 | -1 | 4.810477380965351e0 | -1.1447298858494002e0 | 1.9881323762380254e0 | -4.380413483603278e0 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 4.810477380965351e0 = 3.141592653589793e0 ^ 0 \* exp(0 - -1 \* 1.5707963267948966e0)
- -1.1447298858494002e0 = -1 \* ln(3.141592653589793e0) + 0 \* 1.5707963267948966e0
- 1.9881323762380254e0 = 4.810477380965351e0 \* cos(-1.1447298858494002e0)
- -4.380413483603278e0 = 4.810477380965351e0 \* sin(-1.1447298858494002e0)

### power(pi times i, 2 + i, -0.8479469634660805e0, -1.8682650896594912e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | 2 + i | 2 | 1 | 2.0516891816480713e0 | 4.286322539439193e0 | -0.8479469634660805e0 | -1.8682650896594912e0 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.0516891816480713e0 = 3.141592653589793e0 ^ 2 \* exp(0 - 1 \* 1.5707963267948966e0)
- 4.286322539439193e0 = 1 \* ln(3.141592653589793e0) + 2 \* 1.5707963267948966e0
- -0.8479469634660805e0 = 2.0516891816480713e0 \* cos(4.286322539439193e0)
- -1.8682650896594912e0 = 2.0516891816480713e0 \* sin(4.286322539439193e0)

### power(pi times i, minus 2 - i, -0.2014399255980905e0, 0.44382867900154027e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | minus 2 - i | -2 | -1 | 0.4874032621241024e0 | -4.286322539439193e0 | -0.2014399255980905e0 | 0.44382867900154027e0 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.4874032621241024e0 = 3.141592653589793e0 ^ -2 \* exp(0 - -1 \* 1.5707963267948966e0)
- -4.286322539439193e0 = -1 \* ln(3.141592653589793e0) + -2 \* 1.5707963267948966e0
- -0.2014399255980905e0 = 0.4874032621241024e0 \* cos(-4.286322539439193e0)
- 0.44382867900154027e0 = 0.4874032621241024e0 \* sin(-4.286322539439193e0)

### power(pi times i, 3 + 4i, -0.05738747147896843e0, 0.007705282136778228e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | 3 + 4i | 3 | 4 | 0.057902446023952815e0 | 9.291308523782291e0 | -0.05738747147896843e0 | 0.007705282136778228e0 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.057902446023952815e0 = 3.141592653589793e0 ^ 3 \* exp(0 - 4 \* 1.5707963267948966e0)
- 9.291308523782291e0 = 4 \* ln(3.141592653589793e0) + 3 \* 1.5707963267948966e0
- -0.05738747147896843e0 = 0.057902446023952815e0 \* cos(9.291308523782291e0)
- 0.007705282136778228e0 = 0.057902446023952815e0 \* sin(9.291308523782291e0)

### power(pi times i, minus 4 + 3i, -8.830267614011255e-05, -2.6600585510037108e-05)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | minus 4 + 3i | -4 | 3 | 9.222230621157984e-05 | -2.8489956496313855e0 | -8.830267614011255e-05 | -2.6600585510037108e-05 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 9.222230621157984e-05 = 3.141592653589793e0 ^ -4 \* exp(0 - 3 \* 1.5707963267948966e0)
- -2.8489956496313855e0 = 3 \* ln(3.141592653589793e0) + -4 \* 1.5707963267948966e0
- -8.830267614011255e-05 = 9.222230621157984e-05 \* cos(-2.8489956496313855e0)
- -2.6600585510037108e-05 = 9.222230621157984e-05 \* sin(-2.8489956496313855e0)

### power(pi times i, half, 1.2533141373155003e0, 1.2533141373155001e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | half | 0.5 | 0 | 1.7724538509055159e0 | 0.7853981633974483e0 | 1.2533141373155003e0 | 1.2533141373155001e0 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.7724538509055159e0 = 3.141592653589793e0 ^ 0.5 \* exp(0 - 0 \* 1.5707963267948966e0)
- 0.7853981633974483e0 = 0 \* ln(3.141592653589793e0) + 0.5 \* 1.5707963267948966e0
- 1.2533141373155003e0 = 1.7724538509055159e0 \* cos(0.7853981633974483e0)
- 1.2533141373155001e0 = 1.7724538509055159e0 \* sin(0.7853981633974483e0)

### power(pi times i, e, -9.617455429221998e0, -20.29577090147464e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | e | 2.718281828459045 | 0 | 22.45915771836104e0 | 4.269867111336783e0 | -9.617455429221998e0 | -20.29577090147464e0 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 22.45915771836104e0 = 3.141592653589793e0 ^ 2.718281828459045 \* exp(0 - 0 \* 1.5707963267948966e0)
- 4.269867111336783e0 = 0 \* ln(3.141592653589793e0) + 2.718281828459045 \* 1.5707963267948966e0
- -9.617455429221998e0 = 22.45915771836104e0 \* cos(4.269867111336783e0)
- -20.29577090147464e0 = 22.45915771836104e0 \* sin(4.269867111336783e0)

### power(pi times i, pi times i, -0.006461192176424477e0, -0.0031585094369217057e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | pi times i | 0 | 3.141592653589793 | 0.007191883355826368e0 | 3.596274999729158e0 | -0.006461192176424477e0 | -0.0031585094369217057e0 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.007191883355826368e0 = 3.141592653589793e0 ^ 0 \* exp(0 - 3.141592653589793 \* 1.5707963267948966e0)
- 3.596274999729158e0 = 3.141592653589793 \* ln(3.141592653589793e0) + 0 \* 1.5707963267948966e0
- -0.006461192176424477e0 = 0.007191883355826368e0 \* cos(3.596274999729158e0)
- -0.0031585094369217057e0 = 0.007191883355826368e0 \* sin(3.596274999729158e0)

### power(pi times i, minus half pi, -0.129374192428004e0, -0.1033828392766416e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 | minus half pi | -1.5707963267948966 | 0 | 0.16560704430457696e0 | -2.4674011002723395e0 | -0.129374192428004e0 | -0.1033828392766416e0 |

- polar(pi times i, 3.141592653589793e0, 1.5707963267948966e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.16560704430457696e0 = 3.141592653589793e0 ^ -1.5707963267948966 \* exp(0 - 0 \* 1.5707963267948966e0)
- -2.4674011002723395e0 = 0 \* ln(3.141592653589793e0) + -1.5707963267948966 \* 1.5707963267948966e0
- -0.129374192428004e0 = 0.16560704430457696e0 \* cos(-2.4674011002723395e0)
- -0.1033828392766416e0 = 0.16560704430457696e0 \* sin(-2.4674011002723395e0)

### power(minus half pi, 1, -1.5707963267948966e0, 1.9236706937217898e-16)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | 1 | 1 | 0 | 1.5707963267948966e0 | 3.141592653589793e0 | -1.5707963267948966e0 | 1.9236706937217898e-16 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(1, 1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.5707963267948966e0 = 1.5707963267948966e0 ^ 1 \* exp(0 - 0 \* 3.141592653589793e0)
- 3.141592653589793e0 = 0 \* ln(1.5707963267948966e0) + 1 \* 3.141592653589793e0
- -1.5707963267948966e0 = 1.5707963267948966e0 \* cos(3.141592653589793e0)
- 1.9236706937217898e-16 = 1.5707963267948966e0 \* sin(3.141592653589793e0)

### polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)

Clause 21, line 82:

| ?x | ?a | ?b | ?length | ?angle |
| --- | --- | --- | --- | --- |
| minus half pi | -1.5707963267948966 | 0 | 1.5707963267948966e0 | 3.141592653589793e0 |

- number(minus half pi, -1.5707963267948966, 0)
- ?a must be a number
- ?b must be a number
- 1.5707963267948966e0 = sqrt((-1.5707963267948966) ^ 2 + 0 ^ 2)
- 1.5707963267948966e0 \> 0
- 3.141592653589793e0 = atan2(0, -1.5707963267948966)

### power(minus half pi, 2, 2.4674011002723395e0, -6.043389719322356e-16)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | 2 | 2 | 0 | 2.4674011002723395e0 | 6.283185307179586e0 | 2.4674011002723395e0 | -6.043389719322356e-16 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(2, 2, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 2.4674011002723395e0 = 1.5707963267948966e0 ^ 2 \* exp(0 - 0 \* 3.141592653589793e0)
- 6.283185307179586e0 = 0 \* ln(1.5707963267948966e0) + 2 \* 3.141592653589793e0
- 2.4674011002723395e0 = 2.4674011002723395e0 \* cos(6.283185307179586e0)
- -6.043389719322356e-16 = 2.4674011002723395e0 \* sin(6.283185307179586e0)

### power(minus half pi, i, 0.03888204933520569e0, 0.01885812745748156e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | i | 0 | 1 | 0.04321391826377226e0 | 0.4515827052894548e0 | 0.03888204933520569e0 | 0.01885812745748156e0 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(i, 0, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.04321391826377226e0 = 1.5707963267948966e0 ^ 0 \* exp(0 - 1 \* 3.141592653589793e0)
- 0.4515827052894548e0 = 1 \* ln(1.5707963267948966e0) + 0 \* 3.141592653589793e0
- 0.03888204933520569e0 = 0.04321391826377226e0 \* cos(0.4515827052894548e0)
- 0.01885812745748156e0 = 0.04321391826377226e0 \* sin(0.4515827052894548e0)

### power(minus half pi, minus 1, -0.6366197723675814e0, -7.796343665038751e-17)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | minus 1 | -1 | 0 | 0.6366197723675814e0 | -3.141592653589793e0 | -0.6366197723675814e0 | -7.796343665038751e-17 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(minus 1, -1, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.6366197723675814e0 = 1.5707963267948966e0 ^ -1 \* exp(0 - 0 \* 3.141592653589793e0)
- -3.141592653589793e0 = 0 \* ln(1.5707963267948966e0) + -1 \* 3.141592653589793e0
- -0.6366197723675814e0 = 0.6366197723675814e0 \* cos(-3.141592653589793e0)
- -7.796343665038751e-17 = 0.6366197723675814e0 \* sin(-3.141592653589793e0)

### power(minus half pi, minus i, 20.821012968704867e0, -10.09836989230382e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | minus i | 0 | -1 | 23.140692632779267e0 | -0.4515827052894548e0 | 20.821012968704867e0 | -10.09836989230382e0 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(minus i, 0, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 23.140692632779267e0 = 1.5707963267948966e0 ^ 0 \* exp(0 - -1 \* 3.141592653589793e0)
- -0.4515827052894548e0 = -1 \* ln(1.5707963267948966e0) + 0 \* 3.141592653589793e0
- 20.821012968704867e0 = 23.140692632779267e0 \* cos(-0.4515827052894548e0)
- -10.09836989230382e0 = 23.140692632779267e0 \* sin(-0.4515827052894548e0)

### power(minus half pi, 2 + i, 0.09593761131052994e0, 0.04653056443766596e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | 2 + i | 2 | 1 | 0.10662606947111061e0 | 6.734768012469041e0 | 0.09593761131052994e0 | 0.04653056443766596e0 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(2 + i, 2, 1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.10662606947111061e0 = 1.5707963267948966e0 ^ 2 \* exp(0 - 1 \* 3.141592653589793e0)
- 6.734768012469041e0 = 1 \* ln(1.5707963267948966e0) + 2 \* 3.141592653589793e0
- 0.09593761131052994e0 = 0.10662606947111061e0 \* cos(6.734768012469041e0)
- 0.04653056443766596e0 = 0.10662606947111061e0 \* sin(6.734768012469041e0)

### power(minus half pi, minus 2 - i, 8.438438714486573e0, -4.092715161385476e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | minus 2 - i | -2 | -1 | 9.378569471426884e0 | -6.734768012469041e0 | 8.438438714486573e0 | -4.092715161385476e0 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(minus 2 - i, -2, -1)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 9.378569471426884e0 = 1.5707963267948966e0 ^ -2 \* exp(0 - -1 \* 3.141592653589793e0)
- -6.734768012469041e0 = -1 \* ln(1.5707963267948966e0) + -2 \* 3.141592653589793e0
- 8.438438714486573e0 = 9.378569471426884e0 \* cos(-6.734768012469041e0)
- -4.092715161385476e0 = 9.378569471426884e0 \* sin(-6.734768012469041e0)

### power(minus half pi, 3 + 4i, 3.1541748186606253e-06, -1.3143002412840917e-05)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | 3 + 4i | 3 | 4 | 1.3516187746943106e-05 | 11.2311087819272e0 | 3.1541748186606253e-06 | -1.3143002412840917e-05 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(3 + 4i, 3, 4)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.3516187746943106e-05 = 1.5707963267948966e0 ^ 3 \* exp(0 - 4 \* 3.141592653589793e0)
- 11.2311087819272e0 = 4 \* ln(1.5707963267948966e0) + 3 \* 3.141592653589793e0
- 3.1541748186606253e-06 = 1.3516187746943106e-05 \* cos(11.2311087819272e0)
- -1.3143002412840917e-05 = 1.3516187746943106e-05 \* sin(11.2311087819272e0)

### power(minus half pi, minus 4 + 3i, 2.8415692914063112e-06, 1.2947199479560274e-05)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | minus 4 + 3i | -4 | 3 | 1.3255357045413345e-05 | -11.211622498490808e0 | 2.8415692914063112e-06 | 1.2947199479560274e-05 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(minus 4 + 3i, -4, 3)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.3255357045413345e-05 = 1.5707963267948966e0 ^ -4 \* exp(0 - 3 \* 3.141592653589793e0)
- -11.211622498490808e0 = 3 \* ln(1.5707963267948966e0) + -4 \* 3.141592653589793e0
- 2.8415692914063112e-06 = 1.3255357045413345e-05 \* cos(-11.211622498490808e0)
- 1.2947199479560274e-05 = 1.3255357045413345e-05 \* sin(-11.211622498490808e0)

### power(minus half pi, half, 7.674335732947767e-17, 1.2533141373155001e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | half | 0.5 | 0 | 1.2533141373155001e0 | 1.5707963267948966e0 | 7.674335732947767e-17 | 1.2533141373155001e0 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(half, 0.5, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 1.2533141373155001e0 = 1.5707963267948966e0 ^ 0.5 \* exp(0 - 0 \* 3.141592653589793e0)
- 1.5707963267948966e0 = 0 \* ln(1.5707963267948966e0) + 0.5 \* 3.141592653589793e0
- 7.674335732947767e-17 = 1.2533141373155001e0 \* cos(1.5707963267948966e0)
- 1.2533141373155001e0 = 1.2533141373155001e0 \* sin(1.5707963267948966e0)

### power(minus half pi, e, -2.161166227212375e0, 2.641301012827338e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | e | 2.718281828459045 | 0 | 3.412786325278231e0 | 8.539734222673566e0 | -2.161166227212375e0 | 2.641301012827338e0 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(e, 2.718281828459045, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 3.412786325278231e0 = 1.5707963267948966e0 ^ 2.718281828459045 \* exp(0 - 0 \* 3.141592653589793e0)
- 8.539734222673566e0 = 0 \* ln(1.5707963267948966e0) + 2.718281828459045 \* 3.141592653589793e0
- -2.161166227212375e0 = 3.412786325278231e0 \* cos(8.539734222673566e0)
- 2.641301012827338e0 = 3.412786325278231e0 \* sin(8.539734222673566e0)

### power(minus half pi, pi times i, 7.837177470349524e-06, 5.1125987915858293e-05)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | pi times i | 0 | 3.141592653589793 | 5.172318620381234e-05 | 1.418688909425556e0 | 7.837177470349524e-06 | 5.1125987915858293e-05 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(pi times i, 0, 3.141592653589793)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 5.172318620381234e-05 = 1.5707963267948966e0 ^ 0 \* exp(0 - 3.141592653589793 \* 3.141592653589793e0)
- 1.418688909425556e0 = 3.141592653589793 \* ln(1.5707963267948966e0) + 0 \* 3.141592653589793e0
- 7.837177470349524e-06 = 5.172318620381234e-05 \* cos(1.418688909425556e0)
- 5.1125987915858293e-05 = 5.172318620381234e-05 \* sin(1.418688909425556e0)

### power(minus half pi, minus half pi, 0.10851998013605633e0, 0.479848463180382e0)

Clause 22, line 92:

| ?x | ?length | ?angle | ?y | ?c | ?d | ?size | ?turn | ?real | ?imaginary |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 | minus half pi | -1.5707963267948966 | 0 | 0.4919665981601845e0 | -4.934802200544679e0 | 0.10851998013605633e0 | 0.479848463180382e0 |

- polar(minus half pi, 1.5707963267948966e0, 3.141592653589793e0)
- number(minus half pi, -1.5707963267948966, 0)
- ?length must be a number
- ?c must be a number
- ?d must be a number
- ?angle must be a number
- 0.4919665981601845e0 = 1.5707963267948966e0 ^ -1.5707963267948966 \* exp(0 - 0 \* 3.141592653589793e0)
- -4.934802200544679e0 = 0 \* ln(1.5707963267948966e0) + -1.5707963267948966 \* 3.141592653589793e0
- 0.10851998013605633e0 = 0.4919665981601845e0 \* cos(-4.934802200544679e0)
- 0.479848463180382e0 = 0.4919665981601845e0 \* sin(-4.934802200544679e0)

### question 5(-1.0e0, 1.2246467991473532e-16)

Clause 35, line 141:

| ?real | ?imaginary |
| --- | --- |
| -1.0e0 | 1.2246467991473532e-16 |

- power(e, pi times i, -1.0e0, 1.2246467991473532e-16)

### question 6(0.20787957635076193e0, 0.0e0)

Clause 37, line 142:

| ?real | ?imaginary |
| --- | --- |
| 0.20787957635076193e0 | 0.0e0 |

- power(i, i, 0.20787957635076193e0, 0.0e0)

### question 7(0.20787957635076193e0, 0.0e0)

Clause 39, line 143:

| ?real | ?imaginary |
| --- | --- |
| 0.20787957635076193e0 | 0.0e0 |

- power(e, minus half pi, 0.20787957635076193e0, 0.0e0)

### question 8(1.5707963267948966e0, 1.3169578969248166e0)

Clause 41, line 144:

| ?real | ?imaginary |
| --- | --- |
| 1.5707963267948966e0 | 1.3169578969248166e0 |

- arcsine(2, 1.5707963267948966e0, 1.3169578969248166e0)

### arcsine(2, 1.5707963267948966e0, 1.3169578969248166e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| 2 | 1.0e0 | 2.0e0 | 1.5707963267948966e0 | 1.3169578969248166e0 |

- distances(2, 1.0e0, 2.0e0)
- ?e must be a number
- 1.5707963267948966e0 = asin(1.0e0)
- ?f must be a number
- 1.3169578969248166e0 = ln(2.0e0 + sqrt(2.0e0 ^ 2 - 1))

### distances(2, 1.0e0, 2.0e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| 2 | 2 | 0 | 3.0e0 | 1.0e0 | 1.0e0 | 2.0e0 |

- number(2, 2, 0)
- ?a must be a number
- ?b must be a number
- 3.0e0 = sqrt((1 + 2) ^ 2 + 0 ^ 2)
- 1.0e0 = sqrt((1 - 2) ^ 2 + 0 ^ 2)
- 1.0e0 = max(-1, min(1, (3.0e0 - 1.0e0) / 2))
- 2.0e0 = max(1, (3.0e0 + 1.0e0) / 2)

### arcsine(1, 1.5707963267948966e0, 0.0e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 1.0e0 | 1.5707963267948966e0 | 0.0e0 |

- distances(1, 1.0e0, 1.0e0)
- ?e must be a number
- 1.5707963267948966e0 = asin(1.0e0)
- ?f must be a number
- 0.0e0 = ln(1.0e0 + sqrt(1.0e0 ^ 2 - 1))

### distances(1, 1.0e0, 1.0e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0 | 2.0e0 | 0.0e0 | 1.0e0 | 1.0e0 |

- number(1, 1, 0)
- ?a must be a number
- ?b must be a number
- 2.0e0 = sqrt((1 + 1) ^ 2 + 0 ^ 2)
- 0.0e0 = sqrt((1 - 1) ^ 2 + 0 ^ 2)
- 1.0e0 = max(-1, min(1, (2.0e0 - 0.0e0) / 2))
- 1.0e0 = max(1, (2.0e0 + 0.0e0) / 2)

### arcsine(i, 0.0e0, 0.8813735870195432e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| i | 0.0e0 | 1.4142135623730951e0 | 0.0e0 | 0.8813735870195432e0 |

- distances(i, 0.0e0, 1.4142135623730951e0)
- ?e must be a number
- 0.0e0 = asin(0.0e0)
- ?f must be a number
- 0.8813735870195432e0 = ln(1.4142135623730951e0 + sqrt(1.4142135623730951e0 ^ 2 - 1))

### distances(i, 0.0e0, 1.4142135623730951e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| i | 0 | 1 | 1.4142135623730951e0 | 1.4142135623730951e0 | 0.0e0 | 1.4142135623730951e0 |

- number(i, 0, 1)
- ?a must be a number
- ?b must be a number
- 1.4142135623730951e0 = sqrt((1 + 0) ^ 2 + 1 ^ 2)
- 1.4142135623730951e0 = sqrt((1 - 0) ^ 2 + 1 ^ 2)
- 0.0e0 = max(-1, min(1, (1.4142135623730951e0 - 1.4142135623730951e0) / 2))
- 1.4142135623730951e0 = max(1, (1.4142135623730951e0 + 1.4142135623730951e0) / 2)

### arcsine(minus 1, -1.5707963267948966e0, 0.0e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| minus 1 | -1.0e0 | 1.0e0 | -1.5707963267948966e0 | 0.0e0 |

- distances(minus 1, -1.0e0, 1.0e0)
- ?e must be a number
- -1.5707963267948966e0 = asin(-1.0e0)
- ?f must be a number
- 0.0e0 = ln(1.0e0 + sqrt(1.0e0 ^ 2 - 1))

### distances(minus 1, -1.0e0, 1.0e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| minus 1 | -1 | 0 | 0.0e0 | 2.0e0 | -1.0e0 | 1.0e0 |

- number(minus 1, -1, 0)
- ?a must be a number
- ?b must be a number
- 0.0e0 = sqrt((1 + -1) ^ 2 + 0 ^ 2)
- 2.0e0 = sqrt((1 - -1) ^ 2 + 0 ^ 2)
- -1.0e0 = max(-1, min(1, (0.0e0 - 2.0e0) / 2))
- 1.0e0 = max(1, (0.0e0 + 2.0e0) / 2)

### arcsine(minus i, 0.0e0, 0.8813735870195432e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| minus i | 0.0e0 | 1.4142135623730951e0 | 0.0e0 | 0.8813735870195432e0 |

- distances(minus i, 0.0e0, 1.4142135623730951e0)
- ?e must be a number
- 0.0e0 = asin(0.0e0)
- ?f must be a number
- 0.8813735870195432e0 = ln(1.4142135623730951e0 + sqrt(1.4142135623730951e0 ^ 2 - 1))

### distances(minus i, 0.0e0, 1.4142135623730951e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| minus i | 0 | -1 | 1.4142135623730951e0 | 1.4142135623730951e0 | 0.0e0 | 1.4142135623730951e0 |

- number(minus i, 0, -1)
- ?a must be a number
- ?b must be a number
- 1.4142135623730951e0 = sqrt((1 + 0) ^ 2 + (-1) ^ 2)
- 1.4142135623730951e0 = sqrt((1 - 0) ^ 2 + (-1) ^ 2)
- 0.0e0 = max(-1, min(1, (1.4142135623730951e0 - 1.4142135623730951e0) / 2))
- 1.4142135623730951e0 = max(1, (1.4142135623730951e0 + 1.4142135623730951e0) / 2)

### arcsine(2 + i, 1.0634400235777521e0, 1.4693517443681854e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| 2 + i | 0.8740320488976422e0 | 2.2882456112707374e0 | 1.0634400235777521e0 | 1.4693517443681854e0 |

- distances(2 + i, 0.8740320488976422e0, 2.2882456112707374e0)
- ?e must be a number
- 1.0634400235777521e0 = asin(0.8740320488976422e0)
- ?f must be a number
- 1.4693517443681854e0 = ln(2.2882456112707374e0 + sqrt(2.2882456112707374e0 ^ 2 - 1))

### distances(2 + i, 0.8740320488976422e0, 2.2882456112707374e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| 2 + i | 2 | 1 | 3.1622776601683795e0 | 1.4142135623730951e0 | 0.8740320488976422e0 | 2.2882456112707374e0 |

- number(2 + i, 2, 1)
- ?a must be a number
- ?b must be a number
- 3.1622776601683795e0 = sqrt((1 + 2) ^ 2 + 1 ^ 2)
- 1.4142135623730951e0 = sqrt((1 - 2) ^ 2 + 1 ^ 2)
- 0.8740320488976422e0 = max(-1, min(1, (3.1622776601683795e0 - 1.4142135623730951e0) / 2))
- 2.2882456112707374e0 = max(1, (3.1622776601683795e0 + 1.4142135623730951e0) / 2)

### arcsine(minus 2 - i, -1.0634400235777521e0, 1.4693517443681854e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| minus 2 - i | -0.8740320488976422e0 | 2.2882456112707374e0 | -1.0634400235777521e0 | 1.4693517443681854e0 |

- distances(minus 2 - i, -0.8740320488976422e0, 2.2882456112707374e0)
- ?e must be a number
- -1.0634400235777521e0 = asin(-0.8740320488976422e0)
- ?f must be a number
- 1.4693517443681854e0 = ln(2.2882456112707374e0 + sqrt(2.2882456112707374e0 ^ 2 - 1))

### distances(minus 2 - i, -0.8740320488976422e0, 2.2882456112707374e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| minus 2 - i | -2 | -1 | 1.4142135623730951e0 | 3.1622776601683795e0 | -0.8740320488976422e0 | 2.2882456112707374e0 |

- number(minus 2 - i, -2, -1)
- ?a must be a number
- ?b must be a number
- 1.4142135623730951e0 = sqrt((1 + -2) ^ 2 + (-1) ^ 2)
- 3.1622776601683795e0 = sqrt((1 - -2) ^ 2 + (-1) ^ 2)
- -0.8740320488976422e0 = max(-1, min(1, (1.4142135623730951e0 - 3.1622776601683795e0) / 2))
- 2.2882456112707374e0 = max(1, (1.4142135623730951e0 + 3.1622776601683795e0) / 2)

### arcsine(3 + 4i, 0.6339838656391769e0, 2.305509031243477e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| 3 + 4i | 0.5923591472464005e0 | 5.06449510224598e0 | 0.6339838656391769e0 | 2.305509031243477e0 |

- distances(3 + 4i, 0.5923591472464005e0, 5.06449510224598e0)
- ?e must be a number
- 0.6339838656391769e0 = asin(0.5923591472464005e0)
- ?f must be a number
- 2.305509031243477e0 = ln(5.06449510224598e0 + sqrt(5.06449510224598e0 ^ 2 - 1))

### distances(3 + 4i, 0.5923591472464005e0, 5.06449510224598e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| 3 + 4i | 3 | 4 | 5.656854249492381e0 | 4.47213595499958e0 | 0.5923591472464005e0 | 5.06449510224598e0 |

- number(3 + 4i, 3, 4)
- ?a must be a number
- ?b must be a number
- 5.656854249492381e0 = sqrt((1 + 3) ^ 2 + 4 ^ 2)
- 4.47213595499958e0 = sqrt((1 - 3) ^ 2 + 4 ^ 2)
- 0.5923591472464005e0 = max(-1, min(1, (5.656854249492381e0 - 4.47213595499958e0) / 2))
- 5.06449510224598e0 = max(1, (5.656854249492381e0 + 4.47213595499958e0) / 2)

### arcsine(minus 4 + 3i, -0.9176168533514791e0, 2.2999140408792695e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| minus 4 + 3i | -0.794155603863008e0 | 5.036796290982293e0 | -0.9176168533514791e0 | 2.2999140408792695e0 |

- distances(minus 4 + 3i, -0.794155603863008e0, 5.036796290982293e0)
- ?e must be a number
- -0.9176168533514791e0 = asin(-0.794155603863008e0)
- ?f must be a number
- 2.2999140408792695e0 = ln(5.036796290982293e0 + sqrt(5.036796290982293e0 ^ 2 - 1))

### distances(minus 4 + 3i, -0.794155603863008e0, 5.036796290982293e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| minus 4 + 3i | -4 | 3 | 4.242640687119285e0 | 5.830951894845301e0 | -0.794155603863008e0 | 5.036796290982293e0 |

- number(minus 4 + 3i, -4, 3)
- ?a must be a number
- ?b must be a number
- 4.242640687119285e0 = sqrt((1 + -4) ^ 2 + 3 ^ 2)
- 5.830951894845301e0 = sqrt((1 - -4) ^ 2 + 3 ^ 2)
- -0.794155603863008e0 = max(-1, min(1, (4.242640687119285e0 - 5.830951894845301e0) / 2))
- 5.036796290982293e0 = max(1, (4.242640687119285e0 + 5.830951894845301e0) / 2)

### arcsine(half, 0.5235987755982989e0, 0.0e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| half | 0.5e0 | 1.0e0 | 0.5235987755982989e0 | 0.0e0 |

- distances(half, 0.5e0, 1.0e0)
- ?e must be a number
- 0.5235987755982989e0 = asin(0.5e0)
- ?f must be a number
- 0.0e0 = ln(1.0e0 + sqrt(1.0e0 ^ 2 - 1))

### distances(half, 0.5e0, 1.0e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| half | 0.5 | 0 | 1.5e0 | 0.5e0 | 0.5e0 | 1.0e0 |

- number(half, 0.5, 0)
- ?a must be a number
- ?b must be a number
- 1.5e0 = sqrt((1 + 0.5) ^ 2 + 0 ^ 2)
- 0.5e0 = sqrt((1 - 0.5) ^ 2 + 0 ^ 2)
- 0.5e0 = max(-1, min(1, (1.5e0 - 0.5e0) / 2))
- 1.0e0 = max(1, (1.5e0 + 0.5e0) / 2)

### arcsine(e, 1.5707963267948966e0, 1.6574544541530771e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| e | 1.0e0 | 2.718281828459045e0 | 1.5707963267948966e0 | 1.6574544541530771e0 |

- distances(e, 1.0e0, 2.718281828459045e0)
- ?e must be a number
- 1.5707963267948966e0 = asin(1.0e0)
- ?f must be a number
- 1.6574544541530771e0 = ln(2.718281828459045e0 + sqrt(2.718281828459045e0 ^ 2 - 1))

### distances(e, 1.0e0, 2.718281828459045e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| e | 2.718281828459045 | 0 | 3.718281828459045e0 | 1.718281828459045e0 | 1.0e0 | 2.718281828459045e0 |

- number(e, 2.718281828459045, 0)
- ?a must be a number
- ?b must be a number
- 3.718281828459045e0 = sqrt((1 + 2.718281828459045) ^ 2 + 0 ^ 2)
- 1.718281828459045e0 = sqrt((1 - 2.718281828459045) ^ 2 + 0 ^ 2)
- 1.0e0 = max(-1, min(1, (3.718281828459045e0 - 1.718281828459045e0) / 2))
- 2.718281828459045e0 = max(1, (3.718281828459045e0 + 1.718281828459045e0) / 2)

### arcsine(pi times i, 0.0e0, 1.8622957433108482e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| pi times i | 0.0e0 | 3.296908309475615e0 | 0.0e0 | 1.8622957433108482e0 |

- distances(pi times i, 0.0e0, 3.296908309475615e0)
- ?e must be a number
- 0.0e0 = asin(0.0e0)
- ?f must be a number
- 1.8622957433108482e0 = ln(3.296908309475615e0 + sqrt(3.296908309475615e0 ^ 2 - 1))

### distances(pi times i, 0.0e0, 3.296908309475615e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| pi times i | 0 | 3.141592653589793 | 3.296908309475615e0 | 3.296908309475615e0 | 0.0e0 | 3.296908309475615e0 |

- number(pi times i, 0, 3.141592653589793)
- ?a must be a number
- ?b must be a number
- 3.296908309475615e0 = sqrt((1 + 0) ^ 2 + 3.141592653589793 ^ 2)
- 3.296908309475615e0 = sqrt((1 - 0) ^ 2 + 3.141592653589793 ^ 2)
- 0.0e0 = max(-1, min(1, (3.296908309475615e0 - 3.296908309475615e0) / 2))
- 3.296908309475615e0 = max(1, (3.296908309475615e0 + 3.296908309475615e0) / 2)

### arcsine(minus half pi, -1.5707963267948966e0, 1.0232274785475506e0)

Clause 24, line 113:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| minus half pi | -1.0e0 | 1.5707963267948966e0 | -1.5707963267948966e0 | 1.0232274785475506e0 |

- distances(minus half pi, -1.0e0, 1.5707963267948966e0)
- ?e must be a number
- -1.5707963267948966e0 = asin(-1.0e0)
- ?f must be a number
- 1.0232274785475506e0 = ln(1.5707963267948966e0 + sqrt(1.5707963267948966e0 ^ 2 - 1))

### distances(minus half pi, -1.0e0, 1.5707963267948966e0)

Clause 23, line 105:

| ?x | ?a | ?b | ?left | ?right | ?e | ?f |
| --- | --- | --- | --- | --- | --- | --- |
| minus half pi | -1.5707963267948966 | 0 | 0.5707963267948966e0 | 2.5707963267948966e0 | -1.0e0 | 1.5707963267948966e0 |

- number(minus half pi, -1.5707963267948966, 0)
- ?a must be a number
- ?b must be a number
- 0.5707963267948966e0 = sqrt((1 + -1.5707963267948966) ^ 2 + 0 ^ 2)
- 2.5707963267948966e0 = sqrt((1 - -1.5707963267948966) ^ 2 + 0 ^ 2)
- -1.0e0 = max(-1, min(1, (0.5707963267948966e0 - 2.5707963267948966e0) / 2))
- 1.5707963267948966e0 = max(1, (0.5707963267948966e0 + 2.5707963267948966e0) / 2)

### question 9(0.0e0, -1.3169578969248166e0)

Clause 43, line 145:

| ?real | ?imaginary |
| --- | --- |
| 0.0e0 | -1.3169578969248166e0 |

- arccosine(2, 0.0e0, -1.3169578969248166e0)

### arccosine(2, 0.0e0, -1.3169578969248166e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| 2 | 1.0e0 | 2.0e0 | 0.0e0 | -1.3169578969248166e0 |

- distances(2, 1.0e0, 2.0e0)
- ?e must be a number
- 0.0e0 = acos(1.0e0)
- ?f must be a number
- -1.3169578969248166e0 = 0 - ln(2.0e0 + sqrt(2.0e0 ^ 2 - 1))

### arccosine(1, 0.0e0, 0.0e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| 1 | 1.0e0 | 1.0e0 | 0.0e0 | 0.0e0 |

- distances(1, 1.0e0, 1.0e0)
- ?e must be a number
- 0.0e0 = acos(1.0e0)
- ?f must be a number
- 0.0e0 = 0 - ln(1.0e0 + sqrt(1.0e0 ^ 2 - 1))

### arccosine(i, 1.5707963267948966e0, -0.8813735870195432e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| i | 0.0e0 | 1.4142135623730951e0 | 1.5707963267948966e0 | -0.8813735870195432e0 |

- distances(i, 0.0e0, 1.4142135623730951e0)
- ?e must be a number
- 1.5707963267948966e0 = acos(0.0e0)
- ?f must be a number
- -0.8813735870195432e0 = 0 - ln(1.4142135623730951e0 + sqrt(1.4142135623730951e0 ^ 2 - 1))

### arccosine(minus 1, 3.141592653589793e0, 0.0e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| minus 1 | -1.0e0 | 1.0e0 | 3.141592653589793e0 | 0.0e0 |

- distances(minus 1, -1.0e0, 1.0e0)
- ?e must be a number
- 3.141592653589793e0 = acos(-1.0e0)
- ?f must be a number
- 0.0e0 = 0 - ln(1.0e0 + sqrt(1.0e0 ^ 2 - 1))

### arccosine(minus i, 1.5707963267948966e0, -0.8813735870195432e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| minus i | 0.0e0 | 1.4142135623730951e0 | 1.5707963267948966e0 | -0.8813735870195432e0 |

- distances(minus i, 0.0e0, 1.4142135623730951e0)
- ?e must be a number
- 1.5707963267948966e0 = acos(0.0e0)
- ?f must be a number
- -0.8813735870195432e0 = 0 - ln(1.4142135623730951e0 + sqrt(1.4142135623730951e0 ^ 2 - 1))

### arccosine(2 + i, 0.5073563032171444e0, -1.4693517443681854e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| 2 + i | 0.8740320488976422e0 | 2.2882456112707374e0 | 0.5073563032171444e0 | -1.4693517443681854e0 |

- distances(2 + i, 0.8740320488976422e0, 2.2882456112707374e0)
- ?e must be a number
- 0.5073563032171444e0 = acos(0.8740320488976422e0)
- ?f must be a number
- -1.4693517443681854e0 = 0 - ln(2.2882456112707374e0 + sqrt(2.2882456112707374e0 ^ 2 - 1))

### arccosine(minus 2 - i, 2.6342363503726487e0, -1.4693517443681854e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| minus 2 - i | -0.8740320488976422e0 | 2.2882456112707374e0 | 2.6342363503726487e0 | -1.4693517443681854e0 |

- distances(minus 2 - i, -0.8740320488976422e0, 2.2882456112707374e0)
- ?e must be a number
- 2.6342363503726487e0 = acos(-0.8740320488976422e0)
- ?f must be a number
- -1.4693517443681854e0 = 0 - ln(2.2882456112707374e0 + sqrt(2.2882456112707374e0 ^ 2 - 1))

### arccosine(3 + 4i, 0.9368124611557198e0, -2.305509031243477e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| 3 + 4i | 0.5923591472464005e0 | 5.06449510224598e0 | 0.9368124611557198e0 | -2.305509031243477e0 |

- distances(3 + 4i, 0.5923591472464005e0, 5.06449510224598e0)
- ?e must be a number
- 0.9368124611557198e0 = acos(0.5923591472464005e0)
- ?f must be a number
- -2.305509031243477e0 = 0 - ln(5.06449510224598e0 + sqrt(5.06449510224598e0 ^ 2 - 1))

### arccosine(minus 4 + 3i, 2.488413180146376e0, -2.2999140408792695e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| minus 4 + 3i | -0.794155603863008e0 | 5.036796290982293e0 | 2.488413180146376e0 | -2.2999140408792695e0 |

- distances(minus 4 + 3i, -0.794155603863008e0, 5.036796290982293e0)
- ?e must be a number
- 2.488413180146376e0 = acos(-0.794155603863008e0)
- ?f must be a number
- -2.2999140408792695e0 = 0 - ln(5.036796290982293e0 + sqrt(5.036796290982293e0 ^ 2 - 1))

### arccosine(half, 1.0471975511965979e0, 0.0e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| half | 0.5e0 | 1.0e0 | 1.0471975511965979e0 | 0.0e0 |

- distances(half, 0.5e0, 1.0e0)
- ?e must be a number
- 1.0471975511965979e0 = acos(0.5e0)
- ?f must be a number
- 0.0e0 = 0 - ln(1.0e0 + sqrt(1.0e0 ^ 2 - 1))

### arccosine(e, 0.0e0, -1.6574544541530771e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| e | 1.0e0 | 2.718281828459045e0 | 0.0e0 | -1.6574544541530771e0 |

- distances(e, 1.0e0, 2.718281828459045e0)
- ?e must be a number
- 0.0e0 = acos(1.0e0)
- ?f must be a number
- -1.6574544541530771e0 = 0 - ln(2.718281828459045e0 + sqrt(2.718281828459045e0 ^ 2 - 1))

### arccosine(pi times i, 1.5707963267948966e0, -1.8622957433108482e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| pi times i | 0.0e0 | 3.296908309475615e0 | 1.5707963267948966e0 | -1.8622957433108482e0 |

- distances(pi times i, 0.0e0, 3.296908309475615e0)
- ?e must be a number
- 1.5707963267948966e0 = acos(0.0e0)
- ?f must be a number
- -1.8622957433108482e0 = 0 - ln(3.296908309475615e0 + sqrt(3.296908309475615e0 ^ 2 - 1))

### arccosine(minus half pi, 3.141592653589793e0, -1.0232274785475506e0)

Clause 25, line 119:

| ?x | ?e | ?f | ?real | ?imaginary |
| --- | --- | --- | --- | --- |
| minus half pi | -1.0e0 | 1.5707963267948966e0 | 3.141592653589793e0 | -1.0232274785475506e0 |

- distances(minus half pi, -1.0e0, 1.5707963267948966e0)
- ?e must be a number
- 3.141592653589793e0 = acos(-1.0e0)
- ?f must be a number
- -1.0232274785475506e0 = 0 - ln(1.5707963267948966e0 + sqrt(1.5707963267948966e0 ^ 2 - 1))

### confirmed(minus 1, half, i)

Clause 26, line 127:

| ?x | ?y | ?z | ?real | ?imaginary | ?a | ?b |
| --- | --- | --- | --- | --- | --- | --- |
| minus 1 | half | i | 6.123233995736766e-17 | 1.0e0 | 0 | 1 |

- claim(minus 1, half, i)
- power(minus 1, half, 6.123233995736766e-17, 1.0e0)
- number(i, 0, 1)
- ?real must be a number
- ?a must be a number
- abs(6.123233995736766e-17 - 0) \< 0.000000001
- ?imaginary must be a number
- ?b must be a number
- abs(1.0e0 - 1) \< 0.000000001

### confirmed(e, pi times i, minus 1)

Clause 26, line 127:

| ?x | ?y | ?z | ?real | ?imaginary | ?a | ?b |
| --- | --- | --- | --- | --- | --- | --- |
| e | pi times i | minus 1 | -1.0e0 | 1.2246467991473532e-16 | -1 | 0 |

- claim(e, pi times i, minus 1)
- power(e, pi times i, -1.0e0, 1.2246467991473532e-16)
- number(minus 1, -1, 0)
- ?real must be a number
- ?a must be a number
- abs(-1.0e0 - -1) \< 0.000000001
- ?imaginary must be a number
- ?b must be a number
- abs(1.2246467991473532e-16 - 0) \< 0.000000001

## Derived facts

### question 1(?A)

| ?A |
| --- |
| i |
| minus i |

### squareRoot(?A, ?B)

| ?A | ?B |
| --- | --- |
| 1 | 1 |
| i | minus 1 |
| minus 1 | 1 |
| minus i | minus 1 |
| 2 + i | 3 + 4i |
| minus 2 - i | 3 + 4i |

### times(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| 1 | 1 | 1 |
| 1 | 2 | 2 |
| 1 | i | i |
| 1 | minus 1 | minus 1 |
| 1 | minus i | minus i |
| 1 | 2 + i | 2 + i |
| 1 | minus 2 - i | minus 2 - i |
| 1 | 3 + 4i | 3 + 4i |
| 1 | minus 4 + 3i | minus 4 + 3i |
| 2 | 1 | 2 |
| i | 1 | i |
| i | i | minus 1 |
| i | minus 1 | minus i |
| i | minus i | 1 |
| i | 3 + 4i | minus 4 + 3i |
| minus 1 | 1 | minus 1 |
| minus 1 | i | minus i |
| minus 1 | minus 1 | 1 |
| minus 1 | minus i | i |
| minus 1 | 2 + i | minus 2 - i |
| minus 1 | minus 2 - i | 2 + i |
| minus i | 1 | minus i |
| minus i | i | 1 |
| minus i | minus 1 | i |
| minus i | minus i | minus 1 |
| minus i | minus 4 + 3i | 3 + 4i |
| 2 + i | 1 | 2 + i |
| 2 + i | minus 1 | minus 2 - i |
| 2 + i | 2 + i | 3 + 4i |
| minus 2 - i | 1 | minus 2 - i |
| minus 2 - i | minus 1 | 2 + i |
| minus 2 - i | minus 2 - i | 3 + 4i |
| 3 + 4i | 1 | 3 + 4i |
| 3 + 4i | i | minus 4 + 3i |
| minus 4 + 3i | 1 | minus 4 + 3i |
| minus 4 + 3i | minus i | 3 + 4i |

### product(?A, ?B, ?C, ?D)

| ?A | ?B | ?C | ?D |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 0 |
| 1 | 2 | 2 | 0 |
| 1 | i | 0 | 1 |
| 1 | minus 1 | -1 | 0 |
| 1 | minus i | 0 | -1 |
| 1 | 2 + i | 2 | 1 |
| 1 | minus 2 - i | -2 | -1 |
| 1 | 3 + 4i | 3 | 4 |
| 1 | minus 4 + 3i | -4 | 3 |
| 2 | 1 | 2 | 0 |
| 2 | 2 | 4 | 0 |
| 2 | i | 0 | 2 |
| 2 | minus 1 | -2 | 0 |
| 2 | minus i | 0 | -2 |
| 2 | 2 + i | 4 | 2 |
| 2 | minus 2 - i | -4 | -2 |
| 2 | 3 + 4i | 6 | 8 |
| 2 | minus 4 + 3i | -8 | 6 |
| i | 1 | 0 | 1 |
| i | 2 | 0 | 2 |
| i | i | -1 | 0 |
| i | minus 1 | 0 | -1 |
| i | minus i | 1 | 0 |
| i | 2 + i | -1 | 2 |
| i | minus 2 - i | 1 | -2 |
| i | 3 + 4i | -4 | 3 |
| i | minus 4 + 3i | -3 | -4 |
| minus 1 | 1 | -1 | 0 |
| minus 1 | 2 | -2 | 0 |
| minus 1 | i | 0 | -1 |
| minus 1 | minus 1 | 1 | 0 |
| minus 1 | minus i | 0 | 1 |
| minus 1 | 2 + i | -2 | -1 |
| minus 1 | minus 2 - i | 2 | 1 |
| minus 1 | 3 + 4i | -3 | -4 |
| minus 1 | minus 4 + 3i | 4 | -3 |
| minus i | 1 | 0 | -1 |
| minus i | 2 | 0 | -2 |
| minus i | i | 1 | 0 |
| minus i | minus 1 | 0 | 1 |
| minus i | minus i | -1 | 0 |
| minus i | 2 + i | 1 | -2 |
| minus i | minus 2 - i | -1 | 2 |
| minus i | 3 + 4i | 4 | -3 |
| minus i | minus 4 + 3i | 3 | 4 |
| 2 + i | 1 | 2 | 1 |
| 2 + i | 2 | 4 | 2 |
| 2 + i | i | -1 | 2 |
| 2 + i | minus 1 | -2 | -1 |
| 2 + i | minus i | 1 | -2 |
| 2 + i | 2 + i | 3 | 4 |
| 2 + i | minus 2 - i | -3 | -4 |
| 2 + i | 3 + 4i | 2 | 11 |
| 2 + i | minus 4 + 3i | -11 | 2 |
| minus 2 - i | 1 | -2 | -1 |
| minus 2 - i | 2 | -4 | -2 |
| minus 2 - i | i | 1 | -2 |
| minus 2 - i | minus 1 | 2 | 1 |
| minus 2 - i | minus i | -1 | 2 |
| minus 2 - i | 2 + i | -3 | -4 |
| minus 2 - i | minus 2 - i | 3 | 4 |
| minus 2 - i | 3 + 4i | -2 | -11 |
| minus 2 - i | minus 4 + 3i | 11 | -2 |
| 3 + 4i | 1 | 3 | 4 |
| 3 + 4i | 2 | 6 | 8 |
| 3 + 4i | i | -4 | 3 |
| 3 + 4i | minus 1 | -3 | -4 |
| 3 + 4i | minus i | 4 | -3 |
| 3 + 4i | 2 + i | 2 | 11 |
| 3 + 4i | minus 2 - i | -2 | -11 |
| 3 + 4i | 3 + 4i | -7 | 24 |
| 3 + 4i | minus 4 + 3i | -24 | -7 |
| minus 4 + 3i | 1 | -4 | 3 |
| minus 4 + 3i | 2 | -8 | 6 |
| minus 4 + 3i | i | -3 | -4 |
| minus 4 + 3i | minus 1 | 4 | -3 |
| minus 4 + 3i | minus i | 3 | 4 |
| minus 4 + 3i | 2 + i | -11 | 2 |
| minus 4 + 3i | minus 2 - i | 11 | -2 |
| minus 4 + 3i | 3 + 4i | -24 | -7 |
| minus 4 + 3i | minus 4 + 3i | 7 | -24 |

### question 2(?A)

| ?A |
| --- |
| 2 + i |
| minus 2 - i |

### question 3(?A, ?B)

| ?A | ?B |
| --- | --- |
| 1 | i |
| i | minus 1 |
| minus 1 | minus i |
| minus i | 1 |
| 3 + 4i | minus 4 + 3i |

### question 4(?A, ?B)

| ?A | ?B |
| --- | --- |
| 6.123233995736766e-17 | 1.0e0 |

### power(?A, ?B, ?C, ?D)

| ?A | ?B | ?C | ?D |
| --- | --- | --- | --- |
| 1 | 1 | 1.0e0 | 0.0e0 |
| 1 | 2 | 1.0e0 | 0.0e0 |
| 1 | i | 1.0e0 | 0.0e0 |
| 1 | minus 1 | 1.0e0 | 0.0e0 |
| 1 | minus i | 1.0e0 | 0.0e0 |
| 1 | 2 + i | 1.0e0 | 0.0e0 |
| 1 | minus 2 - i | 1.0e0 | -0.0e0 |
| 1 | 3 + 4i | 1.0e0 | 0.0e0 |
| 1 | minus 4 + 3i | 1.0e0 | 0.0e0 |
| 1 | half | 1.0e0 | 0.0e0 |
| 1 | e | 1.0e0 | 0.0e0 |
| 1 | pi times i | 1.0e0 | 0.0e0 |
| 1 | minus half pi | 1.0e0 | 0.0e0 |
| 2 | 1 | 2.0e0 | 0.0e0 |
| 2 | 2 | 4.0e0 | 0.0e0 |
| 2 | i | 0.7692389013639721e0 | 0.6389612763136348e0 |
| 2 | minus 1 | 0.5e0 | 0.0e0 |
| 2 | minus i | 0.7692389013639721e0 | -0.6389612763136348e0 |
| 2 | 2 + i | 3.0769556054558884e0 | 2.555845105254539e0 |
| 2 | minus 2 - i | 0.19230972534099303e0 | -0.1597403190784087e0 |
| 2 | 3 + 4i | -7.461496614688569e0 | 2.885492725513448e0 |
| 2 | minus 4 + 3i | -0.030437151122861328e0 | 0.05458781761092947e0 |
| 2 | half | 1.4142135623730951e0 | 0.0e0 |
| 2 | e | 6.5808859910179205e0 | 0.0e0 |
| 2 | pi times i | -0.5702332487688776e0 | 0.8214828312256388e0 |
| 2 | minus half pi | 0.33662253682241905e0 | 0.0e0 |
| i | 1 | 6.123233995736766e-17 | 1.0e0 |
| i | 2 | -1.0e0 | 1.2246467991473532e-16 |
| i | i | 0.20787957635076193e0 | 0.0e0 |
| i | minus 1 | 6.123233995736766e-17 | -1.0e0 |
| i | minus i | 4.810477380965351e0 | 0.0e0 |
| i | 2 + i | -0.20787957635076193e0 | 2.545790577860684e-17 |
| i | minus 2 - i | -4.810477380965351e0 | -5.89113572696996e-16 |
| i | 3 + 4i | -3.4304366459657674e-19 | -0.0018674427317079893e0 |
| i | minus 4 + 3i | 0.008983291021129429e0 | 2.2002717189670626e-18 |
| i | half | 0.7071067811865476e0 | 0.7071067811865475e0 |
| i | e | -0.4282197734138283e0 | -0.9036746237763953e0 |
| i | pi times i | 0.007191883355826368e0 | 0.0e0 |
| i | minus half pi | -0.7812118921104881e0 | -0.6242659526396992e0 |
| minus 1 | 1 | -1.0e0 | 1.2246467991473532e-16 |
| minus 1 | 2 | 1.0e0 | -2.4492935982947064e-16 |
| minus 1 | i | 0.04321391826377226e0 | 0.0e0 |
| minus 1 | minus 1 | -1.0e0 | -1.2246467991473532e-16 |
| minus 1 | minus i | 23.140692632779267e0 | 0.0e0 |
| minus 1 | 2 + i | 0.04321391826377226e0 | -1.0584357336068808e-17 |
| minus 1 | minus 2 - i | 23.140692632779267e0 | 5.6678350325571734e-15 |
| minus 1 | 3 + 4i | -3.4873423562089973e-06 | 1.2812287962187011e-21 |
| minus 1 | minus 4 + 3i | 8.069951757030463e-05 | 3.953136235408366e-20 |
| minus 1 | half | 6.123233995736766e-17 | 1.0e0 |
| minus 1 | e | -0.6332556513148192e0 | 0.773942685266709e0 |
| minus 1 | pi times i | 5.172318620381234e-05 | 0.0e0 |
| minus 1 | minus half pi | 0.22058404074969779e0 | 0.9753679720836315e0 |
| minus i | 1 | 6.123233995736766e-17 | -1.0e0 |
| minus i | 2 | -1.0e0 | -1.2246467991473532e-16 |
| minus i | i | 4.810477380965351e0 | 0.0e0 |
| minus i | minus 1 | 6.123233995736766e-17 | 1.0e0 |
| minus i | minus i | 0.20787957635076193e0 | -0.0e0 |
| minus i | 2 + i | -4.810477380965351e0 | -5.89113572696996e-16 |
| minus i | minus 2 - i | -0.20787957635076193e0 | 2.545790577860684e-17 |
| minus i | 3 + 4i | -9.8368221286278e-14 | 535.4916555247646e0 |
| minus i | minus 4 + 3i | 111.31777848985621e0 | -2.72649922231593e-14 |
| minus i | half | 0.7071067811865476e0 | -0.7071067811865475e0 |
| minus i | e | -0.4282197734138283e0 | 0.9036746237763953e0 |
| minus i | pi times i | 139.0456366606487e0 | 0.0e0 |
| minus i | minus half pi | -0.7812118921104881e0 | 0.6242659526396992e0 |
| 2 + i | 1 | 2.0e0 | 1.0e0 |
| 2 + i | 2 | 3.000000000000001e0 | 4.0e0 |
| 2 + i | i | 0.4360840896418864e0 | 0.45326923947599446e0 |
| 2 + i | minus 1 | 0.39999999999999997e0 | -0.19999999999999998e0 |
| 2 + i | minus i | 1.1022736817290708e0 | -1.145711951614734e0 |
| 2 + i | 2 + i | -0.5048246889783189e0 | 3.1041440769955297e0 |
| 2 + i | minus 2 - i | -0.05104107045086896e0 | -0.31384922327041936e0 |
| 2 + i | 3 + 4i | -0.17917465691658105e0 | -1.7407165639766227e0 |
| 2 + i | minus 4 + 3i | 0.00843554971853692e0 | 0.005283570388949358e0 |
| 2 + i | half | 1.455346690225355e0 | 0.34356074972251244e0 |
| 2 + i | e | 2.722831271253854e0 | 8.486374316190359e0 |
| 2 + i | pi times i | -0.19053431574910618e0 | 0.13416123861821364e0 |
| 2 + i | minus half pi | 0.2108382116253913e0 | -0.18803678303798363e0 |
| minus 2 - i | 1 | -2.0e0 | -1.0000000000000004e0 |
| minus 2 - i | 2 | 2.999999999999999e0 | 4.000000000000002e0 |
| minus 2 - i | i | 10.091287880448252e0 | 10.488964150607606e0 |
| minus 2 - i | minus 1 | -0.39999999999999997e0 | 0.20000000000000007e0 |
| minus 2 - i | minus i | 0.047633564786547386e0 | -0.049510702630906116e0 |
| minus 2 - i | 2 + i | -11.681992961085653e0 | 71.83204397361584e0 |
| minus 2 - i | minus 2 - i | -0.0022056846465592903e0 | -0.013562654681556315e0 |
| minus 2 - i | 3 + 4i | 51378.56815163828e0 | 499152.7605190193e0 |
| minus 2 - i | minus 4 + 3i | 104.5303611782802e0 | 65.47214342819777e0 |
| minus 2 - i | half | 0.3435607497225126e0 | -1.455346690225355e0 |
| minus 2 - i | e | 4.843719036352578e0 | -7.481359840502855e0 |
| minus 2 - i | pi times i | -3683.7312186901304e0 | 2593.83167327625e0 |
| minus 2 - i | minus half pi | -0.1368975110841192e0 | -0.2471227523228901e0 |
| 3 + 4i | 1 | 3.0000000000000004e0 | 3.9999999999999996e0 |
| 3 + 4i | 2 | -6.999999999999998e0 | 24.000000000000004e0 |
| 3 + 4i | i | -0.015283670216353499e0 | 0.3953270073191184e0 |
| 3 + 4i | minus 1 | 0.12000000000000002e0 | -0.16e0 |
| 3 + 4i | minus i | -0.09764860664028115e0 | -2.5257762622147437e0 |
| 3 + 4i | 2 + i | -9.380862484144368e0 | -3.1340971364263117e0 |
| 3 + 4i | minus 2 - i | -0.095896144074675e0 | 0.03203840063179192e0 |
| 3 + 4i | 3 + 4i | -2.997990598421402e0 | 0.6237845862790473e0 |
| 3 + 4i | minus 4 + 3i | 4.3242382998925926e-05 | 8.913964141474352e-05 |
| 3 + 4i | half | 2.0e0 | 1.0e0 |
| 3 + 4i | e | -64.60473890277747e0 | 46.21393073537727e0 |
| 3 + 4i | pi times i | 0.01830408753040679e0 | -0.051124639600347806e0 |
| 3 + 4i | minus half pi | 0.00909491970611956e0 | -0.07929067811104036e0 |
| minus 4 + 3i | 1 | -4.0e0 | 3.0e0 |
| minus 4 + 3i | 2 | 7.000000000000001e0 | -24.0e0 |
| minus 4 + 3i | i | -0.0031771628896603227e0 | 0.08218041080151288e0 |
| minus 4 + 3i | minus 1 | -0.16000000000000003e0 | -0.12e0 |
| minus 4 + 3i | minus i | -0.4697364135258556e0 | -12.150189578763236e0 |
| minus 4 + 3i | 2 + i | 1.950089719008687e0 | 0.6515147849624384e0 |
| minus 4 + 3i | minus 2 - i | 0.4613062319930187e0 | -0.1541200015615412e0 |
| minus 4 + 3i | 3 + 4i | 0.0011648819917982726e0 | 0.005598575752750932e0 |
| minus 4 + 3i | minus 4 + 3i | 3.884589109264912e-07 | 8.00767340347762e-07 |
| minus 4 + 3i | half | 0.7071067811865476e0 | 2.1213203435596424e0 |
| minus 4 + 3i | e | 69.42738312492732e0 | 38.591944174074136e0 |
| minus 4 + 3i | pi times i | 0.00013164086245352153e0 | -0.00036768244461436283e0 |
| minus 4 + 3i | minus half pi | -0.05660353013864696e0 | 0.05626517195932722e0 |
| half | 1 | 0.5e0 | 0.0e0 |
| half | 2 | 0.25e0 | 0.0e0 |
| half | i | 0.7692389013639721e0 | -0.6389612763136348e0 |
| half | minus 1 | 2.0e0 | -0.0e0 |
| half | minus i | 0.7692389013639721e0 | 0.6389612763136348e0 |
| half | 2 + i | 0.19230972534099303e0 | -0.1597403190784087e0 |
| half | minus 2 - i | 3.0769556054558884e0 | 2.555845105254539e0 |
| half | 3 + 4i | -0.11658588460450889e0 | -0.04508582383614763e0 |
| half | minus 4 + 3i | -7.7919106874525e0 | -13.974481308397944e0 |
| half | half | 0.7071067811865476e0 | 0.0e0 |
| half | e | 0.15195522325791297e0 | 0.0e0 |
| half | pi times i | -0.5702332487688776e0 | -0.8214828312256388e0 |
| half | minus half pi | 2.9706864235520194e0 | -0.0e0 |
| e | 1 | 2.718281828459045e0 | 0.0e0 |
| e | 2 | 7.3890560989306495e0 | 0.0e0 |
| e | i | 0.5403023058681398e0 | 0.8414709848078965e0 |
| e | minus 1 | 0.36787944117144233e0 | 0.0e0 |
| e | minus i | 0.5403023058681398e0 | -0.8414709848078965e0 |
| e | 2 + i | 3.9923240484412714e0 | 6.217676312367968e0 |
| e | minus 2 - i | 0.07312196559805964e0 | -0.1138807140643681e0 |
| e | 3 + 4i | -13.128783081462156e0 | -15.20078446306795e0 |
| e | minus 4 + 3i | -0.018132345070290164e0 | 0.0025847031075997857e0 |
| e | half | 1.6487212707001282e0 | 0.0e0 |
| e | e | 15.154262241479259e0 | 0.0e0 |
| e | pi times i | -1.0e0 | 1.2246467991473532e-16 |
| e | minus half pi | 0.20787957635076193e0 | 0.0e0 |
| pi times i | 1 | 1.9236706937217898e-16 | 3.141592653589793e0 |
| pi times i | 2 | -9.869604401089358e0 | 1.2086779438644711e-15 |
| pi times i | i | 0.08591499000430934e0 | 0.18929483024195798e0 |
| pi times i | minus 1 | 1.9490859162596877e-17 | -0.3183098861837907e0 |
| pi times i | minus i | 1.9881323762380254e0 | -4.380413483603278e0 |
| pi times i | 2 + i | -0.8479469634660805e0 | -1.8682650896594912e0 |
| pi times i | minus 2 - i | -0.2014399255980905e0 | 0.44382867900154027e0 |
| pi times i | 3 + 4i | -0.05738747147896843e0 | 0.007705282136778228e0 |
| pi times i | minus 4 + 3i | -8.830267614011255e-05 | -2.6600585510037108e-05 |
| pi times i | half | 1.2533141373155003e0 | 1.2533141373155001e0 |
| pi times i | e | -9.617455429221998e0 | -20.29577090147464e0 |
| pi times i | pi times i | -0.006461192176424477e0 | -0.0031585094369217057e0 |
| pi times i | minus half pi | -0.129374192428004e0 | -0.1033828392766416e0 |
| minus half pi | 1 | -1.5707963267948966e0 | 1.9236706937217898e-16 |
| minus half pi | 2 | 2.4674011002723395e0 | -6.043389719322356e-16 |
| minus half pi | i | 0.03888204933520569e0 | 0.01885812745748156e0 |
| minus half pi | minus 1 | -0.6366197723675814e0 | -7.796343665038751e-17 |
| minus half pi | minus i | 20.821012968704867e0 | -10.09836989230382e0 |
| minus half pi | 2 + i | 0.09593761131052994e0 | 0.04653056443766596e0 |
| minus half pi | minus 2 - i | 8.438438714486573e0 | -4.092715161385476e0 |
| minus half pi | 3 + 4i | 3.1541748186606253e-06 | -1.3143002412840917e-05 |
| minus half pi | minus 4 + 3i | 2.8415692914063112e-06 | 1.2947199479560274e-05 |
| minus half pi | half | 7.674335732947767e-17 | 1.2533141373155001e0 |
| minus half pi | e | -2.161166227212375e0 | 2.641301012827338e0 |
| minus half pi | pi times i | 7.837177470349524e-06 | 5.1125987915858293e-05 |
| minus half pi | minus half pi | 0.10851998013605633e0 | 0.479848463180382e0 |

### polar(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 |
| 2 | 2.0e0 | 0.0e0 |
| i | 1.0e0 | 1.5707963267948966e0 |
| minus 1 | 1.0e0 | 3.141592653589793e0 |
| minus i | 1.0e0 | -1.5707963267948966e0 |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 |
| half | 0.5e0 | 0.0e0 |
| e | 2.718281828459045e0 | 0.0e0 |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 |

### number(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| 1 | 1 | 0 |
| 2 | 2 | 0 |
| i | 0 | 1 |
| minus 1 | -1 | 0 |
| minus i | 0 | -1 |
| 2 + i | 2 | 1 |
| minus 2 - i | -2 | -1 |
| 3 + 4i | 3 | 4 |
| minus 4 + 3i | -4 | 3 |
| half | 0.5 | 0 |
| e | 2.718281828459045 | 0 |
| pi times i | 0 | 3.141592653589793 |
| minus half pi | -1.5707963267948966 | 0 |

### question 5(?A, ?B)

| ?A | ?B |
| --- | --- |
| -1.0e0 | 1.2246467991473532e-16 |

### question 6(?A, ?B)

| ?A | ?B |
| --- | --- |
| 0.20787957635076193e0 | 0.0e0 |

### question 7(?A, ?B)

| ?A | ?B |
| --- | --- |
| 0.20787957635076193e0 | 0.0e0 |

### question 8(?A, ?B)

| ?A | ?B |
| --- | --- |
| 1.5707963267948966e0 | 1.3169578969248166e0 |

### arcsine(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| 1 | 1.5707963267948966e0 | 0.0e0 |
| 2 | 1.5707963267948966e0 | 1.3169578969248166e0 |
| i | 0.0e0 | 0.8813735870195432e0 |
| minus 1 | -1.5707963267948966e0 | 0.0e0 |
| minus i | 0.0e0 | 0.8813735870195432e0 |
| 2 + i | 1.0634400235777521e0 | 1.4693517443681854e0 |
| minus 2 - i | -1.0634400235777521e0 | 1.4693517443681854e0 |
| 3 + 4i | 0.6339838656391769e0 | 2.305509031243477e0 |
| minus 4 + 3i | -0.9176168533514791e0 | 2.2999140408792695e0 |
| half | 0.5235987755982989e0 | 0.0e0 |
| e | 1.5707963267948966e0 | 1.6574544541530771e0 |
| pi times i | 0.0e0 | 1.8622957433108482e0 |
| minus half pi | -1.5707963267948966e0 | 1.0232274785475506e0 |

### distances(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| 1 | 1.0e0 | 1.0e0 |
| 2 | 1.0e0 | 2.0e0 |
| i | 0.0e0 | 1.4142135623730951e0 |
| minus 1 | -1.0e0 | 1.0e0 |
| minus i | 0.0e0 | 1.4142135623730951e0 |
| 2 + i | 0.8740320488976422e0 | 2.2882456112707374e0 |
| minus 2 - i | -0.8740320488976422e0 | 2.2882456112707374e0 |
| 3 + 4i | 0.5923591472464005e0 | 5.06449510224598e0 |
| minus 4 + 3i | -0.794155603863008e0 | 5.036796290982293e0 |
| half | 0.5e0 | 1.0e0 |
| e | 1.0e0 | 2.718281828459045e0 |
| pi times i | 0.0e0 | 3.296908309475615e0 |
| minus half pi | -1.0e0 | 1.5707963267948966e0 |

### question 9(?A, ?B)

| ?A | ?B |
| --- | --- |
| 0.0e0 | -1.3169578969248166e0 |

### arccosine(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| 1 | 0.0e0 | 0.0e0 |
| 2 | 0.0e0 | -1.3169578969248166e0 |
| i | 1.5707963267948966e0 | -0.8813735870195432e0 |
| minus 1 | 3.141592653589793e0 | 0.0e0 |
| minus i | 1.5707963267948966e0 | -0.8813735870195432e0 |
| 2 + i | 0.5073563032171444e0 | -1.4693517443681854e0 |
| minus 2 - i | 2.6342363503726487e0 | -1.4693517443681854e0 |
| 3 + 4i | 0.9368124611557198e0 | -2.305509031243477e0 |
| minus 4 + 3i | 2.488413180146376e0 | -2.2999140408792695e0 |
| half | 1.0471975511965979e0 | 0.0e0 |
| e | 0.0e0 | -1.6574544541530771e0 |
| pi times i | 1.5707963267948966e0 | -1.8622957433108482e0 |
| minus half pi | 3.141592653589793e0 | -1.0232274785475506e0 |

### confirmed(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| minus 1 | half | i |
| e | pi times i | minus 1 |

## Calls

### question 1(?A)

| ?A |
| --- |
| i |
| minus i |

### squareRoot(?B, minus 1)

| ?B |
| --- |
| i |
| minus i |

### times(?C, ?C, ?D)

| ?C | ?D |
| --- | --- |
| 1 | 1 |
| i | minus 1 |
| minus 1 | 1 |
| minus i | minus 1 |
| 2 + i | 3 + 4i |
| minus 2 - i | 3 + 4i |

### product(?E, ?F, ?G, ?H)

| ?E | ?F | ?G | ?H |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 0 |
| 1 | 2 | 2 | 0 |
| 1 | i | 0 | 1 |
| 1 | minus 1 | -1 | 0 |
| 1 | minus i | 0 | -1 |
| 1 | 2 + i | 2 | 1 |
| 1 | minus 2 - i | -2 | -1 |
| 1 | 3 + 4i | 3 | 4 |
| 1 | minus 4 + 3i | -4 | 3 |
| 2 | 1 | 2 | 0 |
| 2 | 2 | 4 | 0 |
| 2 | i | 0 | 2 |
| 2 | minus 1 | -2 | 0 |
| 2 | minus i | 0 | -2 |
| 2 | 2 + i | 4 | 2 |
| 2 | minus 2 - i | -4 | -2 |
| 2 | 3 + 4i | 6 | 8 |
| 2 | minus 4 + 3i | -8 | 6 |
| i | 1 | 0 | 1 |
| i | 2 | 0 | 2 |
| i | i | -1 | 0 |
| i | minus 1 | 0 | -1 |
| i | minus i | 1 | 0 |
| i | 2 + i | -1 | 2 |
| i | minus 2 - i | 1 | -2 |
| i | 3 + 4i | -4 | 3 |
| i | minus 4 + 3i | -3 | -4 |
| minus 1 | 1 | -1 | 0 |
| minus 1 | 2 | -2 | 0 |
| minus 1 | i | 0 | -1 |
| minus 1 | minus 1 | 1 | 0 |
| minus 1 | minus i | 0 | 1 |
| minus 1 | 2 + i | -2 | -1 |
| minus 1 | minus 2 - i | 2 | 1 |
| minus 1 | 3 + 4i | -3 | -4 |
| minus 1 | minus 4 + 3i | 4 | -3 |
| minus i | 1 | 0 | -1 |
| minus i | 2 | 0 | -2 |
| minus i | i | 1 | 0 |
| minus i | minus 1 | 0 | 1 |
| minus i | minus i | -1 | 0 |
| minus i | 2 + i | 1 | -2 |
| minus i | minus 2 - i | -1 | 2 |
| minus i | 3 + 4i | 4 | -3 |
| minus i | minus 4 + 3i | 3 | 4 |
| 2 + i | 1 | 2 | 1 |
| 2 + i | 2 | 4 | 2 |
| 2 + i | i | -1 | 2 |
| 2 + i | minus 1 | -2 | -1 |
| 2 + i | minus i | 1 | -2 |
| 2 + i | 2 + i | 3 | 4 |
| 2 + i | minus 2 - i | -3 | -4 |
| 2 + i | 3 + 4i | 2 | 11 |
| 2 + i | minus 4 + 3i | -11 | 2 |
| minus 2 - i | 1 | -2 | -1 |
| minus 2 - i | 2 | -4 | -2 |
| minus 2 - i | i | 1 | -2 |
| minus 2 - i | minus 1 | 2 | 1 |
| minus 2 - i | minus i | -1 | 2 |
| minus 2 - i | 2 + i | -3 | -4 |
| minus 2 - i | minus 2 - i | 3 | 4 |
| minus 2 - i | 3 + 4i | -2 | -11 |
| minus 2 - i | minus 4 + 3i | 11 | -2 |
| 3 + 4i | 1 | 3 | 4 |
| 3 + 4i | 2 | 6 | 8 |
| 3 + 4i | i | -4 | 3 |
| 3 + 4i | minus 1 | -3 | -4 |
| 3 + 4i | minus i | 4 | -3 |
| 3 + 4i | 2 + i | 2 | 11 |
| 3 + 4i | minus 2 - i | -2 | -11 |
| 3 + 4i | 3 + 4i | -7 | 24 |
| 3 + 4i | minus 4 + 3i | -24 | -7 |
| minus 4 + 3i | 1 | -4 | 3 |
| minus 4 + 3i | 2 | -8 | 6 |
| minus 4 + 3i | i | -3 | -4 |
| minus 4 + 3i | minus 1 | 4 | -3 |
| minus 4 + 3i | minus i | 3 | 4 |
| minus 4 + 3i | 2 + i | -11 | 2 |
| minus 4 + 3i | minus 2 - i | 11 | -2 |
| minus 4 + 3i | 3 + 4i | -24 | -7 |
| minus 4 + 3i | minus 4 + 3i | 7 | -24 |

### md:number(1)

Yes.

### md:number(0)

Yes.

### md:is(?I, md:native(`sub(mul(1, 1), mul(0, 0))`, \[1, 1, 0, 0\]))

| ?I |
| --- |
| 1 |

### md:eval(md:native(`sub(mul(1, 1), mul(0, 0))`, \[1, 1, 0, 0\]), ?J)

| ?J |
| --- |
| 1 |

### md:all\_native(\[1, 1, 0, 0\])

Yes.

### md:all\_native(\[0, 0\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:is(?K, md:native(`add(mul(1, 0), mul(0, 1))`, \[1, 0, 0, 1\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(1, 0), mul(0, 1))`, \[1, 0, 0, 1\]), ?L)

| ?L |
| --- |
| 0 |

### md:all\_native(\[1, 0, 0, 1\])

Yes.

### md:all\_native(\[0, 1\])

Yes.

### md:number(2)

Yes.

### md:is(?I, md:native(`sub(mul(1, 2), mul(0, 0))`, \[1, 2, 0, 0\]))

| ?I |
| --- |
| 2 |

### md:eval(md:native(`sub(mul(1, 2), mul(0, 0))`, \[1, 2, 0, 0\]), ?M)

| ?M |
| --- |
| 2 |

### md:all\_native(\[1, 2, 0, 0\])

Yes.

### md:is(?K, md:native(`add(mul(1, 0), mul(0, 2))`, \[1, 0, 0, 2\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(1, 0), mul(0, 2))`, \[1, 0, 0, 2\]), ?N)

| ?N |
| --- |
| 0 |

### md:all\_native(\[1, 0, 0, 2\])

Yes.

### md:all\_native(\[0, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(1, 0), mul(0, 1))`, \[1, 0, 0, 1\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(1, 0), mul(0, 1))`, \[1, 0, 0, 1\]), ?O)

| ?O |
| --- |
| 0 |

### md:is(?K, md:native(`add(mul(1, 1), mul(0, 0))`, \[1, 1, 0, 0\]))

| ?K |
| --- |
| 1 |

### md:eval(md:native(`add(mul(1, 1), mul(0, 0))`, \[1, 1, 0, 0\]), ?P)

| ?P |
| --- |
| 1 |

### md:number(-1)

Yes.

### md:is(?I, md:native(`sub(mul(1, -1), mul(0, 0))`, \[1, -1, 0, 0\]))

| ?I |
| --- |
| -1 |

### md:eval(md:native(`sub(mul(1, -1), mul(0, 0))`, \[1, -1, 0, 0\]), ?Q)

| ?Q |
| --- |
| -1 |

### md:all\_native(\[1, -1, 0, 0\])

Yes.

### md:is(?K, md:native(`add(mul(1, 0), mul(0, -1))`, \[1, 0, 0, -1\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(1, 0), mul(0, -1))`, \[1, 0, 0, -1\]), ?R)

| ?R |
| --- |
| 0 |

### md:all\_native(\[1, 0, 0, -1\])

Yes.

### md:all\_native(\[0, -1\])

Yes.

### md:is(?I, md:native(`sub(mul(1, 0), mul(0, -1))`, \[1, 0, 0, -1\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(1, 0), mul(0, -1))`, \[1, 0, 0, -1\]), ?S)

| ?S |
| --- |
| 0 |

### md:is(?K, md:native(`add(mul(1, -1), mul(0, 0))`, \[1, -1, 0, 0\]))

| ?K |
| --- |
| -1 |

### md:eval(md:native(`add(mul(1, -1), mul(0, 0))`, \[1, -1, 0, 0\]), ?T)

| ?T |
| --- |
| -1 |

### md:is(?I, md:native(`sub(mul(1, 2), mul(0, 1))`, \[1, 2, 0, 1\]))

| ?I |
| --- |
| 2 |

### md:eval(md:native(`sub(mul(1, 2), mul(0, 1))`, \[1, 2, 0, 1\]), ?U)

| ?U |
| --- |
| 2 |

### md:all\_native(\[1, 2, 0, 1\])

Yes.

### md:is(?K, md:native(`add(mul(1, 1), mul(0, 2))`, \[1, 1, 0, 2\]))

| ?K |
| --- |
| 1 |

### md:eval(md:native(`add(mul(1, 1), mul(0, 2))`, \[1, 1, 0, 2\]), ?V)

| ?V |
| --- |
| 1 |

### md:all\_native(\[1, 1, 0, 2\])

Yes.

### md:number(-2)

Yes.

### md:is(?I, md:native(`sub(mul(1, -2), mul(0, -1))`, \[1, -2, 0, -1\]))

| ?I |
| --- |
| -2 |

### md:eval(md:native(`sub(mul(1, -2), mul(0, -1))`, \[1, -2, 0, -1\]), ?W)

| ?W |
| --- |
| -2 |

### md:all\_native(\[1, -2, 0, -1\])

Yes.

### md:is(?K, md:native(`add(mul(1, -1), mul(0, -2))`, \[1, -1, 0, -2\]))

| ?K |
| --- |
| -1 |

### md:eval(md:native(`add(mul(1, -1), mul(0, -2))`, \[1, -1, 0, -2\]), ?X)

| ?X |
| --- |
| -1 |

### md:all\_native(\[1, -1, 0, -2\])

Yes.

### md:all\_native(\[0, -2\])

Yes.

### md:number(3)

Yes.

### md:number(4)

Yes.

### md:is(?I, md:native(`sub(mul(1, 3), mul(0, 4))`, \[1, 3, 0, 4\]))

| ?I |
| --- |
| 3 |

### md:eval(md:native(`sub(mul(1, 3), mul(0, 4))`, \[1, 3, 0, 4\]), ?Y)

| ?Y |
| --- |
| 3 |

### md:all\_native(\[1, 3, 0, 4\])

Yes.

### md:all\_native(\[0, 4\])

Yes.

### md:is(?K, md:native(`add(mul(1, 4), mul(0, 3))`, \[1, 4, 0, 3\]))

| ?K |
| --- |
| 4 |

### md:eval(md:native(`add(mul(1, 4), mul(0, 3))`, \[1, 4, 0, 3\]), ?Z)

| ?Z |
| --- |
| 4 |

### md:all\_native(\[1, 4, 0, 3\])

Yes.

### md:all\_native(\[0, 3\])

Yes.

### md:number(-4)

Yes.

### md:is(?I, md:native(`sub(mul(1, -4), mul(0, 3))`, \[1, -4, 0, 3\]))

| ?I |
| --- |
| -4 |

### md:eval(md:native(`sub(mul(1, -4), mul(0, 3))`, \[1, -4, 0, 3\]), ?A1)

| ?A1 |
| --- |
| -4 |

### md:all\_native(\[1, -4, 0, 3\])

Yes.

### md:is(?K, md:native(`add(mul(1, 3), mul(0, -4))`, \[1, 3, 0, -4\]))

| ?K |
| --- |
| 3 |

### md:eval(md:native(`add(mul(1, 3), mul(0, -4))`, \[1, 3, 0, -4\]), ?B1)

| ?B1 |
| --- |
| 3 |

### md:all\_native(\[1, 3, 0, -4\])

Yes.

### md:all\_native(\[0, -4\])

Yes.

### md:is(?I, md:native(`sub(mul(2, 1), mul(0, 0))`, \[2, 1, 0, 0\]))

| ?I |
| --- |
| 2 |

### md:eval(md:native(`sub(mul(2, 1), mul(0, 0))`, \[2, 1, 0, 0\]), ?C1)

| ?C1 |
| --- |
| 2 |

### md:all\_native(\[2, 1, 0, 0\])

Yes.

### md:is(?K, md:native(`add(mul(2, 0), mul(0, 1))`, \[2, 0, 0, 1\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(2, 0), mul(0, 1))`, \[2, 0, 0, 1\]), ?D1)

| ?D1 |
| --- |
| 0 |

### md:all\_native(\[2, 0, 0, 1\])

Yes.

### md:is(?I, md:native(`sub(mul(2, 2), mul(0, 0))`, \[2, 2, 0, 0\]))

| ?I |
| --- |
| 4 |

### md:eval(md:native(`sub(mul(2, 2), mul(0, 0))`, \[2, 2, 0, 0\]), ?E1)

| ?E1 |
| --- |
| 4 |

### md:all\_native(\[2, 2, 0, 0\])

Yes.

### md:is(?K, md:native(`add(mul(2, 0), mul(0, 2))`, \[2, 0, 0, 2\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(2, 0), mul(0, 2))`, \[2, 0, 0, 2\]), ?F1)

| ?F1 |
| --- |
| 0 |

### md:all\_native(\[2, 0, 0, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(2, 0), mul(0, 1))`, \[2, 0, 0, 1\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(2, 0), mul(0, 1))`, \[2, 0, 0, 1\]), ?G1)

| ?G1 |
| --- |
| 0 |

### md:is(?K, md:native(`add(mul(2, 1), mul(0, 0))`, \[2, 1, 0, 0\]))

| ?K |
| --- |
| 2 |

### md:eval(md:native(`add(mul(2, 1), mul(0, 0))`, \[2, 1, 0, 0\]), ?H1)

| ?H1 |
| --- |
| 2 |

### md:is(?I, md:native(`sub(mul(2, -1), mul(0, 0))`, \[2, -1, 0, 0\]))

| ?I |
| --- |
| -2 |

### md:eval(md:native(`sub(mul(2, -1), mul(0, 0))`, \[2, -1, 0, 0\]), ?I1)

| ?I1 |
| --- |
| -2 |

### md:all\_native(\[2, -1, 0, 0\])

Yes.

### md:is(?K, md:native(`add(mul(2, 0), mul(0, -1))`, \[2, 0, 0, -1\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(2, 0), mul(0, -1))`, \[2, 0, 0, -1\]), ?J1)

| ?J1 |
| --- |
| 0 |

### md:all\_native(\[2, 0, 0, -1\])

Yes.

### md:is(?I, md:native(`sub(mul(2, 0), mul(0, -1))`, \[2, 0, 0, -1\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(2, 0), mul(0, -1))`, \[2, 0, 0, -1\]), ?K1)

| ?K1 |
| --- |
| 0 |

### md:is(?K, md:native(`add(mul(2, -1), mul(0, 0))`, \[2, -1, 0, 0\]))

| ?K |
| --- |
| -2 |

### md:eval(md:native(`add(mul(2, -1), mul(0, 0))`, \[2, -1, 0, 0\]), ?L1)

| ?L1 |
| --- |
| -2 |

### md:is(?I, md:native(`sub(mul(2, 2), mul(0, 1))`, \[2, 2, 0, 1\]))

| ?I |
| --- |
| 4 |

### md:eval(md:native(`sub(mul(2, 2), mul(0, 1))`, \[2, 2, 0, 1\]), ?M1)

| ?M1 |
| --- |
| 4 |

### md:all\_native(\[2, 2, 0, 1\])

Yes.

### md:is(?K, md:native(`add(mul(2, 1), mul(0, 2))`, \[2, 1, 0, 2\]))

| ?K |
| --- |
| 2 |

### md:eval(md:native(`add(mul(2, 1), mul(0, 2))`, \[2, 1, 0, 2\]), ?N1)

| ?N1 |
| --- |
| 2 |

### md:all\_native(\[2, 1, 0, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(2, -2), mul(0, -1))`, \[2, -2, 0, -1\]))

| ?I |
| --- |
| -4 |

### md:eval(md:native(`sub(mul(2, -2), mul(0, -1))`, \[2, -2, 0, -1\]), ?O1)

| ?O1 |
| --- |
| -4 |

### md:all\_native(\[2, -2, 0, -1\])

Yes.

### md:is(?K, md:native(`add(mul(2, -1), mul(0, -2))`, \[2, -1, 0, -2\]))

| ?K |
| --- |
| -2 |

### md:eval(md:native(`add(mul(2, -1), mul(0, -2))`, \[2, -1, 0, -2\]), ?P1)

| ?P1 |
| --- |
| -2 |

### md:all\_native(\[2, -1, 0, -2\])

Yes.

### md:is(?I, md:native(`sub(mul(2, 3), mul(0, 4))`, \[2, 3, 0, 4\]))

| ?I |
| --- |
| 6 |

### md:eval(md:native(`sub(mul(2, 3), mul(0, 4))`, \[2, 3, 0, 4\]), ?Q1)

| ?Q1 |
| --- |
| 6 |

### md:all\_native(\[2, 3, 0, 4\])

Yes.

### md:is(?K, md:native(`add(mul(2, 4), mul(0, 3))`, \[2, 4, 0, 3\]))

| ?K |
| --- |
| 8 |

### md:eval(md:native(`add(mul(2, 4), mul(0, 3))`, \[2, 4, 0, 3\]), ?R1)

| ?R1 |
| --- |
| 8 |

### md:all\_native(\[2, 4, 0, 3\])

Yes.

### md:is(?I, md:native(`sub(mul(2, -4), mul(0, 3))`, \[2, -4, 0, 3\]))

| ?I |
| --- |
| -8 |

### md:eval(md:native(`sub(mul(2, -4), mul(0, 3))`, \[2, -4, 0, 3\]), ?S1)

| ?S1 |
| --- |
| -8 |

### md:all\_native(\[2, -4, 0, 3\])

Yes.

### md:is(?K, md:native(`add(mul(2, 3), mul(0, -4))`, \[2, 3, 0, -4\]))

| ?K |
| --- |
| 6 |

### md:eval(md:native(`add(mul(2, 3), mul(0, -4))`, \[2, 3, 0, -4\]), ?T1)

| ?T1 |
| --- |
| 6 |

### md:all\_native(\[2, 3, 0, -4\])

Yes.

### md:is(?I, md:native(`sub(mul(0, 1), mul(1, 0))`, \[0, 1, 1, 0\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(0, 1), mul(1, 0))`, \[0, 1, 1, 0\]), ?U1)

| ?U1 |
| --- |
| 0 |

### md:all\_native(\[0, 1, 1, 0\])

Yes.

### md:all\_native(\[1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(0, 0), mul(1, 1))`, \[0, 0, 1, 1\]))

| ?K |
| --- |
| 1 |

### md:eval(md:native(`add(mul(0, 0), mul(1, 1))`, \[0, 0, 1, 1\]), ?V1)

| ?V1 |
| --- |
| 1 |

### md:all\_native(\[0, 0, 1, 1\])

Yes.

### md:all\_native(\[1, 1\])

Yes.

### md:is(?I, md:native(`sub(mul(0, 2), mul(1, 0))`, \[0, 2, 1, 0\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(0, 2), mul(1, 0))`, \[0, 2, 1, 0\]), ?W1)

| ?W1 |
| --- |
| 0 |

### md:all\_native(\[0, 2, 1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(0, 0), mul(1, 2))`, \[0, 0, 1, 2\]))

| ?K |
| --- |
| 2 |

### md:eval(md:native(`add(mul(0, 0), mul(1, 2))`, \[0, 0, 1, 2\]), ?X1)

| ?X1 |
| --- |
| 2 |

### md:all\_native(\[0, 0, 1, 2\])

Yes.

### md:all\_native(\[1, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(0, 0), mul(1, 1))`, \[0, 0, 1, 1\]))

| ?I |
| --- |
| -1 |

### md:eval(md:native(`sub(mul(0, 0), mul(1, 1))`, \[0, 0, 1, 1\]), ?Y1)

| ?Y1 |
| --- |
| -1 |

### md:is(?K, md:native(`add(mul(0, 1), mul(1, 0))`, \[0, 1, 1, 0\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(0, 1), mul(1, 0))`, \[0, 1, 1, 0\]), ?Z1)

| ?Z1 |
| --- |
| 0 |

### md:is(?I, md:native(`sub(mul(0, -1), mul(1, 0))`, \[0, -1, 1, 0\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(0, -1), mul(1, 0))`, \[0, -1, 1, 0\]), ?A2)

| ?A2 |
| --- |
| 0 |

### md:all\_native(\[0, -1, 1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(0, 0), mul(1, -1))`, \[0, 0, 1, -1\]))

| ?K |
| --- |
| -1 |

### md:eval(md:native(`add(mul(0, 0), mul(1, -1))`, \[0, 0, 1, -1\]), ?B2)

| ?B2 |
| --- |
| -1 |

### md:all\_native(\[0, 0, 1, -1\])

Yes.

### md:all\_native(\[1, -1\])

Yes.

### md:is(?I, md:native(`sub(mul(0, 0), mul(1, -1))`, \[0, 0, 1, -1\]))

| ?I |
| --- |
| 1 |

### md:eval(md:native(`sub(mul(0, 0), mul(1, -1))`, \[0, 0, 1, -1\]), ?C2)

| ?C2 |
| --- |
| 1 |

### md:is(?K, md:native(`add(mul(0, -1), mul(1, 0))`, \[0, -1, 1, 0\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(0, -1), mul(1, 0))`, \[0, -1, 1, 0\]), ?D2)

| ?D2 |
| --- |
| 0 |

### md:is(?I, md:native(`sub(mul(0, 2), mul(1, 1))`, \[0, 2, 1, 1\]))

| ?I |
| --- |
| -1 |

### md:eval(md:native(`sub(mul(0, 2), mul(1, 1))`, \[0, 2, 1, 1\]), ?E2)

| ?E2 |
| --- |
| -1 |

### md:all\_native(\[0, 2, 1, 1\])

Yes.

### md:is(?K, md:native(`add(mul(0, 1), mul(1, 2))`, \[0, 1, 1, 2\]))

| ?K |
| --- |
| 2 |

### md:eval(md:native(`add(mul(0, 1), mul(1, 2))`, \[0, 1, 1, 2\]), ?F2)

| ?F2 |
| --- |
| 2 |

### md:all\_native(\[0, 1, 1, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(0, -2), mul(1, -1))`, \[0, -2, 1, -1\]))

| ?I |
| --- |
| 1 |

### md:eval(md:native(`sub(mul(0, -2), mul(1, -1))`, \[0, -2, 1, -1\]), ?G2)

| ?G2 |
| --- |
| 1 |

### md:all\_native(\[0, -2, 1, -1\])

Yes.

### md:is(?K, md:native(`add(mul(0, -1), mul(1, -2))`, \[0, -1, 1, -2\]))

| ?K |
| --- |
| -2 |

### md:eval(md:native(`add(mul(0, -1), mul(1, -2))`, \[0, -1, 1, -2\]), ?H2)

| ?H2 |
| --- |
| -2 |

### md:all\_native(\[0, -1, 1, -2\])

Yes.

### md:all\_native(\[1, -2\])

Yes.

### md:is(?I, md:native(`sub(mul(0, 3), mul(1, 4))`, \[0, 3, 1, 4\]))

| ?I |
| --- |
| -4 |

### md:eval(md:native(`sub(mul(0, 3), mul(1, 4))`, \[0, 3, 1, 4\]), ?I2)

| ?I2 |
| --- |
| -4 |

### md:all\_native(\[0, 3, 1, 4\])

Yes.

### md:all\_native(\[1, 4\])

Yes.

### md:is(?K, md:native(`add(mul(0, 4), mul(1, 3))`, \[0, 4, 1, 3\]))

| ?K |
| --- |
| 3 |

### md:eval(md:native(`add(mul(0, 4), mul(1, 3))`, \[0, 4, 1, 3\]), ?J2)

| ?J2 |
| --- |
| 3 |

### md:all\_native(\[0, 4, 1, 3\])

Yes.

### md:all\_native(\[1, 3\])

Yes.

### md:is(?I, md:native(`sub(mul(0, -4), mul(1, 3))`, \[0, -4, 1, 3\]))

| ?I |
| --- |
| -3 |

### md:eval(md:native(`sub(mul(0, -4), mul(1, 3))`, \[0, -4, 1, 3\]), ?K2)

| ?K2 |
| --- |
| -3 |

### md:all\_native(\[0, -4, 1, 3\])

Yes.

### md:is(?K, md:native(`add(mul(0, 3), mul(1, -4))`, \[0, 3, 1, -4\]))

| ?K |
| --- |
| -4 |

### md:eval(md:native(`add(mul(0, 3), mul(1, -4))`, \[0, 3, 1, -4\]), ?L2)

| ?L2 |
| --- |
| -4 |

### md:all\_native(\[0, 3, 1, -4\])

Yes.

### md:all\_native(\[1, -4\])

Yes.

### md:is(?I, md:native(`sub(mul(-1, 1), mul(0, 0))`, \[-1, 1, 0, 0\]))

| ?I |
| --- |
| -1 |

### md:eval(md:native(`sub(mul(-1, 1), mul(0, 0))`, \[-1, 1, 0, 0\]), ?M2)

| ?M2 |
| --- |
| -1 |

### md:all\_native(\[-1, 1, 0, 0\])

Yes.

### md:is(?K, md:native(`add(mul(-1, 0), mul(0, 1))`, \[-1, 0, 0, 1\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(-1, 0), mul(0, 1))`, \[-1, 0, 0, 1\]), ?N2)

| ?N2 |
| --- |
| 0 |

### md:all\_native(\[-1, 0, 0, 1\])

Yes.

### md:is(?I, md:native(`sub(mul(-1, 2), mul(0, 0))`, \[-1, 2, 0, 0\]))

| ?I |
| --- |
| -2 |

### md:eval(md:native(`sub(mul(-1, 2), mul(0, 0))`, \[-1, 2, 0, 0\]), ?O2)

| ?O2 |
| --- |
| -2 |

### md:all\_native(\[-1, 2, 0, 0\])

Yes.

### md:is(?K, md:native(`add(mul(-1, 0), mul(0, 2))`, \[-1, 0, 0, 2\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(-1, 0), mul(0, 2))`, \[-1, 0, 0, 2\]), ?P2)

| ?P2 |
| --- |
| 0 |

### md:all\_native(\[-1, 0, 0, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(-1, 0), mul(0, 1))`, \[-1, 0, 0, 1\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(-1, 0), mul(0, 1))`, \[-1, 0, 0, 1\]), ?Q2)

| ?Q2 |
| --- |
| 0 |

### md:is(?K, md:native(`add(mul(-1, 1), mul(0, 0))`, \[-1, 1, 0, 0\]))

| ?K |
| --- |
| -1 |

### md:eval(md:native(`add(mul(-1, 1), mul(0, 0))`, \[-1, 1, 0, 0\]), ?R2)

| ?R2 |
| --- |
| -1 |

### md:is(?I, md:native(`sub(mul(-1, -1), mul(0, 0))`, \[-1, -1, 0, 0\]))

| ?I |
| --- |
| 1 |

### md:eval(md:native(`sub(mul(-1, -1), mul(0, 0))`, \[-1, -1, 0, 0\]), ?S2)

| ?S2 |
| --- |
| 1 |

### md:all\_native(\[-1, -1, 0, 0\])

Yes.

### md:is(?K, md:native(`add(mul(-1, 0), mul(0, -1))`, \[-1, 0, 0, -1\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(-1, 0), mul(0, -1))`, \[-1, 0, 0, -1\]), ?T2)

| ?T2 |
| --- |
| 0 |

### md:all\_native(\[-1, 0, 0, -1\])

Yes.

### md:is(?I, md:native(`sub(mul(-1, 0), mul(0, -1))`, \[-1, 0, 0, -1\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(-1, 0), mul(0, -1))`, \[-1, 0, 0, -1\]), ?U2)

| ?U2 |
| --- |
| 0 |

### md:is(?K, md:native(`add(mul(-1, -1), mul(0, 0))`, \[-1, -1, 0, 0\]))

| ?K |
| --- |
| 1 |

### md:eval(md:native(`add(mul(-1, -1), mul(0, 0))`, \[-1, -1, 0, 0\]), ?V2)

| ?V2 |
| --- |
| 1 |

### md:is(?I, md:native(`sub(mul(-1, 2), mul(0, 1))`, \[-1, 2, 0, 1\]))

| ?I |
| --- |
| -2 |

### md:eval(md:native(`sub(mul(-1, 2), mul(0, 1))`, \[-1, 2, 0, 1\]), ?W2)

| ?W2 |
| --- |
| -2 |

### md:all\_native(\[-1, 2, 0, 1\])

Yes.

### md:is(?K, md:native(`add(mul(-1, 1), mul(0, 2))`, \[-1, 1, 0, 2\]))

| ?K |
| --- |
| -1 |

### md:eval(md:native(`add(mul(-1, 1), mul(0, 2))`, \[-1, 1, 0, 2\]), ?X2)

| ?X2 |
| --- |
| -1 |

### md:all\_native(\[-1, 1, 0, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(-1, -2), mul(0, -1))`, \[-1, -2, 0, -1\]))

| ?I |
| --- |
| 2 |

### md:eval(md:native(`sub(mul(-1, -2), mul(0, -1))`, \[-1, -2, 0, -1\]), ?Y2)

| ?Y2 |
| --- |
| 2 |

### md:all\_native(\[-1, -2, 0, -1\])

Yes.

### md:is(?K, md:native(`add(mul(-1, -1), mul(0, -2))`, \[-1, -1, 0, -2\]))

| ?K |
| --- |
| 1 |

### md:eval(md:native(`add(mul(-1, -1), mul(0, -2))`, \[-1, -1, 0, -2\]), ?Z2)

| ?Z2 |
| --- |
| 1 |

### md:all\_native(\[-1, -1, 0, -2\])

Yes.

### md:is(?I, md:native(`sub(mul(-1, 3), mul(0, 4))`, \[-1, 3, 0, 4\]))

| ?I |
| --- |
| -3 |

### md:eval(md:native(`sub(mul(-1, 3), mul(0, 4))`, \[-1, 3, 0, 4\]), ?A3)

| ?A3 |
| --- |
| -3 |

### md:all\_native(\[-1, 3, 0, 4\])

Yes.

### md:is(?K, md:native(`add(mul(-1, 4), mul(0, 3))`, \[-1, 4, 0, 3\]))

| ?K |
| --- |
| -4 |

### md:eval(md:native(`add(mul(-1, 4), mul(0, 3))`, \[-1, 4, 0, 3\]), ?B3)

| ?B3 |
| --- |
| -4 |

### md:all\_native(\[-1, 4, 0, 3\])

Yes.

### md:is(?I, md:native(`sub(mul(-1, -4), mul(0, 3))`, \[-1, -4, 0, 3\]))

| ?I |
| --- |
| 4 |

### md:eval(md:native(`sub(mul(-1, -4), mul(0, 3))`, \[-1, -4, 0, 3\]), ?C3)

| ?C3 |
| --- |
| 4 |

### md:all\_native(\[-1, -4, 0, 3\])

Yes.

### md:is(?K, md:native(`add(mul(-1, 3), mul(0, -4))`, \[-1, 3, 0, -4\]))

| ?K |
| --- |
| -3 |

### md:eval(md:native(`add(mul(-1, 3), mul(0, -4))`, \[-1, 3, 0, -4\]), ?D3)

| ?D3 |
| --- |
| -3 |

### md:all\_native(\[-1, 3, 0, -4\])

Yes.

### md:is(?I, md:native(`sub(mul(0, 1), mul(-1, 0))`, \[0, 1, -1, 0\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(0, 1), mul(-1, 0))`, \[0, 1, -1, 0\]), ?E3)

| ?E3 |
| --- |
| 0 |

### md:all\_native(\[0, 1, -1, 0\])

Yes.

### md:all\_native(\[-1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(0, 0), mul(-1, 1))`, \[0, 0, -1, 1\]))

| ?K |
| --- |
| -1 |

### md:eval(md:native(`add(mul(0, 0), mul(-1, 1))`, \[0, 0, -1, 1\]), ?F3)

| ?F3 |
| --- |
| -1 |

### md:all\_native(\[0, 0, -1, 1\])

Yes.

### md:all\_native(\[-1, 1\])

Yes.

### md:is(?I, md:native(`sub(mul(0, 2), mul(-1, 0))`, \[0, 2, -1, 0\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(0, 2), mul(-1, 0))`, \[0, 2, -1, 0\]), ?G3)

| ?G3 |
| --- |
| 0 |

### md:all\_native(\[0, 2, -1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(0, 0), mul(-1, 2))`, \[0, 0, -1, 2\]))

| ?K |
| --- |
| -2 |

### md:eval(md:native(`add(mul(0, 0), mul(-1, 2))`, \[0, 0, -1, 2\]), ?H3)

| ?H3 |
| --- |
| -2 |

### md:all\_native(\[0, 0, -1, 2\])

Yes.

### md:all\_native(\[-1, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(0, 0), mul(-1, 1))`, \[0, 0, -1, 1\]))

| ?I |
| --- |
| 1 |

### md:eval(md:native(`sub(mul(0, 0), mul(-1, 1))`, \[0, 0, -1, 1\]), ?I3)

| ?I3 |
| --- |
| 1 |

### md:is(?K, md:native(`add(mul(0, 1), mul(-1, 0))`, \[0, 1, -1, 0\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(0, 1), mul(-1, 0))`, \[0, 1, -1, 0\]), ?J3)

| ?J3 |
| --- |
| 0 |

### md:is(?I, md:native(`sub(mul(0, -1), mul(-1, 0))`, \[0, -1, -1, 0\]))

| ?I |
| --- |
| 0 |

### md:eval(md:native(`sub(mul(0, -1), mul(-1, 0))`, \[0, -1, -1, 0\]), ?K3)

| ?K3 |
| --- |
| 0 |

### md:all\_native(\[0, -1, -1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(0, 0), mul(-1, -1))`, \[0, 0, -1, -1\]))

| ?K |
| --- |
| 1 |

### md:eval(md:native(`add(mul(0, 0), mul(-1, -1))`, \[0, 0, -1, -1\]), ?L3)

| ?L3 |
| --- |
| 1 |

### md:all\_native(\[0, 0, -1, -1\])

Yes.

### md:all\_native(\[-1, -1\])

Yes.

### md:is(?I, md:native(`sub(mul(0, 0), mul(-1, -1))`, \[0, 0, -1, -1\]))

| ?I |
| --- |
| -1 |

### md:eval(md:native(`sub(mul(0, 0), mul(-1, -1))`, \[0, 0, -1, -1\]), ?M3)

| ?M3 |
| --- |
| -1 |

### md:is(?K, md:native(`add(mul(0, -1), mul(-1, 0))`, \[0, -1, -1, 0\]))

| ?K |
| --- |
| 0 |

### md:eval(md:native(`add(mul(0, -1), mul(-1, 0))`, \[0, -1, -1, 0\]), ?N3)

| ?N3 |
| --- |
| 0 |

### md:is(?I, md:native(`sub(mul(0, 2), mul(-1, 1))`, \[0, 2, -1, 1\]))

| ?I |
| --- |
| 1 |

### md:eval(md:native(`sub(mul(0, 2), mul(-1, 1))`, \[0, 2, -1, 1\]), ?O3)

| ?O3 |
| --- |
| 1 |

### md:all\_native(\[0, 2, -1, 1\])

Yes.

### md:is(?K, md:native(`add(mul(0, 1), mul(-1, 2))`, \[0, 1, -1, 2\]))

| ?K |
| --- |
| -2 |

### md:eval(md:native(`add(mul(0, 1), mul(-1, 2))`, \[0, 1, -1, 2\]), ?P3)

| ?P3 |
| --- |
| -2 |

### md:all\_native(\[0, 1, -1, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(0, -2), mul(-1, -1))`, \[0, -2, -1, -1\]))

| ?I |
| --- |
| -1 |

### md:eval(md:native(`sub(mul(0, -2), mul(-1, -1))`, \[0, -2, -1, -1\]), ?Q3)

| ?Q3 |
| --- |
| -1 |

### md:all\_native(\[0, -2, -1, -1\])

Yes.

### md:is(?K, md:native(`add(mul(0, -1), mul(-1, -2))`, \[0, -1, -1, -2\]))

| ?K |
| --- |
| 2 |

### md:eval(md:native(`add(mul(0, -1), mul(-1, -2))`, \[0, -1, -1, -2\]), ?R3)

| ?R3 |
| --- |
| 2 |

### md:all\_native(\[0, -1, -1, -2\])

Yes.

### md:all\_native(\[-1, -2\])

Yes.

### md:is(?I, md:native(`sub(mul(0, 3), mul(-1, 4))`, \[0, 3, -1, 4\]))

| ?I |
| --- |
| 4 |

### md:eval(md:native(`sub(mul(0, 3), mul(-1, 4))`, \[0, 3, -1, 4\]), ?S3)

| ?S3 |
| --- |
| 4 |

### md:all\_native(\[0, 3, -1, 4\])

Yes.

### md:all\_native(\[-1, 4\])

Yes.

### md:is(?K, md:native(`add(mul(0, 4), mul(-1, 3))`, \[0, 4, -1, 3\]))

| ?K |
| --- |
| -3 |

### md:eval(md:native(`add(mul(0, 4), mul(-1, 3))`, \[0, 4, -1, 3\]), ?T3)

| ?T3 |
| --- |
| -3 |

### md:all\_native(\[0, 4, -1, 3\])

Yes.

### md:all\_native(\[-1, 3\])

Yes.

### md:is(?I, md:native(`sub(mul(0, -4), mul(-1, 3))`, \[0, -4, -1, 3\]))

| ?I |
| --- |
| 3 |

### md:eval(md:native(`sub(mul(0, -4), mul(-1, 3))`, \[0, -4, -1, 3\]), ?U3)

| ?U3 |
| --- |
| 3 |

### md:all\_native(\[0, -4, -1, 3\])

Yes.

### md:is(?K, md:native(`add(mul(0, 3), mul(-1, -4))`, \[0, 3, -1, -4\]))

| ?K |
| --- |
| 4 |

### md:eval(md:native(`add(mul(0, 3), mul(-1, -4))`, \[0, 3, -1, -4\]), ?V3)

| ?V3 |
| --- |
| 4 |

### md:all\_native(\[0, 3, -1, -4\])

Yes.

### md:all\_native(\[-1, -4\])

Yes.

### md:is(?I, md:native(`sub(mul(2, 1), mul(1, 0))`, \[2, 1, 1, 0\]))

| ?I |
| --- |
| 2 |

### md:eval(md:native(`sub(mul(2, 1), mul(1, 0))`, \[2, 1, 1, 0\]), ?W3)

| ?W3 |
| --- |
| 2 |

### md:all\_native(\[2, 1, 1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(2, 0), mul(1, 1))`, \[2, 0, 1, 1\]))

| ?K |
| --- |
| 1 |

### md:eval(md:native(`add(mul(2, 0), mul(1, 1))`, \[2, 0, 1, 1\]), ?X3)

| ?X3 |
| --- |
| 1 |

### md:all\_native(\[2, 0, 1, 1\])

Yes.

### md:is(?I, md:native(`sub(mul(2, 2), mul(1, 0))`, \[2, 2, 1, 0\]))

| ?I |
| --- |
| 4 |

### md:eval(md:native(`sub(mul(2, 2), mul(1, 0))`, \[2, 2, 1, 0\]), ?Y3)

| ?Y3 |
| --- |
| 4 |

### md:all\_native(\[2, 2, 1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(2, 0), mul(1, 2))`, \[2, 0, 1, 2\]))

| ?K |
| --- |
| 2 |

### md:eval(md:native(`add(mul(2, 0), mul(1, 2))`, \[2, 0, 1, 2\]), ?Z3)

| ?Z3 |
| --- |
| 2 |

### md:all\_native(\[2, 0, 1, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(2, 0), mul(1, 1))`, \[2, 0, 1, 1\]))

| ?I |
| --- |
| -1 |

### md:eval(md:native(`sub(mul(2, 0), mul(1, 1))`, \[2, 0, 1, 1\]), ?A4)

| ?A4 |
| --- |
| -1 |

### md:is(?K, md:native(`add(mul(2, 1), mul(1, 0))`, \[2, 1, 1, 0\]))

| ?K |
| --- |
| 2 |

### md:eval(md:native(`add(mul(2, 1), mul(1, 0))`, \[2, 1, 1, 0\]), ?B4)

| ?B4 |
| --- |
| 2 |

### md:is(?I, md:native(`sub(mul(2, -1), mul(1, 0))`, \[2, -1, 1, 0\]))

| ?I |
| --- |
| -2 |

### md:eval(md:native(`sub(mul(2, -1), mul(1, 0))`, \[2, -1, 1, 0\]), ?C4)

| ?C4 |
| --- |
| -2 |

### md:all\_native(\[2, -1, 1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(2, 0), mul(1, -1))`, \[2, 0, 1, -1\]))

| ?K |
| --- |
| -1 |

### md:eval(md:native(`add(mul(2, 0), mul(1, -1))`, \[2, 0, 1, -1\]), ?D4)

| ?D4 |
| --- |
| -1 |

### md:all\_native(\[2, 0, 1, -1\])

Yes.

### md:is(?I, md:native(`sub(mul(2, 0), mul(1, -1))`, \[2, 0, 1, -1\]))

| ?I |
| --- |
| 1 |

### md:eval(md:native(`sub(mul(2, 0), mul(1, -1))`, \[2, 0, 1, -1\]), ?E4)

| ?E4 |
| --- |
| 1 |

### md:is(?K, md:native(`add(mul(2, -1), mul(1, 0))`, \[2, -1, 1, 0\]))

| ?K |
| --- |
| -2 |

### md:eval(md:native(`add(mul(2, -1), mul(1, 0))`, \[2, -1, 1, 0\]), ?F4)

| ?F4 |
| --- |
| -2 |

### md:is(?I, md:native(`sub(mul(2, 2), mul(1, 1))`, \[2, 2, 1, 1\]))

| ?I |
| --- |
| 3 |

### md:eval(md:native(`sub(mul(2, 2), mul(1, 1))`, \[2, 2, 1, 1\]), ?G4)

| ?G4 |
| --- |
| 3 |

### md:all\_native(\[2, 2, 1, 1\])

Yes.

### md:is(?K, md:native(`add(mul(2, 1), mul(1, 2))`, \[2, 1, 1, 2\]))

| ?K |
| --- |
| 4 |

### md:eval(md:native(`add(mul(2, 1), mul(1, 2))`, \[2, 1, 1, 2\]), ?H4)

| ?H4 |
| --- |
| 4 |

### md:all\_native(\[2, 1, 1, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(2, -2), mul(1, -1))`, \[2, -2, 1, -1\]))

| ?I |
| --- |
| -3 |

### md:eval(md:native(`sub(mul(2, -2), mul(1, -1))`, \[2, -2, 1, -1\]), ?I4)

| ?I4 |
| --- |
| -3 |

### md:all\_native(\[2, -2, 1, -1\])

Yes.

### md:is(?K, md:native(`add(mul(2, -1), mul(1, -2))`, \[2, -1, 1, -2\]))

| ?K |
| --- |
| -4 |

### md:eval(md:native(`add(mul(2, -1), mul(1, -2))`, \[2, -1, 1, -2\]), ?J4)

| ?J4 |
| --- |
| -4 |

### md:all\_native(\[2, -1, 1, -2\])

Yes.

### md:is(?I, md:native(`sub(mul(2, 3), mul(1, 4))`, \[2, 3, 1, 4\]))

| ?I |
| --- |
| 2 |

### md:eval(md:native(`sub(mul(2, 3), mul(1, 4))`, \[2, 3, 1, 4\]), ?K4)

| ?K4 |
| --- |
| 2 |

### md:all\_native(\[2, 3, 1, 4\])

Yes.

### md:is(?K, md:native(`add(mul(2, 4), mul(1, 3))`, \[2, 4, 1, 3\]))

| ?K |
| --- |
| 11 |

### md:eval(md:native(`add(mul(2, 4), mul(1, 3))`, \[2, 4, 1, 3\]), ?L4)

| ?L4 |
| --- |
| 11 |

### md:all\_native(\[2, 4, 1, 3\])

Yes.

### md:is(?I, md:native(`sub(mul(2, -4), mul(1, 3))`, \[2, -4, 1, 3\]))

| ?I |
| --- |
| -11 |

### md:eval(md:native(`sub(mul(2, -4), mul(1, 3))`, \[2, -4, 1, 3\]), ?M4)

| ?M4 |
| --- |
| -11 |

### md:all\_native(\[2, -4, 1, 3\])

Yes.

### md:is(?K, md:native(`add(mul(2, 3), mul(1, -4))`, \[2, 3, 1, -4\]))

| ?K |
| --- |
| 2 |

### md:eval(md:native(`add(mul(2, 3), mul(1, -4))`, \[2, 3, 1, -4\]), ?N4)

| ?N4 |
| --- |
| 2 |

### md:all\_native(\[2, 3, 1, -4\])

Yes.

### md:is(?I, md:native(`sub(mul(-2, 1), mul(-1, 0))`, \[-2, 1, -1, 0\]))

| ?I |
| --- |
| -2 |

### md:eval(md:native(`sub(mul(-2, 1), mul(-1, 0))`, \[-2, 1, -1, 0\]), ?O4)

| ?O4 |
| --- |
| -2 |

### md:all\_native(\[-2, 1, -1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(-2, 0), mul(-1, 1))`, \[-2, 0, -1, 1\]))

| ?K |
| --- |
| -1 |

### md:eval(md:native(`add(mul(-2, 0), mul(-1, 1))`, \[-2, 0, -1, 1\]), ?P4)

| ?P4 |
| --- |
| -1 |

### md:all\_native(\[-2, 0, -1, 1\])

Yes.

### md:is(?I, md:native(`sub(mul(-2, 2), mul(-1, 0))`, \[-2, 2, -1, 0\]))

| ?I |
| --- |
| -4 |

### md:eval(md:native(`sub(mul(-2, 2), mul(-1, 0))`, \[-2, 2, -1, 0\]), ?Q4)

| ?Q4 |
| --- |
| -4 |

### md:all\_native(\[-2, 2, -1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(-2, 0), mul(-1, 2))`, \[-2, 0, -1, 2\]))

| ?K |
| --- |
| -2 |

### md:eval(md:native(`add(mul(-2, 0), mul(-1, 2))`, \[-2, 0, -1, 2\]), ?R4)

| ?R4 |
| --- |
| -2 |

### md:all\_native(\[-2, 0, -1, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(-2, 0), mul(-1, 1))`, \[-2, 0, -1, 1\]))

| ?I |
| --- |
| 1 |

### md:eval(md:native(`sub(mul(-2, 0), mul(-1, 1))`, \[-2, 0, -1, 1\]), ?S4)

| ?S4 |
| --- |
| 1 |

### md:is(?K, md:native(`add(mul(-2, 1), mul(-1, 0))`, \[-2, 1, -1, 0\]))

| ?K |
| --- |
| -2 |

### md:eval(md:native(`add(mul(-2, 1), mul(-1, 0))`, \[-2, 1, -1, 0\]), ?T4)

| ?T4 |
| --- |
| -2 |

### md:is(?I, md:native(`sub(mul(-2, -1), mul(-1, 0))`, \[-2, -1, -1, 0\]))

| ?I |
| --- |
| 2 |

### md:eval(md:native(`sub(mul(-2, -1), mul(-1, 0))`, \[-2, -1, -1, 0\]), ?U4)

| ?U4 |
| --- |
| 2 |

### md:all\_native(\[-2, -1, -1, 0\])

Yes.

### md:is(?K, md:native(`add(mul(-2, 0), mul(-1, -1))`, \[-2, 0, -1, -1\]))

| ?K |
| --- |
| 1 |

### md:eval(md:native(`add(mul(-2, 0), mul(-1, -1))`, \[-2, 0, -1, -1\]), ?V4)

| ?V4 |
| --- |
| 1 |

### md:all\_native(\[-2, 0, -1, -1\])

Yes.

### md:is(?I, md:native(`sub(mul(-2, 0), mul(-1, -1))`, \[-2, 0, -1, -1\]))

| ?I |
| --- |
| -1 |

### md:eval(md:native(`sub(mul(-2, 0), mul(-1, -1))`, \[-2, 0, -1, -1\]), ?W4)

| ?W4 |
| --- |
| -1 |

### md:is(?K, md:native(`add(mul(-2, -1), mul(-1, 0))`, \[-2, -1, -1, 0\]))

| ?K |
| --- |
| 2 |

### md:eval(md:native(`add(mul(-2, -1), mul(-1, 0))`, \[-2, -1, -1, 0\]), ?X4)

| ?X4 |
| --- |
| 2 |

### md:is(?I, md:native(`sub(mul(-2, 2), mul(-1, 1))`, \[-2, 2, -1, 1\]))

| ?I |
| --- |
| -3 |

### md:eval(md:native(`sub(mul(-2, 2), mul(-1, 1))`, \[-2, 2, -1, 1\]), ?Y4)

| ?Y4 |
| --- |
| -3 |

### md:all\_native(\[-2, 2, -1, 1\])

Yes.

### md:is(?K, md:native(`add(mul(-2, 1), mul(-1, 2))`, \[-2, 1, -1, 2\]))

| ?K |
| --- |
| -4 |

### md:eval(md:native(`add(mul(-2, 1), mul(-1, 2))`, \[-2, 1, -1, 2\]), ?Z4)

| ?Z4 |
| --- |
| -4 |

### md:all\_native(\[-2, 1, -1, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(-2, -2), mul(-1, -1))`, \[-2, -2, -1, -1\]))

| ?I |
| --- |
| 3 |

### md:eval(md:native(`sub(mul(-2, -2), mul(-1, -1))`, \[-2, -2, -1, -1\]), ?A5)

| ?A5 |
| --- |
| 3 |

### md:all\_native(\[-2, -2, -1, -1\])

Yes.

### md:is(?K, md:native(`add(mul(-2, -1), mul(-1, -2))`, \[-2, -1, -1, -2\]))

| ?K |
| --- |
| 4 |

### md:eval(md:native(`add(mul(-2, -1), mul(-1, -2))`, \[-2, -1, -1, -2\]), ?B5)

| ?B5 |
| --- |
| 4 |

### md:all\_native(\[-2, -1, -1, -2\])

Yes.

### md:is(?I, md:native(`sub(mul(-2, 3), mul(-1, 4))`, \[-2, 3, -1, 4\]))

| ?I |
| --- |
| -2 |

### md:eval(md:native(`sub(mul(-2, 3), mul(-1, 4))`, \[-2, 3, -1, 4\]), ?C5)

| ?C5 |
| --- |
| -2 |

### md:all\_native(\[-2, 3, -1, 4\])

Yes.

### md:is(?K, md:native(`add(mul(-2, 4), mul(-1, 3))`, \[-2, 4, -1, 3\]))

| ?K |
| --- |
| -11 |

### md:eval(md:native(`add(mul(-2, 4), mul(-1, 3))`, \[-2, 4, -1, 3\]), ?D5)

| ?D5 |
| --- |
| -11 |

### md:all\_native(\[-2, 4, -1, 3\])

Yes.

### md:is(?I, md:native(`sub(mul(-2, -4), mul(-1, 3))`, \[-2, -4, -1, 3\]))

| ?I |
| --- |
| 11 |

### md:eval(md:native(`sub(mul(-2, -4), mul(-1, 3))`, \[-2, -4, -1, 3\]), ?E5)

| ?E5 |
| --- |
| 11 |

### md:all\_native(\[-2, -4, -1, 3\])

Yes.

### md:is(?K, md:native(`add(mul(-2, 3), mul(-1, -4))`, \[-2, 3, -1, -4\]))

| ?K |
| --- |
| -2 |

### md:eval(md:native(`add(mul(-2, 3), mul(-1, -4))`, \[-2, 3, -1, -4\]), ?F5)

| ?F5 |
| --- |
| -2 |

### md:all\_native(\[-2, 3, -1, -4\])

Yes.

### md:is(?I, md:native(`sub(mul(3, 1), mul(4, 0))`, \[3, 1, 4, 0\]))

| ?I |
| --- |
| 3 |

### md:eval(md:native(`sub(mul(3, 1), mul(4, 0))`, \[3, 1, 4, 0\]), ?G5)

| ?G5 |
| --- |
| 3 |

### md:all\_native(\[3, 1, 4, 0\])

Yes.

### md:all\_native(\[4, 0\])

Yes.

### md:is(?K, md:native(`add(mul(3, 0), mul(4, 1))`, \[3, 0, 4, 1\]))

| ?K |
| --- |
| 4 |

### md:eval(md:native(`add(mul(3, 0), mul(4, 1))`, \[3, 0, 4, 1\]), ?H5)

| ?H5 |
| --- |
| 4 |

### md:all\_native(\[3, 0, 4, 1\])

Yes.

### md:all\_native(\[4, 1\])

Yes.

### md:is(?I, md:native(`sub(mul(3, 2), mul(4, 0))`, \[3, 2, 4, 0\]))

| ?I |
| --- |
| 6 |

### md:eval(md:native(`sub(mul(3, 2), mul(4, 0))`, \[3, 2, 4, 0\]), ?I5)

| ?I5 |
| --- |
| 6 |

### md:all\_native(\[3, 2, 4, 0\])

Yes.

### md:is(?K, md:native(`add(mul(3, 0), mul(4, 2))`, \[3, 0, 4, 2\]))

| ?K |
| --- |
| 8 |

### md:eval(md:native(`add(mul(3, 0), mul(4, 2))`, \[3, 0, 4, 2\]), ?J5)

| ?J5 |
| --- |
| 8 |

### md:all\_native(\[3, 0, 4, 2\])

Yes.

### md:all\_native(\[4, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(3, 0), mul(4, 1))`, \[3, 0, 4, 1\]))

| ?I |
| --- |
| -4 |

### md:eval(md:native(`sub(mul(3, 0), mul(4, 1))`, \[3, 0, 4, 1\]), ?K5)

| ?K5 |
| --- |
| -4 |

### md:is(?K, md:native(`add(mul(3, 1), mul(4, 0))`, \[3, 1, 4, 0\]))

| ?K |
| --- |
| 3 |

### md:eval(md:native(`add(mul(3, 1), mul(4, 0))`, \[3, 1, 4, 0\]), ?L5)

| ?L5 |
| --- |
| 3 |

### md:is(?I, md:native(`sub(mul(3, -1), mul(4, 0))`, \[3, -1, 4, 0\]))

| ?I |
| --- |
| -3 |

### md:eval(md:native(`sub(mul(3, -1), mul(4, 0))`, \[3, -1, 4, 0\]), ?M5)

| ?M5 |
| --- |
| -3 |

### md:all\_native(\[3, -1, 4, 0\])

Yes.

### md:is(?K, md:native(`add(mul(3, 0), mul(4, -1))`, \[3, 0, 4, -1\]))

| ?K |
| --- |
| -4 |

### md:eval(md:native(`add(mul(3, 0), mul(4, -1))`, \[3, 0, 4, -1\]), ?N5)

| ?N5 |
| --- |
| -4 |

### md:all\_native(\[3, 0, 4, -1\])

Yes.

### md:all\_native(\[4, -1\])

Yes.

### md:is(?I, md:native(`sub(mul(3, 0), mul(4, -1))`, \[3, 0, 4, -1\]))

| ?I |
| --- |
| 4 |

### md:eval(md:native(`sub(mul(3, 0), mul(4, -1))`, \[3, 0, 4, -1\]), ?O5)

| ?O5 |
| --- |
| 4 |

### md:is(?K, md:native(`add(mul(3, -1), mul(4, 0))`, \[3, -1, 4, 0\]))

| ?K |
| --- |
| -3 |

### md:eval(md:native(`add(mul(3, -1), mul(4, 0))`, \[3, -1, 4, 0\]), ?P5)

| ?P5 |
| --- |
| -3 |

### md:is(?I, md:native(`sub(mul(3, 2), mul(4, 1))`, \[3, 2, 4, 1\]))

| ?I |
| --- |
| 2 |

### md:eval(md:native(`sub(mul(3, 2), mul(4, 1))`, \[3, 2, 4, 1\]), ?Q5)

| ?Q5 |
| --- |
| 2 |

### md:all\_native(\[3, 2, 4, 1\])

Yes.

### md:is(?K, md:native(`add(mul(3, 1), mul(4, 2))`, \[3, 1, 4, 2\]))

| ?K |
| --- |
| 11 |

### md:eval(md:native(`add(mul(3, 1), mul(4, 2))`, \[3, 1, 4, 2\]), ?R5)

| ?R5 |
| --- |
| 11 |

### md:all\_native(\[3, 1, 4, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(3, -2), mul(4, -1))`, \[3, -2, 4, -1\]))

| ?I |
| --- |
| -2 |

### md:eval(md:native(`sub(mul(3, -2), mul(4, -1))`, \[3, -2, 4, -1\]), ?S5)

| ?S5 |
| --- |
| -2 |

### md:all\_native(\[3, -2, 4, -1\])

Yes.

### md:is(?K, md:native(`add(mul(3, -1), mul(4, -2))`, \[3, -1, 4, -2\]))

| ?K |
| --- |
| -11 |

### md:eval(md:native(`add(mul(3, -1), mul(4, -2))`, \[3, -1, 4, -2\]), ?T5)

| ?T5 |
| --- |
| -11 |

### md:all\_native(\[3, -1, 4, -2\])

Yes.

### md:all\_native(\[4, -2\])

Yes.

### md:is(?I, md:native(`sub(mul(3, 3), mul(4, 4))`, \[3, 3, 4, 4\]))

| ?I |
| --- |
| -7 |

### md:eval(md:native(`sub(mul(3, 3), mul(4, 4))`, \[3, 3, 4, 4\]), ?U5)

| ?U5 |
| --- |
| -7 |

### md:all\_native(\[3, 3, 4, 4\])

Yes.

### md:all\_native(\[4, 4\])

Yes.

### md:is(?K, md:native(`add(mul(3, 4), mul(4, 3))`, \[3, 4, 4, 3\]))

| ?K |
| --- |
| 24 |

### md:eval(md:native(`add(mul(3, 4), mul(4, 3))`, \[3, 4, 4, 3\]), ?V5)

| ?V5 |
| --- |
| 24 |

### md:all\_native(\[3, 4, 4, 3\])

Yes.

### md:all\_native(\[4, 3\])

Yes.

### md:is(?I, md:native(`sub(mul(3, -4), mul(4, 3))`, \[3, -4, 4, 3\]))

| ?I |
| --- |
| -24 |

### md:eval(md:native(`sub(mul(3, -4), mul(4, 3))`, \[3, -4, 4, 3\]), ?W5)

| ?W5 |
| --- |
| -24 |

### md:all\_native(\[3, -4, 4, 3\])

Yes.

### md:is(?K, md:native(`add(mul(3, 3), mul(4, -4))`, \[3, 3, 4, -4\]))

| ?K |
| --- |
| -7 |

### md:eval(md:native(`add(mul(3, 3), mul(4, -4))`, \[3, 3, 4, -4\]), ?X5)

| ?X5 |
| --- |
| -7 |

### md:all\_native(\[3, 3, 4, -4\])

Yes.

### md:all\_native(\[4, -4\])

Yes.

### md:is(?I, md:native(`sub(mul(-4, 1), mul(3, 0))`, \[-4, 1, 3, 0\]))

| ?I |
| --- |
| -4 |

### md:eval(md:native(`sub(mul(-4, 1), mul(3, 0))`, \[-4, 1, 3, 0\]), ?Y5)

| ?Y5 |
| --- |
| -4 |

### md:all\_native(\[-4, 1, 3, 0\])

Yes.

### md:all\_native(\[3, 0\])

Yes.

### md:is(?K, md:native(`add(mul(-4, 0), mul(3, 1))`, \[-4, 0, 3, 1\]))

| ?K |
| --- |
| 3 |

### md:eval(md:native(`add(mul(-4, 0), mul(3, 1))`, \[-4, 0, 3, 1\]), ?Z5)

| ?Z5 |
| --- |
| 3 |

### md:all\_native(\[-4, 0, 3, 1\])

Yes.

### md:all\_native(\[3, 1\])

Yes.

### md:is(?I, md:native(`sub(mul(-4, 2), mul(3, 0))`, \[-4, 2, 3, 0\]))

| ?I |
| --- |
| -8 |

### md:eval(md:native(`sub(mul(-4, 2), mul(3, 0))`, \[-4, 2, 3, 0\]), ?A6)

| ?A6 |
| --- |
| -8 |

### md:all\_native(\[-4, 2, 3, 0\])

Yes.

### md:is(?K, md:native(`add(mul(-4, 0), mul(3, 2))`, \[-4, 0, 3, 2\]))

| ?K |
| --- |
| 6 |

### md:eval(md:native(`add(mul(-4, 0), mul(3, 2))`, \[-4, 0, 3, 2\]), ?B6)

| ?B6 |
| --- |
| 6 |

### md:all\_native(\[-4, 0, 3, 2\])

Yes.

### md:all\_native(\[3, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(-4, 0), mul(3, 1))`, \[-4, 0, 3, 1\]))

| ?I |
| --- |
| -3 |

### md:eval(md:native(`sub(mul(-4, 0), mul(3, 1))`, \[-4, 0, 3, 1\]), ?C6)

| ?C6 |
| --- |
| -3 |

### md:is(?K, md:native(`add(mul(-4, 1), mul(3, 0))`, \[-4, 1, 3, 0\]))

| ?K |
| --- |
| -4 |

### md:eval(md:native(`add(mul(-4, 1), mul(3, 0))`, \[-4, 1, 3, 0\]), ?D6)

| ?D6 |
| --- |
| -4 |

### md:is(?I, md:native(`sub(mul(-4, -1), mul(3, 0))`, \[-4, -1, 3, 0\]))

| ?I |
| --- |
| 4 |

### md:eval(md:native(`sub(mul(-4, -1), mul(3, 0))`, \[-4, -1, 3, 0\]), ?E6)

| ?E6 |
| --- |
| 4 |

### md:all\_native(\[-4, -1, 3, 0\])

Yes.

### md:is(?K, md:native(`add(mul(-4, 0), mul(3, -1))`, \[-4, 0, 3, -1\]))

| ?K |
| --- |
| -3 |

### md:eval(md:native(`add(mul(-4, 0), mul(3, -1))`, \[-4, 0, 3, -1\]), ?F6)

| ?F6 |
| --- |
| -3 |

### md:all\_native(\[-4, 0, 3, -1\])

Yes.

### md:all\_native(\[3, -1\])

Yes.

### md:is(?I, md:native(`sub(mul(-4, 0), mul(3, -1))`, \[-4, 0, 3, -1\]))

| ?I |
| --- |
| 3 |

### md:eval(md:native(`sub(mul(-4, 0), mul(3, -1))`, \[-4, 0, 3, -1\]), ?G6)

| ?G6 |
| --- |
| 3 |

### md:is(?K, md:native(`add(mul(-4, -1), mul(3, 0))`, \[-4, -1, 3, 0\]))

| ?K |
| --- |
| 4 |

### md:eval(md:native(`add(mul(-4, -1), mul(3, 0))`, \[-4, -1, 3, 0\]), ?H6)

| ?H6 |
| --- |
| 4 |

### md:is(?I, md:native(`sub(mul(-4, 2), mul(3, 1))`, \[-4, 2, 3, 1\]))

| ?I |
| --- |
| -11 |

### md:eval(md:native(`sub(mul(-4, 2), mul(3, 1))`, \[-4, 2, 3, 1\]), ?I6)

| ?I6 |
| --- |
| -11 |

### md:all\_native(\[-4, 2, 3, 1\])

Yes.

### md:is(?K, md:native(`add(mul(-4, 1), mul(3, 2))`, \[-4, 1, 3, 2\]))

| ?K |
| --- |
| 2 |

### md:eval(md:native(`add(mul(-4, 1), mul(3, 2))`, \[-4, 1, 3, 2\]), ?J6)

| ?J6 |
| --- |
| 2 |

### md:all\_native(\[-4, 1, 3, 2\])

Yes.

### md:is(?I, md:native(`sub(mul(-4, -2), mul(3, -1))`, \[-4, -2, 3, -1\]))

| ?I |
| --- |
| 11 |

### md:eval(md:native(`sub(mul(-4, -2), mul(3, -1))`, \[-4, -2, 3, -1\]), ?K6)

| ?K6 |
| --- |
| 11 |

### md:all\_native(\[-4, -2, 3, -1\])

Yes.

### md:is(?K, md:native(`add(mul(-4, -1), mul(3, -2))`, \[-4, -1, 3, -2\]))

| ?K |
| --- |
| -2 |

### md:eval(md:native(`add(mul(-4, -1), mul(3, -2))`, \[-4, -1, 3, -2\]), ?L6)

| ?L6 |
| --- |
| -2 |

### md:all\_native(\[-4, -1, 3, -2\])

Yes.

### md:all\_native(\[3, -2\])

Yes.

### md:is(?I, md:native(`sub(mul(-4, 3), mul(3, 4))`, \[-4, 3, 3, 4\]))

| ?I |
| --- |
| -24 |

### md:eval(md:native(`sub(mul(-4, 3), mul(3, 4))`, \[-4, 3, 3, 4\]), ?M6)

| ?M6 |
| --- |
| -24 |

### md:all\_native(\[-4, 3, 3, 4\])

Yes.

### md:all\_native(\[3, 4\])

Yes.

### md:is(?K, md:native(`add(mul(-4, 4), mul(3, 3))`, \[-4, 4, 3, 3\]))

| ?K |
| --- |
| -7 |

### md:eval(md:native(`add(mul(-4, 4), mul(3, 3))`, \[-4, 4, 3, 3\]), ?N6)

| ?N6 |
| --- |
| -7 |

### md:all\_native(\[-4, 4, 3, 3\])

Yes.

### md:all\_native(\[3, 3\])

Yes.

### md:is(?I, md:native(`sub(mul(-4, -4), mul(3, 3))`, \[-4, -4, 3, 3\]))

| ?I |
| --- |
| 7 |

### md:eval(md:native(`sub(mul(-4, -4), mul(3, 3))`, \[-4, -4, 3, 3\]), ?O6)

| ?O6 |
| --- |
| 7 |

### md:all\_native(\[-4, -4, 3, 3\])

Yes.

### md:is(?K, md:native(`add(mul(-4, 3), mul(3, -4))`, \[-4, 3, 3, -4\]))

| ?K |
| --- |
| -24 |

### md:eval(md:native(`add(mul(-4, 3), mul(3, -4))`, \[-4, 3, 3, -4\]), ?P6)

| ?P6 |
| --- |
| -24 |

### md:all\_native(\[-4, 3, 3, -4\])

Yes.

### md:all\_native(\[3, -4\])

Yes.

### question 2(?Q6)

| ?Q6 |
| --- |
| 2 + i |
| minus 2 - i |

### squareRoot(?R6, 3 + 4i)

| ?R6 |
| --- |
| 2 + i |
| minus 2 - i |

### question 3(?S6, ?T6)

| ?S6 | ?T6 |
| --- | --- |
| 1 | i |
| i | minus 1 |
| minus 1 | minus i |
| minus i | 1 |
| 3 + 4i | minus 4 + 3i |

### times(i, ?U6, ?V6)

| ?U6 | ?V6 |
| --- | --- |
| 1 | i |
| i | minus 1 |
| minus 1 | minus i |
| minus i | 1 |
| 3 + 4i | minus 4 + 3i |

### question 4(?W6, ?X6)

| ?W6 | ?X6 |
| --- | --- |
| 6.123233995736766e-17 | 1.0e0 |

### power(minus 1, half, ?Y6, ?Z6)

| ?Y6 | ?Z6 |
| --- | --- |
| 6.123233995736766e-17 | 1.0e0 |

### polar(?A7, ?B7, ?C7)

| ?A7 | ?B7 | ?C7 |
| --- | --- | --- |
| 1 | 1.0e0 | 0.0e0 |
| 2 | 2.0e0 | 0.0e0 |
| i | 1.0e0 | 1.5707963267948966e0 |
| minus 1 | 1.0e0 | 3.141592653589793e0 |
| minus i | 1.0e0 | -1.5707963267948966e0 |
| 2 + i | 2.23606797749979e0 | 0.4636476090008061e0 |
| minus 2 - i | 2.23606797749979e0 | -2.677945044588987e0 |
| 3 + 4i | 5.0e0 | 0.9272952180016122e0 |
| minus 4 + 3i | 5.0e0 | 2.498091544796509e0 |
| half | 0.5e0 | 0.0e0 |
| e | 2.718281828459045e0 | 0.0e0 |
| pi times i | 3.141592653589793e0 | 1.5707963267948966e0 |
| minus half pi | 1.5707963267948966e0 | 3.141592653589793e0 |

### number(?D7, ?E7, ?F7)

| ?D7 | ?E7 | ?F7 |
| --- | --- | --- |
| 1 | 1 | 0 |
| 2 | 2 | 0 |
| i | 0 | 1 |
| minus 1 | -1 | 0 |
| minus i | 0 | -1 |
| 2 + i | 2 | 1 |
| minus 2 - i | -2 | -1 |
| 3 + 4i | 3 | 4 |
| minus 4 + 3i | -4 | 3 |
| half | 0.5 | 0 |
| e | 2.718281828459045 | 0 |
| pi times i | 0 | 3.141592653589793 |
| minus half pi | -1.5707963267948966 | 0 |

### md:number(1.0e0)

Yes.

### md:number(0.0e0)

Yes.

### md:is(?G7, `mul(pow(1.0, 1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?H7)

| ?H7 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 1)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?I7)

| ?I7 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(1.0, 1)`, ?J7)

| ?J7 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1.0e0, 1\], ?K7)

| ?K7 |
| --- |
| \[1.0e0, 1\] |

### md:apply(pow, \[1.0e0, 1\], ?L7)

| ?L7 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, 1\], \[?M7, ?N7\])

| ?M7 | ?N7 |
| --- | --- |
| 1.0e0 | 1.0e0 |

### md:floats(\[1\], \[?O7\])

| ?O7 |
| --- |
| 1.0e0 |

### md:float(1, ?P7)

| ?P7 |
| --- |
| 1.0e0 |

### md:floats("\[\]", "\[\]")

Yes.

### md:eval(md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\]), ?Q7)

| ?Q7 |
| --- |
| 1.0e0 |

### md:all\_native(\[0, 0.0e0\])

Yes.

### md:apply(mul, \[1.0e0, 1.0e0\], ?R7)

| ?R7 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, 1.0e0\], \[?S7, ?T7\])

| ?S7 | ?T7 |
| --- | --- |
| 1.0e0 | 1.0e0 |

### md:floats(\[1.0e0\], \[?U7\])

| ?U7 |
| --- |
| 1.0e0 |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(1, 0.0), [1, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(1, 0.0), [1, 0.0]))`, ?W7)

| ?W7 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(1, 0.0)`, \[1, 0.0e0\])\], ?X7)

| ?X7 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:eval(`mul(0, log(1.0))`, ?Y7)

| ?Y7 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0, `log(1.0)`\], ?Z7)

| ?Z7 |
| --- |
| \[0, 0.0e0\] |

### md:eval(`log(1.0)`, ?A8)

| ?A8 |
| --- |
| 0.0e0 |

### md:eval\_args(\[1.0e0\], ?B8)

| ?B8 |
| --- |
| \[1.0e0\] |

### md:apply(log, \[1.0e0\], ?C8)

| ?C8 |
| --- |
| 0.0e0 |

### md:apply(mul, \[0, 0.0e0\], ?D8)

| ?D8 |
| --- |
| 0.0e0 |

### md:floats(\[0, 0.0e0\], \[?E8, ?F8\])

| ?E8 | ?F8 |
| --- | --- |
| 0.0e0 | 0.0e0 |

### md:float(0, ?G8)

| ?G8 |
| --- |
| 0.0e0 |

### md:floats(\[0.0e0\], \[?H8\])

| ?H8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(1, 0.0)`, \[1, 0.0e0\]), ?I8)

| ?I8 |
| --- |
| 0.0e0 |

### md:all\_native(\[1, 0.0e0\])

Yes.

### md:apply(add, \[0.0e0, 0.0e0\], ?J8)

| ?J8 |
| --- |
| 0.0e0 |

### md:floats(\[0.0e0, 0.0e0\], \[?K8, ?L8\])

| ?K8 | ?L8 |
| --- | --- |
| 0.0e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(1.0, cos(0.0))`, \[1.0e0, 0.0e0\]))

| ?M8 |
| --- |
| 1.0e0 |

### md:eval(md:native(`mul(1.0, cos(0.0))`, \[1.0e0, 0.0e0\]), ?N8)

| ?N8 |
| --- |
| 1.0e0 |

### md:all\_native(\[1.0e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(0.0))`, \[1.0e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(1.0, sin(0.0))`, \[1.0e0, 0.0e0\]), ?P8)

| ?P8 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?Q8)

| ?Q8 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 2)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?R8)

| ?R8 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(1.0, 2)`, ?S8)

| ?S8 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1.0e0, 2\], ?T8)

| ?T8 |
| --- |
| \[1.0e0, 2\] |

### md:apply(pow, \[1.0e0, 2\], ?U8)

| ?U8 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, 2\], \[?V8, ?W8\])

| ?V8 | ?W8 |
| --- | --- |
| 1.0e0 | 2.0e0 |

### md:floats(\[2\], \[?X8\])

| ?X8 |
| --- |
| 2.0e0 |

### md:float(2, ?Y8)

| ?Y8 |
| --- |
| 2.0e0 |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(2, 0.0), [2, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(2, 0.0), [2, 0.0]))`, ?Z8)

| ?Z8 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(2, 0.0)`, \[2, 0.0e0\])\], ?A9)

| ?A9 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:eval(md:native(`mul(2, 0.0)`, \[2, 0.0e0\]), ?B9)

| ?B9 |
| --- |
| 0.0e0 |

### md:all\_native(\[2, 0.0e0\])

Yes.

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`, ?C9)

| ?C9 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(1, 0.0)))`, \[1, 0.0e0\])\], ?D9)

| ?D9 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(1.0, 0)`, ?E9)

| ?E9 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1.0e0, 0\], ?F9)

| ?F9 |
| --- |
| \[1.0e0, 0\] |

### md:apply(pow, \[1.0e0, 0\], ?G9)

| ?G9 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, 0\], \[?H9, ?I9\])

| ?H9 | ?I9 |
| --- | --- |
| 1.0e0 | 0.0e0 |

### md:floats(\[0\], \[?J9\])

| ?J9 |
| --- |
| 0.0e0 |

### md:eval(md:native(`exp(sub(0, mul(1, 0.0)))`, \[1, 0.0e0\]), ?K9)

| ?K9 |
| --- |
| 1.0e0 |

### md:is(?V7, `add(mul(1, log(1.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(1, log(1.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?L9)

| ?L9 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(1, log(1.0))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?M9)

| ?M9 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:eval(`mul(1, log(1.0))`, ?N9)

| ?N9 |
| --- |
| 0.0e0 |

### md:eval\_args(\[1, `log(1.0)`\], ?O9)

| ?O9 |
| --- |
| \[1, 0.0e0\] |

### md:apply(mul, \[1, 0.0e0\], ?P9)

| ?P9 |
| --- |
| 0.0e0 |

### md:floats(\[1, 0.0e0\], \[?Q9, ?R9\])

| ?Q9 | ?R9 |
| --- | --- |
| 1.0e0 | 0.0e0 |

### md:eval(md:native(`mul(0, 0.0)`, \[0, 0.0e0\]), ?S9)

| ?S9 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(1.0, -1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, -1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?T9)

| ?T9 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, -1)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?U9)

| ?U9 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(1.0, -1)`, ?V9)

| ?V9 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1.0e0, -1\], ?W9)

| ?W9 |
| --- |
| \[1.0e0, -1\] |

### md:apply(pow, \[1.0e0, -1\], ?X9)

| ?X9 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, -1\], \[?Y9, ?Z9\])

| ?Y9 | ?Z9 |
| --- | --- |
| 1.0e0 | -1.0e0 |

### md:floats(\[-1\], \[?A10\])

| ?A10 |
| --- |
| -1.0e0 |

### md:float(-1, ?B10)

| ?B10 |
| --- |
| -1.0e0 |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(-1, 0.0), [-1, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(-1, 0.0), [-1, 0.0]))`, ?C10)

| ?C10 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(-1, 0.0)`, \[-1, 0.0e0\])\], ?D10)

| ?D10 |
| --- |
| \[0.0e0, -0.0e0\] |

### md:eval(md:native(`mul(-1, 0.0)`, \[-1, 0.0e0\]), ?E10)

| ?E10 |
| --- |
| -0.0e0 |

### md:all\_native(\[-1, 0.0e0\])

Yes.

### md:apply(add, \[0.0e0, -0.0e0\], ?F10)

| ?F10 |
| --- |
| 0.0e0 |

### md:floats(\[0.0e0, -0.0e0\], \[?G10, ?H10\])

| ?G10 | ?H10 |
| --- | --- |
| 0.0e0 | -0.0e0 |

### md:floats(\[-0.0e0\], \[?I10\])

| ?I10 |
| --- |
| -0.0e0 |

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`, ?J10)

| ?J10 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(-1, 0.0)))`, \[-1, 0.0e0\])\], ?K10)

| ?K10 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(md:native(`exp(sub(0, mul(-1, 0.0)))`, \[-1, 0.0e0\]), ?L10)

| ?L10 |
| --- |
| 1.0e0 |

### md:is(?V7, `add(mul(-1, log(1.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(-1, log(1.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?M10)

| ?M10 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(-1, log(1.0))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?N10)

| ?N10 |
| --- |
| \[-0.0e0, 0.0e0\] |

### md:eval(`mul(-1, log(1.0))`, ?O10)

| ?O10 |
| --- |
| -0.0e0 |

### md:eval\_args(\[-1, `log(1.0)`\], ?P10)

| ?P10 |
| --- |
| \[-1, 0.0e0\] |

### md:apply(mul, \[-1, 0.0e0\], ?Q10)

| ?Q10 |
| --- |
| -0.0e0 |

### md:floats(\[-1, 0.0e0\], \[?R10, ?S10\])

| ?R10 | ?S10 |
| --- | --- |
| -1.0e0 | 0.0e0 |

### md:apply(add, \[-0.0e0, 0.0e0\], ?T10)

| ?T10 |
| --- |
| 0.0e0 |

### md:floats(\[-0.0e0, 0.0e0\], \[?U10, ?V10\])

| ?U10 | ?V10 |
| --- | --- |
| -0.0e0 | 0.0e0 |

### md:is(?G7, `mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`, ?W10)

| ?W10 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 2)`, md:native(`exp(sub(0, mul(1, 0.0)))`, \[1, 0.0e0\])\], ?X10)

| ?X10 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(1, log(1.0)), struct('md:native', mul(2, 0.0), [2, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(1, log(1.0)), struct('md:native', mul(2, 0.0), [2, 0.0]))`, ?Y10)

| ?Y10 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(1, log(1.0))`, md:native(`mul(2, 0.0)`, \[2, 0.0e0\])\], ?Z10)

| ?Z10 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:is(?G7, `mul(pow(1.0, -2), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, -2), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`, ?A11)

| ?A11 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, -2)`, md:native(`exp(sub(0, mul(-1, 0.0)))`, \[-1, 0.0e0\])\], ?B11)

| ?B11 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(1.0, -2)`, ?C11)

| ?C11 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1.0e0, -2\], ?D11)

| ?D11 |
| --- |
| \[1.0e0, -2\] |

### md:apply(pow, \[1.0e0, -2\], ?E11)

| ?E11 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, -2\], \[?F11, ?G11\])

| ?F11 | ?G11 |
| --- | --- |
| 1.0e0 | -2.0e0 |

### md:floats(\[-2\], \[?H11\])

| ?H11 |
| --- |
| -2.0e0 |

### md:float(-2, ?I11)

| ?I11 |
| --- |
| -2.0e0 |

### md:is(?V7, `add(mul(-1, log(1.0)), struct('md:native', mul(-2, 0.0), [-2, 0.0]))`)

| ?V7 |
| --- |
| -0.0e0 |

### md:eval(`add(mul(-1, log(1.0)), struct('md:native', mul(-2, 0.0), [-2, 0.0]))`, ?J11)

| ?J11 |
| --- |
| -0.0e0 |

### md:eval\_args(\[`mul(-1, log(1.0))`, md:native(`mul(-2, 0.0)`, \[-2, 0.0e0\])\], ?K11)

| ?K11 |
| --- |
| \[-0.0e0, -0.0e0\] |

### md:eval(md:native(`mul(-2, 0.0)`, \[-2, 0.0e0\]), ?L11)

| ?L11 |
| --- |
| -0.0e0 |

### md:all\_native(\[-2, 0.0e0\])

Yes.

### md:apply(add, \[-0.0e0, -0.0e0\], ?M11)

| ?M11 |
| --- |
| -0.0e0 |

### md:floats(\[-0.0e0, -0.0e0\], \[?N11, ?O11\])

| ?N11 | ?O11 |
| --- | --- |
| -0.0e0 | -0.0e0 |

### md:is(?M8, md:native(`mul(1.0, cos(-0.0))`, \[1.0e0, -0.0e0\]))

| ?M8 |
| --- |
| 1.0e0 |

### md:eval(md:native(`mul(1.0, cos(-0.0))`, \[1.0e0, -0.0e0\]), ?P11)

| ?P11 |
| --- |
| 1.0e0 |

### md:all\_native(\[1.0e0, -0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(-0.0))`, \[1.0e0, -0.0e0\]))

| ?O8 |
| --- |
| -0.0e0 |

### md:eval(md:native(`mul(1.0, sin(-0.0))`, \[1.0e0, -0.0e0\]), ?Q11)

| ?Q11 |
| --- |
| -0.0e0 |

### md:is(?G7, `mul(pow(1.0, 3), struct('md:native', exp(sub(0, mul(4, 0.0))), [4, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 3), struct('md:native', exp(sub(0, mul(4, 0.0))), [4, 0.0]))`, ?R11)

| ?R11 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 3)`, md:native(`exp(sub(0, mul(4, 0.0)))`, \[4, 0.0e0\])\], ?S11)

| ?S11 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(1.0, 3)`, ?T11)

| ?T11 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1.0e0, 3\], ?U11)

| ?U11 |
| --- |
| \[1.0e0, 3\] |

### md:apply(pow, \[1.0e0, 3\], ?V11)

| ?V11 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, 3\], \[?W11, ?X11\])

| ?W11 | ?X11 |
| --- | --- |
| 1.0e0 | 3.0e0 |

### md:floats(\[3\], \[?Y11\])

| ?Y11 |
| --- |
| 3.0e0 |

### md:float(3, ?Z11)

| ?Z11 |
| --- |
| 3.0e0 |

### md:eval(md:native(`exp(sub(0, mul(4, 0.0)))`, \[4, 0.0e0\]), ?A12)

| ?A12 |
| --- |
| 1.0e0 |

### md:all\_native(\[4, 0.0e0\])

Yes.

### md:is(?V7, `add(mul(4, log(1.0)), struct('md:native', mul(3, 0.0), [3, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(4, log(1.0)), struct('md:native', mul(3, 0.0), [3, 0.0]))`, ?B12)

| ?B12 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(4, log(1.0))`, md:native(`mul(3, 0.0)`, \[3, 0.0e0\])\], ?C12)

| ?C12 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:eval(`mul(4, log(1.0))`, ?D12)

| ?D12 |
| --- |
| 0.0e0 |

### md:eval\_args(\[4, `log(1.0)`\], ?E12)

| ?E12 |
| --- |
| \[4, 0.0e0\] |

### md:apply(mul, \[4, 0.0e0\], ?F12)

| ?F12 |
| --- |
| 0.0e0 |

### md:floats(\[4, 0.0e0\], \[?G12, ?H12\])

| ?G12 | ?H12 |
| --- | --- |
| 4.0e0 | 0.0e0 |

### md:float(4, ?I12)

| ?I12 |
| --- |
| 4.0e0 |

### md:eval(md:native(`mul(3, 0.0)`, \[3, 0.0e0\]), ?J12)

| ?J12 |
| --- |
| 0.0e0 |

### md:all\_native(\[3, 0.0e0\])

Yes.

### md:is(?G7, `mul(pow(1.0, -4), struct('md:native', exp(sub(0, mul(3, 0.0))), [3, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, -4), struct('md:native', exp(sub(0, mul(3, 0.0))), [3, 0.0]))`, ?K12)

| ?K12 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, -4)`, md:native(`exp(sub(0, mul(3, 0.0)))`, \[3, 0.0e0\])\], ?L12)

| ?L12 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(1.0, -4)`, ?M12)

| ?M12 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1.0e0, -4\], ?N12)

| ?N12 |
| --- |
| \[1.0e0, -4\] |

### md:apply(pow, \[1.0e0, -4\], ?O12)

| ?O12 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, -4\], \[?P12, ?Q12\])

| ?P12 | ?Q12 |
| --- | --- |
| 1.0e0 | -4.0e0 |

### md:floats(\[-4\], \[?R12\])

| ?R12 |
| --- |
| -4.0e0 |

### md:float(-4, ?S12)

| ?S12 |
| --- |
| -4.0e0 |

### md:eval(md:native(`exp(sub(0, mul(3, 0.0)))`, \[3, 0.0e0\]), ?T12)

| ?T12 |
| --- |
| 1.0e0 |

### md:is(?V7, `add(mul(3, log(1.0)), struct('md:native', mul(-4, 0.0), [-4, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(3, log(1.0)), struct('md:native', mul(-4, 0.0), [-4, 0.0]))`, ?U12)

| ?U12 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(3, log(1.0))`, md:native(`mul(-4, 0.0)`, \[-4, 0.0e0\])\], ?V12)

| ?V12 |
| --- |
| \[0.0e0, -0.0e0\] |

### md:eval(`mul(3, log(1.0))`, ?W12)

| ?W12 |
| --- |
| 0.0e0 |

### md:eval\_args(\[3, `log(1.0)`\], ?X12)

| ?X12 |
| --- |
| \[3, 0.0e0\] |

### md:apply(mul, \[3, 0.0e0\], ?Y12)

| ?Y12 |
| --- |
| 0.0e0 |

### md:floats(\[3, 0.0e0\], \[?Z12, ?A13\])

| ?Z12 | ?A13 |
| --- | --- |
| 3.0e0 | 0.0e0 |

### md:eval(md:native(`mul(-4, 0.0)`, \[-4, 0.0e0\]), ?B13)

| ?B13 |
| --- |
| -0.0e0 |

### md:all\_native(\[-4, 0.0e0\])

Yes.

### md:number(0.5)

Yes.

### md:is(?G7, `mul(pow(1.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?C13)

| ?C13 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?D13)

| ?D13 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(1.0, decimal(5, 1))`, ?E13)

| ?E13 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1.0e0, 0.5\], ?F13)

| ?F13 |
| --- |
| \[1.0e0, 0.5\] |

### md:apply(pow, \[1.0e0, 0.5\], ?G13)

| ?G13 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, 0.5\], \[?H13, ?I13\])

| ?H13 | ?I13 |
| --- | --- |
| 1.0e0 | 0.5e0 |

### md:floats(\[0.5\], \[?J13\])

| ?J13 |
| --- |
| 0.5e0 |

### md:float(0.5, ?K13)

| ?K13 |
| --- |
| 0.5e0 |

### md:srl\_float\_value(0.5, ?L13)

| ?L13 |
| --- |
| 0.5e0 |

### md:srl\_float\_operand(0.5)

No.

### md:srl\_decimal\_lexical(0.5, ?M13)

| ?M13 |
| --- |
| "0.5" |

### md:srl\_decimal\_normal(0.5, `decimal(N13, O13)`)

| ?N13 | ?O13 |
| --- | --- |
| 5 | 1 |

### md:srl\_decimal\_normal\_(5, 1, ?P13, ?Q13)

| ?P13 | ?Q13 |
| --- | --- |
| 5 | 1 |

### md:srl\_point("5", 1, 0, ?R13)

| ?R13 |
| --- |
| "0.5" |

### md:srl\_zeros(0, ?S13)

| ?S13 |
| --- |
| "" |

### md:srl\_decimal\_prefix(5, ?T13)

| ?T13 |
| --- |
| "" |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(5, 1), 0.0), [decimal(5, 1), 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(5, 1), 0.0), [decimal(5, 1), 0.0]))`, ?U13)

| ?U13 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(5, 1), 0.0)`, \[0.5, 0.0e0\])\], ?V13)

| ?V13 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:eval(md:native(`mul(decimal(5, 1), 0.0)`, \[0.5, 0.0e0\]), ?W13)

| ?W13 |
| --- |
| 0.0e0 |

### md:all\_native(\[0.5, 0.0e0\])

No.

### md:eval(`mul(decimal(5, 1), 0.0)`, ?X13)

| ?X13 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0.5, 0.0e0\], ?Y13)

| ?Y13 |
| --- |
| \[0.5, 0.0e0\] |

### md:apply(mul, \[0.5, 0.0e0\], ?Z13)

| ?Z13 |
| --- |
| 0.0e0 |

### md:floats(\[0.5, 0.0e0\], \[?A14, ?B14\])

| ?A14 | ?B14 |
| --- | --- |
| 0.5e0 | 0.0e0 |

### md:number(2.718281828459045)

Yes.

### md:is(?G7, `mul(pow(1.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?C14)

| ?C14 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?D14)

| ?D14 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(1.0, decimal(2718281828459045, 15))`, ?E14)

| ?E14 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1.0e0, 2.718281828459045\], ?F14)

| ?F14 |
| --- |
| \[1.0e0, 2.718281828459045\] |

### md:apply(pow, \[1.0e0, 2.718281828459045\], ?G14)

| ?G14 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, 2.718281828459045\], \[?H14, ?I14\])

| ?H14 | ?I14 |
| --- | --- |
| 1.0e0 | 2.718281828459045e0 |

### md:floats(\[2.718281828459045\], \[?J14\])

| ?J14 |
| --- |
| 2.718281828459045e0 |

### md:float(2.718281828459045, ?K14)

| ?K14 |
| --- |
| 2.718281828459045e0 |

### md:srl\_float\_value(2.718281828459045, ?L14)

| ?L14 |
| --- |
| 2.718281828459045e0 |

### md:srl\_float\_operand(2.718281828459045)

No.

### md:srl\_decimal\_lexical(2.718281828459045, ?M14)

| ?M14 |
| --- |
| "2.718281828459045" |

### md:srl\_decimal\_normal(2.718281828459045, `decimal(N14, O14)`)

| ?N14 | ?O14 |
| --- | --- |
| 2718281828459045 | 15 |

### md:srl\_decimal\_normal\_(2718281828459045, 15, ?P14, ?Q14)

| ?P14 | ?Q14 |
| --- | --- |
| 2718281828459045 | 15 |

### md:srl\_point("2718281828459045", 16, 1, ?R14)

| ?R14 |
| --- |
| "2.718281828459045" |

### md:srl\_decimal\_prefix(2718281828459045, ?S14)

| ?S14 |
| --- |
| "" |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(2718281828459045, 15), 0.0), [decimal(2718281828459045, 15), 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(2718281828459045, 15), 0.0), [decimal(2718281828459045, 15), 0.0]))`, ?T14)

| ?T14 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(2718281828459045, 15), 0.0)`, \[2.718281828459045, 0.0e0\])\], ?U14)

| ?U14 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:eval(md:native(`mul(decimal(2718281828459045, 15), 0.0)`, \[2.718281828459045, 0.0e0\]), ?V14)

| ?V14 |
| --- |
| 0.0e0 |

### md:all\_native(\[2.718281828459045, 0.0e0\])

No.

### md:eval(`mul(decimal(2718281828459045, 15), 0.0)`, ?W14)

| ?W14 |
| --- |
| 0.0e0 |

### md:eval\_args(\[2.718281828459045, 0.0e0\], ?X14)

| ?X14 |
| --- |
| \[2.718281828459045, 0.0e0\] |

### md:apply(mul, \[2.718281828459045, 0.0e0\], ?Y14)

| ?Y14 |
| --- |
| 0.0e0 |

### md:floats(\[2.718281828459045, 0.0e0\], \[?Z14, ?A15\])

| ?Z14 | ?A15 |
| --- | --- |
| 2.718281828459045e0 | 0.0e0 |

### md:number(3.141592653589793)

Yes.

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.0))), [decimal(3141592653589793, 15), 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.0))), [decimal(3141592653589793, 15), 0.0]))`, ?B15)

| ?B15 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.0)))`, \[3.141592653589793, 0.0e0\])\], ?C15)

| ?C15 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.0)))`, \[3.141592653589793, 0.0e0\]), ?D15)

| ?D15 |
| --- |
| 1.0e0 |

### md:all\_native(\[3.141592653589793, 0.0e0\])

No.

### md:eval(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.0)))`, ?E15)

| ?E15 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`sub(0, mul(decimal(3141592653589793, 15), 0.0))`\], ?F15)

| ?F15 |
| --- |
| \[0.0e0\] |

### md:eval(`sub(0, mul(decimal(3141592653589793, 15), 0.0))`, ?G15)

| ?G15 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0, `mul(decimal(3141592653589793, 15), 0.0)`\], ?H15)

| ?H15 |
| --- |
| \[0, 0.0e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), 0.0)`, ?I15)

| ?I15 |
| --- |
| 0.0e0 |

### md:eval\_args(\[3.141592653589793, 0.0e0\], ?J15)

| ?J15 |
| --- |
| \[3.141592653589793, 0.0e0\] |

### md:apply(mul, \[3.141592653589793, 0.0e0\], ?K15)

| ?K15 |
| --- |
| 0.0e0 |

### md:floats(\[3.141592653589793, 0.0e0\], \[?L15, ?M15\])

| ?L15 | ?M15 |
| --- | --- |
| 3.141592653589793e0 | 0.0e0 |

### md:float(3.141592653589793, ?N15)

| ?N15 |
| --- |
| 3.141592653589793e0 |

### md:srl\_float\_value(3.141592653589793, ?O15)

| ?O15 |
| --- |
| 3.141592653589793e0 |

### md:srl\_float\_operand(3.141592653589793)

No.

### md:srl\_decimal\_lexical(3.141592653589793, ?P15)

| ?P15 |
| --- |
| "3.141592653589793" |

### md:srl\_decimal\_normal(3.141592653589793, `decimal(Q15, R15)`)

| ?Q15 | ?R15 |
| --- | --- |
| 3141592653589793 | 15 |

### md:srl\_decimal\_normal\_(3141592653589793, 15, ?S15, ?T15)

| ?S15 | ?T15 |
| --- | --- |
| 3141592653589793 | 15 |

### md:srl\_point("3141592653589793", 16, 1, ?U15)

| ?U15 |
| --- |
| "3.141592653589793" |

### md:srl\_decimal\_prefix(3141592653589793, ?V15)

| ?V15 |
| --- |
| "" |

### md:apply(sub, \[0, 0.0e0\], ?W15)

| ?W15 |
| --- |
| 0.0e0 |

### md:apply(exp, \[0.0e0\], ?X15)

| ?X15 |
| --- |
| 1.0e0 |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(1.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(1.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?Y15)

| ?Y15 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(1.0))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?Z15)

| ?Z15 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), log(1.0))`, ?A16)

| ?A16 |
| --- |
| 0.0e0 |

### md:eval\_args(\[3.141592653589793, `log(1.0)`\], ?B16)

| ?B16 |
| --- |
| \[3.141592653589793, 0.0e0\] |

### md:number(-1.5707963267948966)

Yes.

### md:is(?G7, `mul(pow(1.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?C16)

| ?C16 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?D16)

| ?D16 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(1.0, decimal(-15707963267948966, 16))`, ?E16)

| ?E16 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1.0e0, -1.5707963267948966\], ?F16)

| ?F16 |
| --- |
| \[1.0e0, -1.5707963267948966\] |

### md:apply(pow, \[1.0e0, -1.5707963267948966\], ?G16)

| ?G16 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, -1.5707963267948966\], \[?H16, ?I16\])

| ?H16 | ?I16 |
| --- | --- |
| 1.0e0 | -1.5707963267948966e0 |

### md:floats(\[-1.5707963267948966\], \[?J16\])

| ?J16 |
| --- |
| -1.5707963267948966e0 |

### md:float(-1.5707963267948966, ?K16)

| ?K16 |
| --- |
| -1.5707963267948966e0 |

### md:srl\_float\_value(-1.5707963267948966, ?L16)

| ?L16 |
| --- |
| -1.5707963267948966e0 |

### md:srl\_float\_operand(-1.5707963267948966)

No.

### md:srl\_decimal\_lexical(-1.5707963267948966, ?M16)

| ?M16 |
| --- |
| "-1.5707963267948966" |

### md:srl\_decimal\_normal(-1.5707963267948966, `decimal(N16, O16)`)

| ?N16 | ?O16 |
| --- | --- |
| -15707963267948966 | 16 |

### md:srl\_decimal\_normal\_(-15707963267948966, 16, ?P16, ?Q16)

| ?P16 | ?Q16 |
| --- | --- |
| -15707963267948966 | 16 |

### md:srl\_point("15707963267948966", 17, 1, ?R16)

| ?R16 |
| --- |
| "1.5707963267948966" |

### md:srl\_decimal\_prefix(-15707963267948966, ?S16)

| ?S16 |
| --- |
| "-" |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.0), [decimal(-15707963267948966, 16), 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.0), [decimal(-15707963267948966, 16), 0.0]))`, ?T16)

| ?T16 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(-15707963267948966, 16), 0.0)`, \[-1.5707963267948966, 0.0e0\])\], ?U16)

| ?U16 |
| --- |
| \[0.0e0, -0.0e0\] |

### md:eval(md:native(`mul(decimal(-15707963267948966, 16), 0.0)`, \[-1.5707963267948966, 0.0e0\]), ?V16)

| ?V16 |
| --- |
| -0.0e0 |

### md:all\_native(\[-1.5707963267948966, 0.0e0\])

No.

### md:eval(`mul(decimal(-15707963267948966, 16), 0.0)`, ?W16)

| ?W16 |
| --- |
| -0.0e0 |

### md:eval\_args(\[-1.5707963267948966, 0.0e0\], ?X16)

| ?X16 |
| --- |
| \[-1.5707963267948966, 0.0e0\] |

### md:apply(mul, \[-1.5707963267948966, 0.0e0\], ?Y16)

| ?Y16 |
| --- |
| -0.0e0 |

### md:floats(\[-1.5707963267948966, 0.0e0\], \[?Z16, ?A17\])

| ?Z16 | ?A17 |
| --- | --- |
| -1.5707963267948966e0 | 0.0e0 |

### md:number(2.0e0)

Yes.

### md:is(?G7, `mul(pow(2.0, 1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 2.0e0 |

### md:eval(`mul(pow(2.0, 1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?B17)

| ?B17 |
| --- |
| 2.0e0 |

### md:eval\_args(\[`pow(2.0, 1)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?C17)

| ?C17 |
| --- |
| \[2.0e0, 1.0e0\] |

### md:eval(`pow(2.0, 1)`, ?D17)

| ?D17 |
| --- |
| 2.0e0 |

### md:eval\_args(\[2.0e0, 1\], ?E17)

| ?E17 |
| --- |
| \[2.0e0, 1\] |

### md:apply(pow, \[2.0e0, 1\], ?F17)

| ?F17 |
| --- |
| 2.0e0 |

### md:floats(\[2.0e0, 1\], \[?G17, ?H17\])

| ?G17 | ?H17 |
| --- | --- |
| 2.0e0 | 1.0e0 |

### md:apply(mul, \[2.0e0, 1.0e0\], ?I17)

| ?I17 |
| --- |
| 2.0e0 |

### md:floats(\[2.0e0, 1.0e0\], \[?J17, ?K17\])

| ?J17 | ?K17 |
| --- | --- |
| 2.0e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.0)), struct('md:native', mul(1, 0.0), [1, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.0)), struct('md:native', mul(1, 0.0), [1, 0.0]))`, ?L17)

| ?L17 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.0))`, md:native(`mul(1, 0.0)`, \[1, 0.0e0\])\], ?M17)

| ?M17 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:eval(`mul(0, log(2.0))`, ?N17)

| ?N17 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0, `log(2.0)`\], ?O17)

| ?O17 |
| --- |
| \[0, 0.6931471805599453e0\] |

### md:eval(`log(2.0)`, ?P17)

| ?P17 |
| --- |
| 0.6931471805599453e0 |

### md:eval\_args(\[2.0e0\], ?Q17)

| ?Q17 |
| --- |
| \[2.0e0\] |

### md:apply(log, \[2.0e0\], ?R17)

| ?R17 |
| --- |
| 0.6931471805599453e0 |

### md:floats(\[2.0e0\], \[?S17\])

| ?S17 |
| --- |
| 2.0e0 |

### md:apply(mul, \[0, 0.6931471805599453e0\], ?T17)

| ?T17 |
| --- |
| 0.0e0 |

### md:floats(\[0, 0.6931471805599453e0\], \[?U17, ?V17\])

| ?U17 | ?V17 |
| --- | --- |
| 0.0e0 | 0.6931471805599453e0 |

### md:floats(\[0.6931471805599453e0\], \[?W17\])

| ?W17 |
| --- |
| 0.6931471805599453e0 |

### md:is(?M8, md:native(`mul(2.0, cos(0.0))`, \[2.0e0, 0.0e0\]))

| ?M8 |
| --- |
| 2.0e0 |

### md:eval(md:native(`mul(2.0, cos(0.0))`, \[2.0e0, 0.0e0\]), ?X17)

| ?X17 |
| --- |
| 2.0e0 |

### md:all\_native(\[2.0e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(2.0, sin(0.0))`, \[2.0e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(2.0, sin(0.0))`, \[2.0e0, 0.0e0\]), ?Y17)

| ?Y17 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(2.0, 2), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 4.0e0 |

### md:eval(`mul(pow(2.0, 2), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?Z17)

| ?Z17 |
| --- |
| 4.0e0 |

### md:eval\_args(\[`pow(2.0, 2)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?A18)

| ?A18 |
| --- |
| \[4.0e0, 1.0e0\] |

### md:eval(`pow(2.0, 2)`, ?B18)

| ?B18 |
| --- |
| 4.0e0 |

### md:eval\_args(\[2.0e0, 2\], ?C18)

| ?C18 |
| --- |
| \[2.0e0, 2\] |

### md:apply(pow, \[2.0e0, 2\], ?D18)

| ?D18 |
| --- |
| 4.0e0 |

### md:floats(\[2.0e0, 2\], \[?E18, ?F18\])

| ?E18 | ?F18 |
| --- | --- |
| 2.0e0 | 2.0e0 |

### md:apply(mul, \[4.0e0, 1.0e0\], ?G18)

| ?G18 |
| --- |
| 4.0e0 |

### md:floats(\[4.0e0, 1.0e0\], \[?H18, ?I18\])

| ?H18 | ?I18 |
| --- | --- |
| 4.0e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.0)), struct('md:native', mul(2, 0.0), [2, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.0)), struct('md:native', mul(2, 0.0), [2, 0.0]))`, ?J18)

| ?J18 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.0))`, md:native(`mul(2, 0.0)`, \[2, 0.0e0\])\], ?K18)

| ?K18 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(4.0, cos(0.0))`, \[4.0e0, 0.0e0\]))

| ?M8 |
| --- |
| 4.0e0 |

### md:eval(md:native(`mul(4.0, cos(0.0))`, \[4.0e0, 0.0e0\]), ?L18)

| ?L18 |
| --- |
| 4.0e0 |

### md:all\_native(\[4.0e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(4.0, sin(0.0))`, \[4.0e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(4.0, sin(0.0))`, \[4.0e0, 0.0e0\]), ?M18)

| ?M18 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(2.0, 0), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(2.0, 0), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`, ?N18)

| ?N18 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(2.0, 0)`, md:native(`exp(sub(0, mul(1, 0.0)))`, \[1, 0.0e0\])\], ?O18)

| ?O18 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(2.0, 0)`, ?P18)

| ?P18 |
| --- |
| 1.0e0 |

### md:eval\_args(\[2.0e0, 0\], ?Q18)

| ?Q18 |
| --- |
| \[2.0e0, 0\] |

### md:apply(pow, \[2.0e0, 0\], ?R18)

| ?R18 |
| --- |
| 1.0e0 |

### md:floats(\[2.0e0, 0\], \[?S18, ?T18\])

| ?S18 | ?T18 |
| --- | --- |
| 2.0e0 | 0.0e0 |

### md:is(?V7, `add(mul(1, log(2.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| 0.6931471805599453e0 |

### md:eval(`add(mul(1, log(2.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?U18)

| ?U18 |
| --- |
| 0.6931471805599453e0 |

### md:eval\_args(\[`mul(1, log(2.0))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?V18)

| ?V18 |
| --- |
| \[0.6931471805599453e0, 0.0e0\] |

### md:eval(`mul(1, log(2.0))`, ?W18)

| ?W18 |
| --- |
| 0.6931471805599453e0 |

### md:eval\_args(\[1, `log(2.0)`\], ?X18)

| ?X18 |
| --- |
| \[1, 0.6931471805599453e0\] |

### md:apply(mul, \[1, 0.6931471805599453e0\], ?Y18)

| ?Y18 |
| --- |
| 0.6931471805599453e0 |

### md:floats(\[1, 0.6931471805599453e0\], \[?Z18, ?A19\])

| ?Z18 | ?A19 |
| --- | --- |
| 1.0e0 | 0.6931471805599453e0 |

### md:apply(add, \[0.6931471805599453e0, 0.0e0\], ?B19)

| ?B19 |
| --- |
| 0.6931471805599453e0 |

### md:floats(\[0.6931471805599453e0, 0.0e0\], \[?C19, ?D19\])

| ?C19 | ?D19 |
| --- | --- |
| 0.6931471805599453e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(1.0, cos(0.6931471805599453))`, \[1.0e0, 0.6931471805599453e0\]))

| ?M8 |
| --- |
| 0.7692389013639721e0 |

### md:eval(md:native(`mul(1.0, cos(0.6931471805599453))`, \[1.0e0, 0.6931471805599453e0\]), ?E19)

| ?E19 |
| --- |
| 0.7692389013639721e0 |

### md:all\_native(\[1.0e0, 0.6931471805599453e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(0.6931471805599453))`, \[1.0e0, 0.6931471805599453e0\]))

| ?O8 |
| --- |
| 0.6389612763136348e0 |

### md:eval(md:native(`mul(1.0, sin(0.6931471805599453))`, \[1.0e0, 0.6931471805599453e0\]), ?F19)

| ?F19 |
| --- |
| 0.6389612763136348e0 |

### md:is(?G7, `mul(pow(2.0, -1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 0.5e0 |

### md:eval(`mul(pow(2.0, -1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?G19)

| ?G19 |
| --- |
| 0.5e0 |

### md:eval\_args(\[`pow(2.0, -1)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?H19)

| ?H19 |
| --- |
| \[0.5e0, 1.0e0\] |

### md:eval(`pow(2.0, -1)`, ?I19)

| ?I19 |
| --- |
| 0.5e0 |

### md:eval\_args(\[2.0e0, -1\], ?J19)

| ?J19 |
| --- |
| \[2.0e0, -1\] |

### md:apply(pow, \[2.0e0, -1\], ?K19)

| ?K19 |
| --- |
| 0.5e0 |

### md:floats(\[2.0e0, -1\], \[?L19, ?M19\])

| ?L19 | ?M19 |
| --- | --- |
| 2.0e0 | -1.0e0 |

### md:apply(mul, \[0.5e0, 1.0e0\], ?N19)

| ?N19 |
| --- |
| 0.5e0 |

### md:floats(\[0.5e0, 1.0e0\], \[?O19, ?P19\])

| ?O19 | ?P19 |
| --- | --- |
| 0.5e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.0)), struct('md:native', mul(-1, 0.0), [-1, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.0)), struct('md:native', mul(-1, 0.0), [-1, 0.0]))`, ?Q19)

| ?Q19 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.0))`, md:native(`mul(-1, 0.0)`, \[-1, 0.0e0\])\], ?R19)

| ?R19 |
| --- |
| \[0.0e0, -0.0e0\] |

### md:is(?M8, md:native(`mul(0.5, cos(0.0))`, \[0.5e0, 0.0e0\]))

| ?M8 |
| --- |
| 0.5e0 |

### md:eval(md:native(`mul(0.5, cos(0.0))`, \[0.5e0, 0.0e0\]), ?S19)

| ?S19 |
| --- |
| 0.5e0 |

### md:all\_native(\[0.5e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.5, sin(0.0))`, \[0.5e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(0.5, sin(0.0))`, \[0.5e0, 0.0e0\]), ?T19)

| ?T19 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(2.0, 0), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(2.0, 0), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`, ?U19)

| ?U19 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(2.0, 0)`, md:native(`exp(sub(0, mul(-1, 0.0)))`, \[-1, 0.0e0\])\], ?V19)

| ?V19 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(-1, log(2.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| -0.6931471805599453e0 |

### md:eval(`add(mul(-1, log(2.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?W19)

| ?W19 |
| --- |
| -0.6931471805599453e0 |

### md:eval\_args(\[`mul(-1, log(2.0))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?X19)

| ?X19 |
| --- |
| \[-0.6931471805599453e0, 0.0e0\] |

### md:eval(`mul(-1, log(2.0))`, ?Y19)

| ?Y19 |
| --- |
| -0.6931471805599453e0 |

### md:eval\_args(\[-1, `log(2.0)`\], ?Z19)

| ?Z19 |
| --- |
| \[-1, 0.6931471805599453e0\] |

### md:apply(mul, \[-1, 0.6931471805599453e0\], ?A20)

| ?A20 |
| --- |
| -0.6931471805599453e0 |

### md:floats(\[-1, 0.6931471805599453e0\], \[?B20, ?C20\])

| ?B20 | ?C20 |
| --- | --- |
| -1.0e0 | 0.6931471805599453e0 |

### md:apply(add, \[-0.6931471805599453e0, 0.0e0\], ?D20)

| ?D20 |
| --- |
| -0.6931471805599453e0 |

### md:floats(\[-0.6931471805599453e0, 0.0e0\], \[?E20, ?F20\])

| ?E20 | ?F20 |
| --- | --- |
| -0.6931471805599453e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(1.0, cos(-0.6931471805599453))`, \[1.0e0, -0.6931471805599453e0\]))

| ?M8 |
| --- |
| 0.7692389013639721e0 |

### md:eval(md:native(`mul(1.0, cos(-0.6931471805599453))`, \[1.0e0, -0.6931471805599453e0\]), ?G20)

| ?G20 |
| --- |
| 0.7692389013639721e0 |

### md:all\_native(\[1.0e0, -0.6931471805599453e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(-0.6931471805599453))`, \[1.0e0, -0.6931471805599453e0\]))

| ?O8 |
| --- |
| -0.6389612763136348e0 |

### md:eval(md:native(`mul(1.0, sin(-0.6931471805599453))`, \[1.0e0, -0.6931471805599453e0\]), ?H20)

| ?H20 |
| --- |
| -0.6389612763136348e0 |

### md:is(?G7, `mul(pow(2.0, 2), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`)

| ?G7 |
| --- |
| 4.0e0 |

### md:eval(`mul(pow(2.0, 2), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`, ?I20)

| ?I20 |
| --- |
| 4.0e0 |

### md:eval\_args(\[`pow(2.0, 2)`, md:native(`exp(sub(0, mul(1, 0.0)))`, \[1, 0.0e0\])\], ?J20)

| ?J20 |
| --- |
| \[4.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(1, log(2.0)), struct('md:native', mul(2, 0.0), [2, 0.0]))`)

| ?V7 |
| --- |
| 0.6931471805599453e0 |

### md:eval(`add(mul(1, log(2.0)), struct('md:native', mul(2, 0.0), [2, 0.0]))`, ?K20)

| ?K20 |
| --- |
| 0.6931471805599453e0 |

### md:eval\_args(\[`mul(1, log(2.0))`, md:native(`mul(2, 0.0)`, \[2, 0.0e0\])\], ?L20)

| ?L20 |
| --- |
| \[0.6931471805599453e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(4.0, cos(0.6931471805599453))`, \[4.0e0, 0.6931471805599453e0\]))

| ?M8 |
| --- |
| 3.0769556054558884e0 |

### md:eval(md:native(`mul(4.0, cos(0.6931471805599453))`, \[4.0e0, 0.6931471805599453e0\]), ?M20)

| ?M20 |
| --- |
| 3.0769556054558884e0 |

### md:all\_native(\[4.0e0, 0.6931471805599453e0\])

Yes.

### md:is(?O8, md:native(`mul(4.0, sin(0.6931471805599453))`, \[4.0e0, 0.6931471805599453e0\]))

| ?O8 |
| --- |
| 2.555845105254539e0 |

### md:eval(md:native(`mul(4.0, sin(0.6931471805599453))`, \[4.0e0, 0.6931471805599453e0\]), ?N20)

| ?N20 |
| --- |
| 2.555845105254539e0 |

### md:is(?G7, `mul(pow(2.0, -2), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`)

| ?G7 |
| --- |
| 0.25e0 |

### md:eval(`mul(pow(2.0, -2), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`, ?O20)

| ?O20 |
| --- |
| 0.25e0 |

### md:eval\_args(\[`pow(2.0, -2)`, md:native(`exp(sub(0, mul(-1, 0.0)))`, \[-1, 0.0e0\])\], ?P20)

| ?P20 |
| --- |
| \[0.25e0, 1.0e0\] |

### md:eval(`pow(2.0, -2)`, ?Q20)

| ?Q20 |
| --- |
| 0.25e0 |

### md:eval\_args(\[2.0e0, -2\], ?R20)

| ?R20 |
| --- |
| \[2.0e0, -2\] |

### md:apply(pow, \[2.0e0, -2\], ?S20)

| ?S20 |
| --- |
| 0.25e0 |

### md:floats(\[2.0e0, -2\], \[?T20, ?U20\])

| ?T20 | ?U20 |
| --- | --- |
| 2.0e0 | -2.0e0 |

### md:apply(mul, \[0.25e0, 1.0e0\], ?V20)

| ?V20 |
| --- |
| 0.25e0 |

### md:floats(\[0.25e0, 1.0e0\], \[?W20, ?X20\])

| ?W20 | ?X20 |
| --- | --- |
| 0.25e0 | 1.0e0 |

### md:is(?V7, `add(mul(-1, log(2.0)), struct('md:native', mul(-2, 0.0), [-2, 0.0]))`)

| ?V7 |
| --- |
| -0.6931471805599453e0 |

### md:eval(`add(mul(-1, log(2.0)), struct('md:native', mul(-2, 0.0), [-2, 0.0]))`, ?Y20)

| ?Y20 |
| --- |
| -0.6931471805599453e0 |

### md:eval\_args(\[`mul(-1, log(2.0))`, md:native(`mul(-2, 0.0)`, \[-2, 0.0e0\])\], ?Z20)

| ?Z20 |
| --- |
| \[-0.6931471805599453e0, -0.0e0\] |

### md:apply(add, \[-0.6931471805599453e0, -0.0e0\], ?A21)

| ?A21 |
| --- |
| -0.6931471805599453e0 |

### md:floats(\[-0.6931471805599453e0, -0.0e0\], \[?B21, ?C21\])

| ?B21 | ?C21 |
| --- | --- |
| -0.6931471805599453e0 | -0.0e0 |

### md:is(?M8, md:native(`mul(0.25, cos(-0.6931471805599453))`, \[0.25e0, -0.6931471805599453e0\]))

| ?M8 |
| --- |
| 0.19230972534099303e0 |

### md:eval(md:native(`mul(0.25, cos(-0.6931471805599453))`, \[0.25e0, -0.6931471805599453e0\]), ?D21)

| ?D21 |
| --- |
| 0.19230972534099303e0 |

### md:all\_native(\[0.25e0, -0.6931471805599453e0\])

Yes.

### md:is(?O8, md:native(`mul(0.25, sin(-0.6931471805599453))`, \[0.25e0, -0.6931471805599453e0\]))

| ?O8 |
| --- |
| -0.1597403190784087e0 |

### md:eval(md:native(`mul(0.25, sin(-0.6931471805599453))`, \[0.25e0, -0.6931471805599453e0\]), ?E21)

| ?E21 |
| --- |
| -0.1597403190784087e0 |

### md:is(?G7, `mul(pow(2.0, 3), struct('md:native', exp(sub(0, mul(4, 0.0))), [4, 0.0]))`)

| ?G7 |
| --- |
| 8.0e0 |

### md:eval(`mul(pow(2.0, 3), struct('md:native', exp(sub(0, mul(4, 0.0))), [4, 0.0]))`, ?F21)

| ?F21 |
| --- |
| 8.0e0 |

### md:eval\_args(\[`pow(2.0, 3)`, md:native(`exp(sub(0, mul(4, 0.0)))`, \[4, 0.0e0\])\], ?G21)

| ?G21 |
| --- |
| \[8.0e0, 1.0e0\] |

### md:eval(`pow(2.0, 3)`, ?H21)

| ?H21 |
| --- |
| 8.0e0 |

### md:eval\_args(\[2.0e0, 3\], ?I21)

| ?I21 |
| --- |
| \[2.0e0, 3\] |

### md:apply(pow, \[2.0e0, 3\], ?J21)

| ?J21 |
| --- |
| 8.0e0 |

### md:floats(\[2.0e0, 3\], \[?K21, ?L21\])

| ?K21 | ?L21 |
| --- | --- |
| 2.0e0 | 3.0e0 |

### md:apply(mul, \[8.0e0, 1.0e0\], ?M21)

| ?M21 |
| --- |
| 8.0e0 |

### md:floats(\[8.0e0, 1.0e0\], \[?N21, ?O21\])

| ?N21 | ?O21 |
| --- | --- |
| 8.0e0 | 1.0e0 |

### md:is(?V7, `add(mul(4, log(2.0)), struct('md:native', mul(3, 0.0), [3, 0.0]))`)

| ?V7 |
| --- |
| 2.772588722239781e0 |

### md:eval(`add(mul(4, log(2.0)), struct('md:native', mul(3, 0.0), [3, 0.0]))`, ?P21)

| ?P21 |
| --- |
| 2.772588722239781e0 |

### md:eval\_args(\[`mul(4, log(2.0))`, md:native(`mul(3, 0.0)`, \[3, 0.0e0\])\], ?Q21)

| ?Q21 |
| --- |
| \[2.772588722239781e0, 0.0e0\] |

### md:eval(`mul(4, log(2.0))`, ?R21)

| ?R21 |
| --- |
| 2.772588722239781e0 |

### md:eval\_args(\[4, `log(2.0)`\], ?S21)

| ?S21 |
| --- |
| \[4, 0.6931471805599453e0\] |

### md:apply(mul, \[4, 0.6931471805599453e0\], ?T21)

| ?T21 |
| --- |
| 2.772588722239781e0 |

### md:floats(\[4, 0.6931471805599453e0\], \[?U21, ?V21\])

| ?U21 | ?V21 |
| --- | --- |
| 4.0e0 | 0.6931471805599453e0 |

### md:apply(add, \[2.772588722239781e0, 0.0e0\], ?W21)

| ?W21 |
| --- |
| 2.772588722239781e0 |

### md:floats(\[2.772588722239781e0, 0.0e0\], \[?X21, ?Y21\])

| ?X21 | ?Y21 |
| --- | --- |
| 2.772588722239781e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(8.0, cos(2.772588722239781))`, \[8.0e0, 2.772588722239781e0\]))

| ?M8 |
| --- |
| -7.461496614688569e0 |

### md:eval(md:native(`mul(8.0, cos(2.772588722239781))`, \[8.0e0, 2.772588722239781e0\]), ?Z21)

| ?Z21 |
| --- |
| -7.461496614688569e0 |

### md:all\_native(\[8.0e0, 2.772588722239781e0\])

Yes.

### md:is(?O8, md:native(`mul(8.0, sin(2.772588722239781))`, \[8.0e0, 2.772588722239781e0\]))

| ?O8 |
| --- |
| 2.885492725513448e0 |

### md:eval(md:native(`mul(8.0, sin(2.772588722239781))`, \[8.0e0, 2.772588722239781e0\]), ?A22)

| ?A22 |
| --- |
| 2.885492725513448e0 |

### md:is(?G7, `mul(pow(2.0, -4), struct('md:native', exp(sub(0, mul(3, 0.0))), [3, 0.0]))`)

| ?G7 |
| --- |
| 0.0625e0 |

### md:eval(`mul(pow(2.0, -4), struct('md:native', exp(sub(0, mul(3, 0.0))), [3, 0.0]))`, ?B22)

| ?B22 |
| --- |
| 0.0625e0 |

### md:eval\_args(\[`pow(2.0, -4)`, md:native(`exp(sub(0, mul(3, 0.0)))`, \[3, 0.0e0\])\], ?C22)

| ?C22 |
| --- |
| \[0.0625e0, 1.0e0\] |

### md:eval(`pow(2.0, -4)`, ?D22)

| ?D22 |
| --- |
| 0.0625e0 |

### md:eval\_args(\[2.0e0, -4\], ?E22)

| ?E22 |
| --- |
| \[2.0e0, -4\] |

### md:apply(pow, \[2.0e0, -4\], ?F22)

| ?F22 |
| --- |
| 0.0625e0 |

### md:floats(\[2.0e0, -4\], \[?G22, ?H22\])

| ?G22 | ?H22 |
| --- | --- |
| 2.0e0 | -4.0e0 |

### md:apply(mul, \[0.0625e0, 1.0e0\], ?I22)

| ?I22 |
| --- |
| 0.0625e0 |

### md:floats(\[0.0625e0, 1.0e0\], \[?J22, ?K22\])

| ?J22 | ?K22 |
| --- | --- |
| 0.0625e0 | 1.0e0 |

### md:is(?V7, `add(mul(3, log(2.0)), struct('md:native', mul(-4, 0.0), [-4, 0.0]))`)

| ?V7 |
| --- |
| 2.0794415416798357e0 |

### md:eval(`add(mul(3, log(2.0)), struct('md:native', mul(-4, 0.0), [-4, 0.0]))`, ?L22)

| ?L22 |
| --- |
| 2.0794415416798357e0 |

### md:eval\_args(\[`mul(3, log(2.0))`, md:native(`mul(-4, 0.0)`, \[-4, 0.0e0\])\], ?M22)

| ?M22 |
| --- |
| \[2.0794415416798357e0, -0.0e0\] |

### md:eval(`mul(3, log(2.0))`, ?N22)

| ?N22 |
| --- |
| 2.0794415416798357e0 |

### md:eval\_args(\[3, `log(2.0)`\], ?O22)

| ?O22 |
| --- |
| \[3, 0.6931471805599453e0\] |

### md:apply(mul, \[3, 0.6931471805599453e0\], ?P22)

| ?P22 |
| --- |
| 2.0794415416798357e0 |

### md:floats(\[3, 0.6931471805599453e0\], \[?Q22, ?R22\])

| ?Q22 | ?R22 |
| --- | --- |
| 3.0e0 | 0.6931471805599453e0 |

### md:apply(add, \[2.0794415416798357e0, -0.0e0\], ?S22)

| ?S22 |
| --- |
| 2.0794415416798357e0 |

### md:floats(\[2.0794415416798357e0, -0.0e0\], \[?T22, ?U22\])

| ?T22 | ?U22 |
| --- | --- |
| 2.0794415416798357e0 | -0.0e0 |

### md:is(?M8, md:native(`mul(0.0625, cos(2.0794415416798357))`, \[0.0625e0, 2.0794415416798357e0\]))

| ?M8 |
| --- |
| -0.030437151122861328e0 |

### md:eval(md:native(`mul(0.0625, cos(2.0794415416798357))`, \[0.0625e0, 2.0794415416798357e0\]), ?V22)

| ?V22 |
| --- |
| -0.030437151122861328e0 |

### md:all\_native(\[0.0625e0, 2.0794415416798357e0\])

Yes.

### md:is(?O8, md:native(`mul(0.0625, sin(2.0794415416798357))`, \[0.0625e0, 2.0794415416798357e0\]))

| ?O8 |
| --- |
| 0.05458781761092947e0 |

### md:eval(md:native(`mul(0.0625, sin(2.0794415416798357))`, \[0.0625e0, 2.0794415416798357e0\]), ?W22)

| ?W22 |
| --- |
| 0.05458781761092947e0 |

### md:is(?G7, `mul(pow(2.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 1.4142135623730951e0 |

### md:eval(`mul(pow(2.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?X22)

| ?X22 |
| --- |
| 1.4142135623730951e0 |

### md:eval\_args(\[`pow(2.0, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?Y22)

| ?Y22 |
| --- |
| \[1.4142135623730951e0, 1.0e0\] |

### md:eval(`pow(2.0, decimal(5, 1))`, ?Z22)

| ?Z22 |
| --- |
| 1.4142135623730951e0 |

### md:eval\_args(\[2.0e0, 0.5\], ?A23)

| ?A23 |
| --- |
| \[2.0e0, 0.5\] |

### md:apply(pow, \[2.0e0, 0.5\], ?B23)

| ?B23 |
| --- |
| 1.4142135623730951e0 |

### md:floats(\[2.0e0, 0.5\], \[?C23, ?D23\])

| ?C23 | ?D23 |
| --- | --- |
| 2.0e0 | 0.5e0 |

### md:apply(mul, \[1.4142135623730951e0, 1.0e0\], ?E23)

| ?E23 |
| --- |
| 1.4142135623730951e0 |

### md:floats(\[1.4142135623730951e0, 1.0e0\], \[?F23, ?G23\])

| ?F23 | ?G23 |
| --- | --- |
| 1.4142135623730951e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.0)), struct('md:native', mul(decimal(5, 1), 0.0), [decimal(5, 1), 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.0)), struct('md:native', mul(decimal(5, 1), 0.0), [decimal(5, 1), 0.0]))`, ?H23)

| ?H23 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.0))`, md:native(`mul(decimal(5, 1), 0.0)`, \[0.5, 0.0e0\])\], ?I23)

| ?I23 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(1.4142135623730951, cos(0.0))`, \[1.4142135623730951e0, 0.0e0\]))

| ?M8 |
| --- |
| 1.4142135623730951e0 |

### md:eval(md:native(`mul(1.4142135623730951, cos(0.0))`, \[1.4142135623730951e0, 0.0e0\]), ?J23)

| ?J23 |
| --- |
| 1.4142135623730951e0 |

### md:all\_native(\[1.4142135623730951e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(1.4142135623730951, sin(0.0))`, \[1.4142135623730951e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(1.4142135623730951, sin(0.0))`, \[1.4142135623730951e0, 0.0e0\]), ?K23)

| ?K23 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(2.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 6.5808859910179205e0 |

### md:eval(`mul(pow(2.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?L23)

| ?L23 |
| --- |
| 6.5808859910179205e0 |

### md:eval\_args(\[`pow(2.0, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?M23)

| ?M23 |
| --- |
| \[6.5808859910179205e0, 1.0e0\] |

### md:eval(`pow(2.0, decimal(2718281828459045, 15))`, ?N23)

| ?N23 |
| --- |
| 6.5808859910179205e0 |

### md:eval\_args(\[2.0e0, 2.718281828459045\], ?O23)

| ?O23 |
| --- |
| \[2.0e0, 2.718281828459045\] |

### md:apply(pow, \[2.0e0, 2.718281828459045\], ?P23)

| ?P23 |
| --- |
| 6.5808859910179205e0 |

### md:floats(\[2.0e0, 2.718281828459045\], \[?Q23, ?R23\])

| ?Q23 | ?R23 |
| --- | --- |
| 2.0e0 | 2.718281828459045e0 |

### md:apply(mul, \[6.5808859910179205e0, 1.0e0\], ?S23)

| ?S23 |
| --- |
| 6.5808859910179205e0 |

### md:floats(\[6.5808859910179205e0, 1.0e0\], \[?T23, ?U23\])

| ?T23 | ?U23 |
| --- | --- |
| 6.5808859910179205e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.0)), struct('md:native', mul(decimal(2718281828459045, 15), 0.0), [decimal(2718281828459045, 15), 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.0)), struct('md:native', mul(decimal(2718281828459045, 15), 0.0), [decimal(2718281828459045, 15), 0.0]))`, ?V23)

| ?V23 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.0))`, md:native(`mul(decimal(2718281828459045, 15), 0.0)`, \[2.718281828459045, 0.0e0\])\], ?W23)

| ?W23 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(6.5808859910179205, cos(0.0))`, \[6.5808859910179205e0, 0.0e0\]))

| ?M8 |
| --- |
| 6.5808859910179205e0 |

### md:eval(md:native(`mul(6.5808859910179205, cos(0.0))`, \[6.5808859910179205e0, 0.0e0\]), ?X23)

| ?X23 |
| --- |
| 6.5808859910179205e0 |

### md:all\_native(\[6.5808859910179205e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(6.5808859910179205, sin(0.0))`, \[6.5808859910179205e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(6.5808859910179205, sin(0.0))`, \[6.5808859910179205e0, 0.0e0\]), ?Y23)

| ?Y23 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(2.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.0))), [decimal(3141592653589793, 15), 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(2.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.0))), [decimal(3141592653589793, 15), 0.0]))`, ?Z23)

| ?Z23 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(2.0, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.0)))`, \[3.141592653589793, 0.0e0\])\], ?A24)

| ?A24 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(2.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| 2.177586090303602e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(2.0)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?B24)

| ?B24 |
| --- |
| 2.177586090303602e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(2.0))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?C24)

| ?C24 |
| --- |
| \[2.177586090303602e0, 0.0e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), log(2.0))`, ?D24)

| ?D24 |
| --- |
| 2.177586090303602e0 |

### md:eval\_args(\[3.141592653589793, `log(2.0)`\], ?E24)

| ?E24 |
| --- |
| \[3.141592653589793, 0.6931471805599453e0\] |

### md:apply(mul, \[3.141592653589793, 0.6931471805599453e0\], ?F24)

| ?F24 |
| --- |
| 2.177586090303602e0 |

### md:floats(\[3.141592653589793, 0.6931471805599453e0\], \[?G24, ?H24\])

| ?G24 | ?H24 |
| --- | --- |
| 3.141592653589793e0 | 0.6931471805599453e0 |

### md:apply(add, \[2.177586090303602e0, 0.0e0\], ?I24)

| ?I24 |
| --- |
| 2.177586090303602e0 |

### md:floats(\[2.177586090303602e0, 0.0e0\], \[?J24, ?K24\])

| ?J24 | ?K24 |
| --- | --- |
| 2.177586090303602e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(1.0, cos(2.177586090303602))`, \[1.0e0, 2.177586090303602e0\]))

| ?M8 |
| --- |
| -0.5702332487688776e0 |

### md:eval(md:native(`mul(1.0, cos(2.177586090303602))`, \[1.0e0, 2.177586090303602e0\]), ?L24)

| ?L24 |
| --- |
| -0.5702332487688776e0 |

### md:all\_native(\[1.0e0, 2.177586090303602e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(2.177586090303602))`, \[1.0e0, 2.177586090303602e0\]))

| ?O8 |
| --- |
| 0.8214828312256388e0 |

### md:eval(md:native(`mul(1.0, sin(2.177586090303602))`, \[1.0e0, 2.177586090303602e0\]), ?M24)

| ?M24 |
| --- |
| 0.8214828312256388e0 |

### md:is(?G7, `mul(pow(2.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 0.33662253682241905e0 |

### md:eval(`mul(pow(2.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?N24)

| ?N24 |
| --- |
| 0.33662253682241905e0 |

### md:eval\_args(\[`pow(2.0, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?O24)

| ?O24 |
| --- |
| \[0.33662253682241905e0, 1.0e0\] |

### md:eval(`pow(2.0, decimal(-15707963267948966, 16))`, ?P24)

| ?P24 |
| --- |
| 0.33662253682241905e0 |

### md:eval\_args(\[2.0e0, -1.5707963267948966\], ?Q24)

| ?Q24 |
| --- |
| \[2.0e0, -1.5707963267948966\] |

### md:apply(pow, \[2.0e0, -1.5707963267948966\], ?R24)

| ?R24 |
| --- |
| 0.33662253682241905e0 |

### md:floats(\[2.0e0, -1.5707963267948966\], \[?S24, ?T24\])

| ?S24 | ?T24 |
| --- | --- |
| 2.0e0 | -1.5707963267948966e0 |

### md:apply(mul, \[0.33662253682241905e0, 1.0e0\], ?U24)

| ?U24 |
| --- |
| 0.33662253682241905e0 |

### md:floats(\[0.33662253682241905e0, 1.0e0\], \[?V24, ?W24\])

| ?V24 | ?W24 |
| --- | --- |
| 0.33662253682241905e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.0), [decimal(-15707963267948966, 16), 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.0), [decimal(-15707963267948966, 16), 0.0]))`, ?X24)

| ?X24 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.0))`, md:native(`mul(decimal(-15707963267948966, 16), 0.0)`, \[-1.5707963267948966, 0.0e0\])\], ?Y24)

| ?Y24 |
| --- |
| \[0.0e0, -0.0e0\] |

### md:is(?M8, md:native(`mul(0.33662253682241905, cos(0.0))`, \[0.33662253682241905e0, 0.0e0\]))

| ?M8 |
| --- |
| 0.33662253682241905e0 |

### md:eval(md:native(`mul(0.33662253682241905, cos(0.0))`, \[0.33662253682241905e0, 0.0e0\]), ?Z24)

| ?Z24 |
| --- |
| 0.33662253682241905e0 |

### md:all\_native(\[0.33662253682241905e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.33662253682241905, sin(0.0))`, \[0.33662253682241905e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(0.33662253682241905, sin(0.0))`, \[0.33662253682241905e0, 0.0e0\]), ?A25)

| ?A25 |
| --- |
| 0.0e0 |

### md:number(1.5707963267948966e0)

Yes.

### md:is(?G7, `mul(pow(1.0, 1), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 1), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?B25)

| ?B25 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 1)`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?C25)

| ?C25 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\]), ?D25)

| ?D25 |
| --- |
| 1.0e0 |

### md:all\_native(\[0, 1.5707963267948966e0\])

Yes.

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(1, 1.5707963267948966), [1, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 1.5707963267948966e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(1, 1.5707963267948966), [1, 1.5707963267948966]))`, ?E25)

| ?E25 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(1, 1.5707963267948966)`, \[1, 1.5707963267948966e0\])\], ?F25)

| ?F25 |
| --- |
| \[0.0e0, 1.5707963267948966e0\] |

### md:eval(md:native(`mul(1, 1.5707963267948966)`, \[1, 1.5707963267948966e0\]), ?G25)

| ?G25 |
| --- |
| 1.5707963267948966e0 |

### md:all\_native(\[1, 1.5707963267948966e0\])

Yes.

### md:apply(add, \[0.0e0, 1.5707963267948966e0\], ?H25)

| ?H25 |
| --- |
| 1.5707963267948966e0 |

### md:floats(\[0.0e0, 1.5707963267948966e0\], \[?I25, ?J25\])

| ?I25 | ?J25 |
| --- | --- |
| 0.0e0 | 1.5707963267948966e0 |

### md:floats(\[1.5707963267948966e0\], \[?K25\])

| ?K25 |
| --- |
| 1.5707963267948966e0 |

### md:is(?M8, md:native(`mul(1.0, cos(1.5707963267948966))`, \[1.0e0, 1.5707963267948966e0\]))

| ?M8 |
| --- |
| 6.123233995736766e-17 |

### md:eval(md:native(`mul(1.0, cos(1.5707963267948966))`, \[1.0e0, 1.5707963267948966e0\]), ?L25)

| ?L25 |
| --- |
| 6.123233995736766e-17 |

### md:all\_native(\[1.0e0, 1.5707963267948966e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(1.5707963267948966))`, \[1.0e0, 1.5707963267948966e0\]))

| ?O8 |
| --- |
| 1.0e0 |

### md:eval(md:native(`mul(1.0, sin(1.5707963267948966))`, \[1.0e0, 1.5707963267948966e0\]), ?M25)

| ?M25 |
| --- |
| 1.0e0 |

### md:is(?G7, `mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?N25)

| ?N25 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 2)`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?O25)

| ?O25 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(2, 1.5707963267948966), [2, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 3.141592653589793e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(2, 1.5707963267948966), [2, 1.5707963267948966]))`, ?P25)

| ?P25 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(2, 1.5707963267948966)`, \[2, 1.5707963267948966e0\])\], ?Q25)

| ?Q25 |
| --- |
| \[0.0e0, 3.141592653589793e0\] |

### md:eval(md:native(`mul(2, 1.5707963267948966)`, \[2, 1.5707963267948966e0\]), ?R25)

| ?R25 |
| --- |
| 3.141592653589793e0 |

### md:all\_native(\[2, 1.5707963267948966e0\])

Yes.

### md:apply(add, \[0.0e0, 3.141592653589793e0\], ?S25)

| ?S25 |
| --- |
| 3.141592653589793e0 |

### md:floats(\[0.0e0, 3.141592653589793e0\], \[?T25, ?U25\])

| ?T25 | ?U25 |
| --- | --- |
| 0.0e0 | 3.141592653589793e0 |

### md:floats(\[3.141592653589793e0\], \[?V25\])

| ?V25 |
| --- |
| 3.141592653589793e0 |

### md:is(?M8, md:native(`mul(1.0, cos(3.141592653589793))`, \[1.0e0, 3.141592653589793e0\]))

| ?M8 |
| --- |
| -1.0e0 |

### md:eval(md:native(`mul(1.0, cos(3.141592653589793))`, \[1.0e0, 3.141592653589793e0\]), ?W25)

| ?W25 |
| --- |
| -1.0e0 |

### md:all\_native(\[1.0e0, 3.141592653589793e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(3.141592653589793))`, \[1.0e0, 3.141592653589793e0\]))

| ?O8 |
| --- |
| 1.2246467991473532e-16 |

### md:eval(md:native(`mul(1.0, sin(3.141592653589793))`, \[1.0e0, 3.141592653589793e0\]), ?X25)

| ?X25 |
| --- |
| 1.2246467991473532e-16 |

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(1, 1.5707963267948966))), [1, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.20787957635076193e0 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(1, 1.5707963267948966))), [1, 1.5707963267948966]))`, ?Y25)

| ?Y25 |
| --- |
| 0.20787957635076193e0 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(1, 1.5707963267948966)))`, \[1, 1.5707963267948966e0\])\], ?Z25)

| ?Z25 |
| --- |
| \[1.0e0, 0.20787957635076193e0\] |

### md:eval(md:native(`exp(sub(0, mul(1, 1.5707963267948966)))`, \[1, 1.5707963267948966e0\]), ?A26)

| ?A26 |
| --- |
| 0.20787957635076193e0 |

### md:apply(mul, \[1.0e0, 0.20787957635076193e0\], ?B26)

| ?B26 |
| --- |
| 0.20787957635076193e0 |

### md:floats(\[1.0e0, 0.20787957635076193e0\], \[?C26, ?D26\])

| ?C26 | ?D26 |
| --- | --- |
| 1.0e0 | 0.20787957635076193e0 |

### md:floats(\[0.20787957635076193e0\], \[?E26\])

| ?E26 |
| --- |
| 0.20787957635076193e0 |

### md:is(?V7, `add(mul(1, log(1.0)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(1, log(1.0)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`, ?F26)

| ?F26 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(1, log(1.0))`, md:native(`mul(0, 1.5707963267948966)`, \[0, 1.5707963267948966e0\])\], ?G26)

| ?G26 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:eval(md:native(`mul(0, 1.5707963267948966)`, \[0, 1.5707963267948966e0\]), ?H26)

| ?H26 |
| --- |
| 0.0e0 |

### md:is(?M8, md:native(`mul(0.20787957635076193, cos(0.0))`, \[0.20787957635076193e0, 0.0e0\]))

| ?M8 |
| --- |
| 0.20787957635076193e0 |

### md:eval(md:native(`mul(0.20787957635076193, cos(0.0))`, \[0.20787957635076193e0, 0.0e0\]), ?I26)

| ?I26 |
| --- |
| 0.20787957635076193e0 |

### md:all\_native(\[0.20787957635076193e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.20787957635076193, sin(0.0))`, \[0.20787957635076193e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(0.20787957635076193, sin(0.0))`, \[0.20787957635076193e0, 0.0e0\]), ?J26)

| ?J26 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(1.0, -1), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, -1), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?K26)

| ?K26 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, -1)`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?L26)

| ?L26 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(-1, 1.5707963267948966), [-1, 1.5707963267948966]))`)

| ?V7 |
| --- |
| -1.5707963267948966e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(-1, 1.5707963267948966), [-1, 1.5707963267948966]))`, ?M26)

| ?M26 |
| --- |
| -1.5707963267948966e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(-1, 1.5707963267948966)`, \[-1, 1.5707963267948966e0\])\], ?N26)

| ?N26 |
| --- |
| \[0.0e0, -1.5707963267948966e0\] |

### md:eval(md:native(`mul(-1, 1.5707963267948966)`, \[-1, 1.5707963267948966e0\]), ?O26)

| ?O26 |
| --- |
| -1.5707963267948966e0 |

### md:all\_native(\[-1, 1.5707963267948966e0\])

Yes.

### md:apply(add, \[0.0e0, -1.5707963267948966e0\], ?P26)

| ?P26 |
| --- |
| -1.5707963267948966e0 |

### md:floats(\[0.0e0, -1.5707963267948966e0\], \[?Q26, ?R26\])

| ?Q26 | ?R26 |
| --- | --- |
| 0.0e0 | -1.5707963267948966e0 |

### md:floats(\[-1.5707963267948966e0\], \[?S26\])

| ?S26 |
| --- |
| -1.5707963267948966e0 |

### md:is(?M8, md:native(`mul(1.0, cos(-1.5707963267948966))`, \[1.0e0, -1.5707963267948966e0\]))

| ?M8 |
| --- |
| 6.123233995736766e-17 |

### md:eval(md:native(`mul(1.0, cos(-1.5707963267948966))`, \[1.0e0, -1.5707963267948966e0\]), ?T26)

| ?T26 |
| --- |
| 6.123233995736766e-17 |

### md:all\_native(\[1.0e0, -1.5707963267948966e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(-1.5707963267948966))`, \[1.0e0, -1.5707963267948966e0\]))

| ?O8 |
| --- |
| -1.0e0 |

### md:eval(md:native(`mul(1.0, sin(-1.5707963267948966))`, \[1.0e0, -1.5707963267948966e0\]), ?U26)

| ?U26 |
| --- |
| -1.0e0 |

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(-1, 1.5707963267948966))), [-1, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 4.810477380965351e0 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(-1, 1.5707963267948966))), [-1, 1.5707963267948966]))`, ?V26)

| ?V26 |
| --- |
| 4.810477380965351e0 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(-1, 1.5707963267948966)))`, \[-1, 1.5707963267948966e0\])\], ?W26)

| ?W26 |
| --- |
| \[1.0e0, 4.810477380965351e0\] |

### md:eval(md:native(`exp(sub(0, mul(-1, 1.5707963267948966)))`, \[-1, 1.5707963267948966e0\]), ?X26)

| ?X26 |
| --- |
| 4.810477380965351e0 |

### md:apply(mul, \[1.0e0, 4.810477380965351e0\], ?Y26)

| ?Y26 |
| --- |
| 4.810477380965351e0 |

### md:floats(\[1.0e0, 4.810477380965351e0\], \[?Z26, ?A27\])

| ?Z26 | ?A27 |
| --- | --- |
| 1.0e0 | 4.810477380965351e0 |

### md:floats(\[4.810477380965351e0\], \[?B27\])

| ?B27 |
| --- |
| 4.810477380965351e0 |

### md:is(?V7, `add(mul(-1, log(1.0)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(-1, log(1.0)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`, ?C27)

| ?C27 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(-1, log(1.0))`, md:native(`mul(0, 1.5707963267948966)`, \[0, 1.5707963267948966e0\])\], ?D27)

| ?D27 |
| --- |
| \[-0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(4.810477380965351, cos(0.0))`, \[4.810477380965351e0, 0.0e0\]))

| ?M8 |
| --- |
| 4.810477380965351e0 |

### md:eval(md:native(`mul(4.810477380965351, cos(0.0))`, \[4.810477380965351e0, 0.0e0\]), ?E27)

| ?E27 |
| --- |
| 4.810477380965351e0 |

### md:all\_native(\[4.810477380965351e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(4.810477380965351, sin(0.0))`, \[4.810477380965351e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(4.810477380965351, sin(0.0))`, \[4.810477380965351e0, 0.0e0\]), ?F27)

| ?F27 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(1, 1.5707963267948966))), [1, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.20787957635076193e0 |

### md:eval(`mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(1, 1.5707963267948966))), [1, 1.5707963267948966]))`, ?G27)

| ?G27 |
| --- |
| 0.20787957635076193e0 |

### md:eval\_args(\[`pow(1.0, 2)`, md:native(`exp(sub(0, mul(1, 1.5707963267948966)))`, \[1, 1.5707963267948966e0\])\], ?H27)

| ?H27 |
| --- |
| \[1.0e0, 0.20787957635076193e0\] |

### md:is(?V7, `add(mul(1, log(1.0)), struct('md:native', mul(2, 1.5707963267948966), [2, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 3.141592653589793e0 |

### md:eval(`add(mul(1, log(1.0)), struct('md:native', mul(2, 1.5707963267948966), [2, 1.5707963267948966]))`, ?I27)

| ?I27 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[`mul(1, log(1.0))`, md:native(`mul(2, 1.5707963267948966)`, \[2, 1.5707963267948966e0\])\], ?J27)

| ?J27 |
| --- |
| \[0.0e0, 3.141592653589793e0\] |

### md:is(?M8, md:native(`mul(0.20787957635076193, cos(3.141592653589793))`, \[0.20787957635076193e0, 3.141592653589793e0\]))

| ?M8 |
| --- |
| -0.20787957635076193e0 |

### md:eval(md:native(`mul(0.20787957635076193, cos(3.141592653589793))`, \[0.20787957635076193e0, 3.141592653589793e0\]), ?K27)

| ?K27 |
| --- |
| -0.20787957635076193e0 |

### md:all\_native(\[0.20787957635076193e0, 3.141592653589793e0\])

Yes.

### md:is(?O8, md:native(`mul(0.20787957635076193, sin(3.141592653589793))`, \[0.20787957635076193e0, 3.141592653589793e0\]))

| ?O8 |
| --- |
| 2.545790577860684e-17 |

### md:eval(md:native(`mul(0.20787957635076193, sin(3.141592653589793))`, \[0.20787957635076193e0, 3.141592653589793e0\]), ?L27)

| ?L27 |
| --- |
| 2.545790577860684e-17 |

### md:is(?G7, `mul(pow(1.0, -2), struct('md:native', exp(sub(0, mul(-1, 1.5707963267948966))), [-1, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 4.810477380965351e0 |

### md:eval(`mul(pow(1.0, -2), struct('md:native', exp(sub(0, mul(-1, 1.5707963267948966))), [-1, 1.5707963267948966]))`, ?M27)

| ?M27 |
| --- |
| 4.810477380965351e0 |

### md:eval\_args(\[`pow(1.0, -2)`, md:native(`exp(sub(0, mul(-1, 1.5707963267948966)))`, \[-1, 1.5707963267948966e0\])\], ?N27)

| ?N27 |
| --- |
| \[1.0e0, 4.810477380965351e0\] |

### md:is(?V7, `add(mul(-1, log(1.0)), struct('md:native', mul(-2, 1.5707963267948966), [-2, 1.5707963267948966]))`)

| ?V7 |
| --- |
| -3.141592653589793e0 |

### md:eval(`add(mul(-1, log(1.0)), struct('md:native', mul(-2, 1.5707963267948966), [-2, 1.5707963267948966]))`, ?O27)

| ?O27 |
| --- |
| -3.141592653589793e0 |

### md:eval\_args(\[`mul(-1, log(1.0))`, md:native(`mul(-2, 1.5707963267948966)`, \[-2, 1.5707963267948966e0\])\], ?P27)

| ?P27 |
| --- |
| \[-0.0e0, -3.141592653589793e0\] |

### md:eval(md:native(`mul(-2, 1.5707963267948966)`, \[-2, 1.5707963267948966e0\]), ?Q27)

| ?Q27 |
| --- |
| -3.141592653589793e0 |

### md:all\_native(\[-2, 1.5707963267948966e0\])

Yes.

### md:apply(add, \[-0.0e0, -3.141592653589793e0\], ?R27)

| ?R27 |
| --- |
| -3.141592653589793e0 |

### md:floats(\[-0.0e0, -3.141592653589793e0\], \[?S27, ?T27\])

| ?S27 | ?T27 |
| --- | --- |
| -0.0e0 | -3.141592653589793e0 |

### md:floats(\[-3.141592653589793e0\], \[?U27\])

| ?U27 |
| --- |
| -3.141592653589793e0 |

### md:is(?M8, md:native(`mul(4.810477380965351, cos(-3.141592653589793))`, \[4.810477380965351e0, -3.141592653589793e0\]))

| ?M8 |
| --- |
| -4.810477380965351e0 |

### md:eval(md:native(`mul(4.810477380965351, cos(-3.141592653589793))`, \[4.810477380965351e0, -3.141592653589793e0\]), ?V27)

| ?V27 |
| --- |
| -4.810477380965351e0 |

### md:all\_native(\[4.810477380965351e0, -3.141592653589793e0\])

Yes.

### md:is(?O8, md:native(`mul(4.810477380965351, sin(-3.141592653589793))`, \[4.810477380965351e0, -3.141592653589793e0\]))

| ?O8 |
| --- |
| -5.89113572696996e-16 |

### md:eval(md:native(`mul(4.810477380965351, sin(-3.141592653589793))`, \[4.810477380965351e0, -3.141592653589793e0\]), ?W27)

| ?W27 |
| --- |
| -5.89113572696996e-16 |

### md:is(?G7, `mul(pow(1.0, 3), struct('md:native', exp(sub(0, mul(4, 1.5707963267948966))), [4, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.0018674427317079893e0 |

### md:eval(`mul(pow(1.0, 3), struct('md:native', exp(sub(0, mul(4, 1.5707963267948966))), [4, 1.5707963267948966]))`, ?X27)

| ?X27 |
| --- |
| 0.0018674427317079893e0 |

### md:eval\_args(\[`pow(1.0, 3)`, md:native(`exp(sub(0, mul(4, 1.5707963267948966)))`, \[4, 1.5707963267948966e0\])\], ?Y27)

| ?Y27 |
| --- |
| \[1.0e0, 0.0018674427317079893e0\] |

### md:eval(md:native(`exp(sub(0, mul(4, 1.5707963267948966)))`, \[4, 1.5707963267948966e0\]), ?Z27)

| ?Z27 |
| --- |
| 0.0018674427317079893e0 |

### md:all\_native(\[4, 1.5707963267948966e0\])

Yes.

### md:apply(mul, \[1.0e0, 0.0018674427317079893e0\], ?A28)

| ?A28 |
| --- |
| 0.0018674427317079893e0 |

### md:floats(\[1.0e0, 0.0018674427317079893e0\], \[?B28, ?C28\])

| ?B28 | ?C28 |
| --- | --- |
| 1.0e0 | 0.0018674427317079893e0 |

### md:floats(\[0.0018674427317079893e0\], \[?D28\])

| ?D28 |
| --- |
| 0.0018674427317079893e0 |

### md:is(?V7, `add(mul(4, log(1.0)), struct('md:native', mul(3, 1.5707963267948966), [3, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 4.71238898038469e0 |

### md:eval(`add(mul(4, log(1.0)), struct('md:native', mul(3, 1.5707963267948966), [3, 1.5707963267948966]))`, ?E28)

| ?E28 |
| --- |
| 4.71238898038469e0 |

### md:eval\_args(\[`mul(4, log(1.0))`, md:native(`mul(3, 1.5707963267948966)`, \[3, 1.5707963267948966e0\])\], ?F28)

| ?F28 |
| --- |
| \[0.0e0, 4.71238898038469e0\] |

### md:eval(md:native(`mul(3, 1.5707963267948966)`, \[3, 1.5707963267948966e0\]), ?G28)

| ?G28 |
| --- |
| 4.71238898038469e0 |

### md:all\_native(\[3, 1.5707963267948966e0\])

Yes.

### md:apply(add, \[0.0e0, 4.71238898038469e0\], ?H28)

| ?H28 |
| --- |
| 4.71238898038469e0 |

### md:floats(\[0.0e0, 4.71238898038469e0\], \[?I28, ?J28\])

| ?I28 | ?J28 |
| --- | --- |
| 0.0e0 | 4.71238898038469e0 |

### md:floats(\[4.71238898038469e0\], \[?K28\])

| ?K28 |
| --- |
| 4.71238898038469e0 |

### md:is(?M8, md:native(`mul(0.0018674427317079893, cos(4.71238898038469))`, \[0.0018674427317079893e0, 4.71238898038469e0\]))

| ?M8 |
| --- |
| -3.4304366459657674e-19 |

### md:eval(md:native(`mul(0.0018674427317079893, cos(4.71238898038469))`, \[0.0018674427317079893e0, 4.71238898038469e0\]), ?L28)

| ?L28 |
| --- |
| -3.4304366459657674e-19 |

### md:all\_native(\[0.0018674427317079893e0, 4.71238898038469e0\])

Yes.

### md:is(?O8, md:native(`mul(0.0018674427317079893, sin(4.71238898038469))`, \[0.0018674427317079893e0, 4.71238898038469e0\]))

| ?O8 |
| --- |
| -0.0018674427317079893e0 |

### md:eval(md:native(`mul(0.0018674427317079893, sin(4.71238898038469))`, \[0.0018674427317079893e0, 4.71238898038469e0\]), ?M28)

| ?M28 |
| --- |
| -0.0018674427317079893e0 |

### md:is(?G7, `mul(pow(1.0, -4), struct('md:native', exp(sub(0, mul(3, 1.5707963267948966))), [3, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.008983291021129429e0 |

### md:eval(`mul(pow(1.0, -4), struct('md:native', exp(sub(0, mul(3, 1.5707963267948966))), [3, 1.5707963267948966]))`, ?N28)

| ?N28 |
| --- |
| 0.008983291021129429e0 |

### md:eval\_args(\[`pow(1.0, -4)`, md:native(`exp(sub(0, mul(3, 1.5707963267948966)))`, \[3, 1.5707963267948966e0\])\], ?O28)

| ?O28 |
| --- |
| \[1.0e0, 0.008983291021129429e0\] |

### md:eval(md:native(`exp(sub(0, mul(3, 1.5707963267948966)))`, \[3, 1.5707963267948966e0\]), ?P28)

| ?P28 |
| --- |
| 0.008983291021129429e0 |

### md:apply(mul, \[1.0e0, 0.008983291021129429e0\], ?Q28)

| ?Q28 |
| --- |
| 0.008983291021129429e0 |

### md:floats(\[1.0e0, 0.008983291021129429e0\], \[?R28, ?S28\])

| ?R28 | ?S28 |
| --- | --- |
| 1.0e0 | 0.008983291021129429e0 |

### md:floats(\[0.008983291021129429e0\], \[?T28\])

| ?T28 |
| --- |
| 0.008983291021129429e0 |

### md:is(?V7, `add(mul(3, log(1.0)), struct('md:native', mul(-4, 1.5707963267948966), [-4, 1.5707963267948966]))`)

| ?V7 |
| --- |
| -6.283185307179586e0 |

### md:eval(`add(mul(3, log(1.0)), struct('md:native', mul(-4, 1.5707963267948966), [-4, 1.5707963267948966]))`, ?U28)

| ?U28 |
| --- |
| -6.283185307179586e0 |

### md:eval\_args(\[`mul(3, log(1.0))`, md:native(`mul(-4, 1.5707963267948966)`, \[-4, 1.5707963267948966e0\])\], ?V28)

| ?V28 |
| --- |
| \[0.0e0, -6.283185307179586e0\] |

### md:eval(md:native(`mul(-4, 1.5707963267948966)`, \[-4, 1.5707963267948966e0\]), ?W28)

| ?W28 |
| --- |
| -6.283185307179586e0 |

### md:all\_native(\[-4, 1.5707963267948966e0\])

Yes.

### md:apply(add, \[0.0e0, -6.283185307179586e0\], ?X28)

| ?X28 |
| --- |
| -6.283185307179586e0 |

### md:floats(\[0.0e0, -6.283185307179586e0\], \[?Y28, ?Z28\])

| ?Y28 | ?Z28 |
| --- | --- |
| 0.0e0 | -6.283185307179586e0 |

### md:floats(\[-6.283185307179586e0\], \[?A29\])

| ?A29 |
| --- |
| -6.283185307179586e0 |

### md:is(?M8, md:native(`mul(0.008983291021129429, cos(-6.283185307179586))`, \[0.008983291021129429e0, -6.283185307179586e0\]))

| ?M8 |
| --- |
| 0.008983291021129429e0 |

### md:eval(md:native(`mul(0.008983291021129429, cos(-6.283185307179586))`, \[0.008983291021129429e0, -6.283185307179586e0\]), ?B29)

| ?B29 |
| --- |
| 0.008983291021129429e0 |

### md:all\_native(\[0.008983291021129429e0, -6.283185307179586e0\])

Yes.

### md:is(?O8, md:native(`mul(0.008983291021129429, sin(-6.283185307179586))`, \[0.008983291021129429e0, -6.283185307179586e0\]))

| ?O8 |
| --- |
| 2.2002717189670626e-18 |

### md:eval(md:native(`mul(0.008983291021129429, sin(-6.283185307179586))`, \[0.008983291021129429e0, -6.283185307179586e0\]), ?C29)

| ?C29 |
| --- |
| 2.2002717189670626e-18 |

### md:is(?G7, `mul(pow(1.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?D29)

| ?D29 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?E29)

| ?E29 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(5, 1), 1.5707963267948966), [decimal(5, 1), 1.5707963267948966]))`)

| ?V7 |
| --- |
| 0.7853981633974483e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(5, 1), 1.5707963267948966), [decimal(5, 1), 1.5707963267948966]))`, ?F29)

| ?F29 |
| --- |
| 0.7853981633974483e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(5, 1), 1.5707963267948966)`, \[0.5, 1.5707963267948966e0\])\], ?G29)

| ?G29 |
| --- |
| \[0.0e0, 0.7853981633974483e0\] |

### md:eval(md:native(`mul(decimal(5, 1), 1.5707963267948966)`, \[0.5, 1.5707963267948966e0\]), ?H29)

| ?H29 |
| --- |
| 0.7853981633974483e0 |

### md:all\_native(\[0.5, 1.5707963267948966e0\])

No.

### md:eval(`mul(decimal(5, 1), 1.5707963267948966)`, ?I29)

| ?I29 |
| --- |
| 0.7853981633974483e0 |

### md:eval\_args(\[0.5, 1.5707963267948966e0\], ?J29)

| ?J29 |
| --- |
| \[0.5, 1.5707963267948966e0\] |

### md:apply(mul, \[0.5, 1.5707963267948966e0\], ?K29)

| ?K29 |
| --- |
| 0.7853981633974483e0 |

### md:floats(\[0.5, 1.5707963267948966e0\], \[?L29, ?M29\])

| ?L29 | ?M29 |
| --- | --- |
| 0.5e0 | 1.5707963267948966e0 |

### md:apply(add, \[0.0e0, 0.7853981633974483e0\], ?N29)

| ?N29 |
| --- |
| 0.7853981633974483e0 |

### md:floats(\[0.0e0, 0.7853981633974483e0\], \[?O29, ?P29\])

| ?O29 | ?P29 |
| --- | --- |
| 0.0e0 | 0.7853981633974483e0 |

### md:floats(\[0.7853981633974483e0\], \[?Q29\])

| ?Q29 |
| --- |
| 0.7853981633974483e0 |

### md:is(?M8, md:native(`mul(1.0, cos(0.7853981633974483))`, \[1.0e0, 0.7853981633974483e0\]))

| ?M8 |
| --- |
| 0.7071067811865476e0 |

### md:eval(md:native(`mul(1.0, cos(0.7853981633974483))`, \[1.0e0, 0.7853981633974483e0\]), ?R29)

| ?R29 |
| --- |
| 0.7071067811865476e0 |

### md:all\_native(\[1.0e0, 0.7853981633974483e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(0.7853981633974483))`, \[1.0e0, 0.7853981633974483e0\]))

| ?O8 |
| --- |
| 0.7071067811865475e0 |

### md:eval(md:native(`mul(1.0, sin(0.7853981633974483))`, \[1.0e0, 0.7853981633974483e0\]), ?S29)

| ?S29 |
| --- |
| 0.7071067811865475e0 |

### md:is(?G7, `mul(pow(1.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?T29)

| ?T29 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?U29)

| ?U29 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(2718281828459045, 15), 1.5707963267948966), [decimal(2718281828459045, 15), 1.5707963267948966]))`)

| ?V7 |
| --- |
| 4.269867111336783e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(2718281828459045, 15), 1.5707963267948966), [decimal(2718281828459045, 15), 1.5707963267948966]))`, ?V29)

| ?V29 |
| --- |
| 4.269867111336783e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(2718281828459045, 15), 1.5707963267948966)`, \[2.718281828459045, 1.5707963267948966e0\])\], ?W29)

| ?W29 |
| --- |
| \[0.0e0, 4.269867111336783e0\] |

### md:eval(md:native(`mul(decimal(2718281828459045, 15), 1.5707963267948966)`, \[2.718281828459045, 1.5707963267948966e0\]), ?X29)

| ?X29 |
| --- |
| 4.269867111336783e0 |

### md:all\_native(\[2.718281828459045, 1.5707963267948966e0\])

No.

### md:eval(`mul(decimal(2718281828459045, 15), 1.5707963267948966)`, ?Y29)

| ?Y29 |
| --- |
| 4.269867111336783e0 |

### md:eval\_args(\[2.718281828459045, 1.5707963267948966e0\], ?Z29)

| ?Z29 |
| --- |
| \[2.718281828459045, 1.5707963267948966e0\] |

### md:apply(mul, \[2.718281828459045, 1.5707963267948966e0\], ?A30)

| ?A30 |
| --- |
| 4.269867111336783e0 |

### md:floats(\[2.718281828459045, 1.5707963267948966e0\], \[?B30, ?C30\])

| ?B30 | ?C30 |
| --- | --- |
| 2.718281828459045e0 | 1.5707963267948966e0 |

### md:apply(add, \[0.0e0, 4.269867111336783e0\], ?D30)

| ?D30 |
| --- |
| 4.269867111336783e0 |

### md:floats(\[0.0e0, 4.269867111336783e0\], \[?E30, ?F30\])

| ?E30 | ?F30 |
| --- | --- |
| 0.0e0 | 4.269867111336783e0 |

### md:floats(\[4.269867111336783e0\], \[?G30\])

| ?G30 |
| --- |
| 4.269867111336783e0 |

### md:is(?M8, md:native(`mul(1.0, cos(4.269867111336783))`, \[1.0e0, 4.269867111336783e0\]))

| ?M8 |
| --- |
| -0.4282197734138283e0 |

### md:eval(md:native(`mul(1.0, cos(4.269867111336783))`, \[1.0e0, 4.269867111336783e0\]), ?H30)

| ?H30 |
| --- |
| -0.4282197734138283e0 |

### md:all\_native(\[1.0e0, 4.269867111336783e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(4.269867111336783))`, \[1.0e0, 4.269867111336783e0\]))

| ?O8 |
| --- |
| -0.9036746237763953e0 |

### md:eval(md:native(`mul(1.0, sin(4.269867111336783))`, \[1.0e0, 4.269867111336783e0\]), ?I30)

| ?I30 |
| --- |
| -0.9036746237763953e0 |

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 1.5707963267948966))), [decimal(3141592653589793, 15), 1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.007191883355826368e0 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 1.5707963267948966))), [decimal(3141592653589793, 15), 1.5707963267948966]))`, ?J30)

| ?J30 |
| --- |
| 0.007191883355826368e0 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 1.5707963267948966)))`, \[3.141592653589793, 1.5707963267948966e0\])\], ?K30)

| ?K30 |
| --- |
| \[1.0e0, 0.007191883355826368e0\] |

### md:eval(md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 1.5707963267948966)))`, \[3.141592653589793, 1.5707963267948966e0\]), ?L30)

| ?L30 |
| --- |
| 0.007191883355826368e0 |

### md:all\_native(\[3.141592653589793, 1.5707963267948966e0\])

No.

### md:eval(`exp(sub(0, mul(decimal(3141592653589793, 15), 1.5707963267948966)))`, ?M30)

| ?M30 |
| --- |
| 0.007191883355826368e0 |

### md:eval\_args(\[`sub(0, mul(decimal(3141592653589793, 15), 1.5707963267948966))`\], ?N30)

| ?N30 |
| --- |
| \[-4.934802200544679e0\] |

### md:eval(`sub(0, mul(decimal(3141592653589793, 15), 1.5707963267948966))`, ?O30)

| ?O30 |
| --- |
| -4.934802200544679e0 |

### md:eval\_args(\[0, `mul(decimal(3141592653589793, 15), 1.5707963267948966)`\], ?P30)

| ?P30 |
| --- |
| \[0, 4.934802200544679e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), 1.5707963267948966)`, ?Q30)

| ?Q30 |
| --- |
| 4.934802200544679e0 |

### md:eval\_args(\[3.141592653589793, 1.5707963267948966e0\], ?R30)

| ?R30 |
| --- |
| \[3.141592653589793, 1.5707963267948966e0\] |

### md:apply(mul, \[3.141592653589793, 1.5707963267948966e0\], ?S30)

| ?S30 |
| --- |
| 4.934802200544679e0 |

### md:floats(\[3.141592653589793, 1.5707963267948966e0\], \[?T30, ?U30\])

| ?T30 | ?U30 |
| --- | --- |
| 3.141592653589793e0 | 1.5707963267948966e0 |

### md:apply(sub, \[0, 4.934802200544679e0\], ?V30)

| ?V30 |
| --- |
| -4.934802200544679e0 |

### md:floats(\[0, 4.934802200544679e0\], \[?W30, ?X30\])

| ?W30 | ?X30 |
| --- | --- |
| 0.0e0 | 4.934802200544679e0 |

### md:floats(\[4.934802200544679e0\], \[?Y30\])

| ?Y30 |
| --- |
| 4.934802200544679e0 |

### md:apply(exp, \[-4.934802200544679e0\], ?Z30)

| ?Z30 |
| --- |
| 0.007191883355826368e0 |

### md:floats(\[-4.934802200544679e0\], \[?A31\])

| ?A31 |
| --- |
| -4.934802200544679e0 |

### md:apply(mul, \[1.0e0, 0.007191883355826368e0\], ?B31)

| ?B31 |
| --- |
| 0.007191883355826368e0 |

### md:floats(\[1.0e0, 0.007191883355826368e0\], \[?C31, ?D31\])

| ?C31 | ?D31 |
| --- | --- |
| 1.0e0 | 0.007191883355826368e0 |

### md:floats(\[0.007191883355826368e0\], \[?E31\])

| ?E31 |
| --- |
| 0.007191883355826368e0 |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(1.0)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(1.0)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`, ?F31)

| ?F31 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(1.0))`, md:native(`mul(0, 1.5707963267948966)`, \[0, 1.5707963267948966e0\])\], ?G31)

| ?G31 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(0.007191883355826368, cos(0.0))`, \[0.007191883355826368e0, 0.0e0\]))

| ?M8 |
| --- |
| 0.007191883355826368e0 |

### md:eval(md:native(`mul(0.007191883355826368, cos(0.0))`, \[0.007191883355826368e0, 0.0e0\]), ?H31)

| ?H31 |
| --- |
| 0.007191883355826368e0 |

### md:all\_native(\[0.007191883355826368e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.007191883355826368, sin(0.0))`, \[0.007191883355826368e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(0.007191883355826368, sin(0.0))`, \[0.007191883355826368e0, 0.0e0\]), ?I31)

| ?I31 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(1.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?J31)

| ?J31 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?K31)

| ?K31 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 1.5707963267948966), [decimal(-15707963267948966, 16), 1.5707963267948966]))`)

| ?V7 |
| --- |
| -2.4674011002723395e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 1.5707963267948966), [decimal(-15707963267948966, 16), 1.5707963267948966]))`, ?L31)

| ?L31 |
| --- |
| -2.4674011002723395e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(-15707963267948966, 16), 1.5707963267948966)`, \[-1.5707963267948966, 1.5707963267948966e0\])\], ?M31)

| ?M31 |
| --- |
| \[0.0e0, -2.4674011002723395e0\] |

### md:eval(md:native(`mul(decimal(-15707963267948966, 16), 1.5707963267948966)`, \[-1.5707963267948966, 1.5707963267948966e0\]), ?N31)

| ?N31 |
| --- |
| -2.4674011002723395e0 |

### md:all\_native(\[-1.5707963267948966, 1.5707963267948966e0\])

No.

### md:eval(`mul(decimal(-15707963267948966, 16), 1.5707963267948966)`, ?O31)

| ?O31 |
| --- |
| -2.4674011002723395e0 |

### md:eval\_args(\[-1.5707963267948966, 1.5707963267948966e0\], ?P31)

| ?P31 |
| --- |
| \[-1.5707963267948966, 1.5707963267948966e0\] |

### md:apply(mul, \[-1.5707963267948966, 1.5707963267948966e0\], ?Q31)

| ?Q31 |
| --- |
| -2.4674011002723395e0 |

### md:floats(\[-1.5707963267948966, 1.5707963267948966e0\], \[?R31, ?S31\])

| ?R31 | ?S31 |
| --- | --- |
| -1.5707963267948966e0 | 1.5707963267948966e0 |

### md:apply(add, \[0.0e0, -2.4674011002723395e0\], ?T31)

| ?T31 |
| --- |
| -2.4674011002723395e0 |

### md:floats(\[0.0e0, -2.4674011002723395e0\], \[?U31, ?V31\])

| ?U31 | ?V31 |
| --- | --- |
| 0.0e0 | -2.4674011002723395e0 |

### md:floats(\[-2.4674011002723395e0\], \[?W31\])

| ?W31 |
| --- |
| -2.4674011002723395e0 |

### md:is(?M8, md:native(`mul(1.0, cos(-2.4674011002723395))`, \[1.0e0, -2.4674011002723395e0\]))

| ?M8 |
| --- |
| -0.7812118921104881e0 |

### md:eval(md:native(`mul(1.0, cos(-2.4674011002723395))`, \[1.0e0, -2.4674011002723395e0\]), ?X31)

| ?X31 |
| --- |
| -0.7812118921104881e0 |

### md:all\_native(\[1.0e0, -2.4674011002723395e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(-2.4674011002723395))`, \[1.0e0, -2.4674011002723395e0\]))

| ?O8 |
| --- |
| -0.6242659526396992e0 |

### md:eval(md:native(`mul(1.0, sin(-2.4674011002723395))`, \[1.0e0, -2.4674011002723395e0\]), ?Y31)

| ?Y31 |
| --- |
| -0.6242659526396992e0 |

### md:number(3.141592653589793e0)

Yes.

### md:is(?G7, `mul(pow(1.0, 1), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 1), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?Z31)

| ?Z31 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 1)`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?A32)

| ?A32 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\]), ?B32)

| ?B32 |
| --- |
| 1.0e0 |

### md:all\_native(\[0, 3.141592653589793e0\])

Yes.

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(1, 3.141592653589793), [1, 3.141592653589793]))`)

| ?V7 |
| --- |
| 3.141592653589793e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(1, 3.141592653589793), [1, 3.141592653589793]))`, ?C32)

| ?C32 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(1, 3.141592653589793)`, \[1, 3.141592653589793e0\])\], ?D32)

| ?D32 |
| --- |
| \[0.0e0, 3.141592653589793e0\] |

### md:eval(md:native(`mul(1, 3.141592653589793)`, \[1, 3.141592653589793e0\]), ?E32)

| ?E32 |
| --- |
| 3.141592653589793e0 |

### md:all\_native(\[1, 3.141592653589793e0\])

Yes.

### md:is(?G7, `mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?F32)

| ?F32 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 2)`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?G32)

| ?G32 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(2, 3.141592653589793), [2, 3.141592653589793]))`)

| ?V7 |
| --- |
| 6.283185307179586e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(2, 3.141592653589793), [2, 3.141592653589793]))`, ?H32)

| ?H32 |
| --- |
| 6.283185307179586e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(2, 3.141592653589793)`, \[2, 3.141592653589793e0\])\], ?I32)

| ?I32 |
| --- |
| \[0.0e0, 6.283185307179586e0\] |

### md:eval(md:native(`mul(2, 3.141592653589793)`, \[2, 3.141592653589793e0\]), ?J32)

| ?J32 |
| --- |
| 6.283185307179586e0 |

### md:all\_native(\[2, 3.141592653589793e0\])

Yes.

### md:apply(add, \[0.0e0, 6.283185307179586e0\], ?K32)

| ?K32 |
| --- |
| 6.283185307179586e0 |

### md:floats(\[0.0e0, 6.283185307179586e0\], \[?L32, ?M32\])

| ?L32 | ?M32 |
| --- | --- |
| 0.0e0 | 6.283185307179586e0 |

### md:floats(\[6.283185307179586e0\], \[?N32\])

| ?N32 |
| --- |
| 6.283185307179586e0 |

### md:is(?M8, md:native(`mul(1.0, cos(6.283185307179586))`, \[1.0e0, 6.283185307179586e0\]))

| ?M8 |
| --- |
| 1.0e0 |

### md:eval(md:native(`mul(1.0, cos(6.283185307179586))`, \[1.0e0, 6.283185307179586e0\]), ?O32)

| ?O32 |
| --- |
| 1.0e0 |

### md:all\_native(\[1.0e0, 6.283185307179586e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(6.283185307179586))`, \[1.0e0, 6.283185307179586e0\]))

| ?O8 |
| --- |
| -2.4492935982947064e-16 |

### md:eval(md:native(`mul(1.0, sin(6.283185307179586))`, \[1.0e0, 6.283185307179586e0\]), ?P32)

| ?P32 |
| --- |
| -2.4492935982947064e-16 |

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(1, 3.141592653589793))), [1, 3.141592653589793]))`)

| ?G7 |
| --- |
| 0.04321391826377226e0 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(1, 3.141592653589793))), [1, 3.141592653589793]))`, ?Q32)

| ?Q32 |
| --- |
| 0.04321391826377226e0 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(1, 3.141592653589793)))`, \[1, 3.141592653589793e0\])\], ?R32)

| ?R32 |
| --- |
| \[1.0e0, 0.04321391826377226e0\] |

### md:eval(md:native(`exp(sub(0, mul(1, 3.141592653589793)))`, \[1, 3.141592653589793e0\]), ?S32)

| ?S32 |
| --- |
| 0.04321391826377226e0 |

### md:apply(mul, \[1.0e0, 0.04321391826377226e0\], ?T32)

| ?T32 |
| --- |
| 0.04321391826377226e0 |

### md:floats(\[1.0e0, 0.04321391826377226e0\], \[?U32, ?V32\])

| ?U32 | ?V32 |
| --- | --- |
| 1.0e0 | 0.04321391826377226e0 |

### md:floats(\[0.04321391826377226e0\], \[?W32\])

| ?W32 |
| --- |
| 0.04321391826377226e0 |

### md:is(?V7, `add(mul(1, log(1.0)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(1, log(1.0)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`, ?X32)

| ?X32 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(1, log(1.0))`, md:native(`mul(0, 3.141592653589793)`, \[0, 3.141592653589793e0\])\], ?Y32)

| ?Y32 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:eval(md:native(`mul(0, 3.141592653589793)`, \[0, 3.141592653589793e0\]), ?Z32)

| ?Z32 |
| --- |
| 0.0e0 |

### md:is(?M8, md:native(`mul(0.04321391826377226, cos(0.0))`, \[0.04321391826377226e0, 0.0e0\]))

| ?M8 |
| --- |
| 0.04321391826377226e0 |

### md:eval(md:native(`mul(0.04321391826377226, cos(0.0))`, \[0.04321391826377226e0, 0.0e0\]), ?A33)

| ?A33 |
| --- |
| 0.04321391826377226e0 |

### md:all\_native(\[0.04321391826377226e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.04321391826377226, sin(0.0))`, \[0.04321391826377226e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(0.04321391826377226, sin(0.0))`, \[0.04321391826377226e0, 0.0e0\]), ?B33)

| ?B33 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(1.0, -1), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, -1), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?C33)

| ?C33 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, -1)`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?D33)

| ?D33 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(-1, 3.141592653589793), [-1, 3.141592653589793]))`)

| ?V7 |
| --- |
| -3.141592653589793e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(-1, 3.141592653589793), [-1, 3.141592653589793]))`, ?E33)

| ?E33 |
| --- |
| -3.141592653589793e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(-1, 3.141592653589793)`, \[-1, 3.141592653589793e0\])\], ?F33)

| ?F33 |
| --- |
| \[0.0e0, -3.141592653589793e0\] |

### md:eval(md:native(`mul(-1, 3.141592653589793)`, \[-1, 3.141592653589793e0\]), ?G33)

| ?G33 |
| --- |
| -3.141592653589793e0 |

### md:all\_native(\[-1, 3.141592653589793e0\])

Yes.

### md:apply(add, \[0.0e0, -3.141592653589793e0\], ?H33)

| ?H33 |
| --- |
| -3.141592653589793e0 |

### md:floats(\[0.0e0, -3.141592653589793e0\], \[?I33, ?J33\])

| ?I33 | ?J33 |
| --- | --- |
| 0.0e0 | -3.141592653589793e0 |

### md:is(?M8, md:native(`mul(1.0, cos(-3.141592653589793))`, \[1.0e0, -3.141592653589793e0\]))

| ?M8 |
| --- |
| -1.0e0 |

### md:eval(md:native(`mul(1.0, cos(-3.141592653589793))`, \[1.0e0, -3.141592653589793e0\]), ?K33)

| ?K33 |
| --- |
| -1.0e0 |

### md:all\_native(\[1.0e0, -3.141592653589793e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(-3.141592653589793))`, \[1.0e0, -3.141592653589793e0\]))

| ?O8 |
| --- |
| -1.2246467991473532e-16 |

### md:eval(md:native(`mul(1.0, sin(-3.141592653589793))`, \[1.0e0, -3.141592653589793e0\]), ?L33)

| ?L33 |
| --- |
| -1.2246467991473532e-16 |

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(-1, 3.141592653589793))), [-1, 3.141592653589793]))`)

| ?G7 |
| --- |
| 23.140692632779267e0 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(-1, 3.141592653589793))), [-1, 3.141592653589793]))`, ?M33)

| ?M33 |
| --- |
| 23.140692632779267e0 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(-1, 3.141592653589793)))`, \[-1, 3.141592653589793e0\])\], ?N33)

| ?N33 |
| --- |
| \[1.0e0, 23.140692632779267e0\] |

### md:eval(md:native(`exp(sub(0, mul(-1, 3.141592653589793)))`, \[-1, 3.141592653589793e0\]), ?O33)

| ?O33 |
| --- |
| 23.140692632779267e0 |

### md:apply(mul, \[1.0e0, 23.140692632779267e0\], ?P33)

| ?P33 |
| --- |
| 23.140692632779267e0 |

### md:floats(\[1.0e0, 23.140692632779267e0\], \[?Q33, ?R33\])

| ?Q33 | ?R33 |
| --- | --- |
| 1.0e0 | 23.140692632779267e0 |

### md:floats(\[23.140692632779267e0\], \[?S33\])

| ?S33 |
| --- |
| 23.140692632779267e0 |

### md:is(?V7, `add(mul(-1, log(1.0)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(-1, log(1.0)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`, ?T33)

| ?T33 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(-1, log(1.0))`, md:native(`mul(0, 3.141592653589793)`, \[0, 3.141592653589793e0\])\], ?U33)

| ?U33 |
| --- |
| \[-0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(23.140692632779267, cos(0.0))`, \[23.140692632779267e0, 0.0e0\]))

| ?M8 |
| --- |
| 23.140692632779267e0 |

### md:eval(md:native(`mul(23.140692632779267, cos(0.0))`, \[23.140692632779267e0, 0.0e0\]), ?V33)

| ?V33 |
| --- |
| 23.140692632779267e0 |

### md:all\_native(\[23.140692632779267e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(23.140692632779267, sin(0.0))`, \[23.140692632779267e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(23.140692632779267, sin(0.0))`, \[23.140692632779267e0, 0.0e0\]), ?W33)

| ?W33 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(1, 3.141592653589793))), [1, 3.141592653589793]))`)

| ?G7 |
| --- |
| 0.04321391826377226e0 |

### md:eval(`mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(1, 3.141592653589793))), [1, 3.141592653589793]))`, ?X33)

| ?X33 |
| --- |
| 0.04321391826377226e0 |

### md:eval\_args(\[`pow(1.0, 2)`, md:native(`exp(sub(0, mul(1, 3.141592653589793)))`, \[1, 3.141592653589793e0\])\], ?Y33)

| ?Y33 |
| --- |
| \[1.0e0, 0.04321391826377226e0\] |

### md:is(?V7, `add(mul(1, log(1.0)), struct('md:native', mul(2, 3.141592653589793), [2, 3.141592653589793]))`)

| ?V7 |
| --- |
| 6.283185307179586e0 |

### md:eval(`add(mul(1, log(1.0)), struct('md:native', mul(2, 3.141592653589793), [2, 3.141592653589793]))`, ?Z33)

| ?Z33 |
| --- |
| 6.283185307179586e0 |

### md:eval\_args(\[`mul(1, log(1.0))`, md:native(`mul(2, 3.141592653589793)`, \[2, 3.141592653589793e0\])\], ?A34)

| ?A34 |
| --- |
| \[0.0e0, 6.283185307179586e0\] |

### md:is(?M8, md:native(`mul(0.04321391826377226, cos(6.283185307179586))`, \[0.04321391826377226e0, 6.283185307179586e0\]))

| ?M8 |
| --- |
| 0.04321391826377226e0 |

### md:eval(md:native(`mul(0.04321391826377226, cos(6.283185307179586))`, \[0.04321391826377226e0, 6.283185307179586e0\]), ?B34)

| ?B34 |
| --- |
| 0.04321391826377226e0 |

### md:all\_native(\[0.04321391826377226e0, 6.283185307179586e0\])

Yes.

### md:is(?O8, md:native(`mul(0.04321391826377226, sin(6.283185307179586))`, \[0.04321391826377226e0, 6.283185307179586e0\]))

| ?O8 |
| --- |
| -1.0584357336068808e-17 |

### md:eval(md:native(`mul(0.04321391826377226, sin(6.283185307179586))`, \[0.04321391826377226e0, 6.283185307179586e0\]), ?C34)

| ?C34 |
| --- |
| -1.0584357336068808e-17 |

### md:is(?G7, `mul(pow(1.0, -2), struct('md:native', exp(sub(0, mul(-1, 3.141592653589793))), [-1, 3.141592653589793]))`)

| ?G7 |
| --- |
| 23.140692632779267e0 |

### md:eval(`mul(pow(1.0, -2), struct('md:native', exp(sub(0, mul(-1, 3.141592653589793))), [-1, 3.141592653589793]))`, ?D34)

| ?D34 |
| --- |
| 23.140692632779267e0 |

### md:eval\_args(\[`pow(1.0, -2)`, md:native(`exp(sub(0, mul(-1, 3.141592653589793)))`, \[-1, 3.141592653589793e0\])\], ?E34)

| ?E34 |
| --- |
| \[1.0e0, 23.140692632779267e0\] |

### md:is(?V7, `add(mul(-1, log(1.0)), struct('md:native', mul(-2, 3.141592653589793), [-2, 3.141592653589793]))`)

| ?V7 |
| --- |
| -6.283185307179586e0 |

### md:eval(`add(mul(-1, log(1.0)), struct('md:native', mul(-2, 3.141592653589793), [-2, 3.141592653589793]))`, ?F34)

| ?F34 |
| --- |
| -6.283185307179586e0 |

### md:eval\_args(\[`mul(-1, log(1.0))`, md:native(`mul(-2, 3.141592653589793)`, \[-2, 3.141592653589793e0\])\], ?G34)

| ?G34 |
| --- |
| \[-0.0e0, -6.283185307179586e0\] |

### md:eval(md:native(`mul(-2, 3.141592653589793)`, \[-2, 3.141592653589793e0\]), ?H34)

| ?H34 |
| --- |
| -6.283185307179586e0 |

### md:all\_native(\[-2, 3.141592653589793e0\])

Yes.

### md:apply(add, \[-0.0e0, -6.283185307179586e0\], ?I34)

| ?I34 |
| --- |
| -6.283185307179586e0 |

### md:floats(\[-0.0e0, -6.283185307179586e0\], \[?J34, ?K34\])

| ?J34 | ?K34 |
| --- | --- |
| -0.0e0 | -6.283185307179586e0 |

### md:is(?M8, md:native(`mul(23.140692632779267, cos(-6.283185307179586))`, \[23.140692632779267e0, -6.283185307179586e0\]))

| ?M8 |
| --- |
| 23.140692632779267e0 |

### md:eval(md:native(`mul(23.140692632779267, cos(-6.283185307179586))`, \[23.140692632779267e0, -6.283185307179586e0\]), ?L34)

| ?L34 |
| --- |
| 23.140692632779267e0 |

### md:all\_native(\[23.140692632779267e0, -6.283185307179586e0\])

Yes.

### md:is(?O8, md:native(`mul(23.140692632779267, sin(-6.283185307179586))`, \[23.140692632779267e0, -6.283185307179586e0\]))

| ?O8 |
| --- |
| 5.6678350325571734e-15 |

### md:eval(md:native(`mul(23.140692632779267, sin(-6.283185307179586))`, \[23.140692632779267e0, -6.283185307179586e0\]), ?M34)

| ?M34 |
| --- |
| 5.6678350325571734e-15 |

### md:is(?G7, `mul(pow(1.0, 3), struct('md:native', exp(sub(0, mul(4, 3.141592653589793))), [4, 3.141592653589793]))`)

| ?G7 |
| --- |
| 3.4873423562089973e-06 |

### md:eval(`mul(pow(1.0, 3), struct('md:native', exp(sub(0, mul(4, 3.141592653589793))), [4, 3.141592653589793]))`, ?N34)

| ?N34 |
| --- |
| 3.4873423562089973e-06 |

### md:eval\_args(\[`pow(1.0, 3)`, md:native(`exp(sub(0, mul(4, 3.141592653589793)))`, \[4, 3.141592653589793e0\])\], ?O34)

| ?O34 |
| --- |
| \[1.0e0, 3.4873423562089973e-06\] |

### md:eval(md:native(`exp(sub(0, mul(4, 3.141592653589793)))`, \[4, 3.141592653589793e0\]), ?P34)

| ?P34 |
| --- |
| 3.4873423562089973e-06 |

### md:all\_native(\[4, 3.141592653589793e0\])

Yes.

### md:apply(mul, \[1.0e0, 3.4873423562089973e-06\], ?Q34)

| ?Q34 |
| --- |
| 3.4873423562089973e-06 |

### md:floats(\[1.0e0, 3.4873423562089973e-06\], \[?R34, ?S34\])

| ?R34 | ?S34 |
| --- | --- |
| 1.0e0 | 3.4873423562089973e-06 |

### md:floats(\[3.4873423562089973e-06\], \[?T34\])

| ?T34 |
| --- |
| 3.4873423562089973e-06 |

### md:is(?V7, `add(mul(4, log(1.0)), struct('md:native', mul(3, 3.141592653589793), [3, 3.141592653589793]))`)

| ?V7 |
| --- |
| 9.42477796076938e0 |

### md:eval(`add(mul(4, log(1.0)), struct('md:native', mul(3, 3.141592653589793), [3, 3.141592653589793]))`, ?U34)

| ?U34 |
| --- |
| 9.42477796076938e0 |

### md:eval\_args(\[`mul(4, log(1.0))`, md:native(`mul(3, 3.141592653589793)`, \[3, 3.141592653589793e0\])\], ?V34)

| ?V34 |
| --- |
| \[0.0e0, 9.42477796076938e0\] |

### md:eval(md:native(`mul(3, 3.141592653589793)`, \[3, 3.141592653589793e0\]), ?W34)

| ?W34 |
| --- |
| 9.42477796076938e0 |

### md:all\_native(\[3, 3.141592653589793e0\])

Yes.

### md:apply(add, \[0.0e0, 9.42477796076938e0\], ?X34)

| ?X34 |
| --- |
| 9.42477796076938e0 |

### md:floats(\[0.0e0, 9.42477796076938e0\], \[?Y34, ?Z34\])

| ?Y34 | ?Z34 |
| --- | --- |
| 0.0e0 | 9.42477796076938e0 |

### md:floats(\[9.42477796076938e0\], \[?A35\])

| ?A35 |
| --- |
| 9.42477796076938e0 |

### md:is(?M8, md:native(`mul(3.4873423562089973e-06, cos(9.42477796076938))`, \[3.4873423562089973e-06, 9.42477796076938e0\]))

| ?M8 |
| --- |
| -3.4873423562089973e-06 |

### md:eval(md:native(`mul(3.4873423562089973e-06, cos(9.42477796076938))`, \[3.4873423562089973e-06, 9.42477796076938e0\]), ?B35)

| ?B35 |
| --- |
| -3.4873423562089973e-06 |

### md:all\_native(\[3.4873423562089973e-06, 9.42477796076938e0\])

Yes.

### md:is(?O8, md:native(`mul(3.4873423562089973e-06, sin(9.42477796076938))`, \[3.4873423562089973e-06, 9.42477796076938e0\]))

| ?O8 |
| --- |
| 1.2812287962187011e-21 |

### md:eval(md:native(`mul(3.4873423562089973e-06, sin(9.42477796076938))`, \[3.4873423562089973e-06, 9.42477796076938e0\]), ?C35)

| ?C35 |
| --- |
| 1.2812287962187011e-21 |

### md:is(?G7, `mul(pow(1.0, -4), struct('md:native', exp(sub(0, mul(3, 3.141592653589793))), [3, 3.141592653589793]))`)

| ?G7 |
| --- |
| 8.069951757030463e-05 |

### md:eval(`mul(pow(1.0, -4), struct('md:native', exp(sub(0, mul(3, 3.141592653589793))), [3, 3.141592653589793]))`, ?D35)

| ?D35 |
| --- |
| 8.069951757030463e-05 |

### md:eval\_args(\[`pow(1.0, -4)`, md:native(`exp(sub(0, mul(3, 3.141592653589793)))`, \[3, 3.141592653589793e0\])\], ?E35)

| ?E35 |
| --- |
| \[1.0e0, 8.069951757030463e-05\] |

### md:eval(md:native(`exp(sub(0, mul(3, 3.141592653589793)))`, \[3, 3.141592653589793e0\]), ?F35)

| ?F35 |
| --- |
| 8.069951757030463e-05 |

### md:apply(mul, \[1.0e0, 8.069951757030463e-05\], ?G35)

| ?G35 |
| --- |
| 8.069951757030463e-05 |

### md:floats(\[1.0e0, 8.069951757030463e-05\], \[?H35, ?I35\])

| ?H35 | ?I35 |
| --- | --- |
| 1.0e0 | 8.069951757030463e-05 |

### md:floats(\[8.069951757030463e-05\], \[?J35\])

| ?J35 |
| --- |
| 8.069951757030463e-05 |

### md:is(?V7, `add(mul(3, log(1.0)), struct('md:native', mul(-4, 3.141592653589793), [-4, 3.141592653589793]))`)

| ?V7 |
| --- |
| -12.566370614359172e0 |

### md:eval(`add(mul(3, log(1.0)), struct('md:native', mul(-4, 3.141592653589793), [-4, 3.141592653589793]))`, ?K35)

| ?K35 |
| --- |
| -12.566370614359172e0 |

### md:eval\_args(\[`mul(3, log(1.0))`, md:native(`mul(-4, 3.141592653589793)`, \[-4, 3.141592653589793e0\])\], ?L35)

| ?L35 |
| --- |
| \[0.0e0, -12.566370614359172e0\] |

### md:eval(md:native(`mul(-4, 3.141592653589793)`, \[-4, 3.141592653589793e0\]), ?M35)

| ?M35 |
| --- |
| -12.566370614359172e0 |

### md:all\_native(\[-4, 3.141592653589793e0\])

Yes.

### md:apply(add, \[0.0e0, -12.566370614359172e0\], ?N35)

| ?N35 |
| --- |
| -12.566370614359172e0 |

### md:floats(\[0.0e0, -12.566370614359172e0\], \[?O35, ?P35\])

| ?O35 | ?P35 |
| --- | --- |
| 0.0e0 | -12.566370614359172e0 |

### md:floats(\[-12.566370614359172e0\], \[?Q35\])

| ?Q35 |
| --- |
| -12.566370614359172e0 |

### md:is(?M8, md:native(`mul(8.069951757030463e-05, cos(-12.566370614359172))`, \[8.069951757030463e-05, -12.566370614359172e0\]))

| ?M8 |
| --- |
| 8.069951757030463e-05 |

### md:eval(md:native(`mul(8.069951757030463e-05, cos(-12.566370614359172))`, \[8.069951757030463e-05, -12.566370614359172e0\]), ?R35)

| ?R35 |
| --- |
| 8.069951757030463e-05 |

### md:all\_native(\[8.069951757030463e-05, -12.566370614359172e0\])

Yes.

### md:is(?O8, md:native(`mul(8.069951757030463e-05, sin(-12.566370614359172))`, \[8.069951757030463e-05, -12.566370614359172e0\]))

| ?O8 |
| --- |
| 3.953136235408366e-20 |

### md:eval(md:native(`mul(8.069951757030463e-05, sin(-12.566370614359172))`, \[8.069951757030463e-05, -12.566370614359172e0\]), ?S35)

| ?S35 |
| --- |
| 3.953136235408366e-20 |

### md:is(?G7, `mul(pow(1.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?T35)

| ?T35 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?U35)

| ?U35 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(5, 1), 3.141592653589793), [decimal(5, 1), 3.141592653589793]))`)

| ?V7 |
| --- |
| 1.5707963267948966e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(5, 1), 3.141592653589793), [decimal(5, 1), 3.141592653589793]))`, ?V35)

| ?V35 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(5, 1), 3.141592653589793)`, \[0.5, 3.141592653589793e0\])\], ?W35)

| ?W35 |
| --- |
| \[0.0e0, 1.5707963267948966e0\] |

### md:eval(md:native(`mul(decimal(5, 1), 3.141592653589793)`, \[0.5, 3.141592653589793e0\]), ?X35)

| ?X35 |
| --- |
| 1.5707963267948966e0 |

### md:all\_native(\[0.5, 3.141592653589793e0\])

No.

### md:eval(`mul(decimal(5, 1), 3.141592653589793)`, ?Y35)

| ?Y35 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[0.5, 3.141592653589793e0\], ?Z35)

| ?Z35 |
| --- |
| \[0.5, 3.141592653589793e0\] |

### md:apply(mul, \[0.5, 3.141592653589793e0\], ?A36)

| ?A36 |
| --- |
| 1.5707963267948966e0 |

### md:floats(\[0.5, 3.141592653589793e0\], \[?B36, ?C36\])

| ?B36 | ?C36 |
| --- | --- |
| 0.5e0 | 3.141592653589793e0 |

### md:is(?G7, `mul(pow(1.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?D36)

| ?D36 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?E36)

| ?E36 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(2718281828459045, 15), 3.141592653589793), [decimal(2718281828459045, 15), 3.141592653589793]))`)

| ?V7 |
| --- |
| 8.539734222673566e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(2718281828459045, 15), 3.141592653589793), [decimal(2718281828459045, 15), 3.141592653589793]))`, ?F36)

| ?F36 |
| --- |
| 8.539734222673566e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(2718281828459045, 15), 3.141592653589793)`, \[2.718281828459045, 3.141592653589793e0\])\], ?G36)

| ?G36 |
| --- |
| \[0.0e0, 8.539734222673566e0\] |

### md:eval(md:native(`mul(decimal(2718281828459045, 15), 3.141592653589793)`, \[2.718281828459045, 3.141592653589793e0\]), ?H36)

| ?H36 |
| --- |
| 8.539734222673566e0 |

### md:all\_native(\[2.718281828459045, 3.141592653589793e0\])

No.

### md:eval(`mul(decimal(2718281828459045, 15), 3.141592653589793)`, ?I36)

| ?I36 |
| --- |
| 8.539734222673566e0 |

### md:eval\_args(\[2.718281828459045, 3.141592653589793e0\], ?J36)

| ?J36 |
| --- |
| \[2.718281828459045, 3.141592653589793e0\] |

### md:apply(mul, \[2.718281828459045, 3.141592653589793e0\], ?K36)

| ?K36 |
| --- |
| 8.539734222673566e0 |

### md:floats(\[2.718281828459045, 3.141592653589793e0\], \[?L36, ?M36\])

| ?L36 | ?M36 |
| --- | --- |
| 2.718281828459045e0 | 3.141592653589793e0 |

### md:apply(add, \[0.0e0, 8.539734222673566e0\], ?N36)

| ?N36 |
| --- |
| 8.539734222673566e0 |

### md:floats(\[0.0e0, 8.539734222673566e0\], \[?O36, ?P36\])

| ?O36 | ?P36 |
| --- | --- |
| 0.0e0 | 8.539734222673566e0 |

### md:floats(\[8.539734222673566e0\], \[?Q36\])

| ?Q36 |
| --- |
| 8.539734222673566e0 |

### md:is(?M8, md:native(`mul(1.0, cos(8.539734222673566))`, \[1.0e0, 8.539734222673566e0\]))

| ?M8 |
| --- |
| -0.6332556513148192e0 |

### md:eval(md:native(`mul(1.0, cos(8.539734222673566))`, \[1.0e0, 8.539734222673566e0\]), ?R36)

| ?R36 |
| --- |
| -0.6332556513148192e0 |

### md:all\_native(\[1.0e0, 8.539734222673566e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(8.539734222673566))`, \[1.0e0, 8.539734222673566e0\]))

| ?O8 |
| --- |
| 0.773942685266709e0 |

### md:eval(md:native(`mul(1.0, sin(8.539734222673566))`, \[1.0e0, 8.539734222673566e0\]), ?S36)

| ?S36 |
| --- |
| 0.773942685266709e0 |

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 3.141592653589793))), [decimal(3141592653589793, 15), 3.141592653589793]))`)

| ?G7 |
| --- |
| 5.172318620381234e-05 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 3.141592653589793))), [decimal(3141592653589793, 15), 3.141592653589793]))`, ?T36)

| ?T36 |
| --- |
| 5.172318620381234e-05 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 3.141592653589793)))`, \[3.141592653589793, 3.141592653589793e0\])\], ?U36)

| ?U36 |
| --- |
| \[1.0e0, 5.172318620381234e-05\] |

### md:eval(md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 3.141592653589793)))`, \[3.141592653589793, 3.141592653589793e0\]), ?V36)

| ?V36 |
| --- |
| 5.172318620381234e-05 |

### md:all\_native(\[3.141592653589793, 3.141592653589793e0\])

No.

### md:eval(`exp(sub(0, mul(decimal(3141592653589793, 15), 3.141592653589793)))`, ?W36)

| ?W36 |
| --- |
| 5.172318620381234e-05 |

### md:eval\_args(\[`sub(0, mul(decimal(3141592653589793, 15), 3.141592653589793))`\], ?X36)

| ?X36 |
| --- |
| \[-9.869604401089358e0\] |

### md:eval(`sub(0, mul(decimal(3141592653589793, 15), 3.141592653589793))`, ?Y36)

| ?Y36 |
| --- |
| -9.869604401089358e0 |

### md:eval\_args(\[0, `mul(decimal(3141592653589793, 15), 3.141592653589793)`\], ?Z36)

| ?Z36 |
| --- |
| \[0, 9.869604401089358e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), 3.141592653589793)`, ?A37)

| ?A37 |
| --- |
| 9.869604401089358e0 |

### md:eval\_args(\[3.141592653589793, 3.141592653589793e0\], ?B37)

| ?B37 |
| --- |
| \[3.141592653589793, 3.141592653589793e0\] |

### md:apply(mul, \[3.141592653589793, 3.141592653589793e0\], ?C37)

| ?C37 |
| --- |
| 9.869604401089358e0 |

### md:floats(\[3.141592653589793, 3.141592653589793e0\], \[?D37, ?E37\])

| ?D37 | ?E37 |
| --- | --- |
| 3.141592653589793e0 | 3.141592653589793e0 |

### md:apply(sub, \[0, 9.869604401089358e0\], ?F37)

| ?F37 |
| --- |
| -9.869604401089358e0 |

### md:floats(\[0, 9.869604401089358e0\], \[?G37, ?H37\])

| ?G37 | ?H37 |
| --- | --- |
| 0.0e0 | 9.869604401089358e0 |

### md:floats(\[9.869604401089358e0\], \[?I37\])

| ?I37 |
| --- |
| 9.869604401089358e0 |

### md:apply(exp, \[-9.869604401089358e0\], ?J37)

| ?J37 |
| --- |
| 5.172318620381234e-05 |

### md:floats(\[-9.869604401089358e0\], \[?K37\])

| ?K37 |
| --- |
| -9.869604401089358e0 |

### md:apply(mul, \[1.0e0, 5.172318620381234e-05\], ?L37)

| ?L37 |
| --- |
| 5.172318620381234e-05 |

### md:floats(\[1.0e0, 5.172318620381234e-05\], \[?M37, ?N37\])

| ?M37 | ?N37 |
| --- | --- |
| 1.0e0 | 5.172318620381234e-05 |

### md:floats(\[5.172318620381234e-05\], \[?O37\])

| ?O37 |
| --- |
| 5.172318620381234e-05 |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(1.0)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(1.0)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`, ?P37)

| ?P37 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(1.0))`, md:native(`mul(0, 3.141592653589793)`, \[0, 3.141592653589793e0\])\], ?Q37)

| ?Q37 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(5.172318620381234e-05, cos(0.0))`, \[5.172318620381234e-05, 0.0e0\]))

| ?M8 |
| --- |
| 5.172318620381234e-05 |

### md:eval(md:native(`mul(5.172318620381234e-05, cos(0.0))`, \[5.172318620381234e-05, 0.0e0\]), ?R37)

| ?R37 |
| --- |
| 5.172318620381234e-05 |

### md:all\_native(\[5.172318620381234e-05, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(5.172318620381234e-05, sin(0.0))`, \[5.172318620381234e-05, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(5.172318620381234e-05, sin(0.0))`, \[5.172318620381234e-05, 0.0e0\]), ?S37)

| ?S37 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(1.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?T37)

| ?T37 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?U37)

| ?U37 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 3.141592653589793), [decimal(-15707963267948966, 16), 3.141592653589793]))`)

| ?V7 |
| --- |
| -4.934802200544679e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 3.141592653589793), [decimal(-15707963267948966, 16), 3.141592653589793]))`, ?V37)

| ?V37 |
| --- |
| -4.934802200544679e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(-15707963267948966, 16), 3.141592653589793)`, \[-1.5707963267948966, 3.141592653589793e0\])\], ?W37)

| ?W37 |
| --- |
| \[0.0e0, -4.934802200544679e0\] |

### md:eval(md:native(`mul(decimal(-15707963267948966, 16), 3.141592653589793)`, \[-1.5707963267948966, 3.141592653589793e0\]), ?X37)

| ?X37 |
| --- |
| -4.934802200544679e0 |

### md:all\_native(\[-1.5707963267948966, 3.141592653589793e0\])

No.

### md:eval(`mul(decimal(-15707963267948966, 16), 3.141592653589793)`, ?Y37)

| ?Y37 |
| --- |
| -4.934802200544679e0 |

### md:eval\_args(\[-1.5707963267948966, 3.141592653589793e0\], ?Z37)

| ?Z37 |
| --- |
| \[-1.5707963267948966, 3.141592653589793e0\] |

### md:apply(mul, \[-1.5707963267948966, 3.141592653589793e0\], ?A38)

| ?A38 |
| --- |
| -4.934802200544679e0 |

### md:floats(\[-1.5707963267948966, 3.141592653589793e0\], \[?B38, ?C38\])

| ?B38 | ?C38 |
| --- | --- |
| -1.5707963267948966e0 | 3.141592653589793e0 |

### md:apply(add, \[0.0e0, -4.934802200544679e0\], ?D38)

| ?D38 |
| --- |
| -4.934802200544679e0 |

### md:floats(\[0.0e0, -4.934802200544679e0\], \[?E38, ?F38\])

| ?E38 | ?F38 |
| --- | --- |
| 0.0e0 | -4.934802200544679e0 |

### md:is(?M8, md:native(`mul(1.0, cos(-4.934802200544679))`, \[1.0e0, -4.934802200544679e0\]))

| ?M8 |
| --- |
| 0.22058404074969779e0 |

### md:eval(md:native(`mul(1.0, cos(-4.934802200544679))`, \[1.0e0, -4.934802200544679e0\]), ?G38)

| ?G38 |
| --- |
| 0.22058404074969779e0 |

### md:all\_native(\[1.0e0, -4.934802200544679e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(-4.934802200544679))`, \[1.0e0, -4.934802200544679e0\]))

| ?O8 |
| --- |
| 0.9753679720836315e0 |

### md:eval(md:native(`mul(1.0, sin(-4.934802200544679))`, \[1.0e0, -4.934802200544679e0\]), ?H38)

| ?H38 |
| --- |
| 0.9753679720836315e0 |

### md:number(-1.5707963267948966e0)

Yes.

### md:is(?G7, `mul(pow(1.0, 1), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 1), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`, ?I38)

| ?I38 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 1)`, md:native(`exp(sub(0, mul(0, -1.5707963267948966)))`, \[0, -1.5707963267948966e0\])\], ?J38)

| ?J38 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(md:native(`exp(sub(0, mul(0, -1.5707963267948966)))`, \[0, -1.5707963267948966e0\]), ?K38)

| ?K38 |
| --- |
| 1.0e0 |

### md:all\_native(\[0, -1.5707963267948966e0\])

Yes.

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(1, -1.5707963267948966), [1, -1.5707963267948966]))`)

| ?V7 |
| --- |
| -1.5707963267948966e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(1, -1.5707963267948966), [1, -1.5707963267948966]))`, ?L38)

| ?L38 |
| --- |
| -1.5707963267948966e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(1, -1.5707963267948966)`, \[1, -1.5707963267948966e0\])\], ?M38)

| ?M38 |
| --- |
| \[0.0e0, -1.5707963267948966e0\] |

### md:eval(md:native(`mul(1, -1.5707963267948966)`, \[1, -1.5707963267948966e0\]), ?N38)

| ?N38 |
| --- |
| -1.5707963267948966e0 |

### md:all\_native(\[1, -1.5707963267948966e0\])

Yes.

### md:is(?G7, `mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`, ?O38)

| ?O38 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, 2)`, md:native(`exp(sub(0, mul(0, -1.5707963267948966)))`, \[0, -1.5707963267948966e0\])\], ?P38)

| ?P38 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(2, -1.5707963267948966), [2, -1.5707963267948966]))`)

| ?V7 |
| --- |
| -3.141592653589793e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(2, -1.5707963267948966), [2, -1.5707963267948966]))`, ?Q38)

| ?Q38 |
| --- |
| -3.141592653589793e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(2, -1.5707963267948966)`, \[2, -1.5707963267948966e0\])\], ?R38)

| ?R38 |
| --- |
| \[0.0e0, -3.141592653589793e0\] |

### md:eval(md:native(`mul(2, -1.5707963267948966)`, \[2, -1.5707963267948966e0\]), ?S38)

| ?S38 |
| --- |
| -3.141592653589793e0 |

### md:all\_native(\[2, -1.5707963267948966e0\])

Yes.

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(1, -1.5707963267948966))), [1, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 4.810477380965351e0 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(1, -1.5707963267948966))), [1, -1.5707963267948966]))`, ?T38)

| ?T38 |
| --- |
| 4.810477380965351e0 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(1, -1.5707963267948966)))`, \[1, -1.5707963267948966e0\])\], ?U38)

| ?U38 |
| --- |
| \[1.0e0, 4.810477380965351e0\] |

### md:eval(md:native(`exp(sub(0, mul(1, -1.5707963267948966)))`, \[1, -1.5707963267948966e0\]), ?V38)

| ?V38 |
| --- |
| 4.810477380965351e0 |

### md:is(?V7, `add(mul(1, log(1.0)), struct('md:native', mul(0, -1.5707963267948966), [0, -1.5707963267948966]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(1, log(1.0)), struct('md:native', mul(0, -1.5707963267948966), [0, -1.5707963267948966]))`, ?W38)

| ?W38 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(1, log(1.0))`, md:native(`mul(0, -1.5707963267948966)`, \[0, -1.5707963267948966e0\])\], ?X38)

| ?X38 |
| --- |
| \[0.0e0, -0.0e0\] |

### md:eval(md:native(`mul(0, -1.5707963267948966)`, \[0, -1.5707963267948966e0\]), ?Y38)

| ?Y38 |
| --- |
| -0.0e0 |

### md:is(?G7, `mul(pow(1.0, -1), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, -1), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`, ?Z38)

| ?Z38 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, -1)`, md:native(`exp(sub(0, mul(0, -1.5707963267948966)))`, \[0, -1.5707963267948966e0\])\], ?A39)

| ?A39 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(-1, -1.5707963267948966), [-1, -1.5707963267948966]))`)

| ?V7 |
| --- |
| 1.5707963267948966e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(-1, -1.5707963267948966), [-1, -1.5707963267948966]))`, ?B39)

| ?B39 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(-1, -1.5707963267948966)`, \[-1, -1.5707963267948966e0\])\], ?C39)

| ?C39 |
| --- |
| \[0.0e0, 1.5707963267948966e0\] |

### md:eval(md:native(`mul(-1, -1.5707963267948966)`, \[-1, -1.5707963267948966e0\]), ?D39)

| ?D39 |
| --- |
| 1.5707963267948966e0 |

### md:all\_native(\[-1, -1.5707963267948966e0\])

Yes.

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(-1, -1.5707963267948966))), [-1, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.20787957635076193e0 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(-1, -1.5707963267948966))), [-1, -1.5707963267948966]))`, ?E39)

| ?E39 |
| --- |
| 0.20787957635076193e0 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(-1, -1.5707963267948966)))`, \[-1, -1.5707963267948966e0\])\], ?F39)

| ?F39 |
| --- |
| \[1.0e0, 0.20787957635076193e0\] |

### md:eval(md:native(`exp(sub(0, mul(-1, -1.5707963267948966)))`, \[-1, -1.5707963267948966e0\]), ?G39)

| ?G39 |
| --- |
| 0.20787957635076193e0 |

### md:is(?V7, `add(mul(-1, log(1.0)), struct('md:native', mul(0, -1.5707963267948966), [0, -1.5707963267948966]))`)

| ?V7 |
| --- |
| -0.0e0 |

### md:eval(`add(mul(-1, log(1.0)), struct('md:native', mul(0, -1.5707963267948966), [0, -1.5707963267948966]))`, ?H39)

| ?H39 |
| --- |
| -0.0e0 |

### md:eval\_args(\[`mul(-1, log(1.0))`, md:native(`mul(0, -1.5707963267948966)`, \[0, -1.5707963267948966e0\])\], ?I39)

| ?I39 |
| --- |
| \[-0.0e0, -0.0e0\] |

### md:is(?M8, md:native(`mul(0.20787957635076193, cos(-0.0))`, \[0.20787957635076193e0, -0.0e0\]))

| ?M8 |
| --- |
| 0.20787957635076193e0 |

### md:eval(md:native(`mul(0.20787957635076193, cos(-0.0))`, \[0.20787957635076193e0, -0.0e0\]), ?J39)

| ?J39 |
| --- |
| 0.20787957635076193e0 |

### md:all\_native(\[0.20787957635076193e0, -0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.20787957635076193, sin(-0.0))`, \[0.20787957635076193e0, -0.0e0\]))

| ?O8 |
| --- |
| -0.0e0 |

### md:eval(md:native(`mul(0.20787957635076193, sin(-0.0))`, \[0.20787957635076193e0, -0.0e0\]), ?K39)

| ?K39 |
| --- |
| -0.0e0 |

### md:is(?G7, `mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(1, -1.5707963267948966))), [1, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 4.810477380965351e0 |

### md:eval(`mul(pow(1.0, 2), struct('md:native', exp(sub(0, mul(1, -1.5707963267948966))), [1, -1.5707963267948966]))`, ?L39)

| ?L39 |
| --- |
| 4.810477380965351e0 |

### md:eval\_args(\[`pow(1.0, 2)`, md:native(`exp(sub(0, mul(1, -1.5707963267948966)))`, \[1, -1.5707963267948966e0\])\], ?M39)

| ?M39 |
| --- |
| \[1.0e0, 4.810477380965351e0\] |

### md:is(?V7, `add(mul(1, log(1.0)), struct('md:native', mul(2, -1.5707963267948966), [2, -1.5707963267948966]))`)

| ?V7 |
| --- |
| -3.141592653589793e0 |

### md:eval(`add(mul(1, log(1.0)), struct('md:native', mul(2, -1.5707963267948966), [2, -1.5707963267948966]))`, ?N39)

| ?N39 |
| --- |
| -3.141592653589793e0 |

### md:eval\_args(\[`mul(1, log(1.0))`, md:native(`mul(2, -1.5707963267948966)`, \[2, -1.5707963267948966e0\])\], ?O39)

| ?O39 |
| --- |
| \[0.0e0, -3.141592653589793e0\] |

### md:is(?G7, `mul(pow(1.0, -2), struct('md:native', exp(sub(0, mul(-1, -1.5707963267948966))), [-1, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.20787957635076193e0 |

### md:eval(`mul(pow(1.0, -2), struct('md:native', exp(sub(0, mul(-1, -1.5707963267948966))), [-1, -1.5707963267948966]))`, ?P39)

| ?P39 |
| --- |
| 0.20787957635076193e0 |

### md:eval\_args(\[`pow(1.0, -2)`, md:native(`exp(sub(0, mul(-1, -1.5707963267948966)))`, \[-1, -1.5707963267948966e0\])\], ?Q39)

| ?Q39 |
| --- |
| \[1.0e0, 0.20787957635076193e0\] |

### md:is(?V7, `add(mul(-1, log(1.0)), struct('md:native', mul(-2, -1.5707963267948966), [-2, -1.5707963267948966]))`)

| ?V7 |
| --- |
| 3.141592653589793e0 |

### md:eval(`add(mul(-1, log(1.0)), struct('md:native', mul(-2, -1.5707963267948966), [-2, -1.5707963267948966]))`, ?R39)

| ?R39 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[`mul(-1, log(1.0))`, md:native(`mul(-2, -1.5707963267948966)`, \[-2, -1.5707963267948966e0\])\], ?S39)

| ?S39 |
| --- |
| \[-0.0e0, 3.141592653589793e0\] |

### md:eval(md:native(`mul(-2, -1.5707963267948966)`, \[-2, -1.5707963267948966e0\]), ?T39)

| ?T39 |
| --- |
| 3.141592653589793e0 |

### md:all\_native(\[-2, -1.5707963267948966e0\])

Yes.

### md:apply(add, \[-0.0e0, 3.141592653589793e0\], ?U39)

| ?U39 |
| --- |
| 3.141592653589793e0 |

### md:floats(\[-0.0e0, 3.141592653589793e0\], \[?V39, ?W39\])

| ?V39 | ?W39 |
| --- | --- |
| -0.0e0 | 3.141592653589793e0 |

### md:is(?G7, `mul(pow(1.0, 3), struct('md:native', exp(sub(0, mul(4, -1.5707963267948966))), [4, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 535.4916555247646e0 |

### md:eval(`mul(pow(1.0, 3), struct('md:native', exp(sub(0, mul(4, -1.5707963267948966))), [4, -1.5707963267948966]))`, ?X39)

| ?X39 |
| --- |
| 535.4916555247646e0 |

### md:eval\_args(\[`pow(1.0, 3)`, md:native(`exp(sub(0, mul(4, -1.5707963267948966)))`, \[4, -1.5707963267948966e0\])\], ?Y39)

| ?Y39 |
| --- |
| \[1.0e0, 535.4916555247646e0\] |

### md:eval(md:native(`exp(sub(0, mul(4, -1.5707963267948966)))`, \[4, -1.5707963267948966e0\]), ?Z39)

| ?Z39 |
| --- |
| 535.4916555247646e0 |

### md:all\_native(\[4, -1.5707963267948966e0\])

Yes.

### md:apply(mul, \[1.0e0, 535.4916555247646e0\], ?A40)

| ?A40 |
| --- |
| 535.4916555247646e0 |

### md:floats(\[1.0e0, 535.4916555247646e0\], \[?B40, ?C40\])

| ?B40 | ?C40 |
| --- | --- |
| 1.0e0 | 535.4916555247646e0 |

### md:floats(\[535.4916555247646e0\], \[?D40\])

| ?D40 |
| --- |
| 535.4916555247646e0 |

### md:is(?V7, `add(mul(4, log(1.0)), struct('md:native', mul(3, -1.5707963267948966), [3, -1.5707963267948966]))`)

| ?V7 |
| --- |
| -4.71238898038469e0 |

### md:eval(`add(mul(4, log(1.0)), struct('md:native', mul(3, -1.5707963267948966), [3, -1.5707963267948966]))`, ?E40)

| ?E40 |
| --- |
| -4.71238898038469e0 |

### md:eval\_args(\[`mul(4, log(1.0))`, md:native(`mul(3, -1.5707963267948966)`, \[3, -1.5707963267948966e0\])\], ?F40)

| ?F40 |
| --- |
| \[0.0e0, -4.71238898038469e0\] |

### md:eval(md:native(`mul(3, -1.5707963267948966)`, \[3, -1.5707963267948966e0\]), ?G40)

| ?G40 |
| --- |
| -4.71238898038469e0 |

### md:all\_native(\[3, -1.5707963267948966e0\])

Yes.

### md:apply(add, \[0.0e0, -4.71238898038469e0\], ?H40)

| ?H40 |
| --- |
| -4.71238898038469e0 |

### md:floats(\[0.0e0, -4.71238898038469e0\], \[?I40, ?J40\])

| ?I40 | ?J40 |
| --- | --- |
| 0.0e0 | -4.71238898038469e0 |

### md:floats(\[-4.71238898038469e0\], \[?K40\])

| ?K40 |
| --- |
| -4.71238898038469e0 |

### md:is(?M8, md:native(`mul(535.4916555247646, cos(-4.71238898038469))`, \[535.4916555247646e0, -4.71238898038469e0\]))

| ?M8 |
| --- |
| -9.8368221286278e-14 |

### md:eval(md:native(`mul(535.4916555247646, cos(-4.71238898038469))`, \[535.4916555247646e0, -4.71238898038469e0\]), ?L40)

| ?L40 |
| --- |
| -9.8368221286278e-14 |

### md:all\_native(\[535.4916555247646e0, -4.71238898038469e0\])

Yes.

### md:is(?O8, md:native(`mul(535.4916555247646, sin(-4.71238898038469))`, \[535.4916555247646e0, -4.71238898038469e0\]))

| ?O8 |
| --- |
| 535.4916555247646e0 |

### md:eval(md:native(`mul(535.4916555247646, sin(-4.71238898038469))`, \[535.4916555247646e0, -4.71238898038469e0\]), ?M40)

| ?M40 |
| --- |
| 535.4916555247646e0 |

### md:is(?G7, `mul(pow(1.0, -4), struct('md:native', exp(sub(0, mul(3, -1.5707963267948966))), [3, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 111.31777848985621e0 |

### md:eval(`mul(pow(1.0, -4), struct('md:native', exp(sub(0, mul(3, -1.5707963267948966))), [3, -1.5707963267948966]))`, ?N40)

| ?N40 |
| --- |
| 111.31777848985621e0 |

### md:eval\_args(\[`pow(1.0, -4)`, md:native(`exp(sub(0, mul(3, -1.5707963267948966)))`, \[3, -1.5707963267948966e0\])\], ?O40)

| ?O40 |
| --- |
| \[1.0e0, 111.31777848985621e0\] |

### md:eval(md:native(`exp(sub(0, mul(3, -1.5707963267948966)))`, \[3, -1.5707963267948966e0\]), ?P40)

| ?P40 |
| --- |
| 111.31777848985621e0 |

### md:apply(mul, \[1.0e0, 111.31777848985621e0\], ?Q40)

| ?Q40 |
| --- |
| 111.31777848985621e0 |

### md:floats(\[1.0e0, 111.31777848985621e0\], \[?R40, ?S40\])

| ?R40 | ?S40 |
| --- | --- |
| 1.0e0 | 111.31777848985621e0 |

### md:floats(\[111.31777848985621e0\], \[?T40\])

| ?T40 |
| --- |
| 111.31777848985621e0 |

### md:is(?V7, `add(mul(3, log(1.0)), struct('md:native', mul(-4, -1.5707963267948966), [-4, -1.5707963267948966]))`)

| ?V7 |
| --- |
| 6.283185307179586e0 |

### md:eval(`add(mul(3, log(1.0)), struct('md:native', mul(-4, -1.5707963267948966), [-4, -1.5707963267948966]))`, ?U40)

| ?U40 |
| --- |
| 6.283185307179586e0 |

### md:eval\_args(\[`mul(3, log(1.0))`, md:native(`mul(-4, -1.5707963267948966)`, \[-4, -1.5707963267948966e0\])\], ?V40)

| ?V40 |
| --- |
| \[0.0e0, 6.283185307179586e0\] |

### md:eval(md:native(`mul(-4, -1.5707963267948966)`, \[-4, -1.5707963267948966e0\]), ?W40)

| ?W40 |
| --- |
| 6.283185307179586e0 |

### md:all\_native(\[-4, -1.5707963267948966e0\])

Yes.

### md:is(?M8, md:native(`mul(111.31777848985621, cos(6.283185307179586))`, \[111.31777848985621e0, 6.283185307179586e0\]))

| ?M8 |
| --- |
| 111.31777848985621e0 |

### md:eval(md:native(`mul(111.31777848985621, cos(6.283185307179586))`, \[111.31777848985621e0, 6.283185307179586e0\]), ?X40)

| ?X40 |
| --- |
| 111.31777848985621e0 |

### md:all\_native(\[111.31777848985621e0, 6.283185307179586e0\])

Yes.

### md:is(?O8, md:native(`mul(111.31777848985621, sin(6.283185307179586))`, \[111.31777848985621e0, 6.283185307179586e0\]))

| ?O8 |
| --- |
| -2.72649922231593e-14 |

### md:eval(md:native(`mul(111.31777848985621, sin(6.283185307179586))`, \[111.31777848985621e0, 6.283185307179586e0\]), ?Y40)

| ?Y40 |
| --- |
| -2.72649922231593e-14 |

### md:is(?G7, `mul(pow(1.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`, ?Z40)

| ?Z40 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, -1.5707963267948966)))`, \[0, -1.5707963267948966e0\])\], ?A41)

| ?A41 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(5, 1), -1.5707963267948966), [decimal(5, 1), -1.5707963267948966]))`)

| ?V7 |
| --- |
| -0.7853981633974483e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(5, 1), -1.5707963267948966), [decimal(5, 1), -1.5707963267948966]))`, ?B41)

| ?B41 |
| --- |
| -0.7853981633974483e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(5, 1), -1.5707963267948966)`, \[0.5, -1.5707963267948966e0\])\], ?C41)

| ?C41 |
| --- |
| \[0.0e0, -0.7853981633974483e0\] |

### md:eval(md:native(`mul(decimal(5, 1), -1.5707963267948966)`, \[0.5, -1.5707963267948966e0\]), ?D41)

| ?D41 |
| --- |
| -0.7853981633974483e0 |

### md:all\_native(\[0.5, -1.5707963267948966e0\])

No.

### md:eval(`mul(decimal(5, 1), -1.5707963267948966)`, ?E41)

| ?E41 |
| --- |
| -0.7853981633974483e0 |

### md:eval\_args(\[0.5, -1.5707963267948966e0\], ?F41)

| ?F41 |
| --- |
| \[0.5, -1.5707963267948966e0\] |

### md:apply(mul, \[0.5, -1.5707963267948966e0\], ?G41)

| ?G41 |
| --- |
| -0.7853981633974483e0 |

### md:floats(\[0.5, -1.5707963267948966e0\], \[?H41, ?I41\])

| ?H41 | ?I41 |
| --- | --- |
| 0.5e0 | -1.5707963267948966e0 |

### md:apply(add, \[0.0e0, -0.7853981633974483e0\], ?J41)

| ?J41 |
| --- |
| -0.7853981633974483e0 |

### md:floats(\[0.0e0, -0.7853981633974483e0\], \[?K41, ?L41\])

| ?K41 | ?L41 |
| --- | --- |
| 0.0e0 | -0.7853981633974483e0 |

### md:floats(\[-0.7853981633974483e0\], \[?M41\])

| ?M41 |
| --- |
| -0.7853981633974483e0 |

### md:is(?M8, md:native(`mul(1.0, cos(-0.7853981633974483))`, \[1.0e0, -0.7853981633974483e0\]))

| ?M8 |
| --- |
| 0.7071067811865476e0 |

### md:eval(md:native(`mul(1.0, cos(-0.7853981633974483))`, \[1.0e0, -0.7853981633974483e0\]), ?N41)

| ?N41 |
| --- |
| 0.7071067811865476e0 |

### md:all\_native(\[1.0e0, -0.7853981633974483e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(-0.7853981633974483))`, \[1.0e0, -0.7853981633974483e0\]))

| ?O8 |
| --- |
| -0.7071067811865475e0 |

### md:eval(md:native(`mul(1.0, sin(-0.7853981633974483))`, \[1.0e0, -0.7853981633974483e0\]), ?O41)

| ?O41 |
| --- |
| -0.7071067811865475e0 |

### md:is(?G7, `mul(pow(1.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`, ?P41)

| ?P41 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, -1.5707963267948966)))`, \[0, -1.5707963267948966e0\])\], ?Q41)

| ?Q41 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(2718281828459045, 15), -1.5707963267948966), [decimal(2718281828459045, 15), -1.5707963267948966]))`)

| ?V7 |
| --- |
| -4.269867111336783e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(2718281828459045, 15), -1.5707963267948966), [decimal(2718281828459045, 15), -1.5707963267948966]))`, ?R41)

| ?R41 |
| --- |
| -4.269867111336783e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(2718281828459045, 15), -1.5707963267948966)`, \[2.718281828459045, -1.5707963267948966e0\])\], ?S41)

| ?S41 |
| --- |
| \[0.0e0, -4.269867111336783e0\] |

### md:eval(md:native(`mul(decimal(2718281828459045, 15), -1.5707963267948966)`, \[2.718281828459045, -1.5707963267948966e0\]), ?T41)

| ?T41 |
| --- |
| -4.269867111336783e0 |

### md:all\_native(\[2.718281828459045, -1.5707963267948966e0\])

No.

### md:eval(`mul(decimal(2718281828459045, 15), -1.5707963267948966)`, ?U41)

| ?U41 |
| --- |
| -4.269867111336783e0 |

### md:eval\_args(\[2.718281828459045, -1.5707963267948966e0\], ?V41)

| ?V41 |
| --- |
| \[2.718281828459045, -1.5707963267948966e0\] |

### md:apply(mul, \[2.718281828459045, -1.5707963267948966e0\], ?W41)

| ?W41 |
| --- |
| -4.269867111336783e0 |

### md:floats(\[2.718281828459045, -1.5707963267948966e0\], \[?X41, ?Y41\])

| ?X41 | ?Y41 |
| --- | --- |
| 2.718281828459045e0 | -1.5707963267948966e0 |

### md:apply(add, \[0.0e0, -4.269867111336783e0\], ?Z41)

| ?Z41 |
| --- |
| -4.269867111336783e0 |

### md:floats(\[0.0e0, -4.269867111336783e0\], \[?A42, ?B42\])

| ?A42 | ?B42 |
| --- | --- |
| 0.0e0 | -4.269867111336783e0 |

### md:floats(\[-4.269867111336783e0\], \[?C42\])

| ?C42 |
| --- |
| -4.269867111336783e0 |

### md:is(?M8, md:native(`mul(1.0, cos(-4.269867111336783))`, \[1.0e0, -4.269867111336783e0\]))

| ?M8 |
| --- |
| -0.4282197734138283e0 |

### md:eval(md:native(`mul(1.0, cos(-4.269867111336783))`, \[1.0e0, -4.269867111336783e0\]), ?D42)

| ?D42 |
| --- |
| -0.4282197734138283e0 |

### md:all\_native(\[1.0e0, -4.269867111336783e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(-4.269867111336783))`, \[1.0e0, -4.269867111336783e0\]))

| ?O8 |
| --- |
| 0.9036746237763953e0 |

### md:eval(md:native(`mul(1.0, sin(-4.269867111336783))`, \[1.0e0, -4.269867111336783e0\]), ?E42)

| ?E42 |
| --- |
| 0.9036746237763953e0 |

### md:is(?G7, `mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), -1.5707963267948966))), [decimal(3141592653589793, 15), -1.5707963267948966]))`)

| ?G7 |
| --- |
| 139.0456366606487e0 |

### md:eval(`mul(pow(1.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), -1.5707963267948966))), [decimal(3141592653589793, 15), -1.5707963267948966]))`, ?F42)

| ?F42 |
| --- |
| 139.0456366606487e0 |

### md:eval\_args(\[`pow(1.0, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), -1.5707963267948966)))`, \[3.141592653589793, -1.5707963267948966e0\])\], ?G42)

| ?G42 |
| --- |
| \[1.0e0, 139.0456366606487e0\] |

### md:eval(md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), -1.5707963267948966)))`, \[3.141592653589793, -1.5707963267948966e0\]), ?H42)

| ?H42 |
| --- |
| 139.0456366606487e0 |

### md:all\_native(\[3.141592653589793, -1.5707963267948966e0\])

No.

### md:eval(`exp(sub(0, mul(decimal(3141592653589793, 15), -1.5707963267948966)))`, ?I42)

| ?I42 |
| --- |
| 139.0456366606487e0 |

### md:eval\_args(\[`sub(0, mul(decimal(3141592653589793, 15), -1.5707963267948966))`\], ?J42)

| ?J42 |
| --- |
| \[4.934802200544679e0\] |

### md:eval(`sub(0, mul(decimal(3141592653589793, 15), -1.5707963267948966))`, ?K42)

| ?K42 |
| --- |
| 4.934802200544679e0 |

### md:eval\_args(\[0, `mul(decimal(3141592653589793, 15), -1.5707963267948966)`\], ?L42)

| ?L42 |
| --- |
| \[0, -4.934802200544679e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), -1.5707963267948966)`, ?M42)

| ?M42 |
| --- |
| -4.934802200544679e0 |

### md:eval\_args(\[3.141592653589793, -1.5707963267948966e0\], ?N42)

| ?N42 |
| --- |
| \[3.141592653589793, -1.5707963267948966e0\] |

### md:apply(mul, \[3.141592653589793, -1.5707963267948966e0\], ?O42)

| ?O42 |
| --- |
| -4.934802200544679e0 |

### md:floats(\[3.141592653589793, -1.5707963267948966e0\], \[?P42, ?Q42\])

| ?P42 | ?Q42 |
| --- | --- |
| 3.141592653589793e0 | -1.5707963267948966e0 |

### md:apply(sub, \[0, -4.934802200544679e0\], ?R42)

| ?R42 |
| --- |
| 4.934802200544679e0 |

### md:floats(\[0, -4.934802200544679e0\], \[?S42, ?T42\])

| ?S42 | ?T42 |
| --- | --- |
| 0.0e0 | -4.934802200544679e0 |

### md:apply(exp, \[4.934802200544679e0\], ?U42)

| ?U42 |
| --- |
| 139.0456366606487e0 |

### md:apply(mul, \[1.0e0, 139.0456366606487e0\], ?V42)

| ?V42 |
| --- |
| 139.0456366606487e0 |

### md:floats(\[1.0e0, 139.0456366606487e0\], \[?W42, ?X42\])

| ?W42 | ?X42 |
| --- | --- |
| 1.0e0 | 139.0456366606487e0 |

### md:floats(\[139.0456366606487e0\], \[?Y42\])

| ?Y42 |
| --- |
| 139.0456366606487e0 |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(1.0)), struct('md:native', mul(0, -1.5707963267948966), [0, -1.5707963267948966]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(1.0)), struct('md:native', mul(0, -1.5707963267948966), [0, -1.5707963267948966]))`, ?Z42)

| ?Z42 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(1.0))`, md:native(`mul(0, -1.5707963267948966)`, \[0, -1.5707963267948966e0\])\], ?A43)

| ?A43 |
| --- |
| \[0.0e0, -0.0e0\] |

### md:is(?M8, md:native(`mul(139.0456366606487, cos(0.0))`, \[139.0456366606487e0, 0.0e0\]))

| ?M8 |
| --- |
| 139.0456366606487e0 |

### md:eval(md:native(`mul(139.0456366606487, cos(0.0))`, \[139.0456366606487e0, 0.0e0\]), ?B43)

| ?B43 |
| --- |
| 139.0456366606487e0 |

### md:all\_native(\[139.0456366606487e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(139.0456366606487, sin(0.0))`, \[139.0456366606487e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(139.0456366606487, sin(0.0))`, \[139.0456366606487e0, 0.0e0\]), ?C43)

| ?C43 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(1.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(1.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, -1.5707963267948966))), [0, -1.5707963267948966]))`, ?D43)

| ?D43 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(1.0, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, -1.5707963267948966)))`, \[0, -1.5707963267948966e0\])\], ?E43)

| ?E43 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(1.0)), struct('md:native', mul(decimal(-15707963267948966, 16), -1.5707963267948966), [decimal(-15707963267948966, 16), -1.5707963267948966]))`)

| ?V7 |
| --- |
| 2.4674011002723395e0 |

### md:eval(`add(mul(0, log(1.0)), struct('md:native', mul(decimal(-15707963267948966, 16), -1.5707963267948966), [decimal(-15707963267948966, 16), -1.5707963267948966]))`, ?F43)

| ?F43 |
| --- |
| 2.4674011002723395e0 |

### md:eval\_args(\[`mul(0, log(1.0))`, md:native(`mul(decimal(-15707963267948966, 16), -1.5707963267948966)`, \[-1.5707963267948966, -1.5707963267948966e0\])\], ?G43)

| ?G43 |
| --- |
| \[0.0e0, 2.4674011002723395e0\] |

### md:eval(md:native(`mul(decimal(-15707963267948966, 16), -1.5707963267948966)`, \[-1.5707963267948966, -1.5707963267948966e0\]), ?H43)

| ?H43 |
| --- |
| 2.4674011002723395e0 |

### md:all\_native(\[-1.5707963267948966, -1.5707963267948966e0\])

No.

### md:eval(`mul(decimal(-15707963267948966, 16), -1.5707963267948966)`, ?I43)

| ?I43 |
| --- |
| 2.4674011002723395e0 |

### md:eval\_args(\[-1.5707963267948966, -1.5707963267948966e0\], ?J43)

| ?J43 |
| --- |
| \[-1.5707963267948966, -1.5707963267948966e0\] |

### md:apply(mul, \[-1.5707963267948966, -1.5707963267948966e0\], ?K43)

| ?K43 |
| --- |
| 2.4674011002723395e0 |

### md:floats(\[-1.5707963267948966, -1.5707963267948966e0\], \[?L43, ?M43\])

| ?L43 | ?M43 |
| --- | --- |
| -1.5707963267948966e0 | -1.5707963267948966e0 |

### md:apply(add, \[0.0e0, 2.4674011002723395e0\], ?N43)

| ?N43 |
| --- |
| 2.4674011002723395e0 |

### md:floats(\[0.0e0, 2.4674011002723395e0\], \[?O43, ?P43\])

| ?O43 | ?P43 |
| --- | --- |
| 0.0e0 | 2.4674011002723395e0 |

### md:floats(\[2.4674011002723395e0\], \[?Q43\])

| ?Q43 |
| --- |
| 2.4674011002723395e0 |

### md:is(?M8, md:native(`mul(1.0, cos(2.4674011002723395))`, \[1.0e0, 2.4674011002723395e0\]))

| ?M8 |
| --- |
| -0.7812118921104881e0 |

### md:eval(md:native(`mul(1.0, cos(2.4674011002723395))`, \[1.0e0, 2.4674011002723395e0\]), ?R43)

| ?R43 |
| --- |
| -0.7812118921104881e0 |

### md:all\_native(\[1.0e0, 2.4674011002723395e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(2.4674011002723395))`, \[1.0e0, 2.4674011002723395e0\]))

| ?O8 |
| --- |
| 0.6242659526396992e0 |

### md:eval(md:native(`mul(1.0, sin(2.4674011002723395))`, \[1.0e0, 2.4674011002723395e0\]), ?S43)

| ?S43 |
| --- |
| 0.6242659526396992e0 |

### md:number(2.23606797749979e0)

Yes.

### md:number(0.4636476090008061e0)

Yes.

### md:is(?G7, `mul(pow(2.23606797749979, 1), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 2.23606797749979e0 |

### md:eval(`mul(pow(2.23606797749979, 1), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`, ?T43)

| ?T43 |
| --- |
| 2.23606797749979e0 |

### md:eval\_args(\[`pow(2.23606797749979, 1)`, md:native(`exp(sub(0, mul(0, 0.4636476090008061)))`, \[0, 0.4636476090008061e0\])\], ?U43)

| ?U43 |
| --- |
| \[2.23606797749979e0, 1.0e0\] |

### md:eval(`pow(2.23606797749979, 1)`, ?V43)

| ?V43 |
| --- |
| 2.23606797749979e0 |

### md:eval\_args(\[2.23606797749979e0, 1\], ?W43)

| ?W43 |
| --- |
| \[2.23606797749979e0, 1\] |

### md:apply(pow, \[2.23606797749979e0, 1\], ?X43)

| ?X43 |
| --- |
| 2.23606797749979e0 |

### md:floats(\[2.23606797749979e0, 1\], \[?Y43, ?Z43\])

| ?Y43 | ?Z43 |
| --- | --- |
| 2.23606797749979e0 | 1.0e0 |

### md:eval(md:native(`exp(sub(0, mul(0, 0.4636476090008061)))`, \[0, 0.4636476090008061e0\]), ?A44)

| ?A44 |
| --- |
| 1.0e0 |

### md:all\_native(\[0, 0.4636476090008061e0\])

Yes.

### md:apply(mul, \[2.23606797749979e0, 1.0e0\], ?B44)

| ?B44 |
| --- |
| 2.23606797749979e0 |

### md:floats(\[2.23606797749979e0, 1.0e0\], \[?C44, ?D44\])

| ?C44 | ?D44 |
| --- | --- |
| 2.23606797749979e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(1, 0.4636476090008061), [1, 0.4636476090008061]))`)

| ?V7 |
| --- |
| 0.4636476090008061e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(1, 0.4636476090008061), [1, 0.4636476090008061]))`, ?E44)

| ?E44 |
| --- |
| 0.4636476090008061e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(1, 0.4636476090008061)`, \[1, 0.4636476090008061e0\])\], ?F44)

| ?F44 |
| --- |
| \[0.0e0, 0.4636476090008061e0\] |

### md:eval(`mul(0, log(2.23606797749979))`, ?G44)

| ?G44 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0, `log(2.23606797749979)`\], ?H44)

| ?H44 |
| --- |
| \[0, 0.8047189562170503e0\] |

### md:eval(`log(2.23606797749979)`, ?I44)

| ?I44 |
| --- |
| 0.8047189562170503e0 |

### md:eval\_args(\[2.23606797749979e0\], ?J44)

| ?J44 |
| --- |
| \[2.23606797749979e0\] |

### md:apply(log, \[2.23606797749979e0\], ?K44)

| ?K44 |
| --- |
| 0.8047189562170503e0 |

### md:floats(\[2.23606797749979e0\], \[?L44\])

| ?L44 |
| --- |
| 2.23606797749979e0 |

### md:apply(mul, \[0, 0.8047189562170503e0\], ?M44)

| ?M44 |
| --- |
| 0.0e0 |

### md:floats(\[0, 0.8047189562170503e0\], \[?N44, ?O44\])

| ?N44 | ?O44 |
| --- | --- |
| 0.0e0 | 0.8047189562170503e0 |

### md:floats(\[0.8047189562170503e0\], \[?P44\])

| ?P44 |
| --- |
| 0.8047189562170503e0 |

### md:eval(md:native(`mul(1, 0.4636476090008061)`, \[1, 0.4636476090008061e0\]), ?Q44)

| ?Q44 |
| --- |
| 0.4636476090008061e0 |

### md:all\_native(\[1, 0.4636476090008061e0\])

Yes.

### md:apply(add, \[0.0e0, 0.4636476090008061e0\], ?R44)

| ?R44 |
| --- |
| 0.4636476090008061e0 |

### md:floats(\[0.0e0, 0.4636476090008061e0\], \[?S44, ?T44\])

| ?S44 | ?T44 |
| --- | --- |
| 0.0e0 | 0.4636476090008061e0 |

### md:floats(\[0.4636476090008061e0\], \[?U44\])

| ?U44 |
| --- |
| 0.4636476090008061e0 |

### md:is(?M8, md:native(`mul(2.23606797749979, cos(0.4636476090008061))`, \[2.23606797749979e0, 0.4636476090008061e0\]))

| ?M8 |
| --- |
| 2.0e0 |

### md:eval(md:native(`mul(2.23606797749979, cos(0.4636476090008061))`, \[2.23606797749979e0, 0.4636476090008061e0\]), ?V44)

| ?V44 |
| --- |
| 2.0e0 |

### md:all\_native(\[2.23606797749979e0, 0.4636476090008061e0\])

Yes.

### md:is(?O8, md:native(`mul(2.23606797749979, sin(0.4636476090008061))`, \[2.23606797749979e0, 0.4636476090008061e0\]))

| ?O8 |
| --- |
| 1.0e0 |

### md:eval(md:native(`mul(2.23606797749979, sin(0.4636476090008061))`, \[2.23606797749979e0, 0.4636476090008061e0\]), ?W44)

| ?W44 |
| --- |
| 1.0e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 2), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 5.000000000000001e0 |

### md:eval(`mul(pow(2.23606797749979, 2), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`, ?X44)

| ?X44 |
| --- |
| 5.000000000000001e0 |

### md:eval\_args(\[`pow(2.23606797749979, 2)`, md:native(`exp(sub(0, mul(0, 0.4636476090008061)))`, \[0, 0.4636476090008061e0\])\], ?Y44)

| ?Y44 |
| --- |
| \[5.000000000000001e0, 1.0e0\] |

### md:eval(`pow(2.23606797749979, 2)`, ?Z44)

| ?Z44 |
| --- |
| 5.000000000000001e0 |

### md:eval\_args(\[2.23606797749979e0, 2\], ?A45)

| ?A45 |
| --- |
| \[2.23606797749979e0, 2\] |

### md:apply(pow, \[2.23606797749979e0, 2\], ?B45)

| ?B45 |
| --- |
| 5.000000000000001e0 |

### md:floats(\[2.23606797749979e0, 2\], \[?C45, ?D45\])

| ?C45 | ?D45 |
| --- | --- |
| 2.23606797749979e0 | 2.0e0 |

### md:apply(mul, \[5.000000000000001e0, 1.0e0\], ?E45)

| ?E45 |
| --- |
| 5.000000000000001e0 |

### md:floats(\[5.000000000000001e0, 1.0e0\], \[?F45, ?G45\])

| ?F45 | ?G45 |
| --- | --- |
| 5.000000000000001e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(2, 0.4636476090008061), [2, 0.4636476090008061]))`)

| ?V7 |
| --- |
| 0.9272952180016122e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(2, 0.4636476090008061), [2, 0.4636476090008061]))`, ?H45)

| ?H45 |
| --- |
| 0.9272952180016122e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(2, 0.4636476090008061)`, \[2, 0.4636476090008061e0\])\], ?I45)

| ?I45 |
| --- |
| \[0.0e0, 0.9272952180016122e0\] |

### md:eval(md:native(`mul(2, 0.4636476090008061)`, \[2, 0.4636476090008061e0\]), ?J45)

| ?J45 |
| --- |
| 0.9272952180016122e0 |

### md:all\_native(\[2, 0.4636476090008061e0\])

Yes.

### md:apply(add, \[0.0e0, 0.9272952180016122e0\], ?K45)

| ?K45 |
| --- |
| 0.9272952180016122e0 |

### md:floats(\[0.0e0, 0.9272952180016122e0\], \[?L45, ?M45\])

| ?L45 | ?M45 |
| --- | --- |
| 0.0e0 | 0.9272952180016122e0 |

### md:floats(\[0.9272952180016122e0\], \[?N45\])

| ?N45 |
| --- |
| 0.9272952180016122e0 |

### md:is(?M8, md:native(`mul(5.000000000000001, cos(0.9272952180016122))`, \[5.000000000000001e0, 0.9272952180016122e0\]))

| ?M8 |
| --- |
| 3.000000000000001e0 |

### md:eval(md:native(`mul(5.000000000000001, cos(0.9272952180016122))`, \[5.000000000000001e0, 0.9272952180016122e0\]), ?O45)

| ?O45 |
| --- |
| 3.000000000000001e0 |

### md:all\_native(\[5.000000000000001e0, 0.9272952180016122e0\])

Yes.

### md:is(?O8, md:native(`mul(5.000000000000001, sin(0.9272952180016122))`, \[5.000000000000001e0, 0.9272952180016122e0\]))

| ?O8 |
| --- |
| 4.0e0 |

### md:eval(md:native(`mul(5.000000000000001, sin(0.9272952180016122))`, \[5.000000000000001e0, 0.9272952180016122e0\]), ?P45)

| ?P45 |
| --- |
| 4.0e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(1, 0.4636476090008061))), [1, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 0.6289851641286456e0 |

### md:eval(`mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(1, 0.4636476090008061))), [1, 0.4636476090008061]))`, ?Q45)

| ?Q45 |
| --- |
| 0.6289851641286456e0 |

### md:eval\_args(\[`pow(2.23606797749979, 0)`, md:native(`exp(sub(0, mul(1, 0.4636476090008061)))`, \[1, 0.4636476090008061e0\])\], ?R45)

| ?R45 |
| --- |
| \[1.0e0, 0.6289851641286456e0\] |

### md:eval(`pow(2.23606797749979, 0)`, ?S45)

| ?S45 |
| --- |
| 1.0e0 |

### md:eval\_args(\[2.23606797749979e0, 0\], ?T45)

| ?T45 |
| --- |
| \[2.23606797749979e0, 0\] |

### md:apply(pow, \[2.23606797749979e0, 0\], ?U45)

| ?U45 |
| --- |
| 1.0e0 |

### md:floats(\[2.23606797749979e0, 0\], \[?V45, ?W45\])

| ?V45 | ?W45 |
| --- | --- |
| 2.23606797749979e0 | 0.0e0 |

### md:eval(md:native(`exp(sub(0, mul(1, 0.4636476090008061)))`, \[1, 0.4636476090008061e0\]), ?X45)

| ?X45 |
| --- |
| 0.6289851641286456e0 |

### md:apply(mul, \[1.0e0, 0.6289851641286456e0\], ?Y45)

| ?Y45 |
| --- |
| 0.6289851641286456e0 |

### md:floats(\[1.0e0, 0.6289851641286456e0\], \[?Z45, ?A46\])

| ?Z45 | ?A46 |
| --- | --- |
| 1.0e0 | 0.6289851641286456e0 |

### md:floats(\[0.6289851641286456e0\], \[?B46\])

| ?B46 |
| --- |
| 0.6289851641286456e0 |

### md:is(?V7, `add(mul(1, log(2.23606797749979)), struct('md:native', mul(0, 0.4636476090008061), [0, 0.4636476090008061]))`)

| ?V7 |
| --- |
| 0.8047189562170503e0 |

### md:eval(`add(mul(1, log(2.23606797749979)), struct('md:native', mul(0, 0.4636476090008061), [0, 0.4636476090008061]))`, ?C46)

| ?C46 |
| --- |
| 0.8047189562170503e0 |

### md:eval\_args(\[`mul(1, log(2.23606797749979))`, md:native(`mul(0, 0.4636476090008061)`, \[0, 0.4636476090008061e0\])\], ?D46)

| ?D46 |
| --- |
| \[0.8047189562170503e0, 0.0e0\] |

### md:eval(`mul(1, log(2.23606797749979))`, ?E46)

| ?E46 |
| --- |
| 0.8047189562170503e0 |

### md:eval\_args(\[1, `log(2.23606797749979)`\], ?F46)

| ?F46 |
| --- |
| \[1, 0.8047189562170503e0\] |

### md:apply(mul, \[1, 0.8047189562170503e0\], ?G46)

| ?G46 |
| --- |
| 0.8047189562170503e0 |

### md:floats(\[1, 0.8047189562170503e0\], \[?H46, ?I46\])

| ?H46 | ?I46 |
| --- | --- |
| 1.0e0 | 0.8047189562170503e0 |

### md:eval(md:native(`mul(0, 0.4636476090008061)`, \[0, 0.4636476090008061e0\]), ?J46)

| ?J46 |
| --- |
| 0.0e0 |

### md:apply(add, \[0.8047189562170503e0, 0.0e0\], ?K46)

| ?K46 |
| --- |
| 0.8047189562170503e0 |

### md:floats(\[0.8047189562170503e0, 0.0e0\], \[?L46, ?M46\])

| ?L46 | ?M46 |
| --- | --- |
| 0.8047189562170503e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(0.6289851641286456, cos(0.8047189562170503))`, \[0.6289851641286456e0, 0.8047189562170503e0\]))

| ?M8 |
| --- |
| 0.4360840896418864e0 |

### md:eval(md:native(`mul(0.6289851641286456, cos(0.8047189562170503))`, \[0.6289851641286456e0, 0.8047189562170503e0\]), ?N46)

| ?N46 |
| --- |
| 0.4360840896418864e0 |

### md:all\_native(\[0.6289851641286456e0, 0.8047189562170503e0\])

Yes.

### md:is(?O8, md:native(`mul(0.6289851641286456, sin(0.8047189562170503))`, \[0.6289851641286456e0, 0.8047189562170503e0\]))

| ?O8 |
| --- |
| 0.45326923947599446e0 |

### md:eval(md:native(`mul(0.6289851641286456, sin(0.8047189562170503))`, \[0.6289851641286456e0, 0.8047189562170503e0\]), ?O46)

| ?O46 |
| --- |
| 0.45326923947599446e0 |

### md:is(?G7, `mul(pow(2.23606797749979, -1), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 0.4472135954999579e0 |

### md:eval(`mul(pow(2.23606797749979, -1), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`, ?P46)

| ?P46 |
| --- |
| 0.4472135954999579e0 |

### md:eval\_args(\[`pow(2.23606797749979, -1)`, md:native(`exp(sub(0, mul(0, 0.4636476090008061)))`, \[0, 0.4636476090008061e0\])\], ?Q46)

| ?Q46 |
| --- |
| \[0.4472135954999579e0, 1.0e0\] |

### md:eval(`pow(2.23606797749979, -1)`, ?R46)

| ?R46 |
| --- |
| 0.4472135954999579e0 |

### md:eval\_args(\[2.23606797749979e0, -1\], ?S46)

| ?S46 |
| --- |
| \[2.23606797749979e0, -1\] |

### md:apply(pow, \[2.23606797749979e0, -1\], ?T46)

| ?T46 |
| --- |
| 0.4472135954999579e0 |

### md:floats(\[2.23606797749979e0, -1\], \[?U46, ?V46\])

| ?U46 | ?V46 |
| --- | --- |
| 2.23606797749979e0 | -1.0e0 |

### md:apply(mul, \[0.4472135954999579e0, 1.0e0\], ?W46)

| ?W46 |
| --- |
| 0.4472135954999579e0 |

### md:floats(\[0.4472135954999579e0, 1.0e0\], \[?X46, ?Y46\])

| ?X46 | ?Y46 |
| --- | --- |
| 0.4472135954999579e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(-1, 0.4636476090008061), [-1, 0.4636476090008061]))`)

| ?V7 |
| --- |
| -0.4636476090008061e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(-1, 0.4636476090008061), [-1, 0.4636476090008061]))`, ?Z46)

| ?Z46 |
| --- |
| -0.4636476090008061e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(-1, 0.4636476090008061)`, \[-1, 0.4636476090008061e0\])\], ?A47)

| ?A47 |
| --- |
| \[0.0e0, -0.4636476090008061e0\] |

### md:eval(md:native(`mul(-1, 0.4636476090008061)`, \[-1, 0.4636476090008061e0\]), ?B47)

| ?B47 |
| --- |
| -0.4636476090008061e0 |

### md:all\_native(\[-1, 0.4636476090008061e0\])

Yes.

### md:apply(add, \[0.0e0, -0.4636476090008061e0\], ?C47)

| ?C47 |
| --- |
| -0.4636476090008061e0 |

### md:floats(\[0.0e0, -0.4636476090008061e0\], \[?D47, ?E47\])

| ?D47 | ?E47 |
| --- | --- |
| 0.0e0 | -0.4636476090008061e0 |

### md:floats(\[-0.4636476090008061e0\], \[?F47\])

| ?F47 |
| --- |
| -0.4636476090008061e0 |

### md:is(?M8, md:native(`mul(0.4472135954999579, cos(-0.4636476090008061))`, \[0.4472135954999579e0, -0.4636476090008061e0\]))

| ?M8 |
| --- |
| 0.39999999999999997e0 |

### md:eval(md:native(`mul(0.4472135954999579, cos(-0.4636476090008061))`, \[0.4472135954999579e0, -0.4636476090008061e0\]), ?G47)

| ?G47 |
| --- |
| 0.39999999999999997e0 |

### md:all\_native(\[0.4472135954999579e0, -0.4636476090008061e0\])

Yes.

### md:is(?O8, md:native(`mul(0.4472135954999579, sin(-0.4636476090008061))`, \[0.4472135954999579e0, -0.4636476090008061e0\]))

| ?O8 |
| --- |
| -0.19999999999999998e0 |

### md:eval(md:native(`mul(0.4472135954999579, sin(-0.4636476090008061))`, \[0.4472135954999579e0, -0.4636476090008061e0\]), ?H47)

| ?H47 |
| --- |
| -0.19999999999999998e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(-1, 0.4636476090008061))), [-1, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 1.5898626184376445e0 |

### md:eval(`mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(-1, 0.4636476090008061))), [-1, 0.4636476090008061]))`, ?I47)

| ?I47 |
| --- |
| 1.5898626184376445e0 |

### md:eval\_args(\[`pow(2.23606797749979, 0)`, md:native(`exp(sub(0, mul(-1, 0.4636476090008061)))`, \[-1, 0.4636476090008061e0\])\], ?J47)

| ?J47 |
| --- |
| \[1.0e0, 1.5898626184376445e0\] |

### md:eval(md:native(`exp(sub(0, mul(-1, 0.4636476090008061)))`, \[-1, 0.4636476090008061e0\]), ?K47)

| ?K47 |
| --- |
| 1.5898626184376445e0 |

### md:apply(mul, \[1.0e0, 1.5898626184376445e0\], ?L47)

| ?L47 |
| --- |
| 1.5898626184376445e0 |

### md:floats(\[1.0e0, 1.5898626184376445e0\], \[?M47, ?N47\])

| ?M47 | ?N47 |
| --- | --- |
| 1.0e0 | 1.5898626184376445e0 |

### md:floats(\[1.5898626184376445e0\], \[?O47\])

| ?O47 |
| --- |
| 1.5898626184376445e0 |

### md:is(?V7, `add(mul(-1, log(2.23606797749979)), struct('md:native', mul(0, 0.4636476090008061), [0, 0.4636476090008061]))`)

| ?V7 |
| --- |
| -0.8047189562170503e0 |

### md:eval(`add(mul(-1, log(2.23606797749979)), struct('md:native', mul(0, 0.4636476090008061), [0, 0.4636476090008061]))`, ?P47)

| ?P47 |
| --- |
| -0.8047189562170503e0 |

### md:eval\_args(\[`mul(-1, log(2.23606797749979))`, md:native(`mul(0, 0.4636476090008061)`, \[0, 0.4636476090008061e0\])\], ?Q47)

| ?Q47 |
| --- |
| \[-0.8047189562170503e0, 0.0e0\] |

### md:eval(`mul(-1, log(2.23606797749979))`, ?R47)

| ?R47 |
| --- |
| -0.8047189562170503e0 |

### md:eval\_args(\[-1, `log(2.23606797749979)`\], ?S47)

| ?S47 |
| --- |
| \[-1, 0.8047189562170503e0\] |

### md:apply(mul, \[-1, 0.8047189562170503e0\], ?T47)

| ?T47 |
| --- |
| -0.8047189562170503e0 |

### md:floats(\[-1, 0.8047189562170503e0\], \[?U47, ?V47\])

| ?U47 | ?V47 |
| --- | --- |
| -1.0e0 | 0.8047189562170503e0 |

### md:apply(add, \[-0.8047189562170503e0, 0.0e0\], ?W47)

| ?W47 |
| --- |
| -0.8047189562170503e0 |

### md:floats(\[-0.8047189562170503e0, 0.0e0\], \[?X47, ?Y47\])

| ?X47 | ?Y47 |
| --- | --- |
| -0.8047189562170503e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(1.5898626184376445, cos(-0.8047189562170503))`, \[1.5898626184376445e0, -0.8047189562170503e0\]))

| ?M8 |
| --- |
| 1.1022736817290708e0 |

### md:eval(md:native(`mul(1.5898626184376445, cos(-0.8047189562170503))`, \[1.5898626184376445e0, -0.8047189562170503e0\]), ?Z47)

| ?Z47 |
| --- |
| 1.1022736817290708e0 |

### md:all\_native(\[1.5898626184376445e0, -0.8047189562170503e0\])

Yes.

### md:is(?O8, md:native(`mul(1.5898626184376445, sin(-0.8047189562170503))`, \[1.5898626184376445e0, -0.8047189562170503e0\]))

| ?O8 |
| --- |
| -1.145711951614734e0 |

### md:eval(md:native(`mul(1.5898626184376445, sin(-0.8047189562170503))`, \[1.5898626184376445e0, -0.8047189562170503e0\]), ?A48)

| ?A48 |
| --- |
| -1.145711951614734e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 2), struct('md:native', exp(sub(0, mul(1, 0.4636476090008061))), [1, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 3.1449258206432287e0 |

### md:eval(`mul(pow(2.23606797749979, 2), struct('md:native', exp(sub(0, mul(1, 0.4636476090008061))), [1, 0.4636476090008061]))`, ?B48)

| ?B48 |
| --- |
| 3.1449258206432287e0 |

### md:eval\_args(\[`pow(2.23606797749979, 2)`, md:native(`exp(sub(0, mul(1, 0.4636476090008061)))`, \[1, 0.4636476090008061e0\])\], ?C48)

| ?C48 |
| --- |
| \[5.000000000000001e0, 0.6289851641286456e0\] |

### md:apply(mul, \[5.000000000000001e0, 0.6289851641286456e0\], ?D48)

| ?D48 |
| --- |
| 3.1449258206432287e0 |

### md:floats(\[5.000000000000001e0, 0.6289851641286456e0\], \[?E48, ?F48\])

| ?E48 | ?F48 |
| --- | --- |
| 5.000000000000001e0 | 0.6289851641286456e0 |

### md:is(?V7, `add(mul(1, log(2.23606797749979)), struct('md:native', mul(2, 0.4636476090008061), [2, 0.4636476090008061]))`)

| ?V7 |
| --- |
| 1.7320141742186625e0 |

### md:eval(`add(mul(1, log(2.23606797749979)), struct('md:native', mul(2, 0.4636476090008061), [2, 0.4636476090008061]))`, ?G48)

| ?G48 |
| --- |
| 1.7320141742186625e0 |

### md:eval\_args(\[`mul(1, log(2.23606797749979))`, md:native(`mul(2, 0.4636476090008061)`, \[2, 0.4636476090008061e0\])\], ?H48)

| ?H48 |
| --- |
| \[0.8047189562170503e0, 0.9272952180016122e0\] |

### md:apply(add, \[0.8047189562170503e0, 0.9272952180016122e0\], ?I48)

| ?I48 |
| --- |
| 1.7320141742186625e0 |

### md:floats(\[0.8047189562170503e0, 0.9272952180016122e0\], \[?J48, ?K48\])

| ?J48 | ?K48 |
| --- | --- |
| 0.8047189562170503e0 | 0.9272952180016122e0 |

### md:is(?M8, md:native(`mul(3.1449258206432287, cos(1.7320141742186625))`, \[3.1449258206432287e0, 1.7320141742186625e0\]))

| ?M8 |
| --- |
| -0.5048246889783189e0 |

### md:eval(md:native(`mul(3.1449258206432287, cos(1.7320141742186625))`, \[3.1449258206432287e0, 1.7320141742186625e0\]), ?L48)

| ?L48 |
| --- |
| -0.5048246889783189e0 |

### md:all\_native(\[3.1449258206432287e0, 1.7320141742186625e0\])

Yes.

### md:is(?O8, md:native(`mul(3.1449258206432287, sin(1.7320141742186625))`, \[3.1449258206432287e0, 1.7320141742186625e0\]))

| ?O8 |
| --- |
| 3.1041440769955297e0 |

### md:eval(md:native(`mul(3.1449258206432287, sin(1.7320141742186625))`, \[3.1449258206432287e0, 1.7320141742186625e0\]), ?M48)

| ?M48 |
| --- |
| 3.1041440769955297e0 |

### md:is(?G7, `mul(pow(2.23606797749979, -2), struct('md:native', exp(sub(0, mul(-1, 0.4636476090008061))), [-1, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 0.3179725236875289e0 |

### md:eval(`mul(pow(2.23606797749979, -2), struct('md:native', exp(sub(0, mul(-1, 0.4636476090008061))), [-1, 0.4636476090008061]))`, ?N48)

| ?N48 |
| --- |
| 0.3179725236875289e0 |

### md:eval\_args(\[`pow(2.23606797749979, -2)`, md:native(`exp(sub(0, mul(-1, 0.4636476090008061)))`, \[-1, 0.4636476090008061e0\])\], ?O48)

| ?O48 |
| --- |
| \[0.19999999999999998e0, 1.5898626184376445e0\] |

### md:eval(`pow(2.23606797749979, -2)`, ?P48)

| ?P48 |
| --- |
| 0.19999999999999998e0 |

### md:eval\_args(\[2.23606797749979e0, -2\], ?Q48)

| ?Q48 |
| --- |
| \[2.23606797749979e0, -2\] |

### md:apply(pow, \[2.23606797749979e0, -2\], ?R48)

| ?R48 |
| --- |
| 0.19999999999999998e0 |

### md:floats(\[2.23606797749979e0, -2\], \[?S48, ?T48\])

| ?S48 | ?T48 |
| --- | --- |
| 2.23606797749979e0 | -2.0e0 |

### md:apply(mul, \[0.19999999999999998e0, 1.5898626184376445e0\], ?U48)

| ?U48 |
| --- |
| 0.3179725236875289e0 |

### md:floats(\[0.19999999999999998e0, 1.5898626184376445e0\], \[?V48, ?W48\])

| ?V48 | ?W48 |
| --- | --- |
| 0.19999999999999998e0 | 1.5898626184376445e0 |

### md:is(?V7, `add(mul(-1, log(2.23606797749979)), struct('md:native', mul(-2, 0.4636476090008061), [-2, 0.4636476090008061]))`)

| ?V7 |
| --- |
| -1.7320141742186625e0 |

### md:eval(`add(mul(-1, log(2.23606797749979)), struct('md:native', mul(-2, 0.4636476090008061), [-2, 0.4636476090008061]))`, ?X48)

| ?X48 |
| --- |
| -1.7320141742186625e0 |

### md:eval\_args(\[`mul(-1, log(2.23606797749979))`, md:native(`mul(-2, 0.4636476090008061)`, \[-2, 0.4636476090008061e0\])\], ?Y48)

| ?Y48 |
| --- |
| \[-0.8047189562170503e0, -0.9272952180016122e0\] |

### md:eval(md:native(`mul(-2, 0.4636476090008061)`, \[-2, 0.4636476090008061e0\]), ?Z48)

| ?Z48 |
| --- |
| -0.9272952180016122e0 |

### md:all\_native(\[-2, 0.4636476090008061e0\])

Yes.

### md:apply(add, \[-0.8047189562170503e0, -0.9272952180016122e0\], ?A49)

| ?A49 |
| --- |
| -1.7320141742186625e0 |

### md:floats(\[-0.8047189562170503e0, -0.9272952180016122e0\], \[?B49, ?C49\])

| ?B49 | ?C49 |
| --- | --- |
| -0.8047189562170503e0 | -0.9272952180016122e0 |

### md:floats(\[-0.9272952180016122e0\], \[?D49\])

| ?D49 |
| --- |
| -0.9272952180016122e0 |

### md:is(?M8, md:native(`mul(0.3179725236875289, cos(-1.7320141742186625))`, \[0.3179725236875289e0, -1.7320141742186625e0\]))

| ?M8 |
| --- |
| -0.05104107045086896e0 |

### md:eval(md:native(`mul(0.3179725236875289, cos(-1.7320141742186625))`, \[0.3179725236875289e0, -1.7320141742186625e0\]), ?E49)

| ?E49 |
| --- |
| -0.05104107045086896e0 |

### md:all\_native(\[0.3179725236875289e0, -1.7320141742186625e0\])

Yes.

### md:is(?O8, md:native(`mul(0.3179725236875289, sin(-1.7320141742186625))`, \[0.3179725236875289e0, -1.7320141742186625e0\]))

| ?O8 |
| --- |
| -0.31384922327041936e0 |

### md:eval(md:native(`mul(0.3179725236875289, sin(-1.7320141742186625))`, \[0.3179725236875289e0, -1.7320141742186625e0\]), ?F49)

| ?F49 |
| --- |
| -0.31384922327041936e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 3), struct('md:native', exp(sub(0, mul(4, 0.4636476090008061))), [4, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 1.7499136303782978e0 |

### md:eval(`mul(pow(2.23606797749979, 3), struct('md:native', exp(sub(0, mul(4, 0.4636476090008061))), [4, 0.4636476090008061]))`, ?G49)

| ?G49 |
| --- |
| 1.7499136303782978e0 |

### md:eval\_args(\[`pow(2.23606797749979, 3)`, md:native(`exp(sub(0, mul(4, 0.4636476090008061)))`, \[4, 0.4636476090008061e0\])\], ?H49)

| ?H49 |
| --- |
| \[11.18033988749895e0, 0.15651703329117256e0\] |

### md:eval(`pow(2.23606797749979, 3)`, ?I49)

| ?I49 |
| --- |
| 11.18033988749895e0 |

### md:eval\_args(\[2.23606797749979e0, 3\], ?J49)

| ?J49 |
| --- |
| \[2.23606797749979e0, 3\] |

### md:apply(pow, \[2.23606797749979e0, 3\], ?K49)

| ?K49 |
| --- |
| 11.18033988749895e0 |

### md:floats(\[2.23606797749979e0, 3\], \[?L49, ?M49\])

| ?L49 | ?M49 |
| --- | --- |
| 2.23606797749979e0 | 3.0e0 |

### md:eval(md:native(`exp(sub(0, mul(4, 0.4636476090008061)))`, \[4, 0.4636476090008061e0\]), ?N49)

| ?N49 |
| --- |
| 0.15651703329117256e0 |

### md:all\_native(\[4, 0.4636476090008061e0\])

Yes.

### md:apply(mul, \[11.18033988749895e0, 0.15651703329117256e0\], ?O49)

| ?O49 |
| --- |
| 1.7499136303782978e0 |

### md:floats(\[11.18033988749895e0, 0.15651703329117256e0\], \[?P49, ?Q49\])

| ?P49 | ?Q49 |
| --- | --- |
| 11.18033988749895e0 | 0.15651703329117256e0 |

### md:floats(\[0.15651703329117256e0\], \[?R49\])

| ?R49 |
| --- |
| 0.15651703329117256e0 |

### md:is(?V7, `add(mul(4, log(2.23606797749979)), struct('md:native', mul(3, 0.4636476090008061), [3, 0.4636476090008061]))`)

| ?V7 |
| --- |
| 4.6098186518706195e0 |

### md:eval(`add(mul(4, log(2.23606797749979)), struct('md:native', mul(3, 0.4636476090008061), [3, 0.4636476090008061]))`, ?S49)

| ?S49 |
| --- |
| 4.6098186518706195e0 |

### md:eval\_args(\[`mul(4, log(2.23606797749979))`, md:native(`mul(3, 0.4636476090008061)`, \[3, 0.4636476090008061e0\])\], ?T49)

| ?T49 |
| --- |
| \[3.218875824868201e0, 1.3909428270024182e0\] |

### md:eval(`mul(4, log(2.23606797749979))`, ?U49)

| ?U49 |
| --- |
| 3.218875824868201e0 |

### md:eval\_args(\[4, `log(2.23606797749979)`\], ?V49)

| ?V49 |
| --- |
| \[4, 0.8047189562170503e0\] |

### md:apply(mul, \[4, 0.8047189562170503e0\], ?W49)

| ?W49 |
| --- |
| 3.218875824868201e0 |

### md:floats(\[4, 0.8047189562170503e0\], \[?X49, ?Y49\])

| ?X49 | ?Y49 |
| --- | --- |
| 4.0e0 | 0.8047189562170503e0 |

### md:eval(md:native(`mul(3, 0.4636476090008061)`, \[3, 0.4636476090008061e0\]), ?Z49)

| ?Z49 |
| --- |
| 1.3909428270024182e0 |

### md:all\_native(\[3, 0.4636476090008061e0\])

Yes.

### md:apply(add, \[3.218875824868201e0, 1.3909428270024182e0\], ?A50)

| ?A50 |
| --- |
| 4.6098186518706195e0 |

### md:floats(\[3.218875824868201e0, 1.3909428270024182e0\], \[?B50, ?C50\])

| ?B50 | ?C50 |
| --- | --- |
| 3.218875824868201e0 | 1.3909428270024182e0 |

### md:floats(\[1.3909428270024182e0\], \[?D50\])

| ?D50 |
| --- |
| 1.3909428270024182e0 |

### md:is(?M8, md:native(`mul(1.7499136303782978, cos(4.6098186518706195))`, \[1.7499136303782978e0, 4.6098186518706195e0\]))

| ?M8 |
| --- |
| -0.17917465691658105e0 |

### md:eval(md:native(`mul(1.7499136303782978, cos(4.6098186518706195))`, \[1.7499136303782978e0, 4.6098186518706195e0\]), ?E50)

| ?E50 |
| --- |
| -0.17917465691658105e0 |

### md:all\_native(\[1.7499136303782978e0, 4.6098186518706195e0\])

Yes.

### md:is(?O8, md:native(`mul(1.7499136303782978, sin(4.6098186518706195))`, \[1.7499136303782978e0, 4.6098186518706195e0\]))

| ?O8 |
| --- |
| -1.7407165639766227e0 |

### md:eval(md:native(`mul(1.7499136303782978, sin(4.6098186518706195))`, \[1.7499136303782978e0, 4.6098186518706195e0\]), ?F50)

| ?F50 |
| --- |
| -1.7407165639766227e0 |

### md:is(?G7, `mul(pow(2.23606797749979, -4), struct('md:native', exp(sub(0, mul(3, 0.4636476090008061))), [3, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 0.009953623215135822e0 |

### md:eval(`mul(pow(2.23606797749979, -4), struct('md:native', exp(sub(0, mul(3, 0.4636476090008061))), [3, 0.4636476090008061]))`, ?G50)

| ?G50 |
| --- |
| 0.009953623215135822e0 |

### md:eval\_args(\[`pow(2.23606797749979, -4)`, md:native(`exp(sub(0, mul(3, 0.4636476090008061)))`, \[3, 0.4636476090008061e0\])\], ?H50)

| ?H50 |
| --- |
| \[0.039999999999999994e0, 0.2488405803783956e0\] |

### md:eval(`pow(2.23606797749979, -4)`, ?I50)

| ?I50 |
| --- |
| 0.039999999999999994e0 |

### md:eval\_args(\[2.23606797749979e0, -4\], ?J50)

| ?J50 |
| --- |
| \[2.23606797749979e0, -4\] |

### md:apply(pow, \[2.23606797749979e0, -4\], ?K50)

| ?K50 |
| --- |
| 0.039999999999999994e0 |

### md:floats(\[2.23606797749979e0, -4\], \[?L50, ?M50\])

| ?L50 | ?M50 |
| --- | --- |
| 2.23606797749979e0 | -4.0e0 |

### md:eval(md:native(`exp(sub(0, mul(3, 0.4636476090008061)))`, \[3, 0.4636476090008061e0\]), ?N50)

| ?N50 |
| --- |
| 0.2488405803783956e0 |

### md:apply(mul, \[0.039999999999999994e0, 0.2488405803783956e0\], ?O50)

| ?O50 |
| --- |
| 0.009953623215135822e0 |

### md:floats(\[0.039999999999999994e0, 0.2488405803783956e0\], \[?P50, ?Q50\])

| ?P50 | ?Q50 |
| --- | --- |
| 0.039999999999999994e0 | 0.2488405803783956e0 |

### md:floats(\[0.2488405803783956e0\], \[?R50\])

| ?R50 |
| --- |
| 0.2488405803783956e0 |

### md:is(?V7, `add(mul(3, log(2.23606797749979)), struct('md:native', mul(-4, 0.4636476090008061), [-4, 0.4636476090008061]))`)

| ?V7 |
| --- |
| 0.5595664326479264e0 |

### md:eval(`add(mul(3, log(2.23606797749979)), struct('md:native', mul(-4, 0.4636476090008061), [-4, 0.4636476090008061]))`, ?S50)

| ?S50 |
| --- |
| 0.5595664326479264e0 |

### md:eval\_args(\[`mul(3, log(2.23606797749979))`, md:native(`mul(-4, 0.4636476090008061)`, \[-4, 0.4636476090008061e0\])\], ?T50)

| ?T50 |
| --- |
| \[2.4141568686511508e0, -1.8545904360032244e0\] |

### md:eval(`mul(3, log(2.23606797749979))`, ?U50)

| ?U50 |
| --- |
| 2.4141568686511508e0 |

### md:eval\_args(\[3, `log(2.23606797749979)`\], ?V50)

| ?V50 |
| --- |
| \[3, 0.8047189562170503e0\] |

### md:apply(mul, \[3, 0.8047189562170503e0\], ?W50)

| ?W50 |
| --- |
| 2.4141568686511508e0 |

### md:floats(\[3, 0.8047189562170503e0\], \[?X50, ?Y50\])

| ?X50 | ?Y50 |
| --- | --- |
| 3.0e0 | 0.8047189562170503e0 |

### md:eval(md:native(`mul(-4, 0.4636476090008061)`, \[-4, 0.4636476090008061e0\]), ?Z50)

| ?Z50 |
| --- |
| -1.8545904360032244e0 |

### md:all\_native(\[-4, 0.4636476090008061e0\])

Yes.

### md:apply(add, \[2.4141568686511508e0, -1.8545904360032244e0\], ?A51)

| ?A51 |
| --- |
| 0.5595664326479264e0 |

### md:floats(\[2.4141568686511508e0, -1.8545904360032244e0\], \[?B51, ?C51\])

| ?B51 | ?C51 |
| --- | --- |
| 2.4141568686511508e0 | -1.8545904360032244e0 |

### md:floats(\[-1.8545904360032244e0\], \[?D51\])

| ?D51 |
| --- |
| -1.8545904360032244e0 |

### md:is(?M8, md:native(`mul(0.009953623215135822, cos(0.5595664326479264))`, \[0.009953623215135822e0, 0.5595664326479264e0\]))

| ?M8 |
| --- |
| 0.00843554971853692e0 |

### md:eval(md:native(`mul(0.009953623215135822, cos(0.5595664326479264))`, \[0.009953623215135822e0, 0.5595664326479264e0\]), ?E51)

| ?E51 |
| --- |
| 0.00843554971853692e0 |

### md:all\_native(\[0.009953623215135822e0, 0.5595664326479264e0\])

Yes.

### md:is(?O8, md:native(`mul(0.009953623215135822, sin(0.5595664326479264))`, \[0.009953623215135822e0, 0.5595664326479264e0\]))

| ?O8 |
| --- |
| 0.005283570388949358e0 |

### md:eval(md:native(`mul(0.009953623215135822, sin(0.5595664326479264))`, \[0.009953623215135822e0, 0.5595664326479264e0\]), ?F51)

| ?F51 |
| --- |
| 0.005283570388949358e0 |

### md:is(?G7, `mul(pow(2.23606797749979, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 1.4953487812212205e0 |

### md:eval(`mul(pow(2.23606797749979, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`, ?G51)

| ?G51 |
| --- |
| 1.4953487812212205e0 |

### md:eval\_args(\[`pow(2.23606797749979, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, 0.4636476090008061)))`, \[0, 0.4636476090008061e0\])\], ?H51)

| ?H51 |
| --- |
| \[1.4953487812212205e0, 1.0e0\] |

### md:eval(`pow(2.23606797749979, decimal(5, 1))`, ?I51)

| ?I51 |
| --- |
| 1.4953487812212205e0 |

### md:eval\_args(\[2.23606797749979e0, 0.5\], ?J51)

| ?J51 |
| --- |
| \[2.23606797749979e0, 0.5\] |

### md:apply(pow, \[2.23606797749979e0, 0.5\], ?K51)

| ?K51 |
| --- |
| 1.4953487812212205e0 |

### md:floats(\[2.23606797749979e0, 0.5\], \[?L51, ?M51\])

| ?L51 | ?M51 |
| --- | --- |
| 2.23606797749979e0 | 0.5e0 |

### md:apply(mul, \[1.4953487812212205e0, 1.0e0\], ?N51)

| ?N51 |
| --- |
| 1.4953487812212205e0 |

### md:floats(\[1.4953487812212205e0, 1.0e0\], \[?O51, ?P51\])

| ?O51 | ?P51 |
| --- | --- |
| 1.4953487812212205e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(5, 1), 0.4636476090008061), [decimal(5, 1), 0.4636476090008061]))`)

| ?V7 |
| --- |
| 0.23182380450040305e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(5, 1), 0.4636476090008061), [decimal(5, 1), 0.4636476090008061]))`, ?Q51)

| ?Q51 |
| --- |
| 0.23182380450040305e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(decimal(5, 1), 0.4636476090008061)`, \[0.5, 0.4636476090008061e0\])\], ?R51)

| ?R51 |
| --- |
| \[0.0e0, 0.23182380450040305e0\] |

### md:eval(md:native(`mul(decimal(5, 1), 0.4636476090008061)`, \[0.5, 0.4636476090008061e0\]), ?S51)

| ?S51 |
| --- |
| 0.23182380450040305e0 |

### md:all\_native(\[0.5, 0.4636476090008061e0\])

No.

### md:eval(`mul(decimal(5, 1), 0.4636476090008061)`, ?T51)

| ?T51 |
| --- |
| 0.23182380450040305e0 |

### md:eval\_args(\[0.5, 0.4636476090008061e0\], ?U51)

| ?U51 |
| --- |
| \[0.5, 0.4636476090008061e0\] |

### md:apply(mul, \[0.5, 0.4636476090008061e0\], ?V51)

| ?V51 |
| --- |
| 0.23182380450040305e0 |

### md:floats(\[0.5, 0.4636476090008061e0\], \[?W51, ?X51\])

| ?W51 | ?X51 |
| --- | --- |
| 0.5e0 | 0.4636476090008061e0 |

### md:apply(add, \[0.0e0, 0.23182380450040305e0\], ?Y51)

| ?Y51 |
| --- |
| 0.23182380450040305e0 |

### md:floats(\[0.0e0, 0.23182380450040305e0\], \[?Z51, ?A52\])

| ?Z51 | ?A52 |
| --- | --- |
| 0.0e0 | 0.23182380450040305e0 |

### md:floats(\[0.23182380450040305e0\], \[?B52\])

| ?B52 |
| --- |
| 0.23182380450040305e0 |

### md:is(?M8, md:native(`mul(1.4953487812212205, cos(0.23182380450040305))`, \[1.4953487812212205e0, 0.23182380450040305e0\]))

| ?M8 |
| --- |
| 1.455346690225355e0 |

### md:eval(md:native(`mul(1.4953487812212205, cos(0.23182380450040305))`, \[1.4953487812212205e0, 0.23182380450040305e0\]), ?C52)

| ?C52 |
| --- |
| 1.455346690225355e0 |

### md:all\_native(\[1.4953487812212205e0, 0.23182380450040305e0\])

Yes.

### md:is(?O8, md:native(`mul(1.4953487812212205, sin(0.23182380450040305))`, \[1.4953487812212205e0, 0.23182380450040305e0\]))

| ?O8 |
| --- |
| 0.34356074972251244e0 |

### md:eval(md:native(`mul(1.4953487812212205, sin(0.23182380450040305))`, \[1.4953487812212205e0, 0.23182380450040305e0\]), ?D52)

| ?D52 |
| --- |
| 0.34356074972251244e0 |

### md:is(?G7, `mul(pow(2.23606797749979, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 8.912483333292313e0 |

### md:eval(`mul(pow(2.23606797749979, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`, ?E52)

| ?E52 |
| --- |
| 8.912483333292313e0 |

### md:eval\_args(\[`pow(2.23606797749979, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, 0.4636476090008061)))`, \[0, 0.4636476090008061e0\])\], ?F52)

| ?F52 |
| --- |
| \[8.912483333292313e0, 1.0e0\] |

### md:eval(`pow(2.23606797749979, decimal(2718281828459045, 15))`, ?G52)

| ?G52 |
| --- |
| 8.912483333292313e0 |

### md:eval\_args(\[2.23606797749979e0, 2.718281828459045\], ?H52)

| ?H52 |
| --- |
| \[2.23606797749979e0, 2.718281828459045\] |

### md:apply(pow, \[2.23606797749979e0, 2.718281828459045\], ?I52)

| ?I52 |
| --- |
| 8.912483333292313e0 |

### md:floats(\[2.23606797749979e0, 2.718281828459045\], \[?J52, ?K52\])

| ?J52 | ?K52 |
| --- | --- |
| 2.23606797749979e0 | 2.718281828459045e0 |

### md:apply(mul, \[8.912483333292313e0, 1.0e0\], ?L52)

| ?L52 |
| --- |
| 8.912483333292313e0 |

### md:floats(\[8.912483333292313e0, 1.0e0\], \[?M52, ?N52\])

| ?M52 | ?N52 |
| --- | --- |
| 8.912483333292313e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(2718281828459045, 15), 0.4636476090008061), [decimal(2718281828459045, 15), 0.4636476090008061]))`)

| ?V7 |
| --- |
| 1.2603248703553755e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(2718281828459045, 15), 0.4636476090008061), [decimal(2718281828459045, 15), 0.4636476090008061]))`, ?O52)

| ?O52 |
| --- |
| 1.2603248703553755e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(decimal(2718281828459045, 15), 0.4636476090008061)`, \[2.718281828459045, 0.4636476090008061e0\])\], ?P52)

| ?P52 |
| --- |
| \[0.0e0, 1.2603248703553755e0\] |

### md:eval(md:native(`mul(decimal(2718281828459045, 15), 0.4636476090008061)`, \[2.718281828459045, 0.4636476090008061e0\]), ?Q52)

| ?Q52 |
| --- |
| 1.2603248703553755e0 |

### md:all\_native(\[2.718281828459045, 0.4636476090008061e0\])

No.

### md:eval(`mul(decimal(2718281828459045, 15), 0.4636476090008061)`, ?R52)

| ?R52 |
| --- |
| 1.2603248703553755e0 |

### md:eval\_args(\[2.718281828459045, 0.4636476090008061e0\], ?S52)

| ?S52 |
| --- |
| \[2.718281828459045, 0.4636476090008061e0\] |

### md:apply(mul, \[2.718281828459045, 0.4636476090008061e0\], ?T52)

| ?T52 |
| --- |
| 1.2603248703553755e0 |

### md:floats(\[2.718281828459045, 0.4636476090008061e0\], \[?U52, ?V52\])

| ?U52 | ?V52 |
| --- | --- |
| 2.718281828459045e0 | 0.4636476090008061e0 |

### md:apply(add, \[0.0e0, 1.2603248703553755e0\], ?W52)

| ?W52 |
| --- |
| 1.2603248703553755e0 |

### md:floats(\[0.0e0, 1.2603248703553755e0\], \[?X52, ?Y52\])

| ?X52 | ?Y52 |
| --- | --- |
| 0.0e0 | 1.2603248703553755e0 |

### md:floats(\[1.2603248703553755e0\], \[?Z52\])

| ?Z52 |
| --- |
| 1.2603248703553755e0 |

### md:is(?M8, md:native(`mul(8.912483333292313, cos(1.2603248703553755))`, \[8.912483333292313e0, 1.2603248703553755e0\]))

| ?M8 |
| --- |
| 2.722831271253854e0 |

### md:eval(md:native(`mul(8.912483333292313, cos(1.2603248703553755))`, \[8.912483333292313e0, 1.2603248703553755e0\]), ?A53)

| ?A53 |
| --- |
| 2.722831271253854e0 |

### md:all\_native(\[8.912483333292313e0, 1.2603248703553755e0\])

Yes.

### md:is(?O8, md:native(`mul(8.912483333292313, sin(1.2603248703553755))`, \[8.912483333292313e0, 1.2603248703553755e0\]))

| ?O8 |
| --- |
| 8.486374316190359e0 |

### md:eval(md:native(`mul(8.912483333292313, sin(1.2603248703553755))`, \[8.912483333292313e0, 1.2603248703553755e0\]), ?B53)

| ?B53 |
| --- |
| 8.486374316190359e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.4636476090008061))), [decimal(3141592653589793, 15), 0.4636476090008061]))`)

| ?G7 |
| --- |
| 0.23302910424570006e0 |

### md:eval(`mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.4636476090008061))), [decimal(3141592653589793, 15), 0.4636476090008061]))`, ?C53)

| ?C53 |
| --- |
| 0.23302910424570006e0 |

### md:eval\_args(\[`pow(2.23606797749979, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.4636476090008061)))`, \[3.141592653589793, 0.4636476090008061e0\])\], ?D53)

| ?D53 |
| --- |
| \[1.0e0, 0.23302910424570006e0\] |

### md:eval(md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.4636476090008061)))`, \[3.141592653589793, 0.4636476090008061e0\]), ?E53)

| ?E53 |
| --- |
| 0.23302910424570006e0 |

### md:all\_native(\[3.141592653589793, 0.4636476090008061e0\])

No.

### md:eval(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.4636476090008061)))`, ?F53)

| ?F53 |
| --- |
| 0.23302910424570006e0 |

### md:eval\_args(\[`sub(0, mul(decimal(3141592653589793, 15), 0.4636476090008061))`\], ?G53)

| ?G53 |
| --- |
| \[-1.4565919222914052e0\] |

### md:eval(`sub(0, mul(decimal(3141592653589793, 15), 0.4636476090008061))`, ?H53)

| ?H53 |
| --- |
| -1.4565919222914052e0 |

### md:eval\_args(\[0, `mul(decimal(3141592653589793, 15), 0.4636476090008061)`\], ?I53)

| ?I53 |
| --- |
| \[0, 1.4565919222914052e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), 0.4636476090008061)`, ?J53)

| ?J53 |
| --- |
| 1.4565919222914052e0 |

### md:eval\_args(\[3.141592653589793, 0.4636476090008061e0\], ?K53)

| ?K53 |
| --- |
| \[3.141592653589793, 0.4636476090008061e0\] |

### md:apply(mul, \[3.141592653589793, 0.4636476090008061e0\], ?L53)

| ?L53 |
| --- |
| 1.4565919222914052e0 |

### md:floats(\[3.141592653589793, 0.4636476090008061e0\], \[?M53, ?N53\])

| ?M53 | ?N53 |
| --- | --- |
| 3.141592653589793e0 | 0.4636476090008061e0 |

### md:apply(sub, \[0, 1.4565919222914052e0\], ?O53)

| ?O53 |
| --- |
| -1.4565919222914052e0 |

### md:floats(\[0, 1.4565919222914052e0\], \[?P53, ?Q53\])

| ?P53 | ?Q53 |
| --- | --- |
| 0.0e0 | 1.4565919222914052e0 |

### md:floats(\[1.4565919222914052e0\], \[?R53\])

| ?R53 |
| --- |
| 1.4565919222914052e0 |

### md:apply(exp, \[-1.4565919222914052e0\], ?S53)

| ?S53 |
| --- |
| 0.23302910424570006e0 |

### md:floats(\[-1.4565919222914052e0\], \[?T53\])

| ?T53 |
| --- |
| -1.4565919222914052e0 |

### md:apply(mul, \[1.0e0, 0.23302910424570006e0\], ?U53)

| ?U53 |
| --- |
| 0.23302910424570006e0 |

### md:floats(\[1.0e0, 0.23302910424570006e0\], \[?V53, ?W53\])

| ?V53 | ?W53 |
| --- | --- |
| 1.0e0 | 0.23302910424570006e0 |

### md:floats(\[0.23302910424570006e0\], \[?X53\])

| ?X53 |
| --- |
| 0.23302910424570006e0 |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(2.23606797749979)), struct('md:native', mul(0, 0.4636476090008061), [0, 0.4636476090008061]))`)

| ?V7 |
| --- |
| 2.5280991610559314e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(2.23606797749979)), struct('md:native', mul(0, 0.4636476090008061), [0, 0.4636476090008061]))`, ?Y53)

| ?Y53 |
| --- |
| 2.5280991610559314e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(2.23606797749979))`, md:native(`mul(0, 0.4636476090008061)`, \[0, 0.4636476090008061e0\])\], ?Z53)

| ?Z53 |
| --- |
| \[2.5280991610559314e0, 0.0e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), log(2.23606797749979))`, ?A54)

| ?A54 |
| --- |
| 2.5280991610559314e0 |

### md:eval\_args(\[3.141592653589793, `log(2.23606797749979)`\], ?B54)

| ?B54 |
| --- |
| \[3.141592653589793, 0.8047189562170503e0\] |

### md:apply(mul, \[3.141592653589793, 0.8047189562170503e0\], ?C54)

| ?C54 |
| --- |
| 2.5280991610559314e0 |

### md:floats(\[3.141592653589793, 0.8047189562170503e0\], \[?D54, ?E54\])

| ?D54 | ?E54 |
| --- | --- |
| 3.141592653589793e0 | 0.8047189562170503e0 |

### md:apply(add, \[2.5280991610559314e0, 0.0e0\], ?F54)

| ?F54 |
| --- |
| 2.5280991610559314e0 |

### md:floats(\[2.5280991610559314e0, 0.0e0\], \[?G54, ?H54\])

| ?G54 | ?H54 |
| --- | --- |
| 2.5280991610559314e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(0.23302910424570006, cos(2.5280991610559314))`, \[0.23302910424570006e0, 2.5280991610559314e0\]))

| ?M8 |
| --- |
| -0.19053431574910618e0 |

### md:eval(md:native(`mul(0.23302910424570006, cos(2.5280991610559314))`, \[0.23302910424570006e0, 2.5280991610559314e0\]), ?I54)

| ?I54 |
| --- |
| -0.19053431574910618e0 |

### md:all\_native(\[0.23302910424570006e0, 2.5280991610559314e0\])

Yes.

### md:is(?O8, md:native(`mul(0.23302910424570006, sin(2.5280991610559314))`, \[0.23302910424570006e0, 2.5280991610559314e0\]))

| ?O8 |
| --- |
| 0.13416123861821364e0 |

### md:eval(md:native(`mul(0.23302910424570006, sin(2.5280991610559314))`, \[0.23302910424570006e0, 2.5280991610559314e0\]), ?J54)

| ?J54 |
| --- |
| 0.13416123861821364e0 |

### md:is(?G7, `mul(pow(2.23606797749979, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`)

| ?G7 |
| --- |
| 0.28250766937672156e0 |

### md:eval(`mul(pow(2.23606797749979, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.4636476090008061))), [0, 0.4636476090008061]))`, ?K54)

| ?K54 |
| --- |
| 0.28250766937672156e0 |

### md:eval\_args(\[`pow(2.23606797749979, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, 0.4636476090008061)))`, \[0, 0.4636476090008061e0\])\], ?L54)

| ?L54 |
| --- |
| \[0.28250766937672156e0, 1.0e0\] |

### md:eval(`pow(2.23606797749979, decimal(-15707963267948966, 16))`, ?M54)

| ?M54 |
| --- |
| 0.28250766937672156e0 |

### md:eval\_args(\[2.23606797749979e0, -1.5707963267948966\], ?N54)

| ?N54 |
| --- |
| \[2.23606797749979e0, -1.5707963267948966\] |

### md:apply(pow, \[2.23606797749979e0, -1.5707963267948966\], ?O54)

| ?O54 |
| --- |
| 0.28250766937672156e0 |

### md:floats(\[2.23606797749979e0, -1.5707963267948966\], \[?P54, ?Q54\])

| ?P54 | ?Q54 |
| --- | --- |
| 2.23606797749979e0 | -1.5707963267948966e0 |

### md:apply(mul, \[0.28250766937672156e0, 1.0e0\], ?R54)

| ?R54 |
| --- |
| 0.28250766937672156e0 |

### md:floats(\[0.28250766937672156e0, 1.0e0\], \[?S54, ?T54\])

| ?S54 | ?T54 |
| --- | --- |
| 0.28250766937672156e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.4636476090008061), [decimal(-15707963267948966, 16), 0.4636476090008061]))`)

| ?V7 |
| --- |
| -0.7282959611457026e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.4636476090008061), [decimal(-15707963267948966, 16), 0.4636476090008061]))`, ?U54)

| ?U54 |
| --- |
| -0.7282959611457026e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(decimal(-15707963267948966, 16), 0.4636476090008061)`, \[-1.5707963267948966, 0.4636476090008061e0\])\], ?V54)

| ?V54 |
| --- |
| \[0.0e0, -0.7282959611457026e0\] |

### md:eval(md:native(`mul(decimal(-15707963267948966, 16), 0.4636476090008061)`, \[-1.5707963267948966, 0.4636476090008061e0\]), ?W54)

| ?W54 |
| --- |
| -0.7282959611457026e0 |

### md:all\_native(\[-1.5707963267948966, 0.4636476090008061e0\])

No.

### md:eval(`mul(decimal(-15707963267948966, 16), 0.4636476090008061)`, ?X54)

| ?X54 |
| --- |
| -0.7282959611457026e0 |

### md:eval\_args(\[-1.5707963267948966, 0.4636476090008061e0\], ?Y54)

| ?Y54 |
| --- |
| \[-1.5707963267948966, 0.4636476090008061e0\] |

### md:apply(mul, \[-1.5707963267948966, 0.4636476090008061e0\], ?Z54)

| ?Z54 |
| --- |
| -0.7282959611457026e0 |

### md:floats(\[-1.5707963267948966, 0.4636476090008061e0\], \[?A55, ?B55\])

| ?A55 | ?B55 |
| --- | --- |
| -1.5707963267948966e0 | 0.4636476090008061e0 |

### md:apply(add, \[0.0e0, -0.7282959611457026e0\], ?C55)

| ?C55 |
| --- |
| -0.7282959611457026e0 |

### md:floats(\[0.0e0, -0.7282959611457026e0\], \[?D55, ?E55\])

| ?D55 | ?E55 |
| --- | --- |
| 0.0e0 | -0.7282959611457026e0 |

### md:floats(\[-0.7282959611457026e0\], \[?F55\])

| ?F55 |
| --- |
| -0.7282959611457026e0 |

### md:is(?M8, md:native(`mul(0.28250766937672156, cos(-0.7282959611457026))`, \[0.28250766937672156e0, -0.7282959611457026e0\]))

| ?M8 |
| --- |
| 0.2108382116253913e0 |

### md:eval(md:native(`mul(0.28250766937672156, cos(-0.7282959611457026))`, \[0.28250766937672156e0, -0.7282959611457026e0\]), ?G55)

| ?G55 |
| --- |
| 0.2108382116253913e0 |

### md:all\_native(\[0.28250766937672156e0, -0.7282959611457026e0\])

Yes.

### md:is(?O8, md:native(`mul(0.28250766937672156, sin(-0.7282959611457026))`, \[0.28250766937672156e0, -0.7282959611457026e0\]))

| ?O8 |
| --- |
| -0.18803678303798363e0 |

### md:eval(md:native(`mul(0.28250766937672156, sin(-0.7282959611457026))`, \[0.28250766937672156e0, -0.7282959611457026e0\]), ?H55)

| ?H55 |
| --- |
| -0.18803678303798363e0 |

### md:number(-2.677945044588987e0)

Yes.

### md:is(?G7, `mul(pow(2.23606797749979, 1), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`)

| ?G7 |
| --- |
| 2.23606797749979e0 |

### md:eval(`mul(pow(2.23606797749979, 1), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`, ?I55)

| ?I55 |
| --- |
| 2.23606797749979e0 |

### md:eval\_args(\[`pow(2.23606797749979, 1)`, md:native(`exp(sub(0, mul(0, -2.677945044588987)))`, \[0, -2.677945044588987e0\])\], ?J55)

| ?J55 |
| --- |
| \[2.23606797749979e0, 1.0e0\] |

### md:eval(md:native(`exp(sub(0, mul(0, -2.677945044588987)))`, \[0, -2.677945044588987e0\]), ?K55)

| ?K55 |
| --- |
| 1.0e0 |

### md:all\_native(\[0, -2.677945044588987e0\])

Yes.

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(1, -2.677945044588987), [1, -2.677945044588987]))`)

| ?V7 |
| --- |
| -2.677945044588987e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(1, -2.677945044588987), [1, -2.677945044588987]))`, ?L55)

| ?L55 |
| --- |
| -2.677945044588987e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(1, -2.677945044588987)`, \[1, -2.677945044588987e0\])\], ?M55)

| ?M55 |
| --- |
| \[0.0e0, -2.677945044588987e0\] |

### md:eval(md:native(`mul(1, -2.677945044588987)`, \[1, -2.677945044588987e0\]), ?N55)

| ?N55 |
| --- |
| -2.677945044588987e0 |

### md:all\_native(\[1, -2.677945044588987e0\])

Yes.

### md:apply(add, \[0.0e0, -2.677945044588987e0\], ?O55)

| ?O55 |
| --- |
| -2.677945044588987e0 |

### md:floats(\[0.0e0, -2.677945044588987e0\], \[?P55, ?Q55\])

| ?P55 | ?Q55 |
| --- | --- |
| 0.0e0 | -2.677945044588987e0 |

### md:floats(\[-2.677945044588987e0\], \[?R55\])

| ?R55 |
| --- |
| -2.677945044588987e0 |

### md:is(?M8, md:native(`mul(2.23606797749979, cos(-2.677945044588987))`, \[2.23606797749979e0, -2.677945044588987e0\]))

| ?M8 |
| --- |
| -2.0e0 |

### md:eval(md:native(`mul(2.23606797749979, cos(-2.677945044588987))`, \[2.23606797749979e0, -2.677945044588987e0\]), ?S55)

| ?S55 |
| --- |
| -2.0e0 |

### md:all\_native(\[2.23606797749979e0, -2.677945044588987e0\])

Yes.

### md:is(?O8, md:native(`mul(2.23606797749979, sin(-2.677945044588987))`, \[2.23606797749979e0, -2.677945044588987e0\]))

| ?O8 |
| --- |
| -1.0000000000000004e0 |

### md:eval(md:native(`mul(2.23606797749979, sin(-2.677945044588987))`, \[2.23606797749979e0, -2.677945044588987e0\]), ?T55)

| ?T55 |
| --- |
| -1.0000000000000004e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 2), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`)

| ?G7 |
| --- |
| 5.000000000000001e0 |

### md:eval(`mul(pow(2.23606797749979, 2), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`, ?U55)

| ?U55 |
| --- |
| 5.000000000000001e0 |

### md:eval\_args(\[`pow(2.23606797749979, 2)`, md:native(`exp(sub(0, mul(0, -2.677945044588987)))`, \[0, -2.677945044588987e0\])\], ?V55)

| ?V55 |
| --- |
| \[5.000000000000001e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(2, -2.677945044588987), [2, -2.677945044588987]))`)

| ?V7 |
| --- |
| -5.355890089177974e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(2, -2.677945044588987), [2, -2.677945044588987]))`, ?W55)

| ?W55 |
| --- |
| -5.355890089177974e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(2, -2.677945044588987)`, \[2, -2.677945044588987e0\])\], ?X55)

| ?X55 |
| --- |
| \[0.0e0, -5.355890089177974e0\] |

### md:eval(md:native(`mul(2, -2.677945044588987)`, \[2, -2.677945044588987e0\]), ?Y55)

| ?Y55 |
| --- |
| -5.355890089177974e0 |

### md:all\_native(\[2, -2.677945044588987e0\])

Yes.

### md:apply(add, \[0.0e0, -5.355890089177974e0\], ?Z55)

| ?Z55 |
| --- |
| -5.355890089177974e0 |

### md:floats(\[0.0e0, -5.355890089177974e0\], \[?A56, ?B56\])

| ?A56 | ?B56 |
| --- | --- |
| 0.0e0 | -5.355890089177974e0 |

### md:floats(\[-5.355890089177974e0\], \[?C56\])

| ?C56 |
| --- |
| -5.355890089177974e0 |

### md:is(?M8, md:native(`mul(5.000000000000001, cos(-5.355890089177974))`, \[5.000000000000001e0, -5.355890089177974e0\]))

| ?M8 |
| --- |
| 2.999999999999999e0 |

### md:eval(md:native(`mul(5.000000000000001, cos(-5.355890089177974))`, \[5.000000000000001e0, -5.355890089177974e0\]), ?D56)

| ?D56 |
| --- |
| 2.999999999999999e0 |

### md:all\_native(\[5.000000000000001e0, -5.355890089177974e0\])

Yes.

### md:is(?O8, md:native(`mul(5.000000000000001, sin(-5.355890089177974))`, \[5.000000000000001e0, -5.355890089177974e0\]))

| ?O8 |
| --- |
| 4.000000000000002e0 |

### md:eval(md:native(`mul(5.000000000000001, sin(-5.355890089177974))`, \[5.000000000000001e0, -5.355890089177974e0\]), ?E56)

| ?E56 |
| --- |
| 4.000000000000002e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(1, -2.677945044588987))), [1, -2.677945044588987]))`)

| ?G7 |
| --- |
| 14.555152353679205e0 |

### md:eval(`mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(1, -2.677945044588987))), [1, -2.677945044588987]))`, ?F56)

| ?F56 |
| --- |
| 14.555152353679205e0 |

### md:eval\_args(\[`pow(2.23606797749979, 0)`, md:native(`exp(sub(0, mul(1, -2.677945044588987)))`, \[1, -2.677945044588987e0\])\], ?G56)

| ?G56 |
| --- |
| \[1.0e0, 14.555152353679205e0\] |

### md:eval(md:native(`exp(sub(0, mul(1, -2.677945044588987)))`, \[1, -2.677945044588987e0\]), ?H56)

| ?H56 |
| --- |
| 14.555152353679205e0 |

### md:apply(mul, \[1.0e0, 14.555152353679205e0\], ?I56)

| ?I56 |
| --- |
| 14.555152353679205e0 |

### md:floats(\[1.0e0, 14.555152353679205e0\], \[?J56, ?K56\])

| ?J56 | ?K56 |
| --- | --- |
| 1.0e0 | 14.555152353679205e0 |

### md:floats(\[14.555152353679205e0\], \[?L56\])

| ?L56 |
| --- |
| 14.555152353679205e0 |

### md:is(?V7, `add(mul(1, log(2.23606797749979)), struct('md:native', mul(0, -2.677945044588987), [0, -2.677945044588987]))`)

| ?V7 |
| --- |
| 0.8047189562170503e0 |

### md:eval(`add(mul(1, log(2.23606797749979)), struct('md:native', mul(0, -2.677945044588987), [0, -2.677945044588987]))`, ?M56)

| ?M56 |
| --- |
| 0.8047189562170503e0 |

### md:eval\_args(\[`mul(1, log(2.23606797749979))`, md:native(`mul(0, -2.677945044588987)`, \[0, -2.677945044588987e0\])\], ?N56)

| ?N56 |
| --- |
| \[0.8047189562170503e0, -0.0e0\] |

### md:eval(md:native(`mul(0, -2.677945044588987)`, \[0, -2.677945044588987e0\]), ?O56)

| ?O56 |
| --- |
| -0.0e0 |

### md:apply(add, \[0.8047189562170503e0, -0.0e0\], ?P56)

| ?P56 |
| --- |
| 0.8047189562170503e0 |

### md:floats(\[0.8047189562170503e0, -0.0e0\], \[?Q56, ?R56\])

| ?Q56 | ?R56 |
| --- | --- |
| 0.8047189562170503e0 | -0.0e0 |

### md:is(?M8, md:native(`mul(14.555152353679205, cos(0.8047189562170503))`, \[14.555152353679205e0, 0.8047189562170503e0\]))

| ?M8 |
| --- |
| 10.091287880448252e0 |

### md:eval(md:native(`mul(14.555152353679205, cos(0.8047189562170503))`, \[14.555152353679205e0, 0.8047189562170503e0\]), ?S56)

| ?S56 |
| --- |
| 10.091287880448252e0 |

### md:all\_native(\[14.555152353679205e0, 0.8047189562170503e0\])

Yes.

### md:is(?O8, md:native(`mul(14.555152353679205, sin(0.8047189562170503))`, \[14.555152353679205e0, 0.8047189562170503e0\]))

| ?O8 |
| --- |
| 10.488964150607606e0 |

### md:eval(md:native(`mul(14.555152353679205, sin(0.8047189562170503))`, \[14.555152353679205e0, 0.8047189562170503e0\]), ?T56)

| ?T56 |
| --- |
| 10.488964150607606e0 |

### md:is(?G7, `mul(pow(2.23606797749979, -1), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`)

| ?G7 |
| --- |
| 0.4472135954999579e0 |

### md:eval(`mul(pow(2.23606797749979, -1), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`, ?U56)

| ?U56 |
| --- |
| 0.4472135954999579e0 |

### md:eval\_args(\[`pow(2.23606797749979, -1)`, md:native(`exp(sub(0, mul(0, -2.677945044588987)))`, \[0, -2.677945044588987e0\])\], ?V56)

| ?V56 |
| --- |
| \[0.4472135954999579e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(-1, -2.677945044588987), [-1, -2.677945044588987]))`)

| ?V7 |
| --- |
| 2.677945044588987e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(-1, -2.677945044588987), [-1, -2.677945044588987]))`, ?W56)

| ?W56 |
| --- |
| 2.677945044588987e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(-1, -2.677945044588987)`, \[-1, -2.677945044588987e0\])\], ?X56)

| ?X56 |
| --- |
| \[0.0e0, 2.677945044588987e0\] |

### md:eval(md:native(`mul(-1, -2.677945044588987)`, \[-1, -2.677945044588987e0\]), ?Y56)

| ?Y56 |
| --- |
| 2.677945044588987e0 |

### md:all\_native(\[-1, -2.677945044588987e0\])

Yes.

### md:apply(add, \[0.0e0, 2.677945044588987e0\], ?Z56)

| ?Z56 |
| --- |
| 2.677945044588987e0 |

### md:floats(\[0.0e0, 2.677945044588987e0\], \[?A57, ?B57\])

| ?A57 | ?B57 |
| --- | --- |
| 0.0e0 | 2.677945044588987e0 |

### md:floats(\[2.677945044588987e0\], \[?C57\])

| ?C57 |
| --- |
| 2.677945044588987e0 |

### md:is(?M8, md:native(`mul(0.4472135954999579, cos(2.677945044588987))`, \[0.4472135954999579e0, 2.677945044588987e0\]))

| ?M8 |
| --- |
| -0.39999999999999997e0 |

### md:eval(md:native(`mul(0.4472135954999579, cos(2.677945044588987))`, \[0.4472135954999579e0, 2.677945044588987e0\]), ?D57)

| ?D57 |
| --- |
| -0.39999999999999997e0 |

### md:all\_native(\[0.4472135954999579e0, 2.677945044588987e0\])

Yes.

### md:is(?O8, md:native(`mul(0.4472135954999579, sin(2.677945044588987))`, \[0.4472135954999579e0, 2.677945044588987e0\]))

| ?O8 |
| --- |
| 0.20000000000000007e0 |

### md:eval(md:native(`mul(0.4472135954999579, sin(2.677945044588987))`, \[0.4472135954999579e0, 2.677945044588987e0\]), ?E57)

| ?E57 |
| --- |
| 0.20000000000000007e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(-1, -2.677945044588987))), [-1, -2.677945044588987]))`)

| ?G7 |
| --- |
| 0.06870419324379132e0 |

### md:eval(`mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(-1, -2.677945044588987))), [-1, -2.677945044588987]))`, ?F57)

| ?F57 |
| --- |
| 0.06870419324379132e0 |

### md:eval\_args(\[`pow(2.23606797749979, 0)`, md:native(`exp(sub(0, mul(-1, -2.677945044588987)))`, \[-1, -2.677945044588987e0\])\], ?G57)

| ?G57 |
| --- |
| \[1.0e0, 0.06870419324379132e0\] |

### md:eval(md:native(`exp(sub(0, mul(-1, -2.677945044588987)))`, \[-1, -2.677945044588987e0\]), ?H57)

| ?H57 |
| --- |
| 0.06870419324379132e0 |

### md:apply(mul, \[1.0e0, 0.06870419324379132e0\], ?I57)

| ?I57 |
| --- |
| 0.06870419324379132e0 |

### md:floats(\[1.0e0, 0.06870419324379132e0\], \[?J57, ?K57\])

| ?J57 | ?K57 |
| --- | --- |
| 1.0e0 | 0.06870419324379132e0 |

### md:floats(\[0.06870419324379132e0\], \[?L57\])

| ?L57 |
| --- |
| 0.06870419324379132e0 |

### md:is(?V7, `add(mul(-1, log(2.23606797749979)), struct('md:native', mul(0, -2.677945044588987), [0, -2.677945044588987]))`)

| ?V7 |
| --- |
| -0.8047189562170503e0 |

### md:eval(`add(mul(-1, log(2.23606797749979)), struct('md:native', mul(0, -2.677945044588987), [0, -2.677945044588987]))`, ?M57)

| ?M57 |
| --- |
| -0.8047189562170503e0 |

### md:eval\_args(\[`mul(-1, log(2.23606797749979))`, md:native(`mul(0, -2.677945044588987)`, \[0, -2.677945044588987e0\])\], ?N57)

| ?N57 |
| --- |
| \[-0.8047189562170503e0, -0.0e0\] |

### md:apply(add, \[-0.8047189562170503e0, -0.0e0\], ?O57)

| ?O57 |
| --- |
| -0.8047189562170503e0 |

### md:floats(\[-0.8047189562170503e0, -0.0e0\], \[?P57, ?Q57\])

| ?P57 | ?Q57 |
| --- | --- |
| -0.8047189562170503e0 | -0.0e0 |

### md:is(?M8, md:native(`mul(0.06870419324379132, cos(-0.8047189562170503))`, \[0.06870419324379132e0, -0.8047189562170503e0\]))

| ?M8 |
| --- |
| 0.047633564786547386e0 |

### md:eval(md:native(`mul(0.06870419324379132, cos(-0.8047189562170503))`, \[0.06870419324379132e0, -0.8047189562170503e0\]), ?R57)

| ?R57 |
| --- |
| 0.047633564786547386e0 |

### md:all\_native(\[0.06870419324379132e0, -0.8047189562170503e0\])

Yes.

### md:is(?O8, md:native(`mul(0.06870419324379132, sin(-0.8047189562170503))`, \[0.06870419324379132e0, -0.8047189562170503e0\]))

| ?O8 |
| --- |
| -0.049510702630906116e0 |

### md:eval(md:native(`mul(0.06870419324379132, sin(-0.8047189562170503))`, \[0.06870419324379132e0, -0.8047189562170503e0\]), ?S57)

| ?S57 |
| --- |
| -0.049510702630906116e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 2), struct('md:native', exp(sub(0, mul(1, -2.677945044588987))), [1, -2.677945044588987]))`)

| ?G7 |
| --- |
| 72.77576176839604e0 |

### md:eval(`mul(pow(2.23606797749979, 2), struct('md:native', exp(sub(0, mul(1, -2.677945044588987))), [1, -2.677945044588987]))`, ?T57)

| ?T57 |
| --- |
| 72.77576176839604e0 |

### md:eval\_args(\[`pow(2.23606797749979, 2)`, md:native(`exp(sub(0, mul(1, -2.677945044588987)))`, \[1, -2.677945044588987e0\])\], ?U57)

| ?U57 |
| --- |
| \[5.000000000000001e0, 14.555152353679205e0\] |

### md:apply(mul, \[5.000000000000001e0, 14.555152353679205e0\], ?V57)

| ?V57 |
| --- |
| 72.77576176839604e0 |

### md:floats(\[5.000000000000001e0, 14.555152353679205e0\], \[?W57, ?X57\])

| ?W57 | ?X57 |
| --- | --- |
| 5.000000000000001e0 | 14.555152353679205e0 |

### md:is(?V7, `add(mul(1, log(2.23606797749979)), struct('md:native', mul(2, -2.677945044588987), [2, -2.677945044588987]))`)

| ?V7 |
| --- |
| -4.551171132960924e0 |

### md:eval(`add(mul(1, log(2.23606797749979)), struct('md:native', mul(2, -2.677945044588987), [2, -2.677945044588987]))`, ?Y57)

| ?Y57 |
| --- |
| -4.551171132960924e0 |

### md:eval\_args(\[`mul(1, log(2.23606797749979))`, md:native(`mul(2, -2.677945044588987)`, \[2, -2.677945044588987e0\])\], ?Z57)

| ?Z57 |
| --- |
| \[0.8047189562170503e0, -5.355890089177974e0\] |

### md:apply(add, \[0.8047189562170503e0, -5.355890089177974e0\], ?A58)

| ?A58 |
| --- |
| -4.551171132960924e0 |

### md:floats(\[0.8047189562170503e0, -5.355890089177974e0\], \[?B58, ?C58\])

| ?B58 | ?C58 |
| --- | --- |
| 0.8047189562170503e0 | -5.355890089177974e0 |

### md:is(?M8, md:native(`mul(72.77576176839604, cos(-4.551171132960924))`, \[72.77576176839604e0, -4.551171132960924e0\]))

| ?M8 |
| --- |
| -11.681992961085653e0 |

### md:eval(md:native(`mul(72.77576176839604, cos(-4.551171132960924))`, \[72.77576176839604e0, -4.551171132960924e0\]), ?D58)

| ?D58 |
| --- |
| -11.681992961085653e0 |

### md:all\_native(\[72.77576176839604e0, -4.551171132960924e0\])

Yes.

### md:is(?O8, md:native(`mul(72.77576176839604, sin(-4.551171132960924))`, \[72.77576176839604e0, -4.551171132960924e0\]))

| ?O8 |
| --- |
| 71.83204397361584e0 |

### md:eval(md:native(`mul(72.77576176839604, sin(-4.551171132960924))`, \[72.77576176839604e0, -4.551171132960924e0\]), ?E58)

| ?E58 |
| --- |
| 71.83204397361584e0 |

### md:is(?G7, `mul(pow(2.23606797749979, -2), struct('md:native', exp(sub(0, mul(-1, -2.677945044588987))), [-1, -2.677945044588987]))`)

| ?G7 |
| --- |
| 0.013740838648758262e0 |

### md:eval(`mul(pow(2.23606797749979, -2), struct('md:native', exp(sub(0, mul(-1, -2.677945044588987))), [-1, -2.677945044588987]))`, ?F58)

| ?F58 |
| --- |
| 0.013740838648758262e0 |

### md:eval\_args(\[`pow(2.23606797749979, -2)`, md:native(`exp(sub(0, mul(-1, -2.677945044588987)))`, \[-1, -2.677945044588987e0\])\], ?G58)

| ?G58 |
| --- |
| \[0.19999999999999998e0, 0.06870419324379132e0\] |

### md:apply(mul, \[0.19999999999999998e0, 0.06870419324379132e0\], ?H58)

| ?H58 |
| --- |
| 0.013740838648758262e0 |

### md:floats(\[0.19999999999999998e0, 0.06870419324379132e0\], \[?I58, ?J58\])

| ?I58 | ?J58 |
| --- | --- |
| 0.19999999999999998e0 | 0.06870419324379132e0 |

### md:is(?V7, `add(mul(-1, log(2.23606797749979)), struct('md:native', mul(-2, -2.677945044588987), [-2, -2.677945044588987]))`)

| ?V7 |
| --- |
| 4.551171132960924e0 |

### md:eval(`add(mul(-1, log(2.23606797749979)), struct('md:native', mul(-2, -2.677945044588987), [-2, -2.677945044588987]))`, ?K58)

| ?K58 |
| --- |
| 4.551171132960924e0 |

### md:eval\_args(\[`mul(-1, log(2.23606797749979))`, md:native(`mul(-2, -2.677945044588987)`, \[-2, -2.677945044588987e0\])\], ?L58)

| ?L58 |
| --- |
| \[-0.8047189562170503e0, 5.355890089177974e0\] |

### md:eval(md:native(`mul(-2, -2.677945044588987)`, \[-2, -2.677945044588987e0\]), ?M58)

| ?M58 |
| --- |
| 5.355890089177974e0 |

### md:all\_native(\[-2, -2.677945044588987e0\])

Yes.

### md:apply(add, \[-0.8047189562170503e0, 5.355890089177974e0\], ?N58)

| ?N58 |
| --- |
| 4.551171132960924e0 |

### md:floats(\[-0.8047189562170503e0, 5.355890089177974e0\], \[?O58, ?P58\])

| ?O58 | ?P58 |
| --- | --- |
| -0.8047189562170503e0 | 5.355890089177974e0 |

### md:floats(\[5.355890089177974e0\], \[?Q58\])

| ?Q58 |
| --- |
| 5.355890089177974e0 |

### md:is(?M8, md:native(`mul(0.013740838648758262, cos(4.551171132960924))`, \[0.013740838648758262e0, 4.551171132960924e0\]))

| ?M8 |
| --- |
| -0.0022056846465592903e0 |

### md:eval(md:native(`mul(0.013740838648758262, cos(4.551171132960924))`, \[0.013740838648758262e0, 4.551171132960924e0\]), ?R58)

| ?R58 |
| --- |
| -0.0022056846465592903e0 |

### md:all\_native(\[0.013740838648758262e0, 4.551171132960924e0\])

Yes.

### md:is(?O8, md:native(`mul(0.013740838648758262, sin(4.551171132960924))`, \[0.013740838648758262e0, 4.551171132960924e0\]))

| ?O8 |
| --- |
| -0.013562654681556315e0 |

### md:eval(md:native(`mul(0.013740838648758262, sin(4.551171132960924))`, \[0.013740838648758262e0, 4.551171132960924e0\]), ?S58)

| ?S58 |
| --- |
| -0.013562654681556315e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 3), struct('md:native', exp(sub(0, mul(4, -2.677945044588987))), [4, -2.677945044588987]))`)

| ?G7 |
| --- |
| 501790.03138670465e0 |

### md:eval(`mul(pow(2.23606797749979, 3), struct('md:native', exp(sub(0, mul(4, -2.677945044588987))), [4, -2.677945044588987]))`, ?T58)

| ?T58 |
| --- |
| 501790.03138670465e0 |

### md:eval\_args(\[`pow(2.23606797749979, 3)`, md:native(`exp(sub(0, mul(4, -2.677945044588987)))`, \[4, -2.677945044588987e0\])\], ?U58)

| ?U58 |
| --- |
| \[11.18033988749895e0, 44881.46482449698e0\] |

### md:eval(md:native(`exp(sub(0, mul(4, -2.677945044588987)))`, \[4, -2.677945044588987e0\]), ?V58)

| ?V58 |
| --- |
| 44881.46482449698e0 |

### md:all\_native(\[4, -2.677945044588987e0\])

Yes.

### md:apply(mul, \[11.18033988749895e0, 44881.46482449698e0\], ?W58)

| ?W58 |
| --- |
| 501790.03138670465e0 |

### md:floats(\[11.18033988749895e0, 44881.46482449698e0\], \[?X58, ?Y58\])

| ?X58 | ?Y58 |
| --- | --- |
| 11.18033988749895e0 | 44881.46482449698e0 |

### md:floats(\[44881.46482449698e0\], \[?Z58\])

| ?Z58 |
| --- |
| 44881.46482449698e0 |

### md:is(?V7, `add(mul(4, log(2.23606797749979)), struct('md:native', mul(3, -2.677945044588987), [3, -2.677945044588987]))`)

| ?V7 |
| --- |
| -4.814959308898759e0 |

### md:eval(`add(mul(4, log(2.23606797749979)), struct('md:native', mul(3, -2.677945044588987), [3, -2.677945044588987]))`, ?A59)

| ?A59 |
| --- |
| -4.814959308898759e0 |

### md:eval\_args(\[`mul(4, log(2.23606797749979))`, md:native(`mul(3, -2.677945044588987)`, \[3, -2.677945044588987e0\])\], ?B59)

| ?B59 |
| --- |
| \[3.218875824868201e0, -8.03383513376696e0\] |

### md:eval(md:native(`mul(3, -2.677945044588987)`, \[3, -2.677945044588987e0\]), ?C59)

| ?C59 |
| --- |
| -8.03383513376696e0 |

### md:all\_native(\[3, -2.677945044588987e0\])

Yes.

### md:apply(add, \[3.218875824868201e0, -8.03383513376696e0\], ?D59)

| ?D59 |
| --- |
| -4.814959308898759e0 |

### md:floats(\[3.218875824868201e0, -8.03383513376696e0\], \[?E59, ?F59\])

| ?E59 | ?F59 |
| --- | --- |
| 3.218875824868201e0 | -8.03383513376696e0 |

### md:floats(\[-8.03383513376696e0\], \[?G59\])

| ?G59 |
| --- |
| -8.03383513376696e0 |

### md:is(?M8, md:native(`mul(501790.03138670465, cos(-4.814959308898759))`, \[501790.03138670465e0, -4.814959308898759e0\]))

| ?M8 |
| --- |
| 51378.56815163828e0 |

### md:eval(md:native(`mul(501790.03138670465, cos(-4.814959308898759))`, \[501790.03138670465e0, -4.814959308898759e0\]), ?H59)

| ?H59 |
| --- |
| 51378.56815163828e0 |

### md:all\_native(\[501790.03138670465e0, -4.814959308898759e0\])

Yes.

### md:is(?O8, md:native(`mul(501790.03138670465, sin(-4.814959308898759))`, \[501790.03138670465e0, -4.814959308898759e0\]))

| ?O8 |
| --- |
| 499152.7605190193e0 |

### md:eval(md:native(`mul(501790.03138670465, sin(-4.814959308898759))`, \[501790.03138670465e0, -4.814959308898759e0\]), ?I59)

| ?I59 |
| --- |
| 499152.7605190193e0 |

### md:is(?G7, `mul(pow(2.23606797749979, -4), struct('md:native', exp(sub(0, mul(3, -2.677945044588987))), [3, -2.677945044588987]))`)

| ?G7 |
| --- |
| 123.34179329466639e0 |

### md:eval(`mul(pow(2.23606797749979, -4), struct('md:native', exp(sub(0, mul(3, -2.677945044588987))), [3, -2.677945044588987]))`, ?J59)

| ?J59 |
| --- |
| 123.34179329466639e0 |

### md:eval\_args(\[`pow(2.23606797749979, -4)`, md:native(`exp(sub(0, mul(3, -2.677945044588987)))`, \[3, -2.677945044588987e0\])\], ?K59)

| ?K59 |
| --- |
| \[0.039999999999999994e0, 3083.54483236666e0\] |

### md:eval(md:native(`exp(sub(0, mul(3, -2.677945044588987)))`, \[3, -2.677945044588987e0\]), ?L59)

| ?L59 |
| --- |
| 3083.54483236666e0 |

### md:apply(mul, \[0.039999999999999994e0, 3083.54483236666e0\], ?M59)

| ?M59 |
| --- |
| 123.34179329466639e0 |

### md:floats(\[0.039999999999999994e0, 3083.54483236666e0\], \[?N59, ?O59\])

| ?N59 | ?O59 |
| --- | --- |
| 0.039999999999999994e0 | 3083.54483236666e0 |

### md:floats(\[3083.54483236666e0\], \[?P59\])

| ?P59 |
| --- |
| 3083.54483236666e0 |

### md:is(?V7, `add(mul(3, log(2.23606797749979)), struct('md:native', mul(-4, -2.677945044588987), [-4, -2.677945044588987]))`)

| ?V7 |
| --- |
| 13.125937047007099e0 |

### md:eval(`add(mul(3, log(2.23606797749979)), struct('md:native', mul(-4, -2.677945044588987), [-4, -2.677945044588987]))`, ?Q59)

| ?Q59 |
| --- |
| 13.125937047007099e0 |

### md:eval\_args(\[`mul(3, log(2.23606797749979))`, md:native(`mul(-4, -2.677945044588987)`, \[-4, -2.677945044588987e0\])\], ?R59)

| ?R59 |
| --- |
| \[2.4141568686511508e0, 10.711780178355948e0\] |

### md:eval(md:native(`mul(-4, -2.677945044588987)`, \[-4, -2.677945044588987e0\]), ?S59)

| ?S59 |
| --- |
| 10.711780178355948e0 |

### md:all\_native(\[-4, -2.677945044588987e0\])

Yes.

### md:apply(add, \[2.4141568686511508e0, 10.711780178355948e0\], ?T59)

| ?T59 |
| --- |
| 13.125937047007099e0 |

### md:floats(\[2.4141568686511508e0, 10.711780178355948e0\], \[?U59, ?V59\])

| ?U59 | ?V59 |
| --- | --- |
| 2.4141568686511508e0 | 10.711780178355948e0 |

### md:floats(\[10.711780178355948e0\], \[?W59\])

| ?W59 |
| --- |
| 10.711780178355948e0 |

### md:is(?M8, md:native(`mul(123.34179329466639, cos(13.125937047007099))`, \[123.34179329466639e0, 13.125937047007099e0\]))

| ?M8 |
| --- |
| 104.5303611782802e0 |

### md:eval(md:native(`mul(123.34179329466639, cos(13.125937047007099))`, \[123.34179329466639e0, 13.125937047007099e0\]), ?X59)

| ?X59 |
| --- |
| 104.5303611782802e0 |

### md:all\_native(\[123.34179329466639e0, 13.125937047007099e0\])

Yes.

### md:is(?O8, md:native(`mul(123.34179329466639, sin(13.125937047007099))`, \[123.34179329466639e0, 13.125937047007099e0\]))

| ?O8 |
| --- |
| 65.47214342819777e0 |

### md:eval(md:native(`mul(123.34179329466639, sin(13.125937047007099))`, \[123.34179329466639e0, 13.125937047007099e0\]), ?Y59)

| ?Y59 |
| --- |
| 65.47214342819777e0 |

### md:is(?G7, `mul(pow(2.23606797749979, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`)

| ?G7 |
| --- |
| 1.4953487812212205e0 |

### md:eval(`mul(pow(2.23606797749979, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`, ?Z59)

| ?Z59 |
| --- |
| 1.4953487812212205e0 |

### md:eval\_args(\[`pow(2.23606797749979, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, -2.677945044588987)))`, \[0, -2.677945044588987e0\])\], ?A60)

| ?A60 |
| --- |
| \[1.4953487812212205e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(5, 1), -2.677945044588987), [decimal(5, 1), -2.677945044588987]))`)

| ?V7 |
| --- |
| -1.3389725222944935e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(5, 1), -2.677945044588987), [decimal(5, 1), -2.677945044588987]))`, ?B60)

| ?B60 |
| --- |
| -1.3389725222944935e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(decimal(5, 1), -2.677945044588987)`, \[0.5, -2.677945044588987e0\])\], ?C60)

| ?C60 |
| --- |
| \[0.0e0, -1.3389725222944935e0\] |

### md:eval(md:native(`mul(decimal(5, 1), -2.677945044588987)`, \[0.5, -2.677945044588987e0\]), ?D60)

| ?D60 |
| --- |
| -1.3389725222944935e0 |

### md:all\_native(\[0.5, -2.677945044588987e0\])

No.

### md:eval(`mul(decimal(5, 1), -2.677945044588987)`, ?E60)

| ?E60 |
| --- |
| -1.3389725222944935e0 |

### md:eval\_args(\[0.5, -2.677945044588987e0\], ?F60)

| ?F60 |
| --- |
| \[0.5, -2.677945044588987e0\] |

### md:apply(mul, \[0.5, -2.677945044588987e0\], ?G60)

| ?G60 |
| --- |
| -1.3389725222944935e0 |

### md:floats(\[0.5, -2.677945044588987e0\], \[?H60, ?I60\])

| ?H60 | ?I60 |
| --- | --- |
| 0.5e0 | -2.677945044588987e0 |

### md:apply(add, \[0.0e0, -1.3389725222944935e0\], ?J60)

| ?J60 |
| --- |
| -1.3389725222944935e0 |

### md:floats(\[0.0e0, -1.3389725222944935e0\], \[?K60, ?L60\])

| ?K60 | ?L60 |
| --- | --- |
| 0.0e0 | -1.3389725222944935e0 |

### md:floats(\[-1.3389725222944935e0\], \[?M60\])

| ?M60 |
| --- |
| -1.3389725222944935e0 |

### md:is(?M8, md:native(`mul(1.4953487812212205, cos(-1.3389725222944935))`, \[1.4953487812212205e0, -1.3389725222944935e0\]))

| ?M8 |
| --- |
| 0.3435607497225126e0 |

### md:eval(md:native(`mul(1.4953487812212205, cos(-1.3389725222944935))`, \[1.4953487812212205e0, -1.3389725222944935e0\]), ?N60)

| ?N60 |
| --- |
| 0.3435607497225126e0 |

### md:all\_native(\[1.4953487812212205e0, -1.3389725222944935e0\])

Yes.

### md:is(?O8, md:native(`mul(1.4953487812212205, sin(-1.3389725222944935))`, \[1.4953487812212205e0, -1.3389725222944935e0\]))

| ?O8 |
| --- |
| -1.455346690225355e0 |

### md:eval(md:native(`mul(1.4953487812212205, sin(-1.3389725222944935))`, \[1.4953487812212205e0, -1.3389725222944935e0\]), ?O60)

| ?O60 |
| --- |
| -1.455346690225355e0 |

### md:is(?G7, `mul(pow(2.23606797749979, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`)

| ?G7 |
| --- |
| 8.912483333292313e0 |

### md:eval(`mul(pow(2.23606797749979, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`, ?P60)

| ?P60 |
| --- |
| 8.912483333292313e0 |

### md:eval\_args(\[`pow(2.23606797749979, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, -2.677945044588987)))`, \[0, -2.677945044588987e0\])\], ?Q60)

| ?Q60 |
| --- |
| \[8.912483333292313e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(2718281828459045, 15), -2.677945044588987), [decimal(2718281828459045, 15), -2.677945044588987]))`)

| ?V7 |
| --- |
| -7.279409352318191e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(2718281828459045, 15), -2.677945044588987), [decimal(2718281828459045, 15), -2.677945044588987]))`, ?R60)

| ?R60 |
| --- |
| -7.279409352318191e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(decimal(2718281828459045, 15), -2.677945044588987)`, \[2.718281828459045, -2.677945044588987e0\])\], ?S60)

| ?S60 |
| --- |
| \[0.0e0, -7.279409352318191e0\] |

### md:eval(md:native(`mul(decimal(2718281828459045, 15), -2.677945044588987)`, \[2.718281828459045, -2.677945044588987e0\]), ?T60)

| ?T60 |
| --- |
| -7.279409352318191e0 |

### md:all\_native(\[2.718281828459045, -2.677945044588987e0\])

No.

### md:eval(`mul(decimal(2718281828459045, 15), -2.677945044588987)`, ?U60)

| ?U60 |
| --- |
| -7.279409352318191e0 |

### md:eval\_args(\[2.718281828459045, -2.677945044588987e0\], ?V60)

| ?V60 |
| --- |
| \[2.718281828459045, -2.677945044588987e0\] |

### md:apply(mul, \[2.718281828459045, -2.677945044588987e0\], ?W60)

| ?W60 |
| --- |
| -7.279409352318191e0 |

### md:floats(\[2.718281828459045, -2.677945044588987e0\], \[?X60, ?Y60\])

| ?X60 | ?Y60 |
| --- | --- |
| 2.718281828459045e0 | -2.677945044588987e0 |

### md:apply(add, \[0.0e0, -7.279409352318191e0\], ?Z60)

| ?Z60 |
| --- |
| -7.279409352318191e0 |

### md:floats(\[0.0e0, -7.279409352318191e0\], \[?A61, ?B61\])

| ?A61 | ?B61 |
| --- | --- |
| 0.0e0 | -7.279409352318191e0 |

### md:floats(\[-7.279409352318191e0\], \[?C61\])

| ?C61 |
| --- |
| -7.279409352318191e0 |

### md:is(?M8, md:native(`mul(8.912483333292313, cos(-7.279409352318191))`, \[8.912483333292313e0, -7.279409352318191e0\]))

| ?M8 |
| --- |
| 4.843719036352578e0 |

### md:eval(md:native(`mul(8.912483333292313, cos(-7.279409352318191))`, \[8.912483333292313e0, -7.279409352318191e0\]), ?D61)

| ?D61 |
| --- |
| 4.843719036352578e0 |

### md:all\_native(\[8.912483333292313e0, -7.279409352318191e0\])

Yes.

### md:is(?O8, md:native(`mul(8.912483333292313, sin(-7.279409352318191))`, \[8.912483333292313e0, -7.279409352318191e0\]))

| ?O8 |
| --- |
| -7.481359840502855e0 |

### md:eval(md:native(`mul(8.912483333292313, sin(-7.279409352318191))`, \[8.912483333292313e0, -7.279409352318191e0\]), ?E61)

| ?E61 |
| --- |
| -7.481359840502855e0 |

### md:is(?G7, `mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), -2.677945044588987))), [decimal(3141592653589793, 15), -2.677945044588987]))`)

| ?G7 |
| --- |
| 4505.312246764184e0 |

### md:eval(`mul(pow(2.23606797749979, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), -2.677945044588987))), [decimal(3141592653589793, 15), -2.677945044588987]))`, ?F61)

| ?F61 |
| --- |
| 4505.312246764184e0 |

### md:eval\_args(\[`pow(2.23606797749979, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), -2.677945044588987)))`, \[3.141592653589793, -2.677945044588987e0\])\], ?G61)

| ?G61 |
| --- |
| \[1.0e0, 4505.312246764184e0\] |

### md:eval(md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), -2.677945044588987)))`, \[3.141592653589793, -2.677945044588987e0\]), ?H61)

| ?H61 |
| --- |
| 4505.312246764184e0 |

### md:all\_native(\[3.141592653589793, -2.677945044588987e0\])

No.

### md:eval(`exp(sub(0, mul(decimal(3141592653589793, 15), -2.677945044588987)))`, ?I61)

| ?I61 |
| --- |
| 4505.312246764184e0 |

### md:eval\_args(\[`sub(0, mul(decimal(3141592653589793, 15), -2.677945044588987))`\], ?J61)

| ?J61 |
| --- |
| \[8.413012478797953e0\] |

### md:eval(`sub(0, mul(decimal(3141592653589793, 15), -2.677945044588987))`, ?K61)

| ?K61 |
| --- |
| 8.413012478797953e0 |

### md:eval\_args(\[0, `mul(decimal(3141592653589793, 15), -2.677945044588987)`\], ?L61)

| ?L61 |
| --- |
| \[0, -8.413012478797953e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), -2.677945044588987)`, ?M61)

| ?M61 |
| --- |
| -8.413012478797953e0 |

### md:eval\_args(\[3.141592653589793, -2.677945044588987e0\], ?N61)

| ?N61 |
| --- |
| \[3.141592653589793, -2.677945044588987e0\] |

### md:apply(mul, \[3.141592653589793, -2.677945044588987e0\], ?O61)

| ?O61 |
| --- |
| -8.413012478797953e0 |

### md:floats(\[3.141592653589793, -2.677945044588987e0\], \[?P61, ?Q61\])

| ?P61 | ?Q61 |
| --- | --- |
| 3.141592653589793e0 | -2.677945044588987e0 |

### md:apply(sub, \[0, -8.413012478797953e0\], ?R61)

| ?R61 |
| --- |
| 8.413012478797953e0 |

### md:floats(\[0, -8.413012478797953e0\], \[?S61, ?T61\])

| ?S61 | ?T61 |
| --- | --- |
| 0.0e0 | -8.413012478797953e0 |

### md:floats(\[-8.413012478797953e0\], \[?U61\])

| ?U61 |
| --- |
| -8.413012478797953e0 |

### md:apply(exp, \[8.413012478797953e0\], ?V61)

| ?V61 |
| --- |
| 4505.312246764184e0 |

### md:floats(\[8.413012478797953e0\], \[?W61\])

| ?W61 |
| --- |
| 8.413012478797953e0 |

### md:apply(mul, \[1.0e0, 4505.312246764184e0\], ?X61)

| ?X61 |
| --- |
| 4505.312246764184e0 |

### md:floats(\[1.0e0, 4505.312246764184e0\], \[?Y61, ?Z61\])

| ?Y61 | ?Z61 |
| --- | --- |
| 1.0e0 | 4505.312246764184e0 |

### md:floats(\[4505.312246764184e0\], \[?A62\])

| ?A62 |
| --- |
| 4505.312246764184e0 |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(2.23606797749979)), struct('md:native', mul(0, -2.677945044588987), [0, -2.677945044588987]))`)

| ?V7 |
| --- |
| 2.5280991610559314e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(2.23606797749979)), struct('md:native', mul(0, -2.677945044588987), [0, -2.677945044588987]))`, ?B62)

| ?B62 |
| --- |
| 2.5280991610559314e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(2.23606797749979))`, md:native(`mul(0, -2.677945044588987)`, \[0, -2.677945044588987e0\])\], ?C62)

| ?C62 |
| --- |
| \[2.5280991610559314e0, -0.0e0\] |

### md:apply(add, \[2.5280991610559314e0, -0.0e0\], ?D62)

| ?D62 |
| --- |
| 2.5280991610559314e0 |

### md:floats(\[2.5280991610559314e0, -0.0e0\], \[?E62, ?F62\])

| ?E62 | ?F62 |
| --- | --- |
| 2.5280991610559314e0 | -0.0e0 |

### md:is(?M8, md:native(`mul(4505.312246764184, cos(2.5280991610559314))`, \[4505.312246764184e0, 2.5280991610559314e0\]))

| ?M8 |
| --- |
| -3683.7312186901304e0 |

### md:eval(md:native(`mul(4505.312246764184, cos(2.5280991610559314))`, \[4505.312246764184e0, 2.5280991610559314e0\]), ?G62)

| ?G62 |
| --- |
| -3683.7312186901304e0 |

### md:all\_native(\[4505.312246764184e0, 2.5280991610559314e0\])

Yes.

### md:is(?O8, md:native(`mul(4505.312246764184, sin(2.5280991610559314))`, \[4505.312246764184e0, 2.5280991610559314e0\]))

| ?O8 |
| --- |
| 2593.83167327625e0 |

### md:eval(md:native(`mul(4505.312246764184, sin(2.5280991610559314))`, \[4505.312246764184e0, 2.5280991610559314e0\]), ?H62)

| ?H62 |
| --- |
| 2593.83167327625e0 |

### md:is(?G7, `mul(pow(2.23606797749979, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`)

| ?G7 |
| --- |
| 0.28250766937672156e0 |

### md:eval(`mul(pow(2.23606797749979, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, -2.677945044588987))), [0, -2.677945044588987]))`, ?I62)

| ?I62 |
| --- |
| 0.28250766937672156e0 |

### md:eval\_args(\[`pow(2.23606797749979, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, -2.677945044588987)))`, \[0, -2.677945044588987e0\])\], ?J62)

| ?J62 |
| --- |
| \[0.28250766937672156e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(-15707963267948966, 16), -2.677945044588987), [decimal(-15707963267948966, 16), -2.677945044588987]))`)

| ?V7 |
| --- |
| 4.206506239398976e0 |

### md:eval(`add(mul(0, log(2.23606797749979)), struct('md:native', mul(decimal(-15707963267948966, 16), -2.677945044588987), [decimal(-15707963267948966, 16), -2.677945044588987]))`, ?K62)

| ?K62 |
| --- |
| 4.206506239398976e0 |

### md:eval\_args(\[`mul(0, log(2.23606797749979))`, md:native(`mul(decimal(-15707963267948966, 16), -2.677945044588987)`, \[-1.5707963267948966, -2.677945044588987e0\])\], ?L62)

| ?L62 |
| --- |
| \[0.0e0, 4.206506239398976e0\] |

### md:eval(md:native(`mul(decimal(-15707963267948966, 16), -2.677945044588987)`, \[-1.5707963267948966, -2.677945044588987e0\]), ?M62)

| ?M62 |
| --- |
| 4.206506239398976e0 |

### md:all\_native(\[-1.5707963267948966, -2.677945044588987e0\])

No.

### md:eval(`mul(decimal(-15707963267948966, 16), -2.677945044588987)`, ?N62)

| ?N62 |
| --- |
| 4.206506239398976e0 |

### md:eval\_args(\[-1.5707963267948966, -2.677945044588987e0\], ?O62)

| ?O62 |
| --- |
| \[-1.5707963267948966, -2.677945044588987e0\] |

### md:apply(mul, \[-1.5707963267948966, -2.677945044588987e0\], ?P62)

| ?P62 |
| --- |
| 4.206506239398976e0 |

### md:floats(\[-1.5707963267948966, -2.677945044588987e0\], \[?Q62, ?R62\])

| ?Q62 | ?R62 |
| --- | --- |
| -1.5707963267948966e0 | -2.677945044588987e0 |

### md:apply(add, \[0.0e0, 4.206506239398976e0\], ?S62)

| ?S62 |
| --- |
| 4.206506239398976e0 |

### md:floats(\[0.0e0, 4.206506239398976e0\], \[?T62, ?U62\])

| ?T62 | ?U62 |
| --- | --- |
| 0.0e0 | 4.206506239398976e0 |

### md:floats(\[4.206506239398976e0\], \[?V62\])

| ?V62 |
| --- |
| 4.206506239398976e0 |

### md:is(?M8, md:native(`mul(0.28250766937672156, cos(4.206506239398976))`, \[0.28250766937672156e0, 4.206506239398976e0\]))

| ?M8 |
| --- |
| -0.1368975110841192e0 |

### md:eval(md:native(`mul(0.28250766937672156, cos(4.206506239398976))`, \[0.28250766937672156e0, 4.206506239398976e0\]), ?W62)

| ?W62 |
| --- |
| -0.1368975110841192e0 |

### md:all\_native(\[0.28250766937672156e0, 4.206506239398976e0\])

Yes.

### md:is(?O8, md:native(`mul(0.28250766937672156, sin(4.206506239398976))`, \[0.28250766937672156e0, 4.206506239398976e0\]))

| ?O8 |
| --- |
| -0.2471227523228901e0 |

### md:eval(md:native(`mul(0.28250766937672156, sin(4.206506239398976))`, \[0.28250766937672156e0, 4.206506239398976e0\]), ?X62)

| ?X62 |
| --- |
| -0.2471227523228901e0 |

### md:number(5.0e0)

Yes.

### md:number(0.9272952180016122e0)

Yes.

### md:is(?G7, `mul(pow(5.0, 1), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 5.0e0 |

### md:eval(`mul(pow(5.0, 1), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`, ?Y62)

| ?Y62 |
| --- |
| 5.0e0 |

### md:eval\_args(\[`pow(5.0, 1)`, md:native(`exp(sub(0, mul(0, 0.9272952180016122)))`, \[0, 0.9272952180016122e0\])\], ?Z62)

| ?Z62 |
| --- |
| \[5.0e0, 1.0e0\] |

### md:eval(`pow(5.0, 1)`, ?A63)

| ?A63 |
| --- |
| 5.0e0 |

### md:eval\_args(\[5.0e0, 1\], ?B63)

| ?B63 |
| --- |
| \[5.0e0, 1\] |

### md:apply(pow, \[5.0e0, 1\], ?C63)

| ?C63 |
| --- |
| 5.0e0 |

### md:floats(\[5.0e0, 1\], \[?D63, ?E63\])

| ?D63 | ?E63 |
| --- | --- |
| 5.0e0 | 1.0e0 |

### md:eval(md:native(`exp(sub(0, mul(0, 0.9272952180016122)))`, \[0, 0.9272952180016122e0\]), ?F63)

| ?F63 |
| --- |
| 1.0e0 |

### md:all\_native(\[0, 0.9272952180016122e0\])

Yes.

### md:apply(mul, \[5.0e0, 1.0e0\], ?G63)

| ?G63 |
| --- |
| 5.0e0 |

### md:floats(\[5.0e0, 1.0e0\], \[?H63, ?I63\])

| ?H63 | ?I63 |
| --- | --- |
| 5.0e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(1, 0.9272952180016122), [1, 0.9272952180016122]))`)

| ?V7 |
| --- |
| 0.9272952180016122e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(1, 0.9272952180016122), [1, 0.9272952180016122]))`, ?J63)

| ?J63 |
| --- |
| 0.9272952180016122e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(1, 0.9272952180016122)`, \[1, 0.9272952180016122e0\])\], ?K63)

| ?K63 |
| --- |
| \[0.0e0, 0.9272952180016122e0\] |

### md:eval(`mul(0, log(5.0))`, ?L63)

| ?L63 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0, `log(5.0)`\], ?M63)

| ?M63 |
| --- |
| \[0, 1.6094379124341003e0\] |

### md:eval(`log(5.0)`, ?N63)

| ?N63 |
| --- |
| 1.6094379124341003e0 |

### md:eval\_args(\[5.0e0\], ?O63)

| ?O63 |
| --- |
| \[5.0e0\] |

### md:apply(log, \[5.0e0\], ?P63)

| ?P63 |
| --- |
| 1.6094379124341003e0 |

### md:floats(\[5.0e0\], \[?Q63\])

| ?Q63 |
| --- |
| 5.0e0 |

### md:apply(mul, \[0, 1.6094379124341003e0\], ?R63)

| ?R63 |
| --- |
| 0.0e0 |

### md:floats(\[0, 1.6094379124341003e0\], \[?S63, ?T63\])

| ?S63 | ?T63 |
| --- | --- |
| 0.0e0 | 1.6094379124341003e0 |

### md:floats(\[1.6094379124341003e0\], \[?U63\])

| ?U63 |
| --- |
| 1.6094379124341003e0 |

### md:eval(md:native(`mul(1, 0.9272952180016122)`, \[1, 0.9272952180016122e0\]), ?V63)

| ?V63 |
| --- |
| 0.9272952180016122e0 |

### md:all\_native(\[1, 0.9272952180016122e0\])

Yes.

### md:is(?M8, md:native(`mul(5.0, cos(0.9272952180016122))`, \[5.0e0, 0.9272952180016122e0\]))

| ?M8 |
| --- |
| 3.0000000000000004e0 |

### md:eval(md:native(`mul(5.0, cos(0.9272952180016122))`, \[5.0e0, 0.9272952180016122e0\]), ?W63)

| ?W63 |
| --- |
| 3.0000000000000004e0 |

### md:all\_native(\[5.0e0, 0.9272952180016122e0\])

Yes.

### md:is(?O8, md:native(`mul(5.0, sin(0.9272952180016122))`, \[5.0e0, 0.9272952180016122e0\]))

| ?O8 |
| --- |
| 3.9999999999999996e0 |

### md:eval(md:native(`mul(5.0, sin(0.9272952180016122))`, \[5.0e0, 0.9272952180016122e0\]), ?X63)

| ?X63 |
| --- |
| 3.9999999999999996e0 |

### md:is(?G7, `mul(pow(5.0, 2), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 25.0e0 |

### md:eval(`mul(pow(5.0, 2), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`, ?Y63)

| ?Y63 |
| --- |
| 25.0e0 |

### md:eval\_args(\[`pow(5.0, 2)`, md:native(`exp(sub(0, mul(0, 0.9272952180016122)))`, \[0, 0.9272952180016122e0\])\], ?Z63)

| ?Z63 |
| --- |
| \[25.0e0, 1.0e0\] |

### md:eval(`pow(5.0, 2)`, ?A64)

| ?A64 |
| --- |
| 25.0e0 |

### md:eval\_args(\[5.0e0, 2\], ?B64)

| ?B64 |
| --- |
| \[5.0e0, 2\] |

### md:apply(pow, \[5.0e0, 2\], ?C64)

| ?C64 |
| --- |
| 25.0e0 |

### md:floats(\[5.0e0, 2\], \[?D64, ?E64\])

| ?D64 | ?E64 |
| --- | --- |
| 5.0e0 | 2.0e0 |

### md:apply(mul, \[25.0e0, 1.0e0\], ?F64)

| ?F64 |
| --- |
| 25.0e0 |

### md:floats(\[25.0e0, 1.0e0\], \[?G64, ?H64\])

| ?G64 | ?H64 |
| --- | --- |
| 25.0e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(2, 0.9272952180016122), [2, 0.9272952180016122]))`)

| ?V7 |
| --- |
| 1.8545904360032244e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(2, 0.9272952180016122), [2, 0.9272952180016122]))`, ?I64)

| ?I64 |
| --- |
| 1.8545904360032244e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(2, 0.9272952180016122)`, \[2, 0.9272952180016122e0\])\], ?J64)

| ?J64 |
| --- |
| \[0.0e0, 1.8545904360032244e0\] |

### md:eval(md:native(`mul(2, 0.9272952180016122)`, \[2, 0.9272952180016122e0\]), ?K64)

| ?K64 |
| --- |
| 1.8545904360032244e0 |

### md:all\_native(\[2, 0.9272952180016122e0\])

Yes.

### md:apply(add, \[0.0e0, 1.8545904360032244e0\], ?L64)

| ?L64 |
| --- |
| 1.8545904360032244e0 |

### md:floats(\[0.0e0, 1.8545904360032244e0\], \[?M64, ?N64\])

| ?M64 | ?N64 |
| --- | --- |
| 0.0e0 | 1.8545904360032244e0 |

### md:floats(\[1.8545904360032244e0\], \[?O64\])

| ?O64 |
| --- |
| 1.8545904360032244e0 |

### md:is(?M8, md:native(`mul(25.0, cos(1.8545904360032244))`, \[25.0e0, 1.8545904360032244e0\]))

| ?M8 |
| --- |
| -6.999999999999998e0 |

### md:eval(md:native(`mul(25.0, cos(1.8545904360032244))`, \[25.0e0, 1.8545904360032244e0\]), ?P64)

| ?P64 |
| --- |
| -6.999999999999998e0 |

### md:all\_native(\[25.0e0, 1.8545904360032244e0\])

Yes.

### md:is(?O8, md:native(`mul(25.0, sin(1.8545904360032244))`, \[25.0e0, 1.8545904360032244e0\]))

| ?O8 |
| --- |
| 24.000000000000004e0 |

### md:eval(md:native(`mul(25.0, sin(1.8545904360032244))`, \[25.0e0, 1.8545904360032244e0\]), ?Q64)

| ?Q64 |
| --- |
| 24.000000000000004e0 |

### md:is(?G7, `mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(1, 0.9272952180016122))), [1, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 0.39562233669393915e0 |

### md:eval(`mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(1, 0.9272952180016122))), [1, 0.9272952180016122]))`, ?R64)

| ?R64 |
| --- |
| 0.39562233669393915e0 |

### md:eval\_args(\[`pow(5.0, 0)`, md:native(`exp(sub(0, mul(1, 0.9272952180016122)))`, \[1, 0.9272952180016122e0\])\], ?S64)

| ?S64 |
| --- |
| \[1.0e0, 0.39562233669393915e0\] |

### md:eval(`pow(5.0, 0)`, ?T64)

| ?T64 |
| --- |
| 1.0e0 |

### md:eval\_args(\[5.0e0, 0\], ?U64)

| ?U64 |
| --- |
| \[5.0e0, 0\] |

### md:apply(pow, \[5.0e0, 0\], ?V64)

| ?V64 |
| --- |
| 1.0e0 |

### md:floats(\[5.0e0, 0\], \[?W64, ?X64\])

| ?W64 | ?X64 |
| --- | --- |
| 5.0e0 | 0.0e0 |

### md:eval(md:native(`exp(sub(0, mul(1, 0.9272952180016122)))`, \[1, 0.9272952180016122e0\]), ?Y64)

| ?Y64 |
| --- |
| 0.39562233669393915e0 |

### md:apply(mul, \[1.0e0, 0.39562233669393915e0\], ?Z64)

| ?Z64 |
| --- |
| 0.39562233669393915e0 |

### md:floats(\[1.0e0, 0.39562233669393915e0\], \[?A65, ?B65\])

| ?A65 | ?B65 |
| --- | --- |
| 1.0e0 | 0.39562233669393915e0 |

### md:floats(\[0.39562233669393915e0\], \[?C65\])

| ?C65 |
| --- |
| 0.39562233669393915e0 |

### md:is(?V7, `add(mul(1, log(5.0)), struct('md:native', mul(0, 0.9272952180016122), [0, 0.9272952180016122]))`)

| ?V7 |
| --- |
| 1.6094379124341003e0 |

### md:eval(`add(mul(1, log(5.0)), struct('md:native', mul(0, 0.9272952180016122), [0, 0.9272952180016122]))`, ?D65)

| ?D65 |
| --- |
| 1.6094379124341003e0 |

### md:eval\_args(\[`mul(1, log(5.0))`, md:native(`mul(0, 0.9272952180016122)`, \[0, 0.9272952180016122e0\])\], ?E65)

| ?E65 |
| --- |
| \[1.6094379124341003e0, 0.0e0\] |

### md:eval(`mul(1, log(5.0))`, ?F65)

| ?F65 |
| --- |
| 1.6094379124341003e0 |

### md:eval\_args(\[1, `log(5.0)`\], ?G65)

| ?G65 |
| --- |
| \[1, 1.6094379124341003e0\] |

### md:apply(mul, \[1, 1.6094379124341003e0\], ?H65)

| ?H65 |
| --- |
| 1.6094379124341003e0 |

### md:floats(\[1, 1.6094379124341003e0\], \[?I65, ?J65\])

| ?I65 | ?J65 |
| --- | --- |
| 1.0e0 | 1.6094379124341003e0 |

### md:eval(md:native(`mul(0, 0.9272952180016122)`, \[0, 0.9272952180016122e0\]), ?K65)

| ?K65 |
| --- |
| 0.0e0 |

### md:apply(add, \[1.6094379124341003e0, 0.0e0\], ?L65)

| ?L65 |
| --- |
| 1.6094379124341003e0 |

### md:floats(\[1.6094379124341003e0, 0.0e0\], \[?M65, ?N65\])

| ?M65 | ?N65 |
| --- | --- |
| 1.6094379124341003e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(0.39562233669393915, cos(1.6094379124341003))`, \[0.39562233669393915e0, 1.6094379124341003e0\]))

| ?M8 |
| --- |
| -0.015283670216353499e0 |

### md:eval(md:native(`mul(0.39562233669393915, cos(1.6094379124341003))`, \[0.39562233669393915e0, 1.6094379124341003e0\]), ?O65)

| ?O65 |
| --- |
| -0.015283670216353499e0 |

### md:all\_native(\[0.39562233669393915e0, 1.6094379124341003e0\])

Yes.

### md:is(?O8, md:native(`mul(0.39562233669393915, sin(1.6094379124341003))`, \[0.39562233669393915e0, 1.6094379124341003e0\]))

| ?O8 |
| --- |
| 0.3953270073191184e0 |

### md:eval(md:native(`mul(0.39562233669393915, sin(1.6094379124341003))`, \[0.39562233669393915e0, 1.6094379124341003e0\]), ?P65)

| ?P65 |
| --- |
| 0.3953270073191184e0 |

### md:is(?G7, `mul(pow(5.0, -1), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 0.2e0 |

### md:eval(`mul(pow(5.0, -1), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`, ?Q65)

| ?Q65 |
| --- |
| 0.2e0 |

### md:eval\_args(\[`pow(5.0, -1)`, md:native(`exp(sub(0, mul(0, 0.9272952180016122)))`, \[0, 0.9272952180016122e0\])\], ?R65)

| ?R65 |
| --- |
| \[0.2e0, 1.0e0\] |

### md:eval(`pow(5.0, -1)`, ?S65)

| ?S65 |
| --- |
| 0.2e0 |

### md:eval\_args(\[5.0e0, -1\], ?T65)

| ?T65 |
| --- |
| \[5.0e0, -1\] |

### md:apply(pow, \[5.0e0, -1\], ?U65)

| ?U65 |
| --- |
| 0.2e0 |

### md:floats(\[5.0e0, -1\], \[?V65, ?W65\])

| ?V65 | ?W65 |
| --- | --- |
| 5.0e0 | -1.0e0 |

### md:apply(mul, \[0.2e0, 1.0e0\], ?X65)

| ?X65 |
| --- |
| 0.2e0 |

### md:floats(\[0.2e0, 1.0e0\], \[?Y65, ?Z65\])

| ?Y65 | ?Z65 |
| --- | --- |
| 0.2e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(-1, 0.9272952180016122), [-1, 0.9272952180016122]))`)

| ?V7 |
| --- |
| -0.9272952180016122e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(-1, 0.9272952180016122), [-1, 0.9272952180016122]))`, ?A66)

| ?A66 |
| --- |
| -0.9272952180016122e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(-1, 0.9272952180016122)`, \[-1, 0.9272952180016122e0\])\], ?B66)

| ?B66 |
| --- |
| \[0.0e0, -0.9272952180016122e0\] |

### md:eval(md:native(`mul(-1, 0.9272952180016122)`, \[-1, 0.9272952180016122e0\]), ?C66)

| ?C66 |
| --- |
| -0.9272952180016122e0 |

### md:all\_native(\[-1, 0.9272952180016122e0\])

Yes.

### md:apply(add, \[0.0e0, -0.9272952180016122e0\], ?D66)

| ?D66 |
| --- |
| -0.9272952180016122e0 |

### md:floats(\[0.0e0, -0.9272952180016122e0\], \[?E66, ?F66\])

| ?E66 | ?F66 |
| --- | --- |
| 0.0e0 | -0.9272952180016122e0 |

### md:is(?M8, md:native(`mul(0.2, cos(-0.9272952180016122))`, \[0.2e0, -0.9272952180016122e0\]))

| ?M8 |
| --- |
| 0.12000000000000002e0 |

### md:eval(md:native(`mul(0.2, cos(-0.9272952180016122))`, \[0.2e0, -0.9272952180016122e0\]), ?G66)

| ?G66 |
| --- |
| 0.12000000000000002e0 |

### md:all\_native(\[0.2e0, -0.9272952180016122e0\])

Yes.

### md:is(?O8, md:native(`mul(0.2, sin(-0.9272952180016122))`, \[0.2e0, -0.9272952180016122e0\]))

| ?O8 |
| --- |
| -0.16e0 |

### md:eval(md:native(`mul(0.2, sin(-0.9272952180016122))`, \[0.2e0, -0.9272952180016122e0\]), ?H66)

| ?H66 |
| --- |
| -0.16e0 |

### md:is(?G7, `mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(-1, 0.9272952180016122))), [-1, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 2.5276631455054033e0 |

### md:eval(`mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(-1, 0.9272952180016122))), [-1, 0.9272952180016122]))`, ?I66)

| ?I66 |
| --- |
| 2.5276631455054033e0 |

### md:eval\_args(\[`pow(5.0, 0)`, md:native(`exp(sub(0, mul(-1, 0.9272952180016122)))`, \[-1, 0.9272952180016122e0\])\], ?J66)

| ?J66 |
| --- |
| \[1.0e0, 2.5276631455054033e0\] |

### md:eval(md:native(`exp(sub(0, mul(-1, 0.9272952180016122)))`, \[-1, 0.9272952180016122e0\]), ?K66)

| ?K66 |
| --- |
| 2.5276631455054033e0 |

### md:apply(mul, \[1.0e0, 2.5276631455054033e0\], ?L66)

| ?L66 |
| --- |
| 2.5276631455054033e0 |

### md:floats(\[1.0e0, 2.5276631455054033e0\], \[?M66, ?N66\])

| ?M66 | ?N66 |
| --- | --- |
| 1.0e0 | 2.5276631455054033e0 |

### md:floats(\[2.5276631455054033e0\], \[?O66\])

| ?O66 |
| --- |
| 2.5276631455054033e0 |

### md:is(?V7, `add(mul(-1, log(5.0)), struct('md:native', mul(0, 0.9272952180016122), [0, 0.9272952180016122]))`)

| ?V7 |
| --- |
| -1.6094379124341003e0 |

### md:eval(`add(mul(-1, log(5.0)), struct('md:native', mul(0, 0.9272952180016122), [0, 0.9272952180016122]))`, ?P66)

| ?P66 |
| --- |
| -1.6094379124341003e0 |

### md:eval\_args(\[`mul(-1, log(5.0))`, md:native(`mul(0, 0.9272952180016122)`, \[0, 0.9272952180016122e0\])\], ?Q66)

| ?Q66 |
| --- |
| \[-1.6094379124341003e0, 0.0e0\] |

### md:eval(`mul(-1, log(5.0))`, ?R66)

| ?R66 |
| --- |
| -1.6094379124341003e0 |

### md:eval\_args(\[-1, `log(5.0)`\], ?S66)

| ?S66 |
| --- |
| \[-1, 1.6094379124341003e0\] |

### md:apply(mul, \[-1, 1.6094379124341003e0\], ?T66)

| ?T66 |
| --- |
| -1.6094379124341003e0 |

### md:floats(\[-1, 1.6094379124341003e0\], \[?U66, ?V66\])

| ?U66 | ?V66 |
| --- | --- |
| -1.0e0 | 1.6094379124341003e0 |

### md:apply(add, \[-1.6094379124341003e0, 0.0e0\], ?W66)

| ?W66 |
| --- |
| -1.6094379124341003e0 |

### md:floats(\[-1.6094379124341003e0, 0.0e0\], \[?X66, ?Y66\])

| ?X66 | ?Y66 |
| --- | --- |
| -1.6094379124341003e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(2.5276631455054033, cos(-1.6094379124341003))`, \[2.5276631455054033e0, -1.6094379124341003e0\]))

| ?M8 |
| --- |
| -0.09764860664028115e0 |

### md:eval(md:native(`mul(2.5276631455054033, cos(-1.6094379124341003))`, \[2.5276631455054033e0, -1.6094379124341003e0\]), ?Z66)

| ?Z66 |
| --- |
| -0.09764860664028115e0 |

### md:all\_native(\[2.5276631455054033e0, -1.6094379124341003e0\])

Yes.

### md:is(?O8, md:native(`mul(2.5276631455054033, sin(-1.6094379124341003))`, \[2.5276631455054033e0, -1.6094379124341003e0\]))

| ?O8 |
| --- |
| -2.5257762622147437e0 |

### md:eval(md:native(`mul(2.5276631455054033, sin(-1.6094379124341003))`, \[2.5276631455054033e0, -1.6094379124341003e0\]), ?A67)

| ?A67 |
| --- |
| -2.5257762622147437e0 |

### md:is(?G7, `mul(pow(5.0, 2), struct('md:native', exp(sub(0, mul(1, 0.9272952180016122))), [1, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 9.890558417348478e0 |

### md:eval(`mul(pow(5.0, 2), struct('md:native', exp(sub(0, mul(1, 0.9272952180016122))), [1, 0.9272952180016122]))`, ?B67)

| ?B67 |
| --- |
| 9.890558417348478e0 |

### md:eval\_args(\[`pow(5.0, 2)`, md:native(`exp(sub(0, mul(1, 0.9272952180016122)))`, \[1, 0.9272952180016122e0\])\], ?C67)

| ?C67 |
| --- |
| \[25.0e0, 0.39562233669393915e0\] |

### md:apply(mul, \[25.0e0, 0.39562233669393915e0\], ?D67)

| ?D67 |
| --- |
| 9.890558417348478e0 |

### md:floats(\[25.0e0, 0.39562233669393915e0\], \[?E67, ?F67\])

| ?E67 | ?F67 |
| --- | --- |
| 25.0e0 | 0.39562233669393915e0 |

### md:is(?V7, `add(mul(1, log(5.0)), struct('md:native', mul(2, 0.9272952180016122), [2, 0.9272952180016122]))`)

| ?V7 |
| --- |
| 3.4640283484373247e0 |

### md:eval(`add(mul(1, log(5.0)), struct('md:native', mul(2, 0.9272952180016122), [2, 0.9272952180016122]))`, ?G67)

| ?G67 |
| --- |
| 3.4640283484373247e0 |

### md:eval\_args(\[`mul(1, log(5.0))`, md:native(`mul(2, 0.9272952180016122)`, \[2, 0.9272952180016122e0\])\], ?H67)

| ?H67 |
| --- |
| \[1.6094379124341003e0, 1.8545904360032244e0\] |

### md:apply(add, \[1.6094379124341003e0, 1.8545904360032244e0\], ?I67)

| ?I67 |
| --- |
| 3.4640283484373247e0 |

### md:floats(\[1.6094379124341003e0, 1.8545904360032244e0\], \[?J67, ?K67\])

| ?J67 | ?K67 |
| --- | --- |
| 1.6094379124341003e0 | 1.8545904360032244e0 |

### md:is(?M8, md:native(`mul(9.890558417348478, cos(3.4640283484373247))`, \[9.890558417348478e0, 3.4640283484373247e0\]))

| ?M8 |
| --- |
| -9.380862484144368e0 |

### md:eval(md:native(`mul(9.890558417348478, cos(3.4640283484373247))`, \[9.890558417348478e0, 3.4640283484373247e0\]), ?L67)

| ?L67 |
| --- |
| -9.380862484144368e0 |

### md:all\_native(\[9.890558417348478e0, 3.4640283484373247e0\])

Yes.

### md:is(?O8, md:native(`mul(9.890558417348478, sin(3.4640283484373247))`, \[9.890558417348478e0, 3.4640283484373247e0\]))

| ?O8 |
| --- |
| -3.1340971364263117e0 |

### md:eval(md:native(`mul(9.890558417348478, sin(3.4640283484373247))`, \[9.890558417348478e0, 3.4640283484373247e0\]), ?M67)

| ?M67 |
| --- |
| -3.1340971364263117e0 |

### md:is(?G7, `mul(pow(5.0, -2), struct('md:native', exp(sub(0, mul(-1, 0.9272952180016122))), [-1, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 0.10110652582021613e0 |

### md:eval(`mul(pow(5.0, -2), struct('md:native', exp(sub(0, mul(-1, 0.9272952180016122))), [-1, 0.9272952180016122]))`, ?N67)

| ?N67 |
| --- |
| 0.10110652582021613e0 |

### md:eval\_args(\[`pow(5.0, -2)`, md:native(`exp(sub(0, mul(-1, 0.9272952180016122)))`, \[-1, 0.9272952180016122e0\])\], ?O67)

| ?O67 |
| --- |
| \[0.04e0, 2.5276631455054033e0\] |

### md:eval(`pow(5.0, -2)`, ?P67)

| ?P67 |
| --- |
| 0.04e0 |

### md:eval\_args(\[5.0e0, -2\], ?Q67)

| ?Q67 |
| --- |
| \[5.0e0, -2\] |

### md:apply(pow, \[5.0e0, -2\], ?R67)

| ?R67 |
| --- |
| 0.04e0 |

### md:floats(\[5.0e0, -2\], \[?S67, ?T67\])

| ?S67 | ?T67 |
| --- | --- |
| 5.0e0 | -2.0e0 |

### md:apply(mul, \[0.04e0, 2.5276631455054033e0\], ?U67)

| ?U67 |
| --- |
| 0.10110652582021613e0 |

### md:floats(\[0.04e0, 2.5276631455054033e0\], \[?V67, ?W67\])

| ?V67 | ?W67 |
| --- | --- |
| 0.04e0 | 2.5276631455054033e0 |

### md:is(?V7, `add(mul(-1, log(5.0)), struct('md:native', mul(-2, 0.9272952180016122), [-2, 0.9272952180016122]))`)

| ?V7 |
| --- |
| -3.4640283484373247e0 |

### md:eval(`add(mul(-1, log(5.0)), struct('md:native', mul(-2, 0.9272952180016122), [-2, 0.9272952180016122]))`, ?X67)

| ?X67 |
| --- |
| -3.4640283484373247e0 |

### md:eval\_args(\[`mul(-1, log(5.0))`, md:native(`mul(-2, 0.9272952180016122)`, \[-2, 0.9272952180016122e0\])\], ?Y67)

| ?Y67 |
| --- |
| \[-1.6094379124341003e0, -1.8545904360032244e0\] |

### md:eval(md:native(`mul(-2, 0.9272952180016122)`, \[-2, 0.9272952180016122e0\]), ?Z67)

| ?Z67 |
| --- |
| -1.8545904360032244e0 |

### md:all\_native(\[-2, 0.9272952180016122e0\])

Yes.

### md:apply(add, \[-1.6094379124341003e0, -1.8545904360032244e0\], ?A68)

| ?A68 |
| --- |
| -3.4640283484373247e0 |

### md:floats(\[-1.6094379124341003e0, -1.8545904360032244e0\], \[?B68, ?C68\])

| ?B68 | ?C68 |
| --- | --- |
| -1.6094379124341003e0 | -1.8545904360032244e0 |

### md:is(?M8, md:native(`mul(0.10110652582021613, cos(-3.4640283484373247))`, \[0.10110652582021613e0, -3.4640283484373247e0\]))

| ?M8 |
| --- |
| -0.095896144074675e0 |

### md:eval(md:native(`mul(0.10110652582021613, cos(-3.4640283484373247))`, \[0.10110652582021613e0, -3.4640283484373247e0\]), ?D68)

| ?D68 |
| --- |
| -0.095896144074675e0 |

### md:all\_native(\[0.10110652582021613e0, -3.4640283484373247e0\])

Yes.

### md:is(?O8, md:native(`mul(0.10110652582021613, sin(-3.4640283484373247))`, \[0.10110652582021613e0, -3.4640283484373247e0\]))

| ?O8 |
| --- |
| 0.03203840063179192e0 |

### md:eval(md:native(`mul(0.10110652582021613, sin(-3.4640283484373247))`, \[0.10110652582021613e0, -3.4640283484373247e0\]), ?E68)

| ?E68 |
| --- |
| 0.03203840063179192e0 |

### md:is(?G7, `mul(pow(5.0, 3), struct('md:native', exp(sub(0, mul(4, 0.9272952180016122))), [4, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 3.0621977137837524e0 |

### md:eval(`mul(pow(5.0, 3), struct('md:native', exp(sub(0, mul(4, 0.9272952180016122))), [4, 0.9272952180016122]))`, ?F68)

| ?F68 |
| --- |
| 3.0621977137837524e0 |

### md:eval\_args(\[`pow(5.0, 3)`, md:native(`exp(sub(0, mul(4, 0.9272952180016122)))`, \[4, 0.9272952180016122e0\])\], ?G68)

| ?G68 |
| --- |
| \[125.0e0, 0.02449758171027002e0\] |

### md:eval(`pow(5.0, 3)`, ?H68)

| ?H68 |
| --- |
| 125.0e0 |

### md:eval\_args(\[5.0e0, 3\], ?I68)

| ?I68 |
| --- |
| \[5.0e0, 3\] |

### md:apply(pow, \[5.0e0, 3\], ?J68)

| ?J68 |
| --- |
| 125.0e0 |

### md:floats(\[5.0e0, 3\], \[?K68, ?L68\])

| ?K68 | ?L68 |
| --- | --- |
| 5.0e0 | 3.0e0 |

### md:eval(md:native(`exp(sub(0, mul(4, 0.9272952180016122)))`, \[4, 0.9272952180016122e0\]), ?M68)

| ?M68 |
| --- |
| 0.02449758171027002e0 |

### md:all\_native(\[4, 0.9272952180016122e0\])

Yes.

### md:apply(mul, \[125.0e0, 0.02449758171027002e0\], ?N68)

| ?N68 |
| --- |
| 3.0621977137837524e0 |

### md:floats(\[125.0e0, 0.02449758171027002e0\], \[?O68, ?P68\])

| ?O68 | ?P68 |
| --- | --- |
| 125.0e0 | 0.02449758171027002e0 |

### md:floats(\[0.02449758171027002e0\], \[?Q68\])

| ?Q68 |
| --- |
| 0.02449758171027002e0 |

### md:is(?V7, `add(mul(4, log(5.0)), struct('md:native', mul(3, 0.9272952180016122), [3, 0.9272952180016122]))`)

| ?V7 |
| --- |
| 9.219637303741237e0 |

### md:eval(`add(mul(4, log(5.0)), struct('md:native', mul(3, 0.9272952180016122), [3, 0.9272952180016122]))`, ?R68)

| ?R68 |
| --- |
| 9.219637303741237e0 |

### md:eval\_args(\[`mul(4, log(5.0))`, md:native(`mul(3, 0.9272952180016122)`, \[3, 0.9272952180016122e0\])\], ?S68)

| ?S68 |
| --- |
| \[6.437751649736401e0, 2.7818856540048365e0\] |

### md:eval(`mul(4, log(5.0))`, ?T68)

| ?T68 |
| --- |
| 6.437751649736401e0 |

### md:eval\_args(\[4, `log(5.0)`\], ?U68)

| ?U68 |
| --- |
| \[4, 1.6094379124341003e0\] |

### md:apply(mul, \[4, 1.6094379124341003e0\], ?V68)

| ?V68 |
| --- |
| 6.437751649736401e0 |

### md:floats(\[4, 1.6094379124341003e0\], \[?W68, ?X68\])

| ?W68 | ?X68 |
| --- | --- |
| 4.0e0 | 1.6094379124341003e0 |

### md:eval(md:native(`mul(3, 0.9272952180016122)`, \[3, 0.9272952180016122e0\]), ?Y68)

| ?Y68 |
| --- |
| 2.7818856540048365e0 |

### md:all\_native(\[3, 0.9272952180016122e0\])

Yes.

### md:apply(add, \[6.437751649736401e0, 2.7818856540048365e0\], ?Z68)

| ?Z68 |
| --- |
| 9.219637303741237e0 |

### md:floats(\[6.437751649736401e0, 2.7818856540048365e0\], \[?A69, ?B69\])

| ?A69 | ?B69 |
| --- | --- |
| 6.437751649736401e0 | 2.7818856540048365e0 |

### md:floats(\[2.7818856540048365e0\], \[?C69\])

| ?C69 |
| --- |
| 2.7818856540048365e0 |

### md:is(?M8, md:native(`mul(3.0621977137837524, cos(9.219637303741237))`, \[3.0621977137837524e0, 9.219637303741237e0\]))

| ?M8 |
| --- |
| -2.997990598421402e0 |

### md:eval(md:native(`mul(3.0621977137837524, cos(9.219637303741237))`, \[3.0621977137837524e0, 9.219637303741237e0\]), ?D69)

| ?D69 |
| --- |
| -2.997990598421402e0 |

### md:all\_native(\[3.0621977137837524e0, 9.219637303741237e0\])

Yes.

### md:is(?O8, md:native(`mul(3.0621977137837524, sin(9.219637303741237))`, \[3.0621977137837524e0, 9.219637303741237e0\]))

| ?O8 |
| --- |
| 0.6237845862790473e0 |

### md:eval(md:native(`mul(3.0621977137837524, sin(9.219637303741237))`, \[3.0621977137837524e0, 9.219637303741237e0\]), ?E69)

| ?E69 |
| --- |
| 0.6237845862790473e0 |

### md:is(?G7, `mul(pow(5.0, -4), struct('md:native', exp(sub(0, mul(3, 0.9272952180016122))), [3, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 9.907461510889082e-05 |

### md:eval(`mul(pow(5.0, -4), struct('md:native', exp(sub(0, mul(3, 0.9272952180016122))), [3, 0.9272952180016122]))`, ?F69)

| ?F69 |
| --- |
| 9.907461510889082e-05 |

### md:eval\_args(\[`pow(5.0, -4)`, md:native(`exp(sub(0, mul(3, 0.9272952180016122)))`, \[3, 0.9272952180016122e0\])\], ?G69)

| ?G69 |
| --- |
| \[0.0016e0, 0.06192163444305676e0\] |

### md:eval(`pow(5.0, -4)`, ?H69)

| ?H69 |
| --- |
| 0.0016e0 |

### md:eval\_args(\[5.0e0, -4\], ?I69)

| ?I69 |
| --- |
| \[5.0e0, -4\] |

### md:apply(pow, \[5.0e0, -4\], ?J69)

| ?J69 |
| --- |
| 0.0016e0 |

### md:floats(\[5.0e0, -4\], \[?K69, ?L69\])

| ?K69 | ?L69 |
| --- | --- |
| 5.0e0 | -4.0e0 |

### md:eval(md:native(`exp(sub(0, mul(3, 0.9272952180016122)))`, \[3, 0.9272952180016122e0\]), ?M69)

| ?M69 |
| --- |
| 0.06192163444305676e0 |

### md:apply(mul, \[0.0016e0, 0.06192163444305676e0\], ?N69)

| ?N69 |
| --- |
| 9.907461510889082e-05 |

### md:floats(\[0.0016e0, 0.06192163444305676e0\], \[?O69, ?P69\])

| ?O69 | ?P69 |
| --- | --- |
| 0.0016e0 | 0.06192163444305676e0 |

### md:floats(\[0.06192163444305676e0\], \[?Q69\])

| ?Q69 |
| --- |
| 0.06192163444305676e0 |

### md:is(?V7, `add(mul(3, log(5.0)), struct('md:native', mul(-4, 0.9272952180016122), [-4, 0.9272952180016122]))`)

| ?V7 |
| --- |
| 1.1191328652958519e0 |

### md:eval(`add(mul(3, log(5.0)), struct('md:native', mul(-4, 0.9272952180016122), [-4, 0.9272952180016122]))`, ?R69)

| ?R69 |
| --- |
| 1.1191328652958519e0 |

### md:eval\_args(\[`mul(3, log(5.0))`, md:native(`mul(-4, 0.9272952180016122)`, \[-4, 0.9272952180016122e0\])\], ?S69)

| ?S69 |
| --- |
| \[4.828313737302301e0, -3.7091808720064487e0\] |

### md:eval(`mul(3, log(5.0))`, ?T69)

| ?T69 |
| --- |
| 4.828313737302301e0 |

### md:eval\_args(\[3, `log(5.0)`\], ?U69)

| ?U69 |
| --- |
| \[3, 1.6094379124341003e0\] |

### md:apply(mul, \[3, 1.6094379124341003e0\], ?V69)

| ?V69 |
| --- |
| 4.828313737302301e0 |

### md:floats(\[3, 1.6094379124341003e0\], \[?W69, ?X69\])

| ?W69 | ?X69 |
| --- | --- |
| 3.0e0 | 1.6094379124341003e0 |

### md:eval(md:native(`mul(-4, 0.9272952180016122)`, \[-4, 0.9272952180016122e0\]), ?Y69)

| ?Y69 |
| --- |
| -3.7091808720064487e0 |

### md:all\_native(\[-4, 0.9272952180016122e0\])

Yes.

### md:apply(add, \[4.828313737302301e0, -3.7091808720064487e0\], ?Z69)

| ?Z69 |
| --- |
| 1.1191328652958519e0 |

### md:floats(\[4.828313737302301e0, -3.7091808720064487e0\], \[?A70, ?B70\])

| ?A70 | ?B70 |
| --- | --- |
| 4.828313737302301e0 | -3.7091808720064487e0 |

### md:floats(\[-3.7091808720064487e0\], \[?C70\])

| ?C70 |
| --- |
| -3.7091808720064487e0 |

### md:is(?M8, md:native(`mul(9.907461510889082e-05, cos(1.1191328652958519))`, \[9.907461510889082e-05, 1.1191328652958519e0\]))

| ?M8 |
| --- |
| 4.3242382998925926e-05 |

### md:eval(md:native(`mul(9.907461510889082e-05, cos(1.1191328652958519))`, \[9.907461510889082e-05, 1.1191328652958519e0\]), ?D70)

| ?D70 |
| --- |
| 4.3242382998925926e-05 |

### md:all\_native(\[9.907461510889082e-05, 1.1191328652958519e0\])

Yes.

### md:is(?O8, md:native(`mul(9.907461510889082e-05, sin(1.1191328652958519))`, \[9.907461510889082e-05, 1.1191328652958519e0\]))

| ?O8 |
| --- |
| 8.913964141474352e-05 |

### md:eval(md:native(`mul(9.907461510889082e-05, sin(1.1191328652958519))`, \[9.907461510889082e-05, 1.1191328652958519e0\]), ?E70)

| ?E70 |
| --- |
| 8.913964141474352e-05 |

### md:is(?G7, `mul(pow(5.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 2.23606797749979e0 |

### md:eval(`mul(pow(5.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`, ?F70)

| ?F70 |
| --- |
| 2.23606797749979e0 |

### md:eval\_args(\[`pow(5.0, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, 0.9272952180016122)))`, \[0, 0.9272952180016122e0\])\], ?G70)

| ?G70 |
| --- |
| \[2.23606797749979e0, 1.0e0\] |

### md:eval(`pow(5.0, decimal(5, 1))`, ?H70)

| ?H70 |
| --- |
| 2.23606797749979e0 |

### md:eval\_args(\[5.0e0, 0.5\], ?I70)

| ?I70 |
| --- |
| \[5.0e0, 0.5\] |

### md:apply(pow, \[5.0e0, 0.5\], ?J70)

| ?J70 |
| --- |
| 2.23606797749979e0 |

### md:floats(\[5.0e0, 0.5\], \[?K70, ?L70\])

| ?K70 | ?L70 |
| --- | --- |
| 5.0e0 | 0.5e0 |

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(decimal(5, 1), 0.9272952180016122), [decimal(5, 1), 0.9272952180016122]))`)

| ?V7 |
| --- |
| 0.4636476090008061e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(decimal(5, 1), 0.9272952180016122), [decimal(5, 1), 0.9272952180016122]))`, ?M70)

| ?M70 |
| --- |
| 0.4636476090008061e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(decimal(5, 1), 0.9272952180016122)`, \[0.5, 0.9272952180016122e0\])\], ?N70)

| ?N70 |
| --- |
| \[0.0e0, 0.4636476090008061e0\] |

### md:eval(md:native(`mul(decimal(5, 1), 0.9272952180016122)`, \[0.5, 0.9272952180016122e0\]), ?O70)

| ?O70 |
| --- |
| 0.4636476090008061e0 |

### md:all\_native(\[0.5, 0.9272952180016122e0\])

No.

### md:eval(`mul(decimal(5, 1), 0.9272952180016122)`, ?P70)

| ?P70 |
| --- |
| 0.4636476090008061e0 |

### md:eval\_args(\[0.5, 0.9272952180016122e0\], ?Q70)

| ?Q70 |
| --- |
| \[0.5, 0.9272952180016122e0\] |

### md:apply(mul, \[0.5, 0.9272952180016122e0\], ?R70)

| ?R70 |
| --- |
| 0.4636476090008061e0 |

### md:floats(\[0.5, 0.9272952180016122e0\], \[?S70, ?T70\])

| ?S70 | ?T70 |
| --- | --- |
| 0.5e0 | 0.9272952180016122e0 |

### md:is(?G7, `mul(pow(5.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 79.43235916621322e0 |

### md:eval(`mul(pow(5.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`, ?U70)

| ?U70 |
| --- |
| 79.43235916621322e0 |

### md:eval\_args(\[`pow(5.0, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, 0.9272952180016122)))`, \[0, 0.9272952180016122e0\])\], ?V70)

| ?V70 |
| --- |
| \[79.43235916621322e0, 1.0e0\] |

### md:eval(`pow(5.0, decimal(2718281828459045, 15))`, ?W70)

| ?W70 |
| --- |
| 79.43235916621322e0 |

### md:eval\_args(\[5.0e0, 2.718281828459045\], ?X70)

| ?X70 |
| --- |
| \[5.0e0, 2.718281828459045\] |

### md:apply(pow, \[5.0e0, 2.718281828459045\], ?Y70)

| ?Y70 |
| --- |
| 79.43235916621322e0 |

### md:floats(\[5.0e0, 2.718281828459045\], \[?Z70, ?A71\])

| ?Z70 | ?A71 |
| --- | --- |
| 5.0e0 | 2.718281828459045e0 |

### md:apply(mul, \[79.43235916621322e0, 1.0e0\], ?B71)

| ?B71 |
| --- |
| 79.43235916621322e0 |

### md:floats(\[79.43235916621322e0, 1.0e0\], \[?C71, ?D71\])

| ?C71 | ?D71 |
| --- | --- |
| 79.43235916621322e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(decimal(2718281828459045, 15), 0.9272952180016122), [decimal(2718281828459045, 15), 0.9272952180016122]))`)

| ?V7 |
| --- |
| 2.520649740710751e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(decimal(2718281828459045, 15), 0.9272952180016122), [decimal(2718281828459045, 15), 0.9272952180016122]))`, ?E71)

| ?E71 |
| --- |
| 2.520649740710751e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(decimal(2718281828459045, 15), 0.9272952180016122)`, \[2.718281828459045, 0.9272952180016122e0\])\], ?F71)

| ?F71 |
| --- |
| \[0.0e0, 2.520649740710751e0\] |

### md:eval(md:native(`mul(decimal(2718281828459045, 15), 0.9272952180016122)`, \[2.718281828459045, 0.9272952180016122e0\]), ?G71)

| ?G71 |
| --- |
| 2.520649740710751e0 |

### md:all\_native(\[2.718281828459045, 0.9272952180016122e0\])

No.

### md:eval(`mul(decimal(2718281828459045, 15), 0.9272952180016122)`, ?H71)

| ?H71 |
| --- |
| 2.520649740710751e0 |

### md:eval\_args(\[2.718281828459045, 0.9272952180016122e0\], ?I71)

| ?I71 |
| --- |
| \[2.718281828459045, 0.9272952180016122e0\] |

### md:apply(mul, \[2.718281828459045, 0.9272952180016122e0\], ?J71)

| ?J71 |
| --- |
| 2.520649740710751e0 |

### md:floats(\[2.718281828459045, 0.9272952180016122e0\], \[?K71, ?L71\])

| ?K71 | ?L71 |
| --- | --- |
| 2.718281828459045e0 | 0.9272952180016122e0 |

### md:apply(add, \[0.0e0, 2.520649740710751e0\], ?M71)

| ?M71 |
| --- |
| 2.520649740710751e0 |

### md:floats(\[0.0e0, 2.520649740710751e0\], \[?N71, ?O71\])

| ?N71 | ?O71 |
| --- | --- |
| 0.0e0 | 2.520649740710751e0 |

### md:floats(\[2.520649740710751e0\], \[?P71\])

| ?P71 |
| --- |
| 2.520649740710751e0 |

### md:is(?M8, md:native(`mul(79.43235916621322, cos(2.520649740710751))`, \[79.43235916621322e0, 2.520649740710751e0\]))

| ?M8 |
| --- |
| -64.60473890277747e0 |

### md:eval(md:native(`mul(79.43235916621322, cos(2.520649740710751))`, \[79.43235916621322e0, 2.520649740710751e0\]), ?Q71)

| ?Q71 |
| --- |
| -64.60473890277747e0 |

### md:all\_native(\[79.43235916621322e0, 2.520649740710751e0\])

Yes.

### md:is(?O8, md:native(`mul(79.43235916621322, sin(2.520649740710751))`, \[79.43235916621322e0, 2.520649740710751e0\]))

| ?O8 |
| --- |
| 46.21393073537727e0 |

### md:eval(md:native(`mul(79.43235916621322, sin(2.520649740710751))`, \[79.43235916621322e0, 2.520649740710751e0\]), ?R71)

| ?R71 |
| --- |
| 46.21393073537727e0 |

### md:is(?G7, `mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.9272952180016122))), [decimal(3141592653589793, 15), 0.9272952180016122]))`)

| ?G7 |
| --- |
| 0.05430256342555335e0 |

### md:eval(`mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.9272952180016122))), [decimal(3141592653589793, 15), 0.9272952180016122]))`, ?S71)

| ?S71 |
| --- |
| 0.05430256342555335e0 |

### md:eval\_args(\[`pow(5.0, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.9272952180016122)))`, \[3.141592653589793, 0.9272952180016122e0\])\], ?T71)

| ?T71 |
| --- |
| \[1.0e0, 0.05430256342555335e0\] |

### md:eval(md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.9272952180016122)))`, \[3.141592653589793, 0.9272952180016122e0\]), ?U71)

| ?U71 |
| --- |
| 0.05430256342555335e0 |

### md:all\_native(\[3.141592653589793, 0.9272952180016122e0\])

No.

### md:eval(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.9272952180016122)))`, ?V71)

| ?V71 |
| --- |
| 0.05430256342555335e0 |

### md:eval\_args(\[`sub(0, mul(decimal(3141592653589793, 15), 0.9272952180016122))`\], ?W71)

| ?W71 |
| --- |
| \[-2.9131838445828104e0\] |

### md:eval(`sub(0, mul(decimal(3141592653589793, 15), 0.9272952180016122))`, ?X71)

| ?X71 |
| --- |
| -2.9131838445828104e0 |

### md:eval\_args(\[0, `mul(decimal(3141592653589793, 15), 0.9272952180016122)`\], ?Y71)

| ?Y71 |
| --- |
| \[0, 2.9131838445828104e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), 0.9272952180016122)`, ?Z71)

| ?Z71 |
| --- |
| 2.9131838445828104e0 |

### md:eval\_args(\[3.141592653589793, 0.9272952180016122e0\], ?A72)

| ?A72 |
| --- |
| \[3.141592653589793, 0.9272952180016122e0\] |

### md:apply(mul, \[3.141592653589793, 0.9272952180016122e0\], ?B72)

| ?B72 |
| --- |
| 2.9131838445828104e0 |

### md:floats(\[3.141592653589793, 0.9272952180016122e0\], \[?C72, ?D72\])

| ?C72 | ?D72 |
| --- | --- |
| 3.141592653589793e0 | 0.9272952180016122e0 |

### md:apply(sub, \[0, 2.9131838445828104e0\], ?E72)

| ?E72 |
| --- |
| -2.9131838445828104e0 |

### md:floats(\[0, 2.9131838445828104e0\], \[?F72, ?G72\])

| ?F72 | ?G72 |
| --- | --- |
| 0.0e0 | 2.9131838445828104e0 |

### md:floats(\[2.9131838445828104e0\], \[?H72\])

| ?H72 |
| --- |
| 2.9131838445828104e0 |

### md:apply(exp, \[-2.9131838445828104e0\], ?I72)

| ?I72 |
| --- |
| 0.05430256342555335e0 |

### md:floats(\[-2.9131838445828104e0\], \[?J72\])

| ?J72 |
| --- |
| -2.9131838445828104e0 |

### md:apply(mul, \[1.0e0, 0.05430256342555335e0\], ?K72)

| ?K72 |
| --- |
| 0.05430256342555335e0 |

### md:floats(\[1.0e0, 0.05430256342555335e0\], \[?L72, ?M72\])

| ?L72 | ?M72 |
| --- | --- |
| 1.0e0 | 0.05430256342555335e0 |

### md:floats(\[0.05430256342555335e0\], \[?N72\])

| ?N72 |
| --- |
| 0.05430256342555335e0 |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(5.0)), struct('md:native', mul(0, 0.9272952180016122), [0, 0.9272952180016122]))`)

| ?V7 |
| --- |
| 5.056198322111862e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(5.0)), struct('md:native', mul(0, 0.9272952180016122), [0, 0.9272952180016122]))`, ?O72)

| ?O72 |
| --- |
| 5.056198322111862e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(5.0))`, md:native(`mul(0, 0.9272952180016122)`, \[0, 0.9272952180016122e0\])\], ?P72)

| ?P72 |
| --- |
| \[5.056198322111862e0, 0.0e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), log(5.0))`, ?Q72)

| ?Q72 |
| --- |
| 5.056198322111862e0 |

### md:eval\_args(\[3.141592653589793, `log(5.0)`\], ?R72)

| ?R72 |
| --- |
| \[3.141592653589793, 1.6094379124341003e0\] |

### md:apply(mul, \[3.141592653589793, 1.6094379124341003e0\], ?S72)

| ?S72 |
| --- |
| 5.056198322111862e0 |

### md:floats(\[3.141592653589793, 1.6094379124341003e0\], \[?T72, ?U72\])

| ?T72 | ?U72 |
| --- | --- |
| 3.141592653589793e0 | 1.6094379124341003e0 |

### md:apply(add, \[5.056198322111862e0, 0.0e0\], ?V72)

| ?V72 |
| --- |
| 5.056198322111862e0 |

### md:floats(\[5.056198322111862e0, 0.0e0\], \[?W72, ?X72\])

| ?W72 | ?X72 |
| --- | --- |
| 5.056198322111862e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(0.05430256342555335, cos(5.056198322111862))`, \[0.05430256342555335e0, 5.056198322111862e0\]))

| ?M8 |
| --- |
| 0.01830408753040679e0 |

### md:eval(md:native(`mul(0.05430256342555335, cos(5.056198322111862))`, \[0.05430256342555335e0, 5.056198322111862e0\]), ?Y72)

| ?Y72 |
| --- |
| 0.01830408753040679e0 |

### md:all\_native(\[0.05430256342555335e0, 5.056198322111862e0\])

Yes.

### md:is(?O8, md:native(`mul(0.05430256342555335, sin(5.056198322111862))`, \[0.05430256342555335e0, 5.056198322111862e0\]))

| ?O8 |
| --- |
| -0.051124639600347806e0 |

### md:eval(md:native(`mul(0.05430256342555335, sin(5.056198322111862))`, \[0.05430256342555335e0, 5.056198322111862e0\]), ?Z72)

| ?Z72 |
| --- |
| -0.051124639600347806e0 |

### md:is(?G7, `mul(pow(5.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`)

| ?G7 |
| --- |
| 0.07981058325666701e0 |

### md:eval(`mul(pow(5.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.9272952180016122))), [0, 0.9272952180016122]))`, ?A73)

| ?A73 |
| --- |
| 0.07981058325666701e0 |

### md:eval\_args(\[`pow(5.0, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, 0.9272952180016122)))`, \[0, 0.9272952180016122e0\])\], ?B73)

| ?B73 |
| --- |
| \[0.07981058325666701e0, 1.0e0\] |

### md:eval(`pow(5.0, decimal(-15707963267948966, 16))`, ?C73)

| ?C73 |
| --- |
| 0.07981058325666701e0 |

### md:eval\_args(\[5.0e0, -1.5707963267948966\], ?D73)

| ?D73 |
| --- |
| \[5.0e0, -1.5707963267948966\] |

### md:apply(pow, \[5.0e0, -1.5707963267948966\], ?E73)

| ?E73 |
| --- |
| 0.07981058325666701e0 |

### md:floats(\[5.0e0, -1.5707963267948966\], \[?F73, ?G73\])

| ?F73 | ?G73 |
| --- | --- |
| 5.0e0 | -1.5707963267948966e0 |

### md:apply(mul, \[0.07981058325666701e0, 1.0e0\], ?H73)

| ?H73 |
| --- |
| 0.07981058325666701e0 |

### md:floats(\[0.07981058325666701e0, 1.0e0\], \[?I73, ?J73\])

| ?I73 | ?J73 |
| --- | --- |
| 0.07981058325666701e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.9272952180016122), [decimal(-15707963267948966, 16), 0.9272952180016122]))`)

| ?V7 |
| --- |
| -1.4565919222914052e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.9272952180016122), [decimal(-15707963267948966, 16), 0.9272952180016122]))`, ?K73)

| ?K73 |
| --- |
| -1.4565919222914052e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(decimal(-15707963267948966, 16), 0.9272952180016122)`, \[-1.5707963267948966, 0.9272952180016122e0\])\], ?L73)

| ?L73 |
| --- |
| \[0.0e0, -1.4565919222914052e0\] |

### md:eval(md:native(`mul(decimal(-15707963267948966, 16), 0.9272952180016122)`, \[-1.5707963267948966, 0.9272952180016122e0\]), ?M73)

| ?M73 |
| --- |
| -1.4565919222914052e0 |

### md:all\_native(\[-1.5707963267948966, 0.9272952180016122e0\])

No.

### md:eval(`mul(decimal(-15707963267948966, 16), 0.9272952180016122)`, ?N73)

| ?N73 |
| --- |
| -1.4565919222914052e0 |

### md:eval\_args(\[-1.5707963267948966, 0.9272952180016122e0\], ?O73)

| ?O73 |
| --- |
| \[-1.5707963267948966, 0.9272952180016122e0\] |

### md:apply(mul, \[-1.5707963267948966, 0.9272952180016122e0\], ?P73)

| ?P73 |
| --- |
| -1.4565919222914052e0 |

### md:floats(\[-1.5707963267948966, 0.9272952180016122e0\], \[?Q73, ?R73\])

| ?Q73 | ?R73 |
| --- | --- |
| -1.5707963267948966e0 | 0.9272952180016122e0 |

### md:apply(add, \[0.0e0, -1.4565919222914052e0\], ?S73)

| ?S73 |
| --- |
| -1.4565919222914052e0 |

### md:floats(\[0.0e0, -1.4565919222914052e0\], \[?T73, ?U73\])

| ?T73 | ?U73 |
| --- | --- |
| 0.0e0 | -1.4565919222914052e0 |

### md:is(?M8, md:native(`mul(0.07981058325666701, cos(-1.4565919222914052))`, \[0.07981058325666701e0, -1.4565919222914052e0\]))

| ?M8 |
| --- |
| 0.00909491970611956e0 |

### md:eval(md:native(`mul(0.07981058325666701, cos(-1.4565919222914052))`, \[0.07981058325666701e0, -1.4565919222914052e0\]), ?V73)

| ?V73 |
| --- |
| 0.00909491970611956e0 |

### md:all\_native(\[0.07981058325666701e0, -1.4565919222914052e0\])

Yes.

### md:is(?O8, md:native(`mul(0.07981058325666701, sin(-1.4565919222914052))`, \[0.07981058325666701e0, -1.4565919222914052e0\]))

| ?O8 |
| --- |
| -0.07929067811104036e0 |

### md:eval(md:native(`mul(0.07981058325666701, sin(-1.4565919222914052))`, \[0.07981058325666701e0, -1.4565919222914052e0\]), ?W73)

| ?W73 |
| --- |
| -0.07929067811104036e0 |

### md:number(2.498091544796509e0)

Yes.

### md:is(?G7, `mul(pow(5.0, 1), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`)

| ?G7 |
| --- |
| 5.0e0 |

### md:eval(`mul(pow(5.0, 1), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`, ?X73)

| ?X73 |
| --- |
| 5.0e0 |

### md:eval\_args(\[`pow(5.0, 1)`, md:native(`exp(sub(0, mul(0, 2.498091544796509)))`, \[0, 2.498091544796509e0\])\], ?Y73)

| ?Y73 |
| --- |
| \[5.0e0, 1.0e0\] |

### md:eval(md:native(`exp(sub(0, mul(0, 2.498091544796509)))`, \[0, 2.498091544796509e0\]), ?Z73)

| ?Z73 |
| --- |
| 1.0e0 |

### md:all\_native(\[0, 2.498091544796509e0\])

Yes.

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(1, 2.498091544796509), [1, 2.498091544796509]))`)

| ?V7 |
| --- |
| 2.498091544796509e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(1, 2.498091544796509), [1, 2.498091544796509]))`, ?A74)

| ?A74 |
| --- |
| 2.498091544796509e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(1, 2.498091544796509)`, \[1, 2.498091544796509e0\])\], ?B74)

| ?B74 |
| --- |
| \[0.0e0, 2.498091544796509e0\] |

### md:eval(md:native(`mul(1, 2.498091544796509)`, \[1, 2.498091544796509e0\]), ?C74)

| ?C74 |
| --- |
| 2.498091544796509e0 |

### md:all\_native(\[1, 2.498091544796509e0\])

Yes.

### md:apply(add, \[0.0e0, 2.498091544796509e0\], ?D74)

| ?D74 |
| --- |
| 2.498091544796509e0 |

### md:floats(\[0.0e0, 2.498091544796509e0\], \[?E74, ?F74\])

| ?E74 | ?F74 |
| --- | --- |
| 0.0e0 | 2.498091544796509e0 |

### md:floats(\[2.498091544796509e0\], \[?G74\])

| ?G74 |
| --- |
| 2.498091544796509e0 |

### md:is(?M8, md:native(`mul(5.0, cos(2.498091544796509))`, \[5.0e0, 2.498091544796509e0\]))

| ?M8 |
| --- |
| -4.0e0 |

### md:eval(md:native(`mul(5.0, cos(2.498091544796509))`, \[5.0e0, 2.498091544796509e0\]), ?H74)

| ?H74 |
| --- |
| -4.0e0 |

### md:all\_native(\[5.0e0, 2.498091544796509e0\])

Yes.

### md:is(?O8, md:native(`mul(5.0, sin(2.498091544796509))`, \[5.0e0, 2.498091544796509e0\]))

| ?O8 |
| --- |
| 3.0e0 |

### md:eval(md:native(`mul(5.0, sin(2.498091544796509))`, \[5.0e0, 2.498091544796509e0\]), ?I74)

| ?I74 |
| --- |
| 3.0e0 |

### md:is(?G7, `mul(pow(5.0, 2), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`)

| ?G7 |
| --- |
| 25.0e0 |

### md:eval(`mul(pow(5.0, 2), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`, ?J74)

| ?J74 |
| --- |
| 25.0e0 |

### md:eval\_args(\[`pow(5.0, 2)`, md:native(`exp(sub(0, mul(0, 2.498091544796509)))`, \[0, 2.498091544796509e0\])\], ?K74)

| ?K74 |
| --- |
| \[25.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(2, 2.498091544796509), [2, 2.498091544796509]))`)

| ?V7 |
| --- |
| 4.996183089593018e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(2, 2.498091544796509), [2, 2.498091544796509]))`, ?L74)

| ?L74 |
| --- |
| 4.996183089593018e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(2, 2.498091544796509)`, \[2, 2.498091544796509e0\])\], ?M74)

| ?M74 |
| --- |
| \[0.0e0, 4.996183089593018e0\] |

### md:eval(md:native(`mul(2, 2.498091544796509)`, \[2, 2.498091544796509e0\]), ?N74)

| ?N74 |
| --- |
| 4.996183089593018e0 |

### md:all\_native(\[2, 2.498091544796509e0\])

Yes.

### md:apply(add, \[0.0e0, 4.996183089593018e0\], ?O74)

| ?O74 |
| --- |
| 4.996183089593018e0 |

### md:floats(\[0.0e0, 4.996183089593018e0\], \[?P74, ?Q74\])

| ?P74 | ?Q74 |
| --- | --- |
| 0.0e0 | 4.996183089593018e0 |

### md:floats(\[4.996183089593018e0\], \[?R74\])

| ?R74 |
| --- |
| 4.996183089593018e0 |

### md:is(?M8, md:native(`mul(25.0, cos(4.996183089593018))`, \[25.0e0, 4.996183089593018e0\]))

| ?M8 |
| --- |
| 7.000000000000001e0 |

### md:eval(md:native(`mul(25.0, cos(4.996183089593018))`, \[25.0e0, 4.996183089593018e0\]), ?S74)

| ?S74 |
| --- |
| 7.000000000000001e0 |

### md:all\_native(\[25.0e0, 4.996183089593018e0\])

Yes.

### md:is(?O8, md:native(`mul(25.0, sin(4.996183089593018))`, \[25.0e0, 4.996183089593018e0\]))

| ?O8 |
| --- |
| -24.0e0 |

### md:eval(md:native(`mul(25.0, sin(4.996183089593018))`, \[25.0e0, 4.996183089593018e0\]), ?T74)

| ?T74 |
| --- |
| -24.0e0 |

### md:is(?G7, `mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(1, 2.498091544796509))), [1, 2.498091544796509]))`)

| ?G7 |
| --- |
| 0.08224180374683455e0 |

### md:eval(`mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(1, 2.498091544796509))), [1, 2.498091544796509]))`, ?U74)

| ?U74 |
| --- |
| 0.08224180374683455e0 |

### md:eval\_args(\[`pow(5.0, 0)`, md:native(`exp(sub(0, mul(1, 2.498091544796509)))`, \[1, 2.498091544796509e0\])\], ?V74)

| ?V74 |
| --- |
| \[1.0e0, 0.08224180374683455e0\] |

### md:eval(md:native(`exp(sub(0, mul(1, 2.498091544796509)))`, \[1, 2.498091544796509e0\]), ?W74)

| ?W74 |
| --- |
| 0.08224180374683455e0 |

### md:apply(mul, \[1.0e0, 0.08224180374683455e0\], ?X74)

| ?X74 |
| --- |
| 0.08224180374683455e0 |

### md:floats(\[1.0e0, 0.08224180374683455e0\], \[?Y74, ?Z74\])

| ?Y74 | ?Z74 |
| --- | --- |
| 1.0e0 | 0.08224180374683455e0 |

### md:floats(\[0.08224180374683455e0\], \[?A75\])

| ?A75 |
| --- |
| 0.08224180374683455e0 |

### md:is(?V7, `add(mul(1, log(5.0)), struct('md:native', mul(0, 2.498091544796509), [0, 2.498091544796509]))`)

| ?V7 |
| --- |
| 1.6094379124341003e0 |

### md:eval(`add(mul(1, log(5.0)), struct('md:native', mul(0, 2.498091544796509), [0, 2.498091544796509]))`, ?B75)

| ?B75 |
| --- |
| 1.6094379124341003e0 |

### md:eval\_args(\[`mul(1, log(5.0))`, md:native(`mul(0, 2.498091544796509)`, \[0, 2.498091544796509e0\])\], ?C75)

| ?C75 |
| --- |
| \[1.6094379124341003e0, 0.0e0\] |

### md:eval(md:native(`mul(0, 2.498091544796509)`, \[0, 2.498091544796509e0\]), ?D75)

| ?D75 |
| --- |
| 0.0e0 |

### md:is(?M8, md:native(`mul(0.08224180374683455, cos(1.6094379124341003))`, \[0.08224180374683455e0, 1.6094379124341003e0\]))

| ?M8 |
| --- |
| -0.0031771628896603227e0 |

### md:eval(md:native(`mul(0.08224180374683455, cos(1.6094379124341003))`, \[0.08224180374683455e0, 1.6094379124341003e0\]), ?E75)

| ?E75 |
| --- |
| -0.0031771628896603227e0 |

### md:all\_native(\[0.08224180374683455e0, 1.6094379124341003e0\])

Yes.

### md:is(?O8, md:native(`mul(0.08224180374683455, sin(1.6094379124341003))`, \[0.08224180374683455e0, 1.6094379124341003e0\]))

| ?O8 |
| --- |
| 0.08218041080151288e0 |

### md:eval(md:native(`mul(0.08224180374683455, sin(1.6094379124341003))`, \[0.08224180374683455e0, 1.6094379124341003e0\]), ?F75)

| ?F75 |
| --- |
| 0.08218041080151288e0 |

### md:is(?G7, `mul(pow(5.0, -1), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`)

| ?G7 |
| --- |
| 0.2e0 |

### md:eval(`mul(pow(5.0, -1), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`, ?G75)

| ?G75 |
| --- |
| 0.2e0 |

### md:eval\_args(\[`pow(5.0, -1)`, md:native(`exp(sub(0, mul(0, 2.498091544796509)))`, \[0, 2.498091544796509e0\])\], ?H75)

| ?H75 |
| --- |
| \[0.2e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(-1, 2.498091544796509), [-1, 2.498091544796509]))`)

| ?V7 |
| --- |
| -2.498091544796509e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(-1, 2.498091544796509), [-1, 2.498091544796509]))`, ?I75)

| ?I75 |
| --- |
| -2.498091544796509e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(-1, 2.498091544796509)`, \[-1, 2.498091544796509e0\])\], ?J75)

| ?J75 |
| --- |
| \[0.0e0, -2.498091544796509e0\] |

### md:eval(md:native(`mul(-1, 2.498091544796509)`, \[-1, 2.498091544796509e0\]), ?K75)

| ?K75 |
| --- |
| -2.498091544796509e0 |

### md:all\_native(\[-1, 2.498091544796509e0\])

Yes.

### md:apply(add, \[0.0e0, -2.498091544796509e0\], ?L75)

| ?L75 |
| --- |
| -2.498091544796509e0 |

### md:floats(\[0.0e0, -2.498091544796509e0\], \[?M75, ?N75\])

| ?M75 | ?N75 |
| --- | --- |
| 0.0e0 | -2.498091544796509e0 |

### md:floats(\[-2.498091544796509e0\], \[?O75\])

| ?O75 |
| --- |
| -2.498091544796509e0 |

### md:is(?M8, md:native(`mul(0.2, cos(-2.498091544796509))`, \[0.2e0, -2.498091544796509e0\]))

| ?M8 |
| --- |
| -0.16000000000000003e0 |

### md:eval(md:native(`mul(0.2, cos(-2.498091544796509))`, \[0.2e0, -2.498091544796509e0\]), ?P75)

| ?P75 |
| --- |
| -0.16000000000000003e0 |

### md:all\_native(\[0.2e0, -2.498091544796509e0\])

Yes.

### md:is(?O8, md:native(`mul(0.2, sin(-2.498091544796509))`, \[0.2e0, -2.498091544796509e0\]))

| ?O8 |
| --- |
| -0.12e0 |

### md:eval(md:native(`mul(0.2, sin(-2.498091544796509))`, \[0.2e0, -2.498091544796509e0\]), ?Q75)

| ?Q75 |
| --- |
| -0.12e0 |

### md:is(?G7, `mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(-1, 2.498091544796509))), [-1, 2.498091544796509]))`)

| ?G7 |
| --- |
| 12.159266388153476e0 |

### md:eval(`mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(-1, 2.498091544796509))), [-1, 2.498091544796509]))`, ?R75)

| ?R75 |
| --- |
| 12.159266388153476e0 |

### md:eval\_args(\[`pow(5.0, 0)`, md:native(`exp(sub(0, mul(-1, 2.498091544796509)))`, \[-1, 2.498091544796509e0\])\], ?S75)

| ?S75 |
| --- |
| \[1.0e0, 12.159266388153476e0\] |

### md:eval(md:native(`exp(sub(0, mul(-1, 2.498091544796509)))`, \[-1, 2.498091544796509e0\]), ?T75)

| ?T75 |
| --- |
| 12.159266388153476e0 |

### md:apply(mul, \[1.0e0, 12.159266388153476e0\], ?U75)

| ?U75 |
| --- |
| 12.159266388153476e0 |

### md:floats(\[1.0e0, 12.159266388153476e0\], \[?V75, ?W75\])

| ?V75 | ?W75 |
| --- | --- |
| 1.0e0 | 12.159266388153476e0 |

### md:floats(\[12.159266388153476e0\], \[?X75\])

| ?X75 |
| --- |
| 12.159266388153476e0 |

### md:is(?V7, `add(mul(-1, log(5.0)), struct('md:native', mul(0, 2.498091544796509), [0, 2.498091544796509]))`)

| ?V7 |
| --- |
| -1.6094379124341003e0 |

### md:eval(`add(mul(-1, log(5.0)), struct('md:native', mul(0, 2.498091544796509), [0, 2.498091544796509]))`, ?Y75)

| ?Y75 |
| --- |
| -1.6094379124341003e0 |

### md:eval\_args(\[`mul(-1, log(5.0))`, md:native(`mul(0, 2.498091544796509)`, \[0, 2.498091544796509e0\])\], ?Z75)

| ?Z75 |
| --- |
| \[-1.6094379124341003e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(12.159266388153476, cos(-1.6094379124341003))`, \[12.159266388153476e0, -1.6094379124341003e0\]))

| ?M8 |
| --- |
| -0.4697364135258556e0 |

### md:eval(md:native(`mul(12.159266388153476, cos(-1.6094379124341003))`, \[12.159266388153476e0, -1.6094379124341003e0\]), ?A76)

| ?A76 |
| --- |
| -0.4697364135258556e0 |

### md:all\_native(\[12.159266388153476e0, -1.6094379124341003e0\])

Yes.

### md:is(?O8, md:native(`mul(12.159266388153476, sin(-1.6094379124341003))`, \[12.159266388153476e0, -1.6094379124341003e0\]))

| ?O8 |
| --- |
| -12.150189578763236e0 |

### md:eval(md:native(`mul(12.159266388153476, sin(-1.6094379124341003))`, \[12.159266388153476e0, -1.6094379124341003e0\]), ?B76)

| ?B76 |
| --- |
| -12.150189578763236e0 |

### md:is(?G7, `mul(pow(5.0, 2), struct('md:native', exp(sub(0, mul(1, 2.498091544796509))), [1, 2.498091544796509]))`)

| ?G7 |
| --- |
| 2.056045093670864e0 |

### md:eval(`mul(pow(5.0, 2), struct('md:native', exp(sub(0, mul(1, 2.498091544796509))), [1, 2.498091544796509]))`, ?C76)

| ?C76 |
| --- |
| 2.056045093670864e0 |

### md:eval\_args(\[`pow(5.0, 2)`, md:native(`exp(sub(0, mul(1, 2.498091544796509)))`, \[1, 2.498091544796509e0\])\], ?D76)

| ?D76 |
| --- |
| \[25.0e0, 0.08224180374683455e0\] |

### md:apply(mul, \[25.0e0, 0.08224180374683455e0\], ?E76)

| ?E76 |
| --- |
| 2.056045093670864e0 |

### md:floats(\[25.0e0, 0.08224180374683455e0\], \[?F76, ?G76\])

| ?F76 | ?G76 |
| --- | --- |
| 25.0e0 | 0.08224180374683455e0 |

### md:is(?V7, `add(mul(1, log(5.0)), struct('md:native', mul(2, 2.498091544796509), [2, 2.498091544796509]))`)

| ?V7 |
| --- |
| 6.605621002027118e0 |

### md:eval(`add(mul(1, log(5.0)), struct('md:native', mul(2, 2.498091544796509), [2, 2.498091544796509]))`, ?H76)

| ?H76 |
| --- |
| 6.605621002027118e0 |

### md:eval\_args(\[`mul(1, log(5.0))`, md:native(`mul(2, 2.498091544796509)`, \[2, 2.498091544796509e0\])\], ?I76)

| ?I76 |
| --- |
| \[1.6094379124341003e0, 4.996183089593018e0\] |

### md:apply(add, \[1.6094379124341003e0, 4.996183089593018e0\], ?J76)

| ?J76 |
| --- |
| 6.605621002027118e0 |

### md:floats(\[1.6094379124341003e0, 4.996183089593018e0\], \[?K76, ?L76\])

| ?K76 | ?L76 |
| --- | --- |
| 1.6094379124341003e0 | 4.996183089593018e0 |

### md:is(?M8, md:native(`mul(2.056045093670864, cos(6.605621002027118))`, \[2.056045093670864e0, 6.605621002027118e0\]))

| ?M8 |
| --- |
| 1.950089719008687e0 |

### md:eval(md:native(`mul(2.056045093670864, cos(6.605621002027118))`, \[2.056045093670864e0, 6.605621002027118e0\]), ?M76)

| ?M76 |
| --- |
| 1.950089719008687e0 |

### md:all\_native(\[2.056045093670864e0, 6.605621002027118e0\])

Yes.

### md:is(?O8, md:native(`mul(2.056045093670864, sin(6.605621002027118))`, \[2.056045093670864e0, 6.605621002027118e0\]))

| ?O8 |
| --- |
| 0.6515147849624384e0 |

### md:eval(md:native(`mul(2.056045093670864, sin(6.605621002027118))`, \[2.056045093670864e0, 6.605621002027118e0\]), ?N76)

| ?N76 |
| --- |
| 0.6515147849624384e0 |

### md:is(?G7, `mul(pow(5.0, -2), struct('md:native', exp(sub(0, mul(-1, 2.498091544796509))), [-1, 2.498091544796509]))`)

| ?G7 |
| --- |
| 0.48637065552613906e0 |

### md:eval(`mul(pow(5.0, -2), struct('md:native', exp(sub(0, mul(-1, 2.498091544796509))), [-1, 2.498091544796509]))`, ?O76)

| ?O76 |
| --- |
| 0.48637065552613906e0 |

### md:eval\_args(\[`pow(5.0, -2)`, md:native(`exp(sub(0, mul(-1, 2.498091544796509)))`, \[-1, 2.498091544796509e0\])\], ?P76)

| ?P76 |
| --- |
| \[0.04e0, 12.159266388153476e0\] |

### md:apply(mul, \[0.04e0, 12.159266388153476e0\], ?Q76)

| ?Q76 |
| --- |
| 0.48637065552613906e0 |

### md:floats(\[0.04e0, 12.159266388153476e0\], \[?R76, ?S76\])

| ?R76 | ?S76 |
| --- | --- |
| 0.04e0 | 12.159266388153476e0 |

### md:is(?V7, `add(mul(-1, log(5.0)), struct('md:native', mul(-2, 2.498091544796509), [-2, 2.498091544796509]))`)

| ?V7 |
| --- |
| -6.605621002027118e0 |

### md:eval(`add(mul(-1, log(5.0)), struct('md:native', mul(-2, 2.498091544796509), [-2, 2.498091544796509]))`, ?T76)

| ?T76 |
| --- |
| -6.605621002027118e0 |

### md:eval\_args(\[`mul(-1, log(5.0))`, md:native(`mul(-2, 2.498091544796509)`, \[-2, 2.498091544796509e0\])\], ?U76)

| ?U76 |
| --- |
| \[-1.6094379124341003e0, -4.996183089593018e0\] |

### md:eval(md:native(`mul(-2, 2.498091544796509)`, \[-2, 2.498091544796509e0\]), ?V76)

| ?V76 |
| --- |
| -4.996183089593018e0 |

### md:all\_native(\[-2, 2.498091544796509e0\])

Yes.

### md:apply(add, \[-1.6094379124341003e0, -4.996183089593018e0\], ?W76)

| ?W76 |
| --- |
| -6.605621002027118e0 |

### md:floats(\[-1.6094379124341003e0, -4.996183089593018e0\], \[?X76, ?Y76\])

| ?X76 | ?Y76 |
| --- | --- |
| -1.6094379124341003e0 | -4.996183089593018e0 |

### md:floats(\[-4.996183089593018e0\], \[?Z76\])

| ?Z76 |
| --- |
| -4.996183089593018e0 |

### md:is(?M8, md:native(`mul(0.48637065552613906, cos(-6.605621002027118))`, \[0.48637065552613906e0, -6.605621002027118e0\]))

| ?M8 |
| --- |
| 0.4613062319930187e0 |

### md:eval(md:native(`mul(0.48637065552613906, cos(-6.605621002027118))`, \[0.48637065552613906e0, -6.605621002027118e0\]), ?A77)

| ?A77 |
| --- |
| 0.4613062319930187e0 |

### md:all\_native(\[0.48637065552613906e0, -6.605621002027118e0\])

Yes.

### md:is(?O8, md:native(`mul(0.48637065552613906, sin(-6.605621002027118))`, \[0.48637065552613906e0, -6.605621002027118e0\]))

| ?O8 |
| --- |
| -0.1541200015615412e0 |

### md:eval(md:native(`mul(0.48637065552613906, sin(-6.605621002027118))`, \[0.48637065552613906e0, -6.605621002027118e0\]), ?B77)

| ?B77 |
| --- |
| -0.1541200015615412e0 |

### md:is(?G7, `mul(pow(5.0, 3), struct('md:native', exp(sub(0, mul(4, 2.498091544796509))), [4, 2.498091544796509]))`)

| ?G7 |
| --- |
| 0.005718478863658287e0 |

### md:eval(`mul(pow(5.0, 3), struct('md:native', exp(sub(0, mul(4, 2.498091544796509))), [4, 2.498091544796509]))`, ?C77)

| ?C77 |
| --- |
| 0.005718478863658287e0 |

### md:eval\_args(\[`pow(5.0, 3)`, md:native(`exp(sub(0, mul(4, 2.498091544796509)))`, \[4, 2.498091544796509e0\])\], ?D77)

| ?D77 |
| --- |
| \[125.0e0, 4.57478309092663e-05\] |

### md:eval(md:native(`exp(sub(0, mul(4, 2.498091544796509)))`, \[4, 2.498091544796509e0\]), ?E77)

| ?E77 |
| --- |
| 4.57478309092663e-05 |

### md:all\_native(\[4, 2.498091544796509e0\])

Yes.

### md:apply(mul, \[125.0e0, 4.57478309092663e-05\], ?F77)

| ?F77 |
| --- |
| 0.005718478863658287e0 |

### md:floats(\[125.0e0, 4.57478309092663e-05\], \[?G77, ?H77\])

| ?G77 | ?H77 |
| --- | --- |
| 125.0e0 | 4.57478309092663e-05 |

### md:floats(\[4.57478309092663e-05\], \[?I77\])

| ?I77 |
| --- |
| 4.57478309092663e-05 |

### md:is(?V7, `add(mul(4, log(5.0)), struct('md:native', mul(3, 2.498091544796509), [3, 2.498091544796509]))`)

| ?V7 |
| --- |
| 13.932026284125929e0 |

### md:eval(`add(mul(4, log(5.0)), struct('md:native', mul(3, 2.498091544796509), [3, 2.498091544796509]))`, ?J77)

| ?J77 |
| --- |
| 13.932026284125929e0 |

### md:eval\_args(\[`mul(4, log(5.0))`, md:native(`mul(3, 2.498091544796509)`, \[3, 2.498091544796509e0\])\], ?K77)

| ?K77 |
| --- |
| \[6.437751649736401e0, 7.494274634389527e0\] |

### md:eval(md:native(`mul(3, 2.498091544796509)`, \[3, 2.498091544796509e0\]), ?L77)

| ?L77 |
| --- |
| 7.494274634389527e0 |

### md:all\_native(\[3, 2.498091544796509e0\])

Yes.

### md:apply(add, \[6.437751649736401e0, 7.494274634389527e0\], ?M77)

| ?M77 |
| --- |
| 13.932026284125929e0 |

### md:floats(\[6.437751649736401e0, 7.494274634389527e0\], \[?N77, ?O77\])

| ?N77 | ?O77 |
| --- | --- |
| 6.437751649736401e0 | 7.494274634389527e0 |

### md:floats(\[7.494274634389527e0\], \[?P77\])

| ?P77 |
| --- |
| 7.494274634389527e0 |

### md:is(?M8, md:native(`mul(0.005718478863658287, cos(13.932026284125929))`, \[0.005718478863658287e0, 13.932026284125929e0\]))

| ?M8 |
| --- |
| 0.0011648819917982726e0 |

### md:eval(md:native(`mul(0.005718478863658287, cos(13.932026284125929))`, \[0.005718478863658287e0, 13.932026284125929e0\]), ?Q77)

| ?Q77 |
| --- |
| 0.0011648819917982726e0 |

### md:all\_native(\[0.005718478863658287e0, 13.932026284125929e0\])

Yes.

### md:is(?O8, md:native(`mul(0.005718478863658287, sin(13.932026284125929))`, \[0.005718478863658287e0, 13.932026284125929e0\]))

| ?O8 |
| --- |
| 0.005598575752750932e0 |

### md:eval(md:native(`mul(0.005718478863658287, sin(13.932026284125929))`, \[0.005718478863658287e0, 13.932026284125929e0\]), ?R77)

| ?R77 |
| --- |
| 0.005598575752750932e0 |

### md:is(?G7, `mul(pow(5.0, -4), struct('md:native', exp(sub(0, mul(3, 2.498091544796509))), [3, 2.498091544796509]))`)

| ?G7 |
| --- |
| 8.900161003295526e-07 |

### md:eval(`mul(pow(5.0, -4), struct('md:native', exp(sub(0, mul(3, 2.498091544796509))), [3, 2.498091544796509]))`, ?S77)

| ?S77 |
| --- |
| 8.900161003295526e-07 |

### md:eval\_args(\[`pow(5.0, -4)`, md:native(`exp(sub(0, mul(3, 2.498091544796509)))`, \[3, 2.498091544796509e0\])\], ?T77)

| ?T77 |
| --- |
| \[0.0016e0, 0.0005562600627059703e0\] |

### md:eval(md:native(`exp(sub(0, mul(3, 2.498091544796509)))`, \[3, 2.498091544796509e0\]), ?U77)

| ?U77 |
| --- |
| 0.0005562600627059703e0 |

### md:apply(mul, \[0.0016e0, 0.0005562600627059703e0\], ?V77)

| ?V77 |
| --- |
| 8.900161003295526e-07 |

### md:floats(\[0.0016e0, 0.0005562600627059703e0\], \[?W77, ?X77\])

| ?W77 | ?X77 |
| --- | --- |
| 0.0016e0 | 0.0005562600627059703e0 |

### md:floats(\[0.0005562600627059703e0\], \[?Y77\])

| ?Y77 |
| --- |
| 0.0005562600627059703e0 |

### md:is(?V7, `add(mul(3, log(5.0)), struct('md:native', mul(-4, 2.498091544796509), [-4, 2.498091544796509]))`)

| ?V7 |
| --- |
| -5.164052441883735e0 |

### md:eval(`add(mul(3, log(5.0)), struct('md:native', mul(-4, 2.498091544796509), [-4, 2.498091544796509]))`, ?Z77)

| ?Z77 |
| --- |
| -5.164052441883735e0 |

### md:eval\_args(\[`mul(3, log(5.0))`, md:native(`mul(-4, 2.498091544796509)`, \[-4, 2.498091544796509e0\])\], ?A78)

| ?A78 |
| --- |
| \[4.828313737302301e0, -9.992366179186035e0\] |

### md:eval(md:native(`mul(-4, 2.498091544796509)`, \[-4, 2.498091544796509e0\]), ?B78)

| ?B78 |
| --- |
| -9.992366179186035e0 |

### md:all\_native(\[-4, 2.498091544796509e0\])

Yes.

### md:apply(add, \[4.828313737302301e0, -9.992366179186035e0\], ?C78)

| ?C78 |
| --- |
| -5.164052441883735e0 |

### md:floats(\[4.828313737302301e0, -9.992366179186035e0\], \[?D78, ?E78\])

| ?D78 | ?E78 |
| --- | --- |
| 4.828313737302301e0 | -9.992366179186035e0 |

### md:floats(\[-9.992366179186035e0\], \[?F78\])

| ?F78 |
| --- |
| -9.992366179186035e0 |

### md:is(?M8, md:native(`mul(8.900161003295526e-07, cos(-5.164052441883735))`, \[8.900161003295526e-07, -5.164052441883735e0\]))

| ?M8 |
| --- |
| 3.884589109264912e-07 |

### md:eval(md:native(`mul(8.900161003295526e-07, cos(-5.164052441883735))`, \[8.900161003295526e-07, -5.164052441883735e0\]), ?G78)

| ?G78 |
| --- |
| 3.884589109264912e-07 |

### md:all\_native(\[8.900161003295526e-07, -5.164052441883735e0\])

Yes.

### md:is(?O8, md:native(`mul(8.900161003295526e-07, sin(-5.164052441883735))`, \[8.900161003295526e-07, -5.164052441883735e0\]))

| ?O8 |
| --- |
| 8.00767340347762e-07 |

### md:eval(md:native(`mul(8.900161003295526e-07, sin(-5.164052441883735))`, \[8.900161003295526e-07, -5.164052441883735e0\]), ?H78)

| ?H78 |
| --- |
| 8.00767340347762e-07 |

### md:is(?G7, `mul(pow(5.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`)

| ?G7 |
| --- |
| 2.23606797749979e0 |

### md:eval(`mul(pow(5.0, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`, ?I78)

| ?I78 |
| --- |
| 2.23606797749979e0 |

### md:eval\_args(\[`pow(5.0, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, 2.498091544796509)))`, \[0, 2.498091544796509e0\])\], ?J78)

| ?J78 |
| --- |
| \[2.23606797749979e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(decimal(5, 1), 2.498091544796509), [decimal(5, 1), 2.498091544796509]))`)

| ?V7 |
| --- |
| 1.2490457723982544e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(decimal(5, 1), 2.498091544796509), [decimal(5, 1), 2.498091544796509]))`, ?K78)

| ?K78 |
| --- |
| 1.2490457723982544e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(decimal(5, 1), 2.498091544796509)`, \[0.5, 2.498091544796509e0\])\], ?L78)

| ?L78 |
| --- |
| \[0.0e0, 1.2490457723982544e0\] |

### md:eval(md:native(`mul(decimal(5, 1), 2.498091544796509)`, \[0.5, 2.498091544796509e0\]), ?M78)

| ?M78 |
| --- |
| 1.2490457723982544e0 |

### md:all\_native(\[0.5, 2.498091544796509e0\])

No.

### md:eval(`mul(decimal(5, 1), 2.498091544796509)`, ?N78)

| ?N78 |
| --- |
| 1.2490457723982544e0 |

### md:eval\_args(\[0.5, 2.498091544796509e0\], ?O78)

| ?O78 |
| --- |
| \[0.5, 2.498091544796509e0\] |

### md:apply(mul, \[0.5, 2.498091544796509e0\], ?P78)

| ?P78 |
| --- |
| 1.2490457723982544e0 |

### md:floats(\[0.5, 2.498091544796509e0\], \[?Q78, ?R78\])

| ?Q78 | ?R78 |
| --- | --- |
| 0.5e0 | 2.498091544796509e0 |

### md:apply(add, \[0.0e0, 1.2490457723982544e0\], ?S78)

| ?S78 |
| --- |
| 1.2490457723982544e0 |

### md:floats(\[0.0e0, 1.2490457723982544e0\], \[?T78, ?U78\])

| ?T78 | ?U78 |
| --- | --- |
| 0.0e0 | 1.2490457723982544e0 |

### md:floats(\[1.2490457723982544e0\], \[?V78\])

| ?V78 |
| --- |
| 1.2490457723982544e0 |

### md:is(?M8, md:native(`mul(2.23606797749979, cos(1.2490457723982544))`, \[2.23606797749979e0, 1.2490457723982544e0\]))

| ?M8 |
| --- |
| 0.7071067811865476e0 |

### md:eval(md:native(`mul(2.23606797749979, cos(1.2490457723982544))`, \[2.23606797749979e0, 1.2490457723982544e0\]), ?W78)

| ?W78 |
| --- |
| 0.7071067811865476e0 |

### md:all\_native(\[2.23606797749979e0, 1.2490457723982544e0\])

Yes.

### md:is(?O8, md:native(`mul(2.23606797749979, sin(1.2490457723982544))`, \[2.23606797749979e0, 1.2490457723982544e0\]))

| ?O8 |
| --- |
| 2.1213203435596424e0 |

### md:eval(md:native(`mul(2.23606797749979, sin(1.2490457723982544))`, \[2.23606797749979e0, 1.2490457723982544e0\]), ?X78)

| ?X78 |
| --- |
| 2.1213203435596424e0 |

### md:is(?G7, `mul(pow(5.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`)

| ?G7 |
| --- |
| 79.43235916621322e0 |

### md:eval(`mul(pow(5.0, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`, ?Y78)

| ?Y78 |
| --- |
| 79.43235916621322e0 |

### md:eval\_args(\[`pow(5.0, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, 2.498091544796509)))`, \[0, 2.498091544796509e0\])\], ?Z78)

| ?Z78 |
| --- |
| \[79.43235916621322e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(decimal(2718281828459045, 15), 2.498091544796509), [decimal(2718281828459045, 15), 2.498091544796509]))`)

| ?V7 |
| --- |
| 6.790516852047535e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(decimal(2718281828459045, 15), 2.498091544796509), [decimal(2718281828459045, 15), 2.498091544796509]))`, ?A79)

| ?A79 |
| --- |
| 6.790516852047535e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(decimal(2718281828459045, 15), 2.498091544796509)`, \[2.718281828459045, 2.498091544796509e0\])\], ?B79)

| ?B79 |
| --- |
| \[0.0e0, 6.790516852047535e0\] |

### md:eval(md:native(`mul(decimal(2718281828459045, 15), 2.498091544796509)`, \[2.718281828459045, 2.498091544796509e0\]), ?C79)

| ?C79 |
| --- |
| 6.790516852047535e0 |

### md:all\_native(\[2.718281828459045, 2.498091544796509e0\])

No.

### md:eval(`mul(decimal(2718281828459045, 15), 2.498091544796509)`, ?D79)

| ?D79 |
| --- |
| 6.790516852047535e0 |

### md:eval\_args(\[2.718281828459045, 2.498091544796509e0\], ?E79)

| ?E79 |
| --- |
| \[2.718281828459045, 2.498091544796509e0\] |

### md:apply(mul, \[2.718281828459045, 2.498091544796509e0\], ?F79)

| ?F79 |
| --- |
| 6.790516852047535e0 |

### md:floats(\[2.718281828459045, 2.498091544796509e0\], \[?G79, ?H79\])

| ?G79 | ?H79 |
| --- | --- |
| 2.718281828459045e0 | 2.498091544796509e0 |

### md:apply(add, \[0.0e0, 6.790516852047535e0\], ?I79)

| ?I79 |
| --- |
| 6.790516852047535e0 |

### md:floats(\[0.0e0, 6.790516852047535e0\], \[?J79, ?K79\])

| ?J79 | ?K79 |
| --- | --- |
| 0.0e0 | 6.790516852047535e0 |

### md:floats(\[6.790516852047535e0\], \[?L79\])

| ?L79 |
| --- |
| 6.790516852047535e0 |

### md:is(?M8, md:native(`mul(79.43235916621322, cos(6.790516852047535))`, \[79.43235916621322e0, 6.790516852047535e0\]))

| ?M8 |
| --- |
| 69.42738312492732e0 |

### md:eval(md:native(`mul(79.43235916621322, cos(6.790516852047535))`, \[79.43235916621322e0, 6.790516852047535e0\]), ?M79)

| ?M79 |
| --- |
| 69.42738312492732e0 |

### md:all\_native(\[79.43235916621322e0, 6.790516852047535e0\])

Yes.

### md:is(?O8, md:native(`mul(79.43235916621322, sin(6.790516852047535))`, \[79.43235916621322e0, 6.790516852047535e0\]))

| ?O8 |
| --- |
| 38.591944174074136e0 |

### md:eval(md:native(`mul(79.43235916621322, sin(6.790516852047535))`, \[79.43235916621322e0, 6.790516852047535e0\]), ?N79)

| ?N79 |
| --- |
| 38.591944174074136e0 |

### md:is(?G7, `mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 2.498091544796509))), [decimal(3141592653589793, 15), 2.498091544796509]))`)

| ?G7 |
| --- |
| 0.00039053770207894266e0 |

### md:eval(`mul(pow(5.0, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 2.498091544796509))), [decimal(3141592653589793, 15), 2.498091544796509]))`, ?O79)

| ?O79 |
| --- |
| 0.00039053770207894266e0 |

### md:eval\_args(\[`pow(5.0, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 2.498091544796509)))`, \[3.141592653589793, 2.498091544796509e0\])\], ?P79)

| ?P79 |
| --- |
| \[1.0e0, 0.00039053770207894266e0\] |

### md:eval(md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 2.498091544796509)))`, \[3.141592653589793, 2.498091544796509e0\]), ?Q79)

| ?Q79 |
| --- |
| 0.00039053770207894266e0 |

### md:all\_native(\[3.141592653589793, 2.498091544796509e0\])

No.

### md:eval(`exp(sub(0, mul(decimal(3141592653589793, 15), 2.498091544796509)))`, ?R79)

| ?R79 |
| --- |
| 0.00039053770207894266e0 |

### md:eval\_args(\[`sub(0, mul(decimal(3141592653589793, 15), 2.498091544796509))`\], ?S79)

| ?S79 |
| --- |
| \[-7.84798604512749e0\] |

### md:eval(`sub(0, mul(decimal(3141592653589793, 15), 2.498091544796509))`, ?T79)

| ?T79 |
| --- |
| -7.84798604512749e0 |

### md:eval\_args(\[0, `mul(decimal(3141592653589793, 15), 2.498091544796509)`\], ?U79)

| ?U79 |
| --- |
| \[0, 7.84798604512749e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), 2.498091544796509)`, ?V79)

| ?V79 |
| --- |
| 7.84798604512749e0 |

### md:eval\_args(\[3.141592653589793, 2.498091544796509e0\], ?W79)

| ?W79 |
| --- |
| \[3.141592653589793, 2.498091544796509e0\] |

### md:apply(mul, \[3.141592653589793, 2.498091544796509e0\], ?X79)

| ?X79 |
| --- |
| 7.84798604512749e0 |

### md:floats(\[3.141592653589793, 2.498091544796509e0\], \[?Y79, ?Z79\])

| ?Y79 | ?Z79 |
| --- | --- |
| 3.141592653589793e0 | 2.498091544796509e0 |

### md:apply(sub, \[0, 7.84798604512749e0\], ?A80)

| ?A80 |
| --- |
| -7.84798604512749e0 |

### md:floats(\[0, 7.84798604512749e0\], \[?B80, ?C80\])

| ?B80 | ?C80 |
| --- | --- |
| 0.0e0 | 7.84798604512749e0 |

### md:floats(\[7.84798604512749e0\], \[?D80\])

| ?D80 |
| --- |
| 7.84798604512749e0 |

### md:apply(exp, \[-7.84798604512749e0\], ?E80)

| ?E80 |
| --- |
| 0.00039053770207894266e0 |

### md:floats(\[-7.84798604512749e0\], \[?F80\])

| ?F80 |
| --- |
| -7.84798604512749e0 |

### md:apply(mul, \[1.0e0, 0.00039053770207894266e0\], ?G80)

| ?G80 |
| --- |
| 0.00039053770207894266e0 |

### md:floats(\[1.0e0, 0.00039053770207894266e0\], \[?H80, ?I80\])

| ?H80 | ?I80 |
| --- | --- |
| 1.0e0 | 0.00039053770207894266e0 |

### md:floats(\[0.00039053770207894266e0\], \[?J80\])

| ?J80 |
| --- |
| 0.00039053770207894266e0 |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(5.0)), struct('md:native', mul(0, 2.498091544796509), [0, 2.498091544796509]))`)

| ?V7 |
| --- |
| 5.056198322111862e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(5.0)), struct('md:native', mul(0, 2.498091544796509), [0, 2.498091544796509]))`, ?K80)

| ?K80 |
| --- |
| 5.056198322111862e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(5.0))`, md:native(`mul(0, 2.498091544796509)`, \[0, 2.498091544796509e0\])\], ?L80)

| ?L80 |
| --- |
| \[5.056198322111862e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(0.00039053770207894266, cos(5.056198322111862))`, \[0.00039053770207894266e0, 5.056198322111862e0\]))

| ?M8 |
| --- |
| 0.00013164086245352153e0 |

### md:eval(md:native(`mul(0.00039053770207894266, cos(5.056198322111862))`, \[0.00039053770207894266e0, 5.056198322111862e0\]), ?M80)

| ?M80 |
| --- |
| 0.00013164086245352153e0 |

### md:all\_native(\[0.00039053770207894266e0, 5.056198322111862e0\])

Yes.

### md:is(?O8, md:native(`mul(0.00039053770207894266, sin(5.056198322111862))`, \[0.00039053770207894266e0, 5.056198322111862e0\]))

| ?O8 |
| --- |
| -0.00036768244461436283e0 |

### md:eval(md:native(`mul(0.00039053770207894266, sin(5.056198322111862))`, \[0.00039053770207894266e0, 5.056198322111862e0\]), ?N80)

| ?N80 |
| --- |
| -0.00036768244461436283e0 |

### md:is(?G7, `mul(pow(5.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`)

| ?G7 |
| --- |
| 0.07981058325666701e0 |

### md:eval(`mul(pow(5.0, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 2.498091544796509))), [0, 2.498091544796509]))`, ?O80)

| ?O80 |
| --- |
| 0.07981058325666701e0 |

### md:eval\_args(\[`pow(5.0, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, 2.498091544796509)))`, \[0, 2.498091544796509e0\])\], ?P80)

| ?P80 |
| --- |
| \[0.07981058325666701e0, 1.0e0\] |

### md:is(?V7, `add(mul(0, log(5.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 2.498091544796509), [decimal(-15707963267948966, 16), 2.498091544796509]))`)

| ?V7 |
| --- |
| -3.923993022563745e0 |

### md:eval(`add(mul(0, log(5.0)), struct('md:native', mul(decimal(-15707963267948966, 16), 2.498091544796509), [decimal(-15707963267948966, 16), 2.498091544796509]))`, ?Q80)

| ?Q80 |
| --- |
| -3.923993022563745e0 |

### md:eval\_args(\[`mul(0, log(5.0))`, md:native(`mul(decimal(-15707963267948966, 16), 2.498091544796509)`, \[-1.5707963267948966, 2.498091544796509e0\])\], ?R80)

| ?R80 |
| --- |
| \[0.0e0, -3.923993022563745e0\] |

### md:eval(md:native(`mul(decimal(-15707963267948966, 16), 2.498091544796509)`, \[-1.5707963267948966, 2.498091544796509e0\]), ?S80)

| ?S80 |
| --- |
| -3.923993022563745e0 |

### md:all\_native(\[-1.5707963267948966, 2.498091544796509e0\])

No.

### md:eval(`mul(decimal(-15707963267948966, 16), 2.498091544796509)`, ?T80)

| ?T80 |
| --- |
| -3.923993022563745e0 |

### md:eval\_args(\[-1.5707963267948966, 2.498091544796509e0\], ?U80)

| ?U80 |
| --- |
| \[-1.5707963267948966, 2.498091544796509e0\] |

### md:apply(mul, \[-1.5707963267948966, 2.498091544796509e0\], ?V80)

| ?V80 |
| --- |
| -3.923993022563745e0 |

### md:floats(\[-1.5707963267948966, 2.498091544796509e0\], \[?W80, ?X80\])

| ?W80 | ?X80 |
| --- | --- |
| -1.5707963267948966e0 | 2.498091544796509e0 |

### md:apply(add, \[0.0e0, -3.923993022563745e0\], ?Y80)

| ?Y80 |
| --- |
| -3.923993022563745e0 |

### md:floats(\[0.0e0, -3.923993022563745e0\], \[?Z80, ?A81\])

| ?Z80 | ?A81 |
| --- | --- |
| 0.0e0 | -3.923993022563745e0 |

### md:floats(\[-3.923993022563745e0\], \[?B81\])

| ?B81 |
| --- |
| -3.923993022563745e0 |

### md:is(?M8, md:native(`mul(0.07981058325666701, cos(-3.923993022563745))`, \[0.07981058325666701e0, -3.923993022563745e0\]))

| ?M8 |
| --- |
| -0.05660353013864696e0 |

### md:eval(md:native(`mul(0.07981058325666701, cos(-3.923993022563745))`, \[0.07981058325666701e0, -3.923993022563745e0\]), ?C81)

| ?C81 |
| --- |
| -0.05660353013864696e0 |

### md:all\_native(\[0.07981058325666701e0, -3.923993022563745e0\])

Yes.

### md:is(?O8, md:native(`mul(0.07981058325666701, sin(-3.923993022563745))`, \[0.07981058325666701e0, -3.923993022563745e0\]))

| ?O8 |
| --- |
| 0.05626517195932722e0 |

### md:eval(md:native(`mul(0.07981058325666701, sin(-3.923993022563745))`, \[0.07981058325666701e0, -3.923993022563745e0\]), ?D81)

| ?D81 |
| --- |
| 0.05626517195932722e0 |

### md:number(0.5e0)

Yes.

### md:is(?G7, `mul(pow(0.5, 1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 0.5e0 |

### md:eval(`mul(pow(0.5, 1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?E81)

| ?E81 |
| --- |
| 0.5e0 |

### md:eval\_args(\[`pow(0.5, 1)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?F81)

| ?F81 |
| --- |
| \[0.5e0, 1.0e0\] |

### md:eval(`pow(0.5, 1)`, ?G81)

| ?G81 |
| --- |
| 0.5e0 |

### md:eval\_args(\[0.5e0, 1\], ?H81)

| ?H81 |
| --- |
| \[0.5e0, 1\] |

### md:apply(pow, \[0.5e0, 1\], ?I81)

| ?I81 |
| --- |
| 0.5e0 |

### md:floats(\[0.5e0, 1\], \[?J81, ?K81\])

| ?J81 | ?K81 |
| --- | --- |
| 0.5e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(0.5)), struct('md:native', mul(1, 0.0), [1, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(0.5)), struct('md:native', mul(1, 0.0), [1, 0.0]))`, ?L81)

| ?L81 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(0.5))`, md:native(`mul(1, 0.0)`, \[1, 0.0e0\])\], ?M81)

| ?M81 |
| --- |
| \[-0.0e0, 0.0e0\] |

### md:eval(`mul(0, log(0.5))`, ?N81)

| ?N81 |
| --- |
| -0.0e0 |

### md:eval\_args(\[0, `log(0.5)`\], ?O81)

| ?O81 |
| --- |
| \[0, -0.6931471805599453e0\] |

### md:eval(`log(0.5)`, ?P81)

| ?P81 |
| --- |
| -0.6931471805599453e0 |

### md:eval\_args(\[0.5e0\], ?Q81)

| ?Q81 |
| --- |
| \[0.5e0\] |

### md:apply(log, \[0.5e0\], ?R81)

| ?R81 |
| --- |
| -0.6931471805599453e0 |

### md:floats(\[0.5e0\], \[?S81\])

| ?S81 |
| --- |
| 0.5e0 |

### md:apply(mul, \[0, -0.6931471805599453e0\], ?T81)

| ?T81 |
| --- |
| -0.0e0 |

### md:floats(\[0, -0.6931471805599453e0\], \[?U81, ?V81\])

| ?U81 | ?V81 |
| --- | --- |
| 0.0e0 | -0.6931471805599453e0 |

### md:floats(\[-0.6931471805599453e0\], \[?W81\])

| ?W81 |
| --- |
| -0.6931471805599453e0 |

### md:is(?G7, `mul(pow(0.5, 2), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 0.25e0 |

### md:eval(`mul(pow(0.5, 2), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?X81)

| ?X81 |
| --- |
| 0.25e0 |

### md:eval\_args(\[`pow(0.5, 2)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?Y81)

| ?Y81 |
| --- |
| \[0.25e0, 1.0e0\] |

### md:eval(`pow(0.5, 2)`, ?Z81)

| ?Z81 |
| --- |
| 0.25e0 |

### md:eval\_args(\[0.5e0, 2\], ?A82)

| ?A82 |
| --- |
| \[0.5e0, 2\] |

### md:apply(pow, \[0.5e0, 2\], ?B82)

| ?B82 |
| --- |
| 0.25e0 |

### md:floats(\[0.5e0, 2\], \[?C82, ?D82\])

| ?C82 | ?D82 |
| --- | --- |
| 0.5e0 | 2.0e0 |

### md:is(?V7, `add(mul(0, log(0.5)), struct('md:native', mul(2, 0.0), [2, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(0.5)), struct('md:native', mul(2, 0.0), [2, 0.0]))`, ?E82)

| ?E82 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(0.5))`, md:native(`mul(2, 0.0)`, \[2, 0.0e0\])\], ?F82)

| ?F82 |
| --- |
| \[-0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(0.25, cos(0.0))`, \[0.25e0, 0.0e0\]))

| ?M8 |
| --- |
| 0.25e0 |

### md:eval(md:native(`mul(0.25, cos(0.0))`, \[0.25e0, 0.0e0\]), ?G82)

| ?G82 |
| --- |
| 0.25e0 |

### md:all\_native(\[0.25e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.25, sin(0.0))`, \[0.25e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(0.25, sin(0.0))`, \[0.25e0, 0.0e0\]), ?H82)

| ?H82 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(0.5, 0), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(0.5, 0), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`, ?I82)

| ?I82 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(0.5, 0)`, md:native(`exp(sub(0, mul(1, 0.0)))`, \[1, 0.0e0\])\], ?J82)

| ?J82 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(0.5, 0)`, ?K82)

| ?K82 |
| --- |
| 1.0e0 |

### md:eval\_args(\[0.5e0, 0\], ?L82)

| ?L82 |
| --- |
| \[0.5e0, 0\] |

### md:apply(pow, \[0.5e0, 0\], ?M82)

| ?M82 |
| --- |
| 1.0e0 |

### md:floats(\[0.5e0, 0\], \[?N82, ?O82\])

| ?N82 | ?O82 |
| --- | --- |
| 0.5e0 | 0.0e0 |

### md:is(?V7, `add(mul(1, log(0.5)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| -0.6931471805599453e0 |

### md:eval(`add(mul(1, log(0.5)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?P82)

| ?P82 |
| --- |
| -0.6931471805599453e0 |

### md:eval\_args(\[`mul(1, log(0.5))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?Q82)

| ?Q82 |
| --- |
| \[-0.6931471805599453e0, 0.0e0\] |

### md:eval(`mul(1, log(0.5))`, ?R82)

| ?R82 |
| --- |
| -0.6931471805599453e0 |

### md:eval\_args(\[1, `log(0.5)`\], ?S82)

| ?S82 |
| --- |
| \[1, -0.6931471805599453e0\] |

### md:apply(mul, \[1, -0.6931471805599453e0\], ?T82)

| ?T82 |
| --- |
| -0.6931471805599453e0 |

### md:floats(\[1, -0.6931471805599453e0\], \[?U82, ?V82\])

| ?U82 | ?V82 |
| --- | --- |
| 1.0e0 | -0.6931471805599453e0 |

### md:is(?G7, `mul(pow(0.5, -1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 2.0e0 |

### md:eval(`mul(pow(0.5, -1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?W82)

| ?W82 |
| --- |
| 2.0e0 |

### md:eval\_args(\[`pow(0.5, -1)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?X82)

| ?X82 |
| --- |
| \[2.0e0, 1.0e0\] |

### md:eval(`pow(0.5, -1)`, ?Y82)

| ?Y82 |
| --- |
| 2.0e0 |

### md:eval\_args(\[0.5e0, -1\], ?Z82)

| ?Z82 |
| --- |
| \[0.5e0, -1\] |

### md:apply(pow, \[0.5e0, -1\], ?A83)

| ?A83 |
| --- |
| 2.0e0 |

### md:floats(\[0.5e0, -1\], \[?B83, ?C83\])

| ?B83 | ?C83 |
| --- | --- |
| 0.5e0 | -1.0e0 |

### md:is(?V7, `add(mul(0, log(0.5)), struct('md:native', mul(-1, 0.0), [-1, 0.0]))`)

| ?V7 |
| --- |
| -0.0e0 |

### md:eval(`add(mul(0, log(0.5)), struct('md:native', mul(-1, 0.0), [-1, 0.0]))`, ?D83)

| ?D83 |
| --- |
| -0.0e0 |

### md:eval\_args(\[`mul(0, log(0.5))`, md:native(`mul(-1, 0.0)`, \[-1, 0.0e0\])\], ?E83)

| ?E83 |
| --- |
| \[-0.0e0, -0.0e0\] |

### md:is(?M8, md:native(`mul(2.0, cos(-0.0))`, \[2.0e0, -0.0e0\]))

| ?M8 |
| --- |
| 2.0e0 |

### md:eval(md:native(`mul(2.0, cos(-0.0))`, \[2.0e0, -0.0e0\]), ?F83)

| ?F83 |
| --- |
| 2.0e0 |

### md:all\_native(\[2.0e0, -0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(2.0, sin(-0.0))`, \[2.0e0, -0.0e0\]))

| ?O8 |
| --- |
| -0.0e0 |

### md:eval(md:native(`mul(2.0, sin(-0.0))`, \[2.0e0, -0.0e0\]), ?G83)

| ?G83 |
| --- |
| -0.0e0 |

### md:is(?G7, `mul(pow(0.5, 0), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(0.5, 0), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`, ?H83)

| ?H83 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(0.5, 0)`, md:native(`exp(sub(0, mul(-1, 0.0)))`, \[-1, 0.0e0\])\], ?I83)

| ?I83 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(-1, log(0.5)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| 0.6931471805599453e0 |

### md:eval(`add(mul(-1, log(0.5)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?J83)

| ?J83 |
| --- |
| 0.6931471805599453e0 |

### md:eval\_args(\[`mul(-1, log(0.5))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?K83)

| ?K83 |
| --- |
| \[0.6931471805599453e0, 0.0e0\] |

### md:eval(`mul(-1, log(0.5))`, ?L83)

| ?L83 |
| --- |
| 0.6931471805599453e0 |

### md:eval\_args(\[-1, `log(0.5)`\], ?M83)

| ?M83 |
| --- |
| \[-1, -0.6931471805599453e0\] |

### md:apply(mul, \[-1, -0.6931471805599453e0\], ?N83)

| ?N83 |
| --- |
| 0.6931471805599453e0 |

### md:floats(\[-1, -0.6931471805599453e0\], \[?O83, ?P83\])

| ?O83 | ?P83 |
| --- | --- |
| -1.0e0 | -0.6931471805599453e0 |

### md:is(?G7, `mul(pow(0.5, 2), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`)

| ?G7 |
| --- |
| 0.25e0 |

### md:eval(`mul(pow(0.5, 2), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`, ?Q83)

| ?Q83 |
| --- |
| 0.25e0 |

### md:eval\_args(\[`pow(0.5, 2)`, md:native(`exp(sub(0, mul(1, 0.0)))`, \[1, 0.0e0\])\], ?R83)

| ?R83 |
| --- |
| \[0.25e0, 1.0e0\] |

### md:is(?V7, `add(mul(1, log(0.5)), struct('md:native', mul(2, 0.0), [2, 0.0]))`)

| ?V7 |
| --- |
| -0.6931471805599453e0 |

### md:eval(`add(mul(1, log(0.5)), struct('md:native', mul(2, 0.0), [2, 0.0]))`, ?S83)

| ?S83 |
| --- |
| -0.6931471805599453e0 |

### md:eval\_args(\[`mul(1, log(0.5))`, md:native(`mul(2, 0.0)`, \[2, 0.0e0\])\], ?T83)

| ?T83 |
| --- |
| \[-0.6931471805599453e0, 0.0e0\] |

### md:is(?G7, `mul(pow(0.5, -2), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`)

| ?G7 |
| --- |
| 4.0e0 |

### md:eval(`mul(pow(0.5, -2), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`, ?U83)

| ?U83 |
| --- |
| 4.0e0 |

### md:eval\_args(\[`pow(0.5, -2)`, md:native(`exp(sub(0, mul(-1, 0.0)))`, \[-1, 0.0e0\])\], ?V83)

| ?V83 |
| --- |
| \[4.0e0, 1.0e0\] |

### md:eval(`pow(0.5, -2)`, ?W83)

| ?W83 |
| --- |
| 4.0e0 |

### md:eval\_args(\[0.5e0, -2\], ?X83)

| ?X83 |
| --- |
| \[0.5e0, -2\] |

### md:apply(pow, \[0.5e0, -2\], ?Y83)

| ?Y83 |
| --- |
| 4.0e0 |

### md:floats(\[0.5e0, -2\], \[?Z83, ?A84\])

| ?Z83 | ?A84 |
| --- | --- |
| 0.5e0 | -2.0e0 |

### md:is(?V7, `add(mul(-1, log(0.5)), struct('md:native', mul(-2, 0.0), [-2, 0.0]))`)

| ?V7 |
| --- |
| 0.6931471805599453e0 |

### md:eval(`add(mul(-1, log(0.5)), struct('md:native', mul(-2, 0.0), [-2, 0.0]))`, ?B84)

| ?B84 |
| --- |
| 0.6931471805599453e0 |

### md:eval\_args(\[`mul(-1, log(0.5))`, md:native(`mul(-2, 0.0)`, \[-2, 0.0e0\])\], ?C84)

| ?C84 |
| --- |
| \[0.6931471805599453e0, -0.0e0\] |

### md:apply(add, \[0.6931471805599453e0, -0.0e0\], ?D84)

| ?D84 |
| --- |
| 0.6931471805599453e0 |

### md:floats(\[0.6931471805599453e0, -0.0e0\], \[?E84, ?F84\])

| ?E84 | ?F84 |
| --- | --- |
| 0.6931471805599453e0 | -0.0e0 |

### md:is(?G7, `mul(pow(0.5, 3), struct('md:native', exp(sub(0, mul(4, 0.0))), [4, 0.0]))`)

| ?G7 |
| --- |
| 0.125e0 |

### md:eval(`mul(pow(0.5, 3), struct('md:native', exp(sub(0, mul(4, 0.0))), [4, 0.0]))`, ?G84)

| ?G84 |
| --- |
| 0.125e0 |

### md:eval\_args(\[`pow(0.5, 3)`, md:native(`exp(sub(0, mul(4, 0.0)))`, \[4, 0.0e0\])\], ?H84)

| ?H84 |
| --- |
| \[0.125e0, 1.0e0\] |

### md:eval(`pow(0.5, 3)`, ?I84)

| ?I84 |
| --- |
| 0.125e0 |

### md:eval\_args(\[0.5e0, 3\], ?J84)

| ?J84 |
| --- |
| \[0.5e0, 3\] |

### md:apply(pow, \[0.5e0, 3\], ?K84)

| ?K84 |
| --- |
| 0.125e0 |

### md:floats(\[0.5e0, 3\], \[?L84, ?M84\])

| ?L84 | ?M84 |
| --- | --- |
| 0.5e0 | 3.0e0 |

### md:apply(mul, \[0.125e0, 1.0e0\], ?N84)

| ?N84 |
| --- |
| 0.125e0 |

### md:floats(\[0.125e0, 1.0e0\], \[?O84, ?P84\])

| ?O84 | ?P84 |
| --- | --- |
| 0.125e0 | 1.0e0 |

### md:is(?V7, `add(mul(4, log(0.5)), struct('md:native', mul(3, 0.0), [3, 0.0]))`)

| ?V7 |
| --- |
| -2.772588722239781e0 |

### md:eval(`add(mul(4, log(0.5)), struct('md:native', mul(3, 0.0), [3, 0.0]))`, ?Q84)

| ?Q84 |
| --- |
| -2.772588722239781e0 |

### md:eval\_args(\[`mul(4, log(0.5))`, md:native(`mul(3, 0.0)`, \[3, 0.0e0\])\], ?R84)

| ?R84 |
| --- |
| \[-2.772588722239781e0, 0.0e0\] |

### md:eval(`mul(4, log(0.5))`, ?S84)

| ?S84 |
| --- |
| -2.772588722239781e0 |

### md:eval\_args(\[4, `log(0.5)`\], ?T84)

| ?T84 |
| --- |
| \[4, -0.6931471805599453e0\] |

### md:apply(mul, \[4, -0.6931471805599453e0\], ?U84)

| ?U84 |
| --- |
| -2.772588722239781e0 |

### md:floats(\[4, -0.6931471805599453e0\], \[?V84, ?W84\])

| ?V84 | ?W84 |
| --- | --- |
| 4.0e0 | -0.6931471805599453e0 |

### md:apply(add, \[-2.772588722239781e0, 0.0e0\], ?X84)

| ?X84 |
| --- |
| -2.772588722239781e0 |

### md:floats(\[-2.772588722239781e0, 0.0e0\], \[?Y84, ?Z84\])

| ?Y84 | ?Z84 |
| --- | --- |
| -2.772588722239781e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(0.125, cos(-2.772588722239781))`, \[0.125e0, -2.772588722239781e0\]))

| ?M8 |
| --- |
| -0.11658588460450889e0 |

### md:eval(md:native(`mul(0.125, cos(-2.772588722239781))`, \[0.125e0, -2.772588722239781e0\]), ?A85)

| ?A85 |
| --- |
| -0.11658588460450889e0 |

### md:all\_native(\[0.125e0, -2.772588722239781e0\])

Yes.

### md:is(?O8, md:native(`mul(0.125, sin(-2.772588722239781))`, \[0.125e0, -2.772588722239781e0\]))

| ?O8 |
| --- |
| -0.04508582383614763e0 |

### md:eval(md:native(`mul(0.125, sin(-2.772588722239781))`, \[0.125e0, -2.772588722239781e0\]), ?B85)

| ?B85 |
| --- |
| -0.04508582383614763e0 |

### md:is(?G7, `mul(pow(0.5, -4), struct('md:native', exp(sub(0, mul(3, 0.0))), [3, 0.0]))`)

| ?G7 |
| --- |
| 16.0e0 |

### md:eval(`mul(pow(0.5, -4), struct('md:native', exp(sub(0, mul(3, 0.0))), [3, 0.0]))`, ?C85)

| ?C85 |
| --- |
| 16.0e0 |

### md:eval\_args(\[`pow(0.5, -4)`, md:native(`exp(sub(0, mul(3, 0.0)))`, \[3, 0.0e0\])\], ?D85)

| ?D85 |
| --- |
| \[16.0e0, 1.0e0\] |

### md:eval(`pow(0.5, -4)`, ?E85)

| ?E85 |
| --- |
| 16.0e0 |

### md:eval\_args(\[0.5e0, -4\], ?F85)

| ?F85 |
| --- |
| \[0.5e0, -4\] |

### md:apply(pow, \[0.5e0, -4\], ?G85)

| ?G85 |
| --- |
| 16.0e0 |

### md:floats(\[0.5e0, -4\], \[?H85, ?I85\])

| ?H85 | ?I85 |
| --- | --- |
| 0.5e0 | -4.0e0 |

### md:apply(mul, \[16.0e0, 1.0e0\], ?J85)

| ?J85 |
| --- |
| 16.0e0 |

### md:floats(\[16.0e0, 1.0e0\], \[?K85, ?L85\])

| ?K85 | ?L85 |
| --- | --- |
| 16.0e0 | 1.0e0 |

### md:is(?V7, `add(mul(3, log(0.5)), struct('md:native', mul(-4, 0.0), [-4, 0.0]))`)

| ?V7 |
| --- |
| -2.0794415416798357e0 |

### md:eval(`add(mul(3, log(0.5)), struct('md:native', mul(-4, 0.0), [-4, 0.0]))`, ?M85)

| ?M85 |
| --- |
| -2.0794415416798357e0 |

### md:eval\_args(\[`mul(3, log(0.5))`, md:native(`mul(-4, 0.0)`, \[-4, 0.0e0\])\], ?N85)

| ?N85 |
| --- |
| \[-2.0794415416798357e0, -0.0e0\] |

### md:eval(`mul(3, log(0.5))`, ?O85)

| ?O85 |
| --- |
| -2.0794415416798357e0 |

### md:eval\_args(\[3, `log(0.5)`\], ?P85)

| ?P85 |
| --- |
| \[3, -0.6931471805599453e0\] |

### md:apply(mul, \[3, -0.6931471805599453e0\], ?Q85)

| ?Q85 |
| --- |
| -2.0794415416798357e0 |

### md:floats(\[3, -0.6931471805599453e0\], \[?R85, ?S85\])

| ?R85 | ?S85 |
| --- | --- |
| 3.0e0 | -0.6931471805599453e0 |

### md:apply(add, \[-2.0794415416798357e0, -0.0e0\], ?T85)

| ?T85 |
| --- |
| -2.0794415416798357e0 |

### md:floats(\[-2.0794415416798357e0, -0.0e0\], \[?U85, ?V85\])

| ?U85 | ?V85 |
| --- | --- |
| -2.0794415416798357e0 | -0.0e0 |

### md:is(?M8, md:native(`mul(16.0, cos(-2.0794415416798357))`, \[16.0e0, -2.0794415416798357e0\]))

| ?M8 |
| --- |
| -7.7919106874525e0 |

### md:eval(md:native(`mul(16.0, cos(-2.0794415416798357))`, \[16.0e0, -2.0794415416798357e0\]), ?W85)

| ?W85 |
| --- |
| -7.7919106874525e0 |

### md:all\_native(\[16.0e0, -2.0794415416798357e0\])

Yes.

### md:is(?O8, md:native(`mul(16.0, sin(-2.0794415416798357))`, \[16.0e0, -2.0794415416798357e0\]))

| ?O8 |
| --- |
| -13.974481308397944e0 |

### md:eval(md:native(`mul(16.0, sin(-2.0794415416798357))`, \[16.0e0, -2.0794415416798357e0\]), ?X85)

| ?X85 |
| --- |
| -13.974481308397944e0 |

### md:is(?G7, `mul(pow(0.5, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 0.7071067811865476e0 |

### md:eval(`mul(pow(0.5, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?Y85)

| ?Y85 |
| --- |
| 0.7071067811865476e0 |

### md:eval\_args(\[`pow(0.5, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?Z85)

| ?Z85 |
| --- |
| \[0.7071067811865476e0, 1.0e0\] |

### md:eval(`pow(0.5, decimal(5, 1))`, ?A86)

| ?A86 |
| --- |
| 0.7071067811865476e0 |

### md:eval\_args(\[0.5e0, 0.5\], ?B86)

| ?B86 |
| --- |
| \[0.5e0, 0.5\] |

### md:apply(pow, \[0.5e0, 0.5\], ?C86)

| ?C86 |
| --- |
| 0.7071067811865476e0 |

### md:floats(\[0.5e0, 0.5\], \[?D86, ?E86\])

| ?D86 | ?E86 |
| --- | --- |
| 0.5e0 | 0.5e0 |

### md:apply(mul, \[0.7071067811865476e0, 1.0e0\], ?F86)

| ?F86 |
| --- |
| 0.7071067811865476e0 |

### md:floats(\[0.7071067811865476e0, 1.0e0\], \[?G86, ?H86\])

| ?G86 | ?H86 |
| --- | --- |
| 0.7071067811865476e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(0.5)), struct('md:native', mul(decimal(5, 1), 0.0), [decimal(5, 1), 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(0.5)), struct('md:native', mul(decimal(5, 1), 0.0), [decimal(5, 1), 0.0]))`, ?I86)

| ?I86 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(0.5))`, md:native(`mul(decimal(5, 1), 0.0)`, \[0.5, 0.0e0\])\], ?J86)

| ?J86 |
| --- |
| \[-0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(0.7071067811865476, cos(0.0))`, \[0.7071067811865476e0, 0.0e0\]))

| ?M8 |
| --- |
| 0.7071067811865476e0 |

### md:eval(md:native(`mul(0.7071067811865476, cos(0.0))`, \[0.7071067811865476e0, 0.0e0\]), ?K86)

| ?K86 |
| --- |
| 0.7071067811865476e0 |

### md:all\_native(\[0.7071067811865476e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.7071067811865476, sin(0.0))`, \[0.7071067811865476e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(0.7071067811865476, sin(0.0))`, \[0.7071067811865476e0, 0.0e0\]), ?L86)

| ?L86 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(0.5, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 0.15195522325791297e0 |

### md:eval(`mul(pow(0.5, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?M86)

| ?M86 |
| --- |
| 0.15195522325791297e0 |

### md:eval\_args(\[`pow(0.5, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?N86)

| ?N86 |
| --- |
| \[0.15195522325791297e0, 1.0e0\] |

### md:eval(`pow(0.5, decimal(2718281828459045, 15))`, ?O86)

| ?O86 |
| --- |
| 0.15195522325791297e0 |

### md:eval\_args(\[0.5e0, 2.718281828459045\], ?P86)

| ?P86 |
| --- |
| \[0.5e0, 2.718281828459045\] |

### md:apply(pow, \[0.5e0, 2.718281828459045\], ?Q86)

| ?Q86 |
| --- |
| 0.15195522325791297e0 |

### md:floats(\[0.5e0, 2.718281828459045\], \[?R86, ?S86\])

| ?R86 | ?S86 |
| --- | --- |
| 0.5e0 | 2.718281828459045e0 |

### md:apply(mul, \[0.15195522325791297e0, 1.0e0\], ?T86)

| ?T86 |
| --- |
| 0.15195522325791297e0 |

### md:floats(\[0.15195522325791297e0, 1.0e0\], \[?U86, ?V86\])

| ?U86 | ?V86 |
| --- | --- |
| 0.15195522325791297e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(0.5)), struct('md:native', mul(decimal(2718281828459045, 15), 0.0), [decimal(2718281828459045, 15), 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(0.5)), struct('md:native', mul(decimal(2718281828459045, 15), 0.0), [decimal(2718281828459045, 15), 0.0]))`, ?W86)

| ?W86 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(0.5))`, md:native(`mul(decimal(2718281828459045, 15), 0.0)`, \[2.718281828459045, 0.0e0\])\], ?X86)

| ?X86 |
| --- |
| \[-0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(0.15195522325791297, cos(0.0))`, \[0.15195522325791297e0, 0.0e0\]))

| ?M8 |
| --- |
| 0.15195522325791297e0 |

### md:eval(md:native(`mul(0.15195522325791297, cos(0.0))`, \[0.15195522325791297e0, 0.0e0\]), ?Y86)

| ?Y86 |
| --- |
| 0.15195522325791297e0 |

### md:all\_native(\[0.15195522325791297e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.15195522325791297, sin(0.0))`, \[0.15195522325791297e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(0.15195522325791297, sin(0.0))`, \[0.15195522325791297e0, 0.0e0\]), ?Z86)

| ?Z86 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(0.5, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.0))), [decimal(3141592653589793, 15), 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(0.5, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.0))), [decimal(3141592653589793, 15), 0.0]))`, ?A87)

| ?A87 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(0.5, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.0)))`, \[3.141592653589793, 0.0e0\])\], ?B87)

| ?B87 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(0.5)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| -2.177586090303602e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(0.5)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?C87)

| ?C87 |
| --- |
| -2.177586090303602e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(0.5))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?D87)

| ?D87 |
| --- |
| \[-2.177586090303602e0, 0.0e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), log(0.5))`, ?E87)

| ?E87 |
| --- |
| -2.177586090303602e0 |

### md:eval\_args(\[3.141592653589793, `log(0.5)`\], ?F87)

| ?F87 |
| --- |
| \[3.141592653589793, -0.6931471805599453e0\] |

### md:apply(mul, \[3.141592653589793, -0.6931471805599453e0\], ?G87)

| ?G87 |
| --- |
| -2.177586090303602e0 |

### md:floats(\[3.141592653589793, -0.6931471805599453e0\], \[?H87, ?I87\])

| ?H87 | ?I87 |
| --- | --- |
| 3.141592653589793e0 | -0.6931471805599453e0 |

### md:apply(add, \[-2.177586090303602e0, 0.0e0\], ?J87)

| ?J87 |
| --- |
| -2.177586090303602e0 |

### md:floats(\[-2.177586090303602e0, 0.0e0\], \[?K87, ?L87\])

| ?K87 | ?L87 |
| --- | --- |
| -2.177586090303602e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(1.0, cos(-2.177586090303602))`, \[1.0e0, -2.177586090303602e0\]))

| ?M8 |
| --- |
| -0.5702332487688776e0 |

### md:eval(md:native(`mul(1.0, cos(-2.177586090303602))`, \[1.0e0, -2.177586090303602e0\]), ?M87)

| ?M87 |
| --- |
| -0.5702332487688776e0 |

### md:all\_native(\[1.0e0, -2.177586090303602e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(-2.177586090303602))`, \[1.0e0, -2.177586090303602e0\]))

| ?O8 |
| --- |
| -0.8214828312256388e0 |

### md:eval(md:native(`mul(1.0, sin(-2.177586090303602))`, \[1.0e0, -2.177586090303602e0\]), ?N87)

| ?N87 |
| --- |
| -0.8214828312256388e0 |

### md:is(?G7, `mul(pow(0.5, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 2.9706864235520194e0 |

### md:eval(`mul(pow(0.5, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?O87)

| ?O87 |
| --- |
| 2.9706864235520194e0 |

### md:eval\_args(\[`pow(0.5, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?P87)

| ?P87 |
| --- |
| \[2.9706864235520194e0, 1.0e0\] |

### md:eval(`pow(0.5, decimal(-15707963267948966, 16))`, ?Q87)

| ?Q87 |
| --- |
| 2.9706864235520194e0 |

### md:eval\_args(\[0.5e0, -1.5707963267948966\], ?R87)

| ?R87 |
| --- |
| \[0.5e0, -1.5707963267948966\] |

### md:apply(pow, \[0.5e0, -1.5707963267948966\], ?S87)

| ?S87 |
| --- |
| 2.9706864235520194e0 |

### md:floats(\[0.5e0, -1.5707963267948966\], \[?T87, ?U87\])

| ?T87 | ?U87 |
| --- | --- |
| 0.5e0 | -1.5707963267948966e0 |

### md:apply(mul, \[2.9706864235520194e0, 1.0e0\], ?V87)

| ?V87 |
| --- |
| 2.9706864235520194e0 |

### md:floats(\[2.9706864235520194e0, 1.0e0\], \[?W87, ?X87\])

| ?W87 | ?X87 |
| --- | --- |
| 2.9706864235520194e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(0.5)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.0), [decimal(-15707963267948966, 16), 0.0]))`)

| ?V7 |
| --- |
| -0.0e0 |

### md:eval(`add(mul(0, log(0.5)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.0), [decimal(-15707963267948966, 16), 0.0]))`, ?Y87)

| ?Y87 |
| --- |
| -0.0e0 |

### md:eval\_args(\[`mul(0, log(0.5))`, md:native(`mul(decimal(-15707963267948966, 16), 0.0)`, \[-1.5707963267948966, 0.0e0\])\], ?Z87)

| ?Z87 |
| --- |
| \[-0.0e0, -0.0e0\] |

### md:is(?M8, md:native(`mul(2.9706864235520194, cos(-0.0))`, \[2.9706864235520194e0, -0.0e0\]))

| ?M8 |
| --- |
| 2.9706864235520194e0 |

### md:eval(md:native(`mul(2.9706864235520194, cos(-0.0))`, \[2.9706864235520194e0, -0.0e0\]), ?A88)

| ?A88 |
| --- |
| 2.9706864235520194e0 |

### md:all\_native(\[2.9706864235520194e0, -0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(2.9706864235520194, sin(-0.0))`, \[2.9706864235520194e0, -0.0e0\]))

| ?O8 |
| --- |
| -0.0e0 |

### md:eval(md:native(`mul(2.9706864235520194, sin(-0.0))`, \[2.9706864235520194e0, -0.0e0\]), ?B88)

| ?B88 |
| --- |
| -0.0e0 |

### md:number(2.718281828459045e0)

Yes.

### md:is(?G7, `mul(pow(2.718281828459045, 1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 2.718281828459045e0 |

### md:eval(`mul(pow(2.718281828459045, 1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?C88)

| ?C88 |
| --- |
| 2.718281828459045e0 |

### md:eval\_args(\[`pow(2.718281828459045, 1)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?D88)

| ?D88 |
| --- |
| \[2.718281828459045e0, 1.0e0\] |

### md:eval(`pow(2.718281828459045, 1)`, ?E88)

| ?E88 |
| --- |
| 2.718281828459045e0 |

### md:eval\_args(\[2.718281828459045e0, 1\], ?F88)

| ?F88 |
| --- |
| \[2.718281828459045e0, 1\] |

### md:apply(pow, \[2.718281828459045e0, 1\], ?G88)

| ?G88 |
| --- |
| 2.718281828459045e0 |

### md:floats(\[2.718281828459045e0, 1\], \[?H88, ?I88\])

| ?H88 | ?I88 |
| --- | --- |
| 2.718281828459045e0 | 1.0e0 |

### md:apply(mul, \[2.718281828459045e0, 1.0e0\], ?J88)

| ?J88 |
| --- |
| 2.718281828459045e0 |

### md:floats(\[2.718281828459045e0, 1.0e0\], \[?K88, ?L88\])

| ?K88 | ?L88 |
| --- | --- |
| 2.718281828459045e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.718281828459045)), struct('md:native', mul(1, 0.0), [1, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.718281828459045)), struct('md:native', mul(1, 0.0), [1, 0.0]))`, ?M88)

| ?M88 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.718281828459045))`, md:native(`mul(1, 0.0)`, \[1, 0.0e0\])\], ?N88)

| ?N88 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:eval(`mul(0, log(2.718281828459045))`, ?O88)

| ?O88 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0, `log(2.718281828459045)`\], ?P88)

| ?P88 |
| --- |
| \[0, 1.0e0\] |

### md:eval(`log(2.718281828459045)`, ?Q88)

| ?Q88 |
| --- |
| 1.0e0 |

### md:eval\_args(\[2.718281828459045e0\], ?R88)

| ?R88 |
| --- |
| \[2.718281828459045e0\] |

### md:apply(log, \[2.718281828459045e0\], ?S88)

| ?S88 |
| --- |
| 1.0e0 |

### md:floats(\[2.718281828459045e0\], \[?T88\])

| ?T88 |
| --- |
| 2.718281828459045e0 |

### md:apply(mul, \[0, 1.0e0\], ?U88)

| ?U88 |
| --- |
| 0.0e0 |

### md:floats(\[0, 1.0e0\], \[?V88, ?W88\])

| ?V88 | ?W88 |
| --- | --- |
| 0.0e0 | 1.0e0 |

### md:is(?M8, md:native(`mul(2.718281828459045, cos(0.0))`, \[2.718281828459045e0, 0.0e0\]))

| ?M8 |
| --- |
| 2.718281828459045e0 |

### md:eval(md:native(`mul(2.718281828459045, cos(0.0))`, \[2.718281828459045e0, 0.0e0\]), ?X88)

| ?X88 |
| --- |
| 2.718281828459045e0 |

### md:all\_native(\[2.718281828459045e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(2.718281828459045, sin(0.0))`, \[2.718281828459045e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(2.718281828459045, sin(0.0))`, \[2.718281828459045e0, 0.0e0\]), ?Y88)

| ?Y88 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(2.718281828459045, 2), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 7.3890560989306495e0 |

### md:eval(`mul(pow(2.718281828459045, 2), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?Z88)

| ?Z88 |
| --- |
| 7.3890560989306495e0 |

### md:eval\_args(\[`pow(2.718281828459045, 2)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?A89)

| ?A89 |
| --- |
| \[7.3890560989306495e0, 1.0e0\] |

### md:eval(`pow(2.718281828459045, 2)`, ?B89)

| ?B89 |
| --- |
| 7.3890560989306495e0 |

### md:eval\_args(\[2.718281828459045e0, 2\], ?C89)

| ?C89 |
| --- |
| \[2.718281828459045e0, 2\] |

### md:apply(pow, \[2.718281828459045e0, 2\], ?D89)

| ?D89 |
| --- |
| 7.3890560989306495e0 |

### md:floats(\[2.718281828459045e0, 2\], \[?E89, ?F89\])

| ?E89 | ?F89 |
| --- | --- |
| 2.718281828459045e0 | 2.0e0 |

### md:apply(mul, \[7.3890560989306495e0, 1.0e0\], ?G89)

| ?G89 |
| --- |
| 7.3890560989306495e0 |

### md:floats(\[7.3890560989306495e0, 1.0e0\], \[?H89, ?I89\])

| ?H89 | ?I89 |
| --- | --- |
| 7.3890560989306495e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.718281828459045)), struct('md:native', mul(2, 0.0), [2, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.718281828459045)), struct('md:native', mul(2, 0.0), [2, 0.0]))`, ?J89)

| ?J89 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.718281828459045))`, md:native(`mul(2, 0.0)`, \[2, 0.0e0\])\], ?K89)

| ?K89 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(7.3890560989306495, cos(0.0))`, \[7.3890560989306495e0, 0.0e0\]))

| ?M8 |
| --- |
| 7.3890560989306495e0 |

### md:eval(md:native(`mul(7.3890560989306495, cos(0.0))`, \[7.3890560989306495e0, 0.0e0\]), ?L89)

| ?L89 |
| --- |
| 7.3890560989306495e0 |

### md:all\_native(\[7.3890560989306495e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(7.3890560989306495, sin(0.0))`, \[7.3890560989306495e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(7.3890560989306495, sin(0.0))`, \[7.3890560989306495e0, 0.0e0\]), ?M89)

| ?M89 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(2.718281828459045, 0), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(2.718281828459045, 0), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`, ?N89)

| ?N89 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(2.718281828459045, 0)`, md:native(`exp(sub(0, mul(1, 0.0)))`, \[1, 0.0e0\])\], ?O89)

| ?O89 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:eval(`pow(2.718281828459045, 0)`, ?P89)

| ?P89 |
| --- |
| 1.0e0 |

### md:eval\_args(\[2.718281828459045e0, 0\], ?Q89)

| ?Q89 |
| --- |
| \[2.718281828459045e0, 0\] |

### md:apply(pow, \[2.718281828459045e0, 0\], ?R89)

| ?R89 |
| --- |
| 1.0e0 |

### md:floats(\[2.718281828459045e0, 0\], \[?S89, ?T89\])

| ?S89 | ?T89 |
| --- | --- |
| 2.718281828459045e0 | 0.0e0 |

### md:is(?V7, `add(mul(1, log(2.718281828459045)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| 1.0e0 |

### md:eval(`add(mul(1, log(2.718281828459045)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?U89)

| ?U89 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`mul(1, log(2.718281828459045))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?V89)

| ?V89 |
| --- |
| \[1.0e0, 0.0e0\] |

### md:eval(`mul(1, log(2.718281828459045))`, ?W89)

| ?W89 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1, `log(2.718281828459045)`\], ?X89)

| ?X89 |
| --- |
| \[1, 1.0e0\] |

### md:apply(mul, \[1, 1.0e0\], ?Y89)

| ?Y89 |
| --- |
| 1.0e0 |

### md:floats(\[1, 1.0e0\], \[?Z89, ?A90\])

| ?Z89 | ?A90 |
| --- | --- |
| 1.0e0 | 1.0e0 |

### md:apply(add, \[1.0e0, 0.0e0\], ?B90)

| ?B90 |
| --- |
| 1.0e0 |

### md:floats(\[1.0e0, 0.0e0\], \[?C90, ?D90\])

| ?C90 | ?D90 |
| --- | --- |
| 1.0e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(1.0, cos(1.0))`, \[1.0e0, 1.0e0\]))

| ?M8 |
| --- |
| 0.5403023058681398e0 |

### md:eval(md:native(`mul(1.0, cos(1.0))`, \[1.0e0, 1.0e0\]), ?E90)

| ?E90 |
| --- |
| 0.5403023058681398e0 |

### md:all\_native(\[1.0e0, 1.0e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(1.0))`, \[1.0e0, 1.0e0\]))

| ?O8 |
| --- |
| 0.8414709848078965e0 |

### md:eval(md:native(`mul(1.0, sin(1.0))`, \[1.0e0, 1.0e0\]), ?F90)

| ?F90 |
| --- |
| 0.8414709848078965e0 |

### md:is(?G7, `mul(pow(2.718281828459045, -1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 0.36787944117144233e0 |

### md:eval(`mul(pow(2.718281828459045, -1), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?G90)

| ?G90 |
| --- |
| 0.36787944117144233e0 |

### md:eval\_args(\[`pow(2.718281828459045, -1)`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?H90)

| ?H90 |
| --- |
| \[0.36787944117144233e0, 1.0e0\] |

### md:eval(`pow(2.718281828459045, -1)`, ?I90)

| ?I90 |
| --- |
| 0.36787944117144233e0 |

### md:eval\_args(\[2.718281828459045e0, -1\], ?J90)

| ?J90 |
| --- |
| \[2.718281828459045e0, -1\] |

### md:apply(pow, \[2.718281828459045e0, -1\], ?K90)

| ?K90 |
| --- |
| 0.36787944117144233e0 |

### md:floats(\[2.718281828459045e0, -1\], \[?L90, ?M90\])

| ?L90 | ?M90 |
| --- | --- |
| 2.718281828459045e0 | -1.0e0 |

### md:apply(mul, \[0.36787944117144233e0, 1.0e0\], ?N90)

| ?N90 |
| --- |
| 0.36787944117144233e0 |

### md:floats(\[0.36787944117144233e0, 1.0e0\], \[?O90, ?P90\])

| ?O90 | ?P90 |
| --- | --- |
| 0.36787944117144233e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.718281828459045)), struct('md:native', mul(-1, 0.0), [-1, 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.718281828459045)), struct('md:native', mul(-1, 0.0), [-1, 0.0]))`, ?Q90)

| ?Q90 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.718281828459045))`, md:native(`mul(-1, 0.0)`, \[-1, 0.0e0\])\], ?R90)

| ?R90 |
| --- |
| \[0.0e0, -0.0e0\] |

### md:is(?M8, md:native(`mul(0.36787944117144233, cos(0.0))`, \[0.36787944117144233e0, 0.0e0\]))

| ?M8 |
| --- |
| 0.36787944117144233e0 |

### md:eval(md:native(`mul(0.36787944117144233, cos(0.0))`, \[0.36787944117144233e0, 0.0e0\]), ?S90)

| ?S90 |
| --- |
| 0.36787944117144233e0 |

### md:all\_native(\[0.36787944117144233e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.36787944117144233, sin(0.0))`, \[0.36787944117144233e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(0.36787944117144233, sin(0.0))`, \[0.36787944117144233e0, 0.0e0\]), ?T90)

| ?T90 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(2.718281828459045, 0), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(2.718281828459045, 0), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`, ?U90)

| ?U90 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(2.718281828459045, 0)`, md:native(`exp(sub(0, mul(-1, 0.0)))`, \[-1, 0.0e0\])\], ?V90)

| ?V90 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(-1, log(2.718281828459045)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| -1.0e0 |

### md:eval(`add(mul(-1, log(2.718281828459045)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?W90)

| ?W90 |
| --- |
| -1.0e0 |

### md:eval\_args(\[`mul(-1, log(2.718281828459045))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?X90)

| ?X90 |
| --- |
| \[-1.0e0, 0.0e0\] |

### md:eval(`mul(-1, log(2.718281828459045))`, ?Y90)

| ?Y90 |
| --- |
| -1.0e0 |

### md:eval\_args(\[-1, `log(2.718281828459045)`\], ?Z90)

| ?Z90 |
| --- |
| \[-1, 1.0e0\] |

### md:apply(mul, \[-1, 1.0e0\], ?A91)

| ?A91 |
| --- |
| -1.0e0 |

### md:floats(\[-1, 1.0e0\], \[?B91, ?C91\])

| ?B91 | ?C91 |
| --- | --- |
| -1.0e0 | 1.0e0 |

### md:apply(add, \[-1.0e0, 0.0e0\], ?D91)

| ?D91 |
| --- |
| -1.0e0 |

### md:floats(\[-1.0e0, 0.0e0\], \[?E91, ?F91\])

| ?E91 | ?F91 |
| --- | --- |
| -1.0e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(1.0, cos(-1.0))`, \[1.0e0, -1.0e0\]))

| ?M8 |
| --- |
| 0.5403023058681398e0 |

### md:eval(md:native(`mul(1.0, cos(-1.0))`, \[1.0e0, -1.0e0\]), ?G91)

| ?G91 |
| --- |
| 0.5403023058681398e0 |

### md:all\_native(\[1.0e0, -1.0e0\])

Yes.

### md:is(?O8, md:native(`mul(1.0, sin(-1.0))`, \[1.0e0, -1.0e0\]))

| ?O8 |
| --- |
| -0.8414709848078965e0 |

### md:eval(md:native(`mul(1.0, sin(-1.0))`, \[1.0e0, -1.0e0\]), ?H91)

| ?H91 |
| --- |
| -0.8414709848078965e0 |

### md:is(?G7, `mul(pow(2.718281828459045, 2), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`)

| ?G7 |
| --- |
| 7.3890560989306495e0 |

### md:eval(`mul(pow(2.718281828459045, 2), struct('md:native', exp(sub(0, mul(1, 0.0))), [1, 0.0]))`, ?I91)

| ?I91 |
| --- |
| 7.3890560989306495e0 |

### md:eval\_args(\[`pow(2.718281828459045, 2)`, md:native(`exp(sub(0, mul(1, 0.0)))`, \[1, 0.0e0\])\], ?J91)

| ?J91 |
| --- |
| \[7.3890560989306495e0, 1.0e0\] |

### md:is(?V7, `add(mul(1, log(2.718281828459045)), struct('md:native', mul(2, 0.0), [2, 0.0]))`)

| ?V7 |
| --- |
| 1.0e0 |

### md:eval(`add(mul(1, log(2.718281828459045)), struct('md:native', mul(2, 0.0), [2, 0.0]))`, ?K91)

| ?K91 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`mul(1, log(2.718281828459045))`, md:native(`mul(2, 0.0)`, \[2, 0.0e0\])\], ?L91)

| ?L91 |
| --- |
| \[1.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(7.3890560989306495, cos(1.0))`, \[7.3890560989306495e0, 1.0e0\]))

| ?M8 |
| --- |
| 3.9923240484412714e0 |

### md:eval(md:native(`mul(7.3890560989306495, cos(1.0))`, \[7.3890560989306495e0, 1.0e0\]), ?M91)

| ?M91 |
| --- |
| 3.9923240484412714e0 |

### md:all\_native(\[7.3890560989306495e0, 1.0e0\])

Yes.

### md:is(?O8, md:native(`mul(7.3890560989306495, sin(1.0))`, \[7.3890560989306495e0, 1.0e0\]))

| ?O8 |
| --- |
| 6.217676312367968e0 |

### md:eval(md:native(`mul(7.3890560989306495, sin(1.0))`, \[7.3890560989306495e0, 1.0e0\]), ?N91)

| ?N91 |
| --- |
| 6.217676312367968e0 |

### md:is(?G7, `mul(pow(2.718281828459045, -2), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`)

| ?G7 |
| --- |
| 0.1353352832366127e0 |

### md:eval(`mul(pow(2.718281828459045, -2), struct('md:native', exp(sub(0, mul(-1, 0.0))), [-1, 0.0]))`, ?O91)

| ?O91 |
| --- |
| 0.1353352832366127e0 |

### md:eval\_args(\[`pow(2.718281828459045, -2)`, md:native(`exp(sub(0, mul(-1, 0.0)))`, \[-1, 0.0e0\])\], ?P91)

| ?P91 |
| --- |
| \[0.1353352832366127e0, 1.0e0\] |

### md:eval(`pow(2.718281828459045, -2)`, ?Q91)

| ?Q91 |
| --- |
| 0.1353352832366127e0 |

### md:eval\_args(\[2.718281828459045e0, -2\], ?R91)

| ?R91 |
| --- |
| \[2.718281828459045e0, -2\] |

### md:apply(pow, \[2.718281828459045e0, -2\], ?S91)

| ?S91 |
| --- |
| 0.1353352832366127e0 |

### md:floats(\[2.718281828459045e0, -2\], \[?T91, ?U91\])

| ?T91 | ?U91 |
| --- | --- |
| 2.718281828459045e0 | -2.0e0 |

### md:apply(mul, \[0.1353352832366127e0, 1.0e0\], ?V91)

| ?V91 |
| --- |
| 0.1353352832366127e0 |

### md:floats(\[0.1353352832366127e0, 1.0e0\], \[?W91, ?X91\])

| ?W91 | ?X91 |
| --- | --- |
| 0.1353352832366127e0 | 1.0e0 |

### md:is(?V7, `add(mul(-1, log(2.718281828459045)), struct('md:native', mul(-2, 0.0), [-2, 0.0]))`)

| ?V7 |
| --- |
| -1.0e0 |

### md:eval(`add(mul(-1, log(2.718281828459045)), struct('md:native', mul(-2, 0.0), [-2, 0.0]))`, ?Y91)

| ?Y91 |
| --- |
| -1.0e0 |

### md:eval\_args(\[`mul(-1, log(2.718281828459045))`, md:native(`mul(-2, 0.0)`, \[-2, 0.0e0\])\], ?Z91)

| ?Z91 |
| --- |
| \[-1.0e0, -0.0e0\] |

### md:apply(add, \[-1.0e0, -0.0e0\], ?A92)

| ?A92 |
| --- |
| -1.0e0 |

### md:floats(\[-1.0e0, -0.0e0\], \[?B92, ?C92\])

| ?B92 | ?C92 |
| --- | --- |
| -1.0e0 | -0.0e0 |

### md:is(?M8, md:native(`mul(0.1353352832366127, cos(-1.0))`, \[0.1353352832366127e0, -1.0e0\]))

| ?M8 |
| --- |
| 0.07312196559805964e0 |

### md:eval(md:native(`mul(0.1353352832366127, cos(-1.0))`, \[0.1353352832366127e0, -1.0e0\]), ?D92)

| ?D92 |
| --- |
| 0.07312196559805964e0 |

### md:all\_native(\[0.1353352832366127e0, -1.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.1353352832366127, sin(-1.0))`, \[0.1353352832366127e0, -1.0e0\]))

| ?O8 |
| --- |
| -0.1138807140643681e0 |

### md:eval(md:native(`mul(0.1353352832366127, sin(-1.0))`, \[0.1353352832366127e0, -1.0e0\]), ?E92)

| ?E92 |
| --- |
| -0.1138807140643681e0 |

### md:is(?G7, `mul(pow(2.718281828459045, 3), struct('md:native', exp(sub(0, mul(4, 0.0))), [4, 0.0]))`)

| ?G7 |
| --- |
| 20.085536923187664e0 |

### md:eval(`mul(pow(2.718281828459045, 3), struct('md:native', exp(sub(0, mul(4, 0.0))), [4, 0.0]))`, ?F92)

| ?F92 |
| --- |
| 20.085536923187664e0 |

### md:eval\_args(\[`pow(2.718281828459045, 3)`, md:native(`exp(sub(0, mul(4, 0.0)))`, \[4, 0.0e0\])\], ?G92)

| ?G92 |
| --- |
| \[20.085536923187664e0, 1.0e0\] |

### md:eval(`pow(2.718281828459045, 3)`, ?H92)

| ?H92 |
| --- |
| 20.085536923187664e0 |

### md:eval\_args(\[2.718281828459045e0, 3\], ?I92)

| ?I92 |
| --- |
| \[2.718281828459045e0, 3\] |

### md:apply(pow, \[2.718281828459045e0, 3\], ?J92)

| ?J92 |
| --- |
| 20.085536923187664e0 |

### md:floats(\[2.718281828459045e0, 3\], \[?K92, ?L92\])

| ?K92 | ?L92 |
| --- | --- |
| 2.718281828459045e0 | 3.0e0 |

### md:apply(mul, \[20.085536923187664e0, 1.0e0\], ?M92)

| ?M92 |
| --- |
| 20.085536923187664e0 |

### md:floats(\[20.085536923187664e0, 1.0e0\], \[?N92, ?O92\])

| ?N92 | ?O92 |
| --- | --- |
| 20.085536923187664e0 | 1.0e0 |

### md:is(?V7, `add(mul(4, log(2.718281828459045)), struct('md:native', mul(3, 0.0), [3, 0.0]))`)

| ?V7 |
| --- |
| 4.0e0 |

### md:eval(`add(mul(4, log(2.718281828459045)), struct('md:native', mul(3, 0.0), [3, 0.0]))`, ?P92)

| ?P92 |
| --- |
| 4.0e0 |

### md:eval\_args(\[`mul(4, log(2.718281828459045))`, md:native(`mul(3, 0.0)`, \[3, 0.0e0\])\], ?Q92)

| ?Q92 |
| --- |
| \[4.0e0, 0.0e0\] |

### md:eval(`mul(4, log(2.718281828459045))`, ?R92)

| ?R92 |
| --- |
| 4.0e0 |

### md:eval\_args(\[4, `log(2.718281828459045)`\], ?S92)

| ?S92 |
| --- |
| \[4, 1.0e0\] |

### md:apply(mul, \[4, 1.0e0\], ?T92)

| ?T92 |
| --- |
| 4.0e0 |

### md:floats(\[4, 1.0e0\], \[?U92, ?V92\])

| ?U92 | ?V92 |
| --- | --- |
| 4.0e0 | 1.0e0 |

### md:apply(add, \[4.0e0, 0.0e0\], ?W92)

| ?W92 |
| --- |
| 4.0e0 |

### md:floats(\[4.0e0, 0.0e0\], \[?X92, ?Y92\])

| ?X92 | ?Y92 |
| --- | --- |
| 4.0e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(20.085536923187664, cos(4.0))`, \[20.085536923187664e0, 4.0e0\]))

| ?M8 |
| --- |
| -13.128783081462156e0 |

### md:eval(md:native(`mul(20.085536923187664, cos(4.0))`, \[20.085536923187664e0, 4.0e0\]), ?Z92)

| ?Z92 |
| --- |
| -13.128783081462156e0 |

### md:all\_native(\[20.085536923187664e0, 4.0e0\])

Yes.

### md:is(?O8, md:native(`mul(20.085536923187664, sin(4.0))`, \[20.085536923187664e0, 4.0e0\]))

| ?O8 |
| --- |
| -15.20078446306795e0 |

### md:eval(md:native(`mul(20.085536923187664, sin(4.0))`, \[20.085536923187664e0, 4.0e0\]), ?A93)

| ?A93 |
| --- |
| -15.20078446306795e0 |

### md:is(?G7, `mul(pow(2.718281828459045, -4), struct('md:native', exp(sub(0, mul(3, 0.0))), [3, 0.0]))`)

| ?G7 |
| --- |
| 0.018315638888734186e0 |

### md:eval(`mul(pow(2.718281828459045, -4), struct('md:native', exp(sub(0, mul(3, 0.0))), [3, 0.0]))`, ?B93)

| ?B93 |
| --- |
| 0.018315638888734186e0 |

### md:eval\_args(\[`pow(2.718281828459045, -4)`, md:native(`exp(sub(0, mul(3, 0.0)))`, \[3, 0.0e0\])\], ?C93)

| ?C93 |
| --- |
| \[0.018315638888734186e0, 1.0e0\] |

### md:eval(`pow(2.718281828459045, -4)`, ?D93)

| ?D93 |
| --- |
| 0.018315638888734186e0 |

### md:eval\_args(\[2.718281828459045e0, -4\], ?E93)

| ?E93 |
| --- |
| \[2.718281828459045e0, -4\] |

### md:apply(pow, \[2.718281828459045e0, -4\], ?F93)

| ?F93 |
| --- |
| 0.018315638888734186e0 |

### md:floats(\[2.718281828459045e0, -4\], \[?G93, ?H93\])

| ?G93 | ?H93 |
| --- | --- |
| 2.718281828459045e0 | -4.0e0 |

### md:apply(mul, \[0.018315638888734186e0, 1.0e0\], ?I93)

| ?I93 |
| --- |
| 0.018315638888734186e0 |

### md:floats(\[0.018315638888734186e0, 1.0e0\], \[?J93, ?K93\])

| ?J93 | ?K93 |
| --- | --- |
| 0.018315638888734186e0 | 1.0e0 |

### md:is(?V7, `add(mul(3, log(2.718281828459045)), struct('md:native', mul(-4, 0.0), [-4, 0.0]))`)

| ?V7 |
| --- |
| 3.0e0 |

### md:eval(`add(mul(3, log(2.718281828459045)), struct('md:native', mul(-4, 0.0), [-4, 0.0]))`, ?L93)

| ?L93 |
| --- |
| 3.0e0 |

### md:eval\_args(\[`mul(3, log(2.718281828459045))`, md:native(`mul(-4, 0.0)`, \[-4, 0.0e0\])\], ?M93)

| ?M93 |
| --- |
| \[3.0e0, -0.0e0\] |

### md:eval(`mul(3, log(2.718281828459045))`, ?N93)

| ?N93 |
| --- |
| 3.0e0 |

### md:eval\_args(\[3, `log(2.718281828459045)`\], ?O93)

| ?O93 |
| --- |
| \[3, 1.0e0\] |

### md:apply(mul, \[3, 1.0e0\], ?P93)

| ?P93 |
| --- |
| 3.0e0 |

### md:floats(\[3, 1.0e0\], \[?Q93, ?R93\])

| ?Q93 | ?R93 |
| --- | --- |
| 3.0e0 | 1.0e0 |

### md:apply(add, \[3.0e0, -0.0e0\], ?S93)

| ?S93 |
| --- |
| 3.0e0 |

### md:floats(\[3.0e0, -0.0e0\], \[?T93, ?U93\])

| ?T93 | ?U93 |
| --- | --- |
| 3.0e0 | -0.0e0 |

### md:is(?M8, md:native(`mul(0.018315638888734186, cos(3.0))`, \[0.018315638888734186e0, 3.0e0\]))

| ?M8 |
| --- |
| -0.018132345070290164e0 |

### md:eval(md:native(`mul(0.018315638888734186, cos(3.0))`, \[0.018315638888734186e0, 3.0e0\]), ?V93)

| ?V93 |
| --- |
| -0.018132345070290164e0 |

### md:all\_native(\[0.018315638888734186e0, 3.0e0\])

Yes.

### md:is(?O8, md:native(`mul(0.018315638888734186, sin(3.0))`, \[0.018315638888734186e0, 3.0e0\]))

| ?O8 |
| --- |
| 0.0025847031075997857e0 |

### md:eval(md:native(`mul(0.018315638888734186, sin(3.0))`, \[0.018315638888734186e0, 3.0e0\]), ?W93)

| ?W93 |
| --- |
| 0.0025847031075997857e0 |

### md:is(?G7, `mul(pow(2.718281828459045, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 1.6487212707001282e0 |

### md:eval(`mul(pow(2.718281828459045, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?X93)

| ?X93 |
| --- |
| 1.6487212707001282e0 |

### md:eval\_args(\[`pow(2.718281828459045, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?Y93)

| ?Y93 |
| --- |
| \[1.6487212707001282e0, 1.0e0\] |

### md:eval(`pow(2.718281828459045, decimal(5, 1))`, ?Z93)

| ?Z93 |
| --- |
| 1.6487212707001282e0 |

### md:eval\_args(\[2.718281828459045e0, 0.5\], ?A94)

| ?A94 |
| --- |
| \[2.718281828459045e0, 0.5\] |

### md:apply(pow, \[2.718281828459045e0, 0.5\], ?B94)

| ?B94 |
| --- |
| 1.6487212707001282e0 |

### md:floats(\[2.718281828459045e0, 0.5\], \[?C94, ?D94\])

| ?C94 | ?D94 |
| --- | --- |
| 2.718281828459045e0 | 0.5e0 |

### md:apply(mul, \[1.6487212707001282e0, 1.0e0\], ?E94)

| ?E94 |
| --- |
| 1.6487212707001282e0 |

### md:floats(\[1.6487212707001282e0, 1.0e0\], \[?F94, ?G94\])

| ?F94 | ?G94 |
| --- | --- |
| 1.6487212707001282e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.718281828459045)), struct('md:native', mul(decimal(5, 1), 0.0), [decimal(5, 1), 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.718281828459045)), struct('md:native', mul(decimal(5, 1), 0.0), [decimal(5, 1), 0.0]))`, ?H94)

| ?H94 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.718281828459045))`, md:native(`mul(decimal(5, 1), 0.0)`, \[0.5, 0.0e0\])\], ?I94)

| ?I94 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(1.6487212707001282, cos(0.0))`, \[1.6487212707001282e0, 0.0e0\]))

| ?M8 |
| --- |
| 1.6487212707001282e0 |

### md:eval(md:native(`mul(1.6487212707001282, cos(0.0))`, \[1.6487212707001282e0, 0.0e0\]), ?J94)

| ?J94 |
| --- |
| 1.6487212707001282e0 |

### md:all\_native(\[1.6487212707001282e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(1.6487212707001282, sin(0.0))`, \[1.6487212707001282e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(1.6487212707001282, sin(0.0))`, \[1.6487212707001282e0, 0.0e0\]), ?K94)

| ?K94 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(2.718281828459045, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 15.154262241479259e0 |

### md:eval(`mul(pow(2.718281828459045, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?L94)

| ?L94 |
| --- |
| 15.154262241479259e0 |

### md:eval\_args(\[`pow(2.718281828459045, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?M94)

| ?M94 |
| --- |
| \[15.154262241479259e0, 1.0e0\] |

### md:eval(`pow(2.718281828459045, decimal(2718281828459045, 15))`, ?N94)

| ?N94 |
| --- |
| 15.154262241479259e0 |

### md:eval\_args(\[2.718281828459045e0, 2.718281828459045\], ?O94)

| ?O94 |
| --- |
| \[2.718281828459045e0, 2.718281828459045\] |

### md:apply(pow, \[2.718281828459045e0, 2.718281828459045\], ?P94)

| ?P94 |
| --- |
| 15.154262241479259e0 |

### md:floats(\[2.718281828459045e0, 2.718281828459045\], \[?Q94, ?R94\])

| ?Q94 | ?R94 |
| --- | --- |
| 2.718281828459045e0 | 2.718281828459045e0 |

### md:apply(mul, \[15.154262241479259e0, 1.0e0\], ?S94)

| ?S94 |
| --- |
| 15.154262241479259e0 |

### md:floats(\[15.154262241479259e0, 1.0e0\], \[?T94, ?U94\])

| ?T94 | ?U94 |
| --- | --- |
| 15.154262241479259e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.718281828459045)), struct('md:native', mul(decimal(2718281828459045, 15), 0.0), [decimal(2718281828459045, 15), 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.718281828459045)), struct('md:native', mul(decimal(2718281828459045, 15), 0.0), [decimal(2718281828459045, 15), 0.0]))`, ?V94)

| ?V94 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.718281828459045))`, md:native(`mul(decimal(2718281828459045, 15), 0.0)`, \[2.718281828459045, 0.0e0\])\], ?W94)

| ?W94 |
| --- |
| \[0.0e0, 0.0e0\] |

### md:is(?M8, md:native(`mul(15.154262241479259, cos(0.0))`, \[15.154262241479259e0, 0.0e0\]))

| ?M8 |
| --- |
| 15.154262241479259e0 |

### md:eval(md:native(`mul(15.154262241479259, cos(0.0))`, \[15.154262241479259e0, 0.0e0\]), ?X94)

| ?X94 |
| --- |
| 15.154262241479259e0 |

### md:all\_native(\[15.154262241479259e0, 0.0e0\])

Yes.

### md:is(?O8, md:native(`mul(15.154262241479259, sin(0.0))`, \[15.154262241479259e0, 0.0e0\]))

| ?O8 |
| --- |
| 0.0e0 |

### md:eval(md:native(`mul(15.154262241479259, sin(0.0))`, \[15.154262241479259e0, 0.0e0\]), ?Y94)

| ?Y94 |
| --- |
| 0.0e0 |

### md:is(?G7, `mul(pow(2.718281828459045, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.0))), [decimal(3141592653589793, 15), 0.0]))`)

| ?G7 |
| --- |
| 1.0e0 |

### md:eval(`mul(pow(2.718281828459045, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 0.0))), [decimal(3141592653589793, 15), 0.0]))`, ?Z94)

| ?Z94 |
| --- |
| 1.0e0 |

### md:eval\_args(\[`pow(2.718281828459045, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 0.0)))`, \[3.141592653589793, 0.0e0\])\], ?A95)

| ?A95 |
| --- |
| \[1.0e0, 1.0e0\] |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(2.718281828459045)), struct('md:native', mul(0, 0.0), [0, 0.0]))`)

| ?V7 |
| --- |
| 3.141592653589793e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(2.718281828459045)), struct('md:native', mul(0, 0.0), [0, 0.0]))`, ?B95)

| ?B95 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(2.718281828459045))`, md:native(`mul(0, 0.0)`, \[0, 0.0e0\])\], ?C95)

| ?C95 |
| --- |
| \[3.141592653589793e0, 0.0e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), log(2.718281828459045))`, ?D95)

| ?D95 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[3.141592653589793, `log(2.718281828459045)`\], ?E95)

| ?E95 |
| --- |
| \[3.141592653589793, 1.0e0\] |

### md:apply(mul, \[3.141592653589793, 1.0e0\], ?F95)

| ?F95 |
| --- |
| 3.141592653589793e0 |

### md:floats(\[3.141592653589793, 1.0e0\], \[?G95, ?H95\])

| ?G95 | ?H95 |
| --- | --- |
| 3.141592653589793e0 | 1.0e0 |

### md:apply(add, \[3.141592653589793e0, 0.0e0\], ?I95)

| ?I95 |
| --- |
| 3.141592653589793e0 |

### md:floats(\[3.141592653589793e0, 0.0e0\], \[?J95, ?K95\])

| ?J95 | ?K95 |
| --- | --- |
| 3.141592653589793e0 | 0.0e0 |

### md:is(?G7, `mul(pow(2.718281828459045, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`)

| ?G7 |
| --- |
| 0.20787957635076193e0 |

### md:eval(`mul(pow(2.718281828459045, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 0.0))), [0, 0.0]))`, ?L95)

| ?L95 |
| --- |
| 0.20787957635076193e0 |

### md:eval\_args(\[`pow(2.718281828459045, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, 0.0)))`, \[0, 0.0e0\])\], ?M95)

| ?M95 |
| --- |
| \[0.20787957635076193e0, 1.0e0\] |

### md:eval(`pow(2.718281828459045, decimal(-15707963267948966, 16))`, ?N95)

| ?N95 |
| --- |
| 0.20787957635076193e0 |

### md:eval\_args(\[2.718281828459045e0, -1.5707963267948966\], ?O95)

| ?O95 |
| --- |
| \[2.718281828459045e0, -1.5707963267948966\] |

### md:apply(pow, \[2.718281828459045e0, -1.5707963267948966\], ?P95)

| ?P95 |
| --- |
| 0.20787957635076193e0 |

### md:floats(\[2.718281828459045e0, -1.5707963267948966\], \[?Q95, ?R95\])

| ?Q95 | ?R95 |
| --- | --- |
| 2.718281828459045e0 | -1.5707963267948966e0 |

### md:apply(mul, \[0.20787957635076193e0, 1.0e0\], ?S95)

| ?S95 |
| --- |
| 0.20787957635076193e0 |

### md:floats(\[0.20787957635076193e0, 1.0e0\], \[?T95, ?U95\])

| ?T95 | ?U95 |
| --- | --- |
| 0.20787957635076193e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(2.718281828459045)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.0), [decimal(-15707963267948966, 16), 0.0]))`)

| ?V7 |
| --- |
| 0.0e0 |

### md:eval(`add(mul(0, log(2.718281828459045)), struct('md:native', mul(decimal(-15707963267948966, 16), 0.0), [decimal(-15707963267948966, 16), 0.0]))`, ?V95)

| ?V95 |
| --- |
| 0.0e0 |

### md:eval\_args(\[`mul(0, log(2.718281828459045))`, md:native(`mul(decimal(-15707963267948966, 16), 0.0)`, \[-1.5707963267948966, 0.0e0\])\], ?W95)

| ?W95 |
| --- |
| \[0.0e0, -0.0e0\] |

### md:is(?G7, `mul(pow(3.141592653589793, 1), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 3.141592653589793e0 |

### md:eval(`mul(pow(3.141592653589793, 1), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?X95)

| ?X95 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[`pow(3.141592653589793, 1)`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?Y95)

| ?Y95 |
| --- |
| \[3.141592653589793e0, 1.0e0\] |

### md:eval(`pow(3.141592653589793, 1)`, ?Z95)

| ?Z95 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[3.141592653589793e0, 1\], ?A96)

| ?A96 |
| --- |
| \[3.141592653589793e0, 1\] |

### md:apply(pow, \[3.141592653589793e0, 1\], ?B96)

| ?B96 |
| --- |
| 3.141592653589793e0 |

### md:floats(\[3.141592653589793e0, 1\], \[?C96, ?D96\])

| ?C96 | ?D96 |
| --- | --- |
| 3.141592653589793e0 | 1.0e0 |

### md:apply(mul, \[3.141592653589793e0, 1.0e0\], ?E96)

| ?E96 |
| --- |
| 3.141592653589793e0 |

### md:floats(\[3.141592653589793e0, 1.0e0\], \[?F96, ?G96\])

| ?F96 | ?G96 |
| --- | --- |
| 3.141592653589793e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(3.141592653589793)), struct('md:native', mul(1, 1.5707963267948966), [1, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 1.5707963267948966e0 |

### md:eval(`add(mul(0, log(3.141592653589793)), struct('md:native', mul(1, 1.5707963267948966), [1, 1.5707963267948966]))`, ?H96)

| ?H96 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[`mul(0, log(3.141592653589793))`, md:native(`mul(1, 1.5707963267948966)`, \[1, 1.5707963267948966e0\])\], ?I96)

| ?I96 |
| --- |
| \[0.0e0, 1.5707963267948966e0\] |

### md:eval(`mul(0, log(3.141592653589793))`, ?J96)

| ?J96 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0, `log(3.141592653589793)`\], ?K96)

| ?K96 |
| --- |
| \[0, 1.1447298858494002e0\] |

### md:eval(`log(3.141592653589793)`, ?L96)

| ?L96 |
| --- |
| 1.1447298858494002e0 |

### md:eval\_args(\[3.141592653589793e0\], ?M96)

| ?M96 |
| --- |
| \[3.141592653589793e0\] |

### md:apply(log, \[3.141592653589793e0\], ?N96)

| ?N96 |
| --- |
| 1.1447298858494002e0 |

### md:apply(mul, \[0, 1.1447298858494002e0\], ?O96)

| ?O96 |
| --- |
| 0.0e0 |

### md:floats(\[0, 1.1447298858494002e0\], \[?P96, ?Q96\])

| ?P96 | ?Q96 |
| --- | --- |
| 0.0e0 | 1.1447298858494002e0 |

### md:floats(\[1.1447298858494002e0\], \[?R96\])

| ?R96 |
| --- |
| 1.1447298858494002e0 |

### md:is(?M8, md:native(`mul(3.141592653589793, cos(1.5707963267948966))`, \[3.141592653589793e0, 1.5707963267948966e0\]))

| ?M8 |
| --- |
| 1.9236706937217898e-16 |

### md:eval(md:native(`mul(3.141592653589793, cos(1.5707963267948966))`, \[3.141592653589793e0, 1.5707963267948966e0\]), ?S96)

| ?S96 |
| --- |
| 1.9236706937217898e-16 |

### md:all\_native(\[3.141592653589793e0, 1.5707963267948966e0\])

Yes.

### md:is(?O8, md:native(`mul(3.141592653589793, sin(1.5707963267948966))`, \[3.141592653589793e0, 1.5707963267948966e0\]))

| ?O8 |
| --- |
| 3.141592653589793e0 |

### md:eval(md:native(`mul(3.141592653589793, sin(1.5707963267948966))`, \[3.141592653589793e0, 1.5707963267948966e0\]), ?T96)

| ?T96 |
| --- |
| 3.141592653589793e0 |

### md:is(?G7, `mul(pow(3.141592653589793, 2), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 9.869604401089358e0 |

### md:eval(`mul(pow(3.141592653589793, 2), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?U96)

| ?U96 |
| --- |
| 9.869604401089358e0 |

### md:eval\_args(\[`pow(3.141592653589793, 2)`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?V96)

| ?V96 |
| --- |
| \[9.869604401089358e0, 1.0e0\] |

### md:eval(`pow(3.141592653589793, 2)`, ?W96)

| ?W96 |
| --- |
| 9.869604401089358e0 |

### md:eval\_args(\[3.141592653589793e0, 2\], ?X96)

| ?X96 |
| --- |
| \[3.141592653589793e0, 2\] |

### md:apply(pow, \[3.141592653589793e0, 2\], ?Y96)

| ?Y96 |
| --- |
| 9.869604401089358e0 |

### md:floats(\[3.141592653589793e0, 2\], \[?Z96, ?A97\])

| ?Z96 | ?A97 |
| --- | --- |
| 3.141592653589793e0 | 2.0e0 |

### md:apply(mul, \[9.869604401089358e0, 1.0e0\], ?B97)

| ?B97 |
| --- |
| 9.869604401089358e0 |

### md:floats(\[9.869604401089358e0, 1.0e0\], \[?C97, ?D97\])

| ?C97 | ?D97 |
| --- | --- |
| 9.869604401089358e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(3.141592653589793)), struct('md:native', mul(2, 1.5707963267948966), [2, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 3.141592653589793e0 |

### md:eval(`add(mul(0, log(3.141592653589793)), struct('md:native', mul(2, 1.5707963267948966), [2, 1.5707963267948966]))`, ?E97)

| ?E97 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[`mul(0, log(3.141592653589793))`, md:native(`mul(2, 1.5707963267948966)`, \[2, 1.5707963267948966e0\])\], ?F97)

| ?F97 |
| --- |
| \[0.0e0, 3.141592653589793e0\] |

### md:is(?M8, md:native(`mul(9.869604401089358, cos(3.141592653589793))`, \[9.869604401089358e0, 3.141592653589793e0\]))

| ?M8 |
| --- |
| -9.869604401089358e0 |

### md:eval(md:native(`mul(9.869604401089358, cos(3.141592653589793))`, \[9.869604401089358e0, 3.141592653589793e0\]), ?G97)

| ?G97 |
| --- |
| -9.869604401089358e0 |

### md:all\_native(\[9.869604401089358e0, 3.141592653589793e0\])

Yes.

### md:is(?O8, md:native(`mul(9.869604401089358, sin(3.141592653589793))`, \[9.869604401089358e0, 3.141592653589793e0\]))

| ?O8 |
| --- |
| 1.2086779438644711e-15 |

### md:eval(md:native(`mul(9.869604401089358, sin(3.141592653589793))`, \[9.869604401089358e0, 3.141592653589793e0\]), ?H97)

| ?H97 |
| --- |
| 1.2086779438644711e-15 |

### md:is(?G7, `mul(pow(3.141592653589793, 0), struct('md:native', exp(sub(0, mul(1, 1.5707963267948966))), [1, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.20787957635076193e0 |

### md:eval(`mul(pow(3.141592653589793, 0), struct('md:native', exp(sub(0, mul(1, 1.5707963267948966))), [1, 1.5707963267948966]))`, ?I97)

| ?I97 |
| --- |
| 0.20787957635076193e0 |

### md:eval\_args(\[`pow(3.141592653589793, 0)`, md:native(`exp(sub(0, mul(1, 1.5707963267948966)))`, \[1, 1.5707963267948966e0\])\], ?J97)

| ?J97 |
| --- |
| \[1.0e0, 0.20787957635076193e0\] |

### md:eval(`pow(3.141592653589793, 0)`, ?K97)

| ?K97 |
| --- |
| 1.0e0 |

### md:eval\_args(\[3.141592653589793e0, 0\], ?L97)

| ?L97 |
| --- |
| \[3.141592653589793e0, 0\] |

### md:apply(pow, \[3.141592653589793e0, 0\], ?M97)

| ?M97 |
| --- |
| 1.0e0 |

### md:floats(\[3.141592653589793e0, 0\], \[?N97, ?O97\])

| ?N97 | ?O97 |
| --- | --- |
| 3.141592653589793e0 | 0.0e0 |

### md:is(?V7, `add(mul(1, log(3.141592653589793)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 1.1447298858494002e0 |

### md:eval(`add(mul(1, log(3.141592653589793)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`, ?P97)

| ?P97 |
| --- |
| 1.1447298858494002e0 |

### md:eval\_args(\[`mul(1, log(3.141592653589793))`, md:native(`mul(0, 1.5707963267948966)`, \[0, 1.5707963267948966e0\])\], ?Q97)

| ?Q97 |
| --- |
| \[1.1447298858494002e0, 0.0e0\] |

### md:eval(`mul(1, log(3.141592653589793))`, ?R97)

| ?R97 |
| --- |
| 1.1447298858494002e0 |

### md:eval\_args(\[1, `log(3.141592653589793)`\], ?S97)

| ?S97 |
| --- |
| \[1, 1.1447298858494002e0\] |

### md:apply(mul, \[1, 1.1447298858494002e0\], ?T97)

| ?T97 |
| --- |
| 1.1447298858494002e0 |

### md:floats(\[1, 1.1447298858494002e0\], \[?U97, ?V97\])

| ?U97 | ?V97 |
| --- | --- |
| 1.0e0 | 1.1447298858494002e0 |

### md:apply(add, \[1.1447298858494002e0, 0.0e0\], ?W97)

| ?W97 |
| --- |
| 1.1447298858494002e0 |

### md:floats(\[1.1447298858494002e0, 0.0e0\], \[?X97, ?Y97\])

| ?X97 | ?Y97 |
| --- | --- |
| 1.1447298858494002e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(0.20787957635076193, cos(1.1447298858494002))`, \[0.20787957635076193e0, 1.1447298858494002e0\]))

| ?M8 |
| --- |
| 0.08591499000430934e0 |

### md:eval(md:native(`mul(0.20787957635076193, cos(1.1447298858494002))`, \[0.20787957635076193e0, 1.1447298858494002e0\]), ?Z97)

| ?Z97 |
| --- |
| 0.08591499000430934e0 |

### md:all\_native(\[0.20787957635076193e0, 1.1447298858494002e0\])

Yes.

### md:is(?O8, md:native(`mul(0.20787957635076193, sin(1.1447298858494002))`, \[0.20787957635076193e0, 1.1447298858494002e0\]))

| ?O8 |
| --- |
| 0.18929483024195798e0 |

### md:eval(md:native(`mul(0.20787957635076193, sin(1.1447298858494002))`, \[0.20787957635076193e0, 1.1447298858494002e0\]), ?A98)

| ?A98 |
| --- |
| 0.18929483024195798e0 |

### md:is(?G7, `mul(pow(3.141592653589793, -1), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.3183098861837907e0 |

### md:eval(`mul(pow(3.141592653589793, -1), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?B98)

| ?B98 |
| --- |
| 0.3183098861837907e0 |

### md:eval\_args(\[`pow(3.141592653589793, -1)`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?C98)

| ?C98 |
| --- |
| \[0.3183098861837907e0, 1.0e0\] |

### md:eval(`pow(3.141592653589793, -1)`, ?D98)

| ?D98 |
| --- |
| 0.3183098861837907e0 |

### md:eval\_args(\[3.141592653589793e0, -1\], ?E98)

| ?E98 |
| --- |
| \[3.141592653589793e0, -1\] |

### md:apply(pow, \[3.141592653589793e0, -1\], ?F98)

| ?F98 |
| --- |
| 0.3183098861837907e0 |

### md:floats(\[3.141592653589793e0, -1\], \[?G98, ?H98\])

| ?G98 | ?H98 |
| --- | --- |
| 3.141592653589793e0 | -1.0e0 |

### md:apply(mul, \[0.3183098861837907e0, 1.0e0\], ?I98)

| ?I98 |
| --- |
| 0.3183098861837907e0 |

### md:floats(\[0.3183098861837907e0, 1.0e0\], \[?J98, ?K98\])

| ?J98 | ?K98 |
| --- | --- |
| 0.3183098861837907e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(3.141592653589793)), struct('md:native', mul(-1, 1.5707963267948966), [-1, 1.5707963267948966]))`)

| ?V7 |
| --- |
| -1.5707963267948966e0 |

### md:eval(`add(mul(0, log(3.141592653589793)), struct('md:native', mul(-1, 1.5707963267948966), [-1, 1.5707963267948966]))`, ?L98)

| ?L98 |
| --- |
| -1.5707963267948966e0 |

### md:eval\_args(\[`mul(0, log(3.141592653589793))`, md:native(`mul(-1, 1.5707963267948966)`, \[-1, 1.5707963267948966e0\])\], ?M98)

| ?M98 |
| --- |
| \[0.0e0, -1.5707963267948966e0\] |

### md:is(?M8, md:native(`mul(0.3183098861837907, cos(-1.5707963267948966))`, \[0.3183098861837907e0, -1.5707963267948966e0\]))

| ?M8 |
| --- |
| 1.9490859162596877e-17 |

### md:eval(md:native(`mul(0.3183098861837907, cos(-1.5707963267948966))`, \[0.3183098861837907e0, -1.5707963267948966e0\]), ?N98)

| ?N98 |
| --- |
| 1.9490859162596877e-17 |

### md:all\_native(\[0.3183098861837907e0, -1.5707963267948966e0\])

Yes.

### md:is(?O8, md:native(`mul(0.3183098861837907, sin(-1.5707963267948966))`, \[0.3183098861837907e0, -1.5707963267948966e0\]))

| ?O8 |
| --- |
| -0.3183098861837907e0 |

### md:eval(md:native(`mul(0.3183098861837907, sin(-1.5707963267948966))`, \[0.3183098861837907e0, -1.5707963267948966e0\]), ?O98)

| ?O98 |
| --- |
| -0.3183098861837907e0 |

### md:is(?G7, `mul(pow(3.141592653589793, 0), struct('md:native', exp(sub(0, mul(-1, 1.5707963267948966))), [-1, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 4.810477380965351e0 |

### md:eval(`mul(pow(3.141592653589793, 0), struct('md:native', exp(sub(0, mul(-1, 1.5707963267948966))), [-1, 1.5707963267948966]))`, ?P98)

| ?P98 |
| --- |
| 4.810477380965351e0 |

### md:eval\_args(\[`pow(3.141592653589793, 0)`, md:native(`exp(sub(0, mul(-1, 1.5707963267948966)))`, \[-1, 1.5707963267948966e0\])\], ?Q98)

| ?Q98 |
| --- |
| \[1.0e0, 4.810477380965351e0\] |

### md:is(?V7, `add(mul(-1, log(3.141592653589793)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`)

| ?V7 |
| --- |
| -1.1447298858494002e0 |

### md:eval(`add(mul(-1, log(3.141592653589793)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`, ?R98)

| ?R98 |
| --- |
| -1.1447298858494002e0 |

### md:eval\_args(\[`mul(-1, log(3.141592653589793))`, md:native(`mul(0, 1.5707963267948966)`, \[0, 1.5707963267948966e0\])\], ?S98)

| ?S98 |
| --- |
| \[-1.1447298858494002e0, 0.0e0\] |

### md:eval(`mul(-1, log(3.141592653589793))`, ?T98)

| ?T98 |
| --- |
| -1.1447298858494002e0 |

### md:eval\_args(\[-1, `log(3.141592653589793)`\], ?U98)

| ?U98 |
| --- |
| \[-1, 1.1447298858494002e0\] |

### md:apply(mul, \[-1, 1.1447298858494002e0\], ?V98)

| ?V98 |
| --- |
| -1.1447298858494002e0 |

### md:floats(\[-1, 1.1447298858494002e0\], \[?W98, ?X98\])

| ?W98 | ?X98 |
| --- | --- |
| -1.0e0 | 1.1447298858494002e0 |

### md:apply(add, \[-1.1447298858494002e0, 0.0e0\], ?Y98)

| ?Y98 |
| --- |
| -1.1447298858494002e0 |

### md:floats(\[-1.1447298858494002e0, 0.0e0\], \[?Z98, ?A99\])

| ?Z98 | ?A99 |
| --- | --- |
| -1.1447298858494002e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(4.810477380965351, cos(-1.1447298858494002))`, \[4.810477380965351e0, -1.1447298858494002e0\]))

| ?M8 |
| --- |
| 1.9881323762380254e0 |

### md:eval(md:native(`mul(4.810477380965351, cos(-1.1447298858494002))`, \[4.810477380965351e0, -1.1447298858494002e0\]), ?B99)

| ?B99 |
| --- |
| 1.9881323762380254e0 |

### md:all\_native(\[4.810477380965351e0, -1.1447298858494002e0\])

Yes.

### md:is(?O8, md:native(`mul(4.810477380965351, sin(-1.1447298858494002))`, \[4.810477380965351e0, -1.1447298858494002e0\]))

| ?O8 |
| --- |
| -4.380413483603278e0 |

### md:eval(md:native(`mul(4.810477380965351, sin(-1.1447298858494002))`, \[4.810477380965351e0, -1.1447298858494002e0\]), ?C99)

| ?C99 |
| --- |
| -4.380413483603278e0 |

### md:is(?G7, `mul(pow(3.141592653589793, 2), struct('md:native', exp(sub(0, mul(1, 1.5707963267948966))), [1, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 2.0516891816480713e0 |

### md:eval(`mul(pow(3.141592653589793, 2), struct('md:native', exp(sub(0, mul(1, 1.5707963267948966))), [1, 1.5707963267948966]))`, ?D99)

| ?D99 |
| --- |
| 2.0516891816480713e0 |

### md:eval\_args(\[`pow(3.141592653589793, 2)`, md:native(`exp(sub(0, mul(1, 1.5707963267948966)))`, \[1, 1.5707963267948966e0\])\], ?E99)

| ?E99 |
| --- |
| \[9.869604401089358e0, 0.20787957635076193e0\] |

### md:apply(mul, \[9.869604401089358e0, 0.20787957635076193e0\], ?F99)

| ?F99 |
| --- |
| 2.0516891816480713e0 |

### md:floats(\[9.869604401089358e0, 0.20787957635076193e0\], \[?G99, ?H99\])

| ?G99 | ?H99 |
| --- | --- |
| 9.869604401089358e0 | 0.20787957635076193e0 |

### md:is(?V7, `add(mul(1, log(3.141592653589793)), struct('md:native', mul(2, 1.5707963267948966), [2, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 4.286322539439193e0 |

### md:eval(`add(mul(1, log(3.141592653589793)), struct('md:native', mul(2, 1.5707963267948966), [2, 1.5707963267948966]))`, ?I99)

| ?I99 |
| --- |
| 4.286322539439193e0 |

### md:eval\_args(\[`mul(1, log(3.141592653589793))`, md:native(`mul(2, 1.5707963267948966)`, \[2, 1.5707963267948966e0\])\], ?J99)

| ?J99 |
| --- |
| \[1.1447298858494002e0, 3.141592653589793e0\] |

### md:apply(add, \[1.1447298858494002e0, 3.141592653589793e0\], ?K99)

| ?K99 |
| --- |
| 4.286322539439193e0 |

### md:floats(\[1.1447298858494002e0, 3.141592653589793e0\], \[?L99, ?M99\])

| ?L99 | ?M99 |
| --- | --- |
| 1.1447298858494002e0 | 3.141592653589793e0 |

### md:is(?M8, md:native(`mul(2.0516891816480713, cos(4.286322539439193))`, \[2.0516891816480713e0, 4.286322539439193e0\]))

| ?M8 |
| --- |
| -0.8479469634660805e0 |

### md:eval(md:native(`mul(2.0516891816480713, cos(4.286322539439193))`, \[2.0516891816480713e0, 4.286322539439193e0\]), ?N99)

| ?N99 |
| --- |
| -0.8479469634660805e0 |

### md:all\_native(\[2.0516891816480713e0, 4.286322539439193e0\])

Yes.

### md:is(?O8, md:native(`mul(2.0516891816480713, sin(4.286322539439193))`, \[2.0516891816480713e0, 4.286322539439193e0\]))

| ?O8 |
| --- |
| -1.8682650896594912e0 |

### md:eval(md:native(`mul(2.0516891816480713, sin(4.286322539439193))`, \[2.0516891816480713e0, 4.286322539439193e0\]), ?O99)

| ?O99 |
| --- |
| -1.8682650896594912e0 |

### md:is(?G7, `mul(pow(3.141592653589793, -2), struct('md:native', exp(sub(0, mul(-1, 1.5707963267948966))), [-1, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.4874032621241024e0 |

### md:eval(`mul(pow(3.141592653589793, -2), struct('md:native', exp(sub(0, mul(-1, 1.5707963267948966))), [-1, 1.5707963267948966]))`, ?P99)

| ?P99 |
| --- |
| 0.4874032621241024e0 |

### md:eval\_args(\[`pow(3.141592653589793, -2)`, md:native(`exp(sub(0, mul(-1, 1.5707963267948966)))`, \[-1, 1.5707963267948966e0\])\], ?Q99)

| ?Q99 |
| --- |
| \[0.10132118364233778e0, 4.810477380965351e0\] |

### md:eval(`pow(3.141592653589793, -2)`, ?R99)

| ?R99 |
| --- |
| 0.10132118364233778e0 |

### md:eval\_args(\[3.141592653589793e0, -2\], ?S99)

| ?S99 |
| --- |
| \[3.141592653589793e0, -2\] |

### md:apply(pow, \[3.141592653589793e0, -2\], ?T99)

| ?T99 |
| --- |
| 0.10132118364233778e0 |

### md:floats(\[3.141592653589793e0, -2\], \[?U99, ?V99\])

| ?U99 | ?V99 |
| --- | --- |
| 3.141592653589793e0 | -2.0e0 |

### md:apply(mul, \[0.10132118364233778e0, 4.810477380965351e0\], ?W99)

| ?W99 |
| --- |
| 0.4874032621241024e0 |

### md:floats(\[0.10132118364233778e0, 4.810477380965351e0\], \[?X99, ?Y99\])

| ?X99 | ?Y99 |
| --- | --- |
| 0.10132118364233778e0 | 4.810477380965351e0 |

### md:is(?V7, `add(mul(-1, log(3.141592653589793)), struct('md:native', mul(-2, 1.5707963267948966), [-2, 1.5707963267948966]))`)

| ?V7 |
| --- |
| -4.286322539439193e0 |

### md:eval(`add(mul(-1, log(3.141592653589793)), struct('md:native', mul(-2, 1.5707963267948966), [-2, 1.5707963267948966]))`, ?Z99)

| ?Z99 |
| --- |
| -4.286322539439193e0 |

### md:eval\_args(\[`mul(-1, log(3.141592653589793))`, md:native(`mul(-2, 1.5707963267948966)`, \[-2, 1.5707963267948966e0\])\], ?A100)

| ?A100 |
| --- |
| \[-1.1447298858494002e0, -3.141592653589793e0\] |

### md:apply(add, \[-1.1447298858494002e0, -3.141592653589793e0\], ?B100)

| ?B100 |
| --- |
| -4.286322539439193e0 |

### md:floats(\[-1.1447298858494002e0, -3.141592653589793e0\], \[?C100, ?D100\])

| ?C100 | ?D100 |
| --- | --- |
| -1.1447298858494002e0 | -3.141592653589793e0 |

### md:is(?M8, md:native(`mul(0.4874032621241024, cos(-4.286322539439193))`, \[0.4874032621241024e0, -4.286322539439193e0\]))

| ?M8 |
| --- |
| -0.2014399255980905e0 |

### md:eval(md:native(`mul(0.4874032621241024, cos(-4.286322539439193))`, \[0.4874032621241024e0, -4.286322539439193e0\]), ?E100)

| ?E100 |
| --- |
| -0.2014399255980905e0 |

### md:all\_native(\[0.4874032621241024e0, -4.286322539439193e0\])

Yes.

### md:is(?O8, md:native(`mul(0.4874032621241024, sin(-4.286322539439193))`, \[0.4874032621241024e0, -4.286322539439193e0\]))

| ?O8 |
| --- |
| 0.44382867900154027e0 |

### md:eval(md:native(`mul(0.4874032621241024, sin(-4.286322539439193))`, \[0.4874032621241024e0, -4.286322539439193e0\]), ?F100)

| ?F100 |
| --- |
| 0.44382867900154027e0 |

### md:is(?G7, `mul(pow(3.141592653589793, 3), struct('md:native', exp(sub(0, mul(4, 1.5707963267948966))), [4, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.057902446023952815e0 |

### md:eval(`mul(pow(3.141592653589793, 3), struct('md:native', exp(sub(0, mul(4, 1.5707963267948966))), [4, 1.5707963267948966]))`, ?G100)

| ?G100 |
| --- |
| 0.057902446023952815e0 |

### md:eval\_args(\[`pow(3.141592653589793, 3)`, md:native(`exp(sub(0, mul(4, 1.5707963267948966)))`, \[4, 1.5707963267948966e0\])\], ?H100)

| ?H100 |
| --- |
| \[31.006276680299816e0, 0.0018674427317079893e0\] |

### md:eval(`pow(3.141592653589793, 3)`, ?I100)

| ?I100 |
| --- |
| 31.006276680299816e0 |

### md:eval\_args(\[3.141592653589793e0, 3\], ?J100)

| ?J100 |
| --- |
| \[3.141592653589793e0, 3\] |

### md:apply(pow, \[3.141592653589793e0, 3\], ?K100)

| ?K100 |
| --- |
| 31.006276680299816e0 |

### md:floats(\[3.141592653589793e0, 3\], \[?L100, ?M100\])

| ?L100 | ?M100 |
| --- | --- |
| 3.141592653589793e0 | 3.0e0 |

### md:apply(mul, \[31.006276680299816e0, 0.0018674427317079893e0\], ?N100)

| ?N100 |
| --- |
| 0.057902446023952815e0 |

### md:floats(\[31.006276680299816e0, 0.0018674427317079893e0\], \[?O100, ?P100\])

| ?O100 | ?P100 |
| --- | --- |
| 31.006276680299816e0 | 0.0018674427317079893e0 |

### md:is(?V7, `add(mul(4, log(3.141592653589793)), struct('md:native', mul(3, 1.5707963267948966), [3, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 9.291308523782291e0 |

### md:eval(`add(mul(4, log(3.141592653589793)), struct('md:native', mul(3, 1.5707963267948966), [3, 1.5707963267948966]))`, ?Q100)

| ?Q100 |
| --- |
| 9.291308523782291e0 |

### md:eval\_args(\[`mul(4, log(3.141592653589793))`, md:native(`mul(3, 1.5707963267948966)`, \[3, 1.5707963267948966e0\])\], ?R100)

| ?R100 |
| --- |
| \[4.578919543397601e0, 4.71238898038469e0\] |

### md:eval(`mul(4, log(3.141592653589793))`, ?S100)

| ?S100 |
| --- |
| 4.578919543397601e0 |

### md:eval\_args(\[4, `log(3.141592653589793)`\], ?T100)

| ?T100 |
| --- |
| \[4, 1.1447298858494002e0\] |

### md:apply(mul, \[4, 1.1447298858494002e0\], ?U100)

| ?U100 |
| --- |
| 4.578919543397601e0 |

### md:floats(\[4, 1.1447298858494002e0\], \[?V100, ?W100\])

| ?V100 | ?W100 |
| --- | --- |
| 4.0e0 | 1.1447298858494002e0 |

### md:apply(add, \[4.578919543397601e0, 4.71238898038469e0\], ?X100)

| ?X100 |
| --- |
| 9.291308523782291e0 |

### md:floats(\[4.578919543397601e0, 4.71238898038469e0\], \[?Y100, ?Z100\])

| ?Y100 | ?Z100 |
| --- | --- |
| 4.578919543397601e0 | 4.71238898038469e0 |

### md:is(?M8, md:native(`mul(0.057902446023952815, cos(9.291308523782291))`, \[0.057902446023952815e0, 9.291308523782291e0\]))

| ?M8 |
| --- |
| -0.05738747147896843e0 |

### md:eval(md:native(`mul(0.057902446023952815, cos(9.291308523782291))`, \[0.057902446023952815e0, 9.291308523782291e0\]), ?A101)

| ?A101 |
| --- |
| -0.05738747147896843e0 |

### md:all\_native(\[0.057902446023952815e0, 9.291308523782291e0\])

Yes.

### md:is(?O8, md:native(`mul(0.057902446023952815, sin(9.291308523782291))`, \[0.057902446023952815e0, 9.291308523782291e0\]))

| ?O8 |
| --- |
| 0.007705282136778228e0 |

### md:eval(md:native(`mul(0.057902446023952815, sin(9.291308523782291))`, \[0.057902446023952815e0, 9.291308523782291e0\]), ?B101)

| ?B101 |
| --- |
| 0.007705282136778228e0 |

### md:is(?G7, `mul(pow(3.141592653589793, -4), struct('md:native', exp(sub(0, mul(3, 1.5707963267948966))), [3, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 9.222230621157984e-05 |

### md:eval(`mul(pow(3.141592653589793, -4), struct('md:native', exp(sub(0, mul(3, 1.5707963267948966))), [3, 1.5707963267948966]))`, ?C101)

| ?C101 |
| --- |
| 9.222230621157984e-05 |

### md:eval\_args(\[`pow(3.141592653589793, -4)`, md:native(`exp(sub(0, mul(3, 1.5707963267948966)))`, \[3, 1.5707963267948966e0\])\], ?D101)

| ?D101 |
| --- |
| \[0.010265982254684336e0, 0.008983291021129429e0\] |

### md:eval(`pow(3.141592653589793, -4)`, ?E101)

| ?E101 |
| --- |
| 0.010265982254684336e0 |

### md:eval\_args(\[3.141592653589793e0, -4\], ?F101)

| ?F101 |
| --- |
| \[3.141592653589793e0, -4\] |

### md:apply(pow, \[3.141592653589793e0, -4\], ?G101)

| ?G101 |
| --- |
| 0.010265982254684336e0 |

### md:floats(\[3.141592653589793e0, -4\], \[?H101, ?I101\])

| ?H101 | ?I101 |
| --- | --- |
| 3.141592653589793e0 | -4.0e0 |

### md:apply(mul, \[0.010265982254684336e0, 0.008983291021129429e0\], ?J101)

| ?J101 |
| --- |
| 9.222230621157984e-05 |

### md:floats(\[0.010265982254684336e0, 0.008983291021129429e0\], \[?K101, ?L101\])

| ?K101 | ?L101 |
| --- | --- |
| 0.010265982254684336e0 | 0.008983291021129429e0 |

### md:is(?V7, `add(mul(3, log(3.141592653589793)), struct('md:native', mul(-4, 1.5707963267948966), [-4, 1.5707963267948966]))`)

| ?V7 |
| --- |
| -2.8489956496313855e0 |

### md:eval(`add(mul(3, log(3.141592653589793)), struct('md:native', mul(-4, 1.5707963267948966), [-4, 1.5707963267948966]))`, ?M101)

| ?M101 |
| --- |
| -2.8489956496313855e0 |

### md:eval\_args(\[`mul(3, log(3.141592653589793))`, md:native(`mul(-4, 1.5707963267948966)`, \[-4, 1.5707963267948966e0\])\], ?N101)

| ?N101 |
| --- |
| \[3.4341896575482007e0, -6.283185307179586e0\] |

### md:eval(`mul(3, log(3.141592653589793))`, ?O101)

| ?O101 |
| --- |
| 3.4341896575482007e0 |

### md:eval\_args(\[3, `log(3.141592653589793)`\], ?P101)

| ?P101 |
| --- |
| \[3, 1.1447298858494002e0\] |

### md:apply(mul, \[3, 1.1447298858494002e0\], ?Q101)

| ?Q101 |
| --- |
| 3.4341896575482007e0 |

### md:floats(\[3, 1.1447298858494002e0\], \[?R101, ?S101\])

| ?R101 | ?S101 |
| --- | --- |
| 3.0e0 | 1.1447298858494002e0 |

### md:apply(add, \[3.4341896575482007e0, -6.283185307179586e0\], ?T101)

| ?T101 |
| --- |
| -2.8489956496313855e0 |

### md:floats(\[3.4341896575482007e0, -6.283185307179586e0\], \[?U101, ?V101\])

| ?U101 | ?V101 |
| --- | --- |
| 3.4341896575482007e0 | -6.283185307179586e0 |

### md:is(?M8, md:native(`mul(9.222230621157984e-05, cos(-2.8489956496313855))`, \[9.222230621157984e-05, -2.8489956496313855e0\]))

| ?M8 |
| --- |
| -8.830267614011255e-05 |

### md:eval(md:native(`mul(9.222230621157984e-05, cos(-2.8489956496313855))`, \[9.222230621157984e-05, -2.8489956496313855e0\]), ?W101)

| ?W101 |
| --- |
| -8.830267614011255e-05 |

### md:all\_native(\[9.222230621157984e-05, -2.8489956496313855e0\])

Yes.

### md:is(?O8, md:native(`mul(9.222230621157984e-05, sin(-2.8489956496313855))`, \[9.222230621157984e-05, -2.8489956496313855e0\]))

| ?O8 |
| --- |
| -2.6600585510037108e-05 |

### md:eval(md:native(`mul(9.222230621157984e-05, sin(-2.8489956496313855))`, \[9.222230621157984e-05, -2.8489956496313855e0\]), ?X101)

| ?X101 |
| --- |
| -2.6600585510037108e-05 |

### md:is(?G7, `mul(pow(3.141592653589793, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 1.7724538509055159e0 |

### md:eval(`mul(pow(3.141592653589793, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?Y101)

| ?Y101 |
| --- |
| 1.7724538509055159e0 |

### md:eval\_args(\[`pow(3.141592653589793, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?Z101)

| ?Z101 |
| --- |
| \[1.7724538509055159e0, 1.0e0\] |

### md:eval(`pow(3.141592653589793, decimal(5, 1))`, ?A102)

| ?A102 |
| --- |
| 1.7724538509055159e0 |

### md:eval\_args(\[3.141592653589793e0, 0.5\], ?B102)

| ?B102 |
| --- |
| \[3.141592653589793e0, 0.5\] |

### md:apply(pow, \[3.141592653589793e0, 0.5\], ?C102)

| ?C102 |
| --- |
| 1.7724538509055159e0 |

### md:floats(\[3.141592653589793e0, 0.5\], \[?D102, ?E102\])

| ?D102 | ?E102 |
| --- | --- |
| 3.141592653589793e0 | 0.5e0 |

### md:apply(mul, \[1.7724538509055159e0, 1.0e0\], ?F102)

| ?F102 |
| --- |
| 1.7724538509055159e0 |

### md:floats(\[1.7724538509055159e0, 1.0e0\], \[?G102, ?H102\])

| ?G102 | ?H102 |
| --- | --- |
| 1.7724538509055159e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(3.141592653589793)), struct('md:native', mul(decimal(5, 1), 1.5707963267948966), [decimal(5, 1), 1.5707963267948966]))`)

| ?V7 |
| --- |
| 0.7853981633974483e0 |

### md:eval(`add(mul(0, log(3.141592653589793)), struct('md:native', mul(decimal(5, 1), 1.5707963267948966), [decimal(5, 1), 1.5707963267948966]))`, ?I102)

| ?I102 |
| --- |
| 0.7853981633974483e0 |

### md:eval\_args(\[`mul(0, log(3.141592653589793))`, md:native(`mul(decimal(5, 1), 1.5707963267948966)`, \[0.5, 1.5707963267948966e0\])\], ?J102)

| ?J102 |
| --- |
| \[0.0e0, 0.7853981633974483e0\] |

### md:is(?M8, md:native(`mul(1.7724538509055159, cos(0.7853981633974483))`, \[1.7724538509055159e0, 0.7853981633974483e0\]))

| ?M8 |
| --- |
| 1.2533141373155003e0 |

### md:eval(md:native(`mul(1.7724538509055159, cos(0.7853981633974483))`, \[1.7724538509055159e0, 0.7853981633974483e0\]), ?K102)

| ?K102 |
| --- |
| 1.2533141373155003e0 |

### md:all\_native(\[1.7724538509055159e0, 0.7853981633974483e0\])

Yes.

### md:is(?O8, md:native(`mul(1.7724538509055159, sin(0.7853981633974483))`, \[1.7724538509055159e0, 0.7853981633974483e0\]))

| ?O8 |
| --- |
| 1.2533141373155001e0 |

### md:eval(md:native(`mul(1.7724538509055159, sin(0.7853981633974483))`, \[1.7724538509055159e0, 0.7853981633974483e0\]), ?L102)

| ?L102 |
| --- |
| 1.2533141373155001e0 |

### md:is(?G7, `mul(pow(3.141592653589793, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 22.45915771836104e0 |

### md:eval(`mul(pow(3.141592653589793, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?M102)

| ?M102 |
| --- |
| 22.45915771836104e0 |

### md:eval\_args(\[`pow(3.141592653589793, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?N102)

| ?N102 |
| --- |
| \[22.45915771836104e0, 1.0e0\] |

### md:eval(`pow(3.141592653589793, decimal(2718281828459045, 15))`, ?O102)

| ?O102 |
| --- |
| 22.45915771836104e0 |

### md:eval\_args(\[3.141592653589793e0, 2.718281828459045\], ?P102)

| ?P102 |
| --- |
| \[3.141592653589793e0, 2.718281828459045\] |

### md:apply(pow, \[3.141592653589793e0, 2.718281828459045\], ?Q102)

| ?Q102 |
| --- |
| 22.45915771836104e0 |

### md:floats(\[3.141592653589793e0, 2.718281828459045\], \[?R102, ?S102\])

| ?R102 | ?S102 |
| --- | --- |
| 3.141592653589793e0 | 2.718281828459045e0 |

### md:apply(mul, \[22.45915771836104e0, 1.0e0\], ?T102)

| ?T102 |
| --- |
| 22.45915771836104e0 |

### md:floats(\[22.45915771836104e0, 1.0e0\], \[?U102, ?V102\])

| ?U102 | ?V102 |
| --- | --- |
| 22.45915771836104e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(3.141592653589793)), struct('md:native', mul(decimal(2718281828459045, 15), 1.5707963267948966), [decimal(2718281828459045, 15), 1.5707963267948966]))`)

| ?V7 |
| --- |
| 4.269867111336783e0 |

### md:eval(`add(mul(0, log(3.141592653589793)), struct('md:native', mul(decimal(2718281828459045, 15), 1.5707963267948966), [decimal(2718281828459045, 15), 1.5707963267948966]))`, ?W102)

| ?W102 |
| --- |
| 4.269867111336783e0 |

### md:eval\_args(\[`mul(0, log(3.141592653589793))`, md:native(`mul(decimal(2718281828459045, 15), 1.5707963267948966)`, \[2.718281828459045, 1.5707963267948966e0\])\], ?X102)

| ?X102 |
| --- |
| \[0.0e0, 4.269867111336783e0\] |

### md:is(?M8, md:native(`mul(22.45915771836104, cos(4.269867111336783))`, \[22.45915771836104e0, 4.269867111336783e0\]))

| ?M8 |
| --- |
| -9.617455429221998e0 |

### md:eval(md:native(`mul(22.45915771836104, cos(4.269867111336783))`, \[22.45915771836104e0, 4.269867111336783e0\]), ?Y102)

| ?Y102 |
| --- |
| -9.617455429221998e0 |

### md:all\_native(\[22.45915771836104e0, 4.269867111336783e0\])

Yes.

### md:is(?O8, md:native(`mul(22.45915771836104, sin(4.269867111336783))`, \[22.45915771836104e0, 4.269867111336783e0\]))

| ?O8 |
| --- |
| -20.29577090147464e0 |

### md:eval(md:native(`mul(22.45915771836104, sin(4.269867111336783))`, \[22.45915771836104e0, 4.269867111336783e0\]), ?Z102)

| ?Z102 |
| --- |
| -20.29577090147464e0 |

### md:is(?G7, `mul(pow(3.141592653589793, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 1.5707963267948966))), [decimal(3141592653589793, 15), 1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.007191883355826368e0 |

### md:eval(`mul(pow(3.141592653589793, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 1.5707963267948966))), [decimal(3141592653589793, 15), 1.5707963267948966]))`, ?A103)

| ?A103 |
| --- |
| 0.007191883355826368e0 |

### md:eval\_args(\[`pow(3.141592653589793, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 1.5707963267948966)))`, \[3.141592653589793, 1.5707963267948966e0\])\], ?B103)

| ?B103 |
| --- |
| \[1.0e0, 0.007191883355826368e0\] |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(3.141592653589793)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`)

| ?V7 |
| --- |
| 3.596274999729158e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(3.141592653589793)), struct('md:native', mul(0, 1.5707963267948966), [0, 1.5707963267948966]))`, ?C103)

| ?C103 |
| --- |
| 3.596274999729158e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(3.141592653589793))`, md:native(`mul(0, 1.5707963267948966)`, \[0, 1.5707963267948966e0\])\], ?D103)

| ?D103 |
| --- |
| \[3.596274999729158e0, 0.0e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), log(3.141592653589793))`, ?E103)

| ?E103 |
| --- |
| 3.596274999729158e0 |

### md:eval\_args(\[3.141592653589793, `log(3.141592653589793)`\], ?F103)

| ?F103 |
| --- |
| \[3.141592653589793, 1.1447298858494002e0\] |

### md:apply(mul, \[3.141592653589793, 1.1447298858494002e0\], ?G103)

| ?G103 |
| --- |
| 3.596274999729158e0 |

### md:floats(\[3.141592653589793, 1.1447298858494002e0\], \[?H103, ?I103\])

| ?H103 | ?I103 |
| --- | --- |
| 3.141592653589793e0 | 1.1447298858494002e0 |

### md:apply(add, \[3.596274999729158e0, 0.0e0\], ?J103)

| ?J103 |
| --- |
| 3.596274999729158e0 |

### md:floats(\[3.596274999729158e0, 0.0e0\], \[?K103, ?L103\])

| ?K103 | ?L103 |
| --- | --- |
| 3.596274999729158e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(0.007191883355826368, cos(3.596274999729158))`, \[0.007191883355826368e0, 3.596274999729158e0\]))

| ?M8 |
| --- |
| -0.006461192176424477e0 |

### md:eval(md:native(`mul(0.007191883355826368, cos(3.596274999729158))`, \[0.007191883355826368e0, 3.596274999729158e0\]), ?M103)

| ?M103 |
| --- |
| -0.006461192176424477e0 |

### md:all\_native(\[0.007191883355826368e0, 3.596274999729158e0\])

Yes.

### md:is(?O8, md:native(`mul(0.007191883355826368, sin(3.596274999729158))`, \[0.007191883355826368e0, 3.596274999729158e0\]))

| ?O8 |
| --- |
| -0.0031585094369217057e0 |

### md:eval(md:native(`mul(0.007191883355826368, sin(3.596274999729158))`, \[0.007191883355826368e0, 3.596274999729158e0\]), ?N103)

| ?N103 |
| --- |
| -0.0031585094369217057e0 |

### md:is(?G7, `mul(pow(3.141592653589793, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`)

| ?G7 |
| --- |
| 0.16560704430457696e0 |

### md:eval(`mul(pow(3.141592653589793, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 1.5707963267948966))), [0, 1.5707963267948966]))`, ?O103)

| ?O103 |
| --- |
| 0.16560704430457696e0 |

### md:eval\_args(\[`pow(3.141592653589793, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, 1.5707963267948966)))`, \[0, 1.5707963267948966e0\])\], ?P103)

| ?P103 |
| --- |
| \[0.16560704430457696e0, 1.0e0\] |

### md:eval(`pow(3.141592653589793, decimal(-15707963267948966, 16))`, ?Q103)

| ?Q103 |
| --- |
| 0.16560704430457696e0 |

### md:eval\_args(\[3.141592653589793e0, -1.5707963267948966\], ?R103)

| ?R103 |
| --- |
| \[3.141592653589793e0, -1.5707963267948966\] |

### md:apply(pow, \[3.141592653589793e0, -1.5707963267948966\], ?S103)

| ?S103 |
| --- |
| 0.16560704430457696e0 |

### md:floats(\[3.141592653589793e0, -1.5707963267948966\], \[?T103, ?U103\])

| ?T103 | ?U103 |
| --- | --- |
| 3.141592653589793e0 | -1.5707963267948966e0 |

### md:apply(mul, \[0.16560704430457696e0, 1.0e0\], ?V103)

| ?V103 |
| --- |
| 0.16560704430457696e0 |

### md:floats(\[0.16560704430457696e0, 1.0e0\], \[?W103, ?X103\])

| ?W103 | ?X103 |
| --- | --- |
| 0.16560704430457696e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(3.141592653589793)), struct('md:native', mul(decimal(-15707963267948966, 16), 1.5707963267948966), [decimal(-15707963267948966, 16), 1.5707963267948966]))`)

| ?V7 |
| --- |
| -2.4674011002723395e0 |

### md:eval(`add(mul(0, log(3.141592653589793)), struct('md:native', mul(decimal(-15707963267948966, 16), 1.5707963267948966), [decimal(-15707963267948966, 16), 1.5707963267948966]))`, ?Y103)

| ?Y103 |
| --- |
| -2.4674011002723395e0 |

### md:eval\_args(\[`mul(0, log(3.141592653589793))`, md:native(`mul(decimal(-15707963267948966, 16), 1.5707963267948966)`, \[-1.5707963267948966, 1.5707963267948966e0\])\], ?Z103)

| ?Z103 |
| --- |
| \[0.0e0, -2.4674011002723395e0\] |

### md:is(?M8, md:native(`mul(0.16560704430457696, cos(-2.4674011002723395))`, \[0.16560704430457696e0, -2.4674011002723395e0\]))

| ?M8 |
| --- |
| -0.129374192428004e0 |

### md:eval(md:native(`mul(0.16560704430457696, cos(-2.4674011002723395))`, \[0.16560704430457696e0, -2.4674011002723395e0\]), ?A104)

| ?A104 |
| --- |
| -0.129374192428004e0 |

### md:all\_native(\[0.16560704430457696e0, -2.4674011002723395e0\])

Yes.

### md:is(?O8, md:native(`mul(0.16560704430457696, sin(-2.4674011002723395))`, \[0.16560704430457696e0, -2.4674011002723395e0\]))

| ?O8 |
| --- |
| -0.1033828392766416e0 |

### md:eval(md:native(`mul(0.16560704430457696, sin(-2.4674011002723395))`, \[0.16560704430457696e0, -2.4674011002723395e0\]), ?B104)

| ?B104 |
| --- |
| -0.1033828392766416e0 |

### md:is(?G7, `mul(pow(1.5707963267948966, 1), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 1.5707963267948966e0 |

### md:eval(`mul(pow(1.5707963267948966, 1), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?C104)

| ?C104 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[`pow(1.5707963267948966, 1)`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?D104)

| ?D104 |
| --- |
| \[1.5707963267948966e0, 1.0e0\] |

### md:eval(`pow(1.5707963267948966, 1)`, ?E104)

| ?E104 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[1.5707963267948966e0, 1\], ?F104)

| ?F104 |
| --- |
| \[1.5707963267948966e0, 1\] |

### md:apply(pow, \[1.5707963267948966e0, 1\], ?G104)

| ?G104 |
| --- |
| 1.5707963267948966e0 |

### md:floats(\[1.5707963267948966e0, 1\], \[?H104, ?I104\])

| ?H104 | ?I104 |
| --- | --- |
| 1.5707963267948966e0 | 1.0e0 |

### md:apply(mul, \[1.5707963267948966e0, 1.0e0\], ?J104)

| ?J104 |
| --- |
| 1.5707963267948966e0 |

### md:floats(\[1.5707963267948966e0, 1.0e0\], \[?K104, ?L104\])

| ?K104 | ?L104 |
| --- | --- |
| 1.5707963267948966e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(1.5707963267948966)), struct('md:native', mul(1, 3.141592653589793), [1, 3.141592653589793]))`)

| ?V7 |
| --- |
| 3.141592653589793e0 |

### md:eval(`add(mul(0, log(1.5707963267948966)), struct('md:native', mul(1, 3.141592653589793), [1, 3.141592653589793]))`, ?M104)

| ?M104 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[`mul(0, log(1.5707963267948966))`, md:native(`mul(1, 3.141592653589793)`, \[1, 3.141592653589793e0\])\], ?N104)

| ?N104 |
| --- |
| \[0.0e0, 3.141592653589793e0\] |

### md:eval(`mul(0, log(1.5707963267948966))`, ?O104)

| ?O104 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0, `log(1.5707963267948966)`\], ?P104)

| ?P104 |
| --- |
| \[0, 0.4515827052894548e0\] |

### md:eval(`log(1.5707963267948966)`, ?Q104)

| ?Q104 |
| --- |
| 0.4515827052894548e0 |

### md:eval\_args(\[1.5707963267948966e0\], ?R104)

| ?R104 |
| --- |
| \[1.5707963267948966e0\] |

### md:apply(log, \[1.5707963267948966e0\], ?S104)

| ?S104 |
| --- |
| 0.4515827052894548e0 |

### md:apply(mul, \[0, 0.4515827052894548e0\], ?T104)

| ?T104 |
| --- |
| 0.0e0 |

### md:floats(\[0, 0.4515827052894548e0\], \[?U104, ?V104\])

| ?U104 | ?V104 |
| --- | --- |
| 0.0e0 | 0.4515827052894548e0 |

### md:floats(\[0.4515827052894548e0\], \[?W104\])

| ?W104 |
| --- |
| 0.4515827052894548e0 |

### md:is(?M8, md:native(`mul(1.5707963267948966, cos(3.141592653589793))`, \[1.5707963267948966e0, 3.141592653589793e0\]))

| ?M8 |
| --- |
| -1.5707963267948966e0 |

### md:eval(md:native(`mul(1.5707963267948966, cos(3.141592653589793))`, \[1.5707963267948966e0, 3.141592653589793e0\]), ?X104)

| ?X104 |
| --- |
| -1.5707963267948966e0 |

### md:all\_native(\[1.5707963267948966e0, 3.141592653589793e0\])

Yes.

### md:is(?O8, md:native(`mul(1.5707963267948966, sin(3.141592653589793))`, \[1.5707963267948966e0, 3.141592653589793e0\]))

| ?O8 |
| --- |
| 1.9236706937217898e-16 |

### md:eval(md:native(`mul(1.5707963267948966, sin(3.141592653589793))`, \[1.5707963267948966e0, 3.141592653589793e0\]), ?Y104)

| ?Y104 |
| --- |
| 1.9236706937217898e-16 |

### md:is(?G7, `mul(pow(1.5707963267948966, 2), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 2.4674011002723395e0 |

### md:eval(`mul(pow(1.5707963267948966, 2), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?Z104)

| ?Z104 |
| --- |
| 2.4674011002723395e0 |

### md:eval\_args(\[`pow(1.5707963267948966, 2)`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?A105)

| ?A105 |
| --- |
| \[2.4674011002723395e0, 1.0e0\] |

### md:eval(`pow(1.5707963267948966, 2)`, ?B105)

| ?B105 |
| --- |
| 2.4674011002723395e0 |

### md:eval\_args(\[1.5707963267948966e0, 2\], ?C105)

| ?C105 |
| --- |
| \[1.5707963267948966e0, 2\] |

### md:apply(pow, \[1.5707963267948966e0, 2\], ?D105)

| ?D105 |
| --- |
| 2.4674011002723395e0 |

### md:floats(\[1.5707963267948966e0, 2\], \[?E105, ?F105\])

| ?E105 | ?F105 |
| --- | --- |
| 1.5707963267948966e0 | 2.0e0 |

### md:apply(mul, \[2.4674011002723395e0, 1.0e0\], ?G105)

| ?G105 |
| --- |
| 2.4674011002723395e0 |

### md:floats(\[2.4674011002723395e0, 1.0e0\], \[?H105, ?I105\])

| ?H105 | ?I105 |
| --- | --- |
| 2.4674011002723395e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(1.5707963267948966)), struct('md:native', mul(2, 3.141592653589793), [2, 3.141592653589793]))`)

| ?V7 |
| --- |
| 6.283185307179586e0 |

### md:eval(`add(mul(0, log(1.5707963267948966)), struct('md:native', mul(2, 3.141592653589793), [2, 3.141592653589793]))`, ?J105)

| ?J105 |
| --- |
| 6.283185307179586e0 |

### md:eval\_args(\[`mul(0, log(1.5707963267948966))`, md:native(`mul(2, 3.141592653589793)`, \[2, 3.141592653589793e0\])\], ?K105)

| ?K105 |
| --- |
| \[0.0e0, 6.283185307179586e0\] |

### md:is(?M8, md:native(`mul(2.4674011002723395, cos(6.283185307179586))`, \[2.4674011002723395e0, 6.283185307179586e0\]))

| ?M8 |
| --- |
| 2.4674011002723395e0 |

### md:eval(md:native(`mul(2.4674011002723395, cos(6.283185307179586))`, \[2.4674011002723395e0, 6.283185307179586e0\]), ?L105)

| ?L105 |
| --- |
| 2.4674011002723395e0 |

### md:all\_native(\[2.4674011002723395e0, 6.283185307179586e0\])

Yes.

### md:is(?O8, md:native(`mul(2.4674011002723395, sin(6.283185307179586))`, \[2.4674011002723395e0, 6.283185307179586e0\]))

| ?O8 |
| --- |
| -6.043389719322356e-16 |

### md:eval(md:native(`mul(2.4674011002723395, sin(6.283185307179586))`, \[2.4674011002723395e0, 6.283185307179586e0\]), ?M105)

| ?M105 |
| --- |
| -6.043389719322356e-16 |

### md:is(?G7, `mul(pow(1.5707963267948966, 0), struct('md:native', exp(sub(0, mul(1, 3.141592653589793))), [1, 3.141592653589793]))`)

| ?G7 |
| --- |
| 0.04321391826377226e0 |

### md:eval(`mul(pow(1.5707963267948966, 0), struct('md:native', exp(sub(0, mul(1, 3.141592653589793))), [1, 3.141592653589793]))`, ?N105)

| ?N105 |
| --- |
| 0.04321391826377226e0 |

### md:eval\_args(\[`pow(1.5707963267948966, 0)`, md:native(`exp(sub(0, mul(1, 3.141592653589793)))`, \[1, 3.141592653589793e0\])\], ?O105)

| ?O105 |
| --- |
| \[1.0e0, 0.04321391826377226e0\] |

### md:eval(`pow(1.5707963267948966, 0)`, ?P105)

| ?P105 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1.5707963267948966e0, 0\], ?Q105)

| ?Q105 |
| --- |
| \[1.5707963267948966e0, 0\] |

### md:apply(pow, \[1.5707963267948966e0, 0\], ?R105)

| ?R105 |
| --- |
| 1.0e0 |

### md:floats(\[1.5707963267948966e0, 0\], \[?S105, ?T105\])

| ?S105 | ?T105 |
| --- | --- |
| 1.5707963267948966e0 | 0.0e0 |

### md:is(?V7, `add(mul(1, log(1.5707963267948966)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`)

| ?V7 |
| --- |
| 0.4515827052894548e0 |

### md:eval(`add(mul(1, log(1.5707963267948966)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`, ?U105)

| ?U105 |
| --- |
| 0.4515827052894548e0 |

### md:eval\_args(\[`mul(1, log(1.5707963267948966))`, md:native(`mul(0, 3.141592653589793)`, \[0, 3.141592653589793e0\])\], ?V105)

| ?V105 |
| --- |
| \[0.4515827052894548e0, 0.0e0\] |

### md:eval(`mul(1, log(1.5707963267948966))`, ?W105)

| ?W105 |
| --- |
| 0.4515827052894548e0 |

### md:eval\_args(\[1, `log(1.5707963267948966)`\], ?X105)

| ?X105 |
| --- |
| \[1, 0.4515827052894548e0\] |

### md:apply(mul, \[1, 0.4515827052894548e0\], ?Y105)

| ?Y105 |
| --- |
| 0.4515827052894548e0 |

### md:floats(\[1, 0.4515827052894548e0\], \[?Z105, ?A106\])

| ?Z105 | ?A106 |
| --- | --- |
| 1.0e0 | 0.4515827052894548e0 |

### md:apply(add, \[0.4515827052894548e0, 0.0e0\], ?B106)

| ?B106 |
| --- |
| 0.4515827052894548e0 |

### md:floats(\[0.4515827052894548e0, 0.0e0\], \[?C106, ?D106\])

| ?C106 | ?D106 |
| --- | --- |
| 0.4515827052894548e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(0.04321391826377226, cos(0.4515827052894548))`, \[0.04321391826377226e0, 0.4515827052894548e0\]))

| ?M8 |
| --- |
| 0.03888204933520569e0 |

### md:eval(md:native(`mul(0.04321391826377226, cos(0.4515827052894548))`, \[0.04321391826377226e0, 0.4515827052894548e0\]), ?E106)

| ?E106 |
| --- |
| 0.03888204933520569e0 |

### md:all\_native(\[0.04321391826377226e0, 0.4515827052894548e0\])

Yes.

### md:is(?O8, md:native(`mul(0.04321391826377226, sin(0.4515827052894548))`, \[0.04321391826377226e0, 0.4515827052894548e0\]))

| ?O8 |
| --- |
| 0.01885812745748156e0 |

### md:eval(md:native(`mul(0.04321391826377226, sin(0.4515827052894548))`, \[0.04321391826377226e0, 0.4515827052894548e0\]), ?F106)

| ?F106 |
| --- |
| 0.01885812745748156e0 |

### md:is(?G7, `mul(pow(1.5707963267948966, -1), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 0.6366197723675814e0 |

### md:eval(`mul(pow(1.5707963267948966, -1), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?G106)

| ?G106 |
| --- |
| 0.6366197723675814e0 |

### md:eval\_args(\[`pow(1.5707963267948966, -1)`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?H106)

| ?H106 |
| --- |
| \[0.6366197723675814e0, 1.0e0\] |

### md:eval(`pow(1.5707963267948966, -1)`, ?I106)

| ?I106 |
| --- |
| 0.6366197723675814e0 |

### md:eval\_args(\[1.5707963267948966e0, -1\], ?J106)

| ?J106 |
| --- |
| \[1.5707963267948966e0, -1\] |

### md:apply(pow, \[1.5707963267948966e0, -1\], ?K106)

| ?K106 |
| --- |
| 0.6366197723675814e0 |

### md:floats(\[1.5707963267948966e0, -1\], \[?L106, ?M106\])

| ?L106 | ?M106 |
| --- | --- |
| 1.5707963267948966e0 | -1.0e0 |

### md:apply(mul, \[0.6366197723675814e0, 1.0e0\], ?N106)

| ?N106 |
| --- |
| 0.6366197723675814e0 |

### md:floats(\[0.6366197723675814e0, 1.0e0\], \[?O106, ?P106\])

| ?O106 | ?P106 |
| --- | --- |
| 0.6366197723675814e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(1.5707963267948966)), struct('md:native', mul(-1, 3.141592653589793), [-1, 3.141592653589793]))`)

| ?V7 |
| --- |
| -3.141592653589793e0 |

### md:eval(`add(mul(0, log(1.5707963267948966)), struct('md:native', mul(-1, 3.141592653589793), [-1, 3.141592653589793]))`, ?Q106)

| ?Q106 |
| --- |
| -3.141592653589793e0 |

### md:eval\_args(\[`mul(0, log(1.5707963267948966))`, md:native(`mul(-1, 3.141592653589793)`, \[-1, 3.141592653589793e0\])\], ?R106)

| ?R106 |
| --- |
| \[0.0e0, -3.141592653589793e0\] |

### md:is(?M8, md:native(`mul(0.6366197723675814, cos(-3.141592653589793))`, \[0.6366197723675814e0, -3.141592653589793e0\]))

| ?M8 |
| --- |
| -0.6366197723675814e0 |

### md:eval(md:native(`mul(0.6366197723675814, cos(-3.141592653589793))`, \[0.6366197723675814e0, -3.141592653589793e0\]), ?S106)

| ?S106 |
| --- |
| -0.6366197723675814e0 |

### md:all\_native(\[0.6366197723675814e0, -3.141592653589793e0\])

Yes.

### md:is(?O8, md:native(`mul(0.6366197723675814, sin(-3.141592653589793))`, \[0.6366197723675814e0, -3.141592653589793e0\]))

| ?O8 |
| --- |
| -7.796343665038751e-17 |

### md:eval(md:native(`mul(0.6366197723675814, sin(-3.141592653589793))`, \[0.6366197723675814e0, -3.141592653589793e0\]), ?T106)

| ?T106 |
| --- |
| -7.796343665038751e-17 |

### md:is(?G7, `mul(pow(1.5707963267948966, 0), struct('md:native', exp(sub(0, mul(-1, 3.141592653589793))), [-1, 3.141592653589793]))`)

| ?G7 |
| --- |
| 23.140692632779267e0 |

### md:eval(`mul(pow(1.5707963267948966, 0), struct('md:native', exp(sub(0, mul(-1, 3.141592653589793))), [-1, 3.141592653589793]))`, ?U106)

| ?U106 |
| --- |
| 23.140692632779267e0 |

### md:eval\_args(\[`pow(1.5707963267948966, 0)`, md:native(`exp(sub(0, mul(-1, 3.141592653589793)))`, \[-1, 3.141592653589793e0\])\], ?V106)

| ?V106 |
| --- |
| \[1.0e0, 23.140692632779267e0\] |

### md:is(?V7, `add(mul(-1, log(1.5707963267948966)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`)

| ?V7 |
| --- |
| -0.4515827052894548e0 |

### md:eval(`add(mul(-1, log(1.5707963267948966)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`, ?W106)

| ?W106 |
| --- |
| -0.4515827052894548e0 |

### md:eval\_args(\[`mul(-1, log(1.5707963267948966))`, md:native(`mul(0, 3.141592653589793)`, \[0, 3.141592653589793e0\])\], ?X106)

| ?X106 |
| --- |
| \[-0.4515827052894548e0, 0.0e0\] |

### md:eval(`mul(-1, log(1.5707963267948966))`, ?Y106)

| ?Y106 |
| --- |
| -0.4515827052894548e0 |

### md:eval\_args(\[-1, `log(1.5707963267948966)`\], ?Z106)

| ?Z106 |
| --- |
| \[-1, 0.4515827052894548e0\] |

### md:apply(mul, \[-1, 0.4515827052894548e0\], ?A107)

| ?A107 |
| --- |
| -0.4515827052894548e0 |

### md:floats(\[-1, 0.4515827052894548e0\], \[?B107, ?C107\])

| ?B107 | ?C107 |
| --- | --- |
| -1.0e0 | 0.4515827052894548e0 |

### md:apply(add, \[-0.4515827052894548e0, 0.0e0\], ?D107)

| ?D107 |
| --- |
| -0.4515827052894548e0 |

### md:floats(\[-0.4515827052894548e0, 0.0e0\], \[?E107, ?F107\])

| ?E107 | ?F107 |
| --- | --- |
| -0.4515827052894548e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(23.140692632779267, cos(-0.4515827052894548))`, \[23.140692632779267e0, -0.4515827052894548e0\]))

| ?M8 |
| --- |
| 20.821012968704867e0 |

### md:eval(md:native(`mul(23.140692632779267, cos(-0.4515827052894548))`, \[23.140692632779267e0, -0.4515827052894548e0\]), ?G107)

| ?G107 |
| --- |
| 20.821012968704867e0 |

### md:all\_native(\[23.140692632779267e0, -0.4515827052894548e0\])

Yes.

### md:is(?O8, md:native(`mul(23.140692632779267, sin(-0.4515827052894548))`, \[23.140692632779267e0, -0.4515827052894548e0\]))

| ?O8 |
| --- |
| -10.09836989230382e0 |

### md:eval(md:native(`mul(23.140692632779267, sin(-0.4515827052894548))`, \[23.140692632779267e0, -0.4515827052894548e0\]), ?H107)

| ?H107 |
| --- |
| -10.09836989230382e0 |

### md:is(?G7, `mul(pow(1.5707963267948966, 2), struct('md:native', exp(sub(0, mul(1, 3.141592653589793))), [1, 3.141592653589793]))`)

| ?G7 |
| --- |
| 0.10662606947111061e0 |

### md:eval(`mul(pow(1.5707963267948966, 2), struct('md:native', exp(sub(0, mul(1, 3.141592653589793))), [1, 3.141592653589793]))`, ?I107)

| ?I107 |
| --- |
| 0.10662606947111061e0 |

### md:eval\_args(\[`pow(1.5707963267948966, 2)`, md:native(`exp(sub(0, mul(1, 3.141592653589793)))`, \[1, 3.141592653589793e0\])\], ?J107)

| ?J107 |
| --- |
| \[2.4674011002723395e0, 0.04321391826377226e0\] |

### md:apply(mul, \[2.4674011002723395e0, 0.04321391826377226e0\], ?K107)

| ?K107 |
| --- |
| 0.10662606947111061e0 |

### md:floats(\[2.4674011002723395e0, 0.04321391826377226e0\], \[?L107, ?M107\])

| ?L107 | ?M107 |
| --- | --- |
| 2.4674011002723395e0 | 0.04321391826377226e0 |

### md:is(?V7, `add(mul(1, log(1.5707963267948966)), struct('md:native', mul(2, 3.141592653589793), [2, 3.141592653589793]))`)

| ?V7 |
| --- |
| 6.734768012469041e0 |

### md:eval(`add(mul(1, log(1.5707963267948966)), struct('md:native', mul(2, 3.141592653589793), [2, 3.141592653589793]))`, ?N107)

| ?N107 |
| --- |
| 6.734768012469041e0 |

### md:eval\_args(\[`mul(1, log(1.5707963267948966))`, md:native(`mul(2, 3.141592653589793)`, \[2, 3.141592653589793e0\])\], ?O107)

| ?O107 |
| --- |
| \[0.4515827052894548e0, 6.283185307179586e0\] |

### md:apply(add, \[0.4515827052894548e0, 6.283185307179586e0\], ?P107)

| ?P107 |
| --- |
| 6.734768012469041e0 |

### md:floats(\[0.4515827052894548e0, 6.283185307179586e0\], \[?Q107, ?R107\])

| ?Q107 | ?R107 |
| --- | --- |
| 0.4515827052894548e0 | 6.283185307179586e0 |

### md:is(?M8, md:native(`mul(0.10662606947111061, cos(6.734768012469041))`, \[0.10662606947111061e0, 6.734768012469041e0\]))

| ?M8 |
| --- |
| 0.09593761131052994e0 |

### md:eval(md:native(`mul(0.10662606947111061, cos(6.734768012469041))`, \[0.10662606947111061e0, 6.734768012469041e0\]), ?S107)

| ?S107 |
| --- |
| 0.09593761131052994e0 |

### md:all\_native(\[0.10662606947111061e0, 6.734768012469041e0\])

Yes.

### md:is(?O8, md:native(`mul(0.10662606947111061, sin(6.734768012469041))`, \[0.10662606947111061e0, 6.734768012469041e0\]))

| ?O8 |
| --- |
| 0.04653056443766596e0 |

### md:eval(md:native(`mul(0.10662606947111061, sin(6.734768012469041))`, \[0.10662606947111061e0, 6.734768012469041e0\]), ?T107)

| ?T107 |
| --- |
| 0.04653056443766596e0 |

### md:is(?G7, `mul(pow(1.5707963267948966, -2), struct('md:native', exp(sub(0, mul(-1, 3.141592653589793))), [-1, 3.141592653589793]))`)

| ?G7 |
| --- |
| 9.378569471426884e0 |

### md:eval(`mul(pow(1.5707963267948966, -2), struct('md:native', exp(sub(0, mul(-1, 3.141592653589793))), [-1, 3.141592653589793]))`, ?U107)

| ?U107 |
| --- |
| 9.378569471426884e0 |

### md:eval\_args(\[`pow(1.5707963267948966, -2)`, md:native(`exp(sub(0, mul(-1, 3.141592653589793)))`, \[-1, 3.141592653589793e0\])\], ?V107)

| ?V107 |
| --- |
| \[0.4052847345693511e0, 23.140692632779267e0\] |

### md:eval(`pow(1.5707963267948966, -2)`, ?W107)

| ?W107 |
| --- |
| 0.4052847345693511e0 |

### md:eval\_args(\[1.5707963267948966e0, -2\], ?X107)

| ?X107 |
| --- |
| \[1.5707963267948966e0, -2\] |

### md:apply(pow, \[1.5707963267948966e0, -2\], ?Y107)

| ?Y107 |
| --- |
| 0.4052847345693511e0 |

### md:floats(\[1.5707963267948966e0, -2\], \[?Z107, ?A108\])

| ?Z107 | ?A108 |
| --- | --- |
| 1.5707963267948966e0 | -2.0e0 |

### md:apply(mul, \[0.4052847345693511e0, 23.140692632779267e0\], ?B108)

| ?B108 |
| --- |
| 9.378569471426884e0 |

### md:floats(\[0.4052847345693511e0, 23.140692632779267e0\], \[?C108, ?D108\])

| ?C108 | ?D108 |
| --- | --- |
| 0.4052847345693511e0 | 23.140692632779267e0 |

### md:is(?V7, `add(mul(-1, log(1.5707963267948966)), struct('md:native', mul(-2, 3.141592653589793), [-2, 3.141592653589793]))`)

| ?V7 |
| --- |
| -6.734768012469041e0 |

### md:eval(`add(mul(-1, log(1.5707963267948966)), struct('md:native', mul(-2, 3.141592653589793), [-2, 3.141592653589793]))`, ?E108)

| ?E108 |
| --- |
| -6.734768012469041e0 |

### md:eval\_args(\[`mul(-1, log(1.5707963267948966))`, md:native(`mul(-2, 3.141592653589793)`, \[-2, 3.141592653589793e0\])\], ?F108)

| ?F108 |
| --- |
| \[-0.4515827052894548e0, -6.283185307179586e0\] |

### md:apply(add, \[-0.4515827052894548e0, -6.283185307179586e0\], ?G108)

| ?G108 |
| --- |
| -6.734768012469041e0 |

### md:floats(\[-0.4515827052894548e0, -6.283185307179586e0\], \[?H108, ?I108\])

| ?H108 | ?I108 |
| --- | --- |
| -0.4515827052894548e0 | -6.283185307179586e0 |

### md:is(?M8, md:native(`mul(9.378569471426884, cos(-6.734768012469041))`, \[9.378569471426884e0, -6.734768012469041e0\]))

| ?M8 |
| --- |
| 8.438438714486573e0 |

### md:eval(md:native(`mul(9.378569471426884, cos(-6.734768012469041))`, \[9.378569471426884e0, -6.734768012469041e0\]), ?J108)

| ?J108 |
| --- |
| 8.438438714486573e0 |

### md:all\_native(\[9.378569471426884e0, -6.734768012469041e0\])

Yes.

### md:is(?O8, md:native(`mul(9.378569471426884, sin(-6.734768012469041))`, \[9.378569471426884e0, -6.734768012469041e0\]))

| ?O8 |
| --- |
| -4.092715161385476e0 |

### md:eval(md:native(`mul(9.378569471426884, sin(-6.734768012469041))`, \[9.378569471426884e0, -6.734768012469041e0\]), ?K108)

| ?K108 |
| --- |
| -4.092715161385476e0 |

### md:is(?G7, `mul(pow(1.5707963267948966, 3), struct('md:native', exp(sub(0, mul(4, 3.141592653589793))), [4, 3.141592653589793]))`)

| ?G7 |
| --- |
| 1.3516187746943106e-05 |

### md:eval(`mul(pow(1.5707963267948966, 3), struct('md:native', exp(sub(0, mul(4, 3.141592653589793))), [4, 3.141592653589793]))`, ?L108)

| ?L108 |
| --- |
| 1.3516187746943106e-05 |

### md:eval\_args(\[`pow(1.5707963267948966, 3)`, md:native(`exp(sub(0, mul(4, 3.141592653589793)))`, \[4, 3.141592653589793e0\])\], ?M108)

| ?M108 |
| --- |
| \[3.875784585037477e0, 3.4873423562089973e-06\] |

### md:eval(`pow(1.5707963267948966, 3)`, ?N108)

| ?N108 |
| --- |
| 3.875784585037477e0 |

### md:eval\_args(\[1.5707963267948966e0, 3\], ?O108)

| ?O108 |
| --- |
| \[1.5707963267948966e0, 3\] |

### md:apply(pow, \[1.5707963267948966e0, 3\], ?P108)

| ?P108 |
| --- |
| 3.875784585037477e0 |

### md:floats(\[1.5707963267948966e0, 3\], \[?Q108, ?R108\])

| ?Q108 | ?R108 |
| --- | --- |
| 1.5707963267948966e0 | 3.0e0 |

### md:apply(mul, \[3.875784585037477e0, 3.4873423562089973e-06\], ?S108)

| ?S108 |
| --- |
| 1.3516187746943106e-05 |

### md:floats(\[3.875784585037477e0, 3.4873423562089973e-06\], \[?T108, ?U108\])

| ?T108 | ?U108 |
| --- | --- |
| 3.875784585037477e0 | 3.4873423562089973e-06 |

### md:is(?V7, `add(mul(4, log(1.5707963267948966)), struct('md:native', mul(3, 3.141592653589793), [3, 3.141592653589793]))`)

| ?V7 |
| --- |
| 11.2311087819272e0 |

### md:eval(`add(mul(4, log(1.5707963267948966)), struct('md:native', mul(3, 3.141592653589793), [3, 3.141592653589793]))`, ?V108)

| ?V108 |
| --- |
| 11.2311087819272e0 |

### md:eval\_args(\[`mul(4, log(1.5707963267948966))`, md:native(`mul(3, 3.141592653589793)`, \[3, 3.141592653589793e0\])\], ?W108)

| ?W108 |
| --- |
| \[1.8063308211578193e0, 9.42477796076938e0\] |

### md:eval(`mul(4, log(1.5707963267948966))`, ?X108)

| ?X108 |
| --- |
| 1.8063308211578193e0 |

### md:eval\_args(\[4, `log(1.5707963267948966)`\], ?Y108)

| ?Y108 |
| --- |
| \[4, 0.4515827052894548e0\] |

### md:apply(mul, \[4, 0.4515827052894548e0\], ?Z108)

| ?Z108 |
| --- |
| 1.8063308211578193e0 |

### md:floats(\[4, 0.4515827052894548e0\], \[?A109, ?B109\])

| ?A109 | ?B109 |
| --- | --- |
| 4.0e0 | 0.4515827052894548e0 |

### md:apply(add, \[1.8063308211578193e0, 9.42477796076938e0\], ?C109)

| ?C109 |
| --- |
| 11.2311087819272e0 |

### md:floats(\[1.8063308211578193e0, 9.42477796076938e0\], \[?D109, ?E109\])

| ?D109 | ?E109 |
| --- | --- |
| 1.8063308211578193e0 | 9.42477796076938e0 |

### md:is(?M8, md:native(`mul(1.3516187746943106e-05, cos(11.2311087819272))`, \[1.3516187746943106e-05, 11.2311087819272e0\]))

| ?M8 |
| --- |
| 3.1541748186606253e-06 |

### md:eval(md:native(`mul(1.3516187746943106e-05, cos(11.2311087819272))`, \[1.3516187746943106e-05, 11.2311087819272e0\]), ?F109)

| ?F109 |
| --- |
| 3.1541748186606253e-06 |

### md:all\_native(\[1.3516187746943106e-05, 11.2311087819272e0\])

Yes.

### md:is(?O8, md:native(`mul(1.3516187746943106e-05, sin(11.2311087819272))`, \[1.3516187746943106e-05, 11.2311087819272e0\]))

| ?O8 |
| --- |
| -1.3143002412840917e-05 |

### md:eval(md:native(`mul(1.3516187746943106e-05, sin(11.2311087819272))`, \[1.3516187746943106e-05, 11.2311087819272e0\]), ?G109)

| ?G109 |
| --- |
| -1.3143002412840917e-05 |

### md:is(?G7, `mul(pow(1.5707963267948966, -4), struct('md:native', exp(sub(0, mul(3, 3.141592653589793))), [3, 3.141592653589793]))`)

| ?G7 |
| --- |
| 1.3255357045413345e-05 |

### md:eval(`mul(pow(1.5707963267948966, -4), struct('md:native', exp(sub(0, mul(3, 3.141592653589793))), [3, 3.141592653589793]))`, ?H109)

| ?H109 |
| --- |
| 1.3255357045413345e-05 |

### md:eval\_args(\[`pow(1.5707963267948966, -4)`, md:native(`exp(sub(0, mul(3, 3.141592653589793)))`, \[3, 3.141592653589793e0\])\], ?I109)

| ?I109 |
| --- |
| \[0.16425571607494938e0, 8.069951757030463e-05\] |

### md:eval(`pow(1.5707963267948966, -4)`, ?J109)

| ?J109 |
| --- |
| 0.16425571607494938e0 |

### md:eval\_args(\[1.5707963267948966e0, -4\], ?K109)

| ?K109 |
| --- |
| \[1.5707963267948966e0, -4\] |

### md:apply(pow, \[1.5707963267948966e0, -4\], ?L109)

| ?L109 |
| --- |
| 0.16425571607494938e0 |

### md:floats(\[1.5707963267948966e0, -4\], \[?M109, ?N109\])

| ?M109 | ?N109 |
| --- | --- |
| 1.5707963267948966e0 | -4.0e0 |

### md:apply(mul, \[0.16425571607494938e0, 8.069951757030463e-05\], ?O109)

| ?O109 |
| --- |
| 1.3255357045413345e-05 |

### md:floats(\[0.16425571607494938e0, 8.069951757030463e-05\], \[?P109, ?Q109\])

| ?P109 | ?Q109 |
| --- | --- |
| 0.16425571607494938e0 | 8.069951757030463e-05 |

### md:is(?V7, `add(mul(3, log(1.5707963267948966)), struct('md:native', mul(-4, 3.141592653589793), [-4, 3.141592653589793]))`)

| ?V7 |
| --- |
| -11.211622498490808e0 |

### md:eval(`add(mul(3, log(1.5707963267948966)), struct('md:native', mul(-4, 3.141592653589793), [-4, 3.141592653589793]))`, ?R109)

| ?R109 |
| --- |
| -11.211622498490808e0 |

### md:eval\_args(\[`mul(3, log(1.5707963267948966))`, md:native(`mul(-4, 3.141592653589793)`, \[-4, 3.141592653589793e0\])\], ?S109)

| ?S109 |
| --- |
| \[1.3547481158683645e0, -12.566370614359172e0\] |

### md:eval(`mul(3, log(1.5707963267948966))`, ?T109)

| ?T109 |
| --- |
| 1.3547481158683645e0 |

### md:eval\_args(\[3, `log(1.5707963267948966)`\], ?U109)

| ?U109 |
| --- |
| \[3, 0.4515827052894548e0\] |

### md:apply(mul, \[3, 0.4515827052894548e0\], ?V109)

| ?V109 |
| --- |
| 1.3547481158683645e0 |

### md:floats(\[3, 0.4515827052894548e0\], \[?W109, ?X109\])

| ?W109 | ?X109 |
| --- | --- |
| 3.0e0 | 0.4515827052894548e0 |

### md:apply(add, \[1.3547481158683645e0, -12.566370614359172e0\], ?Y109)

| ?Y109 |
| --- |
| -11.211622498490808e0 |

### md:floats(\[1.3547481158683645e0, -12.566370614359172e0\], \[?Z109, ?A110\])

| ?Z109 | ?A110 |
| --- | --- |
| 1.3547481158683645e0 | -12.566370614359172e0 |

### md:is(?M8, md:native(`mul(1.3255357045413345e-05, cos(-11.211622498490808))`, \[1.3255357045413345e-05, -11.211622498490808e0\]))

| ?M8 |
| --- |
| 2.8415692914063112e-06 |

### md:eval(md:native(`mul(1.3255357045413345e-05, cos(-11.211622498490808))`, \[1.3255357045413345e-05, -11.211622498490808e0\]), ?B110)

| ?B110 |
| --- |
| 2.8415692914063112e-06 |

### md:all\_native(\[1.3255357045413345e-05, -11.211622498490808e0\])

Yes.

### md:is(?O8, md:native(`mul(1.3255357045413345e-05, sin(-11.211622498490808))`, \[1.3255357045413345e-05, -11.211622498490808e0\]))

| ?O8 |
| --- |
| 1.2947199479560274e-05 |

### md:eval(md:native(`mul(1.3255357045413345e-05, sin(-11.211622498490808))`, \[1.3255357045413345e-05, -11.211622498490808e0\]), ?C110)

| ?C110 |
| --- |
| 1.2947199479560274e-05 |

### md:is(?G7, `mul(pow(1.5707963267948966, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 1.2533141373155001e0 |

### md:eval(`mul(pow(1.5707963267948966, decimal(5, 1)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?D110)

| ?D110 |
| --- |
| 1.2533141373155001e0 |

### md:eval\_args(\[`pow(1.5707963267948966, decimal(5, 1))`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?E110)

| ?E110 |
| --- |
| \[1.2533141373155001e0, 1.0e0\] |

### md:eval(`pow(1.5707963267948966, decimal(5, 1))`, ?F110)

| ?F110 |
| --- |
| 1.2533141373155001e0 |

### md:eval\_args(\[1.5707963267948966e0, 0.5\], ?G110)

| ?G110 |
| --- |
| \[1.5707963267948966e0, 0.5\] |

### md:apply(pow, \[1.5707963267948966e0, 0.5\], ?H110)

| ?H110 |
| --- |
| 1.2533141373155001e0 |

### md:floats(\[1.5707963267948966e0, 0.5\], \[?I110, ?J110\])

| ?I110 | ?J110 |
| --- | --- |
| 1.5707963267948966e0 | 0.5e0 |

### md:apply(mul, \[1.2533141373155001e0, 1.0e0\], ?K110)

| ?K110 |
| --- |
| 1.2533141373155001e0 |

### md:floats(\[1.2533141373155001e0, 1.0e0\], \[?L110, ?M110\])

| ?L110 | ?M110 |
| --- | --- |
| 1.2533141373155001e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(1.5707963267948966)), struct('md:native', mul(decimal(5, 1), 3.141592653589793), [decimal(5, 1), 3.141592653589793]))`)

| ?V7 |
| --- |
| 1.5707963267948966e0 |

### md:eval(`add(mul(0, log(1.5707963267948966)), struct('md:native', mul(decimal(5, 1), 3.141592653589793), [decimal(5, 1), 3.141592653589793]))`, ?N110)

| ?N110 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[`mul(0, log(1.5707963267948966))`, md:native(`mul(decimal(5, 1), 3.141592653589793)`, \[0.5, 3.141592653589793e0\])\], ?O110)

| ?O110 |
| --- |
| \[0.0e0, 1.5707963267948966e0\] |

### md:is(?M8, md:native(`mul(1.2533141373155001, cos(1.5707963267948966))`, \[1.2533141373155001e0, 1.5707963267948966e0\]))

| ?M8 |
| --- |
| 7.674335732947767e-17 |

### md:eval(md:native(`mul(1.2533141373155001, cos(1.5707963267948966))`, \[1.2533141373155001e0, 1.5707963267948966e0\]), ?P110)

| ?P110 |
| --- |
| 7.674335732947767e-17 |

### md:all\_native(\[1.2533141373155001e0, 1.5707963267948966e0\])

Yes.

### md:is(?O8, md:native(`mul(1.2533141373155001, sin(1.5707963267948966))`, \[1.2533141373155001e0, 1.5707963267948966e0\]))

| ?O8 |
| --- |
| 1.2533141373155001e0 |

### md:eval(md:native(`mul(1.2533141373155001, sin(1.5707963267948966))`, \[1.2533141373155001e0, 1.5707963267948966e0\]), ?Q110)

| ?Q110 |
| --- |
| 1.2533141373155001e0 |

### md:is(?G7, `mul(pow(1.5707963267948966, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 3.412786325278231e0 |

### md:eval(`mul(pow(1.5707963267948966, decimal(2718281828459045, 15)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?R110)

| ?R110 |
| --- |
| 3.412786325278231e0 |

### md:eval\_args(\[`pow(1.5707963267948966, decimal(2718281828459045, 15))`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?S110)

| ?S110 |
| --- |
| \[3.412786325278231e0, 1.0e0\] |

### md:eval(`pow(1.5707963267948966, decimal(2718281828459045, 15))`, ?T110)

| ?T110 |
| --- |
| 3.412786325278231e0 |

### md:eval\_args(\[1.5707963267948966e0, 2.718281828459045\], ?U110)

| ?U110 |
| --- |
| \[1.5707963267948966e0, 2.718281828459045\] |

### md:apply(pow, \[1.5707963267948966e0, 2.718281828459045\], ?V110)

| ?V110 |
| --- |
| 3.412786325278231e0 |

### md:floats(\[1.5707963267948966e0, 2.718281828459045\], \[?W110, ?X110\])

| ?W110 | ?X110 |
| --- | --- |
| 1.5707963267948966e0 | 2.718281828459045e0 |

### md:apply(mul, \[3.412786325278231e0, 1.0e0\], ?Y110)

| ?Y110 |
| --- |
| 3.412786325278231e0 |

### md:floats(\[3.412786325278231e0, 1.0e0\], \[?Z110, ?A111\])

| ?Z110 | ?A111 |
| --- | --- |
| 3.412786325278231e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(1.5707963267948966)), struct('md:native', mul(decimal(2718281828459045, 15), 3.141592653589793), [decimal(2718281828459045, 15), 3.141592653589793]))`)

| ?V7 |
| --- |
| 8.539734222673566e0 |

### md:eval(`add(mul(0, log(1.5707963267948966)), struct('md:native', mul(decimal(2718281828459045, 15), 3.141592653589793), [decimal(2718281828459045, 15), 3.141592653589793]))`, ?B111)

| ?B111 |
| --- |
| 8.539734222673566e0 |

### md:eval\_args(\[`mul(0, log(1.5707963267948966))`, md:native(`mul(decimal(2718281828459045, 15), 3.141592653589793)`, \[2.718281828459045, 3.141592653589793e0\])\], ?C111)

| ?C111 |
| --- |
| \[0.0e0, 8.539734222673566e0\] |

### md:is(?M8, md:native(`mul(3.412786325278231, cos(8.539734222673566))`, \[3.412786325278231e0, 8.539734222673566e0\]))

| ?M8 |
| --- |
| -2.161166227212375e0 |

### md:eval(md:native(`mul(3.412786325278231, cos(8.539734222673566))`, \[3.412786325278231e0, 8.539734222673566e0\]), ?D111)

| ?D111 |
| --- |
| -2.161166227212375e0 |

### md:all\_native(\[3.412786325278231e0, 8.539734222673566e0\])

Yes.

### md:is(?O8, md:native(`mul(3.412786325278231, sin(8.539734222673566))`, \[3.412786325278231e0, 8.539734222673566e0\]))

| ?O8 |
| --- |
| 2.641301012827338e0 |

### md:eval(md:native(`mul(3.412786325278231, sin(8.539734222673566))`, \[3.412786325278231e0, 8.539734222673566e0\]), ?E111)

| ?E111 |
| --- |
| 2.641301012827338e0 |

### md:is(?G7, `mul(pow(1.5707963267948966, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 3.141592653589793))), [decimal(3141592653589793, 15), 3.141592653589793]))`)

| ?G7 |
| --- |
| 5.172318620381234e-05 |

### md:eval(`mul(pow(1.5707963267948966, 0), struct('md:native', exp(sub(0, mul(decimal(3141592653589793, 15), 3.141592653589793))), [decimal(3141592653589793, 15), 3.141592653589793]))`, ?F111)

| ?F111 |
| --- |
| 5.172318620381234e-05 |

### md:eval\_args(\[`pow(1.5707963267948966, 0)`, md:native(`exp(sub(0, mul(decimal(3141592653589793, 15), 3.141592653589793)))`, \[3.141592653589793, 3.141592653589793e0\])\], ?G111)

| ?G111 |
| --- |
| \[1.0e0, 5.172318620381234e-05\] |

### md:is(?V7, `add(mul(decimal(3141592653589793, 15), log(1.5707963267948966)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`)

| ?V7 |
| --- |
| 1.418688909425556e0 |

### md:eval(`add(mul(decimal(3141592653589793, 15), log(1.5707963267948966)), struct('md:native', mul(0, 3.141592653589793), [0, 3.141592653589793]))`, ?H111)

| ?H111 |
| --- |
| 1.418688909425556e0 |

### md:eval\_args(\[`mul(decimal(3141592653589793, 15), log(1.5707963267948966))`, md:native(`mul(0, 3.141592653589793)`, \[0, 3.141592653589793e0\])\], ?I111)

| ?I111 |
| --- |
| \[1.418688909425556e0, 0.0e0\] |

### md:eval(`mul(decimal(3141592653589793, 15), log(1.5707963267948966))`, ?J111)

| ?J111 |
| --- |
| 1.418688909425556e0 |

### md:eval\_args(\[3.141592653589793, `log(1.5707963267948966)`\], ?K111)

| ?K111 |
| --- |
| \[3.141592653589793, 0.4515827052894548e0\] |

### md:apply(mul, \[3.141592653589793, 0.4515827052894548e0\], ?L111)

| ?L111 |
| --- |
| 1.418688909425556e0 |

### md:floats(\[3.141592653589793, 0.4515827052894548e0\], \[?M111, ?N111\])

| ?M111 | ?N111 |
| --- | --- |
| 3.141592653589793e0 | 0.4515827052894548e0 |

### md:apply(add, \[1.418688909425556e0, 0.0e0\], ?O111)

| ?O111 |
| --- |
| 1.418688909425556e0 |

### md:floats(\[1.418688909425556e0, 0.0e0\], \[?P111, ?Q111\])

| ?P111 | ?Q111 |
| --- | --- |
| 1.418688909425556e0 | 0.0e0 |

### md:is(?M8, md:native(`mul(5.172318620381234e-05, cos(1.418688909425556))`, \[5.172318620381234e-05, 1.418688909425556e0\]))

| ?M8 |
| --- |
| 7.837177470349524e-06 |

### md:eval(md:native(`mul(5.172318620381234e-05, cos(1.418688909425556))`, \[5.172318620381234e-05, 1.418688909425556e0\]), ?R111)

| ?R111 |
| --- |
| 7.837177470349524e-06 |

### md:all\_native(\[5.172318620381234e-05, 1.418688909425556e0\])

Yes.

### md:is(?O8, md:native(`mul(5.172318620381234e-05, sin(1.418688909425556))`, \[5.172318620381234e-05, 1.418688909425556e0\]))

| ?O8 |
| --- |
| 5.1125987915858293e-05 |

### md:eval(md:native(`mul(5.172318620381234e-05, sin(1.418688909425556))`, \[5.172318620381234e-05, 1.418688909425556e0\]), ?S111)

| ?S111 |
| --- |
| 5.1125987915858293e-05 |

### md:is(?G7, `mul(pow(1.5707963267948966, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`)

| ?G7 |
| --- |
| 0.4919665981601845e0 |

### md:eval(`mul(pow(1.5707963267948966, decimal(-15707963267948966, 16)), struct('md:native', exp(sub(0, mul(0, 3.141592653589793))), [0, 3.141592653589793]))`, ?T111)

| ?T111 |
| --- |
| 0.4919665981601845e0 |

### md:eval\_args(\[`pow(1.5707963267948966, decimal(-15707963267948966, 16))`, md:native(`exp(sub(0, mul(0, 3.141592653589793)))`, \[0, 3.141592653589793e0\])\], ?U111)

| ?U111 |
| --- |
| \[0.4919665981601845e0, 1.0e0\] |

### md:eval(`pow(1.5707963267948966, decimal(-15707963267948966, 16))`, ?V111)

| ?V111 |
| --- |
| 0.4919665981601845e0 |

### md:eval\_args(\[1.5707963267948966e0, -1.5707963267948966\], ?W111)

| ?W111 |
| --- |
| \[1.5707963267948966e0, -1.5707963267948966\] |

### md:apply(pow, \[1.5707963267948966e0, -1.5707963267948966\], ?X111)

| ?X111 |
| --- |
| 0.4919665981601845e0 |

### md:floats(\[1.5707963267948966e0, -1.5707963267948966\], \[?Y111, ?Z111\])

| ?Y111 | ?Z111 |
| --- | --- |
| 1.5707963267948966e0 | -1.5707963267948966e0 |

### md:apply(mul, \[0.4919665981601845e0, 1.0e0\], ?A112)

| ?A112 |
| --- |
| 0.4919665981601845e0 |

### md:floats(\[0.4919665981601845e0, 1.0e0\], \[?B112, ?C112\])

| ?B112 | ?C112 |
| --- | --- |
| 0.4919665981601845e0 | 1.0e0 |

### md:is(?V7, `add(mul(0, log(1.5707963267948966)), struct('md:native', mul(decimal(-15707963267948966, 16), 3.141592653589793), [decimal(-15707963267948966, 16), 3.141592653589793]))`)

| ?V7 |
| --- |
| -4.934802200544679e0 |

### md:eval(`add(mul(0, log(1.5707963267948966)), struct('md:native', mul(decimal(-15707963267948966, 16), 3.141592653589793), [decimal(-15707963267948966, 16), 3.141592653589793]))`, ?D112)

| ?D112 |
| --- |
| -4.934802200544679e0 |

### md:eval\_args(\[`mul(0, log(1.5707963267948966))`, md:native(`mul(decimal(-15707963267948966, 16), 3.141592653589793)`, \[-1.5707963267948966, 3.141592653589793e0\])\], ?E112)

| ?E112 |
| --- |
| \[0.0e0, -4.934802200544679e0\] |

### md:is(?M8, md:native(`mul(0.4919665981601845, cos(-4.934802200544679))`, \[0.4919665981601845e0, -4.934802200544679e0\]))

| ?M8 |
| --- |
| 0.10851998013605633e0 |

### md:eval(md:native(`mul(0.4919665981601845, cos(-4.934802200544679))`, \[0.4919665981601845e0, -4.934802200544679e0\]), ?F112)

| ?F112 |
| --- |
| 0.10851998013605633e0 |

### md:all\_native(\[0.4919665981601845e0, -4.934802200544679e0\])

Yes.

### md:is(?O8, md:native(`mul(0.4919665981601845, sin(-4.934802200544679))`, \[0.4919665981601845e0, -4.934802200544679e0\]))

| ?O8 |
| --- |
| 0.479848463180382e0 |

### md:eval(md:native(`mul(0.4919665981601845, sin(-4.934802200544679))`, \[0.4919665981601845e0, -4.934802200544679e0\]), ?G112)

| ?G112 |
| --- |
| 0.479848463180382e0 |

### md:is(?H112, md:native(`sqrt(add(pow(1, 2), pow(0, 2)))`, \[1, 0\]))

| ?H112 |
| --- |
| 1.0e0 |

### md:eval(md:native(`sqrt(add(pow(1, 2), pow(0, 2)))`, \[1, 0\]), ?I112)

| ?I112 |
| --- |
| 1.0e0 |

### md:compare(gt, 1.0e0, 0)

Yes.

### md:order(1.0e0, 0, ?J112)

| ?J112 |
| --- |
| "\>" |

### md:srl\_compare(1.0e0, 0.0e0, ?K112)

| ?K112 |
| --- |
| "\>" |

### md:is(?L112, md:native(`atan2(0, 1)`, \[0, 1\]))

| ?L112 |
| --- |
| 0.0e0 |

### md:eval(md:native(`atan2(0, 1)`, \[0, 1\]), ?M112)

| ?M112 |
| --- |
| 0.0e0 |

### md:is(?H112, md:native(`sqrt(add(pow(2, 2), pow(0, 2)))`, \[2, 0\]))

| ?H112 |
| --- |
| 2.0e0 |

### md:eval(md:native(`sqrt(add(pow(2, 2), pow(0, 2)))`, \[2, 0\]), ?N112)

| ?N112 |
| --- |
| 2.0e0 |

### md:all\_native(\[2, 0\])

Yes.

### md:compare(gt, 2.0e0, 0)

Yes.

### md:order(2.0e0, 0, ?O112)

| ?O112 |
| --- |
| "\>" |

### md:srl\_compare(2.0e0, 0.0e0, ?P112)

| ?P112 |
| --- |
| "\>" |

### md:is(?L112, md:native(`atan2(0, 2)`, \[0, 2\]))

| ?L112 |
| --- |
| 0.0e0 |

### md:eval(md:native(`atan2(0, 2)`, \[0, 2\]), ?Q112)

| ?Q112 |
| --- |
| 0.0e0 |

### md:is(?H112, md:native(`sqrt(add(pow(0, 2), pow(1, 2)))`, \[0, 1\]))

| ?H112 |
| --- |
| 1.0e0 |

### md:eval(md:native(`sqrt(add(pow(0, 2), pow(1, 2)))`, \[0, 1\]), ?R112)

| ?R112 |
| --- |
| 1.0e0 |

### md:is(?L112, md:native(`atan2(1, 0)`, \[1, 0\]))

| ?L112 |
| --- |
| 1.5707963267948966e0 |

### md:eval(md:native(`atan2(1, 0)`, \[1, 0\]), ?S112)

| ?S112 |
| --- |
| 1.5707963267948966e0 |

### md:is(?H112, md:native(`sqrt(add(pow(-1, 2), pow(0, 2)))`, \[-1, 0\]))

| ?H112 |
| --- |
| 1.0e0 |

### md:eval(md:native(`sqrt(add(pow(-1, 2), pow(0, 2)))`, \[-1, 0\]), ?T112)

| ?T112 |
| --- |
| 1.0e0 |

### md:is(?L112, md:native(`atan2(0, -1)`, \[0, -1\]))

| ?L112 |
| --- |
| 3.141592653589793e0 |

### md:eval(md:native(`atan2(0, -1)`, \[0, -1\]), ?U112)

| ?U112 |
| --- |
| 3.141592653589793e0 |

### md:is(?H112, md:native(`sqrt(add(pow(0, 2), pow(-1, 2)))`, \[0, -1\]))

| ?H112 |
| --- |
| 1.0e0 |

### md:eval(md:native(`sqrt(add(pow(0, 2), pow(-1, 2)))`, \[0, -1\]), ?V112)

| ?V112 |
| --- |
| 1.0e0 |

### md:is(?L112, md:native(`atan2(-1, 0)`, \[-1, 0\]))

| ?L112 |
| --- |
| -1.5707963267948966e0 |

### md:eval(md:native(`atan2(-1, 0)`, \[-1, 0\]), ?W112)

| ?W112 |
| --- |
| -1.5707963267948966e0 |

### md:is(?H112, md:native(`sqrt(add(pow(2, 2), pow(1, 2)))`, \[2, 1\]))

| ?H112 |
| --- |
| 2.23606797749979e0 |

### md:eval(md:native(`sqrt(add(pow(2, 2), pow(1, 2)))`, \[2, 1\]), ?X112)

| ?X112 |
| --- |
| 2.23606797749979e0 |

### md:all\_native(\[2, 1\])

Yes.

### md:compare(gt, 2.23606797749979e0, 0)

Yes.

### md:order(2.23606797749979e0, 0, ?Y112)

| ?Y112 |
| --- |
| "\>" |

### md:srl\_compare(2.23606797749979e0, 0.0e0, ?Z112)

| ?Z112 |
| --- |
| "\>" |

### md:is(?L112, md:native(`atan2(1, 2)`, \[1, 2\]))

| ?L112 |
| --- |
| 0.4636476090008061e0 |

### md:eval(md:native(`atan2(1, 2)`, \[1, 2\]), ?A113)

| ?A113 |
| --- |
| 0.4636476090008061e0 |

### md:is(?H112, md:native(`sqrt(add(pow(-2, 2), pow(-1, 2)))`, \[-2, -1\]))

| ?H112 |
| --- |
| 2.23606797749979e0 |

### md:eval(md:native(`sqrt(add(pow(-2, 2), pow(-1, 2)))`, \[-2, -1\]), ?B113)

| ?B113 |
| --- |
| 2.23606797749979e0 |

### md:all\_native(\[-2, -1\])

Yes.

### md:is(?L112, md:native(`atan2(-1, -2)`, \[-1, -2\]))

| ?L112 |
| --- |
| -2.677945044588987e0 |

### md:eval(md:native(`atan2(-1, -2)`, \[-1, -2\]), ?C113)

| ?C113 |
| --- |
| -2.677945044588987e0 |

### md:is(?H112, md:native(`sqrt(add(pow(3, 2), pow(4, 2)))`, \[3, 4\]))

| ?H112 |
| --- |
| 5.0e0 |

### md:eval(md:native(`sqrt(add(pow(3, 2), pow(4, 2)))`, \[3, 4\]), ?D113)

| ?D113 |
| --- |
| 5.0e0 |

### md:compare(gt, 5.0e0, 0)

Yes.

### md:order(5.0e0, 0, ?E113)

| ?E113 |
| --- |
| "\>" |

### md:srl\_compare(5.0e0, 0.0e0, ?F113)

| ?F113 |
| --- |
| "\>" |

### md:is(?L112, md:native(`atan2(4, 3)`, \[4, 3\]))

| ?L112 |
| --- |
| 0.9272952180016122e0 |

### md:eval(md:native(`atan2(4, 3)`, \[4, 3\]), ?G113)

| ?G113 |
| --- |
| 0.9272952180016122e0 |

### md:is(?H112, md:native(`sqrt(add(pow(-4, 2), pow(3, 2)))`, \[-4, 3\]))

| ?H112 |
| --- |
| 5.0e0 |

### md:eval(md:native(`sqrt(add(pow(-4, 2), pow(3, 2)))`, \[-4, 3\]), ?H113)

| ?H113 |
| --- |
| 5.0e0 |

### md:all\_native(\[-4, 3\])

Yes.

### md:is(?L112, md:native(`atan2(3, -4)`, \[3, -4\]))

| ?L112 |
| --- |
| 2.498091544796509e0 |

### md:eval(md:native(`atan2(3, -4)`, \[3, -4\]), ?I113)

| ?I113 |
| --- |
| 2.498091544796509e0 |

### md:is(?H112, md:native(`sqrt(add(pow(decimal(5, 1), 2), pow(0, 2)))`, \[0.5, 0\]))

| ?H112 |
| --- |
| 0.5e0 |

### md:eval(md:native(`sqrt(add(pow(decimal(5, 1), 2), pow(0, 2)))`, \[0.5, 0\]), ?J113)

| ?J113 |
| --- |
| 0.5e0 |

### md:all\_native(\[0.5, 0\])

No.

### md:eval(`sqrt(add(pow(decimal(5, 1), 2), pow(0, 2)))`, ?K113)

| ?K113 |
| --- |
| 0.5e0 |

### md:eval\_args(\[`add(pow(decimal(5, 1), 2), pow(0, 2))`\], ?L113)

| ?L113 |
| --- |
| \[0.25\] |

### md:eval(`add(pow(decimal(5, 1), 2), pow(0, 2))`, ?M113)

| ?M113 |
| --- |
| 0.25 |

### md:eval\_args(\[`pow(decimal(5, 1), 2)`, `pow(0, 2)`\], ?N113)

| ?N113 |
| --- |
| \[0.25, 0\] |

### md:eval(`pow(decimal(5, 1), 2)`, ?O113)

| ?O113 |
| --- |
| 0.25 |

### md:eval\_args(\[0.5, 2\], ?P113)

| ?P113 |
| --- |
| \[0.5, 2\] |

### md:apply(pow, \[0.5, 2\], ?Q113)

| ?Q113 |
| --- |
| 0.25 |

### md:calculate(pow, \[0.5, 2\], ?R113)

| ?R113 |
| --- |
| 0.25 |

### md:shortest(25, 2, ?S113)

| ?S113 |
| --- |
| 0.25 |

### md:eval(`pow(0, 2)`, ?T113)

| ?T113 |
| --- |
| 0 |

### md:eval\_args(\[0, 2\], ?U113)

| ?U113 |
| --- |
| \[0, 2\] |

### md:apply(pow, \[0, 2\], ?V113)

| ?V113 |
| --- |
| 0 |

### md:calculate(pow, \[0, 2\], ?W113)

| ?W113 |
| --- |
| 0 |

### md:shortest(0, 0, ?X113)

| ?X113 |
| --- |
| 0 |

### md:apply(add, \[0.25, 0\], ?Y113)

| ?Y113 |
| --- |
| 0.25 |

### md:calculate(add, \[0.25, 0\], ?Z113)

| ?Z113 |
| --- |
| 0.25 |

### md:apply(sqrt, \[0.25\], ?A114)

| ?A114 |
| --- |
| 0.5e0 |

### md:floats(\[0.25\], \[?B114\])

| ?B114 |
| --- |
| 0.25e0 |

### md:float(0.25, ?C114)

| ?C114 |
| --- |
| 0.25e0 |

### md:srl\_float\_value(0.25, ?D114)

| ?D114 |
| --- |
| 0.25e0 |

### md:srl\_float\_operand(0.25)

No.

### md:srl\_decimal\_lexical(0.25, ?E114)

| ?E114 |
| --- |
| "0.25" |

### md:srl\_decimal\_normal(0.25, `decimal(F114, G114)`)

| ?F114 | ?G114 |
| --- | --- |
| 25 | 2 |

### md:srl\_decimal\_normal\_(25, 2, ?H114, ?I114)

| ?H114 | ?I114 |
| --- | --- |
| 25 | 2 |

### md:srl\_point("25", 2, 0, ?J114)

| ?J114 |
| --- |
| "0.25" |

### md:srl\_decimal\_prefix(25, ?K114)

| ?K114 |
| --- |
| "" |

### md:compare(gt, 0.5e0, 0)

Yes.

### md:order(0.5e0, 0, ?L114)

| ?L114 |
| --- |
| "\>" |

### md:srl\_compare(0.5e0, 0.0e0, ?M114)

| ?M114 |
| --- |
| "\>" |

### md:is(?L112, md:native(`atan2(0, decimal(5, 1))`, \[0, 0.5\]))

| ?L112 |
| --- |
| 0.0e0 |

### md:eval(md:native(`atan2(0, decimal(5, 1))`, \[0, 0.5\]), ?N114)

| ?N114 |
| --- |
| 0.0e0 |

### md:all\_native(\[0, 0.5\])

No.

### md:eval(`atan2(0, decimal(5, 1))`, ?O114)

| ?O114 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0, 0.5\], ?P114)

| ?P114 |
| --- |
| \[0, 0.5\] |

### md:apply(atan2, \[0, 0.5\], ?Q114)

| ?Q114 |
| --- |
| 0.0e0 |

### md:floats(\[0, 0.5\], \[?R114, ?S114\])

| ?R114 | ?S114 |
| --- | --- |
| 0.0e0 | 0.5e0 |

### md:is(?H112, md:native(`sqrt(add(pow(decimal(2718281828459045, 15), 2), pow(0, 2)))`, \[2.718281828459045, 0\]))

| ?H112 |
| --- |
| 2.718281828459045e0 |

### md:eval(md:native(`sqrt(add(pow(decimal(2718281828459045, 15), 2), pow(0, 2)))`, \[2.718281828459045, 0\]), ?T114)

| ?T114 |
| --- |
| 2.718281828459045e0 |

### md:all\_native(\[2.718281828459045, 0\])

No.

### md:eval(`sqrt(add(pow(decimal(2718281828459045, 15), 2), pow(0, 2)))`, ?U114)

| ?U114 |
| --- |
| 2.718281828459045e0 |

### md:eval\_args(\[`add(pow(decimal(2718281828459045, 15), 2), pow(0, 2))`\], ?V114)

| ?V114 |
| --- |
| \[7.389056098930648947679242312025\] |

### md:eval(`add(pow(decimal(2718281828459045, 15), 2), pow(0, 2))`, ?W114)

| ?W114 |
| --- |
| 7.389056098930648947679242312025 |

### md:eval\_args(\[`pow(decimal(2718281828459045, 15), 2)`, `pow(0, 2)`\], ?X114)

| ?X114 |
| --- |
| \[7.389056098930648947679242312025, 0\] |

### md:eval(`pow(decimal(2718281828459045, 15), 2)`, ?Y114)

| ?Y114 |
| --- |
| 7.389056098930648947679242312025 |

### md:eval\_args(\[2.718281828459045, 2\], ?Z114)

| ?Z114 |
| --- |
| \[2.718281828459045, 2\] |

### md:apply(pow, \[2.718281828459045, 2\], ?A115)

| ?A115 |
| --- |
| 7.389056098930648947679242312025 |

### md:calculate(pow, \[2.718281828459045, 2\], ?B115)

| ?B115 |
| --- |
| 7.389056098930648947679242312025 |

### md:shortest(7389056098930648947679242312025, 30, ?C115)

| ?C115 |
| --- |
| 7.389056098930648947679242312025 |

### md:apply(add, \[7.389056098930648947679242312025, 0\], ?D115)

| ?D115 |
| --- |
| 7.389056098930648947679242312025 |

### md:calculate(add, \[7.389056098930648947679242312025, 0\], ?E115)

| ?E115 |
| --- |
| 7.389056098930648947679242312025 |

### md:apply(sqrt, \[7.389056098930648947679242312025\], ?F115)

| ?F115 |
| --- |
| 2.718281828459045e0 |

### md:floats(\[7.389056098930648947679242312025\], \[?G115\])

| ?G115 |
| --- |
| 7.389056098930649e0 |

### md:float(7.389056098930648947679242312025, ?H115)

| ?H115 |
| --- |
| 7.389056098930649e0 |

### md:srl\_float\_value(7.389056098930648947679242312025, ?I115)

| ?I115 |
| --- |
| 7.389056098930649e0 |

### md:srl\_float\_operand(7.389056098930648947679242312025)

No.

### md:srl\_decimal\_lexical(7.389056098930648947679242312025, ?J115)

| ?J115 |
| --- |
| "7.389056098930648947679242312025" |

### md:srl\_decimal\_normal(7.389056098930648947679242312025, `decimal(K115, L115)`)

| ?K115 | ?L115 |
| --- | --- |
| 7389056098930648947679242312025 | 30 |

### md:srl\_decimal\_normal\_(7389056098930648947679242312025, 30, ?M115, ?N115)

| ?M115 | ?N115 |
| --- | --- |
| 7389056098930648947679242312025 | 30 |

### md:srl\_point("7389056098930648947679242312025", 31, 1, ?O115)

| ?O115 |
| --- |
| "7.389056098930648947679242312025" |

### md:srl\_decimal\_prefix(7389056098930648947679242312025, ?P115)

| ?P115 |
| --- |
| "" |

### md:compare(gt, 2.718281828459045e0, 0)

Yes.

### md:order(2.718281828459045e0, 0, ?Q115)

| ?Q115 |
| --- |
| "\>" |

### md:srl\_compare(2.718281828459045e0, 0.0e0, ?R115)

| ?R115 |
| --- |
| "\>" |

### md:is(?L112, md:native(`atan2(0, decimal(2718281828459045, 15))`, \[0, 2.718281828459045\]))

| ?L112 |
| --- |
| 0.0e0 |

### md:eval(md:native(`atan2(0, decimal(2718281828459045, 15))`, \[0, 2.718281828459045\]), ?S115)

| ?S115 |
| --- |
| 0.0e0 |

### md:all\_native(\[0, 2.718281828459045\])

No.

### md:eval(`atan2(0, decimal(2718281828459045, 15))`, ?T115)

| ?T115 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0, 2.718281828459045\], ?U115)

| ?U115 |
| --- |
| \[0, 2.718281828459045\] |

### md:apply(atan2, \[0, 2.718281828459045\], ?V115)

| ?V115 |
| --- |
| 0.0e0 |

### md:floats(\[0, 2.718281828459045\], \[?W115, ?X115\])

| ?W115 | ?X115 |
| --- | --- |
| 0.0e0 | 2.718281828459045e0 |

### md:is(?H112, md:native(`sqrt(add(pow(0, 2), pow(decimal(3141592653589793, 15), 2)))`, \[0, 3.141592653589793\]))

| ?H112 |
| --- |
| 3.141592653589793e0 |

### md:eval(md:native(`sqrt(add(pow(0, 2), pow(decimal(3141592653589793, 15), 2)))`, \[0, 3.141592653589793\]), ?Y115)

| ?Y115 |
| --- |
| 3.141592653589793e0 |

### md:all\_native(\[0, 3.141592653589793\])

No.

### md:eval(`sqrt(add(pow(0, 2), pow(decimal(3141592653589793, 15), 2)))`, ?Z115)

| ?Z115 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[`add(pow(0, 2), pow(decimal(3141592653589793, 15), 2))`\], ?A116)

| ?A116 |
| --- |
| \[9.869604401089357120529513782849\] |

### md:eval(`add(pow(0, 2), pow(decimal(3141592653589793, 15), 2))`, ?B116)

| ?B116 |
| --- |
| 9.869604401089357120529513782849 |

### md:eval\_args(\[`pow(0, 2)`, `pow(decimal(3141592653589793, 15), 2)`\], ?C116)

| ?C116 |
| --- |
| \[0, 9.869604401089357120529513782849\] |

### md:eval(`pow(decimal(3141592653589793, 15), 2)`, ?D116)

| ?D116 |
| --- |
| 9.869604401089357120529513782849 |

### md:eval\_args(\[3.141592653589793, 2\], ?E116)

| ?E116 |
| --- |
| \[3.141592653589793, 2\] |

### md:apply(pow, \[3.141592653589793, 2\], ?F116)

| ?F116 |
| --- |
| 9.869604401089357120529513782849 |

### md:calculate(pow, \[3.141592653589793, 2\], ?G116)

| ?G116 |
| --- |
| 9.869604401089357120529513782849 |

### md:shortest(9869604401089357120529513782849, 30, ?H116)

| ?H116 |
| --- |
| 9.869604401089357120529513782849 |

### md:apply(add, \[0, 9.869604401089357120529513782849\], ?I116)

| ?I116 |
| --- |
| 9.869604401089357120529513782849 |

### md:calculate(add, \[0, 9.869604401089357120529513782849\], ?J116)

| ?J116 |
| --- |
| 9.869604401089357120529513782849 |

### md:apply(sqrt, \[9.869604401089357120529513782849\], ?K116)

| ?K116 |
| --- |
| 3.141592653589793e0 |

### md:floats(\[9.869604401089357120529513782849\], \[?L116\])

| ?L116 |
| --- |
| 9.869604401089358e0 |

### md:float(9.869604401089357120529513782849, ?M116)

| ?M116 |
| --- |
| 9.869604401089358e0 |

### md:srl\_float\_value(9.869604401089357120529513782849, ?N116)

| ?N116 |
| --- |
| 9.869604401089358e0 |

### md:srl\_float\_operand(9.869604401089357120529513782849)

No.

### md:srl\_decimal\_lexical(9.869604401089357120529513782849, ?O116)

| ?O116 |
| --- |
| "9.869604401089357120529513782849" |

### md:srl\_decimal\_normal(9.869604401089357120529513782849, `decimal(P116, Q116)`)

| ?P116 | ?Q116 |
| --- | --- |
| 9869604401089357120529513782849 | 30 |

### md:srl\_decimal\_normal\_(9869604401089357120529513782849, 30, ?R116, ?S116)

| ?R116 | ?S116 |
| --- | --- |
| 9869604401089357120529513782849 | 30 |

### md:srl\_point("9869604401089357120529513782849", 31, 1, ?T116)

| ?T116 |
| --- |
| "9.869604401089357120529513782849" |

### md:srl\_decimal\_prefix(9869604401089357120529513782849, ?U116)

| ?U116 |
| --- |
| "" |

### md:compare(gt, 3.141592653589793e0, 0)

Yes.

### md:order(3.141592653589793e0, 0, ?V116)

| ?V116 |
| --- |
| "\>" |

### md:srl\_compare(3.141592653589793e0, 0.0e0, ?W116)

| ?W116 |
| --- |
| "\>" |

### md:is(?L112, md:native(`atan2(decimal(3141592653589793, 15), 0)`, \[3.141592653589793, 0\]))

| ?L112 |
| --- |
| 1.5707963267948966e0 |

### md:eval(md:native(`atan2(decimal(3141592653589793, 15), 0)`, \[3.141592653589793, 0\]), ?X116)

| ?X116 |
| --- |
| 1.5707963267948966e0 |

### md:all\_native(\[3.141592653589793, 0\])

No.

### md:eval(`atan2(decimal(3141592653589793, 15), 0)`, ?Y116)

| ?Y116 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[3.141592653589793, 0\], ?Z116)

| ?Z116 |
| --- |
| \[3.141592653589793, 0\] |

### md:apply(atan2, \[3.141592653589793, 0\], ?A117)

| ?A117 |
| --- |
| 1.5707963267948966e0 |

### md:floats(\[3.141592653589793, 0\], \[?B117, ?C117\])

| ?B117 | ?C117 |
| --- | --- |
| 3.141592653589793e0 | 0.0e0 |

### md:is(?H112, md:native(`sqrt(add(pow(decimal(-15707963267948966, 16), 2), pow(0, 2)))`, \[-1.5707963267948966, 0\]))

| ?H112 |
| --- |
| 1.5707963267948966e0 |

### md:eval(md:native(`sqrt(add(pow(decimal(-15707963267948966, 16), 2), pow(0, 2)))`, \[-1.5707963267948966, 0\]), ?D117)

| ?D117 |
| --- |
| 1.5707963267948966e0 |

### md:all\_native(\[-1.5707963267948966, 0\])

No.

### md:eval(`sqrt(add(pow(decimal(-15707963267948966, 16), 2), pow(0, 2)))`, ?E117)

| ?E117 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[`add(pow(decimal(-15707963267948966, 16), 2), pow(0, 2))`\], ?F117)

| ?F117 |
| --- |
| \[2.46740110027233959429164380469156\] |

### md:eval(`add(pow(decimal(-15707963267948966, 16), 2), pow(0, 2))`, ?G117)

| ?G117 |
| --- |
| 2.46740110027233959429164380469156 |

### md:eval\_args(\[`pow(decimal(-15707963267948966, 16), 2)`, `pow(0, 2)`\], ?H117)

| ?H117 |
| --- |
| \[2.46740110027233959429164380469156, 0\] |

### md:eval(`pow(decimal(-15707963267948966, 16), 2)`, ?I117)

| ?I117 |
| --- |
| 2.46740110027233959429164380469156 |

### md:eval\_args(\[-1.5707963267948966, 2\], ?J117)

| ?J117 |
| --- |
| \[-1.5707963267948966, 2\] |

### md:apply(pow, \[-1.5707963267948966, 2\], ?K117)

| ?K117 |
| --- |
| 2.46740110027233959429164380469156 |

### md:calculate(pow, \[-1.5707963267948966, 2\], ?L117)

| ?L117 |
| --- |
| 2.46740110027233959429164380469156 |

### md:shortest(246740110027233959429164380469156, 32, ?M117)

| ?M117 |
| --- |
| 2.46740110027233959429164380469156 |

### md:apply(add, \[2.46740110027233959429164380469156, 0\], ?N117)

| ?N117 |
| --- |
| 2.46740110027233959429164380469156 |

### md:calculate(add, \[2.46740110027233959429164380469156, 0\], ?O117)

| ?O117 |
| --- |
| 2.46740110027233959429164380469156 |

### md:apply(sqrt, \[2.46740110027233959429164380469156\], ?P117)

| ?P117 |
| --- |
| 1.5707963267948966e0 |

### md:floats(\[2.46740110027233959429164380469156\], \[?Q117\])

| ?Q117 |
| --- |
| 2.4674011002723395e0 |

### md:float(2.46740110027233959429164380469156, ?R117)

| ?R117 |
| --- |
| 2.4674011002723395e0 |

### md:srl\_float\_value(2.46740110027233959429164380469156, ?S117)

| ?S117 |
| --- |
| 2.4674011002723395e0 |

### md:srl\_float\_operand(2.46740110027233959429164380469156)

No.

### md:srl\_decimal\_lexical(2.46740110027233959429164380469156, ?T117)

| ?T117 |
| --- |
| "2.46740110027233959429164380469156" |

### md:srl\_decimal\_normal(2.46740110027233959429164380469156, `decimal(U117, V117)`)

| ?U117 | ?V117 |
| --- | --- |
| 246740110027233959429164380469156 | 32 |

### md:srl\_decimal\_normal\_(246740110027233959429164380469156, 32, ?W117, ?X117)

| ?W117 | ?X117 |
| --- | --- |
| 246740110027233959429164380469156 | 32 |

### md:srl\_point("246740110027233959429164380469156", 33, 1, ?Y117)

| ?Y117 |
| --- |
| "2.46740110027233959429164380469156" |

### md:srl\_decimal\_prefix(246740110027233959429164380469156, ?Z117)

| ?Z117 |
| --- |
| "" |

### md:compare(gt, 1.5707963267948966e0, 0)

Yes.

### md:order(1.5707963267948966e0, 0, ?A118)

| ?A118 |
| --- |
| "\>" |

### md:srl\_compare(1.5707963267948966e0, 0.0e0, ?B118)

| ?B118 |
| --- |
| "\>" |

### md:is(?L112, md:native(`atan2(0, decimal(-15707963267948966, 16))`, \[0, -1.5707963267948966\]))

| ?L112 |
| --- |
| 3.141592653589793e0 |

### md:eval(md:native(`atan2(0, decimal(-15707963267948966, 16))`, \[0, -1.5707963267948966\]), ?C118)

| ?C118 |
| --- |
| 3.141592653589793e0 |

### md:all\_native(\[0, -1.5707963267948966\])

No.

### md:eval(`atan2(0, decimal(-15707963267948966, 16))`, ?D118)

| ?D118 |
| --- |
| 3.141592653589793e0 |

### md:eval\_args(\[0, -1.5707963267948966\], ?E118)

| ?E118 |
| --- |
| \[0, -1.5707963267948966\] |

### md:apply(atan2, \[0, -1.5707963267948966\], ?F118)

| ?F118 |
| --- |
| 3.141592653589793e0 |

### md:floats(\[0, -1.5707963267948966\], \[?G118, ?H118\])

| ?G118 | ?H118 |
| --- | --- |
| 0.0e0 | -1.5707963267948966e0 |

### question 5(?I118, ?J118)

| ?I118 | ?J118 |
| --- | --- |
| -1.0e0 | 1.2246467991473532e-16 |

### power(e, pi times i, ?K118, ?L118)

| ?K118 | ?L118 |
| --- | --- |
| -1.0e0 | 1.2246467991473532e-16 |

### question 6(?M118, ?N118)

| ?M118 | ?N118 |
| --- | --- |
| 0.20787957635076193e0 | 0.0e0 |

### power(i, i, ?O118, ?P118)

| ?O118 | ?P118 |
| --- | --- |
| 0.20787957635076193e0 | 0.0e0 |

### question 7(?Q118, ?R118)

| ?Q118 | ?R118 |
| --- | --- |
| 0.20787957635076193e0 | 0.0e0 |

### power(e, minus half pi, ?S118, ?T118)

| ?S118 | ?T118 |
| --- | --- |
| 0.20787957635076193e0 | 0.0e0 |

### question 8(?U118, ?V118)

| ?U118 | ?V118 |
| --- | --- |
| 1.5707963267948966e0 | 1.3169578969248166e0 |

### arcsine(2, ?W118, ?X118)

| ?W118 | ?X118 |
| --- | --- |
| 1.5707963267948966e0 | 1.3169578969248166e0 |

### distances(?Y118, ?Z118, ?A119)

| ?Y118 | ?Z118 | ?A119 |
| --- | --- | --- |
| 1 | 1.0e0 | 1.0e0 |
| 2 | 1.0e0 | 2.0e0 |
| i | 0.0e0 | 1.4142135623730951e0 |
| minus 1 | -1.0e0 | 1.0e0 |
| minus i | 0.0e0 | 1.4142135623730951e0 |
| 2 + i | 0.8740320488976422e0 | 2.2882456112707374e0 |
| minus 2 - i | -0.8740320488976422e0 | 2.2882456112707374e0 |
| 3 + 4i | 0.5923591472464005e0 | 5.06449510224598e0 |
| minus 4 + 3i | -0.794155603863008e0 | 5.036796290982293e0 |
| half | 0.5e0 | 1.0e0 |
| e | 1.0e0 | 2.718281828459045e0 |
| pi times i | 0.0e0 | 3.296908309475615e0 |
| minus half pi | -1.0e0 | 1.5707963267948966e0 |

### md:is(?B119, md:native(`asin(1.0)`, \[1.0e0\]))

| ?B119 |
| --- |
| 1.5707963267948966e0 |

### md:eval(md:native(`asin(1.0)`, \[1.0e0\]), ?C119)

| ?C119 |
| --- |
| 1.5707963267948966e0 |

### md:all\_native(\[1.0e0\])

Yes.

### md:is(?D119, `log(struct('md:native', add(1.0, sqrt(sub(pow(1.0, 2), 1))), [1.0]))`)

| ?D119 |
| --- |
| 0.0e0 |

### md:eval(`log(struct('md:native', add(1.0, sqrt(sub(pow(1.0, 2), 1))), [1.0]))`, ?E119)

| ?E119 |
| --- |
| 0.0e0 |

### md:eval\_args(\[md:native(`add(1.0, sqrt(sub(pow(1.0, 2), 1)))`, \[1.0e0\])\], ?F119)

| ?F119 |
| --- |
| \[1.0e0\] |

### md:eval(md:native(`add(1.0, sqrt(sub(pow(1.0, 2), 1)))`, \[1.0e0\]), ?G119)

| ?G119 |
| --- |
| 1.0e0 |

### md:is(?D119, `log(struct('md:native', add(2.0, sqrt(sub(pow(2.0, 2), 1))), [2.0]))`)

| ?D119 |
| --- |
| 1.3169578969248166e0 |

### md:eval(`log(struct('md:native', add(2.0, sqrt(sub(pow(2.0, 2), 1))), [2.0]))`, ?H119)

| ?H119 |
| --- |
| 1.3169578969248166e0 |

### md:eval\_args(\[md:native(`add(2.0, sqrt(sub(pow(2.0, 2), 1)))`, \[2.0e0\])\], ?I119)

| ?I119 |
| --- |
| \[3.732050807568877e0\] |

### md:eval(md:native(`add(2.0, sqrt(sub(pow(2.0, 2), 1)))`, \[2.0e0\]), ?J119)

| ?J119 |
| --- |
| 3.732050807568877e0 |

### md:all\_native(\[2.0e0\])

Yes.

### md:apply(log, \[3.732050807568877e0\], ?K119)

| ?K119 |
| --- |
| 1.3169578969248166e0 |

### md:floats(\[3.732050807568877e0\], \[?L119\])

| ?L119 |
| --- |
| 3.732050807568877e0 |

### md:is(?B119, md:native(`asin(0.0)`, \[0.0e0\]))

| ?B119 |
| --- |
| 0.0e0 |

### md:eval(md:native(`asin(0.0)`, \[0.0e0\]), ?M119)

| ?M119 |
| --- |
| 0.0e0 |

### md:all\_native(\[0.0e0\])

Yes.

### md:number(1.4142135623730951e0)

Yes.

### md:is(?D119, `log(struct('md:native', add(1.4142135623730951, sqrt(sub(pow(1.4142135623730951, 2), 1))), [1.4142135623730951]))`)

| ?D119 |
| --- |
| 0.8813735870195432e0 |

### md:eval(`log(struct('md:native', add(1.4142135623730951, sqrt(sub(pow(1.4142135623730951, 2), 1))), [1.4142135623730951]))`, ?N119)

| ?N119 |
| --- |
| 0.8813735870195432e0 |

### md:eval\_args(\[md:native(`add(1.4142135623730951, sqrt(sub(pow(1.4142135623730951, 2), 1)))`, \[1.4142135623730951e0\])\], ?O119)

| ?O119 |
| --- |
| \[2.4142135623730954e0\] |

### md:eval(md:native(`add(1.4142135623730951, sqrt(sub(pow(1.4142135623730951, 2), 1)))`, \[1.4142135623730951e0\]), ?P119)

| ?P119 |
| --- |
| 2.4142135623730954e0 |

### md:all\_native(\[1.4142135623730951e0\])

Yes.

### md:apply(log, \[2.4142135623730954e0\], ?Q119)

| ?Q119 |
| --- |
| 0.8813735870195432e0 |

### md:floats(\[2.4142135623730954e0\], \[?R119\])

| ?R119 |
| --- |
| 2.4142135623730954e0 |

### md:number(-1.0e0)

Yes.

### md:is(?B119, md:native(`asin(-1.0)`, \[-1.0e0\]))

| ?B119 |
| --- |
| -1.5707963267948966e0 |

### md:eval(md:native(`asin(-1.0)`, \[-1.0e0\]), ?S119)

| ?S119 |
| --- |
| -1.5707963267948966e0 |

### md:all\_native(\[-1.0e0\])

Yes.

### md:number(0.8740320488976422e0)

Yes.

### md:is(?B119, md:native(`asin(0.8740320488976422)`, \[0.8740320488976422e0\]))

| ?B119 |
| --- |
| 1.0634400235777521e0 |

### md:eval(md:native(`asin(0.8740320488976422)`, \[0.8740320488976422e0\]), ?T119)

| ?T119 |
| --- |
| 1.0634400235777521e0 |

### md:all\_native(\[0.8740320488976422e0\])

Yes.

### md:number(2.2882456112707374e0)

Yes.

### md:is(?D119, `log(struct('md:native', add(2.2882456112707374, sqrt(sub(pow(2.2882456112707374, 2), 1))), [2.2882456112707374]))`)

| ?D119 |
| --- |
| 1.4693517443681854e0 |

### md:eval(`log(struct('md:native', add(2.2882456112707374, sqrt(sub(pow(2.2882456112707374, 2), 1))), [2.2882456112707374]))`, ?U119)

| ?U119 |
| --- |
| 1.4693517443681854e0 |

### md:eval\_args(\[md:native(`add(2.2882456112707374, sqrt(sub(pow(2.2882456112707374, 2), 1)))`, \[2.2882456112707374e0\])\], ?V119)

| ?V119 |
| --- |
| \[4.34641663854223e0\] |

### md:eval(md:native(`add(2.2882456112707374, sqrt(sub(pow(2.2882456112707374, 2), 1)))`, \[2.2882456112707374e0\]), ?W119)

| ?W119 |
| --- |
| 4.34641663854223e0 |

### md:all\_native(\[2.2882456112707374e0\])

Yes.

### md:apply(log, \[4.34641663854223e0\], ?X119)

| ?X119 |
| --- |
| 1.4693517443681854e0 |

### md:floats(\[4.34641663854223e0\], \[?Y119\])

| ?Y119 |
| --- |
| 4.34641663854223e0 |

### md:number(-0.8740320488976422e0)

Yes.

### md:is(?B119, md:native(`asin(-0.8740320488976422)`, \[-0.8740320488976422e0\]))

| ?B119 |
| --- |
| -1.0634400235777521e0 |

### md:eval(md:native(`asin(-0.8740320488976422)`, \[-0.8740320488976422e0\]), ?Z119)

| ?Z119 |
| --- |
| -1.0634400235777521e0 |

### md:all\_native(\[-0.8740320488976422e0\])

Yes.

### md:number(0.5923591472464005e0)

Yes.

### md:is(?B119, md:native(`asin(0.5923591472464005)`, \[0.5923591472464005e0\]))

| ?B119 |
| --- |
| 0.6339838656391769e0 |

### md:eval(md:native(`asin(0.5923591472464005)`, \[0.5923591472464005e0\]), ?A120)

| ?A120 |
| --- |
| 0.6339838656391769e0 |

### md:all\_native(\[0.5923591472464005e0\])

Yes.

### md:number(5.06449510224598e0)

Yes.

### md:is(?D119, `log(struct('md:native', add(5.06449510224598, sqrt(sub(pow(5.06449510224598, 2), 1))), [5.06449510224598]))`)

| ?D119 |
| --- |
| 2.305509031243477e0 |

### md:eval(`log(struct('md:native', add(5.06449510224598, sqrt(sub(pow(5.06449510224598, 2), 1))), [5.06449510224598]))`, ?B120)

| ?B120 |
| --- |
| 2.305509031243477e0 |

### md:eval\_args(\[md:native(`add(5.06449510224598, sqrt(sub(pow(5.06449510224598, 2), 1)))`, \[5.06449510224598e0\])\], ?C120)

| ?C120 |
| --- |
| \[10.029282171262487e0\] |

### md:eval(md:native(`add(5.06449510224598, sqrt(sub(pow(5.06449510224598, 2), 1)))`, \[5.06449510224598e0\]), ?D120)

| ?D120 |
| --- |
| 10.029282171262487e0 |

### md:all\_native(\[5.06449510224598e0\])

Yes.

### md:apply(log, \[10.029282171262487e0\], ?E120)

| ?E120 |
| --- |
| 2.305509031243477e0 |

### md:floats(\[10.029282171262487e0\], \[?F120\])

| ?F120 |
| --- |
| 10.029282171262487e0 |

### md:number(-0.794155603863008e0)

Yes.

### md:is(?B119, md:native(`asin(-0.794155603863008)`, \[-0.794155603863008e0\]))

| ?B119 |
| --- |
| -0.9176168533514791e0 |

### md:eval(md:native(`asin(-0.794155603863008)`, \[-0.794155603863008e0\]), ?G120)

| ?G120 |
| --- |
| -0.9176168533514791e0 |

### md:all\_native(\[-0.794155603863008e0\])

Yes.

### md:number(5.036796290982293e0)

Yes.

### md:is(?D119, `log(struct('md:native', add(5.036796290982293, sqrt(sub(pow(5.036796290982293, 2), 1))), [5.036796290982293]))`)

| ?D119 |
| --- |
| 2.2999140408792695e0 |

### md:eval(`log(struct('md:native', add(5.036796290982293, sqrt(sub(pow(5.036796290982293, 2), 1))), [5.036796290982293]))`, ?H120)

| ?H120 |
| --- |
| 2.2999140408792695e0 |

### md:eval\_args(\[md:native(`add(5.036796290982293, sqrt(sub(pow(5.036796290982293, 2), 1)))`, \[5.036796290982293e0\])\], ?I120)

| ?I120 |
| --- |
| \[9.973325119709315e0\] |

### md:eval(md:native(`add(5.036796290982293, sqrt(sub(pow(5.036796290982293, 2), 1)))`, \[5.036796290982293e0\]), ?J120)

| ?J120 |
| --- |
| 9.973325119709315e0 |

### md:all\_native(\[5.036796290982293e0\])

Yes.

### md:apply(log, \[9.973325119709315e0\], ?K120)

| ?K120 |
| --- |
| 2.2999140408792695e0 |

### md:floats(\[9.973325119709315e0\], \[?L120\])

| ?L120 |
| --- |
| 9.973325119709315e0 |

### md:is(?B119, md:native(`asin(0.5)`, \[0.5e0\]))

| ?B119 |
| --- |
| 0.5235987755982989e0 |

### md:eval(md:native(`asin(0.5)`, \[0.5e0\]), ?M120)

| ?M120 |
| --- |
| 0.5235987755982989e0 |

### md:all\_native(\[0.5e0\])

Yes.

### md:is(?D119, `log(struct('md:native', add(2.718281828459045, sqrt(sub(pow(2.718281828459045, 2), 1))), [2.718281828459045]))`)

| ?D119 |
| --- |
| 1.6574544541530771e0 |

### md:eval(`log(struct('md:native', add(2.718281828459045, sqrt(sub(pow(2.718281828459045, 2), 1))), [2.718281828459045]))`, ?N120)

| ?N120 |
| --- |
| 1.6574544541530771e0 |

### md:eval\_args(\[md:native(`add(2.718281828459045, sqrt(sub(pow(2.718281828459045, 2), 1)))`, \[2.718281828459045e0\])\], ?O120)

| ?O120 |
| --- |
| \[5.245940052770759e0\] |

### md:eval(md:native(`add(2.718281828459045, sqrt(sub(pow(2.718281828459045, 2), 1)))`, \[2.718281828459045e0\]), ?P120)

| ?P120 |
| --- |
| 5.245940052770759e0 |

### md:all\_native(\[2.718281828459045e0\])

Yes.

### md:apply(log, \[5.245940052770759e0\], ?Q120)

| ?Q120 |
| --- |
| 1.6574544541530771e0 |

### md:floats(\[5.245940052770759e0\], \[?R120\])

| ?R120 |
| --- |
| 5.245940052770759e0 |

### md:number(3.296908309475615e0)

Yes.

### md:is(?D119, `log(struct('md:native', add(3.296908309475615, sqrt(sub(pow(3.296908309475615, 2), 1))), [3.296908309475615]))`)

| ?D119 |
| --- |
| 1.8622957433108482e0 |

### md:eval(`log(struct('md:native', add(3.296908309475615, sqrt(sub(pow(3.296908309475615, 2), 1))), [3.296908309475615]))`, ?S120)

| ?S120 |
| --- |
| 1.8622957433108482e0 |

### md:eval\_args(\[md:native(`add(3.296908309475615, sqrt(sub(pow(3.296908309475615, 2), 1)))`, \[3.296908309475615e0\])\], ?T120)

| ?T120 |
| --- |
| \[6.438500963065408e0\] |

### md:eval(md:native(`add(3.296908309475615, sqrt(sub(pow(3.296908309475615, 2), 1)))`, \[3.296908309475615e0\]), ?U120)

| ?U120 |
| --- |
| 6.438500963065408e0 |

### md:all\_native(\[3.296908309475615e0\])

Yes.

### md:apply(log, \[6.438500963065408e0\], ?V120)

| ?V120 |
| --- |
| 1.8622957433108482e0 |

### md:floats(\[6.438500963065408e0\], \[?W120\])

| ?W120 |
| --- |
| 6.438500963065408e0 |

### md:is(?D119, `log(struct('md:native', add(1.5707963267948966, sqrt(sub(pow(1.5707963267948966, 2), 1))), [1.5707963267948966]))`)

| ?D119 |
| --- |
| 1.0232274785475506e0 |

### md:eval(`log(struct('md:native', add(1.5707963267948966, sqrt(sub(pow(1.5707963267948966, 2), 1))), [1.5707963267948966]))`, ?X120)

| ?X120 |
| --- |
| 1.0232274785475506e0 |

### md:eval\_args(\[md:native(`add(1.5707963267948966, sqrt(sub(pow(1.5707963267948966, 2), 1)))`, \[1.5707963267948966e0\])\], ?Y120)

| ?Y120 |
| --- |
| \[2.782159649779516e0\] |

### md:eval(md:native(`add(1.5707963267948966, sqrt(sub(pow(1.5707963267948966, 2), 1)))`, \[1.5707963267948966e0\]), ?Z120)

| ?Z120 |
| --- |
| 2.782159649779516e0 |

### md:all\_native(\[1.5707963267948966e0\])

Yes.

### md:apply(log, \[2.782159649779516e0\], ?A121)

| ?A121 |
| --- |
| 1.0232274785475506e0 |

### md:floats(\[2.782159649779516e0\], \[?B121\])

| ?B121 |
| --- |
| 2.782159649779516e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, 1), 2), pow(0, 2)))`, \[1, 0\]))

| ?C121 |
| --- |
| 2.0e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, 1), 2), pow(0, 2)))`, \[1, 0\]), ?D121)

| ?D121 |
| --- |
| 2.0e0 |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, 1), 2), pow(0, 2)))`, \[1, 0\]))

| ?E121 |
| --- |
| 0.0e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, 1), 2), pow(0, 2)))`, \[1, 0\]), ?F121)

| ?F121 |
| --- |
| 0.0e0 |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(2.0, 0.0), [2.0, 0.0]), 2)))`)

| ?G121 |
| --- |
| 1.0e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(2.0, 0.0), [2.0, 0.0]), 2)))`, ?H121)

| ?H121 |
| --- |
| 1.0e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(2.0, 0.0), [2.0, 0.0]), 2))`\], ?I121)

| ?I121 |
| --- |
| \[-1, 1.0e0\] |

### md:eval(`min(1, div(struct('md:native', sub(2.0, 0.0), [2.0, 0.0]), 2))`, ?J121)

| ?J121 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(2.0, 0.0), [2.0, 0.0]), 2)`\], ?K121)

| ?K121 |
| --- |
| \[1, 1.0e0\] |

### md:eval(`div(struct('md:native', sub(2.0, 0.0), [2.0, 0.0]), 2)`, ?L121)

| ?L121 |
| --- |
| 1.0e0 |

### md:eval\_args(\[md:native(`sub(2.0, 0.0)`, \[2.0e0, 0.0e0\]), 2\], ?M121)

| ?M121 |
| --- |
| \[2.0e0, 2\] |

### md:eval(md:native(`sub(2.0, 0.0)`, \[2.0e0, 0.0e0\]), ?N121)

| ?N121 |
| --- |
| 2.0e0 |

### md:apply(div, \[2.0e0, 2\], ?O121)

| ?O121 |
| --- |
| 1.0e0 |

### md:apply(min, \[1, 1.0e0\], ?P121)

| ?P121 |
| --- |
| 1.0e0 |

### md:apply(max, \[-1, 1.0e0\], ?Q121)

| ?Q121 |
| --- |
| 1.0e0 |

### md:is(?R121, `max(1, div(struct('md:native', add(2.0, 0.0), [2.0, 0.0]), 2))`)

| ?R121 |
| --- |
| 1.0e0 |

### md:eval(`max(1, div(struct('md:native', add(2.0, 0.0), [2.0, 0.0]), 2))`, ?S121)

| ?S121 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(2.0, 0.0), [2.0, 0.0]), 2)`\], ?T121)

| ?T121 |
| --- |
| \[1, 1.0e0\] |

### md:eval(`div(struct('md:native', add(2.0, 0.0), [2.0, 0.0]), 2)`, ?U121)

| ?U121 |
| --- |
| 1.0e0 |

### md:eval\_args(\[md:native(`add(2.0, 0.0)`, \[2.0e0, 0.0e0\]), 2\], ?V121)

| ?V121 |
| --- |
| \[2.0e0, 2\] |

### md:eval(md:native(`add(2.0, 0.0)`, \[2.0e0, 0.0e0\]), ?W121)

| ?W121 |
| --- |
| 2.0e0 |

### md:apply(max, \[1, 1.0e0\], ?X121)

| ?X121 |
| --- |
| 1.0e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, 2), 2), pow(0, 2)))`, \[2, 0\]))

| ?C121 |
| --- |
| 3.0e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, 2), 2), pow(0, 2)))`, \[2, 0\]), ?Y121)

| ?Y121 |
| --- |
| 3.0e0 |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, 2), 2), pow(0, 2)))`, \[2, 0\]))

| ?E121 |
| --- |
| 1.0e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, 2), 2), pow(0, 2)))`, \[2, 0\]), ?Z121)

| ?Z121 |
| --- |
| 1.0e0 |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(3.0, 1.0), [3.0, 1.0]), 2)))`)

| ?G121 |
| --- |
| 1.0e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(3.0, 1.0), [3.0, 1.0]), 2)))`, ?A122)

| ?A122 |
| --- |
| 1.0e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(3.0, 1.0), [3.0, 1.0]), 2))`\], ?B122)

| ?B122 |
| --- |
| \[-1, 1.0e0\] |

### md:eval(`min(1, div(struct('md:native', sub(3.0, 1.0), [3.0, 1.0]), 2))`, ?C122)

| ?C122 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(3.0, 1.0), [3.0, 1.0]), 2)`\], ?D122)

| ?D122 |
| --- |
| \[1, 1.0e0\] |

### md:eval(`div(struct('md:native', sub(3.0, 1.0), [3.0, 1.0]), 2)`, ?E122)

| ?E122 |
| --- |
| 1.0e0 |

### md:eval\_args(\[md:native(`sub(3.0, 1.0)`, \[3.0e0, 1.0e0\]), 2\], ?F122)

| ?F122 |
| --- |
| \[2.0e0, 2\] |

### md:eval(md:native(`sub(3.0, 1.0)`, \[3.0e0, 1.0e0\]), ?G122)

| ?G122 |
| --- |
| 2.0e0 |

### md:all\_native(\[3.0e0, 1.0e0\])

Yes.

### md:is(?R121, `max(1, div(struct('md:native', add(3.0, 1.0), [3.0, 1.0]), 2))`)

| ?R121 |
| --- |
| 2.0e0 |

### md:eval(`max(1, div(struct('md:native', add(3.0, 1.0), [3.0, 1.0]), 2))`, ?H122)

| ?H122 |
| --- |
| 2.0e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(3.0, 1.0), [3.0, 1.0]), 2)`\], ?I122)

| ?I122 |
| --- |
| \[1, 2.0e0\] |

### md:eval(`div(struct('md:native', add(3.0, 1.0), [3.0, 1.0]), 2)`, ?J122)

| ?J122 |
| --- |
| 2.0e0 |

### md:eval\_args(\[md:native(`add(3.0, 1.0)`, \[3.0e0, 1.0e0\]), 2\], ?K122)

| ?K122 |
| --- |
| \[4.0e0, 2\] |

### md:eval(md:native(`add(3.0, 1.0)`, \[3.0e0, 1.0e0\]), ?L122)

| ?L122 |
| --- |
| 4.0e0 |

### md:apply(div, \[4.0e0, 2\], ?M122)

| ?M122 |
| --- |
| 2.0e0 |

### md:floats(\[4.0e0, 2\], \[?N122, ?O122\])

| ?N122 | ?O122 |
| --- | --- |
| 4.0e0 | 2.0e0 |

### md:apply(max, \[1, 2.0e0\], ?P122)

| ?P122 |
| --- |
| 2.0e0 |

### md:floats(\[1, 2.0e0\], \[?Q122, ?R122\])

| ?Q122 | ?R122 |
| --- | --- |
| 1.0e0 | 2.0e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, 0), 2), pow(1, 2)))`, \[0, 1\]))

| ?C121 |
| --- |
| 1.4142135623730951e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, 0), 2), pow(1, 2)))`, \[0, 1\]), ?S122)

| ?S122 |
| --- |
| 1.4142135623730951e0 |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, 0), 2), pow(1, 2)))`, \[0, 1\]))

| ?E121 |
| --- |
| 1.4142135623730951e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, 0), 2), pow(1, 2)))`, \[0, 1\]), ?T122)

| ?T122 |
| --- |
| 1.4142135623730951e0 |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(1.4142135623730951, 1.4142135623730951), [1.4142135623730951, 1.4142135623730951]), 2)))`)

| ?G121 |
| --- |
| 0.0e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(1.4142135623730951, 1.4142135623730951), [1.4142135623730951, 1.4142135623730951]), 2)))`, ?U122)

| ?U122 |
| --- |
| 0.0e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(1.4142135623730951, 1.4142135623730951), [1.4142135623730951, 1.4142135623730951]), 2))`\], ?V122)

| ?V122 |
| --- |
| \[-1, 0.0e0\] |

### md:eval(`min(1, div(struct('md:native', sub(1.4142135623730951, 1.4142135623730951), [1.4142135623730951, 1.4142135623730951]), 2))`, ?W122)

| ?W122 |
| --- |
| 0.0e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(1.4142135623730951, 1.4142135623730951), [1.4142135623730951, 1.4142135623730951]), 2)`\], ?X122)

| ?X122 |
| --- |
| \[1, 0.0e0\] |

### md:eval(`div(struct('md:native', sub(1.4142135623730951, 1.4142135623730951), [1.4142135623730951, 1.4142135623730951]), 2)`, ?Y122)

| ?Y122 |
| --- |
| 0.0e0 |

### md:eval\_args(\[md:native(`sub(1.4142135623730951, 1.4142135623730951)`, \[1.4142135623730951e0, 1.4142135623730951e0\]), 2\], ?Z122)

| ?Z122 |
| --- |
| \[0.0e0, 2\] |

### md:eval(md:native(`sub(1.4142135623730951, 1.4142135623730951)`, \[1.4142135623730951e0, 1.4142135623730951e0\]), ?A123)

| ?A123 |
| --- |
| 0.0e0 |

### md:all\_native(\[1.4142135623730951e0, 1.4142135623730951e0\])

Yes.

### md:apply(div, \[0.0e0, 2\], ?B123)

| ?B123 |
| --- |
| 0.0e0 |

### md:floats(\[0.0e0, 2\], \[?C123, ?D123\])

| ?C123 | ?D123 |
| --- | --- |
| 0.0e0 | 2.0e0 |

### md:apply(min, \[1, 0.0e0\], ?E123)

| ?E123 |
| --- |
| 0.0e0 |

### md:apply(max, \[-1, 0.0e0\], ?F123)

| ?F123 |
| --- |
| 0.0e0 |

### md:is(?R121, `max(1, div(struct('md:native', add(1.4142135623730951, 1.4142135623730951), [1.4142135623730951, 1.4142135623730951]), 2))`)

| ?R121 |
| --- |
| 1.4142135623730951e0 |

### md:eval(`max(1, div(struct('md:native', add(1.4142135623730951, 1.4142135623730951), [1.4142135623730951, 1.4142135623730951]), 2))`, ?G123)

| ?G123 |
| --- |
| 1.4142135623730951e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(1.4142135623730951, 1.4142135623730951), [1.4142135623730951, 1.4142135623730951]), 2)`\], ?H123)

| ?H123 |
| --- |
| \[1, 1.4142135623730951e0\] |

### md:eval(`div(struct('md:native', add(1.4142135623730951, 1.4142135623730951), [1.4142135623730951, 1.4142135623730951]), 2)`, ?I123)

| ?I123 |
| --- |
| 1.4142135623730951e0 |

### md:eval\_args(\[md:native(`add(1.4142135623730951, 1.4142135623730951)`, \[1.4142135623730951e0, 1.4142135623730951e0\]), 2\], ?J123)

| ?J123 |
| --- |
| \[2.8284271247461903e0, 2\] |

### md:eval(md:native(`add(1.4142135623730951, 1.4142135623730951)`, \[1.4142135623730951e0, 1.4142135623730951e0\]), ?K123)

| ?K123 |
| --- |
| 2.8284271247461903e0 |

### md:apply(div, \[2.8284271247461903e0, 2\], ?L123)

| ?L123 |
| --- |
| 1.4142135623730951e0 |

### md:floats(\[2.8284271247461903e0, 2\], \[?M123, ?N123\])

| ?M123 | ?N123 |
| --- | --- |
| 2.8284271247461903e0 | 2.0e0 |

### md:apply(max, \[1, 1.4142135623730951e0\], ?O123)

| ?O123 |
| --- |
| 1.4142135623730951e0 |

### md:floats(\[1, 1.4142135623730951e0\], \[?P123, ?Q123\])

| ?P123 | ?Q123 |
| --- | --- |
| 1.0e0 | 1.4142135623730951e0 |

### md:floats(\[1.4142135623730951e0\], \[?R123\])

| ?R123 |
| --- |
| 1.4142135623730951e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, -1), 2), pow(0, 2)))`, \[-1, 0\]))

| ?C121 |
| --- |
| 0.0e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, -1), 2), pow(0, 2)))`, \[-1, 0\]), ?S123)

| ?S123 |
| --- |
| 0.0e0 |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, -1), 2), pow(0, 2)))`, \[-1, 0\]))

| ?E121 |
| --- |
| 2.0e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, -1), 2), pow(0, 2)))`, \[-1, 0\]), ?T123)

| ?T123 |
| --- |
| 2.0e0 |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(0.0, 2.0), [0.0, 2.0]), 2)))`)

| ?G121 |
| --- |
| -1.0e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(0.0, 2.0), [0.0, 2.0]), 2)))`, ?U123)

| ?U123 |
| --- |
| -1.0e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(0.0, 2.0), [0.0, 2.0]), 2))`\], ?V123)

| ?V123 |
| --- |
| \[-1, -1.0e0\] |

### md:eval(`min(1, div(struct('md:native', sub(0.0, 2.0), [0.0, 2.0]), 2))`, ?W123)

| ?W123 |
| --- |
| -1.0e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(0.0, 2.0), [0.0, 2.0]), 2)`\], ?X123)

| ?X123 |
| --- |
| \[1, -1.0e0\] |

### md:eval(`div(struct('md:native', sub(0.0, 2.0), [0.0, 2.0]), 2)`, ?Y123)

| ?Y123 |
| --- |
| -1.0e0 |

### md:eval\_args(\[md:native(`sub(0.0, 2.0)`, \[0.0e0, 2.0e0\]), 2\], ?Z123)

| ?Z123 |
| --- |
| \[-2.0e0, 2\] |

### md:eval(md:native(`sub(0.0, 2.0)`, \[0.0e0, 2.0e0\]), ?A124)

| ?A124 |
| --- |
| -2.0e0 |

### md:all\_native(\[0.0e0, 2.0e0\])

Yes.

### md:apply(div, \[-2.0e0, 2\], ?B124)

| ?B124 |
| --- |
| -1.0e0 |

### md:floats(\[-2.0e0, 2\], \[?C124, ?D124\])

| ?C124 | ?D124 |
| --- | --- |
| -2.0e0 | 2.0e0 |

### md:apply(min, \[1, -1.0e0\], ?E124)

| ?E124 |
| --- |
| -1.0e0 |

### md:floats(\[1, -1.0e0\], \[?F124, ?G124\])

| ?F124 | ?G124 |
| --- | --- |
| 1.0e0 | -1.0e0 |

### md:floats(\[-1.0e0\], \[?H124\])

| ?H124 |
| --- |
| -1.0e0 |

### md:apply(max, \[-1, -1.0e0\], ?I124)

| ?I124 |
| --- |
| -1.0e0 |

### md:floats(\[-1, -1.0e0\], \[?J124, ?K124\])

| ?J124 | ?K124 |
| --- | --- |
| -1.0e0 | -1.0e0 |

### md:is(?R121, `max(1, div(struct('md:native', add(0.0, 2.0), [0.0, 2.0]), 2))`)

| ?R121 |
| --- |
| 1.0e0 |

### md:eval(`max(1, div(struct('md:native', add(0.0, 2.0), [0.0, 2.0]), 2))`, ?L124)

| ?L124 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(0.0, 2.0), [0.0, 2.0]), 2)`\], ?M124)

| ?M124 |
| --- |
| \[1, 1.0e0\] |

### md:eval(`div(struct('md:native', add(0.0, 2.0), [0.0, 2.0]), 2)`, ?N124)

| ?N124 |
| --- |
| 1.0e0 |

### md:eval\_args(\[md:native(`add(0.0, 2.0)`, \[0.0e0, 2.0e0\]), 2\], ?O124)

| ?O124 |
| --- |
| \[2.0e0, 2\] |

### md:eval(md:native(`add(0.0, 2.0)`, \[0.0e0, 2.0e0\]), ?P124)

| ?P124 |
| --- |
| 2.0e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, 0), 2), pow(-1, 2)))`, \[0, -1\]))

| ?C121 |
| --- |
| 1.4142135623730951e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, 0), 2), pow(-1, 2)))`, \[0, -1\]), ?Q124)

| ?Q124 |
| --- |
| 1.4142135623730951e0 |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, 0), 2), pow(-1, 2)))`, \[0, -1\]))

| ?E121 |
| --- |
| 1.4142135623730951e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, 0), 2), pow(-1, 2)))`, \[0, -1\]), ?R124)

| ?R124 |
| --- |
| 1.4142135623730951e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, 2), 2), pow(1, 2)))`, \[2, 1\]))

| ?C121 |
| --- |
| 3.1622776601683795e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, 2), 2), pow(1, 2)))`, \[2, 1\]), ?S124)

| ?S124 |
| --- |
| 3.1622776601683795e0 |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, 2), 2), pow(1, 2)))`, \[2, 1\]))

| ?E121 |
| --- |
| 1.4142135623730951e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, 2), 2), pow(1, 2)))`, \[2, 1\]), ?T124)

| ?T124 |
| --- |
| 1.4142135623730951e0 |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(3.1622776601683795, 1.4142135623730951), [3.1622776601683795, 1.4142135623730951]), 2)))`)

| ?G121 |
| --- |
| 0.8740320488976422e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(3.1622776601683795, 1.4142135623730951), [3.1622776601683795, 1.4142135623730951]), 2)))`, ?U124)

| ?U124 |
| --- |
| 0.8740320488976422e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(3.1622776601683795, 1.4142135623730951), [3.1622776601683795, 1.4142135623730951]), 2))`\], ?V124)

| ?V124 |
| --- |
| \[-1, 0.8740320488976422e0\] |

### md:eval(`min(1, div(struct('md:native', sub(3.1622776601683795, 1.4142135623730951), [3.1622776601683795, 1.4142135623730951]), 2))`, ?W124)

| ?W124 |
| --- |
| 0.8740320488976422e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(3.1622776601683795, 1.4142135623730951), [3.1622776601683795, 1.4142135623730951]), 2)`\], ?X124)

| ?X124 |
| --- |
| \[1, 0.8740320488976422e0\] |

### md:eval(`div(struct('md:native', sub(3.1622776601683795, 1.4142135623730951), [3.1622776601683795, 1.4142135623730951]), 2)`, ?Y124)

| ?Y124 |
| --- |
| 0.8740320488976422e0 |

### md:eval\_args(\[md:native(`sub(3.1622776601683795, 1.4142135623730951)`, \[3.1622776601683795e0, 1.4142135623730951e0\]), 2\], ?Z124)

| ?Z124 |
| --- |
| \[1.7480640977952844e0, 2\] |

### md:eval(md:native(`sub(3.1622776601683795, 1.4142135623730951)`, \[3.1622776601683795e0, 1.4142135623730951e0\]), ?A125)

| ?A125 |
| --- |
| 1.7480640977952844e0 |

### md:all\_native(\[3.1622776601683795e0, 1.4142135623730951e0\])

Yes.

### md:apply(div, \[1.7480640977952844e0, 2\], ?B125)

| ?B125 |
| --- |
| 0.8740320488976422e0 |

### md:floats(\[1.7480640977952844e0, 2\], \[?C125, ?D125\])

| ?C125 | ?D125 |
| --- | --- |
| 1.7480640977952844e0 | 2.0e0 |

### md:apply(min, \[1, 0.8740320488976422e0\], ?E125)

| ?E125 |
| --- |
| 0.8740320488976422e0 |

### md:floats(\[1, 0.8740320488976422e0\], \[?F125, ?G125\])

| ?F125 | ?G125 |
| --- | --- |
| 1.0e0 | 0.8740320488976422e0 |

### md:floats(\[0.8740320488976422e0\], \[?H125\])

| ?H125 |
| --- |
| 0.8740320488976422e0 |

### md:apply(max, \[-1, 0.8740320488976422e0\], ?I125)

| ?I125 |
| --- |
| 0.8740320488976422e0 |

### md:floats(\[-1, 0.8740320488976422e0\], \[?J125, ?K125\])

| ?J125 | ?K125 |
| --- | --- |
| -1.0e0 | 0.8740320488976422e0 |

### md:is(?R121, `max(1, div(struct('md:native', add(3.1622776601683795, 1.4142135623730951), [3.1622776601683795, 1.4142135623730951]), 2))`)

| ?R121 |
| --- |
| 2.2882456112707374e0 |

### md:eval(`max(1, div(struct('md:native', add(3.1622776601683795, 1.4142135623730951), [3.1622776601683795, 1.4142135623730951]), 2))`, ?L125)

| ?L125 |
| --- |
| 2.2882456112707374e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(3.1622776601683795, 1.4142135623730951), [3.1622776601683795, 1.4142135623730951]), 2)`\], ?M125)

| ?M125 |
| --- |
| \[1, 2.2882456112707374e0\] |

### md:eval(`div(struct('md:native', add(3.1622776601683795, 1.4142135623730951), [3.1622776601683795, 1.4142135623730951]), 2)`, ?N125)

| ?N125 |
| --- |
| 2.2882456112707374e0 |

### md:eval\_args(\[md:native(`add(3.1622776601683795, 1.4142135623730951)`, \[3.1622776601683795e0, 1.4142135623730951e0\]), 2\], ?O125)

| ?O125 |
| --- |
| \[4.576491222541475e0, 2\] |

### md:eval(md:native(`add(3.1622776601683795, 1.4142135623730951)`, \[3.1622776601683795e0, 1.4142135623730951e0\]), ?P125)

| ?P125 |
| --- |
| 4.576491222541475e0 |

### md:apply(div, \[4.576491222541475e0, 2\], ?Q125)

| ?Q125 |
| --- |
| 2.2882456112707374e0 |

### md:floats(\[4.576491222541475e0, 2\], \[?R125, ?S125\])

| ?R125 | ?S125 |
| --- | --- |
| 4.576491222541475e0 | 2.0e0 |

### md:apply(max, \[1, 2.2882456112707374e0\], ?T125)

| ?T125 |
| --- |
| 2.2882456112707374e0 |

### md:floats(\[1, 2.2882456112707374e0\], \[?U125, ?V125\])

| ?U125 | ?V125 |
| --- | --- |
| 1.0e0 | 2.2882456112707374e0 |

### md:floats(\[2.2882456112707374e0\], \[?W125\])

| ?W125 |
| --- |
| 2.2882456112707374e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, -2), 2), pow(-1, 2)))`, \[-2, -1\]))

| ?C121 |
| --- |
| 1.4142135623730951e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, -2), 2), pow(-1, 2)))`, \[-2, -1\]), ?X125)

| ?X125 |
| --- |
| 1.4142135623730951e0 |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, -2), 2), pow(-1, 2)))`, \[-2, -1\]))

| ?E121 |
| --- |
| 3.1622776601683795e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, -2), 2), pow(-1, 2)))`, \[-2, -1\]), ?Y125)

| ?Y125 |
| --- |
| 3.1622776601683795e0 |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(1.4142135623730951, 3.1622776601683795), [1.4142135623730951, 3.1622776601683795]), 2)))`)

| ?G121 |
| --- |
| -0.8740320488976422e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(1.4142135623730951, 3.1622776601683795), [1.4142135623730951, 3.1622776601683795]), 2)))`, ?Z125)

| ?Z125 |
| --- |
| -0.8740320488976422e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(1.4142135623730951, 3.1622776601683795), [1.4142135623730951, 3.1622776601683795]), 2))`\], ?A126)

| ?A126 |
| --- |
| \[-1, -0.8740320488976422e0\] |

### md:eval(`min(1, div(struct('md:native', sub(1.4142135623730951, 3.1622776601683795), [1.4142135623730951, 3.1622776601683795]), 2))`, ?B126)

| ?B126 |
| --- |
| -0.8740320488976422e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(1.4142135623730951, 3.1622776601683795), [1.4142135623730951, 3.1622776601683795]), 2)`\], ?C126)

| ?C126 |
| --- |
| \[1, -0.8740320488976422e0\] |

### md:eval(`div(struct('md:native', sub(1.4142135623730951, 3.1622776601683795), [1.4142135623730951, 3.1622776601683795]), 2)`, ?D126)

| ?D126 |
| --- |
| -0.8740320488976422e0 |

### md:eval\_args(\[md:native(`sub(1.4142135623730951, 3.1622776601683795)`, \[1.4142135623730951e0, 3.1622776601683795e0\]), 2\], ?E126)

| ?E126 |
| --- |
| \[-1.7480640977952844e0, 2\] |

### md:eval(md:native(`sub(1.4142135623730951, 3.1622776601683795)`, \[1.4142135623730951e0, 3.1622776601683795e0\]), ?F126)

| ?F126 |
| --- |
| -1.7480640977952844e0 |

### md:all\_native(\[1.4142135623730951e0, 3.1622776601683795e0\])

Yes.

### md:apply(div, \[-1.7480640977952844e0, 2\], ?G126)

| ?G126 |
| --- |
| -0.8740320488976422e0 |

### md:floats(\[-1.7480640977952844e0, 2\], \[?H126, ?I126\])

| ?H126 | ?I126 |
| --- | --- |
| -1.7480640977952844e0 | 2.0e0 |

### md:apply(min, \[1, -0.8740320488976422e0\], ?J126)

| ?J126 |
| --- |
| -0.8740320488976422e0 |

### md:floats(\[1, -0.8740320488976422e0\], \[?K126, ?L126\])

| ?K126 | ?L126 |
| --- | --- |
| 1.0e0 | -0.8740320488976422e0 |

### md:floats(\[-0.8740320488976422e0\], \[?M126\])

| ?M126 |
| --- |
| -0.8740320488976422e0 |

### md:apply(max, \[-1, -0.8740320488976422e0\], ?N126)

| ?N126 |
| --- |
| -0.8740320488976422e0 |

### md:floats(\[-1, -0.8740320488976422e0\], \[?O126, ?P126\])

| ?O126 | ?P126 |
| --- | --- |
| -1.0e0 | -0.8740320488976422e0 |

### md:is(?R121, `max(1, div(struct('md:native', add(1.4142135623730951, 3.1622776601683795), [1.4142135623730951, 3.1622776601683795]), 2))`)

| ?R121 |
| --- |
| 2.2882456112707374e0 |

### md:eval(`max(1, div(struct('md:native', add(1.4142135623730951, 3.1622776601683795), [1.4142135623730951, 3.1622776601683795]), 2))`, ?Q126)

| ?Q126 |
| --- |
| 2.2882456112707374e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(1.4142135623730951, 3.1622776601683795), [1.4142135623730951, 3.1622776601683795]), 2)`\], ?R126)

| ?R126 |
| --- |
| \[1, 2.2882456112707374e0\] |

### md:eval(`div(struct('md:native', add(1.4142135623730951, 3.1622776601683795), [1.4142135623730951, 3.1622776601683795]), 2)`, ?S126)

| ?S126 |
| --- |
| 2.2882456112707374e0 |

### md:eval\_args(\[md:native(`add(1.4142135623730951, 3.1622776601683795)`, \[1.4142135623730951e0, 3.1622776601683795e0\]), 2\], ?T126)

| ?T126 |
| --- |
| \[4.576491222541475e0, 2\] |

### md:eval(md:native(`add(1.4142135623730951, 3.1622776601683795)`, \[1.4142135623730951e0, 3.1622776601683795e0\]), ?U126)

| ?U126 |
| --- |
| 4.576491222541475e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, 3), 2), pow(4, 2)))`, \[3, 4\]))

| ?C121 |
| --- |
| 5.656854249492381e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, 3), 2), pow(4, 2)))`, \[3, 4\]), ?V126)

| ?V126 |
| --- |
| 5.656854249492381e0 |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, 3), 2), pow(4, 2)))`, \[3, 4\]))

| ?E121 |
| --- |
| 4.47213595499958e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, 3), 2), pow(4, 2)))`, \[3, 4\]), ?W126)

| ?W126 |
| --- |
| 4.47213595499958e0 |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(5.656854249492381, 4.47213595499958), [5.656854249492381, 4.47213595499958]), 2)))`)

| ?G121 |
| --- |
| 0.5923591472464005e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(5.656854249492381, 4.47213595499958), [5.656854249492381, 4.47213595499958]), 2)))`, ?X126)

| ?X126 |
| --- |
| 0.5923591472464005e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(5.656854249492381, 4.47213595499958), [5.656854249492381, 4.47213595499958]), 2))`\], ?Y126)

| ?Y126 |
| --- |
| \[-1, 0.5923591472464005e0\] |

### md:eval(`min(1, div(struct('md:native', sub(5.656854249492381, 4.47213595499958), [5.656854249492381, 4.47213595499958]), 2))`, ?Z126)

| ?Z126 |
| --- |
| 0.5923591472464005e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(5.656854249492381, 4.47213595499958), [5.656854249492381, 4.47213595499958]), 2)`\], ?A127)

| ?A127 |
| --- |
| \[1, 0.5923591472464005e0\] |

### md:eval(`div(struct('md:native', sub(5.656854249492381, 4.47213595499958), [5.656854249492381, 4.47213595499958]), 2)`, ?B127)

| ?B127 |
| --- |
| 0.5923591472464005e0 |

### md:eval\_args(\[md:native(`sub(5.656854249492381, 4.47213595499958)`, \[5.656854249492381e0, 4.47213595499958e0\]), 2\], ?C127)

| ?C127 |
| --- |
| \[1.184718294492801e0, 2\] |

### md:eval(md:native(`sub(5.656854249492381, 4.47213595499958)`, \[5.656854249492381e0, 4.47213595499958e0\]), ?D127)

| ?D127 |
| --- |
| 1.184718294492801e0 |

### md:all\_native(\[5.656854249492381e0, 4.47213595499958e0\])

Yes.

### md:apply(div, \[1.184718294492801e0, 2\], ?E127)

| ?E127 |
| --- |
| 0.5923591472464005e0 |

### md:floats(\[1.184718294492801e0, 2\], \[?F127, ?G127\])

| ?F127 | ?G127 |
| --- | --- |
| 1.184718294492801e0 | 2.0e0 |

### md:apply(min, \[1, 0.5923591472464005e0\], ?H127)

| ?H127 |
| --- |
| 0.5923591472464005e0 |

### md:floats(\[1, 0.5923591472464005e0\], \[?I127, ?J127\])

| ?I127 | ?J127 |
| --- | --- |
| 1.0e0 | 0.5923591472464005e0 |

### md:floats(\[0.5923591472464005e0\], \[?K127\])

| ?K127 |
| --- |
| 0.5923591472464005e0 |

### md:apply(max, \[-1, 0.5923591472464005e0\], ?L127)

| ?L127 |
| --- |
| 0.5923591472464005e0 |

### md:floats(\[-1, 0.5923591472464005e0\], \[?M127, ?N127\])

| ?M127 | ?N127 |
| --- | --- |
| -1.0e0 | 0.5923591472464005e0 |

### md:is(?R121, `max(1, div(struct('md:native', add(5.656854249492381, 4.47213595499958), [5.656854249492381, 4.47213595499958]), 2))`)

| ?R121 |
| --- |
| 5.06449510224598e0 |

### md:eval(`max(1, div(struct('md:native', add(5.656854249492381, 4.47213595499958), [5.656854249492381, 4.47213595499958]), 2))`, ?O127)

| ?O127 |
| --- |
| 5.06449510224598e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(5.656854249492381, 4.47213595499958), [5.656854249492381, 4.47213595499958]), 2)`\], ?P127)

| ?P127 |
| --- |
| \[1, 5.06449510224598e0\] |

### md:eval(`div(struct('md:native', add(5.656854249492381, 4.47213595499958), [5.656854249492381, 4.47213595499958]), 2)`, ?Q127)

| ?Q127 |
| --- |
| 5.06449510224598e0 |

### md:eval\_args(\[md:native(`add(5.656854249492381, 4.47213595499958)`, \[5.656854249492381e0, 4.47213595499958e0\]), 2\], ?R127)

| ?R127 |
| --- |
| \[10.12899020449196e0, 2\] |

### md:eval(md:native(`add(5.656854249492381, 4.47213595499958)`, \[5.656854249492381e0, 4.47213595499958e0\]), ?S127)

| ?S127 |
| --- |
| 10.12899020449196e0 |

### md:apply(div, \[10.12899020449196e0, 2\], ?T127)

| ?T127 |
| --- |
| 5.06449510224598e0 |

### md:floats(\[10.12899020449196e0, 2\], \[?U127, ?V127\])

| ?U127 | ?V127 |
| --- | --- |
| 10.12899020449196e0 | 2.0e0 |

### md:apply(max, \[1, 5.06449510224598e0\], ?W127)

| ?W127 |
| --- |
| 5.06449510224598e0 |

### md:floats(\[1, 5.06449510224598e0\], \[?X127, ?Y127\])

| ?X127 | ?Y127 |
| --- | --- |
| 1.0e0 | 5.06449510224598e0 |

### md:floats(\[5.06449510224598e0\], \[?Z127\])

| ?Z127 |
| --- |
| 5.06449510224598e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, -4), 2), pow(3, 2)))`, \[-4, 3\]))

| ?C121 |
| --- |
| 4.242640687119285e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, -4), 2), pow(3, 2)))`, \[-4, 3\]), ?A128)

| ?A128 |
| --- |
| 4.242640687119285e0 |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, -4), 2), pow(3, 2)))`, \[-4, 3\]))

| ?E121 |
| --- |
| 5.830951894845301e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, -4), 2), pow(3, 2)))`, \[-4, 3\]), ?B128)

| ?B128 |
| --- |
| 5.830951894845301e0 |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(4.242640687119285, 5.830951894845301), [4.242640687119285, 5.830951894845301]), 2)))`)

| ?G121 |
| --- |
| -0.794155603863008e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(4.242640687119285, 5.830951894845301), [4.242640687119285, 5.830951894845301]), 2)))`, ?C128)

| ?C128 |
| --- |
| -0.794155603863008e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(4.242640687119285, 5.830951894845301), [4.242640687119285, 5.830951894845301]), 2))`\], ?D128)

| ?D128 |
| --- |
| \[-1, -0.794155603863008e0\] |

### md:eval(`min(1, div(struct('md:native', sub(4.242640687119285, 5.830951894845301), [4.242640687119285, 5.830951894845301]), 2))`, ?E128)

| ?E128 |
| --- |
| -0.794155603863008e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(4.242640687119285, 5.830951894845301), [4.242640687119285, 5.830951894845301]), 2)`\], ?F128)

| ?F128 |
| --- |
| \[1, -0.794155603863008e0\] |

### md:eval(`div(struct('md:native', sub(4.242640687119285, 5.830951894845301), [4.242640687119285, 5.830951894845301]), 2)`, ?G128)

| ?G128 |
| --- |
| -0.794155603863008e0 |

### md:eval\_args(\[md:native(`sub(4.242640687119285, 5.830951894845301)`, \[4.242640687119285e0, 5.830951894845301e0\]), 2\], ?H128)

| ?H128 |
| --- |
| \[-1.588311207726016e0, 2\] |

### md:eval(md:native(`sub(4.242640687119285, 5.830951894845301)`, \[4.242640687119285e0, 5.830951894845301e0\]), ?I128)

| ?I128 |
| --- |
| -1.588311207726016e0 |

### md:all\_native(\[4.242640687119285e0, 5.830951894845301e0\])

Yes.

### md:apply(div, \[-1.588311207726016e0, 2\], ?J128)

| ?J128 |
| --- |
| -0.794155603863008e0 |

### md:floats(\[-1.588311207726016e0, 2\], \[?K128, ?L128\])

| ?K128 | ?L128 |
| --- | --- |
| -1.588311207726016e0 | 2.0e0 |

### md:apply(min, \[1, -0.794155603863008e0\], ?M128)

| ?M128 |
| --- |
| -0.794155603863008e0 |

### md:floats(\[1, -0.794155603863008e0\], \[?N128, ?O128\])

| ?N128 | ?O128 |
| --- | --- |
| 1.0e0 | -0.794155603863008e0 |

### md:floats(\[-0.794155603863008e0\], \[?P128\])

| ?P128 |
| --- |
| -0.794155603863008e0 |

### md:apply(max, \[-1, -0.794155603863008e0\], ?Q128)

| ?Q128 |
| --- |
| -0.794155603863008e0 |

### md:floats(\[-1, -0.794155603863008e0\], \[?R128, ?S128\])

| ?R128 | ?S128 |
| --- | --- |
| -1.0e0 | -0.794155603863008e0 |

### md:is(?R121, `max(1, div(struct('md:native', add(4.242640687119285, 5.830951894845301), [4.242640687119285, 5.830951894845301]), 2))`)

| ?R121 |
| --- |
| 5.036796290982293e0 |

### md:eval(`max(1, div(struct('md:native', add(4.242640687119285, 5.830951894845301), [4.242640687119285, 5.830951894845301]), 2))`, ?T128)

| ?T128 |
| --- |
| 5.036796290982293e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(4.242640687119285, 5.830951894845301), [4.242640687119285, 5.830951894845301]), 2)`\], ?U128)

| ?U128 |
| --- |
| \[1, 5.036796290982293e0\] |

### md:eval(`div(struct('md:native', add(4.242640687119285, 5.830951894845301), [4.242640687119285, 5.830951894845301]), 2)`, ?V128)

| ?V128 |
| --- |
| 5.036796290982293e0 |

### md:eval\_args(\[md:native(`add(4.242640687119285, 5.830951894845301)`, \[4.242640687119285e0, 5.830951894845301e0\]), 2\], ?W128)

| ?W128 |
| --- |
| \[10.073592581964586e0, 2\] |

### md:eval(md:native(`add(4.242640687119285, 5.830951894845301)`, \[4.242640687119285e0, 5.830951894845301e0\]), ?X128)

| ?X128 |
| --- |
| 10.073592581964586e0 |

### md:apply(div, \[10.073592581964586e0, 2\], ?Y128)

| ?Y128 |
| --- |
| 5.036796290982293e0 |

### md:floats(\[10.073592581964586e0, 2\], \[?Z128, ?A129\])

| ?Z128 | ?A129 |
| --- | --- |
| 10.073592581964586e0 | 2.0e0 |

### md:apply(max, \[1, 5.036796290982293e0\], ?B129)

| ?B129 |
| --- |
| 5.036796290982293e0 |

### md:floats(\[1, 5.036796290982293e0\], \[?C129, ?D129\])

| ?C129 | ?D129 |
| --- | --- |
| 1.0e0 | 5.036796290982293e0 |

### md:floats(\[5.036796290982293e0\], \[?E129\])

| ?E129 |
| --- |
| 5.036796290982293e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, decimal(5, 1)), 2), pow(0, 2)))`, \[0.5, 0\]))

| ?C121 |
| --- |
| 1.5e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, decimal(5, 1)), 2), pow(0, 2)))`, \[0.5, 0\]), ?F129)

| ?F129 |
| --- |
| 1.5e0 |

### md:eval(`sqrt(add(pow(add(1, decimal(5, 1)), 2), pow(0, 2)))`, ?G129)

| ?G129 |
| --- |
| 1.5e0 |

### md:eval\_args(\[`add(pow(add(1, decimal(5, 1)), 2), pow(0, 2))`\], ?H129)

| ?H129 |
| --- |
| \[2.25\] |

### md:eval(`add(pow(add(1, decimal(5, 1)), 2), pow(0, 2))`, ?I129)

| ?I129 |
| --- |
| 2.25 |

### md:eval\_args(\[`pow(add(1, decimal(5, 1)), 2)`, `pow(0, 2)`\], ?J129)

| ?J129 |
| --- |
| \[2.25, 0\] |

### md:eval(`pow(add(1, decimal(5, 1)), 2)`, ?K129)

| ?K129 |
| --- |
| 2.25 |

### md:eval\_args(\[`add(1, decimal(5, 1))`, 2\], ?L129)

| ?L129 |
| --- |
| \[1.5, 2\] |

### md:eval(`add(1, decimal(5, 1))`, ?M129)

| ?M129 |
| --- |
| 1.5 |

### md:eval\_args(\[1, 0.5\], ?N129)

| ?N129 |
| --- |
| \[1, 0.5\] |

### md:apply(add, \[1, 0.5\], ?O129)

| ?O129 |
| --- |
| 1.5 |

### md:calculate(add, \[1, 0.5\], ?P129)

| ?P129 |
| --- |
| 1.5 |

### md:shortest(15, 1, ?Q129)

| ?Q129 |
| --- |
| 1.5 |

### md:apply(pow, \[1.5, 2\], ?R129)

| ?R129 |
| --- |
| 2.25 |

### md:calculate(pow, \[1.5, 2\], ?S129)

| ?S129 |
| --- |
| 2.25 |

### md:shortest(225, 2, ?T129)

| ?T129 |
| --- |
| 2.25 |

### md:apply(add, \[2.25, 0\], ?U129)

| ?U129 |
| --- |
| 2.25 |

### md:calculate(add, \[2.25, 0\], ?V129)

| ?V129 |
| --- |
| 2.25 |

### md:apply(sqrt, \[2.25\], ?W129)

| ?W129 |
| --- |
| 1.5e0 |

### md:floats(\[2.25\], \[?X129\])

| ?X129 |
| --- |
| 2.25e0 |

### md:float(2.25, ?Y129)

| ?Y129 |
| --- |
| 2.25e0 |

### md:srl\_float\_value(2.25, ?Z129)

| ?Z129 |
| --- |
| 2.25e0 |

### md:srl\_float\_operand(2.25)

No.

### md:srl\_decimal\_lexical(2.25, ?A130)

| ?A130 |
| --- |
| "2.25" |

### md:srl\_decimal\_normal(2.25, `decimal(B130, C130)`)

| ?B130 | ?C130 |
| --- | --- |
| 225 | 2 |

### md:srl\_decimal\_normal\_(225, 2, ?D130, ?E130)

| ?D130 | ?E130 |
| --- | --- |
| 225 | 2 |

### md:srl\_point("225", 3, 1, ?F130)

| ?F130 |
| --- |
| "2.25" |

### md:srl\_decimal\_prefix(225, ?G130)

| ?G130 |
| --- |
| "" |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, decimal(5, 1)), 2), pow(0, 2)))`, \[0.5, 0\]))

| ?E121 |
| --- |
| 0.5e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, decimal(5, 1)), 2), pow(0, 2)))`, \[0.5, 0\]), ?H130)

| ?H130 |
| --- |
| 0.5e0 |

### md:eval(`sqrt(add(pow(sub(1, decimal(5, 1)), 2), pow(0, 2)))`, ?I130)

| ?I130 |
| --- |
| 0.5e0 |

### md:eval\_args(\[`add(pow(sub(1, decimal(5, 1)), 2), pow(0, 2))`\], ?J130)

| ?J130 |
| --- |
| \[0.25\] |

### md:eval(`add(pow(sub(1, decimal(5, 1)), 2), pow(0, 2))`, ?K130)

| ?K130 |
| --- |
| 0.25 |

### md:eval\_args(\[`pow(sub(1, decimal(5, 1)), 2)`, `pow(0, 2)`\], ?L130)

| ?L130 |
| --- |
| \[0.25, 0\] |

### md:eval(`pow(sub(1, decimal(5, 1)), 2)`, ?M130)

| ?M130 |
| --- |
| 0.25 |

### md:eval\_args(\[`sub(1, decimal(5, 1))`, 2\], ?N130)

| ?N130 |
| --- |
| \[0.5, 2\] |

### md:eval(`sub(1, decimal(5, 1))`, ?O130)

| ?O130 |
| --- |
| 0.5 |

### md:apply(sub, \[1, 0.5\], ?P130)

| ?P130 |
| --- |
| 0.5 |

### md:calculate(sub, \[1, 0.5\], ?Q130)

| ?Q130 |
| --- |
| 0.5 |

### md:shortest(5, 1, ?R130)

| ?R130 |
| --- |
| 0.5 |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(1.5, 0.5), [1.5, 0.5]), 2)))`)

| ?G121 |
| --- |
| 0.5e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(1.5, 0.5), [1.5, 0.5]), 2)))`, ?S130)

| ?S130 |
| --- |
| 0.5e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(1.5, 0.5), [1.5, 0.5]), 2))`\], ?T130)

| ?T130 |
| --- |
| \[-1, 0.5e0\] |

### md:eval(`min(1, div(struct('md:native', sub(1.5, 0.5), [1.5, 0.5]), 2))`, ?U130)

| ?U130 |
| --- |
| 0.5e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(1.5, 0.5), [1.5, 0.5]), 2)`\], ?V130)

| ?V130 |
| --- |
| \[1, 0.5e0\] |

### md:eval(`div(struct('md:native', sub(1.5, 0.5), [1.5, 0.5]), 2)`, ?W130)

| ?W130 |
| --- |
| 0.5e0 |

### md:eval\_args(\[md:native(`sub(1.5, 0.5)`, \[1.5e0, 0.5e0\]), 2\], ?X130)

| ?X130 |
| --- |
| \[1.0e0, 2\] |

### md:eval(md:native(`sub(1.5, 0.5)`, \[1.5e0, 0.5e0\]), ?Y130)

| ?Y130 |
| --- |
| 1.0e0 |

### md:all\_native(\[1.5e0, 0.5e0\])

Yes.

### md:apply(div, \[1.0e0, 2\], ?Z130)

| ?Z130 |
| --- |
| 0.5e0 |

### md:apply(min, \[1, 0.5e0\], ?A131)

| ?A131 |
| --- |
| 0.5e0 |

### md:floats(\[1, 0.5e0\], \[?B131, ?C131\])

| ?B131 | ?C131 |
| --- | --- |
| 1.0e0 | 0.5e0 |

### md:apply(max, \[-1, 0.5e0\], ?D131)

| ?D131 |
| --- |
| 0.5e0 |

### md:floats(\[-1, 0.5e0\], \[?E131, ?F131\])

| ?E131 | ?F131 |
| --- | --- |
| -1.0e0 | 0.5e0 |

### md:is(?R121, `max(1, div(struct('md:native', add(1.5, 0.5), [1.5, 0.5]), 2))`)

| ?R121 |
| --- |
| 1.0e0 |

### md:eval(`max(1, div(struct('md:native', add(1.5, 0.5), [1.5, 0.5]), 2))`, ?G131)

| ?G131 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(1.5, 0.5), [1.5, 0.5]), 2)`\], ?H131)

| ?H131 |
| --- |
| \[1, 1.0e0\] |

### md:eval(`div(struct('md:native', add(1.5, 0.5), [1.5, 0.5]), 2)`, ?I131)

| ?I131 |
| --- |
| 1.0e0 |

### md:eval\_args(\[md:native(`add(1.5, 0.5)`, \[1.5e0, 0.5e0\]), 2\], ?J131)

| ?J131 |
| --- |
| \[2.0e0, 2\] |

### md:eval(md:native(`add(1.5, 0.5)`, \[1.5e0, 0.5e0\]), ?K131)

| ?K131 |
| --- |
| 2.0e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, decimal(2718281828459045, 15)), 2), pow(0, 2)))`, \[2.718281828459045, 0\]))

| ?C121 |
| --- |
| 3.718281828459045e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, decimal(2718281828459045, 15)), 2), pow(0, 2)))`, \[2.718281828459045, 0\]), ?L131)

| ?L131 |
| --- |
| 3.718281828459045e0 |

### md:eval(`sqrt(add(pow(add(1, decimal(2718281828459045, 15)), 2), pow(0, 2)))`, ?M131)

| ?M131 |
| --- |
| 3.718281828459045e0 |

### md:eval\_args(\[`add(pow(add(1, decimal(2718281828459045, 15)), 2), pow(0, 2))`\], ?N131)

| ?N131 |
| --- |
| \[13.825619755848738947679242312025\] |

### md:eval(`add(pow(add(1, decimal(2718281828459045, 15)), 2), pow(0, 2))`, ?O131)

| ?O131 |
| --- |
| 13.825619755848738947679242312025 |

### md:eval\_args(\[`pow(add(1, decimal(2718281828459045, 15)), 2)`, `pow(0, 2)`\], ?P131)

| ?P131 |
| --- |
| \[13.825619755848738947679242312025, 0\] |

### md:eval(`pow(add(1, decimal(2718281828459045, 15)), 2)`, ?Q131)

| ?Q131 |
| --- |
| 13.825619755848738947679242312025 |

### md:eval\_args(\[`add(1, decimal(2718281828459045, 15))`, 2\], ?R131)

| ?R131 |
| --- |
| \[3.718281828459045, 2\] |

### md:eval(`add(1, decimal(2718281828459045, 15))`, ?S131)

| ?S131 |
| --- |
| 3.718281828459045 |

### md:eval\_args(\[1, 2.718281828459045\], ?T131)

| ?T131 |
| --- |
| \[1, 2.718281828459045\] |

### md:apply(add, \[1, 2.718281828459045\], ?U131)

| ?U131 |
| --- |
| 3.718281828459045 |

### md:calculate(add, \[1, 2.718281828459045\], ?V131)

| ?V131 |
| --- |
| 3.718281828459045 |

### md:shortest(3718281828459045, 15, ?W131)

| ?W131 |
| --- |
| 3.718281828459045 |

### md:apply(pow, \[3.718281828459045, 2\], ?X131)

| ?X131 |
| --- |
| 13.825619755848738947679242312025 |

### md:calculate(pow, \[3.718281828459045, 2\], ?Y131)

| ?Y131 |
| --- |
| 13.825619755848738947679242312025 |

### md:shortest(13825619755848738947679242312025, 30, ?Z131)

| ?Z131 |
| --- |
| 13.825619755848738947679242312025 |

### md:apply(add, \[13.825619755848738947679242312025, 0\], ?A132)

| ?A132 |
| --- |
| 13.825619755848738947679242312025 |

### md:calculate(add, \[13.825619755848738947679242312025, 0\], ?B132)

| ?B132 |
| --- |
| 13.825619755848738947679242312025 |

### md:apply(sqrt, \[13.825619755848738947679242312025\], ?C132)

| ?C132 |
| --- |
| 3.718281828459045e0 |

### md:floats(\[13.825619755848738947679242312025\], \[?D132\])

| ?D132 |
| --- |
| 13.82561975584874e0 |

### md:float(13.825619755848738947679242312025, ?E132)

| ?E132 |
| --- |
| 13.82561975584874e0 |

### md:srl\_float\_value(13.825619755848738947679242312025, ?F132)

| ?F132 |
| --- |
| 13.82561975584874e0 |

### md:srl\_float\_operand(13.825619755848738947679242312025)

No.

### md:srl\_decimal\_lexical(13.825619755848738947679242312025, ?G132)

| ?G132 |
| --- |
| "13.825619755848738947679242312025" |

### md:srl\_decimal\_normal(13.825619755848738947679242312025, `decimal(H132, I132)`)

| ?H132 | ?I132 |
| --- | --- |
| 13825619755848738947679242312025 | 30 |

### md:srl\_decimal\_normal\_(13825619755848738947679242312025, 30, ?J132, ?K132)

| ?J132 | ?K132 |
| --- | --- |
| 13825619755848738947679242312025 | 30 |

### md:srl\_point("13825619755848738947679242312025", 32, 2, ?L132)

| ?L132 |
| --- |
| "13.825619755848738947679242312025" |

### md:srl\_decimal\_prefix(13825619755848738947679242312025, ?M132)

| ?M132 |
| --- |
| "" |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, decimal(2718281828459045, 15)), 2), pow(0, 2)))`, \[2.718281828459045, 0\]))

| ?E121 |
| --- |
| 1.718281828459045e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, decimal(2718281828459045, 15)), 2), pow(0, 2)))`, \[2.718281828459045, 0\]), ?N132)

| ?N132 |
| --- |
| 1.718281828459045e0 |

### md:eval(`sqrt(add(pow(sub(1, decimal(2718281828459045, 15)), 2), pow(0, 2)))`, ?O132)

| ?O132 |
| --- |
| 1.718281828459045e0 |

### md:eval\_args(\[`add(pow(sub(1, decimal(2718281828459045, 15)), 2), pow(0, 2))`\], ?P132)

| ?P132 |
| --- |
| \[2.952492442012558947679242312025\] |

### md:eval(`add(pow(sub(1, decimal(2718281828459045, 15)), 2), pow(0, 2))`, ?Q132)

| ?Q132 |
| --- |
| 2.952492442012558947679242312025 |

### md:eval\_args(\[`pow(sub(1, decimal(2718281828459045, 15)), 2)`, `pow(0, 2)`\], ?R132)

| ?R132 |
| --- |
| \[2.952492442012558947679242312025, 0\] |

### md:eval(`pow(sub(1, decimal(2718281828459045, 15)), 2)`, ?S132)

| ?S132 |
| --- |
| 2.952492442012558947679242312025 |

### md:eval\_args(\[`sub(1, decimal(2718281828459045, 15))`, 2\], ?T132)

| ?T132 |
| --- |
| \[-1.718281828459045, 2\] |

### md:eval(`sub(1, decimal(2718281828459045, 15))`, ?U132)

| ?U132 |
| --- |
| -1.718281828459045 |

### md:apply(sub, \[1, 2.718281828459045\], ?V132)

| ?V132 |
| --- |
| -1.718281828459045 |

### md:calculate(sub, \[1, 2.718281828459045\], ?W132)

| ?W132 |
| --- |
| -1.718281828459045 |

### md:shortest(-1718281828459045, 15, ?X132)

| ?X132 |
| --- |
| -1.718281828459045 |

### md:apply(pow, \[-1.718281828459045, 2\], ?Y132)

| ?Y132 |
| --- |
| 2.952492442012558947679242312025 |

### md:calculate(pow, \[-1.718281828459045, 2\], ?Z132)

| ?Z132 |
| --- |
| 2.952492442012558947679242312025 |

### md:shortest(2952492442012558947679242312025, 30, ?A133)

| ?A133 |
| --- |
| 2.952492442012558947679242312025 |

### md:apply(add, \[2.952492442012558947679242312025, 0\], ?B133)

| ?B133 |
| --- |
| 2.952492442012558947679242312025 |

### md:calculate(add, \[2.952492442012558947679242312025, 0\], ?C133)

| ?C133 |
| --- |
| 2.952492442012558947679242312025 |

### md:apply(sqrt, \[2.952492442012558947679242312025\], ?D133)

| ?D133 |
| --- |
| 1.718281828459045e0 |

### md:floats(\[2.952492442012558947679242312025\], \[?E133\])

| ?E133 |
| --- |
| 2.952492442012559e0 |

### md:float(2.952492442012558947679242312025, ?F133)

| ?F133 |
| --- |
| 2.952492442012559e0 |

### md:srl\_float\_value(2.952492442012558947679242312025, ?G133)

| ?G133 |
| --- |
| 2.952492442012559e0 |

### md:srl\_float\_operand(2.952492442012558947679242312025)

No.

### md:srl\_decimal\_lexical(2.952492442012558947679242312025, ?H133)

| ?H133 |
| --- |
| "2.952492442012558947679242312025" |

### md:srl\_decimal\_normal(2.952492442012558947679242312025, `decimal(I133, J133)`)

| ?I133 | ?J133 |
| --- | --- |
| 2952492442012558947679242312025 | 30 |

### md:srl\_decimal\_normal\_(2952492442012558947679242312025, 30, ?K133, ?L133)

| ?K133 | ?L133 |
| --- | --- |
| 2952492442012558947679242312025 | 30 |

### md:srl\_point("2952492442012558947679242312025", 31, 1, ?M133)

| ?M133 |
| --- |
| "2.952492442012558947679242312025" |

### md:srl\_decimal\_prefix(2952492442012558947679242312025, ?N133)

| ?N133 |
| --- |
| "" |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(3.718281828459045, 1.718281828459045), [3.718281828459045, 1.718281828459045]), 2)))`)

| ?G121 |
| --- |
| 1.0e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(3.718281828459045, 1.718281828459045), [3.718281828459045, 1.718281828459045]), 2)))`, ?O133)

| ?O133 |
| --- |
| 1.0e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(3.718281828459045, 1.718281828459045), [3.718281828459045, 1.718281828459045]), 2))`\], ?P133)

| ?P133 |
| --- |
| \[-1, 1.0e0\] |

### md:eval(`min(1, div(struct('md:native', sub(3.718281828459045, 1.718281828459045), [3.718281828459045, 1.718281828459045]), 2))`, ?Q133)

| ?Q133 |
| --- |
| 1.0e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(3.718281828459045, 1.718281828459045), [3.718281828459045, 1.718281828459045]), 2)`\], ?R133)

| ?R133 |
| --- |
| \[1, 1.0e0\] |

### md:eval(`div(struct('md:native', sub(3.718281828459045, 1.718281828459045), [3.718281828459045, 1.718281828459045]), 2)`, ?S133)

| ?S133 |
| --- |
| 1.0e0 |

### md:eval\_args(\[md:native(`sub(3.718281828459045, 1.718281828459045)`, \[3.718281828459045e0, 1.718281828459045e0\]), 2\], ?T133)

| ?T133 |
| --- |
| \[2.0e0, 2\] |

### md:eval(md:native(`sub(3.718281828459045, 1.718281828459045)`, \[3.718281828459045e0, 1.718281828459045e0\]), ?U133)

| ?U133 |
| --- |
| 2.0e0 |

### md:all\_native(\[3.718281828459045e0, 1.718281828459045e0\])

Yes.

### md:is(?R121, `max(1, div(struct('md:native', add(3.718281828459045, 1.718281828459045), [3.718281828459045, 1.718281828459045]), 2))`)

| ?R121 |
| --- |
| 2.718281828459045e0 |

### md:eval(`max(1, div(struct('md:native', add(3.718281828459045, 1.718281828459045), [3.718281828459045, 1.718281828459045]), 2))`, ?V133)

| ?V133 |
| --- |
| 2.718281828459045e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(3.718281828459045, 1.718281828459045), [3.718281828459045, 1.718281828459045]), 2)`\], ?W133)

| ?W133 |
| --- |
| \[1, 2.718281828459045e0\] |

### md:eval(`div(struct('md:native', add(3.718281828459045, 1.718281828459045), [3.718281828459045, 1.718281828459045]), 2)`, ?X133)

| ?X133 |
| --- |
| 2.718281828459045e0 |

### md:eval\_args(\[md:native(`add(3.718281828459045, 1.718281828459045)`, \[3.718281828459045e0, 1.718281828459045e0\]), 2\], ?Y133)

| ?Y133 |
| --- |
| \[5.43656365691809e0, 2\] |

### md:eval(md:native(`add(3.718281828459045, 1.718281828459045)`, \[3.718281828459045e0, 1.718281828459045e0\]), ?Z133)

| ?Z133 |
| --- |
| 5.43656365691809e0 |

### md:apply(div, \[5.43656365691809e0, 2\], ?A134)

| ?A134 |
| --- |
| 2.718281828459045e0 |

### md:floats(\[5.43656365691809e0, 2\], \[?B134, ?C134\])

| ?B134 | ?C134 |
| --- | --- |
| 5.43656365691809e0 | 2.0e0 |

### md:apply(max, \[1, 2.718281828459045e0\], ?D134)

| ?D134 |
| --- |
| 2.718281828459045e0 |

### md:floats(\[1, 2.718281828459045e0\], \[?E134, ?F134\])

| ?E134 | ?F134 |
| --- | --- |
| 1.0e0 | 2.718281828459045e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, 0), 2), pow(decimal(3141592653589793, 15), 2)))`, \[0, 3.141592653589793\]))

| ?C121 |
| --- |
| 3.296908309475615e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, 0), 2), pow(decimal(3141592653589793, 15), 2)))`, \[0, 3.141592653589793\]), ?G134)

| ?G134 |
| --- |
| 3.296908309475615e0 |

### md:eval(`sqrt(add(pow(add(1, 0), 2), pow(decimal(3141592653589793, 15), 2)))`, ?H134)

| ?H134 |
| --- |
| 3.296908309475615e0 |

### md:eval\_args(\[`add(pow(add(1, 0), 2), pow(decimal(3141592653589793, 15), 2))`\], ?I134)

| ?I134 |
| --- |
| \[10.869604401089357120529513782849\] |

### md:eval(`add(pow(add(1, 0), 2), pow(decimal(3141592653589793, 15), 2))`, ?J134)

| ?J134 |
| --- |
| 10.869604401089357120529513782849 |

### md:eval\_args(\[`pow(add(1, 0), 2)`, `pow(decimal(3141592653589793, 15), 2)`\], ?K134)

| ?K134 |
| --- |
| \[1, 9.869604401089357120529513782849\] |

### md:eval(`pow(add(1, 0), 2)`, ?L134)

| ?L134 |
| --- |
| 1 |

### md:eval\_args(\[`add(1, 0)`, 2\], ?M134)

| ?M134 |
| --- |
| \[1, 2\] |

### md:eval(`add(1, 0)`, ?N134)

| ?N134 |
| --- |
| 1 |

### md:eval\_args(\[1, 0\], ?O134)

| ?O134 |
| --- |
| \[1, 0\] |

### md:apply(add, \[1, 0\], ?P134)

| ?P134 |
| --- |
| 1 |

### md:calculate(add, \[1, 0\], ?Q134)

| ?Q134 |
| --- |
| 1 |

### md:shortest(1, 0, ?R134)

| ?R134 |
| --- |
| 1 |

### md:apply(pow, \[1, 2\], ?S134)

| ?S134 |
| --- |
| 1 |

### md:calculate(pow, \[1, 2\], ?T134)

| ?T134 |
| --- |
| 1 |

### md:apply(add, \[1, 9.869604401089357120529513782849\], ?U134)

| ?U134 |
| --- |
| 10.869604401089357120529513782849 |

### md:calculate(add, \[1, 9.869604401089357120529513782849\], ?V134)

| ?V134 |
| --- |
| 10.869604401089357120529513782849 |

### md:shortest(10869604401089357120529513782849, 30, ?W134)

| ?W134 |
| --- |
| 10.869604401089357120529513782849 |

### md:apply(sqrt, \[10.869604401089357120529513782849\], ?X134)

| ?X134 |
| --- |
| 3.296908309475615e0 |

### md:floats(\[10.869604401089357120529513782849\], \[?Y134\])

| ?Y134 |
| --- |
| 10.869604401089358e0 |

### md:float(10.869604401089357120529513782849, ?Z134)

| ?Z134 |
| --- |
| 10.869604401089358e0 |

### md:srl\_float\_value(10.869604401089357120529513782849, ?A135)

| ?A135 |
| --- |
| 10.869604401089358e0 |

### md:srl\_float\_operand(10.869604401089357120529513782849)

No.

### md:srl\_decimal\_lexical(10.869604401089357120529513782849, ?B135)

| ?B135 |
| --- |
| "10.869604401089357120529513782849" |

### md:srl\_decimal\_normal(10.869604401089357120529513782849, `decimal(C135, D135)`)

| ?C135 | ?D135 |
| --- | --- |
| 10869604401089357120529513782849 | 30 |

### md:srl\_decimal\_normal\_(10869604401089357120529513782849, 30, ?E135, ?F135)

| ?E135 | ?F135 |
| --- | --- |
| 10869604401089357120529513782849 | 30 |

### md:srl\_point("10869604401089357120529513782849", 32, 2, ?G135)

| ?G135 |
| --- |
| "10.869604401089357120529513782849" |

### md:srl\_decimal\_prefix(10869604401089357120529513782849, ?H135)

| ?H135 |
| --- |
| "" |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, 0), 2), pow(decimal(3141592653589793, 15), 2)))`, \[0, 3.141592653589793\]))

| ?E121 |
| --- |
| 3.296908309475615e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, 0), 2), pow(decimal(3141592653589793, 15), 2)))`, \[0, 3.141592653589793\]), ?I135)

| ?I135 |
| --- |
| 3.296908309475615e0 |

### md:eval(`sqrt(add(pow(sub(1, 0), 2), pow(decimal(3141592653589793, 15), 2)))`, ?J135)

| ?J135 |
| --- |
| 3.296908309475615e0 |

### md:eval\_args(\[`add(pow(sub(1, 0), 2), pow(decimal(3141592653589793, 15), 2))`\], ?K135)

| ?K135 |
| --- |
| \[10.869604401089357120529513782849\] |

### md:eval(`add(pow(sub(1, 0), 2), pow(decimal(3141592653589793, 15), 2))`, ?L135)

| ?L135 |
| --- |
| 10.869604401089357120529513782849 |

### md:eval\_args(\[`pow(sub(1, 0), 2)`, `pow(decimal(3141592653589793, 15), 2)`\], ?M135)

| ?M135 |
| --- |
| \[1, 9.869604401089357120529513782849\] |

### md:eval(`pow(sub(1, 0), 2)`, ?N135)

| ?N135 |
| --- |
| 1 |

### md:eval\_args(\[`sub(1, 0)`, 2\], ?O135)

| ?O135 |
| --- |
| \[1, 2\] |

### md:eval(`sub(1, 0)`, ?P135)

| ?P135 |
| --- |
| 1 |

### md:apply(sub, \[1, 0\], ?Q135)

| ?Q135 |
| --- |
| 1 |

### md:calculate(sub, \[1, 0\], ?R135)

| ?R135 |
| --- |
| 1 |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(3.296908309475615, 3.296908309475615), [3.296908309475615, 3.296908309475615]), 2)))`)

| ?G121 |
| --- |
| 0.0e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(3.296908309475615, 3.296908309475615), [3.296908309475615, 3.296908309475615]), 2)))`, ?S135)

| ?S135 |
| --- |
| 0.0e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(3.296908309475615, 3.296908309475615), [3.296908309475615, 3.296908309475615]), 2))`\], ?T135)

| ?T135 |
| --- |
| \[-1, 0.0e0\] |

### md:eval(`min(1, div(struct('md:native', sub(3.296908309475615, 3.296908309475615), [3.296908309475615, 3.296908309475615]), 2))`, ?U135)

| ?U135 |
| --- |
| 0.0e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(3.296908309475615, 3.296908309475615), [3.296908309475615, 3.296908309475615]), 2)`\], ?V135)

| ?V135 |
| --- |
| \[1, 0.0e0\] |

### md:eval(`div(struct('md:native', sub(3.296908309475615, 3.296908309475615), [3.296908309475615, 3.296908309475615]), 2)`, ?W135)

| ?W135 |
| --- |
| 0.0e0 |

### md:eval\_args(\[md:native(`sub(3.296908309475615, 3.296908309475615)`, \[3.296908309475615e0, 3.296908309475615e0\]), 2\], ?X135)

| ?X135 |
| --- |
| \[0.0e0, 2\] |

### md:eval(md:native(`sub(3.296908309475615, 3.296908309475615)`, \[3.296908309475615e0, 3.296908309475615e0\]), ?Y135)

| ?Y135 |
| --- |
| 0.0e0 |

### md:all\_native(\[3.296908309475615e0, 3.296908309475615e0\])

Yes.

### md:is(?R121, `max(1, div(struct('md:native', add(3.296908309475615, 3.296908309475615), [3.296908309475615, 3.296908309475615]), 2))`)

| ?R121 |
| --- |
| 3.296908309475615e0 |

### md:eval(`max(1, div(struct('md:native', add(3.296908309475615, 3.296908309475615), [3.296908309475615, 3.296908309475615]), 2))`, ?Z135)

| ?Z135 |
| --- |
| 3.296908309475615e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(3.296908309475615, 3.296908309475615), [3.296908309475615, 3.296908309475615]), 2)`\], ?A136)

| ?A136 |
| --- |
| \[1, 3.296908309475615e0\] |

### md:eval(`div(struct('md:native', add(3.296908309475615, 3.296908309475615), [3.296908309475615, 3.296908309475615]), 2)`, ?B136)

| ?B136 |
| --- |
| 3.296908309475615e0 |

### md:eval\_args(\[md:native(`add(3.296908309475615, 3.296908309475615)`, \[3.296908309475615e0, 3.296908309475615e0\]), 2\], ?C136)

| ?C136 |
| --- |
| \[6.59381661895123e0, 2\] |

### md:eval(md:native(`add(3.296908309475615, 3.296908309475615)`, \[3.296908309475615e0, 3.296908309475615e0\]), ?D136)

| ?D136 |
| --- |
| 6.59381661895123e0 |

### md:apply(div, \[6.59381661895123e0, 2\], ?E136)

| ?E136 |
| --- |
| 3.296908309475615e0 |

### md:floats(\[6.59381661895123e0, 2\], \[?F136, ?G136\])

| ?F136 | ?G136 |
| --- | --- |
| 6.59381661895123e0 | 2.0e0 |

### md:apply(max, \[1, 3.296908309475615e0\], ?H136)

| ?H136 |
| --- |
| 3.296908309475615e0 |

### md:floats(\[1, 3.296908309475615e0\], \[?I136, ?J136\])

| ?I136 | ?J136 |
| --- | --- |
| 1.0e0 | 3.296908309475615e0 |

### md:floats(\[3.296908309475615e0\], \[?K136\])

| ?K136 |
| --- |
| 3.296908309475615e0 |

### md:is(?C121, md:native(`sqrt(add(pow(add(1, decimal(-15707963267948966, 16)), 2), pow(0, 2)))`, \[-1.5707963267948966, 0\]))

| ?C121 |
| --- |
| 0.5707963267948966e0 |

### md:eval(md:native(`sqrt(add(pow(add(1, decimal(-15707963267948966, 16)), 2), pow(0, 2)))`, \[-1.5707963267948966, 0\]), ?L136)

| ?L136 |
| --- |
| 0.5707963267948966e0 |

### md:eval(`sqrt(add(pow(add(1, decimal(-15707963267948966, 16)), 2), pow(0, 2)))`, ?M136)

| ?M136 |
| --- |
| 0.5707963267948966e0 |

### md:eval\_args(\[`add(pow(add(1, decimal(-15707963267948966, 16)), 2), pow(0, 2))`\], ?N136)

| ?N136 |
| --- |
| \[0.32580844668254639429164380469156\] |

### md:eval(`add(pow(add(1, decimal(-15707963267948966, 16)), 2), pow(0, 2))`, ?O136)

| ?O136 |
| --- |
| 0.32580844668254639429164380469156 |

### md:eval\_args(\[`pow(add(1, decimal(-15707963267948966, 16)), 2)`, `pow(0, 2)`\], ?P136)

| ?P136 |
| --- |
| \[0.32580844668254639429164380469156, 0\] |

### md:eval(`pow(add(1, decimal(-15707963267948966, 16)), 2)`, ?Q136)

| ?Q136 |
| --- |
| 0.32580844668254639429164380469156 |

### md:eval\_args(\[`add(1, decimal(-15707963267948966, 16))`, 2\], ?R136)

| ?R136 |
| --- |
| \[-0.5707963267948966, 2\] |

### md:eval(`add(1, decimal(-15707963267948966, 16))`, ?S136)

| ?S136 |
| --- |
| -0.5707963267948966 |

### md:eval\_args(\[1, -1.5707963267948966\], ?T136)

| ?T136 |
| --- |
| \[1, -1.5707963267948966\] |

### md:apply(add, \[1, -1.5707963267948966\], ?U136)

| ?U136 |
| --- |
| -0.5707963267948966 |

### md:calculate(add, \[1, -1.5707963267948966\], ?V136)

| ?V136 |
| --- |
| -0.5707963267948966 |

### md:shortest(-5707963267948966, 16, ?W136)

| ?W136 |
| --- |
| -0.5707963267948966 |

### md:apply(pow, \[-0.5707963267948966, 2\], ?X136)

| ?X136 |
| --- |
| 0.32580844668254639429164380469156 |

### md:calculate(pow, \[-0.5707963267948966, 2\], ?Y136)

| ?Y136 |
| --- |
| 0.32580844668254639429164380469156 |

### md:shortest(32580844668254639429164380469156, 32, ?Z136)

| ?Z136 |
| --- |
| 0.32580844668254639429164380469156 |

### md:apply(add, \[0.32580844668254639429164380469156, 0\], ?A137)

| ?A137 |
| --- |
| 0.32580844668254639429164380469156 |

### md:calculate(add, \[0.32580844668254639429164380469156, 0\], ?B137)

| ?B137 |
| --- |
| 0.32580844668254639429164380469156 |

### md:apply(sqrt, \[0.32580844668254639429164380469156\], ?C137)

| ?C137 |
| --- |
| 0.5707963267948966e0 |

### md:floats(\[0.32580844668254639429164380469156\], \[?D137\])

| ?D137 |
| --- |
| 0.3258084466825464e0 |

### md:float(0.32580844668254639429164380469156, ?E137)

| ?E137 |
| --- |
| 0.3258084466825464e0 |

### md:srl\_float\_value(0.32580844668254639429164380469156, ?F137)

| ?F137 |
| --- |
| 0.3258084466825464e0 |

### md:srl\_float\_operand(0.32580844668254639429164380469156)

No.

### md:srl\_decimal\_lexical(0.32580844668254639429164380469156, ?G137)

| ?G137 |
| --- |
| "0.32580844668254639429164380469156" |

### md:srl\_decimal\_normal(0.32580844668254639429164380469156, `decimal(H137, I137)`)

| ?H137 | ?I137 |
| --- | --- |
| 32580844668254639429164380469156 | 32 |

### md:srl\_decimal\_normal\_(32580844668254639429164380469156, 32, ?J137, ?K137)

| ?J137 | ?K137 |
| --- | --- |
| 32580844668254639429164380469156 | 32 |

### md:srl\_point("32580844668254639429164380469156", 32, 0, ?L137)

| ?L137 |
| --- |
| "0.32580844668254639429164380469156" |

### md:srl\_decimal\_prefix(32580844668254639429164380469156, ?M137)

| ?M137 |
| --- |
| "" |

### md:is(?E121, md:native(`sqrt(add(pow(sub(1, decimal(-15707963267948966, 16)), 2), pow(0, 2)))`, \[-1.5707963267948966, 0\]))

| ?E121 |
| --- |
| 2.5707963267948966e0 |

### md:eval(md:native(`sqrt(add(pow(sub(1, decimal(-15707963267948966, 16)), 2), pow(0, 2)))`, \[-1.5707963267948966, 0\]), ?N137)

| ?N137 |
| --- |
| 2.5707963267948966e0 |

### md:eval(`sqrt(add(pow(sub(1, decimal(-15707963267948966, 16)), 2), pow(0, 2)))`, ?O137)

| ?O137 |
| --- |
| 2.5707963267948966e0 |

### md:eval\_args(\[`add(pow(sub(1, decimal(-15707963267948966, 16)), 2), pow(0, 2))`\], ?P137)

| ?P137 |
| --- |
| \[6.60899375386213279429164380469156\] |

### md:eval(`add(pow(sub(1, decimal(-15707963267948966, 16)), 2), pow(0, 2))`, ?Q137)

| ?Q137 |
| --- |
| 6.60899375386213279429164380469156 |

### md:eval\_args(\[`pow(sub(1, decimal(-15707963267948966, 16)), 2)`, `pow(0, 2)`\], ?R137)

| ?R137 |
| --- |
| \[6.60899375386213279429164380469156, 0\] |

### md:eval(`pow(sub(1, decimal(-15707963267948966, 16)), 2)`, ?S137)

| ?S137 |
| --- |
| 6.60899375386213279429164380469156 |

### md:eval\_args(\[`sub(1, decimal(-15707963267948966, 16))`, 2\], ?T137)

| ?T137 |
| --- |
| \[2.5707963267948966, 2\] |

### md:eval(`sub(1, decimal(-15707963267948966, 16))`, ?U137)

| ?U137 |
| --- |
| 2.5707963267948966 |

### md:apply(sub, \[1, -1.5707963267948966\], ?V137)

| ?V137 |
| --- |
| 2.5707963267948966 |

### md:calculate(sub, \[1, -1.5707963267948966\], ?W137)

| ?W137 |
| --- |
| 2.5707963267948966 |

### md:shortest(25707963267948966, 16, ?X137)

| ?X137 |
| --- |
| 2.5707963267948966 |

### md:apply(pow, \[2.5707963267948966, 2\], ?Y137)

| ?Y137 |
| --- |
| 6.60899375386213279429164380469156 |

### md:calculate(pow, \[2.5707963267948966, 2\], ?Z137)

| ?Z137 |
| --- |
| 6.60899375386213279429164380469156 |

### md:shortest(660899375386213279429164380469156, 32, ?A138)

| ?A138 |
| --- |
| 6.60899375386213279429164380469156 |

### md:apply(add, \[6.60899375386213279429164380469156, 0\], ?B138)

| ?B138 |
| --- |
| 6.60899375386213279429164380469156 |

### md:calculate(add, \[6.60899375386213279429164380469156, 0\], ?C138)

| ?C138 |
| --- |
| 6.60899375386213279429164380469156 |

### md:apply(sqrt, \[6.60899375386213279429164380469156\], ?D138)

| ?D138 |
| --- |
| 2.5707963267948966e0 |

### md:floats(\[6.60899375386213279429164380469156\], \[?E138\])

| ?E138 |
| --- |
| 6.608993753862133e0 |

### md:float(6.60899375386213279429164380469156, ?F138)

| ?F138 |
| --- |
| 6.608993753862133e0 |

### md:srl\_float\_value(6.60899375386213279429164380469156, ?G138)

| ?G138 |
| --- |
| 6.608993753862133e0 |

### md:srl\_float\_operand(6.60899375386213279429164380469156)

No.

### md:srl\_decimal\_lexical(6.60899375386213279429164380469156, ?H138)

| ?H138 |
| --- |
| "6.60899375386213279429164380469156" |

### md:srl\_decimal\_normal(6.60899375386213279429164380469156, `decimal(I138, J138)`)

| ?I138 | ?J138 |
| --- | --- |
| 660899375386213279429164380469156 | 32 |

### md:srl\_decimal\_normal\_(660899375386213279429164380469156, 32, ?K138, ?L138)

| ?K138 | ?L138 |
| --- | --- |
| 660899375386213279429164380469156 | 32 |

### md:srl\_point("660899375386213279429164380469156", 33, 1, ?M138)

| ?M138 |
| --- |
| "6.60899375386213279429164380469156" |

### md:srl\_decimal\_prefix(660899375386213279429164380469156, ?N138)

| ?N138 |
| --- |
| "" |

### md:is(?G121, `max(-1, min(1, div(struct('md:native', sub(0.5707963267948966, 2.5707963267948966), [0.5707963267948966, 2.5707963267948966]), 2)))`)

| ?G121 |
| --- |
| -1.0e0 |

### md:eval(`max(-1, min(1, div(struct('md:native', sub(0.5707963267948966, 2.5707963267948966), [0.5707963267948966, 2.5707963267948966]), 2)))`, ?O138)

| ?O138 |
| --- |
| -1.0e0 |

### md:eval\_args(\[-1, `min(1, div(struct('md:native', sub(0.5707963267948966, 2.5707963267948966), [0.5707963267948966, 2.5707963267948966]), 2))`\], ?P138)

| ?P138 |
| --- |
| \[-1, -1.0e0\] |

### md:eval(`min(1, div(struct('md:native', sub(0.5707963267948966, 2.5707963267948966), [0.5707963267948966, 2.5707963267948966]), 2))`, ?Q138)

| ?Q138 |
| --- |
| -1.0e0 |

### md:eval\_args(\[1, `div(struct('md:native', sub(0.5707963267948966, 2.5707963267948966), [0.5707963267948966, 2.5707963267948966]), 2)`\], ?R138)

| ?R138 |
| --- |
| \[1, -1.0e0\] |

### md:eval(`div(struct('md:native', sub(0.5707963267948966, 2.5707963267948966), [0.5707963267948966, 2.5707963267948966]), 2)`, ?S138)

| ?S138 |
| --- |
| -1.0e0 |

### md:eval\_args(\[md:native(`sub(0.5707963267948966, 2.5707963267948966)`, \[0.5707963267948966e0, 2.5707963267948966e0\]), 2\], ?T138)

| ?T138 |
| --- |
| \[-2.0e0, 2\] |

### md:eval(md:native(`sub(0.5707963267948966, 2.5707963267948966)`, \[0.5707963267948966e0, 2.5707963267948966e0\]), ?U138)

| ?U138 |
| --- |
| -2.0e0 |

### md:all\_native(\[0.5707963267948966e0, 2.5707963267948966e0\])

Yes.

### md:is(?R121, `max(1, div(struct('md:native', add(0.5707963267948966, 2.5707963267948966), [0.5707963267948966, 2.5707963267948966]), 2))`)

| ?R121 |
| --- |
| 1.5707963267948966e0 |

### md:eval(`max(1, div(struct('md:native', add(0.5707963267948966, 2.5707963267948966), [0.5707963267948966, 2.5707963267948966]), 2))`, ?V138)

| ?V138 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[1, `div(struct('md:native', add(0.5707963267948966, 2.5707963267948966), [0.5707963267948966, 2.5707963267948966]), 2)`\], ?W138)

| ?W138 |
| --- |
| \[1, 1.5707963267948966e0\] |

### md:eval(`div(struct('md:native', add(0.5707963267948966, 2.5707963267948966), [0.5707963267948966, 2.5707963267948966]), 2)`, ?X138)

| ?X138 |
| --- |
| 1.5707963267948966e0 |

### md:eval\_args(\[md:native(`add(0.5707963267948966, 2.5707963267948966)`, \[0.5707963267948966e0, 2.5707963267948966e0\]), 2\], ?Y138)

| ?Y138 |
| --- |
| \[3.141592653589793e0, 2\] |

### md:eval(md:native(`add(0.5707963267948966, 2.5707963267948966)`, \[0.5707963267948966e0, 2.5707963267948966e0\]), ?Z138)

| ?Z138 |
| --- |
| 3.141592653589793e0 |

### md:apply(div, \[3.141592653589793e0, 2\], ?A139)

| ?A139 |
| --- |
| 1.5707963267948966e0 |

### md:apply(max, \[1, 1.5707963267948966e0\], ?B139)

| ?B139 |
| --- |
| 1.5707963267948966e0 |

### md:floats(\[1, 1.5707963267948966e0\], \[?C139, ?D139\])

| ?C139 | ?D139 |
| --- | --- |
| 1.0e0 | 1.5707963267948966e0 |

### question 9(?E139, ?F139)

| ?E139 | ?F139 |
| --- | --- |
| 0.0e0 | -1.3169578969248166e0 |

### arccosine(2, ?G139, ?H139)

| ?G139 | ?H139 |
| --- | --- |
| 0.0e0 | -1.3169578969248166e0 |

### md:is(?I139, md:native(`acos(1.0)`, \[1.0e0\]))

| ?I139 |
| --- |
| 0.0e0 |

### md:eval(md:native(`acos(1.0)`, \[1.0e0\]), ?J139)

| ?J139 |
| --- |
| 0.0e0 |

### md:is(?K139, `sub(0, log(struct('md:native', add(1.0, sqrt(sub(pow(1.0, 2), 1))), [1.0])))`)

| ?K139 |
| --- |
| 0.0e0 |

### md:eval(`sub(0, log(struct('md:native', add(1.0, sqrt(sub(pow(1.0, 2), 1))), [1.0])))`, ?L139)

| ?L139 |
| --- |
| 0.0e0 |

### md:eval\_args(\[0, `log(struct('md:native', add(1.0, sqrt(sub(pow(1.0, 2), 1))), [1.0]))`\], ?M139)

| ?M139 |
| --- |
| \[0, 0.0e0\] |

### md:is(?K139, `sub(0, log(struct('md:native', add(2.0, sqrt(sub(pow(2.0, 2), 1))), [2.0])))`)

| ?K139 |
| --- |
| -1.3169578969248166e0 |

### md:eval(`sub(0, log(struct('md:native', add(2.0, sqrt(sub(pow(2.0, 2), 1))), [2.0])))`, ?N139)

| ?N139 |
| --- |
| -1.3169578969248166e0 |

### md:eval\_args(\[0, `log(struct('md:native', add(2.0, sqrt(sub(pow(2.0, 2), 1))), [2.0]))`\], ?O139)

| ?O139 |
| --- |
| \[0, 1.3169578969248166e0\] |

### md:apply(sub, \[0, 1.3169578969248166e0\], ?P139)

| ?P139 |
| --- |
| -1.3169578969248166e0 |

### md:floats(\[0, 1.3169578969248166e0\], \[?Q139, ?R139\])

| ?Q139 | ?R139 |
| --- | --- |
| 0.0e0 | 1.3169578969248166e0 |

### md:floats(\[1.3169578969248166e0\], \[?S139\])

| ?S139 |
| --- |
| 1.3169578969248166e0 |

### md:is(?I139, md:native(`acos(0.0)`, \[0.0e0\]))

| ?I139 |
| --- |
| 1.5707963267948966e0 |

### md:eval(md:native(`acos(0.0)`, \[0.0e0\]), ?T139)

| ?T139 |
| --- |
| 1.5707963267948966e0 |

### md:is(?K139, `sub(0, log(struct('md:native', add(1.4142135623730951, sqrt(sub(pow(1.4142135623730951, 2), 1))), [1.4142135623730951])))`)

| ?K139 |
| --- |
| -0.8813735870195432e0 |

### md:eval(`sub(0, log(struct('md:native', add(1.4142135623730951, sqrt(sub(pow(1.4142135623730951, 2), 1))), [1.4142135623730951])))`, ?U139)

| ?U139 |
| --- |
| -0.8813735870195432e0 |

### md:eval\_args(\[0, `log(struct('md:native', add(1.4142135623730951, sqrt(sub(pow(1.4142135623730951, 2), 1))), [1.4142135623730951]))`\], ?V139)

| ?V139 |
| --- |
| \[0, 0.8813735870195432e0\] |

### md:apply(sub, \[0, 0.8813735870195432e0\], ?W139)

| ?W139 |
| --- |
| -0.8813735870195432e0 |

### md:floats(\[0, 0.8813735870195432e0\], \[?X139, ?Y139\])

| ?X139 | ?Y139 |
| --- | --- |
| 0.0e0 | 0.8813735870195432e0 |

### md:floats(\[0.8813735870195432e0\], \[?Z139\])

| ?Z139 |
| --- |
| 0.8813735870195432e0 |

### md:is(?I139, md:native(`acos(-1.0)`, \[-1.0e0\]))

| ?I139 |
| --- |
| 3.141592653589793e0 |

### md:eval(md:native(`acos(-1.0)`, \[-1.0e0\]), ?A140)

| ?A140 |
| --- |
| 3.141592653589793e0 |

### md:is(?I139, md:native(`acos(0.8740320488976422)`, \[0.8740320488976422e0\]))

| ?I139 |
| --- |
| 0.5073563032171444e0 |

### md:eval(md:native(`acos(0.8740320488976422)`, \[0.8740320488976422e0\]), ?B140)

| ?B140 |
| --- |
| 0.5073563032171444e0 |

### md:is(?K139, `sub(0, log(struct('md:native', add(2.2882456112707374, sqrt(sub(pow(2.2882456112707374, 2), 1))), [2.2882456112707374])))`)

| ?K139 |
| --- |
| -1.4693517443681854e0 |

### md:eval(`sub(0, log(struct('md:native', add(2.2882456112707374, sqrt(sub(pow(2.2882456112707374, 2), 1))), [2.2882456112707374])))`, ?C140)

| ?C140 |
| --- |
| -1.4693517443681854e0 |

### md:eval\_args(\[0, `log(struct('md:native', add(2.2882456112707374, sqrt(sub(pow(2.2882456112707374, 2), 1))), [2.2882456112707374]))`\], ?D140)

| ?D140 |
| --- |
| \[0, 1.4693517443681854e0\] |

### md:apply(sub, \[0, 1.4693517443681854e0\], ?E140)

| ?E140 |
| --- |
| -1.4693517443681854e0 |

### md:floats(\[0, 1.4693517443681854e0\], \[?F140, ?G140\])

| ?F140 | ?G140 |
| --- | --- |
| 0.0e0 | 1.4693517443681854e0 |

### md:floats(\[1.4693517443681854e0\], \[?H140\])

| ?H140 |
| --- |
| 1.4693517443681854e0 |

### md:is(?I139, md:native(`acos(-0.8740320488976422)`, \[-0.8740320488976422e0\]))

| ?I139 |
| --- |
| 2.6342363503726487e0 |

### md:eval(md:native(`acos(-0.8740320488976422)`, \[-0.8740320488976422e0\]), ?I140)

| ?I140 |
| --- |
| 2.6342363503726487e0 |

### md:is(?I139, md:native(`acos(0.5923591472464005)`, \[0.5923591472464005e0\]))

| ?I139 |
| --- |
| 0.9368124611557198e0 |

### md:eval(md:native(`acos(0.5923591472464005)`, \[0.5923591472464005e0\]), ?J140)

| ?J140 |
| --- |
| 0.9368124611557198e0 |

### md:is(?K139, `sub(0, log(struct('md:native', add(5.06449510224598, sqrt(sub(pow(5.06449510224598, 2), 1))), [5.06449510224598])))`)

| ?K139 |
| --- |
| -2.305509031243477e0 |

### md:eval(`sub(0, log(struct('md:native', add(5.06449510224598, sqrt(sub(pow(5.06449510224598, 2), 1))), [5.06449510224598])))`, ?K140)

| ?K140 |
| --- |
| -2.305509031243477e0 |

### md:eval\_args(\[0, `log(struct('md:native', add(5.06449510224598, sqrt(sub(pow(5.06449510224598, 2), 1))), [5.06449510224598]))`\], ?L140)

| ?L140 |
| --- |
| \[0, 2.305509031243477e0\] |

### md:apply(sub, \[0, 2.305509031243477e0\], ?M140)

| ?M140 |
| --- |
| -2.305509031243477e0 |

### md:floats(\[0, 2.305509031243477e0\], \[?N140, ?O140\])

| ?N140 | ?O140 |
| --- | --- |
| 0.0e0 | 2.305509031243477e0 |

### md:floats(\[2.305509031243477e0\], \[?P140\])

| ?P140 |
| --- |
| 2.305509031243477e0 |

### md:is(?I139, md:native(`acos(-0.794155603863008)`, \[-0.794155603863008e0\]))

| ?I139 |
| --- |
| 2.488413180146376e0 |

### md:eval(md:native(`acos(-0.794155603863008)`, \[-0.794155603863008e0\]), ?Q140)

| ?Q140 |
| --- |
| 2.488413180146376e0 |

### md:is(?K139, `sub(0, log(struct('md:native', add(5.036796290982293, sqrt(sub(pow(5.036796290982293, 2), 1))), [5.036796290982293])))`)

| ?K139 |
| --- |
| -2.2999140408792695e0 |

### md:eval(`sub(0, log(struct('md:native', add(5.036796290982293, sqrt(sub(pow(5.036796290982293, 2), 1))), [5.036796290982293])))`, ?R140)

| ?R140 |
| --- |
| -2.2999140408792695e0 |

### md:eval\_args(\[0, `log(struct('md:native', add(5.036796290982293, sqrt(sub(pow(5.036796290982293, 2), 1))), [5.036796290982293]))`\], ?S140)

| ?S140 |
| --- |
| \[0, 2.2999140408792695e0\] |

### md:apply(sub, \[0, 2.2999140408792695e0\], ?T140)

| ?T140 |
| --- |
| -2.2999140408792695e0 |

### md:floats(\[0, 2.2999140408792695e0\], \[?U140, ?V140\])

| ?U140 | ?V140 |
| --- | --- |
| 0.0e0 | 2.2999140408792695e0 |

### md:floats(\[2.2999140408792695e0\], \[?W140\])

| ?W140 |
| --- |
| 2.2999140408792695e0 |

### md:is(?I139, md:native(`acos(0.5)`, \[0.5e0\]))

| ?I139 |
| --- |
| 1.0471975511965979e0 |

### md:eval(md:native(`acos(0.5)`, \[0.5e0\]), ?X140)

| ?X140 |
| --- |
| 1.0471975511965979e0 |

### md:is(?K139, `sub(0, log(struct('md:native', add(2.718281828459045, sqrt(sub(pow(2.718281828459045, 2), 1))), [2.718281828459045])))`)

| ?K139 |
| --- |
| -1.6574544541530771e0 |

### md:eval(`sub(0, log(struct('md:native', add(2.718281828459045, sqrt(sub(pow(2.718281828459045, 2), 1))), [2.718281828459045])))`, ?Y140)

| ?Y140 |
| --- |
| -1.6574544541530771e0 |

### md:eval\_args(\[0, `log(struct('md:native', add(2.718281828459045, sqrt(sub(pow(2.718281828459045, 2), 1))), [2.718281828459045]))`\], ?Z140)

| ?Z140 |
| --- |
| \[0, 1.6574544541530771e0\] |

### md:apply(sub, \[0, 1.6574544541530771e0\], ?A141)

| ?A141 |
| --- |
| -1.6574544541530771e0 |

### md:floats(\[0, 1.6574544541530771e0\], \[?B141, ?C141\])

| ?B141 | ?C141 |
| --- | --- |
| 0.0e0 | 1.6574544541530771e0 |

### md:floats(\[1.6574544541530771e0\], \[?D141\])

| ?D141 |
| --- |
| 1.6574544541530771e0 |

### md:is(?K139, `sub(0, log(struct('md:native', add(3.296908309475615, sqrt(sub(pow(3.296908309475615, 2), 1))), [3.296908309475615])))`)

| ?K139 |
| --- |
| -1.8622957433108482e0 |

### md:eval(`sub(0, log(struct('md:native', add(3.296908309475615, sqrt(sub(pow(3.296908309475615, 2), 1))), [3.296908309475615])))`, ?E141)

| ?E141 |
| --- |
| -1.8622957433108482e0 |

### md:eval\_args(\[0, `log(struct('md:native', add(3.296908309475615, sqrt(sub(pow(3.296908309475615, 2), 1))), [3.296908309475615]))`\], ?F141)

| ?F141 |
| --- |
| \[0, 1.8622957433108482e0\] |

### md:apply(sub, \[0, 1.8622957433108482e0\], ?G141)

| ?G141 |
| --- |
| -1.8622957433108482e0 |

### md:floats(\[0, 1.8622957433108482e0\], \[?H141, ?I141\])

| ?H141 | ?I141 |
| --- | --- |
| 0.0e0 | 1.8622957433108482e0 |

### md:floats(\[1.8622957433108482e0\], \[?J141\])

| ?J141 |
| --- |
| 1.8622957433108482e0 |

### md:is(?K139, `sub(0, log(struct('md:native', add(1.5707963267948966, sqrt(sub(pow(1.5707963267948966, 2), 1))), [1.5707963267948966])))`)

| ?K139 |
| --- |
| -1.0232274785475506e0 |

### md:eval(`sub(0, log(struct('md:native', add(1.5707963267948966, sqrt(sub(pow(1.5707963267948966, 2), 1))), [1.5707963267948966])))`, ?K141)

| ?K141 |
| --- |
| -1.0232274785475506e0 |

### md:eval\_args(\[0, `log(struct('md:native', add(1.5707963267948966, sqrt(sub(pow(1.5707963267948966, 2), 1))), [1.5707963267948966]))`\], ?L141)

| ?L141 |
| --- |
| \[0, 1.0232274785475506e0\] |

### md:apply(sub, \[0, 1.0232274785475506e0\], ?M141)

| ?M141 |
| --- |
| -1.0232274785475506e0 |

### md:floats(\[0, 1.0232274785475506e0\], \[?N141, ?O141\])

| ?N141 | ?O141 |
| --- | --- |
| 0.0e0 | 1.0232274785475506e0 |

### md:floats(\[1.0232274785475506e0\], \[?P141\])

| ?P141 |
| --- |
| 1.0232274785475506e0 |

### squareRoot(i, minus 1)

Yes.

### squareRoot(minus i, minus 1)

Yes.

### times(i, 3 + 4i, minus 4 + 3i)

Yes.

### squareRoot(1, minus 1)

No.

### confirmed(minus 1, half, i)

Yes.

### number(i, ?Q141, ?R141)

| ?Q141 | ?R141 |
| --- | --- |
| 0 | 1 |

### md:number(6.123233995736766e-17)

Yes.

### md:compare(lt, md:native(`abs(sub(6.123233995736766e-17, 0))`, \[6.123233995736766e-17, 0\]), 0.000000001)

Yes.

### md:eval(md:native(`abs(sub(6.123233995736766e-17, 0))`, \[6.123233995736766e-17, 0\]), ?S141)

| ?S141 |
| --- |
| 6.123233995736766e-17 |

### md:all\_native(\[6.123233995736766e-17, 0\])

Yes.

### md:order(6.123233995736766e-17, 0.000000001, ?T141)

| ?T141 |
| --- |
| "\<" |

### md:floats(\[6.123233995736766e-17, 0.000000001\], \[?U141, ?V141\])

| ?U141 | ?V141 |
| --- | --- |
| 6.123233995736766e-17 | 1e-09 |

### md:floats(\[0.000000001\], \[?W141\])

| ?W141 |
| --- |
| 1e-09 |

### md:float(0.000000001, ?X141)

| ?X141 |
| --- |
| 1e-09 |

### md:srl\_float\_value(0.000000001, ?Y141)

| ?Y141 |
| --- |
| 1e-09 |

### md:srl\_float\_operand(0.000000001)

No.

### md:srl\_decimal\_lexical(0.000000001, ?Z141)

| ?Z141 |
| --- |
| "0.000000001" |

### md:srl\_decimal\_normal(0.000000001, `decimal(A142, B142)`)

| ?A142 | ?B142 |
| --- | --- |
| 1 | 9 |

### md:srl\_decimal\_normal\_(1, 9, ?C142, ?D142)

| ?C142 | ?D142 |
| --- | --- |
| 1 | 9 |

### md:srl\_point("1", 1, -8, ?E142)

| ?E142 |
| --- |
| "0.000000001" |

### md:srl\_zeros(8, ?F142)

| ?F142 |
| --- |
| "00000000" |

### md:srl\_zeros(7, ?G142)

| ?G142 |
| --- |
| "0000000" |

### md:srl\_zeros(6, ?H142)

| ?H142 |
| --- |
| "000000" |

### md:srl\_zeros(5, ?I142)

| ?I142 |
| --- |
| "00000" |

### md:srl\_zeros(4, ?J142)

| ?J142 |
| --- |
| "0000" |

### md:srl\_zeros(3, ?K142)

| ?K142 |
| --- |
| "000" |

### md:srl\_zeros(2, ?L142)

| ?L142 |
| --- |
| "00" |

### md:srl\_zeros(1, ?M142)

| ?M142 |
| --- |
| "0" |

### md:srl\_decimal\_prefix(1, ?N142)

| ?N142 |
| --- |
| "" |

### md:srl\_compare(6.123233995736766e-17, 1e-09, ?O142)

| ?O142 |
| --- |
| "\<" |

### md:compare(lt, md:native(`abs(sub(1.0, 1))`, \[1.0e0, 1\]), 0.000000001)

Yes.

### md:eval(md:native(`abs(sub(1.0, 1))`, \[1.0e0, 1\]), ?P142)

| ?P142 |
| --- |
| 0.0e0 |

### md:all\_native(\[1.0e0, 1\])

Yes.

### md:order(0.0e0, 0.000000001, ?Q142)

| ?Q142 |
| --- |
| "\<" |

### md:floats(\[0.0e0, 0.000000001\], \[?R142, ?S142\])

| ?R142 | ?S142 |
| --- | --- |
| 0.0e0 | 1e-09 |

### md:srl\_compare(0.0e0, 1e-09, ?T142)

| ?T142 |
| --- |
| "\<" |

### number(minus 1, ?Q141, ?R141)

| ?Q141 | ?R141 |
| --- | --- |
| -1 | 0 |

### md:compare(lt, md:native(`abs(sub(-1.0, -1))`, \[-1.0e0, -1\]), 0.000000001)

Yes.

### md:eval(md:native(`abs(sub(-1.0, -1))`, \[-1.0e0, -1\]), ?U142)

| ?U142 |
| --- |
| 0.0e0 |

### md:all\_native(\[-1.0e0, -1\])

Yes.

### md:number(1.2246467991473532e-16)

Yes.

### md:compare(lt, md:native(`abs(sub(1.2246467991473532e-16, 0))`, \[1.2246467991473532e-16, 0\]), 0.000000001)

Yes.

### md:eval(md:native(`abs(sub(1.2246467991473532e-16, 0))`, \[1.2246467991473532e-16, 0\]), ?V142)

| ?V142 |
| --- |
| 1.2246467991473532e-16 |

### md:all\_native(\[1.2246467991473532e-16, 0\])

Yes.

### md:order(1.2246467991473532e-16, 0.000000001, ?W142)

| ?W142 |
| --- |
| "\<" |

### md:floats(\[1.2246467991473532e-16, 0.000000001\], \[?X142, ?Y142\])

| ?X142 | ?Y142 |
| --- | --- |
| 1.2246467991473532e-16 | 1e-09 |

### md:srl\_compare(1.2246467991473532e-16, 1e-09, ?Z142)

| ?Z142 |
| --- |
| "\<" |

### confirmed(e, pi times i, minus 1)

Yes.
