// Answers: each instance of a query() that holds.
result_rdf(iri('https://example.org/workshop#lift'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/workshop#WithoutPass'), 'default_graph')

// Certificate: the derived facts and every answer of each call the questions make.
called(result_rdf(A, B, C, D), [result_rdf(iri('https://example.org/workshop#lift'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/workshop#WithoutPass'), 'default_graph')])
called('jrl_pattern1', ['jrl_pattern1', 'jrl_pattern1', 'jrl_pattern1'])
called(jrl_pattern2(_4), [jrl_pattern2(iri('https://example.org/workshop#drill')), jrl_pattern2(iri('https://example.org/workshop#lift')), jrl_pattern2(iri('https://example.org/workshop#saw'))])
called(jrl_pattern3(iri('https://example.org/workshop#drill')), [jrl_pattern3(iri('https://example.org/workshop#drill'))])
called(jrl_pattern3(iri('https://example.org/workshop#lift')), [])
called(jrl_pattern4(iri('https://example.org/workshop#drill')), [jrl_pattern4(iri('https://example.org/workshop#drill'))])
called(jrl_pattern4(iri('https://example.org/workshop#lift')), [])
called(jrl_pattern4(iri('https://example.org/workshop#saw')), [jrl_pattern4(iri('https://example.org/workshop#saw'))])
