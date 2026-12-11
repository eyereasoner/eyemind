// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'masy', 'laboratorium', 'woda', 18015)
struct('le:answer', 'masy', 'laboratorium', 'dwutlenek węgla', 44009)
struct('le:answer', 'masy', 'laboratorium', 'metan', 16043)
struct('le:answer', 'masy', 'laboratorium', 'amoniak', 17031)
struct('le:answer', 'masy', 'laboratorium', 'chlorek sodu', 58443)
struct('le:answer', 'masy', 'laboratorium', 'glukoza', 180156)
struct('le:answer', 'tlen', 'laboratorium', 888, 'woda')
struct('le:answer', 'tlen', 'laboratorium', 727, 'dwutlenek węgla')
struct('le:answer', 'tlen', 'laboratorium', 532, 'glukoza')
struct('le:answer', 'lżejsze', 'laboratorium', 'metan')
struct('le:answer', 'lżejsze', 'laboratorium', 'amoniak')
struct('le:answer', 'najcięższy', 'laboratorium', 'glukoza')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
