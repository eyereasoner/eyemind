// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'spänningar', 'laster', 'lätt hylla', 8333.333333333334)
struct('le:answer', 'spänningar', 'laster', 'golvbalk', 11250)
struct('le:answer', 'spänningar', 'laster', 'överlastad balk', 22500)
struct('le:answer', 'spänningar', 'laster', 'högre balk', 5000)
struct('le:answer', 'omdömen', 'laster', 'lätt hylla', 'inom gränsen')
struct('le:answer', 'omdömen', 'laster', 'golvbalk', 'inom gränsen')
struct('le:answer', 'omdömen', 'laster', 'högre balk', 'inom gränsen')
struct('le:answer', 'omdömen', 'laster', 'överlastad balk', 'över gränsen')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
