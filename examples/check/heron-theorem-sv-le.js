// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'areor', 'sidor', 'rätvinklig', 6.0)
struct('le:answer', 'areor', 'sidor', 'liksidig', 0.4330127018922193)
struct('le:answer', 'areor', 'sidor', 'likbent', 12.0)
struct('le:answer', 'areor', 'sidor', 'olikbent', 26.832815729997478)
struct('le:answer', 'areor', 'sidor', 'kolinjär', 0.0)
struct('le:answer', 'areor', 'sidor', 'bråkdelssidor', 5.84605155211618)
struct('le:answer', 'kontroller', 'sidor', 'rätvinklig')
struct('le:answer', 'kontroller', 'sidor', 'liksidig')
struct('le:answer', 'kontroller', 'sidor', 'likbent')
struct('le:answer', 'kontroller', 'sidor', 'olikbent')
struct('le:answer', 'kontroller', 'sidor', 'kolinjär')
struct('le:answer', 'kontroller', 'sidor', 'bråkdelssidor')
struct('le:answer', 'statusar', 'sidor', 'rätvinklig', 'giltig')
struct('le:answer', 'statusar', 'sidor', 'liksidig', 'giltig')
struct('le:answer', 'statusar', 'sidor', 'likbent', 'giltig')
struct('le:answer', 'statusar', 'sidor', 'olikbent', 'giltig')
struct('le:answer', 'statusar', 'sidor', 'bråkdelssidor', 'giltig')
struct('le:answer', 'statusar', 'sidor', 'kolinjär', 'degenererad')
struct('le:answer', 'statusar', 'sidor', 'för lång', 'ogiltig')
struct('le:answer', 'statusar', 'sidor', 'nollsida', 'ogiltig')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
