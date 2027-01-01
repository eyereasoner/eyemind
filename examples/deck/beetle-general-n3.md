# Beetle and two guarantees in Notation3

*Both colours guarantee beauty and visibility through different chains of properties.*

[beetle-general-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-general-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-general-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-general-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-general-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-general-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general)

## The question

Can we tell whether the Beetle is beautiful and visible without knowing its colour?

## Intuitive answer

Yes, both. Whichever colour it has, the road leads to beautiful and to visible. Only the roads differ. It is like two
paths up the same hill: you need not know which one somebody took to know where they arrive. "Nice" is another matter,
because only the green path passes there.

## Historical background

Gentzen’s natural deduction in 1935 gave disjunction an elimination
rule. A conclusion reached from both alternatives survives the split.
The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) describes these rules. Here the two routes to beauty
even have different lengths.

## What we tell eyemind

One rule says that every car is green or blue. Green implies nice, which
implies beautiful. Blue implies beautiful directly, and both colours imply
visible. `log:certain` asks what holds whichever colour it is.

```n3
# Both colours guarantee beauty and visibility through different chains of
# properties.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# Does every colour lead to the same two properties, even if one route takes
# an extra step?
:beetle a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .

# Green reaches beauty through nice, and blue reaches it directly.
{ ?car a :Green } => { ?car a :Nice } .
{ ?car a :Nice } => { ?car a :Beautiful } .
{ ?car a :Blue } => { ?car a :Beautiful } .
{ ?car a :Green } => { ?car a :Visible } .
{ ?car a :Blue } => { ?car a :Visible } .

# What holds in every case is concluded, and an open case shows a car without
# the property that is asked about.
{ { ?car a :Beautiful } log:certain true } log:query { ?car a :Beautiful } .
{ { ?car a :Visible } log:certain true } log:query { ?car a :Visible } .
{ { ?car a :Nice } log:openCase ?case } log:query { { ?car a :Nice } log:openCase ?case } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Beautiful .
:beetle a :Visible .
{ :beetle a :Nice } log:openCase { { :beetle a :Green } log:never true. { :beetle a :Nice } log:never true. :beetle a :Beautiful. :beetle a :Blue. :beetle a :Visible } .
```

## What the proof establishes

Both routes end at beautiful, and both colours lead to visible. Nice needs
green, so it stays open, and the last answer shows why. A blue car is
beautiful and visible without being nice.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-general-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle-general-n3.n3
```

Remove the rule from nice to beautiful. Visibility is still certain, and
beauty no longer is.
