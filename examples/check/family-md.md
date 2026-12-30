# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### ancestor(Alice, ?descendant)

- ancestor(Alice, Ben)
- ancestor(Alice, Cleo)
- ancestor(Alice, Dana)
- ancestor(Alice, Eli)
- ancestor(Alice, Finn)

### ancestor(Ben, Finn)

No.

## Check results

- [x] ancestor(?person, ?descendant): holds for 9 answers, shares the rules of ancestor

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
