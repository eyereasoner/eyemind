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
