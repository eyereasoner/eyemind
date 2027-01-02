# Proof in Logic Markdown

## Answers

### status(?application, ?status)

- status(dr01, approved)
- status(dr01, submitted)

### payment(?application, ?payment)

- payment(dr01, some payment(dr01))

## Check results

### payment(?application, ?payment)

- [x] payment(dr01, some payment(dr01))

## Steps

### question 1(dr01, approved)

Clause 11, line 53:

?application = dr01, ?status = approved

- status(dr01, approved)

### status(dr01, approved)

Clause 9, line 38:

?application = dr01, ?farm = Alpha

- application(dr01, Alpha)
- status(dr01, submitted)
- qualifies(Alpha)

### status(dr01, submitted)

Clause 2, line 12.

### qualifies(Alpha)

Clause 8, line 27:

?farm = Alpha, ?hectares = 8, ?millimeters = 12, ?loss = 40

- area(Alpha, 8)
- rain(Alpha, 12)
- loss(Alpha, 40)
- ?hectares must be a number or a date
- 8 \>= 5
- ?millimeters must be a number or a date
- 12 \< 20
- ?loss must be a number or a date
- 40 \>= 30

### loss(Alpha, 40)

Clause 7, line 21:

?farm = Alpha, ?usual = 100, ?now = 60, ?loss = 40

- normal(Alpha, 100)
- yield(Alpha, 60)
- ?usual must be a number
- ?now must be a number
- 40 = 100 - 60

### question 1(dr01, submitted)

Clause 11, line 53:

?application = dr01, ?status = submitted

- status(dr01, submitted)

### question 2(dr01, some payment(dr01))

Clause 13, line 54:

?application = dr01, ?payment = some payment(dr01)

- payment(dr01, some payment(dr01))

### payment(dr01, some payment(dr01))

Clause 10, line 46:

?application = dr01, ?payment = some payment(dr01)

- status(dr01, approved)

### check 1 holds(dr01, some payment(dr01))

Clause 15, line 60:

?application = dr01, ?payment = some payment(dr01), ?farm = Alpha, ?hectares = 8, ?millimeters = 12

- payment(dr01, some payment(dr01))
- application(dr01, Alpha)
- status(dr01, approved)
- area(Alpha, 8)
- rain(Alpha, 12)
- ?hectares must be a number or a date
- 8 \>= 5
- ?millimeters must be a number or a date
- 12 \< 20

## Derived facts

### question 1(?A, ?B)

- question 1(dr01, approved)
- question 1(dr01, submitted)

### status(?A, ?B)

- status(dr01, approved)

### qualifies(?A)

- qualifies(Alpha)

### loss(?A, ?B)

- loss(Alpha, 40)

### question 2(?A, ?B)

- question 2(dr01, some payment(dr01))

### payment(?A, ?B)

- payment(dr01, some payment(dr01))

### check 1 holds(?A, ?B)

- check 1 holds(dr01, some payment(dr01))

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(dr01, approved)
- question 1(dr01, submitted)

### status(?C, ?D)

- status(dr01, approved)
- status(dr01, submitted)

### status(dr01, submitted)

Yes.

### qualifies(Alpha)

Yes.

### loss(Alpha, ?E)

- loss(Alpha, 40)

### question 2(?F, ?G)

- question 2(dr01, some payment(dr01))

### payment(?H, ?I)

- payment(dr01, some payment(dr01))

### status(?J, approved)

- status(dr01, approved)

### check 1 holds(?K, ?L)

- check 1 holds(dr01, some payment(dr01))

### status(dr01, approved)

Yes.

### check 1 fails(?M, ?N)

No answers.

### check 1 holds(dr01, some payment(dr01))

Yes.
