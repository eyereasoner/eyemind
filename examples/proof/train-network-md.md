# Proof in Logic Markdown

## Answers

### reaches(Amsterdam, ?city)

- reaches(Amsterdam, Brussels)
- reaches(Amsterdam, Amsterdam)
- reaches(Amsterdam, Paris)
- reaches(Amsterdam, Lyon)

### unreachable(?city)

- unreachable(London)

## Check results

### reaches(Amsterdam, ?city)

- [x] reaches(Amsterdam, Brussels)
- [x] reaches(Amsterdam, Amsterdam)
- [x] reaches(Amsterdam, Paris)
- [x] reaches(Amsterdam, Lyon)

### unreachable(?city)

- [x] unreachable(London)

## Steps

### question 1(Brussels)

Clause 15, line 41:

?city = Brussels

- reaches(Amsterdam, Brussels)

### reaches(Amsterdam, Brussels)

Clause 12, line 25:

?from = Amsterdam, ?to = Brussels

- train(Amsterdam, Brussels)

### question 1(Amsterdam)

Clause 15, line 41:

?city = Amsterdam

- reaches(Amsterdam, Amsterdam)

### reaches(Amsterdam, Amsterdam)

Clause 13, line 29:

?from = Amsterdam, ?change = Brussels, ?to = Amsterdam

- reaches(Amsterdam, Brussels)
- train(Brussels, Amsterdam)

### question 1(Paris)

Clause 15, line 41:

?city = Paris

- reaches(Amsterdam, Paris)

### reaches(Amsterdam, Paris)

Clause 13, line 29:

?from = Amsterdam, ?change = Brussels, ?to = Paris

- reaches(Amsterdam, Brussels)
- train(Brussels, Paris)

### question 1(Lyon)

Clause 15, line 41:

?city = Lyon

- reaches(Amsterdam, Lyon)

### reaches(Amsterdam, Lyon)

Clause 13, line 29:

?from = Amsterdam, ?change = Paris, ?to = Lyon

- reaches(Amsterdam, Paris)
- train(Paris, Lyon)

### reaches(Brussels, Amsterdam)

Clause 12, line 25:

?from = Brussels, ?to = Amsterdam

- train(Brussels, Amsterdam)

### reaches(Brussels, Paris)

Clause 12, line 25:

?from = Brussels, ?to = Paris

- train(Brussels, Paris)

### reaches(Paris, Brussels)

Clause 12, line 25:

?from = Paris, ?to = Brussels

- train(Paris, Brussels)

### reaches(Paris, Lyon)

Clause 12, line 25:

?from = Paris, ?to = Lyon

- train(Paris, Lyon)

### reaches(London, Paris)

Clause 12, line 25:

?from = London, ?to = Paris

- train(London, Paris)

### reaches(Brussels, Brussels)

Clause 13, line 29:

?from = Brussels, ?change = Amsterdam, ?to = Brussels

- reaches(Brussels, Amsterdam)
- train(Amsterdam, Brussels)

### reaches(Brussels, Lyon)

Clause 13, line 29:

?from = Brussels, ?change = Paris, ?to = Lyon

- reaches(Brussels, Paris)
- train(Paris, Lyon)

### reaches(Paris, Amsterdam)

Clause 13, line 29:

?from = Paris, ?change = Brussels, ?to = Amsterdam

- reaches(Paris, Brussels)
- train(Brussels, Amsterdam)

### reaches(Paris, Paris)

Clause 13, line 29:

?from = Paris, ?change = Brussels, ?to = Paris

- reaches(Paris, Brussels)
- train(Brussels, Paris)

### reaches(London, Brussels)

Clause 13, line 29:

?from = London, ?change = Paris, ?to = Brussels

- reaches(London, Paris)
- train(Paris, Brussels)

### reaches(London, Lyon)

Clause 13, line 29:

?from = London, ?change = Paris, ?to = Lyon

- reaches(London, Paris)
- train(Paris, Lyon)

### reaches(London, Amsterdam)

Clause 13, line 29:

?from = London, ?change = Brussels, ?to = Amsterdam

- reaches(London, Brussels)
- train(Brussels, Amsterdam)

### question 2(London)

Clause 17, line 42:

?city = London

- unreachable(London)

### unreachable(London)

Clause 14, line 34:

?city = London

- city(London)
- not reaches(Amsterdam, London)

### check 1 holds(Brussels)

Clause 19, line 48:

?city = Brussels, ?last = Amsterdam

- reaches(Amsterdam, Brussels)
- train(Amsterdam, Brussels)
- reaches(Amsterdam, Amsterdam)

### check 1 holds(Amsterdam)

Clause 19, line 48:

?city = Amsterdam, ?last = Brussels

- reaches(Amsterdam, Amsterdam)
- train(Brussels, Amsterdam)
- reaches(Amsterdam, Brussels)

### check 1 holds(Paris)

Clause 19, line 48:

?city = Paris, ?last = Brussels

- reaches(Amsterdam, Paris)
- train(Brussels, Paris)
- reaches(Amsterdam, Brussels)

### check 1 holds(Lyon)

Clause 19, line 48:

?city = Lyon, ?last = Paris

- reaches(Amsterdam, Lyon)
- train(Paris, Lyon)
- reaches(Amsterdam, Paris)

### check 2 holds(London)

Clause 23, line 55:

?city = London, ?from = ?A, `List0` = "\[\]", `Total0` = 0

- unreachable(London)
- city(London)
- every ?A for reaches(Amsterdam, ?A), train(?A, London): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?B)

- question 1(Brussels)
- question 1(Amsterdam)
- question 1(Paris)
- question 1(Lyon)

### reaches(?B, ?C)

- reaches(Amsterdam, Brussels)
- reaches(Brussels, Amsterdam)
- reaches(Brussels, Paris)
- reaches(Paris, Brussels)
- reaches(Paris, Lyon)
- reaches(London, Paris)
- reaches(Amsterdam, Amsterdam)
- reaches(Amsterdam, Paris)
- reaches(Brussels, Brussels)
- reaches(Brussels, Lyon)
- reaches(Paris, Amsterdam)
- reaches(Paris, Paris)
- reaches(London, Brussels)
- reaches(London, Lyon)
- reaches(Amsterdam, Lyon)
- reaches(London, Amsterdam)

### question 2(?B)

- question 2(London)

### unreachable(?B)

- unreachable(London)

### check 1 holds(?B)

- check 1 holds(Brussels)
- check 1 holds(Amsterdam)
- check 1 holds(Paris)
- check 1 holds(Lyon)

### check 1 fails(?B)

No answers.

### check 2 holds(?B)

- check 2 holds(London)

### check 2 fails(?B)

No answers.

## Calls

### question 1(?A)

- question 1(Brussels)
- question 1(Amsterdam)
- question 1(Paris)
- question 1(Lyon)

### reaches(Amsterdam, ?B)

- reaches(Amsterdam, Brussels)
- reaches(Amsterdam, Amsterdam)
- reaches(Amsterdam, Paris)
- reaches(Amsterdam, Lyon)

### reaches(?C, ?D)

- reaches(Amsterdam, Brussels)
- reaches(Brussels, Amsterdam)
- reaches(Brussels, Paris)
- reaches(Paris, Brussels)
- reaches(Paris, Lyon)
- reaches(London, Paris)
- reaches(Amsterdam, Amsterdam)
- reaches(Amsterdam, Paris)
- reaches(Brussels, Brussels)
- reaches(Brussels, Lyon)
- reaches(Paris, Amsterdam)
- reaches(Paris, Paris)
- reaches(London, Brussels)
- reaches(London, Lyon)
- reaches(Amsterdam, Lyon)
- reaches(London, Amsterdam)

### question 2(?E)

- question 2(London)

### unreachable(?F)

- unreachable(London)

### reaches(Amsterdam, Amsterdam)

Yes.

### reaches(Amsterdam, Brussels)

Yes.

### reaches(Amsterdam, Paris)

Yes.

### reaches(Amsterdam, Lyon)

Yes.

### reaches(Amsterdam, London)

No.

### check 1 holds(?G)

- check 1 holds(Brussels)
- check 1 holds(Amsterdam)
- check 1 holds(Paris)
- check 1 holds(Lyon)

### check 1 fails(?H)

No answers.

### check 1 holds(Brussels)

Yes.

### check 1 holds(Amsterdam)

Yes.

### check 1 holds(Paris)

Yes.

### check 1 holds(Lyon)

Yes.

### check 2 holds(?I)

- check 2 holds(London)

### md:count("\[\]", ?J)

- md:count("\[\]", 0)

### check 2 fails(?K)

No answers.

### check 2 holds(London)

Yes.

### reaches(Lyon, Paris)

No.

### unreachable(London)

Yes.

### unreachable(Paris)

No.
