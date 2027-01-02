# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### invoice(?order, ?invoice)

- invoice([order 1], *invoice 1*)
- invoice([order 2], *invoice 2*)

### billed(?invoice, ?customer, ?total)

- billed(*invoice 1*, [Alice], 25)
- billed(*invoice 2*, [Alice], 25)

### invoices(?number)

- invoices(2)

## Check results

- [x] billed(?invoice, ?customer, ?total): holds for 2 answers, shares the rules of invoice and billed

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[order 1]: http://example.org/orders#o1
[order 2]: http://example.org/orders#o2
[Alice]: http://example.org/orders#alice
