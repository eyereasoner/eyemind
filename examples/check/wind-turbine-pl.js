// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:check', 5)
struct('$pl:check', 7)
struct('$pl:answer', 1, ['t456', 'problem_based_maintenance'])
struct('$pl:answer', 1, ['t789', 'problem_based_maintenance'])
struct('$pl:answer', 1, ['t456', 'time_based_maintenance'])
struct('$pl:answer', 1, ['t456', 'age_based_maintenance'])
struct('$pl:answer', 1, ['t456', 'performance_based_maintenance'])
struct('$pl:answer', 1, ['t101', 'performance_based_maintenance'])
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 6)
struct('$pl:check', 8)
struct('$pl:check', 9)
struct('$pl:check', 10)
struct('$pl:check', 11)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
