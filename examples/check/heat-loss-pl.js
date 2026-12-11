// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['wall1', 25.0])
struct('$pl:answer', 2, ['wall1', 0.020833333333333332])
struct('$pl:answer', 3, ['wall1', 1200.0])
struct('$pl:answer', 4, ['wall1', 'high_heat_loss'])
struct('$pl:check', 5)
struct('$pl:check', 6)
struct('$pl:check', 7)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
