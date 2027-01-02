<!-- A monkey, a box and a bunch of bananas that hangs too high. Shows planning with a counter: a state is a list, and each move makes
     a new state. -->

# How does the monkey get the bananas?

The bananas hang at place 1. The monkey is at place 2, and the box is at place 3. **Not one move is enough.**

## Facts

- bananas(1)

- place(1)
- place(2)
- place(3)

- most(5)

## Rules

A state says where the monkey is, where the box is, whether the monkey stands on the floor or on the box, and what it holds.

### plan(0, (2, 3, floor, nothing), ()) if

- most(?most)

Walk to another place.

### plan(?next, (?to, ?box, floor, ?holds), (...?moves, (walk, ?to))) if

- plan(?n, (?at, ?box, floor, ?holds), ?moves)
- place(?to)
- ?to != ?at
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

Push the box: both move.

### plan(?next, (?to, ?to, floor, ?holds), (...?moves, (push, ?to))) if

- plan(?n, (?at, ?at, floor, ?holds), ?moves)
- place(?to)
- ?to != ?at
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

Climb on the box, or off it.

### plan(?next, (?at, ?at, box, ?holds), (...?moves, "climb on")) if

- plan(?n, (?at, ?at, floor, ?holds), ?moves)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

### plan(?next, (?at, ?at, floor, ?holds), (...?moves, "climb off")) if

- plan(?n, (?at, ?at, box, ?holds), ?moves)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

Grab: on the box, right under the bananas.

### plan(?next, (?at, ?at, box, bananas), (...?moves, grab)) if

- plan(?n, (?at, ?at, box, nothing), ?moves)
- bananas(?at)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

### success(?moves) if

- plan(?n, (?monkey, ?box, ?height, bananas), ?moves)

## Questions

- success(?moves)

## Checks

Whoever holds the bananas pushed the box to place 1, climbed on it and grabbed.

### success(?moves) only if

- (push, 1) in ?moves
- "climb on" in ?moves
- grab in ?moves
- length(?moves) >= 4

## Expectations

- [x] success(((walk, 3), (push, 1), "climb on", grab))
- [x] success(((walk, 3), (push, 1), "climb on", grab, "climb off"))
- [x] success(((walk, 3), (push, 2), (push, 1), "climb on", grab))
- [x] success(((walk, 1), (walk, 3), (push, 1), "climb on", grab))
- [ ] success(((walk, 1), grab))
- [ ] success(((walk, 2), (walk, 3), (push, 1), "climb on", grab))
- [ ] success(((walk, 3), (push, 1), (push, 1), "climb on", grab))
