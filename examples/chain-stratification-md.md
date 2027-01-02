<!-- Every fact is a triple, so one rule about subproperties can conclude any kind of fact. Three fuses rule out the loops
     that would make `not` depend on itself. The rules are L1 to L7 of N. Kuechenmeister, A. Ivliev, D. Arndt and
     M. Kroetzsch, "Stratified Negation in RDF Rules" (arXiv:2607.28778). -->

# Who may examine the course?

A teacher examines the course, unless the teacher is also a **student**. So the list of students must be complete first.

## Facts

- triple(course, participant, Ann)
- triple(course, teacher, Ann)
- triple(course, teacher, Tim)

Whoever teaches belongs to the staff.

- triple(teacher, subproperty, staff)

## Rules

### triple(?person, type, Student) if

- triple(?course, participant, ?person)

### triple(?course, examiner, ?person) if

- triple(?course, teacher, ?person)
- not triple(?person, type, Student)

These two rules carry facts up to a wider property.

### triple(?narrow, subproperty, ?wide) if

- triple(?narrow, subproperty, ?middle)
- triple(?middle, subproperty, ?wide)

### triple(?x, ?wide, ?y) if

- triple(?narrow, subproperty, ?wide)
- triple(?x, ?narrow, ?y)

An examiner could become a student if examining were a kind of participating. These three never hold.

### never if

- triple(examiner, subproperty, participant)

### never if

- triple(examiner, subproperty, subproperty)

### never if

- triple(examiner, subproperty, type)

## Questions

- triple(course, ?role, ?person)
- triple(?person, type, Student)

## Checks

### triple(course, ?role, ?person) only if

- triple(course, teacher, ?person)

### triple(?person, type, Student) only if

- triple(course, participant, ?person)
- not triple(course, examiner, ?person)

## Expectations

- [x] triple(course, examiner, Tim)
- [ ] triple(course, examiner, Ann)
- [x] triple(course, staff, Ann)
- [x] triple(Ann, type, Student)
