<!-- Three made-up stations measure the air every hour. Shows a row of measurements as a list of pairs, a count and a maximum, and a gap that is
     no zero. The limit is that of Directive 2008/50/EC for nitrogen dioxide in one hour. -->

# When was the air too dirty?

Each station has one row of values. Where there is **none**, nobody measured.

## Facts

Pairs of an hour and a value, in micrograms per cubic meter.

- row(Stationsplein, ((7, 148), (8, 205), (9, 231), (10, none), (11, 187)))
- row(Parkweg, ((7, 64), (8, 81), (9, none), (10, 77), (11, 70)))
- row(Havenkade, ((7, 176), (8, 199), (9, 214), (10, 202), (11, 168)))

- maintenance(Stationsplein, (10))
- maintenance(Parkweg, ())
- maintenance(Havenkade, ())

- limit(200)

## Rules

### cell(?station, ?hour, ?value) if

- row(?station, ?row)
- (?hour, ?value) in ?row

### measured(?station, ?hour, ?value) if

- cell(?station, ?hour, ?value)
- ?value != none

### over(?station, ?hour, ?more) if

- measured(?station, ?hour, ?value)
- limit(?limit)
- ?value > ?limit
- ?more = ?value - ?limit

### times(?station, ?number) if

- row(?station, ?row)
- ?number = count(over(?station, ?hour, ?more))

### highest(?station, ?value) if

- row(?station, ?row)
- ?value = max(?any for measured(?station, ?hour, ?any))

### gap(?station, ?hour, maintenance) if

- cell(?station, ?hour, none)
- maintenance(?station, ?hours)
- ?hour in ?hours

### gap(?station, ?hour, "nobody knows") if

- cell(?station, ?hour, none)
- maintenance(?station, ?hours)
- ?hour not in ?hours

## Questions

- over(?station, ?hour, ?more)
- times(?station, ?number)
- highest(?station, ?value)
- gap(?station, ?hour, ?reason)

## Checks

Every hour has a value or a gap, and never both.

### cell(?station, ?hour, ?value) only if

- count(measured(?station, ?hour, ?any)) + count(gap(?station, ?hour, ?reason)) = 1

### highest(?station, ?value) only if

- cell(?station, ?hour, ?value)
- ?value < 232

## Expectations

- [x] over(Stationsplein, 8, 5)
- [x] over(Stationsplein, 9, 31)
- [x] over(Havenkade, 9, 14)
- [x] over(Havenkade, 10, 2)
- [x] times(Parkweg, 0)
- [x] times(Stationsplein, 2)
- [x] highest(Stationsplein, 231)
- [x] highest(Parkweg, 81)
- [x] highest(Havenkade, 214)
- [x] gap(Stationsplein, 10, maintenance)
- [x] gap(Parkweg, 9, "nobody knows")
