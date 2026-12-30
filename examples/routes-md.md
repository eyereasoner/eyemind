<!-- A rail line loops back to the market. A closed station blocks one branch.
     Negation filters the destinations before recursion extends the journey. -->

# A day of track repairs

Starting at the **Depot**, where can we go without entering a closed station?
Each train runs in the direction shown.

## Facts

A train runs from the first stop to the second.

- train(Depot, Market)
- train(Market, Park)
- train(Park, Market)
- train(Park, East Pier)
- train(Market, Museum)
- train(Museum, Hill)

- closed(Museum)

## Rules

### openLeg(?from, ?to) if

- train(?from, ?to)
- not closed(?to)

### reachable(?stop) if

- openLeg(Depot, ?stop)

### reachable(?stop) if

- reachable(?via)
- openLeg(?via, ?stop)

## Questions

- reachable(?stop)
- reachable(Hill)

## Checks

Whatever the route, the last train goes to an open station.

### reachable(?stop) only if

- train(?from, ?stop)
- not closed(?stop)

## Expectations

- [x] reachable(East Pier)
- [ ] reachable(Museum)
- [ ] reachable(Hill)
