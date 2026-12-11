// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Konflikte', 'Türprotokoll', 4)
struct('le:answer', 'Konflikte', 'Türprotokoll', 5)
struct('le:answer', 'Änderungen', 'Türprotokoll', 5, 5, 'eingetreten')
struct('le:answer', 'Änderungen', 'Türprotokoll', 6, 6, 'eingetreten')
struct('le:answer', 'Änderungen', 'Türprotokoll', 5, 2, 'verfallen')
struct('le:answer', 'Änderungen', 'Türprotokoll', 6, 3, 'verfallen')
struct('le:answer', 'Urteile', 'Türprotokoll', 5, 'geschlossen')
struct('le:answer', 'Urteile', 'Türprotokoll', 6, 'geschlossen')
struct('le:answer', 'Urteile', 'Türprotokoll', 4, 'unentschieden')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
