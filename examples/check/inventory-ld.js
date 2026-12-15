// Checked answers: these follow from the input program and are every answer of its questions.
rdf(iri('http://example.org/inventory#bolt'), iri('http://example.org/inventory#largest'), 120, 'default_graph')
rdf(iri('http://example.org/inventory#nut'), iri('http://example.org/inventory#largest'), 500, 'default_graph')
rdf(iri('http://example.org/inventory#bolt'), iri('http://example.org/inventory#locations'), 2, 'default_graph')
rdf(iri('http://example.org/inventory#nut'), iri('http://example.org/inventory#locations'), 1, 'default_graph')
rdf(iri('http://example.org/inventory#bolt'), iri('http://example.org/inventory#smallest'), 80, 'default_graph')
rdf(iri('http://example.org/inventory#nut'), iri('http://example.org/inventory#smallest'), 500, 'default_graph')
rdf(iri('http://example.org/inventory#bolt'), iri('http://example.org/inventory#total'), 200, 'default_graph')
rdf(iri('http://example.org/inventory#nut'), iri('http://example.org/inventory#total'), 500, 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
