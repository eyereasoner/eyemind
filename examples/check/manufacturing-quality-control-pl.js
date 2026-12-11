// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['line7_shift_a', 0.6666666666666673])
struct('$pl:answer', 1, ['line8_shift_b', 1.6666666666666607])
struct('$pl:answer', 2, ['line8_shift_b', 'capable_process'])
struct('$pl:answer', 2, ['line7_shift_a', 'needs_process_adjustment'])
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 5)
struct('$pl:check', 6)
struct('$pl:check', 7)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
