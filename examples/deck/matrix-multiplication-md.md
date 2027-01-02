# Multiplying two small matrices in Logic Markdown

*Multiply two matrices in both orders, and see that the results differ.*

[matrix-multiplication-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/matrix-multiplication-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/matrix-multiplication-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/matrix-multiplication-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/matrix-multiplication-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=matrix-multiplication-md)

## The question

The matrix A has rows [1, 2] and [0, 1], and B has rows [1, 0] and [3, 1].
What are A·B and B·A, and what is their difference, the commutator
A·B − B·A?

## Intuitive answer

A·B is [7, 2; 3, 1], B·A is [1, 2; 3, 7], and the difference is [6, 0; 0, −6]. A matrix does something to a shape,
such as slanting it. First slanting sideways and then upwards gives another result than the other way round. Socks
first and then shoes is not the same as shoes first. The commutator says how much it matters.

## Historical background

Arthur Cayley defined matrix multiplication as the composition of linear
transformations in "A Memoir on the Theory of Matrices" (Philosophical
Transactions of the Royal Society, 1858), and noted that it is not
commutative. Here two 2-by-2 matrices give different products in the two
orders.
[Matrix multiplication](https://en.wikipedia.org/wiki/Matrix_multiplication)

## What we tell eyemind

A matrix is a list with two rows, and each row is a list with two numbers. The pattern in a condition gives every number its own variable.

```markdown
<!-- Two 2 by 2 matrices, multiplied in both orders. Shows lists inside lists as the rows of a
     matrix, which a rule takes apart in its conditions and puts together in its head. -->

# Does the order matter?

With numbers, 2 times 3 is 3 times 2. With matrices, try it.

## Facts

A matrix is a list of rows.

- matrix(A, ((1, 2), (0, 1)))
- matrix(B, ((1, 0), (3, 1)))

## Rules

Each place is a row of the left matrix times a column of the right one.

### product(?x, ?y, ((?i, ?j), (?k, ?l))) if

- matrix(?x, ((?a, ?b), (?c, ?d)))
- matrix(?y, ((?e, ?f), (?g, ?h)))
- ?i = ?a * ?e + ?b * ?g
- ?j = ?a * ?f + ?b * ?h
- ?k = ?c * ?e + ?d * ?g
- ?l = ?c * ?f + ?d * ?h

What is the difference between both orders?

### difference(?x, ?y, ((?i, ?j), (?k, ?l))) if

- product(?x, ?y, ((?a, ?b), (?c, ?d)))
- product(?y, ?x, ((?e, ?f), (?g, ?h)))
- ?i = ?a - ?e
- ?j = ?b - ?f
- ?k = ?c - ?g
- ?l = ?d - ?h

## Questions

- product(A, B, ?product)
- product(B, A, ?product)
- difference(A, B, ?difference)

## Checks

The determinant of a product is the product of the determinants.

### product(?x, ?y, ((?i, ?j), (?k, ?l))) only if

- matrix(?x, ((?a, ?b), (?c, ?d)))
- matrix(?y, ((?e, ?f), (?g, ?h)))
- ?i * ?l - ?j * ?k = (?a * ?d - ?b * ?c) * (?e * ?h - ?f * ?g)

The numbers from top left to bottom right always add up to 0 in the difference.

### difference(?x, ?y, ((?i, ?j), (?k, ?l))) only if

- matrix(?x, ?rows)
- ?i + ?l = 0

## Expectations

- [x] product(A, B, ((7, 2), (3, 1)))
- [x] product(B, A, ((1, 2), (3, 7)))
- [x] difference(A, B, ((6, 0), (0, -6)))
```

## What eyemind concludes

```text
### product(A, B, ?product)

- product(A, B, ((7, 2), (3, 1)))

### product(B, A, ?product)

- product(B, A, ((1, 2), (3, 7)))

### difference(A, B, ?difference)

- difference(A, B, ((6, 0), (0, -6)))
```

A times B is not B times A. The difference is not zero, so the order matters.

## What the proof establishes

The verdict is **checked**. The checker repeats each multiplication. The checks use two laws that hold for all such matrices.

## Try it

```sh
node bin/eyemind.js examples/matrix-multiplication-md.md
node bin/eyemind.js --prove-and-check --to md examples/matrix-multiplication-md.md
```

Replace B by `((1, 5), (0, 1))`, and remove the expectations. Both orders now give the same, so the order matters often, but not always.
