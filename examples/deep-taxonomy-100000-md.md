<!-- A ladder of a hundred thousand categories that all work in the same way. Shows jumps that double, and a large number as a sum of powers
     of two. -->

# How do you climb a hundred thousand levels in 34 steps?

Jump twice, and call that one jump. **Do it again**, with the larger jump. After sixteen times you jump 65,536 levels at once.

## Facts

- start(ind)
- top(100000)

## Rules

From any level you can rise one level. And if you can always jump so far, you can do it twice.

### jump(0, 1) if

- top(?top)

### jump(?next, ?far) if

- jump(?n, ?near)
- ?next = ?n + 1
- ?next <= 16
- ?far = 2 * ?near

Which jumps do we need? Every number is a sum of different powers of two.

### needed(?n, ?far) if

- jump(?n, ?far)
- top(?top)
- mod(?top, 2 * ?far) >= ?far

### not_needed(?n) if

- jump(?n, ?far)
- not needed(?n, ?far)

Go up, the small jumps first.

### climb(0, ?thing, 0) if

- start(?thing)

### climb(?next, ?thing, ?higher) if

- climb(?n, ?thing, ?level)
- needed(?jump, ?far)
- ?next = ?n + 1
- ?next <= 17
- ?jump = ?n
- ?higher = ?level + ?far

### climb(?next, ?thing, ?level) if

- climb(?n, ?thing, ?level)
- not_needed(?jump)
- ?next = ?n + 1
- ?next <= 17
- ?jump = ?n

### at_top(?thing) if

- climb(17, ?thing, ?level)
- top(?level)

## Questions

- at_top(?thing)
- needed(?n, ?far)

## Checks

The jumps that we need add up to the whole ladder.

### at_top(?thing) only if

- top(?top)
- ?top = sum(?far for needed(?n, ?far))

## Expectations

- [x] at_top(ind)
- [x] needed(16, 65536)
- [ ] needed(0, 1)
- [x] climb(6, ind, 32)
