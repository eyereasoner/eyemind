<!-- The fast Fourier transform of eight samples. Shows recursion that combines two smaller results in each round, with sines and
     cosines, and a check that adds up everything in the slow way. -->

# Which rhythm is in the signal?

Up, down, up, down is one pure rhythm. A straight ramp is a mix of all of them. **How much** of each is in there?

## Facts

- sample(ramp, 0, 0)
- sample(ramp, 1, 1)
- sample(ramp, 2, 2)
- sample(ramp, 3, 3)
- sample(ramp, 4, 4)
- sample(ramp, 5, 5)
- sample(ramp, 6, 6)
- sample(ramp, 7, 7)

- sample(alternating, 0, 1)
- sample(alternating, 1, -1)
- sample(alternating, 2, 1)
- sample(alternating, 3, -1)
- sample(alternating, 4, 1)
- sample(alternating, 5, -1)
- sample(alternating, 6, 1)
- sample(alternating, 7, -1)

- rounds(3)

## Rules

In round 0 every sample is a signal of its own. In each round, two signals that are interleaved become one of double length.
So the distance between their samples is 4, then 2, then 1.

### bins(?wave, 0, ?place, 0, ?value, 0) if

- sample(?wave, ?place, ?value)

The second one is turned by an angle first. Adding gives the first half of the bins, and subtracting gives the second half.

### bins(?wave, ?next, ?place, ?k, ?real, ?imaginary) if

- bins(?wave, ?n, ?place, ?k, ?a, ?b)
- bins(?wave, ?n, ?other, ?k, ?c, ?d)
- rounds(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?other = ?place + 2 ^ (2 - ?n)
- ?place < 2 ^ (2 - ?n)
- ?angle = pi * ?k / 2 ^ ?n
- ?real = ?a + ?c * cos(?angle) + ?d * sin(?angle)
- ?imaginary = ?b + ?d * cos(?angle) - ?c * sin(?angle)

### bins(?wave, ?next, ?place, ?bin, ?real, ?imaginary) if

- bins(?wave, ?n, ?place, ?k, ?a, ?b)
- bins(?wave, ?n, ?other, ?k, ?c, ?d)
- rounds(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?other = ?place + 2 ^ (2 - ?n)
- ?place < 2 ^ (2 - ?n)
- ?bin = ?k + 2 ^ ?n
- ?angle = pi * ?k / 2 ^ ?n
- ?real = ?a - ?c * cos(?angle) - ?d * sin(?angle)
- ?imaginary = ?b - ?d * cos(?angle) + ?c * sin(?angle)

### spectrum(?wave, ?k, ?real, ?imaginary) if

- rounds(?most)
- bins(?wave, ?most, 0, ?k, ?a, ?b)
- ?real = round(100000000 * ?a) / 100000000
- ?imaginary = round(100000000 * ?b) / 100000000

## Questions

- spectrum(?wave, ?k, ?real, ?imaginary)

## Checks

The slow way: for each bin, turn every sample by its own angle and add all eight.

### spectrum(?wave, ?k, ?real, ?imaginary) only if

- sample(?wave, ?k, ?any)
- abs(sum(?x * cos(pi * ?k * ?n / 4) for sample(?wave, ?n, ?x)) - ?real) < 0.0000001
- abs(sum(?x * sin(pi * ?k * ?n / 4) for sample(?wave, ?n, ?x)) + ?imaginary) < 0.0000001

## Expectations

- [x] spectrum(ramp, 0, 28, 0)
- [x] spectrum(ramp, 1, -4, 9.65685425)
- [x] spectrum(ramp, 2, -4, 4)
- [x] spectrum(ramp, 3, -4, 1.65685425)
- [x] spectrum(ramp, 4, -4, 0)
- [x] spectrum(ramp, 7, -4, -9.65685425)
- [x] spectrum(alternating, 4, 8, 0)
- [x] spectrum(alternating, 1, 0, 0)
- [x] spectrum(alternating, 5, 0, 0)
