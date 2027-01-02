<!-- An invoice with three lines, two with the same amount, totals exactly 5.8 euros.
     Shows that `sum` counts every line, also when two amounts are equal.
     Peppol BIS Billing: https://docs.peppol.eu/poacc/billing/3.0/bis/ -->

# What is the total of the invoice?

Two loaves of bread at the same price are still two loaves.

## Facts

- issued(Invoice-A)

- line(Invoice-A, L1, 2.35)
- line(Invoice-A, L2, 2.35)
- line(Invoice-A, L3, 1.1)

## Rules

### total(?invoice, ?euros) if

- issued(?invoice)
- ?euros = sum(?amount for line(?invoice, ?line, ?amount))

The cheapest line can have a discount later, so find it as well.

### cheapest(?invoice, ?line) if

- line(?invoice, ?line, ?amount)
- ?amount = min(?other for line(?invoice, ?any, ?other))

## Questions

- total(Invoice-A, ?euros)
- cheapest(Invoice-A, ?line)

## Checks

The total lies between the number of lines times the cheapest and times the dearest.

### total(?invoice, ?euros) only if

- issued(?invoice)
- ?euros >= count(line(?invoice, ?line, ?amount)) * min(?amount for line(?invoice, ?line, ?amount))
- ?euros <= count(line(?invoice, ?line, ?amount)) * max(?amount for line(?invoice, ?line, ?amount))

No line of the invoice costs less than the cheapest.

### cheapest(?invoice, ?line) only if

- line(?invoice, ?line, ?amount)
- count(line(?invoice, ?any, ?other)) * ?amount <= sum(?other for line(?invoice, ?any, ?other))

## Expectations

- [x] total(Invoice-A, 5.8)
- [x] cheapest(Invoice-A, L3)
