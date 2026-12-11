// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'conflicts', 'door log', 4)
struct('le:answer', 'conflicts', 'door log', 5)
struct('le:answer', 'changes', 'door log', 5, 5, 'entered')
struct('le:answer', 'changes', 'door log', 6, 6, 'entered')
struct('le:answer', 'changes', 'door log', 5, 2, 'expired')
struct('le:answer', 'changes', 'door log', 6, 3, 'expired')
struct('le:answer', 'verdicts', 'door log', 5, 'closed')
struct('le:answer', 'verdicts', 'door log', 6, 'closed')
struct('le:answer', 'verdicts', 'door log', 4, 'unresolved')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
