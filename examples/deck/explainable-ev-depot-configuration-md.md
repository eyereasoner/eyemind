# Choosing an electric-vehicle charger in Logic Markdown

*Choose the cheapest charger that fits a depot, and say why the others do not.*

[explainable-ev-depot-configuration-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/explainable-ev-depot-configuration-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/explainable-ev-depot-configuration-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/explainable-ev-depot-configuration-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/explainable-ev-depot-configuration-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=explainable-ev-depot-configuration-md)

## The question

A depot has 60 kW of site power, needs charging at 22 kW, and has a ccs2
connector and a three-phase supply. Which charger from a catalog of four
should it buy, why do the others not fit, and what would make one fit?

## Intuitive answer

The fleet22. Hold each charger against the depot and write down what gets in the way. One has the wrong plug, one asks
more power than the site has, and one is too slow. With nothing in the way, it fits. The list also says what would
help: 20 kW more for the rapid50, while more power does nothing for a slow charger.

## Historical background

Configuring equipment from a catalog against a customer's requirements is a
classic task for rule-based systems. John McDermott of Carnegie Mellon
University wrote R1, later called XCON, in OPS5 in 1978 to help Digital
Equipment Corporation order its VAX computers by selecting components from
the customer's requirements. It eventually had about 2500 rules. Here a much
smaller catalog of chargers is checked against a depot's power, charge rate,
connector and supply, and the failed requirements are kept as the
explanation.
[Xcon, Wikipedia](https://en.wikipedia.org/wiki/Xcon)

## What we tell eyemind

Each requirement has a rule for the case that it fails. What no such rule refuses fits, and the cheapest of these is the advice.

```markdown
<!-- A depot compares electric-vehicle chargers with its power, the speed it needs, its connector and
     its supply. Shows `not` for what fits, `min` for the cheapest, and a reason for each refusal.
     The catalog is illustrative. -->

# Which charger fits the depot?

The cheapest charger is no use if it does not fit. And whoever hears *no* wants to know **why**.

## Facts

Available power in kW, needed speed in kW, connector and supply.

- site(depot, 60, 22, ccs2, "three phases")

Speed in kW, power it needs, connector, supply and price.

- charger(fleet22, 22, 45, ccs2, "three phases", 6000)
- charger(rapid50, 50, 80, ccs2, "three phases", 9000)
- charger(budget11, 11, 25, ccs2, "three phases", 2200)
- charger(legacy22, 22, 45, type2, "three phases", 3500)

## Rules

### problem(?charger, "needs more power than the site has", ?needs, ?has) if

- site(?site, ?has, ?speed, ?connector, ?supply)
- charger(?charger, ?kw, ?needs, ?plug, ?phases, ?price)
- ?needs > ?has

### problem(?charger, "is too slow", ?kw, ?speed) if

- site(?site, ?has, ?speed, ?connector, ?supply)
- charger(?charger, ?kw, ?needs, ?plug, ?phases, ?price)
- ?kw < ?speed

### problem(?charger, "has another connector", ?plug, ?connector) if

- site(?site, ?has, ?speed, ?connector, ?supply)
- charger(?charger, ?kw, ?needs, ?plug, ?phases, ?price)
- ?plug != ?connector

### problem(?charger, "has another supply", ?phases, ?supply) if

- site(?site, ?has, ?speed, ?connector, ?supply)
- charger(?charger, ?kw, ?needs, ?plug, ?phases, ?price)
- ?phases != ?supply

### refused(?charger) if

- problem(?charger, ?why, ?its, ?ours)

### fits(?charger, ?price) if

- charger(?charger, ?kw, ?needs, ?plug, ?phases, ?price)
- not refused(?charger)

### advice(?charger, ?price) if

- fits(?charger, ?price)
- ?price = min(?any for fits(?other, ?any))

Would more power alone be enough?

### upgrade(?charger, ?extra) if

- problem(?charger, "needs more power than the site has", ?needs, ?has)
- count(problem(?charger, ?why, ?its, ?ours)) = 1
- ?extra = ?needs - ?has

## Questions

- advice(?charger, ?price)
- problem(?charger, ?why, ?its, ?ours)
- upgrade(?charger, ?extra)

## Checks

The advice fits by itself, without looking at the list of problems.

### advice(?charger, ?price) only if

- charger(?charger, ?kw, ?needs, ?plug, ?phases, ?price)
- site(?site, ?has, ?speed, ?plug, ?phases)
- ?kw >= ?speed
- ?needs <= ?has

### problem(?charger, ?why, ?its, ?ours) only if

- charger(?charger, ?kw, ?needs, ?plug, ?phases, ?price)
- ?its != ?ours
- count(problem(?charger, ?any, ?x, ?y)) = 1

## Expectations

- [x] advice(fleet22, 6000)
- [x] upgrade(rapid50, 20)
- [x] problem(budget11, "is too slow", 11, 22)
- [x] problem(legacy22, "has another connector", type2, ccs2)
```

## What eyemind concludes

```text
### advice(?charger, ?price)

- advice(fleet22, 6000)

### problem(?charger, ?why, ?its, ?ours)

- problem(budget11, is too slow, 11, 22)
- problem(legacy22, has another connector, type2, ccs2)
- problem(rapid50, needs more power than the site has, 80, 60)

### upgrade(?charger, ?extra)

- upgrade(rapid50, 20)
```

Only fleet22 fits. With 20 kW more power, rapid50 would fit as well.

## What the proof establishes

The verdict is **checked**. The checker confirms that nothing refuses fleet22 and that no cheaper one fits. Every refusal names both values.

## Try it

```sh
node bin/eyemind.js examples/explainable-ev-depot-configuration-md.md
node bin/eyemind.js --prove-and-check --to md examples/explainable-ev-depot-configuration-md.md
```

Change the power of the site to 80 and remove the expectations. Now rapid50 fits too, and fleet22 is still cheaper.
