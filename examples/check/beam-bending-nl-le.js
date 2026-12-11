// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'spanningen', 'lasten', 'lichte plank', 8333.333333333334)
struct('le:answer', 'spanningen', 'lasten', 'vloerbalk', 11250)
struct('le:answer', 'spanningen', 'lasten', 'overbelaste vloerbalk', 22500)
struct('le:answer', 'spanningen', 'lasten', 'hogere vloerbalk', 5000)
struct('le:answer', 'oordelen', 'lasten', 'lichte plank', 'toelaatbaar')
struct('le:answer', 'oordelen', 'lasten', 'vloerbalk', 'toelaatbaar')
struct('le:answer', 'oordelen', 'lasten', 'hogere vloerbalk', 'toelaatbaar')
struct('le:answer', 'oordelen', 'lasten', 'overbelaste vloerbalk', 'overbelast')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
