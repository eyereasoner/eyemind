<!-- The Californian airports in the public directory OurAirports. This page counts the ones with scheduled flights, by size.
     Shows a question over a large file with a short rule. Source: https://ourairports.com/data/ -->

# How many airports have a timetable?

California has 750 airports. We want only those with **scheduled flights**, in piles by size.

## Data

- scheduled(?airport, ?value) is [scheduled service](https://example.org/airport#scheduledService)
- kind(?airport, ?kind) is [kind](https://example.org/airport#kind)

## Rules

### flights(?airport, ?kind) if

- scheduled(?airport, true)
- kind(?airport, ?kind)

### size(?kind) if

- flights(?airport, ?kind)

### number(?kind, ?number) if

- size(?kind)
- ?number = count(flights(?airport, ?kind))

### quiet(?number) if

- ?all = count(kind(?airport, ?kind))
- ?number = ?all - count(flights(?airport, ?kind))

## Questions

- number(?kind, ?number)
- quiet(?number)

## Checks

The piles together have all the airports.

### number(?kind, ?number) only if

- count(flights(?airport, ?any)) = sum(?n for number(?size, ?n))
- ?number >= 1

### quiet(?number) only if

- ?number = count(scheduled(?airport, false))

## Expectations

- [x] number(medium_airport, 19)
- [x] number(large_airport, 13)
- [x] quiet(718)
