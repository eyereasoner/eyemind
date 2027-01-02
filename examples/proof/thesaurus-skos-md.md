# Proof in Logic Markdown

## Answers

### far(?word, ?wide)

- far([cycling], [travel])

### synonym([cycling], ?other)

- synonym([cycling], <https://example.org/transport#biking>)
- synonym([cycling], [bike travel])

### place(?text, ?wide, ?collection)

- place(Cycling, [travel], [active modes])

## Check results

### far(?word, ?wide)

- [x] far([cycling], [travel])

### synonym(?word, ?other)

- [x] synonym([cycling], <https://example.org/transport#biking>)
- [x] synonym(<https://example.org/transport#biking>, [bike travel])
- [x] synonym(<https://example.org/transport#biking>, [cycling])
- [x] synonym([bike travel], <https://example.org/transport#biking>)
- [x] synonym([bike travel], [cycling])
- [x] synonym([cycling], [bike travel])

## Steps

### question 1([cycling], [travel])

Clause 4, line 36:

?word = [cycling], ?wide = [travel]

- far([cycling], [travel])

### far([cycling], [travel])

Clause 1, line 18:

?word = [cycling], ?wide = [travel]

- wider([cycling], [travel])
- not next([cycling], [travel])

### wider([cycling], [travel])

Clause 247, line 10:

`S` = [cycling], `O` = [travel], `G` = default\_graph, `V` = [travel]

- [cycling] [broader transitive] [travel]
- md:resource([cycling])
- md:value([travel], [travel])

### [cycling] [broader transitive] [travel]

Clause 416:

`S` = [cycling], `M` = [active travel], `G` = default\_graph, `O` = [travel]

- [cycling] [broader transitive] [active travel]
- [active travel] [broader transitive] [travel]

### [cycling] [broader transitive] [active travel]

Clause 394:

`S` = [cycling], `O` = [active travel], `G` = default\_graph

- [cycling] [broader] [active travel]

### [cycling] [broader] [active travel]

Clause 259.

### [active travel] [broader transitive] [travel]

Clause 394:

`S` = [active travel], `O` = [travel], `G` = default\_graph

- [active travel] [broader] [travel]

### [active travel] [broader] [travel]

Clause 261.

### wider([cycling], [active travel])

Clause 247, line 10:

`S` = [cycling], `O` = [active travel], `G` = default\_graph, `V` = [active travel]

- [cycling] [broader transitive] [active travel]
- md:resource([cycling])
- md:value([active travel], [active travel])

### wider([active travel], [travel])

Clause 247, line 10:

`S` = [active travel], `O` = [travel], `G` = default\_graph, `V` = [travel]

- [active travel] [broader transitive] [travel]
- md:resource([active travel])
- md:value([travel], [travel])

### next([cycling], [active travel])

Clause 249, line 11:

`S` = [cycling], `O` = [active travel], `G` = default\_graph, `V` = [active travel]

- [cycling] [broader] [active travel]
- md:resource([cycling])
- md:value([active travel], [active travel])

### next([active travel], [travel])

Clause 249, line 11:

`S` = [active travel], `O` = [travel], `G` = default\_graph, `V` = [travel]

- [active travel] [broader] [travel]
- md:resource([active travel])
- md:value([travel], [travel])

### [cycling] [label] `literal('Cycling', lang('en'))`

Clause 373:

`S` = [cycling], `O` = `literal('Cycling', lang('en'))`, `G` = default\_graph

- [cycling] <http://www.w3.org/2004/02/skos/core#prefLabel> `literal('Cycling', lang('en'))`

### [cycling] <http://www.w3.org/2004/02/skos/core#prefLabel> `literal('Cycling', lang('en'))`

Clause 258.

### <https://example.org/transport#walking> <http://www.w3.org/2004/02/skos/core#note> `literal('Travel on foot', lang('en'))`

Clause 377:

`S` = <https://example.org/transport#walking>, `O` = `literal('Travel on foot', lang('en'))`, `G` = default\_graph

- <https://example.org/transport#walking> <http://www.w3.org/2004/02/skos/core#definition> `literal('Travel on foot', lang('en'))`

### <https://example.org/transport#walking> <http://www.w3.org/2004/02/skos/core#definition> `literal('Travel on foot', lang('en'))`

Clause 268.

### <https://example.org/transport#scheme> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#ConceptScheme>

Clause 383:

`S` = <https://example.org/transport#scheme>, `O` = [travel], `G` = default\_graph

- <https://example.org/transport#scheme> <http://www.w3.org/2004/02/skos/core#hasTopConcept> [travel]

### <https://example.org/transport#scheme> <http://www.w3.org/2004/02/skos/core#hasTopConcept> [travel]

Clause 257.

### [travel] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 384:

`S` = <https://example.org/transport#scheme>, `O` = [travel], `G` = default\_graph

- <https://example.org/transport#scheme> <http://www.w3.org/2004/02/skos/core#hasTopConcept> [travel]

### [travel] <http://www.w3.org/2004/02/skos/core#topConceptOf> <https://example.org/transport#scheme>

Clause 387:

`S` = <https://example.org/transport#scheme>, `O` = [travel], `G` = default\_graph

- <https://example.org/transport#scheme> <http://www.w3.org/2004/02/skos/core#hasTopConcept> [travel]

### <https://example.org/transport#walking> <http://www.w3.org/2004/02/skos/core#semanticRelation> [cycling]

Clause 392:

`S` = <https://example.org/transport#walking>, `O` = [cycling], `G` = default\_graph

- <https://example.org/transport#walking> <http://www.w3.org/2004/02/skos/core#related> [cycling]

### <https://example.org/transport#walking> <http://www.w3.org/2004/02/skos/core#related> [cycling]

Clause 269.

### [active travel] <http://www.w3.org/2004/02/skos/core#narrower> [cycling]

Clause 396:

`S` = [cycling], `O` = [active travel], `G` = default\_graph

- [cycling] [broader] [active travel]

### [travel] <http://www.w3.org/2004/02/skos/core#narrower> [active travel]

Clause 396:

`S` = [active travel], `O` = [travel], `G` = default\_graph

- [active travel] [broader] [travel]

### [active travel] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> [cycling]

Clause 398:

`S` = [cycling], `O` = [active travel], `G` = default\_graph

- [cycling] [broader transitive] [active travel]

### [travel] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> [active travel]

Clause 398:

`S` = [active travel], `O` = [travel], `G` = default\_graph

- [active travel] [broader transitive] [travel]

### [active modes] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#OrderedCollection>

Clause 401:

`S` = [active modes], `O` = `bnode('thesaurus-skos-md.ttl', 'list1')`, `G` = default\_graph

- [active modes] <http://www.w3.org/2004/02/skos/core#memberList> `bnode('thesaurus-skos-md.ttl', 'list1')`

### [active modes] <http://www.w3.org/2004/02/skos/core#memberList> `bnode('thesaurus-skos-md.ttl', 'list1')`

Clause 267.

### [cycling] <http://www.w3.org/2004/02/skos/core#closeMatch> <https://example.org/transport#biking>

Clause 403:

`S` = [cycling], `O` = <https://example.org/transport#biking>, `G` = default\_graph

- [cycling] [exact match] <https://example.org/transport#biking>

### [cycling] [exact match] <https://example.org/transport#biking>

Clause 260.

### <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#closeMatch> [bike travel]

Clause 403:

`S` = <https://example.org/transport#biking>, `O` = [bike travel], `G` = default\_graph

- <https://example.org/transport#biking> [exact match] [bike travel]

### <https://example.org/transport#biking> [exact match] [bike travel]

Clause 262.

### [cycling] <http://www.w3.org/2004/02/skos/core#related> <https://example.org/transport#walking>

Clause 412:

`S` = <https://example.org/transport#walking>, `O` = [cycling], `G` = default\_graph

- <https://example.org/transport#walking> <http://www.w3.org/2004/02/skos/core#related> [cycling]

### <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#closeMatch> [cycling]

Clause 414:

`S` = [cycling], `O` = <https://example.org/transport#biking>, `G` = default\_graph

- [cycling] <http://www.w3.org/2004/02/skos/core#closeMatch> <https://example.org/transport#biking>

### [bike travel] <http://www.w3.org/2004/02/skos/core#closeMatch> <https://example.org/transport#biking>

Clause 414:

`S` = <https://example.org/transport#biking>, `O` = [bike travel], `G` = default\_graph

- <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#closeMatch> [bike travel]

### <https://example.org/transport#biking> [exact match] [cycling]

Clause 415:

`S` = [cycling], `O` = <https://example.org/transport#biking>, `G` = default\_graph

- [cycling] [exact match] <https://example.org/transport#biking>

### [bike travel] [exact match] <https://example.org/transport#biking>

Clause 415:

`S` = <https://example.org/transport#biking>, `O` = [bike travel], `G` = default\_graph

- <https://example.org/transport#biking> [exact match] [bike travel]

### [travel] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> [cycling]

Clause 417:

`S` = [travel], `M` = [active travel], `G` = default\_graph, `O` = [cycling]

- [travel] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> [active travel]
- [active travel] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> [cycling]

### <https://example.org/transport#biking> [exact match] <https://example.org/transport#biking>

Clause 418:

`S` = <https://example.org/transport#biking>, `M` = [cycling], `G` = default\_graph, `O` = <https://example.org/transport#biking>

- <https://example.org/transport#biking> [exact match] [cycling]
- [cycling] [exact match] <https://example.org/transport#biking>

### [bike travel] [exact match] [cycling]

Clause 418:

`S` = [bike travel], `M` = <https://example.org/transport#biking>, `G` = default\_graph, `O` = [cycling]

- [bike travel] [exact match] <https://example.org/transport#biking>
- <https://example.org/transport#biking> [exact match] [cycling]

### [bike travel] [exact match] [bike travel]

Clause 418:

`S` = [bike travel], `M` = <https://example.org/transport#biking>, `G` = default\_graph, `O` = [bike travel]

- [bike travel] [exact match] <https://example.org/transport#biking>
- <https://example.org/transport#biking> [exact match] [bike travel]

### [cycling] [exact match] [cycling]

Clause 418:

`S` = [cycling], `M` = <https://example.org/transport#biking>, `G` = default\_graph, `O` = [cycling]

- [cycling] [exact match] <https://example.org/transport#biking>
- <https://example.org/transport#biking> [exact match] [cycling]

### [cycling] [exact match] [bike travel]

Clause 418:

`S` = [cycling], `M` = <https://example.org/transport#biking>, `G` = default\_graph, `O` = [bike travel]

- [cycling] [exact match] <https://example.org/transport#biking>
- <https://example.org/transport#biking> [exact match] [bike travel]

### <http://www.w3.org/2004/02/skos/core#Concept> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#Concept>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### `ent_graph('default_graph')`

Clause 287:

`S` = <https://example.org/transport#scheme>, `P` = <http://www.w3.org/2004/02/skos/core#hasTopConcept>, `O` = [travel], `G` = default\_graph

- <https://example.org/transport#scheme> <http://www.w3.org/2004/02/skos/core#hasTopConcept> [travel]

### <http://www.w3.org/2004/02/skos/core#ConceptScheme> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#ConceptScheme>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### <http://www.w3.org/2004/02/skos/core#Collection> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#Collection>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### <http://www.w3.org/2004/02/skos/core#OrderedCollection> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#OrderedCollection>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### <http://www.w3.org/2004/02/skos/core#inScheme> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#inScheme>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#hasTopConcept> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hasTopConcept>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#topConceptOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#topConceptOf>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#semanticRelation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#semanticRelation>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### [broader] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = [broader], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrower> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrower>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#related>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### [broader transitive] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = [broader transitive], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### [member] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = [member], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#memberList>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#mappingRelation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#mappingRelation>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#closeMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### [exact match] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = [exact match], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#broadMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrowMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#relatedMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#prefLabel> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [label]

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#prefLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = [label]

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'))`

### <http://www.w3.org/2004/02/skos/core#prefLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#prefLabel>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#prefLabel> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#prefLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'))`

### <http://www.w3.org/2004/02/skos/core#altLabel> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [label]

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#altLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = [label]

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'))`

### <http://www.w3.org/2004/02/skos/core#altLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#altLabel>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#altLabel> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#altLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'))`

### <http://www.w3.org/2004/02/skos/core#hiddenLabel> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [label]

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hiddenLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = [label]

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'))`

### <http://www.w3.org/2004/02/skos/core#hiddenLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hiddenLabel>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#hiddenLabel> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hiddenLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'))`

### <http://www.w3.org/2004/02/skos/core#changeNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#changeNote>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#changeNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#changeNote>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#definition> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#definition>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#definition> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#definition>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#editorialNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#editorialNote>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#editorialNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#editorialNote>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#example> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#example>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#example> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#example>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#historyNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#historyNote>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#historyNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#historyNote>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#scopeNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#scopeNote>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#scopeNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#scopeNote>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#note> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#note>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#notation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#DatatypeProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#notation>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#DatatypeProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'))`

### <http://www.w3.org/2004/02/skos/core#inScheme> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2004/02/skos/core#ConceptScheme>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#inScheme>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/2004/02/skos/core#ConceptScheme>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'))`

### <http://www.w3.org/2004/02/skos/core#hasTopConcept> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#ConceptScheme>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hasTopConcept>, `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <http://www.w3.org/2004/02/skos/core#ConceptScheme>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'))`

### <http://www.w3.org/2004/02/skos/core#hasTopConcept> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hasTopConcept>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/2004/02/skos/core#Concept>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'))`

### <http://www.w3.org/2004/02/skos/core#topConceptOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#inScheme>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#topConceptOf>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#inScheme>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#inScheme'))`

### <http://www.w3.org/2004/02/skos/core#topConceptOf> <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#hasTopConcept>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#topConceptOf>, `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <http://www.w3.org/2004/02/skos/core#hasTopConcept>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'))`

### <http://www.w3.org/2004/02/skos/core#semanticRelation> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#semanticRelation>, `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <http://www.w3.org/2004/02/skos/core#Concept>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Concept'))`

### <http://www.w3.org/2004/02/skos/core#semanticRelation> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#semanticRelation>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/2004/02/skos/core#Concept>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'))`

### [broader transitive] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 419:

`G` = default\_graph, `S` = [broader transitive], `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#semanticRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#semanticRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#related>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#semanticRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### <http://www.w3.org/2004/02/skos/core#mappingRelation> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#mappingRelation>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#semanticRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### [broader] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [broader transitive]

Clause 419:

`G` = default\_graph, `S` = [broader], `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = [broader transitive]

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'))`

### <http://www.w3.org/2004/02/skos/core#narrower> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#narrowerTransitive>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrower>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

### [broader] <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#narrower>

Clause 419:

`G` = default\_graph, `S` = [broader], `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <http://www.w3.org/2004/02/skos/core#narrower>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'))`

### [broader transitive] <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#narrowerTransitive>

Clause 419:

`G` = default\_graph, `S` = [broader transitive], `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

### [member] <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#Collection>

Clause 419:

`G` = default\_graph, `S` = [member], `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <http://www.w3.org/2004/02/skos/core#Collection>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Collection'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#OrderedCollection>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#memberList>, `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <http://www.w3.org/2004/02/skos/core#OrderedCollection>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'))`

### <http://www.w3.org/2004/02/skos/core#OrderedCollection> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2004/02/skos/core#Collection>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#OrderedCollection>, `P` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `O` = <http://www.w3.org/2004/02/skos/core#Collection>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2004/02/skos/core#Collection'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#List>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#memberList>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#List>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#List'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#memberList>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#FunctionalProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'))`

### <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#closeMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#mappingRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### [exact match] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#closeMatch>

Clause 419:

`G` = default\_graph, `S` = [exact match], `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#closeMatch>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#broadMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#mappingRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [broader]

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#broadMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = [broader]

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broader'))`

### <http://www.w3.org/2004/02/skos/core#narrowMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#mappingRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### <http://www.w3.org/2004/02/skos/core#narrowMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#narrower>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#narrower>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#relatedMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#mappingRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#related>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#relatedMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#related>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#related'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#narrowMatch>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#broadMatch>, `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <http://www.w3.org/2004/02/skos/core#narrowMatch>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowMatch'))`

### <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#related>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#SymmetricProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#relatedMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#SymmetricProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#closeMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#SymmetricProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### [exact match] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 419:

`G` = default\_graph, `S` = [exact match], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#SymmetricProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### [broader transitive] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>

Clause 419:

`G` = default\_graph, `S` = [broader transitive], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#TransitiveProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>

Clause 419:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#TransitiveProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'))`

### [exact match] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>

Clause 419:

`G` = default\_graph, `S` = [exact match], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#TransitiveProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'))`

### [active modes] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Collection>

Clause 420:

`S` = [active modes], `G` = default\_graph

- [active modes] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#OrderedCollection>

### [travel] <http://www.w3.org/2004/02/skos/core#inScheme> <https://example.org/transport#scheme>

Clause 385:

`S` = [travel], `O` = <https://example.org/transport#scheme>, `G` = default\_graph

- [travel] <http://www.w3.org/2004/02/skos/core#topConceptOf> <https://example.org/transport#scheme>

### <https://example.org/transport#walking> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 388:

`S` = <https://example.org/transport#walking>, `O` = [cycling], `G` = default\_graph

- <https://example.org/transport#walking> <http://www.w3.org/2004/02/skos/core#semanticRelation> [cycling]

### [cycling] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 389:

`S` = <https://example.org/transport#walking>, `O` = [cycling], `G` = default\_graph

- <https://example.org/transport#walking> <http://www.w3.org/2004/02/skos/core#semanticRelation> [cycling]

### [cycling] <http://www.w3.org/2004/02/skos/core#semanticRelation> [active travel]

Clause 390:

`S` = [cycling], `O` = [active travel], `G` = default\_graph

- [cycling] [broader transitive] [active travel]

### [active travel] <http://www.w3.org/2004/02/skos/core#semanticRelation> [travel]

Clause 390:

`S` = [active travel], `O` = [travel], `G` = default\_graph

- [active travel] [broader transitive] [travel]

### [cycling] <http://www.w3.org/2004/02/skos/core#semanticRelation> [travel]

Clause 390:

`S` = [cycling], `O` = [travel], `G` = default\_graph

- [cycling] [broader transitive] [travel]

### [active travel] <http://www.w3.org/2004/02/skos/core#semanticRelation> [cycling]

Clause 391:

`S` = [active travel], `O` = [cycling], `G` = default\_graph

- [active travel] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> [cycling]

### [travel] <http://www.w3.org/2004/02/skos/core#semanticRelation> [active travel]

Clause 391:

`S` = [travel], `O` = [active travel], `G` = default\_graph

- [travel] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> [active travel]

### [travel] <http://www.w3.org/2004/02/skos/core#semanticRelation> [cycling]

Clause 391:

`S` = [travel], `O` = [cycling], `G` = default\_graph

- [travel] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> [cycling]

### [cycling] <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/transport#walking>

Clause 392:

`S` = [cycling], `O` = <https://example.org/transport#walking>, `G` = default\_graph

- [cycling] <http://www.w3.org/2004/02/skos/core#related> <https://example.org/transport#walking>

### [cycling] <http://www.w3.org/2004/02/skos/core#mappingRelation> <https://example.org/transport#biking>

Clause 402:

`S` = [cycling], `O` = <https://example.org/transport#biking>, `G` = default\_graph

- [cycling] <http://www.w3.org/2004/02/skos/core#closeMatch> <https://example.org/transport#biking>

### <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#mappingRelation> [bike travel]

Clause 402:

`S` = <https://example.org/transport#biking>, `O` = [bike travel], `G` = default\_graph

- <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#closeMatch> [bike travel]

### <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#mappingRelation> [cycling]

Clause 402:

`S` = <https://example.org/transport#biking>, `O` = [cycling], `G` = default\_graph

- <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#closeMatch> [cycling]

### [bike travel] <http://www.w3.org/2004/02/skos/core#mappingRelation> <https://example.org/transport#biking>

Clause 402:

`S` = [bike travel], `O` = <https://example.org/transport#biking>, `G` = default\_graph

- [bike travel] <http://www.w3.org/2004/02/skos/core#closeMatch> <https://example.org/transport#biking>

### <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#closeMatch> <https://example.org/transport#biking>

Clause 403:

`S` = <https://example.org/transport#biking>, `O` = <https://example.org/transport#biking>, `G` = default\_graph

- <https://example.org/transport#biking> [exact match] <https://example.org/transport#biking>

### [bike travel] <http://www.w3.org/2004/02/skos/core#closeMatch> [cycling]

Clause 403:

`S` = [bike travel], `O` = [cycling], `G` = default\_graph

- [bike travel] [exact match] [cycling]

### [bike travel] <http://www.w3.org/2004/02/skos/core#closeMatch> [bike travel]

Clause 403:

`S` = [bike travel], `O` = [bike travel], `G` = default\_graph

- [bike travel] [exact match] [bike travel]

### [cycling] <http://www.w3.org/2004/02/skos/core#closeMatch> [cycling]

Clause 403:

`S` = [cycling], `O` = [cycling], `G` = default\_graph

- [cycling] [exact match] [cycling]

### [cycling] <http://www.w3.org/2004/02/skos/core#closeMatch> [bike travel]

Clause 403:

`S` = [cycling], `O` = [bike travel], `G` = default\_graph

- [cycling] [exact match] [bike travel]

### [active modes] [member] [cycling]

Clause 425:

`C` = [active modes], `L` = `bnode('thesaurus-skos-md.ttl', 'list1')`, `G` = default\_graph, `X` = [cycling]

- [active modes] <http://www.w3.org/2004/02/skos/core#memberList> `bnode('thesaurus-skos-md.ttl', 'list1')`
- `sk_member(bnode('thesaurus-skos-md.ttl', 'list1'), iri('https://example.org/transport#cycling'), 'default_graph')`

### `sk_member(bnode('thesaurus-skos-md.ttl', 'list1'), iri('https://example.org/transport#cycling'), 'default_graph')`

Clause 423:

`L` = `bnode('thesaurus-skos-md.ttl', 'list1')`, `G` = default\_graph, `X` = [cycling]

- `sk_list(bnode('thesaurus-skos-md.ttl', 'list1'), 'default_graph')`
- `bnode('thesaurus-skos-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> [cycling]

### `sk_list(bnode('thesaurus-skos-md.ttl', 'list1'), 'default_graph')`

Clause 422:

`L` = `bnode('thesaurus-skos-md.ttl', 'list1')`, `X` = [cycling], `G` = default\_graph, `T` = `bnode('thesaurus-skos-md.ttl', 'list2')`

- `bnode('thesaurus-skos-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> [cycling]
- `bnode('thesaurus-skos-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('thesaurus-skos-md.ttl', 'list2')`
- `sk_list(bnode('thesaurus-skos-md.ttl', 'list2'), 'default_graph')`

### `bnode('thesaurus-skos-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> [cycling]

Clause 263.

### `bnode('thesaurus-skos-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('thesaurus-skos-md.ttl', 'list2')`

Clause 264.

### `sk_list(bnode('thesaurus-skos-md.ttl', 'list2'), 'default_graph')`

Clause 422:

`L` = `bnode('thesaurus-skos-md.ttl', 'list2')`, `X` = <https://example.org/transport#walking>, `G` = default\_graph, `T` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

- `bnode('thesaurus-skos-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/transport#walking>
- `bnode('thesaurus-skos-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>
- `sk_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

### `bnode('thesaurus-skos-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/transport#walking>

Clause 265.

### `bnode('thesaurus-skos-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

Clause 266.

### `sk_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

Clause 421:

`G` = default\_graph

- `ent_graph('default_graph')`

### [active modes] [member] <https://example.org/transport#walking>

Clause 425:

`C` = [active modes], `L` = `bnode('thesaurus-skos-md.ttl', 'list1')`, `G` = default\_graph, `X` = <https://example.org/transport#walking>

- [active modes] <http://www.w3.org/2004/02/skos/core#memberList> `bnode('thesaurus-skos-md.ttl', 'list1')`
- `sk_member(bnode('thesaurus-skos-md.ttl', 'list1'), iri('https://example.org/transport#walking'), 'default_graph')`

### `sk_member(bnode('thesaurus-skos-md.ttl', 'list1'), iri('https://example.org/transport#walking'), 'default_graph')`

Clause 424:

`L` = `bnode('thesaurus-skos-md.ttl', 'list1')`, `G` = default\_graph, `T` = `bnode('thesaurus-skos-md.ttl', 'list2')`, `X` = <https://example.org/transport#walking>

- `sk_list(bnode('thesaurus-skos-md.ttl', 'list1'), 'default_graph')`
- `bnode('thesaurus-skos-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('thesaurus-skos-md.ttl', 'list2')`
- `sk_member(bnode('thesaurus-skos-md.ttl', 'list2'), iri('https://example.org/transport#walking'), 'default_graph')`

### `sk_member(bnode('thesaurus-skos-md.ttl', 'list2'), iri('https://example.org/transport#walking'), 'default_graph')`

Clause 423:

`L` = `bnode('thesaurus-skos-md.ttl', 'list2')`, `G` = default\_graph, `X` = <https://example.org/transport#walking>

- `sk_list(bnode('thesaurus-skos-md.ttl', 'list2'), 'default_graph')`
- `bnode('thesaurus-skos-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/transport#walking>

### [active travel] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 388:

`S` = [active travel], `O` = [travel], `G` = default\_graph

- [active travel] <http://www.w3.org/2004/02/skos/core#semanticRelation> [travel]

### [cycling] <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/transport#biking>

Clause 393:

`S` = [cycling], `O` = <https://example.org/transport#biking>, `G` = default\_graph

- [cycling] <http://www.w3.org/2004/02/skos/core#mappingRelation> <https://example.org/transport#biking>

### <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#semanticRelation> [bike travel]

Clause 393:

`S` = <https://example.org/transport#biking>, `O` = [bike travel], `G` = default\_graph

- <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#mappingRelation> [bike travel]

### <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#semanticRelation> [cycling]

Clause 393:

`S` = <https://example.org/transport#biking>, `O` = [cycling], `G` = default\_graph

- <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#mappingRelation> [cycling]

### [bike travel] <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/transport#biking>

Clause 393:

`S` = [bike travel], `O` = <https://example.org/transport#biking>, `G` = default\_graph

- [bike travel] <http://www.w3.org/2004/02/skos/core#mappingRelation> <https://example.org/transport#biking>

### <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#mappingRelation> <https://example.org/transport#biking>

Clause 402:

`S` = <https://example.org/transport#biking>, `O` = <https://example.org/transport#biking>, `G` = default\_graph

- <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#closeMatch> <https://example.org/transport#biking>

### [bike travel] <http://www.w3.org/2004/02/skos/core#mappingRelation> [cycling]

Clause 402:

`S` = [bike travel], `O` = [cycling], `G` = default\_graph

- [bike travel] <http://www.w3.org/2004/02/skos/core#closeMatch> [cycling]

### [bike travel] <http://www.w3.org/2004/02/skos/core#mappingRelation> [bike travel]

Clause 402:

`S` = [bike travel], `O` = [bike travel], `G` = default\_graph

- [bike travel] <http://www.w3.org/2004/02/skos/core#closeMatch> [bike travel]

### [cycling] <http://www.w3.org/2004/02/skos/core#mappingRelation> [cycling]

Clause 402:

`S` = [cycling], `O` = [cycling], `G` = default\_graph

- [cycling] <http://www.w3.org/2004/02/skos/core#closeMatch> [cycling]

### [cycling] <http://www.w3.org/2004/02/skos/core#mappingRelation> [bike travel]

Clause 402:

`S` = [cycling], `O` = [bike travel], `G` = default\_graph

- [cycling] <http://www.w3.org/2004/02/skos/core#closeMatch> [bike travel]

### <https://example.org/transport#biking> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 388:

`S` = <https://example.org/transport#biking>, `O` = [bike travel], `G` = default\_graph

- <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#semanticRelation> [bike travel]

### [bike travel] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 388:

`S` = [bike travel], `O` = <https://example.org/transport#biking>, `G` = default\_graph

- [bike travel] <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/transport#biking>

### <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/transport#biking>

Clause 393:

`S` = <https://example.org/transport#biking>, `O` = <https://example.org/transport#biking>, `G` = default\_graph

- <https://example.org/transport#biking> <http://www.w3.org/2004/02/skos/core#mappingRelation> <https://example.org/transport#biking>

### [bike travel] <http://www.w3.org/2004/02/skos/core#semanticRelation> [cycling]

Clause 393:

`S` = [bike travel], `O` = [cycling], `G` = default\_graph

- [bike travel] <http://www.w3.org/2004/02/skos/core#mappingRelation> [cycling]

### [bike travel] <http://www.w3.org/2004/02/skos/core#semanticRelation> [bike travel]

Clause 393:

`S` = [bike travel], `O` = [bike travel], `G` = default\_graph

- [bike travel] <http://www.w3.org/2004/02/skos/core#mappingRelation> [bike travel]

### [cycling] <http://www.w3.org/2004/02/skos/core#semanticRelation> [cycling]

Clause 393:

`S` = [cycling], `O` = [cycling], `G` = default\_graph

- [cycling] <http://www.w3.org/2004/02/skos/core#mappingRelation> [cycling]

### [cycling] <http://www.w3.org/2004/02/skos/core#semanticRelation> [bike travel]

Clause 393:

`S` = [cycling], `O` = [bike travel], `G` = default\_graph

- [cycling] <http://www.w3.org/2004/02/skos/core#mappingRelation> [bike travel]

### question 2(<https://example.org/transport#biking>)

Clause 6, line 37:

?other = <https://example.org/transport#biking>

- synonym([cycling], <https://example.org/transport#biking>)

### synonym([cycling], <https://example.org/transport#biking>)

Clause 2, line 23:

?word = [cycling], ?other = <https://example.org/transport#biking>

- equal([cycling], <https://example.org/transport#biking>)
- [cycling] \!= <https://example.org/transport#biking>

### equal([cycling], <https://example.org/transport#biking>)

Clause 251, line 12:

`S` = [cycling], `O` = <https://example.org/transport#biking>, `G` = default\_graph, `V` = <https://example.org/transport#biking>

- [cycling] [exact match] <https://example.org/transport#biking>
- md:resource([cycling])
- md:value(<https://example.org/transport#biking>, <https://example.org/transport#biking>)

### question 2([bike travel])

Clause 6, line 37:

?other = [bike travel]

- synonym([cycling], [bike travel])

### synonym([cycling], [bike travel])

Clause 2, line 23:

?word = [cycling], ?other = [bike travel]

- equal([cycling], [bike travel])
- [cycling] \!= [bike travel]

### equal([cycling], [bike travel])

Clause 251, line 12:

`S` = [cycling], `O` = [bike travel], `G` = default\_graph, `V` = [bike travel]

- [cycling] [exact match] [bike travel]
- md:resource([cycling])
- md:value([bike travel], [bike travel])

### synonym(<https://example.org/transport#biking>, [bike travel])

Clause 2, line 23:

?word = <https://example.org/transport#biking>, ?other = [bike travel]

- equal(<https://example.org/transport#biking>, [bike travel])
- <https://example.org/transport#biking> \!= [bike travel]

### equal(<https://example.org/transport#biking>, [bike travel])

Clause 251, line 12:

`S` = <https://example.org/transport#biking>, `O` = [bike travel], `G` = default\_graph, `V` = [bike travel]

- <https://example.org/transport#biking> [exact match] [bike travel]
- md:resource(<https://example.org/transport#biking>)
- md:value([bike travel], [bike travel])

### synonym(<https://example.org/transport#biking>, [cycling])

Clause 2, line 23:

?word = <https://example.org/transport#biking>, ?other = [cycling]

- equal(<https://example.org/transport#biking>, [cycling])
- <https://example.org/transport#biking> \!= [cycling]

### equal(<https://example.org/transport#biking>, [cycling])

Clause 251, line 12:

`S` = <https://example.org/transport#biking>, `O` = [cycling], `G` = default\_graph, `V` = [cycling]

- <https://example.org/transport#biking> [exact match] [cycling]
- md:resource(<https://example.org/transport#biking>)
- md:value([cycling], [cycling])

### synonym([bike travel], <https://example.org/transport#biking>)

Clause 2, line 23:

?word = [bike travel], ?other = <https://example.org/transport#biking>

- equal([bike travel], <https://example.org/transport#biking>)
- [bike travel] \!= <https://example.org/transport#biking>

### equal([bike travel], <https://example.org/transport#biking>)

Clause 251, line 12:

`S` = [bike travel], `O` = <https://example.org/transport#biking>, `G` = default\_graph, `V` = <https://example.org/transport#biking>

- [bike travel] [exact match] <https://example.org/transport#biking>
- md:resource([bike travel])
- md:value(<https://example.org/transport#biking>, <https://example.org/transport#biking>)

### synonym([bike travel], [cycling])

Clause 2, line 23:

?word = [bike travel], ?other = [cycling]

- equal([bike travel], [cycling])
- [bike travel] \!= [cycling]

### equal([bike travel], [cycling])

Clause 251, line 12:

`S` = [bike travel], `O` = [cycling], `G` = default\_graph, `V` = [cycling]

- [bike travel] [exact match] [cycling]
- md:resource([bike travel])
- md:value([cycling], [cycling])

### equal(<https://example.org/transport#biking>, <https://example.org/transport#biking>)

Clause 251, line 12:

`S` = <https://example.org/transport#biking>, `O` = <https://example.org/transport#biking>, `G` = default\_graph, `V` = <https://example.org/transport#biking>

- <https://example.org/transport#biking> [exact match] <https://example.org/transport#biking>
- md:resource(<https://example.org/transport#biking>)
- md:value(<https://example.org/transport#biking>, <https://example.org/transport#biking>)

### equal([bike travel], [bike travel])

Clause 251, line 12:

`S` = [bike travel], `O` = [bike travel], `G` = default\_graph, `V` = [bike travel]

- [bike travel] [exact match] [bike travel]
- md:resource([bike travel])
- md:value([bike travel], [bike travel])

### equal([cycling], [cycling])

Clause 251, line 12:

`S` = [cycling], `O` = [cycling], `G` = default\_graph, `V` = [cycling]

- [cycling] [exact match] [cycling]
- md:resource([cycling])
- md:value([cycling], [cycling])

### question 3(Cycling, [travel], [active modes])

Clause 8, line 38:

?text = Cycling, ?wide = [travel], ?collection = [active modes]

- place(Cycling, [travel], [active modes])

### place(Cycling, [travel], [active modes])

Clause 3, line 28:

?word = [cycling], ?text = Cycling, ?wide = [travel], ?collection = [active modes]

- label([cycling], Cycling)
- far([cycling], [travel])
- member([active modes], [cycling])

### label([cycling], Cycling)

Clause 255, line 14:

`S` = [cycling], `O` = `literal('Cycling', lang('en'))`, `G` = default\_graph, `V` = Cycling

- [cycling] [label] `literal('Cycling', lang('en'))`
- md:resource([cycling])
- md:value(`literal('Cycling', lang('en'))`, Cycling)

### member([active modes], [cycling])

Clause 253, line 13:

`S` = [active modes], `O` = [cycling], `G` = default\_graph, `V` = [cycling]

- [active modes] [member] [cycling]
- md:resource([active modes])
- md:value([cycling], [cycling])

### member([active modes], <https://example.org/transport#walking>)

Clause 253, line 13:

`S` = [active modes], `O` = <https://example.org/transport#walking>, `G` = default\_graph, `V` = <https://example.org/transport#walking>

- [active modes] [member] <https://example.org/transport#walking>
- md:resource([active modes])
- md:value(<https://example.org/transport#walking>, <https://example.org/transport#walking>)

### check 1 holds([cycling], [travel])

Clause 10, line 44:

?word = [cycling], ?wide = [travel], ?between = [active travel]

- far([cycling], [travel])
- next([cycling], [active travel])
- wider([active travel], [travel])

### check 2 holds([cycling], <https://example.org/transport#biking>)

Clause 14, line 49:

?word = [cycling], ?other = <https://example.org/transport#biking>

- synonym([cycling], <https://example.org/transport#biking>)
- synonym(<https://example.org/transport#biking>, [cycling])

### check 2 holds(<https://example.org/transport#biking>, [bike travel])

Clause 14, line 49:

?word = <https://example.org/transport#biking>, ?other = [bike travel]

- synonym(<https://example.org/transport#biking>, [bike travel])
- synonym([bike travel], <https://example.org/transport#biking>)

### check 2 holds(<https://example.org/transport#biking>, [cycling])

Clause 14, line 49:

?word = <https://example.org/transport#biking>, ?other = [cycling]

- synonym(<https://example.org/transport#biking>, [cycling])
- synonym([cycling], <https://example.org/transport#biking>)

### check 2 holds([bike travel], <https://example.org/transport#biking>)

Clause 14, line 49:

?word = [bike travel], ?other = <https://example.org/transport#biking>

- synonym([bike travel], <https://example.org/transport#biking>)
- synonym(<https://example.org/transport#biking>, [bike travel])

### check 2 holds([bike travel], [cycling])

Clause 14, line 49:

?word = [bike travel], ?other = [cycling]

- synonym([bike travel], [cycling])
- synonym([cycling], [bike travel])

### check 2 holds([cycling], [bike travel])

Clause 14, line 49:

?word = [cycling], ?other = [bike travel]

- synonym([cycling], [bike travel])
- synonym([bike travel], [cycling])

## Derived facts

### question 1(?A, ?B)

- question 1([cycling], [travel])

### far(?A, ?B)

- far([cycling], [travel])

### wider(?A, ?B)

- wider([cycling], [active travel])
- wider([active travel], [travel])
- wider([cycling], [travel])

### next(?A, ?B)

- next([cycling], [active travel])
- next([active travel], [travel])

### `rdf(A, B, C, D)`

- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2000/01/rdf-schema#label'), literal('Cycling', lang('en')), 'default_graph')`
- `rdf(iri('https://example.org/transport#walking'), iri('http://www.w3.org/2004/02/skos/core#note'), literal('Travel on foot', lang('en')), 'default_graph')`
- `rdf(iri('https://example.org/transport#scheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('https://example.org/transport#scheme'), 'default_graph')`
- `rdf(iri('https://example.org/transport#walking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#related'), iri('https://example.org/transport#walking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#inScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Collection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2004/02/skos/core#Collection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#List'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broader'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#related'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Collection'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('https://example.org/transport#scheme'), 'default_graph')`
- `rdf(iri('https://example.org/transport#walking'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#walking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/2004/02/skos/core#member'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/2004/02/skos/core#member'), iri('https://example.org/transport#walking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`

### `ent_graph(A)`

- `ent_graph('default_graph')`

### `sk_member(A, B, C)`

- `sk_member(bnode('thesaurus-skos-md.ttl', 'list2'), iri('https://example.org/transport#walking'), 'default_graph')`
- `sk_member(bnode('thesaurus-skos-md.ttl', 'list1'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `sk_member(bnode('thesaurus-skos-md.ttl', 'list1'), iri('https://example.org/transport#walking'), 'default_graph')`

### `sk_list(A, B)`

- `sk_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `sk_list(bnode('thesaurus-skos-md.ttl', 'list2'), 'default_graph')`
- `sk_list(bnode('thesaurus-skos-md.ttl', 'list1'), 'default_graph')`

### question 2(?A)

- question 2(<https://example.org/transport#biking>)
- question 2([bike travel])

### synonym(?A, ?B)

- synonym([cycling], <https://example.org/transport#biking>)
- synonym(<https://example.org/transport#biking>, [bike travel])
- synonym(<https://example.org/transport#biking>, [cycling])
- synonym([bike travel], <https://example.org/transport#biking>)
- synonym([bike travel], [cycling])
- synonym([cycling], [bike travel])

### equal(?A, ?B)

- equal([cycling], <https://example.org/transport#biking>)
- equal(<https://example.org/transport#biking>, [bike travel])
- equal(<https://example.org/transport#biking>, [cycling])
- equal([bike travel], <https://example.org/transport#biking>)
- equal(<https://example.org/transport#biking>, <https://example.org/transport#biking>)
- equal([bike travel], [cycling])
- equal([bike travel], [bike travel])
- equal([cycling], [cycling])
- equal([cycling], [bike travel])

### question 3(?A, ?B, ?C)

- question 3(Cycling, [travel], [active modes])

### place(?A, ?B, ?C)

- place(Cycling, [travel], [active modes])

### label(?A, ?B)

- label([cycling], Cycling)

### member(?A, ?B)

- member([active modes], [cycling])
- member([active modes], <https://example.org/transport#walking>)

### check 1 holds(?A, ?B)

- check 1 holds([cycling], [travel])

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds([cycling], <https://example.org/transport#biking>)
- check 2 holds(<https://example.org/transport#biking>, [bike travel])
- check 2 holds(<https://example.org/transport#biking>, [cycling])
- check 2 holds([bike travel], <https://example.org/transport#biking>)
- check 2 holds([bike travel], [cycling])
- check 2 holds([cycling], [bike travel])

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([cycling], [travel])

### far(?C, ?D)

- far([cycling], [travel])

### wider(?E, ?F)

- wider([cycling], [active travel])
- wider([active travel], [travel])
- wider([cycling], [travel])

### next([cycling], [active travel])

Yes.

### next([active travel], [travel])

Yes.

### next([cycling], [travel])

No.

### `rdf(G, iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), H, I)`

- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#travel'), 'default_graph')`

### md:resource([cycling])

Yes.

### md:value([active travel], ?J)

- md:value([active travel], [active travel])

### md:made([active travel], ?K)

- md:made([active travel], [active travel])

### md:resource([active travel])

Yes.

### md:value([travel], ?J)

- md:value([travel], [travel])

### md:made([travel], ?L)

- md:made([travel], [travel])

### `rdf(M, iri('http://www.w3.org/2004/02/skos/core#prefLabel'), N, O)`

- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#prefLabel'), literal('Cycling', lang('en')), 'default_graph')`

### `rdf(P, iri('http://www.w3.org/2004/02/skos/core#altLabel'), Q, R)`

No answers.

### `rdf(S, iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), T, U)`

No answers.

### `rdf(V, iri('http://www.w3.org/2004/02/skos/core#changeNote'), W, X)`

No answers.

### `rdf(Y, iri('http://www.w3.org/2004/02/skos/core#definition'), Z, A1)`

- `rdf(iri('https://example.org/transport#walking'), iri('http://www.w3.org/2004/02/skos/core#definition'), literal('Travel on foot', lang('en')), 'default_graph')`

### `rdf(B1, iri('http://www.w3.org/2004/02/skos/core#editorialNote'), C1, D1)`

No answers.

### `rdf(E1, iri('http://www.w3.org/2004/02/skos/core#example'), F1, G1)`

No answers.

### `rdf(H1, iri('http://www.w3.org/2004/02/skos/core#historyNote'), I1, J1)`

No answers.

### `rdf(K1, iri('http://www.w3.org/2004/02/skos/core#scopeNote'), L1, M1)`

No answers.

### `rdf(N1, iri('http://www.w3.org/2004/02/skos/core#inScheme'), O1, P1)`

- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('https://example.org/transport#scheme'), 'default_graph')`

### `rdf(Q1, iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), R1, S1)`

- `rdf(iri('https://example.org/transport#scheme'), iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('https://example.org/transport#travel'), 'default_graph')`

### `rdf(T1, iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), U1, V1)`

- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('https://example.org/transport#scheme'), 'default_graph')`

### `rdf(W1, iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), X1, Y1)`

- `rdf(iri('https://example.org/transport#walking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#walking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`

### `rdf(Z1, iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), A2, B2)`

- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#cycling'), 'default_graph')`

### `rdf(C2, iri('http://www.w3.org/2004/02/skos/core#related'), D2, E2)`

- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#related'), iri('https://example.org/transport#walking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#walking'), iri('http://www.w3.org/2004/02/skos/core#related'), iri('https://example.org/transport#cycling'), 'default_graph')`

### `rdf(F2, iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), G2, H2)`

- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`

### `rdf(I2, iri('http://www.w3.org/2004/02/skos/core#broader'), J2, K2)`

- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/transport#travel'), 'default_graph')`

### `rdf(L2, iri('http://www.w3.org/2004/02/skos/core#narrower'), M2, N2)`

- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/transport#activeTravel'), 'default_graph')`

### `rdf(O2, iri('http://www.w3.org/2004/02/skos/core#member'), P2, Q2)`

- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/2004/02/skos/core#member'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/2004/02/skos/core#member'), iri('https://example.org/transport#walking'), 'default_graph')`

### `rdf(R2, iri('http://www.w3.org/2004/02/skos/core#memberList'), S2, T2)`

- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/2004/02/skos/core#memberList'), bnode('thesaurus-skos-md.ttl', 'list1'), 'default_graph')`

### `rdf(U2, iri('http://www.w3.org/2004/02/skos/core#closeMatch'), V2, W2)`

- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`

### `rdf(X2, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), Y2, Z2)`

- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`

### `rdf(A3, iri('http://www.w3.org/2004/02/skos/core#broadMatch'), B3, C3)`

No answers.

### `rdf(D3, iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), E3, F3)`

No answers.

### `rdf(G3, iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), H3, I3)`

No answers.

### `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), J3, 'default_graph')`

- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#travel'), 'default_graph')`

### `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), J3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), K3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), K3, 'default_graph')`

- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#cycling'), 'default_graph')`

### `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), L3, 'default_graph')`

- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')`

### `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), L3, 'default_graph')`

- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`

### `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), L3, 'default_graph')`

- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`

### `ent_graph(M3)`

- `ent_graph('default_graph')`

### `rdf(N3, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), O3)`

- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), 'default_graph')`

### `sk_member(bnode('thesaurus-skos-md.ttl', 'list1'), P3, 'default_graph')`

- `sk_member(bnode('thesaurus-skos-md.ttl', 'list1'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `sk_member(bnode('thesaurus-skos-md.ttl', 'list1'), iri('https://example.org/transport#walking'), 'default_graph')`

### `rdf(Q3, R3, S3, T3)`

- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2000/01/rdf-schema#label'), literal('Cycling', lang('en')), 'default_graph')`
- `rdf(iri('https://example.org/transport#walking'), iri('http://www.w3.org/2004/02/skos/core#note'), literal('Travel on foot', lang('en')), 'default_graph')`
- `rdf(iri('https://example.org/transport#scheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('https://example.org/transport#scheme'), 'default_graph')`
- `rdf(iri('https://example.org/transport#walking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#related'), iri('https://example.org/transport#walking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#inScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Collection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2004/02/skos/core#Collection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#List'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broader'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#related'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Collection'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('https://example.org/transport#scheme'), 'default_graph')`
- `rdf(iri('https://example.org/transport#walking'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#walking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/2004/02/skos/core#member'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/2004/02/skos/core#member'), iri('https://example.org/transport#walking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#scheme'), iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#prefLabel'), literal('Cycling', lang('en')), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/transport#activeTravel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/transport#travel'), 'default_graph')`
- `rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')`
- `rdf(bnode('thesaurus-skos-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(bnode('thesaurus-skos-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), bnode('thesaurus-skos-md.ttl', 'list2'), 'default_graph')`
- `rdf(bnode('thesaurus-skos-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('https://example.org/transport#walking'), 'default_graph')`
- `rdf(bnode('thesaurus-skos-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/2004/02/skos/core#memberList'), bnode('thesaurus-skos-md.ttl', 'list1'), 'default_graph')`
- `rdf(iri('https://example.org/transport#walking'), iri('http://www.w3.org/2004/02/skos/core#definition'), literal('Travel on foot', lang('en')), 'default_graph')`
- `rdf(iri('https://example.org/transport#walking'), iri('http://www.w3.org/2004/02/skos/core#related'), iri('https://example.org/transport#cycling'), 'default_graph')`

### `sk_list(U3, V3)`

- `sk_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `sk_list(bnode('thesaurus-skos-md.ttl', 'list2'), 'default_graph')`
- `sk_list(bnode('thesaurus-skos-md.ttl', 'list1'), 'default_graph')`

### `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), W3, 'default_graph')`

No answers.

### `rdf(bnode('thesaurus-skos-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), W3, 'default_graph')`

- `rdf(bnode('thesaurus-skos-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('https://example.org/transport#walking'), 'default_graph')`

### `rdf(bnode('thesaurus-skos-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), W3, 'default_graph')`

- `rdf(bnode('thesaurus-skos-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('https://example.org/transport#cycling'), 'default_graph')`

### `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), X3, 'default_graph')`

No answers.

### `rdf(bnode('thesaurus-skos-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), X3, 'default_graph')`

- `rdf(bnode('thesaurus-skos-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

### `sk_member(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), Y3, 'default_graph')`

No answers.

### `rdf(bnode('thesaurus-skos-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), X3, 'default_graph')`

- `rdf(bnode('thesaurus-skos-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), bnode('thesaurus-skos-md.ttl', 'list2'), 'default_graph')`

### `sk_member(bnode('thesaurus-skos-md.ttl', 'list2'), Y3, 'default_graph')`

- `sk_member(bnode('thesaurus-skos-md.ttl', 'list2'), iri('https://example.org/transport#walking'), 'default_graph')`

### `rdf(Z3, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), A4, B4)`

- `rdf(bnode('thesaurus-skos-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('https://example.org/transport#cycling'), 'default_graph')`
- `rdf(bnode('thesaurus-skos-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('https://example.org/transport#walking'), 'default_graph')`

### `sk_list(bnode('thesaurus-skos-md.ttl', 'list2'), 'default_graph')`

Yes.

### `sk_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

Yes.

### question 2(?C4)

- question 2(<https://example.org/transport#biking>)
- question 2([bike travel])

### synonym([cycling], ?D4)

- synonym([cycling], <https://example.org/transport#biking>)
- synonym([cycling], [bike travel])

### equal(?E4, ?F4)

- equal([cycling], <https://example.org/transport#biking>)
- equal(<https://example.org/transport#biking>, [bike travel])
- equal(<https://example.org/transport#biking>, [cycling])
- equal([bike travel], <https://example.org/transport#biking>)
- equal(<https://example.org/transport#biking>, <https://example.org/transport#biking>)
- equal([bike travel], [cycling])
- equal([bike travel], [bike travel])
- equal([cycling], [cycling])
- equal([cycling], [bike travel])

### md:resource(<https://example.org/transport#biking>)

Yes.

### md:value([cycling], ?G4)

- md:value([cycling], [cycling])

### md:made([cycling], ?H4)

- md:made([cycling], [cycling])

### md:resource([bike travel])

Yes.

### md:value(<https://example.org/transport#biking>, ?G4)

- md:value(<https://example.org/transport#biking>, <https://example.org/transport#biking>)

### md:made(<https://example.org/transport#biking>, ?I4)

- md:made(<https://example.org/transport#biking>, <https://example.org/transport#biking>)

### md:value([bike travel], ?G4)

- md:value([bike travel], [bike travel])

### md:made([bike travel], ?J4)

- md:made([bike travel], [bike travel])

### question 3(?K4, ?L4, ?M4)

- question 3(Cycling, [travel], [active modes])

### place(?N4, ?O4, ?P4)

- place(Cycling, [travel], [active modes])

### label(?Q4, ?R4)

- label([cycling], Cycling)

### far([cycling], ?S4)

- far([cycling], [travel])

### member(?T4, [cycling])

- member([active modes], [cycling])

### `rdf(U4, iri('http://www.w3.org/2000/01/rdf-schema#label'), V4, W4)`

- `rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2000/01/rdf-schema#label'), literal('Cycling', lang('en')), 'default_graph')`

### md:value(`literal('Cycling', lang('en'))`, ?X4)

- md:value(`literal('Cycling', lang('en'))`, Cycling)

### md:resource([active modes])

Yes.

### md:value(<https://example.org/transport#walking>, ?Y4)

- md:value(<https://example.org/transport#walking>, <https://example.org/transport#walking>)

### md:made(<https://example.org/transport#walking>, ?Z4)

- md:made(<https://example.org/transport#walking>, <https://example.org/transport#walking>)

### check 1 holds(?A5, ?B5)

- check 1 holds([cycling], [travel])

### next([cycling], ?C5)

- next([cycling], [active travel])

### wider([active travel], [travel])

Yes.

### check 1 fails(?D5, ?E5)

No answers.

### check 1 holds([cycling], [travel])

Yes.

### check 2 holds(?F5, ?G5)

- check 2 holds([cycling], <https://example.org/transport#biking>)
- check 2 holds(<https://example.org/transport#biking>, [bike travel])
- check 2 holds(<https://example.org/transport#biking>, [cycling])
- check 2 holds([bike travel], <https://example.org/transport#biking>)
- check 2 holds([bike travel], [cycling])
- check 2 holds([cycling], [bike travel])

### synonym(?H5, ?I5)

- synonym([cycling], <https://example.org/transport#biking>)
- synonym(<https://example.org/transport#biking>, [bike travel])
- synonym(<https://example.org/transport#biking>, [cycling])
- synonym([bike travel], <https://example.org/transport#biking>)
- synonym([bike travel], [cycling])
- synonym([cycling], [bike travel])

### synonym(<https://example.org/transport#biking>, [cycling])

Yes.

### synonym([bike travel], <https://example.org/transport#biking>)

Yes.

### synonym([cycling], <https://example.org/transport#biking>)

Yes.

### synonym(<https://example.org/transport#biking>, [bike travel])

Yes.

### synonym([cycling], [bike travel])

Yes.

### synonym([bike travel], [cycling])

Yes.

### check 2 fails(?J5, ?K5)

No answers.

### check 2 holds([cycling], <https://example.org/transport#biking>)

Yes.

### check 2 holds(<https://example.org/transport#biking>, [bike travel])

Yes.

### check 2 holds(<https://example.org/transport#biking>, [cycling])

Yes.

### check 2 holds([bike travel], <https://example.org/transport#biking>)

Yes.

### check 2 holds([bike travel], [cycling])

Yes.

### check 2 holds([cycling], [bike travel])

Yes.

### far([cycling], [travel])

Yes.

### far([cycling], [active travel])

No.

### synonym([cycling], [cycling])

No.

### place(Cycling, [travel], [active modes])

Yes.

[cycling]: https://example.org/transport#cycling
[travel]: https://example.org/transport#travel
[bike travel]: https://example.org/transport#bikeTravel
[active modes]: https://example.org/transport#activeModes
[broader transitive]: http://www.w3.org/2004/02/skos/core#broaderTransitive
[active travel]: https://example.org/transport#activeTravel
[broader]: http://www.w3.org/2004/02/skos/core#broader
[label]: http://www.w3.org/2000/01/rdf-schema#label
[exact match]: http://www.w3.org/2004/02/skos/core#exactMatch
[member]: http://www.w3.org/2004/02/skos/core#member
