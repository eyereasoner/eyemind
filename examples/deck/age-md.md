# Age in Logic Markdown

*Ask whether the 80th birthday has passed, also when that is 29 February.*

[age-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/age-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/age-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/age-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/age-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=age-md)

## The question

Pat was born on 21 August 1944. Some benefits, discounts or rules start
"after your 80th birthday". It sounds easy, but calendars have leap years,
months of different lengths and birthdays on 29 February, and we want an
answer that shows its arithmetic.

**On 1 October 2026, is Pat older than 80?**

## Intuitive answer

Yes. Pat turned 80 on 21 August 2024, and that is more than two years before 1 October 2026. So do not count years and
days, but ask one question: has the 80th birthday passed? To be sure, number all days from a fixed beginning. Then it
is just a matter of which number is larger.

## Historical background

The leap-year rule used here comes from the Gregorian calendar, which went
into effect in October 1582 following Pope Gregory XIII's bull *Inter
gravissimas*. Every year divisible by four is a leap year, except years
divisible by 100 but not by 400, so 1900 was not a leap year and 2000 was.
Countries adopted it at different times; Britain and its empire did so in
1752. The program applies the same rule when it turns dates into day
numbers.
[Gregorian calendar, Wikipedia](https://en.wikipedia.org/wiki/Gregorian_calendar)

## What we tell eyemind

The rules turn the birthday into the number of a day, and the calendar turns that into a date. After that it is just a matter of which date is later.

```markdown
<!-- A birth date and a reference date. Shows dates as days that you can compare and subtract, and the leap-year rule for a birthday that
     is missing in most years. -->

# Is Pat older than 80?

Counting years is a trap: months have different lengths. Ask something simpler. **Has the 80th birthday passed?**

## Facts

Year, month and day of birth, and the same as a date, for the check.

- born(Pat, 1944, 8, 21)
- born(Kim, 1948, 2, 29)

- birth_date(Pat, 1944-08-21)
- birth_date(Kim, 1948-02-29)

- today(2026-10-01)
- limit(80)

The days before each month, in an ordinary year.

- before(1, 0)
- before(2, 31)
- before(3, 59)
- before(4, 90)
- before(5, 120)
- before(6, 151)
- before(7, 181)
- before(8, 212)
- before(9, 243)
- before(10, 273)
- before(11, 304)
- before(12, 334)

## Rules

### year(?who, ?year) if

- born(?who, ?birth, ?month, ?day)
- limit(?limit)
- ?year = ?birth + ?limit

A year has a 29 February when 4 divides it. 100 makes an exception, and 400 an exception to that.

### leap(?year) if

- year(?who, ?year)
- mod(?year, 4) = 0
- mod(?year, 100) != 0

### leap(?year) if

- year(?who, ?year)
- mod(?year, 400) = 0

After February, a leap year has one day more.

### longer(?who) if

- born(?who, ?birth, ?month, ?day)
- year(?who, ?year)
- leap(?year)
- ?month > 2

Number the days from the beginning of the calendar: 365 for each year, and one more for each leap year.

### leaps(?who, ?leaps) if

- year(?who, ?year)
- ?last = ?year - 1
- ?leaps = floor(?last / 4) - floor(?last / 100) + floor(?last / 400)

### birthday(?who, ?date) if

- born(?who, ?birth, ?month, ?day)
- year(?who, ?year)
- leaps(?who, ?leaps)
- before(?month, ?days)
- ?number = 365 * (?year - 1) + ?leaps + ?days + count(longer(?who)) + ?day
- ?date = 0001-01-01 + ?number - 1

### older(?who, ?date) if

- birthday(?who, ?date)
- today(?today)
- ?today > ?date

## Questions

- older(?who, ?date)
- birthday(?who, ?date)

## Checks

Eighty years are 29,219 or 29,220 days.

### birthday(?who, ?date) only if

- birth_date(?who, ?birth)
- ?date - ?birth >= 29219
- ?date - ?birth <= 29220

## Expectations

- [x] birthday(Pat, 2024-08-21)
- [x] birthday(Kim, 2028-02-29)
- [x] older(Pat, 2024-08-21)
- [ ] older(Kim, 2028-02-29)
```

## What eyemind concludes

```text
### older(?who, ?date)

- older(Pat, 2024-08-21)

### birthday(?who, ?date)

- birthday(Kim, 2028-02-29)
- birthday(Pat, 2024-08-21)
```

Pat turned 80 on 21 August 2024, so the answer is yes. Kim has to wait until 29 February 2028.

## What the proof establishes

The verdict is **checked**. The checker counts the days again. The check compares with the number of days since the birth.

## Try it

```sh
node bin/eyemind.js examples/age-md.md
node bin/eyemind.js --prove-and-check --to md examples/age-md.md
```

Change the limit to 82 and remove the expectations and the check. Pat is older than 82 as well, and Kim was not born in a year whose 82nd birthday has a 29 February: the page then counts on to 1 March 2030.
