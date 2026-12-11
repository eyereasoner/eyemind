// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'udelukkede', 'webbutik', 'kedelreparation', 'artikel 16(a)')
struct('le:answer', 'udelukkede', 'webbutik', 'gravureret-ring-ordre', 'artikel 16(c)')
struct('le:answer', 'udelukkede', 'webbutik', 'ansigtscremeordre', 'artikel 16(e)')
struct('le:answer', 'frister', 'webbutik', 'hovedtelefonordre', date(2026, 3, 18))
struct('le:answer', 'frister', 'webbutik', 'jakkeordre', date(2026, 3, 18))
struct('le:answer', 'frister', 'webbutik', 'sprogkursusordre', date(2026, 3, 16))
struct('le:answer', 'frister', 'webbutik', 'kaffemaskineordre', date(2026, 4, 24))
struct('le:answer', 'gyldige', 'webbutik', 'hovedtelefonordre')
struct('le:answer', 'gyldige', 'webbutik', 'kaffemaskineordre')
struct('le:answer', 'gyldige', 'webbutik', 'sprogkursusordre')
struct('le:answer', 'for-sene', 'webbutik', 'jakkeordre')
struct('le:answer', 'tilbagebetalinger', 'webbutik', 125, 'hovedtelefonordre', date(2026, 3, 29))
struct('le:answer', 'tilbagebetalinger', 'webbutik', 210, 'kaffemaskineordre', date(2026, 5, 4))
struct('le:answer', 'tilbagebetalinger', 'webbutik', 300, 'sprogkursusordre', date(2026, 3, 24))
struct('le:answer', 'tilbageholdte', 'webbutik', 'kaffemaskineordre')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
