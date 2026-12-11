// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'spørgsmål', 'forskningskatalog', ['instanser af', iri('https://example.org/research-catalog#Study')], 'individer')
struct('le:answer', 'spørgsmål', 'forskningskatalog', ['instanser af', iri('https://example.org/research-catalog#Replication')], 'individer')
struct('le:answer', 'spørgsmål', 'forskningskatalog', ['instanser af', iri('https://example.org/research-catalog#Dataset')], 'individer')
struct('le:answer', 'spørgsmål', 'forskningskatalog', ['adskil', iri('https://example.org/research-catalog#Replication'), iri('https://example.org/research-catalog#Study')], 'definition')
struct('le:answer', 'spørgsmål', 'forskningskatalog', ['forbundne par', iri('https://example.org/research-catalog#Study'), iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#Dataset')], 'par')
struct('le:answer', 'spørgsmål', 'forskningskatalog', ['omvendte forbindelser', iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#usedBy')], 'tilsvarende par')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
