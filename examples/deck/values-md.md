# Atoms, strings and numbers in Logic Markdown

*A number, a text and a list can all look like 42, and they are three different values.*

[values-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/values-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/values-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/values-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/values-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=values-md)

## The question

Four records store 42 in different ways: as text, as a whole number, as a decimal and as a list. Which record holds the text "42", and which
records hold the same value?

## Intuitive answer

Only the shirt holds the text. The whole number and the decimal are the same number, like 42 and 42.0 euro. The number you can add up. The number
on a football shirt is not meant for that. eyemind never silently turns the one into the other.

## Historical background

Is text an atom, a list of characters or a string? In traditional Prolog
double-quoted text was a list. ISO standardized the language in 1995, and
SWI-Prolog later departed from that standard in favour of real strings, from
version 7 on. The three records here show why it matters. An atom, a string
and a number that all look like 42 are three different values.
[Körner et al., *Fifty Years of Prolog and Beyond*](https://arxiv.org/abs/2201.10816) · [SWI-Prolog manual on strings](https://www.swi-prolog.org/pldoc/man?section=strings)

## What we tell eyemind

Quotes make text out of digits. Without quotes they are a number. Parentheses make a list, also around one value.

```markdown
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
```

## What eyemind concludes

```text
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
```

Only the shirt has the text. The answer and the price have the same number, as a zero after the point changes nothing.

## What the proof establishes

The verdict is **checked**. The checker compares the values, and not how they look on paper.

## Try it

```sh
node bin/eyemind.js examples/values-md.md
node bin/eyemind.js --prove-and-check --to md examples/values-md.md
```

Ask `value(?record, (42))`. Only the basket answers.
