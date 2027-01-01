# Beetle and explicit exclusions in Notation3

*An explicit exclusion eliminates blue and then pretty, leaving green and nice.*

[beetle-resolution-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-resolution-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-resolution-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-resolution-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-resolution-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-resolution-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution)

## The question

How does ruling out beauty settle two successive choices?

## Intuitive answer

By crossing things out, as a detective does. The car is not beautiful. Blue cars are, so it is not blue, and then it
must be green. A green car is nice or pretty. Pretty cars are beautiful too, so it is not pretty, and then it must be
nice. One "no" settles both choices.

## Historical background

The resolution principle described by Robinson in 1965 also works
when one premise contains a single literal. The account in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/)
explains why removing the complementary pair leaves a valid conclusion.
Here that step applies to colours and then to qualities.

## What we tell eyemind

Blue and pretty each imply beautiful, and `log:never true` says that the
Beetle is not beautiful. That is more than leaving beauty out. It rules
out whatever would lead there. A green car is nice or pretty.

```n3
# An explicit exclusion eliminates blue and then pretty, leaving green and
# nice.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# This car is never beautiful. Which other properties does that rule out, and
# which does it establish?
:beetle a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .
{ ?car a :Green } => { { ?car a :Nice } log:or { ?car a :Pretty } } .

# Two properties would make the car beautiful, and it is not.
{ ?car a :Blue } => { ?car a :Beautiful } .
{ ?car a :Pretty } => { ?car a :Beautiful } .
{ :beetle a :Beautiful } log:never true .

# What holds in every case is concluded.
{ { ?car a :Green } log:certain true } log:query { ?car a :Green } .
{ { ?car a :Nice } log:certain true } log:query { ?car a :Nice } .
{ { { ?car a :Blue } log:never true } log:certain true } log:query { { ?car a :Blue } log:never true } .
{ { { ?car a :Pretty } log:never true } log:certain true } log:query { { ?car a :Pretty } log:never true } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Green .
:beetle a :Nice .
{ :beetle a :Blue } log:never true .
{ :beetle a :Pretty } log:never true .
```

## What the proof establishes

Blue and pretty would both make the car beautiful, so neither holds. Not blue
leaves green, and green without pretty leaves nice. Without the denial, the
lack of a proof of beauty would rule out nothing.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-resolution-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle-resolution-n3.n3
```

Delete the statement with `log:never`. The colour and the quality are both
open again.
