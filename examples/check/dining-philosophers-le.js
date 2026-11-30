// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'served', 'dinner', 'taking turns', 5)
struct('le:answer', 'served', 'dinner', 'everyone takes first', 0)
struct('le:answer', 'served', 'dinner', 'one pickup', 0)
struct('le:answer', 'verdicts', 'dinner', 'taking turns', 'everyone served')
struct('le:answer', 'verdicts', 'dinner', 'everyone takes first', 'deadlock')
struct('le:answer', 'verdicts', 'dinner', 'one pickup', 'can continue')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
