// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Prüfung', 'Diemen', 'dossier-Diemen')
struct('le:answer', 'Prüfung', 'Kategorie-1', 'dossier-lichter')
struct('le:answer', 'Maßnahme', 'Diemen', 'dossier-Diemen', 'Diemen art. 9', 30, 1)
struct('le:answer', 'Maßnahme', 'Kategorie-1', 'dossier-lichter', 'Diemen art. 9', 5, 1)
struct('le:answer', 'Kürzung', 'Diemen', 'dossier-Diemen', 3275130)
struct('le:answer', 'Kürzung', 'Kategorie-1', 'dossier-lichter', 545855)
struct('le:answer', 'Leistung', 'Diemen', 'dossier-Diemen', 7641970)
struct('le:answer', 'Leistung', 'Kategorie-1', 'dossier-lichter', 10371245)
struct('le:answer', 'Begründung', 'Diemen', 'dossier-Diemen', 'Awb 3:46')
struct('le:answer', 'Begründung', 'Kategorie-1', 'dossier-lichter', 'Awb 3:46')
struct('le:answer', 'Widerspruch', 'Diemen', 'dossier-Diemen', 6, 'Awb 6:7')
struct('le:answer', 'Widerspruch', 'Kategorie-1', 'dossier-lichter', 6, 'Awb 6:7')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
