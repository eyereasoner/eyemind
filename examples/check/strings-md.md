# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### listing(?n, ?surname, ?initial)

- listing(1, (L, O, V, E, L, A, C, E), A)
- listing(2, (T, U, R, I, N, G), A)

### letters(?n, ?script, ?number)

- letters(3, Greek, 11)

## Check results

- [x] listing(?n, ?surname, ?initial): holds for 2 answers, shares only person

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
