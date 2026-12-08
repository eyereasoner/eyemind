# Walking every bridge once

*Updated 9 December 2026*

![Mind stands on a riverbank in a city of islands and bridges, and asks: can I cross every bridge exactly once and come home?](../assets/guides/eulerian-circuits/01-bridges.svg)

<p aria-hidden="true"><em>Mind stands on a riverbank in a city of islands and bridges, and asks: can I cross every bridge exactly once and come home?</em></p>

Is there a walk that crosses every bridge of a city exactly once and returns
to where it started? Trying all walks soon gets out of hand. Euler found
that two simple tests answer the question. This guide writes them in
Logical English with counting, recursion and negation.
[Open Eulerian circuit in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-en-le) ·
[Read the example deck](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## Historical background

The city of Königsberg had seven bridges. Leonhard Euler showed that no walk
crosses each of them exactly once. He presented his work to the St. Petersburg Academy on 26 August 1735,
and it was published in 1741 as *Solutio problematis ad geometriam situs
pertinentis*. The problem laid the foundations of graph theory.
Its key observation is about parity: a closed walk leaves every land mass as
often as it arrives, so each land mass must touch an even number of bridges.
A closed walk over every edge exists if, and only if, the graph is connected
and every vertex has even degree, a result stated by Euler and later proved
by Carl Hierholzer.
[Seven Bridges of Königsberg, Wikipedia](https://en.wikipedia.org/wiki/Seven_Bridges_of_K%C3%B6nigsberg) ·
[Euler's paper, E53, Euler Archive](https://scholarlycommons.pacific.edu/euler-works/53/)

## Count the bridges at each vertex

A vertex's degree is the number of its neighbours. Each edge is listed once,
so one rule makes the edge work in both directions, and a count collects
the neighbours:

```text
X has degree D
    if X belongs to the graph
    and D is the count of each neighbor such that
        X is adjacent to the neighbor.

the graph has verdict odd degree
    if X has degree D
    and D mod 2 = 1.
```

## Check that every vertex can be reached

![Checker walks out from the starting vertex, ticking each vertex it reaches, and points at a second triangle that no tick ever reaches.](../assets/guides/eulerian-circuits/02-reach.svg)

<p aria-hidden="true"><em>Checker walks out from the starting vertex, ticking each vertex it reaches, and points at a second triangle that no tick ever reaches.</em></p>

Even degrees are not enough: two separate triangles have only even degrees,
but no single walk covers both. Reachability is recursive. The starting
vertex is reachable, and so is every neighbour of a reachable vertex. A
vertex of the graph that is not reachable makes the graph disconnected:

```text
the graph has verdict disconnected
    if X belongs to the graph
    and X is not reachable.
```

A circuit exists when neither verdict holds. Both tests are negations, and
eyemind evaluates them after it has finished deriving degrees and
reachability, so the answer does not depend on the order of the rules.

## Break the circuit with one more bridge

![Quill adds a bridge between two vertices. Two degrees turn odd, and the verdict changes from circuit exists to odd degree.](../assets/guides/eulerian-circuits/03-one-more.svg)

<p aria-hidden="true"><em>Quill adds a bridge between two vertices. Two degrees turn odd, and the verdict changes from circuit exists to odd degree.</em></p>

The example has three scenarios: six vertices with a circuit, an open chain
that fails the degree test, and two triangles that fail the connectivity
test. In the first scenario, add one more edge:

```text
    v5 is linked by an edge to v6.
```

Vertex v5 now has degree 3 and v6 has degree 5, so the verdict becomes
`the graph has verdict odd degree`, and the output reports that both queries
of that scenario are not as expected. The saved proof checks the original
answers:

```sh
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-en-le.js examples/eulerian-circuit-en.le
```
[Proof by cases in Logical English](proof-by-cases.md) ·
[Writing Logic Script](logic-script.md)
