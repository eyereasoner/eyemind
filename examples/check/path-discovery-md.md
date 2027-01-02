# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### travel(?route, ?stops)

- travel((Ostend, Liège, Heraklion, Prague), 2)
- travel((Ostend, Liège, Palma, Prague), 2)
- travel((Ostend, Liège, Rhodes, Prague), 2)

## Check results

- [x] travel((Ostend, Liège, ?stop, Prague), ?stops): holds for 3 answers, shares only flight
- [x] travel(?route, ?stops): holds for 3 answers, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
