// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'conflits', 'journal de porte', 4)
struct('le:answer', 'conflits', 'journal de porte', 5)
struct('le:answer', 'changements', 'journal de porte', 5, 5, 'entré')
struct('le:answer', 'changements', 'journal de porte', 6, 6, 'entré')
struct('le:answer', 'changements', 'journal de porte', 5, 2, 'expiré')
struct('le:answer', 'changements', 'journal de porte', 6, 3, 'expiré')
struct('le:answer', 'verdicts', 'journal de porte', 5, 'fermée')
struct('le:answer', 'verdicts', 'journal de porte', 6, 'fermée')
struct('le:answer', 'verdicts', 'journal de porte', 4, 'indéterminé')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
