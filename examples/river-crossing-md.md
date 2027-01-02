<!-- The old puzzle of a farmer with a small boat. Shows a state as a list, plans that grow with each crossing, and a counter that stops
     them. After problem 18 in the collection of Alcuin. -->

# How does everybody get across?

The boat takes the farmer and **one thing**. Alone, the wolf eats the goat, and the goat eats the cabbage.

## Facts

- opposite(left, right)
- opposite(right, left)

- most(7)

## Rules

A state has four banks: of the farmer, the wolf, the goat and the cabbage. All start on the right.

### plan(0, (right, right, right, right), ()) if

- most(?most)

### next(?m, (?to, ?wolf, ?goat, ?cabbage), (...?plan, nothing)) if

- plan(?n, (?from, ?wolf, ?goat, ?cabbage), ?plan)
- opposite(?from, ?to)
- most(?most)
- ?m = ?n + 1
- ?m <= ?most

### next(?m, (?to, ?to, ?goat, ?cabbage), (...?plan, wolf)) if

- plan(?n, (?from, ?from, ?goat, ?cabbage), ?plan)
- opposite(?from, ?to)
- most(?most)
- ?m = ?n + 1
- ?m <= ?most

### next(?m, (?to, ?wolf, ?to, ?cabbage), (...?plan, goat)) if

- plan(?n, (?from, ?wolf, ?from, ?cabbage), ?plan)
- opposite(?from, ?to)
- most(?most)
- ?m = ?n + 1
- ?m <= ?most

### next(?m, (?to, ?wolf, ?goat, ?to), (...?plan, cabbage)) if

- plan(?n, (?from, ?wolf, ?goat, ?from), ?plan)
- opposite(?from, ?to)
- most(?most)
- ?m = ?n + 1
- ?m <= ?most

It is safe when the farmer is with the goat, or when the goat is alone.

### plan(?n, (?farmer, ?wolf, ?farmer, ?cabbage), ?plan) if

- next(?n, (?farmer, ?wolf, ?farmer, ?cabbage), ?plan)

### plan(?n, (?farmer, ?wolf, ?goat, ?cabbage), ?plan) if

- next(?n, (?farmer, ?wolf, ?goat, ?cabbage), ?plan)
- ?farmer != ?goat
- ?wolf != ?goat
- ?cabbage != ?goat

### across(?plan) if

- plan(?n, (left, left, left, left), ?plan)

## Questions

- across(?plan)

## Checks

### across(?plan) only if

- length(?plan) = 7
- goat in ?plan
- wolf in ?plan
- cabbage in ?plan

Nobody is ever eaten.

### plan(?n, (?farmer, ?wolf, ?goat, ?cabbage), ?plan) only if

- length(?plan) = ?n
- (?farmer, ?wolf, ?goat, ?cabbage) not in ((left, right, right, left), (left, right, right, right), (left, left, right, right), (right, left, left, right), (right, left, left, left), (right, right, left, left))

## Expectations

- [x] across((goat, nothing, wolf, goat, cabbage, nothing, goat))
- [x] across((goat, nothing, cabbage, goat, wolf, nothing, goat))
