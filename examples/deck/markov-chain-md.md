# Three steps of a Markov chain in Logic Markdown

*Three tanks with pipes between them, and after each step together still one hundred percent.*

[markov-chain-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-md)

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

The next level of a tank is the sum of what flows in from all three. The rule uses a row only when its parts are together exactly 1.

```markdown
<!-- A system moves among three states by chance. Shows exact decimals in recursion with a counter, and a row that is refused because it is
     not complete. Historical source: Andrei Markov's study of Eugene Onegin, 1913. -->

# Where does the water go?

Three tanks have pipes between them. At each step **a fixed part** flows on.

## Facts

Plan, tank, and which part goes to alpha, to beta and to gamma.

- row(good, alpha, 0.8, 0.15, 0.05)
- row(good, beta, 0.1, 0.7, 0.2)
- row(good, gamma, 0.25, 0.25, 0.5)

In this plan a pipe of beta is missing something.

- row(leaking, alpha, 0.8, 0.15, 0.05)
- row(leaking, beta, 0.1, 0.7, 0.19)
- row(leaking, gamma, 0.25, 0.25, 0.5)

- start(good, 0.6, 0.3, 0.1)
- start(leaking, 0.6, 0.3, 0.1)

- steps(3)

## Rules

### valid(?plan, ?tank, ?a, ?b, ?c) if

- row(?plan, ?tank, ?a, ?b, ?c)
- min(?a, min(?b, ?c)) >= 0
- ?a + ?b + ?c = 1

### level(?plan, 0, ?a, ?b, ?c) if

- start(?plan, ?a, ?b, ?c)

### level(?plan, ?next, ?x, ?y, ?z) if

- level(?plan, ?n, ?u, ?v, ?w)
- valid(?plan, alpha, ?a, ?b, ?c)
- valid(?plan, beta, ?d, ?e, ?f)
- valid(?plan, gamma, ?g, ?h, ?i)
- steps(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?x = ?u * ?a + ?v * ?d + ?w * ?g
- ?y = ?u * ?b + ?v * ?e + ?w * ?h
- ?z = ?u * ?c + ?v * ?f + ?w * ?i

### refused(?plan, ?tank) if

- row(?plan, ?tank, ?a, ?b, ?c)
- not valid(?plan, ?tank, ?a, ?b, ?c)

## Questions

- level(good, ?step, ?alpha, ?beta, ?gamma)
- level(leaking, ?step, ?alpha, ?beta, ?gamma)
- refused(?plan, ?tank)

## Checks

No water is lost.

### level(?plan, ?step, ?a, ?b, ?c) only if

- ?a + ?b + ?c = 1
- min(?a, min(?b, ?c)) > 0

### refused(?plan, ?tank) only if

- row(?plan, ?tank, ?a, ?b, ?c)
- ?a + ?b + ?c != 1

## Expectations

- [x] level(good, 1, 0.535, 0.325, 0.14)
- [x] level(good, 2, 0.4955, 0.34275, 0.16175)
- [x] level(good, 3, 0.4711125, 0.3546875, 0.1742)
- [x] refused(leaking, beta)
```

## What eyemind concludes

```text
### level(good, ?step, ?alpha, ?beta, ?gamma)

- level(good, 0, 0.6, 0.3, 0.1)
- level(good, 1, 0.535, 0.325, 0.14)
- level(good, 2, 0.4955, 0.34275, 0.16175)
- level(good, 3, 0.4711125, 0.3546875, 0.1742)

### level(leaking, ?step, ?alpha, ?beta, ?gamma)

- level(leaking, 0, 0.6, 0.3, 0.1)

### refused(?plan, ?tank)

- refused(leaking, beta)
```

After three steps alpha has 0.4711125, beta 0.3546875 and gamma 0.1742. The leaking plan stops at step 0, and the page names the row of beta.

## What the proof establishes

The verdict is **checked**. The decimals are exact, and the check finds that together they are 1 at every step, and not nearly 1.

## Try it

```sh
node bin/eyemind.js examples/markov-chain-md.md
node bin/eyemind.js --prove-and-check --to md examples/markov-chain-md.md
```

Change `steps(3)` to `steps(8)`. The numbers get longer and change less and less.
