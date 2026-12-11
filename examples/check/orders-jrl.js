// Checked answers: these follow from the input program and are every answer of its questions.
rdf(skolem(5, 'W_1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o1')]), iri('http://example.org/orders#billedTo'), iri('http://example.org/orders#alice'), 'default_graph')
rdf(skolem(5, 'W_1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o1')]), iri('http://example.org/orders#total'), 25, 'default_graph')
rdf(iri('http://example.org/orders#o1'), iri('http://example.org/orders#invoice'), skolem(5, 'W_1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o1')]), 'default_graph')
rdf(skolem(5, 'W_1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o2')]), iri('http://example.org/orders#billedTo'), iri('http://example.org/orders#alice'), 'default_graph')
rdf(skolem(5, 'W_1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o2')]), iri('http://example.org/orders#total'), 25, 'default_graph')
rdf(iri('http://example.org/orders#o2'), iri('http://example.org/orders#invoice'), skolem(5, 'W_1', [iri('http://example.org/orders#alice'), 25, iri('http://example.org/orders#o2')]), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
