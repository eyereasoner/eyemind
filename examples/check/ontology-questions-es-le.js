// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'preguntas', 'catálogo de investigación', ['instancias de', iri('https://example.org/research-catalog#Study')], 'individuos')
struct('le:answer', 'preguntas', 'catálogo de investigación', ['instancias de', iri('https://example.org/research-catalog#Replication')], 'individuos')
struct('le:answer', 'preguntas', 'catálogo de investigación', ['instancias de', iri('https://example.org/research-catalog#Dataset')], 'individuos')
struct('le:answer', 'preguntas', 'catálogo de investigación', ['distinguir', iri('https://example.org/research-catalog#Replication'), iri('https://example.org/research-catalog#Study')], 'definición')
struct('le:answer', 'preguntas', 'catálogo de investigación', ['pares relacionados', iri('https://example.org/research-catalog#Study'), iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#Dataset')], 'pares')
struct('le:answer', 'preguntas', 'catálogo de investigación', ['enlaces inversos', iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#usedBy')], 'pares correspondientes')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
