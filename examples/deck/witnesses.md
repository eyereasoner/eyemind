# Minted record IRIs

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/witnesses.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/witnesses.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/witnesses.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/witnesses.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/witnesses.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=witnesses)

## The question

Every person gets a record that is owned by that person. How can one rule
give each person a record of their own, with a name that anyone can
recompute, rather than a blank node?

## Intuitive answer

By making the name out of the person's own name, as in "record of Alice". Anyone who knows Alice can work out what her
record is called, and it can never be Bob's. So both statements about one record use the same name, and nobody has to
hand out numbers.

## Historical background

How can two computers name the same thing without asking each other? Apollo
Computer used unique identifiers in its Network Computing System of 1987.
The Internet standard for them, RFC 4122 of July 2005, includes a kind that
is computed from a name, so that anyone who knows the name finds the same
identifier. The record IRIs in this example are made in that spirit, from
the person they belong to.
[UUID, History](https://en.wikipedia.org/wiki/Universally_unique_identifier#History) · [RFC 4122](https://www.rfc-editor.org/rfc/rfc4122)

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
node bin/eyemind.js examples/witnesses.jsonld examples/data/witnesses.jsonld
node bin/eyemind.js --proof examples/witnesses.jsonld examples/data/witnesses.jsonld
node bin/eyemind.js --check-proof examples/proof/witnesses.jsonld examples/witnesses.jsonld examples/data/witnesses.jsonld
```
