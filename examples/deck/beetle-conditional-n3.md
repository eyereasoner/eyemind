# Beetle and conditional choices in Notation3

*Three vehicles need inspection, even when two checks must be combined within a single case.*

[beetle-conditional-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-conditional-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-conditional-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-conditional-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-conditional-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-conditional-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional)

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

Every vehicle is green or blue. The Beetle is a compact car, and its colour
decides which finishes there are and which test it needs. Each test calls
for an inspection.

For the van, the two tests alternate. Read across either row or down
either column and you will find both tests.

| Van | Matte | Glossy |
| --- | --- | --- |
| Green | Paint test | Coating test |
| Blue | Coating test | Paint test |

A blue truck always needs inspection. A green truck can be matte or
glossy. Matte calls for texture and thickness checks, glossy for shine
and adhesion checks. Each complete pair requires inspection. Neither
check alone suffices.

```n3
# Three vehicles need inspection, even when two checks must be combined within
# a single case.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# The compact Beetle needs one test per colour. The van needs different tests
# in adjacent cells of its colour and finish table. The truck needs two checks
# together. Which vehicles must we inspect?
:beetle :kind :compact .
:van :kind :van .
:truck :kind :truck .

# One of the two holds, and nobody says which.
{ ?vehicle :kind ?kind } => { { ?vehicle a :Green } log:or { ?vehicle a :Blue } } .
{ ?vehicle :kind :van } => { { ?vehicle a :Matte } log:or { ?vehicle a :Glossy } } .

# The finishes of a compact car depend on its colour, and so does the test.
{ ?vehicle :kind :compact ; a :Green } => { { ?vehicle a :Matte } log:or { ?vehicle a :Glossy } } .
{ ?vehicle :kind :compact ; a :Blue } => { { ?vehicle a :Metallic } log:or { ?vehicle a :Pearl } } .
{ ?vehicle :kind :compact ; a :Green, :Matte } => { ?vehicle a :PaintTest } .
{ ?vehicle :kind :compact ; a :Green, :Glossy } => { ?vehicle a :PaintTest } .
{ ?vehicle :kind :compact ; a :Blue, :Metallic } => { ?vehicle a :CoatingTest } .
{ ?vehicle :kind :compact ; a :Blue, :Pearl } => { ?vehicle a :CoatingTest } .

# For a van the two tests alternate.
{ ?vehicle :kind :van ; a :Green, :Matte } => { ?vehicle a :PaintTest } .
{ ?vehicle :kind :van ; a :Green, :Glossy } => { ?vehicle a :CoatingTest } .
{ ?vehicle :kind :van ; a :Blue, :Matte } => { ?vehicle a :CoatingTest } .
{ ?vehicle :kind :van ; a :Blue, :Glossy } => { ?vehicle a :PaintTest } .

# Each of these tests calls for an inspection.
{ ?vehicle a :PaintTest } => { ?vehicle a :Inspect } .
{ ?vehicle a :CoatingTest } => { ?vehicle a :Inspect } .

# A truck needs two checks at once, unless it is blue.
{ ?vehicle :kind :truck ; a :Blue } => { ?vehicle a :Inspect } .
{ ?vehicle :kind :truck ; a :Green } => { { ?vehicle a :Matte } log:or { ?vehicle a :Glossy } } .
{ ?vehicle :kind :truck ; a :Green, :Matte } => { ?vehicle a :Texture } .
{ ?vehicle :kind :truck ; a :Green, :Matte } => { ?vehicle a :Thickness } .
{ ?vehicle a :Texture, :Thickness } => { ?vehicle a :Inspect } .
{ ?vehicle :kind :truck ; a :Green, :Glossy } => { ?vehicle a :Shine } .
{ ?vehicle :kind :truck ; a :Green, :Glossy } => { ?vehicle a :Adhesion } .
{ ?vehicle a :Shine, :Adhesion } => { ?vehicle a :Inspect } .

# What holds in every case is concluded, and an open case shows a car without
# the property that is asked about.
{ { ?vehicle a :Inspect } log:certain true } log:query { ?vehicle a :Inspect } .
{ { ?vehicle a :CoatingTest } log:openCase ?case } log:query { { ?vehicle a :CoatingTest } log:openCase ?case } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Inspect .
:van a :Inspect .
:truck a :Inspect .
{ :beetle a :CoatingTest } log:openCase { { :beetle a :Blue } log:never true. { :beetle a :CoatingTest } log:never true. :beetle a :Green. :beetle a :Inspect. :beetle a :Matte. :beetle a :PaintTest } .
{ :van a :CoatingTest } log:openCase { { :van a :Blue } log:never true. { :van a :CoatingTest } log:never true. { :van a :Glossy } log:never true. :van a :Green. :van a :Inspect. :van a :Matte. :van a :PaintTest } .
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
node bin/eyemind.js examples/beetle-conditional-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle-conditional-n3.n3
```

Swap thickness and adhesion between the two finishes of the truck. Each
finish still calls for two checks, but neither gives a complete pair. Only
the truck’s inspection is no longer certain.
