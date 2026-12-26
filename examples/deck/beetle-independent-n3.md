# Beetle and 256 cars in Notation3

[beetle-independent-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-independent-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-independent-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-independent-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-independent-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-independent-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent)

## The question

How much work is recorded when the same uncertainty occurs on 256 cars?

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) showed how binary clauses can be processed by combining
pairs. This fleet illustrates a further simplification. Facts about
different cars have no common proposition on which to resolve.

## What we tell eyemind

The pair `(:car ?i)` identifies a vehicle. Every rule uses the same subject throughout, so evidence stays with that vehicle. The check report contains 256 inspections in 4,096 steps. The excerpts show the first two answers.

```n3
# Each of 256 cars needs inspection regardless of its colour, with a separate pair
# per car.
# Run with shared/binary-cases.n3.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .
@prefix math: <http://www.w3.org/2000/10/swap/math#> .

:fleet :car 1 .
{ :fleet :car ?i . ?i math:lessThan 256 . (?i 1) math:sum ?j } => { :fleet :car ?j } .

# Keep the vehicle number in every premise and conclusion.
{ :fleet :car ?i } => {
  (:car ?i) :either (:green :blue) .
  (:car ?i) :leads (:green :inspect) .
  (:car ?i) :leads (:blue :inspect) .
} .

{ ?car :holds ?p } log:query { ?car :holds ?p } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .

(:car 2) :holds :inspect .
(:car 1) :holds :inspect .
```

The corresponding claims in the check report are

```js
result([iri('https://example.org/beetle#car'), 2], iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#inspect'))
result([iri('https://example.org/beetle#car'), 1], iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#inspect'))
```

## What the proof establishes

The verdict is **checked**. The report verifies the answers to the N3 queries against the compiled rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-independent-n3.n3 examples/shared/binary-cases.n3
node bin/eyemind.js --prove-and-check examples/beetle-independent-n3.n3 examples/shared/binary-cases.n3
```

Change 256 to 3 in the numbering rule. The result contains three inspections and no colours.
