# Heat loss through a wall in Logic Markdown

*A large wall loses 1200 watts when it is 25 degrees colder outside.*

[heat-loss-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/heat-loss-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heat-loss-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heat-loss-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heat-loss-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=heat-loss-md)

## The question

A wall 0.2 meters thick, with an area of 12 square meters and a
conductivity of 0.8 W/(m K), separates a room at 21 degrees Celsius from the
outside at -4. How much heat does it lose, and is that above 1000 watts?

## Intuitive answer

It loses 1200 watts, so yes. Heat leaks through a wall as water through a dike. The higher the difference between the
two sides and the larger the wall, the more gets through. The thicker the wall, the less. Here it is 25 degrees warmer
inside, and the wall is large and not very thick.

## Historical background

Joseph Fourier stated that the heat flow through a body is proportional to
its temperature gradient in *Théorie analytique de la chaleur* (1822). For a
flat wall in steady state that law gives the resistance L / (k A) that the
example computes.
[Fourier's law](https://en.wikipedia.org/wiki/Thermal_conduction#Fourier's_law)

## What we tell eyemind

The wall lets 48 watts through for each degree. Twenty-five degrees make 25 times as much.

```markdown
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
```

## What eyemind concludes

```text
### difference(?wall, ?degrees)

- difference(wall1, 25)

### leak(?wall, ?watts)

- leak(wall1, 48)

### loss(?wall, ?watts)

- loss(wall1, 1200)

### excessive(?wall)

- excessive(wall1)
```

The wall loses 1200 watts, above the limit of 1000 that this page calls high.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculations, and the check goes back from the heat to the -4 degrees outside.

## Try it

```sh
node bin/eyemind.js examples/heat-loss-md.md
node bin/eyemind.js --prove-and-check --to md examples/heat-loss-md.md
```

Make the wall twice as thick and remove the expectations. The loss is halved to 600 watts.
