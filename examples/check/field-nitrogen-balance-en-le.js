// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'balances', 'field budgets', 'dry field', 85, 45, 0, 0)
struct('le:answer', 'balances', 'field budgets', 'loam field', 119, 11, 0, 0)
struct('le:answer', 'balances', 'field budgets', 'high input field', 180, 0, 20, 5)
struct('le:answer', 'balances', 'field budgets', 'sandy field', 168, 0, 18, 7.2)
struct('le:answer', 'statuses', 'field budgets', 'dry field', 'under supplied')
struct('le:answer', 'statuses', 'field budgets', 'loam field', 'balanced')
struct('le:answer', 'statuses', 'field budgets', 'high input field', 'over supplied')
struct('le:answer', 'statuses', 'field budgets', 'sandy field', 'over supplied')
struct('le:answer', 'highest', 'field budgets', 'sandy field')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
