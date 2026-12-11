// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'conflictos', 'registro de la puerta', 4)
struct('le:answer', 'conflictos', 'registro de la puerta', 5)
struct('le:answer', 'cambios', 'registro de la puerta', 5, 5, 'incluido')
struct('le:answer', 'cambios', 'registro de la puerta', 6, 6, 'incluido')
struct('le:answer', 'cambios', 'registro de la puerta', 5, 2, 'vencido')
struct('le:answer', 'cambios', 'registro de la puerta', 6, 3, 'vencido')
struct('le:answer', 'veredictos', 'registro de la puerta', 5, 'cerrada')
struct('le:answer', 'veredictos', 'registro de la puerta', 6, 'cerrada')
struct('le:answer', 'veredictos', 'registro de la puerta', 4, 'indeterminado')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
