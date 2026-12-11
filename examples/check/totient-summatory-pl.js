// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:check', 7)
struct('$pl:check', 2)
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 5)
struct('$pl:answer', 1, ['phi_36', 12])
struct('$pl:answer', 1, ['phi_97', 96])
struct('$pl:answer', 1, ['coprime_count_84', 24])
struct('$pl:answer', 1, ['summatory_phi_30', 278])
struct('$pl:check', 6)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
