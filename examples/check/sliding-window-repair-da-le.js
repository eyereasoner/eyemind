// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'konflikter', 'dørlog', 4)
struct('le:answer', 'konflikter', 'dørlog', 5)
struct('le:answer', 'ændringer', 'dørlog', 5, 5, 'tilføjet')
struct('le:answer', 'ændringer', 'dørlog', 6, 6, 'tilføjet')
struct('le:answer', 'ændringer', 'dørlog', 5, 2, 'udløbet')
struct('le:answer', 'ændringer', 'dørlog', 6, 3, 'udløbet')
struct('le:answer', 'vurderinger', 'dørlog', 5, 'lukket')
struct('le:answer', 'vurderinger', 'dørlog', 6, 'lukket')
struct('le:answer', 'vurderinger', 'dørlog', 4, 'uafgjort')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
