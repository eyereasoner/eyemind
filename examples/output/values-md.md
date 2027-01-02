## Answers

### value(?record, "42")

- value(shirt, "42")

### value(?record, 42)

- value(answer, 42)
- value(price, 42)

### value(?record, ?value)

- value(answer, 42)
- value(basket, (42))
- value(price, 42)
- value(shirt, "42")

### same(?one, ?other)

- same(answer, price)
- same(price, answer)

### label(?city, ?name)

- label([Brussels], Bruxelles)

## Check results

- [x] same(?one, ?other): holds for 2 answers, shares the rules of same

[Brussels]: https://example.org/city/Brussels
