# Beetle and conditional choices in Notation3

[beetle-conditional-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-conditional-n3.n3) · [binary-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.n3) · [covered-cases.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/covered-cases.n3) · [joint-effects.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/joint-effects.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-conditional-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-conditional-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-conditional-n3.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-conditional-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional)

## The question

Does the Beetle need inspection when its colour determines the test?
What about a van whose test depends on both colour and finish?
And what if a truck needs two checks together?

## Historical background

Gentzen’s 1935 account of natural deduction lets an argument use
a temporary assumption and retain an implication when the assumption
is discharged. Here green is the condition under which we can reason
about matte and glossy. It stays in the conclusion of that argument
as the premise of an implication.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

The Beetle has one test per colour. The van needs a different test in each adjacent cell of its colour and finish table. Both tests lead to inspection. For the truck the checks must come in pairs. Texture and thickness both follow for green and matte, so that pair suffices for inspection. Shine and adhesion cover green and glossy.

```n3
# Three vehicles need inspection, even when two checks must be combined within a
# single case.
# Run with shared/binary-cases.n3 shared/covered-cases.n3 shared/joint-effects.n3.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

:beetle :either (:green :blue) .
:beetle :fork (:green :matte :glossy) .
:beetle :fork (:blue :metallic :pearl) .
:beetle :joint (:green :matte :paint_test) .
:beetle :joint (:glossy :green :paint_test) .
:beetle :joint (:blue :metallic :coating_test) .
:beetle :joint (:blue :pearl :coating_test) .
:beetle :leads (:paint_test :inspect) .
:beetle :leads (:coating_test :inspect) .

# Each row and column of the van’s table uses both tests.
:van :either (:green :blue) .
:van :either (:matte :glossy) .
:van :joint (:green :matte :paint_test) .
:van :joint (:green :glossy :coating_test) .
:van :joint (:blue :matte :coating_test) .
:van :joint (:blue :glossy :paint_test) .
:van :leads (:paint_test :inspect) .
:van :leads (:coating_test :inspect) .
:van :case_target :inspect .

# Both checks must follow from the same colour and finish.
:truck :either (:green :blue) .
:truck :leads (:blue :inspect) .
:truck :fork (:green :matte :glossy) .
:truck :joint (:green :matte :texture) .
:truck :joint (:matte :green :thickness) .
:truck :joint (:texture :thickness :inspect) .
:truck :joint (:green :glossy :shine) .
:truck :joint (:glossy :green :adhesion) .
:truck :joint (:shine :adhesion :inspect) .
:truck :case_target :inspect .

{ :beetle :leads (:green :paint_test) } log:query { :beetle :leads (:green :paint_test) } .
{ :beetle :leads (:blue :coating_test) } log:query { :beetle :leads (:blue :coating_test) } .
{ ?S :holds ?P } log:query { ?S :holds ?P } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .

:beetle :leads (:green :paint_test) .
:beetle :leads (:blue :coating_test) .
:truck :holds :inspect .
:beetle :holds :inspect .
:van :holds :inspect .
```

The corresponding claims in the check report are

```js
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#leads'), [iri('https://example.org/beetle#green'), iri('https://example.org/beetle#paint_test')])
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#leads'), [iri('https://example.org/beetle#blue'), iri('https://example.org/beetle#coating_test')])
result(iri('https://example.org/beetle#truck'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#inspect'))
result(iri('https://example.org/beetle#beetle'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#inspect'))
result(iri('https://example.org/beetle#van'), iri('https://example.org/beetle#holds'), iri('https://example.org/beetle#inspect'))
```

## What the proof establishes

The verdict is **checked**. The report verifies the answers to the N3 queries against the compiled rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-conditional-n3.n3 examples/shared/binary-cases.n3 examples/shared/covered-cases.n3 examples/shared/joint-effects.n3
node bin/eyemind.js --prove-and-check examples/beetle-conditional-n3.n3 examples/shared/binary-cases.n3 examples/shared/covered-cases.n3 examples/shared/joint-effects.n3
```

Remove the truck’s thickness check from green and matte. Only the truck loses its inspection guarantee.
