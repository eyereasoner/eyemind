# Adding invoice lines in Logic Markdown

*Collect all the lines of an invoice from an RDF file, add them up and compare.*

[invoice-totals-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-totals-md.md) · [data/invoice-totals-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/invoice-totals-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-totals-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-totals-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-totals-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=invoice-totals-md)

## The question

Which invoice is large when all its recorded line amounts are added?

## Intuitive answer

The first one, with a total of 245. No single line says that an invoice is large. You see it only when you add up all
its lines. So first collect everything that belongs to one invoice, then add, and only then compare with 200.

## Historical background

In 1494 Luca Pacioli published the *Summa de arithmetica* in Venice, a
textbook for the schools of northern Italy. It gathered the mathematics of
its time and described double-entry bookkeeping, which made Pacioli known as
the father of accounting. The rule here adds up an invoice. It collects all
the amounts first, since a sum is only right when no line is missing.
[Luca Pacioli](https://en.wikipedia.org/wiki/Luca_Pacioli)

## What we tell eyemind

The lines have no name, but each is a thing of its own. So the two lines of 10 on the second invoice both count.

```markdown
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
```

## What eyemind concludes

```text
### total(?invoice, ?total, ?lines)

- total([invoice 1], 245, 3)
- total([invoice 2], 25, 3)

### large(?invoice)

- large([invoice 1])
```

Invoice 1 has a total of 245 and is large. Invoice 2 has 25.

## What the proof establishes

The verdict is **checked**. The checker confirms that no line of an invoice is missing from its sum.

## Try it

```sh
node bin/eyemind.js examples/invoice-totals-md.md examples/data/invoice-totals-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/invoice-totals-md.md examples/data/invoice-totals-md.ttl
```

Add `, [ :amount 190 ]` to the second invoice, and remove the expectations. Now both are large.
