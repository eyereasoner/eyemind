// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'tensões', 'cargas', 'prateleira leve', 8333.333333333334)
struct('le:answer', 'tensões', 'cargas', 'viga do piso', 11250)
struct('le:answer', 'tensões', 'cargas', 'viga sobrecarregada', 22500)
struct('le:answer', 'tensões', 'cargas', 'viga mais alta', 5000)
struct('le:answer', 'veredictos', 'cargas', 'prateleira leve', 'dentro do limite')
struct('le:answer', 'veredictos', 'cargas', 'viga do piso', 'dentro do limite')
struct('le:answer', 'veredictos', 'cargas', 'viga mais alta', 'dentro do limite')
struct('le:answer', 'veredictos', 'cargas', 'viga sobrecarregada', 'acima do limite')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
