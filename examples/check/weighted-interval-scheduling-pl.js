// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:check', 6)
struct('$pl:answer', 1, ['candidate_count', 8])
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 5)
struct('$pl:check', 9)
struct('$pl:answer', 1, ['best_value', 13])
struct('$pl:check', 2)
struct('$pl:answer', 1, ['chosen_interval', interval(1, 1, 4, 5)])
struct('$pl:answer', 1, ['chosen_interval', interval(4, 4, 7, 4)])
struct('$pl:answer', 1, ['chosen_interval', interval(8, 8, 11, 4)])
struct('$pl:check', 7)
struct('$pl:check', 8)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
