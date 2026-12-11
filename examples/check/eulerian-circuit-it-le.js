// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'gradi', 'sei vertici', 'v1', 4)
struct('le:answer', 'gradi', 'sei vertici', 'v2', 4)
struct('le:answer', 'gradi', 'sei vertici', 'v3', 4)
struct('le:answer', 'gradi', 'sei vertici', 'v4', 4)
struct('le:answer', 'gradi', 'sei vertici', 'v5', 2)
struct('le:answer', 'gradi', 'sei vertici', 'v6', 4)
struct('le:answer', 'gradi', 'catena aperta', 'v1', 1)
struct('le:answer', 'gradi', 'catena aperta', 'v2', 2)
struct('le:answer', 'gradi', 'catena aperta', 'v3', 1)
struct('le:answer', 'gradi', 'due triangoli', 'v1', 2)
struct('le:answer', 'gradi', 'due triangoli', 'v2', 2)
struct('le:answer', 'gradi', 'due triangoli', 'v3', 2)
struct('le:answer', 'gradi', 'due triangoli', 'v4', 2)
struct('le:answer', 'gradi', 'due triangoli', 'v5', 2)
struct('le:answer', 'gradi', 'due triangoli', 'v6', 2)
struct('le:answer', 'circuiti', 'sei vertici', 'circuito presente')
struct('le:answer', 'circuiti', 'catena aperta', 'grado dispari')
struct('le:answer', 'circuiti', 'due triangoli', 'non connesso')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
