# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### says(Bob, ?relation, ?who)

- says(Bob, child of, Alice)
- says(Bob, pupil of, Carol)

### parent(?child, ?parent)

- parent(Bob, Alice)

## Check results

- [x] parent(?child, ?parent): holds for 1 answer, shares the rules of says
- [x] says(?x, ?relation, ?y): holds for 4 answers, shares the rules of says

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
