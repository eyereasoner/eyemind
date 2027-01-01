# Stock below the minimum in Datalog

*Compare quantities and exclude items already on order.*

[restock-dl.dl](https://github.com/eyereasoner/eyemind/blob/main/examples/restock-dl.dl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/restock-dl.dl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/restock-dl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/restock-dl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=restock-dl)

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

Each stock count and minimum is an integer. The shop orders only when
the count is strictly lower and no order for the item is pending.

```datalog
// A shop needs pencils. Pens are already on order and pads are at
// their minimum. Join stock to thresholds and exclude pending orders.

.decl stock(item:symbol, units:number)
.decl minimum(item:symbol, units:number)
.decl pending(item:symbol)
.decl low(item:symbol, units:number)
.decl reorder(item:symbol)

stock("pencils", 2).
stock("pens", 3).
stock("pads", 4).
minimum("pencils", 5).
minimum("pens", 4).
minimum("pads", 4).
pending("pens").

low(Item, N) :- stock(Item, N), minimum(Item, M), N < M.
reorder(Item) :- low(Item, _), !pending(Item).
.output low
.output reorder
```

## What eyemind concludes

```text
low("pencils", 2).
low("pens", 3).
reorder("pencils").
```

## What the proof establishes

The two comparisons succeed for pencils and pens. The order for pens excludes them from the second answer. The verdict is **checked**. The checker verifies the complete answers
against the Logic Script
clauses compiled from [Datalog](https://eyereasoner.github.io/eyemind/DL-SPEC).

## Try it

```sh
node bin/eyemind.js examples/restock-dl.dl
node bin/eyemind.js --prove-and-check examples/restock-dl.dl
```

Change the pad count from 4 to 3. Pads now appear in both outputs.
