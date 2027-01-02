# Proof in Logic Markdown

## Answers

### maintain(?turbine, ?reason)

- maintain(t456, a year has passed)
- maintain(t456, it is old and half a year has passed)
- maintain(t456, it has a problem)
- maintain(t789, it has a problem)
- maintain(t456, it produces too little)
- maintain(t101, it produces too little)

### fine(?turbine)

- fine(t123)

## Check results

### fine(?turbine)

- [x] fine(t123)

## Steps

### question 1(t456, a year has passed)

Clause 13, line 53:

?turbine = t456, ?reason = a year has passed

- maintain(t456, a year has passed)

### maintain(t456, a year has passed)

Clause 7, line 22:

?turbine = t456, ?age = 12, ?months = 15, ?efficiency = 78

- turbine(t456, 12, 15, 78)
- ?months must be a number or a date
- 15 \>= 12

### question 1(t456, it is old and half a year has passed)

Clause 13, line 53:

?turbine = t456, ?reason = it is old and half a year has passed

- maintain(t456, it is old and half a year has passed)

### maintain(t456, it is old and half a year has passed)

Clause 8, line 27:

?turbine = t456, ?age = 12, ?months = 15, ?efficiency = 78

- turbine(t456, 12, 15, 78)
- ?age must be a number or a date
- 12 \> 10
- ?months must be a number or a date
- 15 \>= 6

### question 1(t456, it has a problem)

Clause 13, line 53:

?turbine = t456, ?reason = it has a problem

- maintain(t456, it has a problem)

### maintain(t456, it has a problem)

Clause 9, line 33:

?turbine = t456, ?what = vibration

- problem(t456, vibration)

### question 1(t789, it has a problem)

Clause 13, line 53:

?turbine = t789, ?reason = it has a problem

- maintain(t789, it has a problem)

### maintain(t789, it has a problem)

Clause 9, line 33:

?turbine = t789, ?what = noise

- problem(t789, noise)

### question 1(t456, it produces too little)

Clause 13, line 53:

?turbine = t456, ?reason = it produces too little

- maintain(t456, it produces too little)

### maintain(t456, it produces too little)

Clause 10, line 37:

?turbine = t456, ?age = 12, ?months = 15, ?efficiency = 78

- turbine(t456, 12, 15, 78)
- ?efficiency must be a number or a date
- 78 \< 80

### question 1(t101, it produces too little)

Clause 13, line 53:

?turbine = t101, ?reason = it produces too little

- maintain(t101, it produces too little)

### maintain(t101, it produces too little)

Clause 10, line 37:

?turbine = t101, ?age = 15, ?months = 5, ?efficiency = 65

- turbine(t101, 15, 5, 65)
- ?efficiency must be a number or a date
- 65 \< 80

### question 2(t123)

Clause 15, line 54:

?turbine = t123

- fine(t123)

### fine(t123)

Clause 12, line 46:

?turbine = t123, ?age = 5, ?months = 8, ?efficiency = 92

- turbine(t123, 5, 8, 92)
- not needed(t123)

### needed(t456)

Clause 11, line 42:

?turbine = t456, ?reason = a year has passed

- maintain(t456, a year has passed)

### needed(t789)

Clause 11, line 42:

?turbine = t789, ?reason = it has a problem

- maintain(t789, it has a problem)

### needed(t101)

Clause 11, line 42:

?turbine = t101, ?reason = it produces too little

- maintain(t101, it produces too little)

### check 1 holds(t123)

Clause 17, line 60:

?turbine = t123, ?age = 5, ?months = 8, ?efficiency = 92, ?what = ?A, `List0` = "\[\]", `Total0` = 0

- fine(t123)
- turbine(t123, 5, 8, 92)
- ?months must be a number or a date
- 8 \< 12
- ?efficiency must be a number or a date
- 92 \>= 80
- every ?A for problem(t123, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?B, ?C)

- question 1(t456, a year has passed)
- question 1(t456, it is old and half a year has passed)
- question 1(t456, it has a problem)
- question 1(t789, it has a problem)
- question 1(t456, it produces too little)
- question 1(t101, it produces too little)

### maintain(?B, ?C)

- maintain(t456, a year has passed)
- maintain(t456, it is old and half a year has passed)
- maintain(t456, it has a problem)
- maintain(t789, it has a problem)
- maintain(t456, it produces too little)
- maintain(t101, it produces too little)

### question 2(?B)

- question 2(t123)

### fine(?B)

- fine(t123)

### needed(?B)

- needed(t456)
- needed(t789)
- needed(t101)

### check 1 holds(?B)

- check 1 holds(t123)

### check 1 fails(?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(t456, a year has passed)
- question 1(t456, it is old and half a year has passed)
- question 1(t456, it has a problem)
- question 1(t789, it has a problem)
- question 1(t456, it produces too little)
- question 1(t101, it produces too little)

### maintain(?C, ?D)

- maintain(t456, a year has passed)
- maintain(t456, it is old and half a year has passed)
- maintain(t456, it has a problem)
- maintain(t789, it has a problem)
- maintain(t456, it produces too little)
- maintain(t101, it produces too little)

### question 2(?E)

- question 2(t123)

### fine(?F)

- fine(t123)

### needed(t123)

No.

### needed(t456)

Yes.

### needed(t789)

Yes.

### needed(t101)

Yes.

### check 1 holds(?G)

- check 1 holds(t123)

### md:count("\[\]", ?H)

- md:count("\[\]", 0)

### check 1 fails(?I)

No answers.

### check 1 holds(t123)

Yes.

### maintain(t456, a year has passed)

Yes.

### maintain(t456, it is old and half a year has passed)

Yes.

### maintain(t456, it has a problem)

Yes.

### maintain(t456, it produces too little)

Yes.

### maintain(t789, it has a problem)

Yes.

### maintain(t101, it produces too little)

Yes.

### maintain(t101, it is old and half a year has passed)

No.

### maintain(t101, a year has passed)

No.

### maintain(t123, a year has passed)

No.

### maintain(t123, it is old and half a year has passed)

No.

### maintain(t123, it produces too little)

No.

### fine(t123)

Yes.
