<!-- Everybody has a father. Jo's is known and Ann's is not. Shows `some ?father` together with `not`, so that only a
     missing father is filled in. Adapted from rules L8 to L11 of N. Kuechenmeister, A. Ivliev, D. Arndt and
     M. Kroetzsch, "Stratified Negation in RDF Rules" (arXiv:2607.28778). -->

# Who is the father?

Everybody has one. Jo's father is Bob. Ann's father is somebody, but **nobody told us who**.

## Facts

- human(Jo)
- human(Ann)

- known(Jo, Bob)

## Rules

### father(?child, ?father) if

- known(?child, ?father)

### named(?child) if

- known(?child, ?father)

Only when nobody is known, there is some father.

### father(?child, ?father) if

- human(?child)
- not named(?child)
- some ?father

### man(?father) if

- father(?child, ?father)

An alarm for a child with two fathers.

### alarm(?child) if

- father(?child, ?one)
- father(?child, ?other)
- ?one != ?other

## Questions

- father(?child, ?father)
- man(?father)
- alarm(?child)

## Checks

Everybody has exactly one father.

### father(?child, ?father) only if

- human(?child)
- man(?father)
- count(father(?child, ?any)) = 1

### man(?father) only if

- count(man(?any)) = 2
- father(?child, ?father)

## Expectations

- [x] father(Jo, Bob)
- [x] man(Bob)
- [ ] alarm(Jo)
