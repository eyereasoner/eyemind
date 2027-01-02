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
