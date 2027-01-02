<!-- A request carries the attributes A, B and C. PolicyX needs all of A and B, at least one
     of C, and none of D. Shows how "all of" becomes "none is missing", with a helper relation
     and `not`. -->

# May this request in?

PolicyX has three demands: **all of** some attributes, **any of** others, and **none of** the rest.

## Facts

- asks(test 1, PolicyX)

- has(test 1, A)
- has(test 1, B)
- has(test 1, C)

- allOf(PolicyX, A)
- allOf(PolicyX, B)
- anyOf(PolicyX, C)
- noneOf(PolicyX, D)

## Rules

"All of" means that nothing is missing. So first find what is missing.

### missing(?request, ?attribute) if

- asks(?request, ?policy)
- allOf(?policy, ?attribute)
- not has(?request, ?attribute)

### incomplete(?request) if

- missing(?request, ?attribute)

### forbidden(?request) if

- asks(?request, ?policy)
- noneOf(?policy, ?attribute)
- has(?request, ?attribute)

### passes(?request, all of) if

- asks(?request, ?policy)
- not incomplete(?request)

### passes(?request, any of) if

- asks(?request, ?policy)
- anyOf(?policy, ?attribute)
- has(?request, ?attribute)

### passes(?request, none of) if

- asks(?request, ?policy)
- not forbidden(?request)

### accepted(?request, ?policy) if

- asks(?request, ?policy)
- passes(?request, all of)
- passes(?request, any of)
- passes(?request, none of)

## Questions

- accepted(?request, ?policy)
- passes(test 1, ?demand)

## Checks

Count instead: a request has as many of the required attributes as the policy names.

### accepted(?request, ?policy) only if

- asks(?request, ?policy)
- count(allOf(?policy, ?a), has(?request, ?a)) = count(allOf(?policy, ?a))
- count(noneOf(?policy, ?a), has(?request, ?a)) = 0

## Expectations

- [x] accepted(test 1, PolicyX)
- [ ] incomplete(test 1)
- [ ] forbidden(test 1)
