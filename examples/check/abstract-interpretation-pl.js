// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['countdown', 'input', 'neg'])
struct('$pl:answer', 1, ['countdown', 'input', 'zero'])
struct('$pl:answer', 1, ['countdown', 'input', 'pos'])
struct('$pl:answer', 1, ['guarded', 'input', 'neg'])
struct('$pl:answer', 1, ['guarded', 'input', 'zero'])
struct('$pl:answer', 1, ['guarded', 'input', 'pos'])
struct('$pl:answer', 1, ['countdown', 'negative_branch', 'pos'])
struct('$pl:answer', 1, ['countdown', 'nonnegative_branch', 'zero'])
struct('$pl:answer', 1, ['countdown', 'nonnegative_branch', 'pos'])
struct('$pl:answer', 1, ['guarded', 'negative_branch', 'pos'])
struct('$pl:answer', 1, ['guarded', 'nonnegative_branch', 'zero'])
struct('$pl:answer', 1, ['guarded', 'nonnegative_branch', 'pos'])
struct('$pl:answer', 1, ['countdown', 'loop_head', 'pos'])
struct('$pl:answer', 1, ['countdown', 'loop_head', 'zero'])
struct('$pl:answer', 1, ['guarded', 'check', 'pos'])
struct('$pl:answer', 1, ['guarded', 'check', 'zero'])
struct('$pl:check', 5)
struct('$pl:check', 6)
struct('$pl:answer', 1, ['countdown', 'loop_body', 'zero'])
struct('$pl:answer', 1, ['countdown', 'loop_body', 'pos'])
struct('$pl:answer', 1, ['countdown', 'divide', 'zero'])
struct('$pl:answer', 1, ['guarded', 'divide', 'pos'])
struct('$pl:answer', 1, ['guarded', 'zero_result', 'zero'])
struct('$pl:answer', 2, ['countdown', possible_division_by_zero('divide')])
struct('$pl:check', 4)
struct('$pl:check', 8)
struct('$pl:check', 9)
struct('$pl:answer', 3, ['guarded', 'divide'])
struct('$pl:check', 7)
struct('$pl:check', 10)
struct('$pl:check', 12)
struct('$pl:check', 13)
struct('$pl:check', 11)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
