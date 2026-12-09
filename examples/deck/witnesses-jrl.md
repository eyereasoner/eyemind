# Minted record IRIs in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/witnesses-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/witnesses-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/witnesses-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/witnesses-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/witnesses-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=witnesses-jrl)

## The question

Every person gets a record that is owned by that person. How can one rule
give each person a record of their own, with a name that anyone can
recompute, rather than a blank node?

## Historical background

The database chase was introduced to test the consequences of data
dependencies. A dependency can require that a related record exist and that
several fields refer to the same value. This example shows the
corresponding rule pattern, where several conclusions from one firing share
a witness, here one the rule names itself.
[Maier, Mendelzon and Sagiv, Testing Implications of Data Dependencies](https://research.ibm.com/publications/testing-implications-of-data-dependencies)

## What we tell eyemind

The JSON-LD data names Alice and Bob as people. The rule unifies the
person with `iri(Text)` to read the text of their IRI, appends `/record`
with `atom_concat`, and makes the record's IRI with `iri(...)`. Its head
nests the record, by that IRI, under the person, with the person as its
owner: two triples that share the minted IRI. The same person always gives
the same record, and two people never share one, as the structured witness
`record('person_rule', Name)` does in the Logic Script example.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/witnesses)

## What eyemind concludes

Alice and Bob each have a record of their own, and each record is owned by
its person: the four conclusions of the Logic Script example, as RDF.

```js
rdf(iri('http://example.org/people/alice'), iri('http://example.org/people/record'), iri('http://example.org/people/alice/record'), 'default_graph')
rdf(iri('http://example.org/people/alice/record'), iri('http://example.org/people/owner'), iri('http://example.org/people/alice'), 'default_graph')
```

## What the proof establishes

The checker recomputes each minted IRI from the person's IRI, and checks
that it is an IRI an RDF head may hold. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/witnesses-jrl.jrl examples/data/witnesses-jrl.jsonld
node bin/eyemind.js --proof examples/witnesses-jrl.jrl examples/data/witnesses-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/witnesses-jrl.js examples/witnesses-jrl.jrl examples/data/witnesses-jrl.jsonld
```
