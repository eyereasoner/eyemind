# Completing route distances

*Missing kilometre distances are converted from miles without replacing base data.*

[distances-srl.srl](https://github.com/eyereasoner/eyemind/blob/main/examples/distances-srl.srl) · [data/distances-srl.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/distances-srl.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/distances-srl.ttl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/distances-srl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/distances-srl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=distances-srl)

---

## The question

Which kilometre distances need computing from miles?

---

## Intuitive answer

Those to Bruges and to Brussels: 48 and 56 kilometres. For Antwerp the sign already says 60, so there is nothing to
compute. First look whether the answer is there, and only calculate when it is missing. So what was measured is never
painted over.

---

## Historical background

A 1959 agreement fixed the international yard at exactly 0.9144 metres.
That makes 5,280 international feet exactly 1.609344 kilometres, the
multiplier used by this example. The final integer conversion is a choice
made by the rule.
[US National Bureau of Standards, 1959 annual report](https://nvlpubs.nist.gov/nistpubs/Legacy/MP/nbsmiscellaneouspub229.pdf) · [NIST, exact conversion factors](https://www.nist.gov/pml/us-surveyfoot/revised-unit-conversion-factors)

---

## What the program says

`distances-srl.srl`:

```srl
# A route planner has distances in miles, some already converted. Kilometres
# are computed only for routes whose base data has none, so a given value is
# never overwritten. Shows SET with arithmetic, an xsd:integer cast, and
# NOT GROUND, which looks only at the base graph supplied with the rule set.
PREFIX : <http://example.org/routes#>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

RULE { ?route :distanceKm ?km }
WHERE {
  ?route :distanceMiles ?miles
  NOT GROUND { ?route :distanceKm ?given }
  SET(?km := xsd:integer(?miles * 1.609344))
}
```

`data/distances-srl.ttl`:

```ttl
# Three routes have distances in miles; one already has a kilometre value.
# The companion rules fill only missing values, showing NOT GROUND and a cast.
PREFIX : <http://example.org/routes#>

:ghent-bruges :distanceMiles 30 .
:ghent-antwerp :distanceMiles 37 ; :distanceKm 60 .
:ghent-brussels :distanceMiles 35 .
```

---

## What eyemind concludes

The command writes these conclusions in its native output format:

```ttl
PREFIX : <http://example.org/routes#>

:ghent-bruges :distanceKm 48 .
:ghent-brussels :distanceKm 56 .
```

NOT GROUND excludes the Antwerp route because its base graph already supplies 60 kilometres. Arithmetic and an integer cast give 48 kilometres for Bruges and 56 for Brussels.

The check report records the corresponding claims as JavaScript expressions:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
inf(iri('http://example.org/routes#ghent-bruges'), iri('http://example.org/routes#distanceKm'), 48)
inf(iri('http://example.org/routes#ghent-brussels'), iri('http://example.org/routes#distanceKm'), 56)
```

---

## What the proof establishes

The saved report ends with `verdict('checked')`. The proof cites the
program compiled from the rule set and its data, with each inference as an
`inf(S, P, O)` triple. Each kilometre value has a step citing the compiled
rule with its bindings, including the exact decimal product `48.28032`
before the cast. The listings `derived(Pattern, Facts)` hold the inferred
triples, and the call tables every answer of each call the question makes:
the miles triples, the arithmetic helpers of the compiled rule set and the
NOT GROUND test, whose table is empty for the Bruges and Brussels routes:

```js
called(srl_not_1_1(iri('http://example.org/routes#ghent-bruges')), [])
```

The checker follows this certificate without calling the reasoning engine.
It checks each call table by applying the compiled program one level, so an
empty table for NOT GROUND must agree with the base graph, requires the
listings to be closed under the rule, and replays each listed triple's
firing, computing the arithmetic itself. The verdict establishes that the
claims follow from the program and are every answer of its question.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/distances-srl.srl examples/data/distances-srl.ttl
node bin/eyemind.js --proof examples/distances-srl.srl examples/data/distances-srl.ttl
node bin/eyemind.js --check-proof examples/proof/distances-srl.jsonld examples/distances-srl.srl examples/data/distances-srl.ttl
```
