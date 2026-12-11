// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'grader', 'seks knuder', 'v1', 4)
struct('le:answer', 'grader', 'seks knuder', 'v2', 4)
struct('le:answer', 'grader', 'seks knuder', 'v3', 4)
struct('le:answer', 'grader', 'seks knuder', 'v4', 4)
struct('le:answer', 'grader', 'seks knuder', 'v5', 2)
struct('le:answer', 'grader', 'seks knuder', 'v6', 4)
struct('le:answer', 'grader', 'åben kæde', 'v1', 1)
struct('le:answer', 'grader', 'åben kæde', 'v2', 2)
struct('le:answer', 'grader', 'åben kæde', 'v3', 1)
struct('le:answer', 'grader', 'to trekanter', 'v1', 2)
struct('le:answer', 'grader', 'to trekanter', 'v2', 2)
struct('le:answer', 'grader', 'to trekanter', 'v3', 2)
struct('le:answer', 'grader', 'to trekanter', 'v4', 2)
struct('le:answer', 'grader', 'to trekanter', 'v5', 2)
struct('le:answer', 'grader', 'to trekanter', 'v6', 2)
struct('le:answer', 'kredse', 'seks knuder', 'kreds findes')
struct('le:answer', 'kredse', 'åben kæde', 'ulige grad')
struct('le:answer', 'kredse', 'to trekanter', 'ikke sammenhængende')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
