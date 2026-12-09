# Train network from Amsterdam in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-jrl.jrl) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=train-network-jrl)

## The question

Which cities can you reach from Amsterdam by taking at least one train?
Which cities on the network are unreachable from there?

## Historical background

Tabling in logic programming records calls and their answers. A recursive
call that repeats a tabled call can consume answers from its table, which
supports searches such as reachability even when the network has cycles.
The trains between Amsterdam, Brussels and Paris exercise that case.
[SWI-Prolog manual on tabled execution](https://www.swi-prolog.org/pldoc/man?section=tabling)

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
jrl_result(reaches('Amsterdam', 'Amsterdam'))
jrl_result(reaches('Amsterdam', 'Brussels'))
jrl_result(reaches('Amsterdam', 'Lyon'))
jrl_result(reaches('Amsterdam', 'Paris'))
jrl_result(unreachable('Amsterdam', 'London'))
```

## What the proof establishes

The proof gives the call table for reachability and the empty answer to
the specific search for a route from Amsterdam to London. The checker
validates both against the rules and reports `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/train-network-jrl.jrl
node bin/eyemind.js --proof examples/train-network-jrl.jrl
node bin/eyemind.js --check-proof examples/proof/train-network-jrl.js examples/train-network-jrl.jrl
```
