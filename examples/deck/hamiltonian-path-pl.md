# Hamiltonian paths in a small graph

*A finite rule over six positions and a tabled list helper find every path that visits each vertex once, and an aggregate counts them.*

[hamiltonian-path-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/hamiltonian-path-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/hamiltonian-path-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/hamiltonian-path-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/hamiltonian-path-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=hamiltonian-path-pl)

## The question

An undirected graph has six vertices, v1 to v6, and eleven edges. How many
paths visit every vertex exactly once, following an edge at every step, and
how does the path that starts v5, v1, v2, v3, v6 end?

## Intuitive answer

There are 120, and the path ends in v4. Think of a postman who has to visit six houses once each. At every house, go
on along a street to a house where you have not been yet. Stuck before all six are done? Then that route does not
count. Each route can also be walked backwards, so there are really 60.

## Historical background

William Rowan Hamilton devised the Icosian game in 1857: find a cycle along
the edges of a dodecahedron that visits each of its twenty vertices once.
Paths and cycles through every vertex of a graph carry his name. Here the
graph is small enough to list every such path and count them.
[Hamiltonian path](https://en.wikipedia.org/wiki/Hamiltonian_path) · [Icosian game](https://en.wikipedia.org/wiki/Icosian_game)

## What we tell eyemind

`adjacent/2` makes the edges undirected, and `hamiltonian_path/1` places a
vertex in each of six positions, each adjacent to the one before and not in
the prefix:

```prolog
hamiltonian_path([A, B, C, D, E, F]) :-
    vertex(A),
    vertex(B), adjacent(A, B), not_member(B, [A]),
    vertex(C), adjacent(B, C), not_member(C, [A, B]),
    ...
```

`not_member/2` is a tabled recursive helper over a list, using `\=`. The
query counts the paths with `aggregate_all(count, ...)`.

## What eyemind concludes

```text
% Answer 1
answer(1, [
    binding("Count", 120)
]).

% Answer 2
hamiltonian_path([v5, v1, v2, v3, v6, v4]).
```

A path and its reverse count separately, so the 120 directed paths are 60
routes up to reversal. The goal checks confirm the count, the path ending in
v4, and that neither a list that returns to v1 nor one that steps from v6 to
v5, which share no edge, is a Hamiltonian path.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, [120])
```

## What the proof establishes

The saved proof is **checked**: the count rests on the complete listing of
`hamiltonian_path/1`, each path on its edges and the `not_member` steps for
its prefixes, and the negative checks on those paths not being in the
listing.

## Try it

```sh
node bin/eyemind.js examples/hamiltonian-path-pl.pl
node bin/eyemind.js --proof examples/hamiltonian-path-pl.pl
node bin/eyemind.js --check-proof examples/proof/hamiltonian-path-pl.jsonld examples/hamiltonian-path-pl.pl
```
