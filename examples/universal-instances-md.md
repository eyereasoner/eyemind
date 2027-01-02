<!-- Two general statements: everything has a weight, and everyone has a mother. Shows how single cases follow from them, and that an
     unnamed mother belongs to one child. -->

# What follows from "everyone"?

**Everyone** has a mother. So Bob has one and Liz has one. Are they the same?

## Facts

- thing(stone)
- thing(Bob)
- thing(Liz)

- person(Bob)
- person(Liz)

## Rules

### has(?thing, weight) if

- thing(?thing)

### mother(?person, ?mother) if

- person(?person)
- some ?mother

### share(?one, ?other) if

- mother(?one, ?mother)
- mother(?other, ?mother)
- ?one != ?other

### yes(Bob has a mother) if

- mother(Bob, ?mother)

## Questions

- has(stone, weight)
- yes(Bob has a mother)
- mother(?person, ?mother)
- share(?one, ?other)

## Checks

### mother(?person, ?mother) only if

- person(?person)
- count(mother(?person, ?any)) = 1
- count(mother(?any, ?mother)) = 1

## Expectations

- [ ] share(Bob, Bob)
- [x] has(stone, weight)
- [x] yes(Bob has a mother)
- [ ] share(Bob, Liz)
