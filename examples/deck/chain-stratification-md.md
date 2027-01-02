# Chain stratification in Logic Markdown

*Teachers who are no students examine a course, while one rule could conclude anything.*

[chain-stratification-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/chain-stratification-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/chain-stratification-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/chain-stratification-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/chain-stratification-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=chain-stratification-md)

## The question

Teachers of a course who are not students examine it. So the page must know every student first. But one rule about wider and narrower
properties can conclude a fact of any kind, also that somebody is a student. Can eyemind still decide who is *not* a student?

## Intuitive answer

Yes. Before you say who is *not* a student, the list of students must be closed. On paper the rules could still reopen
it, since one of them can derive anything. eyemind traces where each new fact can lead. It finds that naming an
examiner never makes anyone a student, so the list can be closed first. Then Tim examines, and Ann, who is a student,
does not.

## Historical background

Küchenmeister, Ivliev, Arndt and Krötzsch proposed chain stratification in
2026 to analyze dependencies that ordinary predicate stratification misses in
RDF rules. Their teacher-and-examiner example turns on subproperty
propagation. A chain analysis can use the constraints to exclude routes
through which that propagation would make the negation self-dependent.
[Stratified Negation in RDF Rules](https://arxiv.org/abs/2607.28778)

## What we tell eyemind

All facts have one relation, `triple`. By itself that puts `not triple` in a loop with every rule. The three fuses close the only ways through which an
examiner could become a student.

```markdown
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
```

## What eyemind concludes

```text
### triple(course, ?role, ?person)

- triple(course, examiner, Tim)
- triple(course, participant, Ann)
- triple(course, staff, Ann)
- triple(course, staff, Tim)
- triple(course, teacher, Ann)
- triple(course, teacher, Tim)

### triple(?person, type, Student)

- triple(Ann, type, Student)
```

Tim examines the course. Ann is a student, so Ann does not. Both belong to the staff.

## What the proof establishes

The verdict is **checked**. The checker confirms the complete list of facts that the rules give, and that Tim is not a student in it.

## Try it

```sh
node bin/eyemind.js examples/chain-stratification-md.md
node bin/eyemind.js --prove-and-check --to md examples/chain-stratification-md.md
```

Remove the fuse about `participant`. eyemind now refuses the page, because an examiner might become a student, and the examiner rests on not being one.
