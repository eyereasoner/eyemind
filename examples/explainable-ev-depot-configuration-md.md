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
