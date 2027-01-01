# Eulerian circuit in Logical English

[eulerian-circuit-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-pl-le)

---

## The question

Can you start and finish at the same vertex while traversing every
undirected edge exactly once? The example compares a six-vertex network,
a chain and two disjoint triangles.

![Mind sees two paths at every stop. Quill asks how Mind will reach the other island. Each island has its own triangle of paths, with water between the islands.](../../assets/cartoons/euler-islands.svg)

<p aria-hidden="true"><em>Mind sees two paths at every stop. Quill asks how Mind will reach the other island. Each island has its own triangle of paths, with water between the islands.</em></p>

## Intuitive answer

In the first network, yes. In the other two, no. Each time you pass through a point, you use one edge to come in and
one to leave, so every point needs an even number of edges. The chain has loose ends, where you get stuck. The
triangles are each fine, but there is no way from the one to the other.

## Historical background

In 1735 Leonhard Euler told the Academy in St. Petersburg why nobody could
cross each of the seven bridges of Königsberg once. The argument counts the
bridges at each land mass. In a closed walk, each arrival at a vertex pairs
with a departure. The same parity condition is used here.
[Euler's original paper, Euler Archive](https://scholarlycommons.pacific.edu/euler-works/53/)

## What we tell eyemind

Each edge is listed once and gives adjacency in both directions. Starting
from one vertex, recursive reachability extends across adjacent edges.
The degree is the number of neighbors. For these simple graphs, Euler's
criterion says that all vertices incident to an edge must be reachable and
have even degree.

## What eyemind concludes

The six-vertex network has 11 edges and degrees 4, 4, 4, 4, 2 and 4.
The chain fails the degree test at both ends. The two triangles pass
the degree test and fail the connectivity test.

```js
struct('le:answer', 'circuits', 'six vertices', 'circuit exists')
```

## What the proof establishes

The proof is **checked**. It verifies the reachable vertices and degree
counts used in Euler's criterion. The answer certifies existence by the
criterion.

## Try it

```sh
node bin/eyemind.js examples/eulerian-circuit-en.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-en-le.jsonld examples/eulerian-circuit-en.le
```

Add an edge from `v3` to `v1` in the chain. It becomes a triangle and has a circuit.
