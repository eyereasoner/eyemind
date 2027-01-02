# Stock below the minimum in Logic Markdown

*Compare the stock with the minimum and leave out what is already on order.*

[restock-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/restock-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/restock-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/restock-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/restock-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=restock-md)

## The question

Which items are below the minimum? Which still need an order?

## Intuitive answer

Pencils and pens are low, and only the pencils need an order. Look at each shelf and compare what is there with the
minimum. Then look at the list of orders. The pens are on it already, so they will come by themselves.

## Historical background

In 1913 Ford W. Harris worked out how much a business should order at a
time, by weighing the cost of ordering against the cost of keeping goods in
stock. The consultant R. H. Wilson later applied the formula so widely that
it often carries Wilson's name. When to order is the companion question.
This shop answers it with a minimum for each item, and leaves out what is
already on its way.
[Economic order quantity](https://en.wikipedia.org/wiki/Economic_order_quantity)

## What we tell eyemind

The first rule compares two numbers, and the second leaves out the orders that are on their way.

```markdown
<!-- A shop needs pencils. Pens are already on order and pads are at their minimum.
     Shows a comparison of two amounts and `not` for orders that are not there. -->

# What should the shop order?

An item is low when there is less of it than its minimum. What is already on
order needs no second order.

## Facts

- stock(pencils, 2)
- stock(pens, 3)
- stock(pads, 4)

- minimum(pencils, 5)
- minimum(pens, 4)
- minimum(pads, 4)

- pending(pens)

## Rules

### low(?item, ?units) if

- stock(?item, ?units)
- minimum(?item, ?least)
- ?units < ?least

### reorder(?item) if

- low(?item, ?units)
- not pending(?item)

## Questions

- low(?item, ?units)
- reorder(?item)

## Checks

Count what is missing. Nothing is ordered twice, and only for a real shortage.

### reorder(?item) only if

- minimum(?item, ?least)
- stock(?item, ?units)
- ?least - ?units >= 1
- not pending(?item)

## Expectations

- [x] reorder(pencils)
- [ ] reorder(pens)
- [ ] low(pads, 4)
```

## What eyemind concludes

```text
### low(?item, ?units)

- low(pencils, 2)
- low(pens, 3)

### reorder(?item)

- reorder(pencils)
```

Pencils and pens are low, and only the pencils need an order. The pads are exactly at their minimum, which is enough.

## What the proof establishes

The verdict is **checked**. Two pencils are fewer than five, and no order for pencils is on the page. The checker confirms that the
list of pending orders is complete before it accepts that the pencils are not on it.

## Try it

```sh
node bin/eyemind.js examples/restock-md.md
node bin/eyemind.js --prove-and-check --to md examples/restock-md.md
```

Remove `- pending(pens)` and the expectation about the pens. They then join the pencils.
