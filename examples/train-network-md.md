<!-- Trains run between five cities, some both ways. Shows recursion through loops of the network, and `not`
     for the city that no chain of trains reaches. -->

# Where can you get from Amsterdam?

Take one train after the other. You may come back to a city, but it brings **nothing new**.

## Facts

- city(Amsterdam)
- city(Brussels)
- city(Paris)
- city(Lyon)
- city(London)

- train(Amsterdam, Brussels)
- train(Brussels, Amsterdam)
- train(Brussels, Paris)
- train(Paris, Brussels)
- train(Paris, Lyon)
- train(London, Paris)

## Rules

### reaches(?from, ?to) if

- train(?from, ?to)

### reaches(?from, ?to) if

- reaches(?from, ?change)
- train(?change, ?to)

### unreachable(?city) if

- city(?city)
- not reaches(Amsterdam, ?city)

## Questions

- reaches(Amsterdam, ?city)
- unreachable(?city)

## Checks

You arrive by a train, and it came from a city that you can reach, or from Amsterdam itself.

### reaches(Amsterdam, ?city) only if

- train(?last, ?city)
- reaches(Amsterdam, ?last)

Nobody in a city that you reach can take you to an unreachable one.

### unreachable(?city) only if

- city(?city)
- count(reaches(Amsterdam, ?from), train(?from, ?city)) = 0

## Expectations

- [x] reaches(Amsterdam, Amsterdam)
- [x] reaches(Amsterdam, Lyon)
- [ ] reaches(Lyon, Paris)
- [x] unreachable(London)
- [ ] unreachable(Paris)
