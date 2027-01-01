# Beetle in Notation3

*A car is green or blue, and proof by cases shows that the beetle is beautiful.*

[beetle-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## The question

The beetle is a car, and every car is green or blue. Green things are
beautiful, and blue things are beautiful. Is the beetle beautiful?

## Intuitive answer

Yes, whatever its colour. If it is green, it is beautiful. If it is blue, it is beautiful as well. So you need not go
outside to look. That it is green is another matter, because it could just as well be blue.

## Historical background

Proof by cases became an explicit inference rule in Gerhard Gentzen's 1935
natural deduction. In this example both colours lead to the same conclusion,
which makes the rule visible in a single split.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

`log:or` stands between two formulas and says that at least one of them holds,
so the first rule keeps both colours possible. Each colour has a rule that
makes the car beautiful. `log:certain` asks what holds in every case, and
`log:openCase` for a case in which something does not hold.

```n3
# A car is green or blue, and proof by cases shows that the beetle is
# beautiful.
# See https://en.wikipedia.org/wiki/Disjunction_elimination

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# Green would make the Beetle beautiful. So would blue. Can we prove beauty
# and leave the colour open?
:beetle a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .

# Each colour is enough.
{ ?car a :Green } => { ?car a :Beautiful } .
{ ?car a :Blue } => { ?car a :Beautiful } .

# What holds in every case is concluded, and an open case shows a car without
# the property that is asked about.
{ { ?car a :Beautiful } log:certain true } log:query { ?car a :Beautiful } .
{ { ?car a :Green } log:openCase ?case } log:query { { ?car a :Green } log:openCase ?case } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Beautiful .
{ :beetle a :Green } log:openCase { { :beetle a :Green } log:never true. :beetle a :Beautiful. :beetle a :Blue } .
```

## What the proof establishes

Beauty holds in every case, so it is concluded like any other triple. The
second answer describes a beautiful car that is not green.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle-n3.n3
```

Remove the rule that makes a blue car beautiful. Green alone no longer
covers both cases, and beauty is no longer concluded.
