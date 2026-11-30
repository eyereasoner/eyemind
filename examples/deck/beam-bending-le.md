# Beam bending in Logical English

[beam-bending-le.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-le.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-le.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-le.js) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-le.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-le)

---

## The question

How does peak bending stress in a simply supported rectangular beam
change when the central point load doubles or the section gets taller?
The example compares four illustrative inputs with a stated stress limit.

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
node bin/eyemind.js examples/beam-bending-le.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-le.js examples/beam-bending-le.le
```

Set the base floor's limit to exactly 11250 kPa. The inclusive
comparison still gives `within limit`.
