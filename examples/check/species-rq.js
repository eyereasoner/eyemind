// Checked answers: these follow from the input program and are every answer of its questions.
sparql_select(['class', 'animals'], [[iri('https://example.org/zoo#Animal'), 5], [iri('https://example.org/zoo#Mammal'), 3], [iri('https://example.org/zoo#Dog'), 2], [iri('https://example.org/zoo#Bird'), 1], [iri('https://example.org/zoo#Cat'), 1]])

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
