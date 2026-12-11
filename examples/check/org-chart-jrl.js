// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('https://example.org/org#grace'), iri('https://example.org/org#names'), literal('Alan, Barbara, Dennis', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')
result_rdf(iri('https://example.org/org#alan'), iri('https://example.org/org#names'), literal('Dennis', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')
result_rdf(iri('https://example.org/org#ada'), iri('https://example.org/org#names'), literal('Alan, Barbara, Dennis, Grace, Ken, Linus', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')
result_rdf(iri('https://example.org/org#linus'), iri('https://example.org/org#names'), literal('Ken', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')
result_rdf(iri('https://example.org/org#grace'), iri('https://example.org/org#people'), 3, 'default_graph')
result_rdf(iri('https://example.org/org#alan'), iri('https://example.org/org#people'), 1, 'default_graph')
result_rdf(iri('https://example.org/org#ada'), iri('https://example.org/org#people'), 6, 'default_graph')
result_rdf(iri('https://example.org/org#linus'), iri('https://example.org/org#people'), 1, 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
