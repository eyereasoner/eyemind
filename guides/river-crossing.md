# From river crossings to shortest routes

*Updated 9 December 2026*

![Quill stands on a riverbank with a wolf, a goat and a cabbage, a small boat waiting. Mind says: one passenger at a time, and nobody gets eaten.](../assets/guides/river-crossing/01-bank.svg)

<p aria-hidden="true"><em>Quill stands on a riverbank with a wolf, a goat and a cabbage, a small boat waiting. Mind says: one passenger at a time, and nobody gets eaten.</em></p>

A farmer must ferry a wolf, a goat and a cabbage across a river in a boat
that holds the farmer and one of them. Left alone, the wolf eats the goat and
the goat eats the cabbage. First find the fewest safe crossings. Then keep
the same idea of a bounded search and try it on roads where a single step
can take longer than two.
[Open River crossing in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-en-le) ·
[Read the example deck](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## Historical background

Problem 18 of the medieval puzzle collection attributed to Alcuin of York
gives one plan. The farmer takes the goat over first, brings it back after
ferrying the wolf, and goes back for it once the cabbage is across. Taking
the goat in the wrong direction for a while is what makes progress possible.
[Problem XVIII and its solution in Latin](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos#XVIII._PROPOSITIO_DE_HOMINE_ET_CAPRA_ET_LUPO.)

A similar complication appears in David H. D. Warren's 1974 report on
WARPLAN, written in early Prolog. In its three-block problem a block has
to come off another and go on the floor before the required stack can be
built. Written as a graph, each configuration is
a node and each permitted action is an edge. A plan is a path through
those configurations, just as a route is a path through places.
[Warren, *WARPLAN: A System for Generating Plans*, section 2](https://softwarepreservation.computerhistory.org/prolog/edinburgh/doc/Warren-WARPLAN_A_System_for_Generating_Plans-1974_06.pdf#page=7)

## Write a state as a list

A state lists the bank of the farmer, the wolf, the goat and the cabbage,
in that order. Everyone starts on the right bank, `[right, right, right,
right]`, and the goal is `[left, left, left, left]`. A repeated variable in a
pattern says that two of them are on the same bank: the farmer can take the
wolf only from the state `[F, F, G, C]`.

```text
a state moves to another state carrying wolf
    if the state = [F, F, G, C]
    and F is opposite a bank B
    and the other state = [B, B, G, C].
```

## Say when a state is safe

![Checker holds a list of four banks and stamps it safe when the farmer stands with the goat, or the goat is apart from both the wolf and the cabbage.](../assets/guides/river-crossing/02-safe.svg)

<p aria-hidden="true"><em>Checker holds a list of four banks and stamps it safe when the farmer stands with the goat, or the goat is apart from both the wolf and the cabbage.</em></p>

A state is safe when the farmer is with the goat, or when the goat is on a
bank of its own. The indentation groups the second alternative:

```text
a state is safe
    if the state = [F, W, G, C]
    and F = G
        or W is different from G
            and G is different from C.
```

Delete the condition `and the next state is safe` from the planning rule and
run the example again. The first plans now start with the farmer crossing
alone, leaving the wolf with the goat. The safety rule is what makes the
puzzle a puzzle.

## Search within a bound

![Mind follows two paths of seven boat trips across the river. Both start and end with the goat, and they differ in whether the wolf or the cabbage goes over first.](../assets/guides/river-crossing/03-plans.svg)

<p aria-hidden="true"><em>Mind follows two paths of seven boat trips across the river. Both start and end with the goat, and they differ in whether the wolf or the cabbage goes over first.</em></p>

A plan is the list of what each crossing carries. The planning rule takes
one safe step and asks for a plan for the rest with one crossing less, so
the search ends when the bound reaches zero:

```text
query plans is:
    which plan takes the crew from [right, right, right, right] to the left bank in at most 7 crossings.
```

```text
[goat, nothing, wolf, goat, cabbage, nothing, goat] takes the crew from [right, right, right, right] to the left bank in at most 7 crossings.
[goat, nothing, cabbage, goat, wolf, nothing, goat] takes the crew from [right, right, right, right] to the left bank in at most 7 crossings.
```

The first plan is the one in the Latin collection. The second brings the
cabbage over before the wolf. Lower the bound to 6 and there are no answers,
so seven crossings is the least. Raise it to 9 and longer plans can include
round trips. The proof checks the paths and the answers at the bound in the
original query.

```sh
node bin/eyemind.js --proof examples/river-crossing-en.le > proof.js
node bin/eyemind.js --check-proof proof.js examples/river-crossing-en.le
```

## Give each step a price

![Checker compares three ways from the atrium to the harbor. The direct road takes fifteen minutes. The routes through the library and the garden each take ten.](../assets/guides/river-crossing/04-road-times.svg)

<p aria-hidden="true"><em>Checker compares three ways from the atrium to the harbor. The direct road takes fifteen minutes. The routes through the library and the garden each take ten.</em></p>

Now the state is a place. A road gives a next place and a travel time. The
route program puts that next step together with the rest of the route,
just as the river program does, but adds the step's minutes to the rest's
minutes. Its four-road limit bounds the search, and its rule against
revisiting a place discards the loop back through the atrium. A separate
minimum then selects every route that ties for the least time.
[Open the town map in the playground](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-en-le) ·
[Read the shortest paths deck](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

The direct route uses one road and takes 15 minutes. The library route
takes `4 + 6` minutes and the garden route takes `3 + 7`. Both are best at
the four-road bound. Change both occurrences of `using at most 4 roads`
in the rule for `best route` to `using at most 1 roads`. Now the direct
route is the sole candidate, even though its travel time never changed.
The displayed expectation will need to change with the query result if
you keep that edit as a scenario.

Dijkstra's 1959 paper also asks for the least total length. It builds
shortest paths in order of distance from the start until the destination
is reached. The town example instead lists routes within its bound and
proves the minimum over that set. The cost and the set of allowable
routes are both part of the question the proof answers.
[Dijkstra, *A Note on Two Problems in Connexion with Graphs*](https://ir.cwi.nl/pub/9256/9256D.pdf#page=2)

```sh
node bin/eyemind.js --check-proof examples/proof/shortest-path-en-le.js examples/shortest-path-en.le
```

The river puzzle and the road example are available in all ten Logical
English languages. A different question on a graph is whether you can walk
every edge exactly once.
[Logical English in ten languages](logical-english.md) ·
[Walking every bridge once](eulerian-circuits.md)
