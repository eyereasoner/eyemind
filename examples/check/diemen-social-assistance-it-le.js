// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'verifica', 'Diemen', 'dossier-Diemen')
struct('le:answer', 'verifica', 'categoria-1', 'dossier-lichter')
struct('le:answer', 'misura', 'Diemen', 'dossier-Diemen', 'Diemen art. 9', 30, 1)
struct('le:answer', 'misura', 'categoria-1', 'dossier-lichter', 'Diemen art. 9', 5, 1)
struct('le:answer', 'riduzione', 'Diemen', 'dossier-Diemen', 3275130)
struct('le:answer', 'riduzione', 'categoria-1', 'dossier-lichter', 545855)
struct('le:answer', 'prestazione', 'Diemen', 'dossier-Diemen', 7641970)
struct('le:answer', 'prestazione', 'categoria-1', 'dossier-lichter', 10371245)
struct('le:answer', 'motivazione', 'Diemen', 'dossier-Diemen', 'Awb 3:46')
struct('le:answer', 'motivazione', 'categoria-1', 'dossier-lichter', 'Awb 3:46')
struct('le:answer', 'opposizione', 'Diemen', 'dossier-Diemen', 6, 'Awb 6:7')
struct('le:answer', 'opposizione', 'categoria-1', 'dossier-lichter', 6, 'Awb 6:7')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
