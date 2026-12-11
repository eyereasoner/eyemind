// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'pytania', 'katalog badań', ['instancje klasy', iri('https://example.org/research-catalog#Study')], 'indywidua')
struct('le:answer', 'pytania', 'katalog badań', ['instancje klasy', iri('https://example.org/research-catalog#Replication')], 'indywidua')
struct('le:answer', 'pytania', 'katalog badań', ['instancje klasy', iri('https://example.org/research-catalog#Dataset')], 'indywidua')
struct('le:answer', 'pytania', 'katalog badań', ['rozróżnij', iri('https://example.org/research-catalog#Replication'), iri('https://example.org/research-catalog#Study')], 'definicja')
struct('le:answer', 'pytania', 'katalog badań', ['powiązane pary', iri('https://example.org/research-catalog#Study'), iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#Dataset')], 'pary')
struct('le:answer', 'pytania', 'katalog badań', ['odwrotne powiązania', iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#usedBy')], 'odpowiadające pary')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
