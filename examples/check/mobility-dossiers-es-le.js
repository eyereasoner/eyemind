// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'puntuaciones', 'dossier-Zoë', 'dossier-Zoë', 'distancia de marcha', 3)
struct('le:answer', 'puntuaciones', 'dossier-Zoë', 'dossier-Zoë', 'desplazamiento autónomo', 2)
struct('le:answer', 'puntuaciones', 'dossier-Zoë', 'dossier-Zoë', 'uso del transporte', 1)
struct('le:answer', 'puntuaciones', 'dossier-Milan', 'dossier-Milan', 'distancia de marcha', 4)
struct('le:answer', 'puntuaciones', 'dossier-Milan', 'dossier-Milan', 'desplazamiento autónomo', 3)
struct('le:answer', 'puntuaciones', 'dossier-Samira', 'dossier-Samira', 'distancia de marcha', 1)
struct('le:answer', 'puntuaciones', 'dossier-Samira', 'dossier-Samira', 'desplazamiento autónomo', 2)
struct('le:answer', 'puntuaciones', 'dossier-Samira', 'dossier-Samira', 'uso del transporte', 3)
struct('le:answer', 'puntuaciones-que-faltan', 'dossier-Milan', 'dossier-Milan', 'Tarjeta Europea de Discapacidad', 'uso del transporte')
struct('le:answer', 'evaluación', 'dossier-Zoë', 'dossier-Zoë', 'Tarjeta Europea de Discapacidad', 'no apto')
struct('le:answer', 'evaluación', 'dossier-Zoë', 'dossier-Zoë', 'plaza de aparcamiento reservada', 'apto')
struct('le:answer', 'evaluación', 'dossier-Milan', 'dossier-Milan', 'Tarjeta Europea de Discapacidad', 'incompleto')
struct('le:answer', 'evaluación', 'dossier-Milan', 'dossier-Milan', 'plaza de aparcamiento reservada', 'apto')
struct('le:answer', 'evaluación', 'dossier-Samira', 'dossier-Samira', 'plaza de aparcamiento reservada', 'no apto')
struct('le:answer', 'evaluación', 'dossier-Samira', 'dossier-Samira', 'Tarjeta Europea de Discapacidad', 'apto')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
