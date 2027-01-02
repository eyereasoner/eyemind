<!-- The Towers of Hanoi: move a stack of disks from the left peg to the right, one at a
     time, and never put a larger disk on a smaller one. Shows recursion that counts
     the disks, and `...` in a rule head to put two lists of moves together. -->

# How do you move the tower?

Three disks lie on the left peg, the largest at the bottom. Bring them to the right.
Take **one disk at a time**, and never put a larger disk on a smaller one.

## Facts

- peg(left)
- peg(center)
- peg(right)

- disks(3)

## Rules

### pegs(?from, ?to, ?spare) if

- peg(?from)
- peg(?to)
- peg(?spare)
- ?from != ?to
- ?from != ?spare
- ?to != ?spare

One disk takes one move.

### moves(1, ?from, ?to, ?spare, ((?from, ?to))) if

- pegs(?from, ?to, ?spare)

With one disk more, first bring the smaller ones to the spare peg. Then move the largest, and bring the smaller ones on top of it.

### moves(?more, ?from, ?to, ?spare, (...?first, (?from, ?to), ...?last)) if

- moves(?n, ?from, ?spare, ?to, ?first)
- moves(?n, ?spare, ?to, ?from, ?last)
- disks(?all)
- ?more = ?n + 1
- ?more <= ?all

### solution(?moves) if

- disks(?all)
- moves(?all, left, right, center, ?moves)

### number(?number) if

- solution(?moves)
- ?number = length(?moves)

## Questions

- solution(?moves)
- number(?number)

## Checks

Each extra disk doubles the moves and adds one.

### moves(?n, ?from, ?to, ?spare, ?moves) only if

- pegs(?from, ?to, ?spare)
- length(?moves) = 2 ^ ?n - 1

The first move leaves the first peg, and nobody moves a disk to where it is.

### solution(?moves) only if

- disks(?all)
- length(?moves) = 2 ^ ?all - 1
- (left, left) not in ?moves
- (left, right) in ?moves

## Expectations

- [x] number(7)
- [x] solution(((left, right), (left, center), (right, center), (left, right), (center, left), (center, right), (left, right)))
