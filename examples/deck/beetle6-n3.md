# Beetle with impossible alternatives in Notation3

*Ruling out beautiful cars eliminates blue and pretty in succession, so the beetle must be green and nice.*

[beetle6-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## The question

Every car is green or blue. Green things are nice or pretty, and blue and
pretty things are beautiful. Cars cannot be beautiful. Does it follow that
the beetle is nice? Which properties does the beetle have?

## Intuitive answer

Yes. It is green and nice, and not pretty. Cross things out, as a detective does. Cars are not beautiful. Blue would
make it beautiful, so it is not blue, and then it is green. A green one is nice or pretty. Pretty would make it
beautiful too, so it is nice.

## Historical background

The disjunctive syllogism is a classical inference pattern. Modern natural
deduction can express it by examining the alternatives and ruling out an
inconsistent one. Here an impossibility travels back through a chain of
consequences before the program eliminates either alternative.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

A formula with `log:never true` says that something is false. No car is
beautiful, so whatever would make it beautiful is false as well. A missing
triple, which `log:notIncludes` looks for, would not be enough to rule
anything out.

```n3
# Ruling out beautiful cars eliminates blue and pretty in succession, so the
# beetle must be green and nice.
# See https://en.wikipedia.org/wiki/Disjunctive_syllogism

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# A car is never beautiful here. Can we use that information twice, first to
# settle the colour and then to settle a property of that colour?
:beetle a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .
{ ?car a :Green } => { { ?car a :Nice } log:or { ?car a :Pretty } } .

# Two properties would make a car beautiful, and no car is.
{ ?car a :Blue } => { ?car a :Beautiful } .
{ ?car a :Pretty } => { ?car a :Beautiful } .
{ ?car a :Car } => { { ?car a :Beautiful } log:never true } .

# What holds in every case is concluded.
{ { ?car a :Nice } log:certain true } log:query { ?car a :Nice } .
{ { ?car a :Green } log:certain true } log:query { ?car a :Green } .
{ { { ?car a :Pretty } log:never true } log:certain true } log:query { { ?car a :Pretty } log:never true } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Nice .
:beetle a :Green .
{ :beetle a :Pretty } log:never true .
```

## What the proof establishes

Denying beauty rules out blue, so the Beetle is green. Green opens the choice
between nice and pretty, and the same denial rules out pretty. Nice remains.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle6-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle6-n3.n3
```

Remove the rule with `log:never`. Neither elimination can start, and there is
no answer left.
