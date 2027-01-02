# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### root(?name, ?x, ?y)

- root(complex, 0, 1)
- root(complex, 1, 1)
- root(complex, 3, 2)
- root(complex, 5, 1)
- root(real, 1, 0)
- root(real, 2, 0)
- root(real, 3, 0)
- root(real, 4, 0)

### complete(?name)

- complete(complex)
- complete(real)

## Check results

- [x] root(real, ?x, ?y): holds for 4 answers, shares nothing
- [x] root(complex, ?x, ?y): holds for 4 answers, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
