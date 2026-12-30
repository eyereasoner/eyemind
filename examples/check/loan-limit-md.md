# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### mayBorrow(?member, ?more)

- mayBorrow(Ben, 3)
- mayBorrow(Noor, 2)

### atLimit(?member)

- atLimit(Sam)

### toolsOut(?number)

- toolsOut(4)

## Check results

- [x] mayBorrow(?member, ?more): holds for 2 answers, shares only limit and loan
- [x] atLimit(?member): holds for 1 answer, shares only limit and loan
- [x] toolsOut(?number): holds for 1 answer, shares only loan

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
