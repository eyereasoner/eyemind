# A beam that bends in Logic Markdown

*Twice the load is twice the stress, and a taller beam carries it easily.*

[beam-bending-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-md)

## The question

How does peak bending stress in a simply supported rectangular beam
change when the central point load doubles or the section gets taller?
The example compares four illustrative inputs with a stated stress limit.

## Intuitive answer

Twice the load gives twice the stress, and a taller beam gives much less. Lay a ruler across a gap and press on it. It
bends easily when it lies flat, and hardly when it stands on its edge. Height counts twice over. So the overloaded
floor, at 22500, goes over the limit, and the taller one stays well below it.

## Historical background

Galileo Galilei's last book, *Two New Sciences*, published in Leiden in
1638, treats the strength of materials as one of its two sciences. In it he
examines the resistance to fracture of beams of various sizes and
thicknesses, supported at one or both ends. The later Euler–Bernoulli beam
theory gives the bending stress σ = M·z/I used here to compare the beams.
[Two New Sciences, Wikipedia](https://en.wikipedia.org/wiki/Two_New_Sciences) · [Euler–Bernoulli beam theory, Wikipedia](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## What we tell eyemind

The height counts twice in the formula, so half as much height again makes the stress 1.5 times 1.5 = 2.25 times smaller.

```markdown
<!-- Four made-up beams carry a load in the middle. Shows a formula with a limit, and a comparison of two beams that differ in one thing. -->

# Will the beam hold?

Lay a ruler across a gap and press. Flat, it bends easily. **On its edge** it hardly does.

## Facts

Millimeters of length, newtons of load, and millimeters of width and height.

- beam("light shelf", 800, 1000, 40, 60)
- beam(floor, 3000, 5000, 50, 200)
- beam("overloaded floor", 3000, 10000, 50, 200)
- beam("taller floor", 3000, 5000, 50, 300)

Kilopascals.

- limit(12000)

## Rules

The moment is load times length over 4. Divide it by width times height squared over 6.

### stress(?beam, ?stress) if

- beam(?beam, ?length, ?load, ?width, ?height)
- ?stress = round(1500 * ?load * ?length / (?width * ?height ^ 2) * 1000) / 1000

### verdict(?beam, holds) if

- stress(?beam, ?stress)
- limit(?limit)
- ?stress <= ?limit

### verdict(?beam, "over the limit") if

- stress(?beam, ?stress)
- limit(?limit)
- ?stress > ?limit

### times(?beam, ?other, ?times) if

- stress(?beam, ?stress)
- stress(?other, ?less)
- beam(?beam, ?length, ?load, ?width, ?height)
- beam(?other, ?length, ?some, ?width, ?high)
- ?stress > ?less
- ?times = ?stress / ?less

## Questions

- stress(?beam, ?kilopascals)
- verdict(?beam, ?verdict)
- times(?beam, ?other, ?times)

## Checks

### stress(?beam, ?stress) only if

- beam(?beam, ?length, ?load, ?width, ?height)
- abs(?stress * ?width * ?height * ?height - 1500 * ?load * ?length) < 1000
- count(verdict(?beam, ?any)) = 1

### times(?beam, ?other, ?times) only if

- ?times > 1
- beam(?beam, ?length, ?load, ?width, ?height)
- beam(?other, ?length, ?some, ?width, ?high)

## Expectations

- [x] stress("light shelf", 8333.333)
- [x] stress(floor, 11250)
- [x] stress("overloaded floor", 22500)
- [x] stress("taller floor", 5000)
- [x] verdict(floor, holds)
- [x] verdict("overloaded floor", "over the limit")
- [x] times("overloaded floor", floor, 2)
- [x] times(floor, "taller floor", 2.25)
```

## What eyemind concludes

```text
### stress(?beam, ?kilopascals)

- stress(floor, 11250)
- stress(light shelf, 8333.333)
- stress(overloaded floor, 22500)
- stress(taller floor, 5000)

### verdict(?beam, ?verdict)

- verdict(floor, holds)
- verdict(light shelf, holds)
- verdict(overloaded floor, over the limit)
- verdict(taller floor, holds)

### times(?beam, ?other, ?times)

- times(floor, taller floor, 2.25)
- times(overloaded floor, floor, 2)
- times(overloaded floor, taller floor, 4.5)
```

Three beams hold. The overloaded floor has twice the stress of the floor and goes over the limit.

## What the proof establishes

The verdict is **checked**. The checker calculates the stress again, and the check multiplies it back. It is a formula for a simple beam, and no advice for a real floor.

## Try it

```sh
node bin/eyemind.js examples/beam-bending-md.md
node bin/eyemind.js --prove-and-check --to md examples/beam-bending-md.md
```

Change the height of the overloaded floor to 280 and remove the expectations. It carries twice the load now, and holds.
