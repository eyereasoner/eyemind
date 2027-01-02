# Group inverse uniqueness in Logic Markdown

*Two elements that both undo a third one are the same, whatever the group.*

[group-inverse-uniqueness-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/group-inverse-uniqueness-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/group-inverse-uniqueness-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/group-inverse-uniqueness-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/group-inverse-uniqueness-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=group-inverse-uniqueness-md)

## The question

A **group** is a set with a way to combine two elements, written a · b, that
obeys three laws:

- **associativity**: (a · b) · c = a · (b · c), so brackets do not matter;
- **identity**: there is an element e with e · a = a · e = a, a "do nothing"
  element;
- **inverse**: every x has a y with x · y = y · x = e, an element that undoes
  x.

Integers under addition form a group (e is 0, and the inverse of 5 is
−5), and so do the rotations of a square (e is "do not rotate", and the
inverse of a quarter turn left is a quarter turn right).

Suppose an element x has two inverses, called i and j. Nobody says they are
equal.

**Do the three laws force i and j to be the same element?**

## Intuitive answer

Yes, they are the same. Suppose i and j both undo x. Look at i · x · j. Take the first two together: i undoes x, and j
is left. Take the last two together: j undoes x, and i is left. It is the same product, and brackets do not matter. So
i and j must be equal.

## Historical background

Arthur Cayley's 1854 paper on groups was an early attempt to state the laws of
combination in general form. The inverse calculation here illustrates the
point of that abstraction. Once the laws are given, the same argument works
for integer addition, rotations of a square, and other groups.
[Cayley, On the Theory of Groups](https://www.cambridge.org/core/books/abs/collected-mathematical-papers/on-the-theory-of-groups/83BA27593B0CF67F216FA91A93CB4B04)

## What we tell eyemind

The facts say nothing about `i` and `j`, except that both undo `x`. Everything else comes from the laws.

```markdown
<!-- In a group every element has an inverse. Suppose that one has two. Shows a proof from the three laws of a group: write
     down the products that they give, and use that brackets do not matter. -->

# Can an element have two inverses?

Both `i` and `j` undo `x`. Nobody says that they are equal. **Must they be?**

## Facts

- element(e)
- element(x)
- element(i)
- element(j)

- undoes(i, x)
- undoes(j, x)

## Rules

The element `e` does nothing.

### product(e, ?a, ?a) if

- element(?a)

### product(?a, e, ?a) if

- element(?a)

An element together with its inverse also does nothing.

### product(?a, ?b, e) if

- undoes(?b, ?a)

### product(?b, ?a, e) if

- undoes(?b, ?a)

Brackets do not matter: (a * b) * c is a * (b * c).

### equal(?left, ?right) if

- product(?a, ?b, ?ab)
- product(?ab, ?c, ?left)
- product(?b, ?c, ?bc)
- product(?a, ?bc, ?right)

### same(?x, ?one, ?other) if

- undoes(?one, ?x)
- undoes(?other, ?x)
- ?one != ?other
- equal(?one, ?other)

## Questions

- same(?x, ?one, ?other)

## Checks

Equality works both ways, and it mixes up nothing else.

### same(?x, ?one, ?other) only if

- same(?x, ?other, ?one)
- undoes(?one, ?x)

### equal(?one, ?other) only if

- equal(?other, ?one)
- count(equal(x, ?any)) = 1
- count(equal(e, ?thing)) = 1

## Expectations

- [x] same(x, i, j)
- [ ] equal(x, i)
- [ ] same(x, i, i)
```

## What eyemind concludes

```text
### same(?x, ?one, ?other)

- same(x, i, j)
- same(x, j, i)
```

The two inverses are the same element. The rule about brackets finds it in the product i * x * j.

## What the proof establishes

The verdict is **checked**. The names can stand for any elements in any group, so the steps are a proof for all of them.

## Try it

```sh
node bin/eyemind.js examples/group-inverse-uniqueness-md.md
node bin/eyemind.js --prove-and-check --to md examples/group-inverse-uniqueness-md.md
```

Remove `- undoes(j, x)` and the expectations. Now nothing is known about `j`, and the page finds no two inverses that are the same.
