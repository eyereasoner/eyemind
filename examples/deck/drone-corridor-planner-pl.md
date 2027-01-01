# Planning a drone corridor route

*Tabled recursion over compound states lists every bounded route that meets a belief and cost threshold.*

[drone-corridor-planner-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/drone-corridor-planner-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/drone-corridor-planner-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/drone-corridor-planner-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/drone-corridor-planner-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=drone-corridor-planner-pl)

## The question

A drone with a full battery and no permit must get from Gent to Oostende.
It can fly, take a train, charge, and buy permits, and the corridor from
Brugge needs a full battery and a permit. Each action has a duration, a
cost, a belief that it succeeds and a comfort score, all illustrative. With
at most seven actions, which plans have a belief above 0.94 and a cost
below 0.03?

## Intuitive answer

There are 17. Each plan carries an account along. With every step the time and the cost go up, and the chance that it
all succeeds goes down a little. The simplest plan flies to Brugge and then follows the public coastline. All plans
that stay within the two limits are on the list. Choosing among them is left to you.

## Historical background

Richard Fikes and Nils Nilsson developed STRIPS at SRI International in
1971. A STRIPS problem gives an initial state, a goal, and operators with
the conditions that must hold before they run and the conditions they make
true or false; a plan is a sequence of actions that leads from the initial
state to a goal state. The drone's flights, train link, charging stops and
permit purchases are such operators over a state of city, battery and
permit, and the fuel list bounds the length of a plan.
[Stanford Research Institute Problem Solver](https://en.wikipedia.org/wiki/Stanford_Research_Institute_Problem_Solver)

## What we tell eyemind

A state is `state(City, Battery, Permit)`, and each `step/7` fact moves
between states. A path uses one item of a seven-item fuel list per step,
adds durations and costs, and multiplies belief and comfort:

```prolog
path(From, To, Actions, Duration, Cost, Belief, Comfort, [_fuel|Fuelmid], Fuelout) :-
  step(From, Mid, Act, D1, C1, B1, M1),
  path(Mid, To, Restactions, D2, C2, B2, M2, Fuelmid, Fuelout),
  Actions = [Act | Restactions],
  (Duration is D1 + D2),
  (Cost is C1 + C2),
  (Belief is B1 * B2),
  (Comfort is M1 * M2).
```

`surviving_plan/8` starts the path in Gent with seven fuel items and keeps
the plans above the belief and below the cost threshold.

## What eyemind concludes

```text
% Answer 1
gps_plan(
    d1,
    plan(
        [fly_gent_brugge, public_coastline_brugge_oostende],
        2800.0,
        0.012,
        0.9602999999999999,
        0.9503999999999999,
        low,
        none,
        [t, t, t, t, t]
    )
).
```

eyemind lists 17 plans; the first flies to Brugge and follows the public
coastline, in 2800 seconds, leaving five fuel items unused. Every plan that
meets the thresholds is listed; none is picked as the best. The goal checks
confirm two of the plans, and that the corridor is no path for a drone
without a permit.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['d1', plan(['fly_gent_brugge', 'public_coastline_brugge_oostende'], 2800.0, …)])
```

## What the proof establishes

The saved proof is **checked**: each plan replays the path firings that
built it, step by step from Gent, with the sums and products recomputed,
and the negated check rests on the complete answers to its path call.

## Try it

```sh
node bin/eyemind.js examples/drone-corridor-planner-pl.pl
node bin/eyemind.js --proof examples/drone-corridor-planner-pl.pl
node bin/eyemind.js --check-proof examples/proof/drone-corridor-planner-pl.jsonld examples/drone-corridor-planner-pl.pl
```
