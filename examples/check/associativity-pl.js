// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 5, ['b', 'a', 'a', 'a', 'e'])
struct('$pl:answer', 5, ['a', 'a', 'b', 'e', 'a'])
struct('$pl:answer', 5, ['a', 'b', 'b', 'b', 'a'])
struct('$pl:answer', 5, ['b', 'b', 'a', 'a', 'b'])
struct('$pl:check', 6)
struct('$pl:answer', 1, ['cyclic'])
struct('$pl:answer', 1, ['changed'])
struct('$pl:answer', 2, ['cyclic', 'e'])
struct('$pl:answer', 2, ['changed', 'e'])
struct('$pl:answer', 3, ['cyclic'])
struct('$pl:answer', 3, ['changed'])
struct('$pl:answer', 4, ['cyclic'])
struct('$pl:check', 8)
struct('$pl:check', 7)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
