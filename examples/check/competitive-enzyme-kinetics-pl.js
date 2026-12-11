// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['assay1', 90.0])
struct('$pl:answer', 2, ['assay1', 75.0])
struct('$pl:answer', 3, ['assay1', 42.857142857142854])
struct('$pl:answer', 4, ['assay1', 'significant_inhibition'])
struct('$pl:answer', 5, ['assay1', struct('$string', 'competitive inhibitor raises effective Km and lowers reaction rate')])
struct('$pl:check', 6)
struct('$pl:check', 7)
struct('$pl:check', 8)
struct('$pl:check', 9)
struct('$pl:check', 10)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
