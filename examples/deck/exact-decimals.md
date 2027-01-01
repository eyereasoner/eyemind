# Exact decimals and doubles

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/exact-decimals.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/exact-decimals.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/exact-decimals.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/exact-decimals.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/exact-decimals.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=exact-decimals)

## The question

An invoice of 0.1 and 0.2 should total 0.3, also beyond the range where a
double holds every integer, while two sensor readings of 0.1 and 0.2 are
doubles. How do rules over JSON-LD data keep the two kinds of number apart?

## Intuitive answer

By leaving each number as it was meant. An amount of money is a decimal: 0.1 and 0.2 make exactly 0.3, as on paper. A
sensor reading is a double, which cannot hold 0.1 exactly, just as you cannot write one third with a few digits. There
the sum is 0.30000000000000004. The rules never mix the two.

## Historical background

In 1585 Simon Stevin from Bruges published *De Thiende*, twenty-nine pages
on calculating with decimal fractions. Stevin wrote it for stargazers,
surveyors, carpet-makers, wine-gaugers, mint-masters and "all kind of
merchants", and expected that money, measures and weights would become
decimal too. The invoice in this example is for those merchants. Its tenths
stay tenths, while the sensors may use doubles.
[Simon Stevin](https://mathshistory.st-andrews.ac.uk/Biographies/Stevin/) · [XML Schema Part 2](https://www.w3.org/TR/xmlschema-2/)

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
node bin/eyemind.js examples/exact-decimals.jsonld examples/data/exact-decimals.jsonld
node bin/eyemind.js --proof examples/exact-decimals.jsonld examples/data/exact-decimals.jsonld
node bin/eyemind.js --check-proof examples/proof/exact-decimals.jsonld examples/exact-decimals.jsonld examples/data/exact-decimals.jsonld
```
