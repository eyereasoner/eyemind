// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Fragen', 'Forschungskatalog', ['Instanzen von', iri('https://example.org/research-catalog#Study')], 'Individuen')
struct('le:answer', 'Fragen', 'Forschungskatalog', ['Instanzen von', iri('https://example.org/research-catalog#Replication')], 'Individuen')
struct('le:answer', 'Fragen', 'Forschungskatalog', ['Instanzen von', iri('https://example.org/research-catalog#Dataset')], 'Individuen')
struct('le:answer', 'Fragen', 'Forschungskatalog', ['unterscheiden', iri('https://example.org/research-catalog#Replication'), iri('https://example.org/research-catalog#Study')], 'Definition')
struct('le:answer', 'Fragen', 'Forschungskatalog', ['verbundene Paare', iri('https://example.org/research-catalog#Study'), iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#Dataset')], 'Paare')
struct('le:answer', 'Fragen', 'Forschungskatalog', ['inverse Verbindungen', iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#usedBy')], 'passende Paare')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
