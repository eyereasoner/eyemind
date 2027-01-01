# Diamond property under reflexive closure in Logical English

[diamond-property-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-pl-le)

---

## The question

When two steps leave one node, can their targets reach a common node
in one further step each? How do the answers change when each node
gets a self-step?

## Intuitive answer

For the fork that is joined, yes, and for the open one, no. You and a friend part at a crossing. Can you meet again
after one more step each? With a self-step you are also allowed to stand still. That helps when there was only one
road, because the one who is there can wait. It does not help when two roads run apart.

## Historical background

Marc Bezem formalized preservation of the diamond property under
reflexive closure as an example of coherent reasoning. The general
argument reduces to cases according to which steps are self-steps.
[Bezem's formalization in Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## What we tell eyemind

A fork includes two steps to the same target. In each finite relation
the program searches for a fork with no common successor. Reflexive
closure keeps the original steps and adds a self-step at each node.

For the general argument, if both branches use original steps, use the
join supplied by the original diamond property. If a branch stays put,
the target of the other branch is a join. It can reach itself by its
new self-step. This also covers two branches that both stay put.

## What eyemind concludes

| Relation | Original | Reflexive closure |
| --- | --- | --- |
| Joined fork | Holds | Holds |
| Lone edge | Fails | Holds |
| Open fork | Fails | Fails |

The joined fork's two distinct branches meet at `tip`.

```js
struct('le:answer', 'joins', 'joined fork', 'tip')
struct('le:answer', 'diamonds', 'lone edge', 'reflexive closure', 'holds')
```

## What the proof establishes

The proof is **checked** for all forks in the three finite fixtures.
The general preservation argument above applies to arbitrary relations.

## Try it

```sh
node bin/eyemind.js examples/diamond-property-en.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-en-le.jsonld examples/diamond-property-en.le
```

Add `left has an edge to right.` to the open fork. In the reflexive
closure, the fork can then join at `right`.
