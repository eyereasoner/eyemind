<!-- Everyone in this small world has a mother, but we know nobody's name. Shows `some` for a person that must exist, and later rules
     that use the same unnamed person. -->

# Who is Ann's mother?

We do not know. But we do know that **there is one**, and that is enough to reason with.

## Facts

- person(Ann)
- person(Bob)

## Rules

### mother(?child, ?mother) if

- person(?child)
- some ?mother

Later rules can speak about her.

### woman(?mother) if

- mother(?child, ?mother)

### child(?mother, ?child) if

- mother(?child, ?mother)

### women(?number) if

- ?number = count(woman(?mother))

## Questions

- mother(?child, ?mother)
- woman(?mother)
- child(?mother, ?child)
- women(?number)

## Checks

Go to the mother and back, and you are where you began.

### mother(?child, ?mother) only if

- child(?mother, ?child)
- woman(?mother)
- count(child(?mother, ?any)) = 1

## Expectations

- [x] women(2)
