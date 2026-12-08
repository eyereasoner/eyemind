// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'masser', 'laboratorium', 'vann', 18015)
struct('le:answer', 'masser', 'laboratorium', 'karbondioksid', 44009)
struct('le:answer', 'masser', 'laboratorium', 'metan', 16043)
struct('le:answer', 'masser', 'laboratorium', 'ammoniakk', 17031)
struct('le:answer', 'masser', 'laboratorium', 'natriumklorid', 58443)
struct('le:answer', 'masser', 'laboratorium', 'glukose', 180156)
struct('le:answer', 'oksygen', 'laboratorium', 888, 'vann')
struct('le:answer', 'oksygen', 'laboratorium', 727, 'karbondioksid')
struct('le:answer', 'oksygen', 'laboratorium', 532, 'glukose')
struct('le:answer', 'lettere', 'laboratorium', 'metan')
struct('le:answer', 'lettere', 'laboratorium', 'ammoniakk')
struct('le:answer', 'tyngst', 'laboratorium', 'glukose')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
