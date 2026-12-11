// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:check', 2)
struct('$pl:answer', 1, [3, 3.145238095238])
struct('$pl:answer', 1, [7, 3.142071817072])
struct('$pl:answer', 1, [11, 3.141736099261])
struct('$pl:check', 4)
struct('$pl:check', 3)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
