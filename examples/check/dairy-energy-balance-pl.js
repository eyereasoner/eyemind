// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['early_lactation', -43.5, 26.40625, 'negative'])
struct('$pl:answer', 1, ['mid_lactation', 7.05, 30.203125, 'near'])
struct('$pl:answer', 1, ['late_lactation', 20.4, 24.375, 'positive'])
struct('$pl:answer', 1, ['pasture', -8.0, 11.5, 'near'])
struct('$pl:check', 2)
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 5)
struct('$pl:check', 6)
struct('$pl:check', 7)
struct('$pl:check', 8)
struct('$pl:check', 9)
struct('$pl:check', 10)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
