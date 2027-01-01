# Existential rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/existential-rules.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/existential-rules.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/existential-rules.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/existential-rules.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/existential-rules.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=existential-rules)

## The question

Every person has a parent, every customer who ordered has an invoice, and
colleagues meet, even when nobody names the parent, the invoice or the
meeting. How do rules state that such things exist without inventing too
many of them, or merging ones that should stay apart?

## Intuitive answer

By giving the unknown one a placeholder. Everybody has a father and a mother, also when we do not know their names, so
we write "the parent of Ann" on a card. Ann and Bob get different cards. Who already has a named parent needs none.
And everybody who talks about the same meeting uses the same card.

## Historical background

The chase grew out of work on database dependencies. In 1979 Maier,
Mendelzon and Sagiv used it to test what follows when dependencies constrain
the rows a database may contain. Rules that require another object have a
similar constructive reading: applying the rule supplies a witness, as with
the parents and invoices here.
[Maier, Mendelzon and Sagiv, Testing Implications of Data Dependencies](https://research.ibm.com/publications/testing-implications-of-data-dependencies)

## What we tell eyemind

The JSON-LD data names two people, two children of Eve, three orders and
one pair of colleagues. A blank node in a head, written `{"@id":
"_:parent"}`, is a new node for each firing, named by a Skolem term built
from the rule and the bound values of its head. Ann and Bob each get a
parent of their own. Carl ordered twice, but the invoice rule's head binds
only the customer, so the same invoice comes back. The meeting is one node
shared by the three triples of its head. The sibling rule reads the
parent's other child with `@reverse` and keeps two different children with
`not_identical`.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/existential-rules)

## What eyemind concludes

The eleven conclusions of the Logic Script example, as RDF: two unnamed
parents, Dan and Fay as siblings both ways, one invoice each for Carl and
Dora, both sent, and one meeting with Ann and Dora as attendees.

```js
rdf(iri('http://example.org/people#ann'), iri('http://example.org/people#hasParent'), skolem(9, 'W_1', [iri('http://example.org/people#ann')]), 'default_graph')
rdf(iri('http://example.org/people#carl'), iri('http://example.org/people#invoice'), skolem(11, 'W_1', [iri('http://example.org/people#carl')]), 'default_graph')
rdf(skolem(13, 'W_1', [iri('http://example.org/people#ann'), iri('http://example.org/people#dora')]), iri('http://example.org/people#attendee'), iri('http://example.org/people#dora'), 'default_graph')
```

## What the proof establishes

The checker recomputes every witness from its rule and bindings, so each
invented node is the one its firing names. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/existential-rules.jsonld examples/data/existential-rules.jsonld
node bin/eyemind.js --proof examples/existential-rules.jsonld examples/data/existential-rules.jsonld
node bin/eyemind.js --check-proof examples/proof/existential-rules.jsonld examples/existential-rules.jsonld examples/data/existential-rules.jsonld
```
