# Stopping distances and available gaps in Logic Markdown

*Add the reaction distance to the braking distance and compare the sum with the gap ahead.*

[braking-distance-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/braking-distance-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/braking-distance-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/braking-distance-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/braking-distance-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=braking-distance-md)

## The question

A driver reacts in one second, and a car brakes on a level road with
constant friction and no air resistance. In four scenarios, at city speed
(13.9 m/s) on dry, wet and icy roads and at highway speed (27.8 m/s) with a
short gap, is the gap ahead long enough to stop?

## Intuitive answer

In the city on a dry and on a wet road it is. On ice and on the highway it is not. First you drive on for a second
before your foot is on the brake. Then the braking begins. Twice the speed takes four times as long a way to stop, and
on ice the tyres have hardly any grip. Add the two and lay the sum next to the gap.

## Historical background

The first edition of the UK Highway Code was published on 14 April 1931,
costing one penny. Its rule 126 today says never to get closer than the
overall stopping distance, and that the gap should be at least doubled on
wet roads and up to ten times greater on icy roads. The total stopping
distance is the perception-reaction distance plus the braking distance
v²/(2μg). The example computes both parts for each road.
[The Highway Code, Wikipedia](https://en.wikipedia.org/wiki/The_Highway_Code) · [The Highway Code, rules 103 to 158](https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158) · [Braking distance, Wikipedia](https://en.wikipedia.org/wiki/Braking_distance)

## What we tell eyemind

One rule holds the whole formula. The check uses the same physics the other way round: it starts from the gap and asks for the speed.

```markdown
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
```

## What eyemind concludes

```text
### stops(?situation)

- stops(city dry)
- stops(city wet)

### tooClose(?situation)

- tooClose(city ice)
- tooClose(highway short gap)

### meters(?situation, ?distance)

- meters(city dry, 26.222066)
- meters(city ice, 63.188265)
- meters(city wet, 38.544133)
- meters(highway short gap, 77.088265)
```

In the city the gap is long enough on a dry and on a wet road. On ice and on the highway it is not.

## What the proof establishes

The verdict is **checked**. The checker repeats each calculation with exact decimals. It establishes the distances in this model, and says nothing about
tires, slopes or drivers that differ from it.

## Try it

```sh
node bin/eyemind.js examples/braking-distance-md.md
node bin/eyemind.js --prove-and-check --to md examples/braking-distance-md.md
```

Change the reaction time to 1.2 and remove the expectation about the wet city road. That gap of 40 meters is then no longer enough, by about 1.3 meters.
