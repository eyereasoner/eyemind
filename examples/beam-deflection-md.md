<!-- A cantilever beam is fixed at one end and carries a force at the other. Shows a formula with a
     power, exact decimals, and a check that solves the formula for the load. -->

# How far does the beam bend?

A beam sticks out of a wall for 2.5 meters. At its end hangs a load of 1200 newtons.

## Facts

- force(demo, 1200)
- reach(demo, 2.5)

The stiffness of steel in pascals, and of the shape of the beam in m^4.

- steel(demo, 200000000000)
- shape(demo, 0.000008)

- limit(demo, 5)

## Rules

Force times length cubed, over three times the stiffness. Times 1000 gives millimeters.

### bends(?beam, ?millimeters) if

- force(?beam, ?force)
- reach(?beam, ?length)
- steel(?beam, ?steel)
- shape(?beam, ?shape)
- ?millimeters = 1000 * ?force * ?length ^ 3 / (3 * ?steel * ?shape)

### safe(?beam) if

- bends(?beam, ?millimeters)
- limit(?beam, ?limit)
- ?millimeters <= ?limit

## Questions

- bends(?beam, ?millimeters)
- safe(?beam)

## Checks

Turn the formula around: the bend tells which load hangs there.

### bends(?beam, ?millimeters) only if

- force(?beam, ?force)
- reach(?beam, ?length)
- steel(?beam, ?steel)
- shape(?beam, ?shape)
- 3 * ?steel * ?shape * ?millimeters / 1000 = ?force * ?length * ?length * ?length

## Expectations

- [x] bends(demo, 3.90625)
- [x] safe(demo)
