# Reading a nested collection in Logic Markdown

*Open a list, find a list inside, and take out what is there.*

[collection-nesting-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/collection-nesting-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/collection-nesting-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/collection-nesting-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/collection-nesting-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=collection-nesting-md)

## The question

What can a rule recover from a list with a number, a thing without a name,
and another list?

## Intuitive answer

Everything in it: the 1, the property of the thing without a name, and the 2 inside the inner list. A list is like a
train. Look into the first carriage, or walk on to the next. When you find another train inside a carriage, you do the
same there.

## Historical background

John McCarthy began developing Lisp at MIT in 1958. Its lists are built from
pairs, a first item and the rest, and an item can be a list itself. The
pattern `(?first, ...?rest)` on this page still takes a list apart that way:
the first item, and the list that remains.
[Lisp](https://en.wikipedia.org/wiki/Lisp_(programming_language))

## What we tell eyemind

A pattern such as `(?one, ?item, ...?rest)` names the places of a list, and `...?rest` is everything behind them. A pattern can have a pattern inside, and that opens the inner list.

```markdown
<!-- A list with three items: a number, a thing without a name that has a property, and a list. Shows patterns for lists inside lists, and a
     walk along all items. -->

# What is in the last carriage?

A list is like a train. Look into the first carriage, and **walk on to the next**.

## Facts

- train((1, [something](#something), (2)))

The thing without a name has a color.

- color([something](#something), red)

## Rules

### first(?item) if

- train((?item, ...?rest))

### second(?item, ?color) if

- train((?one, ?item, ...?rest))
- color(?item, ?color)

The third item is a list, so look into its first place.

### inner(?item) if

- train((?one, ?two, (?item, ...?more), ...?rest))

Or walk through the train, from carriage to carriage.

### walk(?rest) if

- train(?rest)

### walk(?rest) if

- walk((?item, ...?rest))

### carriage(?item) if

- walk((?item, ...?rest))

## Questions

- first(?item)
- second(?item, ?color)
- inner(?item)
- carriage(?item)

## Checks

Every carriage is in the train, and none is left out.

### carriage(?item) only if

- train(?train)
- ?item in ?train
- count(carriage(?any)) = length(?train)

### second(?item, ?color) only if

- carriage(?item)
- count(first(?item)) = 0
- color(?item, ?color)

### inner(?item) only if

- count(carriage(?item)) = 0
- carriage((?item))

## Expectations

- [x] first(1)
- [x] second([something](#something), red)
- [x] inner(2)
- [x] carriage((2))
- [ ] carriage(2)
```

## What eyemind concludes

```text
### first(?item)

- first(1)

### second(?item, ?color)

- second([something], red)

### inner(?item)

- inner(2)

### carriage(?item)

- carriage(1)
- carriage([something])
- carriage((2))
```

The first item is 1, the thing in the middle is red, and inside the last carriage is a 2. The train has three carriages, and the last one is itself a list.

## What the proof establishes

The verdict is **checked**. The checker lays each pattern on the list, and walks along the train once more.

## Try it

```sh
node bin/eyemind.js examples/collection-nesting-md.md
node bin/eyemind.js --prove-and-check --to md examples/collection-nesting-md.md
```

Add a fourth carriage: make it `(1, [something](#something), (2), 7)`. There is one more carriage, and the other answers stay.
