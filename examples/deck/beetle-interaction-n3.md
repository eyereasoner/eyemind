# Beetle and a shared alternative in Notation3

*Two alternatives share green, so the car must be green or eligible for an inspection.*

[beetle-interaction-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-interaction-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-interaction-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-interaction-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-interaction-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-interaction-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction)

## The question

Can two alternatives together imply a third pair?

## Intuitive answer

Yes. Picture the car without green. The first choice then makes it blue and the second one makes it striped, and blue
with stripes means an inspection. So the car is green, or it is inspected. Neither of the two is certain by itself,
but the pair is.

## Historical background

The case analysis found in Gentzen’s 1935 natural deduction is
described in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/). Here the same case occurs in two premises,
which allows a short argument about colours and patterns.

## What we tell eyemind

The car is green or blue, and green or striped. Blue and striped together
require an inspection. We call a car accounted for when it is green or
inspected, and ask whether this one is.

```n3
# Two alternatives share green, so the car must be green or eligible for an
# inspection.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# If the car is not green, what must the two choices agree on? Read each of
# them as an inclusive choice.
:beetle a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Striped } } .

# A blue car with stripes needs an inspection.
{ ?car a :Blue, :Striped } => { ?car a :Inspect } .

# A green car and an inspected one are both accounted for.
{ ?car a :Green } => { ?car a :AccountedFor } .
{ ?car a :Inspect } => { ?car a :AccountedFor } .

# What holds in every case is concluded, and an open case shows a car without
# the property that is asked about.
{ { ?car a :AccountedFor } log:certain true } log:query { ?car a :AccountedFor } .
{ { ?car a :Green } log:openCase ?case } log:query { { ?car a :Green } log:openCase ?case } .
{ { ?car a :Inspect } log:openCase ?case } log:query { { ?car a :Inspect } log:openCase ?case } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :AccountedFor .
{ :beetle a :Green } log:openCase { { :beetle a :Green } log:never true. :beetle a :AccountedFor. :beetle a :Blue. :beetle a :Inspect. :beetle a :Striped } .
{ :beetle a :Inspect } log:openCase { { :beetle a :Blue } log:never true. { :beetle a :Inspect } log:never true. :beetle a :AccountedFor. :beetle a :Green } .
```

## What the proof establishes

The car is accounted for either way. If it is not green, it is both blue and
striped, and the inspection follows. The inspection alone stays open, because a
green car can satisfy both choices without stripes.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-interaction-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle-interaction-n3.n3
```

Let the second choice be red or striped instead of green or striped. The
two choices lose their common alternative, and nothing is certain about the
inspection or its account.
