# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### place(?place, ?club, ?points, ?difference)

- place(1, Station, 7, 3)
- place(2, Harbour, 7, 2)
- place(3, Mill, 3, 0)
- place(4, Castle, 0, -5)

### leader(?club)

- leader(Station)

## Check results

- [x] place(?place, ?club, ?points, ?difference): holds for 4 answers, shares the rules of played
- [x] leader(?club): holds for 1 answer, shares the rules of record, played and points

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
