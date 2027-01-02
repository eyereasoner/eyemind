<!-- Adam has two children, Bob and Carol, and each starts a branch of the family. On this page
     two people are cousins when they are in the same generation and in different branches.
     Shows recursion that counts generations and passes a label on. -->

# Who are cousins?

Adam's children are Bob and Carol. Their children and grandchildren grow up in two branches.

## Facts

- parent(Adam, Bob)
- parent(Adam, Carol)
- parent(Bob, Dave)
- parent(Bob, Eve)
- parent(Carol, Frank)
- parent(Carol, Grace)
- parent(Dave, Heidi)
- parent(Eve, Ivan)
- parent(Frank, Judy)

- branch(Dave, b)
- branch(Eve, b)
- branch(Frank, c)
- branch(Grace, c)

- generation(Adam, 0)
- oldest(10)

## Rules

### generation(?child, ?next) if

- generation(?parent, ?n)
- parent(?parent, ?child)
- oldest(?most)
- ?next = ?n + 1
- ?next <= ?most

Children belong to the branch of their parent.

### branch(?child, ?branch) if

- parent(?parent, ?child)
- branch(?parent, ?branch)

### cousins(?a, ?b) if

- generation(?a, ?n)
- generation(?b, ?n)
- branch(?a, ?x)
- branch(?b, ?y)
- ?x != ?y

## Questions

- cousins(?a, ?b)

## Checks

It works both ways, and cousins never have the same parent.

### cousins(?a, ?b) only if

- cousins(?b, ?a)
- count(parent(?p, ?a), parent(?p, ?b)) = 0
- generation(?a, ?n)
- generation(?b, ?n)

## Expectations

- [x] cousins(Dave, Frank)
- [x] cousins(Heidi, Judy)
- [ ] cousins(Dave, Eve)
- [ ] cousins(Dave, Judy)
