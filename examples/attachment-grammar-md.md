<!-- A grammar reads a sentence as a list of words. Shows two rules that both fit the same words, so that one sentence gets two
     meanings, each written as a list. -->

# Who has the binoculars?

`The ranger spots the child with the binoculars.` Did the ranger look through them, or was the child **carrying** them?

## Facts

- said(ambiguous, (the, ranger, spots, the, child, with, the, binoculars))
- said(plain, (the, ranger, spots, the, child))
- said(incomplete, (the, ranger, spots, the, child, with, the))

- person(ranger)
- person(child)
- thing(binoculars)

## Rules

Who sees whom, and the words after that.

### start(?name, ?who, ?whom, ?rest) if

- said(?name, (the, ?who, spots, the, ?whom, ...?rest))
- person(?who)
- person(?whom)

### means(?name, (scene, ?who, (spots, ?whom))) if

- start(?name, ?who, ?whom, ())

The ranger uses it.

### means(?name, (scene, ?who, (using, ?what, (spots, ?whom)))) if

- start(?name, ?who, ?whom, (with, the, ?what))
- thing(?what)

The child has it.

### means(?name, (scene, ?who, (spots, (?whom, with, ?what)))) if

- start(?name, ?who, ?whom, (with, the, ?what))
- thing(?what)

### clear(?name) if

- said(?name, ?words)
- count(means(?name, ?meaning)) = 1

## Questions

- means(?name, ?meaning)
- clear(?name)

## Checks

Every sentence here is about a ranger who spots a child.

### means(?name, (scene, ?who, ?action)) only if

- said(?name, (the, ?who, spots, ...?words))
- ?who = ranger
- child in ?words

### clear(?name) only if

- said(?name, ?words)
- with not in ?words

## Expectations

- [x] means(ambiguous, (scene, ranger, (using, binoculars, (spots, child))))
- [x] means(ambiguous, (scene, ranger, (spots, (child, with, binoculars))))
- [x] means(plain, (scene, ranger, (spots, child)))
- [x] clear(plain)
- [ ] clear(ambiguous)
- [ ] clear(incomplete)
