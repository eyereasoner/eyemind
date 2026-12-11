// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Massen', 'Labor', 'Wasser', 18015)
struct('le:answer', 'Massen', 'Labor', 'Kohlendioxid', 44009)
struct('le:answer', 'Massen', 'Labor', 'Methan', 16043)
struct('le:answer', 'Massen', 'Labor', 'Ammoniak', 17031)
struct('le:answer', 'Massen', 'Labor', 'Natriumchlorid', 58443)
struct('le:answer', 'Massen', 'Labor', 'Glucose', 180156)
struct('le:answer', 'Sauerstoffanteile', 'Labor', 888, 'Wasser')
struct('le:answer', 'Sauerstoffanteile', 'Labor', 727, 'Kohlendioxid')
struct('le:answer', 'Sauerstoffanteile', 'Labor', 532, 'Glucose')
struct('le:answer', 'Leichtere', 'Labor', 'Methan')
struct('le:answer', 'Leichtere', 'Labor', 'Ammoniak')
struct('le:answer', 'Schwerste', 'Labor', 'Glucose')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
