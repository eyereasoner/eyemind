# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### known(?name, ?document, ?date)

- known(Alice, <https://alice.example/profile>, 2026-12-30)
- known(Bob, <https://bob.example/>, 2026-12-29)

### unknown(?name)

- unknown(Carol)

## Check results

- [x] known(?name, ?document, ?date): holds for 2 answers, shares the rules of known and retrieved
- [x] unknown(?name): holds for 1 answer, shares the rules of retrieved

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
