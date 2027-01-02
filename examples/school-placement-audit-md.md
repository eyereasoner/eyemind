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
