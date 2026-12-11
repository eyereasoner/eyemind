// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Ada', 'Ada', 'ældre-end-65', 'fødselsdato')
struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Ada', 'Ada', 'indkomst-under-grænse', 'indkomstoplysning')
struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Bo', 'Bo', 'ældre-end-65', 'bevisbekræftelse')
struct('le:answer', 'grundlag', 'prøveansøgninger', 'ansøgning-Bo', 'Bo', 'indkomst-under-grænse', 'bevisbekræftelse')
struct('le:answer', 'rabatkort', 'prøveansøgninger', 'ansøgning-Ada', 'Ada')
struct('le:answer', 'rabatkort', 'prøveansøgninger', 'ansøgning-Bo', 'Bo')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
