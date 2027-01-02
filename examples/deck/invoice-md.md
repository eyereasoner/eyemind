# N3 invoice collection in Logic Markdown

*Start from the invoices and not from the lines, and an invoice without lines has a total too.*

[invoice-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=invoice-md)

## The question

Invoice 1 has amounts 120, 80 and 45. Invoice 2 has 10 and 15. Invoice 3
has no lines. What is each invoice's total, and which exceeds 200?

## Intuitive answer

The totals are 245, 25 and 0, and only the first is above 200. Start from the invoices and not from the lines. Then an
invoice without lines also gets its turn, and the sum of nothing is 0. Who starts from the lines would forget that
invoice 3 exists.

## Historical background

Notation3 rules with built-in functions were run by cwm, "a general-purpose
data processor for the semantic web" written in Python, with first code by
Dan Connolly and a documentation page maintained by Tim Berners-Lee. Its
functions for simple mathematics could already add up a list. On this page
`sum` adds up whatever the facts have, also when they have nothing.
[Cwm, W3C](https://www.w3.org/2000/10/swap/doc/cwm)

## What we tell eyemind

The rule takes an invoice first, and only then adds up its lines. Lines have a number, so two equal amounts would both count.

```markdown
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
```

## What eyemind concludes

```text
### total(?invoice, ?total)

- total(1, 245)
- total(2, 25)
- total(3, 0)

### large(?invoice)

- large(1)

### all(?sum)

- all(270)
```

The totals are 245, 25 and 0. Only invoice 1 is large.

## What the proof establishes

The verdict is **checked**. The checker confirms that each sum has all the lines of its invoice. For invoice 3 it confirms that there are none.

## Try it

```sh
node bin/eyemind.js examples/invoice-md.md
node bin/eyemind.js --prove-and-check --to md examples/invoice-md.md
```

Add `- line(6, 3, 250)` and remove the expectations. Invoice 3 is large now.
