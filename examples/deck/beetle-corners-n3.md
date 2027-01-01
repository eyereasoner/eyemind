# Four corners of a Beetle in Notation3

*Two unknown choices make an inspection certain, and a question shows the case that leaves the paint test open.*

[beetle-corners-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-corners-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-corners-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-corners-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-corners-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-corners-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-corners-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-corners-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-corners)

## The question

A Beetle is green or blue, and matte or glossy. Nobody knows which. What
can we be sure of, and what would we have to look at the car for?

## Intuitive answer

That the car is new and must be inspected. An old car would be rusty, and this one is not, so it is new. And every
combination of colour and finish leads to an inspection. For the paint test we do have to go and look, because a green
and glossy car can do without.

## Historical background

Gerhard Gentzen's natural deduction of 1935 has a rule for reasoning from
"A or B": what follows from each of the two follows from the
disjunction. See the
[Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/natural-deduction/).
In 1961 Martin Davis, George Logemann and Donald Loveland made the search
through such cases practical for a machine. Their
[procedure](https://en.wikipedia.org/wiki/DPLL_algorithm) first follows
every statement that leaves one possibility, and splits the problem in two
only when none is left. This example is decided in the same way.

That a statement can deny as well as assert is the starting point of
[RDF Surfaces](https://w3c-cg.github.io/rdfsurfaces/), which follows
Pat Hayes' 2009 lecture BLOGIC and the existential graphs of Charles
Sanders Peirce. A negative surface there says that what is on it is false.

## What we tell eyemind

`log:or` says that at least one of two formulas holds, and `log:never true`
that a formula is false. `log:certain` and `log:openCase` ask about all cases
together. Every corner of the table of colours and finishes leads to an
inspection, and two of them through a paint test.

```n3
# Two unknown choices make an inspection certain, and a question shows the
# case that leaves the paint test open.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# A Beetle is green or blue, and matte or glossy. Nobody knows which. What can
# we be sure of, and what would we have to look at the car for?
:beetle a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .
{ ?car a :Car } => { { ?car a :Matte } log:or { ?car a :Glossy } } .

# The four corners each need an inspection. Two of them get there by a paint
# test.
{ ?car a :Green, :Matte } => { ?car a :PaintTest } .
{ ?car a :Blue, :Glossy } => { ?car a :PaintTest } .
{ ?car a :PaintTest } => { ?car a :Inspect } .
{ ?car a :Green, :Glossy } => { ?car a :Inspect } .
{ ?car a :Blue, :Matte } => { ?car a :Inspect } .

# An old car would be rusty, and this one is not.
{ :beetle a :Rusty } log:never true .
{ ?car a :Old } => { ?car a :Rusty } .
{ ?car a :Car } => { { ?car a :Old } log:or { ?car a :New } } .

# What holds in every case is concluded, and an open case shows a car without
# the property that is asked about.
{ { ?car a :Inspect } log:certain true } log:query { ?car a :Inspect } .
{ { ?car a :New } log:certain true } log:query { ?car a :New } .
{ { { ?car a :Old } log:never true } log:certain true } log:query { { ?car a :Old } log:never true } .
{ { ?car a :PaintTest } log:openCase ?case } log:query { { ?car a :PaintTest } log:openCase ?case } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Inspect .
:beetle a :New .
{ :beetle a :Old } log:never true .
{ :beetle a :PaintTest } log:openCase { { :beetle a :Blue } log:never true. { :beetle a :Matte } log:never true. { :beetle a :PaintTest } log:never true. :beetle a :Glossy. :beetle a :Green. :beetle a :Inspect } .
```

## What the proof establishes

The inspection is certain, although no single choice explains it. The car is
new, because an old one would be rusty and it is not. The last answer is a
case without a paint test, a green and glossy car. A case that satisfies every
rule shows that the question is open, which is more than failing to find an
answer.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-corners-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle-corners-n3.n3
```

Remove the rule for a blue and matte car. The inspection is no longer
certain. Ask for the `log:openCase` of an inspection to see which car escapes it.
