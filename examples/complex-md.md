<!-- Complex numbers as pairs of a real and an imaginary part. Exact products
     find square roots of -1. The polar form gives powers with any complex
     exponent, and an arcsine and arccosine beyond 1.
     See https://en.wikipedia.org/wiki/Complex_number -->

# Which number squares to minus one?

No real number does. A **complex number** has two parts, a real one and an
imaginary one. With a rule for multiplying them we get square roots of
minus 1, and with angles we even get i to the power i.

## Facts

Each number has a name, a real part and an imaginary part. These parts are whole, so
their products are exact.

- whole(1, 1, 0)
- whole(2, 2, 0)
- whole(i, 0, 1)
- whole(minus 1, -1, 0)
- whole(minus i, 0, -1)
- whole(2 + i, 2, 1)
- whole(minus 2 - i, -2, -1)
- whole(3 + 4i, 3, 4)
- whole(minus 4 + 3i, -4, 3)

These have decimals. The last three are rounded values of e and of pi.

- decimal(half, 0.5, 0)
- decimal(e, 2.718281828459045, 0)
- decimal(pi times i, 0, 3.141592653589793)
- decimal(minus half pi, -1.5707963267948966, 0)

Which powers do we expect? A claim gives the base, the exponent and the result.

- claim(minus 1, half, i)
- claim(e, pi times i, minus 1)

## Rules

### number(?x, ?a, ?b) if

- whole(?x, ?a, ?b)

### number(?x, ?a, ?b) if

- decimal(?x, ?a, ?b)

Multiply out the brackets. The product of the imaginary parts counts as
negative, because i times i is minus 1.

### product(?x, ?y, ?real, ?imaginary) if

- whole(?x, ?a, ?b)
- whole(?y, ?c, ?d)
- ?real = ?a * ?c - ?b * ?d
- ?imaginary = ?a * ?d + ?b * ?c

### times(?x, ?y, ?result) if

- product(?x, ?y, ?real, ?imaginary)
- whole(?result, ?real, ?imaginary)

### squareRoot(?root, ?of) if

- times(?root, ?root, ?of)

In polar form a number has a length and an angle. Zero has no angle. Roots
and angles are floats, which are rounded and end in an exponent.

### polar(?x, ?length, ?angle) if

- number(?x, ?a, ?b)
- ?length = sqrt(?a ^ 2 + ?b ^ 2)
- ?length > 0
- ?angle = atan2(?b, ?a)

The logarithm of a number is the logarithm of its length, plus i times its
angle. Multiply it by the exponent c + di and take the exponential.

### power(?x, ?y, ?real, ?imaginary) if

- polar(?x, ?length, ?angle)
- number(?y, ?c, ?d)
- ?size = ?length ^ ?c * exp(0 - ?d * ?angle)
- ?turn = ?d * ln(?length) + ?c * ?angle
- ?real = ?size * cos(?turn)
- ?imaginary = ?size * sin(?turn)

Half the difference and half the sum of the distances to minus 1 and 1 give
the arcsine and the arccosine. The first lies between -1 and 1 and the second
is at least 1. The rule keeps rounding from crossing those limits.

### distances(?x, ?e, ?f) if

- number(?x, ?a, ?b)
- ?left = sqrt((1 + ?a) ^ 2 + ?b ^ 2)
- ?right = sqrt((1 - ?a) ^ 2 + ?b ^ 2)
- ?e = max(-1, min(1, (?left - ?right) / 2))
- ?f = max(1, (?left + ?right) / 2)

### arcsine(?x, ?real, ?imaginary) if

- distances(?x, ?e, ?f)
- ?real = asin(?e)
- ?imaginary = ln(?f + sqrt(?f ^ 2 - 1))

### arccosine(?x, ?real, ?imaginary) if

- distances(?x, ?e, ?f)
- ?real = acos(?e)
- ?imaginary = 0 - ln(?f + sqrt(?f ^ 2 - 1))

A rounded result confirms a claim when it differs by less than a billionth.

### confirmed(?x, ?y, ?z) if

- claim(?x, ?y, ?z)
- power(?x, ?y, ?real, ?imaginary)
- number(?z, ?a, ?b)
- abs(?real - ?a) < 0.000000001
- abs(?imaginary - ?b) < 0.000000001

## Questions

- squareRoot(?root, minus 1)
- squareRoot(?root, 3 + 4i)
- times(i, ?x, ?turned)
- power(minus 1, half, ?real, ?imaginary)
- power(e, pi times i, ?real, ?imaginary)
- power(i, i, ?real, ?imaginary)
- power(e, minus half pi, ?real, ?imaginary)
- arcsine(2, ?real, ?imaginary)
- arccosine(2, ?real, ?imaginary)

## Checks

The length of a product is the product of the lengths. With squares of lengths
this is exact, and a wrong sign in the rule for multiplying breaks it.

### product(?x, ?y, ?real, ?imaginary) only if

- whole(?x, ?a, ?b)
- whole(?y, ?c, ?d)
- (?a ^ 2 + ?b ^ 2) * (?c ^ 2 + ?d ^ 2) = ?real ^ 2 + ?imaginary ^ 2

The arcsine and the arccosine of a number add up to half of pi, also beyond 1.

### arcsine(?x, ?real, ?imaginary) only if

- arccosine(?x, ?otherReal, ?otherImaginary)
- abs(?real + ?otherReal - pi / 2) < 0.000000001
- abs(?imaginary + ?otherImaginary) < 0.000000001

The logarithm of the length of a power has a formula of its own, without the turn.

### power(?x, ?y, ?real, ?imaginary) only if

- number(?x, ?a, ?b)
- number(?y, ?c, ?d)
- ?expected = ?c * ln(?a ^ 2 + ?b ^ 2) / 2 - ?d * atan2(?b, ?a)
- abs(ln(?real ^ 2 + ?imaginary ^ 2) / 2 - ?expected) < 0.000000001

The sine of an arcsine is the number again. For the imaginary part the arcsine here
gives the size and not the sign.

### arcsine(?x, ?real, ?imaginary) only if

- number(?x, ?a, ?b)
- ?up = exp(?imaginary)
- abs(sin(?real) * (?up + 1 / ?up) / 2 - ?a) < 0.000000001
- abs(abs(cos(?real) * (?up - 1 / ?up) / 2) - abs(?b)) < 0.000000001

## Expectations

- [x] squareRoot(i, minus 1)
- [x] squareRoot(minus i, minus 1)
- [x] times(i, 3 + 4i, minus 4 + 3i)
- [ ] squareRoot(1, minus 1)
- [x] confirmed(minus 1, half, i)
- [x] confirmed(e, pi times i, minus 1)
