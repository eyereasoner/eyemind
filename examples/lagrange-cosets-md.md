<!-- The six ways to rearrange three objects form a group, and two of them a subgroup. Shows lists as
     permutations, the least member as the name of a coset, and counts that prove Lagrange's
     theorem for this case. -->

# Do the groups of moves come out even?

There are six ways to rearrange three cups. Two of them only touch the first two cups: do nothing, or swap 1 and 2.
Follow each of the six with these two. **What do you get?**

## Facts

Each list says where the cups 1, 2 and 3 go. The number in front is only for the order.

- move(1, nothing, (1, 2, 3))
- move(2, swap12, (2, 1, 3))
- move(3, swap13, (3, 2, 1))
- move(4, swap23, (1, 3, 2))
- move(5, left, (2, 3, 1))
- move(6, right, (3, 1, 2))

- small(nothing)
- small(swap12)

## Rules

### goes(?move, 1, ?a) if

- move(?n, ?move, (?a, ?b, ?c))

### goes(?move, 2, ?b) if

- move(?n, ?move, (?a, ?b, ?c))

### goes(?move, 3, ?c) if

- move(?n, ?move, (?a, ?b, ?c))

First the second move, then the first one.

### together(?p, ?q, ?r) if

- move(?n, ?q, (?a, ?b, ?c))
- goes(?p, ?a, ?x)
- goes(?p, ?b, ?y)
- goes(?p, ?c, ?z)
- move(?m, ?r, (?x, ?y, ?z))

### after(?p, ?r) if

- small(?h)
- together(?p, ?h, ?r)

### before(?p, ?r) if

- small(?h)
- together(?h, ?p, ?r)

Two moves can give the same group. So name a group after its first member.

### group(?p, ?r) if

- after(?p, ?r)
- move(?n, ?p, ?list)
- ?n = min(?m for after(?p, ?any), move(?m, ?any, ?other))

### lagrange(?all, ?small, ?groups) if

- ?all = count(move(?n, ?move, ?list))
- ?small = count(small(?h))
- ?groups = count(group(?p, ?p))
- ?all = ?small * ?groups

The order matters for some moves.

### differs(?p, ?r) if

- after(?p, ?r)
- not before(?p, ?r)

## Questions

- group(?p, ?r)
- lagrange(?all, ?small, ?groups)
- differs(?p, ?r)

## Checks

Every move is in exactly one group, and each group is as large as the small one.

### group(?p, ?r) only if

- count(group(?any, ?r)) = 1
- count(group(?p, ?any)) = count(small(?h))
- move(?n, ?r, ?list)

### differs(?p, ?r) only if

- together(?p, swap12, ?r)
- together(swap12, ?p, ?q)
- ?q != ?r

Moves may be taken together in any way.

### together(?p, ?q, ?r) only if

- together(?r, left, ?s)
- together(?q, left, ?t)
- together(?p, ?t, ?s)

## Expectations

- [x] lagrange(6, 2, 3)
- [x] group(nothing, swap12)
- [x] differs(swap13, left)
