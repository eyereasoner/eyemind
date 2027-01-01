# A pendulum model with quantities

*Use a formula with dimensions, a measured length in centimetres, and two tolerances.*

[pendulum-model-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-model-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-model-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-model-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-model-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-model-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-pl-le)

## The question

A pendulum is 100 cm long and swings through a small angle. With an
acceleration of `9.81 m/s^2`, how close is its period to two seconds?

## Intuitive answer

Within about 6 thousandths of a second. So it passes the test of a hundredth and fails that of a thousandth. First
turn 100 centimetres into 1 metre, because the formula wants metres. Then fill in the length and the gravity. Whether
it is "good enough" depends on how strict you are, and not on the pendulum.

## Historical background

Christiaan Huygens's *Horologium Oscillatorium* (1673) describes a pendulum
clock for astronomical work and discusses sea trials. For a clock whose
timing would hold even when the size of the swing changed, he shaped the
pendulum's path into a cycloid. The quantity model here takes the familiar
small-angle approximation for a simple pendulum and asks how much its
computed period differs from a target.
[Huygens's preface, with the original scan](https://sourcelibrary.org/book/horologium-oscillatorium-1673-huygens/page/6953e59077f38f6761bf0ddc)

## What we tell eyemind

`L` is a length, `g` an acceleration, and `T` a time. Both inputs must be
positive. Dividing length by acceleration gives time squared, so taking
the square root gives a time. The compiler checks these dimensions before
running the formula. Its conversion rule uses the original `100 cm`
measurement and the factor `0.01` to obtain the length in metres.

```text
compute T : time = 2 * pi * sqrt(L / g)
```

## What eyemind concludes

```text
% query value T with scenario bench
quantity T is 2.0060666807106475 s.

% query checks with scenario bench
expectation 1 has status passed.
expectation 2 has status failed.
```

The error is about `0.00607 s`. It is within `0.01 s` of the target and
outside the tighter tolerance of `0.001 s`.

```js
struct('le:answer', 'value T', 'bench', 2.0060666807106475)
struct('le:answer', 'checks', 'bench', 1, 'passed')
struct('le:answer', 'checks', 'bench', 2, 'failed')
```

## What the proof establishes

The saved proof is **checked**. It follows the measurement through its
conversion rule, checks the positive inputs, and replays the calculation
and both tolerance results under the small-angle model.

## Try it

```sh
node bin/eyemind.js examples/pendulum-model-en.le
node bin/eyemind.js --program examples/pendulum-model-en.le > /tmp/pendulum-model.js
node bin/eyemind.js --check-proof examples/proof/pendulum-model-en-le.jsonld examples/pendulum-model-en.le
```

Change the length to `1 m` to get the same period. Then change `g` to
`9.81 m/s` to see the compiler point to the incompatible input unit.
[Quantity models](https://eyereasoner.github.io/eyemind/LE-SPEC#21-quantity-models) ·
[The pendulum calculation in Prolog](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-period-pl)
