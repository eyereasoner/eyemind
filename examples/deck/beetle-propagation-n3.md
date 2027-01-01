# Beetle and two finishes in Notation3

*A colour choice implies a new choice between two finishes without settling either one.*

[beetle-propagation-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-propagation-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-propagation-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-propagation-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-propagation-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-propagation-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation)

## The question

What can we say about the finish if green means matte and blue means glossy?

## Intuitive answer

That there is one, but not which. A green car is matte and a blue one is glossy, so one unknown turns into another.
What both finishes share is certain all the same: the car is varnished.

## Historical background

J. A. Robinson described machine deduction by resolution in 1965.
The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) explains his rule. Here two implications turn a pair of
colours into a pair of finishes.

## What we tell eyemind

Green implies matte and blue implies glossy. Neither finish is certain, but
one of them must hold. To ask about the two together, give what they have
in common a name. A matte car is varnished and so is a glossy one.

```n3
# A colour choice implies a new choice between two finishes without settling
# either one.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# If the car is green it has a matte finish. If blue, it is glossy. What can
# we say about the finish?
:beetle a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .

# Each colour comes with its own finish.
{ ?car a :Green } => { ?car a :Matte } .
{ ?car a :Blue } => { ?car a :Glossy } .

# Either finish makes the car varnished.
{ ?car a :Matte } => { ?car a :Varnished } .
{ ?car a :Glossy } => { ?car a :Varnished } .

# What holds in every case is concluded, and an open case shows a car without
# the property that is asked about.
{ { ?car a :Varnished } log:certain true } log:query { ?car a :Varnished } .
{ { ?car a :Matte } log:openCase ?case } log:query { { ?car a :Matte } log:openCase ?case } .
{ { ?car a :Glossy } log:openCase ?case } log:query { { ?car a :Glossy } log:openCase ?case } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Varnished .
{ :beetle a :Matte } log:openCase { { :beetle a :Green } log:never true. { :beetle a :Matte } log:never true. :beetle a :Blue. :beetle a :Glossy. :beetle a :Varnished } .
{ :beetle a :Glossy } log:openCase { { :beetle a :Blue } log:never true. { :beetle a :Glossy } log:never true. :beetle a :Green. :beetle a :Matte. :beetle a :Varnished } .
```

## What the proof establishes

The car is certainly varnished. Each finish alone is open, and for each the
answer describes a car without it. The matte one is green and the glossy one
is blue.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-propagation-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle-propagation-n3.n3
```

Add a rule that makes a blue car matte as well. The matte finish is now
certain.
