# Beetle and two guarantees in Notation3

[beetle-general-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-general-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-general-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-general-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-general-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-general-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general)

## The question

Can we tell whether the Beetle is beautiful and visible without knowing its colour?

## Historical background

Gentzen’s natural deduction in 1935 gave disjunction an elimination
rule. A conclusion reached from both alternatives survives the split.
The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) describes these rules. Here the two routes to beauty
even have different lengths.

## What we tell eyemind

Green reaches beauty through nice. Blue reaches it directly. Both colours also imply visibility. The same rules recover both guarantees while leaving the colour open.

```n3
# Both colours guarantee beauty and visibility through different chains of
# properties.
# Run with shared/binary-cases.n3.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle :either (:green :blue) .
:beetle :leads (:green :nice) .
:beetle :leads (:nice :beautiful) .
:beetle :leads (:blue :beautiful) .
:beetle :leads (:green :visible) .
:beetle :leads (:blue :visible) .

{ :beetle :holds ?P } log:query { :beetle :holds ?P } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .

:beetle :holds :beautiful .
:beetle :holds :visible .
```

The corresponding claims in the check report are

```js
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#beautiful'))
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#visible'))
```

## What the proof establishes

The verdict is **checked**. The report verifies the answers to the N3 queries against the compiled rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-general-n3.n3 examples/shared/binary-cases.n3
node bin/eyemind.js --prove-and-check examples/beetle-general-n3.n3 examples/shared/binary-cases.n3
```

Remove the link from nice to beautiful. Visibility survives.
