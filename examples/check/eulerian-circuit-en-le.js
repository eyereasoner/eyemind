// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'degrees', 'six vertices', 'v1', 4)
struct('le:answer', 'degrees', 'six vertices', 'v2', 4)
struct('le:answer', 'degrees', 'six vertices', 'v3', 4)
struct('le:answer', 'degrees', 'six vertices', 'v4', 4)
struct('le:answer', 'degrees', 'six vertices', 'v5', 2)
struct('le:answer', 'degrees', 'six vertices', 'v6', 4)
struct('le:answer', 'degrees', 'open chain', 'v1', 1)
struct('le:answer', 'degrees', 'open chain', 'v2', 2)
struct('le:answer', 'degrees', 'open chain', 'v3', 1)
struct('le:answer', 'degrees', 'two triangles', 'v1', 2)
struct('le:answer', 'degrees', 'two triangles', 'v2', 2)
struct('le:answer', 'degrees', 'two triangles', 'v3', 2)
struct('le:answer', 'degrees', 'two triangles', 'v4', 2)
struct('le:answer', 'degrees', 'two triangles', 'v5', 2)
struct('le:answer', 'degrees', 'two triangles', 'v6', 2)
struct('le:answer', 'circuits', 'six vertices', 'circuit exists')
struct('le:answer', 'circuits', 'open chain', 'odd degree')
struct('le:answer', 'circuits', 'two triangles', 'disconnected')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
