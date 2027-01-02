# Proof in Logic Markdown

## Answers

The facts and rules contradict each other, so no question has an answer.

- count(<https://example.org/catalog#left>, 1)
- count(<https://example.org/catalog#right>, 1)
- size(<https://example.org/catalog#broken>, 129)
- `ent_graph('default_graph')`
- `ent_node(iri('https://example.org/catalog#left'), 'default_graph')`
- `ent_node(iri('https://example.org/catalog#count'), 'default_graph')`
- `ent_node(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `ent_node(iri('https://example.org/catalog#right'), 'default_graph')`
- `ent_node(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `ent_node(iri('https://example.org/catalog#byteCount'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`
- `ent_node(iri('https://example.org/catalog#broken'), 'default_graph')`
- `ent_node(129, 'default_graph')`
- `ent_node(iri('https://example.org/catalog#items'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#AllDifferent'), 'default_graph')`
- `ent_node(bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`
- `ent_node(bnode('datatypes-owl2rl-md.ttl', 'list2'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2002/07/owl#distinctMembers'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#count'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#byteCount'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#distinctMembers'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#byte'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#count'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#byteCount'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#distinctMembers'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#left'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#right'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#broken'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#items'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AllDifferent'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(bnode('datatypes-owl2rl-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(bnode('datatypes-owl2rl-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#byte'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AllDifferent'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#count'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('https://example.org/catalog#count'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#byteCount'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('https://example.org/catalog#byteCount'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#distinctMembers'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#distinctMembers'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#byte'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#byte'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AllDifferent'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#AllDifferent'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AllDifferent'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#left'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/catalog#left'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#count'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/catalog#count'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2002/07/owl#sameAs'), literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rdf(iri('https://example.org/catalog#right'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/catalog#right'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2002/07/owl#sameAs'), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rdf(iri('https://example.org/catalog#byteCount'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/catalog#byteCount'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#byte'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#broken'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/catalog#broken'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/2002/07/owl#sameAs'), 129, 'default_graph')`
- `rdf(iri('https://example.org/catalog#items'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/catalog#items'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AllDifferent'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#AllDifferent'), 'default_graph')`
- `rdf(bnode('datatypes-owl2rl-md.ttl', 'list1'), iri('http://www.w3.org/2002/07/owl#sameAs'), bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`
- `rdf(bnode('datatypes-owl2rl-md.ttl', 'list2'), iri('http://www.w3.org/2002/07/owl#sameAs'), bnode('datatypes-owl2rl-md.ttl', 'list2'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#distinctMembers'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#distinctMembers'), 'default_graph')`
- `ent_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `ent_list(bnode('datatypes-owl2rl-md.ttl', 'list2'), 'default_graph')`
- `ent_member(bnode('datatypes-owl2rl-md.ttl', 'list2'), iri('https://example.org/catalog#right'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#label'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#comment'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#deprecated'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#versionInfo'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#priorVersion'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#incompatibleWith'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#left'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#count'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#right'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#byteCount'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#broken'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 129, 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#items'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#AllDifferent'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), bnode('datatypes-owl2rl-md.ttl', 'list2'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#distinctMembers'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#byte'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AllDifferent'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2002/07/owl#AllDifferent'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#count'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('https://example.org/catalog#count'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#byteCount'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('https://example.org/catalog#byteCount'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#distinctMembers'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2002/07/owl#distinctMembers'), 'default_graph')`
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
- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `ent_literal(129, 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`
- `ent_keyed(ent_number(decimal(1, 0)), literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `ent_keyed(ent_number(decimal(1, 0)), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `ent_keyed(ent_number(decimal(129, 0)), 129, 'default_graph')`
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2002/07/owl#sameAs'), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2002/07/owl#sameAs'), literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `ent_stated(ent_number(decimal(1, 0)), 'default_graph')`
- `ent_stated(ent_number(decimal(129, 0)), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- question 2(<https://example.org/catalog#broken>, 129)
- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`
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
- `ent_node(iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#byteCount'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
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
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Class'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Class'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#integer'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#long'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#int'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#short'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#decimal'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`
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
- `rdf(iri('http://www.w3.org/2001/XMLSchema#integer'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#integer'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#long'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#long'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#int'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#int'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#short'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#short'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#decimal'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#decimal'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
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
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`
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
- `rdf(iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#left'), iri('https://example.org/catalog#count'), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rdf(iri('https://example.org/catalog#right'), iri('https://example.org/catalog#count'), literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `ent_list(bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`
- `ent_member(bnode('datatypes-owl2rl-md.ttl', 'list1'), iri('https://example.org/catalog#left'), 'default_graph')`
- `ent_member(bnode('datatypes-owl2rl-md.ttl', 'list1'), iri('https://example.org/catalog#right'), 'default_graph')`
- `ent_pair(bnode('datatypes-owl2rl-md.ttl', 'list1'), iri('https://example.org/catalog#left'), iri('https://example.org/catalog#right'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#comment'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#deprecated'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#versionInfo'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#priorVersion'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#incompatibleWith'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#float'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#double'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#boolean'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#string'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#normalizedString'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#token'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#language'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#Name'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#NCName'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#anyURI'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#date'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#dateTime'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#time'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#hexBinary'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#base64Binary'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Class'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#Class'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#integer'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#long'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#int'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#short'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#decimal'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#left'), iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('https://example.org/catalog#right'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#right'), iri('http://www.w3.org/2002/07/owl#differentFrom'), iri('https://example.org/catalog#left'), 'default_graph')`
- different(<https://example.org/catalog#left>, <https://example.org/catalog#right>)
- different(<https://example.org/catalog#right>, <https://example.org/catalog#left>)
- `rdf(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(129, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('https://example.org/catalog#byteCount'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#float'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#double'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#boolean'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#string'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#token'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#language'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#Name'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NCName'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#anyURI'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#date'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTime'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#time'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#float'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#float'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#float'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#double'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#double'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#double'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#boolean'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#boolean'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#boolean'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#string'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#string'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#string'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#normalizedString'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#token'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#token'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#token'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#language'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#language'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#language'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#Name'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#Name'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#Name'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NCName'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#NCName'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NCName'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#anyURI'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#anyURI'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#anyURI'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#date'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#date'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#date'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTime'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#dateTime'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTime'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#time'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#time'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#time'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#hexBinary'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2001/XMLSchema#base64Binary'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#float'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#float'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#double'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#double'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#boolean'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#boolean'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#string'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#string'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#normalizedString'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#token'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#token'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#language'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#language'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#Name'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#Name'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NCName'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#NCName'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#anyURI'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#anyURI'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#date'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#date'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTime'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#dateTime'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#time'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#time'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#hexBinary'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/2001/XMLSchema#base64Binary'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), 'default_graph')`
- equal(<https://example.org/catalog#left>, <https://example.org/catalog#right>)
- equal(<https://example.org/catalog#right>, <https://example.org/catalog#left>)
- question 1(<https://example.org/catalog#left>, <https://example.org/catalog#right>)
- question 1(<https://example.org/catalog#right>, <https://example.org/catalog#left>)
- check 1 holds(<https://example.org/catalog#left>, <https://example.org/catalog#right>)
- check 1 holds(<https://example.org/catalog#right>, <https://example.org/catalog#left>)
- false

## Steps

### `ent_stated(ent_number(decimal(1, 0)), 'default_graph')`

Clause 825:

`_0` = <https://example.org/catalog#left>, `_1` = [count], `T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `K` = `ent_number(decimal(1, 0))`

- `ent_base(iri('https://example.org/catalog#left'), iri('https://example.org/catalog#count'), literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `ent_value(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), ent_number(decimal(1, 0)))`

### `ent_stated(ent_number(decimal(129, 0)), 'default_graph')`

Clause 825:

`_0` = <https://example.org/catalog#broken>, `_1` = [byte count], `T` = 129, `G` = default\_graph, `K` = `ent_number(decimal(129, 0))`

- `ent_base(iri('https://example.org/catalog#broken'), iri('https://example.org/catalog#byteCount'), 129, 'default_graph')`
- `ent_value(129, ent_number(decimal(129, 0)))`

### count(<https://example.org/catalog#left>, 1)

Clause 234, line 10:

`S` = <https://example.org/catalog#left>, `O` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `V` = 1

- <https://example.org/catalog#left> [count] `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`
- md:resource(<https://example.org/catalog#left>)
- md:value(`literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, 1)

### <https://example.org/catalog#left> [count] `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

Clause 240.

### count(<https://example.org/catalog#right>, 1)

Clause 234, line 10:

`S` = <https://example.org/catalog#right>, `O` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `V` = 1

- <https://example.org/catalog#right> [count] `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`
- md:resource(<https://example.org/catalog#right>)
- md:value(`literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, 1)

### <https://example.org/catalog#right> [count] `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

Clause 241.

### size(<https://example.org/catalog#broken>, 129)

Clause 236, line 11:

`S` = <https://example.org/catalog#broken>, `O` = 129, `G` = default\_graph, `V` = 129

- <https://example.org/catalog#broken> [byte count] 129
- md:resource(<https://example.org/catalog#broken>)
- md:value(129, 129)

### <https://example.org/catalog#broken> [byte count] 129

Clause 243.

### `ent_graph('default_graph')`

Clause 264:

`S` = <https://example.org/catalog#left>, `P` = [count], `O` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph

- <https://example.org/catalog#left> [count] `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

### `ent_node(iri('https://example.org/catalog#left'), 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#left>, `P` = [count], `O` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph

- <https://example.org/catalog#left> [count] `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

### `ent_node(iri('https://example.org/catalog#count'), 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#left>, `P` = [count], `O` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph

- <https://example.org/catalog#left> [count] `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

### `ent_node(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#left>, `P` = [count], `O` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph

- <https://example.org/catalog#left> [count] `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

### `ent_node(iri('https://example.org/catalog#right'), 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#right>, `P` = [count], `O` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph

- <https://example.org/catalog#right> [count] `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

### `ent_node(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#right>, `P` = [count], `O` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph

- <https://example.org/catalog#right> [count] `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

### `ent_node(iri('https://example.org/catalog#byteCount'), 'default_graph')`

Clause 265:

`S` = [byte count], `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- [byte count] <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2001/XMLSchema#byte>

### [byte count] <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2001/XMLSchema#byte>

Clause 242.

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`

Clause 265:

`S` = [byte count], `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- [byte count] <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2001/XMLSchema#byte>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`

Clause 265:

`S` = [byte count], `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- [byte count] <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2001/XMLSchema#byte>

### `ent_node(iri('https://example.org/catalog#broken'), 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#broken>, `P` = [byte count], `O` = 129, `G` = default\_graph

- <https://example.org/catalog#broken> [byte count] 129

### `ent_node(129, 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#broken>, `P` = [byte count], `O` = 129, `G` = default\_graph

- <https://example.org/catalog#broken> [byte count] 129

### `ent_node(iri('https://example.org/catalog#items'), 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#items>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AllDifferent>, `G` = default\_graph

- <https://example.org/catalog#items> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AllDifferent>

### <https://example.org/catalog#items> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AllDifferent>

Clause 244.

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#items>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AllDifferent>, `G` = default\_graph

- <https://example.org/catalog#items> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AllDifferent>

### `ent_node(iri('http://www.w3.org/2002/07/owl#AllDifferent'), 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#items>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AllDifferent>, `G` = default\_graph

- <https://example.org/catalog#items> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AllDifferent>

### `ent_node(bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`

Clause 265:

`S` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `O` = <https://example.org/catalog#left>, `G` = default\_graph

- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/catalog#left>

### `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/catalog#left>

Clause 245.

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`

Clause 265:

`S` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `O` = <https://example.org/catalog#left>, `G` = default\_graph

- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/catalog#left>

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`

Clause 265:

`S` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('datatypes-owl2rl-md.ttl', 'list2')`

### `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('datatypes-owl2rl-md.ttl', 'list2')`

Clause 246.

### `ent_node(bnode('datatypes-owl2rl-md.ttl', 'list2'), 'default_graph')`

Clause 265:

`S` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('datatypes-owl2rl-md.ttl', 'list2')`

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

Clause 265:

`S` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, `G` = default\_graph

- `bnode('datatypes-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

### `bnode('datatypes-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

Clause 248.

### `ent_node(iri('http://www.w3.org/2002/07/owl#distinctMembers'), 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#items>, `P` = <http://www.w3.org/2002/07/owl#distinctMembers>, `O` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `G` = default\_graph

- <https://example.org/catalog#items> <http://www.w3.org/2002/07/owl#distinctMembers> `bnode('datatypes-owl2rl-md.ttl', 'list1')`

### <https://example.org/catalog#items> <http://www.w3.org/2002/07/owl#distinctMembers> `bnode('datatypes-owl2rl-md.ttl', 'list1')`

Clause 249.

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#byte>

Clause 690:

`P` = [byte count], `C` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph, `X` = <https://example.org/catalog#broken>, `Y` = 129

- [byte count] <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2001/XMLSchema#byte>
- <https://example.org/catalog#broken> [byte count] 129

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = 129, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#byte>

### [count] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = <https://example.org/catalog#left>, `P` = [count], `O` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph

- <https://example.org/catalog#left> [count] `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

### <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = [byte count], `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- [byte count] <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2001/XMLSchema#byte>

### [byte count] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = <https://example.org/catalog#broken>, `P` = [byte count], `O` = 129, `G` = default\_graph

- <https://example.org/catalog#broken> [byte count] 129

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `O` = <https://example.org/catalog#left>, `G` = default\_graph

- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/catalog#left>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('datatypes-owl2rl-md.ttl', 'list2')`

### <http://www.w3.org/2002/07/owl#distinctMembers> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = <https://example.org/catalog#items>, `P` = <http://www.w3.org/2002/07/owl#distinctMembers>, `O` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `G` = default\_graph

- <https://example.org/catalog#items> <http://www.w3.org/2002/07/owl#distinctMembers> `bnode('datatypes-owl2rl-md.ttl', 'list1')`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = 129, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#byte>

### <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = 129, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#byte>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### [count] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = [count], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- [count] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2000/01/rdf-schema#range>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### [byte count] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = [byte count], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- [byte count] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#distinctMembers> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#distinctMembers>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#distinctMembers> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <https://example.org/catalog#left> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <https://example.org/catalog#left>, `P` = [count], `O` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph

- <https://example.org/catalog#left> [count] `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <https://example.org/catalog#left>, `P` = [count], `O` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph

- <https://example.org/catalog#left> [count] `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

### <https://example.org/catalog#right> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <https://example.org/catalog#right>, `P` = [count], `O` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph

- <https://example.org/catalog#right> [count] `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <https://example.org/catalog#right>, `P` = [count], `O` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph

- <https://example.org/catalog#right> [count] `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

### <https://example.org/catalog#broken> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <https://example.org/catalog#broken>, `P` = [byte count], `O` = 129, `G` = default\_graph

- <https://example.org/catalog#broken> [byte count] 129

### <https://example.org/catalog#items> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <https://example.org/catalog#items>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AllDifferent>, `G` = default\_graph

- <https://example.org/catalog#items> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AllDifferent>

### <http://www.w3.org/2002/07/owl#AllDifferent> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <https://example.org/catalog#items>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AllDifferent>, `G` = default\_graph

- <https://example.org/catalog#items> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AllDifferent>

### `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `O` = <https://example.org/catalog#left>, `G` = default\_graph

- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/catalog#left>

### `bnode('datatypes-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('datatypes-owl2rl-md.ttl', 'list2')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, `G` = default\_graph

- `bnode('datatypes-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

### <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = 129, `C` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#byte>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = 129, `C` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

### <http://www.w3.org/2002/07/owl#AllDifferent> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = <https://example.org/catalog#items>, `C` = <http://www.w3.org/2002/07/owl#AllDifferent>, `G` = default\_graph

- <https://example.org/catalog#items> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AllDifferent>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

Clause 709:

`P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### [count] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [count]

Clause 709:

`P` = [count], `G` = default\_graph

- [count] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#range>

Clause 709:

`P` = <http://www.w3.org/2000/01/rdf-schema#range>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### [byte count] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [byte count]

Clause 709:

`P` = [byte count], `G` = default\_graph

- [byte count] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>

Clause 709:

`P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>

Clause 709:

`P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#distinctMembers> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#distinctMembers>

Clause 709:

`P` = <http://www.w3.org/2002/07/owl#distinctMembers>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#distinctMembers> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#byte>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 710:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### `rdf(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`

Clause 710:

`C` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#AllDifferent> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#AllDifferent>

Clause 710:

`C` = <http://www.w3.org/2002/07/owl#AllDifferent>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#AllDifferent> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#AllDifferent> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2002/07/owl#AllDifferent>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#AllDifferent> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <https://example.org/catalog#left> <http://www.w3.org/2002/07/owl#sameAs> <https://example.org/catalog#left>

Clause 713:

`X` = <https://example.org/catalog#left>, `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#left'), 'default_graph')`

### [count] <http://www.w3.org/2002/07/owl#sameAs> [count]

Clause 713:

`X` = [count], `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#count'), 'default_graph')`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/2002/07/owl#sameAs> `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

Clause 713:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph

- `ent_node(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`

### <https://example.org/catalog#right> <http://www.w3.org/2002/07/owl#sameAs> <https://example.org/catalog#right>

Clause 713:

`X` = <https://example.org/catalog#right>, `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#right'), 'default_graph')`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/2002/07/owl#sameAs> `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

Clause 713:

`X` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph

- `ent_node(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`

### [byte count] <http://www.w3.org/2002/07/owl#sameAs> [byte count]

Clause 713:

`X` = [byte count], `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#byteCount'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#range>

Clause 713:

`X` = <http://www.w3.org/2000/01/rdf-schema#range>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#byte>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`

### <https://example.org/catalog#broken> <http://www.w3.org/2002/07/owl#sameAs> <https://example.org/catalog#broken>

Clause 713:

`X` = <https://example.org/catalog#broken>, `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#broken'), 'default_graph')`

### 129 <http://www.w3.org/2002/07/owl#sameAs> 129

Clause 713:

`X` = 129, `G` = default\_graph

- `ent_node(129, 'default_graph')`

### <https://example.org/catalog#items> <http://www.w3.org/2002/07/owl#sameAs> <https://example.org/catalog#items>

Clause 713:

`X` = <https://example.org/catalog#items>, `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#items'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

Clause 713:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#AllDifferent> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#AllDifferent>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#AllDifferent>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#AllDifferent'), 'default_graph')`

### `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/2002/07/owl#sameAs> `bnode('datatypes-owl2rl-md.ttl', 'list1')`

Clause 713:

`X` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `G` = default\_graph

- `ent_node(bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>

Clause 713:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>

Clause 713:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`

### `bnode('datatypes-owl2rl-md.ttl', 'list2')` <http://www.w3.org/2002/07/owl#sameAs> `bnode('datatypes-owl2rl-md.ttl', 'list2')`

Clause 713:

`X` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `ent_node(bnode('datatypes-owl2rl-md.ttl', 'list2'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

Clause 713:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#distinctMembers> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#distinctMembers>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#distinctMembers>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#distinctMembers'), 'default_graph')`

### `ent_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

Clause 720:

`G` = default\_graph

- `ent_graph('default_graph')`

### `ent_list(bnode('datatypes-owl2rl-md.ttl', 'list2'), 'default_graph')`

Clause 721:

`L` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `X` = <https://example.org/catalog#right>, `G` = default\_graph, `R` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

- `bnode('datatypes-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/catalog#right>
- `bnode('datatypes-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>
- `ent_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

### `bnode('datatypes-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/catalog#right>

Clause 247.

### `ent_member(bnode('datatypes-owl2rl-md.ttl', 'list2'), iri('https://example.org/catalog#right'), 'default_graph')`

Clause 722:

`L` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `G` = default\_graph, `X` = <https://example.org/catalog#right>

- `ent_list(bnode('datatypes-owl2rl-md.ttl', 'list2'), 'default_graph')`
- `bnode('datatypes-owl2rl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/catalog#right>

### <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 728:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#comment> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 729:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#seeAlso> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 730:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#isDefinedBy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 731:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#deprecated> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 732:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#versionInfo> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 733:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#priorVersion> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 734:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#backwardCompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 735:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#incompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 736:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 757:

`G` = default\_graph

- `ent_graph('default_graph')`

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 757:

`G` = default\_graph

- `ent_graph('default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#left'), 'default_graph')`

Clause 759:

`X` = <https://example.org/catalog#left>, `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#left'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#count'), 'default_graph')`

Clause 759:

`X` = [count], `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#count'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`

Clause 759:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph

- `ent_node(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#right'), 'default_graph')`

Clause 759:

`X` = <https://example.org/catalog#right>, `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#right'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`

Clause 759:

`X` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph

- `ent_node(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#byteCount'), 'default_graph')`

Clause 759:

`X` = [byte count], `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#byteCount'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2000/01/rdf-schema#range>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#range'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#byte'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#broken'), 'default_graph')`

Clause 759:

`X` = <https://example.org/catalog#broken>, `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#broken'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 129, 'default_graph')`

Clause 759:

`X` = 129, `G` = default\_graph

- `ent_node(129, 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('https://example.org/catalog#items'), 'default_graph')`

Clause 759:

`X` = <https://example.org/catalog#items>, `G` = default\_graph

- `ent_node(iri('https://example.org/catalog#items'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#AllDifferent'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#AllDifferent>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#AllDifferent'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`

Clause 759:

`X` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `G` = default\_graph

- `ent_node(bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), bnode('datatypes-owl2rl-md.ttl', 'list2'), 'default_graph')`

Clause 759:

`X` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `G` = default\_graph

- `ent_node(bnode('datatypes-owl2rl-md.ttl', 'list2'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#distinctMembers'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#distinctMembers>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#distinctMembers'), 'default_graph')`

### `rdf(iri('http://www.w3.org/2002/07/owl#Thing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`

Clause 783:

`C` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#Thing>

Clause 783:

`C` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#Thing>

Clause 783:

`C` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### `rdf(iri('http://www.w3.org/2002/07/owl#Nothing'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`

Clause 783:

`C` = <http://www.w3.org/2002/07/owl#Nothing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#Nothing>

Clause 783:

`C` = <http://www.w3.org/2002/07/owl#Nothing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#byte>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#byte>, `D` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#byte>
- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#byte>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 785:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 785:

`C` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `D` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>
- <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

### <http://www.w3.org/2002/07/owl#AllDifferent> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#AllDifferent>

Clause 785:

`C` = <http://www.w3.org/2002/07/owl#AllDifferent>, `D` = <http://www.w3.org/2002/07/owl#AllDifferent>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#AllDifferent> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#AllDifferent>
- <http://www.w3.org/2002/07/owl#AllDifferent> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#AllDifferent>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

Clause 787:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

### [count] <http://www.w3.org/2002/07/owl#equivalentProperty> [count]

Clause 787:

`C` = [count], `D` = [count], `G` = default\_graph

- [count] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [count]
- [count] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [count]

### <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2000/01/rdf-schema#range>

Clause 787:

`C` = <http://www.w3.org/2000/01/rdf-schema#range>, `D` = <http://www.w3.org/2000/01/rdf-schema#range>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#range>
- <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#range>

### [byte count] <http://www.w3.org/2002/07/owl#equivalentProperty> [byte count]

Clause 787:

`C` = [byte count], `D` = [byte count], `G` = default\_graph

- [byte count] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [byte count]
- [byte count] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [byte count]

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>

Clause 787:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>

Clause 787:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>

### <http://www.w3.org/2002/07/owl#distinctMembers> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2002/07/owl#distinctMembers>

Clause 787:

`C` = <http://www.w3.org/2002/07/owl#distinctMembers>, `D` = <http://www.w3.org/2002/07/owl#distinctMembers>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#distinctMembers> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#distinctMembers>
- <http://www.w3.org/2002/07/owl#distinctMembers> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#distinctMembers>

### <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#integer>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#integer'))`

### <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#long>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#long'))`

### <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#int>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#int'))`

### <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#short>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#short'))`

### <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#byte>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#byte'))`

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`

### <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#positiveInteger>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'))`

### <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#negativeInteger>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'))`

### <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedLong>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`

### <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedInt>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`

### <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedShort>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`

### <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedByte>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`

### <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#decimal>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#decimal'))`

### <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#float>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#float'))`

### <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#double>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#double'))`

### <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#boolean>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#boolean'))`

### <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#string>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#string'))`

### <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#normalizedString>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#normalizedString'))`

### <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#token>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#token'))`

### <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#language>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#language'))`

### <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#Name>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#Name'))`

### <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#NCName>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#NCName'))`

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'))`

### <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#anyURI>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#anyURI'))`

### <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#date>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#date'))`

### <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#dateTime>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#dateTime'))`

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'))`

### <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#time>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#time'))`

### <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#hexBinary>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#hexBinary'))`

### <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#base64Binary>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#base64Binary'))`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'))`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'))`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'))`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 804:

`G` = default\_graph, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>

- `ent_graph('default_graph')`
- `rv_supported(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'))`

### <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 805:

`G` = default\_graph

- `ent_graph('default_graph')`

### `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`

Clause 806:

`_0` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `_1` = <http://www.w3.org/2002/07/owl#sameAs>, `T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/2002/07/owl#sameAs> `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`
- `rv_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')))`

### `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`

Clause 806:

`_0` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `_1` = <http://www.w3.org/2002/07/owl#sameAs>, `T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph

- `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/2002/07/owl#sameAs> `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`
- `rv_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')))`

### `ent_literal(129, 'default_graph')`

Clause 806:

`_0` = 129, `_1` = <http://www.w3.org/2002/07/owl#sameAs>, `T` = 129, `G` = default\_graph

- 129 <http://www.w3.org/2002/07/owl#sameAs> 129
- `rv_literal(129)`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#integer>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#integer>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#integer'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#long>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#long>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#long'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#long'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#int>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#int>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#int'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#int'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#short>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#short>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#short'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#short'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#byte>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#byte>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#byte'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#byte'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#positiveInteger>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#positiveInteger>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedLong>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedLong>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedInt>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedInt>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedShort>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedShort>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedByte>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedByte>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#decimal>

Clause 807:

`T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#decimal>

- `ent_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#decimal'))`
- `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#integer>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#integer>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#integer'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#long>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#long>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#long'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#long'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#int>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#int>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#int'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#int'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#short>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#short>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#short'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#short'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#byte>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#byte>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#byte'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#byte'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#positiveInteger>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#positiveInteger>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedLong>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedLong>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedInt>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedInt>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedShort>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedShort>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedByte>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedByte>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#decimal>

Clause 807:

`T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#decimal>

- `ent_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#decimal'))`
- `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#integer>

Clause 807:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#integer>

- `ent_literal(129, 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#integer'))`
- `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#long>

Clause 807:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#long>

- `ent_literal(129, 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#long'))`
- `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#long'))`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#int>

Clause 807:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#int>

- `ent_literal(129, 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#int'))`
- `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#int'))`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#short>

Clause 807:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#short>

- `ent_literal(129, 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#short'))`
- `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#short'))`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

Clause 807:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

- `ent_literal(129, 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`
- `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#positiveInteger>

Clause 807:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#positiveInteger>

- `ent_literal(129, 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`
- `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedLong>

Clause 807:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedLong>

- `ent_literal(129, 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`
- `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedInt>

Clause 807:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedInt>

- `ent_literal(129, 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`
- `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedShort>

Clause 807:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedShort>

- `ent_literal(129, 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`
- `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedByte>

Clause 807:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#unsignedByte>

- `ent_literal(129, 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`
- `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#decimal>

Clause 807:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#decimal>

- `ent_literal(129, 'default_graph')`
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#decimal'))`
- `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#decimal'))`

### `ent_keyed(ent_number(decimal(1, 0)), literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`

Clause 809:

`_0` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `_1` = <http://www.w3.org/2002/07/owl#sameAs>, `T` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `K` = `ent_number(decimal(1, 0))`

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/2002/07/owl#sameAs> `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`
- `ent_value(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), ent_number(decimal(1, 0)))`

### `ent_keyed(ent_number(decimal(1, 0)), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`

Clause 809:

`_0` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `_1` = <http://www.w3.org/2002/07/owl#sameAs>, `T` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `K` = `ent_number(decimal(1, 0))`

- `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/2002/07/owl#sameAs> `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`
- `ent_value(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), ent_number(decimal(1, 0)))`

### `ent_keyed(ent_number(decimal(129, 0)), 129, 'default_graph')`

Clause 809:

`_0` = 129, `_1` = <http://www.w3.org/2002/07/owl#sameAs>, `T` = 129, `G` = default\_graph, `K` = `ent_number(decimal(129, 0))`

- 129 <http://www.w3.org/2002/07/owl#sameAs> 129
- `ent_value(129, ent_number(decimal(129, 0)))`

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/2002/07/owl#sameAs> `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

Clause 810:

`K` = `ent_number(decimal(1, 0))`, `A` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `B` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

- `ent_keyed(ent_number(decimal(1, 0)), literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `ent_keyed(ent_number(decimal(1, 0)), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` \!= `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/2002/07/owl#sameAs> `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

Clause 810:

`K` = `ent_number(decimal(1, 0))`, `A` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `B` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

- `ent_keyed(ent_number(decimal(1, 0)), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `ent_keyed(ent_number(decimal(1, 0)), literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'default_graph')`
- `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` \!= `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

### [different from] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 826:

`G` = default\_graph, `K` = `ent_number(decimal(1, 0))`, `L` = `ent_number(decimal(129, 0))`

- `ent_graph('default_graph')`
- `and(ent_stated(ent_number(decimal(1, 0)), 'default_graph'), ent_stated(ent_number(decimal(129, 0)), 'default_graph'), ent_apart(ent_number(decimal(1, 0)), ent_number(decimal(129, 0))))`

### question 2(<https://example.org/catalog#broken>, 129)

Clause 4, line 25:

?item = <https://example.org/catalog#broken>, ?bytes = 129

- size(<https://example.org/catalog#broken>, 129)

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`

Clause 265:

`S` = 129, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#byte>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#byte>, `P` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `O` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#byte>

### `ent_node(iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`

Clause 265:

`S` = <https://example.org/catalog#left>, `P` = <http://www.w3.org/2002/07/owl#sameAs>, `O` = <https://example.org/catalog#left>, `G` = default\_graph

- <https://example.org/catalog#left> <http://www.w3.org/2002/07/owl#sameAs> <https://example.org/catalog#left>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2000/01/rdf-schema#label>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2000/01/rdf-schema#label>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#comment'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2000/01/rdf-schema#comment>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#comment> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2000/01/rdf-schema#seeAlso>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#seeAlso> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2000/01/rdf-schema#isDefinedBy>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#isDefinedBy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#deprecated'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2002/07/owl#deprecated>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#deprecated> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#versionInfo'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2002/07/owl#versionInfo>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#versionInfo> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#priorVersion'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2002/07/owl#priorVersion>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#priorVersion> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2002/07/owl#backwardCompatibleWith>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#backwardCompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#incompatibleWith'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2002/07/owl#incompatibleWith>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#incompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### `ent_node(iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### `ent_node(iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### `ent_node(iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2002/07/owl#Nothing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentClass'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/2002/07/owl#equivalentClass>, `O` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#Thing>

### `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#integer>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#integer>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#long>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#int>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#short>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#decimal>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#float'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#float>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#double'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#double>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#boolean'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#boolean>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#string'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#string>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#token'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#token>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#language'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#language>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#Name'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#Name>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#NCName'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#NCName>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#anyURI'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#anyURI>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#date'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#date>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTime'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#dateTime>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#time'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#time>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`

Clause 265:

`S` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### `ent_node(iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`

Clause 265:

`S` = [different from], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- [different from] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### [different from] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 691:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `D` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph, `X` = [different from]

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>
- [different from] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### [byte count] <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 697:

`P` = [byte count], `C` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph, `D` = <http://www.w3.org/2000/01/rdf-schema#Resource>

- [byte count] <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2001/XMLSchema#byte>
- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

### <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

### <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = <http://www.w3.org/2001/XMLSchema#byte>, `P` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `O` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#byte>

### <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = <https://example.org/catalog#left>, `P` = <http://www.w3.org/2002/07/owl#sameAs>, `O` = <https://example.org/catalog#left>, `G` = default\_graph

- <https://example.org/catalog#left> <http://www.w3.org/2002/07/owl#sameAs> <https://example.org/catalog#left>

### <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/2002/07/owl#equivalentClass>, `O` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#Thing>

### <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 699:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `P` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>

### <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = 129, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

### <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#byte>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2000/01/rdf-schema#label>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2000/01/rdf-schema#label>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2000/01/rdf-schema#comment> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2000/01/rdf-schema#comment>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#comment> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2000/01/rdf-schema#seeAlso> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2000/01/rdf-schema#seeAlso>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#seeAlso> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2000/01/rdf-schema#isDefinedBy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2000/01/rdf-schema#isDefinedBy>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#isDefinedBy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#deprecated> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#deprecated>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#deprecated> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#versionInfo> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#versionInfo>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#versionInfo> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#priorVersion> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#priorVersion>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#priorVersion> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#backwardCompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#backwardCompatibleWith>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#backwardCompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#incompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#incompatibleWith>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#incompatibleWith> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#Thing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#Nothing>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#integer>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#integer>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#long>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#int>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#short>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#decimal>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#float>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#double>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#boolean>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#string>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#token>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#language>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#Name>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#NCName>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#anyURI>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#date>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#dateTime>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#time>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#sameAs>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#equivalentClass>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 700:

`S` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = <http://www.w3.org/2001/XMLSchema#byte>, `C` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = <http://www.w3.org/2000/01/rdf-schema#label>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = <http://www.w3.org/2002/07/owl#Thing>, `C` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = <http://www.w3.org/2001/XMLSchema#integer>, `C` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2001/XMLSchema#integer>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#integer>

### <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2001/XMLSchema#long>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#long>

### <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2001/XMLSchema#int>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#int>

### <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2001/XMLSchema#short>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#short>

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

### <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#positiveInteger>

### <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedLong>

### <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedInt>

### <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedShort>

### <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#unsignedByte>

### <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2001/XMLSchema#decimal>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#decimal>

### <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 702:

`X` = <http://www.w3.org/2002/07/owl#Thing>, `C` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#Thing>

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 702:

`X` = <http://www.w3.org/2002/07/owl#Nothing>, `C` = <http://www.w3.org/2002/07/owl#Nothing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#Nothing>

### [different from] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [different from]

Clause 709:

`P` = [different from], `G` = default\_graph

- [different from] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>

Clause 709:

`P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subClassOf>

Clause 709:

`P` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#sameAs>

Clause 709:

`P` = <http://www.w3.org/2002/07/owl#sameAs>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#equivalentClass>

Clause 709:

`P` = <http://www.w3.org/2002/07/owl#equivalentClass>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#equivalentProperty>

Clause 709:

`P` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

### <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 710:

`C` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 710:

`C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#Class>

Clause 710:

`C` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 710:

`C` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#integer>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#integer>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#integer>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#long>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#long>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#long>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#int>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#int>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#int>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#short>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#short>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#short>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#positiveInteger>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedLong>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedInt>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedShort>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedByte>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#decimal>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#decimal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#decimal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2002/07/owl#Nothing>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#integer>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#long>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#int>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#short>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#decimal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#float>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#double>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#boolean>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#string>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#token>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#language>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#Name>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#NCName>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#anyURI>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#date>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#dateTime>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#time>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 712:

`D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>

Clause 713:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#Resource> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 713:

`X` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 713:

`X` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>

Clause 713:

`X` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#subClassOf>

Clause 713:

`X` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#sameAs>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#sameAs>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#label> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#label>

Clause 713:

`X` = <http://www.w3.org/2000/01/rdf-schema#label>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#comment> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#comment>

Clause 713:

`X` = <http://www.w3.org/2000/01/rdf-schema#comment>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#comment'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#seeAlso> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#seeAlso>

Clause 713:

`X` = <http://www.w3.org/2000/01/rdf-schema#seeAlso>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#isDefinedBy> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#isDefinedBy>

Clause 713:

`X` = <http://www.w3.org/2000/01/rdf-schema#isDefinedBy>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#deprecated> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#deprecated>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#deprecated>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#deprecated'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#versionInfo> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#versionInfo>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#versionInfo>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#versionInfo'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#priorVersion> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#priorVersion>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#priorVersion>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#priorVersion'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#backwardCompatibleWith> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#backwardCompatibleWith>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#backwardCompatibleWith>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#incompatibleWith> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#incompatibleWith>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#incompatibleWith>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#incompatibleWith'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#Thing> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#Thing>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#Class>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#Nothing> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#Nothing>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#Nothing>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#equivalentClass>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#equivalentClass>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentClass'), 'default_graph')`

### <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#equivalentProperty>

Clause 713:

`X` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#integer>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#integer>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 713:

`X` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#long>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#long>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#int>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#int>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#short>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#short>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#positiveInteger>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#negativeInteger>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#unsignedLong>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#unsignedInt>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#unsignedShort>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#unsignedByte>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#decimal>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#decimal>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#float>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#float>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#float'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#double>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#double>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#double'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#boolean>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#boolean>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#boolean'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#string>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#string>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#string'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#normalizedString>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#token>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#token>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#token'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#language>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#language>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#language'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#Name>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#Name>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#Name'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#NCName>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#NCName>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#NCName'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#NMTOKEN>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#anyURI>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#anyURI>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#anyURI'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#date>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#date>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#date'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#dateTime>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#dateTime>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTime'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#dateTimeStamp>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#time>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#time>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#time'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#hexBinary>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), 'default_graph')`

### <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2001/XMLSchema#base64Binary>

Clause 713:

`X` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>

Clause 713:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>

Clause 713:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 713:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>

Clause 713:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 713:

`X` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`

### [different from] <http://www.w3.org/2002/07/owl#sameAs> [different from]

Clause 713:

`X` = [different from], `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`

### <https://example.org/catalog#left> [count] `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

Clause 718:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `Y` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `Z` = <https://example.org/catalog#left>, `P` = [count]

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/2002/07/owl#sameAs> `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`
- <https://example.org/catalog#left> [count] `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

### <https://example.org/catalog#right> [count] `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

Clause 718:

`X` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `Y` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `G` = default\_graph, `Z` = <https://example.org/catalog#right>, `P` = [count]

- `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/2002/07/owl#sameAs> `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`
- <https://example.org/catalog#right> [count] `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

### `ent_list(bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`

Clause 721:

`L` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `X` = <https://example.org/catalog#left>, `G` = default\_graph, `R` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`

- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/catalog#left>
- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('datatypes-owl2rl-md.ttl', 'list2')`
- `ent_list(bnode('datatypes-owl2rl-md.ttl', 'list2'), 'default_graph')`

### `ent_member(bnode('datatypes-owl2rl-md.ttl', 'list1'), iri('https://example.org/catalog#left'), 'default_graph')`

Clause 722:

`L` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `G` = default\_graph, `X` = <https://example.org/catalog#left>

- `ent_list(bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`
- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/catalog#left>

### `ent_member(bnode('datatypes-owl2rl-md.ttl', 'list1'), iri('https://example.org/catalog#right'), 'default_graph')`

Clause 723:

`L` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `G` = default\_graph, `R` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `X` = <https://example.org/catalog#right>

- `ent_list(bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`
- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('datatypes-owl2rl-md.ttl', 'list2')`
- `ent_member(bnode('datatypes-owl2rl-md.ttl', 'list2'), iri('https://example.org/catalog#right'), 'default_graph')`

### `ent_pair(bnode('datatypes-owl2rl-md.ttl', 'list1'), iri('https://example.org/catalog#left'), iri('https://example.org/catalog#right'), 'default_graph')`

Clause 724:

`L` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `G` = default\_graph, `X` = <https://example.org/catalog#left>, `R` = `bnode('datatypes-owl2rl-md.ttl', 'list2')`, `Y` = <https://example.org/catalog#right>

- `ent_list(bnode('datatypes-owl2rl-md.ttl', 'list1'), 'default_graph')`
- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> <https://example.org/catalog#left>
- `bnode('datatypes-owl2rl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('datatypes-owl2rl-md.ttl', 'list2')`
- `ent_member(bnode('datatypes-owl2rl-md.ttl', 'list2'), iri('https://example.org/catalog#right'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#Property>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#Property'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2000/01/rdf-schema#Resource>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Resource'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Class'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#sameAs>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#sameAs'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2000/01/rdf-schema#label>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#comment'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2000/01/rdf-schema#comment>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#comment'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2000/01/rdf-schema#seeAlso>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#seeAlso'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2000/01/rdf-schema#isDefinedBy>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#isDefinedBy'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#deprecated'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#deprecated>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#deprecated'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#versionInfo'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#versionInfo>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#versionInfo'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#priorVersion'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#priorVersion>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#priorVersion'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#backwardCompatibleWith>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#backwardCompatibleWith'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#incompatibleWith'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#incompatibleWith>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#incompatibleWith'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#Thing>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#Thing'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#Nothing>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#Nothing'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#equivalentClass'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#equivalentClass>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentClass'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#equivalentProperty'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#equivalentProperty'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#integer>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#integer'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Datatype'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#long>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#long'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#int>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#int'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#short>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#short'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#positiveInteger'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#nonPositiveInteger'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#negativeInteger'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedLong'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedInt'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedShort'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#unsignedByte'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#decimal>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#decimal'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#float'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#float>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#float'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#double'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#double>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#double'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#boolean'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#boolean>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#boolean'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#string'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#string>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#string'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#normalizedString'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#normalizedString'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#token'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#token>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#token'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#language'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#language>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#language'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#Name'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#Name>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#Name'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#NCName'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#NCName>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#NCName'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#NMTOKEN'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#anyURI'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#anyURI>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#anyURI'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#date'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#date>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#date'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#dateTime'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#dateTime>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTime'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#dateTimeStamp'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#time'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#time>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#time'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#hexBinary'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#hexBinary'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2001/XMLSchema#base64Binary'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2001/XMLSchema#base64Binary'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#langString'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`

Clause 759:

`X` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2000/01/rdf-schema#Literal'), 'default_graph')`

### `ent_all(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`

Clause 759:

`X` = [different from], `G` = default\_graph

- `ent_node(iri('http://www.w3.org/2002/07/owl#differentFrom'), 'default_graph')`

### <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 785:

`C` = <http://www.w3.org/2000/01/rdf-schema#Class>, `D` = <http://www.w3.org/2000/01/rdf-schema#Class>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Class>
- <http://www.w3.org/2000/01/rdf-schema#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 785:

`C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `D` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- <http://www.w3.org/2002/07/owl#AnnotationProperty> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#AnnotationProperty>

### <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#Class>

Clause 785:

`C` = <http://www.w3.org/2002/07/owl#Class>, `D` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#Class>
- <http://www.w3.org/2002/07/owl#Class> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#Class>

### <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2000/01/rdf-schema#Datatype>

Clause 785:

`C` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `D` = <http://www.w3.org/2000/01/rdf-schema#Datatype>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Datatype>
- <http://www.w3.org/2000/01/rdf-schema#Datatype> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Datatype>

### <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#integer>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#integer>, `D` = <http://www.w3.org/2001/XMLSchema#integer>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#integer>
- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#integer>

### <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#long>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#long>, `D` = <http://www.w3.org/2001/XMLSchema#long>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#long>
- <http://www.w3.org/2001/XMLSchema#long> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#long>

### <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#int>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#int>, `D` = <http://www.w3.org/2001/XMLSchema#int>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#int>
- <http://www.w3.org/2001/XMLSchema#int> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#int>

### <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#short>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#short>, `D` = <http://www.w3.org/2001/XMLSchema#short>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#short>
- <http://www.w3.org/2001/XMLSchema#short> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#short>

### <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `D` = <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>
- <http://www.w3.org/2001/XMLSchema#nonNegativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#nonNegativeInteger>

### <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#positiveInteger>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `D` = <http://www.w3.org/2001/XMLSchema#positiveInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#positiveInteger>
- <http://www.w3.org/2001/XMLSchema#positiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#positiveInteger>

### <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#unsignedLong>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `D` = <http://www.w3.org/2001/XMLSchema#unsignedLong>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedLong>
- <http://www.w3.org/2001/XMLSchema#unsignedLong> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedLong>

### <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#unsignedInt>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `D` = <http://www.w3.org/2001/XMLSchema#unsignedInt>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedInt>
- <http://www.w3.org/2001/XMLSchema#unsignedInt> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedInt>

### <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#unsignedShort>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `D` = <http://www.w3.org/2001/XMLSchema#unsignedShort>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedShort>
- <http://www.w3.org/2001/XMLSchema#unsignedShort> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedShort>

### <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#unsignedByte>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `D` = <http://www.w3.org/2001/XMLSchema#unsignedByte>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedByte>
- <http://www.w3.org/2001/XMLSchema#unsignedByte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#unsignedByte>

### <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#decimal>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#decimal>, `D` = <http://www.w3.org/2001/XMLSchema#decimal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#decimal>
- <http://www.w3.org/2001/XMLSchema#decimal> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#decimal>

### <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 785:

`C` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>
- <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### [different from] <http://www.w3.org/2002/07/owl#equivalentProperty> [different from]

Clause 787:

`C` = [different from], `D` = [different from], `G` = default\_graph

- [different from] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [different from]
- [different from] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [different from]

### <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>

Clause 787:

`C` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `D` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>
- <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>

### <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2000/01/rdf-schema#subClassOf>

Clause 787:

`C` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `D` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subClassOf>
- <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#subClassOf>

### <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2002/07/owl#sameAs>

Clause 787:

`C` = <http://www.w3.org/2002/07/owl#sameAs>, `D` = <http://www.w3.org/2002/07/owl#sameAs>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#sameAs>
- <http://www.w3.org/2002/07/owl#sameAs> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#sameAs>

### <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2002/07/owl#equivalentClass>

Clause 787:

`C` = <http://www.w3.org/2002/07/owl#equivalentClass>, `D` = <http://www.w3.org/2002/07/owl#equivalentClass>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#equivalentClass>
- <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#equivalentClass>

### <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2002/07/owl#equivalentProperty>

Clause 787:

`C` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `D` = <http://www.w3.org/2002/07/owl#equivalentProperty>, `G` = default\_graph

- <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#equivalentProperty>
- <http://www.w3.org/2002/07/owl#equivalentProperty> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2002/07/owl#equivalentProperty>

### <https://example.org/catalog#left> [different from] <https://example.org/catalog#right>

Clause 798:

`A` = <https://example.org/catalog#items>, `G` = default\_graph, `L` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `X` = <https://example.org/catalog#left>, `Y` = <https://example.org/catalog#right>

- <https://example.org/catalog#items> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AllDifferent>
- <https://example.org/catalog#items> <http://www.w3.org/2002/07/owl#distinctMembers> `bnode('datatypes-owl2rl-md.ttl', 'list1')`
- `ent_pair(bnode('datatypes-owl2rl-md.ttl', 'list1'), iri('https://example.org/catalog#left'), iri('https://example.org/catalog#right'), 'default_graph')`

### <https://example.org/catalog#right> [different from] <https://example.org/catalog#left>

Clause 798:

`A` = <https://example.org/catalog#items>, `G` = default\_graph, `L` = `bnode('datatypes-owl2rl-md.ttl', 'list1')`, `X` = <https://example.org/catalog#left>, `Y` = <https://example.org/catalog#right>

- <https://example.org/catalog#items> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AllDifferent>
- <https://example.org/catalog#items> <http://www.w3.org/2002/07/owl#distinctMembers> `bnode('datatypes-owl2rl-md.ttl', 'list1')`
- `ent_pair(bnode('datatypes-owl2rl-md.ttl', 'list1'), iri('https://example.org/catalog#left'), iri('https://example.org/catalog#right'), 'default_graph')`

### different(<https://example.org/catalog#left>, <https://example.org/catalog#right>)

Clause 238, line 12:

`S` = <https://example.org/catalog#left>, `O` = <https://example.org/catalog#right>, `G` = default\_graph, `V` = <https://example.org/catalog#right>

- <https://example.org/catalog#left> [different from] <https://example.org/catalog#right>
- md:resource(<https://example.org/catalog#left>)
- md:value(<https://example.org/catalog#right>, <https://example.org/catalog#right>)

### different(<https://example.org/catalog#right>, <https://example.org/catalog#left>)

Clause 238, line 12:

`S` = <https://example.org/catalog#right>, `O` = <https://example.org/catalog#left>, `G` = default\_graph, `V` = <https://example.org/catalog#left>

- <https://example.org/catalog#right> [different from] <https://example.org/catalog#left>
- md:resource(<https://example.org/catalog#right>)
- md:value(<https://example.org/catalog#left>, <https://example.org/catalog#left>)

### `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 691:

`C` = <http://www.w3.org/2001/XMLSchema#integer>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph, `X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>
- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#integer>

### `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 691:

`C` = <http://www.w3.org/2001/XMLSchema#integer>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph, `X` = `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>
- `literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#integer>

### 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 691:

`C` = <http://www.w3.org/2001/XMLSchema#integer>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph, `X` = 129

- <http://www.w3.org/2001/XMLSchema#integer> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>
- 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#integer>

### [byte count] <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2000/01/rdf-schema#Literal>

Clause 697:

`P` = [byte count], `C` = <http://www.w3.org/2001/XMLSchema#byte>, `G` = default\_graph, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>

- [byte count] <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2001/XMLSchema#byte>
- <http://www.w3.org/2001/XMLSchema#byte> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 701:

`X` = `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, `C` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- `literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#float>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#double>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#boolean>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#string>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#token>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#language>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#Name>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#NCName>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#anyURI>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#date>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#dateTime>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#time>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

Clause 707:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `D` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Literal>

### <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2000/01/rdf-schema#Literal>, `G` = default\_graph

- <http://www.w3.org/2000/01/rdf-schema#Literal> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#negativeInteger>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#float>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#float>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#float>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#double>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#double>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#double>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#boolean>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#boolean>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#boolean>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#string>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#string>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#string>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#normalizedString>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#token>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#token>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#token>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#language>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#language>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#language>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#Name>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#Name>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#Name>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#NCName>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#NCName>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#NCName>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#NMTOKEN>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#anyURI>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#anyURI>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#anyURI>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#date>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#date>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#date>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#dateTime>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#dateTime>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#dateTime>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#dateTimeStamp>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#time>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#time>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#time>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#hexBinary>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#base64Binary>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>

Clause 710:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>

Clause 710:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 710:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>

Clause 710:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2000/01/rdf-schema#Resource>

Clause 710:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2000/01/rdf-schema#Class>

### <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `D` = <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>
- <http://www.w3.org/2001/XMLSchema#nonPositiveInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#nonPositiveInteger>

### <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#negativeInteger>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `D` = <http://www.w3.org/2001/XMLSchema#negativeInteger>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#negativeInteger>
- <http://www.w3.org/2001/XMLSchema#negativeInteger> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#negativeInteger>

### <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#float>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#float>, `D` = <http://www.w3.org/2001/XMLSchema#float>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#float>
- <http://www.w3.org/2001/XMLSchema#float> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#float>

### <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#double>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#double>, `D` = <http://www.w3.org/2001/XMLSchema#double>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#double>
- <http://www.w3.org/2001/XMLSchema#double> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#double>

### <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#boolean>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#boolean>, `D` = <http://www.w3.org/2001/XMLSchema#boolean>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#boolean>
- <http://www.w3.org/2001/XMLSchema#boolean> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#boolean>

### <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#string>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#string>, `D` = <http://www.w3.org/2001/XMLSchema#string>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#string>
- <http://www.w3.org/2001/XMLSchema#string> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#string>

### <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#normalizedString>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `D` = <http://www.w3.org/2001/XMLSchema#normalizedString>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#normalizedString>
- <http://www.w3.org/2001/XMLSchema#normalizedString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#normalizedString>

### <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#token>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#token>, `D` = <http://www.w3.org/2001/XMLSchema#token>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#token>
- <http://www.w3.org/2001/XMLSchema#token> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#token>

### <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#language>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#language>, `D` = <http://www.w3.org/2001/XMLSchema#language>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#language>
- <http://www.w3.org/2001/XMLSchema#language> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#language>

### <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#Name>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#Name>, `D` = <http://www.w3.org/2001/XMLSchema#Name>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#Name>
- <http://www.w3.org/2001/XMLSchema#Name> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#Name>

### <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#NCName>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#NCName>, `D` = <http://www.w3.org/2001/XMLSchema#NCName>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#NCName>
- <http://www.w3.org/2001/XMLSchema#NCName> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#NCName>

### <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#NMTOKEN>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `D` = <http://www.w3.org/2001/XMLSchema#NMTOKEN>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#NMTOKEN>
- <http://www.w3.org/2001/XMLSchema#NMTOKEN> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#NMTOKEN>

### <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#anyURI>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#anyURI>, `D` = <http://www.w3.org/2001/XMLSchema#anyURI>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#anyURI>
- <http://www.w3.org/2001/XMLSchema#anyURI> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#anyURI>

### <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#date>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#date>, `D` = <http://www.w3.org/2001/XMLSchema#date>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#date>
- <http://www.w3.org/2001/XMLSchema#date> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#date>

### <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#dateTime>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#dateTime>, `D` = <http://www.w3.org/2001/XMLSchema#dateTime>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#dateTime>
- <http://www.w3.org/2001/XMLSchema#dateTime> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#dateTime>

### <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#dateTimeStamp>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `D` = <http://www.w3.org/2001/XMLSchema#dateTimeStamp>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#dateTimeStamp>
- <http://www.w3.org/2001/XMLSchema#dateTimeStamp> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#dateTimeStamp>

### <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#time>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#time>, `D` = <http://www.w3.org/2001/XMLSchema#time>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#time>
- <http://www.w3.org/2001/XMLSchema#time> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#time>

### <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#hexBinary>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `D` = <http://www.w3.org/2001/XMLSchema#hexBinary>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#hexBinary>
- <http://www.w3.org/2001/XMLSchema#hexBinary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#hexBinary>

### <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/2001/XMLSchema#base64Binary>

Clause 785:

`C` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `D` = <http://www.w3.org/2001/XMLSchema#base64Binary>, `G` = default\_graph

- <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#base64Binary>
- <http://www.w3.org/2001/XMLSchema#base64Binary> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2001/XMLSchema#base64Binary>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>

Clause 785:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#langString>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>

Clause 785:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#dirLangString>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 785:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

### <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/2002/07/owl#equivalentClass> <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>

Clause 785:

`C` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `D` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>, `G` = default\_graph

- <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>
- <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#XMLLiteral>

### equal(<https://example.org/catalog#left>, <https://example.org/catalog#right>)

Clause 1, line 16:

?item = <https://example.org/catalog#left>, ?number = 1, ?other = <https://example.org/catalog#right>

- count(<https://example.org/catalog#left>, 1)
- count(<https://example.org/catalog#right>, 1)
- different(<https://example.org/catalog#left>, <https://example.org/catalog#right>)

### equal(<https://example.org/catalog#right>, <https://example.org/catalog#left>)

Clause 1, line 16:

?item = <https://example.org/catalog#right>, ?number = 1, ?other = <https://example.org/catalog#left>

- count(<https://example.org/catalog#right>, 1)
- count(<https://example.org/catalog#left>, 1)
- different(<https://example.org/catalog#right>, <https://example.org/catalog#left>)

### question 1(<https://example.org/catalog#left>, <https://example.org/catalog#right>)

Clause 2, line 24:

?item = <https://example.org/catalog#left>, ?other = <https://example.org/catalog#right>

- equal(<https://example.org/catalog#left>, <https://example.org/catalog#right>)

### question 1(<https://example.org/catalog#right>, <https://example.org/catalog#left>)

Clause 2, line 24:

?item = <https://example.org/catalog#right>, ?other = <https://example.org/catalog#left>

- equal(<https://example.org/catalog#right>, <https://example.org/catalog#left>)

### check 1 holds(<https://example.org/catalog#left>, <https://example.org/catalog#right>)

Clause 6, line 29:

?item = <https://example.org/catalog#left>, ?other = <https://example.org/catalog#right>

- equal(<https://example.org/catalog#left>, <https://example.org/catalog#right>)
- equal(<https://example.org/catalog#right>, <https://example.org/catalog#left>)

### check 1 holds(<https://example.org/catalog#right>, <https://example.org/catalog#left>)

Clause 6, line 29:

?item = <https://example.org/catalog#right>, ?other = <https://example.org/catalog#left>

- equal(<https://example.org/catalog#right>, <https://example.org/catalog#left>)
- equal(<https://example.org/catalog#left>, <https://example.org/catalog#right>)

### false

Clause 808:

`T` = 129, `G` = default\_graph, `D` = <http://www.w3.org/2001/XMLSchema#byte>

- `ent_literal(129, 'default_graph')`
- 129 <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2001/XMLSchema#byte>
- `rv_supported(iri('http://www.w3.org/2001/XMLSchema#byte'))`
- not `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#byte'))`

## Derived facts

### `ent_stated(A, B)`

- `ent_stated(ent_number(decimal(1, 0)), 'default_graph')`
- `ent_stated(ent_number(decimal(129, 0)), 'default_graph')`

## Calls

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.
Yes.

### `rv_text_value(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), A)`

No answers.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `rv_lexical('http://www.w3.org/2001/XMLSchema#integer', '01')`

Yes.

### `srl_read_number('integer', '01', B)`

- `srl_read_number('integer', '01', 1)`

### `rv_integer_value(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), C)`

- `rv_integer_value(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 1)`

### `rv_exact(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')))`

Yes.

### `rv_valid(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')))`

Yes.

### `rv_datatype(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), D)`

- `rv_datatype(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `srl_num(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), E, _5)`

- `srl_num(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'integer', 1)`

### `srl_num(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), _6, H)`

- `srl_num(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), 'integer', 1)`

### `srl_decimal_value(1, decimal(I, J))`

- `srl_decimal_value(1, decimal(1, 0))`

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#long'))`

Yes.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#long'))`

No.

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#int'))`

Yes.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#int'))`

No.

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#short'))`

Yes.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#short'))`

No.

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#byte'))`

Yes.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#byte'))`

No.

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`

Yes.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`

No.

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`

Yes.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`

No.

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`

Yes.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`

No.

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`

Yes.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`

No.

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`

Yes.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`

No.

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`

Yes.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`

No.

### `rv_member(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

Yes.

### `rv_valid_as(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

No.

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `rv_text_value(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), K)`

No answers.

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#integer'))`

No.

### `rv_integer_value(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), L)`

- `rv_integer_value(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 1)`

### `rv_exact(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')))`

Yes.

### `rv_valid(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')))`

Yes.

### `rv_datatype(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), M)`

- `rv_datatype(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

Yes.

### `rv_lexical('http://www.w3.org/2001/XMLSchema#decimal', '1.0')`

Yes.

### `srl_decimal_text('1.0', _13)`

- `srl_decimal_text('1.0', decimal(10, 1))`

### `srl_decimal_sign('', 10, O)`

- `srl_decimal_sign('', 10, 10)`

### `srl_num(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), P, _16)`

- `srl_num(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'decimal', decimal(10, 1))`

### `srl_read_number('decimal', '1.0', R)`

- `srl_read_number('decimal', '1.0', decimal(10, 1))`

### `srl_decimal_text('1.0', S)`

- `srl_decimal_text('1.0', decimal(10, 1))`

### `srl_num(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), _19, U)`

- `srl_num(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'decimal', decimal(10, 1))`

### `srl_decimal_value(decimal(10, 1), decimal(V, W))`

- `srl_decimal_value(decimal(10, 1), decimal(10, 1))`

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#long'))`

Yes.

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#long'))`

No.

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#int'))`

Yes.

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#int'))`

No.

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#short'))`

Yes.

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#short'))`

No.

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#byte'))`

Yes.

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#byte'))`

No.

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`

Yes.

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`

No.

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`

Yes.

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`

No.

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`

Yes.

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`

No.

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`

Yes.

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`

No.

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`

Yes.

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`

No.

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`

Yes.

### `rv_valid_as(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`

No.

### `rv_member(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

Yes.
Yes.

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.
Yes.

### `rv_text_value(129, X)`

No answers.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `rv_integer_value(129, Y)`

- `rv_integer_value(129, 129)`

### `rv_exact(129)`

Yes.

### `rv_valid(129)`

Yes.

### `rv_datatype(129, Z)`

- `rv_datatype(129, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `srl_num(129, A1, _27)`

- `srl_num(129, 'integer', 129)`

### `srl_num(129, _28, D1)`

- `srl_num(129, 'integer', 129)`

### `srl_decimal_value(129, decimal(E1, F1))`

- `srl_decimal_value(129, decimal(129, 0))`

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#long'))`

Yes.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#long'))`

No.

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#int'))`

Yes.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#int'))`

No.

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#short'))`

Yes.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#short'))`

No.

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#byte'))`

No.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#byte'))`

No.

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`

Yes.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#nonNegativeInteger'))`

No.

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`

Yes.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#positiveInteger'))`

No.

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`

Yes.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#unsignedLong'))`

No.

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`

Yes.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#unsignedInt'))`

No.

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`

Yes.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#unsignedShort'))`

No.

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`

Yes.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#unsignedByte'))`

No.

### `rv_member(129, iri('http://www.w3.org/2001/XMLSchema#decimal'))`

Yes.

### `rv_valid_as(129, iri('http://www.w3.org/2001/XMLSchema#decimal'))`

No.

### `ent_stated(G1, 'default_graph')`

- `ent_stated(ent_number(decimal(1, 0)), 'default_graph')`
- `ent_stated(ent_number(decimal(129, 0)), 'default_graph')`

### `ent_apart(ent_number(decimal(1, 0)), ent_number(decimal(1, 0)))`

No.

### `ent_apart(ent_number(decimal(1, 0)), ent_number(decimal(129, 0)))`

Yes.

### `rv_literal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')))`

Yes.

### `rv_datatype(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), _33)`

- `rv_datatype(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_literal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')))`

Yes.

### `rv_datatype(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), _34)`

- `rv_datatype(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

### `rv_literal(129)`

Yes.

### `rv_datatype(129, _35)`

- `rv_datatype(129, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `ent_value(iri('http://www.w3.org/2001/XMLSchema#byte'), K1)`

No answers.

### `rv_exact(iri('http://www.w3.org/2001/XMLSchema#byte'))`

No.

### `rv_valid(iri('http://www.w3.org/2001/XMLSchema#byte'))`

No.

### `rv_datatype(iri('http://www.w3.org/2001/XMLSchema#byte'), L1)`

No answers.

### `rv_boolean(iri('http://www.w3.org/2001/XMLSchema#byte'), M1)`

No answers.

### `rv_text_value(iri('http://www.w3.org/2001/XMLSchema#byte'), N1)`

No answers.

### `rv_value(iri('http://www.w3.org/2001/XMLSchema#byte'), O1, P1)`

No answers.

### `ent_value(iri('http://www.w3.org/2002/07/owl#AllDifferent'), K1)`

No answers.

### `rv_exact(iri('http://www.w3.org/2002/07/owl#AllDifferent'))`

No.

### `rv_valid(iri('http://www.w3.org/2002/07/owl#AllDifferent'))`

No.

### `rv_datatype(iri('http://www.w3.org/2002/07/owl#AllDifferent'), Q1)`

No answers.

### `rv_boolean(iri('http://www.w3.org/2002/07/owl#AllDifferent'), R1)`

No answers.

### `rv_text_value(iri('http://www.w3.org/2002/07/owl#AllDifferent'), S1)`

No answers.

### `rv_value(iri('http://www.w3.org/2002/07/owl#AllDifferent'), T1, U1)`

No answers.

### `ent_value(iri('https://example.org/catalog#left'), K1)`

No answers.

### `rv_exact(iri('https://example.org/catalog#left'))`

No.

### `rv_valid(iri('https://example.org/catalog#left'))`

No.

### `rv_datatype(iri('https://example.org/catalog#left'), V1)`

No answers.

### `rv_boolean(iri('https://example.org/catalog#left'), W1)`

No answers.

### `rv_text_value(iri('https://example.org/catalog#left'), X1)`

No answers.

### `rv_value(iri('https://example.org/catalog#left'), Y1, Z1)`

No answers.

### `ent_value(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), K1)`

- `ent_value(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), ent_number(decimal(1, 0)))`

### `srl_decimal_value(1, A2)`

- `srl_decimal_value(1, decimal(1, 0))`

### `srl_decimal_normal(decimal(1, 0), B2)`

- `srl_decimal_normal(decimal(1, 0), decimal(1, 0))`

### `srl_decimal_normal_(1, 0, C2, D2)`

- `srl_decimal_normal_(1, 0, 1, 0)`
- `srl_decimal_normal_(1, 0, 1, 0)`

### `rv_boolean(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), E2)`

No answers.

### `rv_value(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), F2, G2)`

No answers.

### `rv_value_of(iri('http://www.w3.org/2001/XMLSchema#integer'), literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), H2, I2)`

No answers.

### `rv_temporal(literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer')), J2, K2, L2)`

No answers.

### `ent_value(iri('https://example.org/catalog#right'), K1)`

No answers.

### `rv_exact(iri('https://example.org/catalog#right'))`

No.

### `rv_valid(iri('https://example.org/catalog#right'))`

No.

### `rv_datatype(iri('https://example.org/catalog#right'), M2)`

No answers.

### `rv_boolean(iri('https://example.org/catalog#right'), N2)`

No answers.

### `rv_text_value(iri('https://example.org/catalog#right'), O2)`

No answers.

### `rv_value(iri('https://example.org/catalog#right'), P2, Q2)`

No answers.

### `ent_value(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), K1)`

- `ent_value(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), ent_number(decimal(1, 0)))`

### `srl_decimal_value(decimal(10, 1), R2)`

- `srl_decimal_value(decimal(10, 1), decimal(10, 1))`

### `srl_decimal_normal(decimal(10, 1), S2)`

- `srl_decimal_normal(decimal(10, 1), decimal(1, 0))`

### `srl_decimal_normal_(10, 1, T2, U2)`

- `srl_decimal_normal_(10, 1, 1, 0)`
- `srl_decimal_normal_(10, 1, 1, 0)`

### `rv_boolean(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), V2)`

No answers.

### `rv_value(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), W2, X2)`

No answers.

### `rv_value_of(iri('http://www.w3.org/2001/XMLSchema#decimal'), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), Y2, Z2)`

No answers.

### `rv_temporal(literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), A3, B3, C3)`

No answers.

### `ent_value(129, K1)`

- `ent_value(129, ent_number(decimal(129, 0)))`

### `srl_decimal_value(129, D3)`

- `srl_decimal_value(129, decimal(129, 0))`

### `srl_decimal_normal(decimal(129, 0), E3)`

- `srl_decimal_normal(decimal(129, 0), decimal(129, 0))`

### `srl_decimal_normal_(129, 0, F3, G3)`

- `srl_decimal_normal_(129, 0, 129, 0)`
- `srl_decimal_normal_(129, 0, 129, 0)`

### `rv_boolean(129, H3)`

No answers.

### `rv_value(129, I3, J3)`

No answers.

### `rv_value_of(iri('http://www.w3.org/2001/XMLSchema#integer'), 129, K3, L3)`

No answers.

### `rv_temporal(129, M3, N3, O3)`

No answers.

### `ent_value(bnode('datatypes-owl2rl-md.ttl', 'list1'), K1)`

No answers.

### `rv_exact(bnode('datatypes-owl2rl-md.ttl', 'list1'))`

No.

### `rv_valid(bnode('datatypes-owl2rl-md.ttl', 'list1'))`

No.

### `rv_datatype(bnode('datatypes-owl2rl-md.ttl', 'list1'), P3)`

No answers.

### `rv_boolean(bnode('datatypes-owl2rl-md.ttl', 'list1'), Q3)`

No answers.

### `rv_text_value(bnode('datatypes-owl2rl-md.ttl', 'list1'), R3)`

No answers.

### `rv_value(bnode('datatypes-owl2rl-md.ttl', 'list1'), S3, T3)`

No answers.

### `ent_value(bnode('datatypes-owl2rl-md.ttl', 'list2'), K1)`

No answers.

### `rv_exact(bnode('datatypes-owl2rl-md.ttl', 'list2'))`

No.

### `rv_valid(bnode('datatypes-owl2rl-md.ttl', 'list2'))`

No.

### `rv_datatype(bnode('datatypes-owl2rl-md.ttl', 'list2'), U3)`

No answers.

### `rv_boolean(bnode('datatypes-owl2rl-md.ttl', 'list2'), V3)`

No answers.

### `rv_text_value(bnode('datatypes-owl2rl-md.ttl', 'list2'), W3)`

No answers.

### `rv_value(bnode('datatypes-owl2rl-md.ttl', 'list2'), X3, Y3)`

No answers.

### `ent_value(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), K1)`

No answers.

### `rv_exact(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'))`

No.

### `rv_valid(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'))`

No.

### `rv_datatype(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), Z3)`

No answers.

### `rv_boolean(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), A4)`

No answers.

### `rv_text_value(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), B4)`

No answers.

### `rv_value(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), C4, D4)`

No answers.

### md:resource(<https://example.org/catalog#left>)

Yes.

### md:value(`literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, ?E4)

- md:value(`literal('01', datatype('http://www.w3.org/2001/XMLSchema#integer'))`, 1)

### md:resource(<https://example.org/catalog#right>)

Yes.

### md:value(`literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, ?F4)

- md:value(`literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, 1)

### md:resource(<https://example.org/catalog#broken>)

Yes.

### md:value(129, ?G4)

- md:value(129, 129)

### md:made(129, ?H4)

- md:made(129, 129)

### md:value(<https://example.org/catalog#right>, ?I4)

- md:value(<https://example.org/catalog#right>, <https://example.org/catalog#right>)

### md:made(<https://example.org/catalog#right>, ?J4)

- md:made(<https://example.org/catalog#right>, <https://example.org/catalog#right>)

### md:value(<https://example.org/catalog#left>, ?K4)

- md:value(<https://example.org/catalog#left>, <https://example.org/catalog#left>)

### md:made(<https://example.org/catalog#left>, ?L4)

- md:made(<https://example.org/catalog#left>, <https://example.org/catalog#left>)

[count]: https://example.org/catalog#count
[byte count]: https://example.org/catalog#byteCount
[different from]: http://www.w3.org/2002/07/owl#differentFrom
