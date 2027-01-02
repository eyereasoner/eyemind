# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### bread(?where, ?steps, ?left)

- bread(kitchen, (mill, mix, bake), 0)

### buys(?steps)

- buys((buy flour))
- buys((buy yeast))

## Check results

- [x] bread(?where, ?steps, ?left): holds for 1 answer, shares the rules of stock
- [x] buys(?steps): holds for 2 answers, shares the rules of stock

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
