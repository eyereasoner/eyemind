<!-- Three records have "42" in different ways: as text, as a number, and as a list with that number. Shows that eyemind
     never turns one kind of value into another by itself, while 42 and 42.0 are one number. -->

# When is 42 the same as 42?

On paper they look alike. But you can add up **numbers**, and not the text on a football shirt.

## Facts

- value(shirt, "42")
- value(answer, 42)
- value(price, 42.0)
- value(basket, (42))

- label([Brussels], Bruxelles)

## Rules

### same(?one, ?other) if

- value(?one, ?value)
- value(?other, ?value)
- ?one != ?other

## Questions

- value(?record, "42")
- value(?record, 42)
- value(?record, ?value)
- same(?one, ?other)
- label(?city, ?name)

## Checks

Being the same works both ways, and the text is like nothing else here.

### same(?one, ?other) only if

- value(?one, ?value)
- same(?other, ?one)
- ?one != shirt
- ?one != ?other

## Expectations

- [x] value(shirt, "42")
- [ ] value(shirt, 42)
- [x] same(answer, price)
- [ ] same(shirt, answer)
- [ ] same(answer, basket)

[Brussels]: https://example.org/city/Brussels
