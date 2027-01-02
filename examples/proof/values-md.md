# Proof in Logic Markdown

## Answers

### value(?record, "42")

- value(shirt, "42")

### value(?record, 42)

- value(answer, 42)
- value(price, 42)

### value(?record, ?value)

- value(shirt, "42")
- value(answer, 42)
- value(price, 42)
- value(basket, \[42\])

### same(?one, ?other)

- same(answer, price)
- same(price, answer)

### label(?city, ?name)

- label([Brussels], Bruxelles)

## Check results

### same(?one, ?other)

- [x] same(answer, price)
- [x] same(price, answer)

## Steps

### question 1(shirt)

Clause 7, line 27:

?record = shirt

- value(shirt, "42")

### question 2(answer)

Clause 9, line 28:

?record = answer

- value(answer, 42)

### question 2(price)

Clause 9, line 28:

?record = price

- value(price, 42)

### question 3(shirt, "42")

Clause 11, line 29:

?record = shirt, ?value = "42"

- value(shirt, "42")

### question 3(answer, 42)

Clause 11, line 29:

?record = answer, ?value = 42

- value(answer, 42)

### question 3(price, 42)

Clause 11, line 29:

?record = price, ?value = 42

- value(price, 42)

### question 3(basket, \[42\])

Clause 11, line 29:

?record = basket, ?value = \[42\]

- value(basket, \[42\])

### question 4(answer, price)

Clause 13, line 30:

?one = answer, ?other = price

- same(answer, price)

### same(answer, price)

Clause 6, line 19:

?one = answer, ?value = 42, ?other = price

- value(answer, 42)
- value(price, 42)
- answer \!= price

### question 4(price, answer)

Clause 13, line 30:

?one = price, ?other = answer

- same(price, answer)

### same(price, answer)

Clause 6, line 19:

?one = price, ?value = 42, ?other = answer

- value(price, 42)
- value(answer, 42)
- price \!= answer

### question 5([Brussels], Bruxelles)

Clause 15, line 31:

?city = [Brussels], ?name = Bruxelles

- label([Brussels], Bruxelles)

### check 1 holds(answer, price)

Clause 17, line 37:

?one = answer, ?other = price, ?value = 42

- same(answer, price)
- value(answer, 42)
- same(price, answer)
- answer \!= shirt
- answer \!= price

### check 1 holds(price, answer)

Clause 17, line 37:

?one = price, ?other = answer, ?value = 42

- same(price, answer)
- value(price, 42)
- same(answer, price)
- price \!= shirt
- price \!= answer

## Derived facts

### question 1(?A)

- question 1(shirt)

### question 2(?A)

- question 2(answer)
- question 2(price)

### question 3(?A, ?B)

- question 3(shirt, "42")
- question 3(answer, 42)
- question 3(price, 42)
- question 3(basket, \[42\])

### question 4(?A, ?B)

- question 4(answer, price)
- question 4(price, answer)

### same(?A, ?B)

- same(answer, price)
- same(price, answer)

### question 5(?A, ?B)

- question 5([Brussels], Bruxelles)

### check 1 holds(?A, ?B)

- check 1 holds(answer, price)
- check 1 holds(price, answer)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A)

- question 1(shirt)

### question 2(?B)

- question 2(answer)
- question 2(price)

### question 3(?C, ?D)

- question 3(shirt, "42")
- question 3(answer, 42)
- question 3(price, 42)
- question 3(basket, \[42\])

### question 4(?E, ?F)

- question 4(answer, price)
- question 4(price, answer)

### same(?G, ?H)

- same(answer, price)
- same(price, answer)

### question 5(?I, ?J)

- question 5([Brussels], Bruxelles)

### check 1 holds(?K, ?L)

- check 1 holds(answer, price)
- check 1 holds(price, answer)

### same(price, answer)

Yes.

### same(answer, price)

Yes.

### check 1 fails(?M, ?N)

No answers.

### check 1 holds(answer, price)

Yes.

### check 1 holds(price, answer)

Yes.

### same(shirt, answer)

No.

### same(answer, basket)

No.

[Brussels]: https://example.org/city/Brussels
