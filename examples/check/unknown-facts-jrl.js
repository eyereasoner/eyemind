// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/register#decision'), iri('http://example.org/register#status'), iri('http://example.org/register#absent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#decision'), iri('http://example.org/register#status'), iri('http://example.org/register#absent'), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#rent'), iri('http://example.org/register#status'), iri('http://example.org/register#known'), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#partner-rent'), iri('http://example.org/register#status'), iri('http://example.org/register#known'), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#partner-code'), iri('http://example.org/register#status'), iri('http://example.org/register#known'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#partner-code'), iri('http://example.org/register#status'), iri('http://example.org/register#known'), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#rent'), iri('http://example.org/register#status'), iri('http://example.org/register#unknown'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#partner-rent'), iri('http://example.org/register#status'), iri('http://example.org/register#unknown'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#rent-high'), iri('http://example.org/register#value'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#raised-rent'), iri('http://example.org/register#value'), 750, iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#not-high'), iri('http://example.org/register#value'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#rent-class'), iri('http://example.org/register#value'), iri('http://example.org/register#high'), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#high-and-false'), iri('http://example.org/register#value'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#high-and-false'), iri('http://example.org/register#value'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#high-or-true'), iri('http://example.org/register#value'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#high-or-true'), iri('http://example.org/register#value'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#high-and-known'), iri('http://example.org/register#value'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#high-or-unknown'), iri('http://example.org/register#value'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#rent-equals-partner'), iri('http://example.org/register#value'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#lists-equal'), iri('http://example.org/register#value'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#list-in-lists'), iri('http://example.org/register#value'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#sets-equal'), iri('http://example.org/register#value'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), iri('http://example.org/register#completed-file'))
result_rdf(iri('http://example.org/register#lists-equal'), iri('http://example.org/register#lacks'), iri('http://example.org/register#rent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#list-in-lists'), iri('http://example.org/register#lacks'), iri('http://example.org/register#rent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#sets-equal'), iri('http://example.org/register#lacks'), iri('http://example.org/register#rent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#rent-high'), iri('http://example.org/register#lacks'), iri('http://example.org/register#rent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#raised-rent'), iri('http://example.org/register#lacks'), iri('http://example.org/register#rent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#not-high'), iri('http://example.org/register#lacks'), iri('http://example.org/register#rent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#rent-class'), iri('http://example.org/register#lacks'), iri('http://example.org/register#rent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#rent-equals-partner'), iri('http://example.org/register#lacks'), iri('http://example.org/register#rent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#rent-equals-partner'), iri('http://example.org/register#lacks'), iri('http://example.org/register#partner-rent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#high-and-known'), iri('http://example.org/register#lacks'), iri('http://example.org/register#rent'), iri('http://example.org/register#open-file'))
result_rdf(iri('http://example.org/register#high-or-unknown'), iri('http://example.org/register#lacks'), iri('http://example.org/register#rent'), iri('http://example.org/register#open-file'))

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
