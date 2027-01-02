# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### advice(?charger, ?price)

- advice(fleet22, 6000)

### problem(?charger, ?why, ?its, ?ours)

- problem(budget11, is too slow, 11, 22)
- problem(legacy22, has another connector, type2, ccs2)
- problem(rapid50, needs more power than the site has, 80, 60)

### upgrade(?charger, ?extra)

- upgrade(rapid50, 20)

## Check results

- [x] advice(?charger, ?price): holds for 1 answer, shares only charger and site
- [x] problem(?charger, ?why, ?its, ?ours): holds for 3 answers, shares the rules of problem

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
