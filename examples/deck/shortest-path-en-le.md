# Shortest paths in Logical English

*Two minimum-cost routes, built as lists, survive a cycle.*

[shortest-path-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-pl-le)

## The question

A walker in the atrium can reach the harbor through the library, through the
garden or along a direct road. A return road from the library to the atrium
makes a cycle. Which routes take the least time?

## Intuitive answer

Two routes tie: through the library and through the garden, both ten minutes. The direct road looks shorter but takes
fifteen. Compare all routes, and keep those that no other one beats. The return road does not matter, because walking
in a circle never saves time.

## Historical background

Shortest-path methods have been studied in terms of weighted graphs since work
such as Dijkstra's 1959 paper. This example uses a small bound on route
length, so it can generate the possible routes first and ask for the minimum
over them.
[Dijkstra's original paper](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## What we tell eyemind

A route is the list of places it passes, such as `[atrium, library, harbor]`.
One rule takes a single road; the other takes a road to a middle place and a
route from there, never returning to its start (`the place is not in
the rest`), and puts the place in front of the rest with
`the route has the place as head before the rest`.

Logical English rules run backward, as Prolog runs them, so the number of
roads a route may use is part of the template and goes down by one on every
road. That bound ends the search around the cycle. A best route takes the
minimum time of all routes of at most four roads.

## What eyemind concludes

```text
% query best with scenario town
[atrium, library, harbor] is a best route from atrium to harbor in 10 minutes.
[atrium, garden, harbor] is a best route from atrium to harbor in 10 minutes.
```

```js
struct('le:answer', 'best', 'town', ['atrium', 'library', 'harbor'], 10)
struct('le:answer', 'best', 'town', ['atrium', 'garden', 'harbor'], 10)
```

The library and garden routes tie at ten minutes; the direct road takes
fifteen.

## What the proof establishes

The saved proof is **checked** against the compiled LS program. It establishes
both minimum-time answers among the routes of at most four roads, including
the minimum over every such route. It does not establish an optimum for an
unbounded graph or for a different set of roads.

## Try it

```sh
node bin/eyemind.js examples/shortest-path-en.le
node bin/eyemind.js --program examples/shortest-path-en.le > /tmp/shortest-path-en-le.js
node bin/eyemind.js --proof examples/shortest-path-en.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-en-le.jsonld examples/shortest-path-en.le
node bin/eyemind.js --explain examples/shortest-path-en.le
```

Change the direct road's time from 15 to 5: it becomes the sole best route.
Change both limits of 4 roads to 1: the direct fifteen-minute route is the only
candidate.
[Give each step a price](https://eyereasoner.github.io/eyemind/BOOK#81-give-each-step-a-price)
