# N3 scoped negation in Logic Markdown

*First work out all the holds, and only then say that nothing holds an order up.*

[scoped-negation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/scoped-negation-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/scoped-negation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/scoped-negation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/scoped-negation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=scoped-negation-md)

## The question

Orders 1 and 2 are paid. Order 2 has an unverified address, which creates a
hold. Order 3 is still open. A paid order ships only when it has no hold.
Which order ships?

## Intuitive answer

Order 1. Order 3 is not paid, and order 2 is on hold. We learn about that hold only by reasoning from the address. So
first work out all holds, and only then say that there is none for order 1. Who looks too early would send order 2 as
well.

## Historical background

Can a shop conclude from its own records that nothing stands in the way of
an order? Raymond Reiter examined that step in 1977, and called it the
closed-world assumption: what the database does not show is taken to be
false. It is only safe when the search looks at everything the database has.
That is why the test for a hold waits here until every rule that could
derive one has run.
[Reiter, *On Closed World Data Bases*](https://www.cs.ubc.ca/tr/1977/tr-77-16)

## What we tell eyemind

The rule `ship` asks for the absence of a hold. Another rule makes the holds. eyemind sees that, and finishes that rule first.

```markdown
<!-- Three orders, one of them with a wrong address. Nobody wrote down that it is on hold: a rule finds that out. Shows that `not`
     waits until all holds are known. -->

# Which order may leave?

Nothing in the facts says "hold". Yet one order is on hold. **Who looks too early will miss it.**

## Facts

- status(order 1, paid)
- status(order 2, paid)
- status(order 3, open)

- address(order 1, verified)
- address(order 2, unverified)
- address(order 3, verified)

## Rules

### hold(?order, address check) if

- address(?order, unverified)

### held(?order) if

- hold(?order, ?reason)

### ship(?order) if

- status(?order, paid)
- not held(?order)

## Questions

- hold(?order, ?reason)
- ship(?order)

## Checks

An order that leaves is paid, and its address is right.

### ship(?order) only if

- address(?order, verified)
- status(?order, paid)

### hold(?order, ?reason) only if

- count(ship(?order)) = 0

## Expectations

- [x] hold(order 2, address check)
- [x] ship(order 1)
- [ ] ship(order 2)
- [ ] ship(order 3)
```

## What eyemind concludes

```text
### hold(?order, ?reason)

- hold(order 2, address check)

### ship(?order)

- ship(order 1)
```

Order 1 ships. Order 2 waits for an address check, and order 3 is not paid.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of holds is complete, and that order 1 is not in it.

## Try it

```sh
node bin/eyemind.js examples/scoped-negation-md.md
node bin/eyemind.js --prove-and-check --to md examples/scoped-negation-md.md
```

Change the address of order 2 to `verified` and remove the expectations. Then order 2 ships as well.
