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

- [x] suggest(?product, ?other, ?aisle): holds for 1 answer, shares only scanned and product
- [x] banner(?product, ?sugar): holds for 2 answers, shares the rules of banner and mayUse
- [x] mayUse(?need, ?purpose): holds for 1 answer, shares nothing
- [x] refused(?purpose): holds for 1 answer, shares only insight and today
- [x] scanned(?product): holds for 2 answers, shares only scanned
- [x] banner(?product, ?sugar): holds for 2 answers, shares only scanned, insight, shop and today

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
