# Beetle and the missing conclusion in Notation3

[beetle-limit-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-limit-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-limit-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-limit-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-limit-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-limit-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit)

## The question

What happens when the reasoner needs two independent choices at once?

## Historical background

The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) discusses the trade-off between the power of
an inference system and its cost. Robinson’s resolution rule can
produce longer clauses. Here the shared theory deliberately keeps
only single literals and pairs as new conclusions.

## What we tell eyemind

The query uses `log:notIncludes` twice to check that neither inspection nor its explicit denial occurs in the closure. The answer describes what the binary rules leave open. All four combinations still require inspection.

```n3
# Two independent choices cover all four routes to inspection but binary
# propagation misses the conclusion.
# Run with shared/binary-cases.n3.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle :either (:green :blue) .
:beetle :either (:matte :glossy) .
:beetle :joint (:green :matte :inspect) .
:beetle :joint (:green :glossy :inspect) .
:beetle :joint (:blue :matte :inspect) .
:beetle :joint (:blue :glossy :inspect) .

{
  [] log:notIncludes { :beetle :holds :inspect } .
  [] log:notIncludes { :beetle :holds (:denied :inspect) } .
} log:query { :beetle :unresolved :inspect } .
{ :beetle :holds ?P } log:query { :beetle :holds ?P } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .

:beetle :unresolved :inspect .
```

The corresponding claims in the check report are

```js
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#unresolved'), iri('https://example.org/beetle#inspect'))
```

## What the proof establishes

The verdict is **checked**. The report verifies the answers to the N3 queries against the compiled rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-limit-n3.n3 examples/shared/binary-cases.n3
node bin/eyemind.js --prove-and-check examples/beetle-limit-n3.n3 examples/shared/binary-cases.n3
```

Add `examples/shared/covered-cases.n3` to the command. The same questions now give inspection.
