# Orbital transfer design in Logic Markdown

*Fly from the orbit of the Earth to that of Mars in 259 days, with two changes of speed.*

[orbital-transfer-design-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/orbital-transfer-design-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/orbital-transfer-design-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/orbital-transfer-design-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/orbital-transfer-design-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=orbital-transfer-design-md)

## The question

A spacecraft leaves Earth's orbit around the Sun for Mars's, on an ellipse
that touches both orbits. How much must its speed change in total, and how
long does the trip take? Only the Sun's gravity counts, the orbits are
circular and in one plane, and the speed changes are instantaneous.

## Intuitive answer

About 5.6 km/s in total, and some 259 days. You do not fly straight to Mars, for it moves and so do you. You speed up
a little, and your circle around the Sun becomes an oval that just touches the orbit of Mars. There you speed up once
more to stay there. In between you drift without fuel, and that takes time.

## Historical background

Walter Hohmann described this transfer in his 1925 book *Die
Erreichbarkeit der Himmelskörper* (The Attainability of Heavenly Bodies).
Between two coplanar circular orbits, it follows an ellipse tangent to
both, entered and left with one impulse each, and it often needs the least
speed change; a bi-elliptic transfer can need less when one orbit is much
larger than the other. The transfer takes half the ellipse's period. The
rule here computes that ellipse's two impulses and half its period.
[Hohmann transfer orbit](https://en.wikipedia.org/wiki/Hohmann_transfer_orbit)

## What we tell eyemind

First come the speeds on the circles and on the ellipse, then the two differences, and last the time for half a round.

```markdown
<!-- A Hohmann transfer between two circular orbits around the sun takes half an ellipse. Shows square
     roots and powers in a longer calculation. The gravity of the planets and the angle between their
     orbits are left out. -->

# How long does it take to fly to Mars?

Leave the orbit of the Earth with a push, glide along **half an ellipse**, and push again at Mars.

## Facts

The pull of the sun in km³/s², and the distances from the sun in km.

- sun(132712440018)
- orbit(Earth, 149597870.7)
- orbit(Mars, 227939200)

## Rules

### speed(?planet, ?circle) if

- orbit(?planet, ?distance)
- sun(?pull)
- ?circle = sqrt(?pull / ?distance)

The ellipse touches both orbits, so its half axis is the mean of both distances.

### axis(?axis) if

- orbit(Earth, ?near)
- orbit(Mars, ?far)
- ?axis = (?near + ?far) / 2

### ellipse(?planet, ?speed) if

- orbit(?planet, ?distance)
- axis(?axis)
- sun(?pull)
- ?speed = sqrt(?pull * (2 / ?distance - 1 / ?axis))

### push(?planet, ?change) if

- speed(?planet, ?circle)
- ellipse(?planet, ?speed)
- ?change = abs(?speed - ?circle)

### journey(?total, ?days) if

- push(Earth, ?first)
- push(Mars, ?second)
- axis(?axis)
- sun(?pull)
- ?total = round((?first + ?second) * 1000000) / 1000000
- ?days = round(pi * sqrt(?axis ^ 3 / ?pull) / 86400 * 1000000) / 1000000

## Questions

- journey(?total, ?days)

## Checks

Kepler's second law: near the sun you go faster, and distance times speed is the same at both ends.

### ellipse(Earth, ?fast) only if

- orbit(Earth, ?near)
- orbit(Mars, ?far)
- ellipse(Mars, ?slow)
- abs(?near * ?fast / (?far * ?slow) - 1) < 0.000000001

Kepler's third law: compare with the year of the Earth, which has 365.25 days or nearly so.

### journey(?total, ?days) only if

- orbit(Earth, ?near)
- axis(?axis)
- abs(2 * ?days / 365.25 - sqrt((?axis / ?near) ^ 3)) < 0.0005

## Expectations

- [x] journey(5.593588, 258.865827)
```

## What eyemind concludes

```text
### journey(?total, ?days)

- journey(5.593588, 258.865827)
```

The two pushes together are 5.6 km/s, and the flight takes almost 259 days.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculation. The checks use two laws of Kepler that the rules do not mention.

## Try it

```sh
node bin/eyemind.js examples/orbital-transfer-design-md.md
node bin/eyemind.js --prove-and-check --to md examples/orbital-transfer-design-md.md
```

Replace Mars by Jupiter: use `orbit(Jupiter, 778479000)`, and the name Jupiter everywhere. Remove the expectation. The flight then takes more than two years and a half.
