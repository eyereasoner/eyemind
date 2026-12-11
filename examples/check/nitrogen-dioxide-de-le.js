// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Überschreitungen', iri('https://example.org/lucht/stationsplein'), 8, 5)
struct('le:answer', 'Überschreitungen', iri('https://example.org/lucht/stationsplein'), 9, 31)
struct('le:answer', 'Überschreitungen', iri('https://example.org/lucht/havenkade'), 9, 14)
struct('le:answer', 'Überschreitungen', iri('https://example.org/lucht/havenkade'), 10, 2)
struct('le:answer', 'Anzahlen', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'Anzahlen', iri('https://example.org/lucht/parkweg'), 0)
struct('le:answer', 'Anzahlen', iri('https://example.org/lucht/havenkade'), 2)
struct('le:answer', 'Höchstwerte', iri('https://example.org/lucht/stationsplein'), 231)
struct('le:answer', 'Höchstwerte', iri('https://example.org/lucht/parkweg'), 81)
struct('le:answer', 'Höchstwerte', iri('https://example.org/lucht/havenkade'), 214)
struct('le:answer', 'fehlend', iri('https://example.org/lucht/stationsplein'), 10, 'Wartung')
struct('le:answer', 'fehlend', iri('https://example.org/lucht/parkweg'), 9, 'unbekannt')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
