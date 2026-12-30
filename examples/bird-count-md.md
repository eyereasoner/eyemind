<!-- A garden group counts birds on two mornings. Joining the counts on
     species and garden finds where a species was seen in greater numbers. -->

# Two mornings in the garden

Which counts went up? Compare **the same species in the same garden** on both days.
The counts are illustrative.

## Facts

Each line gives the garden, the species, the day and how many birds were seen.

- sighting(Orchard, Blue tit, Saturday, 2)
- sighting(Orchard, Blue tit, Sunday, 5)
- sighting(Orchard, Robin, Saturday, 3)
- sighting(Orchard, Robin, Sunday, 1)
- sighting(Courtyard, Robin, Saturday, 1)
- sighting(Courtyard, Robin, Sunday, 4)
- sighting(Courtyard, Blue tit, Saturday, 6)

## Rules

### increase(?garden, ?bird, ?before, ?after) if

- sighting(?garden, ?bird, Saturday, ?before)
- sighting(?garden, ?bird, Sunday, ?after)
- ?after > ?before

## Questions

- increase(?garden, ?bird, ?before, ?after)
- increase(Orchard, Robin, ?before, ?after)

## Checks

Forget the days. The first number is the smallest count of that species in that
garden, the second is the largest, and they differ.

### increase(?garden, ?bird, ?before, ?after) only if

- ?before = min(?count for sighting(?garden, ?bird, ?day, ?count))
- ?after = max(?count for sighting(?garden, ?bird, ?day, ?count))
- ?before != ?after

## Expectations

- [x] increase(Orchard, Blue tit, 2, 5)
- [x] increase(Courtyard, Robin, 1, 4)
- [ ] increase(Orchard, Robin, 3, 1)
