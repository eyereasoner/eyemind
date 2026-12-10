# Euclid's algorithm in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/euclid-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=euclid-jrl)

## The question

What are the greatest common divisor and the least common multiple of 1071
and 462, of 35 and 64, and of 48 and 180? Which of these pairs are
coprime, and what are 84/126, 1071/462, 17/51 and 10/7 in lowest terms?

## Historical background

Book VII of Euclid's Elements finds the greatest common measure of two
numbers by repeatedly subtracting the smaller from the larger, then
continuing with the remainder, until a remainder measures the number before
it (Proposition 2). Proposition 1 shows that when the process ends at the
unit, the numbers are prime to one another. Taking a remainder does a whole
run of those subtractions at once, which is the step the rules recurse on.
[Euclid's Elements, Book VII, Proposition 2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## What we tell eyemind

The JSON-LD data names three pairs and four fractions as nodes with their
numbers. A tabled logical relation `gcd` has the two rules of the
algorithm: the divisor of A and 0 is A, and that of A and B is the divisor
of B and `mod(A, B)`. The least common multiple reuses it as
`floordiv(mul(A, B), G)`. Queries match the pairs and fractions as graph
patterns and attach each result to its node as RDF: `gcd` and `lcm`, the
type `ex:CoprimePair` when the divisor is 1, and the fraction's lowest
numerator and denominator.
[Logical English version](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## What eyemind concludes

The answers are those of the Logical English example. 1071 and 462 have
the divisor 21 and the multiple 23562, 35 and 64 are coprime, and 84/126
reduces to 2/3.

```js
result_rdf(iri('http://example.org/euclid#pair_1071_462'), iri('http://example.org/euclid#gcd'), 21, 'default_graph')
result_rdf(iri('http://example.org/euclid#pair_35_64'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/euclid#CoprimePair'), 'default_graph')
result_rdf(iri('http://example.org/euclid#fraction_84_126'), iri('http://example.org/euclid#lowestNumerator'), 2, 'default_graph')
result_rdf(iri('http://example.org/euclid#fraction_84_126'), iri('http://example.org/euclid#lowestDenominator'), 3, 'default_graph')
```

## What the proof establishes

The proof records the call table of every `gcd` call, down to its base
case: `gcd(1071, 462)` rests on `gcd(462, 147)`, `gcd(147, 21)` and
`gcd(21, 0)`. The checker recomputes each remainder and quotient with exact
integers and reports `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/euclid-jrl.jrl examples/data/euclid-jrl.jsonld
node bin/eyemind.js --proof examples/euclid-jrl.jrl examples/data/euclid-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/euclid-jrl.js examples/euclid-jrl.jrl examples/data/euclid-jrl.jsonld
```
