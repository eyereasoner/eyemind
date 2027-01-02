# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### reaches(Amsterdam, ?city)

- reaches(Amsterdam, Amsterdam)
- reaches(Amsterdam, Brussels)
- reaches(Amsterdam, Lyon)
- reaches(Amsterdam, Paris)

### unreachable(?city)

- unreachable(London)

## Check results

- [x] reaches(Amsterdam, ?city): holds for 4 answers, shares the rules of reaches
- [x] unreachable(?city): holds for 1 answer, shares the rules of reaches

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
