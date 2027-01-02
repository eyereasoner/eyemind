# A school can look close on a map in Logic Markdown

*The nearest school on the map can be a long walk, and an audit finds a better one for three children.*

[school-placement-audit-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/school-placement-audit-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/school-placement-audit-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/school-placement-audit-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/school-placement-audit-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=school-placement-audit-md)

## The question

Four children, Ada, Bjorn, Clara and Davi, each have a few schools they could
attend. For every school we know three things: how far away it is in a
straight line on the map, how far the child would actually have to walk, and
where the family ranked it (1 is their first choice).

The provisional placement simply picks the school that is **nearest on the
map**, using the family's ranking only to break a tie. But a school can be
close as the crow flies and still be a long walk away, behind a river or a
motorway.

An audit looks at the walk instead. Walks over 2500 m do not count at all.
Among the rest, each school gets a score:

**walking metres + 600 × (preference rank − 1)**

so each step down the family's list costs as much as 600 m of extra walking.
The lowest score is recommended; schools that tie for lowest are all
recommended. A placement is flagged when its walk is over the limit, or when
the audit recommends a different school.

**Which placements survive the audit, and which are flagged?**

The figures are illustrative, and schools have unlimited places: each child's
options are judged alone, rather than seats being shared out.

## Intuitive answer

For three of the four children another school is better. Ada, Bjorn and Davi got the school that is nearest on the
map, but the walk to it is long, because a river or a motorway can be in the way. Measure the walk instead of the
straight line, and add what the family prefers. Only Clara's school stays the best.

## Historical background

In England, section 444(5) of the Education Act 1996 prescribes statutory
walking distances: 2 miles for a child under 8 and 3 miles for a child aged
8 or over. The Department for Education's statutory guidance says the route
measured must be the shortest one a child, accompanied as necessary, may
walk in reasonable safety, which is not necessarily the shortest by road.
The audit here applies the same idea: it judges schools by the walk, not by
the straight-line distance on a map.
[Travel to school for children of compulsory school age, Department for Education](https://assets.publishing.service.gov.uk/media/6a10649929bb11891b1cf096/Travel_to_school_for_children_of_compulsory_school_age.pdf) · [Home to school travel and transport guidance, GOV.UK](https://www.gov.uk/government/publications/home-to-school-travel-and-transport-guidance)

## What we tell eyemind

Two rules choose a school, each with its own measure. The flags then say where the two differ, and why.

```markdown
<!-- Four children were placed at the school that is nearest on the map. An audit measures the walk instead, and adds what the
     family prefers. Shows two ways to choose the best, side by side, and flags for the differences.
     The figures are illustrative. -->

# Is the nearest school really near?

On the map a school can be close. But **behind a river** it is a long walk.

## Facts

Child, school, meters on the map, meters to walk, and the place on the family's list.

- candidate(Ada, Centrum, 600, 3600, 2)
- candidate(Ada, Lindholmen, 1200, 1800, 1)
- candidate(Ada, Haga, 1800, 2200, 3)
- candidate(Bjorn, Centrum, 1100, 3100, 1)
- candidate(Bjorn, Backa, 1400, 2000, 2)
- candidate(Clara, Haga, 650, 800, 1)
- candidate(Clara, Centrum, 900, 1400, 2)
- candidate(Davi, Centrum, 1000, 2800, 2)
- candidate(Davi, Haga, 1300, 1600, 1)

- limit(2500)
- step(600)

## Rules

What happened: take the shortest line on the map.

### placed(?child, ?school) if

- candidate(?child, ?school, ?map, ?walk, ?place)
- ?map = min(?any for candidate(?child, ?other, ?any, ?far, ?rank))

What should happen: leave out walks that are too long. Each place lower on the list costs as much as 600 meters.

### score(?child, ?school, ?score) if

- candidate(?child, ?school, ?map, ?walk, ?place)
- limit(?limit)
- step(?step)
- ?walk <= ?limit
- ?score = ?walk + ?step * (?place - 1)

### better(?child, ?school, ?score) if

- score(?child, ?school, ?score)
- ?score = min(?any for score(?child, ?other, ?any))

### flag(?child, "the walk is too long") if

- placed(?child, ?school)
- candidate(?child, ?school, ?map, ?walk, ?place)
- limit(?limit)
- ?walk > ?limit

### flag(?child, "another school is better") if

- placed(?child, ?school)
- better(?child, ?other, ?score)
- ?other != ?school

### detour(?child, ?meters) if

- placed(?child, ?school)
- candidate(?child, ?school, ?map, ?walk, ?place)
- ?meters = ?walk - ?map

## Questions

- placed(?child, ?school)
- better(?child, ?school, ?score)
- flag(?child, ?reason)
- detour(?child, ?meters)

## Checks

Every child has one school, and the better one is never too far.

### placed(?child, ?school) only if

- count(placed(?child, ?any)) = 1
- candidate(?child, ?school, ?map, ?walk, ?place)
- ?map < 1101

### better(?child, ?school, ?score) only if

- candidate(?child, ?school, ?map, ?walk, ?place)
- ?walk <= 2500
- ?score - ?walk = 600 * ?place - 600

### detour(?child, ?meters) only if

- ?meters > 0
- placed(?child, ?school)

## Expectations

- [x] placed(Ada, Centrum)
- [x] better(Ada, Lindholmen, 1800)
- [x] better(Bjorn, Backa, 2600)
- [x] better(Clara, Haga, 800)
- [x] better(Davi, Haga, 1600)
- [x] flag(Bjorn, "the walk is too long")
- [x] flag(Davi, "another school is better")
- [ ] flag(Clara, "the walk is too long")
- [ ] flag(Clara, "another school is better")
- [x] detour(Ada, 3000)
- [x] detour(Clara, 150)
- [ ] detour(Ada, 400)
```

## What eyemind concludes

```text
### placed(?child, ?school)

- placed(Ada, Centrum)
- placed(Bjorn, Centrum)
- placed(Clara, Haga)
- placed(Davi, Centrum)

### better(?child, ?school, ?score)

- better(Ada, Lindholmen, 1800)
- better(Bjorn, Backa, 2600)
- better(Clara, Haga, 800)
- better(Davi, Haga, 1600)

### flag(?child, ?reason)

- flag(Ada, another school is better)
- flag(Ada, the walk is too long)
- flag(Bjorn, another school is better)
- flag(Bjorn, the walk is too long)
- flag(Davi, another school is better)
- flag(Davi, the walk is too long)

### detour(?child, ?meters)

- detour(Ada, 3000)
- detour(Bjorn, 2000)
- detour(Clara, 150)
- detour(Davi, 1800)
```

Ada, Bjorn and Davi were placed at Centrum, more than 2500 meters to walk. Only Clara's school stays. Bjorn's 2600 is a score and not a walk: 2000 meters, and 600 because Backa is second on the list.

## What the proof establishes

The verdict is **checked**. The checker confirms that no school of a child has a lower score. There is a place for everybody here, which real schools cannot promise.

## Try it

```sh
node bin/eyemind.js examples/school-placement-audit-md.md
node bin/eyemind.js --prove-and-check --to md examples/school-placement-audit-md.md
```

Change `step(600)` to `step(0)`, and remove the expectations and the checks. Only the walk counts then, and the schools stay the same: only Bjorn's score falls, to 2000.
