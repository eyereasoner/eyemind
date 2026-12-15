// Answers: each instance of a query() that holds.
result_rdf(iri('http://example.org/bank#account'), iri('http://example.org/bank#balance'), 65, 'default_graph')

// Certificate: the derived facts and every answer of each call the questions make.
called(result_rdf(A, B, C, D), [result_rdf(iri('http://example.org/bank#account'), iri('http://example.org/bank#balance'), 65, 'default_graph')])
called(balance(bnode('state-transitions-ld.jsonld#2', 'c14n5'), 100, E), [balance(bnode('state-transitions-ld.jsonld#2', 'c14n5'), 100, 65)])
called(balance(bnode('state-transitions-ld.jsonld#2', 'c14n2'), 125, F), [balance(bnode('state-transitions-ld.jsonld#2', 'c14n2'), 125, 65)])
called(balance(bnode('state-transitions-ld.jsonld#2', 'c14n3'), 85, G), [balance(bnode('state-transitions-ld.jsonld#2', 'c14n3'), 85, 65)])
called(balance(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 65, H), [balance(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 65, 65)])
called(ls_object(65), [ls_object(65)])
called(ls_resource(65), [])
called(ls_iri(65), [])
