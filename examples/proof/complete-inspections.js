// Answers: each instance of a query() that holds.
result_rdf(iri('https://example.org/workshop#lift'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/workshop#WithoutPass'), 'default_graph')

// Certificate: the derived facts and every answer of each call the questions make.
called(result_rdf(A, B, C, D), [result_rdf(iri('https://example.org/workshop#lift'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/workshop#WithoutPass'), 'default_graph')])
called('ls_pattern1', ['ls_pattern1', 'ls_pattern1', 'ls_pattern1'])
called(ls_pattern2(_4), [ls_pattern2(iri('https://example.org/workshop#drill')), ls_pattern2(iri('https://example.org/workshop#lift')), ls_pattern2(iri('https://example.org/workshop#saw'))])
called(ls_pattern3(iri('https://example.org/workshop#drill')), [ls_pattern3(iri('https://example.org/workshop#drill'))])
called(ls_pattern3(iri('https://example.org/workshop#lift')), [])
called(ls_pattern4(iri('https://example.org/workshop#drill')), [ls_pattern4(iri('https://example.org/workshop#drill'))])
called(ls_pattern4(iri('https://example.org/workshop#lift')), [])
called(ls_pattern4(iri('https://example.org/workshop#saw')), [ls_pattern4(iri('https://example.org/workshop#saw'))])
