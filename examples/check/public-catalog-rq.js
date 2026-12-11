// Checked answers: these follow from the input program and are every answer of its questions.
sparql_triple(iri('https://example.org/catalog#harborMap'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://schema.org/CreativeWork'))
sparql_triple(iri('https://example.org/catalog#dockInterview'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://schema.org/CreativeWork'))
sparql_triple(iri('https://example.org/catalog#harborMap'), iri('https://schema.org/name'), literal('Harbor map', datatype('http://www.w3.org/2001/XMLSchema#string')))
sparql_triple(iri('https://example.org/catalog#dockInterview'), iri('https://schema.org/name'), literal('Dockside interview', datatype('http://www.w3.org/2001/XMLSchema#string')))
sparql_triple(iri('https://example.org/catalog#harborMap'), iri('https://schema.org/url'), iri('https://example.org/library/harbor-map'))

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
