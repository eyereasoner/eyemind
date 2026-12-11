// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/curriculum#ada'), iri('http://example.org/curriculum#mayTake'), iri('http://example.org/curriculum#calculus'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#ada'), iri('http://example.org/curriculum#mayTake'), iri('http://example.org/curriculum#discrete_math'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#sam'), iri('http://example.org/curriculum#mayTake'), iri('http://example.org/curriculum#algorithms'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#sam'), iri('http://example.org/curriculum#mayTake'), iri('http://example.org/curriculum#databases'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#sam'), iri('http://example.org/curriculum#mayTake'), iri('http://example.org/curriculum#linear_algebra'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#sam'), iri('http://example.org/curriculum#mayTake'), iri('http://example.org/curriculum#probability'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#sam'), iri('http://example.org/curriculum#mayTake'), iri('http://example.org/curriculum#theory_of_computation'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#sam'), iri('http://example.org/curriculum#stillNeeds'), iri('http://example.org/curriculum#algorithms'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#sam'), iri('http://example.org/curriculum#stillNeeds'), iri('http://example.org/curriculum#linear_algebra'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#sam'), iri('http://example.org/curriculum#stillNeeds'), iri('http://example.org/curriculum#probability'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#sam'), iri('http://example.org/curriculum#coursesLeft'), 3, 'default_graph')
result_rdf(iri('http://example.org/curriculum#thesis_proposal'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/curriculum#PrerequisiteCycle'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#research_seminar'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/curriculum#PrerequisiteCycle'), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
