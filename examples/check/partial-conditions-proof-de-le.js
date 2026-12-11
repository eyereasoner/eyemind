// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Ada', 'Ada', 'älter-als-65', 'Geburtsdatum')
struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Ada', 'Ada', 'Einkommen-unter-Grenze', 'Einkommensangabe')
struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Bo', 'Bo', 'älter-als-65', 'Beweisbestätigung')
struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Bo', 'Bo', 'Einkommen-unter-Grenze', 'Beweisbestätigung')
struct('le:answer', 'Ermäßigungspass', 'Probeanträge', 'Antrag-Ada', 'Ada')
struct('le:answer', 'Ermäßigungspass', 'Probeanträge', 'Antrag-Bo', 'Bo')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
