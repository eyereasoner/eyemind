// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'degrés', 'six sommets', 'v1', 4)
struct('le:answer', 'degrés', 'six sommets', 'v2', 4)
struct('le:answer', 'degrés', 'six sommets', 'v3', 4)
struct('le:answer', 'degrés', 'six sommets', 'v4', 4)
struct('le:answer', 'degrés', 'six sommets', 'v5', 2)
struct('le:answer', 'degrés', 'six sommets', 'v6', 4)
struct('le:answer', 'degrés', 'chaîne ouverte', 'v1', 1)
struct('le:answer', 'degrés', 'chaîne ouverte', 'v2', 2)
struct('le:answer', 'degrés', 'chaîne ouverte', 'v3', 1)
struct('le:answer', 'degrés', 'deux triangles', 'v1', 2)
struct('le:answer', 'degrés', 'deux triangles', 'v2', 2)
struct('le:answer', 'degrés', 'deux triangles', 'v3', 2)
struct('le:answer', 'degrés', 'deux triangles', 'v4', 2)
struct('le:answer', 'degrés', 'deux triangles', 'v5', 2)
struct('le:answer', 'degrés', 'deux triangles', 'v6', 2)
struct('le:answer', 'circuits', 'six sommets', 'circuit présent')
struct('le:answer', 'circuits', 'chaîne ouverte', 'degré impair')
struct('le:answer', 'circuits', 'deux triangles', 'non connexe')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
