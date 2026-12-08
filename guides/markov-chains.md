# Exact Markov chains

*Updated 9 December 2026*

![Mind watches three jars labelled alpha, beta and gamma pass marbles to one another along arrows, and says: the totals always add up.](../assets/guides/markov-chains/01-jars.svg)

<p aria-hidden="true"><em>Mind watches three jars labelled alpha, beta and gamma pass marbles to one another along arrows, and says: the totals always add up.</em></p>

A Markov chain moves between states with fixed probabilities that depend
only on the current state. This guide writes a three-state chain in Logical
English, checks that each row of its matrix is a distribution, and follows
the probabilities step by step with exact integers instead of floats.
[Open Markov chain in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-en-le) ·
[Read the example deck](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## Historical background

Andrey Markov published his first paper on these chains in 1906. A
disagreement with Pavel Nekrasov motivated him: Markov wanted to show that
the law of large numbers does not need independence. In 1913 he studied the
distribution of vowels and consonants in the first 20,000 letters of
Pushkin's *Eugene Onegin*, in a lecture to the Academy of Sciences in St.
Petersburg on 23 January 1913. The title of the lecture speaks of the connection
of samples in chains. An English
translation by Gloria Custance and David Link appeared in *Science in
Context* in 2006.
[Markov chain, Wikipedia](https://en.wikipedia.org/wiki/Markov_chain) ·
[Andrey Markov, Wikipedia](https://en.wikipedia.org/wiki/Andrey_Markov) ·
[Markov's 1913 study in English](https://www.cambridge.org/core/journals/science-in-context/article/abs/an-example-of-statistical-investigation-of-the-text-eugene-onegin-concerning-the-connection-of-samples-in-chains/EA1E005FA0BC4522399A4E9DA0304862)

## Validate each row

Each state sends percent weights to alpha, beta and gamma. A row is valid
when its weights are not negative and sum to 100:

```text
S has valid row [A, B, C]
    if S sends percent weights [A, B, C] to alpha beta and gamma
    and A >= 0
    and B >= 0
    and C >= 0
    and A + B + C = 100.
```

The `incomplete row` scenario gives beta the row `[10, 70, 19]`, which sums
to 99. Beta has no valid row there, so no step after the first can be
computed, and only step 0 is reported.

## Keep the probabilities exact

![Checker multiplies a row of three weights by a three-by-three matrix of percentages, and the denominator grows by a factor of 100 at each step.](../assets/guides/markov-chains/02-exact.svg)

<p aria-hidden="true"><em>Checker multiplies a row of three weights by a three-by-three matrix of percentages, and the denominator grows by a factor of 100 at each step.</em></p>

Instead of fractions or floats, the distribution is a list of integer
weights over a total. Each step multiplies the weights by the matrix and
the total by 100, so nothing is rounded:

```text
at step 0 the probabilities have weights [60, 30, 10] out of 100.
at step 1 the probabilities have weights [5350, 3250, 1400] out of 10000.
at step 2 the probabilities have weights [495500, 342750, 161750] out of 1000000.
at step 3 the probabilities have weights [47111250, 35468750, 17420000] out of 100000000.
```

The weight of alpha after one step is 60 × 80 + 30 × 10 + 10 × 25 = 5350,
out of 100 × 100. Integers in eyemind are exact and of any size, so the
weights stay exact however many steps you ask for.

## Follow more steps

![Quill adds a fourth step to the list of steps to report, and a longer row of exact weights appears.](../assets/guides/markov-chains/03-more.svg)

<p aria-hidden="true"><em>Quill adds a fourth step to the list of steps to report, and a longer row of exact weights appears.</em></p>

The steps to report are facts. Add `4 is a step to report.` and run the
example again:

```text
at step 4 the probabilities have weights [4559087500, 3624981250, 1815931250] out of 10000000000.
```

The output also reports that the `steps` answers are no longer as expected,
because the scenario lists the four steps it was written for. The saved
proof checks the original answers:

```sh
node bin/eyemind.js --check-proof examples/proof/markov-chain-en-le.js examples/markov-chain-en.le
```
[Logical English in ten languages](logical-english.md) ·
[Proofs you can check](proofs.md)
