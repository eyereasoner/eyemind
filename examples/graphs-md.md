<!-- Alice is the parent of Bob and Carol, and Bob is blocked. Shows `not` for what is absent and `list` for
     all that is there. -->

# Who is allowed to come?

Alice has two children. One of them is blocked.

## Facts

- parent(Alice, Bob)
- parent(Alice, Carol)

- blocked(Bob)

## Rules

### child(?child, ?parent) if

- parent(?parent, ?child)

### allowed(?child) if

- child(?child, Alice)
- not blocked(?child)

### someone(?parent) if

- parent(?parent, ?child)

### children(?parent, ?list) if

- someone(?parent)
- ?list = list(?child for child(?child, ?parent))

## Questions

- child(?child, ?parent)
- allowed(?child)
- children(?parent, ?list)

## Checks

### allowed(?child) only if

- parent(?parent, ?child)
- not blocked(?child)

The list has every child, and nobody else.

### children(?parent, ?list) only if

- length(?list) = count(parent(?parent, ?child))

## Expectations

- [x] allowed(Carol)
- [ ] allowed(Bob)
- [x] children(Alice, (Bob, Carol))
