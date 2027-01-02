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
