# Train network from Amsterdam

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=train-network)

## The question

Which cities can you reach from Amsterdam by taking at least one train?
Which cities on the network are unreachable from there?

## Intuitive answer

All of them except London. From Amsterdam you reach Brussels, Paris and Lyon, and there is also a way back to
Amsterdam. Follow the trains and tick off every city you visit. When no train leads to a new city, you are done, and
whatever has no tick cannot be reached.

## Historical background

On 4 June 1996 Thalys began running fast trains between Paris, Brussels and
Amsterdam, three of the cities in this example. A network that runs both
ways is full of loops, which can trap a naive recursive search. David H. D.
Warren described a way out in an unpublished note of 1975: remember the
questions already asked. Tamaki and Sato worked the idea out for logic
programs, and it became known as tabling.
[Thalys](https://en.wikipedia.org/wiki/Thalys) · [Tabled logic programming](https://en.wikipedia.org/wiki/Tabling)

## What we tell eyemind

The program states the same cities and directed train legs as the Logical
English example. `reaches` is tabled and works backward along one or more
train legs. The second query binds a network city before asking whether
there is no route to it. [Logical English version](https://eyereasoner.github.io/eyemind/examples/deck/train-network-en-le)

## What eyemind concludes

The two formats report the same reachable cities and the same unreachable
city. You can return to Amsterdam by taking two trains. Brussels, Paris
and Lyon are reachable, and London is unreachable from Amsterdam.

```js
reaches('Amsterdam', 'Amsterdam')
reaches('Amsterdam', 'Brussels')
reaches('Amsterdam', 'Lyon')
reaches('Amsterdam', 'Paris')
ls_result(unreachable('Amsterdam', 'London'))
```

## What the proof establishes

The proof gives the call table for reachability and the empty answer to
the specific search for a route from Amsterdam to London. The checker
validates both against the rules and reports `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/train-network.jsonld
node bin/eyemind.js --proof examples/train-network.jsonld
node bin/eyemind.js --check-proof examples/proof/train-network.jsonld examples/train-network.jsonld
```
