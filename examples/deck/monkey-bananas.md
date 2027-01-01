# The monkey and bananas

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/monkey-bananas.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/monkey-bananas.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/monkey-bananas.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/monkey-bananas.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=monkey-bananas)

## The question

Bananas hang at loc1, a monkey stands at loc2 and a box sits at loc3. The
monkey can walk, push the box, climb on or off it, and grab the bananas
when standing on the box beneath them. Which plans of at most five moves
get it the bananas?

## Intuitive answer

There are four. The shortest is the one you would think of: walk to the box, push it under the bananas, climb on it
and grab. The others do the same with one useless move added, such as a detour. eyemind tries plans of one move, of
two, and so on up to five, and keeps those that end with the bananas.

## Historical background

McCarthy and Hayes used the monkey and bananas in their 1969 paper on
reasoning about actions. They wrote the strategy as a sequence of actions,
"move the box under the bananas", "climb onto the box" and "reach for the
bananas", and a condition such as "The box is under the bananas" as a
property of a situation. The example keeps that view: a state records the
places of bananas, monkey and box, and a plan is a list of actions between
states.
[McCarthy and Hayes, Some Philosophical Problems from the Standpoint of Artificial Intelligence](https://www-formal.stanford.edu/jmc/mcchay69.pdf)

## What we tell eyemind

A state is a `list` of five items: the locations of the bananas, monkey
and box, then `y` or `n` for whether the monkey is on the box and whether
it holds the bananas. Facts state climbing on, climbing off and grabbing;
backward rules state pushing and walking to another location, which
`not_unify` tells apart from the current one. `reachable` follows legal
moves from state to state, and a goal is any state whose last item is
`y`. One forward `Rule` tries plans of one to five moves, shortest first,
and derives each plan that reaches a goal as a logical head.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/monkey-bananas)

## What eyemind concludes

There are four plans, the same as in the Logic Script example, derived in
the same order. The shortest has four moves: go to loc3, push the box to
loc1, climb on and grab.

```js
plan([go('loc3'), push('loc1'), 'climb_on', 'grab'])
plan([go('loc1'), go('loc3'), push('loc1'), 'climb_on', 'grab'])
plan([go('loc3'), push('loc1'), 'climb_on', 'grab', 'climb_off'])
plan([go('loc3'), push('loc2'), push('loc1'), 'climb_on', 'grab'])
```

## What the proof establishes

The proof lists the four derived plans and the firing of the forward rule
for each, with the call tables of the backward search from the initial
state to a goal. The
checker replays each firing against the program and reports
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/monkey-bananas.jsonld
node bin/eyemind.js --proof examples/monkey-bananas.jsonld
node bin/eyemind.js --check-proof examples/proof/monkey-bananas.jsonld examples/monkey-bananas.jsonld
```
