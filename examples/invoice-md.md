<!-- Three invoices, one of them without lines. Shows that a total over nothing is zero, when the rule starts from the
     invoice. -->

# What is the sum of nothing?

Invoice 3 is empty. Who walks along the lines **never meets it**.

## Facts

- invoice(1)
- invoice(2)
- invoice(3)

Number of the line, invoice and amount.

- line(1, 1, 120)
- line(2, 1, 80)
- line(3, 1, 45)
- line(4, 2, 10)
- line(5, 2, 15)

## Rules

### total(?invoice, ?total) if

- invoice(?invoice)
- ?total = sum(?amount for line(?line, ?invoice, ?amount))

### large(?invoice) if

- total(?invoice, ?total)
- ?total > 200

### all(?sum) if

- ?sum = sum(?total for total(?invoice, ?total))

## Questions

- total(?invoice, ?total)
- large(?invoice)
- all(?sum)

## Checks

All invoices together have all the lines.

### all(?sum) only if

- ?sum = sum(?amount for line(?line, ?invoice, ?amount))

### large(?invoice) only if

- total(?invoice, ?total)
- ?total >= 201

## Expectations

- [x] large(1)
- [x] total(1, 245)
- [x] total(2, 25)
- [x] total(3, 0)
- [ ] large(2)
