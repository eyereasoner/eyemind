<!-- Recursive proof by cases covers blue and all eight leaves of the green
     branch to show that the beetle is beautiful.
     See https://en.wikipedia.org/wiki/Disjunction_elimination -->

# Beetle with nested alternatives

Blue leads straight to beauty. Green opens a tree of choices. Does every
path lead to beauty?

## Facts

- car(beetle)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

Green splits in two, each half splits again, and so on.

### nice(?car) or pretty(?car) if

- green(?car)

### nice1(?car) or nice2(?car) if

- nice(?car)

### nice11(?car) or nice12(?car) if

- nice1(?car)

### nice21(?car) or nice22(?car) if

- nice2(?car)

### pretty1(?car) or pretty2(?car) if

- pretty(?car)

### pretty11(?car) or pretty12(?car) if

- pretty1(?car)

### pretty21(?car) or pretty22(?car) if

- pretty2(?car)

Every end of the tree is beautiful, and so is blue.

### beautiful(?car) if

- nice11(?car)

### beautiful(?car) if

- nice12(?car)

### beautiful(?car) if

- nice21(?car)

### beautiful(?car) if

- nice22(?car)

### beautiful(?car) if

- pretty11(?car)

### beautiful(?car) if

- pretty12(?car)

### beautiful(?car) if

- pretty21(?car)

### beautiful(?car) if

- pretty22(?car)

### beautiful(?car) if

- blue(?car)

## Questions

- certain beautiful(?car)
- open nice(?car)

## Checks

Every car is beautiful, and neither the first choice nor the second is settled.

### car(?car) only if

- certain beautiful(?car)
- not certain green(?car)
- not certain nice(?car)

## Expectations

- [x] certain beautiful(beetle)
- [ ] certain green(beetle)
- [ ] certain nice(beetle)
- [ ] certain pretty(beetle)
