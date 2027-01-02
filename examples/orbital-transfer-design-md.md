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
