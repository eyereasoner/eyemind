// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'tensioni', 'carichi', 'mensola leggera', 8333.333333333334)
struct('le:answer', 'tensioni', 'carichi', 'trave del solaio', 11250)
struct('le:answer', 'tensioni', 'carichi', 'trave sovraccarica', 22500)
struct('le:answer', 'tensioni', 'carichi', 'trave più alta', 5000)
struct('le:answer', 'verdetti', 'carichi', 'mensola leggera', 'entro il limite')
struct('le:answer', 'verdetti', 'carichi', 'trave del solaio', 'entro il limite')
struct('le:answer', 'verdetti', 'carichi', 'trave più alta', 'entro il limite')
struct('le:answer', 'verdetti', 'carichi', 'trave sovraccarica', 'oltre il limite')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
