# SKOS thesaurus rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/thesaurus.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/thesaurus.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/thesaurus.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/thesaurus.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/thesaurus.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=thesaurus)

## The question

A transport thesaurus says that cycling is a kind of active travel, which
is a kind of travel; that cycling matches biking exactly, and biking bike
travel; that walking is related to cycling; and that an ordered collection
lists cycling and walking. What does SKOS let us conclude?

## Intuitive answer

That cycling is a form of travel, that cycling, biking and bike travel are the same notion, and that walking is also
related to cycling. A thesaurus says only the shortest steps. The rest you fill in: a kind of a kind is also a kind,
and what matches one way also matches the other way.

## Historical background

The W3C standardized SKOS in 2009 so thesauri, taxonomies, and similar
knowledge organization systems could be shared as RDF. It kept distinctions
such as broader concepts, mappings between schemes, and ordered
collections, and stated their consequences as numbered entailment rules.
The transport example combines all three.
[W3C, 2009 SKOS Reference](https://www.w3.org/TR/2009/REC-skos-reference-20090818/)

## What we tell eyemind

The JSON-LD data uses the SKOS vocabulary; the ordered collection's
`memberList` is an `@list`. Each rule carries the number of its SKOS
Reference entailment: S8 for top concepts, S25 and S26 for the inverses of
`broader` and of its transitive version, S21 and S22 for the transitive
closure, written with a nested node, S23 for the symmetric `related`, S44
and S45 for exact matches, and S36 for collection members. For S36, a
backward relation, `in_list`, walks from a list cell back along
`rdf:rest` to the collection whose list holds it, so every `rdf:first` of
the list gives a member.
[SKOS profile version](https://eyereasoner.github.io/eyemind/examples/deck/thesaurus-skos)

## What eyemind concludes

Travel is the scheme's top concept, cycling is under active travel and
travel, cycling, biking and bike travel all match exactly, walking and
cycling are related both ways, and the collection has cycling and walking
as members: the SKOS consequences of the profile example for these rules.

```js
rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#travel'), 'default_graph')
rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/2004/02/skos/core#member'), iri('https://example.org/transport#walking'), 'default_graph')
```

## What the proof establishes

Each conclusion replays from the triples its rule matched, and each member
from the `in_list` calls down to the collection's `memberList`. The report
ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/thesaurus.jsonld examples/data/thesaurus.jsonld
node bin/eyemind.js --proof examples/thesaurus.jsonld examples/data/thesaurus.jsonld
node bin/eyemind.js --check-proof examples/proof/thesaurus.jsonld examples/thesaurus.jsonld examples/data/thesaurus.jsonld
```
