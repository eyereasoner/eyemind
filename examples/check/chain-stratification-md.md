# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### triple(course, ?role, ?person)

- triple(course, examiner, Tim)
- triple(course, participant, Ann)
- triple(course, staff, Ann)
- triple(course, staff, Tim)
- triple(course, teacher, Ann)
- triple(course, teacher, Tim)

### triple(?person, type, Student)

- triple(Ann, type, Student)

## Check results

- [x] triple(course, ?role, ?person): holds for 6 answers, shares the rules of triple
- [x] triple(?person, type, Student): holds for 1 answer, shares the rules of triple

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
