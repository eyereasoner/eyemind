# Rail connections

[Source](https://github.com/eyereasoner/eyemind/blob/main/examples/rail-connections-en.le) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rail-connections-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rail-connections-en-le.js) · [Check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rail-connections-en-le.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=rail-connections-en-le)

[All language versions](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-pt-le)

## The question

Which stations can a passenger reach from North?

## Historical background

Euler studied how connections between parts of Königsberg governed possible walks. Here, train connections govern possible journeys. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## What we tell eyemind

North has a direct train to Central, Central to South and West to South. A journey takes one train or extends a direct trip with another journey.

## What eyemind concludes

```text
North can reach Central.
North can reach South.
```

## What the proof establishes

The proof derives Central in one step and South via Central. The check report gives the verdict **checked**.

## Try it

```sh
node bin/eyemind.js examples/rail-connections-en.le
node bin/eyemind.js --check-proof examples/proof/rail-connections-en-le.js examples/rail-connections-en.le
```
