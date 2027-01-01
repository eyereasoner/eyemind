# Markov-chain steps in Logical English

[markov-chain-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-pl-le)

---

## The question

A system moves among alpha, beta and gamma. Given an initial
distribution and three transition rows, how do the probabilities
change over the next three steps?

## Intuitive answer

Alpha goes from 60 to about 47 percent, beta from 30 to 35, and gamma from 10 to 17. Think of three tanks with water
and pipes between them. In each step a fixed part of each tank flows to the others. Together it stays 100 percent. If
a pipe is missing from the plan, you cannot calculate further, and eyemind stops there.

## Historical background

In 1913 Andrei Markov used the alternation of vowels and consonants in
Pushkin's *Eugene Onegin* to study chains of dependent events. Here each
transition depends on the current state and the rules propagate the
whole distribution. [Markov's study in English translation](https://www.cambridge.org/core/journals/science-in-context/article/abs/an-example-of-statistical-investigation-of-the-text-eugene-onegin-concerning-the-connection-of-samples-in-chains/EA1E005FA0BC4522399A4E9DA0304862)

## What we tell eyemind

Each row has three nonnegative integers that must sum to 100. At each
step the rules multiply the current row vector by the transition
matrix and multiply its denominator by 100. The weights and
denominator stay integers, so the probabilities are exact fractions.

## What eyemind concludes

| Step | Alpha | Beta | Gamma |
| --- | ---: | ---: | ---: |
| 0 | 60% | 30% | 10% |
| 1 | 53.5% | 32.5% | 14% |
| 2 | 49.55% | 34.275% | 16.175% |
| 3 | 47.11125% | 35.46875% | 17.42% |

The incomplete-row scenario returns only the initial distribution.

```js
struct('le:answer', 'steps', 'valid matrix', 3, [47111250, 35468750, 17420000], 100000000)
```

## What the proof establishes

The proof is **checked**. Each update uses three valid rows and the
previous step's exact weights.

## Try it

```sh
node bin/eyemind.js examples/markov-chain-en.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-en-le.jsonld examples/markov-chain-en.le
```

Change the incomplete beta row to `[10, 70, 20]`. It yields the same
four distributions as the valid scenario.
