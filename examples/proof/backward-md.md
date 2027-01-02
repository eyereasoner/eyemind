# Proof in Logic Markdown

## Answers

### indeed(?x, ?y)

- indeed(5, 3)

## Check results

### indeed(?x, ?y)

- [x] indeed(5, 3)

## Steps

### question 1(5, 3)

Clause 7, line 35:

?x = 5, ?y = 3

- indeed(5, 3)

### indeed(5, 3)

Clause 6, line 28:

?x = 5, ?y = 3

- asked(5, 3)
- more\_interesting(5, 3)

### more\_interesting(5, 3)

Clause 5, line 20:

?x = 5, ?y = 3

- number(5)
- number(3)
- ?x must be a number or a date
- ?y must be a number or a date
- 5 \> 3

### more\_interesting(8, 3)

Clause 5, line 20:

?x = 8, ?y = 3

- number(8)
- number(3)
- ?x must be a number or a date
- ?y must be a number or a date
- 8 \> 3

### more\_interesting(8, 5)

Clause 5, line 20:

?x = 8, ?y = 5

- number(8)
- number(5)
- ?x must be a number or a date
- ?y must be a number or a date
- 8 \> 5

### check 1 holds(5, 3)

Clause 9, line 41:

?x = 5, ?y = 3, `List0` = "\[\]", `Total0` = 0

- indeed(5, 3)
- asked(5, 3)
- every "\[\]" for more\_interesting(3, 5): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A, ?B)

- question 1(5, 3)

### indeed(?A, ?B)

- indeed(5, 3)

### more\_interesting(?A, ?B)

- more\_interesting(5, 3)
- more\_interesting(8, 3)
- more\_interesting(8, 5)

### check 1 holds(?A, ?B)

- check 1 holds(5, 3)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(5, 3)

### indeed(?C, ?D)

- indeed(5, 3)

### more\_interesting(5, 3)

Yes.

### check 1 holds(?E, ?F)

- check 1 holds(5, 3)

### more\_interesting(3, 5)

No.

### md:count("\[\]", ?G)

- md:count("\[\]", 0)

### check 1 fails(?H, ?I)

No answers.

### check 1 holds(5, 3)

Yes.

### indeed(5, 3)

Yes.

### indeed(8, 3)

No.
