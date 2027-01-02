# The wolf, the goat and the cabbage in Logic Markdown

*Seven crossings bring everybody safely over, in two ways.*

[river-crossing-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-md)

## The question

A farmer must take a wolf, a goat and a cabbage across a river in a boat that holds the farmer and one thing. Left alone, the wolf eats the goat and the goat eats the cabbage.
Which plans bring everyone to the left bank within seven crossings?

## Intuitive answer

There are two, of seven crossings each. The goat is the trouble, because it can stay with neither the wolf nor the
cabbage. So it goes first. The trick is to bring it *back* once, when the next one arrives. Whether that is the wolf
or the cabbage makes no difference, and hence two plans.

## Historical background

The wolf, goat and cabbage appear in problem 18 of the medieval collection
traditionally attributed to Alcuin. Later versions change the ferryman or the
banks but keep the constraint on what can be left together. Here the old
puzzle supplies a small planning problem with two shortest crossing sequences.
[Propositiones ad acuendos iuvenes, problem 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## What we tell eyemind

Four rules make the next state, one for each thing in the boat. Two more keep only the states where nobody gets eaten.

```markdown
<!-- The old puzzle of a farmer with a small boat. Shows a state as a list, plans that grow with each crossing, and a counter that stops
     them. After problem 18 in the collection of Alcuin. -->

# How does everybody get across?

The boat takes the farmer and **one thing**. Alone, the wolf eats the goat, and the goat eats the cabbage.

## Facts

- opposite(left, right)
- opposite(right, left)

- most(7)

## Rules

A state has four banks: of the farmer, the wolf, the goat and the cabbage. All start on the right.

### plan(0, (right, right, right, right), ()) if

- most(?most)

### next(?m, (?to, ?wolf, ?goat, ?cabbage), (...?plan, nothing)) if

- plan(?n, (?from, ?wolf, ?goat, ?cabbage), ?plan)
- opposite(?from, ?to)
- most(?most)
- ?m = ?n + 1
- ?m <= ?most

### next(?m, (?to, ?to, ?goat, ?cabbage), (...?plan, wolf)) if

- plan(?n, (?from, ?from, ?goat, ?cabbage), ?plan)
- opposite(?from, ?to)
- most(?most)
- ?m = ?n + 1
- ?m <= ?most

### next(?m, (?to, ?wolf, ?to, ?cabbage), (...?plan, goat)) if

- plan(?n, (?from, ?wolf, ?from, ?cabbage), ?plan)
- opposite(?from, ?to)
- most(?most)
- ?m = ?n + 1
- ?m <= ?most

### next(?m, (?to, ?wolf, ?goat, ?to), (...?plan, cabbage)) if

- plan(?n, (?from, ?wolf, ?goat, ?from), ?plan)
- opposite(?from, ?to)
- most(?most)
- ?m = ?n + 1
- ?m <= ?most

It is safe when the farmer is with the goat, or when the goat is alone.

### plan(?n, (?farmer, ?wolf, ?farmer, ?cabbage), ?plan) if

- next(?n, (?farmer, ?wolf, ?farmer, ?cabbage), ?plan)

### plan(?n, (?farmer, ?wolf, ?goat, ?cabbage), ?plan) if

- next(?n, (?farmer, ?wolf, ?goat, ?cabbage), ?plan)
- ?farmer != ?goat
- ?wolf != ?goat
- ?cabbage != ?goat

### across(?plan) if

- plan(?n, (left, left, left, left), ?plan)

## Questions

- across(?plan)

## Checks

### across(?plan) only if

- length(?plan) = 7
- goat in ?plan
- wolf in ?plan
- cabbage in ?plan

Nobody is ever eaten.

### plan(?n, (?farmer, ?wolf, ?goat, ?cabbage), ?plan) only if

- length(?plan) = ?n
- (?farmer, ?wolf, ?goat, ?cabbage) not in ((left, right, right, left), (left, right, right, right), (left, left, right, right), (right, left, left, right), (right, left, left, left), (right, right, left, left))

## Expectations

- [x] across((goat, nothing, wolf, goat, cabbage, nothing, goat))
- [x] across((goat, nothing, cabbage, goat, wolf, nothing, goat))
```

## What eyemind concludes

```text
### across(?plan)

- across((goat, nothing, cabbage, goat, wolf, nothing, goat))
- across((goat, nothing, wolf, goat, cabbage, nothing, goat))
```

There are two plans of seven crossings. The goat crosses three times, and the wolf and the cabbage once.

## What the proof establishes

The verdict is **checked**. The checker follows all plans, so there is no other one with seven crossings or fewer.

## Try it

```sh
node bin/eyemind.js examples/river-crossing-md.md
node bin/eyemind.js --prove-and-check --to md examples/river-crossing-md.md
```

Change `most(7)` to `most(6)` and remove the expectations. There is no plan with six crossings.
