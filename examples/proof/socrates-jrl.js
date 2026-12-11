// Conclusions: the facts the program derives, in the order derived.
rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), 'default_graph')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), 'default_graph'), clause(3), {V_class: iri('http://example.org/socrates#Human'), V_super: iri('http://example.org/socrates#Mortal'), V_person: iri('http://example.org/socrates#Socrates')}, [rdf(iri('http://example.org/socrates#Human'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://example.org/socrates#Mortal'), 'default_graph'), rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Human'), 'default_graph')])
step(rdf(iri('http://example.org/socrates#Human'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://example.org/socrates#Mortal'), 'default_graph'), clause(1), {}, [])
step(rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Human'), 'default_graph'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(rdf(A, B, C, D), [rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), 'default_graph')])
called(rdf(A, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), B, 'default_graph'), [rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), 'default_graph'), rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Human'), 'default_graph')])
called(rdf(C, iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), D, 'default_graph'), [rdf(iri('http://example.org/socrates#Human'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://example.org/socrates#Mortal'), 'default_graph')])
called(rdf(E, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Human'), 'default_graph'), [rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Human'), 'default_graph')])
