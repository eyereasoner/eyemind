# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### root(?curve, ?rounds, ?x)

- root(logarithm, 5, 2.718281828459)
- root(sine, 3, 3.14159265359)
- root(square, 5, 1.414213562373)

## Check results

- [x] root(square, ?rounds, ?x): holds for 1 answer, shares nothing
- [x] root(logarithm, ?rounds, ?x): holds for 1 answer, shares nothing
- [x] root(sine, ?rounds, ?x): holds for 1 answer, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
