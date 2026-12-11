// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'masse', 'laboratorio', 'acqua', 18015)
struct('le:answer', 'masse', 'laboratorio', 'anidride carbonica', 44009)
struct('le:answer', 'masse', 'laboratorio', 'metano', 16043)
struct('le:answer', 'masse', 'laboratorio', 'ammoniaca', 17031)
struct('le:answer', 'masse', 'laboratorio', 'cloruro di sodio', 58443)
struct('le:answer', 'masse', 'laboratorio', 'glucosio', 180156)
struct('le:answer', 'ossigeno', 'laboratorio', 888, 'acqua')
struct('le:answer', 'ossigeno', 'laboratorio', 727, 'anidride carbonica')
struct('le:answer', 'ossigeno', 'laboratorio', 532, 'glucosio')
struct('le:answer', 'più-leggeri', 'laboratorio', 'metano')
struct('le:answer', 'più-leggeri', 'laboratorio', 'ammoniaca')
struct('le:answer', 'più-pesante', 'laboratorio', 'glucosio')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
