// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'samenkomsten', 'gesloten vork', 'top')
struct('le:answer', 'diamanten', 'gesloten vork', 'oorspronkelijk', 'geldt')
struct('le:answer', 'diamanten', 'gesloten vork', 'reflexieve afsluiting', 'geldt')
struct('le:answer', 'diamanten', 'losse pijl', 'reflexieve afsluiting', 'geldt')
struct('le:answer', 'diamanten', 'losse pijl', 'oorspronkelijk', 'geldt niet')
struct('le:answer', 'diamanten', 'open vork', 'oorspronkelijk', 'geldt niet')
struct('le:answer', 'diamanten', 'open vork', 'reflexieve afsluiting', 'geldt niet')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
