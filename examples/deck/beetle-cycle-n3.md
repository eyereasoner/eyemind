# Beetle and a loop in Notation3

[beetle-cycle-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-cycle-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-cycle-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-cycle-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-cycle-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-cycle-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle)

## The question

Can circular implications manufacture a fact?

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) for binary clauses repeatedly combines implications.
It stops when no new clause is available. The two loops here illustrate
why revisiting a link need not add a new fact.

## What we tell eyemind

Green reaches visible through bright. Blue reaches it directly. The return link to green adds no new evidence. Neither large nor heavy has a starting fact.

```n3
# A loop passes on a guarantee while an unrelated loop establishes no property.
# Run with shared/binary-cases.n3.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle :either (:green :blue) .
:beetle :leads (:green :bright) .
:beetle :leads (:bright :green) .
:beetle :leads (:bright :visible) .
:beetle :leads (:blue :visible) .
:beetle :leads (:large :heavy) .
:beetle :leads (:heavy :large) .

{ :beetle :holds ?P } log:query { :beetle :holds ?P } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .

:beetle :holds :visible .
```

The corresponding claims in the check report are

```js
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#visible'))
```

## What the proof establishes

The verdict is **checked**. The report verifies the answers to the N3 queries against the compiled rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-cycle-n3.n3 examples/shared/binary-cases.n3
node bin/eyemind.js --prove-and-check examples/beetle-cycle-n3.n3 examples/shared/binary-cases.n3
```

Add `:beetle :holds :large .` to give the second loop a starting fact.
