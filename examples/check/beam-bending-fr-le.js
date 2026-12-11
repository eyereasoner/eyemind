// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'contraintes', 'charges', 'étagère légère', 8333.333333333334)
struct('le:answer', 'contraintes', 'charges', 'poutre du plancher', 11250)
struct('le:answer', 'contraintes', 'charges', 'poutre surchargée', 22500)
struct('le:answer', 'contraintes', 'charges', 'poutre plus haute', 5000)
struct('le:answer', 'verdicts', 'charges', 'étagère légère', 'dans la limite')
struct('le:answer', 'verdicts', 'charges', 'poutre du plancher', 'dans la limite')
struct('le:answer', 'verdicts', 'charges', 'poutre plus haute', 'dans la limite')
struct('le:answer', 'verdicts', 'charges', 'poutre surchargée', 'au-dessus de la limite')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
