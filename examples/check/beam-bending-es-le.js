// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'tensiones', 'cargas', 'estante ligero', 8333.333333333334)
struct('le:answer', 'tensiones', 'cargas', 'viga del suelo', 11250)
struct('le:answer', 'tensiones', 'cargas', 'viga sobrecargada', 22500)
struct('le:answer', 'tensiones', 'cargas', 'viga más alta', 5000)
struct('le:answer', 'veredictos', 'cargas', 'estante ligero', 'dentro del límite')
struct('le:answer', 'veredictos', 'cargas', 'viga del suelo', 'dentro del límite')
struct('le:answer', 'veredictos', 'cargas', 'viga más alta', 'dentro del límite')
struct('le:answer', 'veredictos', 'cargas', 'viga sobrecargada', 'por encima del límite')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
