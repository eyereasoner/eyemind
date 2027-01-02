# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### total(Invoice-A, ?euros)

- total(Invoice-A, 5.8)

### cheapest(Invoice-A, ?line)

- cheapest(Invoice-A, L3)

## Check results

- [x] total(?invoice, ?euros): holds for 1 answer, shares only issued and line
- [x] cheapest(?invoice, ?line): holds for 1 answer, shares only line

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
