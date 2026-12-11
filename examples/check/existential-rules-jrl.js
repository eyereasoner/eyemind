// Checked answers: these follow from the input program and are every answer of its questions.
rdf(iri('http://example.org/people#ann'), iri('http://example.org/people#hasParent'), skolem(9, 'W_1', [iri('http://example.org/people#ann')]), 'default_graph')
rdf(iri('http://example.org/people#bob'), iri('http://example.org/people#hasParent'), skolem(9, 'W_1', [iri('http://example.org/people#bob')]), 'default_graph')
rdf(iri('http://example.org/people#dan'), iri('http://example.org/people#sibling'), iri('http://example.org/people#fay'), 'default_graph')
rdf(iri('http://example.org/people#fay'), iri('http://example.org/people#sibling'), iri('http://example.org/people#dan'), 'default_graph')
rdf(iri('http://example.org/people#carl'), iri('http://example.org/people#invoice'), skolem(11, 'W_1', [iri('http://example.org/people#carl')]), 'default_graph')
rdf(iri('http://example.org/people#dora'), iri('http://example.org/people#invoice'), skolem(11, 'W_1', [iri('http://example.org/people#dora')]), 'default_graph')
rdf(skolem(11, 'W_1', [iri('http://example.org/people#carl')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/people#SentInvoice'), 'default_graph')
rdf(skolem(11, 'W_1', [iri('http://example.org/people#dora')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/people#SentInvoice'), 'default_graph')
rdf(skolem(13, 'W_1', [iri('http://example.org/people#ann'), iri('http://example.org/people#dora')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/people#Meeting'), 'default_graph')
rdf(skolem(13, 'W_1', [iri('http://example.org/people#ann'), iri('http://example.org/people#dora')]), iri('http://example.org/people#attendee'), iri('http://example.org/people#ann'), 'default_graph')
rdf(skolem(13, 'W_1', [iri('http://example.org/people#ann'), iri('http://example.org/people#dora')]), iri('http://example.org/people#attendee'), iri('http://example.org/people#dora'), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
