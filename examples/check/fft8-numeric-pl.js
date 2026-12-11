// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, [[c(28.0, 0.0), c(-4.0, 9.65685425), c(-4.0, 4.0), c(-4.0, 1.65685425), c(-4.0, 0.0), c(-4.0, -1.65685425), c(-4.0, -4.0), c(-4.0, -9.65685425)]])
struct('$pl:answer', 2, [[c(0.0, 0.0), c(0.0, 0.0), c(0.0, 0.0), c(0.0, 0.0), c(8.0, 0.0), c(0.0, 0.0), c(0.0, 0.0), c(0.0, 0.0)]])
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 5)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
