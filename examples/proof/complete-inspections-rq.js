// Answers: each instance of a query() that holds.
sparql_ask('false')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(sparql_ask('false'), clause(13), {R: A, R_3: B, Rows: [], B: 'false'}, [findall_sorted([], and(once(or(and('sparql_1', unify(A, literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))), unify(A, literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))))), srl_true(A), once(or(and('sparql_3', unify(B, literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))), unify(B, literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))))), srl_true(B)), []), sparql_nonempty([], 'false')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(sparql_ask(C), [sparql_ask('false')])
called(sparql_ask(A), [sparql_ask('false')])
called('sparql_1', ['sparql_1', 'sparql_1', 'sparql_1'])
called(srl_true(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))), [srl_true(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))])
called(srl_ebv(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'true'), [srl_ebv(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'true')])
called(srl_ebv_(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'true'), [srl_ebv_(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'true')])
called(srl_num(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), _1, C), [])
called('sparql_3', ['sparql_3'])
called(sparql_2(iri('https://example.org/workshop#drill')), [sparql_2(iri('https://example.org/workshop#drill'))])
called(srl_true(literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))), [])
called(srl_ebv(literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'true'), [])
called(srl_ebv_(literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'true'), [])
called(srl_num(literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), _3, E), [])
called(sparql_2(iri('https://example.org/workshop#saw')), [sparql_2(iri('https://example.org/workshop#saw'))])
called(sparql_2(iri('https://example.org/workshop#lift')), [])
