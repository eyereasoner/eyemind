# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### all\_values(?name, ?values)

- all\_values(nobody, ())
- all\_values(other property, ())
- all\_values(three, (o1, o2, o3, o4))

## Check results

- [x] all\_values(?name, ?values): holds for 3 answers, shares only asked and has

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
