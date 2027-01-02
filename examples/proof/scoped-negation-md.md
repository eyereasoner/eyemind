# Proof in Logic Markdown

## Answers

### hold(?order, ?reason)

- hold(order 2, address check)

### ship(?order)

- ship(order 1)

## Check results

### ship(?order)

- [x] ship(order 1)

### hold(?order, ?reason)

- [x] hold(order 2, address check)

## Steps

### question 1(order 2, address check)

Clause 10, line 35:

?order = order 2, ?reason = address check

- hold(order 2, address check)

### hold(order 2, address check)

Clause 7, line 20:

?order = order 2

- address(order 2, unverified)

### question 2(order 1)

Clause 12, line 36:

?order = order 1

- ship(order 1)

### ship(order 1)

Clause 9, line 28:

?order = order 1

- status(order 1, paid)
- not held(order 1)

### held(order 2)

Clause 8, line 24:

?order = order 2, ?reason = address check

- hold(order 2, address check)

### check 1 holds(order 1)

Clause 14, line 42:

?order = order 1

- ship(order 1)
- address(order 1, verified)
- status(order 1, paid)

### check 2 holds(order 2, address check)

Clause 18, line 47:

?order = order 2, ?reason = address check, `List0` = "\[\]", `Total0` = 0

- hold(order 2, address check)
- every "\[\]" for ship(order 2): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A, ?B)

- question 1(order 2, address check)

### hold(?A, ?B)

- hold(order 2, address check)

### question 2(?A)

- question 2(order 1)

### ship(?A)

- ship(order 1)

### held(?A)

- held(order 2)

### check 1 holds(?A)

- check 1 holds(order 1)

### check 1 fails(?A)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(order 2, address check)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(order 2, address check)

### hold(?C, ?D)

- hold(order 2, address check)

### question 2(?E)

- question 2(order 1)

### ship(?F)

- ship(order 1)

### held(order 1)

No.

### held(order 2)

Yes.

### check 1 holds(?G)

- check 1 holds(order 1)

### check 1 fails(?H)

No answers.

### check 1 holds(order 1)

Yes.

### check 2 holds(?I, ?J)

- check 2 holds(order 2, address check)

### ship(order 2)

No.

### md:count("\[\]", ?K)

- md:count("\[\]", 0)

### check 2 fails(?L, ?M)

No answers.

### check 2 holds(order 2, address check)

Yes.

### hold(order 2, address check)

Yes.

### ship(order 1)

Yes.

### ship(order 3)

No.
