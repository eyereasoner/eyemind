# River crossing in Prolog

*A search with a negation as its loop check finds both seven-crossing plans.*

[river-crossing-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-pl)

## The question

A farmer must take a wolf, a goat and a cabbage across a river in a boat that
holds the farmer and at most one of them. The wolf must never be left alone
with the goat, nor the goat with the cabbage. What are the shortest plans?

## Intuitive answer

There are two, of seven crossings each. The goat is the trouble, because it can stay with neither the wolf nor the
cabbage. So it goes first. The trick is to bring it *back* once, when the next one arrives. Whether that is the wolf
or the cabbage makes no difference, and hence two plans.

## Historical background

The wolf, goat and cabbage appear in problem 18 of the medieval collection
traditionally attributed to Alcuin. Later versions change the ferryman or the
banks but keep the constraint on what can be left together. Here the old
puzzle supplies a search whose loop check is a negation.
[Propositiones ad acuendos iuvenes, problem 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## What we tell eyemind

A state gives the banks of the farmer, wolf, goat and cabbage, in that order.
`safe/1` negates `unsafe/1`, and `crossing/3` moves between safe states.
`crossings/6` extends a route one crossing at a time, refusing a state it
has visited:

```prolog
crossings(State, Goal, Visited, [State | States], [Item | Moves], Cost) :-
    State \= Goal, crossing(State, Item, Next), \+ member(Next, Visited),
    crossings(Next, Goal, [Next | Visited], States, Moves, Before),
    Cost is Before + 1.
```

The demand for each next step rests on that negation, so eyemind decides
`member/2` by a search, which a finite list always ends.
`solution/2` takes the least cost with `aggregate_all(min(Value), ...)`
and then every route of that cost.

## What eyemind concludes

```text
% Answer 1
solution([goat, nothing, wolf, goat, cabbage, nothing, goat], 7).
solution([goat, nothing, cabbage, goat, wolf, nothing, goat], 7).
```

```js
struct('$pl:answer', 1, [['goat', 'nothing', 'wolf', 'goat', 'cabbage', 'nothing', 'goat'], 7])
struct('$pl:answer', 1, [['goat', 'nothing', 'cabbage', 'goat', 'wolf', 'nothing', 'goat'], 7])
```

Both plans take the goat over first and last; they differ in whether the wolf
or the cabbage crosses after the farmer first returns alone.

## What the proof establishes

The saved proof is **checked**: the minimum rests on the complete set of
routes, and each route on its crossings and the negations that kept it from
revisiting a state.

## Try it

```sh
node bin/eyemind.js examples/river-crossing-pl.pl
node bin/eyemind.js --check-proof examples/proof/river-crossing-pl.jsonld examples/river-crossing-pl.pl
```
