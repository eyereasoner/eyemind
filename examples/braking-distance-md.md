<!-- A car's stopping distance is what it covers while the driver reacts, plus what it needs to
     brake. Four situations compare it with the gap ahead. The model has a level road, constant
     friction and no air resistance. Shows a longer calculation with exact decimals and `round`. -->

# Can the car stop in time?

A driver needs a second before the foot is on the brake. Only then does the braking begin.

## Facts

Gravity is in meters per second squared, and the reaction time in seconds.

- gravity(9.8)
- reactionTime(1)

Each situation has a speed in meters per second, a friction coefficient, and the gap ahead in meters.

- situation(city dry, 13.9, 0.8, 40)
- situation(highway short gap, 27.8, 0.8, 60)
- situation(city wet, 13.9, 0.4, 40)
- situation(city ice, 13.9, 0.2, 30)

## Rules

Twice the speed takes four times the distance to brake.

### distance(?situation, ?total) if

- situation(?situation, ?speed, ?friction, ?gap)
- gravity(?g)
- reactionTime(?time)
- ?friction > 0
- ?total = ?speed * ?time + ?speed ^ 2 / (2 * ?friction * ?g)

### stops(?situation) if

- distance(?situation, ?total)
- situation(?situation, ?speed, ?friction, ?gap)
- ?total <= ?gap

### tooClose(?situation) if

- distance(?situation, ?total)
- situation(?situation, ?speed, ?friction, ?gap)
- ?total > ?gap

Round to whole micrometers to show the distance.

### meters(?situation, ?rounded) if

- distance(?situation, ?total)
- ?rounded = round(?total * 1000000) / 1000000

## Questions

- stops(?situation)
- tooClose(?situation)
- meters(?situation, ?distance)

## Checks

Look at it from the other side. Drive on for a second, and see how fast you may still be going if
you have to stop in the rest of the gap.

### stops(?situation) only if

- situation(?situation, ?speed, ?friction, ?gap)
- gravity(?g)
- reactionTime(?time)
- ?speed ^ 2 <= 2 * ?friction * ?g * (?gap - ?speed * ?time)

Nobody who is too close could have stopped.

### tooClose(?situation) only if

- situation(?situation, ?speed, ?friction, ?gap)
- not stops(?situation)

The rounded distance is within a micrometer of the real one.

### meters(?situation, ?rounded) only if

- distance(?situation, ?total)
- abs(?rounded - ?total) < 0.000001

## Expectations

- [x] stops(city dry)
- [x] stops(city wet)
- [x] tooClose(highway short gap)
- [x] tooClose(city ice)
