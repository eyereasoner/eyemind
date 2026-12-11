// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['all_accessible_worlds_clear', 'w0', box(atom('clear')), 'true'])
struct('$pl:answer', 1, ['repair_is_possible', 'w0', diamond(atom('repaired')), 'true'])
struct('$pl:answer', 1, ['repair_not_necessary', 'w0', box(atom('repaired')), 'false'])
struct('$pl:check', 2)
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:answer', 1, ['nested_possibility', 'w1', diamond(and(atom('clear'), atom('clear'))), 'true'])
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
