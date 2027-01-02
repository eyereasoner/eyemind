<!-- Turns zeta on the critical line into an ordinary wave, and looks at it at four heights. Shows how two signs say where a zero is,
     without calculating the zero itself. -->

# Is there a zero on the line?

You do not have to **hit** a zero to know that it is there. Be below it once, and above it once.

## Facts

The heights, in pairs around a zero.

- between(first, 14, 14.25)
- between(second, 20.9, 21.1)

- terms(28)

## Rules

All points have real part one half.

### point(?low, 0.5, ?low) if

- between(?zero, ?low, ?high)

### point(?high, 0.5, ?high) if

- between(?zero, ?low, ?high)

Borwein's trick: the series 1 - 1/2 + 1/3 - ... swings up and down, and with the right weights a few dozen terms are enough. The weights
come from whole numbers, added up one by one.

### weights(0, 1, 1) if

- terms(?most)

### weights(?next, ?larger, ?total) if

- weights(?n, ?term, ?sum)
- terms(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?larger = ?term * 4 * (?most + ?n) * (?most - ?n) / ((2 * ?n + 1) * (2 * ?n + 2))
- ?total = ?sum + ?larger

### weight(?n, ?weight) if

- weights(?n, ?term, ?sum)
- terms(?most)
- ?n < ?most
- weights(?most, ?last, ?all)
- ?weight = (-1) ^ ?n * (?all - ?sum) / ?all

Term n is a little arrow. Its length depends on the real part of s, and its direction on the height.

### arrow(?name, ?n, ?east, ?north) if

- point(?name, ?real, ?height)
- weight(?n, ?weight)
- ?log = ln(?n + 1)
- ?length = ?weight * exp(0 - ?real * ?log)
- ?east = ?length * cos(?height * ?log)
- ?north = 0 - ?length * sin(?height * ?log)

Put all arrows behind each other.

### path(0, ?name, 0, 0) if

- point(?name, ?real, ?height)

### path(?next, ?name, ?x, ?y) if

- path(?n, ?name, ?a, ?b)
- arrow(?name, ?n, ?east, ?north)
- terms(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?x = ?a + ?east
- ?y = ?b + ?north

From the swinging series to zeta itself: divide by 1 - 2 ^ (1 - s).

### zeta(?name, ?x, ?y) if

- terms(?most)
- path(?most, ?name, ?a, ?b)
- point(?name, ?real, ?height)
- ?c = 1 - 2 ^ (1 - ?real) * cos(?height * ln(2))
- ?d = 2 ^ (1 - ?real) * sin(?height * ln(2))
- ?x = (?a * ?c + ?b * ?d) / (?c * ?c + ?d * ?d)
- ?y = (?b * ?c - ?a * ?d) / (?c * ?c + ?d * ?d)

On this line there is an angle that turns every value of zeta onto one straight axis. Stirling's formula gives the angle.

### angle(?t, ?angle) if

- point(?t, ?real, ?height)
- ?angle = ?t / 2 * ln(?t / (2 * pi)) - ?t / 2 - pi / 8 + 1 / (48 * ?t) + 7 / (5760 * ?t ^ 3)

### wave(?t, ?value) if

- zeta(?t, ?x, ?y)
- angle(?t, ?angle)
- ?value = ?x * cos(?angle) - ?y * sin(?angle)

After the turn nothing should be left beside the axis.

### beside(?t, ?rest) if

- zeta(?t, ?x, ?y)
- angle(?t, ?angle)
- ?rest = ?x * sin(?angle) + ?y * cos(?angle)

Far from zero means: more than 0.01.

### sign(?t, below) if

- wave(?t, ?value)
- ?value < -0.01

### sign(?t, above) if

- wave(?t, ?value)
- ?value > 0.01

### zero(?name, ?low, ?high) if

- between(?name, ?low, ?high)
- sign(?low, ?a)
- sign(?high, ?b)
- ?a != ?b

### height(?t, ?value) if

- wave(?t, ?exact)
- ?value = round(10000 * ?exact) / 10000

## Questions

- zero(?name, ?low, ?high)
- sign(?t, ?sign)
- height(?t, ?value)

## Checks

The angle is right when nothing is left beside the axis.

### sign(?t, ?sign) only if

- beside(?t, ?rest)
- abs(?rest) < 0.000001

## Expectations

- [x] zero(first, 14, 14.25)
- [x] zero(second, 20.9, 21.1)
- [x] sign(14, below)
- [x] sign(14.25, above)
- [x] sign(20.9, above)
- [ ] sign(14, above)
- [ ] sign(14.25, below)
- [x] height(14, -0.1056)
