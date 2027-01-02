<!-- The lines of two invoices are nodes without a name in an RDF file. Shows a sum over such lines, where equal amounts on
     two lines both count. -->

# Which invoice is large?

No single line tells you. **Add them up first.**

## Data

- line(?invoice, ?line) is [line](http://example.org/invoices#line)
- amount(?line, ?amount) is [amount](http://example.org/invoices#amount)

## Rules

### invoice(?invoice) if

- line(?invoice, ?line)

### total(?invoice, ?total, ?lines) if

- invoice(?invoice)
- ?total = sum(?amount for line(?invoice, ?line), amount(?line, ?amount))
- ?lines = count(line(?invoice, ?line))

### large(?invoice) if

- total(?invoice, ?total, ?lines)
- ?total > 200

## Questions

- total(?invoice, ?total, ?lines)
- large(?invoice)

## Checks

A total lies between the smallest and the largest line, times their number.

### total(?invoice, ?total, ?lines) only if

- ?total <= ?lines * max(?amount for line(?invoice, ?line), amount(?line, ?amount))
- ?total >= ?lines * min(?amount for line(?invoice, ?line), amount(?line, ?amount))

## Expectations

- [x] total([invoice 1], 245, 3)
- [x] total([invoice 2], 25, 3)
- [x] large([invoice 1])
- [ ] large([invoice 2])

[invoice 1]: http://example.org/invoices#inv1
[invoice 2]: http://example.org/invoices#inv2
