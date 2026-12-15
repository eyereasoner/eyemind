// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/fibonacci#f100'), iri('http://example.org/fibonacci#value'), 354224848179261915075, 'default_graph')
result_rdf(iri('http://example.org/fibonacci#f10'), iri('http://example.org/fibonacci#value'), 55, 'default_graph')
result_rdf(iri('http://example.org/fibonacci#f300'), iri('http://example.org/fibonacci#value'), 222232244629420445529739893461909967206666939096499764990979600, 'default_graph')
result_rdf(iri('http://example.org/fibonacci#cassini300'), iri('http://example.org/fibonacci#holds'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
