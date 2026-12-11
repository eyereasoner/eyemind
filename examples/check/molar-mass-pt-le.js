// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'massas', 'laboratório', 'água', 18015)
struct('le:answer', 'massas', 'laboratório', 'dióxido de carbono', 44009)
struct('le:answer', 'massas', 'laboratório', 'metano', 16043)
struct('le:answer', 'massas', 'laboratório', 'amoníaco', 17031)
struct('le:answer', 'massas', 'laboratório', 'cloreto de sódio', 58443)
struct('le:answer', 'massas', 'laboratório', 'glucose', 180156)
struct('le:answer', 'oxigénio', 'laboratório', 888, 'água')
struct('le:answer', 'oxigénio', 'laboratório', 727, 'dióxido de carbono')
struct('le:answer', 'oxigénio', 'laboratório', 532, 'glucose')
struct('le:answer', 'mais-leves', 'laboratório', 'metano')
struct('le:answer', 'mais-leves', 'laboratório', 'amoníaco')
struct('le:answer', 'mais-pesado', 'laboratório', 'glucose')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
