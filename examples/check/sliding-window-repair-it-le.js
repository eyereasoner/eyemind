// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'conflitti', 'registro della porta', 4)
struct('le:answer', 'conflitti', 'registro della porta', 5)
struct('le:answer', 'cambiamenti', 'registro della porta', 5, 5, 'entrato')
struct('le:answer', 'cambiamenti', 'registro della porta', 6, 6, 'entrato')
struct('le:answer', 'cambiamenti', 'registro della porta', 5, 2, 'scaduto')
struct('le:answer', 'cambiamenti', 'registro della porta', 6, 3, 'scaduto')
struct('le:answer', 'verdetti', 'registro della porta', 5, 'chiusa')
struct('le:answer', 'verdetti', 'registro della porta', 6, 'chiusa')
struct('le:answer', 'verdetti', 'registro della porta', 4, 'irrisolto')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
