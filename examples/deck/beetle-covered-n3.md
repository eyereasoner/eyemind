# Beetle and all four corners in Notation3

*Every combination of colour and finish leads to an inspection, which is certain although both stay open.*

[beetle-covered-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-covered-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-covered-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-covered-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-covered-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-covered-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered)

## The question

Every combination of colour and finish now requires an inspection. Can we
settle the question without choosing a colour or a finish?

## Intuitive answer

Yes. Try to find a car that escapes: green and matte, green and glossy, blue and matte, blue and glossy. Each of them
has to be inspected, and there is no fifth. So the inspection is certain, and nobody needs to look at the car.

## Historical background

Gentzen’s natural deduction in 1935 gave a rule for reasoning by cases.
A premise common to both cases can remain in force while we examine
each alternative. One can keep the colour fixed while looking at the
two finishes, and then do the same for the other colour.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

This is the program of [the missing corner](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-n3) with one more rule.
Every cell in the table gives the same requirement.

| Colour | Matte | Glossy |
| --- | --- | --- |
| Green | Inspection | Inspection |
| Blue | Inspection | Inspection |

```n3
# Every combination of colour and finish leads to an inspection, which is
# certain although both stay open.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# The fourth combination now requires an inspection too. Can we settle the
# question without looking at the car?
:beetle a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .
{ ?car a :Car } => { { ?car a :Matte } log:or { ?car a :Glossy } } .

# Every colour and every finish.
{ ?car a :Green, :Matte } => { ?car a :Inspect } .
{ ?car a :Green, :Glossy } => { ?car a :Inspect } .
{ ?car a :Blue, :Matte } => { ?car a :Inspect } .
{ ?car a :Blue, :Glossy } => { ?car a :Inspect } .

# What holds in every case is concluded, and an open case shows a car without
# the property that is asked about.
{ { ?car a :Inspect } log:certain true } log:query { ?car a :Inspect } .
{ { ?car a :Inspect } log:openCase ?case } log:query { { ?car a :Inspect } log:openCase ?case } .
{ { ?car a :Green } log:openCase ?case } log:query { { ?car a :Green } log:openCase ?case } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Inspect .
{ :beetle a :Green } log:openCase { { :beetle a :Green } log:never true. :beetle a :Blue } .
```

## What the proof establishes

The proof supposes that no inspection is needed. With each of the four rules
that excludes one combination of colour and finish. No combination is left,
so the inspection is certain and the second question has no answer. The
colour stays open.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-covered-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle-covered-n3.n3
```

Delete just the rule for a blue and glossy car. That car escapes the
inspection, and the question is open again.
