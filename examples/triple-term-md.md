<!-- Alice claims that Bob knows Carol, and somebody else claims something too. Only an accepted claim becomes a fact. Shows
     a claim as a list of three values inside a fact. -->

# When does a claim become a fact?

"Bob knows Carol," says Alice. So far we only know **what Alice said**.

## Facts

- claims(Alice, (Bob, knows, Carol))
- claims(Eve, (Bob, knows, Dan))

We accept what Alice claims.

- accepted(Alice)

## Rules

Take the quotation marks off.

### knows(?x, ?y) if

- claims(?who, (?x, knows, ?y))
- accepted(?who)

### open(?who, ?claim) if

- claims(?who, ?claim)
- not accepted(?who)

## Questions

- knows(?x, ?y)
- open(?who, ?claim)

## Checks

### knows(?x, ?y) only if

- claims(Alice, ?claim)
- ?x in ?claim
- ?y in ?claim
- ?x != ?y

Every claim became a fact or is still open.

### open(?who, ?claim) only if

- count(open(?a, ?b)) + count(knows(?x, ?y)) = count(claims(?c, ?d))

## Expectations

- [x] knows(Bob, Carol)
- [ ] knows(Bob, Dan)
- [ ] knows(Carol, Bob)
- [x] open(Eve, (Bob, knows, Dan))
