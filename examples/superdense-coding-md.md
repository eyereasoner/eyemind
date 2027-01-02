<!-- A small model of superdense coding. Shows a count of the ways that lead to a reading, in which an even number of ways means that
     they cancel. -->

# How do two bits fit in one qubit?

Alice has four messages and hands over **one** qubit. Bob already has the other half of the pair, and reads both.

## Facts

The shared pair: both 0, or both 1.

- pair(0, 0)
- pair(1, 1)

What a step can make of a qubit. `keep` leaves it, `flip` turns it, and `spread` makes two things of a 1.

- makes(keep, 0, 0)
- makes(keep, 1, 1)
- makes(flip, 0, 1)
- makes(flip, 1, 0)
- makes(spread, 0, 0)
- makes(spread, 1, 0)
- makes(spread, 1, 1)

For each message, the two steps of Alice, and the two steps that Bob looks for.

- alice(0, keep, keep)
- alice(1, flip, keep)
- alice(2, keep, spread)
- alice(3, flip, spread)

- bob(0, spread, flip)
- bob(1, spread, keep)
- bob(2, keep, flip)
- bob(3, keep, keep)

## Rules

### encodes(?message, ?in, ?out) if

- alice(?message, ?first, ?second)
- makes(?first, ?in, ?between)
- makes(?second, ?between, ?out)

### decodes(?message, ?in, ?out) if

- bob(?message, ?first, ?second)
- makes(?first, ?in, ?between)
- makes(?second, ?between, ?out)

One way for a message to arrive: the pair, what Alice makes of her half, and what Bob reads.

### way(?sent, ?read, (?hers, ?his, ?changed)) if

- pair(?hers, ?his)
- encodes(?sent, ?hers, ?changed)
- decodes(?read, ?changed, ?his)

### ways(?sent, ?read, ?number) if

- alice(?sent, ?a, ?b)
- bob(?read, ?c, ?d)
- ?number = count(way(?sent, ?read, ?way))

An even number of ways cancels.

### reads(?sent, ?read) if

- ways(?sent, ?read, ?number)
- mod(?number, 2) = 1

## Questions

- reads(?sent, ?read)
- ways(0, ?read, ?number)

## Checks

Bob reads exactly what Alice sent, and nothing else.

### reads(?sent, ?read) only if

- ?sent = ?read
- count(reads(?sent, ?any)) = 1

Every message arrives.

### alice(?message, ?a, ?b) only if

- reads(?message, ?message)

## Expectations

- [x] reads(0, 0)
- [x] reads(1, 1)
- [x] reads(2, 2)
- [x] reads(3, 3)
- [ ] reads(0, 3)
