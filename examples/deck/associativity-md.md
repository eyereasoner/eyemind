# Finding a counterexample to associativity in Logic Markdown

*Change one cell of a table, and the brackets start to matter for four triples.*

[associativity-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/associativity-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/associativity-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/associativity-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/associativity-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=associativity-md)

## The question

Which laws survive if we change the `a × a` cell of the cyclic table from
`b` to `a`? For associativity, which triples make `(A × B) × C` and
`A × (B × C)` disagree?

## Intuitive answer

The identity and the order of two things survive, and the free choice of brackets does not. There are four triples
where it goes wrong, such as b, a, a. You change one cell of a table, as if you retied one thread in a cloth. At first
it looks the same. Only when you try all triples do you see where it pulls.

## Historical background

In his 1854 paper on groups, Arthur Cayley used tables to specify products
of abstract symbols. The example uses a table for the cyclic group of
order three and a second one made by changing a single product. Both
define an operation on the same finite set, so their laws can be checked
by looking up every relevant pair or triple.
[Cayley's paper in his collected works](https://www.cambridge.org/core/books/abs/collected-mathematical-papers/on-the-theory-of-groups-as-depending-on-the-symbolical-equation-n-1/FE11AEA9B93F9219A1B263DA481198CB) ·
[Historical notes and excerpts by Janet Heine Barnett](https://www.cs.nmsu.edu/historical-projects/Projects/Cayley.pdf)

## What we tell eyemind

Each law looks for a counterexample. When there is none in a complete table, the law holds.

```markdown
<!-- Two tables combine the symbols e, a and b, and differ in one cell. Shows laws that hold when no counterexample is found,
     and the counterexamples of the law that fails. -->

# Do the brackets matter?

With numbers, (2 + 3) + 4 is 2 + (3 + 4). Does that also hold for **these tables**?

## Facts

Table, first, second, and what they make together.

- makes(cyclic, e, e, e)
- makes(cyclic, e, a, a)
- makes(cyclic, e, b, b)
- makes(cyclic, a, e, a)
- makes(cyclic, a, a, b)
- makes(cyclic, a, b, e)
- makes(cyclic, b, e, b)
- makes(cyclic, b, a, e)
- makes(cyclic, b, b, a)

Only the middle cell is other here: a with a makes a.

- makes(changed, e, e, e)
- makes(changed, e, a, a)
- makes(changed, e, b, b)
- makes(changed, a, e, a)
- makes(changed, a, a, a)
- makes(changed, a, b, e)
- makes(changed, b, e, b)
- makes(changed, b, a, e)
- makes(changed, b, b, a)

- table(cyclic)
- table(changed)

- symbol(e)
- symbol(a)
- symbol(b)

## Rules

### complete(?table) if

- table(?table)
- count(makes(?table, ?x, ?y, ?z)) = 9

### changes(?table, ?x) if

- makes(?table, ?x, ?y, ?z)
- ?z != ?y

### changes(?table, ?x) if

- makes(?table, ?y, ?x, ?z)
- ?z != ?y

### identity(?table, ?x) if

- complete(?table)
- symbol(?x)
- not changes(?table, ?x)

### turns(?table) if

- makes(?table, ?x, ?y, ?z)
- makes(?table, ?y, ?x, ?other)
- ?z != ?other

### commutative(?table) if

- complete(?table)
- not turns(?table)

Left first, or right first.

### differs(?table, (?x, ?y, ?z), ?left, ?right) if

- makes(?table, ?x, ?y, ?xy)
- makes(?table, ?xy, ?z, ?left)
- makes(?table, ?y, ?z, ?yz)
- makes(?table, ?x, ?yz, ?right)
- ?left != ?right

### breaks(?table) if

- differs(?table, ?triple, ?left, ?right)

### associative(?table) if

- complete(?table)
- not breaks(?table)

## Questions

- complete(?table)
- identity(?table, ?x)
- commutative(?table)
- associative(?table)
- differs(?table, ?triple, ?left, ?right)

## Checks

An identity does nothing to itself, and there is only one.

### identity(?table, ?x) only if

- makes(?table, ?x, ?x, ?x)
- count(identity(?table, ?any)) = 1

Turn a triple around. In a table where the order does not matter, the two results then change places.

### differs(?table, (?x, ?y, ?z), ?left, ?right) only if

- differs(?table, (?z, ?y, ?x), ?right, ?left)
- commutative(?table)

## Expectations

- [x] complete(cyclic)
- [x] complete(changed)
- [x] identity(cyclic, e)
- [x] identity(changed, e)
- [x] commutative(cyclic)
- [x] commutative(changed)
- [x] associative(cyclic)
- [ ] associative(changed)
- [x] differs(changed, (b, a, a), a, e)
- [x] differs(changed, (a, b, b), b, a)
```

## What eyemind concludes

```text
### complete(?table)

- complete(changed)
- complete(cyclic)

### identity(?table, ?x)

- identity(changed, e)
- identity(cyclic, e)

### commutative(?table)

- commutative(changed)
- commutative(cyclic)

### associative(?table)

- associative(cyclic)

### differs(?table, ?triple, ?left, ?right)

- differs(changed, (a, a, b), e, a)
- differs(changed, (a, b, b), b, a)
- differs(changed, (b, a, a), a, e)
- differs(changed, (b, b, a), a, b)
```

Both tables keep e as the identity, and the order of two symbols never matters. In the changed table the brackets matter for four triples.

## What the proof establishes

The verdict is **checked**. The tables are small, so the checker can confirm that all triples were tried.

## Try it

```sh
node bin/eyemind.js examples/associativity-md.md
node bin/eyemind.js --prove-and-check --to md examples/associativity-md.md
```

Change `makes(changed, b, b, a)` to `makes(changed, b, b, b)` and remove the expectations. There are again four triples that differ, with other results.
