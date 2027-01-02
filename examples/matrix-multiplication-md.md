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
