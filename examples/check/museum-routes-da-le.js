// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'ruter', 'åbne døre', 'indgangen', 'gården', 'galleriet')
struct('le:answer', 'ruter', 'åbne døre', 'gården', 'østlige sal', 'vestlige sal')
struct('le:answer', 'ruter', 'åbne døre', 'galleriet', 'vestlige sal', 'atrium')
struct('le:answer', 'ruter', 'lukket atrium', 'indgangen', 'gården', 'galleriet')
struct('le:answer', 'ruter', 'lukket atrium', 'gården', 'østlige sal', 'vestlige sal')
struct('le:answer', 'ruter', 'lukket atrium', 'galleriet', 'vestlige sal', 'atrium')
struct('le:answer', 'adgang', 'åbne døre')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
