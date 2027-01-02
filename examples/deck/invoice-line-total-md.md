# Invoice line total in Logic Markdown

*Two lines of an invoice have the same amount, and both count in the exact total.*

[invoice-line-total-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-md)

## The question

What is the total for Invoice-A?

## Intuitive answer

It is 5.80 euros: 2.35 and 2.35 and 1.10. Two lines have the same amount, but they are two lines. If you wrote down
each amount only once, the total would be too low. At the checkout two equal loaves of bread are also charged twice.

## Historical background

Peppol began in May 2008 as a European project of eleven countries, so that
a company could send its invoice to a government in another country. Its
rules spell out how the amounts on an invoice fit together. One of them says
that the total of the lines is the sum of their net amounts, which is the
sum in this example.
[Peppol](https://en.wikipedia.org/wiki/PEPPOL) · [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## What we tell eyemind

Every line has its own reference, L1 to L3. So two lines with the same amount remain two facts.

```markdown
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
```

## What eyemind concludes

```text
### total(Invoice-A, ?euros)

- total(Invoice-A, 5.8)

### cheapest(Invoice-A, ?line)

- cheapest(Invoice-A, L3)
```

The total is 5.8 euros, to the cent, and L3 is the cheapest line. Counting 2.35 only once would give 3.45.

## What the proof establishes

The verdict is **checked**. The sum covers the complete list of lines of the invoice, and decimals are exact, so nothing is rounded.

## Try it

```sh
node bin/eyemind.js examples/invoice-line-total-md.md
node bin/eyemind.js --prove-and-check --to md examples/invoice-line-total-md.md
```

Give the second line the reference L1 as well, and remove the first expectation. Both lines are then the same fact, and the total drops to 3.45. That is why an
invoice numbers its lines.
