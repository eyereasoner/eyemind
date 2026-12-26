# Beetle and explicit exclusions in Notation3

[beetle-resolution-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-resolution-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-resolution-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-resolution-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-resolution-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-resolution-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution)

## The question

How does ruling out beauty settle two successive choices?

## Historical background

The resolution principle described by Robinson in 1965 also works
when one premise contains a single literal. The account in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/)
explains why removing the complementary pair leaves a valid conclusion.
Here that step applies to colours and then to qualities.

## What we tell eyemind

The list `(:denied :beautiful)` records an explicit exclusion. It rules out blue and pretty because either would imply beauty. The query returns the three exclusions as well as green and nice.

```n3
# An explicit exclusion eliminates blue and then pretty, leaving green and nice.
# Run with shared/binary-cases.n3.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle :either (:green :blue) .
:beetle :fork (:green :nice :pretty) .
:beetle :leads (:blue :beautiful) .
:beetle :leads (:pretty :beautiful) .
:beetle :holds (:denied :beautiful) .

{ :beetle :holds ?P } log:query { :beetle :holds ?P } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .

:beetle :holds (:denied :beautiful) .
:beetle :holds (:denied :blue) .
:beetle :holds (:denied :pretty) .
:beetle :holds :green .
:beetle :holds :nice .
```

The corresponding claims in the check report are

```js
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), [iri('https://example.org/beetle#denied'), iri('https://example.org/beetle#beautiful')])
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), [iri('https://example.org/beetle#denied'), iri('https://example.org/beetle#blue')])
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), [iri('https://example.org/beetle#denied'), iri('https://example.org/beetle#pretty')])
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#green'))
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#nice'))
```

## What the proof establishes

The verdict is **checked**. The report verifies the answers to the N3 queries against the compiled rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-resolution-n3.n3 examples/shared/binary-cases.n3
node bin/eyemind.js --prove-and-check examples/beetle-resolution-n3.n3 examples/shared/binary-cases.n3
```

Remove the exclusion of beauty. The colour and the quality both remain open.
