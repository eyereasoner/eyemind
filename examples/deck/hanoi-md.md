# Tower of Hanoi in Logic Markdown

*Move a tower of three disks in seven moves, never a larger disk on a smaller one.*

[hanoi-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/hanoi-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/hanoi-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/hanoi-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/hanoi-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=hanoi-md)

## The question

Three disks sit on the left peg, the largest at the bottom. Which moves
carry them to the right peg, one disk at a time, never putting a larger
disk on a smaller one, with the center peg as a spare?

## Intuitive answer

Seven moves. To move the big disk you must first get the two smaller ones out of the way. That is the same puzzle with
two disks. Then move the big one, and put the two back on top, which is the same puzzle again. So every size of the
puzzle is solved with the one that is one disk smaller.

## Historical background

Édouard Lucas brought out the Tower of Hanoi in 1883, attributing it on
the box to N. Claus (de Siam), a pseudonym of Lucas (d'Amiens). David
Singmaster's historical tour reproduces that box cover and notes that the
first article on the puzzle, by G. de Longchamps in the same year, showed
that n disks take 2^n − 1 moves. The program's recursion is that argument:
three disks take two moves of two disks around one move of the largest,
seven moves in all.
[David Singmaster, An historical tour of binary and tours](https://library.slmath.org/books/Book70/files/1007.pdf)

## What we tell eyemind

The list of moves for a tower consists of three parts, and the rule head says so: the first list, one move, and the last list. The
number of disks is the counter.

```markdown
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
```

## What eyemind concludes

```text
### solution(?moves)

- solution(((left, right), (left, center), (right, center), (left, right), (center, left), (center, right), (left, right)))

### number(?number)

- number(7)
```

Seven moves do it. Each pair says from which peg a disk goes to which.

## What the proof establishes

The verdict is **checked**. The checker puts the lists together again and counts them. That fewer moves are impossible is not on this page.

## Try it

```sh
node bin/eyemind.js examples/hanoi-md.md
node bin/eyemind.js --prove-and-check --to md examples/hanoi-md.md
```

Change `disks(3)` to `disks(4)` and remove the expectations. The list then has 15 moves.
