// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'grader', 'sex noder', 'v1', 4)
struct('le:answer', 'grader', 'sex noder', 'v2', 4)
struct('le:answer', 'grader', 'sex noder', 'v3', 4)
struct('le:answer', 'grader', 'sex noder', 'v4', 4)
struct('le:answer', 'grader', 'sex noder', 'v5', 2)
struct('le:answer', 'grader', 'sex noder', 'v6', 4)
struct('le:answer', 'grader', 'öppen kedja', 'v1', 1)
struct('le:answer', 'grader', 'öppen kedja', 'v2', 2)
struct('le:answer', 'grader', 'öppen kedja', 'v3', 1)
struct('le:answer', 'grader', 'två trianglar', 'v1', 2)
struct('le:answer', 'grader', 'två trianglar', 'v2', 2)
struct('le:answer', 'grader', 'två trianglar', 'v3', 2)
struct('le:answer', 'grader', 'två trianglar', 'v4', 2)
struct('le:answer', 'grader', 'två trianglar', 'v5', 2)
struct('le:answer', 'grader', 'två trianglar', 'v6', 2)
struct('le:answer', 'kretsar', 'sex noder', 'krets finns')
struct('le:answer', 'kretsar', 'öppen kedja', 'udda grad')
struct('le:answer', 'kretsar', 'två trianglar', 'osammanhängande')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
