# Easter in Logic Markdown

*Work out the date of Easter for every year from 2021 to 2050 with whole numbers.*

[easter-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/easter-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/easter-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/easter-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/easter-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=easter-md)

## The question

Easter moves around: it falls on the first Sunday after a church-defined
"full moon" in spring, so it can land anywhere from late March to late April.

Long before computers, people found a way to get the date with nothing but
whole-number arithmetic on the year. One famous recipe is the **anonymous
Gregorian algorithm** (also known as Meeus/Jones/Butcher). **Computus** is the
traditional name for computing the date of Easter.

**When is Easter Sunday in each year from 2021 to 2050?**

## Intuitive answer

It differs from year to year: 5 April in 2026, for instance, and as late as 25 April in 2038. Easter follows the moon
and the week, and both repeat in fixed cycles. So you can read the date off the year, by dividing and keeping the
remainders. The recipe looks odd, but each step is school arithmetic.

## Historical background

The Gregorian calendar reform of 1582 changed the tables used to calculate
Easter. A short arithmetic version appeared anonymously in Nature in 1876. Its
integer divisions encode the calendar corrections and lunar cycle without
needing a table of dates.
[Nature, To Find Easter](https://www.nature.com/articles/013487a0)

## What we tell eyemind

Each rule is a part of the calculation, and a relation passes its results on to the next part.

```markdown
<!-- Easter Sunday in the Gregorian calendar by the anonymous algorithm (Meeus, Jones, Butcher).
     Shows a longer calculation in named steps, with `mod` for remainders and a whole quotient
     as what is left after the remainder. -->

# When is Easter?

Easter is the first Sunday after the first full moon of spring, as the church calculates it.

## Facts

- first(2021)

- tens(0)
- tens(1)
- tens(2)

- ones(0)
- ones(1)
- ones(2)
- ones(3)
- ones(4)
- ones(5)
- ones(6)
- ones(7)
- ones(8)
- ones(9)

## Rules

### year(?year) if

- first(?first)
- tens(?a)
- ones(?b)
- ?year = ?first + 10 * ?a + ?b

The moon comes back on the same dates after 19 years. The century corrects the leap years and the moon.

### moon(?year, ?century, ?rest, ?h) if

- year(?year)
- ?rest = mod(?year, 100)
- ?century = (?year - ?rest) / 100
- ?leap = (?century - mod(?century, 4)) / 4
- ?shift = floor((?century + 8) / 25)
- ?moon = floor((?century - ?shift + 1) / 3)
- ?h = mod(19 * mod(?year, 19) + ?century - ?leap - ?moon + 15, 30)

Then find the Sunday after it.

### sunday(?year, ?h, ?days) if

- moon(?year, ?century, ?rest, ?h)
- ?days = mod(32 + 2 * mod(?century, 4) + 2 * floor(?rest / 4) - ?h - mod(?rest, 4), 7)

In a few years the date would be too late, and the last step brings it back.

### easter(?year, ?month, ?day) if

- sunday(?year, ?h, ?days)
- ?late = floor((mod(?year, 19) + 11 * ?h + 22 * ?days) / 451)
- ?sum = ?h + ?days - 7 * ?late + 114
- ?month = floor(?sum / 31)
- ?day = mod(?sum, 31) + 1

## Questions

- easter(?year, ?month, ?day)

## Checks

Easter falls from 22 March to 25 April. Count the days since 1 March 2021, a Monday: a Sunday comes after 6, 13, 20 days and so on.

### easter(?year, ?month, ?day) only if

- first(?first)
- ?number = 31 * (?month - 3) + ?day
- ?number >= 22
- ?number <= 56
- mod((?year - ?first) * 365 + floor((?year - 2020) / 4) + ?number - 1, 7) = 6

Thirty years in a row, and no others.

### easter(?year, ?month, ?day) only if

- first(?first)
- ?year >= ?first
- ?year < ?first + 30

## Expectations

- [x] easter(2024, 3, 31)
- [x] easter(2025, 4, 20)
- [x] easter(2049, 4, 18)
- [x] easter(2050, 4, 10)
```

## What eyemind concludes

```text
### easter(?year, ?month, ?day)

- easter(2021, 4, 4)
- easter(2022, 4, 17)
- easter(2023, 4, 9)
- easter(2024, 3, 31)
- easter(2025, 4, 20)
- easter(2026, 4, 5)
- easter(2027, 3, 28)
- easter(2028, 4, 16)
- easter(2029, 4, 1)
- easter(2030, 4, 21)
- easter(2031, 4, 13)
- easter(2032, 3, 28)
- easter(2033, 4, 17)
- easter(2034, 4, 9)
- easter(2035, 3, 25)
- easter(2036, 4, 13)
- easter(2037, 4, 5)
- easter(2038, 4, 25)
- easter(2039, 4, 10)
- easter(2040, 4, 1)
- easter(2041, 4, 21)
- easter(2042, 4, 6)
- easter(2043, 3, 29)
- easter(2044, 4, 17)
- easter(2045, 4, 9)
- easter(2046, 3, 25)
- easter(2047, 4, 14)
- easter(2048, 4, 5)
- easter(2049, 4, 18)
- easter(2050, 4, 10)
```

In these thirty years Easter is earliest on 25 March 2035 and latest on 25 April 2038.

## What the proof establishes

The verdict is **checked**. The checker repeats every step. The check counts days and finds that each date is a Sunday in the right weeks. That the method is the one the
church uses is not something a proof can show.

## Try it

```sh
node bin/eyemind.js examples/easter-md.md
node bin/eyemind.js --prove-and-check --to md examples/easter-md.md
```

Change `first(2021)` to `first(2051)` and remove the expectations. The check now fails, because its days count from 1 March 2021.
