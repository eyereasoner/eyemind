# Nitrogen dioxide per hour in Logic Markdown

*A row of hourly values, a limit, and two gaps of which only one has a reason.*

[nitrogen-dioxide-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-md)

## The question

Three fictional monitoring stations measure nitrogen dioxide every hour from 7 to 11 o'clock. Each station keeps its hourly values as one list of pairs, with `none` for an hour without a
measurement. Which hours are above the hourly limit value of 200 µg/m³, how often does that happen per station, what is the highest hourly value, and does a missing measurement coincide
with maintenance?

## Intuitive answer

Stationsplein and Havenkade are each above the limit twice, and Parkweg never. The highest value is 231, at
Stationsplein. Go along the row of hours and hold each value next to 200. An empty place is not a zero. It means that
we do not know. So for each gap the next question is why: at Stationsplein there was maintenance, and at Parkweg
nobody knows.

## Historical background

Directive 2008/50/EC sets an hourly limit value of 200 µg/m³ for nitrogen dioxide, which may not be exceeded more than 18 times per calendar year. The example counts only the exceedances of
one morning. [Directive 2008/50/EC](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

## What we tell eyemind

The condition `(?hour, ?value) in ?row` takes the pairs out of a row, one after the other. The text `none` is no number, so a rule first leaves it out.

```markdown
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
```

## What eyemind concludes

```text
### over(?station, ?hour, ?more)

- over(Havenkade, 9, 14)
- over(Havenkade, 10, 2)
- over(Stationsplein, 8, 5)
- over(Stationsplein, 9, 31)

### times(?station, ?number)

- times(Havenkade, 2)
- times(Parkweg, 0)
- times(Stationsplein, 2)

### highest(?station, ?value)

- highest(Havenkade, 214)
- highest(Parkweg, 81)
- highest(Stationsplein, 231)

### gap(?station, ?hour, ?reason)

- gap(Parkweg, 9, nobody knows)
- gap(Stationsplein, 10, maintenance)
```

Stationsplein and Havenkade are over the limit twice, and Parkweg never. The highest value is 231. The gap at Stationsplein was maintenance, and the one at Parkweg has no reason.

## What the proof establishes

The verdict is **checked**. The count of Parkweg is 0, which rests on a complete list, and not on a forgotten row.

## Try it

```sh
node bin/eyemind.js examples/nitrogen-dioxide-md.md
node bin/eyemind.js --prove-and-check --to md examples/nitrogen-dioxide-md.md
```

Change `maintenance(Parkweg, ())` to `maintenance(Parkweg, (9, 10))` and remove the expectations. Then the second gap has a reason too.
