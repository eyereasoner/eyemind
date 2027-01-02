# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### older(?who, ?date)

- older(Pat, 2024-08-21)

### birthday(?who, ?date)

- birthday(Kim, 2028-02-29)
- birthday(Pat, 2024-08-21)

## Check results

- [x] birthday(?who, ?date): holds for 2 answers, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
