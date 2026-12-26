# Beetle with nested alternatives in Notation3

[beetle12-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## The question

The beetle is a car, so it is green or blue. Blue entails beauty. Green
leads to nice or pretty, and each of those branches twice more. Does every
possible case entail beauty?

## Historical background

Gentzen's natural deduction made proof by cases an explicit rule. The
subproofs under each case can themselves use that rule. The beetle example
builds this nesting into its data and checks the conclusion down to the
terminal alternatives.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

Each fork carries its parent and both children in a list. A guarantee travels up a fork when it has reached both children. Seven forks carry the eight leaf guarantees back to green. Blue has a direct link to beauty.

```n3
# Recursive proof by cases covers blue and all eight leaves of the green branch to
# show that the beetle is beautiful.
# See https://en.wikipedia.org/wiki/Disjunction_elimination
# Run with shared/binary-cases.n3.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Car .
{ ?car a :Car } => { ?car :either (:green :blue) } .

:beetle :fork (:green :nice :pretty) .
:beetle :fork (:pretty :pretty1 :pretty2) .
:beetle :fork (:nice :nice1 :nice2) .
:beetle :fork (:pretty1 :pretty11 :pretty12) .
:beetle :fork (:pretty2 :pretty21 :pretty22) .
:beetle :fork (:nice1 :nice11 :nice12) .
:beetle :fork (:nice2 :nice21 :nice22) .

:beetle :leads (:pretty11 :beautiful) .
:beetle :leads (:pretty12 :beautiful) .
:beetle :leads (:pretty21 :beautiful) .
:beetle :leads (:pretty22 :beautiful) .
:beetle :leads (:nice11 :beautiful) .
:beetle :leads (:nice12 :beautiful) .
:beetle :leads (:nice21 :beautiful) .
:beetle :leads (:nice22 :beautiful) .
:beetle :leads (:blue :beautiful) .

{ :beetle :holds :beautiful } log:query { :beetle :holds :beautiful } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .

:beetle :holds :beautiful .
```

The corresponding claims in the check report are

```js
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#beautiful'))
```

## What the proof establishes

The verdict is **checked**. The report verifies the answers to the N3 queries against the compiled rules.

## Try it

```sh
node bin/eyemind.js examples/beetle12-n3.n3 examples/shared/binary-cases.n3
node bin/eyemind.js --prove-and-check examples/beetle12-n3.n3 examples/shared/binary-cases.n3
```

Delete the link from nice22 to beauty. Its sibling still guarantees beauty, but the parent loses its guarantee.
