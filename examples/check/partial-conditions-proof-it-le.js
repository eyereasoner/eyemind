// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Ada', 'Ada', 'più-di-65', 'data-di-nascita')
struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Ada', 'Ada', 'reddito-sotto-limite', 'dato-di-reddito')
struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Bo', 'Bo', 'più-di-65', 'conferma-di-prova')
struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Bo', 'Bo', 'reddito-sotto-limite', 'conferma-di-prova')
struct('le:answer', 'carta sconto', 'domande fittizie', 'domanda-Ada', 'Ada')
struct('le:answer', 'carta sconto', 'domande fittizie', 'domanda-Bo', 'Bo')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
