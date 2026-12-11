// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'undantagna', 'webbutik', 'pannreparation', 'artikel 16(a)')
struct('le:answer', 'undantagna', 'webbutik', 'gravyrringsbeställning', 'artikel 16(c)')
struct('le:answer', 'undantagna', 'webbutik', 'ansiktskrämsbeställning', 'artikel 16(e)')
struct('le:answer', 'frister', 'webbutik', 'hörlursbeställning', date(2026, 3, 18))
struct('le:answer', 'frister', 'webbutik', 'jackbeställning', date(2026, 3, 18))
struct('le:answer', 'frister', 'webbutik', 'språkkursbeställning', date(2026, 3, 16))
struct('le:answer', 'frister', 'webbutik', 'kaffebryggarbeställning', date(2026, 4, 24))
struct('le:answer', 'giltiga', 'webbutik', 'hörlursbeställning')
struct('le:answer', 'giltiga', 'webbutik', 'kaffebryggarbeställning')
struct('le:answer', 'giltiga', 'webbutik', 'språkkursbeställning')
struct('le:answer', 'sena', 'webbutik', 'jackbeställning')
struct('le:answer', 'återbetalningar', 'webbutik', 125, 'hörlursbeställning', date(2026, 3, 29))
struct('le:answer', 'återbetalningar', 'webbutik', 210, 'kaffebryggarbeställning', date(2026, 5, 4))
struct('le:answer', 'återbetalningar', 'webbutik', 300, 'språkkursbeställning', date(2026, 3, 24))
struct('le:answer', 'innehållna', 'webbutik', 'kaffebryggarbeställning')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
