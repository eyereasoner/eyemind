# Proof in Logic Markdown

## Answers

### triple(course, ?role, ?person)

- triple(course, staff, Ann)
- triple(course, staff, Tim)
- triple(course, participant, Ann)
- triple(course, teacher, Ann)
- triple(course, teacher, Tim)
- triple(course, examiner, Tim)

### triple(?person, type, Student)

- triple(Ann, type, Student)

## Check results

### triple(course, ?role, ?person)

- [x] triple(course, staff, Ann)
- [x] triple(course, staff, Tim)
- [x] triple(course, participant, Ann)
- [x] triple(course, teacher, Ann)
- [x] triple(course, teacher, Tim)
- [x] triple(course, examiner, Tim)

### triple(?person, type, Student)

- [x] triple(Ann, type, Student)

## Steps

### question 1(staff, Ann)

Clause 12, line 58:

?role = staff, ?person = Ann

- triple(course, staff, Ann)

### triple(course, staff, Ann)

Clause 8, line 37:

?narrow = teacher, ?wide = staff, ?x = course, ?y = Ann

- triple(teacher, subproperty, staff)
- triple(course, teacher, Ann)

### triple(teacher, subproperty, staff)

Clause 4, line 17.

### triple(course, teacher, Ann)

Clause 2, line 12.

### question 1(staff, Tim)

Clause 12, line 58:

?role = staff, ?person = Tim

- triple(course, staff, Tim)

### triple(course, staff, Tim)

Clause 8, line 37:

?narrow = teacher, ?wide = staff, ?x = course, ?y = Tim

- triple(teacher, subproperty, staff)
- triple(course, teacher, Tim)

### triple(course, teacher, Tim)

Clause 3, line 13.

### question 1(participant, Ann)

Clause 12, line 58:

?role = participant, ?person = Ann

- triple(course, participant, Ann)

### triple(course, participant, Ann)

Clause 1, line 11.

### question 1(teacher, Ann)

Clause 12, line 58:

?role = teacher, ?person = Ann

- triple(course, teacher, Ann)

### question 1(teacher, Tim)

Clause 12, line 58:

?role = teacher, ?person = Tim

- triple(course, teacher, Tim)

### question 1(examiner, Tim)

Clause 12, line 58:

?role = examiner, ?person = Tim

- triple(course, examiner, Tim)

### triple(course, examiner, Tim)

Clause 6, line 25:

?course = course, ?person = Tim

- triple(course, teacher, Tim)
- not triple(Tim, type, Student)

### triple(Ann, type, Student)

Clause 5, line 21:

?course = course, ?person = Ann

- triple(course, participant, Ann)

### question 2(Ann)

Clause 14, line 59:

?person = Ann

- triple(Ann, type, Student)

### check 1 holds(staff, Ann)

Clause 16, line 63:

?role = staff, ?person = Ann

- triple(course, staff, Ann)
- triple(course, teacher, Ann)

### check 1 holds(staff, Tim)

Clause 16, line 63:

?role = staff, ?person = Tim

- triple(course, staff, Tim)
- triple(course, teacher, Tim)

### check 1 holds(participant, Ann)

Clause 16, line 63:

?role = participant, ?person = Ann

- triple(course, participant, Ann)
- triple(course, teacher, Ann)

### check 1 holds(teacher, Ann)

Clause 16, line 63:

?role = teacher, ?person = Ann

- triple(course, teacher, Ann)
- triple(course, teacher, Ann)

### check 1 holds(teacher, Tim)

Clause 16, line 63:

?role = teacher, ?person = Tim

- triple(course, teacher, Tim)
- triple(course, teacher, Tim)

### check 1 holds(examiner, Tim)

Clause 16, line 63:

?role = examiner, ?person = Tim

- triple(course, examiner, Tim)
- triple(course, teacher, Tim)

### check 2 holds(Ann)

Clause 20, line 67:

?person = Ann

- triple(Ann, type, Student)
- triple(course, participant, Ann)
- not triple(course, examiner, Ann)

## Derived facts

### question 1(?A, ?B)

- question 1(staff, Ann)
- question 1(staff, Tim)
- question 1(participant, Ann)
- question 1(teacher, Ann)
- question 1(teacher, Tim)
- question 1(examiner, Tim)

### triple(?A, ?B, ?C)

- triple(Ann, type, Student)
- triple(course, staff, Ann)
- triple(course, staff, Tim)
- triple(course, examiner, Tim)

### question 2(?A)

- question 2(Ann)

### check 1 holds(?A, ?B)

- check 1 holds(staff, Ann)
- check 1 holds(staff, Tim)
- check 1 holds(participant, Ann)
- check 1 holds(teacher, Ann)
- check 1 holds(teacher, Tim)
- check 1 holds(examiner, Tim)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A)

- check 2 holds(Ann)

### check 2 fails(?A)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(staff, Ann)
- question 1(staff, Tim)
- question 1(participant, Ann)
- question 1(teacher, Ann)
- question 1(teacher, Tim)
- question 1(examiner, Tim)

### triple(course, ?C, ?D)

- triple(course, staff, Ann)
- triple(course, staff, Tim)
- triple(course, examiner, Tim)
- triple(course, participant, Ann)
- triple(course, teacher, Ann)
- triple(course, teacher, Tim)

### triple(?E, participant, ?F)

- triple(course, participant, Ann)

### triple(?G, teacher, ?H)

- triple(course, teacher, Ann)
- triple(course, teacher, Tim)

### triple(Ann, type, Student)

Yes.

### triple(Tim, type, Student)

No.

### triple(?I, subproperty, ?J)

- triple(teacher, subproperty, staff)

### triple(staff, subproperty, ?K)

No answers.

### question 2(?L)

- question 2(Ann)

### triple(?M, type, Student)

- triple(Ann, type, Student)

### check 1 holds(?N, ?O)

- check 1 holds(staff, Ann)
- check 1 holds(staff, Tim)
- check 1 holds(participant, Ann)
- check 1 holds(teacher, Ann)
- check 1 holds(teacher, Tim)
- check 1 holds(examiner, Tim)

### triple(course, teacher, Ann)

Yes.

### triple(course, teacher, Tim)

Yes.

### check 1 fails(?P, ?Q)

No answers.

### check 1 holds(staff, Ann)

Yes.

### check 1 holds(staff, Tim)

Yes.

### check 1 holds(examiner, Tim)

Yes.

### check 1 holds(participant, Ann)

Yes.

### check 1 holds(teacher, Ann)

Yes.

### check 1 holds(teacher, Tim)

Yes.

### check 2 holds(?R)

- check 2 holds(Ann)

### triple(course, participant, Ann)

Yes.

### triple(course, examiner, Ann)

No.

### check 2 fails(?S)

No answers.

### check 2 holds(Ann)

Yes.

### triple(course, examiner, Tim)

Yes.

### triple(course, staff, Ann)

Yes.
