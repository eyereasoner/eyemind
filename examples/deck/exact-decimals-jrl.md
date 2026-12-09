# Exact decimals and doubles in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/exact-decimals-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/exact-decimals-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/exact-decimals-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/exact-decimals-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/exact-decimals-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=exact-decimals-jrl)

## The question

An invoice of 0.1 and 0.2 should total 0.3, also beyond the range where a
double holds every integer, while two sensor readings of 0.1 and 0.2 are
doubles. How do rules over JSON-LD data keep the two kinds of number apart?

## Historical background

XML Schema distinguished exact decimal values from the finite binary
floating-point values of double. SPARQL adopted numeric operations over
these datatypes. Keeping the distinction matters when an invoice total
should add up in decimal and a measurement arrives as a double.
[W3C, XML Schema Part 2](https://www.w3.org/TR/xmlschema-2/) · [SPARQL 1.1 operators](https://www.w3.org/TR/sparql11-query/#OperatorMapping)

## What we tell eyemind

In JSON-LD a JSON number with a fraction is an `xsd:double`. The data
therefore types each price `xsd:decimal` in its context and writes it as a
string, while the readings are plain JSON numbers. Two rules collect a
node's values with `findall_sorted` over a graph pattern and add them with
`rdf_sum`, which follows SPARQL's numeric type promotion: decimals add
exactly, doubles as binary64. A third rule divides two integers with
`rdf_div`, whose result is a decimal.
[SPARQL RL version](https://eyereasoner.github.io/eyemind/examples/deck/exact-decimals-srl)

## What eyemind concludes

The invoice totals 0.3 and the large invoice 9007199254740993.3, exactly;
the measurement sums to the double 0.30000000000000004; 1/8 is 0.125, and
1/3 rounds to 34 significant digits. These are the values of the SPARQL RL
example.

```js
rdf(iri('https://example.org/numbers/invoice'), iri('https://example.org/numbers/total'), literal('0.3', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')
rdf(iri('https://example.org/numbers/measurement'), iri('https://example.org/numbers/sum'), literal('0.30000000000000004', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')
```

## What the proof establishes

The checker recomputes each sum and division with the same decimal and
binary64 rules, from the values the data holds. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/exact-decimals-jrl.jrl examples/data/exact-decimals-jrl.jsonld
node bin/eyemind.js --proof examples/exact-decimals-jrl.jrl examples/data/exact-decimals-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/exact-decimals-jrl.js examples/exact-decimals-jrl.jrl examples/data/exact-decimals-jrl.jsonld
```
