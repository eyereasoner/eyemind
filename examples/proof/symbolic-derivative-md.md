# Proof in Logic Markdown

## Answers

### answer(?name, ?d)

- answer(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- answer(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])
- answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])
- answer(line, \[plus, 1, 0\])
- answer(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

## Check results

### answer(?name, ?d)

- [x] answer(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- [x] answer(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])
- [x] answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])
- [x] answer(line, \[plus, 1, 0\])
- [x] answer(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

### answer(square, (plus, (times, ?a, ?u), (times, ?v, ?b)))

- [x] answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])

## Steps

### question 1(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])

Clause 23, line 138:

?name = product, ?d = \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\]

- answer(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])

### answer(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])

Clause 22, line 130:

?name = product, ?formula = \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], ?most = 5, ?d = \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\]

- formula(product, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])
- levels(5)
- derivative(5, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])

### derivative(5, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])

Clause 18, line 89:

?u = \[plus, x, 1\], ?v = \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], ?n = 4, ?a = \[plus, 1, 0\], ?b = \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\], ?most = 5, ?next = 5

- part(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])
- derivative(4, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(4, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### part(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])

Clause 7, line 22:

?name = product, ?formula = \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\]

- formula(product, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])

### derivative(4, \[plus, x, 1\], \[plus, 1, 0\])

Clause 15, line 60:

?n = 3, ?part = \[plus, x, 1\], ?d = \[plus, 1, 0\], ?most = 5, ?next = 4

- derivative(3, \[plus, x, 1\], \[plus, 1, 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(3, \[plus, x, 1\], \[plus, 1, 0\])

Clause 15, line 60:

?n = 2, ?part = \[plus, x, 1\], ?d = \[plus, 1, 0\], ?most = 5, ?next = 3

- derivative(2, \[plus, x, 1\], \[plus, 1, 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(2, \[plus, x, 1\], \[plus, 1, 0\])

Clause 16, line 69:

?u = x, ?v = 1, ?n = 1, ?a = 1, ?b = 0, ?most = 5, ?next = 2

- part(\[plus, x, 1\])
- derivative(1, x, 1)
- derivative(1, 1, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### part(\[plus, x, 1\])

Clause 8, line 26:

?kind = times, ?u = \[plus, x, 1\], ?v = \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]

- part(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])

### derivative(1, x, 1)

Clause 15, line 60:

?n = 0, ?part = x, ?d = 1, ?most = 5, ?next = 1

- derivative(0, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### derivative(0, x, 1)

Clause 13, line 48:

- part(x)

### part(x)

Clause 8, line 26:

?kind = times, ?u = x, ?v = x

- part(\[times, x, x\])

### part(\[times, x, x\])

Clause 7, line 22:

?name = square, ?formula = \[times, x, x\]

- formula(square, \[times, x, x\])

### derivative(1, 1, 0)

Clause 15, line 60:

?n = 0, ?part = 1, ?d = 0, ?most = 5, ?next = 1

- derivative(0, 1, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### derivative(0, 1, 0)

Clause 14, line 52:

?part = 1

- part(1)
- 1 \!= x
- not fork(1)

### part(1)

Clause 9, line 30:

?kind = plus, ?u = x, ?v = 1

- part(\[plus, x, 1\])

### derivative(4, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])

Clause 18, line 89:

?u = \[plus, \[power, x, 2\], 2\], ?v = \[plus, \[power, x, 3\], 3\], ?n = 3, ?a = \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], ?b = \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\], ?most = 5, ?next = 4

- part(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])
- derivative(3, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(3, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### part(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])

Clause 9, line 30:

?kind = times, ?u = \[plus, x, 1\], ?v = \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]

- part(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])

### derivative(3, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])

Clause 16, line 69:

?u = \[power, x, 2\], ?v = 2, ?n = 2, ?a = \[times, \[times, 2, \[power, x, 1\]\], 1\], ?b = 0, ?most = 5, ?next = 3

- part(\[plus, \[power, x, 2\], 2\])
- derivative(2, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(2, 2, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### part(\[plus, \[power, x, 2\], 2\])

Clause 8, line 26:

?kind = times, ?u = \[plus, \[power, x, 2\], 2\], ?v = \[plus, \[power, x, 3\], 3\]

- part(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])

### derivative(2, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])

Clause 20, line 111:

?u = x, ?k = 2, ?n = 1, ?a = 1, ?most = 5, ?less = 1, ?next = 2

- part(\[power, x, 2\])
- derivative(1, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?k must be a number
- 1 = 2 - 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### part(\[power, x, 2\])

Clause 8, line 26:

?kind = plus, ?u = \[power, x, 2\], ?v = 2

- part(\[plus, \[power, x, 2\], 2\])

### derivative(2, 2, 0)

Clause 15, line 60:

?n = 1, ?part = 2, ?d = 0, ?most = 5, ?next = 2

- derivative(1, 2, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### derivative(1, 2, 0)

Clause 15, line 60:

?n = 0, ?part = 2, ?d = 0, ?most = 5, ?next = 1

- derivative(0, 2, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### derivative(0, 2, 0)

Clause 14, line 52:

?part = 2

- part(2)
- 2 \!= x
- not fork(2)

### part(2)

Clause 9, line 30:

?kind = plus, ?u = \[power, x, 2\], ?v = 2

- part(\[plus, \[power, x, 2\], 2\])

### derivative(3, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])

Clause 16, line 69:

?u = \[power, x, 3\], ?v = 3, ?n = 2, ?a = \[times, \[times, 3, \[power, x, 2\]\], 1\], ?b = 0, ?most = 5, ?next = 3

- part(\[plus, \[power, x, 3\], 3\])
- derivative(2, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(2, 3, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### part(\[plus, \[power, x, 3\], 3\])

Clause 9, line 30:

?kind = times, ?u = \[plus, \[power, x, 2\], 2\], ?v = \[plus, \[power, x, 3\], 3\]

- part(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])

### derivative(2, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])

Clause 20, line 111:

?u = x, ?k = 3, ?n = 1, ?a = 1, ?most = 5, ?less = 2, ?next = 2

- part(\[power, x, 3\])
- derivative(1, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?k must be a number
- 2 = 3 - 1
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### part(\[power, x, 3\])

Clause 8, line 26:

?kind = plus, ?u = \[power, x, 3\], ?v = 3

- part(\[plus, \[power, x, 3\], 3\])

### derivative(2, 3, 0)

Clause 15, line 60:

?n = 1, ?part = 3, ?d = 0, ?most = 5, ?next = 2

- derivative(1, 3, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### derivative(1, 3, 0)

Clause 15, line 60:

?n = 0, ?part = 3, ?d = 0, ?most = 5, ?next = 1

- derivative(0, 3, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### derivative(0, 3, 0)

Clause 14, line 52:

?part = 3

- part(3)
- 3 \!= x
- not fork(3)

### part(3)

Clause 9, line 30:

?kind = plus, ?u = x, ?v = 3

- part(\[plus, x, 3\])

### part(\[plus, x, 3\])

Clause 7, line 22:

?name = line, ?formula = \[plus, x, 3\]

- formula(line, \[plus, x, 3\])

### question 1(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])

Clause 23, line 138:

?name = logarithms, ?d = \[divide, \[divide, 1, x\], \[log, x\]\]

- answer(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])

### answer(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])

Clause 22, line 130:

?name = logarithms, ?formula = \[log, \[log, x\]\], ?most = 5, ?d = \[divide, \[divide, 1, x\], \[log, x\]\]

- formula(logarithms, \[log, \[log, x\]\])
- levels(5)
- derivative(5, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])

### derivative(5, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])

Clause 15, line 60:

?n = 4, ?part = \[log, \[log, x\]\], ?d = \[divide, \[divide, 1, x\], \[log, x\]\], ?most = 5, ?next = 5

- derivative(4, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(4, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])

Clause 21, line 122:

?u = \[log, x\], ?n = 3, ?a = \[divide, 1, x\], ?most = 5, ?next = 4

- part(\[log, \[log, x\]\])
- derivative(3, \[log, x\], \[divide, 1, x\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### part(\[log, \[log, x\]\])

Clause 7, line 22:

?name = logarithms, ?formula = \[log, \[log, x\]\]

- formula(logarithms, \[log, \[log, x\]\])

### derivative(3, \[log, x\], \[divide, 1, x\])

Clause 15, line 60:

?n = 2, ?part = \[log, x\], ?d = \[divide, 1, x\], ?most = 5, ?next = 3

- derivative(2, \[log, x\], \[divide, 1, x\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(2, \[log, x\], \[divide, 1, x\])

Clause 21, line 122:

?u = x, ?n = 1, ?a = 1, ?most = 5, ?next = 2

- part(\[log, x\])
- derivative(1, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### part(\[log, x\])

Clause 10, line 34:

?u = \[log, x\]

- part(\[log, \[log, x\]\])

### question 1(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])

Clause 23, line 138:

?name = square, ?d = \[plus, \[times, 1, x\], \[times, x, 1\]\]

- answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])

### answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])

Clause 22, line 130:

?name = square, ?formula = \[times, x, x\], ?most = 5, ?d = \[plus, \[times, 1, x\], \[times, x, 1\]\]

- formula(square, \[times, x, x\])
- levels(5)
- derivative(5, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])

### derivative(5, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])

Clause 15, line 60:

?n = 4, ?part = \[times, x, x\], ?d = \[plus, \[times, 1, x\], \[times, x, 1\]\], ?most = 5, ?next = 5

- derivative(4, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(4, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])

Clause 15, line 60:

?n = 3, ?part = \[times, x, x\], ?d = \[plus, \[times, 1, x\], \[times, x, 1\]\], ?most = 5, ?next = 4

- derivative(3, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(3, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])

Clause 15, line 60:

?n = 2, ?part = \[times, x, x\], ?d = \[plus, \[times, 1, x\], \[times, x, 1\]\], ?most = 5, ?next = 3

- derivative(2, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(2, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])

Clause 18, line 89:

?u = x, ?v = x, ?n = 1, ?a = 1, ?b = 1, ?most = 5, ?next = 2

- part(\[times, x, x\])
- derivative(1, x, 1)
- derivative(1, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### question 1(line, \[plus, 1, 0\])

Clause 23, line 138:

?name = line, ?d = \[plus, 1, 0\]

- answer(line, \[plus, 1, 0\])

### answer(line, \[plus, 1, 0\])

Clause 22, line 130:

?name = line, ?formula = \[plus, x, 3\], ?most = 5, ?d = \[plus, 1, 0\]

- formula(line, \[plus, x, 3\])
- levels(5)
- derivative(5, \[plus, x, 3\], \[plus, 1, 0\])

### derivative(5, \[plus, x, 3\], \[plus, 1, 0\])

Clause 15, line 60:

?n = 4, ?part = \[plus, x, 3\], ?d = \[plus, 1, 0\], ?most = 5, ?next = 5

- derivative(4, \[plus, x, 3\], \[plus, 1, 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(4, \[plus, x, 3\], \[plus, 1, 0\])

Clause 15, line 60:

?n = 3, ?part = \[plus, x, 3\], ?d = \[plus, 1, 0\], ?most = 5, ?next = 4

- derivative(3, \[plus, x, 3\], \[plus, 1, 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(3, \[plus, x, 3\], \[plus, 1, 0\])

Clause 15, line 60:

?n = 2, ?part = \[plus, x, 3\], ?d = \[plus, 1, 0\], ?most = 5, ?next = 3

- derivative(2, \[plus, x, 3\], \[plus, 1, 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(2, \[plus, x, 3\], \[plus, 1, 0\])

Clause 16, line 69:

?u = x, ?v = 3, ?n = 1, ?a = 1, ?b = 0, ?most = 5, ?next = 2

- part(\[plus, x, 3\])
- derivative(1, x, 1)
- derivative(1, 3, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### question 1(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

Clause 23, line 138:

?name = quotient, ?d = \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\]

- answer(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

### answer(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

Clause 22, line 130:

?name = quotient, ?formula = \[divide, y, \[minus, x, 1\]\], ?most = 5, ?d = \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\]

- formula(quotient, \[divide, y, \[minus, x, 1\]\])
- levels(5)
- derivative(5, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

### derivative(5, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

Clause 15, line 60:

?n = 4, ?part = \[divide, y, \[minus, x, 1\]\], ?d = \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\], ?most = 5, ?next = 5

- derivative(4, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(4, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

Clause 15, line 60:

?n = 3, ?part = \[divide, y, \[minus, x, 1\]\], ?d = \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\], ?most = 5, ?next = 4

- derivative(3, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(3, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

Clause 15, line 60:

?n = 2, ?part = \[divide, y, \[minus, x, 1\]\], ?d = \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\], ?most = 5, ?next = 3

- derivative(2, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(2, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

Clause 19, line 100:

?u = y, ?v = \[minus, x, 1\], ?n = 1, ?a = 0, ?b = \[minus, 1, 0\], ?most = 5, ?next = 2

- part(\[divide, y, \[minus, x, 1\]\])
- derivative(1, y, 0)
- derivative(1, \[minus, x, 1\], \[minus, 1, 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### part(\[divide, y, \[minus, x, 1\]\])

Clause 7, line 22:

?name = quotient, ?formula = \[divide, y, \[minus, x, 1\]\]

- formula(quotient, \[divide, y, \[minus, x, 1\]\])

### derivative(1, y, 0)

Clause 15, line 60:

?n = 0, ?part = y, ?d = 0, ?most = 5, ?next = 1

- derivative(0, y, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### derivative(0, y, 0)

Clause 14, line 52:

?part = y

- part(y)
- y \!= x
- not fork(y)

### part(y)

Clause 8, line 26:

?kind = divide, ?u = y, ?v = \[minus, x, 1\]

- part(\[divide, y, \[minus, x, 1\]\])

### derivative(1, \[minus, x, 1\], \[minus, 1, 0\])

Clause 17, line 78:

?u = x, ?v = 1, ?n = 0, ?a = 1, ?b = 0, ?most = 5, ?next = 1

- part(\[minus, x, 1\])
- derivative(0, x, 1)
- derivative(0, 1, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### part(\[minus, x, 1\])

Clause 9, line 30:

?kind = divide, ?u = y, ?v = \[minus, x, 1\]

- part(\[divide, y, \[minus, x, 1\]\])

### derivative(1, \[plus, x, 3\], \[plus, 1, 0\])

Clause 16, line 69:

?u = x, ?v = 3, ?n = 0, ?a = 1, ?b = 0, ?most = 5, ?next = 1

- part(\[plus, x, 3\])
- derivative(0, x, 1)
- derivative(0, 3, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### derivative(1, \[plus, x, 1\], \[plus, 1, 0\])

Clause 16, line 69:

?u = x, ?v = 1, ?n = 0, ?a = 1, ?b = 0, ?most = 5, ?next = 1

- part(\[plus, x, 1\])
- derivative(0, x, 1)
- derivative(0, 1, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### derivative(2, \[minus, x, 1\], \[minus, 1, 0\])

Clause 17, line 78:

?u = x, ?v = 1, ?n = 1, ?a = 1, ?b = 0, ?most = 5, ?next = 2

- part(\[minus, x, 1\])
- derivative(1, x, 1)
- derivative(1, 1, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### derivative(1, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])

Clause 18, line 89:

?u = x, ?v = x, ?n = 0, ?a = 1, ?b = 1, ?most = 5, ?next = 1

- part(\[times, x, x\])
- derivative(0, x, 1)
- derivative(0, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### derivative(1, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])

Clause 20, line 111:

?u = x, ?k = 2, ?n = 0, ?a = 1, ?most = 5, ?less = 1, ?next = 1

- part(\[power, x, 2\])
- derivative(0, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?k must be a number
- 1 = 2 - 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### derivative(1, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])

Clause 20, line 111:

?u = x, ?k = 3, ?n = 0, ?a = 1, ?most = 5, ?less = 2, ?next = 1

- part(\[power, x, 3\])
- derivative(0, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?k must be a number
- 2 = 3 - 1
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### derivative(1, \[log, x\], \[divide, 1, x\])

Clause 21, line 122:

?u = x, ?n = 0, ?a = 1, ?most = 5, ?next = 1

- part(\[log, x\])
- derivative(0, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5

### derivative(2, x, 1)

Clause 15, line 60:

?n = 1, ?part = x, ?d = 1, ?most = 5, ?next = 2

- derivative(1, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### derivative(2, y, 0)

Clause 15, line 60:

?n = 1, ?part = y, ?d = 0, ?most = 5, ?next = 2

- derivative(1, y, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### derivative(2, 1, 0)

Clause 15, line 60:

?n = 1, ?part = 1, ?d = 0, ?most = 5, ?next = 2

- derivative(1, 1, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### derivative(3, \[minus, x, 1\], \[minus, 1, 0\])

Clause 15, line 60:

?n = 2, ?part = \[minus, x, 1\], ?d = \[minus, 1, 0\], ?most = 5, ?next = 3

- derivative(2, \[minus, x, 1\], \[minus, 1, 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(3, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])

Clause 15, line 60:

?n = 2, ?part = \[power, x, 2\], ?d = \[times, \[times, 2, \[power, x, 1\]\], 1\], ?most = 5, ?next = 3

- derivative(2, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(3, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])

Clause 15, line 60:

?n = 2, ?part = \[power, x, 3\], ?d = \[times, \[times, 3, \[power, x, 2\]\], 1\], ?most = 5, ?next = 3

- derivative(2, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(2, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])

Clause 16, line 69:

?u = \[power, x, 2\], ?v = 2, ?n = 1, ?a = \[times, \[times, 2, \[power, x, 1\]\], 1\], ?b = 0, ?most = 5, ?next = 2

- part(\[plus, \[power, x, 2\], 2\])
- derivative(1, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(1, 2, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### derivative(2, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])

Clause 16, line 69:

?u = \[power, x, 3\], ?v = 3, ?n = 1, ?a = \[times, \[times, 3, \[power, x, 2\]\], 1\], ?b = 0, ?most = 5, ?next = 2

- part(\[plus, \[power, x, 3\], 3\])
- derivative(1, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(1, 3, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### derivative(3, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])

Clause 18, line 89:

?u = \[plus, \[power, x, 2\], 2\], ?v = \[plus, \[power, x, 3\], 3\], ?n = 2, ?a = \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], ?b = \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\], ?most = 5, ?next = 3

- part(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])
- derivative(2, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(2, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(2, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])

Clause 21, line 122:

?u = \[log, x\], ?n = 1, ?a = \[divide, 1, x\], ?most = 5, ?next = 2

- part(\[log, \[log, x\]\])
- derivative(1, \[log, x\], \[divide, 1, x\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5

### derivative(3, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])

Clause 21, line 122:

?u = \[log, x\], ?n = 2, ?a = \[divide, 1, x\], ?most = 5, ?next = 3

- part(\[log, \[log, x\]\])
- derivative(2, \[log, x\], \[divide, 1, x\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(3, x, 1)

Clause 15, line 60:

?n = 2, ?part = x, ?d = 1, ?most = 5, ?next = 3

- derivative(2, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(3, y, 0)

Clause 15, line 60:

?n = 2, ?part = y, ?d = 0, ?most = 5, ?next = 3

- derivative(2, y, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(3, 3, 0)

Clause 15, line 60:

?n = 2, ?part = 3, ?d = 0, ?most = 5, ?next = 3

- derivative(2, 3, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(3, 1, 0)

Clause 15, line 60:

?n = 2, ?part = 1, ?d = 0, ?most = 5, ?next = 3

- derivative(2, 1, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(3, 2, 0)

Clause 15, line 60:

?n = 2, ?part = 2, ?d = 0, ?most = 5, ?next = 3

- derivative(2, 2, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5

### derivative(4, \[minus, x, 1\], \[minus, 1, 0\])

Clause 15, line 60:

?n = 3, ?part = \[minus, x, 1\], ?d = \[minus, 1, 0\], ?most = 5, ?next = 4

- derivative(3, \[minus, x, 1\], \[minus, 1, 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(4, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])

Clause 15, line 60:

?n = 3, ?part = \[power, x, 2\], ?d = \[times, \[times, 2, \[power, x, 1\]\], 1\], ?most = 5, ?next = 4

- derivative(3, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(4, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])

Clause 15, line 60:

?n = 3, ?part = \[power, x, 3\], ?d = \[times, \[times, 3, \[power, x, 2\]\], 1\], ?most = 5, ?next = 4

- derivative(3, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(4, \[log, x\], \[divide, 1, x\])

Clause 15, line 60:

?n = 3, ?part = \[log, x\], ?d = \[divide, 1, x\], ?most = 5, ?next = 4

- derivative(3, \[log, x\], \[divide, 1, x\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(4, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])

Clause 15, line 60:

?n = 3, ?part = \[plus, \[power, x, 2\], 2\], ?d = \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], ?most = 5, ?next = 4

- derivative(3, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(4, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])

Clause 15, line 60:

?n = 3, ?part = \[plus, \[power, x, 3\], 3\], ?d = \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\], ?most = 5, ?next = 4

- derivative(3, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(5, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])

Clause 15, line 60:

?n = 4, ?part = \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], ?d = \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\], ?most = 5, ?next = 5

- derivative(4, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(4, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])

Clause 18, line 89:

?u = \[plus, x, 1\], ?v = \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], ?n = 3, ?a = \[plus, 1, 0\], ?b = \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\], ?most = 5, ?next = 4

- part(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])
- derivative(3, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(3, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(4, x, 1)

Clause 15, line 60:

?n = 3, ?part = x, ?d = 1, ?most = 5, ?next = 4

- derivative(3, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(4, y, 0)

Clause 15, line 60:

?n = 3, ?part = y, ?d = 0, ?most = 5, ?next = 4

- derivative(3, y, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(4, 3, 0)

Clause 15, line 60:

?n = 3, ?part = 3, ?d = 0, ?most = 5, ?next = 4

- derivative(3, 3, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(4, 1, 0)

Clause 15, line 60:

?n = 3, ?part = 1, ?d = 0, ?most = 5, ?next = 4

- derivative(3, 1, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(4, 2, 0)

Clause 15, line 60:

?n = 3, ?part = 2, ?d = 0, ?most = 5, ?next = 4

- derivative(3, 2, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 5

### derivative(5, \[plus, x, 1\], \[plus, 1, 0\])

Clause 15, line 60:

?n = 4, ?part = \[plus, x, 1\], ?d = \[plus, 1, 0\], ?most = 5, ?next = 5

- derivative(4, \[plus, x, 1\], \[plus, 1, 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(5, \[minus, x, 1\], \[minus, 1, 0\])

Clause 15, line 60:

?n = 4, ?part = \[minus, x, 1\], ?d = \[minus, 1, 0\], ?most = 5, ?next = 5

- derivative(4, \[minus, x, 1\], \[minus, 1, 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(5, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])

Clause 15, line 60:

?n = 4, ?part = \[power, x, 2\], ?d = \[times, \[times, 2, \[power, x, 1\]\], 1\], ?most = 5, ?next = 5

- derivative(4, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(5, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])

Clause 15, line 60:

?n = 4, ?part = \[power, x, 3\], ?d = \[times, \[times, 3, \[power, x, 2\]\], 1\], ?most = 5, ?next = 5

- derivative(4, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(5, \[log, x\], \[divide, 1, x\])

Clause 15, line 60:

?n = 4, ?part = \[log, x\], ?d = \[divide, 1, x\], ?most = 5, ?next = 5

- derivative(4, \[log, x\], \[divide, 1, x\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(5, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])

Clause 15, line 60:

?n = 4, ?part = \[plus, \[power, x, 2\], 2\], ?d = \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], ?most = 5, ?next = 5

- derivative(4, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(5, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])

Clause 15, line 60:

?n = 4, ?part = \[plus, \[power, x, 3\], 3\], ?d = \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\], ?most = 5, ?next = 5

- derivative(4, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(5, x, 1)

Clause 15, line 60:

?n = 4, ?part = x, ?d = 1, ?most = 5, ?next = 5

- derivative(4, x, 1)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(5, y, 0)

Clause 15, line 60:

?n = 4, ?part = y, ?d = 0, ?most = 5, ?next = 5

- derivative(4, y, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(5, 3, 0)

Clause 15, line 60:

?n = 4, ?part = 3, ?d = 0, ?most = 5, ?next = 5

- derivative(4, 3, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(5, 1, 0)

Clause 15, line 60:

?n = 4, ?part = 1, ?d = 0, ?most = 5, ?next = 5

- derivative(4, 1, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### derivative(5, 2, 0)

Clause 15, line 60:

?n = 4, ?part = 2, ?d = 0, ?most = 5, ?next = 5

- derivative(4, 2, 0)
- levels(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 5

### fork(\[times, x, x\])

Clause 11, line 38:

?kind = times, ?u = x, ?v = x

- part(\[times, x, x\])

### fork(\[plus, x, 3\])

Clause 11, line 38:

?kind = plus, ?u = x, ?v = 3

- part(\[plus, x, 3\])

### fork(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])

Clause 11, line 38:

?kind = times, ?u = \[plus, x, 1\], ?v = \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]

- part(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])

### fork(\[divide, y, \[minus, x, 1\]\])

Clause 11, line 38:

?kind = divide, ?u = y, ?v = \[minus, x, 1\]

- part(\[divide, y, \[minus, x, 1\]\])

### fork(\[plus, x, 1\])

Clause 11, line 38:

?kind = plus, ?u = x, ?v = 1

- part(\[plus, x, 1\])

### fork(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])

Clause 11, line 38:

?kind = times, ?u = \[plus, \[power, x, 2\], 2\], ?v = \[plus, \[power, x, 3\], 3\]

- part(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])

### fork(\[minus, x, 1\])

Clause 11, line 38:

?kind = minus, ?u = x, ?v = 1

- part(\[minus, x, 1\])

### fork(\[log, \[log, x\]\])

Clause 12, line 42:

?u = \[log, x\]

- part(\[log, \[log, x\]\])

### fork(\[log, x\])

Clause 12, line 42:

?u = x

- part(\[log, x\])

### fork(\[plus, \[power, x, 2\], 2\])

Clause 11, line 38:

?kind = plus, ?u = \[power, x, 2\], ?v = 2

- part(\[plus, \[power, x, 2\], 2\])

### fork(\[plus, \[power, x, 3\], 3\])

Clause 11, line 38:

?kind = plus, ?u = \[power, x, 3\], ?v = 3

- part(\[plus, \[power, x, 3\], 3\])

### fork(\[power, x, 2\])

Clause 11, line 38:

?kind = power, ?u = x, ?v = 2

- part(\[power, x, 2\])

### fork(\[power, x, 3\])

Clause 11, line 38:

?kind = power, ?u = x, ?v = 3

- part(\[power, x, 3\])

### check 1 holds(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])

Clause 25, line 144:

?name = product, ?d = \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\], ?formula = \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], ?any = ?A, `List0` = \[\[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\]\], `Total0` = 1

- answer(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- formula(product, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])
- every ?A for answer(product, ?A): \[\[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\]\]
- 1 = count(\[\[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\]\])
- 1 = 1

### check 1 holds(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])

Clause 25, line 144:

?name = logarithms, ?d = \[divide, \[divide, 1, x\], \[log, x\]\], ?formula = \[log, \[log, x\]\], ?any = ?A, `List0` = \[\[divide, \[divide, 1, x\], \[log, x\]\]\], `Total0` = 1

- answer(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])
- formula(logarithms, \[log, \[log, x\]\])
- every ?A for answer(logarithms, ?A): \[\[divide, \[divide, 1, x\], \[log, x\]\]\]
- 1 = count(\[\[divide, \[divide, 1, x\], \[log, x\]\]\])
- 1 = 1

### check 1 holds(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])

Clause 25, line 144:

?name = square, ?d = \[plus, \[times, 1, x\], \[times, x, 1\]\], ?formula = \[times, x, x\], ?any = ?A, `List0` = \[\[plus, \[times, 1, x\], \[times, x, 1\]\]\], `Total0` = 1

- answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])
- formula(square, \[times, x, x\])
- every ?A for answer(square, ?A): \[\[plus, \[times, 1, x\], \[times, x, 1\]\]\]
- 1 = count(\[\[plus, \[times, 1, x\], \[times, x, 1\]\]\])
- 1 = 1

### check 1 holds(line, \[plus, 1, 0\])

Clause 25, line 144:

?name = line, ?d = \[plus, 1, 0\], ?formula = \[plus, x, 3\], ?any = ?A, `List0` = \[\[plus, 1, 0\]\], `Total0` = 1

- answer(line, \[plus, 1, 0\])
- formula(line, \[plus, x, 3\])
- every ?A for answer(line, ?A): \[\[plus, 1, 0\]\]
- 1 = count(\[\[plus, 1, 0\]\])
- 1 = 1

### check 1 holds(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

Clause 25, line 144:

?name = quotient, ?d = \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\], ?formula = \[divide, y, \[minus, x, 1\]\], ?any = ?A, `List0` = \[\[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\]\], `Total0` = 1

- answer(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- formula(quotient, \[divide, y, \[minus, x, 1\]\])
- every ?A for answer(quotient, ?A): \[\[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\]\]
- 1 = count(\[\[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\]\])
- 1 = 1

### check 2 holds(1, x, x, 1)

Clause 29, line 151:

?a = 1, ?u = x, ?v = x, ?b = 1

- answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])
- answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])

## Derived facts

### question 1(?B, ?C)

- question 1(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- question 1(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])
- question 1(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])
- question 1(line, \[plus, 1, 0\])
- question 1(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

### answer(?B, ?C)

- answer(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- answer(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])
- answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])
- answer(line, \[plus, 1, 0\])
- answer(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

### derivative(?B, ?C, ?D)

- derivative(0, x, 1)
- derivative(0, y, 0)
- derivative(0, 3, 0)
- derivative(0, 1, 0)
- derivative(0, 2, 0)
- derivative(1, x, 1)
- derivative(1, y, 0)
- derivative(1, 3, 0)
- derivative(1, 1, 0)
- derivative(1, 2, 0)
- derivative(1, \[plus, x, 3\], \[plus, 1, 0\])
- derivative(2, \[plus, x, 3\], \[plus, 1, 0\])
- derivative(1, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(2, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(1, \[minus, x, 1\], \[minus, 1, 0\])
- derivative(2, \[minus, x, 1\], \[minus, 1, 0\])
- derivative(1, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- derivative(2, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- derivative(2, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- derivative(1, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(2, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(1, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(2, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(1, \[log, x\], \[divide, 1, x\])
- derivative(2, \[log, x\], \[divide, 1, x\])
- derivative(2, x, 1)
- derivative(2, y, 0)
- derivative(2, 3, 0)
- derivative(2, 1, 0)
- derivative(2, 2, 0)
- derivative(3, \[plus, x, 3\], \[plus, 1, 0\])
- derivative(3, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(3, \[minus, x, 1\], \[minus, 1, 0\])
- derivative(3, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- derivative(3, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- derivative(3, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(3, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(3, \[log, x\], \[divide, 1, x\])
- derivative(2, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(3, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(2, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- derivative(3, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- derivative(3, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])
- derivative(4, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])
- derivative(2, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])
- derivative(3, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])
- derivative(4, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])
- derivative(3, x, 1)
- derivative(3, y, 0)
- derivative(3, 3, 0)
- derivative(3, 1, 0)
- derivative(3, 2, 0)
- derivative(4, \[plus, x, 3\], \[plus, 1, 0\])
- derivative(4, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(4, \[minus, x, 1\], \[minus, 1, 0\])
- derivative(4, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- derivative(4, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- derivative(4, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(4, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(4, \[log, x\], \[divide, 1, x\])
- derivative(4, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(4, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- derivative(5, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])
- derivative(5, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])
- derivative(4, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- derivative(5, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- derivative(4, x, 1)
- derivative(4, y, 0)
- derivative(4, 3, 0)
- derivative(4, 1, 0)
- derivative(4, 2, 0)
- derivative(5, \[plus, x, 3\], \[plus, 1, 0\])
- derivative(5, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(5, \[minus, x, 1\], \[minus, 1, 0\])
- derivative(5, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- derivative(5, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- derivative(5, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(5, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(5, \[log, x\], \[divide, 1, x\])
- derivative(5, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(5, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- derivative(5, x, 1)
- derivative(5, y, 0)
- derivative(5, 3, 0)
- derivative(5, 1, 0)
- derivative(5, 2, 0)

### part(?B)

- part(\[times, x, x\])
- part(\[plus, x, 3\])
- part(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])
- part(\[log, \[log, x\]\])
- part(\[divide, y, \[minus, x, 1\]\])
- part(x)
- part(\[plus, x, 1\])
- part(y)
- part(3)
- part(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])
- part(\[minus, x, 1\])
- part(1)
- part(\[log, x\])
- part(\[plus, \[power, x, 2\], 2\])
- part(\[plus, \[power, x, 3\], 3\])
- part(2)
- part(\[power, x, 2\])
- part(\[power, x, 3\])

### fork(?B)

- fork(\[times, x, x\])
- fork(\[plus, x, 3\])
- fork(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])
- fork(\[divide, y, \[minus, x, 1\]\])
- fork(\[plus, x, 1\])
- fork(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])
- fork(\[minus, x, 1\])
- fork(\[log, \[log, x\]\])
- fork(\[log, x\])
- fork(\[plus, \[power, x, 2\], 2\])
- fork(\[plus, \[power, x, 3\], 3\])
- fork(\[power, x, 2\])
- fork(\[power, x, 3\])

### check 1 holds(?B, ?C)

- check 1 holds(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- check 1 holds(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])
- check 1 holds(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])
- check 1 holds(line, \[plus, 1, 0\])
- check 1 holds(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

### check 1 fails(?B, ?C)

No answers.

### check 2 holds(?B, ?C, ?D, ?E)

- check 2 holds(1, x, x, 1)

### check 2 fails(?B, ?C, ?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- question 1(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])
- question 1(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])
- question 1(line, \[plus, 1, 0\])
- question 1(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

### answer(?C, ?D)

- answer(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- answer(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])
- answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])
- answer(line, \[plus, 1, 0\])
- answer(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

### derivative(5, \[times, x, x\], ?E)

- derivative(5, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])

### derivative(5, \[plus, x, 3\], ?E)

- derivative(5, \[plus, x, 3\], \[plus, 1, 0\])

### derivative(5, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], ?E)

- derivative(5, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])

### derivative(5, \[log, \[log, x\]\], ?E)

- derivative(5, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])

### derivative(5, \[divide, y, \[minus, x, 1\]\], ?E)

- derivative(5, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

### part(x)

Yes.

### part(?F)

- part(\[times, x, x\])
- part(\[plus, x, 3\])
- part(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])
- part(\[log, \[log, x\]\])
- part(\[divide, y, \[minus, x, 1\]\])
- part(x)
- part(\[plus, x, 1\])
- part(y)
- part(3)
- part(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])
- part(\[minus, x, 1\])
- part(1)
- part(\[log, x\])
- part(\[plus, \[power, x, 2\], 2\])
- part(\[plus, \[power, x, 3\], 3\])
- part(2)
- part(\[power, x, 2\])
- part(\[power, x, 3\])

### fork(\[times, x, x\])

Yes.

### fork(\[plus, x, 3\])

Yes.

### fork(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])

Yes.

### fork(\[log, \[log, x\]\])

Yes.

### fork(\[divide, y, \[minus, x, 1\]\])

Yes.

### fork(\[plus, x, 1\])

Yes.

### fork(y)

No.

### fork(3)

No.

### fork(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])

Yes.

### fork(\[minus, x, 1\])

Yes.

### fork(1)

No.

### fork(\[log, x\])

Yes.

### fork(\[plus, \[power, x, 2\], 2\])

Yes.

### fork(\[plus, \[power, x, 3\], 3\])

Yes.

### fork(2)

No.

### fork(\[power, x, 2\])

Yes.

### fork(\[power, x, 3\])

Yes.

### derivative(?G, ?H, ?I)

- derivative(0, x, 1)
- derivative(0, y, 0)
- derivative(0, 3, 0)
- derivative(0, 1, 0)
- derivative(0, 2, 0)
- derivative(1, x, 1)
- derivative(1, y, 0)
- derivative(1, 3, 0)
- derivative(1, 1, 0)
- derivative(1, 2, 0)
- derivative(1, \[plus, x, 3\], \[plus, 1, 0\])
- derivative(2, \[plus, x, 3\], \[plus, 1, 0\])
- derivative(1, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(2, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(1, \[minus, x, 1\], \[minus, 1, 0\])
- derivative(2, \[minus, x, 1\], \[minus, 1, 0\])
- derivative(1, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- derivative(2, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- derivative(2, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- derivative(1, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(2, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(1, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(2, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(1, \[log, x\], \[divide, 1, x\])
- derivative(2, \[log, x\], \[divide, 1, x\])
- derivative(2, x, 1)
- derivative(2, y, 0)
- derivative(2, 3, 0)
- derivative(2, 1, 0)
- derivative(2, 2, 0)
- derivative(3, \[plus, x, 3\], \[plus, 1, 0\])
- derivative(3, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(3, \[minus, x, 1\], \[minus, 1, 0\])
- derivative(3, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- derivative(3, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- derivative(3, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(3, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(3, \[log, x\], \[divide, 1, x\])
- derivative(2, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(3, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(2, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- derivative(3, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- derivative(3, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])
- derivative(4, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])
- derivative(2, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])
- derivative(3, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])
- derivative(4, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])
- derivative(3, x, 1)
- derivative(3, y, 0)
- derivative(3, 3, 0)
- derivative(3, 1, 0)
- derivative(3, 2, 0)
- derivative(4, \[plus, x, 3\], \[plus, 1, 0\])
- derivative(4, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(4, \[minus, x, 1\], \[minus, 1, 0\])
- derivative(4, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- derivative(4, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- derivative(4, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(4, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(4, \[log, x\], \[divide, 1, x\])
- derivative(4, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(4, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- derivative(5, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])
- derivative(5, \[log, \[log, x\]\], \[divide, \[divide, 1, x\], \[log, x\]\])
- derivative(4, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- derivative(5, \[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- derivative(4, x, 1)
- derivative(4, y, 0)
- derivative(4, 3, 0)
- derivative(4, 1, 0)
- derivative(4, 2, 0)
- derivative(5, \[plus, x, 3\], \[plus, 1, 0\])
- derivative(5, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(5, \[minus, x, 1\], \[minus, 1, 0\])
- derivative(5, \[times, x, x\], \[plus, \[times, 1, x\], \[times, x, 1\]\])
- derivative(5, \[divide, y, \[minus, x, 1\]\], \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])
- derivative(5, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(5, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(5, \[log, x\], \[divide, 1, x\])
- derivative(5, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(5, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])
- derivative(5, x, 1)
- derivative(5, y, 0)
- derivative(5, 3, 0)
- derivative(5, 1, 0)
- derivative(5, 2, 0)

### part(\[plus, ?J, ?K\])

- part(\[plus, x, 3\])
- part(\[plus, x, 1\])
- part(\[plus, \[power, x, 2\], 2\])
- part(\[plus, \[power, x, 3\], 3\])

### derivative(?L, x, ?M)

- derivative(0, x, 1)
- derivative(1, x, 1)
- derivative(2, x, 1)
- derivative(3, x, 1)
- derivative(4, x, 1)
- derivative(5, x, 1)

### derivative(0, 3, ?N)

- derivative(0, 3, 0)

### derivative(1, 3, ?N)

- derivative(1, 3, 0)

### derivative(2, 3, ?N)

- derivative(2, 3, 0)

### derivative(3, 3, ?N)

- derivative(3, 3, 0)

### derivative(4, 3, ?N)

- derivative(4, 3, 0)

### derivative(5, 3, ?N)

- derivative(5, 3, 0)

### derivative(0, 1, ?N)

- derivative(0, 1, 0)

### derivative(1, 1, ?N)

- derivative(1, 1, 0)

### derivative(2, 1, ?N)

- derivative(2, 1, 0)

### derivative(3, 1, ?N)

- derivative(3, 1, 0)

### derivative(4, 1, ?N)

- derivative(4, 1, 0)

### derivative(5, 1, ?N)

- derivative(5, 1, 0)

### derivative(?L, \[power, x, 2\], ?M)

- derivative(1, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(2, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(3, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(4, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])
- derivative(5, \[power, x, 2\], \[times, \[times, 2, \[power, x, 1\]\], 1\])

### derivative(1, 2, ?N)

- derivative(1, 2, 0)

### derivative(2, 2, ?N)

- derivative(2, 2, 0)

### derivative(3, 2, ?N)

- derivative(3, 2, 0)

### derivative(4, 2, ?N)

- derivative(4, 2, 0)

### derivative(5, 2, ?N)

- derivative(5, 2, 0)

### derivative(?L, \[power, x, 3\], ?M)

- derivative(1, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(2, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(3, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(4, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])
- derivative(5, \[power, x, 3\], \[times, \[times, 3, \[power, x, 2\]\], 1\])

### part(\[minus, ?O, ?P\])

- part(\[minus, x, 1\])

### part(\[times, ?Q, ?R\])

- part(\[times, x, x\])
- part(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])
- part(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])

### derivative(0, x, ?S)

- derivative(0, x, 1)

### derivative(1, x, ?S)

- derivative(1, x, 1)

### derivative(2, x, ?S)

- derivative(2, x, 1)

### derivative(3, x, ?S)

- derivative(3, x, 1)

### derivative(4, x, ?S)

- derivative(4, x, 1)

### derivative(5, x, ?S)

- derivative(5, x, 1)

### derivative(?T, \[plus, x, 1\], ?U)

- derivative(1, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(2, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(3, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(4, \[plus, x, 1\], \[plus, 1, 0\])
- derivative(5, \[plus, x, 1\], \[plus, 1, 0\])

### derivative(1, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], ?S)

No answers.

### derivative(2, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], ?S)

No answers.

### derivative(3, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], ?S)

- derivative(3, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])

### derivative(4, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], ?S)

- derivative(4, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])

### derivative(5, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], ?S)

- derivative(5, \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\])

### derivative(?T, \[plus, \[power, x, 2\], 2\], ?U)

- derivative(2, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(3, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(4, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])
- derivative(5, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\])

### derivative(2, \[plus, \[power, x, 3\], 3\], ?S)

- derivative(2, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])

### derivative(3, \[plus, \[power, x, 3\], 3\], ?S)

- derivative(3, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])

### derivative(4, \[plus, \[power, x, 3\], 3\], ?S)

- derivative(4, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])

### derivative(5, \[plus, \[power, x, 3\], 3\], ?S)

- derivative(5, \[plus, \[power, x, 3\], 3\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\])

### part(\[divide, ?V, ?W\])

- part(\[divide, y, \[minus, x, 1\]\])

### derivative(?X, y, ?Y)

- derivative(0, y, 0)
- derivative(1, y, 0)
- derivative(2, y, 0)
- derivative(3, y, 0)
- derivative(4, y, 0)
- derivative(5, y, 0)

### derivative(0, \[minus, x, 1\], ?Z)

No answers.

### derivative(1, \[minus, x, 1\], ?Z)

- derivative(1, \[minus, x, 1\], \[minus, 1, 0\])

### derivative(2, \[minus, x, 1\], ?Z)

- derivative(2, \[minus, x, 1\], \[minus, 1, 0\])

### derivative(3, \[minus, x, 1\], ?Z)

- derivative(3, \[minus, x, 1\], \[minus, 1, 0\])

### derivative(4, \[minus, x, 1\], ?Z)

- derivative(4, \[minus, x, 1\], \[minus, 1, 0\])

### derivative(5, \[minus, x, 1\], ?Z)

- derivative(5, \[minus, x, 1\], \[minus, 1, 0\])

### part(\[power, ?A1, ?B1\])

- part(\[power, x, 2\])
- part(\[power, x, 3\])

### part(\[log, ?C1\])

- part(\[log, \[log, x\]\])
- part(\[log, x\])

### derivative(?D1, \[log, x\], ?E1)

- derivative(1, \[log, x\], \[divide, 1, x\])
- derivative(2, \[log, x\], \[divide, 1, x\])
- derivative(3, \[log, x\], \[divide, 1, x\])
- derivative(4, \[log, x\], \[divide, 1, x\])
- derivative(5, \[log, x\], \[divide, 1, x\])

### part(\[?F1, ?G1, ?H1\])

- part(\[times, x, x\])
- part(\[plus, x, 3\])
- part(\[times, \[plus, x, 1\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\])
- part(\[divide, y, \[minus, x, 1\]\])
- part(\[plus, x, 1\])
- part(\[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\])
- part(\[minus, x, 1\])
- part(\[plus, \[power, x, 2\], 2\])
- part(\[plus, \[power, x, 3\], 3\])
- part(\[power, x, 2\])
- part(\[power, x, 3\])

### check 1 holds(?I1, ?J1)

- check 1 holds(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])
- check 1 holds(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])
- check 1 holds(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])
- check 1 holds(line, \[plus, 1, 0\])
- check 1 holds(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

### answer(product, ?K1)

- answer(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])

### md:count(\[\[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\]\], ?L1)

- md:count(\[\[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\]\], 1)

### answer(logarithms, ?K1)

- answer(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])

### md:count(\[\[divide, \[divide, 1, x\], \[log, x\]\]\], ?L1)

- md:count(\[\[divide, \[divide, 1, x\], \[log, x\]\]\], 1)

### answer(square, ?K1)

- answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])

### md:count(\[\[plus, \[times, 1, x\], \[times, x, 1\]\]\], ?L1)

- md:count(\[\[plus, \[times, 1, x\], \[times, x, 1\]\]\], 1)

### answer(line, ?K1)

- answer(line, \[plus, 1, 0\])

### md:count(\[\[plus, 1, 0\]\], ?L1)

- md:count(\[\[plus, 1, 0\]\], 1)

### answer(quotient, ?K1)

- answer(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

### md:count(\[\[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\]\], ?L1)

- md:count(\[\[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\]\], 1)

### check 1 fails(?M1, ?N1)

No answers.

### check 1 holds(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])

Yes.

### check 1 holds(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])

Yes.

### check 1 holds(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])

Yes.

### check 1 holds(line, \[plus, 1, 0\])

Yes.

### check 1 holds(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

Yes.

### check 2 holds(?O1, ?P1, ?Q1, ?R1)

- check 2 holds(1, x, x, 1)

### answer(square, \[plus, \[times, ?S1, ?T1\], \[times, ?U1, ?V1\]\])

- answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])

### answer(square, \[plus, \[times, 1, x\], \[times, x, 1\]\])

Yes.

### check 2 fails(?W1, ?X1, ?Y1, ?Z1)

No answers.

### check 2 holds(1, x, x, 1)

Yes.

### answer(line, \[plus, 1, 0\])

Yes.

### answer(logarithms, \[divide, \[divide, 1, x\], \[log, x\]\])

Yes.

### answer(quotient, \[divide, \[minus, \[times, 0, \[minus, x, 1\]\], \[times, y, \[minus, 1, 0\]\]\], \[power, \[minus, x, 1\], 2\]\])

Yes.

### answer(product, \[plus, \[times, \[plus, 1, 0\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[power, x, 3\], 3\]\]\], \[times, \[plus, x, 1\], \[plus, \[times, \[plus, \[times, \[times, 2, \[power, x, 1\]\], 1\], 0\], \[plus, \[power, x, 3\], 3\]\], \[times, \[plus, \[power, x, 2\], 2\], \[plus, \[times, \[times, 3, \[power, x, 2\]\], 1\], 0\]\]\]\]\])

Yes.
