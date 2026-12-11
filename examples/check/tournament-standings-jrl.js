// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/league#harbour'), iri('http://example.org/league#goalDifference'), 2, 'default_graph')
result_rdf(iri('http://example.org/league#mill'), iri('http://example.org/league#goalDifference'), 0, 'default_graph')
result_rdf(iri('http://example.org/league#station'), iri('http://example.org/league#goalDifference'), 3, 'default_graph')
result_rdf(iri('http://example.org/league#castle'), iri('http://example.org/league#goalDifference'), -5, 'default_graph')
result_rdf(iri('http://example.org/league#harbour'), iri('http://example.org/league#played'), 3, 'default_graph')
result_rdf(iri('http://example.org/league#mill'), iri('http://example.org/league#played'), 3, 'default_graph')
result_rdf(iri('http://example.org/league#station'), iri('http://example.org/league#played'), 3, 'default_graph')
result_rdf(iri('http://example.org/league#castle'), iri('http://example.org/league#played'), 3, 'default_graph')
result_rdf(iri('http://example.org/league#harbour'), iri('http://example.org/league#points'), 7, 'default_graph')
result_rdf(iri('http://example.org/league#mill'), iri('http://example.org/league#points'), 3, 'default_graph')
result_rdf(iri('http://example.org/league#station'), iri('http://example.org/league#points'), 7, 'default_graph')
result_rdf(iri('http://example.org/league#castle'), iri('http://example.org/league#points'), 0, 'default_graph')
result_rdf(iri('http://example.org/league#harbour'), iri('http://example.org/league#position'), 2, 'default_graph')
result_rdf(iri('http://example.org/league#mill'), iri('http://example.org/league#position'), 3, 'default_graph')
result_rdf(iri('http://example.org/league#station'), iri('http://example.org/league#position'), 1, 'default_graph')
result_rdf(iri('http://example.org/league#castle'), iri('http://example.org/league#position'), 4, 'default_graph')
result_rdf(iri('http://example.org/league#league'), iri('http://example.org/league#leader'), iri('http://example.org/league#station'), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
