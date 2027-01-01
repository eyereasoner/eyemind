# Beam bending in Logical English

[beam-bending-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-pl-le)

---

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

The central point load P on span L gives a peak bending moment of
`P * L / 4`. For width W and height H, the section modulus is
`W * H * H / 6`. The ratio gives stress. The program uses newtons and
millimeters, then converts the stress to kilopascals.

A verdict compares the exact numerator with the limit times the
denominator. Division supplies the displayed value.

## What eyemind concludes

| Beam | Peak stress (kPa) | Verdict |
| --- | ---: | --- |
| Light shelf | ≈ 8333.333 | Within limit |
| Base floor | 11250 | Within limit |
| Overloaded floor | 22500 | Over limit |
| Taller floor | 5000 | Within limit |

```js
struct('le:answer', 'stresses', 'loads', 'floor overload', 22500)
```

## What the proof establishes

The proof is **checked** against the stated dimensions, loads, limit
and central-load model.

## Try it

```sh
node bin/eyemind.js examples/beam-bending-en.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-en-le.jsonld examples/beam-bending-en.le
```

Set the base floor's limit to exactly 11250 kPa. The inclusive
comparison still gives `within limit`.
