// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'masser', 'laboratorium', 'vand', 18015)
struct('le:answer', 'masser', 'laboratorium', 'kuldioxid', 44009)
struct('le:answer', 'masser', 'laboratorium', 'metan', 16043)
struct('le:answer', 'masser', 'laboratorium', 'ammoniak', 17031)
struct('le:answer', 'masser', 'laboratorium', 'natriumklorid', 58443)
struct('le:answer', 'masser', 'laboratorium', 'glukose', 180156)
struct('le:answer', 'ilt', 'laboratorium', 888, 'vand')
struct('le:answer', 'ilt', 'laboratorium', 727, 'kuldioxid')
struct('le:answer', 'ilt', 'laboratorium', 532, 'glukose')
struct('le:answer', 'lettere', 'laboratorium', 'metan')
struct('le:answer', 'lettere', 'laboratorium', 'ammoniak')
struct('le:answer', 'tungest', 'laboratorium', 'glukose')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
