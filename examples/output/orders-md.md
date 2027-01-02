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

[order 1]: http://example.org/orders#o1
[order 2]: http://example.org/orders#o2
[Alice]: http://example.org/orders#alice
