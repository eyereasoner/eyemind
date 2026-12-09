// Conclusions: the facts the program derives, in the order derived.
rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), 'default_graph')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), 'default_graph'), clause(3), {V_person: iri('http://example.org/socrates#Socrates'), V_class: iri('http://example.org/socrates#Human'), V_super: iri('http://example.org/socrates#Mortal'), _0: 'http://example.org/socrates#Socrates', _1: A, _2: B}, [rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Human'), 'default_graph'), rdf(iri('http://example.org/socrates#Human'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://example.org/socrates#Mortal'), 'default_graph'), or(unify(iri('http://example.org/socrates#Socrates'), iri('http://example.org/socrates#Socrates')), unify(iri('http://example.org/socrates#Socrates'), bnode(A, B)))])
step(rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Human'), 'default_graph'), clause(2), {}, [])
step(rdf(iri('http://example.org/socrates#Human'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://example.org/socrates#Mortal'), 'default_graph'), clause(1), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(rdf(C, D, E, F), [rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), 'default_graph')])
called(rdf(A, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), B, 'default_graph'), [rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Mortal'), 'default_graph'), rdf(iri('http://example.org/socrates#Socrates'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/socrates#Human'), 'default_graph')])
called(rdf(iri('http://example.org/socrates#Mortal'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), C, 'default_graph'), [])
called(rdf(iri('http://example.org/socrates#Human'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), C, 'default_graph'), [rdf(iri('http://example.org/socrates#Human'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://example.org/socrates#Mortal'), 'default_graph')])
