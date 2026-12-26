# Beetle and a shared alternative in Notation3

[beetle-interaction-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-interaction-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-interaction-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-interaction-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-interaction-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-interaction-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction)

## The question

Can two alternatives together imply a third pair?

## Historical background

The case analysis found in Gentzen’s 1935 natural deduction is
described in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/). Here the same case occurs in two premises, which
allows a short argument without listing combinations of colours and patterns.

## What we tell eyemind

If green fails, the two pairs supply both blue and striped. Together those properties imply inspection. The resulting pair leaves both alternatives open.

```n3
# Two alternatives share green, so the car must be green or eligible for an
# inspection.
# Run with shared/binary-cases.n3.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle :either (:green :blue) .
:beetle :either (:green :striped) .
:beetle :joint (:blue :striped :inspect) .

{ :beetle :either (:green :inspect) } log:query { :beetle :either (:green :inspect) } .
{ :beetle :holds ?P } log:query { :beetle :holds ?P } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .

:beetle :either (:green :inspect) .
```

The corresponding claims in the check report are

```js
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#either'), [iri('https://example.org/beetle#green'), iri('https://example.org/beetle#inspect')])
```

## What the proof establishes

The verdict is **checked**. The report verifies the answers to the N3 queries against the compiled rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-interaction-n3.n3 examples/shared/binary-cases.n3
node bin/eyemind.js --prove-and-check examples/beetle-interaction-n3.n3 examples/shared/binary-cases.n3
```

Remove the striped alternative by deleting its whole pair. The remaining pair cannot establish the requested conclusion.
