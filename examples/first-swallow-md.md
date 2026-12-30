<!-- A village notes when each observer sees a swallow. The earliest date of a
     year is the arrival, and the latest is the last sighting.
     It shows min and max over dates in Logic Markdown, and how to find who
     made the earliest observation. The observations are invented. -->

# When did the first swallow come?

Three observers keep a list. The **first swallow** of a year is the earliest
date that anybody wrote down.

## Facts

- seen(Ada, 2025, 2025-04-14)
- seen(Bo, 2025, 2025-04-09)
- seen(Cleo, 2025, 2025-09-21)
- seen(Ada, 2026, 2026-04-03)
- seen(Bo, 2026, 2026-04-11)
- seen(Cleo, 2026, 2026-09-28)

## Rules

### arrival(?year, ?first) if

- seen(?someone, ?year, ?day)
- ?first = min(?date for seen(?observer, ?year, ?date))

### firstSeenBy(?year, ?observer) if

- arrival(?year, ?first)
- seen(?observer, ?year, ?first)

The stay runs from the first to the last sighting.

### stay(?year, ?days) if

- arrival(?year, ?first)
- ?days = max(?date for seen(?observer, ?year, ?date)) - ?first

## Questions

- arrival(?year, ?first)
- firstSeenBy(?year, ?observer)
- stay(?year, ?days)

## Checks

Go through the list again. Nobody saw a swallow before the arrival.

### seen(?observer, ?year, ?day) only if

- arrival(?year, ?first)
- ?day >= ?first

Count the days of the stay from the arrival, and somebody saw a swallow then.

### stay(?year, ?days) only if

- arrival(?year, ?first)
- seen(?observer, ?year, ?last)
- ?first + ?days = ?last

The first date of the first observer is the first date of all.

### firstSeenBy(?year, ?observer) only if

- ?own = min(?date for seen(?observer, ?year, ?date))
- ?own = min(?date for seen(?anybody, ?year, ?date))

## Expectations

- [x] arrival(2025, 2025-04-09)
- [x] firstSeenBy(2026, Ada)
- [x] stay(2025, 165)
- [x] stay(2026, 178)
