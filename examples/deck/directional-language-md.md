# Labels that keep their direction in Logic Markdown

*Labels in Arabic and English keep their language and their writing direction.*

[directional-language-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/directional-language-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/directional-language-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/directional-language-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/directional-language-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=directional-language-md)

## The question

Can display labels preserve Arabic and English writing directions?

## Intuitive answer

Yes. Arabic runs from right to left and English from left to right. The direction is written on the label of the text,
next to its language. The rule passes text and label on together, so nothing has to be guessed at the other end.

## Historical background

The ancient Greeks sometimes carved their lines alternately from left to
right and from right to left. They called it *boustrophedon*, as the ox
turns while ploughing. Arabic and English fixed their directions, and so a
page that mixes them has to know which is which. JSON-LD 1.1 and RDF 1.2
record it with the text. This page writes the language and the direction as
values of their own, next to the text.
[Boustrophedon](https://en.wikipedia.org/wiki/Boustrophedon) · [Unicode Bidirectional Algorithm](https://www.unicode.org/reports/tr9/) · [JSON-LD 1.1](https://www.w3.org/TR/json-ld11/)

## What we tell eyemind

A label has four places. Nothing is guessed from the letters: the direction is written next to them, and the rules carry it along.

```markdown
<!-- Two welcome labels, one in Arabic and one in English, each with its language and its writing direction. Shows that a
     rule passes all three on together, and where the first letter has to stand on a screen. -->

# Where does the text begin?

Arabic runs from right to left, and English from left to right. So do not store a text alone. **Store its direction too.**

## Facts

Text, language and direction.

- label(welcome, "مرحبا", ar, rtl)
- label(welcome, "Welcome", en, ltr)

- starts(rtl, right)
- starts(ltr, left)

## Rules

### display(?sign, ?text, ?language, ?direction) if

- label(?sign, ?text, ?language, ?direction)

### align(?text, ?side) if

- display(?sign, ?text, ?language, ?direction)
- starts(?direction, ?side)

Two labels on one sign, and they run against each other.

### mixed(?sign) if

- display(?sign, ?text, ?language, rtl)
- display(?sign, ?other, ?second, ltr)

## Questions

- display(?sign, ?text, ?language, ?direction)
- align(?text, ?side)
- mixed(?sign)

## Checks

A label stands on one side only.

### align(?text, ?side) only if

- count(align(?text, ?any)) = 1
- label(?sign, ?text, ?language, ?direction)

### mixed(?sign) only if

- count(label(?sign, ?text, ?language, ?direction)) > 1

## Expectations

- [x] align("مرحبا", right)
- [x] align("Welcome", left)
- [x] mixed(welcome)
```

## What eyemind concludes

```text
### display(?sign, ?text, ?language, ?direction)

- display(welcome, Welcome, en, ltr)
- display(welcome, مرحبا, ar, rtl)

### align(?text, ?side)

- align(Welcome, left)
- align(مرحبا, right)

### mixed(?sign)

- mixed(welcome)
```

Both labels come through with their language and direction. The Arabic one starts at the right, and the sign mixes two directions.

## What the proof establishes

The verdict is **checked**. The checker follows each label with all its values. It does not look at the letters.

## Try it

```sh
node bin/eyemind.js examples/directional-language-md.md
node bin/eyemind.js --prove-and-check --to md examples/directional-language-md.md
```

Add `- label(goodbye, "Bye", en, ltr)`. It starts at the left, and that sign is not mixed.
