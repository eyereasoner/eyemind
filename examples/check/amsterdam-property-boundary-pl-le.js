// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'braki', 'drzewa', 'drzewo-centrum', 'dopuszczalność', 'zgoda-sąsiada')
struct('le:answer', 'braki', 'drzewa', 'drzewo-centrum', 'prawo-sprzeciwu', 'wyższe-niż-mur-graniczny')
struct('le:answer', 'braki', 'drzewa', 'drzewo-centrum', 'odszkodowanie', 'data-wezwania')
struct('le:answer', 'braki', 'drzewa', 'drzewo-zewnętrzne', 'dopuszczalność', 'zgoda-sąsiada')
struct('le:answer', 'braki', 'drzewa', 'drzewo-zewnętrzne', 'prawo-sprzeciwu', 'wyższe-niż-mur-graniczny')
struct('le:answer', 'braki', 'drzewa', 'drzewo-zewnętrzne', 'odszkodowanie', 'data-wezwania')
struct('le:answer', 'centymetry', 'drzewa', 'drzewo-centrum', 100, 'fictieve APV 2.75')
struct('le:answer', 'centymetry', 'drzewa', 'drzewo-zewnętrzne', 200, 'BW 5:42 lid 2')
struct('le:answer', 'metry', 'drzewa', 'drzewo-centrum', 1)
struct('le:answer', 'metry', 'drzewa', 'drzewo-zewnętrzne', 2)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
