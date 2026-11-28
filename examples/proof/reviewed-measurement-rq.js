// Answers: each instance of a query() that holds.
sparql_ask('true')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(sparql_ask('true'), clause(9), {Station: A, Reading: B, Review: C, Rows: [[iri('https://example.org/stations#northStation'), 18, iri('https://example.org/stations#northReview')]], B: 'true'}, [findall_sorted([A, B, C], and(srl_member([A], [[iri('https://example.org/stations#northStation')]]), rdf(A, iri('https://example.org/stations#temperatureC'), B, 'default_graph'), rdf(C, iri('https://example.org/stations#about'), triple(A, iri('https://example.org/stations#temperatureC'), B), 'default_graph'), rdf(C, iri('https://example.org/stations#status'), iri('https://example.org/stations#accepted'), 'default_graph')), [[iri('https://example.org/stations#northStation'), 18, iri('https://example.org/stations#northReview')]]), sparql_nonempty([[iri('https://example.org/stations#northStation'), 18, iri('https://example.org/stations#northReview')]], 'true')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(sparql_ask(D), [sparql_ask('true')])
called(sparql_ask(A), [sparql_ask('true')])
called(srl_member([B], [[iri('https://example.org/stations#northStation')]]), [srl_member([iri('https://example.org/stations#northStation')], [[iri('https://example.org/stations#northStation')]])])
called(srl_member([C], []), [])
