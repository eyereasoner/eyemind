# Proof in Logic Markdown

## Answers

### confirmed(north station, ?reading, ?review)

- confirmed(north station, 18, north review)

### baseless(?review, ?quote)

- baseless(extra review, \[north station, temperature, 19\])

## Check results

### confirmed(?station, ?reading, ?review)

- [x] confirmed(north station, 18, north review)
- [x] confirmed(south station, 23, south review)

## Steps

### question 1(18, north review)

Clause 9, line 39:

?reading = 18, ?review = north review

- confirmed(north station, 18, north review)

### confirmed(north station, 18, north review)

Clause 6, line 23:

?station = north station, ?reading = 18, ?review = north review

- temperature(north station, 18)
- review(north review, \[north station, temperature, 18\], accepted)

### confirmed(south station, 23, south review)

Clause 6, line 23:

?station = south station, ?reading = 23, ?review = south review

- temperature(south station, 23)
- review(south review, \[south station, temperature, 23\], accepted)

### question 2(extra review, \[north station, temperature, 19\])

Clause 11, line 40:

?review = extra review, ?quote = \[north station, temperature, 19\]

- baseless(extra review, \[north station, temperature, 19\])

### baseless(extra review, \[north station, temperature, 19\])

Clause 8, line 32:

?review = extra review, ?quote = \[north station, temperature, 19\], ?status = accepted

- review(extra review, \[north station, temperature, 19\], accepted)
- not covered(extra review)

### covered(north review)

Clause 7, line 28:

?station = north station, ?reading = 18, ?review = north review

- confirmed(north station, 18, north review)

### covered(south review)

Clause 7, line 28:

?station = south station, ?reading = 23, ?review = south review

- confirmed(south station, 23, south review)

### check 1 holds(north station, 18, north review)

Clause 13, line 46:

?station = north station, ?reading = 18, ?review = north review, ?quote = \[north station, temperature, 18\], `List0` = \["\[\]"\], `Total0` = 1

- confirmed(north station, 18, north review)
- review(north review, \[north station, temperature, 18\], accepted)
- every "\[\]" for temperature(north station, 18): \["\[\]"\]
- 1 = count(\["\[\]"\])
- 1 = 1
- north station in \[north station, temperature, 18\]
- 18 in \[north station, temperature, 18\]

### check 1 holds(south station, 23, south review)

Clause 13, line 46:

?station = south station, ?reading = 23, ?review = south review, ?quote = \[south station, temperature, 23\], `List0` = \["\[\]"\], `Total0` = 1

- confirmed(south station, 23, south review)
- review(south review, \[south station, temperature, 23\], accepted)
- every "\[\]" for temperature(south station, 23): \["\[\]"\]
- 1 = count(\["\[\]"\])
- 1 = 1
- south station in \[south station, temperature, 23\]
- 23 in \[south station, temperature, 23\]

## Derived facts

### question 1(?A, ?B)

- question 1(18, north review)

### confirmed(?A, ?B, ?C)

- confirmed(north station, 18, north review)
- confirmed(south station, 23, south review)

### question 2(?A, ?B)

- question 2(extra review, \[north station, temperature, 19\])

### baseless(?A, ?B)

- baseless(extra review, \[north station, temperature, 19\])

### covered(?A)

- covered(north review)
- covered(south review)

### check 1 holds(?A, ?B, ?C)

- check 1 holds(north station, 18, north review)
- check 1 holds(south station, 23, south review)

### check 1 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(18, north review)

### confirmed(north station, ?C, ?D)

- confirmed(north station, 18, north review)

### question 2(?E, ?F)

- question 2(extra review, \[north station, temperature, 19\])

### baseless(?G, ?H)

- baseless(extra review, \[north station, temperature, 19\])

### covered(north review)

Yes.

### covered(south review)

Yes.

### covered(extra review)

No.

### confirmed(?I, ?J, ?K)

- confirmed(north station, 18, north review)
- confirmed(south station, 23, south review)

### check 1 holds(?L, ?M, ?N)

- check 1 holds(north station, 18, north review)
- check 1 holds(south station, 23, south review)

### md:count(\["\[\]"\], ?O)

- md:count(\["\[\]"\], 1)

### md:in(north station, \[north station, temperature, 18\])

Yes.

### md:list(\[north station, temperature, 18\])

Yes.

### md:member(north station, \[north station, temperature, 18\])

Yes.

### md:member(north station, \[temperature, 18\])

No.

### md:member(north station, \[18\])

No.

### md:member(north station, "\[\]")

No.

### md:in(18, \[north station, temperature, 18\])

Yes.

### md:member(18, \[north station, temperature, 18\])

Yes.

### md:member(18, \[temperature, 18\])

Yes.

### md:member(18, \[18\])

Yes.

### md:member(18, "\[\]")

No.

### md:in(south station, \[south station, temperature, 23\])

Yes.

### md:list(\[south station, temperature, 23\])

Yes.

### md:member(south station, \[south station, temperature, 23\])

Yes.

### md:member(south station, \[temperature, 23\])

No.

### md:member(south station, \[23\])

No.

### md:member(south station, "\[\]")

No.

### md:in(23, \[south station, temperature, 23\])

Yes.

### md:member(23, \[south station, temperature, 23\])

Yes.

### md:member(23, \[temperature, 23\])

Yes.

### md:member(23, \[23\])

Yes.

### md:member(23, "\[\]")

No.

### check 1 fails(?P, ?Q, ?R)

No answers.

### check 1 holds(north station, 18, north review)

Yes.

### check 1 holds(south station, 23, south review)

Yes.

### baseless(north review, \[north station, temperature, 18\])

No.

### confirmed(north station, 18, north review)

Yes.

### confirmed(north station, 19, extra review)

No.

### baseless(extra review, \[north station, temperature, 19\])

Yes.
