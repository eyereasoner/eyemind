# Exact invoice totals and floating measurements

*Does 0.1 plus 0.2 make exactly 0.3?*

[exact-decimals-srl.srl](https://github.com/eyereasoner/eyemind/blob/main/examples/exact-decimals-srl.srl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/exact-decimals-srl.ttl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/exact-decimals-srl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/exact-decimals-srl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=exact-decimals-srl)

---

## The question

Does 0.1 plus 0.2 make exactly 0.3?

---

## Intuitive answer

Yes, when you calculate as on paper, with decimals. Many programs use doubles, and a double cannot hold 0.1 exactly,
just as you cannot write one third with a few digits. Then the sum becomes 0.30000000000000004. eyemind can do both,
and the type of the number says which one is meant.

---

## Historical background

Early computers each rounded in their own way, and the same program could
give different answers on another machine. The IEEE standard for
floating-point numbers ended much of that in 1985. It settled how a tenth is
rounded in binary, but a tenth still has no exact binary form. The revision
of 2008 therefore added decimal formats. SPARQL has both kinds, and this
example shows the difference on an invoice.
[IEEE 754](https://en.wikipedia.org/wiki/IEEE_754) · [SPARQL 1.1 operators](https://www.w3.org/TR/sparql11-query/#OperatorMapping)

---

## What the program says

```srl
# An invoice adds decimal prices without binary rounding, even above the
# exact integer range of a double. It also shows the binary64 double sum
# 0.1e0 + 0.2e0, infinities, NaN, exact division and rounded decimal division.
PREFIX : <https://example.org/numbers/>

RULE {
  :invoice :total ?total ; :largeTotal ?large ; :eighth ?eighth ; :third ?third .
  :measurement :doubleSum ?double ; :overflow ?overflow ; :invalid ?nan ; :negativeInfinity ?negative .
} WHERE {
  SET(?total := 0.1 + 0.2)
  SET(?large := 9007199254740993.1 + 0.2)
  SET(?eighth := 1 / 8)
  SET(?third := 1 / 3)
  SET(?double := 0.1e0 + 0.2e0)
  SET(?overflow := 1e300 * 1e300)
  SET(?nan := 0e0 / 0e0)
  SET(?negative := 1e0 / -0e0)
}
```

These functions and numeric promotions follow [SPARQL RL](https://www.w3.org/TR/sparql12-rl/), with the expression functions defined by SPARQL.

---

## What eyemind concludes

```ttl
PREFIX : <https://example.org/numbers/>
PREFIX xsd: <http://www.w3.org/2001/XMLSchema#>

:invoice :total 0.3 .
:invoice :largeTotal 9007199254740993.3 .
:invoice :eighth 0.125 .
:invoice :third 0.3333333333333333333333333333333333 .
:measurement :doubleSum "0.30000000000000004"^^xsd:double .
:measurement :overflow "INF"^^xsd:double .
:measurement :invalid "NaN"^^xsd:double .
:measurement :negativeInfinity "-INF"^^xsd:double .
```

The decimal total is exactly 0.3, and the larger total retains digits beyond the exact integer range of a double. The eighth is exact. The third is rounded to 34 significant digits. Double addition produces 0.30000000000000004; double overflow and division by zero produce the displayed IEEE-754 infinities and NaN.

The check report records these claims:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
inf(iri('https://example.org/numbers/invoice'), iri('https://example.org/numbers/total'), literal('0.3', datatype('http://www.w3.org/2001/XMLSchema#decimal')))
inf(iri('https://example.org/numbers/invoice'), iri('https://example.org/numbers/largeTotal'), literal('9007199254740993.3', datatype('http://www.w3.org/2001/XMLSchema#decimal')))
inf(iri('https://example.org/numbers/invoice'), iri('https://example.org/numbers/eighth'), literal('0.125', datatype('http://www.w3.org/2001/XMLSchema#decimal')))
inf(iri('https://example.org/numbers/invoice'), iri('https://example.org/numbers/third'), literal('0.3333333333333333333333333333333333', datatype('http://www.w3.org/2001/XMLSchema#decimal')))
inf(iri('https://example.org/numbers/measurement'), iri('https://example.org/numbers/doubleSum'), literal('0.30000000000000004', datatype('http://www.w3.org/2001/XMLSchema#double')))
inf(iri('https://example.org/numbers/measurement'), iri('https://example.org/numbers/overflow'), literal('INF', datatype('http://www.w3.org/2001/XMLSchema#double')))
inf(iri('https://example.org/numbers/measurement'), iri('https://example.org/numbers/invalid'), literal('NaN', datatype('http://www.w3.org/2001/XMLSchema#double')))
inf(iri('https://example.org/numbers/measurement'), iri('https://example.org/numbers/negativeInfinity'), literal('-INF', datatype('http://www.w3.org/2001/XMLSchema#double')))
```

---

## What the proof establishes

The decimal calculations are ordinary rules over exact integer coefficients
and scales. The proof cites the program compiled from the rule set: one step
for each of the eight inferred triples, and 168 call tables holding every
answer of the decimal and numeric helper calls the questions make, such as
reading `0.1` as `decimal(1, 1)` or promoting an integer to a decimal.

The saved report ends with `verdict('checked')`. The checker follows the
certificate without calling the reasoning engine: it checks each call table
by applying the compiled rules one level, computing their integer arithmetic
and the float64 primitive used for double results, including the
exceptional values, itself. It requires the listing to be closed under the
rules and replays each listed triple's firing. The verdict establishes that
the claims follow from the program and are every answer of its questions.

---

## Try it

```sh
node bin/eyemind.js examples/exact-decimals-srl.srl
node bin/eyemind.js --proof examples/exact-decimals-srl.srl
node bin/eyemind.js --check-proof examples/proof/exact-decimals-srl.jsonld examples/exact-decimals-srl.srl
```
