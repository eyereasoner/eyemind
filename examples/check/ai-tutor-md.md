# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### sources(?review, ?papers, ?classes)

- sources(the review, 3, 1)

### total("class 2026", ?method, ?passed, ?students)

- total(class 2026, tutor, 74, 100)
- total(class 2026, workbook, 36, 100)

### leads(?class, ?method, ?group)

- leads(class 2026, tutor, everybody)
- leads(class 2026, workbook, ahead)
- leads(class 2026, workbook, behind)
- leads(equal mix, workbook, ahead)
- leads(equal mix, workbook, behind)
- leads(equal mix, workbook, everybody)

### overlooks(?review, ?class)

- overlooks(the review, class 2026)

## Check results

- [x] leads(?class, ?method, ?group): holds for 6 answers, shares the rules of leads and total
- [x] total(?class, ?method, ?passed, ?students): holds for 4 answers, shares nothing
- [x] overlooks(?review, ?class): holds for 1 answer, shares the rules of leads and total

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
