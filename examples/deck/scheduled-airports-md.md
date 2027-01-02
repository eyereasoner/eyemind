# Counting airports with scheduled service in Logic Markdown

*Count the Californian airports with scheduled flights in a public file of 750 airports.*

[scheduled-airports-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/scheduled-airports-md.md) · [data/scheduled-airports-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/scheduled-airports-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/scheduled-airports-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/scheduled-airports-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/scheduled-airports-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=scheduled-airports-md)

## The question

A transport analyst wants to compare how many California airports the
OurAirports directory marks as having scheduled airline service. How are
those airports distributed across the directory's size categories?

## Intuitive answer

Nineteen are medium-sized and thirteen are large. First take only the airports in California with scheduled flights,
then sort them into piles by size, and count each pile. There is no pile for small ones, because none of them was
left. So you see two rows and no row with a zero.

## Historical background

OurAirports was started in 2007 by David Megginson as a public directory of
airports. Its contributor-maintained records include a scheduled-service
flag and airport categories. Keeping a dated local copy makes the answer
reproducible even as the directory is edited.
[About OurAirports](https://ourairports.com/about.html)

## What we tell eyemind

The data also has names. The page reads only the two properties that it needs, and makes a pile for each kind that occurs.

```markdown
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
```

## What eyemind concludes

```text
### number(?kind, ?number)

- number(large\_airport, 13)
- number(medium\_airport, 19)

### quiet(?number)

- quiet(718)
```

Nineteen airports of medium size and thirteen large ones have a timetable. No small airport does, so there is no line for them. The other 718 airports have no scheduled flights.

## What the proof establishes

The verdict is **checked**. The checker goes through the list of airports with scheduled flights and counts them again.

## Try it

```sh
node bin/eyemind.js examples/scheduled-airports-md.md examples/data/scheduled-airports-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/scheduled-airports-md.md examples/data/scheduled-airports-md.ttl
```

Change `true` to `false` in the first rule, and remove the expectations and the checks. Now you see how many airports of each size have no timetable, and `quiet` counts the 32 others.
