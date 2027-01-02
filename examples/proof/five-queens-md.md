# Proof in Logic Markdown

## Answers

### queens(?a, ?b, ?c, ?d, ?e)

- queens(1, 3, 5, 2, 4)
- queens(1, 4, 2, 5, 3)
- queens(2, 4, 1, 3, 5)
- queens(2, 5, 3, 1, 4)
- queens(3, 1, 4, 2, 5)
- queens(3, 5, 2, 4, 1)
- queens(4, 1, 3, 5, 2)
- queens(4, 2, 5, 3, 1)
- queens(5, 2, 4, 1, 3)
- queens(5, 3, 1, 4, 2)

### placements(?number)

- placements(10)

## Check results

### queens(?a, ?b, ?c, ?d, ?e)

- [x] queens(1, 3, 5, 2, 4)
- [x] queens(1, 4, 2, 5, 3)
- [x] queens(2, 4, 1, 3, 5)
- [x] queens(2, 5, 3, 1, 4)
- [x] queens(3, 1, 4, 2, 5)
- [x] queens(3, 5, 2, 4, 1)
- [x] queens(4, 1, 3, 5, 2)
- [x] queens(4, 2, 5, 3, 1)
- [x] queens(5, 2, 4, 1, 3)
- [x] queens(5, 3, 1, 4, 2)

## Steps

### question 1(1, 3, 5, 2, 4)

Clause 13, line 55:

?a = 1, ?b = 3, ?c = 5, ?d = 2, ?e = 4

- queens(1, 3, 5, 2, 4)

### queens(1, 3, 5, 2, 4)

Clause 11, line 36:

?a = 1, ?b = 3, ?c = 5, ?d = 2, ?e = 4

- peace(1, 1, 3)
- peace(1, 3, 5)
- peace(2, 1, 5)
- peace(1, 5, 2)
- peace(2, 3, 2)
- peace(3, 1, 2)
- peace(1, 2, 4)
- peace(2, 5, 4)
- peace(3, 3, 4)
- peace(4, 1, 4)

### peace(1, 1, 3)

Clause 10, line 28:

?apart = 1, ?a = 1, ?b = 3

- distance(1)
- row(1)
- row(3)
- 1 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 3) \!= 1

### peace(1, 3, 5)

Clause 10, line 28:

?apart = 1, ?a = 3, ?b = 5

- distance(1)
- row(3)
- row(5)
- 3 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 5) \!= 1

### peace(2, 1, 5)

Clause 10, line 28:

?apart = 2, ?a = 1, ?b = 5

- distance(2)
- row(1)
- row(5)
- 1 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 5) \!= 2

### peace(1, 5, 2)

Clause 10, line 28:

?apart = 1, ?a = 5, ?b = 2

- distance(1)
- row(5)
- row(2)
- 5 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 2) \!= 1

### peace(2, 3, 2)

Clause 10, line 28:

?apart = 2, ?a = 3, ?b = 2

- distance(2)
- row(3)
- row(2)
- 3 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 2) \!= 2

### peace(3, 1, 2)

Clause 10, line 28:

?apart = 3, ?a = 1, ?b = 2

- distance(3)
- row(1)
- row(2)
- 1 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 2) \!= 3

### peace(1, 2, 4)

Clause 10, line 28:

?apart = 1, ?a = 2, ?b = 4

- distance(1)
- row(2)
- row(4)
- 2 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 4) \!= 1

### peace(2, 5, 4)

Clause 10, line 28:

?apart = 2, ?a = 5, ?b = 4

- distance(2)
- row(5)
- row(4)
- 5 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 4) \!= 2

### peace(3, 3, 4)

Clause 10, line 28:

?apart = 3, ?a = 3, ?b = 4

- distance(3)
- row(3)
- row(4)
- 3 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 4) \!= 3

### peace(4, 1, 4)

Clause 10, line 28:

?apart = 4, ?a = 1, ?b = 4

- distance(4)
- row(1)
- row(4)
- 1 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 4) \!= 4

### question 1(1, 4, 2, 5, 3)

Clause 13, line 55:

?a = 1, ?b = 4, ?c = 2, ?d = 5, ?e = 3

- queens(1, 4, 2, 5, 3)

### queens(1, 4, 2, 5, 3)

Clause 11, line 36:

?a = 1, ?b = 4, ?c = 2, ?d = 5, ?e = 3

- peace(1, 1, 4)
- peace(1, 4, 2)
- peace(2, 1, 2)
- peace(1, 2, 5)
- peace(2, 4, 5)
- peace(3, 1, 5)
- peace(1, 5, 3)
- peace(2, 2, 3)
- peace(3, 4, 3)
- peace(4, 1, 3)

### peace(1, 1, 4)

Clause 10, line 28:

?apart = 1, ?a = 1, ?b = 4

- distance(1)
- row(1)
- row(4)
- 1 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 4) \!= 1

### peace(1, 4, 2)

Clause 10, line 28:

?apart = 1, ?a = 4, ?b = 2

- distance(1)
- row(4)
- row(2)
- 4 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 2) \!= 1

### peace(2, 1, 2)

Clause 10, line 28:

?apart = 2, ?a = 1, ?b = 2

- distance(2)
- row(1)
- row(2)
- 1 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 2) \!= 2

### peace(1, 2, 5)

Clause 10, line 28:

?apart = 1, ?a = 2, ?b = 5

- distance(1)
- row(2)
- row(5)
- 2 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 5) \!= 1

### peace(2, 4, 5)

Clause 10, line 28:

?apart = 2, ?a = 4, ?b = 5

- distance(2)
- row(4)
- row(5)
- 4 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 5) \!= 2

### peace(3, 1, 5)

Clause 10, line 28:

?apart = 3, ?a = 1, ?b = 5

- distance(3)
- row(1)
- row(5)
- 1 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 5) \!= 3

### peace(1, 5, 3)

Clause 10, line 28:

?apart = 1, ?a = 5, ?b = 3

- distance(1)
- row(5)
- row(3)
- 5 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 3) \!= 1

### peace(2, 2, 3)

Clause 10, line 28:

?apart = 2, ?a = 2, ?b = 3

- distance(2)
- row(2)
- row(3)
- 2 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 3) \!= 2

### peace(3, 4, 3)

Clause 10, line 28:

?apart = 3, ?a = 4, ?b = 3

- distance(3)
- row(4)
- row(3)
- 4 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 3) \!= 3

### peace(4, 1, 3)

Clause 10, line 28:

?apart = 4, ?a = 1, ?b = 3

- distance(4)
- row(1)
- row(3)
- 1 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 3) \!= 4

### question 1(2, 4, 1, 3, 5)

Clause 13, line 55:

?a = 2, ?b = 4, ?c = 1, ?d = 3, ?e = 5

- queens(2, 4, 1, 3, 5)

### queens(2, 4, 1, 3, 5)

Clause 11, line 36:

?a = 2, ?b = 4, ?c = 1, ?d = 3, ?e = 5

- peace(1, 2, 4)
- peace(1, 4, 1)
- peace(2, 2, 1)
- peace(1, 1, 3)
- peace(2, 4, 3)
- peace(3, 2, 3)
- peace(1, 3, 5)
- peace(2, 1, 5)
- peace(3, 4, 5)
- peace(4, 2, 5)

### peace(1, 4, 1)

Clause 10, line 28:

?apart = 1, ?a = 4, ?b = 1

- distance(1)
- row(4)
- row(1)
- 4 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 1) \!= 1

### peace(2, 2, 1)

Clause 10, line 28:

?apart = 2, ?a = 2, ?b = 1

- distance(2)
- row(2)
- row(1)
- 2 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 1) \!= 2

### peace(2, 4, 3)

Clause 10, line 28:

?apart = 2, ?a = 4, ?b = 3

- distance(2)
- row(4)
- row(3)
- 4 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 3) \!= 2

### peace(3, 2, 3)

Clause 10, line 28:

?apart = 3, ?a = 2, ?b = 3

- distance(3)
- row(2)
- row(3)
- 2 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 3) \!= 3

### peace(3, 4, 5)

Clause 10, line 28:

?apart = 3, ?a = 4, ?b = 5

- distance(3)
- row(4)
- row(5)
- 4 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 5) \!= 3

### peace(4, 2, 5)

Clause 10, line 28:

?apart = 4, ?a = 2, ?b = 5

- distance(4)
- row(2)
- row(5)
- 2 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 5) \!= 4

### question 1(2, 5, 3, 1, 4)

Clause 13, line 55:

?a = 2, ?b = 5, ?c = 3, ?d = 1, ?e = 4

- queens(2, 5, 3, 1, 4)

### queens(2, 5, 3, 1, 4)

Clause 11, line 36:

?a = 2, ?b = 5, ?c = 3, ?d = 1, ?e = 4

- peace(1, 2, 5)
- peace(1, 5, 3)
- peace(2, 2, 3)
- peace(1, 3, 1)
- peace(2, 5, 1)
- peace(3, 2, 1)
- peace(1, 1, 4)
- peace(2, 3, 4)
- peace(3, 5, 4)
- peace(4, 2, 4)

### peace(1, 3, 1)

Clause 10, line 28:

?apart = 1, ?a = 3, ?b = 1

- distance(1)
- row(3)
- row(1)
- 3 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 1) \!= 1

### peace(2, 5, 1)

Clause 10, line 28:

?apart = 2, ?a = 5, ?b = 1

- distance(2)
- row(5)
- row(1)
- 5 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 1) \!= 2

### peace(3, 2, 1)

Clause 10, line 28:

?apart = 3, ?a = 2, ?b = 1

- distance(3)
- row(2)
- row(1)
- 2 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 1) \!= 3

### peace(2, 3, 4)

Clause 10, line 28:

?apart = 2, ?a = 3, ?b = 4

- distance(2)
- row(3)
- row(4)
- 3 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 4) \!= 2

### peace(3, 5, 4)

Clause 10, line 28:

?apart = 3, ?a = 5, ?b = 4

- distance(3)
- row(5)
- row(4)
- 5 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 4) \!= 3

### peace(4, 2, 4)

Clause 10, line 28:

?apart = 4, ?a = 2, ?b = 4

- distance(4)
- row(2)
- row(4)
- 2 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 4) \!= 4

### question 1(3, 1, 4, 2, 5)

Clause 13, line 55:

?a = 3, ?b = 1, ?c = 4, ?d = 2, ?e = 5

- queens(3, 1, 4, 2, 5)

### queens(3, 1, 4, 2, 5)

Clause 11, line 36:

?a = 3, ?b = 1, ?c = 4, ?d = 2, ?e = 5

- peace(1, 3, 1)
- peace(1, 1, 4)
- peace(2, 3, 4)
- peace(1, 4, 2)
- peace(2, 1, 2)
- peace(3, 3, 2)
- peace(1, 2, 5)
- peace(2, 4, 5)
- peace(3, 1, 5)
- peace(4, 3, 5)

### peace(3, 3, 2)

Clause 10, line 28:

?apart = 3, ?a = 3, ?b = 2

- distance(3)
- row(3)
- row(2)
- 3 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 2) \!= 3

### peace(4, 3, 5)

Clause 10, line 28:

?apart = 4, ?a = 3, ?b = 5

- distance(4)
- row(3)
- row(5)
- 3 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 5) \!= 4

### question 1(3, 5, 2, 4, 1)

Clause 13, line 55:

?a = 3, ?b = 5, ?c = 2, ?d = 4, ?e = 1

- queens(3, 5, 2, 4, 1)

### queens(3, 5, 2, 4, 1)

Clause 11, line 36:

?a = 3, ?b = 5, ?c = 2, ?d = 4, ?e = 1

- peace(1, 3, 5)
- peace(1, 5, 2)
- peace(2, 3, 2)
- peace(1, 2, 4)
- peace(2, 5, 4)
- peace(3, 3, 4)
- peace(1, 4, 1)
- peace(2, 2, 1)
- peace(3, 5, 1)
- peace(4, 3, 1)

### peace(3, 5, 1)

Clause 10, line 28:

?apart = 3, ?a = 5, ?b = 1

- distance(3)
- row(5)
- row(1)
- 5 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 1) \!= 3

### peace(4, 3, 1)

Clause 10, line 28:

?apart = 4, ?a = 3, ?b = 1

- distance(4)
- row(3)
- row(1)
- 3 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 1) \!= 4

### question 1(4, 1, 3, 5, 2)

Clause 13, line 55:

?a = 4, ?b = 1, ?c = 3, ?d = 5, ?e = 2

- queens(4, 1, 3, 5, 2)

### queens(4, 1, 3, 5, 2)

Clause 11, line 36:

?a = 4, ?b = 1, ?c = 3, ?d = 5, ?e = 2

- peace(1, 4, 1)
- peace(1, 1, 3)
- peace(2, 4, 3)
- peace(1, 3, 5)
- peace(2, 1, 5)
- peace(3, 4, 5)
- peace(1, 5, 2)
- peace(2, 3, 2)
- peace(3, 1, 2)
- peace(4, 4, 2)

### peace(4, 4, 2)

Clause 10, line 28:

?apart = 4, ?a = 4, ?b = 2

- distance(4)
- row(4)
- row(2)
- 4 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 2) \!= 4

### question 1(4, 2, 5, 3, 1)

Clause 13, line 55:

?a = 4, ?b = 2, ?c = 5, ?d = 3, ?e = 1

- queens(4, 2, 5, 3, 1)

### queens(4, 2, 5, 3, 1)

Clause 11, line 36:

?a = 4, ?b = 2, ?c = 5, ?d = 3, ?e = 1

- peace(1, 4, 2)
- peace(1, 2, 5)
- peace(2, 4, 5)
- peace(1, 5, 3)
- peace(2, 2, 3)
- peace(3, 4, 3)
- peace(1, 3, 1)
- peace(2, 5, 1)
- peace(3, 2, 1)
- peace(4, 4, 1)

### peace(4, 4, 1)

Clause 10, line 28:

?apart = 4, ?a = 4, ?b = 1

- distance(4)
- row(4)
- row(1)
- 4 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 1) \!= 4

### question 1(5, 2, 4, 1, 3)

Clause 13, line 55:

?a = 5, ?b = 2, ?c = 4, ?d = 1, ?e = 3

- queens(5, 2, 4, 1, 3)

### queens(5, 2, 4, 1, 3)

Clause 11, line 36:

?a = 5, ?b = 2, ?c = 4, ?d = 1, ?e = 3

- peace(1, 5, 2)
- peace(1, 2, 4)
- peace(2, 5, 4)
- peace(1, 4, 1)
- peace(2, 2, 1)
- peace(3, 5, 1)
- peace(1, 1, 3)
- peace(2, 4, 3)
- peace(3, 2, 3)
- peace(4, 5, 3)

### peace(4, 5, 3)

Clause 10, line 28:

?apart = 4, ?a = 5, ?b = 3

- distance(4)
- row(5)
- row(3)
- 5 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 3) \!= 4

### question 1(5, 3, 1, 4, 2)

Clause 13, line 55:

?a = 5, ?b = 3, ?c = 1, ?d = 4, ?e = 2

- queens(5, 3, 1, 4, 2)

### queens(5, 3, 1, 4, 2)

Clause 11, line 36:

?a = 5, ?b = 3, ?c = 1, ?d = 4, ?e = 2

- peace(1, 5, 3)
- peace(1, 3, 1)
- peace(2, 5, 1)
- peace(1, 1, 4)
- peace(2, 3, 4)
- peace(3, 5, 4)
- peace(1, 4, 2)
- peace(2, 1, 2)
- peace(3, 3, 2)
- peace(4, 5, 2)

### peace(4, 5, 2)

Clause 10, line 28:

?apart = 4, ?a = 5, ?b = 2

- distance(4)
- row(5)
- row(2)
- 5 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 2) \!= 4

### peace(1, 1, 5)

Clause 10, line 28:

?apart = 1, ?a = 1, ?b = 5

- distance(1)
- row(1)
- row(5)
- 1 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 5) \!= 1

### peace(1, 5, 1)

Clause 10, line 28:

?apart = 1, ?a = 5, ?b = 1

- distance(1)
- row(5)
- row(1)
- 5 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 1) \!= 1

### peace(2, 1, 4)

Clause 10, line 28:

?apart = 2, ?a = 1, ?b = 4

- distance(2)
- row(1)
- row(4)
- 1 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 4) \!= 2

### peace(2, 2, 5)

Clause 10, line 28:

?apart = 2, ?a = 2, ?b = 5

- distance(2)
- row(2)
- row(5)
- 2 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 5) \!= 2

### peace(2, 4, 1)

Clause 10, line 28:

?apart = 2, ?a = 4, ?b = 1

- distance(2)
- row(4)
- row(1)
- 4 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 1) \!= 2

### peace(2, 5, 2)

Clause 10, line 28:

?apart = 2, ?a = 5, ?b = 2

- distance(2)
- row(5)
- row(2)
- 5 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 2) \!= 2

### peace(3, 1, 3)

Clause 10, line 28:

?apart = 3, ?a = 1, ?b = 3

- distance(3)
- row(1)
- row(3)
- 1 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 3) \!= 3

### peace(3, 2, 4)

Clause 10, line 28:

?apart = 3, ?a = 2, ?b = 4

- distance(3)
- row(2)
- row(4)
- 2 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 4) \!= 3

### peace(3, 3, 1)

Clause 10, line 28:

?apart = 3, ?a = 3, ?b = 1

- distance(3)
- row(3)
- row(1)
- 3 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 1) \!= 3

### peace(3, 3, 5)

Clause 10, line 28:

?apart = 3, ?a = 3, ?b = 5

- distance(3)
- row(3)
- row(5)
- 3 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 5) \!= 3

### peace(3, 4, 2)

Clause 10, line 28:

?apart = 3, ?a = 4, ?b = 2

- distance(3)
- row(4)
- row(2)
- 4 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 2) \!= 3

### peace(3, 5, 3)

Clause 10, line 28:

?apart = 3, ?a = 5, ?b = 3

- distance(3)
- row(5)
- row(3)
- 5 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 3) \!= 3

### peace(4, 1, 2)

Clause 10, line 28:

?apart = 4, ?a = 1, ?b = 2

- distance(4)
- row(1)
- row(2)
- 1 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(1 - 2) \!= 4

### peace(4, 2, 1)

Clause 10, line 28:

?apart = 4, ?a = 2, ?b = 1

- distance(4)
- row(2)
- row(1)
- 2 \!= 1
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 1) \!= 4

### peace(4, 2, 3)

Clause 10, line 28:

?apart = 4, ?a = 2, ?b = 3

- distance(4)
- row(2)
- row(3)
- 2 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(2 - 3) \!= 4

### peace(4, 3, 2)

Clause 10, line 28:

?apart = 4, ?a = 3, ?b = 2

- distance(4)
- row(3)
- row(2)
- 3 \!= 2
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 2) \!= 4

### peace(4, 3, 4)

Clause 10, line 28:

?apart = 4, ?a = 3, ?b = 4

- distance(4)
- row(3)
- row(4)
- 3 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(3 - 4) \!= 4

### peace(4, 4, 3)

Clause 10, line 28:

?apart = 4, ?a = 4, ?b = 3

- distance(4)
- row(4)
- row(3)
- 4 \!= 3
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 3) \!= 4

### peace(4, 4, 5)

Clause 10, line 28:

?apart = 4, ?a = 4, ?b = 5

- distance(4)
- row(4)
- row(5)
- 4 \!= 5
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(4 - 5) \!= 4

### peace(4, 5, 4)

Clause 10, line 28:

?apart = 4, ?a = 5, ?b = 4

- distance(4)
- row(5)
- row(4)
- 5 \!= 4
- ?a must be a number
- ?b must be a number
- ?apart must be a number
- abs(5 - 4) \!= 4

### question 2(10)

Clause 15, line 56:

?number = 10

- placements(10)

### placements(10)

Clause 12, line 49:

?a = ?A, ?b = ?B, ?c = ?C, ?d = ?D, ?e = ?E, `List0` = \[\[1, 3, 5, 2, 4\], \[1, 4, 2, 5, 3\], \[2, 4, 1, 3, 5\], \[2, 5, 3, 1, 4\], \[3, 1, 4, 2, 5\], \[3, 5, 2, 4, 1\], \[4, 1, 3, 5, 2\], \[4, 2, 5, 3, 1\], \[5, 2, 4, 1, 3\], \[5, 3, 1, 4, 2\]\], ?number = 10

- every \[?A, ?B, ?C, ?D, ?E\] for queens(?A, ?B, ?C, ?D, ?E): \[\[1, 3, 5, 2, 4\], \[1, 4, 2, 5, 3\], \[2, 4, 1, 3, 5\], \[2, 5, 3, 1, 4\], \[3, 1, 4, 2, 5\], \[3, 5, 2, 4, 1\], \[4, 1, 3, 5, 2\], \[4, 2, 5, 3, 1\], \[5, 2, 4, 1, 3\], \[5, 3, 1, 4, 2\]\]
- 10 = count(\[\[1, 3, 5, 2, 4\], \[1, 4, 2, 5, 3\], \[2, 4, 1, 3, 5\], \[2, 5, 3, 1, 4\], \[3, 1, 4, 2, 5\], \[3, 5, 2, 4, 1\], \[4, 1, 3, 5, 2\], \[4, 2, 5, 3, 1\], \[5, 2, 4, 1, 3\], \[5, 3, 1, 4, 2\]\])

### check 1 holds(1, 3, 5, 2, 4)

Clause 17, line 62:

?a = 1, ?b = 3, ?c = 5, ?d = 2, ?e = 4

- queens(1, 3, 5, 2, 4)
- queens(4, 2, 5, 3, 1)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- 1 + 3 + 5 + 2 + 4 = 15

### check 1 holds(1, 4, 2, 5, 3)

Clause 17, line 62:

?a = 1, ?b = 4, ?c = 2, ?d = 5, ?e = 3

- queens(1, 4, 2, 5, 3)
- queens(3, 5, 2, 4, 1)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- 1 + 4 + 2 + 5 + 3 = 15

### check 1 holds(2, 4, 1, 3, 5)

Clause 17, line 62:

?a = 2, ?b = 4, ?c = 1, ?d = 3, ?e = 5

- queens(2, 4, 1, 3, 5)
- queens(5, 3, 1, 4, 2)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- 2 + 4 + 1 + 3 + 5 = 15

### check 1 holds(2, 5, 3, 1, 4)

Clause 17, line 62:

?a = 2, ?b = 5, ?c = 3, ?d = 1, ?e = 4

- queens(2, 5, 3, 1, 4)
- queens(4, 1, 3, 5, 2)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- 2 + 5 + 3 + 1 + 4 = 15

### check 1 holds(3, 1, 4, 2, 5)

Clause 17, line 62:

?a = 3, ?b = 1, ?c = 4, ?d = 2, ?e = 5

- queens(3, 1, 4, 2, 5)
- queens(5, 2, 4, 1, 3)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- 3 + 1 + 4 + 2 + 5 = 15

### check 1 holds(3, 5, 2, 4, 1)

Clause 17, line 62:

?a = 3, ?b = 5, ?c = 2, ?d = 4, ?e = 1

- queens(3, 5, 2, 4, 1)
- queens(1, 4, 2, 5, 3)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- 3 + 5 + 2 + 4 + 1 = 15

### check 1 holds(4, 1, 3, 5, 2)

Clause 17, line 62:

?a = 4, ?b = 1, ?c = 3, ?d = 5, ?e = 2

- queens(4, 1, 3, 5, 2)
- queens(2, 5, 3, 1, 4)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- 4 + 1 + 3 + 5 + 2 = 15

### check 1 holds(4, 2, 5, 3, 1)

Clause 17, line 62:

?a = 4, ?b = 2, ?c = 5, ?d = 3, ?e = 1

- queens(4, 2, 5, 3, 1)
- queens(1, 3, 5, 2, 4)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- 4 + 2 + 5 + 3 + 1 = 15

### check 1 holds(5, 2, 4, 1, 3)

Clause 17, line 62:

?a = 5, ?b = 2, ?c = 4, ?d = 1, ?e = 3

- queens(5, 2, 4, 1, 3)
- queens(3, 1, 4, 2, 5)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- 5 + 2 + 4 + 1 + 3 = 15

### check 1 holds(5, 3, 1, 4, 2)

Clause 17, line 62:

?a = 5, ?b = 3, ?c = 1, ?d = 4, ?e = 2

- queens(5, 3, 1, 4, 2)
- queens(2, 4, 1, 3, 5)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- 5 + 3 + 1 + 4 + 2 = 15

## Derived facts

### question 1(?F, ?G, ?H, ?I, ?J)

- question 1(1, 3, 5, 2, 4)
- question 1(1, 4, 2, 5, 3)
- question 1(2, 4, 1, 3, 5)
- question 1(2, 5, 3, 1, 4)
- question 1(3, 1, 4, 2, 5)
- question 1(3, 5, 2, 4, 1)
- question 1(4, 1, 3, 5, 2)
- question 1(4, 2, 5, 3, 1)
- question 1(5, 2, 4, 1, 3)
- question 1(5, 3, 1, 4, 2)

### queens(?F, ?G, ?H, ?I, ?J)

- queens(1, 3, 5, 2, 4)
- queens(1, 4, 2, 5, 3)
- queens(2, 4, 1, 3, 5)
- queens(2, 5, 3, 1, 4)
- queens(3, 1, 4, 2, 5)
- queens(3, 5, 2, 4, 1)
- queens(4, 1, 3, 5, 2)
- queens(4, 2, 5, 3, 1)
- queens(5, 2, 4, 1, 3)
- queens(5, 3, 1, 4, 2)

### peace(?F, ?G, ?H)

- peace(1, 1, 3)
- peace(1, 1, 4)
- peace(1, 1, 5)
- peace(1, 2, 4)
- peace(1, 2, 5)
- peace(1, 3, 1)
- peace(1, 3, 5)
- peace(1, 4, 1)
- peace(1, 4, 2)
- peace(1, 5, 1)
- peace(1, 5, 2)
- peace(1, 5, 3)
- peace(2, 1, 2)
- peace(2, 1, 4)
- peace(2, 1, 5)
- peace(2, 2, 1)
- peace(2, 2, 3)
- peace(2, 2, 5)
- peace(2, 3, 2)
- peace(2, 3, 4)
- peace(2, 4, 1)
- peace(2, 4, 3)
- peace(2, 4, 5)
- peace(2, 5, 1)
- peace(2, 5, 2)
- peace(2, 5, 4)
- peace(3, 1, 2)
- peace(3, 1, 3)
- peace(3, 1, 5)
- peace(3, 2, 1)
- peace(3, 2, 3)
- peace(3, 2, 4)
- peace(3, 3, 1)
- peace(3, 3, 2)
- peace(3, 3, 4)
- peace(3, 3, 5)
- peace(3, 4, 2)
- peace(3, 4, 3)
- peace(3, 4, 5)
- peace(3, 5, 1)
- peace(3, 5, 3)
- peace(3, 5, 4)
- peace(4, 1, 2)
- peace(4, 1, 3)
- peace(4, 1, 4)
- peace(4, 2, 1)
- peace(4, 2, 3)
- peace(4, 2, 4)
- peace(4, 2, 5)
- peace(4, 3, 1)
- peace(4, 3, 2)
- peace(4, 3, 4)
- peace(4, 3, 5)
- peace(4, 4, 1)
- peace(4, 4, 2)
- peace(4, 4, 3)
- peace(4, 4, 5)
- peace(4, 5, 2)
- peace(4, 5, 3)
- peace(4, 5, 4)

### question 2(?F)

- question 2(10)

### placements(?F)

- placements(10)

### check 1 holds(?F, ?G, ?H, ?I, ?J)

- check 1 holds(1, 3, 5, 2, 4)
- check 1 holds(1, 4, 2, 5, 3)
- check 1 holds(2, 4, 1, 3, 5)
- check 1 holds(2, 5, 3, 1, 4)
- check 1 holds(3, 1, 4, 2, 5)
- check 1 holds(3, 5, 2, 4, 1)
- check 1 holds(4, 1, 3, 5, 2)
- check 1 holds(4, 2, 5, 3, 1)
- check 1 holds(5, 2, 4, 1, 3)
- check 1 holds(5, 3, 1, 4, 2)

### check 1 fails(?F, ?G, ?H, ?I, ?J)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D, ?E)

- question 1(1, 3, 5, 2, 4)
- question 1(1, 4, 2, 5, 3)
- question 1(2, 4, 1, 3, 5)
- question 1(2, 5, 3, 1, 4)
- question 1(3, 1, 4, 2, 5)
- question 1(3, 5, 2, 4, 1)
- question 1(4, 1, 3, 5, 2)
- question 1(4, 2, 5, 3, 1)
- question 1(5, 2, 4, 1, 3)
- question 1(5, 3, 1, 4, 2)

### queens(?F, ?G, ?H, ?I, ?J)

- queens(1, 3, 5, 2, 4)
- queens(1, 4, 2, 5, 3)
- queens(2, 4, 1, 3, 5)
- queens(2, 5, 3, 1, 4)
- queens(3, 1, 4, 2, 5)
- queens(3, 5, 2, 4, 1)
- queens(4, 1, 3, 5, 2)
- queens(4, 2, 5, 3, 1)
- queens(5, 2, 4, 1, 3)
- queens(5, 3, 1, 4, 2)

### peace(1, ?K, ?L)

- peace(1, 1, 3)
- peace(1, 1, 4)
- peace(1, 1, 5)
- peace(1, 2, 4)
- peace(1, 2, 5)
- peace(1, 3, 1)
- peace(1, 3, 5)
- peace(1, 4, 1)
- peace(1, 4, 2)
- peace(1, 5, 1)
- peace(1, 5, 2)
- peace(1, 5, 3)

### peace(1, 3, ?M)

- peace(1, 3, 1)
- peace(1, 3, 5)

### peace(2, 1, 1)

No.

### peace(2, 1, 5)

Yes.

### peace(1, 5, ?N)

- peace(1, 5, 1)
- peace(1, 5, 2)
- peace(1, 5, 3)

### peace(2, 3, 1)

No.

### peace(2, 3, 2)

Yes.

### peace(3, 1, 2)

Yes.

### peace(1, 2, ?O)

- peace(1, 2, 4)
- peace(1, 2, 5)

### peace(2, 5, 4)

Yes.

### peace(3, 3, 4)

Yes.

### peace(4, 1, 4)

Yes.

### peace(2, 5, 5)

No.

### peace(2, 3, 3)

No.

### peace(1, 4, ?M)

- peace(1, 4, 1)
- peace(1, 4, 2)

### peace(2, 1, 2)

Yes.

### peace(2, 4, 4)

No.

### peace(2, 4, 5)

Yes.

### peace(3, 1, 5)

Yes.

### peace(2, 2, 1)

Yes.

### peace(3, 4, 1)

No.

### peace(2, 2, 2)

No.

### peace(2, 2, 3)

Yes.

### peace(3, 4, 3)

Yes.

### peace(4, 1, 3)

Yes.

### peace(3, 1, 4)

No.

### peace(2, 1, 3)

No.

### peace(1, 1, ?N)

- peace(1, 1, 3)
- peace(1, 1, 4)
- peace(1, 1, 5)

### peace(2, 4, 3)

Yes.

### peace(3, 2, 3)

Yes.

### peace(3, 4, 5)

Yes.

### peace(4, 2, 5)

Yes.

### peace(3, 2, 5)

No.

### peace(2, 5, 3)

No.

### peace(3, 2, 4)

Yes.

### peace(3, 5, 2)

No.

### peace(2, 5, 1)

Yes.

### peace(3, 2, 1)

Yes.

### peace(2, 3, 4)

Yes.

### peace(3, 5, 4)

Yes.

### peace(4, 2, 4)

Yes.

### peace(2, 3, 5)

No.

### peace(3, 3, 2)

Yes.

### peace(4, 3, 5)

Yes.

### peace(3, 5, 1)

Yes.

### peace(4, 3, 1)

Yes.

### peace(4, 4, 2)

Yes.

### peace(3, 4, 2)

Yes.

### peace(4, 4, 1)

Yes.

### peace(4, 5, 3)

Yes.

### peace(4, 5, 2)

Yes.

### md:number(1)

Yes.

### md:number(2)

Yes.

### md:compare(ne, md:native(`abs(sub(1, 2))`, \[1, 2\]), 1)

No.

### md:eval(md:native(`abs(sub(1, 2))`, \[1, 2\]), ?P)

- md:eval(md:native(`abs(sub(1, 2))`, \[1, 2\]), 1)

### md:all\_native(\[1, 2\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(1, 1, ?Q)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?R)

- md:srl\_compare(1, 1, "=")

### md:number(3)

Yes.

### md:compare(ne, md:native(`abs(sub(1, 3))`, \[1, 3\]), 1)

Yes.

### md:eval(md:native(`abs(sub(1, 3))`, \[1, 3\]), ?S)

- md:eval(md:native(`abs(sub(1, 3))`, \[1, 3\]), 2)

### md:all\_native(\[1, 3\])

Yes.

### md:order(2, 1, ?T)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?U)

- md:srl\_compare(2, 1, "\>")

### md:number(4)

Yes.

### md:compare(ne, md:native(`abs(sub(1, 4))`, \[1, 4\]), 1)

Yes.

### md:eval(md:native(`abs(sub(1, 4))`, \[1, 4\]), ?V)

- md:eval(md:native(`abs(sub(1, 4))`, \[1, 4\]), 3)

### md:all\_native(\[1, 4\])

Yes.

### md:order(3, 1, ?W)

- md:order(3, 1, "\>")

### md:srl\_compare(3, 1, ?X)

- md:srl\_compare(3, 1, "\>")

### md:number(5)

Yes.

### md:compare(ne, md:native(`abs(sub(1, 5))`, \[1, 5\]), 1)

Yes.

### md:eval(md:native(`abs(sub(1, 5))`, \[1, 5\]), ?Y)

- md:eval(md:native(`abs(sub(1, 5))`, \[1, 5\]), 4)

### md:all\_native(\[1, 5\])

Yes.

### md:order(4, 1, ?Z)

- md:order(4, 1, "\>")

### md:srl\_compare(4, 1, ?A1)

- md:srl\_compare(4, 1, "\>")

### md:compare(ne, md:native(`abs(sub(2, 1))`, \[2, 1\]), 1)

No.

### md:eval(md:native(`abs(sub(2, 1))`, \[2, 1\]), ?B1)

- md:eval(md:native(`abs(sub(2, 1))`, \[2, 1\]), 1)

### md:all\_native(\[2, 1\])

Yes.

### md:compare(ne, md:native(`abs(sub(2, 3))`, \[2, 3\]), 1)

No.

### md:eval(md:native(`abs(sub(2, 3))`, \[2, 3\]), ?C1)

- md:eval(md:native(`abs(sub(2, 3))`, \[2, 3\]), 1)

### md:all\_native(\[2, 3\])

Yes.

### md:compare(ne, md:native(`abs(sub(2, 4))`, \[2, 4\]), 1)

Yes.

### md:eval(md:native(`abs(sub(2, 4))`, \[2, 4\]), ?D1)

- md:eval(md:native(`abs(sub(2, 4))`, \[2, 4\]), 2)

### md:all\_native(\[2, 4\])

Yes.

### md:compare(ne, md:native(`abs(sub(2, 5))`, \[2, 5\]), 1)

Yes.

### md:eval(md:native(`abs(sub(2, 5))`, \[2, 5\]), ?E1)

- md:eval(md:native(`abs(sub(2, 5))`, \[2, 5\]), 3)

### md:all\_native(\[2, 5\])

Yes.

### md:compare(ne, md:native(`abs(sub(3, 1))`, \[3, 1\]), 1)

Yes.

### md:eval(md:native(`abs(sub(3, 1))`, \[3, 1\]), ?F1)

- md:eval(md:native(`abs(sub(3, 1))`, \[3, 1\]), 2)

### md:all\_native(\[3, 1\])

Yes.

### md:compare(ne, md:native(`abs(sub(3, 2))`, \[3, 2\]), 1)

No.

### md:eval(md:native(`abs(sub(3, 2))`, \[3, 2\]), ?G1)

- md:eval(md:native(`abs(sub(3, 2))`, \[3, 2\]), 1)

### md:all\_native(\[3, 2\])

Yes.

### md:compare(ne, md:native(`abs(sub(3, 4))`, \[3, 4\]), 1)

No.

### md:eval(md:native(`abs(sub(3, 4))`, \[3, 4\]), ?H1)

- md:eval(md:native(`abs(sub(3, 4))`, \[3, 4\]), 1)

### md:all\_native(\[3, 4\])

Yes.

### md:compare(ne, md:native(`abs(sub(3, 5))`, \[3, 5\]), 1)

Yes.

### md:eval(md:native(`abs(sub(3, 5))`, \[3, 5\]), ?I1)

- md:eval(md:native(`abs(sub(3, 5))`, \[3, 5\]), 2)

### md:all\_native(\[3, 5\])

Yes.

### md:compare(ne, md:native(`abs(sub(4, 1))`, \[4, 1\]), 1)

Yes.

### md:eval(md:native(`abs(sub(4, 1))`, \[4, 1\]), ?J1)

- md:eval(md:native(`abs(sub(4, 1))`, \[4, 1\]), 3)

### md:all\_native(\[4, 1\])

Yes.

### md:compare(ne, md:native(`abs(sub(4, 2))`, \[4, 2\]), 1)

Yes.

### md:eval(md:native(`abs(sub(4, 2))`, \[4, 2\]), ?K1)

- md:eval(md:native(`abs(sub(4, 2))`, \[4, 2\]), 2)

### md:all\_native(\[4, 2\])

Yes.

### md:compare(ne, md:native(`abs(sub(4, 3))`, \[4, 3\]), 1)

No.

### md:eval(md:native(`abs(sub(4, 3))`, \[4, 3\]), ?L1)

- md:eval(md:native(`abs(sub(4, 3))`, \[4, 3\]), 1)

### md:all\_native(\[4, 3\])

Yes.

### md:compare(ne, md:native(`abs(sub(4, 5))`, \[4, 5\]), 1)

No.

### md:eval(md:native(`abs(sub(4, 5))`, \[4, 5\]), ?M1)

- md:eval(md:native(`abs(sub(4, 5))`, \[4, 5\]), 1)

### md:all\_native(\[4, 5\])

Yes.

### md:compare(ne, md:native(`abs(sub(5, 1))`, \[5, 1\]), 1)

Yes.

### md:eval(md:native(`abs(sub(5, 1))`, \[5, 1\]), ?N1)

- md:eval(md:native(`abs(sub(5, 1))`, \[5, 1\]), 4)

### md:all\_native(\[5, 1\])

Yes.

### md:compare(ne, md:native(`abs(sub(5, 2))`, \[5, 2\]), 1)

Yes.

### md:eval(md:native(`abs(sub(5, 2))`, \[5, 2\]), ?O1)

- md:eval(md:native(`abs(sub(5, 2))`, \[5, 2\]), 3)

### md:all\_native(\[5, 2\])

Yes.

### md:compare(ne, md:native(`abs(sub(5, 3))`, \[5, 3\]), 1)

Yes.

### md:eval(md:native(`abs(sub(5, 3))`, \[5, 3\]), ?P1)

- md:eval(md:native(`abs(sub(5, 3))`, \[5, 3\]), 2)

### md:all\_native(\[5, 3\])

Yes.

### md:compare(ne, md:native(`abs(sub(5, 4))`, \[5, 4\]), 1)

No.

### md:eval(md:native(`abs(sub(5, 4))`, \[5, 4\]), ?Q1)

- md:eval(md:native(`abs(sub(5, 4))`, \[5, 4\]), 1)

### md:all\_native(\[5, 4\])

Yes.

### md:compare(ne, md:native(`abs(sub(1, 2))`, \[1, 2\]), 2)

Yes.

### md:order(1, 2, ?R1)

- md:order(1, 2, "\<")

### md:srl\_compare(1, 2, ?S1)

- md:srl\_compare(1, 2, "\<")

### md:compare(ne, md:native(`abs(sub(1, 3))`, \[1, 3\]), 2)

No.

### md:order(2, 2, ?T1)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?U1)

- md:srl\_compare(2, 2, "=")

### md:compare(ne, md:native(`abs(sub(1, 4))`, \[1, 4\]), 2)

Yes.

### md:order(3, 2, ?V1)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?W1)

- md:srl\_compare(3, 2, "\>")

### md:compare(ne, md:native(`abs(sub(1, 5))`, \[1, 5\]), 2)

Yes.

### md:order(4, 2, ?X1)

- md:order(4, 2, "\>")

### md:srl\_compare(4, 2, ?Y1)

- md:srl\_compare(4, 2, "\>")

### md:compare(ne, md:native(`abs(sub(2, 1))`, \[2, 1\]), 2)

Yes.

### md:compare(ne, md:native(`abs(sub(2, 3))`, \[2, 3\]), 2)

Yes.

### md:compare(ne, md:native(`abs(sub(2, 4))`, \[2, 4\]), 2)

No.

### md:compare(ne, md:native(`abs(sub(2, 5))`, \[2, 5\]), 2)

Yes.

### md:compare(ne, md:native(`abs(sub(3, 1))`, \[3, 1\]), 2)

No.

### md:compare(ne, md:native(`abs(sub(3, 2))`, \[3, 2\]), 2)

Yes.

### md:compare(ne, md:native(`abs(sub(3, 4))`, \[3, 4\]), 2)

Yes.

### md:compare(ne, md:native(`abs(sub(3, 5))`, \[3, 5\]), 2)

No.

### md:compare(ne, md:native(`abs(sub(4, 1))`, \[4, 1\]), 2)

Yes.

### md:compare(ne, md:native(`abs(sub(4, 2))`, \[4, 2\]), 2)

No.

### md:compare(ne, md:native(`abs(sub(4, 3))`, \[4, 3\]), 2)

Yes.

### md:compare(ne, md:native(`abs(sub(4, 5))`, \[4, 5\]), 2)

Yes.

### md:compare(ne, md:native(`abs(sub(5, 1))`, \[5, 1\]), 2)

Yes.

### md:compare(ne, md:native(`abs(sub(5, 2))`, \[5, 2\]), 2)

Yes.

### md:compare(ne, md:native(`abs(sub(5, 3))`, \[5, 3\]), 2)

No.

### md:compare(ne, md:native(`abs(sub(5, 4))`, \[5, 4\]), 2)

Yes.

### md:compare(ne, md:native(`abs(sub(1, 2))`, \[1, 2\]), 3)

Yes.

### md:order(1, 3, ?Z1)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?A2)

- md:srl\_compare(1, 3, "\<")

### md:compare(ne, md:native(`abs(sub(1, 3))`, \[1, 3\]), 3)

Yes.

### md:order(2, 3, ?B2)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?C2)

- md:srl\_compare(2, 3, "\<")

### md:compare(ne, md:native(`abs(sub(1, 4))`, \[1, 4\]), 3)

No.

### md:order(3, 3, ?D2)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?E2)

- md:srl\_compare(3, 3, "=")

### md:compare(ne, md:native(`abs(sub(1, 5))`, \[1, 5\]), 3)

Yes.

### md:order(4, 3, ?F2)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?G2)

- md:srl\_compare(4, 3, "\>")

### md:compare(ne, md:native(`abs(sub(2, 1))`, \[2, 1\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(2, 3))`, \[2, 3\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(2, 4))`, \[2, 4\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(2, 5))`, \[2, 5\]), 3)

No.

### md:compare(ne, md:native(`abs(sub(3, 1))`, \[3, 1\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(3, 2))`, \[3, 2\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(3, 4))`, \[3, 4\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(3, 5))`, \[3, 5\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(4, 1))`, \[4, 1\]), 3)

No.

### md:compare(ne, md:native(`abs(sub(4, 2))`, \[4, 2\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(4, 3))`, \[4, 3\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(4, 5))`, \[4, 5\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(5, 1))`, \[5, 1\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(5, 2))`, \[5, 2\]), 3)

No.

### md:compare(ne, md:native(`abs(sub(5, 3))`, \[5, 3\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(5, 4))`, \[5, 4\]), 3)

Yes.

### md:compare(ne, md:native(`abs(sub(1, 2))`, \[1, 2\]), 4)

Yes.

### md:order(1, 4, ?H2)

- md:order(1, 4, "\<")

### md:srl\_compare(1, 4, ?I2)

- md:srl\_compare(1, 4, "\<")

### md:compare(ne, md:native(`abs(sub(1, 3))`, \[1, 3\]), 4)

Yes.

### md:order(2, 4, ?J2)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?K2)

- md:srl\_compare(2, 4, "\<")

### md:compare(ne, md:native(`abs(sub(1, 4))`, \[1, 4\]), 4)

Yes.

### md:order(3, 4, ?L2)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?M2)

- md:srl\_compare(3, 4, "\<")

### md:compare(ne, md:native(`abs(sub(1, 5))`, \[1, 5\]), 4)

No.

### md:order(4, 4, ?N2)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?O2)

- md:srl\_compare(4, 4, "=")

### md:compare(ne, md:native(`abs(sub(2, 1))`, \[2, 1\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(2, 3))`, \[2, 3\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(2, 4))`, \[2, 4\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(2, 5))`, \[2, 5\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(3, 1))`, \[3, 1\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(3, 2))`, \[3, 2\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(3, 4))`, \[3, 4\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(3, 5))`, \[3, 5\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(4, 1))`, \[4, 1\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(4, 2))`, \[4, 2\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(4, 3))`, \[4, 3\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(4, 5))`, \[4, 5\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(5, 1))`, \[5, 1\]), 4)

No.

### md:compare(ne, md:native(`abs(sub(5, 2))`, \[5, 2\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(5, 3))`, \[5, 3\]), 4)

Yes.

### md:compare(ne, md:native(`abs(sub(5, 4))`, \[5, 4\]), 4)

Yes.

### question 2(?P2)

- question 2(10)

### placements(?Q2)

- placements(10)

### md:count(\[\[1, 3, 5, 2, 4\], \[1, 4, 2, 5, 3\], \[2, 4, 1, 3, 5\], \[2, 5, 3, 1, 4\], \[3, 1, 4, 2, 5\], \[3, 5, 2, 4, 1\], \[4, 1, 3, 5, 2\], \[4, 2, 5, 3, 1\], \[5, 2, 4, 1, 3\], \[5, 3, 1, 4, 2\]\], ?R2)

- md:count(\[\[1, 3, 5, 2, 4\], \[1, 4, 2, 5, 3\], \[2, 4, 1, 3, 5\], \[2, 5, 3, 1, 4\], \[3, 1, 4, 2, 5\], \[3, 5, 2, 4, 1\], \[4, 1, 3, 5, 2\], \[4, 2, 5, 3, 1\], \[5, 2, 4, 1, 3\], \[5, 3, 1, 4, 2\]\], 10)

### check 1 holds(?S2, ?T2, ?U2, ?V2, ?W2)

- check 1 holds(1, 3, 5, 2, 4)
- check 1 holds(1, 4, 2, 5, 3)
- check 1 holds(2, 4, 1, 3, 5)
- check 1 holds(2, 5, 3, 1, 4)
- check 1 holds(3, 1, 4, 2, 5)
- check 1 holds(3, 5, 2, 4, 1)
- check 1 holds(4, 1, 3, 5, 2)
- check 1 holds(4, 2, 5, 3, 1)
- check 1 holds(5, 2, 4, 1, 3)
- check 1 holds(5, 3, 1, 4, 2)

### queens(4, 2, 5, 3, 1)

Yes.

### md:compare(eq, md:native(`add(add(add(add(1, 3), 5), 2), 4)`, \[1, 3, 5, 2, 4\]), 15)

Yes.

### md:eval(md:native(`add(add(add(add(1, 3), 5), 2), 4)`, \[1, 3, 5, 2, 4\]), ?X2)

- md:eval(md:native(`add(add(add(add(1, 3), 5), 2), 4)`, \[1, 3, 5, 2, 4\]), 15)

### md:all\_native(\[1, 3, 5, 2, 4\])

Yes.

### md:all\_native(\[5, 2, 4\])

Yes.

### md:all\_native(\[4\])

Yes.

### md:order(15, 15, ?Y2)

- md:order(15, 15, "=")

### md:srl\_compare(15, 15, ?Z2)

- md:srl\_compare(15, 15, "=")

### queens(3, 5, 2, 4, 1)

Yes.

### md:compare(eq, md:native(`add(add(add(add(1, 4), 2), 5), 3)`, \[1, 4, 2, 5, 3\]), 15)

Yes.

### md:eval(md:native(`add(add(add(add(1, 4), 2), 5), 3)`, \[1, 4, 2, 5, 3\]), ?A3)

- md:eval(md:native(`add(add(add(add(1, 4), 2), 5), 3)`, \[1, 4, 2, 5, 3\]), 15)

### md:all\_native(\[1, 4, 2, 5, 3\])

Yes.

### md:all\_native(\[2, 5, 3\])

Yes.

### md:all\_native(\[3\])

Yes.

### queens(5, 3, 1, 4, 2)

Yes.

### md:compare(eq, md:native(`add(add(add(add(2, 4), 1), 3), 5)`, \[2, 4, 1, 3, 5\]), 15)

Yes.

### md:eval(md:native(`add(add(add(add(2, 4), 1), 3), 5)`, \[2, 4, 1, 3, 5\]), ?B3)

- md:eval(md:native(`add(add(add(add(2, 4), 1), 3), 5)`, \[2, 4, 1, 3, 5\]), 15)

### md:all\_native(\[2, 4, 1, 3, 5\])

Yes.

### md:all\_native(\[1, 3, 5\])

Yes.

### md:all\_native(\[5\])

Yes.

### queens(4, 1, 3, 5, 2)

Yes.

### md:compare(eq, md:native(`add(add(add(add(2, 5), 3), 1), 4)`, \[2, 5, 3, 1, 4\]), 15)

Yes.

### md:eval(md:native(`add(add(add(add(2, 5), 3), 1), 4)`, \[2, 5, 3, 1, 4\]), ?C3)

- md:eval(md:native(`add(add(add(add(2, 5), 3), 1), 4)`, \[2, 5, 3, 1, 4\]), 15)

### md:all\_native(\[2, 5, 3, 1, 4\])

Yes.

### md:all\_native(\[3, 1, 4\])

Yes.

### queens(5, 2, 4, 1, 3)

Yes.

### md:compare(eq, md:native(`add(add(add(add(3, 1), 4), 2), 5)`, \[3, 1, 4, 2, 5\]), 15)

Yes.

### md:eval(md:native(`add(add(add(add(3, 1), 4), 2), 5)`, \[3, 1, 4, 2, 5\]), ?D3)

- md:eval(md:native(`add(add(add(add(3, 1), 4), 2), 5)`, \[3, 1, 4, 2, 5\]), 15)

### md:all\_native(\[3, 1, 4, 2, 5\])

Yes.

### md:all\_native(\[4, 2, 5\])

Yes.

### queens(1, 4, 2, 5, 3)

Yes.

### md:compare(eq, md:native(`add(add(add(add(3, 5), 2), 4), 1)`, \[3, 5, 2, 4, 1\]), 15)

Yes.

### md:eval(md:native(`add(add(add(add(3, 5), 2), 4), 1)`, \[3, 5, 2, 4, 1\]), ?E3)

- md:eval(md:native(`add(add(add(add(3, 5), 2), 4), 1)`, \[3, 5, 2, 4, 1\]), 15)

### md:all\_native(\[3, 5, 2, 4, 1\])

Yes.

### md:all\_native(\[2, 4, 1\])

Yes.

### md:all\_native(\[1\])

Yes.

### queens(2, 5, 3, 1, 4)

Yes.

### md:compare(eq, md:native(`add(add(add(add(4, 1), 3), 5), 2)`, \[4, 1, 3, 5, 2\]), 15)

Yes.

### md:eval(md:native(`add(add(add(add(4, 1), 3), 5), 2)`, \[4, 1, 3, 5, 2\]), ?F3)

- md:eval(md:native(`add(add(add(add(4, 1), 3), 5), 2)`, \[4, 1, 3, 5, 2\]), 15)

### md:all\_native(\[4, 1, 3, 5, 2\])

Yes.

### md:all\_native(\[3, 5, 2\])

Yes.

### md:all\_native(\[2\])

Yes.

### queens(1, 3, 5, 2, 4)

Yes.

### md:compare(eq, md:native(`add(add(add(add(4, 2), 5), 3), 1)`, \[4, 2, 5, 3, 1\]), 15)

Yes.

### md:eval(md:native(`add(add(add(add(4, 2), 5), 3), 1)`, \[4, 2, 5, 3, 1\]), ?G3)

- md:eval(md:native(`add(add(add(add(4, 2), 5), 3), 1)`, \[4, 2, 5, 3, 1\]), 15)

### md:all\_native(\[4, 2, 5, 3, 1\])

Yes.

### md:all\_native(\[5, 3, 1\])

Yes.

### queens(3, 1, 4, 2, 5)

Yes.

### md:compare(eq, md:native(`add(add(add(add(5, 2), 4), 1), 3)`, \[5, 2, 4, 1, 3\]), 15)

Yes.

### md:eval(md:native(`add(add(add(add(5, 2), 4), 1), 3)`, \[5, 2, 4, 1, 3\]), ?H3)

- md:eval(md:native(`add(add(add(add(5, 2), 4), 1), 3)`, \[5, 2, 4, 1, 3\]), 15)

### md:all\_native(\[5, 2, 4, 1, 3\])

Yes.

### md:all\_native(\[4, 1, 3\])

Yes.

### queens(2, 4, 1, 3, 5)

Yes.

### md:compare(eq, md:native(`add(add(add(add(5, 3), 1), 4), 2)`, \[5, 3, 1, 4, 2\]), 15)

Yes.

### md:eval(md:native(`add(add(add(add(5, 3), 1), 4), 2)`, \[5, 3, 1, 4, 2\]), ?I3)

- md:eval(md:native(`add(add(add(add(5, 3), 1), 4), 2)`, \[5, 3, 1, 4, 2\]), 15)

### md:all\_native(\[5, 3, 1, 4, 2\])

Yes.

### md:all\_native(\[1, 4, 2\])

Yes.

### check 1 fails(?J3, ?K3, ?L3, ?M3, ?N3)

No answers.

### check 1 holds(1, 3, 5, 2, 4)

Yes.

### check 1 holds(1, 4, 2, 5, 3)

Yes.

### check 1 holds(2, 4, 1, 3, 5)

Yes.

### check 1 holds(2, 5, 3, 1, 4)

Yes.

### check 1 holds(3, 1, 4, 2, 5)

Yes.

### check 1 holds(3, 5, 2, 4, 1)

Yes.

### check 1 holds(4, 1, 3, 5, 2)

Yes.

### check 1 holds(4, 2, 5, 3, 1)

Yes.

### check 1 holds(5, 2, 4, 1, 3)

Yes.

### check 1 holds(5, 3, 1, 4, 2)

Yes.

### placements(10)

Yes.

### queens(1, 2, 3, 4, 5)

No.
