# Eight-point FFT in Logic Markdown

*Find the rhythms in eight samples in three rounds of adding and subtracting.*

[fft8-numeric-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/fft8-numeric-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fft8-numeric-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fft8-numeric-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fft8-numeric-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=fft8-numeric-md)

## The question

What are the eight complex frequency components of the ramp 0, 1, …, 7 and
of the alternating wave 1, −1, 1, −1, …, under the forward transform with
the factors exp(−2πikn/8) and no division by eight?

## Intuitive answer

The alternating wave gives one single peak of 8, in the middle, and the ramp gives 28 and seven smaller values. A
transform asks of each rhythm how much of it is in the signal, as your ear picks out the notes of a chord. Up, down,
up, down is one pure rhythm, so there is one peak. The trick for speed is to cut the eight samples into two times
four, and those again in two.

## Historical background

James Cooley and John Tukey published the radix-2 algorithm in "An Algorithm
for the Machine Calculation of Complex Fourier Series", *Mathematics of
Computation* 19 (1965). Michael Heideman, Don Johnson and Sidney Burrus showed
in "Gauss and the History of the Fast Fourier Transform", *IEEE ASSP
Magazine* (1984), that Carl Friedrich Gauss had used the same splitting
around 1805. Here the splitting is spelled out for eight points, in three rounds.
[Cooley–Tukey FFT algorithm](https://en.wikipedia.org/wiki/Cooley%E2%80%93Tukey_FFT_algorithm)

## What we tell eyemind

Each round puts two small results together into a larger one. Three rounds are enough for eight samples, as eight is 2 * 2 * 2.

```markdown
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
```

## What eyemind concludes

```text
### spectrum(?wave, ?k, ?real, ?imaginary)

- spectrum(alternating, 0, 0, 0)
- spectrum(alternating, 1, 0, 0)
- spectrum(alternating, 2, 0, 0)
- spectrum(alternating, 3, 0, 0)
- spectrum(alternating, 4, 8, 0)
- spectrum(alternating, 5, 0, 0)
- spectrum(alternating, 6, 0, 0)
- spectrum(alternating, 7, 0, 0)
- spectrum(ramp, 0, 28, 0)
- spectrum(ramp, 1, -4, 9.65685425)
- spectrum(ramp, 2, -4, 4)
- spectrum(ramp, 3, -4, 1.65685425)
- spectrum(ramp, 4, -4, 0)
- spectrum(ramp, 5, -4, -1.65685425)
- spectrum(ramp, 6, -4, -4)
- spectrum(ramp, 7, -4, -9.65685425)
```

The alternating wave has one peak of 8, in bin 4. The ramp has 28, its sum, in bin 0, and smaller values in all the others.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculation. The check adds all eight samples for each bin without any rounds, and finds the same.

## Try it

```sh
node bin/eyemind.js examples/fft8-numeric-md.md
node bin/eyemind.js --prove-and-check --to md examples/fft8-numeric-md.md
```

Replace the samples of `alternating` by 1, 0, 0, 0, 0, 0, 0, 0 and remove the expectations. One single click has as much of every rhythm: each bin is 1.
