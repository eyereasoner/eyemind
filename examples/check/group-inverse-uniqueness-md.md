# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### same(?x, ?one, ?other)

- same(x, i, j)
- same(x, j, i)

## Check results

- [x] same(?x, ?one, ?other): holds for 2 answers, shares the rules of same, equal and product
- [x] equal(?one, ?other): holds for 6 answers, shares the rules of equal and product

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
