// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, [1])
struct('$pl:answer', 2, [1])
struct('$pl:answer', 8, [1.0])
struct('$pl:check', 12)
struct('$pl:answer', 3, [1])
struct('$pl:answer', 4, [2])
struct('$pl:answer', 5, [2])
struct('$pl:check', 13)
struct('$pl:answer', 9, [1.3333333333333333])
struct('$pl:answer', 6, [70748973084])
struct('$pl:check', 14)
struct('$pl:answer', 10, [1.324717957244746])
struct('$pl:answer', 7, [19834325738278984504790864536272129])
struct('$pl:check', 15)
struct('$pl:answer', 11, [1.324717957244746])
struct('$pl:check', 17)
struct('$pl:check', 16)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
