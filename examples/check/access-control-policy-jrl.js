// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/access#PolicyX'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/access#AcceptedPolicy'), 'default_graph')
result_rdf(iri('http://example.org/access#PolicyX'), iri('http://example.org/access#passes'), iri('http://example.org/access#allOfTest'), 'default_graph')
result_rdf(iri('http://example.org/access#PolicyX'), iri('http://example.org/access#passes'), iri('http://example.org/access#anyOfTest'), 'default_graph')
result_rdf(iri('http://example.org/access#PolicyX'), iri('http://example.org/access#passes'), iri('http://example.org/access#noneOfTest'), 'default_graph')
result_rdf(iri('http://example.org/access#PolicyX'), iri('http://example.org/access#passCount'), 3, 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
