# Proof in Logic Markdown

## Answers

### low(?item, ?units)

- low(pencils, 2)
- low(pens, 3)

### reorder(?item)

- reorder(pencils)

## Check results

### reorder(?item)

- [x] reorder(pencils)

## Steps

### question 1(pencils, 2)

Clause 10, line 36:

?item = pencils, ?units = 2

- low(pencils, 2)

### low(pencils, 2)

Clause 8, line 23:

?item = pencils, ?units = 2, ?least = 5

- stock(pencils, 2)
- minimum(pencils, 5)
- ?units must be a number or a date
- ?least must be a number or a date
- 2 \< 5

### question 1(pens, 3)

Clause 10, line 36:

?item = pens, ?units = 3

- low(pens, 3)

### low(pens, 3)

Clause 8, line 23:

?item = pens, ?units = 3, ?least = 4

- stock(pens, 3)
- minimum(pens, 4)
- ?units must be a number or a date
- ?least must be a number or a date
- 3 \< 4

### question 2(pencils)

Clause 12, line 37:

?item = pencils

- reorder(pencils)

### reorder(pencils)

Clause 9, line 29:

?item = pencils, ?units = 2

- low(pencils, 2)
- not pending(pencils)

### check 1 holds(pencils)

Clause 14, line 43:

?item = pencils, ?least = 5, ?units = 2

- reorder(pencils)
- minimum(pencils, 5)
- stock(pencils, 2)
- ?least must be a number
- ?units must be a number
- 5 - 2 \>= 1
- not pending(pencils)

## Derived facts

### question 1(?A, ?B)

- question 1(pencils, 2)
- question 1(pens, 3)

### low(?A, ?B)

- low(pencils, 2)
- low(pens, 3)

### question 2(?A)

- question 2(pencils)

### reorder(?A)

- reorder(pencils)

### check 1 holds(?A)

- check 1 holds(pencils)

### check 1 fails(?A)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(pencils, 2)
- question 1(pens, 3)

### low(?C, ?D)

- low(pencils, 2)
- low(pens, 3)

### question 2(?E)

- question 2(pencils)

### reorder(?F)

- reorder(pencils)

### check 1 holds(?G)

- check 1 holds(pencils)

### check 1 fails(?H)

No answers.

### check 1 holds(pencils)

Yes.

### reorder(pencils)

Yes.

### reorder(pens)

No.

### low(pads, 4)

No.
