// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'medborgare', 'familjer', 'Eve')
struct('le:answer', 'medborgare', 'familjer', 'Gwen')
struct('le:answer', 'föräldrar', 'familjer', 'Farid', 'Anna')
struct('le:answer', 'föräldrar', 'familjer', 'Gwen', 'Hugo')
struct('le:answer', 'medborgare', 'familjer', 'Anna')
struct('le:answer', 'föräldrar', 'familjer', 'Anna', 'Ben')
struct('le:answer', 'föräldrar', 'familjer', 'Anna', 'Jo')
struct('le:answer', 'medborgare', 'familjer', 'Ben')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
