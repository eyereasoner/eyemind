// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'massor', 'laboratorium', 'vatten', 18015)
struct('le:answer', 'massor', 'laboratorium', 'koldioxid', 44009)
struct('le:answer', 'massor', 'laboratorium', 'metan', 16043)
struct('le:answer', 'massor', 'laboratorium', 'ammoniak', 17031)
struct('le:answer', 'massor', 'laboratorium', 'natriumklorid', 58443)
struct('le:answer', 'massor', 'laboratorium', 'glukos', 180156)
struct('le:answer', 'syre', 'laboratorium', 888, 'vatten')
struct('le:answer', 'syre', 'laboratorium', 727, 'koldioxid')
struct('le:answer', 'syre', 'laboratorium', 532, 'glukos')
struct('le:answer', 'lättare', 'laboratorium', 'metan')
struct('le:answer', 'lättare', 'laboratorium', 'ammoniak')
struct('le:answer', 'tyngst', 'laboratorium', 'glukos')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
