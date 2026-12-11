// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Punktzahlen', 'Prüfliste', 'Beispiel', 3)
struct('le:answer', 'Punktzahlen', 'Prüfliste', 'Knapp', 2)
struct('le:answer', 'Punktzahlen', 'Prüfliste', 'Vollständig', 5)
struct('le:answer', 'Punktzahlen', 'Prüfliste', 'Leer', 0)
struct('le:answer', 'Geeignet', 'Prüfliste', 'Beispiel')
struct('le:answer', 'Geeignet', 'Prüfliste', 'Vollständig')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
