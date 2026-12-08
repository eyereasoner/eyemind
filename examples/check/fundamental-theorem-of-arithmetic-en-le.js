// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'factorizations', 'integers', 1, [], 1)
struct('le:answer', 'factorizations', 'integers', 49, [[7, 2]], 3)
struct('le:answer', 'factorizations', 'integers', 97, [[97, 1]], 2)
struct('le:answer', 'factorizations', 'integers', 360, [[2, 3], [3, 2], [5, 1]], 24)
struct('le:answer', 'factorizations', 'integers', 10403, [[101, 1], [103, 1]], 4)
struct('le:answer', 'factorizations', 'integers', 12157665459056928801, [[3, 40]], 41)

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
