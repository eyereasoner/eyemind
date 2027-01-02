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
