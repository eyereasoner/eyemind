# Beetle with nested alternatives in Notation3

*Recursive proof by cases covers blue and all eight leaves of the green branch to show that the beetle is beautiful.*

[beetle12-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## The question

The beetle is a car, so it is green or blue. Blue entails beauty. Green
leads to nice or pretty, and each of those branches twice more. Does every
possible case entail beauty?

## Intuitive answer

Yes. Picture a path that forks again and again. Blue leads to beautiful at once. The green side splits three times and
ends in eight places, and every one of them is called beautiful. Whichever way you turn, you end up there. So you need
not know the way to know the end.

## Historical background

Gentzen's natural deduction made proof by cases an explicit rule. The
subproofs under each case can themselves use that rule. The beetle example
builds this nesting into its rules and checks the conclusion down to the
terminal alternatives.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

A rule that concludes `log:or` can itself start from an alternative. A green
car is nice or pretty, and each of these splits twice more. The eight ends of
the tree each have a rule for beauty, and so does blue.

```n3
# Recursive proof by cases covers blue and all eight leaves of the green
# branch to show that the beetle is beautiful.
# See https://en.wikipedia.org/wiki/Disjunction_elimination

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# Blue leads straight to beauty. Green opens a tree of choices. Does every
# path lead to beauty?
:beetle a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .

# Green splits in two, each half splits again, and so on.
{ ?car a :Green } => { { ?car a :Nice } log:or { ?car a :Pretty } } .
{ ?car a :Nice } => { { ?car a :Nice1 } log:or { ?car a :Nice2 } } .
{ ?car a :Nice1 } => { { ?car a :Nice11 } log:or { ?car a :Nice12 } } .
{ ?car a :Nice2 } => { { ?car a :Nice21 } log:or { ?car a :Nice22 } } .
{ ?car a :Pretty } => { { ?car a :Pretty1 } log:or { ?car a :Pretty2 } } .
{ ?car a :Pretty1 } => { { ?car a :Pretty11 } log:or { ?car a :Pretty12 } } .
{ ?car a :Pretty2 } => { { ?car a :Pretty21 } log:or { ?car a :Pretty22 } } .

# Every end of the tree is beautiful, and so is blue.
{ ?car a :Nice11 } => { ?car a :Beautiful } .
{ ?car a :Nice12 } => { ?car a :Beautiful } .
{ ?car a :Nice21 } => { ?car a :Beautiful } .
{ ?car a :Nice22 } => { ?car a :Beautiful } .
{ ?car a :Pretty11 } => { ?car a :Beautiful } .
{ ?car a :Pretty12 } => { ?car a :Beautiful } .
{ ?car a :Pretty21 } => { ?car a :Beautiful } .
{ ?car a :Pretty22 } => { ?car a :Beautiful } .
{ ?car a :Blue } => { ?car a :Beautiful } .

# What holds in every case is concluded, and an open case shows a car without
# the property that is asked about.
{ { ?car a :Beautiful } log:certain true } log:query { ?car a :Beautiful } .
{ { ?car a :Nice } log:openCase ?case } log:query { { ?car a :Nice } log:openCase ?case } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Beautiful .
{ :beetle a :Nice } log:openCase { { :beetle a :Nice } log:never true. :beetle a :Beautiful. :beetle a :Green. :beetle a :Pretty. :beetle a :Pretty1. :beetle a :Pretty11. :beetle a :Pretty21 } .
```

## What the proof establishes

The proof supposes a car that is not beautiful. That rules out blue and all
eight ends, and then every branch up to green. No colour is left. The second
answer describes a green car that is not nice.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle12-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle12-n3.n3
```

Delete the rule that makes a `:Nice22` car beautiful. Its sibling still leads
to beauty, but one case is now left open and beauty is no longer concluded.
