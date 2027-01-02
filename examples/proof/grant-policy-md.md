# Proof in Logic Markdown

## Answers

### grant(?person)

- grant(Ann)
- grant(Cara)
- grant(Dan)

### extra(?person)

- extra(Ann)
- extra(Dan)

### refused(?person, ?reason)

- refused(Bob, the income is too high)
- refused(Eve, there was a grant before)

## Check results

### grant(?person)

- [x] grant(Ann)
- [x] grant(Cara)
- [x] grant(Dan)

### extra(?person)

- [x] extra(Ann)
- [x] extra(Dan)

## Steps

### question 1(Ann)

Clause 13, line 52:

?person = Ann

- grant(Ann)

### grant(Ann)

Clause 9, line 25:

?person = Ann, ?income = 2100, ?people = 4, ?limit = 2500

- applicant(Ann, 2100, 4)
- limit(2500)
- ?income must be a number or a date
- ?limit must be a number or a date
- 2100 \< 2500
- not received(Ann)

### question 1(Cara)

Clause 13, line 52:

?person = Cara

- grant(Cara)

### grant(Cara)

Clause 9, line 25:

?person = Cara, ?income = 1800, ?people = 1, ?limit = 2500

- applicant(Cara, 1800, 1)
- limit(2500)
- ?income must be a number or a date
- ?limit must be a number or a date
- 1800 \< 2500
- not received(Cara)

### question 1(Dan)

Clause 13, line 52:

?person = Dan

- grant(Dan)

### grant(Dan)

Clause 9, line 25:

?person = Dan, ?income = 2400, ?people = 3, ?limit = 2500

- applicant(Dan, 2400, 3)
- limit(2500)
- ?income must be a number or a date
- ?limit must be a number or a date
- 2400 \< 2500
- not received(Dan)

### question 2(Ann)

Clause 15, line 53:

?person = Ann

- extra(Ann)

### extra(Ann)

Clause 10, line 32:

?person = Ann, ?income = 2100, ?people = 4, ?many = 3

- grant(Ann)
- applicant(Ann, 2100, 4)
- large(3)
- ?people must be a number or a date
- ?many must be a number or a date
- 4 \>= 3

### question 2(Dan)

Clause 15, line 53:

?person = Dan

- extra(Dan)

### extra(Dan)

Clause 10, line 32:

?person = Dan, ?income = 2400, ?people = 3, ?many = 3

- grant(Dan)
- applicant(Dan, 2400, 3)
- large(3)
- ?people must be a number or a date
- ?many must be a number or a date
- 3 \>= 3

### question 3(Bob, the income is too high)

Clause 17, line 54:

?person = Bob, ?reason = the income is too high

- refused(Bob, the income is too high)

### refused(Bob, the income is too high)

Clause 11, line 39:

?person = Bob, ?income = 2900, ?people = 2, ?limit = 2500

- applicant(Bob, 2900, 2)
- limit(2500)
- ?income must be a number or a date
- ?limit must be a number or a date
- 2900 \>= 2500

### question 3(Eve, there was a grant before)

Clause 17, line 54:

?person = Eve, ?reason = there was a grant before

- refused(Eve, there was a grant before)

### refused(Eve, there was a grant before)

Clause 12, line 45:

?person = Eve, ?income = 2000, ?people = 2

- applicant(Eve, 2000, 2)
- received(Eve)

### check 1 holds(Ann)

Clause 19, line 60:

?person = Ann, ?income = 2100, ?people = 4, ?reason = ?A, `List0` = "\[\]", `Total0` = 0

- grant(Ann)
- applicant(Ann, 2100, 4)
- every ?A for refused(Ann, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Cara)

Clause 19, line 60:

?person = Cara, ?income = 1800, ?people = 1, ?reason = ?A, `List0` = "\[\]", `Total0` = 0

- grant(Cara)
- applicant(Cara, 1800, 1)
- every ?A for refused(Cara, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Dan)

Clause 19, line 60:

?person = Dan, ?income = 2400, ?people = 3, ?reason = ?A, `List0` = "\[\]", `Total0` = 0

- grant(Dan)
- applicant(Dan, 2400, 3)
- every ?A for refused(Dan, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(Ann)

Clause 23, line 65:

?person = Ann, ?income = 2100, ?people = 4

- extra(Ann)
- grant(Ann)
- applicant(Ann, 2100, 4)
- ?people must be a number or a date
- 4 \> 2

### check 2 holds(Dan)

Clause 23, line 65:

?person = Dan, ?income = 2400, ?people = 3

- extra(Dan)
- grant(Dan)
- applicant(Dan, 2400, 3)
- ?people must be a number or a date
- 3 \> 2

## Derived facts

### question 1(?B)

- question 1(Ann)
- question 1(Cara)
- question 1(Dan)

### grant(?B)

- grant(Ann)
- grant(Cara)
- grant(Dan)

### question 2(?B)

- question 2(Ann)
- question 2(Dan)

### extra(?B)

- extra(Ann)
- extra(Dan)

### question 3(?B, ?C)

- question 3(Bob, the income is too high)
- question 3(Eve, there was a grant before)

### refused(?B, ?C)

- refused(Bob, the income is too high)
- refused(Eve, there was a grant before)

### check 1 holds(?B)

- check 1 holds(Ann)
- check 1 holds(Cara)
- check 1 holds(Dan)

### check 1 fails(?B)

No answers.

### check 2 holds(?B)

- check 2 holds(Ann)
- check 2 holds(Dan)

### check 2 fails(?B)

No answers.

## Calls

### question 1(?A)

- question 1(Ann)
- question 1(Cara)
- question 1(Dan)

### grant(?B)

- grant(Ann)
- grant(Cara)
- grant(Dan)

### question 2(?C)

- question 2(Ann)
- question 2(Dan)

### extra(?D)

- extra(Ann)
- extra(Dan)

### question 3(?E, ?F)

- question 3(Bob, the income is too high)
- question 3(Eve, there was a grant before)

### refused(?G, ?H)

- refused(Bob, the income is too high)
- refused(Eve, there was a grant before)

### check 1 holds(?I)

- check 1 holds(Ann)
- check 1 holds(Cara)
- check 1 holds(Dan)

### refused(Ann, ?J)

No answers.

### md:count("\[\]", ?K)

- md:count("\[\]", 0)

### refused(Cara, ?J)

No answers.

### refused(Dan, ?J)

No answers.

### check 1 fails(?L)

No answers.

### check 1 holds(Ann)

Yes.

### check 1 holds(Cara)

Yes.

### check 1 holds(Dan)

Yes.

### check 2 holds(?M)

- check 2 holds(Ann)
- check 2 holds(Dan)

### grant(Ann)

Yes.

### grant(Dan)

Yes.

### check 2 fails(?N)

No answers.

### check 2 holds(Ann)

Yes.

### check 2 holds(Dan)

Yes.

### grant(Cara)

Yes.

### extra(Ann)

Yes.

### extra(Dan)

Yes.

### refused(Bob, the income is too high)

Yes.

### refused(Eve, there was a grant before)

Yes.

### grant(Bob)

No.

### refused(Ann, there was a grant before)

No.
