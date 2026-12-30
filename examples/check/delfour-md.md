# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### banner(?product, ?sugar)

- banner(Classic Tea Biscuits, 12)
- banner(Dark Chocolate, 6)

### suggest(?product, ?other, ?aisle)

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### refused(?purpose)

- refused(marketing)

## Check results

- [x] suggest(?product, ?other, ?aisle): holds for 1 answer, shares only product
- [x] mayUse(?need, ?purpose): holds for 1 answer, shares nothing
- [x] banner(?product, ?sugar): holds for 2 answers, shares only insight, shop and today

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
