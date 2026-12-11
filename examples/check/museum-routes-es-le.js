// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'recorridos', 'puertas abiertas', 'entrada', 'patio', 'galería')
struct('le:answer', 'recorridos', 'puertas abiertas', 'patio', 'sala este', 'sala oeste')
struct('le:answer', 'recorridos', 'puertas abiertas', 'galería', 'sala oeste', 'atrio')
struct('le:answer', 'recorridos', 'atrio cerrado', 'entrada', 'patio', 'galería')
struct('le:answer', 'recorridos', 'atrio cerrado', 'patio', 'sala este', 'sala oeste')
struct('le:answer', 'recorridos', 'atrio cerrado', 'galería', 'sala oeste', 'atrio')
struct('le:answer', 'acceso', 'puertas abiertas')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
