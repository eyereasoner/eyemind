# Collecting order items into lists in Logic Markdown

*Make a pick list for each order, also for the order without any lines.*

[list-collection-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/list-collection-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/list-collection-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/list-collection-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/list-collection-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=list-collection-md)

## The question

A warehouse has three orders: alpha with three lines, one of them stated
twice, beta with one line and empty with none. What is each order's pick
list, and which lines request at least ten units?

## Intuitive answer

Alpha has three lines, beta one and empty none, and only beta asks for ten or more at once. Walk along all lines and
put each one in the basket of its own order. Alpha asks twice for 4 bolts. These are two lines and not one line said
twice, so both go in. An order without lines still has a basket. It is just empty.

## Historical background

Prolog gives its answers one at a time, which is awkward when you want them
together. Veronica Dahl's database work of the 1970s collected them with a
predicate called `list/3`, which is now `setof/3`. Fernando Pereira and Luís
Moniz Pereira helped make `setof/3` and `bagof/3` part of DEC-10 Prolog. The
pick lists here are gathered with a later relative, `aggregate_all/3`.
[Körner et al., *Fifty Years of Prolog and Beyond*](https://arxiv.org/abs/2201.10816)

## What we tell eyemind

The words `list(... for ...)` collect every line that matches. Line 3 is one fact, although it stands there twice.

```markdown
<!-- A warehouse makes a pick list for each order from its lines. Shows `list` for all that matches,
     with a list inside it for each item. An order without lines gets an empty list. -->

# What do we take from the shelves?

Each order has lines. The picker wants **one list for each order**.

## Facts

- order(alpha)
- order(beta)
- order(empty)

Order, number of the line, product and quantity. One line stands there twice.

- line(alpha, 1, bolts, 4)
- line(alpha, 2, nuts, 4)
- line(alpha, 3, bolts, 4)
- line(alpha, 3, bolts, 4)
- line(beta, 1, washers, 12)

- bulk(10)

## Rules

### pick(?order, ?list) if

- order(?order)
- ?list = list((?product, ?quantity) for line(?order, ?line, ?product, ?quantity))

### large(?order, ?line, ?product, ?quantity) if

- line(?order, ?line, ?product, ?quantity)
- bulk(?limit)
- ?quantity >= ?limit

### pallets(?order, ?list) if

- order(?order)
- ?list = list((?product, ?quantity) for large(?order, ?line, ?product, ?quantity))

## Questions

- pick(?order, ?list)
- pallets(?order, ?list)

## Checks

A list has as many items as the order has lines.

### pick(?order, ?list) only if

- order(?order)
- length(?list) = count(line(?order, ?line, ?product, ?quantity))

### pallets(?order, ?list) only if

- order(?order)
- length(?list) <= count(line(?order, ?line, ?product, ?quantity))

## Expectations

- [x] pick(alpha, ((bolts, 4), (bolts, 4), (nuts, 4)))
- [x] pick(empty, ())
- [x] pallets(alpha, ())
- [x] pallets(beta, ((washers, 12)))
```

## What eyemind concludes

```text
### pick(?order, ?list)

- pick(alpha, ((bolts, 4), (bolts, 4), (nuts, 4)))
- pick(beta, ((washers, 12)))
- pick(empty, ())

### pallets(?order, ?list)

- pallets(alpha, ())
- pallets(beta, ((washers, 12)))
- pallets(empty, ())
```

Alpha gets three items. The bolts stand there twice, because lines 1 and 3 are different lines. The order without lines gets an empty list.

## What the proof establishes

The verdict is **checked**. The checker confirms that no line is missing from a list and that none is too many.

## Try it

```sh
node bin/eyemind.js examples/list-collection-md.md
node bin/eyemind.js --prove-and-check --to md examples/list-collection-md.md
```

Change `bulk(10)` to `bulk(4)` and remove the expectations. Now both lists are the same for each order.
