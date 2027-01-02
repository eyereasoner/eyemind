<!-- The series of Nilakantha: 3 + 4/(2*3*4) - 4/(4*5*6) + 4/(6*7*8) and so on. Shows recursion that
     carries a sum and a sign, and a bound for the error. -->

# How close to pi do you get with a few fractions?

Start with 3. Add a small fraction, subtract a smaller one, and go on.

## Facts

- start(3)
- last(11)

- asked(3)
- asked(7)
- asked(11)

## Rules

### partial(0, ?start, 1) if

- start(?start)

### partial(?next, ?sum, ?other) if

- partial(?n, ?before, ?sign)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last
- ?sum = ?before + 4 * ?sign / (2 * ?next * (2 * ?next + 1) * (2 * ?next + 2))
- ?other = 0 - ?sign

### near(?n, ?number) if

- asked(?n)
- partial(?n, ?sum, ?sign)
- ?number = round(1000000000000 * ?sum) / 1000000000000

## Questions

- near(?n, ?number)

## Checks

The sums jump over pi, each time by less. So the error is smaller than the next correction, and on the side of the sign.

### partial(?n, ?sum, ?sign) only if

- last(?last)
- ?n <= ?last
- ?sign * (pi - ?sum) > 0
- ?sign * (pi - ?sum) < 4 / ((2 * ?n + 2) * (2 * ?n + 3) * (2 * ?n + 4))

## Expectations

- [x] near(3, 3.145238095238)
- [x] near(7, 3.142071817072)
- [ ] near(0, 3)
- [x] near(11, 3.141736099261)
