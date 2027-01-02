# Proof in Logic Markdown

## Answers

### decision(?person, ?what)

- decision(Bob, refusal)
- decision(Ann, grant)
- decision(Cara, grant)
- decision(Dan, grant)
- decision(Ann, extra)
- decision(Dan, extra)

### risky(?person, ?what)

- risky(Cara, grant)
- risky(Dan, grant)
- risky(Dan, extra)

### rests((Dan, extra), ?fact)

- rests(\[Dan, extra\], \[Dan, grant\])
- rests(\[Dan, extra\], \[Dan, household\])
- rests(\[Dan, extra\], \[Dan, income\])
- rests(\[Dan, extra\], \[Dan, no earlier grant\])

## Check results

### risky(?person, ?what)

- [x] risky(Cara, grant)
- [x] risky(Dan, grant)
- [x] risky(Dan, extra)

### decision(?person, ?what)

- [x] decision(Bob, refusal)
- [x] decision(Ann, grant)
- [x] decision(Cara, grant)
- [x] decision(Dan, grant)
- [x] decision(Ann, extra)
- [x] decision(Dan, extra)

### uses((?person, ?what), ?fact)

- [x] uses(\[Bob, refusal\], \[Bob, income\])
- [x] uses(\[Ann, grant\], \[Ann, income\])
- [x] uses(\[Cara, grant\], \[Cara, income\])
- [x] uses(\[Dan, grant\], \[Dan, income\])
- [x] uses(\[Ann, grant\], \[Ann, no earlier grant\])
- [x] uses(\[Cara, grant\], \[Cara, no earlier grant\])
- [x] uses(\[Dan, grant\], \[Dan, no earlier grant\])
- [x] uses(\[Ann, extra\], \[Ann, grant\])
- [x] uses(\[Dan, extra\], \[Dan, grant\])
- [x] uses(\[Ann, extra\], \[Ann, household\])
- [x] uses(\[Dan, extra\], \[Dan, household\])

## Steps

### question 1(Bob, refusal)

Clause 22, line 80:

?person = Bob, ?what = refusal

- decision(Bob, refusal)

### decision(Bob, refusal)

Clause 14, line 40:

?person = Bob, ?income = 2900, ?people = 2

- applicant(Bob, 2900, 2)
- ?income must be a number or a date
- 2900 \>= 2500

### question 1(Ann, grant)

Clause 22, line 80:

?person = Ann, ?what = grant

- decision(Ann, grant)

### decision(Ann, grant)

Clause 12, line 28:

?person = Ann, ?income = 2100, ?people = 4

- applicant(Ann, 2100, 4)
- ?income must be a number or a date
- 2100 \< 2500
- not received(Ann)

### question 1(Cara, grant)

Clause 22, line 80:

?person = Cara, ?what = grant

- decision(Cara, grant)

### decision(Cara, grant)

Clause 12, line 28:

?person = Cara, ?income = 1800, ?people = 1

- applicant(Cara, 1800, 1)
- ?income must be a number or a date
- 1800 \< 2500
- not received(Cara)

### question 1(Dan, grant)

Clause 22, line 80:

?person = Dan, ?what = grant

- decision(Dan, grant)

### decision(Dan, grant)

Clause 12, line 28:

?person = Dan, ?income = 2400, ?people = 3

- applicant(Dan, 2400, 3)
- ?income must be a number or a date
- 2400 \< 2500
- not received(Dan)

### question 1(Ann, extra)

Clause 22, line 80:

?person = Ann, ?what = extra

- decision(Ann, extra)

### decision(Ann, extra)

Clause 13, line 34:

?person = Ann, ?income = 2100, ?people = 4

- decision(Ann, grant)
- applicant(Ann, 2100, 4)
- ?people must be a number or a date
- 4 \>= 3

### question 1(Dan, extra)

Clause 22, line 80:

?person = Dan, ?what = extra

- decision(Dan, extra)

### decision(Dan, extra)

Clause 13, line 34:

?person = Dan, ?income = 2400, ?people = 3

- decision(Dan, grant)
- applicant(Dan, 2400, 3)
- ?people must be a number or a date
- 3 \>= 3

### question 2(Cara, grant)

Clause 24, line 81:

?person = Cara, ?what = grant

- risky(Cara, grant)

### risky(Cara, grant)

Clause 21, line 73:

?person = Cara, ?what = grant

- rests(\[Cara, grant\], \[Cara, income\])
- evidence(Cara, declared)

### rests(\[Cara, grant\], \[Cara, income\])

Clause 19, line 64:

?decision = \[Cara, grant\], ?fact = \[Cara, income\]

- uses(\[Cara, grant\], \[Cara, income\])

### uses(\[Cara, grant\], \[Cara, income\])

Clause 15, line 47:

?person = Cara, ?what = grant

- decision(Cara, grant)
- grant in \[grant, refusal\]

### question 2(Dan, grant)

Clause 24, line 81:

?person = Dan, ?what = grant

- risky(Dan, grant)

### risky(Dan, grant)

Clause 21, line 73:

?person = Dan, ?what = grant

- rests(\[Dan, grant\], \[Dan, income\])
- evidence(Dan, declared)

### rests(\[Dan, grant\], \[Dan, income\])

Clause 19, line 64:

?decision = \[Dan, grant\], ?fact = \[Dan, income\]

- uses(\[Dan, grant\], \[Dan, income\])

### uses(\[Dan, grant\], \[Dan, income\])

Clause 15, line 47:

?person = Dan, ?what = grant

- decision(Dan, grant)
- grant in \[grant, refusal\]

### question 2(Dan, extra)

Clause 24, line 81:

?person = Dan, ?what = extra

- risky(Dan, extra)

### risky(Dan, extra)

Clause 21, line 73:

?person = Dan, ?what = extra

- rests(\[Dan, extra\], \[Dan, income\])
- evidence(Dan, declared)

### rests(\[Dan, extra\], \[Dan, income\])

Clause 20, line 68:

?decision = \[Dan, extra\], ?other = \[Dan, grant\], ?fact = \[Dan, income\]

- uses(\[Dan, extra\], \[Dan, grant\])
- rests(\[Dan, grant\], \[Dan, income\])

### uses(\[Dan, extra\], \[Dan, grant\])

Clause 17, line 56:

?person = Dan

- decision(Dan, extra)

### rests(\[Bob, refusal\], \[Bob, income\])

Clause 19, line 64:

?decision = \[Bob, refusal\], ?fact = \[Bob, income\]

- uses(\[Bob, refusal\], \[Bob, income\])

### uses(\[Bob, refusal\], \[Bob, income\])

Clause 15, line 47:

?person = Bob, ?what = refusal

- decision(Bob, refusal)
- refusal in \[grant, refusal\]

### rests(\[Ann, grant\], \[Ann, income\])

Clause 19, line 64:

?decision = \[Ann, grant\], ?fact = \[Ann, income\]

- uses(\[Ann, grant\], \[Ann, income\])

### uses(\[Ann, grant\], \[Ann, income\])

Clause 15, line 47:

?person = Ann, ?what = grant

- decision(Ann, grant)
- grant in \[grant, refusal\]

### rests(\[Ann, grant\], \[Ann, no earlier grant\])

Clause 19, line 64:

?decision = \[Ann, grant\], ?fact = \[Ann, no earlier grant\]

- uses(\[Ann, grant\], \[Ann, no earlier grant\])

### uses(\[Ann, grant\], \[Ann, no earlier grant\])

Clause 16, line 52:

?person = Ann

- decision(Ann, grant)

### rests(\[Cara, grant\], \[Cara, no earlier grant\])

Clause 19, line 64:

?decision = \[Cara, grant\], ?fact = \[Cara, no earlier grant\]

- uses(\[Cara, grant\], \[Cara, no earlier grant\])

### uses(\[Cara, grant\], \[Cara, no earlier grant\])

Clause 16, line 52:

?person = Cara

- decision(Cara, grant)

### rests(\[Dan, grant\], \[Dan, no earlier grant\])

Clause 19, line 64:

?decision = \[Dan, grant\], ?fact = \[Dan, no earlier grant\]

- uses(\[Dan, grant\], \[Dan, no earlier grant\])

### uses(\[Dan, grant\], \[Dan, no earlier grant\])

Clause 16, line 52:

?person = Dan

- decision(Dan, grant)

### rests(\[Ann, extra\], \[Ann, grant\])

Clause 19, line 64:

?decision = \[Ann, extra\], ?fact = \[Ann, grant\]

- uses(\[Ann, extra\], \[Ann, grant\])

### uses(\[Ann, extra\], \[Ann, grant\])

Clause 17, line 56:

?person = Ann

- decision(Ann, extra)

### rests(\[Dan, extra\], \[Dan, grant\])

Clause 19, line 64:

?decision = \[Dan, extra\], ?fact = \[Dan, grant\]

- uses(\[Dan, extra\], \[Dan, grant\])

### rests(\[Ann, extra\], \[Ann, household\])

Clause 19, line 64:

?decision = \[Ann, extra\], ?fact = \[Ann, household\]

- uses(\[Ann, extra\], \[Ann, household\])

### uses(\[Ann, extra\], \[Ann, household\])

Clause 18, line 60:

?person = Ann

- decision(Ann, extra)

### rests(\[Dan, extra\], \[Dan, household\])

Clause 19, line 64:

?decision = \[Dan, extra\], ?fact = \[Dan, household\]

- uses(\[Dan, extra\], \[Dan, household\])

### uses(\[Dan, extra\], \[Dan, household\])

Clause 18, line 60:

?person = Dan

- decision(Dan, extra)

### rests(\[Ann, extra\], \[Ann, income\])

Clause 20, line 68:

?decision = \[Ann, extra\], ?other = \[Ann, grant\], ?fact = \[Ann, income\]

- uses(\[Ann, extra\], \[Ann, grant\])
- rests(\[Ann, grant\], \[Ann, income\])

### rests(\[Ann, extra\], \[Ann, no earlier grant\])

Clause 20, line 68:

?decision = \[Ann, extra\], ?other = \[Ann, grant\], ?fact = \[Ann, no earlier grant\]

- uses(\[Ann, extra\], \[Ann, grant\])
- rests(\[Ann, grant\], \[Ann, no earlier grant\])

### rests(\[Dan, extra\], \[Dan, no earlier grant\])

Clause 20, line 68:

?decision = \[Dan, extra\], ?other = \[Dan, grant\], ?fact = \[Dan, no earlier grant\]

- uses(\[Dan, extra\], \[Dan, grant\])
- rests(\[Dan, grant\], \[Dan, no earlier grant\])

### question 3(\[Dan, grant\])

Clause 26, line 82:

?fact = \[Dan, grant\]

- rests(\[Dan, extra\], \[Dan, grant\])

### question 3(\[Dan, household\])

Clause 26, line 82:

?fact = \[Dan, household\]

- rests(\[Dan, extra\], \[Dan, household\])

### question 3(\[Dan, income\])

Clause 26, line 82:

?fact = \[Dan, income\]

- rests(\[Dan, extra\], \[Dan, income\])

### question 3(\[Dan, no earlier grant\])

Clause 26, line 82:

?fact = \[Dan, no earlier grant\]

- rests(\[Dan, extra\], \[Dan, no earlier grant\])

### check 1 holds(Cara, grant)

Clause 28, line 86:

?person = Cara, ?what = grant, ?how = declared

- risky(Cara, grant)
- decision(Cara, grant)
- evidence(Cara, declared)
- declared \!= payslip

### check 1 holds(Dan, grant)

Clause 28, line 86:

?person = Dan, ?what = grant, ?how = declared

- risky(Dan, grant)
- decision(Dan, grant)
- evidence(Dan, declared)
- declared \!= payslip

### check 1 holds(Dan, extra)

Clause 28, line 86:

?person = Dan, ?what = extra, ?how = declared

- risky(Dan, extra)
- decision(Dan, extra)
- evidence(Dan, declared)
- declared \!= payslip

### check 2 holds(Bob, refusal)

Clause 32, line 94:

?person = Bob, ?what = refusal, ?income = 2900, ?people = 2

- decision(Bob, refusal)
- rests(\[Bob, refusal\], \[Bob, income\])
- applicant(Bob, 2900, 2)

### check 2 holds(Ann, grant)

Clause 32, line 94:

?person = Ann, ?what = grant, ?income = 2100, ?people = 4

- decision(Ann, grant)
- rests(\[Ann, grant\], \[Ann, income\])
- applicant(Ann, 2100, 4)

### check 2 holds(Cara, grant)

Clause 32, line 94:

?person = Cara, ?what = grant, ?income = 1800, ?people = 1

- decision(Cara, grant)
- rests(\[Cara, grant\], \[Cara, income\])
- applicant(Cara, 1800, 1)

### check 2 holds(Dan, grant)

Clause 32, line 94:

?person = Dan, ?what = grant, ?income = 2400, ?people = 3

- decision(Dan, grant)
- rests(\[Dan, grant\], \[Dan, income\])
- applicant(Dan, 2400, 3)

### check 2 holds(Ann, extra)

Clause 32, line 94:

?person = Ann, ?what = extra, ?income = 2100, ?people = 4

- decision(Ann, extra)
- rests(\[Ann, extra\], \[Ann, income\])
- applicant(Ann, 2100, 4)

### check 2 holds(Dan, extra)

Clause 32, line 94:

?person = Dan, ?what = extra, ?income = 2400, ?people = 3

- decision(Dan, extra)
- rests(\[Dan, extra\], \[Dan, income\])
- applicant(Dan, 2400, 3)

### check 3 holds(Bob, refusal, \[Bob, income\])

Clause 36, line 99:

?person = Bob, ?what = refusal, ?fact = \[Bob, income\]

- uses(\[Bob, refusal\], \[Bob, income\])
- decision(Bob, refusal)

### check 3 holds(Ann, grant, \[Ann, income\])

Clause 36, line 99:

?person = Ann, ?what = grant, ?fact = \[Ann, income\]

- uses(\[Ann, grant\], \[Ann, income\])
- decision(Ann, grant)

### check 3 holds(Cara, grant, \[Cara, income\])

Clause 36, line 99:

?person = Cara, ?what = grant, ?fact = \[Cara, income\]

- uses(\[Cara, grant\], \[Cara, income\])
- decision(Cara, grant)

### check 3 holds(Dan, grant, \[Dan, income\])

Clause 36, line 99:

?person = Dan, ?what = grant, ?fact = \[Dan, income\]

- uses(\[Dan, grant\], \[Dan, income\])
- decision(Dan, grant)

### check 3 holds(Ann, grant, \[Ann, no earlier grant\])

Clause 36, line 99:

?person = Ann, ?what = grant, ?fact = \[Ann, no earlier grant\]

- uses(\[Ann, grant\], \[Ann, no earlier grant\])
- decision(Ann, grant)

### check 3 holds(Cara, grant, \[Cara, no earlier grant\])

Clause 36, line 99:

?person = Cara, ?what = grant, ?fact = \[Cara, no earlier grant\]

- uses(\[Cara, grant\], \[Cara, no earlier grant\])
- decision(Cara, grant)

### check 3 holds(Dan, grant, \[Dan, no earlier grant\])

Clause 36, line 99:

?person = Dan, ?what = grant, ?fact = \[Dan, no earlier grant\]

- uses(\[Dan, grant\], \[Dan, no earlier grant\])
- decision(Dan, grant)

### check 3 holds(Ann, extra, \[Ann, grant\])

Clause 36, line 99:

?person = Ann, ?what = extra, ?fact = \[Ann, grant\]

- uses(\[Ann, extra\], \[Ann, grant\])
- decision(Ann, extra)

### check 3 holds(Dan, extra, \[Dan, grant\])

Clause 36, line 99:

?person = Dan, ?what = extra, ?fact = \[Dan, grant\]

- uses(\[Dan, extra\], \[Dan, grant\])
- decision(Dan, extra)

### check 3 holds(Ann, extra, \[Ann, household\])

Clause 36, line 99:

?person = Ann, ?what = extra, ?fact = \[Ann, household\]

- uses(\[Ann, extra\], \[Ann, household\])
- decision(Ann, extra)

### check 3 holds(Dan, extra, \[Dan, household\])

Clause 36, line 99:

?person = Dan, ?what = extra, ?fact = \[Dan, household\]

- uses(\[Dan, extra\], \[Dan, household\])
- decision(Dan, extra)

## Derived facts

### question 1(?A, ?B)

- question 1(Bob, refusal)
- question 1(Ann, grant)
- question 1(Cara, grant)
- question 1(Dan, grant)
- question 1(Ann, extra)
- question 1(Dan, extra)

### decision(?A, ?B)

- decision(Bob, refusal)
- decision(Ann, grant)
- decision(Cara, grant)
- decision(Dan, grant)
- decision(Ann, extra)
- decision(Dan, extra)

### question 2(?A, ?B)

- question 2(Cara, grant)
- question 2(Dan, grant)
- question 2(Dan, extra)

### risky(?A, ?B)

- risky(Cara, grant)
- risky(Dan, grant)
- risky(Dan, extra)

### rests(?A, ?B)

- rests(\[Bob, refusal\], \[Bob, income\])
- rests(\[Ann, grant\], \[Ann, income\])
- rests(\[Cara, grant\], \[Cara, income\])
- rests(\[Dan, grant\], \[Dan, income\])
- rests(\[Ann, grant\], \[Ann, no earlier grant\])
- rests(\[Cara, grant\], \[Cara, no earlier grant\])
- rests(\[Dan, grant\], \[Dan, no earlier grant\])
- rests(\[Ann, extra\], \[Ann, grant\])
- rests(\[Dan, extra\], \[Dan, grant\])
- rests(\[Ann, extra\], \[Ann, household\])
- rests(\[Dan, extra\], \[Dan, household\])
- rests(\[Ann, extra\], \[Ann, income\])
- rests(\[Ann, extra\], \[Ann, no earlier grant\])
- rests(\[Dan, extra\], \[Dan, income\])
- rests(\[Dan, extra\], \[Dan, no earlier grant\])

### uses(?A, ?B)

- uses(\[Bob, refusal\], \[Bob, income\])
- uses(\[Ann, grant\], \[Ann, income\])
- uses(\[Cara, grant\], \[Cara, income\])
- uses(\[Dan, grant\], \[Dan, income\])
- uses(\[Ann, grant\], \[Ann, no earlier grant\])
- uses(\[Cara, grant\], \[Cara, no earlier grant\])
- uses(\[Dan, grant\], \[Dan, no earlier grant\])
- uses(\[Ann, extra\], \[Ann, grant\])
- uses(\[Dan, extra\], \[Dan, grant\])
- uses(\[Ann, extra\], \[Ann, household\])
- uses(\[Dan, extra\], \[Dan, household\])

### question 3(?A)

- question 3(\[Dan, grant\])
- question 3(\[Dan, household\])
- question 3(\[Dan, income\])
- question 3(\[Dan, no earlier grant\])

### check 1 holds(?A, ?B)

- check 1 holds(Cara, grant)
- check 1 holds(Dan, grant)
- check 1 holds(Dan, extra)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(Bob, refusal)
- check 2 holds(Ann, grant)
- check 2 holds(Cara, grant)
- check 2 holds(Dan, grant)
- check 2 holds(Ann, extra)
- check 2 holds(Dan, extra)

### check 2 fails(?A, ?B)

No answers.

### check 3 holds(?A, ?B, ?C)

- check 3 holds(Bob, refusal, \[Bob, income\])
- check 3 holds(Ann, grant, \[Ann, income\])
- check 3 holds(Cara, grant, \[Cara, income\])
- check 3 holds(Dan, grant, \[Dan, income\])
- check 3 holds(Ann, grant, \[Ann, no earlier grant\])
- check 3 holds(Cara, grant, \[Cara, no earlier grant\])
- check 3 holds(Dan, grant, \[Dan, no earlier grant\])
- check 3 holds(Ann, extra, \[Ann, grant\])
- check 3 holds(Dan, extra, \[Dan, grant\])
- check 3 holds(Ann, extra, \[Ann, household\])
- check 3 holds(Dan, extra, \[Dan, household\])

### check 3 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Bob, refusal)
- question 1(Ann, grant)
- question 1(Cara, grant)
- question 1(Dan, grant)
- question 1(Ann, extra)
- question 1(Dan, extra)

### decision(?C, ?D)

- decision(Bob, refusal)
- decision(Ann, grant)
- decision(Cara, grant)
- decision(Dan, grant)
- decision(Ann, extra)
- decision(Dan, extra)

### decision(?E, grant)

- decision(Ann, grant)
- decision(Cara, grant)
- decision(Dan, grant)

### question 2(?F, ?G)

- question 2(Cara, grant)
- question 2(Dan, grant)
- question 2(Dan, extra)

### risky(?H, ?I)

- risky(Cara, grant)
- risky(Dan, grant)
- risky(Dan, extra)

### rests(\[?J, ?K\], \[?J, income\])

- rests(\[Bob, refusal\], \[Bob, income\])
- rests(\[Ann, grant\], \[Ann, income\])
- rests(\[Cara, grant\], \[Cara, income\])
- rests(\[Dan, grant\], \[Dan, income\])
- rests(\[Ann, extra\], \[Ann, income\])
- rests(\[Dan, extra\], \[Dan, income\])

### uses(?L, ?M)

- uses(\[Bob, refusal\], \[Bob, income\])
- uses(\[Ann, grant\], \[Ann, income\])
- uses(\[Cara, grant\], \[Cara, income\])
- uses(\[Dan, grant\], \[Dan, income\])
- uses(\[Ann, grant\], \[Ann, no earlier grant\])
- uses(\[Cara, grant\], \[Cara, no earlier grant\])
- uses(\[Dan, grant\], \[Dan, no earlier grant\])
- uses(\[Ann, extra\], \[Ann, grant\])
- uses(\[Dan, extra\], \[Dan, grant\])
- uses(\[Ann, extra\], \[Ann, household\])
- uses(\[Dan, extra\], \[Dan, household\])

### rests(\[Bob, income\], ?N)

No answers.

### rests(\[Ann, income\], ?N)

No answers.

### rests(\[Cara, income\], ?N)

No answers.

### rests(\[Dan, income\], ?N)

No answers.

### rests(\[Ann, no earlier grant\], ?N)

No answers.

### rests(\[Cara, no earlier grant\], ?N)

No answers.

### rests(\[Dan, no earlier grant\], ?N)

No answers.

### rests(\[Ann, grant\], ?N)

- rests(\[Ann, grant\], \[Ann, income\])
- rests(\[Ann, grant\], \[Ann, no earlier grant\])

### rests(\[Dan, grant\], ?N)

- rests(\[Dan, grant\], \[Dan, income\])
- rests(\[Dan, grant\], \[Dan, no earlier grant\])

### rests(\[Ann, household\], ?N)

No answers.

### rests(\[Dan, household\], ?N)

No answers.

### md:in(refusal, \[grant, refusal\])

Yes.

### md:list(\[grant, refusal\])

Yes.

### md:member(refusal, \[grant, refusal\])

Yes.

### md:member(refusal, \[refusal\])

Yes.

### md:member(refusal, "\[\]")

No.

### md:in(grant, \[grant, refusal\])

Yes.

### md:member(grant, \[grant, refusal\])

Yes.

### md:member(grant, \[refusal\])

No.

### md:member(grant, "\[\]")

No.

### md:in(extra, \[grant, refusal\])

No.

### md:member(extra, \[grant, refusal\])

No.

### md:member(extra, \[refusal\])

No.

### md:member(extra, "\[\]")

No.

### decision(?O, extra)

- decision(Ann, extra)
- decision(Dan, extra)

### question 3(?P)

- question 3(\[Dan, grant\])
- question 3(\[Dan, household\])
- question 3(\[Dan, income\])
- question 3(\[Dan, no earlier grant\])

### rests(\[Dan, extra\], ?Q)

- rests(\[Dan, extra\], \[Dan, grant\])
- rests(\[Dan, extra\], \[Dan, household\])
- rests(\[Dan, extra\], \[Dan, income\])
- rests(\[Dan, extra\], \[Dan, no earlier grant\])

### check 1 holds(?R, ?S)

- check 1 holds(Cara, grant)
- check 1 holds(Dan, grant)
- check 1 holds(Dan, extra)

### decision(Cara, grant)

Yes.

### decision(Dan, grant)

Yes.

### decision(Dan, extra)

Yes.

### check 1 fails(?T, ?U)

No answers.

### check 1 holds(Cara, grant)

Yes.

### check 1 holds(Dan, grant)

Yes.

### check 1 holds(Dan, extra)

Yes.

### check 2 holds(?V, ?W)

- check 2 holds(Bob, refusal)
- check 2 holds(Ann, grant)
- check 2 holds(Cara, grant)
- check 2 holds(Dan, grant)
- check 2 holds(Ann, extra)
- check 2 holds(Dan, extra)

### rests(\[Bob, refusal\], \[Bob, income\])

Yes.

### rests(\[Ann, grant\], \[Ann, income\])

Yes.

### rests(\[Cara, grant\], \[Cara, income\])

Yes.

### rests(\[Dan, grant\], \[Dan, income\])

Yes.

### rests(\[Ann, extra\], \[Ann, income\])

Yes.

### rests(\[Dan, extra\], \[Dan, income\])

Yes.

### check 2 fails(?X, ?Y)

No answers.

### check 2 holds(Bob, refusal)

Yes.

### check 2 holds(Ann, grant)

Yes.

### check 2 holds(Cara, grant)

Yes.

### check 2 holds(Dan, grant)

Yes.

### check 2 holds(Ann, extra)

Yes.

### check 2 holds(Dan, extra)

Yes.

### check 3 holds(?Z, ?A1, ?B1)

- check 3 holds(Bob, refusal, \[Bob, income\])
- check 3 holds(Ann, grant, \[Ann, income\])
- check 3 holds(Cara, grant, \[Cara, income\])
- check 3 holds(Dan, grant, \[Dan, income\])
- check 3 holds(Ann, grant, \[Ann, no earlier grant\])
- check 3 holds(Cara, grant, \[Cara, no earlier grant\])
- check 3 holds(Dan, grant, \[Dan, no earlier grant\])
- check 3 holds(Ann, extra, \[Ann, grant\])
- check 3 holds(Dan, extra, \[Dan, grant\])
- check 3 holds(Ann, extra, \[Ann, household\])
- check 3 holds(Dan, extra, \[Dan, household\])

### uses(\[?C1, ?D1\], ?E1)

- uses(\[Bob, refusal\], \[Bob, income\])
- uses(\[Ann, grant\], \[Ann, income\])
- uses(\[Cara, grant\], \[Cara, income\])
- uses(\[Dan, grant\], \[Dan, income\])
- uses(\[Ann, grant\], \[Ann, no earlier grant\])
- uses(\[Cara, grant\], \[Cara, no earlier grant\])
- uses(\[Dan, grant\], \[Dan, no earlier grant\])
- uses(\[Ann, extra\], \[Ann, grant\])
- uses(\[Dan, extra\], \[Dan, grant\])
- uses(\[Ann, extra\], \[Ann, household\])
- uses(\[Dan, extra\], \[Dan, household\])

### decision(Bob, refusal)

Yes.

### decision(Ann, grant)

Yes.

### decision(Ann, extra)

Yes.

### check 3 fails(?F1, ?G1, ?H1)

No answers.

### check 3 holds(Bob, refusal, \[Bob, income\])

Yes.

### check 3 holds(Ann, grant, \[Ann, income\])

Yes.

### check 3 holds(Cara, grant, \[Cara, income\])

Yes.

### check 3 holds(Dan, grant, \[Dan, income\])

Yes.

### check 3 holds(Ann, grant, \[Ann, no earlier grant\])

Yes.

### check 3 holds(Cara, grant, \[Cara, no earlier grant\])

Yes.

### check 3 holds(Dan, grant, \[Dan, no earlier grant\])

Yes.

### check 3 holds(Ann, extra, \[Ann, grant\])

Yes.

### check 3 holds(Dan, extra, \[Dan, grant\])

Yes.

### check 3 holds(Ann, extra, \[Ann, household\])

Yes.

### check 3 holds(Dan, extra, \[Dan, household\])

Yes.

### risky(Cara, grant)

Yes.

### risky(Dan, grant)

Yes.

### risky(Dan, extra)

Yes.

### risky(Ann, grant)

No.

### decision(Eve, grant)

No.

### decision(Bob, grant)

No.

### rests(\[Dan, extra\], \[Dan, household\])

Yes.

### decision(Ann, refusal)

No.

### decision(Cara, extra)

No.

### rests(\[Dan, extra\], \[Dan, no earlier grant\])

Yes.

### rests(\[Bob, refusal\], \[Bob, no earlier grant\])

No.
