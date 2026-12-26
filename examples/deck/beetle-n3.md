# Beetle in Notation3

[beetle-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## The question

The beetle is a car, and every car is green or blue. Green things are
beautiful, and blue things are beautiful. Is the beetle beautiful?

## Historical background

Proof by cases became an explicit inference rule in Gerhard Gentzen's 1935
natural deduction. In this example both colours lead to the same conclusion,
which makes the rule visible in a single split.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

The car rule gives one list of two colours. Each colour leads to beauty.

```n3
# A car is green or blue, and proof by cases shows that the beetle is beautiful.
# See https://en.wikipedia.org/wiki/Disjunction_elimination
# Run with shared/binary-cases.n3.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Car .
{ ?car a :Car } => { ?car :either (:green :blue) } .

:beetle :leads (:green :beautiful) .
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
node bin/eyemind.js examples/beetle-n3.n3 examples/shared/binary-cases.n3
node bin/eyemind.js --prove-and-check examples/beetle-n3.n3 examples/shared/binary-cases.n3
```

Remove the blue link to beauty. Green alone no longer covers both cases.
