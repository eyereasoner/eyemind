// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'masas', 'laboratorio', 'agua', 18015)
struct('le:answer', 'masas', 'laboratorio', 'dióxido de carbono', 44009)
struct('le:answer', 'masas', 'laboratorio', 'metano', 16043)
struct('le:answer', 'masas', 'laboratorio', 'amoníaco', 17031)
struct('le:answer', 'masas', 'laboratorio', 'cloruro de sodio', 58443)
struct('le:answer', 'masas', 'laboratorio', 'glucosa', 180156)
struct('le:answer', 'oxígeno', 'laboratorio', 888, 'agua')
struct('le:answer', 'oxígeno', 'laboratorio', 727, 'dióxido de carbono')
struct('le:answer', 'oxígeno', 'laboratorio', 532, 'glucosa')
struct('le:answer', 'más-ligeros', 'laboratorio', 'metano')
struct('le:answer', 'más-ligeros', 'laboratorio', 'amoníaco')
struct('le:answer', 'más-pesado', 'laboratorio', 'glucosa')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
