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
