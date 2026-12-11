// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'overschrijdingen', iri('https://example.org/lucht/stationsplein'), 8, 5)
struct('le:answer', 'overschrijdingen', iri('https://example.org/lucht/stationsplein'), 9, 31)
struct('le:answer', 'overschrijdingen', iri('https://example.org/lucht/havenkade'), 9, 14)
struct('le:answer', 'overschrijdingen', iri('https://example.org/lucht/havenkade'), 10, 2)
struct('le:answer', 'aantallen', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'aantallen', iri('https://example.org/lucht/parkweg'), 0)
struct('le:answer', 'aantallen', iri('https://example.org/lucht/havenkade'), 2)
struct('le:answer', 'hoogste', iri('https://example.org/lucht/stationsplein'), 231)
struct('le:answer', 'hoogste', iri('https://example.org/lucht/parkweg'), 81)
struct('le:answer', 'hoogste', iri('https://example.org/lucht/havenkade'), 214)
struct('le:answer', 'ontbrekend', iri('https://example.org/lucht/stationsplein'), 10, 'onderhoud')
struct('le:answer', 'ontbrekend', iri('https://example.org/lucht/parkweg'), 9, 'onbekend')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
