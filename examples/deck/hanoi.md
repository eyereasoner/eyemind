# Tower of Hanoi

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/hanoi.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/hanoi.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/hanoi.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/hanoi.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=hanoi)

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

The puzzle is a logical relation, `moves(N, From, To, Spare, Moves)`, with
no RDF data. One disk moves directly. For more disks, a backward rule moves
the smaller ones onto the spare peg, moves the largest disk, then moves the
smaller ones on top of it, and `append` joins the two move lists around
the middle move. The lists are `list` terms, and a `tail` gives the rest
of a list after its first item, as `[X, ...Xs]` does in Logic Script. The
query asks for the moves of three disks.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/hanoi)

## What eyemind concludes

The seven moves are those of the Logic Script example, in the same order.

```js
moves(3, 'left', 'right', 'center', [move('left', 'right'), move('left', 'center'), move('right', 'center'), move('left', 'right'), move('center', 'left'), move('center', 'right'), move('left', 'right')])
```

## What the proof establishes

The proof records the search for the move list, from the two-disk calls
down to the one-disk fact and the cells that `append` builds. The checker
answers the query again from the program and reports `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/hanoi.jsonld
node bin/eyemind.js --proof examples/hanoi.jsonld
node bin/eyemind.js --check-proof examples/proof/hanoi.jsonld examples/hanoi.jsonld
```
