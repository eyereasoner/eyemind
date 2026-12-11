// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('https://example.org/directory#result-Bob-AgeShape-MinInclusiveConstraintComponent'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#ValidationResult'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-NameShape-MinCountConstraintComponent'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#ValidationResult'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-AgeShape-MinInclusiveConstraintComponent'), iri('http://www.w3.org/ns/shacl#focusNode'), iri('https://example.org/directory#Bob'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-NameShape-MinCountConstraintComponent'), iri('http://www.w3.org/ns/shacl#focusNode'), iri('https://example.org/directory#Bob'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-AgeShape-MinInclusiveConstraintComponent'), iri('http://www.w3.org/ns/shacl#resultMessage'), literal('The directory requires adults.', lang('en')), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-NameShape-MinCountConstraintComponent'), iri('http://www.w3.org/ns/shacl#resultMessage'), literal('Supply one name.', lang('en')), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-AgeShape-MinInclusiveConstraintComponent'), iri('http://www.w3.org/ns/shacl#resultPath'), iri('https://example.org/directory#age'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-NameShape-MinCountConstraintComponent'), iri('http://www.w3.org/ns/shacl#resultPath'), iri('https://example.org/directory#name'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-AgeShape-MinInclusiveConstraintComponent'), iri('http://www.w3.org/ns/shacl#resultSeverity'), iri('http://www.w3.org/ns/shacl#Violation'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-NameShape-MinCountConstraintComponent'), iri('http://www.w3.org/ns/shacl#resultSeverity'), iri('http://www.w3.org/ns/shacl#Violation'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-AgeShape-MinInclusiveConstraintComponent'), iri('http://www.w3.org/ns/shacl#sourceConstraintComponent'), iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-NameShape-MinCountConstraintComponent'), iri('http://www.w3.org/ns/shacl#sourceConstraintComponent'), iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-AgeShape-MinInclusiveConstraintComponent'), iri('http://www.w3.org/ns/shacl#sourceShape'), iri('https://example.org/directory#AgeShape'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-NameShape-MinCountConstraintComponent'), iri('http://www.w3.org/ns/shacl#sourceShape'), iri('https://example.org/directory#NameShape'), 'default_graph')
result_rdf(iri('https://example.org/directory#report'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#ValidationReport'), 'default_graph')
result_rdf(iri('https://example.org/directory#report'), iri('http://www.w3.org/ns/shacl#conforms'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')
result_rdf(iri('https://example.org/directory#report'), iri('http://www.w3.org/ns/shacl#result'), iri('https://example.org/directory#result-Bob-AgeShape-MinInclusiveConstraintComponent'), 'default_graph')
result_rdf(iri('https://example.org/directory#report'), iri('http://www.w3.org/ns/shacl#result'), iri('https://example.org/directory#result-Bob-NameShape-MinCountConstraintComponent'), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-AgeShape-MinInclusiveConstraintComponent'), iri('http://www.w3.org/ns/shacl#value'), 17, 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
