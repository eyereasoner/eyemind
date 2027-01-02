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
