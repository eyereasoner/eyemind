# Five pigeons and four holes in Logic Markdown

*Adding up unknown amounts proves that five pigeons crowd four holes, without trying the arrangements.*

[pigeonhole-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/pigeonhole-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pigeonhole-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pigeonhole-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pigeonhole-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pigeonhole-md)

## The question

Five pigeons come home to a loft with four holes, and we do not see who goes
where. Is some hole crowded? You know the answer at once. How does a program
prove it without trying every arrangement?

## Intuitive answer

By counting, as you do. Five pigeons need five places and there are only four, so two of them have to share. You see that without
placing a single pigeon.

A program that tries every arrangement has 4 × 4 × 4 × 4 × 4 = 1024 of them to go through, and with more pigeons it soon never
ends. This page lets eyemind count as you do. Suppose no hole is crowded. Then the four holes together hold at most four pigeons, and yet
five came home. That cannot be, so some hole is crowded, and nobody had to ask who sleeps where.

## Historical background

The idea appears in a book by Jean Leurechon in 1622. It is often named after
Dirichlet, who [used it in 1834](https://en.wikipedia.org/wiki/Pigeonhole_principle) and called it the *Schubfachprinzip*, the
principle of the drawers.

What is obvious to us was hard for programs. In 1985 [Armin Haken](https://lclem.github.io/bibliographer/articles/10.1016/0304-3975(85)90144-6) proved that
resolution, a standard method for reasoning with "or", has no short proofs
of it: their length grows exponentially with the number of pigeons. Proofs that may add up inequalities can stay short, as
[Buss and Turán](https://www.karlin.mff.cuni.cz/~krajicek/bussturan.pdf) recall, citing W. Cook, Coullard and Turán. This example counts in that way.

## What we tell eyemind

A share says how much of a pigeon is in a hole. No fact gives the shares, so
they are unknown amounts. The rules say only that none is negative, that the
shares of one pigeon make one whole pigeon, and that the shares in one hole
make at most one, or else the loft is crowded.

```markdown
<!-- Five pigeons need a whole place each and four holes offer one each. Adding
     up the unknown shares shows that some hole is crowded. -->

# Five pigeons and four holes

Every pigeon sleeps in one of the holes, or divides its night over several.
Nobody tells us who sleeps where. Is some hole crowded?

## Facts

- pigeon(Ada)
- pigeon(Bas)
- pigeon(Cleo)
- pigeon(Dirk)
- pigeon(Eva)

- hole(north)
- hole(east)
- hole(south)
- hole(west)

## Rules

A share says how much of a pigeon is in a hole. No fact gives it.

### share(?pigeon, ?hole) >= 0 if

- pigeon(?pigeon)
- hole(?hole)

All of the pigeon is somewhere.

### share(?pigeon, north) + share(?pigeon, east) + share(?pigeon, south) + share(?pigeon, west) = 1 if

- pigeon(?pigeon)

A hole holds one pigeon at most, or the loft is crowded.

### share(Ada, ?hole) + share(Bas, ?hole) + share(Cleo, ?hole) + share(Dirk, ?hole) + share(Eva, ?hole) <= 1 or crowded(loft) if

- hole(?hole)

## Questions

- certain crowded(?place)

## Checks

Count instead of adding up shares. More pigeons than holes means a crowd.

### certain crowded(?place) only if

- count(pigeon(?pigeon)) > count(hole(?hole))

## Expectations

- [x] certain crowded(loft)
```

## What eyemind concludes

```text
### certain crowded(?place)

- certain crowded(loft)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] certain crowded(?place): holds for 1 answer, shares only pigeon and hole
```

## What the proof establishes

Suppose the loft is not crowded. Then every hole holds at most one pigeon, so
the four holes together hold at most four. Yet the shares of the five
pigeons add up to five. No amounts fit, whatever the arrangement.

The proof says a little more than the riddle asks. A pigeon may even divide
its night over several holes, and the loft is still crowded.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/pigeonhole-md.md
node bin/eyemind.js --explain examples/pigeonhole-md.md
node bin/eyemind.js --prove-and-check --to md examples/pigeonhole-md.md
```

Send Eva away: delete the fact about Eva and ` + share(Eva, ?hole)` in the last
rule. Ask `open crowded(?place)` as well, and delete the section with the
expectation. The answer now gives each of the four pigeons a hole of its own.
