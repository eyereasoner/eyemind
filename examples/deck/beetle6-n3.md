# Beetle with impossible alternatives in Notation3

[beetle6-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-n3) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## The question

Every car is green or blue. Green things are nice or pretty, and blue and
pretty things are beautiful. Cars cannot be beautiful. Does it follow that
the beetle is nice? Which properties does the beetle have?

## Historical background

The disjunctive syllogism is a classical inference pattern. Modern natural
deduction can express it by examining the alternatives and ruling out an
inconsistent one. Here an impossibility travels back through a chain of
consequences before the program eliminates either alternative.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

The denial of beauty rules out blue. Green opens a second choice, where the same denial rules out pretty. The first query asks about nice directly. The second selects properties expressed as IRIs, leaving out the lists that record denials.

```n3
# Ruling out beautiful cars eliminates blue and pretty in succession, so the
# beetle must be green and nice.
# See https://en.wikipedia.org/wiki/Disjunctive_syllogism
# Run with shared/binary-cases.n3.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle a :Car .
{ ?car a :Car } => { ?car :either (:green :blue) } .

{ ?car a :Car } => { ?car :holds (:denied :beautiful) } .
:beetle :fork (:green :nice :pretty) .
:beetle :leads (:blue :beautiful) .
:beetle :leads (:pretty :beautiful) .

{ :beetle :holds :nice } log:query { :beetle :nice true } .

# Ask for positive properties. Explicit exclusions are lists.
{ :beetle :holds ?p . ?p log:rawType log:Other } log:query { :beetle :holds ?p } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .

:beetle :holds :green .
:beetle :nice true .
:beetle :holds :nice .
```

The corresponding claims in the check report are

```js
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#green'))
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#nice'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#nice'))
```

## What the proof establishes

The verdict is **checked**. The report verifies the answers to the N3 queries against the compiled rules.

## Try it

```sh
node bin/eyemind.js examples/beetle6-n3.n3 examples/shared/binary-cases.n3
node bin/eyemind.js --prove-and-check examples/beetle6-n3.n3 examples/shared/binary-cases.n3
```

Remove the rule that denies beauty to cars. Neither elimination can start.
