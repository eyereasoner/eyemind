<!-- A garden group counts birds on two mornings. Joining the counts on
     species and garden finds where a species was seen in greater numbers. -->

# Two mornings in the garden

Which counts went up? Compare **the same species in the same garden** on both days.
The counts are illustrative.

## Facts

### sighting

| Garden | Species | Day | Count |
| --- | --- | --- | ---: |
| Orchard | "Blue tit" | Saturday | 2 |
| Orchard | "Blue tit" | Sunday | 5 |
| Orchard | Robin | Saturday | 3 |
| Orchard | Robin | Sunday | 1 |
| Courtyard | Robin | Saturday | 1 |
| Courtyard | Robin | Sunday | 4 |
| Courtyard | "Blue tit" | Saturday | 6 |

## Rules

### increase(?garden, ?bird, ?before, ?after)

- sighting(?garden, ?bird, Saturday, ?before)
- sighting(?garden, ?bird, Sunday, ?after)
- ?after > ?before

## Questions

- increase(?garden, ?bird, ?before, ?after)
- increase(Orchard, Robin, ?before, ?after)

## Expectations

- [x] increase(Orchard, "Blue tit", 2, 5)
- [x] increase(Courtyard, Robin, 1, 4)
- [ ] increase(Orchard, Robin, 3, 1)
