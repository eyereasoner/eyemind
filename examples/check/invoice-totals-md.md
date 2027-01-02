# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### total(?invoice, ?total, ?lines)

- total([invoice 1], 245, 3)
- total([invoice 2], 25, 3)

### large(?invoice)

- large([invoice 1])

## Check results

- [x] total(?invoice, ?total, ?lines): holds for 2 answers, shares only line and amount

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[invoice 1]: http://example.org/invoices#inv1
[invoice 2]: http://example.org/invoices#inv2
