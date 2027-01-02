# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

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

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Brussels]: https://example.org/city/Brussels
