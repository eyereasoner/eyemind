// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'fundamentos', 'solicitudes ficticias', 'solicitud-Ada', 'Ada', 'mayor-de-65', 'fecha-de-nacimiento')
struct('le:answer', 'fundamentos', 'solicitudes ficticias', 'solicitud-Ada', 'Ada', 'ingresos-bajo-límite', 'dato-de-ingresos')
struct('le:answer', 'fundamentos', 'solicitudes ficticias', 'solicitud-Bo', 'Bo', 'mayor-de-65', 'confirmación-de-prueba')
struct('le:answer', 'fundamentos', 'solicitudes ficticias', 'solicitud-Bo', 'Bo', 'ingresos-bajo-límite', 'confirmación-de-prueba')
struct('le:answer', 'tarjeta de descuento', 'solicitudes ficticias', 'solicitud-Ada', 'Ada')
struct('le:answer', 'tarjeta de descuento', 'solicitudes ficticias', 'solicitud-Bo', 'Bo')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
