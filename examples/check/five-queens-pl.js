// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, [[2, 4, 1, 3, 5]])
struct('$pl:answer', 1, [[3, 1, 4, 2, 5]])
struct('$pl:answer', 1, [[1, 3, 5, 2, 4]])
struct('$pl:answer', 1, [[2, 5, 3, 1, 4]])
struct('$pl:answer', 1, [[1, 4, 2, 5, 3]])
struct('$pl:answer', 1, [[5, 2, 4, 1, 3]])
struct('$pl:answer', 1, [[4, 1, 3, 5, 2]])
struct('$pl:answer', 1, [[5, 3, 1, 4, 2]])
struct('$pl:answer', 1, [[3, 5, 2, 4, 1]])
struct('$pl:answer', 1, [[4, 2, 5, 3, 1]])
struct('$pl:answer', 2, [[[1, 3, 5, 2, 4], [1, 4, 2, 5, 3], [2, 4, 1, 3, 5], [2, 5, 3, 1, 4], [3, 1, 4, 2, 5], [3, 5, 2, 4, 1], [4, 1, 3, 5, 2], [4, 2, 5, 3, 1], [5, 2, 4, 1, 3], [5, 3, 1, 4, 2]], 10])

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
