<!-- The continued fraction of the square root of two gives 1/1, 3/2, 7/5, 17/12 and so on. Shows
     recursion that carries two fractions along, and a check with exact whole numbers. -->

# Which fraction comes close to the square root of two?

No fraction is equal to it. But each next one comes closer: 1/1, 3/2, 7/5, 17/12 ...

## Facts

Two neighbors at a time: a fraction, and the one after it.

- step(0, 1, 1, 3, 2)
- last(15)

- asked(10)
- asked(15)

## Rules

Twice the newest plus the one before, above and below the line.

### step(?next, ?p, ?q, ?newP, ?newQ) if

- step(?n, ?oldP, ?oldQ, ?p, ?q)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last
- ?newP = 2 * ?p + ?oldP
- ?newQ = 2 * ?q + ?oldQ

### fraction(?n, ?p, ?q) if

- step(?n, ?p, ?q, ?newP, ?newQ)

### shown(?n, ?p, ?q, ?error) if

- asked(?n)
- fraction(?n, ?p, ?q)
- ?error = ?p * ?p - 2 * ?q * ?q

### early(?n, ?p) if

- fraction(?n, ?p, ?q)
- ?n <= 10

### tops(?sum) if

- ?sum = sum(?p for early(?n, ?p))

## Questions

- shown(?n, ?p, ?q, ?error)
- tops(?sum)

## Checks

The square of the top is always one more or one less than twice the square of the bottom, in turns.

### fraction(?n, ?p, ?q) only if

- last(?last)
- ?n <= ?last
- ?p * ?p - 2 * ?q * ?q = 2 * mod(?n, 2) - 1

## Expectations

- [x] shown(10, 8119, 5741, -1)
- [x] shown(15, 665857, 470832, 1)
- [x] tops(13859)
- [ ] shown(3, 17, 12, 1)
- [ ] shown(0, 1, 1, -1)
- [x] fraction(3, 17, 12)
