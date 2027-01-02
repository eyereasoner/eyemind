# Proof in Logic Markdown

## Answers

### root(?curve, ?rounds, ?x)

- root(sine, 3, 3.14159265359)
- root(square, 5, 1.414213562373)
- root(logarithm, 5, 2.718281828459)

## Check results

### root(square, ?rounds, ?x)

- [x] root(square, 5, 1.414213562373)

### root(logarithm, ?rounds, ?x)

- [x] root(logarithm, 5, 2.718281828459)

### root(sine, ?rounds, ?x)

- [x] root(sine, 3, 3.14159265359)

## Steps

### question 1(sine, 3, 3.14159265359)

Clause 10, line 64:

?curve = sine, ?rounds = 3, ?x = 3.14159265359

- root(sine, 3, 3.14159265359)

### root(sine, 3, 3.14159265359)

Clause 9, line 56:

?curve = sine, ?rounds = 3, ?guess = 3.141592653589793e0, ?n = ?A, ?any = ?B, `List0` = \[0, 1, 2, 3\], `Total0` = 3, ?x = 3.14159265359

- guess(sine, 3, 3.141592653589793e0)
- every ?A for guess(sine, ?A, ?B), ?n must be a number or a date: \[0, 1, 2, 3\]
- 3 = max(\[0, 1, 2, 3\])
- ?rounds must be a number
- 3 = 3
- ?guess must be a number
- 3.14159265359 = round(1000000000000 \* 3.141592653589793e0) / 1000000000000

### guess(sine, 3, 3.141592653589793e0)

Clause 8, line 45:

?n = 2, ?x = 3.141592653300477e0, ?most = 20, ?small = 0.00000000000001, ?height = 2.8931624907621843e-10, ?next = 3, ?better = 3.141592653589793e0

- guess(sine, 2, 3.141592653300477e0)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- 2.8931624907621843e-10 = sin(3.141592653300477e0)
- ?small must be a number
- abs(2.8931624907621843e-10) \>= 0.00000000000001
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 20
- 3.141592653589793e0 = 3.141592653300477e0 - 2.8931624907621843e-10 / cos(3.141592653300477e0)

### guess(sine, 2, 3.141592653300477e0)

Clause 8, line 45:

?n = 1, ?x = 3.142546543074278e0, ?most = 20, ?small = 0.00000000000001, ?height = -0.0009538893398264409e0, ?next = 2, ?better = 3.141592653300477e0

- guess(sine, 1, 3.142546543074278e0)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- -0.0009538893398264409e0 = sin(3.142546543074278e0)
- ?small must be a number
- abs(-0.0009538893398264409e0) \>= 0.00000000000001
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 20
- 3.141592653300477e0 = 3.142546543074278e0 - -0.0009538893398264409e0 / cos(3.142546543074278e0)

### guess(sine, 1, 3.142546543074278e0)

Clause 8, line 45:

?n = 0, ?x = 3, ?most = 20, ?small = 0.00000000000001, ?height = 0.1411200080598672e0, ?next = 1, ?better = 3.142546543074278e0

- guess(sine, 0, 3)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- 0.1411200080598672e0 = sin(3)
- ?small must be a number
- abs(0.1411200080598672e0) \>= 0.00000000000001
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 20
- 3.142546543074278e0 = 3 - 0.1411200080598672e0 / cos(3)

### guess(sine, 0, 3)

Clause 3, line 14.

### 3 = max(\[0, 1, 2, 3\])

Clause 207:

`A` = 0, `As` = \[1, 2, 3\], `V` = 3

- md:furthest(max, \[1, 2, 3\], 0, 3)

### question 1(square, 5, 1.414213562373)

Clause 10, line 64:

?curve = square, ?rounds = 5, ?x = 1.414213562373

- root(square, 5, 1.414213562373)

### root(square, 5, 1.414213562373)

Clause 9, line 56:

?curve = square, ?rounds = 5, ?guess = 1.4142135623730951e0, ?n = ?A, ?any = ?B, `List0` = \[0, 1, 2, 3, 4, 5\], `Total0` = 5, ?x = 1.414213562373

- guess(square, 5, 1.4142135623730951e0)
- every ?A for guess(square, ?A, ?B), ?n must be a number or a date: \[0, 1, 2, 3, 4, 5\]
- 5 = max(\[0, 1, 2, 3, 4, 5\])
- ?rounds must be a number
- 5 = 5
- ?guess must be a number
- 1.414213562373 = round(1000000000000 \* 1.4142135623730951e0) / 1000000000000

### guess(square, 5, 1.4142135623730951e0)

Clause 6, line 23:

?n = 4, ?x = 1.4142135623746899e0, ?most = 20, ?small = 0.00000000000001, ?height = 4.510614104447086e-12, ?next = 5, ?better = 1.4142135623730951e0

- guess(square, 4, 1.4142135623746899e0)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- 4.510614104447086e-12 = 1.4142135623746899e0 ^ 2 - 2
- ?small must be a number
- abs(4.510614104447086e-12) \>= 0.00000000000001
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 20
- 1.4142135623730951e0 = 1.4142135623746899e0 - 4.510614104447086e-12 / (2.0e0 \* 1.4142135623746899e0)

### guess(square, 4, 1.4142135623746899e0)

Clause 6, line 23:

?n = 3, ?x = 1.4142156862745099e0, ?most = 20, ?small = 0.00000000000001, ?height = 6.007304882871267e-06, ?next = 4, ?better = 1.4142135623746899e0

- guess(square, 3, 1.4142156862745099e0)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- 6.007304882871267e-06 = 1.4142156862745099e0 ^ 2 - 2
- ?small must be a number
- abs(6.007304882871267e-06) \>= 0.00000000000001
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 20
- 1.4142135623746899e0 = 1.4142156862745099e0 - 6.007304882871267e-06 / (2.0e0 \* 1.4142156862745099e0)

### guess(square, 3, 1.4142156862745099e0)

Clause 6, line 23:

?n = 2, ?x = 1.4166666666666667e0, ?most = 20, ?small = 0.00000000000001, ?height = 0.006944444444444642e0, ?next = 3, ?better = 1.4142156862745099e0

- guess(square, 2, 1.4166666666666667e0)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- 0.006944444444444642e0 = 1.4166666666666667e0 ^ 2 - 2
- ?small must be a number
- abs(0.006944444444444642e0) \>= 0.00000000000001
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 20
- 1.4142156862745099e0 = 1.4166666666666667e0 - 0.006944444444444642e0 / (2.0e0 \* 1.4166666666666667e0)

### guess(square, 2, 1.4166666666666667e0)

Clause 6, line 23:

?n = 1, ?x = 1.5e0, ?most = 20, ?small = 0.00000000000001, ?height = 0.25e0, ?next = 2, ?better = 1.4166666666666667e0

- guess(square, 1, 1.5e0)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- 0.25e0 = 1.5e0 ^ 2 - 2
- ?small must be a number
- abs(0.25e0) \>= 0.00000000000001
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 20
- 1.4166666666666667e0 = 1.5e0 - 0.25e0 / (2.0e0 \* 1.5e0)

### guess(square, 1, 1.5e0)

Clause 6, line 23:

?n = 0, ?x = 1, ?most = 20, ?small = 0.00000000000001, ?height = -1, ?next = 1, ?better = 1.5e0

- guess(square, 0, 1)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- -1 = 1 ^ 2 - 2
- ?small must be a number
- abs(-1) \>= 0.00000000000001
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 20
- 1.5e0 = 1 - -1 / (2.0e0 \* 1)

### guess(square, 0, 1)

Clause 1, line 12.

### 5 = max(\[0, 1, 2, 3, 4, 5\])

Clause 207:

`A` = 0, `As` = \[1, 2, 3, 4, 5\], `V` = 5

- md:furthest(max, \[1, 2, 3, 4, 5\], 0, 5)

### question 1(logarithm, 5, 2.718281828459)

Clause 10, line 64:

?curve = logarithm, ?rounds = 5, ?x = 2.718281828459

- root(logarithm, 5, 2.718281828459)

### root(logarithm, 5, 2.718281828459)

Clause 9, line 56:

?curve = logarithm, ?rounds = 5, ?guess = 2.7182818284590455e0, ?n = ?A, ?any = ?B, `List0` = \[0, 1, 2, 3, 4, 5\], `Total0` = 5, ?x = 2.718281828459

- guess(logarithm, 5, 2.7182818284590455e0)
- every ?A for guess(logarithm, ?A, ?B), ?n must be a number or a date: \[0, 1, 2, 3, 4, 5\]
- 5 = max(\[0, 1, 2, 3, 4, 5\])
- ?rounds must be a number
- 5 = 5
- ?guess must be a number
- 2.718281828459 = round(1000000000000 \* 2.7182818284590455e0) / 1000000000000

### guess(logarithm, 5, 2.7182818284590455e0)

Clause 7, line 34:

?n = 4, ?x = 2.7182818284589376e0, ?most = 20, ?small = 0.00000000000001, ?height = -3.963496197911809e-14, ?next = 5, ?better = 2.7182818284590455e0

- guess(logarithm, 4, 2.7182818284589376e0)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- -3.963496197911809e-14 = ln(2.7182818284589376e0) - 1
- ?small must be a number
- abs(-3.963496197911809e-14) \>= 0.00000000000001
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 20
- 2.7182818284590455e0 = 2.7182818284589376e0 - -3.963496197911809e-14 \* 2.7182818284589376e0

### guess(logarithm, 4, 2.7182818284589376e0)

Clause 7, line 34:

?n = 3, ?x = 2.718281064358138e0, ?most = 20, ?small = 0.00000000000001, ?height = -2.8109705418888353e-07, ?next = 4, ?better = 2.7182818284589376e0

- guess(logarithm, 3, 2.718281064358138e0)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- -2.8109705418888353e-07 = ln(2.718281064358138e0) - 1
- ?small must be a number
- abs(-2.8109705418888353e-07) \>= 0.00000000000001
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 20
- 2.7182818284589376e0 = 2.718281064358138e0 - -2.8109705418888353e-07 \* 2.718281064358138e0

### guess(logarithm, 3, 2.718281064358138e0)

Clause 7, line 34:

?n = 2, ?x = 2.7162439263557903e0, ?most = 20, ?small = 0.00000000000001, ?height = -0.0007499834542036288e0, ?next = 3, ?better = 2.718281064358138e0

- guess(logarithm, 2, 2.7162439263557903e0)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- -0.0007499834542036288e0 = ln(2.7162439263557903e0) - 1
- ?small must be a number
- abs(-0.0007499834542036288e0) \>= 0.00000000000001
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 20
- 2.718281064358138e0 = 2.7162439263557903e0 - -0.0007499834542036288e0 \* 2.7162439263557903e0

### guess(logarithm, 2, 2.7162439263557903e0)

Clause 7, line 34:

?n = 1, ?x = 2.613705638880109e0, ?most = 20, ?small = 0.00000000000001, ?height = -0.039231000595620125e0, ?next = 2, ?better = 2.7162439263557903e0

- guess(logarithm, 1, 2.613705638880109e0)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- -0.039231000595620125e0 = ln(2.613705638880109e0) - 1
- ?small must be a number
- abs(-0.039231000595620125e0) \>= 0.00000000000001
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 20
- 2.7162439263557903e0 = 2.613705638880109e0 - -0.039231000595620125e0 \* 2.613705638880109e0

### guess(logarithm, 1, 2.613705638880109e0)

Clause 7, line 34:

?n = 0, ?x = 2, ?most = 20, ?small = 0.00000000000001, ?height = -0.3068528194400547e0, ?next = 1, ?better = 2.613705638880109e0

- guess(logarithm, 0, 2)
- rounds(20)
- small(0.00000000000001)
- ?n must be a whole number, because it counts
- ?x must be a number
- -0.3068528194400547e0 = ln(2) - 1
- ?small must be a number
- abs(-0.3068528194400547e0) \>= 0.00000000000001
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 20
- 2.613705638880109e0 = 2 - -0.3068528194400547e0 \* 2

### guess(logarithm, 0, 2)

Clause 2, line 13.

### check 1 holds(5, 1.414213562373)

Clause 12, line 70:

?rounds = 5, ?x = 1.414213562373

- root(square, 5, 1.414213562373)
- ?x must be a number
- abs(1.414213562373 - sqrt(2)) \< 0.00000000001

### check 2 holds(5, 2.718281828459)

Clause 16, line 74:

?rounds = 5, ?x = 2.718281828459

- root(logarithm, 5, 2.718281828459)
- ?x must be a number
- abs(2.718281828459 - e) \< 0.00000000001

### check 3 holds(3, 3.14159265359)

Clause 20, line 78:

?rounds = 3, ?x = 3.14159265359

- root(sine, 3, 3.14159265359)
- ?x must be a number
- abs(3.14159265359 - pi) \< 0.00000000001

## Derived facts

### question 1(?C, ?D, ?E)

- question 1(sine, 3, 3.14159265359)
- question 1(square, 5, 1.414213562373)
- question 1(logarithm, 5, 2.718281828459)

### root(?C, ?D, ?E)

- root(sine, 3, 3.14159265359)
- root(square, 5, 1.414213562373)
- root(logarithm, 5, 2.718281828459)

### guess(?C, ?D, ?E)

- guess(square, 1, 1.5e0)
- guess(logarithm, 1, 2.613705638880109e0)
- guess(sine, 1, 3.142546543074278e0)
- guess(square, 2, 1.4166666666666667e0)
- guess(logarithm, 2, 2.7162439263557903e0)
- guess(sine, 2, 3.141592653300477e0)
- guess(square, 3, 1.4142156862745099e0)
- guess(logarithm, 3, 2.718281064358138e0)
- guess(sine, 3, 3.141592653589793e0)
- guess(square, 4, 1.4142135623746899e0)
- guess(logarithm, 4, 2.7182818284589376e0)
- guess(square, 5, 1.4142135623730951e0)
- guess(logarithm, 5, 2.7182818284590455e0)

### check 1 holds(?C, ?D)

- check 1 holds(5, 1.414213562373)

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(5, 2.718281828459)

### check 2 fails(?C, ?D)

No answers.

### check 3 holds(?C, ?D)

- check 3 holds(3, 3.14159265359)

### check 3 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(sine, 3, 3.14159265359)
- question 1(square, 5, 1.414213562373)
- question 1(logarithm, 5, 2.718281828459)

### root(?D, ?E, ?F)

- root(sine, 3, 3.14159265359)
- root(square, 5, 1.414213562373)
- root(logarithm, 5, 2.718281828459)

### guess(?G, ?H, ?I)

- guess(square, 1, 1.5e0)
- guess(logarithm, 1, 2.613705638880109e0)
- guess(sine, 1, 3.142546543074278e0)
- guess(square, 2, 1.4166666666666667e0)
- guess(logarithm, 2, 2.7162439263557903e0)
- guess(sine, 2, 3.141592653300477e0)
- guess(square, 3, 1.4142156862745099e0)
- guess(logarithm, 3, 2.718281064358138e0)
- guess(sine, 3, 3.141592653589793e0)
- guess(square, 4, 1.4142135623746899e0)
- guess(logarithm, 4, 2.7182818284589376e0)
- guess(square, 5, 1.4142135623730951e0)
- guess(logarithm, 5, 2.7182818284590455e0)
- guess(square, 0, 1)
- guess(logarithm, 0, 2)
- guess(sine, 0, 3)

### guess(square, ?J, ?K)

- guess(square, 1, 1.5e0)
- guess(square, 2, 1.4166666666666667e0)
- guess(square, 3, 1.4142156862745099e0)
- guess(square, 4, 1.4142135623746899e0)
- guess(square, 5, 1.4142135623730951e0)
- guess(square, 0, 1)

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:ordered(4)

Yes.

### md:number(4)

Yes.

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:ordered(0)

Yes.

### md:number(0)

Yes.

### md:max(\[0, 1, 2, 3, 4, 5\], ?L)

- md:max(\[0, 1, 2, 3, 4, 5\], 5)

### md:compare(eq, 1, 5)

No.

### md:order(1, 5, ?M)

- md:order(1, 5, "\<")

### md:srl\_compare(1, 5, ?N)

- md:srl\_compare(1, 5, "\<")

### guess(logarithm, ?J, ?K)

- guess(logarithm, 1, 2.613705638880109e0)
- guess(logarithm, 2, 2.7162439263557903e0)
- guess(logarithm, 3, 2.718281064358138e0)
- guess(logarithm, 4, 2.7182818284589376e0)
- guess(logarithm, 5, 2.7182818284590455e0)
- guess(logarithm, 0, 2)

### guess(sine, ?J, ?K)

- guess(sine, 1, 3.142546543074278e0)
- guess(sine, 2, 3.141592653300477e0)
- guess(sine, 3, 3.141592653589793e0)
- guess(sine, 0, 3)

### md:max(\[0, 1, 2, 3\], ?L)

- md:max(\[0, 1, 2, 3\], 3)

### md:compare(eq, 1, 3)

No.

### md:order(1, 3, ?O)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?P)

- md:srl\_compare(1, 3, "\<")

### md:compare(eq, 2, 5)

No.

### md:order(2, 5, ?Q)

- md:order(2, 5, "\<")

### md:srl\_compare(2, 5, ?R)

- md:srl\_compare(2, 5, "\<")

### md:compare(eq, 2, 3)

No.

### md:order(2, 3, ?S)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?T)

- md:srl\_compare(2, 3, "\<")

### md:compare(eq, 3, 5)

No.

### md:order(3, 5, ?U)

- md:order(3, 5, "\<")

### md:srl\_compare(3, 5, ?V)

- md:srl\_compare(3, 5, "\<")

### md:compare(eq, 3, 3)

Yes.

### md:order(3, 3, ?W)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?X)

- md:srl\_compare(3, 3, "=")

### md:number(3.141592653589793e0)

Yes.

### md:is(?Y, `div(struct('md:native', round(mul(1000000000000, 3.141592653589793)), [3.141592653589793]), 1000000000000)`)

- md:is(3.14159265359, `div(struct('md:native', round(mul(1000000000000, 3.141592653589793)), [3.141592653589793]), 1000000000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000000000, 3.141592653589793)), [3.141592653589793]), 1000000000000)`, ?Z)

- md:eval(`div(struct('md:native', round(mul(1000000000000, 3.141592653589793)), [3.141592653589793]), 1000000000000)`, 3.14159265359)

### md:eval\_args(\[md:native(`round(mul(1000000000000, 3.141592653589793))`, \[3.141592653589793e0\]), 1000000000000\], ?A1)

- md:eval\_args(\[md:native(`round(mul(1000000000000, 3.141592653589793))`, \[3.141592653589793e0\]), 1000000000000\], \[3141592653590, 1000000000000\])

### md:eval(md:native(`round(mul(1000000000000, 3.141592653589793))`, \[3.141592653589793e0\]), ?B1)

- md:eval(md:native(`round(mul(1000000000000, 3.141592653589793))`, \[3.141592653589793e0\]), 3141592653590)

### md:all\_native(\[3.141592653589793e0\])

Yes.

### md:apply(div, \[3141592653590, 1000000000000\], ?C1)

- md:apply(div, \[3141592653590, 1000000000000\], 3.14159265359)

### md:calculate(div, \[3141592653590, 1000000000000\], ?D1)

- md:calculate(div, \[3141592653590, 1000000000000\], 3.14159265359)

### md:srl\_calculate(div, `decimal(3141592653590, 0)`, `decimal(1000000000000, 0)`, `decimal(E1, F1)`)

- md:srl\_calculate(div, `decimal(3141592653590, 0)`, `decimal(1000000000000, 0)`, 3.14159265359)

### md:srl\_decimal\_places(100000000000, 314159265359, ?G1)

- md:srl\_decimal\_places(100000000000, 314159265359, 11)

### md:srl\_decimal\_factors(100000000000, 2, 0, ?H1, ?I1)

- md:srl\_decimal\_factors(100000000000, 2, 0, 48828125, 11)

### md:srl\_decimal\_factors\_(100000000000, 2, 0, ?J1, ?K1)

- md:srl\_decimal\_factors\_(100000000000, 2, 0, 48828125, 11)

### md:srl\_decimal\_factors\_(50000000000, 2, 1, ?L1, ?M1)

- md:srl\_decimal\_factors\_(50000000000, 2, 1, 48828125, 11)

### md:srl\_decimal\_factors\_(25000000000, 2, 2, ?N1, ?O1)

- md:srl\_decimal\_factors\_(25000000000, 2, 2, 48828125, 11)

### md:srl\_decimal\_factors\_(12500000000, 2, 3, ?P1, ?Q1)

- md:srl\_decimal\_factors\_(12500000000, 2, 3, 48828125, 11)

### md:srl\_decimal\_factors\_(6250000000, 2, 4, ?R1, ?S1)

- md:srl\_decimal\_factors\_(6250000000, 2, 4, 48828125, 11)

### md:srl\_decimal\_factors\_(3125000000, 2, 5, ?T1, ?U1)

- md:srl\_decimal\_factors\_(3125000000, 2, 5, 48828125, 11)

### md:srl\_decimal\_factors\_(1562500000, 2, 6, ?V1, ?W1)

- md:srl\_decimal\_factors\_(1562500000, 2, 6, 48828125, 11)

### md:srl\_decimal\_factors\_(781250000, 2, 7, ?X1, ?Y1)

- md:srl\_decimal\_factors\_(781250000, 2, 7, 48828125, 11)

### md:srl\_decimal\_factors\_(390625000, 2, 8, ?Z1, ?A2)

- md:srl\_decimal\_factors\_(390625000, 2, 8, 48828125, 11)

### md:srl\_decimal\_factors\_(195312500, 2, 9, ?B2, ?C2)

- md:srl\_decimal\_factors\_(195312500, 2, 9, 48828125, 11)

### md:srl\_decimal\_factors\_(97656250, 2, 10, ?D2, ?E2)

- md:srl\_decimal\_factors\_(97656250, 2, 10, 48828125, 11)

### md:srl\_decimal\_factors\_(48828125, 2, 11, ?F2, ?G2)

- md:srl\_decimal\_factors\_(48828125, 2, 11, 48828125, 11)

### md:srl\_decimal\_factors(48828125, 5, 0, ?H2, ?I2)

- md:srl\_decimal\_factors(48828125, 5, 0, 1, 11)

### md:srl\_decimal\_factors\_(48828125, 5, 0, ?J2, ?K2)

- md:srl\_decimal\_factors\_(48828125, 5, 0, 1, 11)

### md:srl\_decimal\_factors\_(9765625, 5, 1, ?L2, ?M2)

- md:srl\_decimal\_factors\_(9765625, 5, 1, 1, 11)

### md:srl\_decimal\_factors\_(1953125, 5, 2, ?N2, ?O2)

- md:srl\_decimal\_factors\_(1953125, 5, 2, 1, 11)

### md:srl\_decimal\_factors\_(390625, 5, 3, ?P2, ?Q2)

- md:srl\_decimal\_factors\_(390625, 5, 3, 1, 11)

### md:srl\_decimal\_factors\_(78125, 5, 4, ?R2, ?S2)

- md:srl\_decimal\_factors\_(78125, 5, 4, 1, 11)

### md:srl\_decimal\_factors\_(15625, 5, 5, ?T2, ?U2)

- md:srl\_decimal\_factors\_(15625, 5, 5, 1, 11)

### md:srl\_decimal\_factors\_(3125, 5, 6, ?V2, ?W2)

- md:srl\_decimal\_factors\_(3125, 5, 6, 1, 11)

### md:srl\_decimal\_factors\_(625, 5, 7, ?X2, ?Y2)

- md:srl\_decimal\_factors\_(625, 5, 7, 1, 11)

### md:srl\_decimal\_factors\_(125, 5, 8, ?Z2, ?A3)

- md:srl\_decimal\_factors\_(125, 5, 8, 1, 11)

### md:srl\_decimal\_factors\_(25, 5, 9, ?B3, ?C3)

- md:srl\_decimal\_factors\_(25, 5, 9, 1, 11)

### md:srl\_decimal\_factors\_(5, 5, 10, ?D3, ?E3)

- md:srl\_decimal\_factors\_(5, 5, 10, 1, 11)

### md:srl\_decimal\_factors\_(1, 5, 11, ?F3, ?G3)

- md:srl\_decimal\_factors\_(1, 5, 11, 1, 11)

### md:srl\_decimal\_precision(1, 314159265359, 100000000000, 11, 11, ?H3)

- md:srl\_decimal\_precision(1, 314159265359, 100000000000, 11, 11, 11)

### md:srl\_decimal\_round(314159265359, 0, 100000000000, ?I3)

- md:srl\_decimal\_round(314159265359, 0, 100000000000, 314159265359)

### md:srl\_decimal\_round\_(-100000000000, 314159265359, ?J3)

- md:srl\_decimal\_round\_(-100000000000, 314159265359, 314159265359)

### md:srl\_decimal\_quotient\_sign(3141592653590, 1000000000000, 314159265359, ?K3)

- md:srl\_decimal\_quotient\_sign(3141592653590, 1000000000000, 314159265359, 314159265359)

### md:srl\_float\_operand(`decimal(3141592653590, 0)`)

No.

### md:shortest(314159265359, 11, ?L3)

- md:shortest(314159265359, 11, 3.14159265359)

### md:compare(eq, 4, 5)

No.

### md:order(4, 5, ?M3)

- md:order(4, 5, "\<")

### md:srl\_compare(4, 5, ?N3)

- md:srl\_compare(4, 5, "\<")

### md:compare(eq, 5, 5)

Yes.

### md:order(5, 5, ?O3)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?P3)

- md:srl\_compare(5, 5, "=")

### md:number(1.4142135623730951e0)

Yes.

### md:is(?Y, `div(struct('md:native', round(mul(1000000000000, 1.4142135623730951)), [1.4142135623730951]), 1000000000000)`)

- md:is(1.414213562373, `div(struct('md:native', round(mul(1000000000000, 1.4142135623730951)), [1.4142135623730951]), 1000000000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000000000, 1.4142135623730951)), [1.4142135623730951]), 1000000000000)`, ?Q3)

- md:eval(`div(struct('md:native', round(mul(1000000000000, 1.4142135623730951)), [1.4142135623730951]), 1000000000000)`, 1.414213562373)

### md:eval\_args(\[md:native(`round(mul(1000000000000, 1.4142135623730951))`, \[1.4142135623730951e0\]), 1000000000000\], ?R3)

- md:eval\_args(\[md:native(`round(mul(1000000000000, 1.4142135623730951))`, \[1.4142135623730951e0\]), 1000000000000\], \[1414213562373, 1000000000000\])

### md:eval(md:native(`round(mul(1000000000000, 1.4142135623730951))`, \[1.4142135623730951e0\]), ?S3)

- md:eval(md:native(`round(mul(1000000000000, 1.4142135623730951))`, \[1.4142135623730951e0\]), 1414213562373)

### md:all\_native(\[1.4142135623730951e0\])

Yes.

### md:apply(div, \[1414213562373, 1000000000000\], ?T3)

- md:apply(div, \[1414213562373, 1000000000000\], 1.414213562373)

### md:calculate(div, \[1414213562373, 1000000000000\], ?U3)

- md:calculate(div, \[1414213562373, 1000000000000\], 1.414213562373)

### md:srl\_calculate(div, `decimal(1414213562373, 0)`, `decimal(1000000000000, 0)`, `decimal(V3, W3)`)

- md:srl\_calculate(div, `decimal(1414213562373, 0)`, `decimal(1000000000000, 0)`, 1.414213562373)

### md:srl\_decimal\_places(1000000000000, 1414213562373, ?X3)

- md:srl\_decimal\_places(1000000000000, 1414213562373, 12)

### md:srl\_decimal\_factors(1000000000000, 2, 0, ?Y3, ?Z3)

- md:srl\_decimal\_factors(1000000000000, 2, 0, 244140625, 12)

### md:srl\_decimal\_factors\_(1000000000000, 2, 0, ?A4, ?B4)

- md:srl\_decimal\_factors\_(1000000000000, 2, 0, 244140625, 12)

### md:srl\_decimal\_factors\_(500000000000, 2, 1, ?C4, ?D4)

- md:srl\_decimal\_factors\_(500000000000, 2, 1, 244140625, 12)

### md:srl\_decimal\_factors\_(250000000000, 2, 2, ?E4, ?F4)

- md:srl\_decimal\_factors\_(250000000000, 2, 2, 244140625, 12)

### md:srl\_decimal\_factors\_(125000000000, 2, 3, ?G4, ?H4)

- md:srl\_decimal\_factors\_(125000000000, 2, 3, 244140625, 12)

### md:srl\_decimal\_factors\_(62500000000, 2, 4, ?I4, ?J4)

- md:srl\_decimal\_factors\_(62500000000, 2, 4, 244140625, 12)

### md:srl\_decimal\_factors\_(31250000000, 2, 5, ?K4, ?L4)

- md:srl\_decimal\_factors\_(31250000000, 2, 5, 244140625, 12)

### md:srl\_decimal\_factors\_(15625000000, 2, 6, ?M4, ?N4)

- md:srl\_decimal\_factors\_(15625000000, 2, 6, 244140625, 12)

### md:srl\_decimal\_factors\_(7812500000, 2, 7, ?O4, ?P4)

- md:srl\_decimal\_factors\_(7812500000, 2, 7, 244140625, 12)

### md:srl\_decimal\_factors\_(3906250000, 2, 8, ?Q4, ?R4)

- md:srl\_decimal\_factors\_(3906250000, 2, 8, 244140625, 12)

### md:srl\_decimal\_factors\_(1953125000, 2, 9, ?S4, ?T4)

- md:srl\_decimal\_factors\_(1953125000, 2, 9, 244140625, 12)

### md:srl\_decimal\_factors\_(976562500, 2, 10, ?U4, ?V4)

- md:srl\_decimal\_factors\_(976562500, 2, 10, 244140625, 12)

### md:srl\_decimal\_factors\_(488281250, 2, 11, ?W4, ?X4)

- md:srl\_decimal\_factors\_(488281250, 2, 11, 244140625, 12)

### md:srl\_decimal\_factors\_(244140625, 2, 12, ?Y4, ?Z4)

- md:srl\_decimal\_factors\_(244140625, 2, 12, 244140625, 12)

### md:srl\_decimal\_factors(244140625, 5, 0, ?A5, ?B5)

- md:srl\_decimal\_factors(244140625, 5, 0, 1, 12)

### md:srl\_decimal\_factors\_(244140625, 5, 0, ?C5, ?D5)

- md:srl\_decimal\_factors\_(244140625, 5, 0, 1, 12)

### md:srl\_decimal\_factors\_(48828125, 5, 1, ?E5, ?F5)

- md:srl\_decimal\_factors\_(48828125, 5, 1, 1, 12)

### md:srl\_decimal\_factors\_(9765625, 5, 2, ?G5, ?H5)

- md:srl\_decimal\_factors\_(9765625, 5, 2, 1, 12)

### md:srl\_decimal\_factors\_(1953125, 5, 3, ?I5, ?J5)

- md:srl\_decimal\_factors\_(1953125, 5, 3, 1, 12)

### md:srl\_decimal\_factors\_(390625, 5, 4, ?K5, ?L5)

- md:srl\_decimal\_factors\_(390625, 5, 4, 1, 12)

### md:srl\_decimal\_factors\_(78125, 5, 5, ?M5, ?N5)

- md:srl\_decimal\_factors\_(78125, 5, 5, 1, 12)

### md:srl\_decimal\_factors\_(15625, 5, 6, ?O5, ?P5)

- md:srl\_decimal\_factors\_(15625, 5, 6, 1, 12)

### md:srl\_decimal\_factors\_(3125, 5, 7, ?Q5, ?R5)

- md:srl\_decimal\_factors\_(3125, 5, 7, 1, 12)

### md:srl\_decimal\_factors\_(625, 5, 8, ?S5, ?T5)

- md:srl\_decimal\_factors\_(625, 5, 8, 1, 12)

### md:srl\_decimal\_factors\_(125, 5, 9, ?U5, ?V5)

- md:srl\_decimal\_factors\_(125, 5, 9, 1, 12)

### md:srl\_decimal\_factors\_(25, 5, 10, ?W5, ?X5)

- md:srl\_decimal\_factors\_(25, 5, 10, 1, 12)

### md:srl\_decimal\_factors\_(5, 5, 11, ?Y5, ?Z5)

- md:srl\_decimal\_factors\_(5, 5, 11, 1, 12)

### md:srl\_decimal\_factors\_(1, 5, 12, ?A6, ?B6)

- md:srl\_decimal\_factors\_(1, 5, 12, 1, 12)

### md:srl\_decimal\_precision(1, 1414213562373, 1000000000000, 12, 12, ?C6)

- md:srl\_decimal\_precision(1, 1414213562373, 1000000000000, 12, 12, 12)

### md:srl\_decimal\_round(1414213562373, 0, 1000000000000, ?D6)

- md:srl\_decimal\_round(1414213562373, 0, 1000000000000, 1414213562373)

### md:srl\_decimal\_round\_(-1000000000000, 1414213562373, ?E6)

- md:srl\_decimal\_round\_(-1000000000000, 1414213562373, 1414213562373)

### md:srl\_decimal\_quotient\_sign(1414213562373, 1000000000000, 1414213562373, ?F6)

- md:srl\_decimal\_quotient\_sign(1414213562373, 1000000000000, 1414213562373, 1414213562373)

### md:srl\_float\_operand(`decimal(1414213562373, 0)`)

No.

### md:shortest(1414213562373, 12, ?G6)

- md:shortest(1414213562373, 12, 1.414213562373)

### md:number(2.7182818284590455e0)

Yes.

### md:is(?Y, `div(struct('md:native', round(mul(1000000000000, 2.7182818284590455)), [2.7182818284590455]), 1000000000000)`)

- md:is(2.718281828459, `div(struct('md:native', round(mul(1000000000000, 2.7182818284590455)), [2.7182818284590455]), 1000000000000)`)

### md:eval(`div(struct('md:native', round(mul(1000000000000, 2.7182818284590455)), [2.7182818284590455]), 1000000000000)`, ?H6)

- md:eval(`div(struct('md:native', round(mul(1000000000000, 2.7182818284590455)), [2.7182818284590455]), 1000000000000)`, 2.718281828459)

### md:eval\_args(\[md:native(`round(mul(1000000000000, 2.7182818284590455))`, \[2.7182818284590455e0\]), 1000000000000\], ?I6)

- md:eval\_args(\[md:native(`round(mul(1000000000000, 2.7182818284590455))`, \[2.7182818284590455e0\]), 1000000000000\], \[2718281828459, 1000000000000\])

### md:eval(md:native(`round(mul(1000000000000, 2.7182818284590455))`, \[2.7182818284590455e0\]), ?J6)

- md:eval(md:native(`round(mul(1000000000000, 2.7182818284590455))`, \[2.7182818284590455e0\]), 2718281828459)

### md:all\_native(\[2.7182818284590455e0\])

Yes.

### md:apply(div, \[2718281828459, 1000000000000\], ?K6)

- md:apply(div, \[2718281828459, 1000000000000\], 2.718281828459)

### md:calculate(div, \[2718281828459, 1000000000000\], ?L6)

- md:calculate(div, \[2718281828459, 1000000000000\], 2.718281828459)

### md:srl\_calculate(div, `decimal(2718281828459, 0)`, `decimal(1000000000000, 0)`, `decimal(M6, N6)`)

- md:srl\_calculate(div, `decimal(2718281828459, 0)`, `decimal(1000000000000, 0)`, 2.718281828459)

### md:srl\_decimal\_places(1000000000000, 2718281828459, ?O6)

- md:srl\_decimal\_places(1000000000000, 2718281828459, 12)

### md:srl\_decimal\_precision(1, 2718281828459, 1000000000000, 12, 12, ?P6)

- md:srl\_decimal\_precision(1, 2718281828459, 1000000000000, 12, 12, 12)

### md:srl\_decimal\_round(2718281828459, 0, 1000000000000, ?Q6)

- md:srl\_decimal\_round(2718281828459, 0, 1000000000000, 2718281828459)

### md:srl\_decimal\_round\_(-1000000000000, 2718281828459, ?R6)

- md:srl\_decimal\_round\_(-1000000000000, 2718281828459, 2718281828459)

### md:srl\_decimal\_quotient\_sign(2718281828459, 1000000000000, 2718281828459, ?S6)

- md:srl\_decimal\_quotient\_sign(2718281828459, 1000000000000, 2718281828459, 2718281828459)

### md:srl\_float\_operand(`decimal(2718281828459, 0)`)

No.

### md:shortest(2718281828459, 12, ?T6)

- md:shortest(2718281828459, 12, 2.718281828459)

### md:compare(eq, 0, 5)

No.

### md:order(0, 5, ?U6)

- md:order(0, 5, "\<")

### md:srl\_compare(0, 5, ?V6)

- md:srl\_compare(0, 5, "\<")

### md:compare(eq, 0, 3)

No.

### md:order(0, 3, ?W6)

- md:order(0, 3, "\<")

### md:srl\_compare(0, 3, ?X6)

- md:srl\_compare(0, 3, "\<")

### md:furthest(max, \[1, 2, 3\], 0, ?Y6)

- md:furthest(max, \[1, 2, 3\], 0, 3)

### md:run(max, \[1, 2, 3\], ?Z6, ?A7)

No answers.

### md:further(max, 1, 0, ?B7)

- md:further(max, 1, 0, 1)

### md:apply(max, \[1, 0\], ?C7)

- md:apply(max, \[1, 0\], 1)

### md:calculate(max, \[1, 0\], ?D7)

- md:calculate(max, \[1, 0\], 1)

### md:order(1, 0, ?E7)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?F7)

- md:srl\_compare(1, 0, "\>")

### md:furthest(max, \[2, 3\], 1, ?G7)

- md:furthest(max, \[2, 3\], 1, 3)

### md:run(max, \[2, 3\], ?H7, ?I7)

No answers.

### md:further(max, 2, 1, ?J7)

- md:further(max, 2, 1, 2)

### md:apply(max, \[2, 1\], ?K7)

- md:apply(max, \[2, 1\], 2)

### md:calculate(max, \[2, 1\], ?L7)

- md:calculate(max, \[2, 1\], 2)

### md:order(2, 1, ?M7)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?N7)

- md:srl\_compare(2, 1, "\>")

### md:furthest(max, \[3\], 2, ?O7)

- md:furthest(max, \[3\], 2, 3)

### md:run(max, \[3\], ?P7, ?Q7)

No answers.

### md:further(max, 3, 2, ?R7)

- md:further(max, 3, 2, 3)

### md:apply(max, \[3, 2\], ?S7)

- md:apply(max, \[3, 2\], 3)

### md:calculate(max, \[3, 2\], ?T7)

- md:calculate(max, \[3, 2\], 3)

### md:order(3, 2, ?U7)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?V7)

- md:srl\_compare(3, 2, "\>")

### md:furthest(max, "\[\]", 3, ?W7)

- md:furthest(max, "\[\]", 3, 3)

### md:furthest(max, \[1, 2, 3, 4, 5\], 0, ?X7)

- md:furthest(max, \[1, 2, 3, 4, 5\], 0, 5)

### md:run(max, \[1, 2, 3, 4, 5\], ?Y7, ?Z7)

No answers.

### md:furthest(max, \[2, 3, 4, 5\], 1, ?A8)

- md:furthest(max, \[2, 3, 4, 5\], 1, 5)

### md:run(max, \[2, 3, 4, 5\], ?B8, ?C8)

No answers.

### md:furthest(max, \[3, 4, 5\], 2, ?D8)

- md:furthest(max, \[3, 4, 5\], 2, 5)

### md:run(max, \[3, 4, 5\], ?E8, ?F8)

No answers.

### md:furthest(max, \[4, 5\], 3, ?G8)

- md:furthest(max, \[4, 5\], 3, 5)

### md:run(max, \[4, 5\], ?H8, ?I8)

No answers.

### md:further(max, 4, 3, ?J8)

- md:further(max, 4, 3, 4)

### md:apply(max, \[4, 3\], ?K8)

- md:apply(max, \[4, 3\], 4)

### md:calculate(max, \[4, 3\], ?L8)

- md:calculate(max, \[4, 3\], 4)

### md:order(4, 3, ?M8)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?N8)

- md:srl\_compare(4, 3, "\>")

### md:furthest(max, \[5\], 4, ?O8)

- md:furthest(max, \[5\], 4, 5)

### md:run(max, \[5\], ?P8, ?Q8)

No answers.

### md:further(max, 5, 4, ?R8)

- md:further(max, 5, 4, 5)

### md:apply(max, \[5, 4\], ?S8)

- md:apply(max, \[5, 4\], 5)

### md:calculate(max, \[5, 4\], ?T8)

- md:calculate(max, \[5, 4\], 5)

### md:order(5, 4, ?U8)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?V8)

- md:srl\_compare(5, 4, "\>")

### md:furthest(max, "\[\]", 5, ?W8)

- md:furthest(max, "\[\]", 5, 5)

### md:number(1.5e0)

Yes.

### md:is(?X8, md:native(`sub(pow(1.5, 2), 2)`, \[1.5e0\]))

- md:is(0.25e0, md:native(`sub(pow(1.5, 2), 2)`, \[1.5e0\]))

### md:eval(md:native(`sub(pow(1.5, 2), 2)`, \[1.5e0\]), ?Y8)

- md:eval(md:native(`sub(pow(1.5, 2), 2)`, \[1.5e0\]), 0.25e0)

### md:all\_native(\[1.5e0\])

Yes.

### md:number(0.00000000000001)

Yes.

### md:compare(ge, md:native(`abs(0.25)`, \[0.25e0\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(0.25)`, \[0.25e0\]), ?Z8)

- md:eval(md:native(`abs(0.25)`, \[0.25e0\]), 0.25e0)

### md:all\_native(\[0.25e0\])

Yes.

### md:order(0.25e0, 0.00000000000001, ?A9)

- md:order(0.25e0, 0.00000000000001, "\>")

### md:floats(\[0.25e0, 0.00000000000001\], \[?B9, ?C9\])

- md:floats(\[0.25e0, 0.00000000000001\], \[0.25e0, 1e-14\])

### md:floats(\[0.00000000000001\], \[?D9\])

- md:floats(\[0.00000000000001\], \[1e-14\])

### md:float(0.00000000000001, ?E9)

- md:float(0.00000000000001, 1e-14)

### md:srl\_float\_value(0.00000000000001, ?F9)

- md:srl\_float\_value(0.00000000000001, 1e-14)

### md:srl\_float\_operand(0.00000000000001)

No.

### md:srl\_decimal\_lexical(0.00000000000001, ?G9)

- md:srl\_decimal\_lexical(0.00000000000001, "0.00000000000001")

### md:srl\_decimal\_normal(0.00000000000001, `decimal(H9, I9)`)

- md:srl\_decimal\_normal(0.00000000000001, 0.00000000000001)

### md:srl\_decimal\_normal\_(1, 14, ?J9, ?K9)

- md:srl\_decimal\_normal\_(1, 14, 1, 14)

### md:srl\_point("1", 1, -13, ?L9)

- md:srl\_point("1", 1, -13, "0.00000000000001")

### md:srl\_zeros(13, ?M9)

- md:srl\_zeros(13, "0000000000000")

### md:srl\_zeros(12, ?N9)

- md:srl\_zeros(12, "000000000000")

### md:srl\_zeros(11, ?O9)

- md:srl\_zeros(11, "00000000000")

### md:srl\_zeros(10, ?P9)

- md:srl\_zeros(10, "0000000000")

### md:srl\_zeros(9, ?Q9)

- md:srl\_zeros(9, "000000000")

### md:srl\_zeros(8, ?R9)

- md:srl\_zeros(8, "00000000")

### md:srl\_zeros(7, ?S9)

- md:srl\_zeros(7, "0000000")

### md:srl\_zeros(6, ?T9)

- md:srl\_zeros(6, "000000")

### md:srl\_zeros(5, ?U9)

- md:srl\_zeros(5, "00000")

### md:srl\_zeros(4, ?V9)

- md:srl\_zeros(4, "0000")

### md:srl\_zeros(3, ?W9)

- md:srl\_zeros(3, "000")

### md:srl\_zeros(2, ?X9)

- md:srl\_zeros(2, "00")

### md:srl\_zeros(1, ?Y9)

- md:srl\_zeros(1, "0")

### md:srl\_zeros(0, ?Z9)

- md:srl\_zeros(0, "")

### md:srl\_decimal\_prefix(1, ?A10)

- md:srl\_decimal\_prefix(1, "")

### md:floats("\[\]", "\[\]")

Yes.

### md:srl\_compare(0.25e0, 1e-14, ?B10)

- md:srl\_compare(0.25e0, 1e-14, "\>")

### md:is(?C10, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?D10)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:ordered(20)

Yes.

### md:number(20)

Yes.

### md:compare(le, 2, 20)

Yes.

### md:order(2, 20, ?E10)

- md:order(2, 20, "\<")

### md:srl\_compare(2, 20, ?F10)

- md:srl\_compare(2, 20, "\<")

### md:is(?G10, `sub(1.5, div(0.25, struct('md:native', mul(2.0, 1.5), [1.5])))`)

- md:is(1.4166666666666667e0, `sub(1.5, div(0.25, struct('md:native', mul(2.0, 1.5), [1.5])))`)

### md:eval(`sub(1.5, div(0.25, struct('md:native', mul(2.0, 1.5), [1.5])))`, ?H10)

- md:eval(`sub(1.5, div(0.25, struct('md:native', mul(2.0, 1.5), [1.5])))`, 1.4166666666666667e0)

### md:eval\_args(\[1.5e0, `div(0.25, struct('md:native', mul(2.0, 1.5), [1.5]))`\], ?I10)

- md:eval\_args(\[1.5e0, `div(0.25, struct('md:native', mul(2.0, 1.5), [1.5]))`\], \[1.5e0, 0.08333333333333333e0\])

### md:eval(`div(0.25, struct('md:native', mul(2.0, 1.5), [1.5]))`, ?J10)

- md:eval(`div(0.25, struct('md:native', mul(2.0, 1.5), [1.5]))`, 0.08333333333333333e0)

### md:eval\_args(\[0.25e0, md:native(`mul(2.0, 1.5)`, \[1.5e0\])\], ?K10)

- md:eval\_args(\[0.25e0, md:native(`mul(2.0, 1.5)`, \[1.5e0\])\], \[0.25e0, 3.0e0\])

### md:eval(md:native(`mul(2.0, 1.5)`, \[1.5e0\]), ?L10)

- md:eval(md:native(`mul(2.0, 1.5)`, \[1.5e0\]), 3.0e0)

### md:apply(div, \[0.25e0, 3.0e0\], ?M10)

- md:apply(div, \[0.25e0, 3.0e0\], 0.08333333333333333e0)

### md:floats(\[0.25e0, 3.0e0\], \[?N10, ?O10\])

- md:floats(\[0.25e0, 3.0e0\], \[0.25e0, 3.0e0\])

### md:floats(\[3.0e0\], \[?P10\])

- md:floats(\[3.0e0\], \[3.0e0\])

### md:apply(sub, \[1.5e0, 0.08333333333333333e0\], ?Q10)

- md:apply(sub, \[1.5e0, 0.08333333333333333e0\], 1.4166666666666667e0)

### md:floats(\[1.5e0, 0.08333333333333333e0\], \[?R10, ?S10\])

- md:floats(\[1.5e0, 0.08333333333333333e0\], \[1.5e0, 0.08333333333333333e0\])

### md:floats(\[0.08333333333333333e0\], \[?T10\])

- md:floats(\[0.08333333333333333e0\], \[0.08333333333333333e0\])

### md:number(1.4166666666666667e0)

Yes.

### md:is(?X8, md:native(`sub(pow(1.4166666666666667, 2), 2)`, \[1.4166666666666667e0\]))

- md:is(0.006944444444444642e0, md:native(`sub(pow(1.4166666666666667, 2), 2)`, \[1.4166666666666667e0\]))

### md:eval(md:native(`sub(pow(1.4166666666666667, 2), 2)`, \[1.4166666666666667e0\]), ?U10)

- md:eval(md:native(`sub(pow(1.4166666666666667, 2), 2)`, \[1.4166666666666667e0\]), 0.006944444444444642e0)

### md:all\_native(\[1.4166666666666667e0\])

Yes.

### md:compare(ge, md:native(`abs(0.006944444444444642)`, \[0.006944444444444642e0\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(0.006944444444444642)`, \[0.006944444444444642e0\]), ?V10)

- md:eval(md:native(`abs(0.006944444444444642)`, \[0.006944444444444642e0\]), 0.006944444444444642e0)

### md:all\_native(\[0.006944444444444642e0\])

Yes.

### md:order(0.006944444444444642e0, 0.00000000000001, ?W10)

- md:order(0.006944444444444642e0, 0.00000000000001, "\>")

### md:floats(\[0.006944444444444642e0, 0.00000000000001\], \[?X10, ?Y10\])

- md:floats(\[0.006944444444444642e0, 0.00000000000001\], \[0.006944444444444642e0, 1e-14\])

### md:srl\_compare(0.006944444444444642e0, 1e-14, ?Z10)

- md:srl\_compare(0.006944444444444642e0, 1e-14, "\>")

### md:is(?C10, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?A11)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 20)

Yes.

### md:order(3, 20, ?B11)

- md:order(3, 20, "\<")

### md:srl\_compare(3, 20, ?C11)

- md:srl\_compare(3, 20, "\<")

### md:is(?G10, `sub(1.4166666666666667, div(0.006944444444444642, struct('md:native', mul(2.0, 1.4166666666666667), [1.4166666666666667])))`)

- md:is(1.4142156862745099e0, `sub(1.4166666666666667, div(0.006944444444444642, struct('md:native', mul(2.0, 1.4166666666666667), [1.4166666666666667])))`)

### md:eval(`sub(1.4166666666666667, div(0.006944444444444642, struct('md:native', mul(2.0, 1.4166666666666667), [1.4166666666666667])))`, ?D11)

- md:eval(`sub(1.4166666666666667, div(0.006944444444444642, struct('md:native', mul(2.0, 1.4166666666666667), [1.4166666666666667])))`, 1.4142156862745099e0)

### md:eval\_args(\[1.4166666666666667e0, `div(0.006944444444444642, struct('md:native', mul(2.0, 1.4166666666666667), [1.4166666666666667]))`\], ?E11)

- md:eval\_args(\[1.4166666666666667e0, `div(0.006944444444444642, struct('md:native', mul(2.0, 1.4166666666666667), [1.4166666666666667]))`\], \[1.4166666666666667e0, 0.002450980392156932e0\])

### md:eval(`div(0.006944444444444642, struct('md:native', mul(2.0, 1.4166666666666667), [1.4166666666666667]))`, ?F11)

- md:eval(`div(0.006944444444444642, struct('md:native', mul(2.0, 1.4166666666666667), [1.4166666666666667]))`, 0.002450980392156932e0)

### md:eval\_args(\[0.006944444444444642e0, md:native(`mul(2.0, 1.4166666666666667)`, \[1.4166666666666667e0\])\], ?G11)

- md:eval\_args(\[0.006944444444444642e0, md:native(`mul(2.0, 1.4166666666666667)`, \[1.4166666666666667e0\])\], \[0.006944444444444642e0, 2.8333333333333335e0\])

### md:eval(md:native(`mul(2.0, 1.4166666666666667)`, \[1.4166666666666667e0\]), ?H11)

- md:eval(md:native(`mul(2.0, 1.4166666666666667)`, \[1.4166666666666667e0\]), 2.8333333333333335e0)

### md:apply(div, \[0.006944444444444642e0, 2.8333333333333335e0\], ?I11)

- md:apply(div, \[0.006944444444444642e0, 2.8333333333333335e0\], 0.002450980392156932e0)

### md:floats(\[0.006944444444444642e0, 2.8333333333333335e0\], \[?J11, ?K11\])

- md:floats(\[0.006944444444444642e0, 2.8333333333333335e0\], \[0.006944444444444642e0, 2.8333333333333335e0\])

### md:floats(\[2.8333333333333335e0\], \[?L11\])

- md:floats(\[2.8333333333333335e0\], \[2.8333333333333335e0\])

### md:apply(sub, \[1.4166666666666667e0, 0.002450980392156932e0\], ?M11)

- md:apply(sub, \[1.4166666666666667e0, 0.002450980392156932e0\], 1.4142156862745099e0)

### md:floats(\[1.4166666666666667e0, 0.002450980392156932e0\], \[?N11, ?O11\])

- md:floats(\[1.4166666666666667e0, 0.002450980392156932e0\], \[1.4166666666666667e0, 0.002450980392156932e0\])

### md:floats(\[0.002450980392156932e0\], \[?P11\])

- md:floats(\[0.002450980392156932e0\], \[0.002450980392156932e0\])

### md:number(1.4142156862745099e0)

Yes.

### md:is(?X8, md:native(`sub(pow(1.4142156862745099, 2), 2)`, \[1.4142156862745099e0\]))

- md:is(6.007304882871267e-06, md:native(`sub(pow(1.4142156862745099, 2), 2)`, \[1.4142156862745099e0\]))

### md:eval(md:native(`sub(pow(1.4142156862745099, 2), 2)`, \[1.4142156862745099e0\]), ?Q11)

- md:eval(md:native(`sub(pow(1.4142156862745099, 2), 2)`, \[1.4142156862745099e0\]), 6.007304882871267e-06)

### md:all\_native(\[1.4142156862745099e0\])

Yes.

### md:compare(ge, md:native(`abs(6.007304882871267e-06)`, \[6.007304882871267e-06\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(6.007304882871267e-06)`, \[6.007304882871267e-06\]), ?R11)

- md:eval(md:native(`abs(6.007304882871267e-06)`, \[6.007304882871267e-06\]), 6.007304882871267e-06)

### md:all\_native(\[6.007304882871267e-06\])

Yes.

### md:order(6.007304882871267e-06, 0.00000000000001, ?S11)

- md:order(6.007304882871267e-06, 0.00000000000001, "\>")

### md:floats(\[6.007304882871267e-06, 0.00000000000001\], \[?T11, ?U11\])

- md:floats(\[6.007304882871267e-06, 0.00000000000001\], \[6.007304882871267e-06, 1e-14\])

### md:srl\_compare(6.007304882871267e-06, 1e-14, ?V11)

- md:srl\_compare(6.007304882871267e-06, 1e-14, "\>")

### md:is(?C10, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?W11)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 20)

Yes.

### md:order(4, 20, ?X11)

- md:order(4, 20, "\<")

### md:srl\_compare(4, 20, ?Y11)

- md:srl\_compare(4, 20, "\<")

### md:is(?G10, `sub(1.4142156862745099, div(6.007304882871267e-06, struct('md:native', mul(2.0, 1.4142156862745099), [1.4142156862745099])))`)

- md:is(1.4142135623746899e0, `sub(1.4142156862745099, div(6.007304882871267e-06, struct('md:native', mul(2.0, 1.4142156862745099), [1.4142156862745099])))`)

### md:eval(`sub(1.4142156862745099, div(6.007304882871267e-06, struct('md:native', mul(2.0, 1.4142156862745099), [1.4142156862745099])))`, ?Z11)

- md:eval(`sub(1.4142156862745099, div(6.007304882871267e-06, struct('md:native', mul(2.0, 1.4142156862745099), [1.4142156862745099])))`, 1.4142135623746899e0)

### md:eval\_args(\[1.4142156862745099e0, `div(6.007304882871267e-06, struct('md:native', mul(2.0, 1.4142156862745099), [1.4142156862745099]))`\], ?A12)

- md:eval\_args(\[1.4142156862745099e0, `div(6.007304882871267e-06, struct('md:native', mul(2.0, 1.4142156862745099), [1.4142156862745099]))`\], \[1.4142156862745099e0, 2.123899819940621e-06\])

### md:eval(`div(6.007304882871267e-06, struct('md:native', mul(2.0, 1.4142156862745099), [1.4142156862745099]))`, ?B12)

- md:eval(`div(6.007304882871267e-06, struct('md:native', mul(2.0, 1.4142156862745099), [1.4142156862745099]))`, 2.123899819940621e-06)

### md:eval\_args(\[6.007304882871267e-06, md:native(`mul(2.0, 1.4142156862745099)`, \[1.4142156862745099e0\])\], ?C12)

- md:eval\_args(\[6.007304882871267e-06, md:native(`mul(2.0, 1.4142156862745099)`, \[1.4142156862745099e0\])\], \[6.007304882871267e-06, 2.8284313725490198e0\])

### md:eval(md:native(`mul(2.0, 1.4142156862745099)`, \[1.4142156862745099e0\]), ?D12)

- md:eval(md:native(`mul(2.0, 1.4142156862745099)`, \[1.4142156862745099e0\]), 2.8284313725490198e0)

### md:apply(div, \[6.007304882871267e-06, 2.8284313725490198e0\], ?E12)

- md:apply(div, \[6.007304882871267e-06, 2.8284313725490198e0\], 2.123899819940621e-06)

### md:floats(\[6.007304882871267e-06, 2.8284313725490198e0\], \[?F12, ?G12\])

- md:floats(\[6.007304882871267e-06, 2.8284313725490198e0\], \[6.007304882871267e-06, 2.8284313725490198e0\])

### md:floats(\[2.8284313725490198e0\], \[?H12\])

- md:floats(\[2.8284313725490198e0\], \[2.8284313725490198e0\])

### md:apply(sub, \[1.4142156862745099e0, 2.123899819940621e-06\], ?I12)

- md:apply(sub, \[1.4142156862745099e0, 2.123899819940621e-06\], 1.4142135623746899e0)

### md:floats(\[1.4142156862745099e0, 2.123899819940621e-06\], \[?J12, ?K12\])

- md:floats(\[1.4142156862745099e0, 2.123899819940621e-06\], \[1.4142156862745099e0, 2.123899819940621e-06\])

### md:floats(\[2.123899819940621e-06\], \[?L12\])

- md:floats(\[2.123899819940621e-06\], \[2.123899819940621e-06\])

### md:number(1.4142135623746899e0)

Yes.

### md:is(?X8, md:native(`sub(pow(1.4142135623746899, 2), 2)`, \[1.4142135623746899e0\]))

- md:is(4.510614104447086e-12, md:native(`sub(pow(1.4142135623746899, 2), 2)`, \[1.4142135623746899e0\]))

### md:eval(md:native(`sub(pow(1.4142135623746899, 2), 2)`, \[1.4142135623746899e0\]), ?M12)

- md:eval(md:native(`sub(pow(1.4142135623746899, 2), 2)`, \[1.4142135623746899e0\]), 4.510614104447086e-12)

### md:all\_native(\[1.4142135623746899e0\])

Yes.

### md:compare(ge, md:native(`abs(4.510614104447086e-12)`, \[4.510614104447086e-12\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(4.510614104447086e-12)`, \[4.510614104447086e-12\]), ?N12)

- md:eval(md:native(`abs(4.510614104447086e-12)`, \[4.510614104447086e-12\]), 4.510614104447086e-12)

### md:all\_native(\[4.510614104447086e-12\])

Yes.

### md:order(4.510614104447086e-12, 0.00000000000001, ?O12)

- md:order(4.510614104447086e-12, 0.00000000000001, "\>")

### md:floats(\[4.510614104447086e-12, 0.00000000000001\], \[?P12, ?Q12\])

- md:floats(\[4.510614104447086e-12, 0.00000000000001\], \[4.510614104447086e-12, 1e-14\])

### md:srl\_compare(4.510614104447086e-12, 1e-14, ?R12)

- md:srl\_compare(4.510614104447086e-12, 1e-14, "\>")

### md:is(?C10, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?S12)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 20)

Yes.

### md:order(5, 20, ?T12)

- md:order(5, 20, "\<")

### md:srl\_compare(5, 20, ?U12)

- md:srl\_compare(5, 20, "\<")

### md:is(?G10, `sub(1.4142135623746899, div(4.510614104447086e-12, struct('md:native', mul(2.0, 1.4142135623746899), [1.4142135623746899])))`)

- md:is(1.4142135623730951e0, `sub(1.4142135623746899, div(4.510614104447086e-12, struct('md:native', mul(2.0, 1.4142135623746899), [1.4142135623746899])))`)

### md:eval(`sub(1.4142135623746899, div(4.510614104447086e-12, struct('md:native', mul(2.0, 1.4142135623746899), [1.4142135623746899])))`, ?V12)

- md:eval(`sub(1.4142135623746899, div(4.510614104447086e-12, struct('md:native', mul(2.0, 1.4142135623746899), [1.4142135623746899])))`, 1.4142135623730951e0)

### md:eval\_args(\[1.4142135623746899e0, `div(4.510614104447086e-12, struct('md:native', mul(2.0, 1.4142135623746899), [1.4142135623746899]))`\], ?W12)

- md:eval\_args(\[1.4142135623746899e0, `div(4.510614104447086e-12, struct('md:native', mul(2.0, 1.4142135623746899), [1.4142135623746899]))`\], \[1.4142135623746899e0, 1.5947429102833119e-12\])

### md:eval(`div(4.510614104447086e-12, struct('md:native', mul(2.0, 1.4142135623746899), [1.4142135623746899]))`, ?X12)

- md:eval(`div(4.510614104447086e-12, struct('md:native', mul(2.0, 1.4142135623746899), [1.4142135623746899]))`, 1.5947429102833119e-12)

### md:eval\_args(\[4.510614104447086e-12, md:native(`mul(2.0, 1.4142135623746899)`, \[1.4142135623746899e0\])\], ?Y12)

- md:eval\_args(\[4.510614104447086e-12, md:native(`mul(2.0, 1.4142135623746899)`, \[1.4142135623746899e0\])\], \[4.510614104447086e-12, 2.8284271247493797e0\])

### md:eval(md:native(`mul(2.0, 1.4142135623746899)`, \[1.4142135623746899e0\]), ?Z12)

- md:eval(md:native(`mul(2.0, 1.4142135623746899)`, \[1.4142135623746899e0\]), 2.8284271247493797e0)

### md:apply(div, \[4.510614104447086e-12, 2.8284271247493797e0\], ?A13)

- md:apply(div, \[4.510614104447086e-12, 2.8284271247493797e0\], 1.5947429102833119e-12)

### md:floats(\[4.510614104447086e-12, 2.8284271247493797e0\], \[?B13, ?C13\])

- md:floats(\[4.510614104447086e-12, 2.8284271247493797e0\], \[4.510614104447086e-12, 2.8284271247493797e0\])

### md:floats(\[2.8284271247493797e0\], \[?D13\])

- md:floats(\[2.8284271247493797e0\], \[2.8284271247493797e0\])

### md:apply(sub, \[1.4142135623746899e0, 1.5947429102833119e-12\], ?E13)

- md:apply(sub, \[1.4142135623746899e0, 1.5947429102833119e-12\], 1.4142135623730951e0)

### md:floats(\[1.4142135623746899e0, 1.5947429102833119e-12\], \[?F13, ?G13\])

- md:floats(\[1.4142135623746899e0, 1.5947429102833119e-12\], \[1.4142135623746899e0, 1.5947429102833119e-12\])

### md:floats(\[1.5947429102833119e-12\], \[?H13\])

- md:floats(\[1.5947429102833119e-12\], \[1.5947429102833119e-12\])

### md:is(?X8, md:native(`sub(pow(1.4142135623730951, 2), 2)`, \[1.4142135623730951e0\]))

- md:is(4.440892098500626e-16, md:native(`sub(pow(1.4142135623730951, 2), 2)`, \[1.4142135623730951e0\]))

### md:eval(md:native(`sub(pow(1.4142135623730951, 2), 2)`, \[1.4142135623730951e0\]), ?I13)

- md:eval(md:native(`sub(pow(1.4142135623730951, 2), 2)`, \[1.4142135623730951e0\]), 4.440892098500626e-16)

### md:compare(ge, md:native(`abs(4.440892098500626e-16)`, \[4.440892098500626e-16\]), 0.00000000000001)

No.

### md:eval(md:native(`abs(4.440892098500626e-16)`, \[4.440892098500626e-16\]), ?J13)

- md:eval(md:native(`abs(4.440892098500626e-16)`, \[4.440892098500626e-16\]), 4.440892098500626e-16)

### md:all\_native(\[4.440892098500626e-16\])

Yes.

### md:order(4.440892098500626e-16, 0.00000000000001, ?K13)

- md:order(4.440892098500626e-16, 0.00000000000001, "\<")

### md:floats(\[4.440892098500626e-16, 0.00000000000001\], \[?L13, ?M13\])

- md:floats(\[4.440892098500626e-16, 0.00000000000001\], \[4.440892098500626e-16, 1e-14\])

### md:srl\_compare(4.440892098500626e-16, 1e-14, ?N13)

- md:srl\_compare(4.440892098500626e-16, 1e-14, "\<")

### md:is(?X8, md:native(`sub(pow(1, 2), 2)`, \[1\]))

- md:is(-1, md:native(`sub(pow(1, 2), 2)`, \[1\]))

### md:eval(md:native(`sub(pow(1, 2), 2)`, \[1\]), ?O13)

- md:eval(md:native(`sub(pow(1, 2), 2)`, \[1\]), -1)

### md:compare(ge, md:native(`abs(-1)`, \[-1\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(-1)`, \[-1\]), ?P13)

- md:eval(md:native(`abs(-1)`, \[-1\]), 1)

### md:all\_native(\[-1\])

Yes.

### md:order(1, 0.00000000000001, ?Q13)

- md:order(1, 0.00000000000001, "\>")

### md:srl\_compare(100000000000000, 1, ?R13)

- md:srl\_compare(100000000000000, 1, "\>")

### md:is(?C10, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?S13)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 20)

Yes.

### md:order(1, 20, ?T13)

- md:order(1, 20, "\<")

### md:srl\_compare(1, 20, ?U13)

- md:srl\_compare(1, 20, "\<")

### md:is(?G10, `sub(1, div(-1, struct('md:native', mul(2.0, 1), [1])))`)

- md:is(1.5e0, `sub(1, div(-1, struct('md:native', mul(2.0, 1), [1])))`)

### md:eval(`sub(1, div(-1, struct('md:native', mul(2.0, 1), [1])))`, ?V13)

- md:eval(`sub(1, div(-1, struct('md:native', mul(2.0, 1), [1])))`, 1.5e0)

### md:eval\_args(\[1, `div(-1, struct('md:native', mul(2.0, 1), [1]))`\], ?W13)

- md:eval\_args(\[1, `div(-1, struct('md:native', mul(2.0, 1), [1]))`\], \[1, -0.5e0\])

### md:eval(`div(-1, struct('md:native', mul(2.0, 1), [1]))`, ?X13)

- md:eval(`div(-1, struct('md:native', mul(2.0, 1), [1]))`, -0.5e0)

### md:eval\_args(\[-1, md:native(`mul(2.0, 1)`, \[1\])\], ?Y13)

- md:eval\_args(\[-1, md:native(`mul(2.0, 1)`, \[1\])\], \[-1, 2.0e0\])

### md:eval(md:native(`mul(2.0, 1)`, \[1\]), ?Z13)

- md:eval(md:native(`mul(2.0, 1)`, \[1\]), 2.0e0)

### md:apply(div, \[-1, 2.0e0\], ?A14)

- md:apply(div, \[-1, 2.0e0\], -0.5e0)

### md:floats(\[-1, 2.0e0\], \[?B14, ?C14\])

- md:floats(\[-1, 2.0e0\], \[-1.0e0, 2.0e0\])

### md:float(-1, ?D14)

- md:float(-1, -1.0e0)

### md:floats(\[2.0e0\], \[?E14\])

- md:floats(\[2.0e0\], \[2.0e0\])

### md:apply(sub, \[1, -0.5e0\], ?F14)

- md:apply(sub, \[1, -0.5e0\], 1.5e0)

### md:floats(\[1, -0.5e0\], \[?G14, ?H14\])

- md:floats(\[1, -0.5e0\], \[1.0e0, -0.5e0\])

### md:float(1, ?I14)

- md:float(1, 1.0e0)

### md:floats(\[-0.5e0\], \[?J14\])

- md:floats(\[-0.5e0\], \[-0.5e0\])

### md:number(2.613705638880109e0)

Yes.

### md:is(?K14, `sub(log(2.613705638880109), 1)`)

- md:is(-0.039231000595620125e0, `sub(log(2.613705638880109), 1)`)

### md:eval(`sub(log(2.613705638880109), 1)`, ?L14)

- md:eval(`sub(log(2.613705638880109), 1)`, -0.039231000595620125e0)

### md:eval\_args(\[`log(2.613705638880109)`, 1\], ?M14)

- md:eval\_args(\[`log(2.613705638880109)`, 1\], \[0.9607689994043799e0, 1\])

### md:eval(`log(2.613705638880109)`, ?N14)

- md:eval(`log(2.613705638880109)`, 0.9607689994043799e0)

### md:eval\_args(\[2.613705638880109e0\], ?O14)

- md:eval\_args(\[2.613705638880109e0\], \[2.613705638880109e0\])

### md:apply(log, \[2.613705638880109e0\], ?P14)

- md:apply(log, \[2.613705638880109e0\], 0.9607689994043799e0)

### md:floats(\[2.613705638880109e0\], \[?Q14\])

- md:floats(\[2.613705638880109e0\], \[2.613705638880109e0\])

### md:apply(sub, \[0.9607689994043799e0, 1\], ?R14)

- md:apply(sub, \[0.9607689994043799e0, 1\], -0.039231000595620125e0)

### md:floats(\[0.9607689994043799e0, 1\], \[?S14, ?T14\])

- md:floats(\[0.9607689994043799e0, 1\], \[0.9607689994043799e0, 1.0e0\])

### md:floats(\[1\], \[?U14\])

- md:floats(\[1\], \[1.0e0\])

### md:compare(ge, md:native(`abs(-0.039231000595620125)`, \[-0.039231000595620125e0\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(-0.039231000595620125)`, \[-0.039231000595620125e0\]), ?V14)

- md:eval(md:native(`abs(-0.039231000595620125)`, \[-0.039231000595620125e0\]), 0.039231000595620125e0)

### md:all\_native(\[-0.039231000595620125e0\])

Yes.

### md:order(0.039231000595620125e0, 0.00000000000001, ?W14)

- md:order(0.039231000595620125e0, 0.00000000000001, "\>")

### md:floats(\[0.039231000595620125e0, 0.00000000000001\], \[?X14, ?Y14\])

- md:floats(\[0.039231000595620125e0, 0.00000000000001\], \[0.039231000595620125e0, 1e-14\])

### md:srl\_compare(0.039231000595620125e0, 1e-14, ?Z14)

- md:srl\_compare(0.039231000595620125e0, 1e-14, "\>")

### md:is(?A15, md:native(`sub(2.613705638880109, mul(-0.039231000595620125, 2.613705638880109))`, \[2.613705638880109e0, -0.039231000595620125e0\]))

- md:is(2.7162439263557903e0, md:native(`sub(2.613705638880109, mul(-0.039231000595620125, 2.613705638880109))`, \[2.613705638880109e0, -0.039231000595620125e0\]))

### md:eval(md:native(`sub(2.613705638880109, mul(-0.039231000595620125, 2.613705638880109))`, \[2.613705638880109e0, -0.039231000595620125e0\]), ?B15)

- md:eval(md:native(`sub(2.613705638880109, mul(-0.039231000595620125, 2.613705638880109))`, \[2.613705638880109e0, -0.039231000595620125e0\]), 2.7162439263557903e0)

### md:all\_native(\[2.613705638880109e0, -0.039231000595620125e0\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:number(2.7162439263557903e0)

Yes.

### md:is(?K14, `sub(log(2.7162439263557903), 1)`)

- md:is(-0.0007499834542036288e0, `sub(log(2.7162439263557903), 1)`)

### md:eval(`sub(log(2.7162439263557903), 1)`, ?C15)

- md:eval(`sub(log(2.7162439263557903), 1)`, -0.0007499834542036288e0)

### md:eval\_args(\[`log(2.7162439263557903)`, 1\], ?D15)

- md:eval\_args(\[`log(2.7162439263557903)`, 1\], \[0.9992500165457964e0, 1\])

### md:eval(`log(2.7162439263557903)`, ?E15)

- md:eval(`log(2.7162439263557903)`, 0.9992500165457964e0)

### md:eval\_args(\[2.7162439263557903e0\], ?F15)

- md:eval\_args(\[2.7162439263557903e0\], \[2.7162439263557903e0\])

### md:apply(log, \[2.7162439263557903e0\], ?G15)

- md:apply(log, \[2.7162439263557903e0\], 0.9992500165457964e0)

### md:floats(\[2.7162439263557903e0\], \[?H15\])

- md:floats(\[2.7162439263557903e0\], \[2.7162439263557903e0\])

### md:apply(sub, \[0.9992500165457964e0, 1\], ?I15)

- md:apply(sub, \[0.9992500165457964e0, 1\], -0.0007499834542036288e0)

### md:floats(\[0.9992500165457964e0, 1\], \[?J15, ?K15\])

- md:floats(\[0.9992500165457964e0, 1\], \[0.9992500165457964e0, 1.0e0\])

### md:compare(ge, md:native(`abs(-0.0007499834542036288)`, \[-0.0007499834542036288e0\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(-0.0007499834542036288)`, \[-0.0007499834542036288e0\]), ?L15)

- md:eval(md:native(`abs(-0.0007499834542036288)`, \[-0.0007499834542036288e0\]), 0.0007499834542036288e0)

### md:all\_native(\[-0.0007499834542036288e0\])

Yes.

### md:order(0.0007499834542036288e0, 0.00000000000001, ?M15)

- md:order(0.0007499834542036288e0, 0.00000000000001, "\>")

### md:floats(\[0.0007499834542036288e0, 0.00000000000001\], \[?N15, ?O15\])

- md:floats(\[0.0007499834542036288e0, 0.00000000000001\], \[0.0007499834542036288e0, 1e-14\])

### md:srl\_compare(0.0007499834542036288e0, 1e-14, ?P15)

- md:srl\_compare(0.0007499834542036288e0, 1e-14, "\>")

### md:is(?A15, md:native(`sub(2.7162439263557903, mul(-0.0007499834542036288, 2.7162439263557903))`, \[2.7162439263557903e0, -0.0007499834542036288e0\]))

- md:is(2.718281064358138e0, md:native(`sub(2.7162439263557903, mul(-0.0007499834542036288, 2.7162439263557903))`, \[2.7162439263557903e0, -0.0007499834542036288e0\]))

### md:eval(md:native(`sub(2.7162439263557903, mul(-0.0007499834542036288, 2.7162439263557903))`, \[2.7162439263557903e0, -0.0007499834542036288e0\]), ?Q15)

- md:eval(md:native(`sub(2.7162439263557903, mul(-0.0007499834542036288, 2.7162439263557903))`, \[2.7162439263557903e0, -0.0007499834542036288e0\]), 2.718281064358138e0)

### md:all\_native(\[2.7162439263557903e0, -0.0007499834542036288e0\])

Yes.

### md:number(2.718281064358138e0)

Yes.

### md:is(?K14, `sub(log(2.718281064358138), 1)`)

- md:is(-2.8109705418888353e-07, `sub(log(2.718281064358138), 1)`)

### md:eval(`sub(log(2.718281064358138), 1)`, ?R15)

- md:eval(`sub(log(2.718281064358138), 1)`, -2.8109705418888353e-07)

### md:eval\_args(\[`log(2.718281064358138)`, 1\], ?S15)

- md:eval\_args(\[`log(2.718281064358138)`, 1\], \[0.9999997189029458e0, 1\])

### md:eval(`log(2.718281064358138)`, ?T15)

- md:eval(`log(2.718281064358138)`, 0.9999997189029458e0)

### md:eval\_args(\[2.718281064358138e0\], ?U15)

- md:eval\_args(\[2.718281064358138e0\], \[2.718281064358138e0\])

### md:apply(log, \[2.718281064358138e0\], ?V15)

- md:apply(log, \[2.718281064358138e0\], 0.9999997189029458e0)

### md:floats(\[2.718281064358138e0\], \[?W15\])

- md:floats(\[2.718281064358138e0\], \[2.718281064358138e0\])

### md:apply(sub, \[0.9999997189029458e0, 1\], ?X15)

- md:apply(sub, \[0.9999997189029458e0, 1\], -2.8109705418888353e-07)

### md:floats(\[0.9999997189029458e0, 1\], \[?Y15, ?Z15\])

- md:floats(\[0.9999997189029458e0, 1\], \[0.9999997189029458e0, 1.0e0\])

### md:compare(ge, md:native(`abs(-2.8109705418888353e-07)`, \[-2.8109705418888353e-07\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(-2.8109705418888353e-07)`, \[-2.8109705418888353e-07\]), ?A16)

- md:eval(md:native(`abs(-2.8109705418888353e-07)`, \[-2.8109705418888353e-07\]), 2.8109705418888353e-07)

### md:all\_native(\[-2.8109705418888353e-07\])

Yes.

### md:order(2.8109705418888353e-07, 0.00000000000001, ?B16)

- md:order(2.8109705418888353e-07, 0.00000000000001, "\>")

### md:floats(\[2.8109705418888353e-07, 0.00000000000001\], \[?C16, ?D16\])

- md:floats(\[2.8109705418888353e-07, 0.00000000000001\], \[2.8109705418888353e-07, 1e-14\])

### md:srl\_compare(2.8109705418888353e-07, 1e-14, ?E16)

- md:srl\_compare(2.8109705418888353e-07, 1e-14, "\>")

### md:is(?A15, md:native(`sub(2.718281064358138, mul(-2.8109705418888353e-07, 2.718281064358138))`, \[2.718281064358138e0, -2.8109705418888353e-07\]))

- md:is(2.7182818284589376e0, md:native(`sub(2.718281064358138, mul(-2.8109705418888353e-07, 2.718281064358138))`, \[2.718281064358138e0, -2.8109705418888353e-07\]))

### md:eval(md:native(`sub(2.718281064358138, mul(-2.8109705418888353e-07, 2.718281064358138))`, \[2.718281064358138e0, -2.8109705418888353e-07\]), ?F16)

- md:eval(md:native(`sub(2.718281064358138, mul(-2.8109705418888353e-07, 2.718281064358138))`, \[2.718281064358138e0, -2.8109705418888353e-07\]), 2.7182818284589376e0)

### md:all\_native(\[2.718281064358138e0, -2.8109705418888353e-07\])

Yes.

### md:number(2.7182818284589376e0)

Yes.

### md:is(?K14, `sub(log(2.7182818284589376), 1)`)

- md:is(-3.963496197911809e-14, `sub(log(2.7182818284589376), 1)`)

### md:eval(`sub(log(2.7182818284589376), 1)`, ?G16)

- md:eval(`sub(log(2.7182818284589376), 1)`, -3.963496197911809e-14)

### md:eval\_args(\[`log(2.7182818284589376)`, 1\], ?H16)

- md:eval\_args(\[`log(2.7182818284589376)`, 1\], \[0.9999999999999604e0, 1\])

### md:eval(`log(2.7182818284589376)`, ?I16)

- md:eval(`log(2.7182818284589376)`, 0.9999999999999604e0)

### md:eval\_args(\[2.7182818284589376e0\], ?J16)

- md:eval\_args(\[2.7182818284589376e0\], \[2.7182818284589376e0\])

### md:apply(log, \[2.7182818284589376e0\], ?K16)

- md:apply(log, \[2.7182818284589376e0\], 0.9999999999999604e0)

### md:floats(\[2.7182818284589376e0\], \[?L16\])

- md:floats(\[2.7182818284589376e0\], \[2.7182818284589376e0\])

### md:apply(sub, \[0.9999999999999604e0, 1\], ?M16)

- md:apply(sub, \[0.9999999999999604e0, 1\], -3.963496197911809e-14)

### md:floats(\[0.9999999999999604e0, 1\], \[?N16, ?O16\])

- md:floats(\[0.9999999999999604e0, 1\], \[0.9999999999999604e0, 1.0e0\])

### md:compare(ge, md:native(`abs(-3.963496197911809e-14)`, \[-3.963496197911809e-14\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(-3.963496197911809e-14)`, \[-3.963496197911809e-14\]), ?P16)

- md:eval(md:native(`abs(-3.963496197911809e-14)`, \[-3.963496197911809e-14\]), 3.963496197911809e-14)

### md:all\_native(\[-3.963496197911809e-14\])

Yes.

### md:order(3.963496197911809e-14, 0.00000000000001, ?Q16)

- md:order(3.963496197911809e-14, 0.00000000000001, "\>")

### md:floats(\[3.963496197911809e-14, 0.00000000000001\], \[?R16, ?S16\])

- md:floats(\[3.963496197911809e-14, 0.00000000000001\], \[3.963496197911809e-14, 1e-14\])

### md:srl\_compare(3.963496197911809e-14, 1e-14, ?T16)

- md:srl\_compare(3.963496197911809e-14, 1e-14, "\>")

### md:is(?A15, md:native(`sub(2.7182818284589376, mul(-3.963496197911809e-14, 2.7182818284589376))`, \[2.7182818284589376e0, -3.963496197911809e-14\]))

- md:is(2.7182818284590455e0, md:native(`sub(2.7182818284589376, mul(-3.963496197911809e-14, 2.7182818284589376))`, \[2.7182818284589376e0, -3.963496197911809e-14\]))

### md:eval(md:native(`sub(2.7182818284589376, mul(-3.963496197911809e-14, 2.7182818284589376))`, \[2.7182818284589376e0, -3.963496197911809e-14\]), ?U16)

- md:eval(md:native(`sub(2.7182818284589376, mul(-3.963496197911809e-14, 2.7182818284589376))`, \[2.7182818284589376e0, -3.963496197911809e-14\]), 2.7182818284590455e0)

### md:all\_native(\[2.7182818284589376e0, -3.963496197911809e-14\])

Yes.

### md:is(?K14, `sub(log(2.7182818284590455), 1)`)

- md:is(0.0e0, `sub(log(2.7182818284590455), 1)`)

### md:eval(`sub(log(2.7182818284590455), 1)`, ?V16)

- md:eval(`sub(log(2.7182818284590455), 1)`, 0.0e0)

### md:eval\_args(\[`log(2.7182818284590455)`, 1\], ?W16)

- md:eval\_args(\[`log(2.7182818284590455)`, 1\], \[1.0e0, 1\])

### md:eval(`log(2.7182818284590455)`, ?X16)

- md:eval(`log(2.7182818284590455)`, 1.0e0)

### md:eval\_args(\[2.7182818284590455e0\], ?Y16)

- md:eval\_args(\[2.7182818284590455e0\], \[2.7182818284590455e0\])

### md:apply(log, \[2.7182818284590455e0\], ?Z16)

- md:apply(log, \[2.7182818284590455e0\], 1.0e0)

### md:floats(\[2.7182818284590455e0\], \[?A17\])

- md:floats(\[2.7182818284590455e0\], \[2.7182818284590455e0\])

### md:apply(sub, \[1.0e0, 1\], ?B17)

- md:apply(sub, \[1.0e0, 1\], 0.0e0)

### md:floats(\[1.0e0, 1\], \[?C17, ?D17\])

- md:floats(\[1.0e0, 1\], \[1.0e0, 1.0e0\])

### md:compare(ge, md:native(`abs(0.0)`, \[0.0e0\]), 0.00000000000001)

No.

### md:eval(md:native(`abs(0.0)`, \[0.0e0\]), ?E17)

- md:eval(md:native(`abs(0.0)`, \[0.0e0\]), 0.0e0)

### md:all\_native(\[0.0e0\])

Yes.

### md:order(0.0e0, 0.00000000000001, ?F17)

- md:order(0.0e0, 0.00000000000001, "\<")

### md:floats(\[0.0e0, 0.00000000000001\], \[?G17, ?H17\])

- md:floats(\[0.0e0, 0.00000000000001\], \[0.0e0, 1e-14\])

### md:srl\_compare(0.0e0, 1e-14, ?I17)

- md:srl\_compare(0.0e0, 1e-14, "\<")

### md:is(?K14, `sub(log(2), 1)`)

- md:is(-0.3068528194400547e0, `sub(log(2), 1)`)

### md:eval(`sub(log(2), 1)`, ?J17)

- md:eval(`sub(log(2), 1)`, -0.3068528194400547e0)

### md:eval\_args(\[`log(2)`, 1\], ?K17)

- md:eval\_args(\[`log(2)`, 1\], \[0.6931471805599453e0, 1\])

### md:eval(`log(2)`, ?L17)

- md:eval(`log(2)`, 0.6931471805599453e0)

### md:eval\_args(\[2\], ?M17)

- md:eval\_args(\[2\], \[2\])

### md:apply(log, \[2\], ?N17)

- md:apply(log, \[2\], 0.6931471805599453e0)

### md:floats(\[2\], \[?O17\])

- md:floats(\[2\], \[2.0e0\])

### md:float(2, ?P17)

- md:float(2, 2.0e0)

### md:apply(sub, \[0.6931471805599453e0, 1\], ?Q17)

- md:apply(sub, \[0.6931471805599453e0, 1\], -0.3068528194400547e0)

### md:floats(\[0.6931471805599453e0, 1\], \[?R17, ?S17\])

- md:floats(\[0.6931471805599453e0, 1\], \[0.6931471805599453e0, 1.0e0\])

### md:compare(ge, md:native(`abs(-0.3068528194400547)`, \[-0.3068528194400547e0\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(-0.3068528194400547)`, \[-0.3068528194400547e0\]), ?T17)

- md:eval(md:native(`abs(-0.3068528194400547)`, \[-0.3068528194400547e0\]), 0.3068528194400547e0)

### md:all\_native(\[-0.3068528194400547e0\])

Yes.

### md:order(0.3068528194400547e0, 0.00000000000001, ?U17)

- md:order(0.3068528194400547e0, 0.00000000000001, "\>")

### md:floats(\[0.3068528194400547e0, 0.00000000000001\], \[?V17, ?W17\])

- md:floats(\[0.3068528194400547e0, 0.00000000000001\], \[0.3068528194400547e0, 1e-14\])

### md:srl\_compare(0.3068528194400547e0, 1e-14, ?X17)

- md:srl\_compare(0.3068528194400547e0, 1e-14, "\>")

### md:is(?A15, md:native(`sub(2, mul(-0.3068528194400547, 2))`, \[2, -0.3068528194400547e0\]))

- md:is(2.613705638880109e0, md:native(`sub(2, mul(-0.3068528194400547, 2))`, \[2, -0.3068528194400547e0\]))

### md:eval(md:native(`sub(2, mul(-0.3068528194400547, 2))`, \[2, -0.3068528194400547e0\]), ?Y17)

- md:eval(md:native(`sub(2, mul(-0.3068528194400547, 2))`, \[2, -0.3068528194400547e0\]), 2.613705638880109e0)

### md:all\_native(\[2, -0.3068528194400547e0\])

Yes.

### md:number(3.142546543074278e0)

Yes.

### md:is(?Z17, md:native(`sin(3.142546543074278)`, \[3.142546543074278e0\]))

- md:is(-0.0009538893398264409e0, md:native(`sin(3.142546543074278)`, \[3.142546543074278e0\]))

### md:eval(md:native(`sin(3.142546543074278)`, \[3.142546543074278e0\]), ?A18)

- md:eval(md:native(`sin(3.142546543074278)`, \[3.142546543074278e0\]), -0.0009538893398264409e0)

### md:all\_native(\[3.142546543074278e0\])

Yes.

### md:compare(ge, md:native(`abs(-0.0009538893398264409)`, \[-0.0009538893398264409e0\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(-0.0009538893398264409)`, \[-0.0009538893398264409e0\]), ?B18)

- md:eval(md:native(`abs(-0.0009538893398264409)`, \[-0.0009538893398264409e0\]), 0.0009538893398264409e0)

### md:all\_native(\[-0.0009538893398264409e0\])

Yes.

### md:order(0.0009538893398264409e0, 0.00000000000001, ?C18)

- md:order(0.0009538893398264409e0, 0.00000000000001, "\>")

### md:floats(\[0.0009538893398264409e0, 0.00000000000001\], \[?D18, ?E18\])

- md:floats(\[0.0009538893398264409e0, 0.00000000000001\], \[0.0009538893398264409e0, 1e-14\])

### md:srl\_compare(0.0009538893398264409e0, 1e-14, ?F18)

- md:srl\_compare(0.0009538893398264409e0, 1e-14, "\>")

### md:is(?G18, `sub(3.142546543074278, div(-0.0009538893398264409, struct('md:native', cos(3.142546543074278), [3.142546543074278])))`)

- md:is(3.141592653300477e0, `sub(3.142546543074278, div(-0.0009538893398264409, struct('md:native', cos(3.142546543074278), [3.142546543074278])))`)

### md:eval(`sub(3.142546543074278, div(-0.0009538893398264409, struct('md:native', cos(3.142546543074278), [3.142546543074278])))`, ?H18)

- md:eval(`sub(3.142546543074278, div(-0.0009538893398264409, struct('md:native', cos(3.142546543074278), [3.142546543074278])))`, 3.141592653300477e0)

### md:eval\_args(\[3.142546543074278e0, `div(-0.0009538893398264409, struct('md:native', cos(3.142546543074278), [3.142546543074278]))`\], ?I18)

- md:eval\_args(\[3.142546543074278e0, `div(-0.0009538893398264409, struct('md:native', cos(3.142546543074278), [3.142546543074278]))`\], \[3.142546543074278e0, 0.0009538897738010163e0\])

### md:eval(`div(-0.0009538893398264409, struct('md:native', cos(3.142546543074278), [3.142546543074278]))`, ?J18)

- md:eval(`div(-0.0009538893398264409, struct('md:native', cos(3.142546543074278), [3.142546543074278]))`, 0.0009538897738010163e0)

### md:eval\_args(\[-0.0009538893398264409e0, md:native(`cos(3.142546543074278)`, \[3.142546543074278e0\])\], ?K18)

- md:eval\_args(\[-0.0009538893398264409e0, md:native(`cos(3.142546543074278)`, \[3.142546543074278e0\])\], \[-0.0009538893398264409e0, -0.9999995450474601e0\])

### md:eval(md:native(`cos(3.142546543074278)`, \[3.142546543074278e0\]), ?L18)

- md:eval(md:native(`cos(3.142546543074278)`, \[3.142546543074278e0\]), -0.9999995450474601e0)

### md:apply(div, \[-0.0009538893398264409e0, -0.9999995450474601e0\], ?M18)

- md:apply(div, \[-0.0009538893398264409e0, -0.9999995450474601e0\], 0.0009538897738010163e0)

### md:floats(\[-0.0009538893398264409e0, -0.9999995450474601e0\], \[?N18, ?O18\])

- md:floats(\[-0.0009538893398264409e0, -0.9999995450474601e0\], \[-0.0009538893398264409e0, -0.9999995450474601e0\])

### md:floats(\[-0.9999995450474601e0\], \[?P18\])

- md:floats(\[-0.9999995450474601e0\], \[-0.9999995450474601e0\])

### md:apply(sub, \[3.142546543074278e0, 0.0009538897738010163e0\], ?Q18)

- md:apply(sub, \[3.142546543074278e0, 0.0009538897738010163e0\], 3.141592653300477e0)

### md:floats(\[3.142546543074278e0, 0.0009538897738010163e0\], \[?R18, ?S18\])

- md:floats(\[3.142546543074278e0, 0.0009538897738010163e0\], \[3.142546543074278e0, 0.0009538897738010163e0\])

### md:floats(\[0.0009538897738010163e0\], \[?T18\])

- md:floats(\[0.0009538897738010163e0\], \[0.0009538897738010163e0\])

### md:number(3.141592653300477e0)

Yes.

### md:is(?Z17, md:native(`sin(3.141592653300477)`, \[3.141592653300477e0\]))

- md:is(2.8931624907621843e-10, md:native(`sin(3.141592653300477)`, \[3.141592653300477e0\]))

### md:eval(md:native(`sin(3.141592653300477)`, \[3.141592653300477e0\]), ?U18)

- md:eval(md:native(`sin(3.141592653300477)`, \[3.141592653300477e0\]), 2.8931624907621843e-10)

### md:all\_native(\[3.141592653300477e0\])

Yes.

### md:compare(ge, md:native(`abs(2.8931624907621843e-10)`, \[2.8931624907621843e-10\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(2.8931624907621843e-10)`, \[2.8931624907621843e-10\]), ?V18)

- md:eval(md:native(`abs(2.8931624907621843e-10)`, \[2.8931624907621843e-10\]), 2.8931624907621843e-10)

### md:all\_native(\[2.8931624907621843e-10\])

Yes.

### md:order(2.8931624907621843e-10, 0.00000000000001, ?W18)

- md:order(2.8931624907621843e-10, 0.00000000000001, "\>")

### md:floats(\[2.8931624907621843e-10, 0.00000000000001\], \[?X18, ?Y18\])

- md:floats(\[2.8931624907621843e-10, 0.00000000000001\], \[2.8931624907621843e-10, 1e-14\])

### md:srl\_compare(2.8931624907621843e-10, 1e-14, ?Z18)

- md:srl\_compare(2.8931624907621843e-10, 1e-14, "\>")

### md:is(?G18, `sub(3.141592653300477, div(2.8931624907621843e-10, struct('md:native', cos(3.141592653300477), [3.141592653300477])))`)

- md:is(3.141592653589793e0, `sub(3.141592653300477, div(2.8931624907621843e-10, struct('md:native', cos(3.141592653300477), [3.141592653300477])))`)

### md:eval(`sub(3.141592653300477, div(2.8931624907621843e-10, struct('md:native', cos(3.141592653300477), [3.141592653300477])))`, ?A19)

- md:eval(`sub(3.141592653300477, div(2.8931624907621843e-10, struct('md:native', cos(3.141592653300477), [3.141592653300477])))`, 3.141592653589793e0)

### md:eval\_args(\[3.141592653300477e0, `div(2.8931624907621843e-10, struct('md:native', cos(3.141592653300477), [3.141592653300477]))`\], ?B19)

- md:eval\_args(\[3.141592653300477e0, `div(2.8931624907621843e-10, struct('md:native', cos(3.141592653300477), [3.141592653300477]))`\], \[3.141592653300477e0, -2.8931624907621843e-10\])

### md:eval(`div(2.8931624907621843e-10, struct('md:native', cos(3.141592653300477), [3.141592653300477]))`, ?C19)

- md:eval(`div(2.8931624907621843e-10, struct('md:native', cos(3.141592653300477), [3.141592653300477]))`, -2.8931624907621843e-10)

### md:eval\_args(\[2.8931624907621843e-10, md:native(`cos(3.141592653300477)`, \[3.141592653300477e0\])\], ?D19)

- md:eval\_args(\[2.8931624907621843e-10, md:native(`cos(3.141592653300477)`, \[3.141592653300477e0\])\], \[2.8931624907621843e-10, -1.0e0\])

### md:eval(md:native(`cos(3.141592653300477)`, \[3.141592653300477e0\]), ?E19)

- md:eval(md:native(`cos(3.141592653300477)`, \[3.141592653300477e0\]), -1.0e0)

### md:apply(div, \[2.8931624907621843e-10, -1.0e0\], ?F19)

- md:apply(div, \[2.8931624907621843e-10, -1.0e0\], -2.8931624907621843e-10)

### md:floats(\[2.8931624907621843e-10, -1.0e0\], \[?G19, ?H19\])

- md:floats(\[2.8931624907621843e-10, -1.0e0\], \[2.8931624907621843e-10, -1.0e0\])

### md:floats(\[-1.0e0\], \[?I19\])

- md:floats(\[-1.0e0\], \[-1.0e0\])

### md:apply(sub, \[3.141592653300477e0, -2.8931624907621843e-10\], ?J19)

- md:apply(sub, \[3.141592653300477e0, -2.8931624907621843e-10\], 3.141592653589793e0)

### md:floats(\[3.141592653300477e0, -2.8931624907621843e-10\], \[?K19, ?L19\])

- md:floats(\[3.141592653300477e0, -2.8931624907621843e-10\], \[3.141592653300477e0, -2.8931624907621843e-10\])

### md:floats(\[-2.8931624907621843e-10\], \[?M19\])

- md:floats(\[-2.8931624907621843e-10\], \[-2.8931624907621843e-10\])

### md:is(?Z17, md:native(`sin(3.141592653589793)`, \[3.141592653589793e0\]))

- md:is(1.2246467991473532e-16, md:native(`sin(3.141592653589793)`, \[3.141592653589793e0\]))

### md:eval(md:native(`sin(3.141592653589793)`, \[3.141592653589793e0\]), ?N19)

- md:eval(md:native(`sin(3.141592653589793)`, \[3.141592653589793e0\]), 1.2246467991473532e-16)

### md:compare(ge, md:native(`abs(1.2246467991473532e-16)`, \[1.2246467991473532e-16\]), 0.00000000000001)

No.

### md:eval(md:native(`abs(1.2246467991473532e-16)`, \[1.2246467991473532e-16\]), ?O19)

- md:eval(md:native(`abs(1.2246467991473532e-16)`, \[1.2246467991473532e-16\]), 1.2246467991473532e-16)

### md:all\_native(\[1.2246467991473532e-16\])

Yes.

### md:order(1.2246467991473532e-16, 0.00000000000001, ?P19)

- md:order(1.2246467991473532e-16, 0.00000000000001, "\<")

### md:floats(\[1.2246467991473532e-16, 0.00000000000001\], \[?Q19, ?R19\])

- md:floats(\[1.2246467991473532e-16, 0.00000000000001\], \[1.2246467991473532e-16, 1e-14\])

### md:srl\_compare(1.2246467991473532e-16, 1e-14, ?S19)

- md:srl\_compare(1.2246467991473532e-16, 1e-14, "\<")

### md:is(?Z17, md:native(`sin(3)`, \[3\]))

- md:is(0.1411200080598672e0, md:native(`sin(3)`, \[3\]))

### md:eval(md:native(`sin(3)`, \[3\]), ?T19)

- md:eval(md:native(`sin(3)`, \[3\]), 0.1411200080598672e0)

### md:compare(ge, md:native(`abs(0.1411200080598672)`, \[0.1411200080598672e0\]), 0.00000000000001)

Yes.

### md:eval(md:native(`abs(0.1411200080598672)`, \[0.1411200080598672e0\]), ?U19)

- md:eval(md:native(`abs(0.1411200080598672)`, \[0.1411200080598672e0\]), 0.1411200080598672e0)

### md:all\_native(\[0.1411200080598672e0\])

Yes.

### md:order(0.1411200080598672e0, 0.00000000000001, ?V19)

- md:order(0.1411200080598672e0, 0.00000000000001, "\>")

### md:floats(\[0.1411200080598672e0, 0.00000000000001\], \[?W19, ?X19\])

- md:floats(\[0.1411200080598672e0, 0.00000000000001\], \[0.1411200080598672e0, 1e-14\])

### md:srl\_compare(0.1411200080598672e0, 1e-14, ?Y19)

- md:srl\_compare(0.1411200080598672e0, 1e-14, "\>")

### md:is(?G18, `sub(3, div(0.1411200080598672, struct('md:native', cos(3), [3])))`)

- md:is(3.142546543074278e0, `sub(3, div(0.1411200080598672, struct('md:native', cos(3), [3])))`)

### md:eval(`sub(3, div(0.1411200080598672, struct('md:native', cos(3), [3])))`, ?Z19)

- md:eval(`sub(3, div(0.1411200080598672, struct('md:native', cos(3), [3])))`, 3.142546543074278e0)

### md:eval\_args(\[3, `div(0.1411200080598672, struct('md:native', cos(3), [3]))`\], ?A20)

- md:eval\_args(\[3, `div(0.1411200080598672, struct('md:native', cos(3), [3]))`\], \[3, -0.1425465430742778e0\])

### md:eval(`div(0.1411200080598672, struct('md:native', cos(3), [3]))`, ?B20)

- md:eval(`div(0.1411200080598672, struct('md:native', cos(3), [3]))`, -0.1425465430742778e0)

### md:eval\_args(\[0.1411200080598672e0, md:native(`cos(3)`, \[3\])\], ?C20)

- md:eval\_args(\[0.1411200080598672e0, md:native(`cos(3)`, \[3\])\], \[0.1411200080598672e0, -0.9899924966004454e0\])

### md:eval(md:native(`cos(3)`, \[3\]), ?D20)

- md:eval(md:native(`cos(3)`, \[3\]), -0.9899924966004454e0)

### md:apply(div, \[0.1411200080598672e0, -0.9899924966004454e0\], ?E20)

- md:apply(div, \[0.1411200080598672e0, -0.9899924966004454e0\], -0.1425465430742778e0)

### md:floats(\[0.1411200080598672e0, -0.9899924966004454e0\], \[?F20, ?G20\])

- md:floats(\[0.1411200080598672e0, -0.9899924966004454e0\], \[0.1411200080598672e0, -0.9899924966004454e0\])

### md:floats(\[-0.9899924966004454e0\], \[?H20\])

- md:floats(\[-0.9899924966004454e0\], \[-0.9899924966004454e0\])

### md:apply(sub, \[3, -0.1425465430742778e0\], ?I20)

- md:apply(sub, \[3, -0.1425465430742778e0\], 3.142546543074278e0)

### md:floats(\[3, -0.1425465430742778e0\], \[?J20, ?K20\])

- md:floats(\[3, -0.1425465430742778e0\], \[3.0e0, -0.1425465430742778e0\])

### md:float(3, ?L20)

- md:float(3, 3.0e0)

### md:floats(\[-0.1425465430742778e0\], \[?M20\])

- md:floats(\[-0.1425465430742778e0\], \[-0.1425465430742778e0\])

### check 1 holds(?N20, ?O20)

- check 1 holds(5, 1.414213562373)

### root(square, ?P20, ?Q20)

- root(square, 5, 1.414213562373)

### md:number(1.414213562373)

Yes.

### md:compare(lt, md:native(`abs(sub(decimal(1414213562373, 12), sqrt(2)))`, \[1.414213562373\]), 0.00000000001)

Yes.

### md:eval(md:native(`abs(sub(decimal(1414213562373, 12), sqrt(2)))`, \[1.414213562373\]), ?R20)

- md:eval(md:native(`abs(sub(decimal(1414213562373, 12), sqrt(2)))`, \[1.414213562373\]), 9.50350909079134e-14)

### md:all\_native(\[1.414213562373\])

No.

### md:eval(`abs(sub(decimal(1414213562373, 12), sqrt(2)))`, ?S20)

- md:eval(`abs(sub(decimal(1414213562373, 12), sqrt(2)))`, 9.50350909079134e-14)

### md:eval\_args(\[`sub(decimal(1414213562373, 12), sqrt(2))`\], ?T20)

- md:eval\_args(\[`sub(decimal(1414213562373, 12), sqrt(2))`\], \[-9.50350909079134e-14\])

### md:eval(`sub(decimal(1414213562373, 12), sqrt(2))`, ?U20)

- md:eval(`sub(decimal(1414213562373, 12), sqrt(2))`, -9.50350909079134e-14)

### md:eval\_args(\[1.414213562373, `sqrt(2)`\], ?V20)

- md:eval\_args(\[1.414213562373, `sqrt(2)`\], \[1.414213562373, 1.4142135623730951e0\])

### md:eval(`sqrt(2)`, ?W20)

- md:eval(`sqrt(2)`, 1.4142135623730951e0)

### md:apply(sqrt, \[2\], ?X20)

- md:apply(sqrt, \[2\], 1.4142135623730951e0)

### md:apply(sub, \[1.414213562373, 1.4142135623730951e0\], ?Y20)

- md:apply(sub, \[1.414213562373, 1.4142135623730951e0\], -9.50350909079134e-14)

### md:floats(\[1.414213562373, 1.4142135623730951e0\], \[?Z20, ?A21\])

- md:floats(\[1.414213562373, 1.4142135623730951e0\], \[1.414213562373e0, 1.4142135623730951e0\])

### md:float(1.414213562373, ?B21)

- md:float(1.414213562373, 1.414213562373e0)

### md:srl\_float\_value(1.414213562373, ?C21)

- md:srl\_float\_value(1.414213562373, 1.414213562373e0)

### md:srl\_float\_operand(1.414213562373)

No.

### md:srl\_decimal\_lexical(1.414213562373, ?D21)

- md:srl\_decimal\_lexical(1.414213562373, "1.414213562373")

### md:srl\_decimal\_normal(1.414213562373, `decimal(E21, F21)`)

- md:srl\_decimal\_normal(1.414213562373, 1.414213562373)

### md:srl\_decimal\_normal\_(1414213562373, 12, ?G21, ?H21)

- md:srl\_decimal\_normal\_(1414213562373, 12, 1414213562373, 12)

### md:srl\_point("1414213562373", 13, 1, ?I21)

- md:srl\_point("1414213562373", 13, 1, "1.414213562373")

### md:srl\_decimal\_prefix(1414213562373, ?J21)

- md:srl\_decimal\_prefix(1414213562373, "")

### md:floats(\[1.4142135623730951e0\], \[?K21\])

- md:floats(\[1.4142135623730951e0\], \[1.4142135623730951e0\])

### md:apply(abs, \[-9.50350909079134e-14\], ?L21)

- md:apply(abs, \[-9.50350909079134e-14\], 9.50350909079134e-14)

### md:order(9.50350909079134e-14, 0.00000000001, ?M21)

- md:order(9.50350909079134e-14, 0.00000000001, "\<")

### md:floats(\[9.50350909079134e-14, 0.00000000001\], \[?N21, ?O21\])

- md:floats(\[9.50350909079134e-14, 0.00000000001\], \[9.50350909079134e-14, 1e-11\])

### md:floats(\[0.00000000001\], \[?P21\])

- md:floats(\[0.00000000001\], \[1e-11\])

### md:float(0.00000000001, ?Q21)

- md:float(0.00000000001, 1e-11)

### md:srl\_float\_value(0.00000000001, ?R21)

- md:srl\_float\_value(0.00000000001, 1e-11)

### md:srl\_float\_operand(0.00000000001)

No.

### md:srl\_decimal\_lexical(0.00000000001, ?S21)

- md:srl\_decimal\_lexical(0.00000000001, "0.00000000001")

### md:srl\_decimal\_normal(0.00000000001, `decimal(T21, U21)`)

- md:srl\_decimal\_normal(0.00000000001, 0.00000000001)

### md:srl\_decimal\_normal\_(1, 11, ?V21, ?W21)

- md:srl\_decimal\_normal\_(1, 11, 1, 11)

### md:srl\_point("1", 1, -10, ?X21)

- md:srl\_point("1", 1, -10, "0.00000000001")

### md:srl\_compare(9.50350909079134e-14, 1e-11, ?Y21)

- md:srl\_compare(9.50350909079134e-14, 1e-11, "\<")

### check 1 fails(?Z21, ?A22)

No answers.

### check 1 holds(5, 1.414213562373)

Yes.

### check 2 holds(?B22, ?C22)

- check 2 holds(5, 2.718281828459)

### root(logarithm, ?D22, ?E22)

- root(logarithm, 5, 2.718281828459)

### md:number(2.718281828459)

Yes.

### md:compare(lt, md:native(`abs(sub(decimal(2718281828459, 12), 'e'))`, \[2.718281828459\]), 0.00000000001)

Yes.

### md:eval(md:native(`abs(sub(decimal(2718281828459, 12), 'e'))`, \[2.718281828459\]), ?F22)

- md:eval(md:native(`abs(sub(decimal(2718281828459, 12), 'e'))`, \[2.718281828459\]), 4.529709940470639e-14)

### md:all\_native(\[2.718281828459\])

No.

### md:eval(`abs(sub(decimal(2718281828459, 12), 'e'))`, ?G22)

- md:eval(`abs(sub(decimal(2718281828459, 12), 'e'))`, 4.529709940470639e-14)

### md:eval\_args(\[`sub(decimal(2718281828459, 12), 'e')`\], ?H22)

- md:eval\_args(\[`sub(decimal(2718281828459, 12), 'e')`\], \[-4.529709940470639e-14\])

### md:eval(`sub(decimal(2718281828459, 12), 'e')`, ?I22)

- md:eval(`sub(decimal(2718281828459, 12), 'e')`, -4.529709940470639e-14)

### md:eval\_args(\[2.718281828459, e\], ?J22)

- md:eval\_args(\[2.718281828459, e\], \[2.718281828459, 2.718281828459045e0\])

### md:eval(e, ?K22)

- md:eval(e, 2.718281828459045e0)

### md:apply(sub, \[2.718281828459, 2.718281828459045e0\], ?L22)

- md:apply(sub, \[2.718281828459, 2.718281828459045e0\], -4.529709940470639e-14)

### md:floats(\[2.718281828459, 2.718281828459045e0\], \[?M22, ?N22\])

- md:floats(\[2.718281828459, 2.718281828459045e0\], \[2.718281828459e0, 2.718281828459045e0\])

### md:float(2.718281828459, ?O22)

- md:float(2.718281828459, 2.718281828459e0)

### md:srl\_float\_value(2.718281828459, ?P22)

- md:srl\_float\_value(2.718281828459, 2.718281828459e0)

### md:srl\_float\_operand(2.718281828459)

No.

### md:srl\_decimal\_lexical(2.718281828459, ?Q22)

- md:srl\_decimal\_lexical(2.718281828459, "2.718281828459")

### md:srl\_decimal\_normal(2.718281828459, `decimal(R22, S22)`)

- md:srl\_decimal\_normal(2.718281828459, 2.718281828459)

### md:srl\_decimal\_normal\_(2718281828459, 12, ?T22, ?U22)

- md:srl\_decimal\_normal\_(2718281828459, 12, 2718281828459, 12)

### md:srl\_point("2718281828459", 13, 1, ?V22)

- md:srl\_point("2718281828459", 13, 1, "2.718281828459")

### md:srl\_decimal\_prefix(2718281828459, ?W22)

- md:srl\_decimal\_prefix(2718281828459, "")

### md:floats(\[2.718281828459045e0\], \[?X22\])

- md:floats(\[2.718281828459045e0\], \[2.718281828459045e0\])

### md:apply(abs, \[-4.529709940470639e-14\], ?Y22)

- md:apply(abs, \[-4.529709940470639e-14\], 4.529709940470639e-14)

### md:order(4.529709940470639e-14, 0.00000000001, ?Z22)

- md:order(4.529709940470639e-14, 0.00000000001, "\<")

### md:floats(\[4.529709940470639e-14, 0.00000000001\], \[?A23, ?B23\])

- md:floats(\[4.529709940470639e-14, 0.00000000001\], \[4.529709940470639e-14, 1e-11\])

### md:srl\_compare(4.529709940470639e-14, 1e-11, ?C23)

- md:srl\_compare(4.529709940470639e-14, 1e-11, "\<")

### check 2 fails(?D23, ?E23)

No answers.

### check 2 holds(5, 2.718281828459)

Yes.

### check 3 holds(?F23, ?G23)

- check 3 holds(3, 3.14159265359)

### root(sine, ?H23, ?I23)

- root(sine, 3, 3.14159265359)

### md:number(3.14159265359)

Yes.

### md:compare(lt, md:native(`abs(sub(decimal(314159265359, 11), 'pi'))`, \[3.14159265359\]), 0.00000000001)

Yes.

### md:eval(md:native(`abs(sub(decimal(314159265359, 11), 'pi'))`, \[3.14159265359\]), ?J23)

- md:eval(md:native(`abs(sub(decimal(314159265359, 11), 'pi'))`, \[3.14159265359\]), 2.0694557179012918e-13)

### md:all\_native(\[3.14159265359\])

No.

### md:eval(`abs(sub(decimal(314159265359, 11), 'pi'))`, ?K23)

- md:eval(`abs(sub(decimal(314159265359, 11), 'pi'))`, 2.0694557179012918e-13)

### md:eval\_args(\[`sub(decimal(314159265359, 11), 'pi')`\], ?L23)

- md:eval\_args(\[`sub(decimal(314159265359, 11), 'pi')`\], \[2.0694557179012918e-13\])

### md:eval(`sub(decimal(314159265359, 11), 'pi')`, ?M23)

- md:eval(`sub(decimal(314159265359, 11), 'pi')`, 2.0694557179012918e-13)

### md:eval\_args(\[3.14159265359, pi\], ?N23)

- md:eval\_args(\[3.14159265359, pi\], \[3.14159265359, 3.141592653589793e0\])

### md:eval(pi, ?O23)

- md:eval(pi, 3.141592653589793e0)

### md:apply(sub, \[3.14159265359, 3.141592653589793e0\], ?P23)

- md:apply(sub, \[3.14159265359, 3.141592653589793e0\], 2.0694557179012918e-13)

### md:floats(\[3.14159265359, 3.141592653589793e0\], \[?Q23, ?R23\])

- md:floats(\[3.14159265359, 3.141592653589793e0\], \[3.14159265359e0, 3.141592653589793e0\])

### md:float(3.14159265359, ?S23)

- md:float(3.14159265359, 3.14159265359e0)

### md:srl\_float\_value(3.14159265359, ?T23)

- md:srl\_float\_value(3.14159265359, 3.14159265359e0)

### md:srl\_float\_operand(3.14159265359)

No.

### md:srl\_decimal\_lexical(3.14159265359, ?U23)

- md:srl\_decimal\_lexical(3.14159265359, "3.14159265359")

### md:srl\_decimal\_normal(3.14159265359, `decimal(V23, W23)`)

- md:srl\_decimal\_normal(3.14159265359, 3.14159265359)

### md:srl\_decimal\_normal\_(314159265359, 11, ?X23, ?Y23)

- md:srl\_decimal\_normal\_(314159265359, 11, 314159265359, 11)

### md:srl\_point("314159265359", 12, 1, ?Z23)

- md:srl\_point("314159265359", 12, 1, "3.14159265359")

### md:srl\_decimal\_prefix(314159265359, ?A24)

- md:srl\_decimal\_prefix(314159265359, "")

### md:floats(\[3.141592653589793e0\], \[?B24\])

- md:floats(\[3.141592653589793e0\], \[3.141592653589793e0\])

### md:apply(abs, \[2.0694557179012918e-13\], ?C24)

- md:apply(abs, \[2.0694557179012918e-13\], 2.0694557179012918e-13)

### md:order(2.0694557179012918e-13, 0.00000000001, ?D24)

- md:order(2.0694557179012918e-13, 0.00000000001, "\<")

### md:floats(\[2.0694557179012918e-13, 0.00000000001\], \[?E24, ?F24\])

- md:floats(\[2.0694557179012918e-13, 0.00000000001\], \[2.0694557179012918e-13, 1e-11\])

### md:srl\_compare(2.0694557179012918e-13, 1e-11, ?G24)

- md:srl\_compare(2.0694557179012918e-13, 1e-11, "\<")

### check 3 fails(?H24, ?I24)

No answers.

### check 3 holds(3, 3.14159265359)

Yes.

### root(square, 5, 1.414213562373)

Yes.

### root(logarithm, 5, 2.718281828459)

Yes.

### root(sine, 3, 3.14159265359)

Yes.

### md:furthest(max, \[1, 2, 3\], 0, 3)

Yes.

### md:furthest(max, \[2, 3\], 1, 3)

Yes.

### md:furthest(max, \[3\], 2, 3)

Yes.

### md:furthest(max, "\[\]", 3, 3)

Yes.

### md:furthest(max, \[1, 2, 3, 4, 5\], 0, 5)

Yes.

### md:furthest(max, \[2, 3, 4, 5\], 1, 5)

Yes.

### md:furthest(max, \[3, 4, 5\], 2, 5)

Yes.

### md:furthest(max, \[4, 5\], 3, 5)

Yes.

### md:furthest(max, \[5\], 4, 5)

Yes.

### md:furthest(max, "\[\]", 5, 5)

Yes.
