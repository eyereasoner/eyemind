<!-- A grandparent is a chain of two parent steps, written down as a list of words. Shows two rules that walk along any such chain,
     after the property chains of OWL 2 (W3C). -->

# Can one definition make a new word?

"Grandparent" means: a parent, and then a parent again. We write that down **once**, as a list.

## Facts

- link(Alice, parent, Bob)
- link(Bob, parent, Carol)
- link(Carol, parent, Dave)

The new words, each with its chain of steps.

- chain(grandparent, (parent, parent))
- chain(great-grandparent, (parent, parent, parent))

## Rules

Each step takes one word off the chain.

### walk(?word, ?from, ?to, ?rest) if

- chain(?word, (?step, ...?rest))
- link(?from, ?step, ?to)

### walk(?word, ?from, ?to, ?rest) if

- walk(?word, ?from, ?between, (?step, ...?rest))
- link(?between, ?step, ?to)

The chain is used up.

### relation(?from, ?word, ?to) if

- walk(?word, ?from, ?to, ())

## Questions

- relation(?from, ?word, ?to)

## Checks

Walk the two steps by hand.

### relation(?from, grandparent, ?to) only if

- link(?from, parent, ?between)
- link(?between, parent, ?to)

### relation(?from, great-grandparent, ?to) only if

- link(?from, parent, ?child)
- relation(?child, grandparent, ?to)

## Expectations

- [x] relation(Alice, grandparent, Carol)
- [x] relation(Bob, grandparent, Dave)
- [ ] relation(Alice, grandparent, Dave)
- [x] relation(Alice, great-grandparent, Dave)
