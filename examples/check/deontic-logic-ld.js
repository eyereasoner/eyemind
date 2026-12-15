// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#violation'), skolem(8, 'W_1', [iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#obtain_consent')]), 'default_graph')
result_rdf(iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#violation'), skolem(9, 'W_1', [iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#share_record')]), 'default_graph')
result_rdf(skolem(8, 'W_1', [iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#obtain_consent')]), iri('http://example.org/deontic#action'), iri('http://example.org/deontic#obtain_consent'), 'default_graph')
result_rdf(skolem(9, 'W_1', [iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#share_record')]), iri('http://example.org/deontic#action'), iri('http://example.org/deontic#share_record'), 'default_graph')
result_rdf(skolem(8, 'W_1', [iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#obtain_consent')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/deontic#MissedObligation'), 'default_graph')
result_rdf(skolem(9, 'W_1', [iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#share_record')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/deontic#ProhibitedAction'), 'default_graph')
result_rdf(skolem(9, 'W_1', [iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#share_record')]), iri('http://example.org/deontic#compensation'), iri('http://example.org/deontic#notify_dpo'), 'default_graph')
result_rdf(iri('http://example.org/deontic#alice'), iri('http://example.org/deontic#status'), iri('http://example.org/deontic#requires_review'), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
