// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Flächen', 'Seiten', 'rechtwinklig', 6.0)
struct('le:answer', 'Flächen', 'Seiten', 'gleichseitig', 0.4330127018922193)
struct('le:answer', 'Flächen', 'Seiten', 'gleichschenklig', 12.0)
struct('le:answer', 'Flächen', 'Seiten', 'ungleichseitig', 26.832815729997478)
struct('le:answer', 'Flächen', 'Seiten', 'kollinear', 0.0)
struct('le:answer', 'Flächen', 'Seiten', 'gebrochene Seiten', 5.84605155211618)
struct('le:answer', 'Prüfungen', 'Seiten', 'rechtwinklig')
struct('le:answer', 'Prüfungen', 'Seiten', 'gleichseitig')
struct('le:answer', 'Prüfungen', 'Seiten', 'gleichschenklig')
struct('le:answer', 'Prüfungen', 'Seiten', 'ungleichseitig')
struct('le:answer', 'Prüfungen', 'Seiten', 'kollinear')
struct('le:answer', 'Prüfungen', 'Seiten', 'gebrochene Seiten')
struct('le:answer', 'Status', 'Seiten', 'rechtwinklig', 'gültig')
struct('le:answer', 'Status', 'Seiten', 'gleichseitig', 'gültig')
struct('le:answer', 'Status', 'Seiten', 'gleichschenklig', 'gültig')
struct('le:answer', 'Status', 'Seiten', 'ungleichseitig', 'gültig')
struct('le:answer', 'Status', 'Seiten', 'gebrochene Seiten', 'gültig')
struct('le:answer', 'Status', 'Seiten', 'kollinear', 'entartet')
struct('le:answer', 'Status', 'Seiten', 'zu lang', 'ungültig')
struct('le:answer', 'Status', 'Seiten', 'Nullseite', 'ungültig')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
