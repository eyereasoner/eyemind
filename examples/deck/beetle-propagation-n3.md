# Beetle and two finishes in Notation3

[beetle-propagation-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-propagation-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-propagation-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-propagation-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-propagation-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-propagation-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation)

## The question

What can we say about the finish if green means matte and blue means glossy?

## Historical background

J. A. Robinson described machine deduction by resolution in 1965.
The example uses the ground rule in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) twice, passing from a pair
of colours to a pair of finishes.

## What we tell eyemind

The two implications replace green by matte and blue by glossy in the pair. The query asks for that pair and every established single property. Only the pair follows.

```n3
# A colour choice implies a new choice between two finishes without settling
# either one.
# Run with shared/binary-cases.n3.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle :either (:green :blue) .
:beetle :leads (:green :matte) .
:beetle :leads (:blue :glossy) .

{ :beetle :either (:matte :glossy) } log:query { :beetle :either (:matte :glossy) } .
{ :beetle :holds ?P } log:query { :beetle :holds ?P } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .

:beetle :either (:matte :glossy) .
```

The corresponding claims in the check report are

```js
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#either'), [iri('https://example.org/beetle#matte'), iri('https://example.org/beetle#glossy')])
```

## What the proof establishes

The verdict is **checked**. The report verifies the answers to the N3 queries against the compiled rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-propagation-n3.n3 examples/shared/binary-cases.n3
node bin/eyemind.js --prove-and-check examples/beetle-propagation-n3.n3 examples/shared/binary-cases.n3
```

Add `:beetle :holds :green .` and look for matte among the single properties.
