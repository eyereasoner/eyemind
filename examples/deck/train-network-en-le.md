# A railway network with cycles

[Source](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-en.le) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-en-le.jsonld) · [Check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-en-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=train-network-en-le)

[All language versions](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## The question

Which cities can you reach from Amsterdam? Can a trip return to Amsterdam?

## Historical background

Work by Roy and Warshall on transitive closure gives a way to find all connections obtained by combining direct links. This example expresses the same reachability relation as rules. [Floyd–Warshall](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm)

## What we tell eyemind

Trains run both ways between Amsterdam and Brussels and between Brussels and Paris. Paris has a train to Lyon and London has a train to Paris.

## What eyemind concludes

```text
Amsterdam reaches Brussels.
Amsterdam reaches Amsterdam.
Amsterdam reaches Paris.
Amsterdam reaches Lyon.
London is unreachable from Amsterdam.
```

## What the proof establishes

The verdict **checked** verifies the reachability closure, including a round trip to Amsterdam. London is the only city outside that closure.

## Try it

```sh
node bin/eyemind.js examples/train-network-en.le
node bin/eyemind.js --check-proof examples/proof/train-network-en-le.jsonld examples/train-network-en.le
```
