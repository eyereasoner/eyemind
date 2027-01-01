# A restricted route through a cycle

*A recursive rule that extends routes only by a link to Ada finds who reaches her, but not every path through the cycle.*

[paths-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/paths-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/paths-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/paths-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/paths-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=paths-pl)

## The question

Ada follows Ben, Ben follows Cara, and Cara follows Ada. Every link is a
route, and a route extends by one more link when that link ends at Ada. Who
reaches Ada?

## Intuitive answer

Cara and Ben. Cara follows Ada directly, and Ben does by way of Cara. They stand in a circle, so you would expect that
Ada reaches herself too. But a route grows here only by a last step that ends at Ada. Ada gets to Ben, and Ben does
not follow Ada directly, so there it ends.

## Historical background

Datalog became a separate area around 1977, when Hervé Gallaire and Jack
Minker organized a workshop on logic and databases; David Maier is credited
with coining the name. Its standard example derives `path` from `edge`
with a recursive rule, and evaluation repeats until a fixed point, so it
always terminates. This example restricts that recursive rule to links
that end at Ada, so it finds fewer paths through the cycle.
[Datalog](https://en.wikipedia.org/wiki/Datalog)

## What we tell eyemind

The second rule has the constant `ada` in its head, so it only extends
routes by a final link to Ada:

```prolog
reaches(From, To) :-
    follows(From, To).
reaches(From, ada) :-
    reaches(From, Via),
    follows(Via, ada).
```

Ada reaches Ben directly, but a route from Ada to Cara is never derived, so
nothing extends it back to Ada.

## What eyemind concludes

```text
% Answer 1
reaches(cara, ada).
reaches(ben, ada).
```

Cara reaches Ada directly, and Ben through Cara. The goal checks confirm
these two, the direct link from Ben to Cara, and that Ada does not reach
herself.

```js
struct('$pl:answer', 1, ['ben'])
```

## What the proof establishes

The saved proof is **checked**: Ben's route rests on his direct route to
Cara and Cara's link to Ada, and the negative check on the complete listing
of `reaches/2`, which has no `reaches(ada, ada)`.

## Try it

```sh
node bin/eyemind.js examples/paths-pl.pl
node bin/eyemind.js --proof examples/paths-pl.pl
node bin/eyemind.js --check-proof examples/proof/paths-pl.jsonld examples/paths-pl.pl
```
