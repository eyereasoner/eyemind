<!-- Two small programs divide by a value that they read. A sign analysis follows only whether the value
     can be negative, zero or positive. Shows recursion that ends when no new sign appears, and `not`
     on the finished result. Only whole numbers without overflow are modeled. -->

# Can this program divide by zero?

Nobody can try all numbers. But there are only **three signs**: negative, zero and positive.

One program counts down and then divides. The other one divides only when its value is positive.

## Facts

- sign(negative)
- sign(zero)
- sign(positive)

From here, to there, under which condition, and what happens to the value.

- step(countdown, start, left, "if negative", negate)
- step(countdown, start, right, "if not negative", keep)
- step(countdown, left, loop, always, keep)
- step(countdown, right, loop, always, keep)
- step(countdown, loop, body, "if positive", decrease)
- step(countdown, body, loop, always, keep)
- step(countdown, loop, divide, "if not positive", keep)

- step(guarded, start, left, "if negative", negate)
- step(guarded, start, right, "if not negative", keep)
- step(guarded, left, test, always, keep)
- step(guarded, right, test, always, keep)
- step(guarded, test, divide, "if positive", keep)
- step(guarded, test, stop, "if not positive", keep)

- passes(always, negative)
- passes(always, zero)
- passes(always, positive)
- passes("if negative", negative)
- passes("if not negative", zero)
- passes("if not negative", positive)
- passes("if positive", positive)
- passes("if not positive", negative)
- passes("if not positive", zero)

- makes(negate, negative, positive)
- makes(negate, zero, zero)
- makes(negate, positive, negative)

One less than a positive number is zero or still positive.

- makes(decrease, negative, negative)
- makes(decrease, zero, negative)
- makes(decrease, positive, zero)
- makes(decrease, positive, positive)

## Rules

### makes(keep, ?sign, ?sign) if

- sign(?sign)

Anything can come in.

### has(?program, start, ?sign) if

- step(?program, start, ?to, ?when, ?what)
- sign(?sign)

### has(?program, ?to, ?new) if

- has(?program, ?from, ?sign)
- step(?program, ?from, ?to, ?when, ?what)
- passes(?when, ?sign)
- makes(?what, ?sign, ?new)

### warning(?program) if

- has(?program, divide, zero)

### safe(?program) if

- has(?program, divide, ?sign)
- not has(?program, divide, zero)

## Questions

- has(?program, ?point, ?sign)
- warning(?program)
- safe(?program)

## Checks

Who gets to the division came through a condition that lets the sign pass.

### has(?program, divide, ?sign) only if

- step(?program, ?from, divide, ?when, keep)
- passes(?when, ?sign)
- has(?program, ?from, ?sign)

## Expectations

- [x] warning(countdown)
- [x] safe(guarded)
- [ ] safe(countdown)
- [ ] has(countdown, divide, positive)
- [ ] has(guarded, divide, negative)
- [ ] has(countdown, loop, negative)
- [x] has(guarded, stop, zero)
