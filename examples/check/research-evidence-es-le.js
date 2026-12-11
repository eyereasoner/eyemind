// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'informes', 'registro de publicaciones', 'informe-piloto', 'enfriamiento', 'piloto-tejado', date(2026, 2, 10))
struct('le:answer', 'informes', 'registro de publicaciones', 'informe-piloto', 'enfriamiento', 'piloto-tejado', date(2026, 3, 10))
struct('le:answer', 'informes', 'registro de publicaciones', 'informe-de-replicación', 'efecto-incierto', 'replicación-tejado', date(2026, 3, 10))
struct('le:answer', 'informes', 'registro de publicaciones', 'informe-piloto', 'enfriamiento', 'piloto-tejado', date(2026, 4, 10))
struct('le:answer', 'informes', 'registro de publicaciones', 'informe-corregido', 'enfriamiento', 'replicación-tejado', date(2026, 4, 10))
struct('le:answer', 'valoraciones', 'registro de publicaciones', date(2026, 1, 31), 'sin-hallazgos')
struct('le:answer', 'valoraciones', 'registro de publicaciones', date(2026, 2, 10), 'apoyo-preliminar')
struct('le:answer', 'valoraciones', 'registro de publicaciones', date(2026, 3, 10), 'hallazgos-mixtos')
struct('le:answer', 'valoraciones', 'registro de publicaciones', date(2026, 4, 10), 'apoyo-replicado')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
