// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'konflikter', 'dørlogg', 4)
struct('le:answer', 'konflikter', 'dørlogg', 5)
struct('le:answer', 'endringer', 'dørlogg', 5, 5, 'lagt til')
struct('le:answer', 'endringer', 'dørlogg', 6, 6, 'lagt til')
struct('le:answer', 'endringer', 'dørlogg', 5, 2, 'utløpt')
struct('le:answer', 'endringer', 'dørlogg', 6, 3, 'utløpt')
struct('le:answer', 'vurderinger', 'dørlogg', 5, 'lukket')
struct('le:answer', 'vurderinger', 'dørlogg', 6, 'lukket')
struct('le:answer', 'vurderinger', 'dørlogg', 4, 'uavklart')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
