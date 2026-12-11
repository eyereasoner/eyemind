// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'routes', 'all doors open', 'the entrance', 'the courtyard', 'the gallery')
struct('le:answer', 'routes', 'all doors open', 'the courtyard', 'the east hall', 'the west hall')
struct('le:answer', 'routes', 'all doors open', 'the gallery', 'the west hall', 'the atrium')
struct('le:answer', 'routes', 'atrium door closed', 'the entrance', 'the courtyard', 'the gallery')
struct('le:answer', 'routes', 'atrium door closed', 'the courtyard', 'the east hall', 'the west hall')
struct('le:answer', 'routes', 'atrium door closed', 'the gallery', 'the west hall', 'the atrium')
struct('le:answer', 'access', 'all doors open')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
