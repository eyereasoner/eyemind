// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'domande', 'catalogo di ricerca', ['istanze di', iri('https://example.org/research-catalog#Study')], 'individui')
struct('le:answer', 'domande', 'catalogo di ricerca', ['istanze di', iri('https://example.org/research-catalog#Replication')], 'individui')
struct('le:answer', 'domande', 'catalogo di ricerca', ['istanze di', iri('https://example.org/research-catalog#Dataset')], 'individui')
struct('le:answer', 'domande', 'catalogo di ricerca', ['distinguere', iri('https://example.org/research-catalog#Replication'), iri('https://example.org/research-catalog#Study')], 'definizione')
struct('le:answer', 'domande', 'catalogo di ricerca', ['coppie collegate', iri('https://example.org/research-catalog#Study'), iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#Dataset')], 'coppie')
struct('le:answer', 'domande', 'catalogo di ricerca', ['collegamenti inversi', iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#usedBy')], 'coppie corrispondenti')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
