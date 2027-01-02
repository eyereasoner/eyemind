# One invoice per order in Logic Markdown

*Two equal orders get an invoice each, because the invoice belongs to the order.*

[orders-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/orders-md.md) · [data/orders-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/orders-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/orders-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/orders-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/orders-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=orders-md)

## The question

Two orders have the same customer and total. How can we give each order its
own invoice and attach both details to the appropriate invoice?

## Intuitive answer

Give each order its own blank sheet. The two orders look alike, but they are two orders, so they get two invoices.
Both details, the customer and the total, go on the same sheet. That works because the sheet belongs to the order and
not to what is written on it.

## Historical background

A web of data needs new things as well as links between known ones. The
first SPARQL Recommendation of January 2008 had a way to make them: a blank
node in the template of `CONSTRUCT` stands for a fresh node in every
solution. SPARQL 1.1 kept that in 2013. The invoice rule follows the same
principle. Two orders with the same customer and total still get two
invoices.
[SPARQL Query Language for RDF, 2008](https://www.w3.org/TR/rdf-sparql-query/) · [SPARQL 1.1 graph templates](https://www.w3.org/TR/2013/REC-sparql11-query-20130321/#templatesWithBNodes)

## What we tell eyemind

The line `some ?invoice` says that there is an invoice. The head `invoice(?order, ?invoice)` ties it to the order, and the second rule writes on it.

```markdown
<!-- Alice places two orders for the same amount. Each needs an invoice of its own. Shows `some` for a new thing,
     whose identity comes from the order and not from the customer or the amount. -->

# One invoice or two?

The orders have the same customer and the same amount. Still they are **two** orders.

## Data

- customer(?order, ?customer) is [customer](http://example.org/orders#customer)
- amount(?order, ?amount) is [amount](http://example.org/orders#amount)

## Rules

### invoice(?order, ?invoice) if

- customer(?order, ?customer)
- some ?invoice

What stands on the invoice comes from its order.

### billed(?invoice, ?customer, ?total) if

- invoice(?order, ?invoice)
- customer(?order, ?customer)
- amount(?order, ?total)

What each order has to pay, by way of its invoice.

### bill(?order, ?customer, ?total) if

- invoice(?order, ?invoice)
- billed(?invoice, ?customer, ?total)

### invoices(?number) if

- ?number = count(invoice(?order, ?invoice))

## Questions

- invoice(?order, ?invoice)
- billed(?invoice, ?customer, ?total)
- invoices(?number)

## Checks

Each invoice belongs to one order, and has one amount.

### billed(?invoice, ?customer, ?total) only if

- count(invoice(?order, ?invoice)) = 1
- count(billed(?invoice, ?any, ?other)) = 1
- invoice(?order, ?invoice)
- amount(?order, ?total)

## Expectations

- [x] invoices(2)
- [x] bill([order 1], [Alice], 25)
- [x] bill([order 2], [Alice], 25)

[order 1]: http://example.org/orders#o1
[order 2]: http://example.org/orders#o2
[Alice]: http://example.org/orders#alice
```

## What eyemind concludes

```text
### invoice(?order, ?invoice)

- invoice([order 1], *invoice 1*)
- invoice([order 2], *invoice 2*)

### billed(?invoice, ?customer, ?total)

- billed(*invoice 1*, [Alice], 25)
- billed(*invoice 2*, [Alice], 25)

### invoices(?number)

- invoices(2)
```

There are two invoices, both for Alice and both for 25. They have no name, so the answer calls them invoice 1 and 2.

## What the proof establishes

The verdict is **checked**. The checker makes the same unnamed invoice for the same order, and another one for the other order.

## Try it

```sh
node bin/eyemind.js examples/orders-md.md examples/data/orders-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/orders-md.md examples/data/orders-md.ttl
```

Change the head of the first rule to `invoice(?customer, ?invoice)`. Remove the expectations. Now the invoice belongs to Alice. There is only one, and neither order has an invoice.
