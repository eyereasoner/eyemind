# Beetle and a recovered conclusion in Notation3

[beetle-covered-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-covered-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [covered-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/covered-cases.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-covered-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-covered-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-covered-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-covered-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered)

## The question

Can we recover the missing conclusion without choosing a colour or a finish?

## Historical background

Gentzen’s natural deduction in 1935 gave a rule for reasoning by cases.
A premise common to both cases can remain in force while we examine
each alternative. Here we keep the colour fixed as we consider the
two finishes, then use the resulting implication for each colour.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

The extra rules hold one colour fixed while they compare both finishes. This gives a link to inspection for each colour. The binary rules can now establish inspection.

```n3
# Each colour guarantees inspection across both finishes, resolving the original
# open question.
# Run with shared/binary-cases.n3 shared/covered-cases.n3.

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

:beetle :holds :inspect .
```

The corresponding claims in the check report are

```js
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#inspect'))
```

## What the proof establishes

The verdict is **checked**. The report verifies the answers to the N3 queries against the compiled rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-covered-n3.n3 examples/shared/binary-cases.n3 examples/shared/covered-cases.n3
node bin/eyemind.js --prove-and-check examples/beetle-covered-n3.n3 examples/shared/binary-cases.n3 examples/shared/covered-cases.n3
```

Omit the last file to recover the unresolved answer.
