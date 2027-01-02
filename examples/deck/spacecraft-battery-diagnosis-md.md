# Spacecraft battery diagnosis in Logic Markdown

*Four signs together mean that a battery will overheat, and a second sensor confirms it.*

[spacecraft-battery-diagnosis-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/spacecraft-battery-diagnosis-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/spacecraft-battery-diagnosis-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/spacecraft-battery-diagnosis-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/spacecraft-battery-diagnosis-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=spacecraft-battery-diagnosis-md)

## The question

A spacecraft battery pack reads 78 degrees Celsius, rising 4.2 degrees a
minute, with a cell imbalance of 0.19 volts, and a current of 32 amperes
through 0.015625 ohms against 12 watts of cooling. A redundant sensor reads
76 degrees. What is the diagnosis, and what should be done?

## Intuitive answer

It is an early sign of thermal runaway, and the pack should be isolated and cooled. It is 18 degrees too hot, it makes
16 watts of heat while only 12 can leave, and it warms up fast. It is a bath that fills faster than it drains. A
second sensor says the same, so it is not just a broken thermometer.

## Historical background

On 2 November 2006 NASA's Mars Global Surveyor turned to an angle that
exposed one of its two batteries to direct sunlight. The battery
overheated, and this ultimately led to the depletion of both batteries. The
review board found that the spacecraft's programmed safety response did not
make sure its orientation was thermally safe, and that procedures were
insufficient to catch the errors. The rules here check temperature limits
too, and recommend a response only when a redundant sensor confirms them.
[Report reveals likely causes of Mars spacecraft loss, NASA JPL, 2007](https://www.jpl.nasa.gov/news/report-reveals-likely-causes-of-mars-spacecraft-loss/)

## What we tell eyemind

One rule compares every measurement with its limit. The danger needs all signs, and the action needs a second opinion.

```markdown
<!-- A battery pack of a spacecraft sends its measurements. Shows a diagnosis that needs four signs at once, and an
     action that also needs a second sensor. All values and limits are illustrative. -->

# Is this battery in danger?

One warm battery is no disaster. Warm, warming up, out of balance and poorly cooled: **that** is.

## Facts

- measured(pack1, temperature, 78)
- measured(pack1, rise, 4.2)
- measured(pack1, current, 32)
- measured(pack1, resistance, 0.015625)
- measured(pack1, imbalance, 0.19)

- backup(pack1, 76)

- limit(temperature, 60)
- limit(rise, 1.5)
- limit(imbalance, 0.08)

- cooling(pack1, 12)

## Rules

### over(?pack, ?what, ?much) if

- measured(?pack, ?what, ?value)
- limit(?what, ?most)
- ?value > ?most
- ?much = ?value - ?most

Current squared times resistance gives the heat in watts.

### heating(?pack, ?watts) if

- measured(?pack, current, ?amperes)
- measured(?pack, resistance, ?ohms)
- ?watts = ?amperes ^ 2 * ?ohms

### danger(?pack) if

- over(?pack, temperature, ?a)
- over(?pack, rise, ?b)
- over(?pack, imbalance, ?c)
- heating(?pack, ?watts)
- cooling(?pack, ?capacity)
- ?watts > ?capacity

Do not act on one sensor alone.

### isolate(?pack) if

- danger(?pack)
- backup(?pack, ?temperature)
- limit(temperature, ?most)
- ?temperature > ?most

## Questions

- over(?pack, ?what, ?much)
- heating(?pack, ?watts)
- danger(?pack)
- isolate(?pack)

## Checks

Both sensors are too hot, and the cooling falls short.

### isolate(?pack) only if

- measured(?pack, temperature, ?first)
- backup(?pack, ?second)
- min(?first, ?second) > 60
- heating(?pack, ?watts)
- ?watts > 12

Exactly three limits are passed.

### danger(?pack) only if

- cooling(?pack, ?capacity)
- count(over(?pack, ?what, ?much)) = 3

## Expectations

- [x] over(pack1, temperature, 18)
- [x] heating(pack1, 16)
- [x] danger(pack1)
- [x] isolate(pack1)
```

## What eyemind concludes

```text
### over(?pack, ?what, ?much)

- over(pack1, imbalance, 0.11)
- over(pack1, rise, 2.7)
- over(pack1, temperature, 18)

### heating(?pack, ?watts)

- heating(pack1, 16)

### danger(?pack)

- danger(pack1)

### isolate(?pack)

- isolate(pack1)
```

The pack makes 16 watts of heat, and the cooling takes away 12. All signs are there, so isolate the pack and cool it.

## What the proof establishes

The verdict is **checked**. The checker repeats each comparison. The page says what follows from the limits; it does not control a spacecraft.

## Try it

```sh
node bin/eyemind.js examples/spacecraft-battery-diagnosis-md.md
node bin/eyemind.js --prove-and-check --to md examples/spacecraft-battery-diagnosis-md.md
```

Change the second sensor to `backup(pack1, 40)` and remove the expectations. The danger is still there, but the page no longer says to isolate the pack.
