# Expression evaluation in Logic Markdown

*Work out (2 * 3) + (10 - 4) from the bottom of the tree to the top.*

[expression-eval-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/expression-eval-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/expression-eval-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/expression-eval-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/expression-eval-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=expression-eval-md)

## The question

A formula like **(2 × 3) + (10 − 4)** is really a little tree: the `+` at the
top, a multiplication and a subtraction below it, and plain numbers at the
bottom. Spreadsheets and calculators work through such trees all the time.

```text
          total (+)
         /         \
  product (×)   difference (−)
    /    \         /     \
   2      3      10       4
```

**What is the value of this formula, and can we see how each part was
computed?**

## Intuitive answer

It is 12. Start at the bottom of the tree: 2 × 3 is 6, and 10 − 4 is 6 as well. Each answer moves up one branch, and
at the top 6 + 6 remains. Every part waits for the parts below it.

## Historical background

John McCarthy described Lisp in "Recursive Functions of Symbolic Expressions
and Their Computation by Machine, Part I" (*Communications of the ACM*,
1960), where programs are themselves lists and a function eval evaluates
them. McCarthy meant that eval for reading, but Steve Russell compiled it
into IBM 704 machine code and so had a working Lisp interpreter. The
evaluator here follows the same recursive pattern: a node's value is found
by first evaluating its children.
[Lisp (programming language), Wikipedia](https://en.wikipedia.org/wiki/Lisp_(programming_language))

## What we tell eyemind

A node gets its value when both parts have one. There are two levels above the numbers, so the counter goes to 2.

```markdown
<!-- A formula as a tree: numbers at the bottom, and operations above them. Shows how a value waits for the values below it, with a
     counter for the levels. -->

# What is the value of this tree?

`(2 * 3) + (10 - 4)` has a plus at the top. But you cannot **start** there.

## Facts

The numbers at the bottom.

- leaf(a, 2)
- leaf(b, 3)
- leaf(c, 10)
- leaf(d, 4)

Above them, a name, an operation, and its left and right part.

- node(product, times, a, b)
- node(difference, minus, c, d)
- node(total, plus, product, difference)

- top(total)

## Rules

### value(0, ?name, ?number) if

- leaf(?name, ?number)

What is known stays known one level higher.

### value(?next, ?name, ?value) if

- value(?n, ?name, ?value)
- ?next = ?n + 1
- ?next <= 2

### value(?next, ?name, ?value) if

- node(?name, plus, ?left, ?right)
- value(?n, ?left, ?l)
- value(?n, ?right, ?r)
- ?next = ?n + 1
- ?next <= 2
- ?value = ?l + ?r

### value(?next, ?name, ?value) if

- node(?name, minus, ?left, ?right)
- value(?n, ?left, ?l)
- value(?n, ?right, ?r)
- ?next = ?n + 1
- ?next <= 2
- ?value = ?l - ?r

### value(?next, ?name, ?value) if

- node(?name, times, ?left, ?right)
- value(?n, ?left, ?l)
- value(?n, ?right, ?r)
- ?next = ?n + 1
- ?next <= 2
- ?value = ?l * ?r

### result(?value) if

- top(?name)
- value(2, ?name, ?value)

## Questions

- result(?value)
- value(1, ?name, ?value)

## Checks

The tree written out as one sum.

### result(?value) only if

- leaf(a, ?a)
- leaf(b, ?b)
- leaf(c, ?c)
- leaf(d, ?d)
- ?value = ?a * ?b + ?c - ?d

## Expectations

- [x] result(12)
- [x] value(1, product, 6)
- [x] value(1, difference, 6)
- [x] value(1, a, 2)
```

## What eyemind concludes

```text
### result(?value)

- result(12)

### value(1, ?name, ?value)

- value(1, a, 2)
- value(1, b, 3)
- value(1, c, 10)
- value(1, d, 4)
- value(1, difference, 6)
- value(1, product, 6)
```

Both branches are 6, and the top is 12. The second question shows what is known after one level.

## What the proof establishes

The verdict is **checked**. The proof follows the tree: 12 rests on 6 and 6, and they rest on the numbers at the bottom.

## Try it

```sh
node bin/eyemind.js examples/expression-eval-md.md
node bin/eyemind.js --prove-and-check --to md examples/expression-eval-md.md
```

Change `leaf(d, 4)` to `leaf(d, 1)` and remove the expectations. The value becomes 15.
