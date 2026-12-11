// Checked answers: these follow from the input program and are every answer of its questions.
rdf(iri('http://example.org/news#wire'), iri('http://example.org/news#corroboratedBy'), iri('http://example.org/news#blog'), 'default_graph')
rdf(iri('http://example.org/news#blog'), iri('http://example.org/news#corroboratedBy'), iri('http://example.org/news#wire'), 'default_graph')
rdf(iri('http://example.org/news#acme'), iri('http://example.org/news#acquired'), iri('http://example.org/news#widgetCo'), 'default_graph')
rdf(iri('http://example.org/news#tabloid'), iri('http://example.org/news#reportsLeakOf'), iri('http://example.org/news#memo'), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
