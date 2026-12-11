// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['t1', 'c', 5.0])
struct('$pl:answer', 1, ['t2', 'c', 6.244997998398])
struct('$pl:answer', 1, ['t3', 'a', 5.56776436283])
struct('$pl:answer', 1, ['t4', 'b', 1.614835952841])
struct('$pl:answer', 1, ['t5', 'c', 15.062650137854])
struct('$pl:answer', 1, ['t6', 'a', 13.0])
struct('$pl:answer', 2, [5.0])
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 5)
struct('$pl:check', 6)
struct('$pl:check', 7)
struct('$pl:check', 8)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
