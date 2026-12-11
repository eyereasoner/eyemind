// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/release#api_design'), iri('http://example.org/release#finish'), 4, 'default_graph')
result_rdf(iri('http://example.org/release#architecture'), iri('http://example.org/release#finish'), 5, 'default_graph')
result_rdf(iri('http://example.org/release#auth'), iri('http://example.org/release#finish'), 8, 'default_graph')
result_rdf(iri('http://example.org/release#backend'), iri('http://example.org/release#finish'), 15, 'default_graph')
result_rdf(iri('http://example.org/release#database'), iri('http://example.org/release#finish'), 9, 'default_graph')
result_rdf(iri('http://example.org/release#frontend'), iri('http://example.org/release#finish'), 9, 'default_graph')
result_rdf(iri('http://example.org/release#integration'), iri('http://example.org/release#finish'), 19, 'default_graph')
result_rdf(iri('http://example.org/release#launch'), iri('http://example.org/release#finish'), 23, 'default_graph')
result_rdf(iri('http://example.org/release#load_test'), iri('http://example.org/release#finish'), 21, 'default_graph')
result_rdf(iri('http://example.org/release#requirements'), iri('http://example.org/release#finish'), 2, 'default_graph')
result_rdf(iri('http://example.org/release#security_review'), iri('http://example.org/release#finish'), 22, 'default_graph')
result_rdf(iri('http://example.org/release#api_design'), iri('http://example.org/release#start'), 2, 'default_graph')
result_rdf(iri('http://example.org/release#architecture'), iri('http://example.org/release#start'), 2, 'default_graph')
result_rdf(iri('http://example.org/release#auth'), iri('http://example.org/release#start'), 5, 'default_graph')
result_rdf(iri('http://example.org/release#backend'), iri('http://example.org/release#start'), 9, 'default_graph')
result_rdf(iri('http://example.org/release#database'), iri('http://example.org/release#start'), 5, 'default_graph')
result_rdf(iri('http://example.org/release#frontend'), iri('http://example.org/release#start'), 4, 'default_graph')
result_rdf(iri('http://example.org/release#integration'), iri('http://example.org/release#start'), 15, 'default_graph')
result_rdf(iri('http://example.org/release#launch'), iri('http://example.org/release#start'), 22, 'default_graph')
result_rdf(iri('http://example.org/release#load_test'), iri('http://example.org/release#start'), 19, 'default_graph')
result_rdf(iri('http://example.org/release#requirements'), iri('http://example.org/release#start'), 0, 'default_graph')
result_rdf(iri('http://example.org/release#security_review'), iri('http://example.org/release#start'), 19, 'default_graph')
result_rdf(iri('http://example.org/release#release'), iri('http://example.org/release#finish'), 23, 'default_graph')
result_rdf(iri('http://example.org/release#architecture'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/release#CriticalTask'), 'default_graph')
result_rdf(iri('http://example.org/release#backend'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/release#CriticalTask'), 'default_graph')
result_rdf(iri('http://example.org/release#database'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/release#CriticalTask'), 'default_graph')
result_rdf(iri('http://example.org/release#integration'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/release#CriticalTask'), 'default_graph')
result_rdf(iri('http://example.org/release#launch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/release#CriticalTask'), 'default_graph')
result_rdf(iri('http://example.org/release#requirements'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/release#CriticalTask'), 'default_graph')
result_rdf(iri('http://example.org/release#security_review'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/release#CriticalTask'), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
