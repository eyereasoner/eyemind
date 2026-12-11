// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'grados', 'seis vértices', 'v1', 4)
struct('le:answer', 'grados', 'seis vértices', 'v2', 4)
struct('le:answer', 'grados', 'seis vértices', 'v3', 4)
struct('le:answer', 'grados', 'seis vértices', 'v4', 4)
struct('le:answer', 'grados', 'seis vértices', 'v5', 2)
struct('le:answer', 'grados', 'seis vértices', 'v6', 4)
struct('le:answer', 'grados', 'cadena abierta', 'v1', 1)
struct('le:answer', 'grados', 'cadena abierta', 'v2', 2)
struct('le:answer', 'grados', 'cadena abierta', 'v3', 1)
struct('le:answer', 'grados', 'dos triángulos', 'v1', 2)
struct('le:answer', 'grados', 'dos triángulos', 'v2', 2)
struct('le:answer', 'grados', 'dos triángulos', 'v3', 2)
struct('le:answer', 'grados', 'dos triángulos', 'v4', 2)
struct('le:answer', 'grados', 'dos triángulos', 'v5', 2)
struct('le:answer', 'grados', 'dos triángulos', 'v6', 2)
struct('le:answer', 'circuitos', 'seis vértices', 'existe circuito')
struct('le:answer', 'circuitos', 'cadena abierta', 'grado impar')
struct('le:answer', 'circuitos', 'dos triángulos', 'inconexo')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
