# When did the first swallow come? in Logic Markdown

*The earliest and latest dates in the lists of three observers give the arrival and the stay of the swallows.*

[first-swallow-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/first-swallow-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/first-swallow-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/first-swallow-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/first-swallow-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=first-swallow-md)

## The question

Three people write down when they see a swallow. When did the first one arrive, who
saw it, and how long did the swallows stay?

## Intuitive answer

In 2026 Ada saw the first one, on 3 April, and the swallows stayed 178 days. The year before it was Bo, on 9 April.
Lay the three lists side by side and look for the earliest date and the latest one. The time in between is the stay.
One more observer could still find an earlier one, so you need all the lists.

## Historical background

In 1736 Robert Marsham began to note the first signs of the year on an
estate in Norfolk: [the first snowdrops, swallows and butterflies](https://www.robertmarsham.co.uk/about-robert-marsham/indications-of-spring/),
the first leaves of thirteen trees, the first cuckoo. The Royal Society's journal
[published the table](https://publicdomainreview.org/essay/from-snowdrop-to-nightjar/)
in 1789. After Marsham's death in 1797 the family continued the record until
1958, which makes it the longest of its kind in the United Kingdom. Each entry is
what this page computes: the earliest date among all observations.

## What we tell eyemind

`min(?date for seen(?observer, ?year, ?date))` is the earliest date of a year,
and `max` gives the latest. Two dates subtract to a number of days. To find who
saw the first swallow, a second rule looks up the date that the first one found.

```markdown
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
```

## What eyemind concludes

```text
### arrival(?year, ?first)

- arrival(2025, 2025-04-09)
- arrival(2026, 2026-04-03)

### firstSeenBy(?year, ?observer)

- firstSeenBy(2025, Bo)
- firstSeenBy(2026, Ada)

### stay(?year, ?days)

- stay(2025, 165)
- stay(2026, 178)
```

The page also has checks, which look at the results in a second way:

```text
- [x] seen(?observer, ?year, ?day): holds for 6 answers, shares only seen
- [x] stay(?year, ?days): holds for 2 answers, shares the rules of arrival
- [x] firstSeenBy(?year, ?observer): holds for 2 answers, shares only seen
```

## What the proof establishes

The verdict is **checked**. That a date is the earliest depends on all the
others. The checker collects the dates of each year again and compares them.

## Try it

```sh
node bin/eyemind.js examples/first-swallow-md.md
node bin/eyemind.js --explain examples/first-swallow-md.md
node bin/eyemind.js --prove-and-check --to md examples/first-swallow-md.md
```

Cleo finds an older note. Add `seen(Cleo, 2025, 2025-04-02)` and remove the
Expectations section. The arrival of 2025 moves to 2 April, Cleo made
the first observation, and the stay becomes 172 days.
