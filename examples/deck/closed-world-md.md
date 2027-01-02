# Shipping without a hold in Logic Markdown

*An order ships when it is paid and the records show no hold.*

[closed-world-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/closed-world-md.md) · [data/closed-world-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/closed-world-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/closed-world-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/closed-world-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/closed-world-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=closed-world-md)

## The question

Which paid order can ship when holds are checked against the settled store?

## Intuitive answer

Order o1. It is paid, and nothing holds it up. Order o2 waits for an address check, and o3 is not paid yet. "Nothing
holds it up" is something you can say only after all the holds are known. So eyemind settles the store first and looks
for holds afterwards.

## Historical background

Raymond Reiter's 1977 technical report described the closed-world assumption
for databases, under which a ground fact can be treated as false if it cannot
be proved from the database. An order hold is a concrete example of why it
matters that the records are complete. On this page `not` looks at
everything that the facts and the rules give.
[Reiter, On Closed World Data Bases](https://www.cs.ubc.ca/tr/1977/tr-77-16)

## What we tell eyemind

The rule `ship` has a condition with `not`. It holds when no fact and no rule gives a hold for that order.

```markdown
<!-- Orders in an RDF file, and a rule that ships what is paid and not on hold. Shows what `not` means: the data and the rules do
     not say so. -->

# What may we conclude from silence?

The file says nothing about a hold on order 1. We take that to mean: **there is none**.

## Data

- status(?order, ?status) is [status](https://example.org/orders/status)
- hold(?order, ?reason) is [hold](https://example.org/orders/hold)

## Rules

### held(?order) if

- hold(?order, ?reason)

### ship(?order) if

- status(?order, [paid])
- not held(?order)

### waits(?order, ?reason) if

- status(?order, [paid])
- hold(?order, ?reason)

### waits(?order, payment) if

- status(?order, [open])

## Questions

- ship(?order)
- waits(?order, ?reason)

## Checks

Each order ships or waits, and never both.

### ship(?order) only if

- count(waits(?order, ?reason)) = 0
- count(ship(?a)) + count(waits(?b, ?reason)) = count(status(?c, ?status))

## Expectations

- [x] ship([order 1])
- [x] waits([order 2], [address check])
- [x] waits([order 3], payment)

[order 1]: https://example.org/orders/o1
[order 2]: https://example.org/orders/o2
[order 3]: https://example.org/orders/o3
[paid]: https://example.org/orders/paid
[open]: https://example.org/orders/open
[address check]: https://example.org/orders/addressCheck
```

## What eyemind concludes

```text
### ship(?order)

- ship([order 1])

### waits(?order, ?reason)

- waits([order 2], [address check])
- waits([order 3], payment)
```

Order 1 ships. Order 2 waits for an address check and order 3 for its payment.

## What the proof establishes

The verdict is **checked**. The checker sees the complete list of holds. Whether the shop wrote every hold down is up to the shop.

## Try it

```sh
node bin/eyemind.js examples/closed-world-md.md examples/data/closed-world-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/closed-world-md.md examples/data/closed-world-md.ttl
```

Remove `; :hold :addressCheck` from the data, and the expectations. Order 2 ships as well.
