// Checked answers: these follow from the input program and are every answer of its questions.
sparql_select(['manager', 'people', 'names'], [[iri('https://example.org/org#ada'), 6, literal('Alan, Barbara, Dennis, Grace, Ken, Linus', datatype('http://www.w3.org/2001/XMLSchema#string'))], [iri('https://example.org/org#grace'), 3, literal('Alan, Barbara, Dennis', datatype('http://www.w3.org/2001/XMLSchema#string'))], [iri('https://example.org/org#alan'), 1, literal('Dennis', datatype('http://www.w3.org/2001/XMLSchema#string'))]])

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
