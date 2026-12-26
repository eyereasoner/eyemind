<!-- A rail line loops back to the market. A closed station blocks one branch.
     Negation filters the destinations before recursion extends the journey. -->

# A day of track repairs

Starting at the **Depot**, where can we go without entering a closed station?
Each train runs in the direction shown.

## Facts

### train

| From | To |
| --- | --- |
| Depot | Market |
| Market | Park |
| Park | Market |
| Park | "East Pier" |
| Market | Museum |
| Museum | Hill |

### closed

| Station |
| --- |
| Museum |

## Rules

### openLeg(?from, ?to)

- train(?from, ?to)
- not closed(?to)

### reachable(?stop)

- openLeg(Depot, ?stop)

### reachable(?stop)

- reachable(?via)
- openLeg(?via, ?stop)

## Questions

- reachable(?stop)
- reachable(Hill)

## Expectations

- [x] reachable("East Pier")
- [ ] reachable(Museum)
- [ ] reachable(Hill)
