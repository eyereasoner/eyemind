# Proof in Logic Markdown

## Answers

### square(?y, ?x)

- square(9, -3)
- square(0, 0)
- square(16, 4)

## Check results

### square(?y, ?x)

- [x] square(9, -3)
- [x] square(0, 0)
- [x] square(16, 4)

## Steps

### question 1(9, -3)

Clause 5, line 22:

?y = 9, ?x = -3

- square(9, -3)

### square(9, -3)

Clause 4, line 15:

?x = -3, ?y = 9

- number(-3)
- ?x must be a number
- 9 = -3 \* -3

### question 1(0, 0)

Clause 5, line 22:

?y = 0, ?x = 0

- square(0, 0)

### square(0, 0)

Clause 4, line 15:

?x = 0, ?y = 0

- number(0)
- ?x must be a number
- 0 = 0 \* 0

### question 1(16, 4)

Clause 5, line 22:

?y = 16, ?x = 4

- square(16, 4)

### square(16, 4)

Clause 4, line 15:

?x = 4, ?y = 16

- number(4)
- ?x must be a number
- 16 = 4 \* 4

### check 1 holds(9, -3)

Clause 7, line 28:

?y = 9, ?x = -3

- square(9, -3)
- ?y must be a number or a date
- 9 \>= 0
- ?x must be a number
- 9 = (0 - -3) \* (0 - -3)

### check 1 holds(0, 0)

Clause 7, line 28:

?y = 0, ?x = 0

- square(0, 0)
- ?y must be a number or a date
- 0 \>= 0
- ?x must be a number
- 0 = (0 - 0) \* (0 - 0)

### check 1 holds(16, 4)

Clause 7, line 28:

?y = 16, ?x = 4

- square(16, 4)
- ?y must be a number or a date
- 16 \>= 0
- ?x must be a number
- 16 = (0 - 4) \* (0 - 4)

## Derived facts

### question 1(?A, ?B)

- question 1(9, -3)
- question 1(0, 0)
- question 1(16, 4)

### square(?A, ?B)

- square(9, -3)
- square(0, 0)
- square(16, 4)

### check 1 holds(?A, ?B)

- check 1 holds(9, -3)
- check 1 holds(0, 0)
- check 1 holds(16, 4)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(9, -3)
- question 1(0, 0)
- question 1(16, 4)

### square(?C, ?D)

- square(9, -3)
- square(0, 0)
- square(16, 4)

### check 1 holds(?E, ?F)

- check 1 holds(9, -3)
- check 1 holds(0, 0)
- check 1 holds(16, 4)

### check 1 fails(?G, ?H)

No answers.

### check 1 holds(9, -3)

Yes.

### check 1 holds(0, 0)

Yes.

### check 1 holds(16, 4)

Yes.

### square(9, -3)

Yes.

### square(0, 0)

Yes.

### square(16, 4)

Yes.

### square(-9, -3)

No.
