# Beetle and a loop in Notation3

*A loop passes on a guarantee while an unrelated loop establishes no property.*

[beetle-cycle-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-cycle-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-cycle-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-cycle-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-cycle-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-cycle-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle)

## The question

Can circular implications manufacture a fact?

## Intuitive answer

No. "It is large because it is heavy, and heavy because it is large" gives no reason for either. Two people who only
vouch for each other do not convince anyone. A chain that starts at something known does work: green or blue, the car
ends up visible.

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) for binary clauses repeatedly combines implications.
It stops when no new clause is available. The two loops here illustrate
why revisiting a link need not add a new fact.

## What we tell eyemind

Green implies bright and bright implies green. Bright and blue each imply
visible. A second loop connects large and heavy, and nothing else leads to
either one.

```n3
# A loop passes on a guarantee while an unrelated loop establishes no
# property.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# Green leads back to itself through bright. Large and heavy also imply each
# other. Which loop has evidence behind it?
:beetle a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .

# This loop is reached from a colour.
{ ?car a :Green } => { ?car a :Bright } .
{ ?car a :Bright } => { ?car a :Green } .
{ ?car a :Bright } => { ?car a :Visible } .
{ ?car a :Blue } => { ?car a :Visible } .

# Nothing leads into this loop.
{ ?car a :Large } => { ?car a :Heavy } .
{ ?car a :Heavy } => { ?car a :Large } .

# What holds in every case is concluded, and an open case shows a car without
# the property that is asked about.
{ { ?car a :Visible } log:certain true } log:query { ?car a :Visible } .
{ { ?car a :Heavy } log:certain true } log:query { ?car a :Heavy } .
{ { ?car a :Bright } log:openCase ?case } log:query { { ?car a :Bright } log:openCase ?case } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Visible .
{ :beetle a :Bright } log:openCase { { :beetle a :Bright } log:never true. { :beetle a :Green } log:never true. :beetle a :Blue. :beetle a :Visible } .
```

## What the proof establishes

Green reaches visible through bright and blue reaches it directly. Large
and heavy support only each other. No rule can establish either one, so
nothing is concluded about them. Bright is open, since a blue car need not
be bright.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-cycle-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle-cycle-n3.n3
```

Remove the rule from bright to visible. The loop cannot replace that
missing link, and visible is no longer certain.
