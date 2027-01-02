# Wolf, goat and cabbage in Logic Markdown

*A list of four banks describes each moment, and the shortest plans take seven crossings.*

[wolf-goat-cabbage-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/wolf-goat-cabbage-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/wolf-goat-cabbage-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/wolf-goat-cabbage-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/wolf-goat-cabbage-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=wolf-goat-cabbage-md)

## The question

A farmer must ferry a wolf, a goat and a cabbage across a river in a boat
that holds him and one passenger. Left alone, the wolf eats the goat and
the goat eats the cabbage. What is the fewest number of crossings, and
which plans achieve it?

## Intuitive answer

Seven crossings, and there are two such plans. The goat is the trouble, because it can stay with neither the wolf nor
the cabbage. So it goes first. The trick is to bring it *back* once, when the next passenger arrives. Whether that is
the wolf or the cabbage makes no difference, and hence two plans. eyemind also looks at every shorter plan and finds
none that works.

## Historical background

The puzzle is problem 18 of the *Propositiones ad acuendos iuvenes*, the
medieval collection of problems traditionally attributed to Alcuin of
York: "Homo quidam debebat ultra fluvium transferre lupum, capram, et
fasciculum cauli", a man had to carry a wolf, a goat and a bundle of
cabbage across a river. The small boat and the two dangerous pairs are
already there. The program turns the puzzle into a search through safe
crossings, and adds what the old solution only shows by example: that no
shorter plan exists.
[Propositiones ad acuendos iuvenes, problem 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## What we tell eyemind

A moment is a list of four banks. The rule `cross` says which moments follow each other, `safe` which ones are allowed, and `plan` strings them
together without coming back to one.

```markdown
<!-- A farmer ferries a wolf, a goat and a cabbage across a river, one at a time. Left alone, the
     wolf eats the goat and the goat eats the cabbage. Shows a search with lists, `not in` to avoid
     coming back to the same moment, and `min` for the shortest plan. -->

# How do they all cross the river?

The boat holds the farmer and **one** passenger. Never leave the wolf with the goat, or the goat with the cabbage.

## Facts

The boat goes to the other bank, from west to east or back.

- other(west, east)
- other(east, west)

- bank(west)
- bank(east)

With eight crossings there is nothing left to find: that is more than enough.

- most(8)

## Rules

A moment says where the farmer, the wolf, the goat and the cabbage are. It is safe when the goat is with the farmer.

### safe((?farmer, ?wolf, ?farmer, ?cabbage)) if

- bank(?farmer)
- bank(?wolf)
- bank(?cabbage)

It is also safe when the wolf and the cabbage are both with the farmer.

### safe((?farmer, ?farmer, ?goat, ?farmer)) if

- bank(?farmer)
- bank(?goat)

The farmer crosses alone, or with one of the three.

### cross((?a, ?w, ?g, ?c), (?b, ?w, ?g, ?c), nothing) if

- other(?a, ?b)
- bank(?w)
- bank(?g)
- bank(?c)

### cross((?a, ?a, ?g, ?c), (?b, ?b, ?g, ?c), wolf) if

- other(?a, ?b)
- bank(?g)
- bank(?c)

### cross((?a, ?w, ?a, ?c), (?b, ?w, ?b, ?c), goat) if

- other(?a, ?b)
- bank(?w)
- bank(?c)

### cross((?a, ?w, ?g, ?a), (?b, ?w, ?g, ?b), cabbage) if

- other(?a, ?b)
- bank(?w)
- bank(?g)

### plan(0, (west, west, west, west), ((west, west, west, west)), ()) if

- most(?most)

### plan(?next, ?to, (...?seen, ?to), (...?taken, ?passenger)) if

- plan(?n, ?from, ?seen, ?taken)
- cross(?from, ?to, ?passenger)
- safe(?to)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?to not in ?seen

### solution(?crossings, ?passengers) if

- plan(?crossings, (east, east, east, east), ?seen, ?passengers)
- ?crossings = min(?n for plan(?n, (east, east, east, east), ?any, ?others))

## Questions

- solution(?crossings, ?passengers)

## Checks

The boat ends on the other side, and everybody was in it.

### solution(?crossings, ?passengers) only if

- most(?most)
- mod(?crossings, 2) = 1
- length(?passengers) = ?crossings
- wolf in ?passengers
- cabbage in ?passengers
- goat in ?passengers

## Expectations

- [x] solution(7, (goat, nothing, wolf, goat, cabbage, nothing, goat))
- [x] solution(7, (goat, nothing, cabbage, goat, wolf, nothing, goat))
```

## What eyemind concludes

```text
### solution(?crossings, ?passengers)

- solution(7, (goat, nothing, cabbage, goat, wolf, nothing, goat))
- solution(7, (goat, nothing, wolf, goat, cabbage, nothing, goat))
```

Both plans take seven crossings. The goat goes first, comes back in the middle and goes last.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of plans up to eight crossings is complete, so none is shorter than seven. Plans that come back to an earlier moment are left
out, and they are never the shortest.

## Try it

```sh
node bin/eyemind.js examples/wolf-goat-cabbage-md.md
node bin/eyemind.js --prove-and-check --to md examples/wolf-goat-cabbage-md.md
```

Give the farmer a goat that does not eat cabbage: add a rule `safe((?farmer, ?farmer, ?goat, ?cabbage))` with `bank` for its three variables, and remove the
expectations. Shorter plans appear.
