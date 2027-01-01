# A railway network with cycles

[Source](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-en.le) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-en-le.jsonld) · [Check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-en-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=train-network-en-le)

[All language versions](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## The question

Which cities can you reach from Amsterdam? Can a trip return to Amsterdam?

## Intuitive answer

Brussels, Paris and Lyon, and yes, you can also return to Amsterdam. Follow the trains and tick off every city you
visit. When no train leads to a new city, you are done. London has no tick, so you cannot get there.

## Historical background

The first railway in the Netherlands opened in 1839 on the short stretch
between Amsterdam and Haarlem. Within eight years it reached The Hague and
Rotterdam. From then on a traveller could ask which cities a chain of trains
reaches. Mathematically that is the *transitive closure* of the direct
links, and the rules here compute it.
[Rail transport in the Netherlands](https://en.wikipedia.org/wiki/Rail_transport_in_the_Netherlands) · [Transitive closure](https://en.wikipedia.org/wiki/Transitive_closure)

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
