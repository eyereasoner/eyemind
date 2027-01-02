## Answers

### total(?invoice, ?total, ?lines)

- total([invoice 1], 245, 3)
- total([invoice 2], 25, 3)

### large(?invoice)

- large([invoice 1])

## Check results

- [x] total(?invoice, ?total, ?lines): holds for 2 answers, shares only line and amount

[invoice 1]: http://example.org/invoices#inv1
[invoice 2]: http://example.org/invoices#inv2
