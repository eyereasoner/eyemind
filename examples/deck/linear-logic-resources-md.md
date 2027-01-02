# Consumable resources in Logic Markdown

*Wheat, yeast and heat become one bread, and one coin buys only one thing.*

[linear-logic-resources-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/linear-logic-resources-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/linear-logic-resources-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/linear-logic-resources-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/linear-logic-resources-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=linear-logic-resources-md)

## The question

A kitchen holds wheat, yeast and heat; milling turns wheat into flour,
mixing turns flour and yeast into dough, and baking turns dough and heat into
bread. A wallet holds one coin, which buys flour or yeast. Which three-step
plan makes bread, and can the coin buy both?

## Intuitive answer

Mill, mix, bake, and no. Ordinary facts do not wear out: you can use them as often as you like. Flour and coins do.
Once the coin is spent on flour, it is no longer in your pocket, so there is none for the yeast. So eyemind keeps a
list of what is left after every step.

## Historical background

Jean-Yves Girard introduced linear logic in "Linear logic", *Theoretical
Computer Science* 50 (1987), where a hypothesis is a resource used exactly
once. The example gets that behaviour from ordinary rules over explicit
token lists rather than from a new connective.
[Linear logic](https://en.wikipedia.org/wiki/Linear_logic)

## What we tell eyemind

A stock is a list of seven numbers, and a recipe says how each one changes. Every state keeps its own stock, so what one plan uses up is still there in another plan.

```markdown
<!-- In linear logic a resource is used up. Three steps turn wheat, yeast and heat into bread, and a coin
     cannot be spent twice. Shows a stock as numbers of each thing that a step takes and
     gives, and a counter for the steps. -->

# Can you eat the bread and keep the flour?

A fact stays true for ever. **A bag of flour does not.** Whoever uses it has it no more.

## Facts

What is there: wheat, flour, yeast, dough, heat, bread and coins.

- stock(kitchen, 0, (1, 0, 1, 0, 1, 0, 0), ())
- stock(wallet, 0, (0, 0, 0, 0, 0, 0, 1), ())

What each step changes: minus is used up, plus is new.

- recipe(mill, (-1, 1, 0, 0, 0, 0, 0))
- recipe(mix, (0, -1, -1, 1, 0, 0, 0))
- recipe(bake, (0, 0, 0, -1, -1, 1, 0))
- recipe("buy flour", (0, 1, 0, 0, 0, 0, -1))
- recipe("buy yeast", (0, 0, 1, 0, 0, 0, -1))

- limit(5)

## Rules

Nothing can fall below zero.

### stock(?where, ?next, (?a, ?b, ?c, ?d, ?e, ?f, ?g), (...?done, ?step)) if

- stock(?where, ?n, (?p, ?q, ?r, ?s, ?t, ?u, ?v), ?done)
- recipe(?step, (?i, ?j, ?k, ?l, ?m, ?x, ?y))
- limit(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?a = ?p + ?i
- ?b = ?q + ?j
- ?c = ?r + ?k
- ?d = ?s + ?l
- ?e = ?t + ?m
- ?f = ?u + ?x
- ?g = ?v + ?y
- ?a >= 0
- ?b >= 0
- ?c >= 0
- ?d >= 0
- ?e >= 0
- ?f >= 0
- ?g >= 0

### bread(?where, ?steps, ?left) if

- stock(?where, ?n, (?a, ?b, ?c, ?d, ?e, 1, ?g), ?steps)
- ?left = ?a + ?b + ?c + ?d + ?e + ?g

### buys(?steps) if

- stock(wallet, ?n, ?things, ?steps)
- ?n > 0

## Questions

- bread(?where, ?steps, ?left)
- buys(?steps)

## Checks

Nothing else is left when there is bread, and no step was done twice.

### bread(?where, ?steps, ?left) only if

- ?left = 0
- stock(?where, 0, ?things, ())
- length(?steps) = 3

With one coin you never buy both.

### buys(?steps) only if

- stock(wallet, 1, ?things, ?steps)
- length(?steps) = 1

## Expectations

- [x] bread(kitchen, (mill, mix, bake), 0)
- [x] buys(("buy flour"))
- [ ] buys(("buy flour", "buy yeast"))
- [ ] stock(kitchen, 2, (1, 0, 0, 1, 1, 0, 0), (mill, mix))
```

## What eyemind concludes

```text
### bread(?where, ?steps, ?left)

- bread(kitchen, (mill, mix, bake), 0)

### buys(?steps)

- buys((buy flour))
- buys((buy yeast))
```

The kitchen gets to one bread in three steps, and everything is used up. The wallet buys flour or yeast, but never both.

## What the proof establishes

The verdict is **checked**. The checker sees every stock that can come about, and none of them spends the coin twice.

## Try it

```sh
node bin/eyemind.js examples/linear-logic-resources-md.md
node bin/eyemind.js --prove-and-check --to md examples/linear-logic-resources-md.md
```

Put two coins in the wallet, and remove the expectations and the check about the wallet. Now you can buy both, in two orders, and also the same thing twice.
