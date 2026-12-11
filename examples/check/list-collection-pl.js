// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['alpha', [item('bolts', 4), item('bolts', 4), item('nuts', 4)]])
struct('$pl:answer', 1, ['beta', [item('washers', 12)]])
struct('$pl:answer', 1, ['empty', []])
struct('$pl:answer', 2, [[4, 4, 4]])
struct('$pl:check', 5)
struct('$pl:check', 6)
struct('$pl:check', 7)
struct('$pl:check', 4)
struct('$pl:answer', 3, ['alpha', []])
struct('$pl:answer', 3, ['beta', [item('washers', 12)]])
struct('$pl:answer', 3, ['empty', []])
struct('$pl:check', 8)
struct('$pl:check', 9)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
