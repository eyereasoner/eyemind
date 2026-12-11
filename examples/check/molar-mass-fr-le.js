// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'masses', 'laboratoire', 'eau', 18015)
struct('le:answer', 'masses', 'laboratoire', 'dioxyde de carbone', 44009)
struct('le:answer', 'masses', 'laboratoire', 'méthane', 16043)
struct('le:answer', 'masses', 'laboratoire', 'ammoniac', 17031)
struct('le:answer', 'masses', 'laboratoire', 'chlorure de sodium', 58443)
struct('le:answer', 'masses', 'laboratoire', 'glucose', 180156)
struct('le:answer', 'oxygène', 'laboratoire', 888, 'eau')
struct('le:answer', 'oxygène', 'laboratoire', 727, 'dioxyde de carbone')
struct('le:answer', 'oxygène', 'laboratoire', 532, 'glucose')
struct('le:answer', 'plus-légers', 'laboratoire', 'méthane')
struct('le:answer', 'plus-légers', 'laboratoire', 'ammoniac')
struct('le:answer', 'plus-lourd', 'laboratoire', 'glucose')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
