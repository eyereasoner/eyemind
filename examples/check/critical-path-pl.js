// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['project_finish', 23])
struct('$pl:check', 2)
struct('$pl:answer', 1, ['schedule', task('requirements', 0, 2)])
struct('$pl:answer', 1, ['schedule', task('architecture', 2, 5)])
struct('$pl:answer', 1, ['schedule', task('api_design', 2, 4)])
struct('$pl:answer', 1, ['schedule', task('database', 5, 9)])
struct('$pl:answer', 1, ['schedule', task('frontend', 4, 9)])
struct('$pl:answer', 1, ['schedule', task('auth', 5, 8)])
struct('$pl:answer', 1, ['schedule', task('backend', 9, 15)])
struct('$pl:check', 3)
struct('$pl:answer', 1, ['schedule', task('integration', 15, 19)])
struct('$pl:answer', 1, ['schedule', task('security_review', 19, 22)])
struct('$pl:answer', 1, ['schedule', task('load_test', 19, 21)])
struct('$pl:answer', 1, ['schedule', task('launch', 22, 23)])
struct('$pl:answer', 1, ['critical_task', 'launch'])
struct('$pl:answer', 1, ['critical_task', 'security_review'])
struct('$pl:answer', 1, ['critical_task', 'integration'])
struct('$pl:answer', 1, ['critical_task', 'backend'])
struct('$pl:answer', 1, ['critical_task', 'database'])
struct('$pl:answer', 1, ['critical_task', 'architecture'])
struct('$pl:answer', 1, ['critical_task', 'requirements'])
struct('$pl:check', 4)
struct('$pl:check', 5)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
