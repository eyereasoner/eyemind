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
