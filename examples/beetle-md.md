<!-- A car is green or blue, and proof by cases shows that the beetle is
     beautiful.
     See https://en.wikipedia.org/wiki/Disjunction_elimination -->

# Beetle

Green would make the Beetle beautiful. So would blue. Can we prove beauty
and leave the colour open?

## Facts

### car

| Vehicle |
| --- |
| beetle |

### leads

| Vehicle | If | Then |
| --- | --- | --- |
| beetle | green | beautiful |
| beetle | blue | beautiful |

## Rules

### either(?car, green, blue)

- car(?car)

### holds(?car, ?property)

- either(?car, ?first, ?second)
- leads(?car, ?first, ?property)
- leads(?car, ?second, ?property)

## Questions

- holds(?vehicle, ?property)

## Expectations

- [x] holds(beetle, beautiful)
- [ ] holds(beetle, green)
- [ ] holds(beetle, blue)
