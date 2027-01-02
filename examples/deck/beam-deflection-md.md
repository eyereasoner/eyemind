# Beam deflection in Logic Markdown

*A beam of 2.5 meters bends 3.90625 mm under its load, within the limit of 5 mm.*

[beam-deflection-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-deflection-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-deflection-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-deflection-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-deflection-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beam-deflection-md)

## The question

A beam 2.5 m long is fixed at one end and carries 1200 N at its free end. Its
Young's modulus is 200 GPa and the second moment of area of its cross-section
is 8 × 10⁻⁶ m⁴. How far does the free end bend, and does that stay within
5 mm?

## Intuitive answer

It bends about 3.9 mm, so it stays within 5. Think of a diving board. Twice the weight bends it twice as far, but a
board twice as long bends *eight* times as far. A stiffer material or a thicker beam bends less. The formula is just
that, with the numbers filled in.

## Historical background

Young's modulus, the stiffness E in the deflection formula, is named after
the British scientist Thomas Young, though Leonhard Euler developed the
concept in 1727 and Giordano Riccati experimented with it in 1782. The
Euler–Bernoulli beam theory, first stated around 1750, gives the end
deflection of a cantilever under an end load as PL³/(3EI). That is the
formula the example evaluates.
[Young's modulus, Wikipedia](https://en.wikipedia.org/wiki/Young%27s_modulus) · [Euler–Bernoulli beam theory, Wikipedia](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## What we tell eyemind

The formula stands on one line. It holds for a uniform beam that bends only a little and springs back.

```markdown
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
```

## What eyemind concludes

```text
### bends(?beam, ?millimeters)

- bends(demo, 3.90625)

### safe(?beam)

- safe(demo)
```

The beam bends a little less than 4 millimeters. That is within the limit.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculation with exact decimals, and the check finds the load of 1200 newtons back.

## Try it

```sh
node bin/eyemind.js examples/beam-deflection-md.md
node bin/eyemind.js --prove-and-check --to md examples/beam-deflection-md.md
```

Change the length to 3 meters and remove the expectations. The bend becomes 6.75 mm, which is too much.
