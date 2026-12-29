# Proof in Logic Markdown

## Answers

### discount(?person)

- discount(Alice)
- discount(Carol)

## Steps

### question 1(Alice)

Clause 7, line 31:

?person = Alice

- discount(Alice)

### discount(Alice)

Clause 5, line 19:

?person = Alice, ?age = 16

- passenger(Alice, 16, true)
- ?age must be a number or a date
- 16 \< 18

### question 1(Carol)

Clause 7, line 31:

?person = Carol

- discount(Carol)

### discount(Carol)

Clause 6, line 24:

?person = Carol, ?age = 72

- passenger(Carol, 72, true)
- ?age must be a number or a date
- 72 \>= 65

## Derived facts

### question 1(?A)

- question 1(Alice)
- question 1(Carol)

### discount(?A)

- discount(Alice)
- discount(Carol)

## Calls

### question 1(?A)

- question 1(Alice)
- question 1(Carol)

### discount(?B)

- discount(Alice)
- discount(Carol)

### discount(Alice)

Yes.

### discount(Carol)

Yes.

### discount(Bob)

No.

### discount(David)

No.
