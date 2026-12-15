// Conclusions: the facts the program derives, in the order derived.
rdf(iri('http://example.org/pets#test'), iri('http://example.org/pets#is'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(rdf(iri('http://example.org/pets#test'), iri('http://example.org/pets#is'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph'), clause(4), {V_cat: iri('http://example.org/pets#Minka'), V_dog: iri('http://example.org/pets#Charly')}, [rdf(iri('http://example.org/pets#Minka'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/pets#Cat'), 'default_graph'), rdf(iri('http://example.org/pets#Charly'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/pets#Dog'), 'default_graph')])
step(rdf(iri('http://example.org/pets#Minka'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/pets#Cat'), 'default_graph'), clause(2), {}, [])
step(rdf(iri('http://example.org/pets#Charly'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/pets#Dog'), 'default_graph'), clause(1), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(rdf(A, B, C, D), [rdf(iri('http://example.org/pets#test'), iri('http://example.org/pets#is'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')])
called(rdf(iri('http://example.org/pets#test'), iri('http://example.org/pets#is'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph'), [rdf(iri('http://example.org/pets#test'), iri('http://example.org/pets#is'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')])
called(rdf(A, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/pets#Cat'), 'default_graph'), [rdf(iri('http://example.org/pets#Minka'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/pets#Cat'), 'default_graph')])
called(rdf(B, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/pets#Dog'), 'default_graph'), [rdf(iri('http://example.org/pets#Charly'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/pets#Dog'), 'default_graph')])
