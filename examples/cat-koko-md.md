<!-- Koko is an animal. One rule speaks of some cat and another one of some British Shorthair. Shows that each rule with `some` has an unnamed
     thing of its own. -->

# Is the cat the British Shorthair?

"There is a cat." "There is a British Shorthair." It **may** be one animal. But nobody says so.

## Facts

- animal(Koko)

## Rules

### cat(?cat) if

- animal(Koko)
- some ?cat

### shorthair(?cat) if

- animal(Koko)
- some ?cat

### apart(yes) if

- cat(?x)
- shorthair(?y)
- ?x != ?y

### same(yes) if

- cat(?x)
- shorthair(?x)

## Questions

- cat(?cat)
- shorthair(?cat)
- apart(yes)
- same(yes)

## Checks

### apart(?yes) only if

- count(cat(?x)) = 1
- count(shorthair(?y)) = 1
- count(same(?any)) = 0

## Expectations

- [x] apart(yes)
- [ ] same(yes)
