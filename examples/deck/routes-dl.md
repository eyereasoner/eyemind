# Reachable stops in Datalog

*Follow a cycle and find the reachable terminus.*

[routes-dl.dl](https://github.com/eyereasoner/eyemind/blob/main/examples/routes-dl.dl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/routes-dl.dl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/routes-dl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/routes-dl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=routes-dl)

## The question

Where can a passenger go from the depot, and which of those stops has no onward train?

## Historical background

The [Soufflé tutorial](https://souffle-lang.github.io/tutorial) uses Datalog to
track which definitions can reach a point in a computer program. Station
links give us a small version of that graph problem, including a loop.

## What we tell eyemind

The first rule boards a train at the depot. The second takes another
train from any stop already reached. The last checks for the absence of
a departure, whatever its destination.

```datalog
// A train can return to the hub. Find every stop reachable from the
// depot and every terminus using recursion and a negative wildcard.

.decl leg(origin:symbol, destination:symbol)
.decl reachable(stop:symbol)
.decl terminus(stop:symbol)

leg("depot", "hub").
leg("hub", "pier").
leg("pier", "hub").
leg("pier", "beach").
leg("hub", "beach").
leg("airport", "city").

reachable(Y) :- leg("depot", Y).
reachable(Y) :- reachable(X), leg(X, Y).

// A terminus is reachable and has no outgoing leg to any stop.
terminus(X) :- reachable(X), !leg(X, _).
.output reachable
.output terminus
```

## What eyemind concludes

```text
reachable("beach").
reachable("hub").
reachable("pier").
terminus("beach").
```

## What the proof establishes

Two routes lead to the beach, which appears once. No departure from the beach is listed. The verdict is **checked**. The checker verifies the complete answers
against the Logic Script
clauses compiled from [Datalog](https://eyereasoner.github.io/eyemind/DL-SPEC).

## Try it

```sh
node bin/eyemind.js examples/routes-dl.dl
node bin/eyemind.js --prove-and-check examples/routes-dl.dl
```

Add `leg("beach", "hub").` The beach stays reachable and the terminus relation becomes empty.
