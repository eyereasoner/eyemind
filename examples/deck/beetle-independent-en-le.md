# Beetle and 64 cars in Logical English

*Each of 64 cars needs inspection regardless of its colour, with a separate choice per car.*

[beetle-independent-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-independent-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-independent-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-independent-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-independent-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-independent-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent)

## The question

How much work is recorded when the same uncertainty occurs on 64 cars?

## Intuitive answer

Ten steps per car, so 640 for all of them. Each car is a small puzzle of its own, and the colour of one says nothing
about another. So eyemind solves 64 small puzzles one by one. Anyone who put all colours together first would face
more than 18 quintillion combinations.

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) showed how binary clauses can be processed by combining
pairs. This fleet illustrates a further simplification. Facts about
different cars have no common proposition on which to resolve.

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. `it is
certain that` asks what holds in every case. Every car is green or blue, and
each colour requires an inspection. The variable is the same throughout each
rule, so the colour of car 7 cannot affect car 8.

```text
% Each of 64 cars needs inspection regardless of its colour, with a separate
% choice per car.

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* needs an inspection.

the knowledge base fleet includes:
% Can we issue inspection orders for the whole fleet without recording a
% single colour? Each name identifies one car.
car1 is a vehicle.
car2 is a vehicle.
car3 is a vehicle.
car4 is a vehicle.
car5 is a vehicle.
car6 is a vehicle.
car7 is a vehicle.
car8 is a vehicle.
car9 is a vehicle.
car10 is a vehicle.
car11 is a vehicle.
car12 is a vehicle.
car13 is a vehicle.
car14 is a vehicle.
car15 is a vehicle.
car16 is a vehicle.
car17 is a vehicle.
car18 is a vehicle.
car19 is a vehicle.
car20 is a vehicle.
car21 is a vehicle.
car22 is a vehicle.
car23 is a vehicle.
car24 is a vehicle.
car25 is a vehicle.
car26 is a vehicle.
car27 is a vehicle.
car28 is a vehicle.
car29 is a vehicle.
car30 is a vehicle.
car31 is a vehicle.
car32 is a vehicle.
car33 is a vehicle.
car34 is a vehicle.
car35 is a vehicle.
car36 is a vehicle.
car37 is a vehicle.
car38 is a vehicle.
car39 is a vehicle.
car40 is a vehicle.
car41 is a vehicle.
car42 is a vehicle.
car43 is a vehicle.
car44 is a vehicle.
car45 is a vehicle.
car46 is a vehicle.
car47 is a vehicle.
car48 is a vehicle.
car49 is a vehicle.
car50 is a vehicle.
car51 is a vehicle.
car52 is a vehicle.
car53 is a vehicle.
car54 is a vehicle.
car55 is a vehicle.
car56 is a vehicle.
car57 is a vehicle.
car58 is a vehicle.
car59 is a vehicle.
car60 is a vehicle.
car61 is a vehicle.
car62 is a vehicle.
car63 is a vehicle.
car64 is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

a car needs an inspection
    if the car is green.

a car needs an inspection
    if the car is blue.

% What holds in every case is certain.
query inspection is:
    it is certain that which car needs an inspection.
```

## What eyemind concludes

These are the first three answers and the last one.

```text
% query inspection
it is certain that car1 needs an inspection.
it is certain that car2 needs an inspection.
it is certain that car3 needs an inspection.
it is certain that car4 needs an inspection.
it is certain that car5 needs an inspection.
it is certain that car6 needs an inspection.
it is certain that car7 needs an inspection.
it is certain that car8 needs an inspection.
it is certain that car9 needs an inspection.
it is certain that car10 needs an inspection.
it is certain that car11 needs an inspection.
it is certain that car12 needs an inspection.
it is certain that car13 needs an inspection.
it is certain that car14 needs an inspection.
it is certain that car15 needs an inspection.
it is certain that car16 needs an inspection.
it is certain that car17 needs an inspection.
it is certain that car18 needs an inspection.
it is certain that car19 needs an inspection.
it is certain that car20 needs an inspection.
it is certain that car21 needs an inspection.
it is certain that car22 needs an inspection.
it is certain that car23 needs an inspection.
it is certain that car24 needs an inspection.
it is certain that car25 needs an inspection.
it is certain that car26 needs an inspection.
it is certain that car27 needs an inspection.
it is certain that car28 needs an inspection.
it is certain that car29 needs an inspection.
it is certain that car30 needs an inspection.
it is certain that car31 needs an inspection.
it is certain that car32 needs an inspection.
it is certain that car33 needs an inspection.
it is certain that car34 needs an inspection.
it is certain that car35 needs an inspection.
it is certain that car36 needs an inspection.
it is certain that car37 needs an inspection.
it is certain that car38 needs an inspection.
it is certain that car39 needs an inspection.
it is certain that car40 needs an inspection.
it is certain that car41 needs an inspection.
it is certain that car42 needs an inspection.
it is certain that car43 needs an inspection.
it is certain that car44 needs an inspection.
it is certain that car45 needs an inspection.
it is certain that car46 needs an inspection.
it is certain that car47 needs an inspection.
it is certain that car48 needs an inspection.
it is certain that car49 needs an inspection.
it is certain that car50 needs an inspection.
it is certain that car51 needs an inspection.
it is certain that car52 needs an inspection.
it is certain that car53 needs an inspection.
it is certain that car54 needs an inspection.
it is certain that car55 needs an inspection.
it is certain that car56 needs an inspection.
it is certain that car57 needs an inspection.
it is certain that car58 needs an inspection.
it is certain that car59 needs an inspection.
it is certain that car60 needs an inspection.
it is certain that car61 needs an inspection.
it is certain that car62 needs an inspection.
it is certain that car63 needs an inspection.
it is certain that car64 needs an inspection.
```

## What the proof establishes

Every car requires inspection, and no colour is chosen. The report counts
576 steps for 64 claims, nine per car. Only statements connected
to a car take part in the question about it. Choosing exactly one colour per car would
already give 2⁶⁴ combinations, and an inclusive or also permits both.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-independent-en.le
node bin/eyemind.js --prove-and-check examples/beetle-independent-en.le
node bin/eyemind.js --explain examples/beetle-independent-en.le
```

Keep only the first three cars. The answer has three inspections and no
colours.
