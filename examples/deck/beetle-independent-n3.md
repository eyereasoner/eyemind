# Beetle and 64 cars in Notation3

*Each of 64 cars needs inspection regardless of its colour, with a separate choice per car.*

[beetle-independent-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-independent-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-independent-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-independent-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-independent-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-independent-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent)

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

Every car is green or blue, and each colour requires an inspection. The
variable is the same throughout each rule, so the colour of car 7 cannot
affect car 8.

```n3
# Each of 64 cars needs inspection regardless of its colour, with a separate
# choice per car.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# Can we issue inspection orders for the whole fleet without recording a
# single colour? Each name identifies one car.
:car1 a :Car . :car2 a :Car . :car3 a :Car . :car4 a :Car .
:car5 a :Car . :car6 a :Car . :car7 a :Car . :car8 a :Car .
:car9 a :Car . :car10 a :Car . :car11 a :Car . :car12 a :Car .
:car13 a :Car . :car14 a :Car . :car15 a :Car . :car16 a :Car .
:car17 a :Car . :car18 a :Car . :car19 a :Car . :car20 a :Car .
:car21 a :Car . :car22 a :Car . :car23 a :Car . :car24 a :Car .
:car25 a :Car . :car26 a :Car . :car27 a :Car . :car28 a :Car .
:car29 a :Car . :car30 a :Car . :car31 a :Car . :car32 a :Car .
:car33 a :Car . :car34 a :Car . :car35 a :Car . :car36 a :Car .
:car37 a :Car . :car38 a :Car . :car39 a :Car . :car40 a :Car .
:car41 a :Car . :car42 a :Car . :car43 a :Car . :car44 a :Car .
:car45 a :Car . :car46 a :Car . :car47 a :Car . :car48 a :Car .
:car49 a :Car . :car50 a :Car . :car51 a :Car . :car52 a :Car .
:car53 a :Car . :car54 a :Car . :car55 a :Car . :car56 a :Car .
:car57 a :Car . :car58 a :Car . :car59 a :Car . :car60 a :Car .
:car61 a :Car . :car62 a :Car . :car63 a :Car . :car64 a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .
{ ?car a :Green } => { ?car a :Inspect } .
{ ?car a :Blue } => { ?car a :Inspect } .

# What holds in every case is concluded.
{ { ?car a :Inspect } log:certain true } log:query { ?car a :Inspect } .
```

## What eyemind concludes

These are the first three answers and the last one.

```n3
@prefix : <https://example.org/beetle#> .

:car1 a :Inspect .
:car2 a :Inspect .
:car3 a :Inspect .
:car64 a :Inspect .
```

## What the proof establishes

Every car requires inspection, and no colour is chosen. The report counts
1,152 steps for 64 claims, eighteen per car. Only statements connected
to a car take part in the question about it. Choosing exactly one colour per car would
already give 2⁶⁴ combinations, and an inclusive or also permits both.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-independent-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle-independent-n3.n3
```

Keep only the first three cars. The answer has three inspections and no
colours.
