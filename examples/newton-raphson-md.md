<!-- Newton's method improves a guess by following the slope of a curve down to zero. Shows recursion with
     floating-point numbers, a counter, and a stop as soon as the value is small enough. -->

# Where does the curve cross zero?

Guess a number. Follow the slope of the curve to zero, and take that as the next guess.

## Facts

Three curves with a first guess: x² - 2, ln(x) - 1, and sin(x).

- guess(square, 0, 1)
- guess(logarithm, 0, 2)
- guess(sine, 0, 3)

- rounds(20)
- small(0.00000000000001)

## Rules

Each round uses the guess, the height of the curve there, and its slope. Stop when the height is almost zero.

### guess(square, ?next, ?better) if

- guess(square, ?n, ?x)
- rounds(?most)
- small(?small)
- ?height = ?x ^ 2 - 2
- abs(?height) >= ?small
- ?next = ?n + 1
- ?next <= ?most
- ?better = ?x - ?height / (2.0e0 * ?x)

### guess(logarithm, ?next, ?better) if

- guess(logarithm, ?n, ?x)
- rounds(?most)
- small(?small)
- ?height = ln(?x) - 1
- abs(?height) >= ?small
- ?next = ?n + 1
- ?next <= ?most
- ?better = ?x - ?height * ?x

### guess(sine, ?next, ?better) if

- guess(sine, ?n, ?x)
- rounds(?most)
- small(?small)
- ?height = sin(?x)
- abs(?height) >= ?small
- ?next = ?n + 1
- ?next <= ?most
- ?better = ?x - ?height / cos(?x)

### root(?curve, ?rounds, ?x) if

- guess(?curve, ?rounds, ?guess)
- ?rounds = max(?n for guess(?curve, ?n, ?any))
- ?x = round(1000000000000 * ?guess) / 1000000000000

## Questions

- root(?curve, ?rounds, ?x)

## Checks

Compare with the numbers that we know: the root of 2, e and pi.

### root(square, ?rounds, ?x) only if

- abs(?x - sqrt(2)) < 0.00000000001

### root(logarithm, ?rounds, ?x) only if

- abs(?x - e) < 0.00000000001

### root(sine, ?rounds, ?x) only if

- abs(?x - pi) < 0.00000000001

## Expectations

- [x] root(square, 5, 1.414213562373)
- [x] root(logarithm, 5, 2.718281828459)
- [x] root(sine, 3, 3.14159265359)
