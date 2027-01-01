# Gray code counter in Logical English

[gray-code-counter-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-pl-le)

---

## The question

A three-bit counter starts at `000`. On a high clock signal it takes the
next state computed by its logic gates. On a low signal it holds its state.
What sequence does it produce, and does every step in the full cycle change
exactly one bit?

## Intuitive answer

It goes 001, 011, 010, 110, 111, 101, 100 and back to 000, and yes, each step changes one bit. Think of three light
switches, of which you may flip only one at a time. So there is never a moment when two are half-way and somebody
reads a wrong number. When the clock is low, nobody touches the switches.

## Historical background

Frank Gray's 1953 pulse-code communication patent describes reflected
binary code, in which adjacent code words differ in one position. The
counter here uses the circuit from William F. Clocksin's case study on
clocked sequential circuits. Its trace lets us check the one-bit property
directly, including at wraparound. [Frank Gray, *Pulse code communication*](https://patents.google.com/patent/US2632058A/en) · [William F. Clocksin, *Clause and Effect*, chapter 8](https://link.springer.com/book/10.1007/978-3-642-58274-5)

## What we tell eyemind

The state is a list of three bits. The high-clock rule calculates the
circuit's AND, OR and NOT gates using multiplication, maximum and
subtraction from one. The low-clock rule returns the same state. A recursive
rule consumes one signal at a time and records the resulting state.

The one-bit check sums the absolute differences at the three positions of
each consecutive pair. The sum must be one on every step, including the
first move from the initial state.

## What eyemind concludes

Nine high signals produce `001 → 011 → 010 → 110 → 111 → 101 → 100 → 000 → 001`.
The eighth signal closes the cycle and the ninth starts it again. In the
intermittent run, the second and fourth signals are low, so those steps
repeat the previous state.

```js
struct('le:answer', 'one bit', 'counter runs', 'full cycle')
```

## What the proof establishes

The saved proof is **checked** for both traces and for the one-bit check on
the full cycle. The checker follows the same gate equations at each
transition and verifies which run satisfies the one-bit condition.

## Try it

```sh
node bin/eyemind.js examples/gray-code-counter-en.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-en-le.jsonld examples/gray-code-counter-en.le
```

Change the first signal of the full cycle to zero. Its first recorded state
is then `000`, and that run no longer has a one-bit change on every step.
