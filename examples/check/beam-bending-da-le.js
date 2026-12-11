// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'spændinger', 'laster', 'let hylde', 8333.333333333334)
struct('le:answer', 'spændinger', 'laster', 'gulvbjælke', 11250)
struct('le:answer', 'spændinger', 'laster', 'overbelastet bjælke', 22500)
struct('le:answer', 'spændinger', 'laster', 'højere bjælke', 5000)
struct('le:answer', 'vurderinger', 'laster', 'let hylde', 'inden for grænsen')
struct('le:answer', 'vurderinger', 'laster', 'gulvbjælke', 'inden for grænsen')
struct('le:answer', 'vurderinger', 'laster', 'højere bjælke', 'inden for grænsen')
struct('le:answer', 'vurderinger', 'laster', 'overbelastet bjælke', 'over grænsen')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
