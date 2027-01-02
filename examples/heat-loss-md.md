<!-- A uniform wall between a room at 21 degrees Celsius and the outside at -4, in a steady state.
     Shows a chain of calculations and a limit. Air films and thermal bridges are left out. -->

# How much heat does the wall lose?

Inside it is warm, outside it freezes, and heat leaks through the wall.

## Facts

Meters, square meters, and watts per meter and degree.

- thickness(wall1, 0.2)
- area(wall1, 12)
- conducts(wall1, 0.8)

- inside(wall1, 21)
- outside(wall1, -4)

- high(1000)

## Rules

### difference(?wall, ?degrees) if

- inside(?wall, ?in)
- outside(?wall, ?out)
- ?degrees = ?in - ?out

Each degree of difference drives this many watts through the wall.

### leak(?wall, ?watts) if

- thickness(?wall, ?meters)
- area(?wall, ?area)
- conducts(?wall, ?k)
- ?watts = ?k * ?area / ?meters

### loss(?wall, ?watts) if

- difference(?wall, ?degrees)
- leak(?wall, ?each)
- ?watts = ?degrees * ?each

### excessive(?wall) if

- loss(?wall, ?watts)
- high(?limit)
- ?watts > ?limit

## Questions

- difference(?wall, ?degrees)
- leak(?wall, ?watts)
- loss(?wall, ?watts)
- excessive(?wall)

## Checks

Go back from the heat to the temperature outside.

### loss(?wall, ?watts) only if

- inside(?wall, ?in)
- thickness(?wall, ?meters)
- area(?wall, ?area)
- conducts(?wall, ?k)
- outside(?wall, ?out)
- ?in - ?watts * ?meters / (?k * ?area) = ?out

## Expectations

- [x] loss(wall1, 1200)
- [x] excessive(wall1)
