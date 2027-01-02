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
