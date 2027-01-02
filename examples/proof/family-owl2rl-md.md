# Proof in Logic Markdown

## Answers

The facts and rules contradict each other, so no question has an answer.

- father(<https://example.org/family#Bob>, <https://example.org/family#Charles>)
- father(<https://example.org/family#Bob>, <https://example.org/family#Charlie>)
- `ent_graph('default_graph')`
- `ent_node(iri('https://example.org/family#parent'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#inverseOf'), 'default_graph')`
- `ent_node(iri('https://example.org/family#child'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#domain'), 'default_graph')`
- `ent_node(iri('https://example.org/family#Person'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`
- `ent_node(bnode('family-owl2rl-md.ttl', 'list1'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`
- `ent_node(bnode('family-owl2rl-md.ttl', 'list2'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `ent_node(iri('https://example.org/family#grandparent'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), 'default_graph')`
- `ent_node(iri('https://example.org/family#father'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`
- `ent_node(iri('https://example.org/family#Alice'), 'default_graph')`
- `ent_node(iri('https://example.org/family#Bob'), 'default_graph')`
- `ent_node(iri('https://example.org/family#Charles'), 'default_graph')`
- `ent_node(iri('https://example.org/family#Charlie'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`
- `rdf(iri('https://example.org/family#Alice'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/family#Person'), 'default_graph')`
- `rdf(iri('https://example.org/family#Bob'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/family#Person'), 'default_graph')`
- `rdf(iri('https://example.org/family#Bob'), iri('https://example.org/family#parent'), iri('https://example.org/family#Charles'), 'default_graph')`
- `rdf(iri('https://example.org/family#Bob'), iri('https://example.org/family#parent'), iri('https://example.org/family#Charlie'), 'default_graph')`
- `rdf(iri('https://example.org/family#father'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('https://example.org/family#Person'), 'default_graph')`
- `rdf(iri('https://example.org/family#father'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('https://example.org/family#Person'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('https://example.org/family#parent'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('https://example.org/family#father'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('https://example.org/family#Alice'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#Person'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#Bob'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charles'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charlie'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#father'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#parent'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#child'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(bnode('family-owl2rl-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(bnode('family-owl2rl-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#grandparent'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#Person'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`
- `rdf(iri('https://example.org/family#parent'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('https://example.org/family#parent'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#inverseOf'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`
- `rdf(iri('https://example.org/family#father'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('https://example.org/family#father'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`
- `rdf(iri('https://example.org/family#Person'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('https://example.org/family#Person'), 'default_graph')`
- `rdf(iri('https://example.org/family#Person'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#parent'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#parent'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#inverseOf'), 'default_graph')`
- `rdf(iri('https://example.org/family#child'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#child'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), 'default_graph')`
- `rdf(iri('https://example.org/family#Person'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#Person'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`
- `rdf(bnode('family-owl2rl-md.ttl', 'list1'), iri('http://www.w3.org/2002/07/owl#sameAs'), bnode('family-owl2rl-md.ttl', 'list1'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`
- `rdf(bnode('family-owl2rl-md.ttl', 'list2'), iri('http://www.w3.org/2002/07/owl#sameAs'), bnode('family-owl2rl-md.ttl', 'list2'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `rdf(iri('https://example.org/family#grandparent'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#grandparent'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), 'default_graph')`
- `rdf(iri('https://example.org/family#father'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#father'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`
- `rdf(iri('https://example.org/family#Alice'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#Alice'), 'default_graph')`
- `rdf(iri('https://example.org/family#Bob'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#Bob'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charles'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#Charles'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charlie'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#Charlie'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`
- `ent_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `ent_list(bnode('family-owl2rl-md.ttl', 'list2'), 'default_graph')`
- `ent_member(bnode('family-owl2rl-md.ttl', 'list2'), iri('https://example.org/family#parent'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#label'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#comment'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#deprecated'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#versionInfo'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#priorVersion'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#incompatibleWith'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charles'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#Charlie'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charlie'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#Charles'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charles'), iri('https://example.org/family#child'), iri('https://example.org/family#Bob'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charlie'), iri('https://example.org/family#child'), iri('https://example.org/family#Bob'), 'default_graph')`
- `rdf(iri('https://example.org/family#Bob'), iri('https://example.org/family#child'), iri('https://example.org/family#Alice'), 'default_graph')`
- `ent_chain(bnode('family-owl2rl-md.ttl', 'list2'), iri('https://example.org/family#Bob'), iri('https://example.org/family#Charles'), 'default_graph')`
- `ent_chain(bnode('family-owl2rl-md.ttl', 'list2'), iri('https://example.org/family#Bob'), iri('https://example.org/family#Charlie'), 'default_graph')`
- `ent_chain(bnode('family-owl2rl-md.ttl', 'list2'), iri('https://example.org/family#Alice'), iri('https://example.org/family#Bob'), 'default_graph')`
- `ent_chain(bnode('family-owl2rl-md.ttl', 'list1'), iri('https://example.org/family#Alice'), iri('https://example.org/family#Charles'), 'default_graph')`
- `ent_chain(bnode('family-owl2rl-md.ttl', 'list1'), iri('https://example.org/family#Alice'), iri('https://example.org/family#Charlie'), 'default_graph')`
- `rdf(iri('https://example.org/family#Alice'), iri('https://example.org/family#grandparent'), iri('https://example.org/family#Charles'), 'default_graph')`
- `rdf(iri('https://example.org/family#Alice'), iri('https://example.org/family#grandparent'), iri('https://example.org/family#Charlie'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#parent'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#inverseOf'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#child'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#Person'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), bnode('family-owl2rl-md.ttl', 'list1'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), bnode('family-owl2rl-md.ttl', 'list2'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#grandparent'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#father'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#Alice'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#Bob'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#Charles'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#Charlie'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`
- `rdf(iri('https://example.org/family#Person'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('https://example.org/family#Person'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`
- `rdf(iri('https://example.org/family#parent'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('https://example.org/family#parent'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2002/07/owl#inverseOf'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`
- `rdf(iri('https://example.org/family#father'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('https://example.org/family#father'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charlie'), iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('https://example.org/family#Charles'), 'default_graph')`
- `rdf(iri('https://example.org/family#Bob'), iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('https://example.org/family#Bob'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#integer'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#long'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#int'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#short'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#byte'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#decimal'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#float'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#double'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#boolean'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#string'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#token'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#language'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#Name'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NCName'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#anyURI'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#date'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTime'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#time'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- grandparent(<https://example.org/family#Alice>, <https://example.org/family#Charles>)
- grandparent(<https://example.org/family#Alice>, <https://example.org/family#Charlie>)
- same(<https://example.org/family#parent>, <https://example.org/family#parent>)
- same(<http://www.w3.org/2002/07/owl#inverseOf>, <http://www.w3.org/2002/07/owl#inverseOf>)
- same(<https://example.org/family#child>, <https://example.org/family#child>)
- same(<http://www.w3.org/2000/01/rdf-schema#domain>, <http://www.w3.org/2000/01/rdf-schema#domain>)
- same(<https://example.org/family#Person>, <https://example.org/family#Person>)
- same(<http://www.w3.org/2000/01/rdf-schema#range>, <http://www.w3.org/2000/01/rdf-schema#range>)
- same(`bnode('family-owl2rl-md.ttl', 'list1')`, `bnode('family-owl2rl-md.ttl', 'list1')`)
- same(<http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>)
- same(<http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>)
- same(`bnode('family-owl2rl-md.ttl', 'list2')`, `bnode('family-owl2rl-md.ttl', 'list2')`)
- same(<http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>)
- same([grandparent], [grandparent])
- same(<http://www.w3.org/2002/07/owl#propertyChainAxiom>, <http://www.w3.org/2002/07/owl#propertyChainAxiom>)
- same([father], [father])
- same(<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>)
- same(<http://www.w3.org/2002/07/owl#FunctionalProperty>, <http://www.w3.org/2002/07/owl#FunctionalProperty>)
- same(<http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>)
- same(<https://example.org/family#Alice>, <https://example.org/family#Alice>)
- same(<https://example.org/family#Bob>, <https://example.org/family#Bob>)
- same(<https://example.org/family#Charles>, <https://example.org/family#Charles>)
- same(<https://example.org/family#Charlie>, <https://example.org/family#Charlie>)
- same(<http://www.w3.org/2002/07/owl#differentFrom>, <http://www.w3.org/2002/07/owl#differentFrom>)
- same(<https://example.org/family#Charles>, <https://example.org/family#Charlie>)
- same(<https://example.org/family#Charlie>, <https://example.org/family#Charles>)
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#comment'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#deprecated'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#versionInfo'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#priorVersion'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#incompatibleWith'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentClass'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#float'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#double'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#boolean'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#string'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#token'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#language'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#Name'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#NCName'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#anyURI'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#date'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTime'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#time'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charles'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/family#Person'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charlie'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/family#Person'), 'default_graph')`
- `rdf(iri('https://example.org/family#father'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#parent'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#father'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/family#parent'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('https://example.org/family#child'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('https://example.org/family#grandparent'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Class'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#label'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#comment'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#deprecated'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#versionInfo'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#priorVersion'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#incompatibleWith'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Class'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#integer'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#long'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#int'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#short'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#byte'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#decimal'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#float'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#double'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#boolean'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#string'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#token'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#language'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#Name'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NCName'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#anyURI'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#date'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTime'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#time'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Class'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Class'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`
- `rdf(iri('https://example.org/family#child'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('https://example.org/family#child'), 'default_graph')`
- `rdf(iri('https://example.org/family#grandparent'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('https://example.org/family#grandparent'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Class'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Class'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Class'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Class'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#integer'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#long'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#int'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#short'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#byte'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#decimal'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#float'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#double'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#boolean'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#string'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#token'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#language'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#Name'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NCName'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#anyURI'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#date'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTime'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#time'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Class'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#label'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#comment'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#comment'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#deprecated'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#deprecated'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#versionInfo'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#versionInfo'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#priorVersion'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#priorVersion'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#incompatibleWith'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#incompatibleWith'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Class'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#integer'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#long'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#int'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#short'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#byte'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#decimal'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#float'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#float'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#double'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#double'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#boolean'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#boolean'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#string'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#string'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#normalizedString'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#token'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#token'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#language'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#language'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#Name'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#Name'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NCName'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#NCName'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#anyURI'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#anyURI'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#date'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#date'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTime'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#dateTime'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#time'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#time'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#hexBinary'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#base64Binary'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charlie'), iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('https://example.org/family#Charlie'), 'default_graph')`
- `rdf(iri('https://example.org/family#Charles'), iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('https://example.org/family#Charles'), 'default_graph')`
- false

## Steps

### father(<https://example.org/family#Bob>, <https://example.org/family#Charles>)

Clause 234, line 11:

`S` = <https://example.org/family#Bob>, `O` = <https://example.org/family#Charles>, `G` = default\_graph, `V` = <https://example.org/family#Charles>

- <https://example.org/family#Bob> [father] <https://example.org/family#Charles>
- md:resource(<https://example.org/family#Bob>)
- md:value(<https://example.org/family#Charles>, <https://example.org/family#Charles>)

### <https://example.org/family#Bob> [father] <https://example.org/family#Charles>

Clause 249.

### father(<https://example.org/family#Bob>, <https://example.org/family#Charlie>)

Clause 234, line 11:

`S` = <https://example.org/family#Bob>, `O` = <https://example.org/family#Charlie>, `G` = default\_graph, `V` = <https://example.org/family#Charlie>

- <https://example.org/family#Bob> [father] <https://example.org/family#Charlie>
- md:resource(<https://example.org/family#Bob>)
- md:value(<https://example.org/family#Charlie>, <https://example.org/family#Charlie>)

### <https://example.org/family#Bob> [father] <https://example.org/family#Charlie>

Clause 250.

### `ent_graph('default_graph')`

Clause 270:

`S` = <https://example.org/family#parent>, `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <https://example.org/family#child>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/2002/07/owl#inverseOf> <https://example.org/family#child>

### <https://example.org/family#parent> <http://www.w3.org/2002/07/owl#inverseOf> <https://example.org/family#child>

Clause 238.

### `ent_node(iri('https://example.org/family#parent'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#parent>, `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <https://example.org/family#child>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/2002/07/owl#inverseOf> <https://example.org/family#child>

### `ent_node(iri('http://www.w3.org/2002/07/owl#inverseOf'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#parent>, `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <https://example.org/family#child>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/2002/07/owl#inverseOf> <https://example.org/family#child>

### `ent_node(iri('https://example.org/family#child'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#parent>, `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <https://example.org/family#child>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/2002/07/owl#inverseOf> <https://example.org/family#child>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#domain'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#parent>, `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#domain> <https://example.org/family#Person>

### <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#domain> <https://example.org/family#Person>

Clause 239.

### `ent_node(iri('https://example.org/family#Person'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#parent>, `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#domain> <https://example.org/family#Person>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#parent>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#range> <https://example.org/family#Person>

### <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#range> <https://example.org/family#Person>

Clause 240.

### `ent_node(bnode('family-owl2rl-md.ttl', 'list1'), 'default_graph')`

Clause 271:

`S` = `bnode('family-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `O` = <https://example.org/family#parent>, `G` = default\_graph

- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>

### `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>

Clause 241.

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`

Clause 271:

`S` = `bnode('family-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `O` = <https://example.org/family#parent>, `G` = default\_graph

- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`

Clause 271:

`S` = `bnode('family-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = `bnode('family-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('family-owl2rl-md.ttl', 'list2')`

### `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('family-owl2rl-md.ttl', 'list2')`

Clause 242.

### `ent_node(bnode('family-owl2rl-md.ttl', 'list2'), 'default_graph')`

Clause 271:

`S` = `bnode('family-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = `bnode('family-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('family-owl2rl-md.ttl', 'list2')`

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

Clause 271:

`S` = `bnode('family-owl2rl-md.ttl', 'list2')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, `G` = default\_graph

- `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

### `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

Clause 244.

### `ent_node(iri('https://example.org/family#grandparent'), 'default_graph')`

Clause 271:

`S` = [grandparent], `P` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `O` = `bnode('family-owl2rl-md.ttl', 'list1')`, `G` = default\_graph

- [grandparent] <http://www.w3.org/2002/07/owl#propertyChainAxiom> `bnode('family-owl2rl-md.ttl', 'list1')`

### [grandparent] <http://www.w3.org/2002/07/owl#propertyChainAxiom> `bnode('family-owl2rl-md.ttl', 'list1')`

Clause 245.

### `ent_node(iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), 'default_graph')`

Clause 271:

`S` = [grandparent], `P` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `O` = `bnode('family-owl2rl-md.ttl', 'list1')`, `G` = default\_graph

- [grandparent] <http://www.w3.org/2002/07/owl#propertyChainAxiom> `bnode('family-owl2rl-md.ttl', 'list1')`

### `ent_node(iri('https://example.org/family#father'), 'default_graph')`

Clause 271:

`S` = [father], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph

- [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>

### [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>

Clause 246.

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`

Clause 271:

`S` = [father], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph

- [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`

Clause 271:

`S` = [father], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph

- [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`

Clause 271:

`S` = [father], `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <https://example.org/family#parent>, `G` = default\_graph

- [father] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <https://example.org/family#parent>

### [father] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <https://example.org/family#parent>

Clause 247.

### `ent_node(iri('https://example.org/family#Alice'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#Alice>, `P` = <https://example.org/family#parent>, `O` = <https://example.org/family#Bob>, `G` = default\_graph

- <https://example.org/family#Alice> <https://example.org/family#parent> <https://example.org/family#Bob>

### <https://example.org/family#Alice> <https://example.org/family#parent> <https://example.org/family#Bob>

Clause 248.

### `ent_node(iri('https://example.org/family#Bob'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#Alice>, `P` = <https://example.org/family#parent>, `O` = <https://example.org/family#Bob>, `G` = default\_graph

- <https://example.org/family#Alice> <https://example.org/family#parent> <https://example.org/family#Bob>

### `ent_node(iri('https://example.org/family#Charles'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#Bob>, `P` = [father], `O` = <https://example.org/family#Charles>, `G` = default\_graph

- <https://example.org/family#Bob> [father] <https://example.org/family#Charles>

### `ent_node(iri('https://example.org/family#Charlie'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#Bob>, `P` = [father], `O` = <https://example.org/family#Charlie>, `G` = default\_graph

- <https://example.org/family#Bob> [father] <https://example.org/family#Charlie>

### `ent_node(iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#Charles>, `P` = <http://www.w3.org/2002/07/owl#differentFrom>, `O` = <https://example.org/family#Charlie>, `G` = default\_graph

- <https://example.org/family#Charles> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Charlie>

### <https://example.org/family#Charles> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Charlie>

Clause 251.

### <https://example.org/family#Alice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/family#Person>

Clause 695:

`P` = <https://example.org/family#parent>, `C` = <https://example.org/family#Person>, `G` = default\_graph, `X` = <https://example.org/family#Alice>, `Y` = <https://example.org/family#Bob>

- <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#domain> <https://example.org/family#Person>
- <https://example.org/family#Alice> <https://example.org/family#parent> <https://example.org/family#Bob>

### <https://example.org/family#Bob> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/family#Person>

Clause 696:

`P` = <https://example.org/family#parent>, `C` = <https://example.org/family#Person>, `G` = default\_graph, `X` = <https://example.org/family#Alice>, `Y` = <https://example.org/family#Bob>

- <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#range> <https://example.org/family#Person>
- <https://example.org/family#Alice> <https://example.org/family#parent> <https://example.org/family#Bob>

### <https://example.org/family#Bob> <https://example.org/family#parent> <https://example.org/family#Charles>

Clause 699:

`P` = [father], `Q` = <https://example.org/family#parent>, `G` = default\_graph, `X` = <https://example.org/family#Bob>, `Y` = <https://example.org/family#Charles>

- [father] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <https://example.org/family#parent>
- <https://example.org/family#Bob> [father] <https://example.org/family#Charles>

### <https://example.org/family#Bob> <https://example.org/family#parent> <https://example.org/family#Charlie>

Clause 699:

`P` = [father], `Q` = <https://example.org/family#parent>, `G` = default\_graph, `X` = <https://example.org/family#Bob>, `Y` = <https://example.org/family#Charlie>

- [father] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <https://example.org/family#parent>
- <https://example.org/family#Bob> [father] <https://example.org/family#Charlie>

### [father] <http://www.w3.org/2000/01/rdf-schema#domain> <https://example.org/family#Person>

Clause 702:

`Q` = <https://example.org/family#parent>, `C` = <https://example.org/family#Person>, `G` = default\_graph, `P` = [father]

- <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#domain> <https://example.org/family#Person>
- [father] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <https://example.org/family#parent>

### [father] <http://www.w3.org/2000/01/rdf-schema#range> <https://example.org/family#Person>

Clause 704:

`Q` = <https://example.org/family#parent>, `C` = <https://example.org/family#Person>, `G` = default\_graph, `P` = [father]

- <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#range> <https://example.org/family#Person>
- [father] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <https://example.org/family#parent>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = <https://example.org/family#Alice>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#Alice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/family#Person>

### <https://example.org/family#parent> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = <https://example.org/family#Bob>, `P` = <https://example.org/family#parent>, `O` = <https://example.org/family#Charles>, `G` = default\_graph

- <https://example.org/family#Bob> <https://example.org/family#parent> <https://example.org/family#Charles>

### <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = [father], `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- [father] <http://www.w3.org/2000/01/rdf-schema#domain> <https://example.org/family#Person>

### <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = [father], `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- [father] <http://www.w3.org/2000/01/rdf-schema#range> <https://example.org/family#Person>

### <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = <https://example.org/family#parent>, `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <https://example.org/family#child>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/2002/07/owl#inverseOf> <https://example.org/family#child>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = `bnode('family-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `O` = <https://example.org/family#parent>, `G` = default\_graph

- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = `bnode('family-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = `bnode('family-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('family-owl2rl-md.ttl', 'list2')`

### <http://www.w3.org/2002/07/owl#propertyChainAxiom> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = [grandparent], `P` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `O` = `bnode('family-owl2rl-md.ttl', 'list1')`, `G` = default\_graph

- [grandparent] <http://www.w3.org/2002/07/owl#propertyChainAxiom> `bnode('family-owl2rl-md.ttl', 'list1')`

### <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = [father], `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <https://example.org/family#parent>, `G` = default\_graph

- [father] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <https://example.org/family#parent>

### [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = <https://example.org/family#Bob>, `P` = [father], `O` = <https://example.org/family#Charles>, `G` = default\_graph

- <https://example.org/family#Bob> [father] <https://example.org/family#Charles>

### <http://www.w3.org/2002/07/owl#differentFrom> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = <https://example.org/family#Charles>, `P` = <http://www.w3.org/2002/07/owl#differentFrom>, `O` = <https://example.org/family#Charlie>, `G` = default\_graph

- <https://example.org/family#Charles> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Charlie>

### <https://example.org/family#Alice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <https://example.org/family#Alice>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#Alice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/family#Person>

### <https://example.org/family#Person> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <https://example.org/family#Alice>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#Alice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/family#Person>

### <https://example.org/family#Bob> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <https://example.org/family#Bob>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#Bob> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/family#Person>

### <https://example.org/family#Charles> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <https://example.org/family#Bob>, `P` = <https://example.org/family#parent>, `O` = <https://example.org/family#Charles>, `G` = default\_graph

- <https://example.org/family#Bob> <https://example.org/family#parent> <https://example.org/family#Charles>

### <https://example.org/family#Charlie> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <https://example.org/family#Bob>, `P` = <https://example.org/family#parent>, `O` = <https://example.org/family#Charlie>, `G` = default\_graph

- <https://example.org/family#Bob> <https://example.org/family#parent> <https://example.org/family#Charlie>

### [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = [father], `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- [father] <http://www.w3.org/2000/01/rdf-schema#domain> <https://example.org/family#Person>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <https://example.org/family#parent> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <https://example.org/family#parent>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2000/01/rdf-schema#domain>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2000/01/rdf-schema#range>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#inverseOf>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#propertyChainAxiom> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#propertyChainAxiom> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#differentFrom> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#differentFrom>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#differentFrom> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <https://example.org/family#child> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <https://example.org/family#parent>, `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <https://example.org/family#child>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/2002/07/owl#inverseOf> <https://example.org/family#child>

### `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = `bnode('family-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `O` = <https://example.org/family#parent>, `G` = default\_graph

- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>

### `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = `bnode('family-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = `bnode('family-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('family-owl2rl-md.ttl', 'list2')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = `bnode('family-owl2rl-md.ttl', 'list2')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, `G` = default\_graph

- `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

### [grandparent] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = [grandparent], `P` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `O` = `bnode('family-owl2rl-md.ttl', 'list1')`, `G` = default\_graph

- [grandparent] <http://www.w3.org/2002/07/owl#propertyChainAxiom> `bnode('family-owl2rl-md.ttl', 'list1')`

### <http://www.w3.org/2002/07/owl#FunctionalProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = [father], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph

- [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>

### <https://example.org/family#Person> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`X` = <https://example.org/family#Alice>, `C` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#Alice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/family#Person>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`X` = <https://example.org/family#Alice>, `C` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- <https://example.org/family#Alice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

### <http://www.w3.org/2002/07/owl#FunctionalProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`X` = [father], `C` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph

- [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

Clause 715:

`P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <https://example.org/family#parent>

Clause 715:

`P` = <https://example.org/family#parent>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#domain>

Clause 715:

`P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#range>

Clause 715:

`P` = <http://www.w3.org/2000/01/rdf-schema#range>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#inverseOf>

Clause 715:

`P` = <http://www.w3.org/2002/07/owl#inverseOf>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>

Clause 715:

`P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>

Clause 715:

`P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#propertyChainAxiom> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#propertyChainAxiom>

Clause 715:

`P` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#propertyChainAxiom> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>

Clause 715:

`P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### [father] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [father]

Clause 715:

`P` = [father], `G` = default\_graph

- [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#differentFrom> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#differentFrom>

Clause 715:

`P` = <http://www.w3.org/2002/07/owl#differentFrom>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#differentFrom> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <https://example.org/family#Person> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <https://example.org/family#Person>

Clause 716:

`C` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#Person> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <https://example.org/family#Person> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 716:

`C` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#Person> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 716:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 716:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`

Clause 716:

`C` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#FunctionalProperty> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#FunctionalProperty>

Clause 716:

`C` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#FunctionalProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#FunctionalProperty> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 716:

`C` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#FunctionalProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <https://example.org/family#parent> [same as] <https://example.org/family#parent>

Clause 719:

`X` = <https://example.org/family#parent>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#parent'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#inverseOf> [same as] <http://www.w3.org/2002/07/owl#inverseOf>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#inverseOf>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#inverseOf'), 'default_graph')`

### <https://example.org/family#child> [same as] <https://example.org/family#child>

Clause 719:

`X` = <https://example.org/family#child>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#child'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#domain> [same as] <http://www.w3.org/2000/01/rdf-schema#domain>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#domain>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#domain'), 'default_graph')`

### <https://example.org/family#Person> [same as] <https://example.org/family#Person>

Clause 719:

`X` = <https://example.org/family#Person>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#Person'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#range> [same as] <http://www.w3.org/2000/01/rdf-schema#range>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#range>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`

### `bnode('family-owl2rl-md.ttl', 'list1')` [same as] `bnode('family-owl2rl-md.ttl', 'list1')`

Clause 719:

`X` = `bnode('family-owl2rl-md.ttl', 'list1')`, `G` = default\_graph

- `ent_node(bnode('family-owl2rl-md.ttl', 'list1'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>

Clause 719:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>

Clause 719:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`

### `bnode('family-owl2rl-md.ttl', 'list2')` [same as] `bnode('family-owl2rl-md.ttl', 'list2')`

Clause 719:

`X` = `bnode('family-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `ent_node(bnode('family-owl2rl-md.ttl', 'list2'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

Clause 719:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

### [grandparent] [same as] [grandparent]

Clause 719:

`X` = [grandparent], `G` = default\_graph

- `ent_node(iri('https://example.org/family#grandparent'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#propertyChainAxiom> [same as] <http://www.w3.org/2002/07/owl#propertyChainAxiom>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), 'default_graph')`

### [father] [same as] [father]

Clause 719:

`X` = [father], `G` = default\_graph

- `ent_node(iri('https://example.org/family#father'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

Clause 719:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#FunctionalProperty> [same as] <http://www.w3.org/2002/07/owl#FunctionalProperty>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [same as] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`

### <https://example.org/family#Alice> [same as] <https://example.org/family#Alice>

Clause 719:

`X` = <https://example.org/family#Alice>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#Alice'), 'default_graph')`

### <https://example.org/family#Bob> [same as] <https://example.org/family#Bob>

Clause 719:

`X` = <https://example.org/family#Bob>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#Bob'), 'default_graph')`

### <https://example.org/family#Charles> [same as] <https://example.org/family#Charles>

Clause 719:

`X` = <https://example.org/family#Charles>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#Charles'), 'default_graph')`

### <https://example.org/family#Charlie> [same as] <https://example.org/family#Charlie>

Clause 719:

`X` = <https://example.org/family#Charlie>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#Charlie'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#differentFrom> [same as] <http://www.w3.org/2002/07/owl#differentFrom>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#differentFrom>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`

### `ent_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

Clause 726:

`G` = default\_graph

- `ent_graph('default_graph')`

### `ent_list(bnode('family-owl2rl-md.ttl', 'list2'), 'default_graph')`

Clause 727:

`L` = `bnode('family-owl2rl-md.ttl', 'list2')`, `X` = <https://example.org/family#parent>, `G` = default\_graph, `R` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

- `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>
- `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>
- `ent_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

### `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>

Clause 243.

### `ent_member(bnode('family-owl2rl-md.ttl', 'list2'), iri('https://example.org/family#parent'), 'default_graph')`

Clause 728:

`L` = `bnode('family-owl2rl-md.ttl', 'list2')`, `G` = default\_graph, `X` = <https://example.org/family#parent>

- `ent_list(bnode('family-owl2rl-md.ttl', 'list2'), 'default_graph')`
- `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>

### <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 734:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#comment> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 735:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#seeAlso> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 736:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#isDefinedBy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 737:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#deprecated> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 738:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#versionInfo> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 739:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#priorVersion> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 740:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#backwardCompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 741:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#incompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 742:

`G` = default\_graph

- `ent_graph('default_graph')`

### <https://example.org/family#Charles> [same as] <https://example.org/family#Charlie>

Clause 743:

`P` = [father], `G` = default\_graph, `X` = <https://example.org/family#Bob>, `Y` = <https://example.org/family#Charles>, `Z` = <https://example.org/family#Charlie>

- [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>
- <https://example.org/family#Bob> [father] <https://example.org/family#Charles>
- <https://example.org/family#Bob> [father] <https://example.org/family#Charlie>

### <https://example.org/family#Charlie> [same as] <https://example.org/family#Charles>

Clause 743:

`P` = [father], `G` = default\_graph, `X` = <https://example.org/family#Bob>, `Y` = <https://example.org/family#Charlie>, `Z` = <https://example.org/family#Charles>

- [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>
- <https://example.org/family#Bob> [father] <https://example.org/family#Charlie>
- <https://example.org/family#Bob> [father] <https://example.org/family#Charles>

### <https://example.org/family#Charles> <https://example.org/family#child> <https://example.org/family#Bob>

Clause 751:

`P` = <https://example.org/family#parent>, `Q` = <https://example.org/family#child>, `G` = default\_graph, `X` = <https://example.org/family#Bob>, `Y` = <https://example.org/family#Charles>

- <https://example.org/family#parent> <http://www.w3.org/2002/07/owl#inverseOf> <https://example.org/family#child>
- <https://example.org/family#Bob> <https://example.org/family#parent> <https://example.org/family#Charles>

### <https://example.org/family#Charlie> <https://example.org/family#child> <https://example.org/family#Bob>

Clause 751:

`P` = <https://example.org/family#parent>, `Q` = <https://example.org/family#child>, `G` = default\_graph, `X` = <https://example.org/family#Bob>, `Y` = <https://example.org/family#Charlie>

- <https://example.org/family#parent> <http://www.w3.org/2002/07/owl#inverseOf> <https://example.org/family#child>
- <https://example.org/family#Bob> <https://example.org/family#parent> <https://example.org/family#Charlie>

### <https://example.org/family#Bob> <https://example.org/family#child> <https://example.org/family#Alice>

Clause 751:

`P` = <https://example.org/family#parent>, `Q` = <https://example.org/family#child>, `G` = default\_graph, `X` = <https://example.org/family#Alice>, `Y` = <https://example.org/family#Bob>

- <https://example.org/family#parent> <http://www.w3.org/2002/07/owl#inverseOf> <https://example.org/family#child>
- <https://example.org/family#Alice> <https://example.org/family#parent> <https://example.org/family#Bob>

### `ent_chain(bnode('family-owl2rl-md.ttl', 'list2'), iri('https://example.org/family#Bob'), iri('https://example.org/family#Charles'), 'default_graph')`

Clause 753:

`L` = `bnode('family-owl2rl-md.ttl', 'list2')`, `P` = <https://example.org/family#parent>, `G` = default\_graph, `X` = <https://example.org/family#Bob>, `Y` = <https://example.org/family#Charles>

- `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>
- `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>
- <https://example.org/family#Bob> <https://example.org/family#parent> <https://example.org/family#Charles>

### `ent_chain(bnode('family-owl2rl-md.ttl', 'list2'), iri('https://example.org/family#Bob'), iri('https://example.org/family#Charlie'), 'default_graph')`

Clause 753:

`L` = `bnode('family-owl2rl-md.ttl', 'list2')`, `P` = <https://example.org/family#parent>, `G` = default\_graph, `X` = <https://example.org/family#Bob>, `Y` = <https://example.org/family#Charlie>

- `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>
- `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>
- <https://example.org/family#Bob> <https://example.org/family#parent> <https://example.org/family#Charlie>

### `ent_chain(bnode('family-owl2rl-md.ttl', 'list2'), iri('https://example.org/family#Alice'), iri('https://example.org/family#Bob'), 'default_graph')`

Clause 753:

`L` = `bnode('family-owl2rl-md.ttl', 'list2')`, `P` = <https://example.org/family#parent>, `G` = default\_graph, `X` = <https://example.org/family#Alice>, `Y` = <https://example.org/family#Bob>

- `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>
- `bnode('family-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>
- <https://example.org/family#Alice> <https://example.org/family#parent> <https://example.org/family#Bob>

### `ent_chain(bnode('family-owl2rl-md.ttl', 'list1'), iri('https://example.org/family#Alice'), iri('https://example.org/family#Charles'), 'default_graph')`

Clause 754:

`L` = `bnode('family-owl2rl-md.ttl', 'list1')`, `P` = <https://example.org/family#parent>, `G` = default\_graph, `R` = `bnode('family-owl2rl-md.ttl', 'list2')`, `X` = <https://example.org/family#Alice>, `Y` = <https://example.org/family#Bob>, `Z` = <https://example.org/family#Charles>

- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>
- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('family-owl2rl-md.ttl', 'list2')`
- <https://example.org/family#Alice> <https://example.org/family#parent> <https://example.org/family#Bob>
- `ent_chain(bnode('family-owl2rl-md.ttl', 'list2'), iri('https://example.org/family#Bob'), iri('https://example.org/family#Charles'), 'default_graph')`

### `ent_chain(bnode('family-owl2rl-md.ttl', 'list1'), iri('https://example.org/family#Alice'), iri('https://example.org/family#Charlie'), 'default_graph')`

Clause 754:

`L` = `bnode('family-owl2rl-md.ttl', 'list1')`, `P` = <https://example.org/family#parent>, `G` = default\_graph, `R` = `bnode('family-owl2rl-md.ttl', 'list2')`, `X` = <https://example.org/family#Alice>, `Y` = <https://example.org/family#Bob>, `Z` = <https://example.org/family#Charlie>

- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/family#parent>
- `bnode('family-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('family-owl2rl-md.ttl', 'list2')`
- <https://example.org/family#Alice> <https://example.org/family#parent> <https://example.org/family#Bob>
- `ent_chain(bnode('family-owl2rl-md.ttl', 'list2'), iri('https://example.org/family#Bob'), iri('https://example.org/family#Charlie'), 'default_graph')`

### <https://example.org/family#Alice> [grandparent] <https://example.org/family#Charles>

Clause 755:

`P` = [grandparent], `L` = `bnode('family-owl2rl-md.ttl', 'list1')`, `G` = default\_graph, `X` = <https://example.org/family#Alice>, `Y` = <https://example.org/family#Charles>

- [grandparent] <http://www.w3.org/2002/07/owl#propertyChainAxiom> `bnode('family-owl2rl-md.ttl', 'list1')`
- `ent_chain(bnode('family-owl2rl-md.ttl', 'list1'), iri('https://example.org/family#Alice'), iri('https://example.org/family#Charles'), 'default_graph')`

### <https://example.org/family#Alice> [grandparent] <https://example.org/family#Charlie>

Clause 755:

`P` = [grandparent], `L` = `bnode('family-owl2rl-md.ttl', 'list1')`, `G` = default\_graph, `X` = <https://example.org/family#Alice>, `Y` = <https://example.org/family#Charlie>

- [grandparent] <http://www.w3.org/2002/07/owl#propertyChainAxiom> `bnode('family-owl2rl-md.ttl', 'list1')`
- `ent_chain(bnode('family-owl2rl-md.ttl', 'list1'), iri('https://example.org/family#Alice'), iri('https://example.org/family#Charlie'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 763:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 763:

`G` = default\_graph

- `ent_graph('default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#parent'), 'default_graph')`

Clause 765:

`X` = <https://example.org/family#parent>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#parent'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#inverseOf'), 'default_graph')`

Clause 765:

`X` = <http://www.w3.org/2002/07/owl#inverseOf>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#inverseOf'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#child'), 'default_graph')`

Clause 765:

`X` = <https://example.org/family#child>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#child'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), 'default_graph')`

Clause 765:

`X` = <http://www.w3.org/2000/01/rdf-schema#domain>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#domain'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#Person'), 'default_graph')`

Clause 765:

`X` = <https://example.org/family#Person>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#Person'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`

Clause 765:

`X` = <http://www.w3.org/2000/01/rdf-schema#range>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), bnode('family-owl2rl-md.ttl', 'list1'), 'default_graph')`

Clause 765:

`X` = `bnode('family-owl2rl-md.ttl', 'list1')`, `G` = default\_graph

- `ent_node(bnode('family-owl2rl-md.ttl', 'list1'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`

Clause 765:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`

Clause 765:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), bnode('family-owl2rl-md.ttl', 'list2'), 'default_graph')`

Clause 765:

`X` = `bnode('family-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `ent_node(bnode('family-owl2rl-md.ttl', 'list2'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

Clause 765:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#grandparent'), 'default_graph')`

Clause 765:

`X` = [grandparent], `G` = default\_graph

- `ent_node(iri('https://example.org/family#grandparent'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), 'default_graph')`

Clause 765:

`X` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#propertyChainAxiom'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#father'), 'default_graph')`

Clause 765:

`X` = [father], `G` = default\_graph

- `ent_node(iri('https://example.org/family#father'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`

Clause 765:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`

Clause 765:

`X` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`

Clause 765:

`X` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#Alice'), 'default_graph')`

Clause 765:

`X` = <https://example.org/family#Alice>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#Alice'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#Bob'), 'default_graph')`

Clause 765:

`X` = <https://example.org/family#Bob>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#Bob'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#Charles'), 'default_graph')`

Clause 765:

`X` = <https://example.org/family#Charles>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#Charles'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/family#Charlie'), 'default_graph')`

Clause 765:

`X` = <https://example.org/family#Charlie>, `G` = default\_graph

- `ent_node(iri('https://example.org/family#Charlie'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`

Clause 765:

`X` = <http://www.w3.org/2002/07/owl#differentFrom>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`

### `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`

Clause 789:

`C` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#Thing>

Clause 789:

`C` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#Thing>

Clause 789:

`C` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`

Clause 789:

`C` = <http://www.w3.org/2002/07/owl#Nothing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#Nothing>

Clause 789:

`C` = <http://www.w3.org/2002/07/owl#Nothing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <https://example.org/family#Person> <http://www.w3.org/2002/07/owl#equivalentClass> <https://example.org/family#Person>

Clause 791:

`C` = <https://example.org/family#Person>, `D` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#Person> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <https://example.org/family#Person>
- <https://example.org/family#Person> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <https://example.org/family#Person>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 791:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 791:

`C` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `D` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>
- <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

### <http://www.w3.org/2002/07/owl#FunctionalProperty> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#FunctionalProperty>

Clause 791:

`C` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `D` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#FunctionalProperty> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#FunctionalProperty>
- <http://www.w3.org/2002/07/owl#FunctionalProperty> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#FunctionalProperty>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

Clause 793:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

### <https://example.org/family#parent> <http://www.w3.org/2002/07/owl#equivalentProperty> <https://example.org/family#parent>

Clause 793:

`C` = <https://example.org/family#parent>, `D` = <https://example.org/family#parent>, `G` = default\_graph

- <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <https://example.org/family#parent>
- <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <https://example.org/family#parent>

### <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2000/01/rdf-schema#domain>

Clause 793:

`C` = <http://www.w3.org/2000/01/rdf-schema#domain>, `D` = <http://www.w3.org/2000/01/rdf-schema#domain>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#domain>
- <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#domain>

### <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2000/01/rdf-schema#range>

Clause 793:

`C` = <http://www.w3.org/2000/01/rdf-schema#range>, `D` = <http://www.w3.org/2000/01/rdf-schema#range>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#range>
- <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#range>

### <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2002/07/owl#inverseOf>

Clause 793:

`C` = <http://www.w3.org/2002/07/owl#inverseOf>, `D` = <http://www.w3.org/2002/07/owl#inverseOf>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#inverseOf>
- <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#inverseOf>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>

Clause 793:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>

Clause 793:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>

### <http://www.w3.org/2002/07/owl#propertyChainAxiom> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2002/07/owl#propertyChainAxiom>

Clause 793:

`C` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `D` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#propertyChainAxiom> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#propertyChainAxiom>
- <http://www.w3.org/2002/07/owl#propertyChainAxiom> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#propertyChainAxiom>

### <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>

Clause 793:

`C` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `D` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>
- <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>

### [father] <http://www.w3.org/2002/07/owl#equivalentProperty> [father]

Clause 793:

`C` = [father], `D` = [father], `G` = default\_graph

- [father] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [father]
- [father] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [father]

### <http://www.w3.org/2002/07/owl#differentFrom> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2002/07/owl#differentFrom>

Clause 793:

`C` = <http://www.w3.org/2002/07/owl#differentFrom>, `D` = <http://www.w3.org/2002/07/owl#differentFrom>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#differentFrom> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#differentFrom>
- <http://www.w3.org/2002/07/owl#differentFrom> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#differentFrom>

### <https://example.org/family#Charlie> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Charles>

Clause 801:

`X` = <https://example.org/family#Charles>, `Y` = <https://example.org/family#Charlie>, `G` = default\_graph

- <https://example.org/family#Charles> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Charlie>

### <https://example.org/family#Bob> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Bob>

Clause 809:

`P` = [father], `G` = default\_graph, `X` = <https://example.org/family#Bob>, `V` = <https://example.org/family#Charles>, `W` = <https://example.org/family#Charlie>, `Y` = <https://example.org/family#Bob>

- [father] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>
- <https://example.org/family#Bob> [father] <https://example.org/family#Charles>
- <https://example.org/family#Charles> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Charlie>
- <https://example.org/family#Bob> [father] <https://example.org/family#Charlie>

### <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#integer>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#integer'))`

### <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#long>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#long'))`

### <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#int>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#int'))`

### <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#short>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#short'))`

### <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#byte>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#byte'))`

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`

### <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#positiveInteger>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'))`

### <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#negativeInteger>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'))`

### <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedLong>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`

### <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedInt>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`

### <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedShort>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`

### <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedByte>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`

### <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#decimal>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#decimal'))`

### <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#float>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#float'))`

### <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#double>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#double'))`

### <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#boolean>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#boolean'))`

### <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#string>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#string'))`

### <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#normalizedString>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#normalizedString'))`

### <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#token>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#token'))`

### <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#language>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#language'))`

### <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#Name>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#Name'))`

### <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#NCName>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#NCName'))`

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'))`

### <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#anyURI>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#anyURI'))`

### <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#date>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#date'))`

### <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#dateTime>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#dateTime'))`

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'))`

### <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#time>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#time'))`

### <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#hexBinary>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#hexBinary'))`

### <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#base64Binary>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#base64Binary'))`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'))`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'))`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'))`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 810:

`G` = default\_graph, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'))`

### <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 811:

`G` = default\_graph

- `ent_graph('default_graph')`

### grandparent(<https://example.org/family#Alice>, <https://example.org/family#Charles>)

Clause 232, line 10:

`S` = <https://example.org/family#Alice>, `O` = <https://example.org/family#Charles>, `G` = default\_graph, `V` = <https://example.org/family#Charles>

- <https://example.org/family#Alice> [grandparent] <https://example.org/family#Charles>
- md:resource(<https://example.org/family#Alice>)
- md:value(<https://example.org/family#Charles>, <https://example.org/family#Charles>)

### grandparent(<https://example.org/family#Alice>, <https://example.org/family#Charlie>)

Clause 232, line 10:

`S` = <https://example.org/family#Alice>, `O` = <https://example.org/family#Charlie>, `G` = default\_graph, `V` = <https://example.org/family#Charlie>

- <https://example.org/family#Alice> [grandparent] <https://example.org/family#Charlie>
- md:resource(<https://example.org/family#Alice>)
- md:value(<https://example.org/family#Charlie>, <https://example.org/family#Charlie>)

### same(<https://example.org/family#parent>, <https://example.org/family#parent>)

Clause 236, line 12:

`S` = <https://example.org/family#parent>, `O` = <https://example.org/family#parent>, `G` = default\_graph, `V` = <https://example.org/family#parent>

- <https://example.org/family#parent> [same as] <https://example.org/family#parent>
- md:resource(<https://example.org/family#parent>)
- md:value(<https://example.org/family#parent>, <https://example.org/family#parent>)

### same(<http://www.w3.org/2002/07/owl#inverseOf>, <http://www.w3.org/2002/07/owl#inverseOf>)

Clause 236, line 12:

`S` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <http://www.w3.org/2002/07/owl#inverseOf>, `G` = default\_graph, `V` = <http://www.w3.org/2002/07/owl#inverseOf>

- <http://www.w3.org/2002/07/owl#inverseOf> [same as] <http://www.w3.org/2002/07/owl#inverseOf>
- md:resource(<http://www.w3.org/2002/07/owl#inverseOf>)
- md:value(<http://www.w3.org/2002/07/owl#inverseOf>, <http://www.w3.org/2002/07/owl#inverseOf>)

### same(<https://example.org/family#child>, <https://example.org/family#child>)

Clause 236, line 12:

`S` = <https://example.org/family#child>, `O` = <https://example.org/family#child>, `G` = default\_graph, `V` = <https://example.org/family#child>

- <https://example.org/family#child> [same as] <https://example.org/family#child>
- md:resource(<https://example.org/family#child>)
- md:value(<https://example.org/family#child>, <https://example.org/family#child>)

### same(<http://www.w3.org/2000/01/rdf-schema#domain>, <http://www.w3.org/2000/01/rdf-schema#domain>)

Clause 236, line 12:

`S` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <http://www.w3.org/2000/01/rdf-schema#domain>, `G` = default\_graph, `V` = <http://www.w3.org/2000/01/rdf-schema#domain>

- <http://www.w3.org/2000/01/rdf-schema#domain> [same as] <http://www.w3.org/2000/01/rdf-schema#domain>
- md:resource(<http://www.w3.org/2000/01/rdf-schema#domain>)
- md:value(<http://www.w3.org/2000/01/rdf-schema#domain>, <http://www.w3.org/2000/01/rdf-schema#domain>)

### same(<https://example.org/family#Person>, <https://example.org/family#Person>)

Clause 236, line 12:

`S` = <https://example.org/family#Person>, `O` = <https://example.org/family#Person>, `G` = default\_graph, `V` = <https://example.org/family#Person>

- <https://example.org/family#Person> [same as] <https://example.org/family#Person>
- md:resource(<https://example.org/family#Person>)
- md:value(<https://example.org/family#Person>, <https://example.org/family#Person>)

### same(<http://www.w3.org/2000/01/rdf-schema#range>, <http://www.w3.org/2000/01/rdf-schema#range>)

Clause 236, line 12:

`S` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/2000/01/rdf-schema#range>, `G` = default\_graph, `V` = <http://www.w3.org/2000/01/rdf-schema#range>

- <http://www.w3.org/2000/01/rdf-schema#range> [same as] <http://www.w3.org/2000/01/rdf-schema#range>
- md:resource(<http://www.w3.org/2000/01/rdf-schema#range>)
- md:value(<http://www.w3.org/2000/01/rdf-schema#range>, <http://www.w3.org/2000/01/rdf-schema#range>)

### same(`bnode('family-owl2rl-md.ttl', 'list1')`, `bnode('family-owl2rl-md.ttl', 'list1')`)

Clause 236, line 12:

`S` = `bnode('family-owl2rl-md.ttl', 'list1')`, `O` = `bnode('family-owl2rl-md.ttl', 'list1')`, `G` = default\_graph, `V` = `bnode('family-owl2rl-md.ttl', 'list1')`

- `bnode('family-owl2rl-md.ttl', 'list1')` [same as] `bnode('family-owl2rl-md.ttl', 'list1')`
- md:resource(`bnode('family-owl2rl-md.ttl', 'list1')`)
- md:value(`bnode('family-owl2rl-md.ttl', 'list1')`, `bnode('family-owl2rl-md.ttl', 'list1')`)

### same(<http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>)

Clause 236, line 12:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `G` = default\_graph, `V` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>
- md:resource(<http://www.w3.org/1999/02/22-rdf-syntax-ns#first>)
- md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>)

### same(<http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>)

Clause 236, line 12:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `G` = default\_graph, `V` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>
- md:resource(<http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>)
- md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>)

### same(`bnode('family-owl2rl-md.ttl', 'list2')`, `bnode('family-owl2rl-md.ttl', 'list2')`)

Clause 236, line 12:

`S` = `bnode('family-owl2rl-md.ttl', 'list2')`, `O` = `bnode('family-owl2rl-md.ttl', 'list2')`, `G` = default\_graph, `V` = `bnode('family-owl2rl-md.ttl', 'list2')`

- `bnode('family-owl2rl-md.ttl', 'list2')` [same as] `bnode('family-owl2rl-md.ttl', 'list2')`
- md:resource(`bnode('family-owl2rl-md.ttl', 'list2')`)
- md:value(`bnode('family-owl2rl-md.ttl', 'list2')`, `bnode('family-owl2rl-md.ttl', 'list2')`)

### same(<http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>)

Clause 236, line 12:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, `G` = default\_graph, `V` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>
- md:resource(<http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>)
- md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>)

### same([grandparent], [grandparent])

Clause 236, line 12:

`S` = [grandparent], `O` = [grandparent], `G` = default\_graph, `V` = [grandparent]

- [grandparent] [same as] [grandparent]
- md:resource([grandparent])
- md:value([grandparent], [grandparent])

### same(<http://www.w3.org/2002/07/owl#propertyChainAxiom>, <http://www.w3.org/2002/07/owl#propertyChainAxiom>)

Clause 236, line 12:

`S` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `O` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>, `G` = default\_graph, `V` = <http://www.w3.org/2002/07/owl#propertyChainAxiom>

- <http://www.w3.org/2002/07/owl#propertyChainAxiom> [same as] <http://www.w3.org/2002/07/owl#propertyChainAxiom>
- md:resource(<http://www.w3.org/2002/07/owl#propertyChainAxiom>)
- md:value(<http://www.w3.org/2002/07/owl#propertyChainAxiom>, <http://www.w3.org/2002/07/owl#propertyChainAxiom>)

### same([father], [father])

Clause 236, line 12:

`S` = [father], `O` = [father], `G` = default\_graph, `V` = [father]

- [father] [same as] [father]
- md:resource([father])
- md:value([father], [father])

### same(<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>)

Clause 236, line 12:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph, `V` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>
- md:resource(<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>)
- md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>)

### same(<http://www.w3.org/2002/07/owl#FunctionalProperty>, <http://www.w3.org/2002/07/owl#FunctionalProperty>)

Clause 236, line 12:

`S` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `O` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph, `V` = <http://www.w3.org/2002/07/owl#FunctionalProperty>

- <http://www.w3.org/2002/07/owl#FunctionalProperty> [same as] <http://www.w3.org/2002/07/owl#FunctionalProperty>
- md:resource(<http://www.w3.org/2002/07/owl#FunctionalProperty>)
- md:value(<http://www.w3.org/2002/07/owl#FunctionalProperty>, <http://www.w3.org/2002/07/owl#FunctionalProperty>)

### same(<http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>)

Clause 236, line 12:

`S` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `G` = default\_graph, `V` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>

- <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [same as] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>
- md:resource(<http://www.w3.org/2000/01/rdf-schema#subPropertyOf>)
- md:value(<http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>)

### same(<https://example.org/family#Alice>, <https://example.org/family#Alice>)

Clause 236, line 12:

`S` = <https://example.org/family#Alice>, `O` = <https://example.org/family#Alice>, `G` = default\_graph, `V` = <https://example.org/family#Alice>

- <https://example.org/family#Alice> [same as] <https://example.org/family#Alice>
- md:resource(<https://example.org/family#Alice>)
- md:value(<https://example.org/family#Alice>, <https://example.org/family#Alice>)

### same(<https://example.org/family#Bob>, <https://example.org/family#Bob>)

Clause 236, line 12:

`S` = <https://example.org/family#Bob>, `O` = <https://example.org/family#Bob>, `G` = default\_graph, `V` = <https://example.org/family#Bob>

- <https://example.org/family#Bob> [same as] <https://example.org/family#Bob>
- md:resource(<https://example.org/family#Bob>)
- md:value(<https://example.org/family#Bob>, <https://example.org/family#Bob>)

### same(<https://example.org/family#Charles>, <https://example.org/family#Charles>)

Clause 236, line 12:

`S` = <https://example.org/family#Charles>, `O` = <https://example.org/family#Charles>, `G` = default\_graph, `V` = <https://example.org/family#Charles>

- <https://example.org/family#Charles> [same as] <https://example.org/family#Charles>
- md:resource(<https://example.org/family#Charles>)
- md:value(<https://example.org/family#Charles>, <https://example.org/family#Charles>)

### same(<https://example.org/family#Charlie>, <https://example.org/family#Charlie>)

Clause 236, line 12:

`S` = <https://example.org/family#Charlie>, `O` = <https://example.org/family#Charlie>, `G` = default\_graph, `V` = <https://example.org/family#Charlie>

- <https://example.org/family#Charlie> [same as] <https://example.org/family#Charlie>
- md:resource(<https://example.org/family#Charlie>)
- md:value(<https://example.org/family#Charlie>, <https://example.org/family#Charlie>)

### same(<http://www.w3.org/2002/07/owl#differentFrom>, <http://www.w3.org/2002/07/owl#differentFrom>)

Clause 236, line 12:

`S` = <http://www.w3.org/2002/07/owl#differentFrom>, `O` = <http://www.w3.org/2002/07/owl#differentFrom>, `G` = default\_graph, `V` = <http://www.w3.org/2002/07/owl#differentFrom>

- <http://www.w3.org/2002/07/owl#differentFrom> [same as] <http://www.w3.org/2002/07/owl#differentFrom>
- md:resource(<http://www.w3.org/2002/07/owl#differentFrom>)
- md:value(<http://www.w3.org/2002/07/owl#differentFrom>, <http://www.w3.org/2002/07/owl#differentFrom>)

### same(<https://example.org/family#Charles>, <https://example.org/family#Charlie>)

Clause 236, line 12:

`S` = <https://example.org/family#Charles>, `O` = <https://example.org/family#Charlie>, `G` = default\_graph, `V` = <https://example.org/family#Charlie>

- <https://example.org/family#Charles> [same as] <https://example.org/family#Charlie>
- md:resource(<https://example.org/family#Charles>)
- md:value(<https://example.org/family#Charlie>, <https://example.org/family#Charlie>)

### same(<https://example.org/family#Charlie>, <https://example.org/family#Charles>)

Clause 236, line 12:

`S` = <https://example.org/family#Charlie>, `O` = <https://example.org/family#Charles>, `G` = default\_graph, `V` = <https://example.org/family#Charles>

- <https://example.org/family#Charlie> [same as] <https://example.org/family#Charles>
- md:resource(<https://example.org/family#Charlie>)
- md:value(<https://example.org/family#Charles>, <https://example.org/family#Charles>)

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#Alice>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- <https://example.org/family#Alice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#Person>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- <https://example.org/family#Person> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#Person>, `P` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#Person> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <https://example.org/family#Person>

### `ent_node(iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`

Clause 271:

`S` = <https://example.org/family#parent>, `P` = [same as], `O` = <https://example.org/family#parent>, `G` = default\_graph

- <https://example.org/family#parent> [same as] <https://example.org/family#parent>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2000/01/rdf-schema#label>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2000/01/rdf-schema#label>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#comment'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2000/01/rdf-schema#comment>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#comment> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2000/01/rdf-schema#seeAlso>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#seeAlso> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2000/01/rdf-schema#isDefinedBy>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#isDefinedBy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#deprecated'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2002/07/owl#deprecated>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#deprecated> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#versionInfo'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2002/07/owl#versionInfo>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#versionInfo> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#priorVersion'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2002/07/owl#priorVersion>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#priorVersion> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2002/07/owl#backwardCompatibleWith>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#backwardCompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#incompatibleWith'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2002/07/owl#incompatibleWith>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#incompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### `ent_node(iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### `ent_node(iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2002/07/owl#Nothing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentClass'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/2002/07/owl#equivalentClass>, `O` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#Thing>

### `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#integer>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#integer>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#long>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#int>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#short>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#byte>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#decimal>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#float'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#float>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#double'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#double>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#boolean'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#boolean>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#string'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#string>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#token'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#token>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#language'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#language>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#Name'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#Name>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#NCName'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#NCName>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#anyURI'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#anyURI>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#date'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#date>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTime'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#dateTime>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#time'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#time>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`

Clause 271:

`S` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <https://example.org/family#Charles> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/family#Person>

Clause 696:

`P` = [father], `C` = <https://example.org/family#Person>, `G` = default\_graph, `X` = <https://example.org/family#Bob>, `Y` = <https://example.org/family#Charles>

- [father] <http://www.w3.org/2000/01/rdf-schema#range> <https://example.org/family#Person>
- <https://example.org/family#Bob> [father] <https://example.org/family#Charles>

### <https://example.org/family#Charlie> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/family#Person>

Clause 696:

`P` = [father], `C` = <https://example.org/family#Person>, `G` = default\_graph, `X` = <https://example.org/family#Bob>, `Y` = <https://example.org/family#Charlie>

- [father] <http://www.w3.org/2000/01/rdf-schema#range> <https://example.org/family#Person>
- <https://example.org/family#Bob> [father] <https://example.org/family#Charlie>

### [father] <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 701:

`P` = [father], `C` = <https://example.org/family#Person>, `G` = default\_graph, `D` = <http://www.w3.org/2000/01/rdf-schema#Resource>

- [father] <http://www.w3.org/2000/01/rdf-schema#domain> <https://example.org/family#Person>
- <https://example.org/family#Person> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

### <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 701:

`P` = <https://example.org/family#parent>, `C` = <https://example.org/family#Person>, `G` = default\_graph, `D` = <http://www.w3.org/2000/01/rdf-schema#Resource>

- <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#domain> <https://example.org/family#Person>
- <https://example.org/family#Person> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

### [father] <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 703:

`P` = [father], `C` = <https://example.org/family#Person>, `G` = default\_graph, `D` = <http://www.w3.org/2000/01/rdf-schema#Resource>

- [father] <http://www.w3.org/2000/01/rdf-schema#range> <https://example.org/family#Person>
- <https://example.org/family#Person> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

### <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 703:

`P` = <https://example.org/family#parent>, `C` = <https://example.org/family#Person>, `G` = default\_graph, `D` = <http://www.w3.org/2000/01/rdf-schema#Resource>

- <https://example.org/family#parent> <http://www.w3.org/2000/01/rdf-schema#range> <https://example.org/family#Person>
- <https://example.org/family#Person> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

### <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = <https://example.org/family#Person>, `P` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `O` = <https://example.org/family#Person>, `G` = default\_graph

- <https://example.org/family#Person> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <https://example.org/family#Person>

### [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = <https://example.org/family#parent>, `P` = [same as], `O` = <https://example.org/family#parent>, `G` = default\_graph

- <https://example.org/family#parent> [same as] <https://example.org/family#parent>

### <https://example.org/family#child> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = <https://example.org/family#Charles>, `P` = <https://example.org/family#child>, `O` = <https://example.org/family#Bob>, `G` = default\_graph

- <https://example.org/family#Charles> <https://example.org/family#child> <https://example.org/family#Bob>

### [grandparent] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = <https://example.org/family#Alice>, `P` = [grandparent], `O` = <https://example.org/family#Charles>, `G` = default\_graph

- <https://example.org/family#Alice> [grandparent] <https://example.org/family#Charles>

### <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/2002/07/owl#equivalentClass>, `O` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#Thing>

### <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 705:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

### <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <https://example.org/family#Alice>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- <https://example.org/family#Alice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

### <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <https://example.org/family#Person>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- <https://example.org/family#Person> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2000/01/rdf-schema#label>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2000/01/rdf-schema#label>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2000/01/rdf-schema#comment> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2000/01/rdf-schema#comment>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#comment> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2000/01/rdf-schema#seeAlso> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2000/01/rdf-schema#seeAlso>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#seeAlso> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2000/01/rdf-schema#isDefinedBy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2000/01/rdf-schema#isDefinedBy>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#isDefinedBy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#deprecated> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#deprecated>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#deprecated> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#versionInfo> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#versionInfo>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#versionInfo> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#priorVersion> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#priorVersion>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#priorVersion> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#backwardCompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#backwardCompatibleWith>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#backwardCompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#incompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#incompatibleWith>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#incompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#Nothing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#integer>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#integer>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#long>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#int>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#short>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#byte>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#decimal>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#float>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#double>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#boolean>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#string>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#token>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#language>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#Name>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#NCName>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#anyURI>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#date>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#dateTime>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#time>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = [same as], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#equivalentClass>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 706:

`S` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`X` = <https://example.org/family#Person>, `C` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- <https://example.org/family#Person> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`X` = <http://www.w3.org/2000/01/rdf-schema#label>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`X` = <http://www.w3.org/2002/07/owl#Thing>, `C` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`X` = <http://www.w3.org/2001/XMLSchema#integer>, `C` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 708:

`X` = <http://www.w3.org/2002/07/owl#Thing>, `C` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#Thing>

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 708:

`X` = <http://www.w3.org/2002/07/owl#Nothing>, `C` = <http://www.w3.org/2002/07/owl#Nothing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#Nothing>

### <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subClassOf>

Clause 715:

`P` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### [same as] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [same as]

Clause 715:

`P` = [same as], `G` = default\_graph

- [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <https://example.org/family#child> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <https://example.org/family#child>

Clause 715:

`P` = <https://example.org/family#child>, `G` = default\_graph

- <https://example.org/family#child> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### [grandparent] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [grandparent]

Clause 715:

`P` = [grandparent], `G` = default\_graph

- [grandparent] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#equivalentClass>

Clause 715:

`P` = <http://www.w3.org/2002/07/owl#equivalentClass>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#equivalentProperty>

Clause 715:

`P` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 716:

`C` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 716:

`C` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 716:

`C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 716:

`C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#Class>

Clause 716:

`C` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 716:

`C` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 716:

`C` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 716:

`C` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 716:

`C` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 716:

`C` = <http://www.w3.org/2002/07/owl#Nothing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#integer>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#long>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#int>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#short>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#decimal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#float>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#double>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#boolean>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#string>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#token>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#language>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#Name>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#NCName>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#anyURI>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#date>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#dateTime>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#time>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 718:

`D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 719:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#Resource> [same as] <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#Class> [same as] <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#subClassOf> [same as] <http://www.w3.org/2000/01/rdf-schema#subClassOf>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`

### [same as] [same as] [same as]

Clause 719:

`X` = [same as], `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#label> [same as] <http://www.w3.org/2000/01/rdf-schema#label>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#label>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#AnnotationProperty> [same as] <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#comment> [same as] <http://www.w3.org/2000/01/rdf-schema#comment>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#comment>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#comment'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#seeAlso> [same as] <http://www.w3.org/2000/01/rdf-schema#seeAlso>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#seeAlso>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#isDefinedBy> [same as] <http://www.w3.org/2000/01/rdf-schema#isDefinedBy>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#isDefinedBy>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#deprecated> [same as] <http://www.w3.org/2002/07/owl#deprecated>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#deprecated>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#deprecated'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#versionInfo> [same as] <http://www.w3.org/2002/07/owl#versionInfo>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#versionInfo>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#versionInfo'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#priorVersion> [same as] <http://www.w3.org/2002/07/owl#priorVersion>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#priorVersion>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#priorVersion'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#backwardCompatibleWith> [same as] <http://www.w3.org/2002/07/owl#backwardCompatibleWith>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#backwardCompatibleWith>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#incompatibleWith> [same as] <http://www.w3.org/2002/07/owl#incompatibleWith>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#incompatibleWith>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#incompatibleWith'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#Thing> [same as] <http://www.w3.org/2002/07/owl#Thing>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#Class> [same as] <http://www.w3.org/2002/07/owl#Class>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#Nothing> [same as] <http://www.w3.org/2002/07/owl#Nothing>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#Nothing>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#equivalentClass> [same as] <http://www.w3.org/2002/07/owl#equivalentClass>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#equivalentClass>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentClass'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#equivalentProperty> [same as] <http://www.w3.org/2002/07/owl#equivalentProperty>

Clause 719:

`X` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#integer> [same as] <http://www.w3.org/2001/XMLSchema#integer>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#integer>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#Datatype> [same as] <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#long> [same as] <http://www.w3.org/2001/XMLSchema#long>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#long>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#int> [same as] <http://www.w3.org/2001/XMLSchema#int>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#int>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#short> [same as] <http://www.w3.org/2001/XMLSchema#short>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#short>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#byte> [same as] <http://www.w3.org/2001/XMLSchema#byte>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> [same as] <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#positiveInteger> [same as] <http://www.w3.org/2001/XMLSchema#positiveInteger>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> [same as] <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#negativeInteger> [same as] <http://www.w3.org/2001/XMLSchema#negativeInteger>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#unsignedLong> [same as] <http://www.w3.org/2001/XMLSchema#unsignedLong>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#unsignedInt> [same as] <http://www.w3.org/2001/XMLSchema#unsignedInt>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#unsignedShort> [same as] <http://www.w3.org/2001/XMLSchema#unsignedShort>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#unsignedByte> [same as] <http://www.w3.org/2001/XMLSchema#unsignedByte>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#decimal> [same as] <http://www.w3.org/2001/XMLSchema#decimal>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#decimal>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#float> [same as] <http://www.w3.org/2001/XMLSchema#float>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#float>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#float'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#double> [same as] <http://www.w3.org/2001/XMLSchema#double>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#double>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#double'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#boolean> [same as] <http://www.w3.org/2001/XMLSchema#boolean>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#boolean>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#boolean'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#string> [same as] <http://www.w3.org/2001/XMLSchema#string>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#string>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#string'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#normalizedString> [same as] <http://www.w3.org/2001/XMLSchema#normalizedString>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#token> [same as] <http://www.w3.org/2001/XMLSchema#token>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#token>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#token'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#language> [same as] <http://www.w3.org/2001/XMLSchema#language>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#language>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#language'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#Name> [same as] <http://www.w3.org/2001/XMLSchema#Name>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#Name>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#Name'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#NCName> [same as] <http://www.w3.org/2001/XMLSchema#NCName>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#NCName>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#NCName'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> [same as] <http://www.w3.org/2001/XMLSchema#NMTOKEN>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#anyURI> [same as] <http://www.w3.org/2001/XMLSchema#anyURI>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#anyURI>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#anyURI'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#date> [same as] <http://www.w3.org/2001/XMLSchema#date>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#date>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#date'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#dateTime> [same as] <http://www.w3.org/2001/XMLSchema#dateTime>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#dateTime>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTime'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> [same as] <http://www.w3.org/2001/XMLSchema#dateTimeStamp>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#time> [same as] <http://www.w3.org/2001/XMLSchema#time>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#time>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#time'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#hexBinary> [same as] <http://www.w3.org/2001/XMLSchema#hexBinary>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#base64Binary> [same as] <http://www.w3.org/2001/XMLSchema#base64Binary>

Clause 719:

`X` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>

Clause 719:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>

Clause 719:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 719:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> [same as] <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>

Clause 719:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#Literal> [same as] <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 719:

`X` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`

### <https://example.org/family#Charlie> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Charlie>

Clause 722:

`X` = <https://example.org/family#Charles>, `Y` = <https://example.org/family#Charlie>, `G` = default\_graph, `P` = <http://www.w3.org/2002/07/owl#differentFrom>, `Z` = <https://example.org/family#Charlie>

- <https://example.org/family#Charles> [same as] <https://example.org/family#Charlie>
- <https://example.org/family#Charles> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Charlie>

### <https://example.org/family#Charles> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Charles>

Clause 722:

`X` = <https://example.org/family#Charlie>, `Y` = <https://example.org/family#Charles>, `G` = default\_graph, `P` = <http://www.w3.org/2002/07/owl#differentFrom>, `Z` = <https://example.org/family#Charles>

- <https://example.org/family#Charlie> [same as] <https://example.org/family#Charles>
- <https://example.org/family#Charlie> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Charles>

### false

Clause 725:

`X` = <https://example.org/family#Bob>, `Y` = <https://example.org/family#Bob>, `G` = default\_graph

- <https://example.org/family#Bob> [same as] <https://example.org/family#Bob>
- <https://example.org/family#Bob> <http://www.w3.org/2002/07/owl#differentFrom> <https://example.org/family#Bob>

## Calls

### md:resource(<https://example.org/family#Bob>)

Yes.

### md:value(<https://example.org/family#Charles>, ?A)

- md:value(<https://example.org/family#Charles>, <https://example.org/family#Charles>)

### md:made(<https://example.org/family#Charles>, ?B)

- md:made(<https://example.org/family#Charles>, <https://example.org/family#Charles>)

### md:value(<https://example.org/family#Charlie>, ?C)

- md:value(<https://example.org/family#Charlie>, <https://example.org/family#Charlie>)

### md:made(<https://example.org/family#Charlie>, ?D)

- md:made(<https://example.org/family#Charlie>, <https://example.org/family#Charlie>)

### md:resource(<https://example.org/family#Alice>)

Yes.

### md:resource(<https://example.org/family#parent>)

Yes.

### md:value(<https://example.org/family#parent>, ?E)

- md:value(<https://example.org/family#parent>, <https://example.org/family#parent>)

### md:made(<https://example.org/family#parent>, ?F)

- md:made(<https://example.org/family#parent>, <https://example.org/family#parent>)

### md:resource(<http://www.w3.org/2002/07/owl#inverseOf>)

Yes.

### md:value(<http://www.w3.org/2002/07/owl#inverseOf>, ?G)

- md:value(<http://www.w3.org/2002/07/owl#inverseOf>, <http://www.w3.org/2002/07/owl#inverseOf>)

### md:made(<http://www.w3.org/2002/07/owl#inverseOf>, ?H)

- md:made(<http://www.w3.org/2002/07/owl#inverseOf>, <http://www.w3.org/2002/07/owl#inverseOf>)

### md:resource(<https://example.org/family#child>)

Yes.

### md:value(<https://example.org/family#child>, ?I)

- md:value(<https://example.org/family#child>, <https://example.org/family#child>)

### md:made(<https://example.org/family#child>, ?J)

- md:made(<https://example.org/family#child>, <https://example.org/family#child>)

### md:resource(<http://www.w3.org/2000/01/rdf-schema#domain>)

Yes.

### md:value(<http://www.w3.org/2000/01/rdf-schema#domain>, ?K)

- md:value(<http://www.w3.org/2000/01/rdf-schema#domain>, <http://www.w3.org/2000/01/rdf-schema#domain>)

### md:made(<http://www.w3.org/2000/01/rdf-schema#domain>, ?L)

- md:made(<http://www.w3.org/2000/01/rdf-schema#domain>, <http://www.w3.org/2000/01/rdf-schema#domain>)

### md:resource(<https://example.org/family#Person>)

Yes.

### md:value(<https://example.org/family#Person>, ?M)

- md:value(<https://example.org/family#Person>, <https://example.org/family#Person>)

### md:made(<https://example.org/family#Person>, ?N)

- md:made(<https://example.org/family#Person>, <https://example.org/family#Person>)

### md:resource(<http://www.w3.org/2000/01/rdf-schema#range>)

Yes.

### md:value(<http://www.w3.org/2000/01/rdf-schema#range>, ?O)

- md:value(<http://www.w3.org/2000/01/rdf-schema#range>, <http://www.w3.org/2000/01/rdf-schema#range>)

### md:made(<http://www.w3.org/2000/01/rdf-schema#range>, ?P)

- md:made(<http://www.w3.org/2000/01/rdf-schema#range>, <http://www.w3.org/2000/01/rdf-schema#range>)

### md:resource(`bnode('family-owl2rl-md.ttl', 'list1')`)

Yes.

### md:value(`bnode('family-owl2rl-md.ttl', 'list1')`, ?Q)

- md:value(`bnode('family-owl2rl-md.ttl', 'list1')`, `bnode('family-owl2rl-md.ttl', 'list1')`)

### md:made(`bnode('family-owl2rl-md.ttl', 'list1')`, ?R)

- md:made(`bnode('family-owl2rl-md.ttl', 'list1')`, `bnode('family-owl2rl-md.ttl', 'list1')`)

### md:resource(<http://www.w3.org/1999/02/22-rdf-syntax-ns#first>)

Yes.

### md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, ?S)

- md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>)

### md:made(<http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, ?T)

- md:made(<http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>)

### md:resource(<http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>)

Yes.

### md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, ?U)

- md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>)

### md:made(<http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, ?V)

- md:made(<http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>)

### md:resource(`bnode('family-owl2rl-md.ttl', 'list2')`)

Yes.

### md:value(`bnode('family-owl2rl-md.ttl', 'list2')`, ?W)

- md:value(`bnode('family-owl2rl-md.ttl', 'list2')`, `bnode('family-owl2rl-md.ttl', 'list2')`)

### md:made(`bnode('family-owl2rl-md.ttl', 'list2')`, ?X)

- md:made(`bnode('family-owl2rl-md.ttl', 'list2')`, `bnode('family-owl2rl-md.ttl', 'list2')`)

### md:resource(<http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>)

Yes.

### md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, ?Y)

- md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>)

### md:made(<http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, ?Z)

- md:made(<http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>)

### md:resource([grandparent])

Yes.

### md:value([grandparent], ?A1)

- md:value([grandparent], [grandparent])

### md:made([grandparent], ?B1)

- md:made([grandparent], [grandparent])

### md:resource(<http://www.w3.org/2002/07/owl#propertyChainAxiom>)

Yes.

### md:value(<http://www.w3.org/2002/07/owl#propertyChainAxiom>, ?C1)

- md:value(<http://www.w3.org/2002/07/owl#propertyChainAxiom>, <http://www.w3.org/2002/07/owl#propertyChainAxiom>)

### md:made(<http://www.w3.org/2002/07/owl#propertyChainAxiom>, ?D1)

- md:made(<http://www.w3.org/2002/07/owl#propertyChainAxiom>, <http://www.w3.org/2002/07/owl#propertyChainAxiom>)

### md:resource([father])

Yes.

### md:value([father], ?E1)

- md:value([father], [father])

### md:made([father], ?F1)

- md:made([father], [father])

### md:resource(<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>)

Yes.

### md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, ?G1)

- md:value(<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>)

### md:made(<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, ?H1)

- md:made(<http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>)

### md:resource(<http://www.w3.org/2002/07/owl#FunctionalProperty>)

Yes.

### md:value(<http://www.w3.org/2002/07/owl#FunctionalProperty>, ?I1)

- md:value(<http://www.w3.org/2002/07/owl#FunctionalProperty>, <http://www.w3.org/2002/07/owl#FunctionalProperty>)

### md:made(<http://www.w3.org/2002/07/owl#FunctionalProperty>, ?J1)

- md:made(<http://www.w3.org/2002/07/owl#FunctionalProperty>, <http://www.w3.org/2002/07/owl#FunctionalProperty>)

### md:resource(<http://www.w3.org/2000/01/rdf-schema#subPropertyOf>)

Yes.

### md:value(<http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, ?K1)

- md:value(<http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>)

### md:made(<http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, ?L1)

- md:made(<http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>)

### md:value(<https://example.org/family#Alice>, ?M1)

- md:value(<https://example.org/family#Alice>, <https://example.org/family#Alice>)

### md:made(<https://example.org/family#Alice>, ?N1)

- md:made(<https://example.org/family#Alice>, <https://example.org/family#Alice>)

### md:value(<https://example.org/family#Bob>, ?O1)

- md:value(<https://example.org/family#Bob>, <https://example.org/family#Bob>)

### md:made(<https://example.org/family#Bob>, ?P1)

- md:made(<https://example.org/family#Bob>, <https://example.org/family#Bob>)

### md:resource(<https://example.org/family#Charles>)

Yes.

### md:resource(<https://example.org/family#Charlie>)

Yes.

### md:resource(<http://www.w3.org/2002/07/owl#differentFrom>)

Yes.

### md:value(<http://www.w3.org/2002/07/owl#differentFrom>, ?Q1)

- md:value(<http://www.w3.org/2002/07/owl#differentFrom>, <http://www.w3.org/2002/07/owl#differentFrom>)

### md:made(<http://www.w3.org/2002/07/owl#differentFrom>, ?R1)

- md:made(<http://www.w3.org/2002/07/owl#differentFrom>, <http://www.w3.org/2002/07/owl#differentFrom>)

[grandparent]: https://example.org/family#grandparent
[father]: https://example.org/family#father
[same as]: http://www.w3.org/2002/07/owl#sameAs
