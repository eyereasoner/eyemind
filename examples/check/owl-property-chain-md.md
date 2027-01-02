# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### relation(?from, ?word, ?to)

- relation(Alice, grandparent, Carol)
- relation(Alice, great-grandparent, Dave)
- relation(Bob, grandparent, Dave)

## Check results

- [x] relation(?from, grandparent, ?to): holds for 2 answers, shares only link
- [x] relation(?from, great-grandparent, ?to): holds for 1 answer, shares the rules of relation and walk

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
