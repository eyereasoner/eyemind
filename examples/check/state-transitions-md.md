# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### after(?account, ?n, ?amount)

- after(account, 0, 100)
- after(account, 1, 125)
- after(account, 2, 85)
- after(account, 3, 65)

### final(?account, ?amount)

- final(account, 65)

## Check results

- [x] final(?account, ?amount): holds for 1 answer, shares only opening and log

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
