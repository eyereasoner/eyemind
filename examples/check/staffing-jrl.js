// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('https://example.org/staff#ada'), iri('https://example.org/staff#level'), 3, 'default_graph')
result_rdf(iri('https://example.org/staff#linus'), iri('https://example.org/staff#level'), 2, 'default_graph')
result_rdf(iri('https://example.org/staff#ada'), iri('https://example.org/staff#team'), iri('https://example.org/staff#platform'), 'default_graph')
result_rdf(iri('https://example.org/staff#linus'), iri('https://example.org/staff#team'), iri('https://example.org/staff#tools'), 'default_graph')
result_rdf(iri('https://example.org/staff#ada'), iri('https://example.org/staff#manager'), iri('https://example.org/staff#grace'), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
