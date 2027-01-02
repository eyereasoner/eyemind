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
