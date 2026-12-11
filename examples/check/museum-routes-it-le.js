// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'percorsi', 'porte aperte', 'ingresso', 'cortile', 'galleria')
struct('le:answer', 'percorsi', 'porte aperte', 'cortile', 'sala est', 'sala ovest')
struct('le:answer', 'percorsi', 'porte aperte', 'galleria', 'sala ovest', 'atrio')
struct('le:answer', 'percorsi', 'atrio chiuso', 'ingresso', 'cortile', 'galleria')
struct('le:answer', 'percorsi', 'atrio chiuso', 'cortile', 'sala est', 'sala ovest')
struct('le:answer', 'percorsi', 'atrio chiuso', 'galleria', 'sala ovest', 'atrio')
struct('le:answer', 'accesso', 'porte aperte')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
