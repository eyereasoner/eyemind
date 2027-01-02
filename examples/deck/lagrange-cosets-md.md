# Lagrange's theorem and the cosets of S3 in Logic Markdown

*The six arrangements of three objects fall into three groups of two.*

[lagrange-cosets-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/lagrange-cosets-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/lagrange-cosets-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/lagrange-cosets-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/lagrange-cosets-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=lagrange-cosets-md)

## The question

S3 is the group of the six rearrangements of three objects. Its subgroup H
holds the identity and the swap of 1 and 2. What are the left cosets of H,
does the group's order equal H's order times their number, and is H normal?

## Intuitive answer

There are three, of two members each, and 2 × 3 = 6. No, H is not normal. Divide the six rearrangements over little
boxes. Each box is the subgroup, moved to another place. So all boxes are the same size, nothing falls outside, and
nothing is in two of them. That is why the size of a subgroup always divides the size of the group. Not normal means
that it matters from which side you move it.

## Historical background

Joseph-Louis Lagrange showed in his *Réflexions sur la résolution algébrique
des équations* (1770–1771) that the number of values a polynomial in n
variables takes under the permutations of those variables divides n!; the
theorem that a subgroup's order divides the group's order is named after
him. Here the group is the permutations of three objects, and the count
6 = 2 × 3 is computed from its six permutations.
[Lagrange's theorem](https://en.wikipedia.org/wiki/Lagrange%27s_theorem_(group_theory))

## What we tell eyemind

A move is a list of places. The rule `together` looks up where each cup goes, and finds which of the six moves that is.

```markdown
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
```

## What eyemind concludes

```text
### group(?p, ?r)

- group(nothing, nothing)
- group(nothing, swap12)
- group(swap13, left)
- group(swap13, swap13)
- group(swap23, right)
- group(swap23, swap23)

### lagrange(?all, ?small, ?groups)

- lagrange(6, 2, 3)

### differs(?p, ?r)

- differs(left, swap13)
- differs(right, swap23)
- differs(swap13, left)
- differs(swap23, right)
```

Six moves fall into three groups of two, and nothing is left over. For four moves the order matters: it makes a difference whether the swap comes first or last.

## What the proof establishes

The verdict is **checked**. The checker confirms all 36 combinations of two moves. This is one case of Lagrange's theorem and not a proof for all groups.

## Try it

```sh
node bin/eyemind.js examples/lagrange-cosets-md.md
node bin/eyemind.js --prove-and-check --to md examples/lagrange-cosets-md.md
```

Make the small group `nothing`, `left` and `right`, and remove the expectations and the check about `differs`. Now there are two groups, and the order never matters.
