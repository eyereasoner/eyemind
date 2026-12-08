// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'ερωτήματα', 'ερευνητικός κατάλογος', ['στιγμιότυπα της', iri('https://example.org/research-catalog#Study')], 'άτομα')
struct('le:answer', 'ερωτήματα', 'ερευνητικός κατάλογος', ['στιγμιότυπα της', iri('https://example.org/research-catalog#Replication')], 'άτομα')
struct('le:answer', 'ερωτήματα', 'ερευνητικός κατάλογος', ['στιγμιότυπα της', iri('https://example.org/research-catalog#Dataset')], 'άτομα')
struct('le:answer', 'ερωτήματα', 'ερευνητικός κατάλογος', ['διάκριση', iri('https://example.org/research-catalog#Replication'), iri('https://example.org/research-catalog#Study')], 'ορισμός')
struct('le:answer', 'ερωτήματα', 'ερευνητικός κατάλογος', ['συνδεδεμένα ζεύγη', iri('https://example.org/research-catalog#Study'), iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#Dataset')], 'ζεύγη')
struct('le:answer', 'ερωτήματα', 'ερευνητικός κατάλογος', ['αντίστροφοι σύνδεσμοι', iri('https://example.org/research-catalog#uses'), iri('https://example.org/research-catalog#usedBy')], 'αντίστοιχα ζεύγη')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
