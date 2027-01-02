# Proof in Logic Markdown

## Answers

### result(?value)

- result(12)

### value(1, ?name, ?value)

- value(1, a, 2)
- value(1, b, 3)
- value(1, c, 10)
- value(1, d, 4)
- value(1, difference, 6)
- value(1, product, 6)

## Check results

### result(?value)

- [x] result(12)

## Steps

### question 1(12)

Clause 15, line 73:

?value = 12

- result(12)

### result(12)

Clause 14, line 66:

?name = total, ?value = 12

- top(total)
- value(2, total, 12)

### value(2, total, 12)

Clause 11, line 39:

?name = total, ?left = product, ?right = difference, ?n = 1, ?l = 6, ?r = 6, ?next = 2, ?value = 12

- node(total, plus, product, difference)
- value(1, product, 6)
- value(1, difference, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 2
- ?l must be a number
- ?r must be a number
- 12 = 6 + 6

### value(1, product, 6)

Clause 13, line 57:

?name = product, ?left = a, ?right = b, ?n = 0, ?l = 2, ?r = 3, ?next = 1, ?value = 6

- node(product, times, a, b)
- value(0, a, 2)
- value(0, b, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 2
- ?l must be a number
- ?r must be a number
- 6 = 2 \* 3

### value(0, a, 2)

Clause 9, line 27:

?name = a, ?number = 2

- leaf(a, 2)

### value(0, b, 3)

Clause 9, line 27:

?name = b, ?number = 3

- leaf(b, 3)

### value(1, difference, 6)

Clause 12, line 48:

?name = difference, ?left = c, ?right = d, ?n = 0, ?l = 10, ?r = 4, ?next = 1, ?value = 6

- node(difference, minus, c, d)
- value(0, c, 10)
- value(0, d, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 2
- ?l must be a number
- ?r must be a number
- 6 = 10 - 4

### value(0, c, 10)

Clause 9, line 27:

?name = c, ?number = 10

- leaf(c, 10)

### value(0, d, 4)

Clause 9, line 27:

?name = d, ?number = 4

- leaf(d, 4)

### value(1, a, 2)

Clause 10, line 33:

?n = 0, ?name = a, ?value = 2, ?next = 1

- value(0, a, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 2

### value(1, b, 3)

Clause 10, line 33:

?n = 0, ?name = b, ?value = 3, ?next = 1

- value(0, b, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 2

### value(1, c, 10)

Clause 10, line 33:

?n = 0, ?name = c, ?value = 10, ?next = 1

- value(0, c, 10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 2

### value(1, d, 4)

Clause 10, line 33:

?n = 0, ?name = d, ?value = 4, ?next = 1

- value(0, d, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 2

### value(2, difference, 6)

Clause 12, line 48:

?name = difference, ?left = c, ?right = d, ?n = 1, ?l = 10, ?r = 4, ?next = 2, ?value = 6

- node(difference, minus, c, d)
- value(1, c, 10)
- value(1, d, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 2
- ?l must be a number
- ?r must be a number
- 6 = 10 - 4

### value(2, product, 6)

Clause 13, line 57:

?name = product, ?left = a, ?right = b, ?n = 1, ?l = 2, ?r = 3, ?next = 2, ?value = 6

- node(product, times, a, b)
- value(1, a, 2)
- value(1, b, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 2
- ?l must be a number
- ?r must be a number
- 6 = 2 \* 3

### value(2, a, 2)

Clause 10, line 33:

?n = 1, ?name = a, ?value = 2, ?next = 2

- value(1, a, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 2

### value(2, b, 3)

Clause 10, line 33:

?n = 1, ?name = b, ?value = 3, ?next = 2

- value(1, b, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 2

### value(2, c, 10)

Clause 10, line 33:

?n = 1, ?name = c, ?value = 10, ?next = 2

- value(1, c, 10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 2

### value(2, d, 4)

Clause 10, line 33:

?n = 1, ?name = d, ?value = 4, ?next = 2

- value(1, d, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 2

### question 2(a, 2)

Clause 17, line 74:

?name = a, ?value = 2

- value(1, a, 2)

### question 2(b, 3)

Clause 17, line 74:

?name = b, ?value = 3

- value(1, b, 3)

### question 2(c, 10)

Clause 17, line 74:

?name = c, ?value = 10

- value(1, c, 10)

### question 2(d, 4)

Clause 17, line 74:

?name = d, ?value = 4

- value(1, d, 4)

### question 2(difference, 6)

Clause 17, line 74:

?name = difference, ?value = 6

- value(1, difference, 6)

### question 2(product, 6)

Clause 17, line 74:

?name = product, ?value = 6

- value(1, product, 6)

### check 1 holds(12)

Clause 19, line 80:

?value = 12, ?a = 2, ?b = 3, ?c = 10, ?d = 4

- result(12)
- leaf(a, 2)
- leaf(b, 3)
- leaf(c, 10)
- leaf(d, 4)
- ?value must be a number
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- 12 = 2 \* 3 + 10 - 4

## Derived facts

### question 1(?A)

- question 1(12)

### result(?A)

- result(12)

### value(?A, ?B, ?C)

- value(0, a, 2)
- value(0, b, 3)
- value(0, c, 10)
- value(0, d, 4)
- value(1, a, 2)
- value(1, b, 3)
- value(1, c, 10)
- value(1, d, 4)
- value(1, difference, 6)
- value(2, difference, 6)
- value(1, product, 6)
- value(2, product, 6)
- value(2, a, 2)
- value(2, b, 3)
- value(2, c, 10)
- value(2, d, 4)
- value(2, total, 12)

### question 2(?A, ?B)

- question 2(a, 2)
- question 2(b, 3)
- question 2(c, 10)
- question 2(d, 4)
- question 2(difference, 6)
- question 2(product, 6)

### check 1 holds(?A)

- check 1 holds(12)

### check 1 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(12)

### result(?B)

- result(12)

### value(2, total, ?C)

- value(2, total, 12)

### value(?D, ?E, ?F)

- value(0, a, 2)
- value(0, b, 3)
- value(0, c, 10)
- value(0, d, 4)
- value(1, a, 2)
- value(1, b, 3)
- value(1, c, 10)
- value(1, d, 4)
- value(1, difference, 6)
- value(2, difference, 6)
- value(1, product, 6)
- value(2, product, 6)
- value(2, a, 2)
- value(2, b, 3)
- value(2, c, 10)
- value(2, d, 4)
- value(2, total, 12)

### value(?G, product, ?H)

- value(1, product, 6)
- value(2, product, 6)

### value(1, difference, ?I)

- value(1, difference, 6)

### value(2, difference, ?I)

- value(2, difference, 6)

### value(?J, c, ?K)

- value(0, c, 10)
- value(1, c, 10)
- value(2, c, 10)

### value(0, d, ?L)

- value(0, d, 4)

### value(1, d, ?L)

- value(1, d, 4)

### value(2, d, ?L)

- value(2, d, 4)

### value(?M, a, ?N)

- value(0, a, 2)
- value(1, a, 2)
- value(2, a, 2)

### value(0, b, ?O)

- value(0, b, 3)

### value(1, b, ?O)

- value(1, b, 3)

### value(2, b, ?O)

- value(2, b, 3)

### question 2(?P, ?Q)

- question 2(a, 2)
- question 2(b, 3)
- question 2(c, 10)
- question 2(d, 4)
- question 2(difference, 6)
- question 2(product, 6)

### value(1, ?R, ?S)

- value(1, a, 2)
- value(1, b, 3)
- value(1, c, 10)
- value(1, d, 4)
- value(1, difference, 6)
- value(1, product, 6)

### check 1 holds(?T)

- check 1 holds(12)

### check 1 fails(?U)

No answers.

### check 1 holds(12)

Yes.

### result(12)

Yes.

### value(1, product, 6)

Yes.

### value(1, difference, 6)

Yes.

### value(1, a, 2)

Yes.
