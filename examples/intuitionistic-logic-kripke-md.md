<!-- Four moments of knowledge: the root, then left or right, and then both. Shows the logic where true means known, with each formula as a
     list and its truth as four numbers, 1 for known and 0 for not yet. -->

# Is it true before we know it?

At the root we know nothing. On the left we learn `p`, and on the right `q`. In the end we know both. **What we know, we never forget.**

## Facts

Root, left, right, both. `never` is what nobody can ever know.

- known(p, (0, 1, 0, 1))
- known(q, (0, 0, 1, 1))
- known(never, (0, 0, 0, 0))

- asked("p at the end", p)
- asked("p implies p or q", (implies, p, (or, p, q)))
- asked("not not (p or q)", (implies, (implies, (or, p, q), never), never))
- asked("p or q", (or, p, q))
- asked("p or not p", (or, p, (implies, p, never)))

- levels(4)

## Rules

### part(?formula) if

- asked(?name, ?formula)

### part(?a) if

- part((?what, ?a, ?b))

### part(?b) if

- part((?what, ?a, ?b))

### truth(0, ?atom, ?values) if

- known(?atom, ?values)

What is decided stays decided on the next level.

### truth(?next, ?formula, ?values) if

- truth(?n, ?formula, ?values)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

We know `a or b` when we know one of them.

### truth(?next, (or, ?a, ?b), (?r, ?s, ?t, ?u)) if

- part((or, ?a, ?b))
- truth(?n, ?a, (?a1, ?a2, ?a3, ?a4))
- truth(?n, ?b, (?b1, ?b2, ?b3, ?b4))
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?r = ?a1 + ?b1 - ?a1 * ?b1
- ?s = ?a2 + ?b2 - ?a2 * ?b2
- ?t = ?a3 + ?b3 - ?a3 * ?b3
- ?u = ?a4 + ?b4 - ?a4 * ?b4

We know `a implies b` when, from now on, we know b whenever we know a. So look ahead: the root sees all, left and right see the end.

### truth(?next, (implies, ?a, ?b), (?r, ?s, ?t, ?u)) if

- part((implies, ?a, ?b))
- truth(?n, ?a, (?a1, ?a2, ?a3, ?a4))
- truth(?n, ?b, (?b1, ?b2, ?b3, ?b4))
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?u = 1 - ?a4 + ?a4 * ?b4
- ?t = (1 - ?a3 + ?a3 * ?b3) * ?u
- ?s = (1 - ?a2 + ?a2 * ?b2) * ?u
- ?r = (1 - ?a1 + ?a1 * ?b1) * ?s * ?t

### decided(?name, ?root, ?end) if

- asked(?name, ?formula)
- levels(?most)
- truth(?most, ?formula, (?root, ?left, ?right, ?end))

## Questions

- decided(?name, ?root, ?end)

## Checks

What is known stays known: no value goes down along the way.

### truth(?n, ?formula, (?r, ?s, ?t, ?u)) only if

- levels(?most)
- ?n <= ?most
- ?r <= ?s
- ?r <= ?t
- ?s <= ?u
- ?t <= ?u

At the end nothing is open any more, and ordinary logic holds. So all five are true there.

### decided(?name, ?root, ?end) only if

- asked(?name, ?formula)
- ?end = 1

## Expectations

- [x] decided("p at the end", 0, 1)
- [x] decided("p implies p or q", 1, 1)
- [x] decided("not not (p or q)", 1, 1)
- [x] decided("p or q", 0, 1)
- [x] decided("p or not p", 0, 1)
