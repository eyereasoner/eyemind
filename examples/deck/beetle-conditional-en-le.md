# Beetle and conditional choices in Logical English

*Three vehicles need inspection, even when two checks must be combined within a single case.*

[beetle-conditional-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-conditional-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-conditional-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-conditional-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-conditional-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-conditional-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional)

## The question

Does the Beetle need inspection when its colour determines the test?
What about a van whose test depends on both colour and finish?
And what if a truck needs two checks together?

## Intuitive answer

All three vehicles need an inspection, although we cannot say which test it will be. Whatever the Beetle's colour is,
some test follows. For the van every combination of colour and finish leads to a test. The truck needs two checks at
once, and in every combination both of them arrive together.

## Historical background

Gentzen’s 1935 account of natural deduction lets an argument use
a temporary assumption and retain an implication when the assumption
is discharged. Here green is the condition under which we can reason
about matte and glossy. It stays in the conclusion of that argument
as the premise of an implication.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. `it is
certain that` asks what holds in every case, and `it is open whether` shows
a case without the sentence. Every vehicle is green or blue. The Beetle is a
compact car, and its colour decides which finishes there are and which test
it needs. Each test calls for an inspection. For the van, the two tests
alternate. Read across either row or down either column and you will find
both tests. | Van | Matte | Glossy | | --- | --- | --- | | Green | Paint
test | Coating test | | Blue | Coating test | Paint test | A blue truck
always needs inspection. A green truck can be matte or glossy. Matte calls
for texture and thickness checks, glossy for shine and adhesion checks. Each
complete pair requires inspection. Neither check alone suffices.

```text
% Three vehicles need inspection, even when two checks must be combined within
% a single case.

the target language is: prolog.

the templates are:
    *a car* is compact.
    *a car* is a van.
    *a car* is a truck.
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is matte.
    *a car* is glossy.
    *a car* is metallic.
    *a car* is pearl.
    *a car* needs a paint test.
    *a car* needs a coating test.
    *a car* needs a texture check.
    *a car* needs a thickness check.
    *a car* needs a shine check.
    *a car* needs an adhesion check.
    *a car* needs an inspection.

the knowledge base inspection includes:
% The compact beetle needs one test per colour. The van needs different tests
% in adjacent cells of its colour and finish table. The truck needs two checks
% together. Which vehicles must we inspect?
beetle is compact.
van is a van.
truck is a truck.

a car is a vehicle
    if the car is compact
    or the car is a van
    or the car is a truck.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

a car is matte or the car is glossy
    if the car is a van.

% The finishes of a compact car depend on its colour, and so does the test.
a car is matte or the car is glossy
    if the car is compact
    and the car is green.

a car is metallic or the car is pearl
    if the car is compact
    and the car is blue.

a car needs a paint test
    if the car is compact
    and the car is green
    and the car is matte.

a car needs a paint test
    if the car is compact
    and the car is green
    and the car is glossy.

a car needs a coating test
    if the car is compact
    and the car is blue
    and the car is metallic.

a car needs a coating test
    if the car is compact
    and the car is blue
    and the car is pearl.

% For a van the two tests alternate.
a car needs a paint test
    if the car is a van
    and the car is green
    and the car is matte.

a car needs a coating test
    if the car is a van
    and the car is green
    and the car is glossy.

a car needs a coating test
    if the car is a van
    and the car is blue
    and the car is matte.

a car needs a paint test
    if the car is a van
    and the car is blue
    and the car is glossy.

% Each of these tests calls for an inspection.
a car needs an inspection
    if the car needs a paint test
    or the car needs a coating test.

% A truck needs two checks at once, unless it is blue.
a car needs an inspection
    if the car is a truck
    and the car is blue.

a car is matte or the car is glossy
    if the car is a truck
    and the car is green.

a car needs a texture check
    if the car is a truck
    and the car is green
    and the car is matte.

a car needs a thickness check
    if the car is a truck
    and the car is green
    and the car is matte.

a car needs an inspection
    if the car needs a texture check
    and the car needs a thickness check.

a car needs a shine check
    if the car is a truck
    and the car is green
    and the car is glossy.

a car needs an adhesion check
    if the car is a truck
    and the car is green
    and the car is glossy.

a car needs an inspection
    if the car needs a shine check
    and the car needs an adhesion check.

% What holds in every case is certain, and an open case shows a car without
% the property that is asked about.
query inspection is:
    it is certain that which car needs an inspection.

query coating is:
    it is open whether which car needs a coating test, as in which case.
```

## What eyemind concludes

```text
% query inspection
it is certain that beetle needs an inspection.
it is certain that van needs an inspection.
it is certain that truck needs an inspection.

% query coating
it is open whether beetle needs a coating test, as in [beetle is green, beetle is matte, beetle needs a paint test, beetle needs an inspection, it is never the case that beetle is blue, it is never the case that beetle needs a coating test].
it is open whether van needs a coating test, as in [van is green, van is matte, van needs a paint test, van needs an inspection, it is never the case that van is blue, it is never the case that van is glossy, it is never the case that van needs a coating test].
```

## What the proof establishes

All three inspections are certain. Naming a specific test would go beyond
the evidence. A green and matte car needs no coating test, whether it is the
Beetle or the van. The truck has no coating test in any rule, so it does
not appear there.

For the truck, both checks of a pair follow from the same colour and finish.
In every case with a green truck one complete pair is present.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-conditional-en.le
node bin/eyemind.js --prove-and-check examples/beetle-conditional-en.le
node bin/eyemind.js --explain examples/beetle-conditional-en.le
```

Swap thickness and adhesion between the two finishes of the truck. Each
finish still calls for two checks, but neither gives a complete pair. Only
the truck’s inspection is no longer certain.
