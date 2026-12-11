// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'massa', 'laboratorium', 'water', 18015)
struct('le:answer', 'massa', 'laboratorium', 'koolstofdioxide', 44009)
struct('le:answer', 'massa', 'laboratorium', 'methaan', 16043)
struct('le:answer', 'massa', 'laboratorium', 'ammoniak', 17031)
struct('le:answer', 'massa', 'laboratorium', 'natriumchloride', 58443)
struct('le:answer', 'massa', 'laboratorium', 'glucose', 180156)
struct('le:answer', 'zuurstof', 'laboratorium', 888, 'water')
struct('le:answer', 'zuurstof', 'laboratorium', 727, 'koolstofdioxide')
struct('le:answer', 'zuurstof', 'laboratorium', 532, 'glucose')
struct('le:answer', 'lichter', 'laboratorium', 'methaan')
struct('le:answer', 'lichter', 'laboratorium', 'ammoniak')
struct('le:answer', 'zwaarste', 'laboratorium', 'glucose')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
