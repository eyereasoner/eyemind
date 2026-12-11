// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['monotone_p_reaches_both', 'both', atom('p'), 'true'])
struct('$pl:check', 2)
struct('$pl:check', 3)
struct('$pl:answer', 1, ['root_does_not_decide_branch', 'root', or(atom('p'), atom('q')), 'false'])
struct('$pl:check', 6)
struct('$pl:answer', 1, ['constructive_case_analysis', 'root', struct('$implies', atom('p'), or(atom('p'), atom('q'))), 'true'])
struct('$pl:check', 4)
struct('$pl:answer', 1, ['excluded_middle_not_forced', 'root', or(atom('p'), neg(atom('p'))), 'false'])
struct('$pl:check', 7)
struct('$pl:answer', 1, ['double_negated_branch_information', 'root', neg(neg(or(atom('p'), atom('q')))), 'true'])
struct('$pl:check', 5)
struct('$pl:check', 8)
struct('$pl:check', 9)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
