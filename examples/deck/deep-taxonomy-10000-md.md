# Deep taxonomy 10000 in Logic Markdown

*Climb one staircase of a hundred steps, and use it a hundred times.*

[deep-taxonomy-10000-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/deep-taxonomy-10000-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/deep-taxonomy-10000-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deep-taxonomy-10000-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/deep-taxonomy-10000-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=deep-taxonomy-10000-md)

## The question

A *taxonomy* is a tree of categories: a robin is a bird, a bird is an animal,
and so on. Here the tree is ten thousand levels deep, and every level works the same: whoever is in one category is in the next one too.

We know one thing: an individual, `ind`, is at level 0.

**Is `ind` at level 10,000 as well, and can you show it without taking every step one by one?**

## Intuitive answer

Yes. Think of a tower in which every floor has the same staircase. Climb one of them, and you know that you can climb them
all. So a hundred steps and a hundred floors are enough. Any side branches lead nowhere, and the page leaves them out.

## Historical background

In 1969 Allan Collins and M. Ross Quillian measured how long people take to
decide whether a sentence is true. Their model stored "is yellow" with the
canary, "has wings" with the bird and "can move" with the animal, so some
answers need more steps up the hierarchy. This page is that question for
a machine: ten thousand levels up, in two hundred steps.
[Allan M. Collins](https://en.wikipedia.org/wiki/Allan_M._Collins) · [Semantic memory](https://en.wikipedia.org/wiki/Semantic_memory)

## What we tell eyemind

The rule `rise` does not say where you begin, because it does not matter. That is why the same staircase fits everywhere.

```markdown
<!-- A ladder of ten thousand categories that all work in the same way. Shows how one result that holds everywhere, a staircase of a hundred
     steps, is used again and again. -->

# Must you take all ten thousand steps?

Every level works the same. So climb a hundred steps once, and call that **a staircase**. Then a hundred staircases are enough.

## Facts

- start(ind)
- top(10000)
- staircase(100)

## Rules

From any level you can rise so many levels. One step is always possible, and after some steps there is one more.

### rise(0) if

- staircase(?size)

### rise(?next) if

- rise(?n)
- staircase(?size)
- ?next = ?n + 1
- ?next <= ?size

Now go up staircase by staircase.

### floor_at(0, ?thing, 0) if

- start(?thing)

### floor_at(?next, ?thing, ?higher) if

- floor_at(?n, ?thing, ?level)
- staircase(?size)
- rise(?size)
- top(?top)
- ?next = ?n + 1
- ?next <= 1000
- ?higher = ?level + ?size
- ?higher <= ?top

From a floor you reach every level of the next staircase.

### at_level(?thing, ?level) if

- asked(?level)
- floor_at(?n, ?thing, ?floor)
- rise(?steps)
- ?level = ?floor + ?steps

### asked(?top) if

- top(?top)

### asked(1234) if

- top(?top)

### at_top(?thing) if

- top(?top)
- at_level(?thing, ?top)

## Questions

- at_top(?thing)
- at_level(?thing, ?level)

## Checks

The staircases together are as high as the ladder.

### at_top(?thing) only if

- start(?thing)
- top(?top)
- staircase(?size)
- count(floor_at(?n, ?thing, ?level)) * ?size = ?top + ?size

## Expectations

- [x] at_top(ind)
- [x] at_level(ind, 1234)
- [x] at_level(ind, 10000)
- [ ] floor_at(1, ind, 50)
- [ ] at_level(ind, 5)
```

## What eyemind concludes

```text
### at\_top(?thing)

- at\_top(ind)

### at\_level(?thing, ?level)

- at\_level(ind, 1234)
- at\_level(ind, 10000)
```

Yes, `ind` is at level 10,000, and at level 1,234 on the way. It took 200 steps of reasoning instead of 10,000.

## What the proof establishes

The verdict is **checked**. The proof has one staircase and a hundred floors. It is a proof about these rules, in which all levels work the same.

## Try it

```sh
node bin/eyemind.js examples/deep-taxonomy-10000-md.md
node bin/eyemind.js --prove-and-check --to md examples/deep-taxonomy-10000-md.md
```

Change `staircase(100)` to `staircase(50)` and remove the expectations. Then there are 50 steps and 200 floors. The answer stays the same.
