<!-- A small family tree: who is whose parent, and who is female. Shows three rules for one
     relation where another language would write "or", and "all" and "none" through helper
     relations and `not`. -->

# Who is who in the family?

Ada and Ben are Carl's parents. Ben also has a daughter, Eva. Carl has Lia and Noor,
and Noor has Finn.

## Facts

- parent(Ada, Carl)
- parent(Ben, Carl)
- parent(Ben, Eva)
- parent(Carl, Lia)
- parent(Carl, Noor)
- parent(Noor, Finn)

- female(Ada)
- female(Eva)
- female(Lia)
- female(Noor)

- male(Ben)
- male(Carl)
- male(Finn)

## Rules

A relative is a parent, a child, or somebody with the same parent.

### relative(?a, ?b) if

- parent(?a, ?b)

### relative(?a, ?b) if

- parent(?b, ?a)

### relative(?a, ?b) if

- parent(?parent, ?a)
- parent(?parent, ?b)
- ?a != ?b

Only daughters: there is no son.

### hasSon(?parent) if

- parent(?parent, ?child)
- male(?child)

### onlyDaughters(?parent) if

- parent(?parent, ?child)
- not hasSon(?parent)

### grandparent(?a, ?c) if

- parent(?a, ?b)
- parent(?b, ?c)

### hasGrandchild(?parent) if

- grandparent(?parent, ?child)

### noGrandchildren(?parent) if

- parent(?parent, ?child)
- not hasGrandchild(?parent)

### mother(?mother, ?child) if

- parent(?mother, ?child)
- female(?mother)

## Questions

- relative(Lia, ?who)
- onlyDaughters(?parent)
- noGrandchildren(?parent)
- parent(?parent, ?child)
- hasGrandchild(?grandparent)
- mother(?mother, ?child)

## Checks

Count the daughters. They are all the children.

### onlyDaughters(?parent) only if

- parent(?parent, ?child)
- count(parent(?parent, ?c), female(?c)) = count(parent(?parent, ?c))

Somebody without grandchildren has children, and none of them is a parent.

### noGrandchildren(?parent) only if

- parent(?parent, ?child)
- count(parent(?parent, ?c), parent(?c, ?g)) = 0

### mother(?mother, ?child) only if

- parent(?mother, ?child)
- not male(?mother)

Nobody is a relative of themselves, and it works both ways.

### relative(?a, ?b) only if

- relative(?b, ?a)
- ?a != ?b

## Expectations

- [x] onlyDaughters(Carl)
- [x] noGrandchildren(Noor)
- [x] relative(Lia, Carl)
- [x] relative(Lia, Noor)
- [ ] relative(Lia, Ada)
