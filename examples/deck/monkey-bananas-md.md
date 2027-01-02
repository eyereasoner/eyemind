# The monkey and bananas in Logic Markdown

*Walk, push, climb, grab: every way to the bananas in at most five moves.*

[monkey-bananas-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/monkey-bananas-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/monkey-bananas-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/monkey-bananas-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/monkey-bananas-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=monkey-bananas-md)

## The question

Bananas hang at loc1, a monkey stands at loc2 and a box sits at loc3. The
monkey can walk, push the box, climb on or off it, and grab the bananas
when standing on the box beneath them. Which plans of at most five moves
get it the bananas?

## Intuitive answer

There are four. The shortest is the one you would think of: walk to the box, push it under the bananas, climb on it
and grab. The others do the same with one useless move added, such as a detour. eyemind tries plans of one move, of
two, and so on up to five, and keeps those that end with the bananas.

## Historical background

McCarthy and Hayes used the monkey and bananas in their 1969 paper on
reasoning about actions. They wrote the strategy as a sequence of actions,
"move the box under the bananas", "climb onto the box" and "reach for the
bananas", and a condition such as "The box is under the bananas" as a
property of a situation. The example keeps that view: a state records the
places of bananas, monkey and box, and a plan is a list of actions between
states.
[McCarthy and Hayes, Some Philosophical Problems from the Standpoint of Artificial Intelligence](https://www-formal.stanford.edu/jmc/mcchay69.pdf)

## What we tell eyemind

Each rule is one kind of move. It says when the move is possible, and how things are afterwards. The counter stops at five.

```markdown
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
```

## What eyemind concludes

```text
### success(?moves)

- success(((walk, 1), (walk, 3), (push, 1), climb on, grab))
- success(((walk, 3), (push, 1), climb on, grab))
- success(((walk, 3), (push, 1), climb on, grab, climb off))
- success(((walk, 3), (push, 2), (push, 1), climb on, grab))
```

There are four plans. One has four moves. The others have one more, which does not help.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of plans is complete, so there is no shorter one.

## Try it

```sh
node bin/eyemind.js examples/monkey-bananas-md.md
node bin/eyemind.js --prove-and-check --to md examples/monkey-bananas-md.md
```

Change `most(5)` to `most(3)` and remove the expectations. No plan is left: three moves are not enough.
